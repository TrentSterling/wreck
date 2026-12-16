// A pierced post can retain most of its volume while the material carrying
// its load is almost gone. Measure the actual cross section at the strike.
// Intersect each oriented convex face with a coordinate plane. Projected
// segments form a closed loop. The shoelace sum needs no sort or mesh.
export function bearingArea(cell,y,axis=1){
 const v=axis===1?2:1
 const level=y-cell.uvOffset[axis]
 if(Math.abs(level)>=(axis===1?cell.h:cell.d)*.5)return 0
 let twice=0
 for(const {xyz:a} of cell.faces){
  let ax,az,bx,bz
  for(let i=a.length-3,j=0;j<a.length;i=j,j+=3){
   const up=a[i+axis]>level
   if(up===(a[j+axis]>level))continue
   const t=(level-a[i+axis])/(a[j+axis]-a[i+axis])
   const x=a[i]+t*(a[j]-a[i]),z=a[i+v]+t*(a[j+v]-a[i+v])
   if(up){ax=x;az=z}else{bx=x;bz=z}
  }
  if(ax!==undefined&&bx!==undefined)twice+=ax*bz-az*bx
 }
 return Math.abs(twice)*.5
}

// Tutorial posts have a calibrated four-hit failure sequence for each
// cantilever. The remaining cast columns can be opened from either face.
export const drillable=p=>p.mat==='concrete'&&p.role==='frame'&&!p.shape&&!p.tier&&!p.galleryPost&&
 Math.min(p.w,p.d)>=.24&&p.h>1.8*Math.max(p.w,p.d)
