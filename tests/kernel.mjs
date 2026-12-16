import assert from 'node:assert/strict'
import {createBoreKernel} from '../docs/kernel.js'

const simd=createBoreKernel(), scalar=createBoreKernel(false)
assert.equal(simd.kernelStats().backend,'Rust/WASM')
assert.equal(scalar.kernelStats().backend,'JS')
let sum=0,samples=0,profiles=0
for(const n of [3,8,12,16,31,255,256]) {
 for(let k=0;k<512;k++) {
  const seed=Math.imul(k,2654435761)
  const radius=.01+k/75
  const values=simd.bore(seed,radius,n)
  assert.deepEqual(values,scalar.bore(seed,radius,n))
  assert.equal(values,simd.bore(seed,radius,n))
  const wider=simd.bore(seed,radius*1.1,n)
  for(let i=0;i<n;i++){
   const rho=values[i]/radius
   assert(rho>=.7999999&&rho<=1.13)
   assert(wider[i]>values[i])
   sum+=rho*rho
   samples++
  }
  profiles++
 }
}
assert.equal(simd.kernelStats().cacheHits,profiles)
const rms=Math.sqrt(sum/samples)
assert(rms>.94&&rms<.97)
for(const n of [2,1.2,257,NaN])assert.throws(()=>simd.bore(0,1,n),RangeError)
for(const r of [0,-1,NaN,Infinity])assert.throws(()=>simd.bore(0,r,12),RangeError)
console.log(profiles,'identical SIMD and scalar contours, normalized RMS',rms.toFixed(4))
if(process.argv.includes('--bench')){
 for(const n of [8,12,16,64]){
  for(const {bore,kernelStats} of [scalar,simd]){
   const times=[]
   let checksum=0
   for(let pass=0;pass<8;pass++){
    const t=performance.now()
    for(let i=0;i<10000;i++)checksum+=bore(Math.imul(i,2654435761),1,n)[0]
    if(pass)times.push((performance.now()-t)/10)
   }
   console.log(n,'rays',kernelStats().backend,times.sort((a,b)=>a-b)[3].toFixed(3),'µs/uncached profile',checksum.toFixed(2))
  }
 }
}
