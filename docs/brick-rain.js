import {Box3,Matrix4,Quaternion,Ray,Vector3} from './three.core.js'

const limit=648,stride=13
const yAxis=new Vector3(0,1,0),spin=new Quaternion(),size=new Vector3()

// Match the two raised sidewalk bands of each street block.
function ground(x,z){
 const u=Math.abs(x-60*Math.round(x/60)),v=Math.abs(z+12-56*Math.round((z+12)/56))
 return u<26&&v<24&&(u>=24||v>=22)?.069:.002
}

// Height of a tumbling oriented box above its lowest corner.
function extent({p,q:{x,y,z,w}}){
 return p.w*Math.abs(x*y+z*w)+p.h*Math.abs(.5-x*x-z*z)+p.d*Math.abs(y*z-x*w)
}

// Settle on the nearest bed face, retaining the heading of the long edge.
function flatten(b){
 const q=b.q
 const heading=b.p.w>b.p.d
  ?Math.atan2(q.w*q.y-q.x*q.z,.5-q.y*q.y-q.z*q.z)
  :Math.atan2(q.w*q.y+q.x*q.z,.5-q.x*q.x-q.y*q.y)
 b.flat=new Quaternion().setFromAxisAngle(yAxis,heading)
 if(q.x*q.x+q.z*q.z>.5){
  if(b.p.w>b.p.d)spin.set(1,0,0,0)
  else spin.set(0,0,1,0)
  b.flat.multiply(spin)
 }
}

function advance(b,dt){
 const {pos,v,q}=b
 pos.addScaledVector(v,dt)
 pos.y-=6.75*dt*dt;v.y-=13.5*dt
 q.premultiply(spin.setFromAxisAngle(b.axis,dt*b.speed))
 const contact=ground(pos.x,pos.z)+extent(b)
 if(pos.y>contact||v.y>0)return
 pos.y=contact
 if(b.hops>=2||v.y> -1.65){flatten(b);return}
 b.hops++
 const flick=.08*v.y
 v.x=.46*v.x+flick*b.axis.z;v.z=.46*v.z-flick*b.axis.x
 v.y*=-.24;b.speed*=.51
}

