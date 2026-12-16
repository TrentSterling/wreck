// One transferable vertex slab avoids structured-cloning thousands of tiny
// polygon arrays. The simulation retains its original double-precision hulls.
export function packFaces(changes){
 let size=0
 for(const [op,p] of changes)if(op==='extra'){
  size++
  for(const f of p.faces)size+=1+f.xyz.length
 }
 if(!size)return null
 const data=new Float32Array(size)
 let offset=0
 for(const [op,p] of changes)if(op==='extra'){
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
 if(!data)return
 let offset=0
 for(const [op,p] of changes)if(op==='extra'){
  const count=data[offset++]
  p.faces=new Array(count)
  for(let i=0;i<count;i++){
   const size=data[offset++],end=offset+Math.abs(size)
   p.faces[i]={cut:size<0,xyz:data.subarray(offset,end)}
   offset=end
  }
 }
}
