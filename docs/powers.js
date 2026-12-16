import {Vector3} from './three.core.js'
const v=(...a)=>new Vector3(...a)
export class Powers{
 constructor(sim){this.s=sim;this.next=0;this.diving=false;this.rush=0}
 shock(at,radius,power,force){
  const s=this.s
  s.radial(at,radius,power,force,false)
  s.scenery.blast(at,radius,power,force)
  s.fleet.blast(at,radius,power,force)
  s.emit('shock',at,null,radius)
 }
 act(cmd,eye,dir,{xray}={}){
  const s=this.s
  if(cmd==='lift'){
   if(s.held){this.throw(dir);return}
   const hit=s.cast(eye,dir,32,xray)
   if(!hit)return s.events.push(['note','Aim at a wall, tree or vehicle'])
   const {id,point,collider}=hit
   if(id==null){
    const rb=s.fleet.pick(collider)||s.scenery.pick(collider)
    if(rb)s.held={rb,external:true}
   }else if(s.owners[id])s.held=s.owners[id]
   else if(s.n[id].anchored)s.held=s.pluck(s.n[id])
   else{
    // Tear out a compact connected section. Preserve all fasteners within it.
    const a=s.graph,ids=new Set([id]),lot=s.n[id].lot
    for(const i of ids)a.each(i,j=>{
     if(ids.size<28&&!a.gone[j]&&!s.removed.has(j)&&s.n[j].lot===lot&&s.n[j].role!=='foundation'&&point.distanceToSquared(s.n[j])<11)ids.add(j)
    })
    for(const i of ids){
     a.each(i,(j,k)=>{if(!ids.has(j))a.cut(k)})
     a.gone[i]=1
    }
    s.destroyed+=ids.size;s.changes.push(['gone',[...ids]])
    s.held=s.create([...ids]);s.settle(lot)
   }
   if(!s.held)return s.events.push(['note','Try a loose object or a building'])
   if(s.held.frozen)s.wake(s.held)
   s.holdDist=6.6;s.emit('creak',point,null,.8)
   s.events.push(['note','Holding · Click to throw'])
   return
  }
  if(cmd==='smash'&&s.held){this.throw(dir);return}
  if(s.tick<this.next)return
  if(cmd==='slam'){this.diving=true;this.next=s.tick+45;return}
  const hit=s.cast(eye,dir,26,xray,true)
  this.shock(hit?.point||eye.clone().addScaledVector(dir,6),hit&&hit.distance<5?4.35:3.2,147,22)
  this.next=s.tick+18
 }
 throw(dir){
  const s=this.s,rb=s.held.rb
  if(rb.isValid()){
   rb.setLinvel(dir.clone().multiplyScalar(36),true)
   rb.setAngvel(v(1.7,.1,-.3),true)
   s.emit('whoosh',v().copy(rb.translation()),null,.9)
  }
  s.held=null
 }
 step(){
  const s=this.s,t=v().copy(s.player.translation())
  if(s.fleet.driving||!s.input.hero){this.diving=false;return}
  if(this.diving){
   const hit=s.cast(t,v(0,-1,0),1.9,false,true)
   if(hit||t.y<=1.8){
    const p=hit?.point||t.setY(.08)
    this.diving=false;s.vert=0
    s.player.setNextKinematicTranslation(v(p.x,p.y+.95,p.z))
    this.shock(p,6.1,226,25)
   }else s.player.setNextKinematicTranslation(t.add(v(0,-1,0)))
   return
  }
  if(s.input.rush&&s.tick>=this.rush){
   const [x,z]=s.input.move,d=v(x,s.input.lift||0,z)
   if(d.lengthSq()<2)return
   d.normalize();t.y+=.28
   const hit=s.cast(t,d,2.6,false,true)
   if(hit&&(hit.id!=null&&!s.owners[hit.id]||s.scenery.owns(hit.collider)||s.fleet.pick(hit.collider))){
    this.shock(hit.point,2.25,165,19)
    this.rush=s.tick+6
   }
  }
 }
}
