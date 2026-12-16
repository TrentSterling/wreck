// Static oriented boxes are packed by four as center XYZ, half-extents XYZ.
// See bench-vector.mjs for the source WAT and the Three.js reference check.
const code = 'AGFzbQEAAAABCgFgBX99fX19AX8CCgEDZW52AW0CAAEDAgEABwcBA3J1bgAACsECAb4CAgR/BnsgACEHIAH9EyEJIAL9EyEKIAP9EyELIAT9EyEMA0D9DAAAAAAAAAAAAAAAAAAAAAAhDv0MAAAAAAAAAAAAAAAAAAAAACAF/QAEACAJ/eUB/eABIAX9AAQw/eUB/esBIQ0gDiANIA395gH95AEhDv0MAAAAAAAAAAAAAAAAAAAAACAF/QAEECAK/eUB/eABIAX9AARA/eUB/esBIQ0gDiANIA395gH95AEhDv0MAAAAAAAAAAAAAAAAAAAAACAF/QAEICAL/eUB/eABIAX9AARQ/eUB/esBIQ0gDiANIA395gH95AEhDiAOIAz9Rf2kASEIIAgEQANAIAcgBiAIaGo2AgAgB0EEaiEHIAggCEEBa3EhCCAIDQALCyAGQQRqIQYgBUHgAGohBSAFIABJDQALIAcgAGtBAnYL'
let kernel
function compile(){
  if(kernel===undefined) {
    try {kernel = new WebAssembly.Module(Uint8Array.from(atob(code),c=>c.charCodeAt(0)))}
    catch {kernel=null}
  }
  return kernel
}

// The returned indices reference a scratch buffer until the next query.
// Conservative padding in metres prevents missed grazing hits at street scale.
export function makeFilter(nodes,useSIMD=true){
  const padded=Math.ceil(nodes.length/4)*4
  const bytes=padded*28, end=padded*24
  let buffer, run
  if(padded && useSIMD && compile()){
    try {
      const m=new WebAssembly.Memory({initial:Math.ceil(bytes/65536)})
      run=new WebAssembly.Instance(kernel,{env:{m}}).exports.run
      buffer=m.buffer
    } catch {run=null}
  }
  buffer??=new ArrayBuffer(bytes)
  const a=new Float32Array(buffer,0,padded*6), out=new Uint32Array(buffer,end,padded)
  for(let i=0;i<padded;i++){
    const k=(i>>2)*24+(i&3)
    if(i>=nodes.length){a[k]=Infinity;continue}
    const {x,y,z,w,h,d,rz=0,rx=0}=nodes[i]
    const c=Math.abs(Math.cos(rz)),s=Math.abs(Math.sin(rz))
    const u=Math.abs(Math.cos(rx)),v=Math.abs(Math.sin(rx))
    const projected=s*w+c*h
    a[k]=x; a[k+4]=y; a[k+8]=z
    a[k+12]=.5*(c*w+s*h)
    a[k+16]=.5*(u*projected+v*d)
    a[k+20]=.5*(v*projected+u*d)
  }
  function scalar(x,y,z,r2){
    let count=0
    for(let i=0,k=0;i<padded;i+=4,k+=24){
      for(let j=0;j<4;j++){
        const p=k+j
        const dx=Math.max(0,Math.abs(a[p]-x)-a[p+12])
        if(dx*dx>r2)continue
        const dy=Math.max(0,Math.abs(a[p+4]-y)-a[p+16])
        const dz=Math.max(0,Math.abs(a[p+8]-z)-a[p+20])
        if(dx*dx+dy*dy+dz*dz<=r2)out[count++]=i+j
      }
    }
    return count
  }
  function filter(x,y,z,r){
    const r2=(r+1e-5)**2
    const count=run?run(end,x,y,z,r2):scalar(x,y,z,r2)
    return out.subarray(0,Math.min(count,nodes.length))
  }
  filter.mode=run?'WASM SIMD':'JS'
  return filter
}
