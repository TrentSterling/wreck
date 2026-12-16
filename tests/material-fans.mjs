import assert from 'node:assert/strict'
import {Scene,PerspectiveCamera,Vector3,Matrix4} from '../docs/three.module.js'
import {makeFX} from '../docs/effects.js'
import {fracture} from '../docs/fracture.js'
import {impactSound} from '../docs/impact-sound.js'

const camera=new PerspectiveCamera()
camera.position.z=3
function hit(material,angle=0){
 const scene=new Scene(),fx=makeFX(scene,camera)
 const item={p:{w:2,h:.25,d:.04},current:new Matrix4().makeRotationZ(angle).scale(new Vector3(2,.25,.04))}
 fx.hit(new Vector3(0,0,.02),material,0x7c523f,1,item)
 fx.update(.016)
 const pool=scene.children.find(n=>n.geometry?.attributes.birth)
 const data=pool.geometry.attributes.birth.data.array
 const samples=[]
 for(let i=0;i<pool.geometry.instanceCount;i++){
  const [x,y,z]=data.slice(16*i+4,16*i+7)
  assert(Number.isFinite(x+y+z))
  samples.push({x,y:y-.47,z,k:data[16*i+11]})
 }
 fx.reset()
 assert.equal(pool.geometry.instanceCount,0)
 return samples
}
for(const angle of [0,Math.PI/2,Math.PI*.31]){
 const samples=hit('wood',angle)
 const parallel=samples.reduce((sum,{x,y})=>sum+Math.abs(x*Math.cos(angle)+y*Math.sin(angle)),0)
 const perp=samples.reduce((sum,{x,y})=>sum+Math.abs(x*Math.sin(angle)-y*Math.cos(angle)),0)
 assert(parallel>perp*4)
}
const glass=hit('glass')
assert(glass.some(p=>p.z<0)&&glass.some(p=>p.z>0))
assert(hit('metal').some(p=>p.k===4))
assert(hit('brick').some(p=>p.k===1))
const block={mat:'wood',w:.115,h:2.4,d:.089,core:true}
for(let i=0;i<80;i++){
 const pieces=fracture(block,new Vector3(0,Math.sin(i),.04),'hammer',i*17)
 const tip=pieces.filter(p=>p.zone).sort((a,b)=>b.volume-a.volume)[0]
 const next=fracture({...block,...tip,originalSize:[block.w,block.h,block.d]},new Vector3(),'impact',i*47)
 assert.equal(next.length,4)
 assert(Math.abs(next.reduce((sum,p)=>sum+p.volume,0)/tip.volume-1)<1e-8)
}
let scheduled=0
const ctx={
 currentTime:0,createBuffer:(n,length)=>{
  const channels=Array.from({length:n},()=>new Float32Array(length))
  return {getChannelData:i=>channels[i]}
 },
 createBufferSource:()=>({playbackRate:{},connect(){},start(){
  assert(this.buffer.getChannelData(0).every(v=>Number.isFinite(v)&&Math.abs(v)<1))
  scheduled++
 }}),
 createGain:()=>({gain:{setTargetAtTime(){}},connect(){}})
}
const play=impactSound(ctx,{},camera,(lo=0,hi=1)=>(lo+hi)/2)
for(const mat of ['metal','wood','glass','brick','concrete','roof']){
 for(const power of [.3,1]){
  play(new Vector3(),mat,power,true)
  ctx.currentTime+=.25
 }
}
assert.equal(scheduled,12)
console.log('Material sprays, 80 secondary timber cuts, 12 impact waveforms passed')
