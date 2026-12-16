import {Vector2,Vector3} from './three.core.js'
const $=id=>document.getElementById(id)
export function playback(tape,camera,renderer,leave,sun){
 let follow=true,yaw=0,pitch=0,last=-1,time=0,rate=.5,run=false,drag
 const keys=new Set(),pos=new Vector3()
 const savedSun=new Vector3(),axis=new Vector3(0,1,0)
 let savedFov=62,photoWidth=0
 const slider=$('timeline')
 function setRun(v){run=v;$('run').textContent=v?'Pause':'Play'}
 function seek(t){
  time=Math.min(tape.end,Math.max(tape.start,t))
  if(time>=tape.end)setRun(false)
  slider.value=time-tape.start;$('stamp').textContent=(time-tape.end).toFixed(1)+' s'
 }
 function setFollow(v){follow=v;$('follow').textContent=follow?'Free cam':'Follow'}
 function open(){
  savedFov=camera.fov;savedSun.copy(sun.position)
  $('lens').value=Math.round(savedFov);$('azimuth').value=0
  setFollow(true)
  tape.open()
  document.body.classList.add('replaying');$('replay').hidden=false
  slider.max=tape.end-tape.start;last=-1
  seek(tape.start);setRun(true)
  const {cam}=tape.seek(time)
  pos.fromArray(cam);yaw=cam[3];pitch=cam[4]
 }
 function close(){
  photoWidth=0;sun.position.copy(savedSun)
  camera.fov=savedFov;camera.updateProjectionMatrix()
  keys.clear();drag=null;tape.close();$('replay').hidden=true
  document.body.classList.remove('replaying')
  renderer.shadowMap.needsUpdate=true;leave()
 }
 function play(){if(time>=tape.end)seek(tape.start);setRun(!run)}
 function speed(){
  rate=rate===1?.25:rate*2
  $('rate').textContent=rate===1?'1×':rate===.5?'½×':'¼×'
 }
 function step(delta){
  setRun(false)
  tape.seek(time)
  const i=Math.max(0,Math.min(tape.frames.length-1,tape.cursor+delta))
  seek(tape.frames[i].t)
 }
 $('prevFrame').onclick=()=>step(-1)
 $('nextFrame').onclick=()=>step(1)
 $('azimuth').oninput=()=>{
  sun.position.copy(savedSun).sub(sun.target.position).applyAxisAngle(axis,+$('azimuth').value*Math.PI/180).add(sun.target.position)
  renderer.shadowMap.needsUpdate=true
 }
 $('photo').onclick=()=>{setRun(false);photoWidth=+$('resolution').value}
 function render(drawScene){
  if(!photoWidth)return drawScene()
  const size=renderer.getSize(new Vector2()),ratio=renderer.getPixelRatio(),aspect=camera.aspect
  const w=Math.min(photoWidth,renderer.capabilities.maxTextureSize),h=Math.round(w*9/16)
  photoWidth=0
  try{
   camera.aspect=w/h;camera.updateProjectionMatrix()
   renderer.setDrawingBufferSize(w,h,1)
   drawScene()
   renderer.domElement.toBlob(blob=>{
    if(!blob){$('photo').textContent='Retry PNG';return}
    const a=document.createElement('a')
    a.href=URL.createObjectURL(blob);a.download='wreck-'+Date.now()+'.png';a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),30000)
   })
  }catch(err){console.warn(err);$('photo').textContent='Retry PNG'}
  finally{
   renderer.setRenderTarget(null)
   renderer.setDrawingBufferSize(size.x,size.y,ratio)
   camera.aspect=aspect;camera.updateProjectionMatrix()
   drawScene()
  }
 }
 function down(e){
  if(e.code==='Comma'||e.code==='Period'){step(e.code==='Comma'?-1:1);return}
  if(e.code==='KeyY'||e.code==='Escape')close()
  else if(e.code==='KeyT')speed()
  else if(e.code==='KeyP')play()
  else if(e.code==='KeyF')setFollow(!follow)
  else {keys.add(e.code);if(['KeyW','KeyA','KeyS','KeyD','KeyC','Space'].includes(e.code))setFollow(false)}
  if(e.code==='Space')e.preventDefault()
 }
 $('follow').onclick=()=>setFollow(!follow)
 $('live').onclick=close;$('run').onclick=play;$('rate').onclick=speed
 slider.oninput=()=>{setRun(false);seek(tape.start+Number(slider.value))}
 const canvas=$('view')
 canvas.addEventListener('pointerdown',e=>{
  if(!tape.active)return
  setFollow(false);drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)
 })
 canvas.addEventListener('pointermove',e=>{
  if(!drag)return
  yaw-=(e.clientX-drag[0])*.005
  pitch=Math.max(-1.55,Math.min(1.55,pitch-(e.clientY-drag[1])*.005))
  drag=[e.clientX,e.clientY]
 })
 window.addEventListener('pointerup',()=>drag=null)
 window.addEventListener('keyup',e=>keys.delete(e.code))
 function draw(dt,elapsed=dt){
  camera.fov=+$('lens').value;camera.updateProjectionMatrix()
  if(run)seek(time+Math.min(elapsed,2)*rate)
  const f=tape.seek(time)
  if(tape.cursor!==last){last=tape.cursor;renderer.shadowMap.needsUpdate=true}
  if(follow){pos.fromArray(f.cam);yaw=f.cam[3];pitch=f.cam[4]}
  camera.rotation.set(pitch,yaw,0);camera.position.copy(pos)
  const s=dt*(keys.has('ShiftLeft')?21:7)
  camera.translateZ((keys.has('KeyS')-keys.has('KeyW'))*s)
  camera.translateX((keys.has('KeyD')-keys.has('KeyA'))*s)
  camera.position.y=Math.max(.25,camera.position.y+(keys.has('Space')-keys.has('KeyC'))*s)
  pos.copy(camera.position)
  return [f.extras,run?dt*rate:0]
 }
 return {open,down,draw,render,get follow(){return follow}}
}
