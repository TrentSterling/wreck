import {Vector3} from './three.core.js'
const $=id=>document.getElementById(id)
export function playback(tape,camera,renderer,leave){
 let follow=true,yaw=0,pitch=0,last=-1,time=0,rate=.5,run=false,drag
 const keys=new Set(),pos=new Vector3()
 const slider=$('timeline')
 function setRun(v){run=v;$('run').textContent=v?'Pause':'Play'}
 function seek(t){
  time=Math.min(tape.end,Math.max(tape.start,t))
  if(time>=tape.end)setRun(false)
  slider.value=time-tape.start;$('stamp').textContent=(time-tape.end).toFixed(1)+' s'
 }
 function setFollow(v){follow=v;$('follow').textContent=follow?'Free cam':'Follow'}
 function open(){
  setFollow(true)
  tape.open()
  document.body.classList.add('replaying');$('replay').hidden=false
  slider.max=tape.end-tape.start;last=-1
  seek(tape.start);setRun(true)
  const {cam}=tape.seek(time)
  pos.fromArray(cam);yaw=cam[3];pitch=cam[4]
 }
 function close(){
  keys.clear();drag=null;tape.close();$('replay').hidden=true
  document.body.classList.remove('replaying')
  renderer.shadowMap.needsUpdate=true;leave()
 }
 function play(){if(time>=tape.end)seek(tape.start);setRun(!run)}
 function speed(){
  rate=rate===1?.25:rate*2
  $('rate').textContent=rate===1?'1×':rate===.5?'½×':'¼×'
 }
 function down(e){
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
 return {open,down,draw,get follow(){return follow}}
}
