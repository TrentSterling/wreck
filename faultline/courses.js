// Match the intact masonry shader. Each course is laid in running bond.
// Subdivide only a member that is actually hit. Deep piers have a return
// on each end, with a cap over the hollow core instead of invisible fill.
export function courses(p){
 const alongX=p.w>=p.d,L=alongX?p.w:p.d,D=alongX?p.d:p.w
 const cols=Math.max(1,Math.round(L/.22)),rows=Math.max(1,Math.round(p.h/.08)),depth=Math.max(1,Math.round(D/.11))
 const a=L/cols,b=p.h/rows,c=D/depth
 const bricks=[],lanes=[]
 for(let y=0;y<rows;y++)for(let z=0;z<depth;z++){
  const lane=[]
  lanes.push(lane)
  const odd=y&1,count=cols+odd
  for(let x=0;x<count;x++){
   if(z>0&&z<depth-1&&y!==rows-1&&x>0&&x<count-1)continue
   const lo=Math.max(0,2*x-odd),hi=Math.min(cols*2,2*x-odd+2)
   const u=(lo+hi)*a*.25-L*.5,v=(z+.5)*c-D*.5,length=(hi-lo)*a*.5
   const unit={i:bricks.length,lo,hi,row:y,lane:z,
    x:p.x+(alongX?u:v),y:p.y+(y+.5)*b-p.h*.5,z:p.z+(alongX?v:u),
    w:(alongX?length:c)-.004,h:b-.004,d:(alongX?c:length)-.004,
    lot:p.lot,core:p.core,role:p.role,color:p.color,mat:'brick',clay:true,parent:p.id}
   lane.push(unit);bricks.push(unit)
  }
 }
 return {p,alongX,L,D,a,b,c,rows,cols,depth,lanes,bricks,live:new Uint8Array(bricks.length).fill(1),colliders:[]}
}

// A missing unit can be bridged by either overlapping brick below it.
// Re-evaluate upwards in a single pass. Return the weakest remaining bed.
export function support(m,lost){
 const {rows,depth,lanes,live}=m
 let strength=1
 for(let y=0;y<rows;y++){
  let all=0,left=0
  for(let z=0;z<depth;z++){
   const j=y*depth+z,lane=lanes[j],below=lanes[j-depth]
   let k=0
   // Mark the load-bearing contacts before resolving the whole course.
   // A short bonded lintel can span a hole if both ends still bear on
   // something. A row with no seats at all cannot hang in midair.
   const bridge=y>0&&m.p.role==='skin'&&m.cols>=5
   for(const u of lane){
    all+=u.hi-u.lo
    if(!live[u.i])continue
    if(y){
     while(k<below.length&&below[k].hi<=u.lo)k++
     let supported=false
     for(let q=k;q<below.length&&below[q].lo<u.hi;q++)if(live[below[q].i]){supported=true;break}
     // A cap spans the interior of a thick base. It sits on the returns.
     if(!supported&&y===rows-1&&z>0&&z<depth-1&&u.lo>0&&u.hi<2*m.cols){
      supported=lanes[j-z].some(f=>live[f.i]&&f.lo<u.hi&&f.hi>u.lo)||
       lanes[j-z+depth-1].some(f=>live[f.i]&&f.lo<u.hi&&f.hi>u.lo)
     }
     u.seated=supported
     if(!supported&&!bridge){live[u.i]=0;lost.push(u);continue}
    }
    left+=u.hi-u.lo
   }
   if(bridge)for(let i=0;i<lane.length;){
    const u=lane[i]
    if(!live[u.i]||u.seated){i++;continue}
    const start=i++
    while(i<lane.length&&live[lane[i].i]&&!lane[i].seated&&lane[i-1].hi===lane[i].lo)i++
    const end=lane[i-1].hi
    const l=start>0&&live[lane[start-1].i]&&lane[start-1].hi===u.lo
    const r=i<lane.length&&live[lane[i].i]&&lane[i].lo===end
    if(l&&r&&(end-u.lo)*m.a*.5<1.84)continue
    for(let f=start;f<i;f++){
     const v=lane[f]
     if((l&&v.hi-u.lo<=2)||(r&&end-v.lo<=2))continue
     left-=v.hi-v.lo;live[v.i]=0;lost.push(v)
    }
   }
  }
  strength=Math.min(strength,left/all)
 }
 return strength
}

// Coalesce contiguous runs horizontally, through depth and up adjacent
// courses. Gaps are never covered, so the next strike can reach inside.
export function envelopes(m){
 const spans=[],open=new Map()
 for(let y=0;y<m.rows;y++){
  const strips=[],prev=new Map()
  for(let z=0;z<m.depth;z++){
   const lane=m.lanes[y*m.depth+z]
   for(let k=0;k<lane.length;k++){
    if(!m.live[lane[k].i])continue
    const lo=lane[k].lo
    let hi=lane[k].hi
    while(k+1<lane.length&&m.live[lane[k+1].i]&&lane[k+1].lo===hi)hi=lane[++k].hi
    const key=lo*1024+hi,f=prev.get(key)
    if(f&&f.back===z)f.back++
    else{
     const span={lo,hi,front:z,back:z+1,y,top:y+1}
     strips.push(span);prev.set(key,span)
    }
   }
  }
  for(const strip of strips){
   const key=[strip.lo,strip.hi,strip.front,strip.back].join(),f=open.get(key)
   if(f&&f.top===y)f.top++
   else{spans.push(strip);open.set(key,strip)}
  }
 }
 // Half-brick offsets make long straight jambs expensive as horizontal
 // strips. Try the perpendicular sweep on pierced sheets, keeping the
 // smaller exact cover. No approximation may close a hole.
 if(spans.length>12&&m.depth<=2){
  const wide=m.cols*2,stride=m.rows*m.depth
  const occupied=m.mask??=new Uint8Array(wide*stride)
  occupied.fill(0)
  for(const t of spans)for(let i=t.lo;i<t.hi;i++)for(let z=t.front;z<t.back;z++){
   const k=i*stride+z*m.rows
   occupied.fill(1,k+t.y,k+t.top)
  }
  const vertical=[],bySpan=new Map()
  for(let x=0;x<wide;x++){
   const strips=[]
   for(let z=0;z<m.depth;z++){
    const k=x*stride+z*m.rows
    for(let y=0;y<m.rows;y++){
     if(!occupied[k+y])continue
     const row=y
     while(y+1<m.rows&&occupied[k+y+1])y++
     const prev=z&&strips.find(t=>t.y===row&&t.top===y+1)
     if(prev)prev.back++
     else strips.push({lo:x,hi:x+1,front:z,back:z+1,y:row,top:y+1})
    }
   }
   for(const strip of strips){
    const key=((strip.y*(m.rows+1)+strip.top)*3+strip.front)*3+strip.back
    const f=bySpan.get(key)
    if(f&&f.hi===x)f.hi++
    else{vertical.push(strip);bySpan.set(key,strip)}
   }
   if(vertical.length>=spans.length)return spans
  }
  return vertical
 }
 return spans
}
