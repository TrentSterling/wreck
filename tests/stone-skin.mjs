// The rendered cut, independently of the physics hull, should fill exactly
// the source box. Check cap seams, signed volume and centroid, including a
// second cut made after the fragment switches its local coordinate system.
import assert from 'node:assert/strict'
import {Vector3} from '../docs/three.core.js'
import {fracture} from '../docs/fracture.js'
import {roughFaces} from '../docs/scar-pieces.js'
import {gravelAtlas} from '../docs/stone-skin.js'

const v=()=>new Vector3()
const tile=gravelAtlas()
assert.equal(tile,gravelAtlas())
assert(tile.generateMipmaps)
const levels=new Set()
for(let i=0;i<tile.image.data.length;i+=4)levels.add(tile.image.data[i+1])
assert(levels.size>155)
const a=v(),b=v(),c=v(),area=v()
let frames=0
for(const k of [0,1,2])for(const mode of ['blast','hammer'])for(const edge of [0,1.534]){
 const dims=[.46,.42,.44];dims[k]=3.3
 const [w,h,d]=dims
 const p={mat:'concrete',core:true,role:'frame',w,h,d}
 const impact=v().setComponent(k,edge)
 const parts=fracture(p,impact,mode,3213)
 let total=0,coarse=0,vertices=0,shared=0
 const links=new Map(),moment=v()
 const inspect=(part,off)=>{
  const f={...p,...part,originalSize:dims,uvOffset:off.toArray(),scars:mode==='hammer'?[[0,0,.22,2,.35,1]]:null}
  const before=JSON.stringify(f.faces)
  const faces=roughFaces(f)
  assert.equal(before,JSON.stringify(f.faces))
  coarse+=f.faces.length
  let vol=0
  for(const {xyz,cut} of faces){
   vertices+=xyz.length-6
   for(let j=0;j<xyz.length;j+=3){
    a.fromArray(xyz,j).add(off)
    for(let q=0;q<3;q++)assert(Math.abs(a.getComponent(q))<=dims[q]/2+1e-6)
    if(cut){
     const key=a.toArray().map(x=>Math.round(x*1e5)).join('/')
     if(links.has(key)&&links.get(key)!==f)shared++
     links.set(key,f)
    }
   }
   for(let j=3;j<xyz.length-3;j+=3){
    a.fromArray(xyz).add(off);b.fromArray(xyz,j).add(off);c.fromArray(xyz,j+3).add(off)
    const cell=a.dot(area.crossVectors(b,c))/6
    vol+=cell
    moment.addScaledVector(a.add(b).add(c),cell/4)
   }
  }
  assert(vol>0)
  total+=vol
 }
 const largest=parts.reduce((a,b)=>a.volume>b.volume?a:b)
 for(const part of parts){
  if(part!==largest)inspect(part,part.offset)
  else{
   const children=fracture({...p,...part},v(),'impact',771)
   assert(children.length>1)
   for(const child of children)inspect(child,child.offset.clone().add(part.offset))
  }
 }
 assert(shared>coarse)
 assert(vertices<12000)
 assert(Math.abs(total-w*h*d)<1e-6)
 assert(moment.length()<1e-6)
 frames++
}
console.log('Concrete aggregate relief, recuts, volume and centroid passed on',frames,'pier cases')
