// Shared local-space panel definitions keep the detached collider aligned with
// its model. Glass and metal pieces occupy different bit masks in the tape.
const designs=new Map()
export function panels(kind){
 if(designs.has(kind))return designs.get(kind)
 const car=kind==='car',bus=kind==='bus',truck=kind==='truck'
 const parts=[],windows=[]
 const panel=(tag,x,y,z,w,h,d,nx,ny,nz,mass,rx=0)=>parts.push({tag,x,y,z,w,h,d,nx,ny,nz,mass,rx})
 const pane=(x,y,z,w,h,d,rx=0,rz=0)=>windows.push({x,y,z,w,h,d,rx,rz})
 if(car||bus||truck){
  const l=car?2.12:truck?3.02:4.52,w=car?.95:truck?1.13:1.21
  panel('bumper',0,-.106,-l,w*1.89,.105,.17,0,0,-1,19)
  panel('rear',0,-.135,l,w*1.97,.158,.18,0,0,1,21)
  if(car){
   panel('hood',0,.284,-1.51,1.774,.151,1.22,0,1,0,23,.07)
   panel('trunk',0,.284,1.736,1.774,.146,.79,0,1,0,18)
   for(const side of [-1,1])for(const z of [-.4,.457])panel('door',side*.916,.081,z,.086,.43,.83,side,0,0,32)
   pane(0,.586,-.916,1.64,.694,.04,.807)
   pane(0,.586,1.147,1.64,.682,.04,-.656)
   for(const side of [-1,1]){
    pane(side*.824,.601,-.26,.044,.528,.828,0,side*.266)
    pane(side*.824,.601,.58,.044,.528,.782,0,side*.266)
   }
  }else{
   const n=bus?9:2,len=bus?l*2:2.04
   pane(0,1.261,-l,2*w-.206,.78,.074,.068)
   if(bus)pane(0,1.255,l,1.816,.73,.075)
   for(const side of [-1,1]){
    for(let i=0;i<n;i++)pane(w*side,1.29,-l+(i+.5)*len/n,.055,.741,len/n-.067)
    for(let i=0;i<(bus?5:1);i++)panel('side',side*w,.554,-l+.828+1.682*i,.068,.597,1.641,side,0,0,24)
   }
   panel('grille',0,.558,-l-.008,1.32,.423,.086,0,0,-1,14)
  }
 }else{
  const x=kind==='dozer'?0:-.61
  for(const s of [-1,1]){
   pane(x+.505*s,1.532,-.286,.036,1.033,1.32)
   pane(x,1.532,-.286+s*.675,.968,1.033,.036)
   panel('cover',s*1.118,1.079,1.104,.079,.634,1.224,s,0,0,43)
  }
  panel('guard',0,1.018,1.762,2.135,.39,.088,0,0,1,32)
  panel('roof',x,2.145,-.294,1.141,.151,1.51,0,1,0,34)
 }
 const data={parts,windows}
 designs.set(kind,data);return data
}
export function distance(p,b){
 return Math.hypot(Math.max(0,Math.abs(p.x-b.x)-b.w*.5),Math.max(0,Math.abs(p.y-b.y)-b.h*.5),Math.max(0,Math.abs(p.z-b.z)-b.d*.5))
}
