import {Vector3} from './three.core.js'

const fuel={wood:1,siding:1.25,plaster:.35,paint:.97,fabric:1.5,roof:.82,leaf:2}
const clamp=(a,lo,hi)=>Math.max(lo,Math.min(hi,a))
const xyz=p=>new Vector3(p.x,p.y,p.z)
const reach=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
// The last quarter of a pool grades smoothly down to the dry ground.
// Keep in sync with the water vertex shader in hazards-view.js.
function floodHeight(w,r){
 const t=clamp((r/w.r-.72)/.28,0,1)
 return w.level*(1-t*t*(3-2*t))
}
const box=new Vector3(),ext=new Vector3(),min=new Vector3()
function surface(p,point){
 // Broad-phase uses projected AABBs. Bring the contact back to the actual
 // oriented surface so the spark doesn't hang over a pitched roof.
 box.copy(point).sub(p)
 if(p.r)box.applyQuaternion(p.r.clone().invert())
 ext.set(p.w,p.h,p.d).multiplyScalar(.5)
 box.clamp(min.copy(ext).negate(),ext)
 if(p.r)box.applyQuaternion(p.r)
 return box.add(p)
}
export class Hazards{
 constructor(sim){
  this.s=sim;this.ignitions=[]
  this.fires=new Map();this.water=[];this.power=new Set();this.sparks=[]
  this.chars=new Map();this.clock=0;this.taps=[];this.spent=new Set()
  for(const n of sim.n)if(n.utility)this.taps.push(n)
  this.sites=sim.plan.sites||sim.plan.lots.map((_,id)=>({x:(id-1)*15,z:0,id,kind:'house',i:0,j:0}))
 }
 nearest(point){
  let found,dist=Infinity
  for(const t of this.sites){
   const r=(t.x-point.x)**2+(t.z-point.z)**2
   if(r<dist){found=t;dist=r}
  }
  return found
 }
 wet(p){
  for(const w of this.water){
   const r=reach(p,w)
   if(w.jet>0&&r<3.7&&p.y<w.y+6.1&&p.y>w.y-4.8)return true
   if(r<w.r&&p.y<floodHeight(w,r)+.18)return true
  }
  return false
 }
 light(point,radius,n,spread=false){
  const s=this.s
  if(this.fires.size>=42)return 0
  const choices=[]
  for(const i of s.scan(point.x,point.y,point.z,radius)){
   const p=s.n[i]
   if(!fuel[p.mat]||s.graph.gone[i]||this.fires.has(i)||s.removed.has(i))continue
   const at=surface(p,point),d=at.distanceTo(point)
   if(d>radius||this.wet(at))continue
   const score=d+(spread?(at.y<point.y-.16?.8:0)-.48*(at.y-point.y)-.19*(at.x-point.x):0)+(p.core?-.05:0)
   choices.push({id:i,x:at.x,y:at.y,z:at.z,age:0,score})
  }
  choices.sort((a,b)=>a.score-b.score)
  let lit=0
  for(const f of choices){
   if(this.fires.size>=42||lit===n)break
   // Bias toward adjacent surfaces, not a dozen identical flame sprites
   // stacked on one wood joint.
   let near=false
   if(lit)for(const other of this.fires.values())if(reach(f,other)<.23&&Math.abs(f.y-other.y)<.22){near=true;break}
   if(near)continue
   this.fires.set(f.id,f);lit++
  }
  return lit
 }
 leak(pt){
  const site=this.nearest(pt)
  const base=site.kind==='house'?.54:site.kind==='ranch'||site.kind==='villa'?.38:.21
  let w=this.water.find(w=>reach(w,pt)<1.4)
  if(!w){
   if(this.water.length>=10)this.water.shift()
   this.water.push(w={x:pt.x,y:Math.max(.12,pt.y),z:pt.z,r:.32,level:.045,age:0,base,lot:site.id})
  }
  w.jet=12
  this.quench()
 }
 quench(){
  let count=0
  for(const [id,f] of this.fires)if(this.wet(f)){this.fires.delete(id);count++}
  return count
 }
 flow(){
  const s=this.s
  // A bounded sample of active rubble gets spray impulse, drag and buoyancy.
  // Never wake an entire settled city to float a single floorboard.
  if(!this.water.length||!s.bodies.size)return
  let changed=0,checked=0
  for(const g of s.bodies.values()){
   const b=g.rb
   if(b===s.held?.rb||b.rigged||g.frozen||b.isSleeping())continue
   if(++checked>460)break
   const p=b.translation()
   if(p.y>6||p.y<-.5)continue
   for(const w of this.water){
    const r=reach(p,w)
    const jet=w.jet>0&&r<.72&&p.y>w.y-.25&&p.y<w.y+3.75
    if(!jet&&r>w.r)continue
    const depth=floodHeight(w,r)-p.y
    if(!jet&&depth<0)continue
    const v=b.linvel(),lift=jet?3.5:Math.min(1,depth*4)*(fuel[s.n[g.ids[0]].mat]?1.62:.45)
    const push=(jet?.85:.072)/Math.max(.12,r)
    v.x=v.x*.79+(p.x-w.x)*push
    v.z=v.z*.79+(p.z-w.z)*push
    v.y=Math.min(6,v.y*.74+lift)
    b.setLinvel(v,true)
    changed++;break
   }
   if(changed>=24)break
  }
 }
 cutPower(pt,local){
  const t=this.nearest(pt)
  for(const lot of this.sites)if(local?lot.id===t.id:(lot.i===t.i&&lot.j===t.j))this.power.add(lot.id)
  if(this.sparks.length>=8)this.sparks.shift()
  this.sparks.push({x:pt.x,y:pt.y,z:pt.z,t:2.4})
 }
 act(cmd,eye,dir,args={}){
  const s=this.s
  const hit=args.direct?null:s.cast(eye,dir,68)
  const pt=args.direct?xyz(eye):hit?.point
  const note=text=>{if(!args.direct)s.events.push(['note',text])}
  if(!pt){note('Aim at a building or the ground');return false}
  if(cmd==='fire'){
   const lit=this.light(pt,2.65,4)
   note(lit?'Ignition • fire spreads upward':this.wet(pt)?'Soaked • fire suppressed':'Aim at dry timber or siding')
   return !!lit
  }
  if(cmd==='water'){
   const before=this.fires.size
   this.leak(pt)
   note(this.fires.size<before?'Fire suppressed':'Water main ruptured')
   return true
  }
  if(cmd==='blackout'){
   this.cutPower(pt,!!args.local)
   note('Grid offline • '+this.power.size+' properties')
   return true
  }
  return false
 }
 blast(point,radius,energy,force){
  if(energy<80||force<5)return
  // Sample surviving material on the rim, after the impact's graph cuts.
  if(this.ignitions.length<4)this.ignitions.push([xyz(point),radius+1.15])
 }
 step(){
  if(this.ignitions.length){
   for(const [point,r] of this.ignitions)this.light(point,r,2)
   this.ignitions.length=0
  }
  if(++this.clock%6)return
  const s=this.s
  for(const n of this.taps)if(s.graph.gone[n.id]||s.removed.has(n.id)){
   const code=2*n.lot+(n.utility==='water'?1:0)
   if(this.spent.has(code))continue
   this.spent.add(code)
   if(n.utility==='water')this.leak({x:n.x,y:.21,z:n.z})
   else this.cutPower(n,true)
  }
  for(let i=this.sparks.length-1;i>=0;i--)if((this.sparks[i].t-=.1)<=0)this.sparks.splice(i,1)
  for(let i=this.water.length-1;i>=0;i--){
   const w=this.water[i]
   w.age+=.1;w.jet=Math.max(0,w.jet-.1)
   // Water runs to the lowest storey, keeps rising while pressurized,
   // and then drains away. The same surface drives rendering and quenching.
   if(w.jet){
    w.r=Math.min(7.2,w.r+.112)
    w.level=Math.min(w.base+.44,w.level+.011)
   }else{
    w.level=Math.max(.033,w.level-.0028)
    w.r-=.018
    if(w.r<.16)this.water.splice(i,1)
   }
  }
  this.quench()
  this.flow()
  // Never traverse newly ignited entries in the same tick. The number
  // of expensive spatial searches and fractures per update is bounded.
  let queries=0,breaks=0
  for(const [i,f] of [...this.fires]){
   const p=s.n[i]
   if(s.graph.gone[i]||s.removed.has(i)){this.fires.delete(i);continue}
   f.age++
   const k=fuel[p.mat]
   const hp=s.graph.hp[i]
   const damage=.83*k*(f.age<9?.55:1)
   const soot=clamp(Math.floor(9*(1-(hp-damage)/s.graph.capacity[i])),1,9)
   this.chars.set(i,soot)
   if(this.chars.size>256)this.chars.delete(this.chars.keys().next().value)
   if(queries<3&&f.age%13===10){
    queries++
    const ember=(i+f.age)%4===0
    const to=xyz(f)
    if(ember){to.x+=1.33;to.y+=1.44;to.z+=.28}
    this.light(to,ember?1.55:1.1,1,true)
   }
   if(damage<hp){s.graph.hp[i]-=damage;continue}
   if(breaks++>=2)continue
   this.fires.delete(i)
   s.ensureLot(p.lot)
   s.hitMember(i,xyz(f),damage+.1,1.6)
  }
 }
 snapshot(){
  return {clock:this.clock,fires:Array.from(this.fires.values(),f=>({...f})),water:this.water.map(w=>({...w})),
   sparks:this.sparks.map(e=>({...e})),power:[...this.power],chars:[...this.chars]}
 }
}
