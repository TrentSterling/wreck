import {strict as assert} from 'node:assert'
import {MeshPhongMaterial,Scene} from '../docs/three.module.js'
import {brickRenderer} from '../docs/brick-view.js'
import {Tape} from '../docs/tape.js'
import {brickRain} from '../docs/brick-rain.js'

const scene=new Scene()
const renderer=brickRenderer(scene,{clay:new MeshPhongMaterial()})
const tape=new Tape(a=>renderer.set(a.shard,a.current,null,a.hidden),a=>renderer.set(a.shard,a.current,null,true,true))
const rain=brickRain(renderer,tape),dt=1/60
const count=()=>scene.children.reduce((n,m)=>n+m.count,0)
function burst(n){
 const buf=new Float32Array(n*13)
 for(let i=0;i<n;i++)buf.set([0,1,0,.21,.071,.104,0xa6593a,Math.sin(i)*3,1,Math.cos(i)*3,7,-3,9],i*13)
 return buf
}
tape.sample(0)
rain.add(burst(32));rain.update(0);renderer.flush();tape.sample(.05)
assert.equal(count(),32)
const item=tape.frames[1].list[0];assert(item.p.id<0)
const frame=t=>{rain.update(dt);renderer.flush();tape.sample(t*dt+.05)}
frame(1);assert(item.current.elements[13]>1)
for(let i=2;i<=200;i++)frame(i)
const settled=item.current.elements
assert(Math.abs(settled[13]-.0375)<.0001)
assert(Math.abs(Math.abs(settled[5])-.071)<.0001)
rain.setX(true);assert(scene.children.every(m=>!m.visible));assert.equal(count(),32)
rain.setX(false);assert(scene.children.every(m=>m.visible));assert.equal(count(),32)
for(let i=201;i<=750;i++)frame(i)
assert.equal(count(),32)
assert(Math.abs(Math.abs(settled[5])-.071)<.0001)
for(const a of [...tape.frames[1].list])rain.take(a.p.id)
tape.sample(12.6,null,null,true)
assert.equal(count(),0)
tape.open();tape.seek(3);assert.equal(count(),32)
tape.seek(0);assert.equal(count(),0)
tape.seek(.05);assert.equal(count(),32);assert.equal(item.current.elements[13],1)
tape.close();assert.equal(count(),0)
for(let i=751;i<=1850;i++)frame(i)
assert.equal(item.shard.batch,null)

rain.reset();tape.reset();renderer.reset()
const many=burst(25000)
rain.add(many);rain.update(0);renderer.flush()
assert.equal(rain.count,648);assert.equal(count(),648)
const start=performance.now()
for(let i=0;i<180;i++){
 if(i%4===0)rain.add(many)
 frame(i);assert(count()<=648)
}
const elapsed=performance.now()-start
assert.equal(count(),648);assert(tape.frames.reduce((n,f)=>n+f.list.length,0)<=648*64)
for(const mesh of scene.children){
 for(const v of mesh.instanceMatrix.array)assert(Number.isFinite(v))
}
console.log('Overflow, settlement, X-ray, persistence, replay and cap pass. 648 active, 25k arrivals every fourth frame, CPU ms/frame',(elapsed/180).toFixed(3))
rain.reset();tape.reset();renderer.reset()
assert.equal(count(),0);assert.equal(rain.count,0)
