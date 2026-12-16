import {Vector3} from './three.core.js'

const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)}
const lifetime=26, radius=16

// One shared field in world metres, advanced by the physics clock. Every client
// of the field (trees, loose members, cars and the renderer) sees the same eye.
export class Twister{
 constructor(sim){
  this.sim=sim
  this.eye=new Vector3()
  this.target=new Vector3()
  this.contact=new Vector3()
  this.velocity=new Vector3()
  this.active=false
 }
 act(cmd,eye,dir,args){
  if(cmd==='clear'){this.active=false;return true}
  if(cmd!=='tornado')return false
  const flat=Math.hypot(dir.x,dir.z)
  let dx=flat>.01?dir.x/flat:0,dz=flat>.01?dir.z/flat:-1
  const hit=this.sim.cast(eye,dir,60)
  const range=hit?hit.distance*flat:dir.y<-.02?eye.y*flat/-dir.y:24
  const reach=clamp(range,6,48)
  this.target.set(clamp(eye.x+dx*reach,-148,148),0,clamp(eye.z+dz*reach,-149,125))
  this.eye.copy(this.target)
  // Travel across the view so a player can watch the storm strip a whole row.
  // Turn toward town when starting near an edge.
  const flip=(this.target.x*(-dz)+this.target.z*dx)>65?-1:1
  this.dx=dx;this.dz=dz;this.flip=flip
  this.tick=0;this.power=0;this.active=true
  this.sim.stream(this.eye.x,this.eye.z,21)
  return true
 }
 step(){
  if(!this.active)return
  const t=++this.tick/60
  if(t>=lifetime){this.active=false;return}
  const s=this.sim,p=this.eye
  this.power=smooth(t/1.45)*smooth((lifetime-t)/3.5)
  const side=this.flip*(2.58*(t-2.6*(1-Math.exp(-t/2.6)))+1.1*Math.sin(t*1.04))
  const depth=3.3*(1-Math.cos(t*.62))+t*.44+1.3*Math.sin(t*1.38)
  p.x=clamp(this.target.x-this.dz*side+this.dx*depth,-153,153)
  p.z=clamp(this.target.z+this.dx*side+this.dz*depth,-155,131)
  if(this.tick%45===0)s.stream(p.x,p.z,21)
  s.fleet?.wind(p,radius,this.power)
  s.scenery?.wind(p,radius,this.power)
  if(this.power<.07)return
  // Alternate halves of the debris pool. An idle storm costs no Rapier calls.
  const phase=this.tick&1
  for(const g of s.bodies.values()){
   if((g.id&1)!==phase||g===s.held||g.frozen)continue
   const b=g.rb,pos=b.translation(),dx=pos.x-p.x,dz=pos.z-p.z
   const r2=dx*dx+dz*dz
   if(r2>radius*radius||pos.y>29)continue
   const r=Math.sqrt(r2+.3),wx=dx/r,wz=dz/r
   const strength=this.power*smooth((radius-r)/11)*smooth((29-pos.y)/11)
   if(strength<.07||(strength<.34&&b.isSleeping()))continue
   const v=b.linvel(),speed=14+3*Math.sin(g.id),pull=5+.48*r
   const blend=.095*strength/(1+.05*(g.ids.length-1))
   // Aim for a moving circulation, with a height-dependent lift ceiling. Gravity
   // takes over on exit and the detached structure can hit other buildings.
   this.velocity.set(v.x+(-wz*speed-wx*pull-v.x)*blend,
     v.y+(18+3*Math.cos(g.id)-v.y)*blend,
     v.z+(wx*speed-wz*pull-v.z)*blend)
   b.setLinvel(this.velocity,true)
   if((this.tick>>1)%20===g.id%20)b.setAngvel(this.velocity.set(2.4*wx,-3.4,2.4*wz),true)
  }
  if(this.tick%5===0&&this.power>.21)this.peel()
 }
 peel(){
  const s=this.sim,p=this.eye,graph=s.graph
  // Sample a rotating pressure band, favouring exposed edges and elevated roofs.
  // One attack per pulse bounds graph work during a large cascading collapse.
  if(s.hot>460&&this.tick%20!==0)return
  const a=this.tick*.053,x=p.x+3.25*Math.cos(a),z=p.z+3.25*Math.sin(a)
  let best=-Infinity,choice
  for(const id of s.scan(x,8,z,11)){
   if(graph.gone[id])continue
   const n=s.n[id]
   if(n.y<.55||n.role==='foundation'||n.role==='floor'||n.role==='prop')continue
   const d2=(n.x-x)**2+(n.z-z)**2
   if(d2>50)continue
   const bias=n.role==='roof'||n.mat==='roof'?4:n.role==='skin'?2:n.core?1:0
   const score=bias+Math.min(n.y,10)*.64-d2*.31+((id*137+this.tick*19)%211)*.018
   if(score>best){best=score;choice=n}
  }
  if(!choice)return
  const n=choice
  this.contact.set(n.x,n.y-.14,n.z)
  s.hitMember(n.id,this.contact,(n.core?62:42)*this.power,6.4)
 }
 snapshot(){
  if(!this.active)return null
  return {x:this.eye.x,z:this.eye.z,t:this.tick/60,power:this.power}
 }
}
