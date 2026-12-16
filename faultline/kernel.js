// One cavity profile is shared by all convex pieces intersected by a strike.
// If SIMD or Wasm is unavailable, keep the exact same profile in JavaScript.
import {binary} from './kernel-wasm.js?v=60'
const max=256,base=.8,lobes=14,cacheSize=32
const directions=new Map()
function circle(n){
 let xy=directions.get(n)
 if(!xy){
  xy=new Float64Array(n*2)
  for(let i=0;i<n;i++){
   const angle=2*Math.PI*i/n
   xy[i]=Math.cos(angle);xy[n+i]=Math.sin(angle)
  }
  if(directions.size>=16)directions.delete(directions.keys().next().value)
  directions.set(n,xy)
 }
 return xy
}

// In the local section the cutter is the union of a central disk and
// overlapping lobes. Every lobe center is inside the disk, so the outer
// zero of the union distance field always bounds one continuous cut.
function scalar(seed,radius,n,out){
 const xy=circle(n),unit=circle(64)
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 out.fill(base,0,n)
 for(let i=0;i<lobes;i++){
  const index=seed>>>26
  const offset=.63+rand()*.16,peak=.851+rand()*.278
  const x=unit[index]*offset,y=unit[64+index]*offset
  const term=peak*(peak-2*offset)
  for(let j=0;j<n;j++){
   const d=x*xy[j]+y*xy[n+j]
   if(d<=0)continue
   const det=d*d+term
   if(det>0)out[j]=Math.max(out[j],d+Math.sqrt(det))
  }
 }
 for(let i=0;i<n;i++)out[i]*=radius
}

export function createBoreKernel(useWasm=true){
 let wasm,active
 const fallback=new Float64Array(max)
 if(useWasm)try{
  const bytes=Uint8Array.from(atob(binary),c=>c.charCodeAt(0))
  const e=new WebAssembly.Instance(new WebAssembly.Module(bytes)).exports
  const args=new Float64Array(e.memory.buffer,e.buffer(),max*3+128)
  args.set(circle(64),max*3)
  wasm={args,run:e.bore,output:args.subarray(max*2,max*3)}
 }catch{/* Content policy or SIMD support. Use the reference implementation. */}
 let calls=0,cacheHits=0
 const cache=new Map()
 function bore(seed,radius,n){
  if(!Number.isSafeInteger(n)||n<3||n>max||!Number.isFinite(radius)||radius<=0)throw RangeError('Bad breach profile')
  calls++
  seed>>>=0
  const key=seed*512+n
  const prev=cache.get(key)
  if(prev&&prev.radius===radius){cacheHits++;return prev.values}
  let data=fallback
  if(wasm){
   if(active!==n){wasm.args.set(circle(n));active=n}
   wasm.run(seed,radius,n)
   data=wasm.output
  }else scalar(seed,radius,n,data)
  const values=new Float32Array(n)
  for(let i=0;i<n;i++)values[i]=data[i]
  if(cache.size>=cacheSize&&!prev)cache.delete(cache.keys().next().value)
  cache.set(key,{radius,values})
  return values
 }
 return {bore,kernelStats:()=>({backend:wasm?'Rust/WASM':'JS',calls,cacheHits})}
}
export const {bore,kernelStats}=createBoreKernel()
