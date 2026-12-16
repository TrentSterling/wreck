import {panels,distance} from './vehicle-panels.js'
import R from './rapier.mjs'
import {Vector3,Quaternion} from './three.core.js'

const v=(...a)=>new Vector3(...a),V=p=>v().copy(p),Q=q=>new Quaternion().copy(q)
const X=v(1,0,0),Y=v(0,1,0),Z=v(0,0,1),rot=(axis,n)=>new Quaternion().setFromAxisAngle(axis,n)
const dt=1/60,clamp=(x,min,max)=>Math.min(max,Math.max(min,x)),key=n=>clamp(+n||0,-1,1)
const sides=[-1,1], zero={},rad=Math.PI/2
// Half width, half length, ride height, tyre radius, mass, max m/s, acceleration, axle positions.
const types={
 car:[.95,2.12,.67,.355,1300,33,13,[-1.31,1.29]],
 truck:[1.13,3.02,.87,.46,4200,22,9,[-1.89,.95,2.12]],
 bus:[1.21,4.52,.9,.48,6700,19,8,[-2.83,2.91]],
 excavator:[1.26,1.87,.65,.44,9600,7,6,[-1.32,0,1.32]],
 dozer:[1.3,2.07,.65,.44,11900,11,9,[-1.52,0,1.52]],
 crane:[1.34,2.19,.68,.44,17700,8,7,[-1.58,0,1.58]]
}
const palette=[0x23bcb3,0xf34832,0x3481d6,0xffba23,0xe7ede9,0x904dba,0xbad542]
const point=(rb,a)=>V(a).applyQuaternion(rb.rotation()).add(rb.translation())
function axle(f,i){return v((f.w-.13)*sides[i%2],f.r-f.h,f.axles[Math.floor(i/2)])}
function heading(rb){const z=Z.clone().applyQuaternion(rb.rotation());return Math.atan2(z.x,z.z)}
const pose=rb=>{const p=rb.translation(),q=rb.rotation();return [p.x,p.y,p.z,q.x,q.y,q.z,q.w]}
export class Fleet{
 constructor(sim){
  this.sim=sim;this.world=sim.world;this.byHandle=new Map()
  this.cars=[];this.seq=0;this.frame=0;this.parts=[];this.contacts=new Map();this.driving=null;this.io=zero
  if(!sim.plan?.sites?.length)return
  for(const [x,z,angle,kind='car'] of [
   [-7.8,13.27,1],[16,18.6,-1],[32.66,5,0],[-32.62,-9,2,'truck'],[57,13.3,1,'bus'],
   [-63,18.6,-1],[-76,-42.6,1],[5,-37.4,-1,'bus'],[27.5,-54,2,'excavator'],
   [58,-42.55,1],[92.55,-10,0,'dozer'],[-27.45,50,0],[15,69.35,1,'truck'],
   [87.5,39,2],[-118,13.4,1,'crane'],[31,-98.62,1],[-60,69.5,1],[-94,-80,2]
  ])this.create(kind,x,z,angle*rad,0,true)
 }
 register(f,shape,rb=f.rb){
  if(rb===f.rb)shape.setActiveEvents(R.ActiveEvents.CONTACT_FORCE_EVENTS).setContactForceEventThreshold(6700)
  const c=this.world.createCollider(shape.setCollisionGroups(0x0004ffff),rb)
  this.byHandle.set(c.handle,f);f.handles.add(c.handle)
  return c
 }
 discard(f){
  this.contacts.delete(f)
  for(const b of [...this.parts])if(b.owner===f)this.dropPart(b)
  for(const h of f.handles)this.byHandle.delete(h)
  for(const rb of [f.rb,f.ball,...f.loose])if(rb?.isValid()){
   if(this.sim.held?.rb===rb)this.sim.held=null
   this.world.removeRigidBody(rb)
  }
  this.cars.splice(this.cars.indexOf(f),1)
 }
 create(kind,x,z,yaw,alt=0,parked=false){
  if(this.cars.length>=40)this.discard(this.cars.find(f=>f!==this.driving&&!f.parked)||this.cars[0])
  const [w,l,h,r,m,top,acc,axles]=types[kind],track=['excavator','dozer','crane'].includes(kind)
  const rb=this.world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(x,h+alt+.009,z)
    .setRotation(rot(Y,yaw)).setLinearDamping(.082).setAngularDamping(1.24).setCcdEnabled(true))
  const f={id:++this.seq,kind,parked,rb,w,l,h,r,m,track,top,acc,axles,spin:0,steer:0,handles:new Set(),
   marks:[],damage:0,peeled:0,shattered:0,lastDent:-10,wheels:[],loose:[],dents:[0,0,0,0],arm:kind==='crane'?.5:kind==='excavator'?.26:.05,
   bucket:0,swing:0,cool:0,paint:track?0xffb414:kind==='bus'?0xffae22:palette[(this.seq-1)%palette.length]}
  this.cars.push(f)
  const box=(x,y,z,b,a,d,mass)=>this.register(f,R.ColliderDesc.cuboid(b,a,d).setTranslation(x,y,z).setMass(mass).setFriction(.38))
  box(0,-.045,0,w-.05,track?.28:.31,l-.01,m*.81)
  if(kind==='car')box(0,.545,.14,.77,.325,1.16,m*.17)
  if(kind==='bus')box(0,1.07,0,w-.04,.86,l-.035,m*.17)
  if(kind==='truck'){
   box(0,.93,-1.92,w-.05,.79,1.04,m*.15)
   f.bed=box(0,.85,1,w-.03,.51,1.78,m*.02)
  }
  if(track)f.cabin=box(0,.88,.48,1.04,.64,1.17,m*.17)
  for(let i=0;i<axles.length*2;i++){
   f.wheels.push(this.register(f,R.ColliderDesc.ball(r).setTranslation(...axle(f,i).toArray())
    .setMass(m*.02/(axles.length*2)).setFriction(.12).setFrictionCombineRule(R.CoefficientCombineRule.Min)))
  }
  if(track){
   if(kind==='dozer')f.scoop=box(0,0,-2.6,1.63,.65,.19,1)
   if(kind==='excavator')f.scoop=box(0,0,0,.61,.47,.48,1)
   this.articulate(f,true)
  }
  if(parked)rb.sleep()
  return f
 }
 articulate(f,init=false){
  const turret=rot(Y,f.swing),local=(x,y,z)=>v(x,y,z).applyQuaternion(turret)
  if(f.kind==='truck'){
   const q=rot(X,Math.max(f.bucket,f.arm)*.94)
   f.bed.setTranslationWrtParent(v(0,.5,-1.78).applyQuaternion(q).add(v(0,.34,2.8)))
   f.bed.setRotationWrtParent(q);return
  }
  if(f.cabin&&f.kind!=='dozer'){
   f.cabin.setTranslationWrtParent(local(0,.88,.48));f.cabin.setRotationWrtParent(turret)
  }
  if(f.kind==='dozer'){
   f.tip=v(0,.08+1.38*f.arm,-2.72+.36*f.arm)
   f.angle=.12+.56*f.bucket
   f.scoop.setRotationWrtParent(rot(X,f.angle).multiply(rot(Y,f.swing*.4)))
   f.scoop.setTranslationWrtParent(f.tip)
  }
  if(f.kind==='excavator'){
   const a=.36+f.arm*1.02,b=.38+f.arm*.62-f.bucket*.95
   f.elbow=local(0,1.02+3.48*Math.sin(a),-.72-3.48*Math.cos(a))
   f.tip=f.elbow.clone().add(local(0,-2.67*Math.cos(b),-2.67*Math.sin(b)))
   f.tip.y=Math.max(-.06,f.tip.y)
   f.angle=-.2-f.bucket*1.3
   f.scoop.setTranslationWrtParent(f.tip);f.scoop.setRotationWrtParent(turret.multiply(rot(X,f.angle)))
  }
  if(f.kind==='crane'){
   const a=.42+f.arm*.85
   f.tip=local(0,1.07+8.8*Math.sin(a),-.76-8.8*Math.cos(a))
   const length=clamp(5.45-f.bucket*3.4,1.35,f.tip.y-.22)
   if(init){
    const p=point(f.rb,f.tip);p.y-=length
    f.ball=this.world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(p.x,p.y,p.z).setCcdEnabled(true).setLinearDamping(.06))
    this.register(f,R.ColliderDesc.ball(.87).setMass(1360).setRestitution(.3).setFriction(.5),f.ball)
   }
   if(!f.rope||Math.abs(length-f.length)>.035){
    if(f.rope)this.world.removeImpulseJoint(f.rope,true)
    f.length=length
    f.rope=this.world.createImpulseJoint(R.JointData.rope(length,f.tip,v()),f.rb,f.ball,true)
   }else f.rope.setAnchor1(f.tip)
   f.ball.wakeUp()
  }
 }
 pick(c){return c&&this.byHandle.has(c.handle)?c.parent():null}
 duplicate(c,dir){
  const f=c&&this.byHandle.get(c.handle)
  if(!f)return false
  const {x,y,z}=f.rb.translation()
  this.create(f.kind,x+dir.x*2,z+dir.z*2,heading(f.rb),y+4)
  return true
 }
 seat(f){
  this.io=zero;this.driving=f;this.sim.held=null;this.sim.vert=0
  this.sim.cap.setEnabled(!f)
  if(!f)return
  f.rb.wakeUp()
  const p=f.rb.translation()
  this.sim.player.setTranslation(p,true);this.sim.player.setNextKinematicTranslation(p)
 }
 exit(){
  const f=this.driving
  if(!f)return
  const offsets=[v(-f.w-1,0,0),v(f.w+1,0,0),v(0,0,f.l+1),v(0,3.8,0)]
  for(const off of offsets){
   const p=point(f.rb,off);p.y=Math.max(.92,p.y+.14)
   if(off.y===0&&this.world.intersectionWithShape(p,new Quaternion(),new R.Capsule(.53,.3),undefined,undefined,this.sim.cap))continue
   this.sim.player.setTranslation(p,true);this.sim.player.setNextKinematicTranslation(p)
   break
  }
  this.seat(null)
 }
 act(cmd,eye,dir,args={}){
  if(cmd==='drive'){this.io=args;return true}
  if(cmd==='exit'||cmd==='enter'&&this.driving){this.exit();return true}
  if(cmd==='enter'){
   let best=null,dist=4.5
   for(const f of this.cars){
    const local=V(eye).sub(f.rb.translation()).applyQuaternion(Q(f.rb.rotation()).invert())
    const d=Math.hypot(Math.max(0,Math.abs(local.x)-f.w),Math.max(0,Math.abs(local.z)-f.l),local.y*.7)
    if(d<dist){dist=d;best=f}
   }
   if(!best){this.sim.events.push(['note','Move closer to a vehicle']);return false}
   this.seat(best);return true
  }
  if(cmd!=='spawn'||!Object.hasOwn(types,args.kind))return false
  const at=this.sim.player.translation(),kind=args.kind
  const x=clamp(at.x,-146,146),z=clamp(at.z,-148,126)
  const zx=Math.round((z-16)/56)*56+16,xx=Math.round((x-30)/60)*60+30
  const row=Math.abs(z-zx)<Math.abs(x-xx)
  let slot=row?x:z
  for(const shift of [0,6,-6,12,-12,18,-18,24,-24,30,-30,36,-36]){
   const u=(row?x:z)+shift
   if(Math.abs(u)>148)continue
   const clear=this.cars.every(f=>{
    const p=f.rb.translation()
    return Math.hypot(p.x-(row?u:xx),p.z-(row?zx:u))>types[kind][1]+f.l+.24
   })
   if(clear){slot=u;break}
  }
  const yaw=Math.atan2(-dir.x,-dir.z)
  this.seat(this.create(kind,row?slot:xx,row?zx:slot,yaw,.08))
  return true
 }
 contact(h1,h2,force){
  // Contact callbacks cannot mutate Rapier. Retain the strongest contact
  // per chassis, then resolve it at the start of the next fixed step.
  if(force<6700)return
  for(const h of [h1,h2]){
   const f=this.byHandle.get(h)
   if(!f||this.frame-f.lastDent<8||force<Math.max(f.m*138,this.contacts.get(f)?.force||0))continue
   const c=this.world.getCollider(h)
   if(!c||c.parent()!==f.rb||c===f.scoop)continue
   this.contacts.set(f,{h,other:h===h1?h2:h1,force})
  }
 }
 resolveContacts(){
  for(const [f,e] of this.contacts){
   if(this.frame-f.lastDent<8)continue
   const a=this.world.getCollider(e.h),b=this.world.getCollider(e.other)
   if(!a||!b||this.byHandle.get(e.other)===f)continue
   let pt=null,max=0
   this.world.contactPair(a,b,m=>{
    for(let i=0;i<m.numSolverContacts();i++){
     const power=i<m.numContacts()?m.contactImpulse(i):0
     if(power>=max){max=power;pt=m.solverContactPoint(i)}
    }
   })
   if(!pt)continue
   const local=V(pt).sub(f.rb.translation()).applyQuaternion(Q(f.rb.rotation()).invert())
   // Suppress routine wheel contact while driving over a curb.
   if(local.y<-.31&&Math.abs(local.z)<f.l-.1&&e.force<f.m*560)continue
   this.dent(f,pt,clamp(e.force/(f.m*680),.15,1.3))
   this.sim.emit('impact',V(pt),undefined,.78)
  }
  this.contacts.clear()
 }
 dropPart(b){
  this.byHandle.delete(b.handle);b.owner.handles.delete(b.handle)
  if(this.sim.held?.rb===b.rb)this.sim.held=null
  if(b.rb.isValid())this.world.removeRigidBody(b.rb)
  this.parts.splice(this.parts.indexOf(b),1)
 }
 separate(f,i,power,q){
  // At most 48 free panels across the whole fleet. Held and linked pieces
  // remain active until the player explicitly releases them.
  if(this.parts.length>=48){
   const b=this.parts.find(a=>a.rb!==this.sim.held?.rb&&!a.rb.rigged)
   if(!b)return
   this.dropPart(b)
  }
  const b=panels(f.kind).parts[i],normal=v(b.nx,b.ny,b.nz).applyQuaternion(q)
  const center=v(b.x,b.y,b.z).applyQuaternion(q).add(f.rb.translation())
  center.addScaledVector(normal,.195)
  const rb=this.world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(center.x,center.y,center.z)
   .setRotation(q.clone().multiply(rot(X,b.rx))).setAngularDamping(.56).setLinearDamping(.26))
  const c=this.register(f,R.ColliderDesc.cuboid(b.w*.474,b.h*.474,b.d*.474).setMass(b.mass).setFriction(.68).setRestitution(.15),rb)
  rb.setLinvel(V(f.rb.linvel()).addScaledVector(normal,2.1+power*3.7).add(v(.73*Math.sin(i*7),1.5+power*2,.64*Math.cos(i*6))),true)
  rb.setAngvel(v(2.8*power,2.7*Math.cos(i),3.4*Math.sin(i-1)),true)
  this.parts.push({rb,owner:f,index:i,handle:c.handle,born:this.frame});f.peeled|=1<<i
  this.sim.emit('gibs',center,undefined,.8)
 }
 dent(f,pt,dmg){
  if(dmg<.064)return
  const q=Q(f.rb.rotation())
  if(f.track&&f.kind!=='dozer')q.multiply(rot(Y,f.swing))
  const p=V(pt).sub(f.rb.translation()).applyQuaternion(q.clone().invert())
  p.x=clamp(p.x,-f.w,f.w);p.y=clamp(p.y,-.33,f.kind==='car'?.89:2.1);p.z=clamp(p.z,-f.l,f.l)
  const i=Math.abs(p.z)/f.l>Math.abs(p.x)/f.w?(p.z<0?0:1):(p.x<0?2:3)
  f.dents[i]=Math.min(1,f.dents[i]+dmg)
  f.lastDent=this.frame;f.damage++
  const roof=p.y>(f.kind==='car'?.72:1.76)
  const axis=roof?1:i<2?2:0,sign=roof?-1:i%2?-1:1
  const hit=f.marks.find(m=>m[3]===axis&&m[4]===sign&&(m[0]-p.x)**2+(m[1]-p.y)**2+(m[2]-p.z)**2<.21)
  if(!hit&&f.marks.length<10)f.marks.push([p.x,p.y,p.z,axis,sign,Math.min(1.55,dmg)])
  else if(hit)hit[5]=Math.min(1.55,hit[5]+dmg)
  const severity=hit?.[5]||dmg,{windows,parts}=panels(f.kind)
  let bursts=0
  windows.forEach((b,j)=>{
   if((f.shattered>>j)&1||severity<.23||distance(p,b)>.12+severity*.99)return
   f.shattered|=1<<j
   const point=v(b.x,b.y,b.z).applyQuaternion(q).add(f.rb.translation())
   if(bursts++<3)this.sim.events.push(['propHit',point.toArray(),'glass',0x99c8d8])
  })
  if(severity>.64){
   const around=[]
   parts.forEach((b,j)=>{
    if(f.peeled>>j&1)return
    const d=distance(p,b)
    if(d<severity*.91)around.push([j,d])
   })
   around.sort((a,b)=>a[1]-b[1])
   for(const [j] of around.slice(0,severity>1?3:1))this.separate(f,j,severity,q)
  }
  if(f.track||dmg<.29||f.dents[i]<.7||p.y>.76)return
  let j=-1,ds=Infinity
  f.wheels.forEach((c,k)=>{if(c&&axle(f,k).distanceToSquared(p)<ds){ds=axle(f,k).distanceToSquared(p);j=k}})
  if(j<0||ds>(.43+dmg*.68)**2)return
  const c=f.wheels[j],pos=point(f.rb,axle(f,j)),normal=v(sides[j%2],0,0).applyQuaternion(f.rb.rotation())
  this.world.removeCollider(c,true);f.handles.delete(c.handle);this.byHandle.delete(c.handle);f.wheels[j]=null
  pos.addScaledVector(normal,.22)
  const rb=f.loose[j]=this.world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(pos.x,pos.y,pos.z)
   .setRotation(f.rb.rotation()).setAngularDamping(.22).setLinearDamping(.21))
  this.register(f,R.ColliderDesc.cylinder(.14,f.r).setRotation(rot(Z,rad)).setRestitution(.3).setMass(34),rb)
  rb.setLinvel(V(f.rb.linvel()).addScaledVector(normal,3.4).add(v(0,3,0)),true)
  rb.setAngvel(normal.multiplyScalar(12),true)
 }
 hit(c,pt,dir,power=1){
  const f=c&&this.byHandle.get(c.handle)
  if(!f)return false
  const rb=c.parent();power=power<=3?power*38:power
  if(rb===f.rb)this.dent(f,pt,clamp(power/96,.2,.94))
  rb.applyImpulseAtPoint(V(dir).multiplyScalar(Math.min(2100,14*power)),pt,true)
  this.sim.emit('impact',V(pt),undefined,.7);return true
 }
 blast(pt,radius,energy,force){
  for(const f of this.cars){
   const delta=V(f.rb.translation()).sub(pt)
   if(delta.length()>radius+f.l+1)continue
   const p=delta.clone().applyQuaternion(Q(f.rb.rotation()).invert())
   const r=Math.hypot(Math.max(0,Math.abs(p.x)-f.w),Math.max(0,Math.abs(p.y)-1.1),Math.max(0,Math.abs(p.z)-f.l))
   if(r>=radius)continue
   const falloff=1-r/radius
   this.dent(f,pt,falloff*energy/142)
   delta.y+=1.2
   f.rb.applyImpulseAtPoint(delta.normalize().multiplyScalar(1500*force*falloff),pt,true)
  }
 }
 wind(pt,radius,strength){
  const gust=rb=>{
   if(!rb)return
   const {x,y,z}=rb.translation(),dx=x-pt.x,dz=z-pt.z,d=Math.hypot(dx,dz)
   if(d>=radius||y>15)return
   const k=Math.min(1,(1-d/radius)*1.7)*strength*dt*rb.mass()*Math.min(1,Math.sqrt(2050/rb.mass()))*(1-y/15)
   const a=1/Math.max(.1,d)
   rb.applyImpulse(v((-dz*28-dx*16)*a,29,(dx*28-dz*16)*a).multiplyScalar(k),true)
  }
  for(const f of this.cars){gust(f.rb);gust(f.ball);f.loose.forEach(gust)}
  for(const b of this.parts)gust(b.rb)
 }
 strike(f,pt,shape,q,dir,speed,tool=false){
  if(f.cool||speed<(tool?.34:2.35))return
  const s=this.sim
  let building=null,prop=null,other=null
  // Only gather contacts inside the Rapier closure. Fracture edits the broad phase.
  this.world.intersectionsWithShape(pt,q,shape,c=>{
   const id=s.byHandle.get(c.handle),owner=this.byHandle.get(c.handle)
   if(id!==undefined&&!s.owners[id]&&!s.graph.gone[id])building=c
   if(s.scenery?.owns(c)&&s.scenery.byHandle.get(c.handle)?.kind!=='tile')prop=c
   if(owner&&owner!==f&&c.parent()===owner.rb)other=c
   return !building||!prop
  },undefined,undefined,undefined,f.rb)
  if(!prop&&!building&&!other)return
  f.cool=tool?6:8
  const p=V((building||prop||other).projectPoint(pt,true).point)
  if(!tool)this.dent(f,p,Math.min(.96,speed*(f.track?.015:.042)))
  if(other){
   const h=this.byHandle.get(other.handle)
   this.dent(h,p,Math.min(.85,speed*.04))
   h.rb.applyImpulseAtPoint(V(dir).normalize().multiplyScalar(Math.min(speed*720,9500)),p,true)
  }
  if(prop)s.scenery.hit(prop,p,V(dir).normalize(),Math.min(3,tool?2.45:speed*.27))
  if(building){
   const power=tool?170+speed*4:clamp(speed*10*Math.sqrt(f.m/1500),58,230)
   s.radial(p,tool?(f.kind==='crane'?2.56:1.85):clamp(.89+speed*.06,1.1,2.2),power,clamp(speed*.55,3,11),false)
  }
  s.emit('impact',p,undefined,Math.min(1,speed*.15+.28))
  s.emit('gibs',p,undefined,.68)
 }
 step(){
  const s=this.sim
  this.frame++;this.resolveContacts()
  for(let i=this.parts.length-1;i>=0;i--){
   const b=this.parts[i]
   if(!b.rb.rigged&&b.rb!==s.held?.rb&&(b.rb.translation().y< -4||this.frame-b.born>2100&&b.rb.isSleeping()))this.dropPart(b)
  }
  for(const f of this.cars){
   const drive=f===this.driving,rb=f.rb,c=drive?this.io:zero
   if(!drive&&rb.isSleeping()&&(!f.ball||f.ball.isSleeping()))continue
   const p=V(rb.translation()),q=Q(rb.rotation()),speed=V(rb.linvel()),spin=V(rb.angvel())
   const forward=v(0,0,-1).applyQuaternion(q);forward.y=0;forward.normalize()
   const right=v(-forward.z,0,forward.x),up=Y.clone().applyQuaternion(q)
   const run=speed.dot(forward),slip=speed.dot(right),abs=Math.abs(run)
   if(drive){
    s.player.setNextKinematicTranslation(p)
    if(s.tick%10===0)s.stream(p.x,p.z,32)
   }else if(speed.lengthSq()>4&&s.tick%18===0)s.stream(p.x,p.z,21)
   if(f.cool)f.cool--
   f.spin-=run*dt/f.r
   const throttle=key(c.throttle)
   f.steer+=(key(c.steer)-f.steer)*.21
   const held=(!drive&&rb.rigged)||s.held?.rb===rb
   const grounded=up.y>.3&&(p.y<f.h+.22||this.world.castRay(new R.Ray(p,v(0,-1,0)),f.h+.26,true,undefined,undefined,s.cap,rb))
   if(!held&&grounded){
    const grip=f.wheels.filter(Boolean).length/f.wheels.length
    const target=throttle*f.top*(throttle<0?.57:1)*grip
    const limit=(c.brake?27:!drive?9:throttle?f.acc*grip:3.2)*dt
    speed.addScaledVector(forward,clamp((c.brake?0:target)-run,-limit,limit))
    speed.addScaledVector(right,-slip*(c.brake?.08:f.track?.54:.34))
    const turn=f.track?1.28:f.kind==='bus'?.92:1.56
    const yaw=f.steer*turn*(f.track?1:clamp(run/4,-1,1))/(1+abs*.038)
    spin.y+=(yaw-spin.y)*.2
    spin.x=spin.x*.9-up.z*.62
    spin.z=spin.z*.9+up.x*.62
    if(drive||abs>.05||Math.abs(slip)>.04){rb.setAngvel(spin,true);rb.setLinvel(speed,true)}
   }
   if(!held&&(Math.abs(p.x)>153||p.z>131||p.z< -155)){
    p.x=clamp(p.x,-152.8,152.8);p.z=clamp(p.z,-154.8,130.8)
    rb.setTranslation(p,true);rb.setLinvel(speed.multiplyScalar(-.14),true)
   }
   if(drive&&(f.track||f.bed)&&(c.arm||c.swing||c.bucket)){
    f.arm=clamp(f.arm+key(c.arm)*dt*(f.kind==='dozer'?1.15:.52),0,1)
    f.bucket=clamp(f.bucket+key(c.bucket)*dt*.85,f.bed?0:-1,1)
    if(!f.bed)f.swing+=key(c.swing)*dt*(f.ball?.98:1.45)
    if(f.kind==='dozer')f.swing=clamp(f.swing,-1,1)
    this.articulate(f)
   }
   if(f.ball&&!f.ball.rigged){
    // Reeling and swinging move the anchor even on a stationary chassis. Carry
    // the outward velocity limit along with it so the line stays taut at speed.
    const anchor=point(rb,f.tip),line=V(f.ball.translation()).sub(anchor)
    const len=line.length(),extension=len-f.length
    if(extension>0&&len>.1){
     line.divideScalar(len)
     const last=f.lastAnchor||anchor,vel=V(f.ball.linvel())
     const outgoing=vel.dot(line)-anchor.clone().sub(last).dot(line)*60
     vel.addScaledVector(line,-Math.max(0,outgoing+Math.min(9,extension*18)))
     f.ball.setLinvel(vel.clampLength(0,31),true)
    }
    f.lastAnchor=anchor
   }
   if(f.tip){
    const tip=f.ball?V(f.ball.translation()):point(rb,f.tip)
    const velocity=f.ball?V(f.ball.linvel()):f.prev?tip.clone().sub(f.prev).multiplyScalar(60):speed
    f.prev=tip
    const mag=velocity.length()
    const shape=f.ball?new R.Ball(1.04):f.kind==='dozer'?new R.Cuboid(1.73,.75,.5):new R.Cuboid(.77,.7,.73)
    const pushing=throttle>0&&f.kind==='dozer'
    this.strike(f,tip.addScaledVector(velocity,dt),shape,f.ball?q:f.scoop.rotation(),pushing?forward:velocity,pushing?Math.max(3,mag):mag,true)
   }
   if(abs>2.35&&!f.cool){
    const dir=forward.multiplyScalar(Math.sign(run))
    this.strike(f,p.clone().addScaledVector(dir,f.l+abs*dt),new R.Cuboid(f.w,.61,.36),q,dir,abs)
   }
  }
 }
 snapshot(){
  const f=this.driving
  return {parts:this.parts.map(b=>({kind:b.owner.kind,owner:b.owner.id,paint:b.owner.paint,index:b.index,pose:pose(b.rb)})),
   vehicles:this.cars.map(a=>({
    damage:a.damage,marks:a.marks.map(m=>m.slice()),shattered:a.shattered,peeled:a.peeled,
    id:a.id,kind:a.kind,pose:pose(a.rb),paint:a.paint,spin:a.spin,steer:a.steer,dents:a.dents.slice(),
    loose:a.loose.map(rb=>rb&&pose(rb)),arm:a.arm,swing:a.swing,bucket:a.bucket,tip:a.tip?.toArray(),
    angle:a.angle,elbow:a.elbow?.toArray(),ball:a.ball&&pose(a.ball),brake:a===f&&!!this.io.brake
   })),
   driving:f?{kind:f.kind,id:f.id,position:V(f.rb.translation()).toArray(),baseYaw:heading(f.rb),
    yaw:heading(f.rb)+(f.ball||f.elbow?f.swing:0),speed:Math.round(V(f.rb.linvel()).length()*3.6),
    arm:f.arm,bucket:f.bucket,swing:f.swing}:null}
 }
}
