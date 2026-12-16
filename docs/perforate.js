import {bore} from './kernel.js?v=60'
import {Vector3} from './three.core.js'
import {convexSource,splitConvex,convexSolid} from './fracture.js?v=60'

const dims=p=>p.originalSize||[p.w,p.h,p.d]
export function breachRadius(p,mode='hammer'){
 const B=[...dims(p)].sort((a,b)=>a-b)[1]
 if(mode==='blast')return .62
 const brittle=p.mat==='plaster'||p.mat==='roof'
 return mode==='impact'?.28:Math.max(.08,Math.min(B*.34,brittle?.246:.22))
}

// Cut the same aperture through every convex cell it touches. The outline,
// taper and RNG sequence are in the original member's axes even on recuts.
// Only the local plug and its chipped lip are ejecta. Outside the cut we
// retain both the original skin and old fracture faces on the solid pieces.
export function perforate(p,hit,mode='hammer',seed=187,radius=breachRadius(p,mode),extent=radius,axis){
 if(!(radius>0&&Number.isFinite(radius)))return []
 const size=dims(p),k=axis??size.indexOf(Math.min(...size)),u=(k+1)%3,v=(k+2)%3
 const local=[p.w,p.h,p.d],D=size[k],R=radius
 const x=hit.getComponent(u),y=hit.getComponent(v),z=-(p.uvOffset?.[k]||0)
 if(Math.abs(x)>local[u]*.5+R*1.4||Math.abs(y)>local[v]*.5+R*1.4)return []
 const orientation=hit.getComponent(k)>=z?1:-1
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const n=new Vector3(),parts=[]
 function cut(cell,a,b,dist=0,slope=0){
  n.setComponent(u,a);n.setComponent(v,b);n.setComponent(k,slope)
  return splitConvex(cell,n,a*x+b*y+slope*z+dist)
 }
 function emit(cell,zone=0){
  const piece=convexSolid(cell,zone)
  if(piece)parts.push(piece)
 }
 // Bound the cut first. A contact on a long wall can't turn a tiny chip
 // into a triangle spanning the entire facade. Leave room for metal curl.
 let block=convexSource(p)
 // Keep the outside box and all radial seams fixed when a hammer opens
 // successive rings. This bounds recuts to the old lip's convex cells.
 const metal=p.mat==='metal',span=extent*(metal?2.6:1.46)
 for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){
  const [inside,outside]=cut(block,a,b,span)
  if(!inside)return []
  emit(outside,1);block=inside
 }
 const mineral=p.mat==='concrete'||p.mat==='plaster',bevel=mineral||p.mat==='roof'
 const steps=metal?(extent>.34?16:12):mineral?(axis!=null?16:extent>.34?12:8):8,quarter=steps/4
 const corners=[],profile=mineral?bore(seed,R,steps):null,phase=rand()*Math.PI*2
 for(let i=0;i<steps;i++){
  const a=phase+(i+(profile?0:(rand()-.5)*.32))*2*Math.PI/steps
  const r=profile?profile[i]:R*(metal?(.776+rand()*.217+(i%2?.184:-.081)):(.815+rand()*.265+(i%2?.046:-.064)))
  corners.push([r*Math.cos(a),r*Math.sin(a)])
 }
 // Opposite quarter boundaries must be collinear for a pair of half-space
 // cuts to partition the original solid without any overlap.
 for(const i of [0,quarter]){
  const next=corners[i+steps/2],scale=Math.hypot(...next)/Math.hypot(...corners[i])
  corners[i+steps/2]=corners[i].map(t=>-t*scale)
 }
 const plane=(cell,i)=>cut(cell,corners[i][1]/R,-corners[i][0]/R)
 const [a,b]=plane(block,0),[a1,a0]=plane(a,quarter),[b2,b3]=plane(b,quarter)
 const quadrants=[a0,a1,b2,b3]
 for(let q=0;q<4;q++){
  const i=q*quarter,[ax,ay]=corners[i],[bx,by]=corners[(i+quarter)%steps]
  // Offset a small tilted break around the center. This leaves chunky
  // trapezoids in the outer band instead of a fan of long pointed shards.
  const scale=Math.hypot(ax+bx,ay+by)
  let [plug,sector]=cut(quadrants[q],(ax+bx)/scale,(ay+by)/scale,
    R*(.22+.074*rand()),(rand()-.5)*.13*R/D)
  emit(plug)
  for(let j=i;j<i+quarter;j++){
   let part=sector
   if(j!==i+quarter-1)[sector,part]=plane(sector,j+1)
   if(!part)continue
   const [cx,cy]=corners[j],[dx,dy]=corners[(j+1)%steps]
   const length=Math.hypot(dx-cx,dy-cy),nx=(dy-cy)/length,ny=(cx-dx)/length
   const r=nx*cx+ny*cy
   // The two planes meet at an interior ridge. A wider spall on the
   // struck side exposes a sloping, freshly broken edge through the hole.
   const [middle,outer]=cut(part,nx,ny,r,orientation*.16*r/D)
   emit(middle)
   if(bevel){
    const [spall,rim]=cut(outer,nx,ny,r,-orientation*.40*r/D)
    emit(spall);emit(rim,1)
   }else emit(outer,1)
  }
 }
 return parts.some(cell=>!cell.zone)?parts:[]
}
