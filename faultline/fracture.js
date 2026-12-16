// One synchronous cut uses an indexed vertex pool. No scratch arrays escape:
// the worker sends only the finished hulls, mesh faces and local offsets.
import {Vector3} from './three.core.js'
const V=(x=0,y=0,z=0)=>new Vector3(x,y,z)
const clamp=(x,l,h)=>Math.min(h,Math.max(l,x))
const eps=1e-11,tau=2*Math.PI
const x=[],y=[],z=[],side=[],angle=[],edgeA=[],edgeB=[],intersection=[],seen=[]
let next=0,stamp=0
function point(a,b,c){
 x[next]=a;y[next]=b;z[next]=c
 return next++
}
const skin=p=>({p,cut:false})
// Corner bits 0,1,2 select the positive x,y,z faces respectively.
const box=[skin([0,4,6,2]),skin([1,3,7,5]),skin([0,1,5,4]),skin([2,6,7,3]),skin([0,2,3,1]),skin([4,5,7,6])]
function source(p){
 next=0
 if(!p.faces){
  const a=p.w*.5,b=p.h*.5,c=p.d*.5
  for(let i=0;i<8;i++)point(i&1?a:-a,i&2?b:-b,i&4?c:-c)
  return box
 }
 // Re-cut the actual polyhedron, retaining the exposed material of old cuts.
 return p.faces.map(f=>{
  const xyz=f.xyz,ids=[]
  for(let i=0;i<xyz.length;i+=3){
   let j=0
   for(;j<next;j++)if(x[j]===xyz[i]&&y[j]===xyz[i+1]&&z[j]===xyz[i+2])break
   ids.push(j<next?j:point(xyz[i],xyz[i+1],xyz[i+2]))
  }
  return {p:ids,cut:f.cut}
 })
}
// Split by n·p=d. Optional fractional margins keep off-center hits from
// slicing only a paper-thin edge off a distant part of a multi-level split.
function split(faces,n,d,margin=0){
 if(!faces)return [null,null]
 let lo=Infinity,hi=-Infinity
 stamp++
 for(let j=0;j<faces.length;j++){
  const ps=faces[j].p
  for(let k=0;k<ps.length;k++){
   const i=ps[k]
   if(seen[i]===stamp)continue
   seen[i]=stamp
   const v=n.x*x[i]+n.y*y[i]+n.z*z[i]
   side[i]=v
   if(v<lo)lo=v
   if(v>hi)hi=v
  }
 }
 if(margin){
  const m=(hi-lo)*margin
  d=clamp(d,lo+m,hi-m)
 }
 // A grazing plane can shave a sheet too thin to represent in physics.
 // Keep that material on the surviving side before cutting, including on
 // repeat cuts. Filtering the thin child after splitting loses its volume.
 const skim=1e-5*(Math.abs(n.x)+Math.abs(n.y)+Math.abs(n.z))
 if(Math.min(hi-d,d-lo)<=skim)return hi-d<d-lo?[faces,null]:[null,faces]
 const below=[],above=[],rim=[]
 let crosses=0
 for(let j=0;j<faces.length;j++){
  const f=faces[j],ps=f.p
  let neg=false,pos=false
  for(let k=0;k<ps.length;k++){
   const i=ps[k],v=side[i]-d
   if(v>eps)pos=true
   else if(v< -eps)neg=true
   else if(!rim.includes(i))rim.push(i)
  }
  if(!pos){below.push(f);continue}
  if(!neg){above.push(f);continue}
  const l=[],r=[]
  let a=ps[ps.length-1],da=side[a]-d
  for(let k=0;k<ps.length;k++){
   const b=ps[k],db=side[b]-d
   if((da< -eps&&db>eps)||(da>eps&&db< -eps)){
    // The two faces sharing an edge get exactly the same new vertex.
    let e=0
    for(;e<crosses;e++)if(edgeA[e]===b&&edgeB[e]===a)break
    if(e===crosses){
     const t=da/(da-db)
     edgeA[e]=a;edgeB[e]=b
     const id=point(x[a]+(x[b]-x[a])*t,y[a]+(y[b]-y[a])*t,z[a]+(z[b]-z[a])*t)
     intersection[e]=id;rim.push(id);crosses++
    }
    l.push(intersection[e]);r.push(intersection[e])
   }
   if(db<=eps)l.push(b)
   if(db>=-eps)r.push(b)
   a=b;da=db
  }
  if(l.length>=3)below.push({p:l,cut:f.cut})
  if(r.length>=3)above.push({p:r,cut:f.cut})
 }
 if(rim.length<3)return d-lo>hi-d?[faces,null]:[null,faces]
 // Project onto the plane perpendicular to the dominant normal component.
 // Winding is opposite on the two matching interior caps.
 let u=x,v=y,normal=n.z
 if(Math.abs(n.x)>Math.abs(n.z)){u=y;v=z;normal=n.x}
 if(Math.abs(n.y)>Math.abs(normal)){u=z;v=x;normal=n.y}
 let a=0,b=0
 for(let k=0;k<rim.length;k++){a+=u[rim[k]];b+=v[rim[k]]}
 a/=rim.length;b/=rim.length
 const sign=normal<0?-1:1
 for(let k=0;k<rim.length;k++){
  const i=rim[k];angle[i]=Math.atan2(v[i]-b,u[i]-a)*sign
 }
 rim.sort((i,j)=>angle[i]-angle[j])
 below.push({p:rim,cut:true});above.push({p:rim.slice().reverse(),cut:true})
 return [below,above]
}
function solid(faces,zone){
 if(!faces)return null
 let ax=Infinity,ay=Infinity,az=Infinity,bx=-Infinity,by=-Infinity,bz=-Infinity,vol=0
 // Integrate signed tetrahedra against one hull vertex. The former
 // origin-based sum cancelled away thin tips far from the parent center.
 // Faces incident on the reference vertex contribute zero.
 const ids=[],o=faces[0].p[0],ox=x[o],oy=y[o],oz=z[o]
 stamp++
 for(let j=0;j<faces.length;j++){
  const ps=faces[j].p,a=ps[0]
  const ux=x[a]-ox,uy=y[a]-oy,uz=z[a]-oz
  for(let k=0;k<ps.length;k++){
   const c=ps[k]
   if(seen[c]!==stamp){
    seen[c]=stamp;ids.push(c)
    ax=Math.min(ax,x[c]);ay=Math.min(ay,y[c]);az=Math.min(az,z[c])
    bx=Math.max(bx,x[c]);by=Math.max(by,y[c]);bz=Math.max(bz,z[c])
   }
   if(k>=2&&a!==o){
    const b=ps[k-1],vx=x[b]-ox,vy=y[b]-oy,vz=z[b]-oz,wx=x[c]-ox,wy=y[c]-oy,wz=z[c]-oz
    vol+=ux*(vy*wz-vz*wy)+uy*(vz*wx-vx*wz)+uz*(vx*wy-vy*wx)
   }
  }
 }
 vol/=6
 const w=bx-ax,h=by-ay,d=bz-az
 if(!(vol>0&&w>0&&h>0&&d>0))return null
 const c=V((ax+bx)*.5,(ay+by)*.5,(az+bz)*.5)
 const flat=ps=>{
  const arr=new Array(ps.length*3)
  for(let j=0,k=0;j<ps.length;j++){
   const i=ps[j]
   arr[k++]=x[i]-c.x;arr[k++]=y[i]-c.y;arr[k++]=z[i]-c.z
  }
  return arr
 }
 const out=[]
 for(let j=0;j<faces.length;j++)out.push({xyz:flat(faces[j].p),cut:faces[j].cut})
 return {zone,offset:c,w,h,d,volume:vol,faces:out,hull:flat(ids)}
}

