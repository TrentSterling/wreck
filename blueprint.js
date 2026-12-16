import {buildHouse} from './houses.js'
export const structural = new Set(['foundation','floor','frame','roof'])
export function streetPlan(){
 const nodes=[],edges=[],lots=[]
 for(let h=0;h<3;h++){
  const offset=(h-1)*15,start=nodes.length
  function add(x,y,z,w,height,d,mat,color,role,rz=0,rx=0){
   const id=nodes.length
   if(!(w>0&&height>0&&d>0&&Number.isFinite(x+y+z+rx+rz)))throw Error('Bad element '+id)
   nodes.push({id,x:x+offset,y,z,w,h:height,d,mat,color,role,rz,rx,lot:h,core:structural.has(role)})
   return id
  }
  const link=(a,b)=>{if(a===b)return;if(!nodes[a]||!nodes[b])throw Error('Bad joint '+a+' '+b);edges.push(a,b)}
  buildHouse(h,add,link)
  // Street furniture and pickets are attached to their own ground anchors.
  const mx=-3.2
  const post=add(mx,.51,9.85,.115,1.04,.115,'wood',0xd7ae78,'foundation')
  let box=add(mx,1.13,9.88,.29,.26,.53,'metal',h===1?0x293843:0x96382a,'prop')
  link(box,post);link(box,add(mx,1.135,10.16,.25,.2,.033,'metal',0x485761,'trim'))
  link(box,add(mx+.16,1.3,9.94,.025,.29,.04,'metal',0xe74423,'trim'))
  link(box,add(mx+.16,1.42,9.98,.03,.077,.13,'metal',0xff4121,'trim'))
  for(let side=0;side<(h===2?2:1);side++){
   const x=side?7.45:-7.45
   for(let b=0;b<6;b++){
    const z=-6+b*2.24, pole=add(x,.71,z,.135,1.42,.135,'paint',0xefe5cb,'foundation')
    let rail=add(x,.85,z+1.12,.075,.12,2.21,'wood',0xd8bc94,'prop');link(rail,pole)
    link(pole,add(x,.32,z+1.12,.075,.1,2.21,'wood',0xd8bc94,'prop'))
    for(let i=0;i<11;i++)link(rail,add(x+.065,.64,z+.15+i*.194,.055,1.16,.153,'paint',0xf7efd8,'trim'))
   }
  }
  utilities(nodes,add,link)
  lots.push([start,nodes.length])
 }
 return {nodes,edges:new Uint32Array(edges),lots}
}

// Grounded service pedestals have their own support chain. Every control is
// part of the breakable graph, including the fuse indicator and valve handle.
export function utilities(nodes,add,link){
 const z=6.67,x=4.94
 function mount(base,offset,y,dz,w,h,d,c,utility){
  const id=add(offset,y,z+dz,w,h,d,'metal',c,'prop')
  if(utility)nodes[id].utility=utility
  link(base,id);return id
 }
 const pad=add(x,.06,z,.684,.12,.525,'concrete',0xb4afa2,'foundation')
 const cabinet=mount(pad,x,.553,0,.51,.866,.352,0x40596b,'blackout')
 mount(cabinet,x,.995,0,.578,.062,.416,0x294250)
 const door=mount(cabinet,x,.581,.194,.461,.713,.036,0x76918e,'blackout')
 mount(door,x,.696,.226,.33,.164,.035,0x182836)
 const led=mount(door,x,.697,.249,.255,.074,.014,0x76ffcd,'blackout')
 nodes[led].lamp=true
 for(let j=0;j<3;j++)mount(door,x,.344+j*.052,.223,.289,.024,.022,0x213947)
 const flange=add(-x,.061,z,.376,.122,.364,'concrete',0xc2b6a4,'foundation')
 const riser=mount(flange,-x,.473,0,.158,.702,.155,0x1985ae,'water')
 const valve=mount(riser,-x,.756,.064,.219,.217,.323,0x166687,'water')
 mount(valve,-x,.756,.263,.187,.186,.075,0x97c4cf)
 mount(valve,-x,.909,0,.072,.094,.077,0x8199a8)
 mount(valve,-x,.982,0,.371,.054,.099,0xf14b24,'water')
}
