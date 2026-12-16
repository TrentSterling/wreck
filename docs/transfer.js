// One transferable vertex slab avoids structured-cloning thousands of tiny
// polygon arrays. The simulation retains its original double-precision hulls.
export function packFaces(changes){
 let paths=0
 for(const c of changes)if(c[0]==='drift')paths++
 if(paths>=64){
  // Sending five short nested arrays per chip stalls structured clone.
  // Keep ordering in the change stream and transfer the numbers in one slab.
  let length=0
  for(const c of changes)if(c[0]==='drift')length+=18+c[1].length
  const buffer=new Float64Array(length)
  let offset=0
  for(let i=0;i<changes.length;i++){
   const c=changes[i]
   if(c[0]!=='drift')continue
   changes[i]=offset
   buffer[offset++]=c[1].length
   for(let j=1;j<7;j++){
    buffer.set(c[j],offset);offset+=c[j].length
   }
   buffer[offset++]=c[7]===undefined?-1:+c[7]
  }
  changes.push(['trajectories',buffer])
 }
 let size=0
 for(const c of changes)if(c[0]==='extra'){
  const p=c[1]
  size++
  for(const f of p.faces)size+=1+f.xyz.length
 }
 if(!size)return null
 const data=new Float32Array(size)
 let offset=0
 for(const c of changes)if(c[0]==='extra'){
  const p=c[1]
  data[offset++]=p.faces.length
  for(const f of p.faces){
   data[offset++]=f.cut?-f.xyz.length:f.xyz.length
   data.set(f.xyz,offset);offset+=f.xyz.length
  }
  p.faces=null
 }
 return data
}
export function unpackFaces(changes,data){
 if(changes.at(-1)?.[0]==='trajectories'){
  const buffer=changes.pop()[1]
  for(let i=0;i<changes.length;i++){
   let j=changes[i]
   if(typeof j!=='number')continue
   const n=buffer[j++],ids=Array.from(buffer.subarray(j,j+n))
   j+=n
   const c=changes[i]=['drift',ids,[buffer[j],buffer[j+1],buffer[j+2]],
    [buffer[j+3],buffer[j+4],buffer[j+5]],[buffer[j+6],buffer[j+7],buffer[j+8],buffer[j+9]],
    [buffer[j+10],buffer[j+11],buffer[j+12]],[buffer[j+13],buffer[j+14],buffer[j+15]]]
   if(buffer[j+16]>=0)c.push(!!buffer[j+16])
  }
 }
 if(!data)return
 let offset=0
 for(const c of changes)if(c[0]==='extra'){
  const p=c[1]
  const count=data[offset++]
  p.faces=new Array(count)
  for(let i=0;i<count;i++){
   const size=data[offset++],end=offset+Math.abs(size)
   p.faces[i]={cut:size<0,xyz:data.subarray(offset,end)}
   offset=end
  }
 }
}
export function transfers(buf,polygons,changes){
 const buffers=polygons?[buf.buffer,polygons.buffer]:[buf.buffer]
 if(changes.at(-1)?.[0]==='trajectories')buffers.push(changes.at(-1)[1].buffer)
 return buffers
}
