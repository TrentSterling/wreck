// Immutable rest topology, mutable fastener state. Only the affected lot is traversed.
export class Structure{
 constructor(plan){
  this.nodes=plan.nodes;this.lots=plan.lots;this.edges=plan.edges
  const n=plan.nodes.length,e=plan.edges
  const base=this.base=new Uint32Array(n+1)
  for(const id of e)base[id+1]++
  for(let i=1;i<=n;i++)base[i]+=base[i-1]
  const cursor=base.slice(),slots=this.slots=new Uint32Array(e.length)
  for(let j=0;j<e.length;j++)slots[cursor[e[j]]++]=j
  this.gone=new Uint8Array(n);this.failed=new Uint8Array(e.length/2);this.broken=0
  this.dist=new Uint16Array(n);this.queue=new Uint32Array(n);this.marks=new Uint32Array(n);this.gen=0
  this.hp=new Float32Array(n);this.capacity=new Float32Array(n)
  for(const p of this.nodes)this.hp[p.id]=this.capacity[p.id]=({glass:5,plaster:15,paint:25,metal:48,concrete:128,brick:64,wood:35,leaf:6,roof:24,siding:19,fabric:14}[p.mat]||30)*(p.core?1.35:1)
  for(let h=0;h<this.lots.length;h++)this.support(h)
  this.initial=this.dist.slice()
  // A floor can bear on both an interior column and an outer header.
  // Shortest graph paths alone would bypass that header on every storey.
  // Precompute directed gravity paths separately from the undirected bonds.
  this.weight=new Float32Array(n);this.bearing=new Uint8Array(e.length)
  this.seats=new Uint8Array(n);this.engaged=new Uint8Array(n)
  const density={concrete:2.45,metal:1.7,brick:1.9,glass:1.24,plaster:.55,roof:.72}
  this.gravity=this.lots.map(([a,b])=>{
   const ids=[]
   for(let i=a;i<b;i++){
    const p=this.nodes[i]
    this.weight[i]=Math.max(.0005,p.w*p.h*p.d)*(p.core?1:.25)*(density[p.mat]||1)
    if(!p.core||p.role==='foundation')continue
    ids.push(i)
    for(let j=base[i];j<base[i+1];j++){
     const k=slots[j],v=e[k^1],q=this.nodes[v]
     if(!q.core)continue
     // Don't treat a windowsill attached partway up a stud as a footing.
     if(q.y<p.y-.01&&(this.initial[v]<this.initial[i]||q.y<p.y-.4*p.h)){
      this.bearing[k]=1;this.seats[i]++
     }
    }
   }
   return Uint32Array.from(ids.sort((i,j)=>this.nodes[j].y-this.nodes[i].y))
  })
 }
 cut(e){if(!this.failed[e]){this.failed[e]=1;this.broken++}}
 isolate(i){for(let j=this.base[i];j<this.base[i+1];j++)this.cut(this.slots[j]>>1)}
 each(i,f){for(let j=this.base[i];j<this.base[i+1];j++){const k=this.slots[j];if(!this.failed[k>>1])f(this.edges[k^1],k>>1)}}
 support(h){
  const [a,b]=this.lots[h],{dist,queue,nodes,gone,slots,base,edges,failed}=this
  let first=0,last=0;dist.fill(0,a,b)
  for(let i=a;i<b;i++)if(nodes[i].role==='foundation'&&!gone[i]){queue[last++]=i;dist[i]=1}
  while(first<last){
   const i=queue[first++]
   for(let j=base[i];j<base[i+1];j++){
    const k=slots[j],v=edges[k^1]
    if(!dist[v]&&!gone[v]&&!failed[k>>1]&&(!nodes[v].core||nodes[i].core)){
     dist[v]=dist[i]+1;queue[last++]=v
    }
   }
  }
  return last
 }
 components(ids){
  const {marks,queue,slots,base,edges,failed}=this,g=++this.gen,out=[]
  for(const i of ids)marks[i]=g
  for(const id of ids){
   if(marks[id]!==g)continue
   let f=0,l=1;queue[0]=id;marks[id]=0;const part=[]
   while(f<l){let i=queue[f++];part.push(i)
    for(let j=base[i];j<base[i+1];j++){let k=slots[j],v=edges[k^1];if(!failed[k>>1]&&marks[v]===g){marks[v]=0;queue[l++]=v}}
   }
   out.push(part)
  }
  return out
 }
 segment(ids,nodes,span){
  const marks=this.marks,g=++this.gen
  for(const i of ids)marks[i]=g
  const bucket=(x,off)=>Math.floor((x+off)/span)
  for(const i of ids){
   const p=nodes[i]
   this.each(i,(j,e)=>{
    if(i>=j||marks[j]!==g)return
    const q=nodes[j]
    if(!p.core&&!q.core)return
    if(bucket(p.x,1.56)!==bucket(q.x,1.56)||bucket(p.y,.77)!==bucket(q.y,.77)||bucket(p.z,.65)!==bucket(q.z,.65))this.cut(e)
   })
  }
 }
 detach(h){
  this.support(h)
  const [a,b]=this.lots[h],ids=[]
  for(let i=a;i<b;i++)if(!this.dist[i]&&!this.gone[i]){
   this.gone[i]=1;ids.push(i)
  }
  for(const i of ids)this.each(i,(v,e)=>{if(!this.gone[v])this.cut(e)})
  return this.components(ids)
 }
 // Transfer cladding and contents back to framing via fasteners, then
 // sweep structural members from roof to ground. Only dirty lots are solved.
 loads(h){
  const [a,b]=this.lots[h],{queue,nodes,dist,slots,base,edges,failed,gone,bearing,engaged,weight}=this
  const count=this.support(h),load=this.load??=new Float32Array(nodes.length)
  load.fill(0,a,b)
  for(let k=count-1;k>=0;k--){
   const i=queue[k]
   load[i]+=weight[i]
   if(nodes[i].core)continue
   let routes=0
   for(let j=base[i];j<base[i+1];j++){
    const slot=slots[j],v=edges[slot^1]
    if(!failed[slot>>1]&&dist[v]===dist[i]-1)routes++
   }
   if(routes)for(let j=base[i];j<base[i+1];j++){
    const slot=slots[j],v=edges[slot^1]
    if(!failed[slot>>1]&&dist[v]===dist[i]-1)load[v]+=load[i]/routes
   }
  }
  for(const i of this.gravity[h]){
   if(gone[i])continue
   let n=0
   for(let j=base[i];j<base[i+1];j++){
    const k=slots[j]
    if(bearing[k]&&!failed[k>>1]&&!gone[edges[k^1]])n++
   }
   engaged[i]=n
   if(!n)continue
   const share=load[i]/n
   for(let j=base[i];j<base[i+1];j++){
    const k=slots[j],v=edges[k^1]
    if(bearing[k]&&!failed[k>>1]&&!gone[v])load[v]+=share
   }
  }
  return load
 }
}
