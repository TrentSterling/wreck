import {SceneryView} from './scenery-view.js?v=55'
import {FleetView} from './fleet-view.js'
import {HazardsView} from './hazards-view.js?v=55'
import {TwisterView} from './twister-view.js'
import {RigView} from './rig-view.js'
import {playback} from './playback.js?v=60'
import {palette,tools,names,hints,glyph} from './sandbox.js'
import {unpackFaces} from './transfer.js?v=55'
import {scanner} from './scan.js?v=60'
import * as T from './three.module.js'
import {breathe,drain,meter,frameHistory} from './performance.js?v=61'
import {citySteps} from './city.js?v=60'
import {districts,kindNames} from './layout.js?v=60'
import {cityMap} from './map.js?v=60'
import {buildStreetSteps} from './street.js?v=60'
import {buildRendererAsync} from './render.js?v=61'
import {makeFinish,adaptiveQuality} from './finish.js?v=60'
import {makeHands,HAMMER_CYCLE,HAMMER_CONTACT} from './hands.js'
import {makeFX} from './effects.js?v=61'
const $=id=>document.getElementById(id),V=(...a)=>new T.Vector3(...a),clamp=(v,a,b)=>Math.max(a,Math.min(v,b))
const canvas=$('view'),worker=new Worker(window.wreckPhysics||new URL('./worker.js?v=61',import.meta.url),{type:'module'})
let initial,workerStats=[],startupMs=0
worker.onmessage=({data})=>{if(data.error)fail(data.error);else initial=data}
worker.onerror=e=>fail(e.message||'Simulation failed to load')
async function phase(label){
 $('launch').firstElementChild.textContent=label+'…'
 await breathe(true)
}
await phase('Planning city')
const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})
renderer.autoClear=false;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true
renderer.info.autoReset=false
const scene=new T.Scene(),camera=new T.PerspectiveCamera(55,1,.103,210)
camera.rotation.order='YXZ'
scene.background=new T.Color(0x99c6ef);scene.fog=new T.FogExp2(0xa6b6ca,.0061)
const sun=new T.DirectionalLight(0xffe3bc,3.03)
const finish=makeFinish(renderer,sun)
sun.position.set(-17,33,-51);sun.castShadow=true;scene.add(sun.target)
Object.assign(sun.shadow.camera,{left:-29,right:29,bottom:-25,top:28,near:.5,far:126})
sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.00022;sun.shadow.normalBias=.028;sun.shadow.radius=1.35
scene.add(new T.HemisphereLight(0xc0d6ff,0xdeb79a,.94),sun)
const boxes=[],plan=await drain(citySteps()),spawn=[-60,.94,-147.77],eye=V(),target=V(),dir=V()
let epoch=0,ready=false,playing=false,tool=0,xray=false,slow=false,muted=false,held=null,stats=[],zoom=1,dirty=true
let hudTimer,contactDue=0,impactAge=1,impactWeight=0
let yaw=0,pitch=0,fireTime=-1000,recoil=0,bump=0,keys={},heldClick=false,drag=null,pad=[0,0],jump=false,previousInput='',toastId
const coarse=matchMedia('(pointer:coarse)').matches
const limited=(navigator.deviceMemory||16)<=4||(navigator.hardwareConcurrency||8)<=4
const adaptive=adaptiveQuality(coarse||limited),graphics=$('quality')
try{const saved=localStorage.getItem('wreck.graphics');if([...graphics.options].some(o=>o.value===saved))graphics.value=saved}catch{}
const timing=meter(renderer.getContext()),historyLog=frameHistory()
const quality=()=>graphics.value==='auto'?adaptive.mode:graphics.value==='economy'?'lite':graphics.value
let pendingScale=false
function applyScale(){
 const ratio=adaptive.ratio(graphics.value,innerWidth*innerHeight,devicePixelRatio)
 if(renderer.getPixelRatio()!==ratio||canvas.width!==Math.floor(innerWidth*ratio)||canvas.height!==Math.floor(innerHeight*ratio)){
  renderer.setDrawingBufferSize(innerWidth,innerHeight,ratio)
 }
 renderer.shadowMap.enabled=quality()!=='lite';renderer.shadowMap.needsUpdate=true
 pendingScale=false
}
function resize(){
 adaptive.reset();applyScale();camera.aspect=innerWidth/innerHeight
 camera.fov=(playing?70:62)+Math.max(0,1.38-camera.aspect)*29;camera.updateProjectionMatrix();dirty=true
}
function send(o){worker.postMessage({...o,epoch})}
function info(t,ms=1300){$('toast').textContent=t;$('toast').style.opacity=1;clearTimeout(toastId);toastId=setTimeout(()=>$('toast').style.opacity=0,ms)}
function fail(t){if(window.wreckFailure)return window.wreckFailure(t);$('boot').style.display='flex';$('boot').style.fontSize='24px';$('boot').textContent=t}
worker.onerror=e=>fail('Simulation failed to load. '+(e.message||'Reload the game.'))
await phase('Laying streets')
const scenery=await drain(buildStreetSteps(scene,(...args)=>boxes.push(args)))
function initWorker(){epoch++;ready=false;send({init:true,spawn,boxes,scenery});previousInput='';held=null;stats=[]}
initWorker()
await phase('Building blocks')
const houses=await buildRendererAsync(scene,plan,breathe)
await phase('Preparing tools')
const hands=makeHands(),fx=makeFX(scene,camera)
await breathe()
// One shared local fill for the nearest station. The lit ceiling bank follows
// live fixtures, outages and replay without allocating per-lamp lights.
const stations=districts.filter(s=>s.kind==='pier'||s.kind==='foundry').map(s=>{
 const bank=plan.nodes.slice(...plan.lots[s.id]).filter(p=>p.color===0xfffddd&&p.mat==='paint'&&p.d>1)
 return {s,bank}
})
const fill=new T.PointLight(0xffdda8,0,7.6,1.74)
scene.add(fill)
function stationLight(data){
 fill.intensity=0
 if(xray||quality()==='lite')return
 let nearest=28*28
 for(const {s,bank} of stations){
  const d=(camera.position.x-s.x)**2+(camera.position.z-s.z)**2+(camera.position.y-2)**2
  if(!bank.length||d>=nearest||data.hazards.power.includes(s.id))continue
  nearest=d
  let live=0
  for(const p of bank){
   const a=houses.byId[p.id]
   if(!a.hidden&&!a.detached)live++
  }
  fill.position.set(s.x+.95,s.kind==='pier'?3.19:3.36,s.z+1.93)
  fill.intensity=(s.kind==='pier'?3.35:4.12)*live/bank.length
 }
}
const tape=houses.tape
const views={scenery:new SceneryView(scene,scenery),fleet:new FleetView(scene,camera),twister:new TwisterView(scene),hazards:new HazardsView(scene,houses),rig:new RigView(scene)}
let extras=null,driving=null,orbit=0,elevation=.36,recordTime=0,resumeReplay=false,replayQueue=[],sandboxResume=false
function updateViews(data,dt){
 if(!data)return
 stationLight(data)
 views.scenery.update(data.scenery,dt,data.hazards.power)
 if(data.fleet.driving&&(!tape.active||replay.follow))views.scenery.screen(camera.position,data.fleet.driving)
 views.fleet.update(data.fleet,dt)
 views.hazards.update(data.hazards,dt,xray)
 views.rig.update(data.rig,dt)
 views.twister.update(data.twister,dt)
}
const replay=playback(tape,camera,renderer,()=>{
 for(const d of replayQueue)receive(d)
 replayQueue=[];dirty=true;last=performance.now()
 if(resumeReplay)start()
},sun)
function record(force=false){
 if(extras)tape.sample(recordTime,extras,[...camera.position.toArray(),camera.rotation.y,camera.rotation.x],force)
}
function instant(){
 if(!ready||tape.active)return
 if(tape.end-tape.start<.15){info('Play for a moment to record a replay');return}
 resumeReplay=playing;pause()
 if(xray)toggleX()
 record(true);fx.reset();beam.visible=false;projectiles.visible=false
 replay.open()
}
function command(action,args={}){
 aim();send({action,args:{xray,...args},origin:eye.toArray(),dir:dir.toArray()})
}
function setVehicle(d){
 const prev=driving
 driving=d
 if(prev?.id!==d?.id){
  previousInput='';orbit=0;elevation=d?.kind==='crane'?.53:.39;held=null;walking=0
  document.body.classList.toggle('driving',!!d)
  document.body.classList.toggle('machine',!!d&&!['car','bus'].includes(d.kind))
  if(d){
   contactDue=0
   if(fly)setFly(false)
   if(xray)toggleX()
   $('vehicle').textContent=names[d.kind]
   $('driveHint').textContent='WASD drive · Space brake'+(['excavator','crane','dozer'].includes(d.kind)?' · I/K arm · J/L swing · U/O '+(d.kind==='crane'?'cable':d.kind==='dozer'?'tilt':'bucket'):d.kind==='truck'?' · U/O tip bed':'')
   $('jump').textContent='Brake'
  }else{
   yaw=prev.baseYaw;pitch=0;eye.copy(target)
   $('jump').textContent=fly?'Up':'Jump'
  }
 }
 if(d)$('speed').textContent=d.speed+' km/h'
}
function drive(){
 const axis=(a,b)=>(keys[a]?1:0)-(keys[b]?1:0)
 const args={throttle:clamp(axis('KeyW','KeyS')-pad[1],-1,1),steer:clamp(axis('KeyA','KeyD')-pad[0],-1,1),
  brake:!!(ascend||keys.Space),arm:axis('KeyI','KeyK'),swing:axis('KeyJ','KeyL'),bucket:axis('KeyU','KeyO')}
 const sig='drive'+Object.values(args).join(',')
 if(sig!==previousInput){send({action:'drive',args});previousInput=sig}
}
function chase(){
 const d=driving,big=['crane','bus','excavator'].includes(d.kind),distance=big?11.6:7.6
 const a=d.yaw+orbit,b=distance*Math.cos(elevation)
 const [x,y,z]=d.position
 camera.position.set(x+b*Math.sin(a),y+1.15+distance*Math.sin(elevation),z+b*Math.cos(a))
 camera.rotation.set(-elevation,a,0);yaw=d.baseYaw
}
function sandbox(){
 if(!ready||tape.active)return
 if($('sandbox').open){$('sandbox').close();if(sandboxResume)start();return}
 sandboxResume=playing;pause()
 document.querySelectorAll('[data-choice]').forEach(b=>b.classList.toggle('active',b.dataset.choice===(driving?.kind||tools[tool])))
 $('sandbox').showModal()
}
palette(k=>{
 $('sandbox').close()
 if(k==='clear')command('clear')
 else if(tools.includes(k)){
  if(driving)command('exit')
  select(tools.indexOf(k))
 }else{command('spawn',{kind:k})}
 start()
})
$('sandboxToggle').onclick=$('special').onclick=$('closeSandbox').onclick=sandbox
$('replayToggle').onclick=instant
$('exitCar').onclick=()=>{command('exit');if(!playing)start()}
for(const btn of document.querySelectorAll('[data-machine]')){
 btn.onpointerdown=e=>{keys[btn.dataset.machine]=true;btn.setPointerCapture(e.pointerId)}
 btn.onlostpointercapture=()=>keys[btn.dataset.machine]=false
}
$('lift').onclick=()=>command('lift');$('slam').onclick=()=>command('slam')
const scan=scanner(scene,houses)
const ball=plan.nodes.find(p=>p.shape==='ball')
function releaseBall(){
 if(!ready||tape.active||$('hoist').hidden)return
 if(!playing)start()
 send({releaseBall:true});$('hoist').hidden=true
}
$('hoist').onclick=releaseBall
let climbLevel=0
let fly=false,nearest=districts[1],descend=false,ascend=false
function setFly(v){
 fly=v;previousInput='';$('fly').classList.toggle('on',v)
 $('fly').lastChild.textContent=v?'Land':'Fly'
 document.body.classList.toggle('flying',v)
 $('jump').textContent=v?'Up':'Jump'
 if(v)info('Flight · Space to climb · C to descend')
}
function locate(){
 let distance=Infinity
 for(const s of districts){
  const ahead=Math.min(9,Math.hypot(eye.x-s.x,eye.z-s.z)*.55)
  const d=(eye.x-s.x-ahead*Math.sin(yaw))**2+(eye.z-s.z-ahead*Math.cos(yaw))**2
  if(d<distance){nearest=s;distance=d}
 }
 $('hoist').hidden=!!driving||Math.hypot(eye.x-ball.x,eye.z-ball.z)>40||houses.byId[ball.id].detached
 const quayHere=nearest.kind==='pier'&&Math.abs(eye.x-nearest.x)<8.6&&Math.abs(eye.z-nearest.z)<16
 const height=Math.max(0,eye.y-1.638)
 // One cue per landing. The remaining posts can be outside the
 // field of view when coming over the crest on a narrow display.
 if(quayHere&&playing&&!fly&&!driving&&!tape.active&&Math.abs(eye.x-nearest.x)<2.8){
  const z=eye.z-nearest.z
  if(climbLevel===0&&height>=3.87&&height<4.6&&z>=-4.7&&z<-.45){
   climbLevel=1
   info('Gallery  ·  Break the next pair of teal columns',3000)
  }else if(climbLevel<2&&height>=7.14&&z>.35){
   climbLevel=2;showTools();info('Upper deck  ·  7.3 m',2400)
  }
 }
 const level=height>=6.95?'Upper deck':height>=3.78?'Gallery':'Quayside'
 $('address').textContent=quayHere?'North Quay  /  '+level+'  ·  '+height.toFixed(1)+' m':nearest.address+'  /  '+(nearest.lab?'Materials Lab':kindNames[nearest.kind])
}
function travel(s,spot){
 $('cityMap').close()
 setVehicle(null);setFly((spot?spot[3]:tool)===3)
 let x=s.x+2.1,z=s.z+s.facing*15.3
 yaw=Math.atan2(2.1,15.3*s.facing);pitch=s.kind==='tower'?.46:s.kind==='apartment'?.2:.085
 if(spot){
  x=s.x+spot[0];z=s.z+spot[1];yaw=spot[4]||0;pitch=spot[2];select(spot[3]||0)
  if(xray)toggleX()
 }
 target.set(x,1.775,z);eye.copy(target);aim();held=null;impactAge=1;bump=recoil=0
 send({travel:[x,z],look:dir.toArray()});dirty=true
 locate();start()
 if(s.lab)info('Hammer the same spot to breach · G for test bays · R to rebuild',4000)
}
const lab=districts.find(s=>s.lab)
const labEntry=[0,10.35,.08,0,0]
const workshop=districts.find(site=>site.kind==='foundry')
const quay=districts.find(site=>site.kind==='pier')
const brickRanch=districts.find(site=>site.address==='527 Pine St')
for(const [name,destination,site=workshop] of [
 ['Materials Lab',labEntry,lab],['Concrete',[-2.55,6.8,0,0,0],lab],['Layered wall',[2.55,6.8,0,0,0],lab],
 ['Collapse bay',[-1.65,-2.28,0,0,0],lab],['Brick bench',[-3.7,1.94,0,0,Math.PI/2],lab],['Steel bench',[3.7,1.94,0,0,-Math.PI/2],lab],
 ['Roof climb',[0,-11.77,.12,0,Math.PI],quay],['Tile column',[1.12,3.96,.012,0,.405],quay],['Mural',[0,-1.18,-.011],quay],
 ['Glass canopy',[4.47,-5.03,1.29,0,1.52],quay],['Kiosk',[-5.1,-.48,-.012],quay],
 ['Waterfront',[0,-15.8,-.036],quay],['Foundry 5',[4,18.5,.253,0,.433]],['Steel shutter',[-4.2,6.87,0]],['Concrete pier',[2.15,6.87,0]],['Glass',[4.2,6.87,.025]],
 ['Brickwork',[0,-9.36,-.192,1,Math.PI]],['Crate',[-5.16,9.2,-.36,2]],['Bungalow',null,districts[1]],
 ['Plank floor',[.32,3.18,-1.112,0],districts[1]],['Skylight',[0,0,.88,1,2.25]],['Brick ranch',[3.984,6.8,.05,0],brickRanch]
]){
 const b=document.createElement('button');b.textContent=name
 b.onclick=()=>travel(site,destination);$('jumpTo').append(b)
}
const openMap=cityMap(plan,houses.loss,travel)
function map(){
 if($('cityMap').open){$('cityMap').close();return}
 pause();locate();openMap(eye,nearest)
}
$('mapToggle').onclick=map;$('closeMap').onclick=map;$('fly').onclick=()=>setFly(!fly)

