import assert from 'node:assert/strict'
import * as T from '../docs/three.module.js'
import {buildRenderer} from '../docs/render.js'

global.document={createElement:()=>({getContext:()=>({createImageData:(w,h)=>({data:new Uint8Array(w*h*4)}),putImageData(){}})})}
const panel=(id,x,y,w,h,d,role='prop',mat='wood',z=-3)=>({id,x,y,z,w,h,d,mat,role,lot:0,core:false,color:0xb47953,rx:0,rz:0})
const nodes=[panel(0,0,1,4,.2,4,'floor'),panel(1,0,2,1.4,.08,.22),panel(2,4,1,.012,.44,.44,'skin','glass'),panel(3,25,1,.31,.16,.55)]
const view=buildRenderer(new T.Scene(),{nodes,lots:[[0,nodes.length]],edges:new Uint32Array(),sites:[{id:0,x:0,z:0}]})
const camera=new T.PerspectiveCamera(65,1,.1,200)
let time=0
const step=(n=1,dt=1/60)=>{
 for(let i=0;i<n;i++){view.draw(dt,camera,'high',dt);view.tape.sample(time+=dt)}
}
const start=p=>['drift',[p.id],[p.x,p.y,p.z],[p.x,p.y,p.z],[0,0,0,1],[0,.3,0],[2,8,1.1]]
const near=(a,b)=>assert(Math.abs(a-b)<.0001,a+' != '+b)
const item=i=>view.byId[i]
const y=i=>item(i).current.elements[13]
step()
view.accept(nodes.slice(1).map(start),[],0)
step(145)
assert.equal(view.drifting,0)
assert.equal(view.settled,3)
near(y(1),1.14);near(y(2),.008);near(y(3),.149)
const original=item(1).current.clone()
const recorded=time
view.accept([['hide',0]],[],0)
step(145)
near(y(1),.042)
const fallen=item(1).current.clone()
view.tape.open()
view.tape.seek(recorded)
near(y(1),1.14)
view.tape.close()
near(y(1),.042)
step(1010)
assert.equal(view.tape.pending.size,0)
assert.equal(view.tape.count,0)
assert.equal(view.settled,3)
near(y(1),.042)
near(item(1).current.determinant(),original.determinant())
assert(!item(1).hidden)
assert(item(1).current.equals(fallen)||item(1).current.elements.every((v,i)=>Math.abs(v-fallen.elements[i])<1e-5))
view.setX(true);step();assert(!view.batches.wood.visible);assert.equal(view.structure.count,0)
view.setX(false);step();assert.equal(view.batches.wood.count,2)
view.reset();step()
assert.equal(view.settled,0)
assert.equal(view.drifting,0)
near(y(1),2)
console.log('Debris volume, bed heights, support loss, replay, long-term retention and reset passed')

// A simulated sleeping handoff must retain its exact group transform, even
// when it is tilted on rubble rather than flat on the terrain.
const at=[1,.94,-1.7],q=new T.Quaternion().setFromEuler(new T.Euler(.25,.13,.21))
const handoff=start(nodes[1])
handoff[3]=at;handoff[4]=q.toArray();handoff.push(true)
view.accept([handoff],[],0)
step(60)
const matrix=new T.Matrix4().compose(new T.Vector3(...at),q,new T.Vector3(1.4,.08,.22))
matrix.elements.forEach((v,i)=>near(item(1).current.elements[i],v))
assert.equal(view.settled,1)
view.reset();step()
let next=nodes.length
function burst(count,landed=false){
 const changes=[]
 for(let j=0;j<count;j++){
  const p=panel(next++,(j%105)*.19-9,landed?.017:.37,.07,.03,.06,'skin','plaster',-6-Math.floor(j/105)*.19)
  p.faces=[{xyz:[-.035,.015,0,0,.015,.03,.035,.015,0]}]
  p.volume=.000085
  const release=start(p)
  if(landed)release.push(true)
  changes.push(['extra',p],release)
 }
 view.accept(changes,[],0)
}
burst(3100)
view.accept([start(nodes[1])],[],0)
step()
assert(view.drifting<=2560)
assert(!item(1).hidden)
step(140)
assert(view.settled>=2000)
assert.equal(view.drifting,0)
burst(2600,true)
step()
assert(view.settled<=4352)
assert(!item(1).hidden)
near(y(1),1.14)
camera.position.set(100,1.5,100)
step(150)
assert(view.settled<=3200)
view.reset()
assert.equal(view.settled,0)
assert.equal(view.drifting,0)
console.log('Sleeping handoff preserved and 5,700-fragment overload bounded')
