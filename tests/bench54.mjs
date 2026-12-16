// Run once per revision under the same Node and CPU load.
// node tests/bench54.mjs [path-to-checkout]  (defaults to this checkout)
// Measures worker-side city generation, setup, destruction and snapshot preparation.
// Excludes GPU, street decorations, browser message delivery and actual rendering.
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const root=process.argv[2]?pathToFileURL(resolve(process.argv[2])+'/'):new URL('../',import.meta.url)
let seed=54
Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
const [{Simulation,init},{cityPlan},{Vector3},{Features},{packFaces}]=await Promise.all(
 ['simulation','city','three.core','features','transfer'].map(m=>import(new URL('docs/'+m+'.js',root))))
const now=()=>performance.now(),ms=n=>+n.toFixed(2),v=(...a)=>new Vector3(...a)
const start=now()
await init()
const wasm=now(),plan=cityPlan(),built=now()
const site=plan.sites.find(s=>s.kind==='pier')
const s=new Simulation(plan,[],[site.x+1.12,1.01,site.z+3.96])
new Features(s,[])
console.log(JSON.stringify({wasmMs:ms(wasm-start),planMs:ms(built-wasm),initMs:ms(now()-built),lots:s.resident.size}))
function frame(){
 s.step()
 packFaces(s.changes)
 s.features.snapshot()
 s.events=[];s.changes=[]
}
// CPU totals help separate noisy scheduling on shared machines from simulation work.
const cpu=()=>{const d=process.threadCpuUsage?.()??process.cpuUsage();return (d.user+d.system)/1000}
function run(scene,count,fire){
 const times=[],initial=s.destroyed
 let peak=0
 const before=cpu()
 for(let i=0;i<count;i++){
  const t=now()
  fire(i)
  frame()
  times.push(now()-t)
  peak=Math.max(peak,s.bodies.size)
 }
 times.sort((a,b)=>a-b)
 const p=q=>ms(times[Math.ceil(count*q)-1])
 console.log(JSON.stringify({scene,count,cpuMs:ms(cpu()-before),p50Ms:p(.5),p95Ms:p(.95),maxMs:p(1),over16ms:times.filter(t=>t>1000/60).length,peak,detached:s.destroyed-initial,rejected:s.rejectedCuts,volumeError:s.cutError}))
 assert.equal(s.rejectedCuts,0)
 assert(s.cutError<1e-7)
 assert(s.destroyed>initial)
}
try{
 for(let i=0;i<25;i++)frame()
 const eye=v().copy(s.player.translation()).add(v(0,.795,0)),dir=v(-Math.sin(.405),.012,-Math.cos(.405)).normalize()
 run('North Quay column',120,i=>{if(i<=69&&i%23===0)s.fire(0,eye,dir)})
 run('North Quay gallery',90,i=>{
  if(i===0)for(const x of [-3.6,3.6,0])s.explode(v(site.x+x,2.6,site.z-1.35))
 })
 const t=now()
 s.travel(0,16)
 console.log(JSON.stringify({travelMs:ms(now()-t),lots:s.resident.size}))
 for(let i=0;i<24;i++)frame()
 run('Sycamore Street',90,i=>{if(i===0)for(const x of [-15,0,15,3.6,-3.6])s.explode(v(x,Math.abs(x)===3.6?2:1.6,4.3))})
}finally{s.dispose()}
