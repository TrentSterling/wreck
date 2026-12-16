// Stage a private build with the regular renderer, particle system and Rapier
// worker. The automation hooks never ship in the production page or worker.
import {cp,readFile,writeFile} from 'node:fs/promises'
import {join} from 'node:path'

const seed=`
let captureSeed=7197
Math.random=()=>((captureSeed=Math.imul(1664525,captureSeed)+1013904223>>>0)/4294967296)
`
const tick=`
 if(d.shot){
  const {travel,blasts,steps}=d.shot
  if(travel)sim.travel(...travel)
  for(const pos of blasts)sim.explode(new Vector3(...pos))
  for(let i=0;i<steps;i++)sim.step()
  send()
  return
 }
`
const photo=`
while(!ready)await new Promise(requestAnimationFrame)
graphics.value='high'
renderer.shadowMap.enabled=true
fx.mute(true)
const photograph=async({travel,blasts=[],steps=0,from,to,sunlight,fov,width,render=true})=>{
 const dt=steps/60
 camera.aspect=16/9
 camera.fov=fov
 camera.updateProjectionMatrix()
 camera.position.copy(eye.set(...from))
 camera.lookAt(...to)
 camera.updateMatrixWorld()
 sun.target.position.set(...to)
 sun.position.copy(sun.target.position).add(V(...sunlight))
 await new Promise((resolve,reject)=>{
  worker.onerror=e=>reject(new Error(e.message))
  worker.onmessage=({data:d})=>{
   try{
    if(d.error)throw Error(d.error)
    receive(d)
    resolve()
   }catch(e){reject(e)}
  }
  send({shot:{travel,blasts,steps}})
 })
 finish.air.advance(dt)
 fx.update(dt)
 houses.draw(1,camera,'high',dt)
 updateViews(extras,dt)
 if(!render)return
 if(canvas.width!==width||canvas.height!==width*9/16)renderer.setDrawingBufferSize(width,width*9/16,1)
 renderer.shadowMap.needsUpdate=true
 renderer.info.reset()
 finish.render(scene,camera,'high',false)
 if(renderer.getContext().isContextLost())throw Error('WebGL context lost')
 if(!stats[0])throw Error('Shot did not detach any pieces')
 return {jpg:canvas.toDataURL('image/jpeg',.90).split(',')[1],pieces:stats[0]}
}
globalThis.photograph=photograph
`

export const shots={
 house:{from:[5.3,3.7,15.1],to:[.46,3.73,3.9],sunlight:[-25,32,37],fov:46,travel:[0,12],
        hits:{0:[[2.25,2.28,4.14]],30:[[-2.27,2.02,4.14]],60:[[.1,3.18,1]]},still:9},
 card:{from:[4.3,3.12,13.4],to:[.36,2.84,3.9],sunlight:[-25,32,37],fov:44,travel:[0,12],
       hits:{0:[[2.25,2.28,4.14]],30:[[-2.27,2.02,4.14]],60:[[.1,3.18,1]]}},
 loading:{from:[-4.8,2.7,16.1],to:[-2.5,3.8,4.7],sunlight:[-16,24,38],fov:44,travel:[0,12],
       hits:{0:[[1.35,2.75,4.15]]},still:12}
}

// One output frame per three fixed simulation ticks, regardless of machine speed.
export function frame(name,t,width,render=true){
 const {from,to,sunlight,fov,travel,hits}=shots[name]
 return {from,to,sunlight,fov,travel:t===0?travel:null,blasts:hits[t]||[],steps:3,width,render}
}

export async function stage(destination){
 await cp(new URL('../docs/',import.meta.url),destination,{recursive:true})
 async function inject(file,marker,replacement){
  const path=join(destination,file)
  const source=await readFile(path,'utf8')
  if(!marker.test(source))throw Error('Capture hook no longer matches '+file)
  await writeFile(path,seed+source.replace(marker,replacement))
 }
 // Capture instruments the original modules, bypassing release bundles.
 const html=join(destination,'index.html')
 await writeFile(html,(await readFile(html,'utf8')).replace(/<script type="module">[\s\S]*?<\/script>/,'<script type="module" src="./game.js"></script>'))
 await inject('worker.js',/if\(!sim\|\|epoch!==d.epoch\)return/,'$&'+tick)
 await inject('game.js',/requestAnimationFrame\(loop\)\s*$/,photo)
}
