import assert from 'node:assert/strict'
import {Vector3} from '../docs/three.core.js'
import {splitPane,crackEdges} from '../docs/pane.js'

function volumeOf(faces){
 let volume=0
 for(const {xyz} of faces){
  const x=new Vector3().fromArray(xyz)
  for(let i=3;i<xyz.length-3;i+=3){
   const b=new Vector3().fromArray(xyz,i),c=new Vector3().fromArray(xyz,i+3)
   volume+=x.dot(b.cross(c))/6
  }
 }
 return volume
}
let cases=0
for(const [w,h,d] of [[3.6,2.6,.04],[.037,2.6,4.1],[3.2,.031,2.3],[.33,.72,.023]]){
 for(const partial of [false,true]){
  for(let seed=0;seed<25;seed++){
   const hit=new Vector3(w*(seed%5-2)/4,h*((seed/5|0)-2)/4,d*(seed%4-1.5)/3)
   const parts=splitPane({w,h,d},hit,partial,seed)
   assert.equal(parts.length,partial?27:10)
   assert.equal(parts.filter(p=>p.rim).length,partial?12:0)
   assert(parts.filter(p=>p.faces.length===5).length>=8)
   let volume=0
   for(const part of parts){
    assert(part.volume>0)
    assert(Math.abs(volumeOf(part.faces)-part.volume)<1e-8)
    if(part.rim)assert(Math.abs(volumeOf(crackEdges(part.faces))-part.volume)<1e-8)
    volume+=part.volume
   }
   assert(Math.abs(volume-w*h*d)<1e-8)
   cases++
  }
 }
}
console.log(cases,'pane cuts, oriented faces and volume conservation passed')
