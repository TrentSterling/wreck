import {Simulation,init} from '../docs/simulation.js'
import {Features} from '../docs/features.js'
import {Tape} from '../docs/tape.js'
import {cityPlan} from '../docs/city.js'
import {buildStreet} from '../docs/street.js'
import * as T from '../docs/three.module.js'
import assert from 'node:assert/strict'
global.document={createElement(){
 return {getContext(){return new Proxy({
  canvas:this,createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
  createRadialGradient:()=>({addColorStop(){}})
 },{get:(o,k)=>o[k]||(()=>{})})}}
}}
await init()
const scene=new T.Scene(),street=buildStreet(scene,()=>{})
const s=new Simulation(cityPlan(),[],[4.25,.86,17.35]),f=new Features(s,street)
const v=(...a)=>new T.Vector3(...a),eye=v(0,2,10),dir=v(0,0,-1)
const steps=n=>{for(let i=0;i<n;i++){s.step();s.events=[];s.changes=[]}}
steps(10)
assert.equal(s.destroyed,0)
s.input.hero=true;s.input.fly=true
f.act('lift',eye,dir)
assert(s.held?.ids.length>1)
console.log('Lifted',s.held.ids.length,'members')
steps(4);f.act('smash',eye,dir)
assert(!s.held)
f.act('slam',eye,dir);steps(6);assert(!s.powers.diving)
f.act('fire',eye,dir)
f.act('water',v(8,0,5),dir,{direct:true})
f.act('blackout',eye,dir)
f.act('tornado',eye,dir)
f.act('spawn',eye,dir,{kind:'crane'})
f.act('drive',eye,dir,{arm:1,swing:1,throttle:.25})
const times=[]
for(let i=0;i<120;i++){
 const t=performance.now();s.step()
 const data=structuredClone(f.snapshot())
 assert(data.twister&&data.fleet.driving&&data.hazards.power.length&&data.hazards.water.length)
 times.push(performance.now()-t)
}
f.act('exit',eye,dir);f.act('clear',eye,dir)
assert(!s.fleet.driving&&!f.snapshot().twister)
console.log('Combined test, step plus snapshot clone p95 ms',times.sort((a,b)=>a-b)[113].toFixed(2),'members detached',s.destroyed)
s.dispose()
const tape=new Tape(()=>{},()=>{})
const part={current:new T.Matrix4(),rest:new T.Matrix4(),hidden:false}
for(let i=0;i<=400;i++){
 part.current.makeTranslation(i,0,0);part.hidden=i>360
 tape.mark(part);tape.sample(i/20,{},[],true)
}
tape.open()
assert.equal(tape.start,5)
tape.seek(12);assert.equal(part.current.elements[12],240);assert(!part.hidden)
tape.seek(16);assert.equal(part.current.elements[12],320)
tape.seek(5);assert.equal(part.current.elements[12],100)
tape.close();assert.equal(part.current.elements[12],400);assert(part.hidden)
console.log('15 s replay seeks and restores state')
