import assert from 'node:assert/strict'
import * as T from '../docs/three.module.js'
import {damageView} from '../docs/scars.js'
import {Tape} from '../docs/tape.js'
import {deformGeometry} from '../docs/dent-mesh.js'
const hit=[0,0,.055,2,.48,1]
const plate={id:12,w:2.4,h:.4,d:.11,mat:'metal',color:0x3b5245}
const geo=deformGeometry(plate,[hit])
const {rest,position,normal}=geo.attributes
assert(normal.array.every(Number.isFinite))
let depth=0
const seam=new Map()
for(let i=0;i<position.count;i++){
 const before=new T.Vector3().fromBufferAttribute(rest,i),after=new T.Vector3().fromBufferAttribute(position,i)
 const key=before.toArray().join(',')
 if(seam.has(key))assert(seam.get(key).distanceTo(after)<1e-7)
 seam.set(key,after)
 depth=Math.max(depth,before.z-after.z)
 if(Math.abs(before.x)>.5)assert(before.distanceTo(after)<1e-6)
}
assert(depth>.16&&depth<.2)
const scene=new T.Scene(),tex={map:new T.DataTexture()}
const view=damageView(scene,{metal:tex,concrete:tex}),tape=new Tape(a=>view.show(a,false),()=>{})
const target={p:plate,idx:0,current:new T.Matrix4().makeScale(plate.w,plate.h,plate.d)}
target.rest=target.current
const record=(t,hits)=>{if(hits)view.stain(target,hits);view.show(target,false);tape.mark(target);tape.sample(t,{},[],true)}
record(0);record(1,[hit]);record(2,[hit,[.6,0,.055,2,.48,1]])
assert.equal(scene.children.length,1)
tape.open();tape.seek(1);assert.equal(scene.children[0].version,1)
tape.seek(0);assert.equal(scene.children[0].visible,false)
tape.close();assert.equal(scene.children[0].version,2)
view.show(target,true);assert(!scene.children[0].visible)
view.reset();assert.equal(scene.children.length,0)
const column={p:{...plate,mat:'concrete',core:true,w:.5,h:4,d:.5},idx:0,current:new T.Matrix4()}
view.stain(column,[[0,0,.25,2,.35,1]]);view.show(column,false)
assert.equal(scene.children[0].children[0].count,4)
view.reset()
console.log('Deformation seams, replay, X-ray, embedded rods, reset passed')
