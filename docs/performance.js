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
  get line(){return 'Main frame  '+cpu.toFixed(1)+' ms\nGPU sample  '+(gpu==null?(ext?'pending':'unavailable'):gpu.toFixed(1)+' ms')}
 }
}
