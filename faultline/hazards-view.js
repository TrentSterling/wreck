import * as T from './three.module.js'

// A single camera-facing batch for smoke, flame tongues, embers, spray and
// electrical arcs. All particles are analytic, no per-particle rigid bodies.
const vert=`
attribute vec3 center;
attribute vec4 dims;
attribute vec3 info;
varying vec2 st;
varying vec3 fx;
void main(){
  st=uv;fx=info;
  vec4 p=modelViewMatrix*vec4(center,1.);
  vec2 offset=position.xy*dims.xy;
  p.xy+=mat2(dims.w,dims.z,-dims.z,dims.w)*offset;
  gl_Position=projectionMatrix*p;
}`
const frag=`
uniform float time;
varying vec2 st;
varying vec3 fx;
void main(){
 vec2 p=st*2.-1.;
 float r=length(p);
 float t=fx.z+time*6.;
 float k=fx.x, a=fx.y;
 vec3 c;
 if(k<.5){
   float noise=.082*sin(p.x*8.+p.y*4.+t)+.055*sin(p.x*6.-p.y*9.-t*.52);
   float f=1.-smoothstep(.17,.93,r+noise);
   c=mix(vec3(.43,.39,.38),vec3(.123,.119,.14),f);
   a*=f;
 }else if(k<1.5){
   float h=st.y;
   float wave=sin(t-h*7.)*.24+sin(t*1.27-h*14.)*.10;
   float width=.78*(1.-h*h)+.075*sin(h*18.-t);
   float f=1.-abs(p.x-wave*h)/max(.01,width);
   f=min(f,1.-h*.86+.1*sin(t+h*5.));
   float burn=smoothstep(.02,.22,f)*smoothstep(0.,.13,h)*(1.-smoothstep(.79,1.,h));
   c=mix(vec3(.99,.166,.017),vec3(1.,.68,.04),smoothstep(.05,.5,f));
   c=mix(c,vec3(1.,.986,.692),smoothstep(.4,.81,f));
   a*=burn;
 }else if(k<2.5){
   a*=pow(max(0.,1.-r),2.7);
   c=vec3(1.,.41,.04);
 }else if(k<3.5){
   c=vec3(1.,.66,.13);a*=1.-smoothstep(.3,1.,r);
 }else if(k<4.5){
   c=mix(vec3(.44,.85,1.),vec3(.97,1.,1.),1.-r);
   a*=1.-smoothstep(.39,1.,r);
 }else if(k<5.5){
   c=mix(vec3(.13,.48,.78),vec3(.86,.97,1.),st.x);
   a*=1.-smoothstep(.52,1.,r);
 }else{
   c=mix(vec3(.1,.49,1.),vec3(1.),1.-r);a*=1.-smoothstep(.15,1.,r);
 }
 if(a<.012)discard;
 gl_FragColor=vec4(c,a);
}`
const poolVert=`
varying vec3 loc;
void main(){
 loc=position;
 vec3 point=position;
 point.y=0.5-smoothstep(.72,1.,length(position.xz));
 gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(point,1.);
}`
const poolFrag=`
varying vec3 loc;
uniform float time;
void main(){
 vec2 p=loc.xz;
 float r=length(p);
 float a=sin(12.*p.x+time*1.25)*sin(14.*p.y-time*.91);
 float w=sin(49.*r-9.*time+a*1.4);
 float ripple=max(0.,w-.74)*2.1;
 float edge=smoothstep(.91,1.,r);
 float foam=clamp(.095*a+edge*.4+ripple*.85,0.,.84);
 vec3 c=mix(vec3(.094,.526,.732),vec3(.87,1.,1.),foam);
 gl_FragColor=vec4(c,.48+.33*foam);
}`
const frac=x=>x-Math.floor(x)
const sootColor=new T.Color(0x211915),limit=3600
export class HazardsView{
 constructor(scene,houses){
  this.houses=houses;this.time={value:0}
  const plane=new T.PlaneGeometry(),geo=new T.InstancedBufferGeometry()
  geo.setIndex(plane.index)
  geo.setAttribute('position',plane.attributes.position)
  geo.setAttribute('uv',plane.attributes.uv)
  const attr=(key,d)=>{
   const a=new T.InstancedBufferAttribute(new Float32Array(limit*d),d).setUsage(T.DynamicDrawUsage)
   geo.setAttribute(key,a);return a
  }
  this.center=attr('center',3);this.dims=attr('dims',4);this.info=attr('info',3)
  const material=(vertexShader,fragmentShader)=>new T.ShaderMaterial({uniforms:{time:this.time},vertexShader,fragmentShader,depthWrite:false,transparent:true,toneMapped:false})
  this.sprites=new T.Mesh(geo,material(vert,frag))
  this.pools=new T.InstancedMesh(new T.RingGeometry(0,1,56,16).rotateX(-Math.PI/2),material(poolVert,poolFrag),10)
  this.pools.instanceMatrix.setUsage(T.DynamicDrawUsage)
  this.sprites.frustumCulled=this.pools.frustumCulled=false
  this.sprites.renderOrder=15;this.pools.renderOrder=12
  this.light=new T.PointLight(0xff7a19,0,7.5,1.4)
  this.mat=new T.Matrix4();this.tint=new T.Color();this.original=new Map()
  this.grid=[];this.disconnected=new Set();this.charred=new Map()
  for(const a of houses?.byId||[]){
   if(a&&(a.p.mat==='glass'||a.p.lamp))(this.grid[a.p.lot]??=[]).push(a.p.id)
  }
  scene.add(this.light,this.sprites,this.pools)
  this.reset()
 }
 dye(id,color){
  const item=this.houses?.byId[id]
  if(!item?.mesh)return
  if(!this.original.has(id))this.original.set(id,item.p.color)
  item.p.color=color
  if(item.idx>=0&&!item.hidden){
   item.mesh.setColorAt(item.idx,this.tint.set(color))
   const attr=item.mesh.instanceColor
   item.mesh.tintLo=Math.min(item.mesh.tintLo??item.idx,item.idx)
   item.mesh.tintHi=Math.max(item.mesh.tintHi??item.idx,item.idx)
   const r=attr.updateRanges[0],lo=Math.min(r?.start??Infinity,item.mesh.tintLo*3),hi=Math.max(r?r.start+r.count:0,(item.mesh.tintHi+1)*3)
   attr.clearUpdateRanges();attr.addUpdateRange(lo,hi-lo);attr.needsUpdate=true
  }
 }
 reset(){
  for(const [id,c] of this.original)this.dye(id,c)
  this.original.clear();this.charred.clear();this.disconnected.clear()
  this.sprites.geometry.instanceCount=this.pools.count=this.light.intensity=0
  this.sprites.visible=this.pools.visible=false
  this.time.value=0;this.clock=0
 }
 sprite(x,y,z,w,h,kind,alpha,angle=0,seed=0){
  if(this.n>=limit)return
  const i=this.n++
  this.center.setXYZ(i,x,y,z)
  this.dims.setXYZW(i,w,h,Math.sin(angle),Math.cos(angle))
  this.info.setXYZ(i,kind,alpha,seed)
 }
 update(state,dt,xray=false){
  if(!state)return
  this.xray=xray
  const {fires,water,power,sparks,chars}=state
  // Reverse scrubbing must also restore glass and timber that had not
  // yet burned or lost power in the selected frame.
  if(state.clock<this.clock)this.reset()
  this.clock=state.clock
  const t=this.time.value=this.houses?.tape?.active?state.clock/60:this.time.value+dt
  for(const h of power)if(!this.disconnected.has(h)){
   this.disconnected.add(h)
   for(const id of this.grid[h]||[])this.dye(id,0x0e1828)
  }
  for(const [id,level] of chars)if(this.charred.get(id)!==level){
   this.charred.set(id,level)
   const color=this.original.get(id)??this.houses?.byId[id]?.p.color
   this.dye(id,this.tint.set(color).lerp(sootColor,Math.min(.985,level*.115)).getHex())
  }
  this.n=0
  this.sprites.visible=!!(fires.length||sparks.length||water.some(w=>w.jet>0))
  this.pools.visible=!!water.length
  this.light.intensity=0
  if(!this.sprites.visible&&!this.pools.visible)return
  const key=sparks[0]||fires[0]
  if(key){
   this.light.position.set(key.x,key.y+.72,key.z)
   this.light.color.set(sparks.length?0x8ce6ff:0xff7017)
   this.light.intensity=sparks.length?Math.max(0,Math.sin(t*59))*31:12+3*Math.sin(t*24)+2*Math.sin(t*56)
  }
  for(const f of fires){
   const {x,y,z,age,id}=f
   const s=.74+Math.min(1,age*.05)*.7
   for(let j=0;j<6;j++){
    const k=id*.81+j*3.14,phase=frac(t*.445+j/6+k*.036),h=phase*4.5
    if(h>age*.29+.72)continue
    const r=s*(.93+phase*1.63)
    this.sprite(x+h*.36+.29*Math.sin(k+t),y+s*.79+h,z+.34*Math.cos(k+t)+h*.045,r,r*1.11,0,.69*(1-phase),k*.6+t*.21,k)
   }
  }
  for(const {x,y,z,age,id} of fires){
   const s=.73+Math.min(1,age*.062)*.7
   this.sprite(x,y+.53*s,z,2.7*s,2.6*s,2,.85)
   for(let j=0;j<5;j++){
    const k=id*2.51+j*2.36,w=s*(.57+.11*Math.sin(k+t*6)),h=s*(.65+.34*Math.sin(k+t*9)+(j===0?.7:0))
    this.sprite(x+.26*Math.sin(k),y+h*.44-.07,z+.27*Math.cos(k),w,h,1,.93,-.08*Math.sin(k+3*t),k)
   }
   for(let j=0;j<8;j++){
    const k=id+j*2.34,phase=frac(t*(.75+.23*Math.sin(k))+k)
    this.sprite(x+.32*Math.sin(k+t*3)+phase*.94,y+phase*2.8,z+.62*Math.cos(k),.042,.14,3,1-phase*.8,-.36+.3*Math.sin(k+t))
   }
  }
  for(const {x,y,z,t:life} of sparks){
   const b=frac(life*4.6)
   this.sprite(x,y,z,2.5,2.5,6,.9*b)
   for(let j=0;j<64;j++){
    const k=j*2.397,phase=frac(j*.271+t*2.62),r=phase*(1+.86*frac(k))
    this.sprite(x+r*Math.cos(k),y+(r+.49)*Math.sin(k)-phase*phase+.4,z+r*Math.sin(k*2.4),.039,.32,4,1-phase*.8,k-1.57)
   }
  }
  this.pools.count=water.length
  water.forEach(({x,y,z,r,level,jet},i)=>{
   this.mat.makeScale(r,level,r).setPosition(x,level*.5,z)
   this.pools.setMatrixAt(i,this.mat)
   if(!jet)return
   const strength=Math.min(1,jet)*(.94+.07*Math.sin(t*9))
   const height=4.12*strength
   this.sprite(x,y+height*.45,z,.43,height*1.16,5,.91)
   for(let j=0;j<138;j++){
    const k=j*2.41,phase=frac(t*(.67+.09*Math.cos(k))+.619*j),len=(.42+2.75*frac(j*.397))*phase
    const dx=Math.sin(k)*len,dz=Math.cos(k)*len
    const h=4*phase*(1-phase)*height*(.56+.48*frac(k*.573))
    const width=.052+.16*(1-phase)
    this.sprite(x+dx,y+(level-y)*phase+h,z+dz,width,width*(2+Math.abs(phase-.5)*7),j%3?4:5,.82,-Math.atan2(Math.sin(k),3.5-7*phase))
   }
   for(let j=0;j<25;j++){
    const k=j*2.4,len=frac(t*.52+k)*2.75
    this.sprite(x+Math.cos(k)*len,level+.04,z+Math.sin(k)*len,.44,.17,4,.58)
   }
  })
  if(this.pools.count)this.pools.instanceMatrix.needsUpdate=true
  this.sprites.geometry.instanceCount=this.n
  for(const a of [this.center,this.dims,this.info])if(this.n){
   a.clearUpdateRanges();a.addUpdateRange(0,this.n*a.itemSize);a.needsUpdate=true
  }
 }
}
