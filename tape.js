// A reversible visual log. Untouched buildings cost zero bytes per sample.
// Keep both endpoints so scrubbing a single frame is O(changed members).
export class Tape{
 constructor(bake,retire){this.bake=bake;this.retire=retire;this.reset()}
 reset(){
  this.frames=[];this.pending=new Set();this.cursor=-1;this.count=0
  this.last=-1;this.active=false
 }
 mark(a){if(!this.active)this.pending.add(a)}
 read(a,buf,i){
  buf[i]=a.hidden|a.detached<<1|a.stressed<<2|(a.revision||0)<<3
  a.current.toArray(buf,i+1)
 }
 write(a,buf,i){
  const flags=buf[i]
  a.revision=flags>>3;a.hidden=!!(flags&1);a.detached=!!(flags&2);a.stressed=!!(flags&4)
  if(a.current===a.rest)a.current=a.rest.clone()
  a.current.fromArray(buf,i+1);this.bake(a,true)
 }
 sample(t,extras,cam,force=false){
  const interval=this.count>235000?.099:this.count>150000?.066:.049
  if(this.active||(!force&&t-this.last<interval))return
  this.last=t
  const list=Array.from(this.pending),data=new Float32Array(list.length*34)
  this.pending.clear()
  let i=0
  for(const a of list){
   if(!a.record){
    a.record=new Float32Array(17)
    a.record[0]=a.shard?1:0;a.rest.toArray(a.record,1);a.refs=0
   }
   data.set(a.record,i);this.read(a,a.record,0);data.set(a.record,i+17)
   i+=34;a.refs++
  }
  this.frames.push({t,list,data,extras,cam});this.count+=list.length
  // Skip costly intermediate samples under sustained, city-scale destruction.
  while(this.frames.length>1&&this.frames[1].t<=t-15)this.expire()
  if(this.count>340000&&this.frames.length>22)this.decimate()
 }
 expire(){
  const f=this.frames.shift();this.count-=f.list.length
  for(const a of f.list)if(--a.refs===0&&a.shard&&a.hidden&&!this.pending.has(a))this.retire(a)
 }
 decimate(){
  const next=[this.frames[0]]
  for(let i=1;i<this.frames.length;i+=2){
   const a=this.frames[i],b=this.frames[i+1]
   if(!b){next.push(a);continue}
   const slots=new Map(a.list.map((p,k)=>[p,k]))
   for(const p of b.list)if(!slots.has(p))slots.set(p,slots.size)
   const list=[...slots.keys()],data=new Float32Array(list.length*34)
   data.set(a.data)
   b.list.forEach((p,k)=>{
    const j=slots.get(p),overlap=j<a.list.length
    if(overlap){p.refs--;this.count--}
    const off=overlap?17:0
    data.set(b.data.subarray(k*34+off,k*34+34),j*34+off)
   })
   next.push({...b,list,data})
  }
  this.frames=next
 }
 get end(){return this.frames.at(-1)?.t||0}
 get start(){return Math.max(this.frames[0]?.t||0,this.end-15)}
 open(){this.active=true;this.cursor=this.frames.length-1}
 seek(time){
  const all=this.frames
  if(!this.active)return
  while(this.cursor>0&&all[this.cursor].t>time){
   const {list,data}=all[this.cursor--]
   for(let i=0;i<list.length;i++)this.write(list[i],data,i*34)
  }
  while(this.cursor<all.length-1&&all[this.cursor+1].t<=time){
   const {list,data}=all[++this.cursor]
   for(let i=0;i<list.length;i++)this.write(list[i],data,i*34+17)
  }
  return all[this.cursor]
 }
 close(){this.seek(this.end);this.active=false}
}