// Use the source dimensions even after a short broken end becomes wider
// than it is long. This keeps later cuts aligned with the original grain.
export function isPlankFloor(p){
 if(p.mat!=='wood'||p.role!=='floor')return false
 const [w,h,d]=p.originalSize||[p.w,p.h,p.d]
 return Math.min(w,d)>=Math.max(.32,h*1.75)
}
export function boardCount(p){
 const [w,,d]=p.originalSize||[p.w,p.h,p.d]
 return clamp(Math.round(Math.min(w,d)/.205),1,17)
}

// A long reinforced member crushes locally. Two glancing cuts establish the
// gap, then rake off each corner of both ends. Every bevel is itself a chip
// carved from that end. Nothing is spawned on top of the original volume.
function shearFrame(src,hit,mode,rand,along,L,B,D,i){
 const result=[]
 const add=(f,zone=0)=>{const s=solid(f,zone);if(s)result.push(s)}
 const blast=mode==='blast'
 const gap=Math.min(.16*L,B*(blast?.64:.34))
 const at=clamp(hit.getComponent(i),-L*.5,L*.5)
 let middle=src
 for(const side of [-1,1]){
  const slope=along(side,rand(-.23,.23)*gap/B,rand(-.27,.27)*gap/D)
  const d=side*at+gap*rand(.86,1.09)
  let end
  ;[middle,end]=split(middle,slope,d)
  if(!end)continue
  const phase=rand(0,tau)
  for(let t=0;t<4;t++){
   const a=phase+t*tau/4+rand(-.28,.28)
   const r=gap*rand(.47,1.33)
   const bevel=along(0,Math.cos(a)*r/B,Math.sin(a)*r/D).add(slope)
   const [chip,seat]=split(end,bevel,d-r*rand(.06,.29))
   add(chip);end=seat
  }
  add(end,side)
 }
 // Intersect the core with oblique cleavages. The orientations are shared
 // across its two halves so the new cut faces meet exactly on the seam.
 const seam=along(rand(-.19,.19)*B/gap,1,rand(-.6,.6)*B/D)
 const slice=along(rand(-.28,.28)*D/gap,rand(-.55,.55)*D/B,1)
 for(const half of split(middle,seam,seam.getComponent(i)*at+B*rand(-.12,.12),.34)){
  for(const chunk of split(half,slice,slice.getComponent(i)*at,.3)){
   if(!blast){add(chunk);continue}
   const n=along(1,rand(-.71,.71)*gap/B,rand(-.71,.71)*gap/D)
   for(const chip of split(chunk,n,at,.32))add(chip)
  }
 }
 return result
}
function plankFracture(p,src,hit,mode,rand){
 const dims=p.originalSize||[p.w,p.h,p.d]
 const i=dims[0]>=dims[2]?0:2,j=2-i
 const L=i===0?p.w:p.d,B=i===0?p.d:p.w
 const along=(a,b,c=0)=>V().setComponent(i,a).setComponent(j,b).setComponent(1,c)
 // Each descendant is already a single plank or a splinter. Splitting
 // the old polyhedron directly preserves every previous broken edge.
 const count=p.faces?1:boardCount(p),step=B/count,across=along(0,1)
 const u=clamp(hit.getComponent(i),-L*.5,L*.5)
 const v=clamp(hit.getComponent(j),-B*.5,B*.5)
 const target=clamp(Math.floor((v+B*.5)/step),0,count-1)
 const blast=mode==='blast'
 const radius=Math.max(step*.56,blast?.585:mode==='hammer'?.16:.245)
 const reach=blast?.785:mode==='hammer'?.255:.325
 const result=[]
 const add=(faces,zone)=>{const s=solid(faces,zone);if(s)result.push(s)}
 let remaining=src
 for(let b=0;b<count;b++){
  const low=b*step-B*.5,mid=low+step*.5
  const [board,rest]=b===count-1?[remaining,null]:split(remaining,across,low+step)
  remaining=rest
  const t=(mid-v)/radius,zone=b+1
  if(Math.abs(t)>=1){add(board,zone);continue}
  // A rounded opening in board-sized steps. Spurs either side of the
  // strike have independent rakes so a hammer hit tears out long fibres.
  const gap=reach*Math.sqrt(Math.max(.19,1-t*t))
  const fork=b===target&&step>.115&&L>.44&&!p.faces
  const seam=fork?low+step*rand(.36,.64):low+step
  const lanes=fork?split(board,across,seam):[board]
  const lean=rand(-1,1)<0?-1:1
  for(let k=0;k<lanes.length;k++){
   const a=k?seam:low,c=k?low+step:seam
   const rake=Math.min(.19,gap*.73)
   const end=(faces,sign)=>{
    const half=gap*rand(.84,1.12)
    // Let a break run out of the board instead of hanging a tiny tip
    // off the very end. Both oblique planes always clear the hit line.
    if(L*.5-u*sign<half+rake*.35+.055)return [null,faces]
    const dy=rand(-.13,.13)*rake/p.h
    const tilt=rand(.44,1)*rake*(k?-lean:lean)*sign/(c-a)
    const n=along(sign,tilt,dy)
    const [inner,outer]=split(faces,n,sign*u+half+tilt*(a+c)*.5)
    return [outer,inner]
   }
   const [left,middle]=end(lanes[k],-1)
   const [right,chip]=end(middle,1)
   add(left,-zone);add(right,zone);add(chip,0)
  }
 }
 return result
}
// Secondary blows into a severed beam should peel along the original grain.
// Keep the previous polyhedron and cut a narrow runout before cross-cutting
// the two fibres. The opposing rakes leave a fork instead of a diagonal slab.
function recutTimber(p,src,hit,rand,size,order,hammer){
 const [i,j,k]=order,L=size[i],B=size[j],D=size[k]
 const axis=(a,b,c)=>V().setComponent(i,a).setComponent(j,b).setComponent(k,c)
 const seam=axis(rand(-.18,.18)*B/L,1,rand(-.15,.15)*B/D)
 const lanes=split(src,seam,seam.dot(hit),.29)
 const result=[]
 for(let lane=0;lane<2;lane++){
  const strip=lanes[lane]
  if(!strip)continue
  const rake=(lane?1:-1)*Math.min(.43*L,2.6*B)*rand(.53,1)
  const n=axis(1,rake/B,rand(-.18,.18)*rake/D)
  const at=n.dot(hit)
  const add=(faces,zone)=>{const p=solid(faces,zone);if(p)result.push(p)}
  if(hammer){
   const gap=Math.min(.119,L*.21)+Math.abs(n.getComponent(k))*D
   const [left,tail]=split(strip,n,at-gap)
   const [chip,right]=split(tail,n,at+gap)
   add(left,-1);add(chip,0);add(right,1)
  }else{
   const [a,b]=split(strip,n,at,.23)
   add(a,0);add(b,0)
  }
 }
 return result
}
export function fracture(p,hit,mode='hammer',seed=187){
 const rand=(a,b)=>a+(b-a)*((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const src=source(p)
 if(isPlankFloor(p))return plankFracture(p,src,hit,mode,rand)
 const size=[p.w,p.h,p.d],order=[0,1,2].sort((a,b)=>size[b]-size[a])
 if(p.faces&&(p.mat==='wood'||p.mat==='siding'||p.mat==='paint')){
  const grain=p.originalSize||size
  const axes=order.slice().sort((a,b)=>grain[b]-grain[a])
  if(p.core||grain[axes[0]]>2.1*grain[axes[1]])
   return recutTimber(p,src,hit,rand,size,axes,mode==='hammer')
 }
 const [i,j,k]=order,L=size[i],B=size[j],D=size[k]
 const along=(a,b,c)=>V().setComponent(i,a).setComponent(j,b).setComponent(k,c)
 if(!p.faces&&p.mat==='concrete'&&p.role==='frame'&&L>2.3*B&&D>.11)
  return shearFrame(src,hit,mode,rand,along,L,B,D,i)
 const hammer=mode==='hammer',blast=mode==='blast',glass=p.mat==='glass'
 const wood=(p.mat==='wood'||p.mat==='siding'||p.mat==='paint')&&(L/B>2.1||p.core)
 const center=along(clamp(hit.getComponent(i),-L*.41,L*.41),clamp(hit.getComponent(j),-B*.41,B*.41),0)
 const result=[]
 const add=(f,zone=0)=>{const s=solid(f,zone);if(s)result.push(s)}
 const slice=(f,n,at,margin=0)=>split(f,n,n.dot(at),margin)
 if(hammer&&B>.32&&!p.core&&!wood){
  // A punch leaves an actual through-hole, with collidable surrounding cells.
  const count=glass?10:8,radius=glass?.28:p.mat==='metal'?Math.min(.31,B*.37):Math.min(.22,B*.29)
  let core=src
  const start=rand(0,tau)
  for(let b=0;b<count&&core;b++){
   const t=start+tau*b/count+rand(-.12,.12)
   const n=along(Math.cos(t),Math.sin(t),rand(-.42,.42))
   const [inside,rim]=split(core,n,Math.max(n.dot(center)+radius*rand(.68,1.2),n.dot(hit)+.035+Math.abs(n.getComponent(k))*D))
   if(p.mat==='metal'&&rim){
    // Isolate the curl from the flat remainder before deforming the tear.
    let tongue=rim
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
     const u=along(dx,dy,0)
     const [near,far]=split(tongue,u,u.dot(center)+radius*2.55)
     add(far,1);tongue=near
    }
    add(tongue,1)
   }else add(rim,1)
   core=inside
  }
  if(core){
   const [a,b]=slice(core,along(1,rand(-1,1),rand(-.5,.5)),center)
   for(const f of [a,b])for(const piece of slice(f,along(rand(-.6,.6),1,rand(-.55,.55)),center))add(piece)
  }
 }else if(wood&&!p.faces){
  // Grain-aligned strips. The jagged tails share two rigid bodies while
  // the wedges carved out of the break fly apart individually.
  const count=hammer?5:blast?3:2
  let rest=src
  const x=hammer?hit.getComponent(i):clamp(center.getComponent(i),-L*.27,L*.27)
  const jag=Math.min(B*1.34,L*.135),primary=blast?Math.floor(rand(0,count)):-1
  for(let b=0;b<count;b++){
   let strip=rest
   if(b<count-1){
    const n=along(rand(-.26,.26)*B/(count*L),1,rand(-.08,.08)*B/D)
    ;[strip,rest]=split(rest,n,B*((b+1+rand(-.21,.21))/count-.5))
   }
   const tip=(b%2?1:-1)*jag*rand(.33,.94)
   const n=along(1,(b%2?1:-1)*rand(1.2,3.25),rand(-.51,.51))
   const at=along(x+tip,B*((b+.5)/count-.5),0)
   if(blast){
    const gap=L*rand(.085,.158)
    const [left,middle]=split(strip,n,n.dot(at)-gap,.12)
    const m=along(1,rand(-3.2,3.2),rand(-1.1,1.1))
    at.setComponent(i,x+tip*rand(-.85,.75))
    const [chip,right]=split(middle,m,m.dot(at)+gap,.15)
    add(left,-1);add(right,1)
    if(b===primary||L>2.1&&b===(primary+1)%count){
     const across=along(1,rand(-.69,.69)*L/B,rand(-.68,.68))
     for(const s of slice(chip,across,at,.36))add(s)
    }else add(chip)
   }else if(hammer){
    const gap=Math.min(.157,L*.2)
    // Keep the strike line open even under oblique cuts.
    const mx=Math.max(.01,gap*.62-Math.abs(n.getComponent(k))*D*.5)
    const error=n.dot(at)-n.dot(hit)
    at.setComponent(i,at.getComponent(i)+clamp(error,-mx,mx)-error)
    const [left,right]=split(strip,n,n.dot(at)-gap)
    const [chip,end]=split(right,n,n.dot(at)+gap)
    add(left,-1);add(chip);add(end,1)
   }else{
    const [left,right]=slice(strip,n,at)
    add(left,-1);add(right,1)
   }
  }
 }else if(glass&&!p.faces){
  // Each ray passes through the same tilted axis. Splitting the remaining
  // sector ensures that adjacent faces meet exactly, even at the back pane.
  const phase=rand(0,tau),du=rand(-.48,.48),dv=rand(-.48,.48)
  const ray=t=>{
   const a=-Math.sin(t),b=Math.cos(t)
   return along(a,b,du*a+dv*b)
  }
  const halves=slice(src,ray(phase),center)
  for(let s=0;s<2;s++){
   const start=phase+(1-s)*Math.PI
   let sector=halves[s]
   for(let q=0;q<4;q++){
    if(q===3){add(sector);break}
    const t=start+(q+rand(.71,1.29))*Math.PI*.25
    const [shard,remaining]=slice(sector,ray(t),center)
    if(blast&&q===1){
     const n=along(Math.cos(t-.4),Math.sin(t-.4),rand(-.6,.6))
     const [tip,edge]=split(shard,n,n.dot(center)+B*rand(.15,.35),.32)
     add(tip);add(edge)
    }else add(shard)
    sector=remaining
   }
  }
 }else{
  // Plaster and roof panels shear along oblique diagonals. Thick masonry
  // gets a third independent depth cut to produce faceted rock-like chunks.
  const deep=D>B*.33
  const first=along(1,rand(-.85,.85),rand(-.73,.73))
  const halves=slice(src,first,center,rand(.32,.43))
  for(const half of halves){
   const n=along(rand(-.64,.64)*B/L,1,rand(-.8,.8))
   const cells=slice(half,n,center,rand(.29,.41))
   for(const cell of cells){
    if(!blast||p.faces){add(cell);continue}
    const r=rand(-1,1)<0?-1:1
    const m=deep?along(rand(-.75,.75)*D/L,rand(-.82,.82)*D/B,1):along(1,r*rand(.6,1.45)*L/B,rand(-1.25,1.25))
    const [a,b]=slice(cell,m,center,rand(.32,.46))
    add(a);add(b)
   }
  }
 }
 return result
}

export {source as convexSource, solid as convexSolid, split as splitConvex}