// Visual overflow shares the instanced mesh used by interactive masonry.
// Sample the whole burst before creating any objects. A long collapse can't
// allocate a new set of 648 replay tracks on every simulation tick.
export function brickRain(bricks,tape){
 const live=[],piles=new Map(),buffer=new Float32Array(limit*stride)
 let serial=0,seen=0,credit=limit,xray=false,seed=5137
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function add(data){
  const cap=Math.floor(credit)
  if(!cap)return
  for(let k=0;k+stride<=data.length;k+=stride){
   const slot=++seen<=cap?seen-1:Math.floor(random()*seen)
   if(slot>=cap)continue
   for(let j=0;j<stride;j++)buffer[slot*stride+j]=data[k+j]
  }
 }
 function spawn(k){
  const a=buffer,p={id:--serial,clay:true,mat:'brick',w:a[k+3],h:a[k+4],d:a[k+5],color:a[k+6]}
  const pos=new Vector3().fromArray(a,k),q=new Quaternion(),v=new Vector3().fromArray(a,k+7)
  const axis=new Vector3().fromArray(a,k+10),speed=Math.min(14,axis.length())
  const rest=new Matrix4().compose(pos,q,size.set(p.w,p.h,p.d))
  const item={p,rest,current:rest.clone(),shard:bricks.add(p),hidden:false,detached:true,idx:-1}
  live.push({p,item,pos,q,v,axis:axis.normalize(),speed,hops:0,age:0,flat:null,level:0})
 }
 function hide(a){
  a.hidden=true;tape.mark(a);bricks.set(a.shard,a.current,null,true)
 }
 // Query only on a grab. A cheap bounding sphere rejects most of the burst
 // before testing the ray against each surviving brick's rotated box.
 const ray=new Ray(),local=new Ray(),inv=new Quaternion(),box=new Box3(),hit=new Vector3()
 function pick(eye,dir,range){
  if(tape.active||xray||!live.length||!(range>0)||!dir.lengthSq())return null
  ray.origin.copy(eye);ray.direction.copy(dir).normalize()
  let best=null,distance=range
  for(const b of live){
   if(b.age<.075||b.item.hidden||!b.item.shard.visible)continue
   const {w,h,d}=b.p
   if(ray.distanceSqToPoint(b.pos)>(w*w+h*h+d*d)*.25)continue
   inv.copy(b.q).invert()
   local.origin.subVectors(eye,b.pos).applyQuaternion(inv)
   local.direction.copy(ray.direction).applyQuaternion(inv)
   box.max.set(w*.5,h*.5,d*.5);box.min.copy(box.max).negate()
   if(!local.intersectBox(box,hit))continue
   const t=hit.distanceTo(local.origin)
   if(t<=distance){best=b;distance=t}
  }
  if(!best)return null
  const {p:{id:key,w,h,d,color},pos,q}=best
  return {key,distance,point:ray.at(distance,hit).toArray(),pos:pos.toArray(),q:q.toArray(),w,h,d,color}
 }
 // Only retire the visual when the worker has actually allocated a body.
 // Keep its replay track until the last frame referencing it expires.
 function take(key){
  if(tape.active)return false
  const i=live.findIndex(b=>b.p.id===key)
  if(i<0)return false
  hide(live[i].item);live.splice(i,1)
  return true
 }
 function update(dt,eye){
  if(tape.active)return
  const count=Math.min(seen,Math.floor(credit))
  if(!count&&dt<=0)return
  const skip=Math.max(0,live.length+count-limit)
  // Only reclaim slots when new rubble needs them. Prefer distant,
  // settled bricks, preserving full-size contact and pickup until release.
  if(skip&&eye){
   for(const b of live)b.rank=(b.flat?30:0)+Math.min(20,b.age)+Math.min(100,b.pos.distanceToSquared(eye)*.035)
   live.sort((a,b)=>b.rank-a.rank)
  }
  for(let i=0;i<count;i++)spawn(i*stride)
  seen=0;credit=Math.min(limit,credit-count+dt*235)
  piles.clear()
  let n=0
  for(let i=0;i<live.length;i++){
   const b=live[i],{p,item,pos,q}=b
   b.age+=dt
   if(i<skip){hide(item);continue}
   live[n++]=b
   if(!b.flat){
    // Bound substeps when a large collapse stalls the renderer.
    const steps=Math.min(5,Math.ceil(dt*45))
    for(let j=0;j<steps&&!b.flat;j++)advance(b,dt/steps)
   }
   if(b.flat){
    // Rebuild only the shallow local height field. When lower bricks
    // expire, their neighbours settle down rather than hanging in space.
    const key=Math.floor(pos.x*7)*4096+Math.floor(pos.z*7)
    const height=piles.get(key)||0
    piles.set(key,Math.min(.21,height+p.h*.90))
    const target=ground(pos.x,pos.z)+height
    if(b.level===1&&Math.abs(pos.y-target-p.h*.5)<.0001)continue
    const prev=b.level
    b.level=Math.min(1,prev+dt*6)
    if(prev<1)q.slerp(b.flat,(b.level-prev)/(1-prev))
    const h=target+extent(b)
    pos.y+=Math.max(-dt*1.9,Math.min(dt*1.9,h-pos.y))
   }
   item.current.compose(pos,q,size.set(p.w,p.h,p.d))
   tape.mark(item)
   if(!xray)bricks.set(item.shard,item.current,null,false)
  }
  live.length=n
 }
 function setX(on){
  xray=on
  for(const {item} of live)bricks.set(item.shard,item.current,null,on||item.hidden)
 }
 function reset(){
  live.length=0;piles.clear();serial=seen=0;credit=limit;seed=5137
 }
 return {add,update,pick,take,setX,reset,get count(){return live.length}}
}
