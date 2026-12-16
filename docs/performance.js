// Yield only during loading. No generators or timers in the simulation loop.
let slice=performance.now()
export async function breathe(force=false){
 if(!force&&performance.now()-slice<7)return
 if(globalThis.scheduler?.yield)await scheduler.yield()
 else await new Promise(done=>setTimeout(done,0))
 slice=performance.now()
}
export async function drain(steps){
 for(let step;;){
  step=steps.next()
  if(step.done)return step.value
  await breathe()
 }
}
// Sample only when diagnostics are visible. Never wait for a GPU result.
export function meter(gl){
 const ext=gl.getExtension('EXT_disjoint_timer_query_webgl2')
 let query=null,open=false,gpu=null,frame=0,start=0,cpu=0
 return {
  begin(){
   start=performance.now()
   if(!ext)return
   if(query){
    const available=gl.getQueryParameter(query,gl.QUERY_RESULT_AVAILABLE)
    const disjoint=gl.getParameter(ext.GPU_DISJOINT_EXT)
    if(disjoint)gpu=null
    if(!disjoint&&!available)return
    if(!disjoint)gpu=gl.getQueryParameter(query,gl.QUERY_RESULT)/1e6
    gl.deleteQuery(query);query=null
   }
   if(++frame%12)return
   query=gl.createQuery()
   if(query){gl.beginQuery(ext.TIME_ELAPSED_EXT,query);open=true}
  },
  end(){
   if(open){gl.endQuery(ext.TIME_ELAPSED_EXT);open=false}
   const ms=performance.now()-start
   cpu=cpu?cpu*.85+ms*.15:ms
  },
  get sample(){return gpu},
  get line(){return 'Main frame  '+cpu.toFixed(1)+' ms\nGPU sample  '+(gpu==null?(ext?'pending':'unavailable'):gpu.toFixed(1)+' ms')}
 }
}

// Always keep a short, local record. The act of opening diagnostics must
// not be necessary to catch a hitch. No identifiers, uploads or input log.
export function frameHistory(capacity=1800){
 const columns=['timeMs','rafMs','renderCpuMs','receiveMs','workerBatchMs','snapshotMs','physicsMs','gpuSampleMs','tick','active','broken','fractures','changes','backpressure','xray','toggle','shadow','calls','triangles','width','height','pendingDents','pendingChips']
 const width=columns.length,buf=new Float64Array(capacity*width)
 let count=0,receiveMs=0,changes=0,tick=0
 return {
  received(ms,d){receiveMs+=ms;changes+=d.changes.length;tick=d.tick},
  push(t,raw,cpu,worker,stats,gpu,xray,toggle,shadow,render,canvas,pending,chips=0){
   let i=count++%capacity*width
   buf[i++]=t;buf[i++]=raw;buf[i++]=cpu;buf[i++]=receiveMs
   buf[i++]=worker[2];buf[i++]=worker[3];buf[i++]=stats[4];buf[i++]=gpu??NaN
   buf[i++]=tick;buf[i++]=stats[3];buf[i++]=stats[1];buf[i++]=stats[7]
   buf[i++]=changes;buf[i++]=worker[4];buf[i++]=+xray;buf[i++]=+toggle;buf[i++]=+shadow
   buf[i++]=render.calls;buf[i++]=render.triangles;buf[i++]=canvas.width;buf[i++]=canvas.height;buf[i++]=pending;buf[i++]=chips
   receiveMs=changes=0
  },
  dump(){
   const frames=[]
   for(let j=Math.max(0,count-capacity);j<count;j++){
    const k=j%capacity*width
    frames.push(Array.from(buf.subarray(k,k+width),n=>Number.isFinite(n)?Math.round(n*100)/100:null))
   }
   return {version:'6.0.3',columns,frames}
  },
  download(){
   const a=document.createElement('a')
   const url=URL.createObjectURL(new Blob([JSON.stringify(this.dump())],{type:'application/json'}))
   a.href=url;a.download='wreck-6.0.3-frames.json';a.click()
   setTimeout(()=>URL.revokeObjectURL(url),30000)
  }
 }
}
