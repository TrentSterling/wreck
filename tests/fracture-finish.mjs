import assert from 'node:assert/strict'
import * as T from '../docs/three.module.js'
import {materials} from '../docs/materials.js'
import {damageView} from '../docs/scars.js'
import {shardRenderer} from '../docs/shard-render.js'
import {airPass} from '../docs/light-shafts.js'

global.document={createElement:()=>({getContext:()=>({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData(){}})})}
const mats=materials(),scene=new T.Scene()
const view=damageView(scene,mats),shards=shardRenderer(scene,mats)
const hits=[[0,0,.1,2,.36,.6]]
const responses=new Set(),cuts=new Set()
let page
for(const [mat,expected] of Object.entries({wood:null,metal:null,concrete:80,plaster:81,clay:82})){
 const p={mat,id:cuts.size+1,w:.65,h:.85,d:.2,x:0,y:0,z:0,color:0xbb9966}
 const a={p,idx:0,current:new T.Matrix4()}
 view.stain(a,hits);view.show(a,false)
 const shader={...T.ShaderLib.phong,uniforms:{}}
 scene.children.at(-1).material.onBeforeCompile(shader)
 const {batch,slot}=shards.add({...p,scars:hits,faces:[{cut:true,xyz:[0,0,0,.25,0,0,.25,.2,0]}]})
 page??=batch
 assert.equal(batch,page,'all opaque cuts share one draw')
 const start=batch.starts[slot],end=batch.starts[slot+1]
 assert(end>start)
 const layer=batch.slotLayer.getY(start)
 if(expected!==null)assert.equal(layer,expected)
 const data=batch.scars.image.data,offset=slot*52
 assert.equal(data[offset+1],shader.uniforms.ductile.value)
 assert.equal(data[offset+2],shader.uniforms.grainAxis.value)
 assert.equal(data[offset+2],1)
 responses.add(data[offset+1]);cuts.add(layer)
}
assert.equal(responses.size,5)
assert.equal(cuts.size,5)
shards.reset();view.reset()

let uniforms
const renderer={setRenderTarget(){},render(mesh){uniforms=mesh.material.uniforms}}
const light={position:new T.Vector3(1,2,3),target:new T.Object3D(),shadow:{map:{depthTexture:{compareFunction:T.LessEqualCompare}}}}
const air=airPass(renderer,new T.BufferGeometry(),'',{highDetail:{value:true}},light)
air.render(new T.Vector2(128,128),new T.PerspectiveCamera(),new T.OrthographicCamera())
assert.equal(uniforms.turbulenceMap.value.image.data.byteLength,4096)
air.burst(new T.Vector3(),.7)
air.advance(.16)
assert(uniforms.hasPlume.value&&uniforms.density.value.x>0)
air.advance(10)
assert(!uniforms.hasPlume.value)
air.reset()
assert.equal(uniforms.wind.value,0)
air.dispose()
console.log('Five distinct cut surfaces in one batch, matching scar response, dust expiry and reset passed')