const beam=new T.Line(new T.BufferGeometry().setFromPoints([V(),V()]),new T.LineBasicMaterial({color:0x48fcff,transparent:true,opacity:.95}))
beam.frustumCulled=false;beam.visible=false;scene.add(beam)
const projectiles=new T.InstancedMesh(new T.SphereGeometry(.084,8,6),new T.MeshBasicMaterial({color:0xffc944}),20)
projectiles.count=0;projectiles.frustumCulled=false;scene.add(projectiles)
const temp=new T.Matrix4()
function position(){
 yaw=Math.PI;pitch=.12
 target.set(spawn[0],spawn[1]+.795,spawn[2]);eye.copy(target)
}
position();locate();select(0)

function receive(d){
 if(d.error){fail(d.error);return}
 if(d.epoch!==epoch)return
 const receivedAt=performance.now()
 workerStats=d.workerStats||[]
 if(!ready){
  if(!startupMs)startupMs=Math.round(performance.now())
  ready=true;$('start').disabled=false;$('cta').textContent=coarse?'Tap to play':'Click to play'
  $('boot').style.display='none'
  $('launchLab').disabled=$('launch').disabled=false
  $('launch').firstElementChild.textContent=hasPlayed?'Resume':'Play'
  aim();send({pause:!playing,slow,scan:xray,look:dir.toArray()});dirty=true
 }
 target.fromArray(d.eye);held=d.held;stats=d.stats;extras=d.extras
 setVehicle(extras.fleet.driving)
 unpackFaces(d.changes,d.polygons)
 houses.accept(d.changes,d.buf,d.j);scan.update(d.focus);if(xray&&!playing)dirty=true
 worker.postMessage({buf:d.buf,epoch},[d.buf.buffer])
 if(d.changes.length||d.j){
  dirty=true
  // Strain only changes scan tint. Group repeated sag samples into the
  // normal moving-body shadow cadence. A real break invalidates immediately.
  if(!xray&&d.changes.length){
   if(d.changes.some(c=>c[0]!=='strain'&&c[0]!=='sag'))renderer.shadowMap.needsUpdate=true
   else if(d.changes.some(c=>c[0]==='sag'))shadowPending=true
  }
 }
 const percent=(stats[0]+stats[9]*.5)/plan.nodes.length*100
 const label=percent>0&&percent<.01?'<0.01%':(percent>0&&percent<1?percent.toFixed(2):Math.floor(percent))+'%'
 if($('percent').textContent!==label){$('percent').textContent=label;$('bar').style.width=percent+'%'}
 for(const [type,arg,id,power] of d.events){
  if(type==='note'){info(arg);continue}
  const v=V().fromArray(arg)
  if(type==='blast'){finish.air.burst(v,1);fx.blast(v);bump=Math.max(bump,Math.min(.16,1.1/(1+v.distanceTo(eye))))}
  else if(type==='propHit')fx.hit(v,id,power,1)
  else{
   const p=houses.byId[id]?.p
   if(v.distanceToSquared(eye)<34*34){
    if(type==='rumble')finish.air.burst(v,.62)
    else if(type==='fray'&&p?.mat!=='glass'&&p?.mat!=='metal')finish.air.burst(v,p?.mat==='concrete'?.33:.14)
   }
   if(type==='hit'&&tool===0&&v.distanceToSquared(eye)<12){
    impactAge=0;impactWeight=p?.mat==='glass'?.37:p?.mat==='wood'?.61:1
    if(p?.mat==='concrete'||p?.mat==='brick')finish.air.burst(v,.13)
   }
   if(type==='shock'||type==='rumble')bump=Math.max(bump,Math.min(.13,.8/(1+v.distanceTo(eye))))
   fx[type]?.(v,p?.mat||'metal',p?.color||0xa98866,power,houses.byId[id])
  }
 }
 projectiles.count=d.rockets.length
 d.rockets.forEach((a,i)=>{const v=V().fromArray(a);fx.trail(v);projectiles.setMatrixAt(i,temp.makeTranslation(v))})
 projectiles.instanceMatrix.needsUpdate=true
 historyLog.received(performance.now()-receivedAt,d)
}
function reset(){
 if(!ready)return
 projectiles.count=0;contactDue=0;impactAge=1;recoil=bump=walking=0;fireTime=-1000
 keys={};heldClick=false;setVehicle(null);setFly(false);fx.reset();finish.air.reset()
 for(const view of Object.values(views))view.reset()
 if(tool===3)setFly(true)
 climbLevel=0;recordTime=0;extras=null;houses.reset()
 const atLab=nearest.lab
 spawn.splice(0,3,...(atLab?[lab.x,.94,lab.z+labEntry[1]]:[-60,.94,-147.77]))
 position()
 if(atLab){yaw=0;pitch=labEntry[2]}
 locate();initWorker()
 renderer.shadowMap.needsUpdate=true;dirty=true;info('City rebuilt')
}
function showTools(){
 document.body.classList.remove('quiet')
 clearTimeout(hudTimer)
 hudTimer=setTimeout(()=>document.body.classList.add('quiet'),2400)
}
function select(i){
 showTools()
 if(tool!==i){send({drop:true,action:'cancel'});held=null;fireTime=-1000}
 if(i===3&&!fly)setFly(true)
 document.body.classList.toggle('hero',i===3)
 contactDue=0;tool=i;heldClick=false;dirty=true;recoil=0
 const key=tools[i]
 $('toolname').textContent=names[key]
 $('special').classList.toggle('selected',i>=3)
 $('special').innerHTML=i>=3?'<i>'+(i<8?i+1:'Q')+'</i>'+glyph(key):''
 $('hint').textContent=hints[key]||''
 document.querySelectorAll('[data-tool]').forEach((b,j)=>b.classList.toggle('selected',i===j))
}
function aim(){camera.rotation.set(pitch,yaw,0);camera.getWorldDirection(dir)}
function fire(){
 const now=performance.now()
 if(!playing||!ready||driving||now-fireTime<([HAMMER_CYCLE*1000+5,545,210,322][tool]||185))return
 if(tool>=3){
  fireTime=now;command(tool===3?'smash':tools[tool]);recoil=1;return
 }
 aim();fireTime=now
 if(tool===0)contactDue=now+HAMMER_CONTACT*1000
 else send({fire:tool,origin:eye.toArray(),dir:dir.toArray(),xray,
  loose:tool===2&&!held&&!xray?houses.pickBrick(eye,dir,22):null})
 fx.fire(tool);recoil=1
}
let scanStart=null,scanLatency=0
function toggleX(){
 scanStart=performance.now()
 xray=!xray;scan.toggle(xray);aim();send({scan:xray,look:dir.toArray()})
 $('xray').classList.toggle('on',xray);dirty=true;renderer.shadowMap.needsUpdate=!xray
}
function toggleSlow(){slow=!slow;send({slow});$('slow').classList.toggle('on',slow);info(slow?'Slow motion  ×0.25':'Normal speed')}
function toggleAudio(){muted=!muted;fx.mute(muted);$('audio').classList.toggle('muted',muted)}
function full(){const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();if(!p)info('Open the site in its own tab');else p.catch(()=>info('Full screen unavailable here'))}
function debug(){dirty=true;$('debug').hidden=!$('debug').hidden;$('prof').textContent=($('debug').hidden?'Show':'Hide')+' performance stats'}
function pause(){
 if(!playing)return
 contactDue=0;recoil=0;fx.ambient(null,0);playing=false;keys={};ascend=descend=false;heldClick=false;pad=[0,0];jump=false;drag=null
 send({pause:true});document.body.classList.remove('play');$('cta').textContent='Resume'
 if(document.pointerLockElement)document.exitPointerLock()
 dirty=true
}
let hasPlayed=false
$('home').onclick=()=>{
 pause()
 document.body.classList.add('titleOpen')
 $('launch').focus()
}
$('launchLab').onclick=()=>travel(lab,labEntry)
$('launch').onclick=start
$('guide').onclick=help
$('about').onclick=()=>$('credits').showModal()
$('closeCredits').onclick=()=>$('credits').close()
function start(){
 frames=[];lastStat=last=performance.now();adaptive.reset()
 if(!ready||tape.active||$('sandbox').open||$('controls').open||$('cityMap').open)return
 document.body.classList.remove('titleOpen')
 if(!hasPlayed&&nearest.kind==='pier')info('Break both teal columns, then walk up the fallen roof',4600)
 hasPlayed=true
 $('launch').firstElementChild.textContent='Resume'
 fx.unlock();canvas.focus();playing=true;showTools();send({pause:false});document.body.classList.add('play');previousInput=''
 if(!coarse)try{canvas.requestPointerLock()?.catch(()=>{if(!driving)info('Drag to look · click to use')})}catch{info('Drag to look · click to use')}
}
function help(){
 if($('controls').open){$('controls').close();return}
 pause();$('controls').showModal()
}
$('start').onclick=start;$('help').onclick=help;$('close').onclick=help;$('reset').onclick=reset
$('audio').onclick=toggleAudio;$('full').onclick=full;$('xray').onclick=toggleX;$('slow').onclick=toggleSlow
$('prof').onclick=debug;$('quality').onchange=()=>{try{localStorage.setItem('wreck.graphics',graphics.value)}catch{}resize()}
document.querySelectorAll('[data-tool]').forEach((b,i)=>b.onclick=()=>select(i))
document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&playing)pause()})
window.addEventListener('blur',()=>{if(playing)pause()})
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
window.addEventListener('resize',resize);resize()
window.addEventListener('keydown',e=>{
 if(tape.active){if(!e.repeat)replay.down(e);return}
 if($('sandbox').open){if(e.code==='KeyQ'&&!e.repeat)sandbox();return}
 if($('cityMap').open){if(e.code==='KeyG')map();return}
 if($('controls').open){if(e.code==='KeyH')help();return}
 if(e.ctrlKey||e.metaKey||e.altKey)return
 if(e.code==='KeyP'&&e.shiftKey){if(!e.repeat)historyLog.download();return}
 if($('credits').open)return
 if(document.body.classList.contains('titleOpen')){
  if(e.code==='KeyH'&&!e.repeat)help()
  if(e.code==='Enter'&&!e.repeat&&!e.target.closest('button,a'))start()
  return
 }
 if(e.target.closest?.('button')&&(e.code==='Enter'||e.code==='Space'))return
 const k=e.code
 if(k==='Space')e.preventDefault()
 if(e.repeat)return
 if(k==='Escape'){pause();return}
 if(k==='KeyQ'){sandbox();return}
 if(k==='KeyU'&&!driving){document.body.classList.toggle('clean');return}
 if(k==='KeyY'){instant();return}
 if(k==='KeyE'){if(!playing)start();command('enter');return}
 if(!driving&&/^Digit[1-8]$/.test(k)){select(Number(k.slice(-1))-1);return}
 if(driving&&['KeyV','KeyX'].includes(k))return
 if(k==='KeyB'&&playing&&!driving&&tool===3){command('slam');return}
 if(!playing&&(k==='Enter'||k==='Space'||['KeyW','KeyA','KeyS','KeyD'].includes(k))){start()}
 keys[k]=true
 if(driving&&playing)drive()
 if(k==='Space')jump=true
 const act={KeyN:releaseBall,KeyG:map,KeyV:()=>setFly(!fly),KeyH:help,KeyM:toggleAudio,KeyT:toggleSlow,KeyX:toggleX,KeyR:reset,KeyP:debug,KeyF:full}
 act[k]?.()
})
window.addEventListener('keyup',e=>{keys[e.code]=false;if(driving&&playing)drive()})
const look=(x,y,m=1)=>{const k=.0022*Number($('sense').value)*m;if(driving){orbit-=x*k;elevation=clamp(elevation+y*k,.06,1.36);return}yaw-=x*k;pitch=clamp(pitch-y*k,-1.49,1.49)}
document.addEventListener('mousemove',e=>{if(playing&&document.pointerLockElement===canvas)look(e.movementX,e.movementY)})
canvas.oncontextmenu=e=>e.preventDefault()
canvas.onpointerdown=e=>{
 if(tape.active)return
 if(!playing){start();return}
 if(e.button===2){
  if(tool===3&&!driving)command('lift')
  else if(tool===4)command('clear')
  else send({drop:true,action:'cancel'})
  return
 }
 if(document.pointerLockElement===canvas){heldClick=true;fire();return}
 drag={x:e.clientX,y:e.clientY,id:e.pointerId,total:0}
 canvas.setPointerCapture(e.pointerId)
}
canvas.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId||!playing)return
 let dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.total+=Math.abs(dx)+Math.abs(dy)
 look(dx,dy,e.pointerType==='touch'?2.1:1.4);drag.x=e.clientX;drag.y=e.clientY
}
window.addEventListener('pointerup',e=>{heldClick=false;if(e.pointerId===drag?.id){if(drag.total<7)fire();drag=null}})
canvas.onpointercancel=()=>{drag=null;heldClick=false}
canvas.onwheel=e=>{e.preventDefault();if(tape.active||driving)return;if(held)send({distance:-Math.sign(e.deltaY)*.55});else select((tool+Math.sign(e.deltaY)+3)%3)}
$('pad').onpointerdown=e=>{$('pad').setPointerCapture(e.pointerId);movePad(e)}
function movePad(e){
 if(!$('pad').hasPointerCapture(e.pointerId))return
 const rect=$('pad').getBoundingClientRect()
 pad=[clamp((e.clientX-rect.left-51)/34,-1,1),clamp((e.clientY-rect.top-51)/34,-1,1)]
 $('pad').firstChild.style.transform='translate('+pad[0]*32+'px,'+pad[1]*32+'px)'
}
$('pad').onpointermove=movePad;$('pad').onlostpointercapture=()=>{pad=[0,0];$('pad').firstChild.style.transform=''}
$('jump').onpointerdown=e=>{jump=true;ascend=true;$('jump').setPointerCapture(e.pointerId)}
$('jump').onlostpointercapture=()=>ascend=false
$('descend').onpointerdown=e=>{descend=true;$('descend').setPointerCapture(e.pointerId)}
$('descend').onlostpointercapture=()=>descend=false
$('use').onpointerdown=()=>{heldClick=true;fire()}
let walking=0
function movement(){
 const x=(keys.KeyD?1:0)-(keys.KeyA?1:0)+pad[0],z=(keys.KeyS?1:0)-(keys.KeyW?1:0)+pad[1]
 const sin=Math.sin(yaw),cos=Math.cos(yaw),l=Math.hypot(x,z),s=((keys.ShiftLeft||keys.ShiftRight)?(fly?32:10.5):(fly?13.5:5.3))/Math.max(l,1)
 walking=fly?0:Math.min(1,l)
 const lift=((ascend||keys.Space?1:0)-(descend||keys.KeyC?1:0))*(keys.ShiftLeft?21:10)
 const hero=tool===3,rush=!!(hero&&fly&&(keys.ShiftLeft||keys.ShiftRight))
 const sig=[x,z,s,jump,yaw,pitch,fly,lift,hero,rush].join()
 if(sig!==previousInput||jump){
  send({input:{fly,lift,hero,rush,move:[(x*cos+z*sin)*s,(-x*sin+z*cos)*s],jump,dir:dir.toArray()}})
  previousInput=sig;jump=false
 }
}
let shadowPending=false,last=performance.now(),frame=0,lastStat=last,frames=[],frameRate=0
function loop(t){
 requestAnimationFrame(loop)
 const raw=t-last,dt=clamp(raw*.001,0,.12);last=t
 // Resizing the drawing buffer clears it. Only do this before the next draw.
 if(pendingScale&&(playing||dirty||tape.active))applyScale()
 if(tape.active){
  const [data,delta]=replay.draw(dt,Math.max(0,raw*.001))
  updateViews(data,delta)
  houses.draw(0,camera,quality(),0);renderer.info.reset();replay.render(()=>finish.render(scene,camera,quality(),xray));return
 }
 projectiles.visible=true
 if(!playing&&!dirty&&!houses.pendingDents&&!houses.pendingChips)return
 const frameStart=performance.now(),profile=!$('debug').hidden
 if(profile)timing.begin()
 frame++;dirty=false
 // Keep short-lived debris on elapsed time even when presentation stalls.
 const delta=clamp(raw*.001,0,1)*(slow?.25:1)
 const lastY=eye.y
 eye.lerp(target,1-Math.exp(-dt*54))
 // Ease the vertical snap on steps without delaying aim or horizontal motion.
 if(!fly&&!driving&&target.y>lastY&&target.y-lastY<.82)
  eye.y=lastY+(target.y-lastY)*(1-Math.exp(-dt*22))
 const fov=(playing?70:62)+Math.max(0,1.38-camera.aspect)*29
 camera.fov+=(fov-camera.fov)*(1-Math.exp(-dt*6));camera.updateProjectionMatrix()
 camera.position.copy(eye);aim();if(driving)chase()
 if(playing){
  if(driving)drive()
  else movement()
  const now=performance.now()
  if(contactDue&&now>=contactDue&&!driving&&tool===0){
   contactDue=0;aim()
   send({fire:0,origin:eye.toArray(),dir:dir.toArray(),xray})
  }
  if(heldClick&&tool!==2&&tool<4)fire()
  camera.position.y+=Math.sin(t*.012)*.018*walking
  // A strike leads with the shoulder, recoils at actual contact, then
  // settles. Keep gameplay aim independent of this display-only impulse.
  const pulse=impactWeight*Math.exp(-impactAge*14),swing=tool===0?Math.sin((1-recoil)*Math.PI*2)*recoil:0
  bump*=Math.exp(-dt*9)
  camera.rotation.x+=bump*(Math.sin(t*.061)*.33+Math.cos(t*.116)*.17)+pulse*.034*Math.cos(impactAge*38)+(tool===0?swing*.014:recoil*recoil*.026)
  camera.rotation.z=bump*Math.sin(t*.052)*.19-.017*swing-.024*pulse*Math.cos(impactAge*25)
  camera.position.addScaledVector(dir,-pulse*.067)
  impactAge+=dt
  recoil=tool===0&&recoil>0?clamp(1-(now-fireTime)/(HAMMER_CYCLE*1000),0,1):Math.max(0,recoil-dt*2.9)
  finish.air.advance(delta);fx.update(delta);fx.ambient(extras,delta)
 }
 if(held){
  const attr=beam.geometry.attributes.position,from=V(.22,-.16,-.75).applyQuaternion(camera.quaternion).add(eye)
  attr.setXYZ(0,from.x,from.y,from.z);attr.setXYZ(1,...held);attr.needsUpdate=true
 }
 beam.visible=!!held
 if(Math.abs(sun.target.position.x-eye.x)>5||Math.abs(sun.target.position.z-eye.z)>5||Math.abs(sun.target.position.y-eye.y)>12){
  const y=Math.max(1,Math.floor(eye.y/5)*5)
  sun.target.position.set(Math.round(eye.x/4)*4,y,Math.round(eye.z/4)*4)
  sun.position.copy(sun.target.position).add(V(-17,33,-51))
  renderer.shadowMap.needsUpdate=true
 }
 houses.draw(playing?dt:1,camera,quality(),playing?delta:0);scan.draw(eye)
 updateViews(extras,playing?delta:0)
 if(playing||!tape.frames.length){
  recordTime+=playing?Math.max(0,raw*.001):0
  record()
 }
 if(tool<=3&&!driving)hands.update(tool,playing?dt:1,walking,recoil,!!held,camera.aspect,t*.001,camera.quaternion)
 if(!xray&&(stats[3]||driving||extras?.scenery.poses.length||extras?.twister||shadowPending)&&(!playing||frame%4===0))renderer.shadowMap.needsUpdate=true
 const shadow=renderer.shadowMap.enabled&&renderer.shadowMap.needsUpdate
 if(shadow)shadowPending=false
 renderer.info.reset();finish.render(scene,camera,quality(),xray);renderer.clearDepth();if(!xray&&!driving&&tool<=3)renderer.render(hands.scene,hands.camera)
 if(profile)timing.end()
 if(playing||scanStart!=null)historyLog.push(t,raw,performance.now()-frameStart,workerStats,stats,profile?timing.sample:null,xray,scanStart!=null,shadow,renderer.info.render,canvas,houses.pendingDents,houses.pendingChips)
 if(scanStart!=null){
  const started=scanStart;scanStart=null
  requestAnimationFrame(()=>{scanLatency=Math.round(performance.now()-started)})
 }
 if(playing)frames.push(raw)
 if(t-lastStat>550||!playing){
  locate()
  const [lost,broken,bodies,active,physics,hz,mode]=stats
  if(frames.length)frameRate=Math.round(frames.length*1000/frames.reduce((a,b)=>a+b,0))
  const p95=frames.sort((a,b)=>a-b)[Math.floor(.95*frames.length)]||0
  if(profile)$('debug').textContent=[timing.line,'Hammer      '+(workerStats[6]||0).toFixed(2)+' ms worker','Bore        '+(workerStats[5]?.backend||'…')+' × '+(workerStats[5]?.calls||0)+' / '+(workerStats[5]?.cacheHits||0)+' cached','X swap RAF  '+scanLatency+' ms','Worker step '+(workerStats[2]||0).toFixed(1)+' ms/batch','Snapshot    '+(workerStats[3]||0).toFixed(1)+' ms','Startup     '+startupMs+' ms',playing?frameRate+' FPS    '+p95.toFixed(1)+' ms P95':'PAUSED','Physics     '+(physics||0).toFixed(2)+' ms','Sim rate    '+Math.round(hz||0)+' Hz','Active      '+(active||0)+' / '+(bodies||0),'Detached    '+(lost||0)+' / '+plan.nodes.length,'Bonds lost  '+(broken||0)+' / '+plan.edges.length/2,'Fractures   '+(stats[7]||0),'Surface hits '+(stats[14]||0),'Body splits '+(stats[15]||0),'Shards made '+(stats[8]||0),'Free chunks '+houses.drifting+' / '+houses.settled+' settled','Cut error   '+((stats[17]||0)*1e6).toFixed(3)+' cm³','Cuts held   '+(stats[18]||0),'Bonded clay '+(stats[19]||0)+' / '+(stats[20]||0)+' culled','Bricks      '+(stats[12]||0)+' sim / '+houses.visualBricks+' FX','Dislodged   '+(stats[13]||0)+' bricks','Lots awake  '+(stats[10]||0)+' / '+districts.length,'Visible     '+houses.visible,'Graphics    '+quality(),'Draw calls  '+renderer.info.render.calls,'Triangles   '+renderer.info.render.triangles,'Shift+P     Save timings','Damage      '+(mode||'…'),'Sagging     '+(extras?.collapse.straining||0),'Failures    '+(extras?.collapse.failures||0),'Burning     '+(extras?.hazards.fires.length||0),'Vehicles    '+(extras?.fleet.vehicles.length||0),'Replay      '+(tape.end-tape.start).toFixed(1)+' s'].join('\n')
  if(playing&&graphics.value==='auto'&&adaptive.observe(frames))pendingScale=true
  frames=[];lastStat=t
 }
}
// A worker can finish before the last loading slice. Hold its initial
// snapshot until camera, scene and UI are safe to access.
await phase('Warming shaders')
camera.position.copy(eye);aim()
houses.draw(1,camera,quality(),0)
hands.update(0,1,0,0,false,camera.aspect,0,camera.quaternion)
const templates=houses.warm()
templates.visible=true
templates.position.copy(camera.position).addScaledVector(camera.getWorldDirection(V()),2)
const contact=templates.position.clone()
fx.hit(contact,'concrete',0x146869,.92)
fx.fray(contact,'concrete',0x146869,.86)
fx.update(.016)
finish.air.burst(contact,.33);finish.air.advance(.016)
await finish.prepare(scene,camera,quality())
// Compilation alone skips texture uploads, depth variants and driver first draws.
renderer.shadowMap.needsUpdate=true
finish.render(scene,camera,quality(),false)
templates.visible=false
fx.reset();finish.air.reset()
await phase('Preparing impacts')
await fx.bake(breathe)
await breathe(true)
if(renderer.extensions.has('KHR_parallel_shader_compile'))await renderer.compileAsync(hands.scene,hands.camera)
// Exercise a real first scan behind the loading screen, including pins,
 // the grid and the final copy pass, even on drivers without parallel compile.
await phase('Preparing X-ray')
scan.toggle(true)
houses.draw(1,camera,quality(),0)
renderer.shadowMap.needsUpdate=false
finish.render(scene,camera,quality(),true)
await breathe(true)
scan.toggle(false)
renderer.shadowMap.needsUpdate=true
houses.draw(1,camera,quality(),0)
await phase('Opening city')
worker.onmessage=({data:d})=>tape.active?replayQueue.push(d):receive(d)
if(initial){receive(initial);initial=null}
requestAnimationFrame(loop)
