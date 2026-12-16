import {lab} from './lab.js?v=60'
import {pier} from './pier.js?v=56'
import {foundry} from './foundry.js'
import {gantry} from './gantry.js'
import {streetPlan,structural,utilities} from './blueprint.js'
import {districts} from './layout.js?v=60'
import {buildCottage} from './cottages.js'
import {buildUrban} from './urban.js'

export function cityPlan(){
 const it=citySteps()
 let r=it.next()
 while(!r.done)r=it.next()
 return r.value
}
export function* citySteps(){
 const original=streetPlan(),{nodes,lots}=original,edges=Array.from(original.edges)
 for(let h=3;h<districts.length;h++){
  if(h%4===0)yield
  const site=districts[h],start=nodes.length,{x:cx,z:cz,kind,seed,facing}=site
  function add(x,y,z,w,height,d,mat,color,role,rz=0,rx=0,shape){
   const id=nodes.length
   if(!(w>0&&height>0&&d>0&&Number.isFinite(x+y+z+rx+rz)))throw Error('Bad member '+id+' at '+site.address)
   // Rotate reverse lots by half a turn so their signs face the street.
   nodes.push({id,x:x*facing+cx,y,z:cz+z*facing,w,h:height,d,mat,color,role,rz:rz*facing,rx:rx*facing,lot:h,shape,core:structural.has(role)})
   return id
  }
  const link=(a,b)=>{
   if(a<start||b<start||!nodes[a]||!nodes[b])throw Error('Bad joint in '+site.address)
   if(a!==b)edges.push(a,b)
  }
  const build=(kind==='ranch'||kind==='villa')?buildCottage:buildUrban
  if(kind==='foundry')foundry(add,link)
  else if(kind==='pier')pier(add,link,(slab,seat,posts,nose,level,anchors)=>{
   nodes[slab].span={seat,posts,nose,level}
   for(const i of [seat,...anchors])nodes[i].reinforced=true
   for(const i of posts)nodes[i].tier=level
  })
  else if(kind==='gantry')gantry(add,link)
  else if(site.lab)lab(add,link)
  else build(kind,seed,add,link)
  if(kind==='pier')for(let i=start;i<nodes.length;i++){
   const p=nodes[i]
   if(p.role==='frame'&&p.h>2&&p.w===.56)p.galleryPost=true
  }
  utilities(nodes,add,link)
  lots.push([start,nodes.length])
 }
 return {nodes,edges:new Uint32Array(edges),lots,sites:districts}
}
