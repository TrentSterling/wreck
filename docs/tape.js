// A reversible visual log. Untouched buildings cost zero bytes per sample.
// Keep both endpoints so scrubbing a single frame is O(changed members).
export class Tape{
 constructor(bake,retire){this.bake=bake;this.retire=retire;this.reset()}
 reset(){
  this.frames=[];this.pending={size:0,list:[],token:Symbol()};this.cursor=-1;this.count=0
  this.last=-1;this.active=false;this.mergeAt=0;this.mergeEnd=0
 }
 mark(a){
  const q=this.pending
  if(this.active||a.pendingToken===q.token)return
  a.pendingToken=q.token
  q.list[q.size++]=a
 }
 read(a,buf,i){
  buf[i]=a.hidden|a.detached<<1|a.stressed<<2|(a.revision||0)<<3
  this.pack(a.current,buf,i)
 }
 pack(m,buf,i){
  const e=m.elements
  for(let k=0;k<16;k+=4){buf[++i]=e[k];buf[++i]=e[k+1];buf[++i]=e[k+2]}
 }
 write(a,buf,i){
  const flags=buf[i]
  a.revision=flags>>3;a.hidden=!!(flags&1);a.detached=!!(flags&2);a.stressed=!!(flags&4)
  if(a.current===a.rest)a.current=a.rest.clone()
  const e=a.current.elements
  for(let k=0;k<16;k+=4){e[k]=buf[++i];e[k+1]=buf[++i];e[k+2]=buf[++i]}
  this.bake(a,true)
 }
 sample(t,extras,cam,force=false){
  if(this.active)return
  // Never rewrite a full 15-second tape on one render frame. Merge at
  // most one adjacent pair per call while the old interval is over budget.
  if(this.mergeEnd)this.compactPair()
  const interval=this.count>235000?.099:this.count>150000?.066:.049
  if(!force&&t-this.last<interval)return
  this.last=t
  // Pass the dense list straight to the frame. No per-pose hash insertion
  // or temporary copy, and the token never retains a previous frame.
  const list=this.pending.list,data=new Float32Array(list.length*26)
  this.pending={size:0,list:[],token:Symbol()}
  let i=0
  for(const a of list){
   if(!a.record){
    a.record=new Float32Array(13)
    a.record[0]=a.shard?1:0;this.pack(a.rest,a.record,0);a.refs=0
   }
   data.set(a.record,i);this.read(a,a.record,0);data.set(a.record,i+13)
   i+=26;a.refs++
  }
  this.frames.push({t,list,data,extras,cam});this.count+=list.length
  // Skip costly intermediate samples under sustained, city-scale destruction.
  while(this.frames.length>1&&this.frames[1].t<=t-15)this.expire()
  if(!this.mergeEnd&&this.count>300000&&this.frames.length>22){
   this.mergeAt=1;this.mergeEnd=t
  }
 }
 expire(){
  if(this.mergeAt>1)this.mergeAt--
  const f=this.frames.shift();this.count-=f.list.length
  for(const a of f.list)if(--a.refs===0&&a.shard&&a.hidden&&a.pendingToken!==this.pending.token)this.retire(a)
 }
 compactPair(){
  const i=this.mergeAt,a=this.frames[i],b=this.frames[i+1]
  if(!b||b.t>this.mergeEnd){this.mergeEnd=0;return}
  this.mergeAt++
  const list=a.list.slice(),token=Symbol()
  for(let j=0;j<list.length;j++){
   const p=list[j];p.mergeToken=token;p.mergeSlot=j
  }
  for(const p of b.list)if(p.mergeToken!==token){
   p.mergeSlot=list.length;list.push(p)
  }
  const data=new Float32Array(list.length*26)
  data.set(a.data)
  for(let k=0;k<b.list.length;k++){
   const p=b.list[k],j=p.mergeSlot,overlap=j<a.list.length
   if(overlap){p.refs--;this.count--}
   const off=overlap?13:0
   for(let m=off;m<26;m++)data[j*26+m]=b.data[k*26+m]
  }
  this.frames.splice(i,2,{...b,list,data})
 }
 get end(){return this.frames.at(-1)?.t||0}
 get start(){return Math.max(this.frames[0]?.t||0,this.end-15)}
 open(){this.active=true;this.cursor=this.frames.length-1}
 seek(time){
  const all=this.frames
  if(!this.active)return
  // Crossing many samples only needs one final bake per changed object.
  // Work from the destination outward, so the first value always wins.
  const from=this.cursor
  while(this.cursor>0&&all[this.cursor].t>time)this.cursor--
  while(this.cursor<all.length-1&&all[this.cursor+1].t<=time)this.cursor++
  const back=this.cursor<from,step=back?1:-1
  const visited=Symbol()
  for(let k=back?this.cursor+1:this.cursor;k!==(back?from+1:from);k+=step){
   const {list,data}=all[k]
   for(let j=0;j<list.length;j++){
    const a=list[j]
    if(a.visitToken===visited)continue
    a.visitToken=visited
    this.write(a,data,j*26+(back?0:13))
   }
  }
  return all[this.cursor]
 }
 close(){this.seek(this.end);this.active=false}
}
