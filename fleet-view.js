import {panels} from './vehicle-panels.js'
import {crumple} from './crumple.js'
import * as T from './three.module.js'

const v=(...a)=>new T.Vector3(...a),M=()=>new T.Matrix4(),Q=()=>new T.Quaternion(),color=new T.Color()
const X=v(1,0,0),Y=v(0,1,0),Z=v(0,0,1),I=Q(),rx=n=>Q().setFromAxisAngle(X,n),ry=n=>Q().setFromAxisAngle(Y,n),rz=n=>Q().setFromAxisAngle(Z,n)
const one=v(1,1,1),half=Math.PI/2,pair=[-1,1]
const dark=0x202938,rubber=0x10141b,steel=0x8796a7,silver=0xd7e0e3,glass=0x254759,shine=0x6d9ba8,white=0xfaeece,amber=0xffb10a,red=0xff3220
const tx=(x,y,z,q=I)=>M().compose(v(x,y,z),q,one)
const pose=p=>M().compose(v().fromArray(p),Q().fromArray(p,3),one)
const wheels={
 car:[.82,-.315,.355,[-1.31,1.29]],truck:[1,-.41,.46,[-1.89,.95,2.12]],bus:[1.08,-.42,.48,[-2.83,2.91]],
 dozer:[1.17,-.21,.44,[-1.52,0,1.52]],crane:[1.21,-.24,.44,[-1.58,0,1.58]],excavator:[1.13,-.21,.44,[-1.32,0,1.32]]
}
// Tapered roof and bevelled bumper profiles, with a separate windshield slope.
function profile(roof){
 const g=new T.BufferGeometry(),xyz=[],uv=[],indices=[]
 const ring=(y,w,d,shift=0)=>[[-.5,-.443],[-.5,.443],[-.434,.5],[.434,.5],[.5,.443],[.5,-.443],[.434,-.5],[-.434,-.5]].map(([x,z])=>[x*w,y,z*d+shift])
 const levels=roof?[ring(-.5,1,1),ring(.46,.845,.641,.038),ring(.5,.817,.623,.038)]:
 [ring(-.5,.969,.973),ring(-.423,1,1),ring(.398,.968,.961),ring(.5,.928,.923)]
 for(let j=0;j<levels.length-1;j++){
  const lo=levels[j],hi=levels[j+1]
  for(let i=0;i<8;i++){
   const k=xyz.length/3,e=(i+1)%8
   xyz.push(...lo[i],...lo[e],...hi[e],...hi[i])
   const u0=lo[i][1]+.5,u1=hi[i][1]+.5
   uv.push(0,u0,1,u0,1,u1,0,u1)
   indices.push(k,k+1,k+2,k+2,k+3,k)
  }
 }
 for(const rim of [levels[0].slice().reverse(),levels.at(-1)]){
  const k=xyz.length/3
  for(const p of rim){xyz.push(...p);uv.push(p[0]+.5,p[2]+.5)}
  for(let i=1;i<7;i++)indices.push(k,k+i,k+i+1)
 }
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(indices);g.computeVertexNormals();return g
}
// Grime, baked enamel chips, scoring and road dust share a single tiled lookup.
// Keep the projection on the part as it moves, flips and detaches.
function finishMap(){
 const n=256,p=new Uint8Array(n*n*4),s=x=>x*x*(3-2*x),byte=x=>Math.min(255,Math.max(0,255*x))
 const hash=(x,y)=>{
  let z=Math.imul(x+21,374761393)^Math.imul(y+657,668265263)
  z=Math.imul(z^(z>>>13),1274126177)
  return ((z^(z>>>16))>>>0)/4294967296
 }
 function field(u,v,w,h=w){
  const x=u*w,y=v*h,i=x|0,j=y|0,a=s(x-i),b=s(y-j),r=(i+1)%w,t=(j+1)%h
  return (hash(i,j)*(1-a)+hash(r,j)*a)*(1-b)+(hash(i,t)*(1-a)+hash(r,t)*a)*b
 }
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const k=4*(x+y*n),u=x/n,v=y/n,fine=hash(x,y),rain=field(u,v,101,5)
  const mid=field(u,v,21,25),chip=field(u,v,48,74),spot=field(u,v,8,5)
  p[k]=byte(.41*spot+.25*mid+.2*rain+.14*fine)
  p[k+1]=byte(.44*chip+.29*mid+.12*spot+.15*fine)
  p[k+2]=byte(.39*chip+.46*fine+.15*field(u,v,43,127))
  p[k+3]=byte(.61*rain+.23*spot+.16*fine)
 }
 for(let i=0;i<102;i++){
  const px=hash(i,11)*n,py=hash(33,i)*n,len=5+hash(i,42)**3*43
  const slope=(hash(22,i)-.5)*(i%4?.5:2)
  for(let j=0;j<len;j++){
   const k=4*(((px+j)&255)+n*((py+slope*j)&255))
   if(hash(i,j)>.21)p[k+1]=byte(.74+.26*hash(j,99))
  }
 }
 const tex=new T.DataTexture(p,n,n)
 tex.generateMipmaps=true;tex.needsUpdate=true;tex.wrapS=tex.wrapT=T.RepeatWrapping
 tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter
 return tex
}
function coat(mat,map,tubular){
 mat.customProgramCacheKey=()=>tubular?'fleet-curved':'fleet-flat'
 mat.onBeforeCompile=shader=>{
  shader.uniforms.fleetWear={value:map}
  const decl='varying vec4 vCoat; varying vec4 vBorder;\n'
  shader.vertexShader=decl+'attribute vec3 fleetFinish;\n'+shader.vertexShader.replace('#include <uv_vertex>',`
   #include <uv_vertex>
   vec3 sizeM=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
   vec2 spanM=vec2(abs(normal.x)>.6?sizeM.z:sizeM.x,abs(normal.y)>.6?sizeM.z:sizeM.y);
   ${tubular?'spanM=abs(normal.y)>.5?vec2(sizeM.x*2.):vec2(sizeM.x*6.283,sizeM.y);':''}
   vCoat=vec4(uv*spanM*.81+fleetFinish.z*vec2(.741,.247),fleetFinish.x,fleetFinish.y+position.y*sizeM.y);
   vBorder=vec4(uv,1.-uv)*spanM.xyxy;
   ${tubular?'vBorder.xz=vec2(1.);':''}
  `)
  shader.fragmentShader=decl+'uniform sampler2D fleetWear;\n'+shader.fragmentShader.replace('#include <metalnessmap_fragment>',`
   #include <metalnessmap_fragment>
   vec4 patina=texture2D(fleetWear,vCoat.xy);
   vec2 footprint=max(fwidth(vBorder.xy),vec2(.0001));
   vec4 lip=1.-smoothstep(vec4(.0),vec4(.013)+footprint.xyxy,vBorder);
   lip*=min(vec2(1.),.033/footprint).xyxy;
   float top=max(lip.x,lip.w),bottom=max(lip.z,lip.y),rolled=max(top,bottom);
   float chassis=1.-smoothstep(-.54,1.35,vCoat.w);
   float grime=clamp(.13+.54*chassis+.53*(patina.r-.5)+.34*(patina.a-.5),0.,.92);
   float pits=smoothstep(.65,.86,patina.g+.21*rolled);
   float mud=chassis*smoothstep(.53,.89,patina.b+grime*.19);
   diffuseColor.rgb*=.98+.4*(patina.r-.5)+.29*(patina.b-.5)-.43*grime+.31*top-.32*bottom;
   if(vCoat.z<.5){
    // Exposed primer and bare metal along chipped margins of painted steel.
    float rust=smoothstep(.64,.84,patina.g+.2*rolled);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.135,.054,.024),.86*rust);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.28,.245,.182),pits*pits*.93);
    metalnessFactor=mix(metalnessFactor,.48,pits);
    roughnessFactor=.43+.41*grime;
   }else if(vCoat.z<1.5){
    roughnessFactor=.89;
    diffuseColor.rgb*=.83+.51*patina.b;
   }else if(vCoat.z<2.5){
    roughnessFactor=.25+.42*grime;
    metalnessFactor=.49;
    diffuseColor.rgb*=.87+.33*patina.a;
   }else if(vCoat.z<3.5){
    roughnessFactor=.19+.24*(1.-patina.a);metalnessFactor=.23;
    diffuseColor.rgb*=.68+.61*(vBorder.y/(vBorder.y+vBorder.w+.001));
   }
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.14,.087,.043),mud*.61);
   diffuseColor.rgb+=vec3(.078,.073,.061)*top;
  `).replace('#include <opaque_fragment>',`
   if(vCoat.z>2.5&&vCoat.z<3.5){
    vec3 refl=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    float sky=smoothstep(-.21,.62,refl.y);
    float haze=smoothstep(.0,.48,abs(refl.y-.15*refl.x));
    float stripe=1.-smoothstep(.015,.082,abs(refl.y-.47+.18*refl.x));
    float fres=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);
    outgoingLight+=vec3(.33,.57,.83)*(.045+.183*sky+.11*(1.-haze)+.12*stripe+.33*fres)*(.79+.31*patina.a);
   }else if(vCoat.z>=3.5)outgoingLight+=diffuseColor.rgb*.28;
   #include <opaque_fragment>
  `)
 }
}
// Local ground contact remains readable when real-time shadow maps are off.
function contacts(){
 const ge=new T.PlaneGeometry(1,1).rotateX(-half)
 const material=new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  vertexShader:`varying vec2 vP; varying float vAmount;
   void main(){vP=uv*2.-1.;vAmount=instanceColor.r;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
   }`,
  fragmentShader:`varying vec2 vP; varying float vAmount;
   void main(){
    vec2 a=vP*vP;float d=dot(a,a);
    gl_FragColor=vec4(.023,.018,.016,vAmount*(1.-smoothstep(.06,.99,d)));
    #include <colorspace_fragment>
   }`
 })
 const mesh=new T.InstancedMesh(ge,material,40)
 mesh.count=0;mesh.setColorAt(0,new T.Color());mesh.frustumCulled=false
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.instanceColor.setUsage(T.DynamicDrawUsage)
 return mesh
}

const t=M(),scale=v(),position=v()
export class FleetView{
 constructor(scene,camera){
  this.camera=camera;this.scene=scene;this.batches=[]
  this.coating=finishMap()
  this.bentMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.69,metalness:.23,flatShading:true,side:T.DoubleSide,map:this.coating})
  this.bentMat.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    vec4 patina=texture2D(map,vMapUv);
    diffuseColor.rgb*=.57+.39*patina.b+.32*patina.r;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.17,.093,.046),smoothstep(.69,.91,patina.g)*.78);
   `)
  }
  const batch=(shape,max,roughness=.63,metalness=.1)=>{
   const mat=new T.MeshStandardMaterial({roughness,metalness})
   coat(mat,this.coating,shape.type==='CylinderGeometry'||shape.type==='IcosahedronGeometry')
   shape.setAttribute('fleetFinish',new T.InstancedBufferAttribute(new Float32Array(max*3),3).setUsage(T.DynamicDrawUsage))
   const mesh=new T.InstancedMesh(shape,mat,max)
   mesh.count=0;mesh.setColorAt(0,new T.Color());mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
   mesh.instanceColor.setUsage(T.DynamicDrawUsage);mesh.castShadow=mesh.receiveShadow=true
   mesh.frustumCulled=false;this.batches.push(mesh);scene.add(mesh);return mesh
  }
  this.rect=batch(new T.BoxGeometry(),8600)
  this.tube=batch(new T.CylinderGeometry(1,1,1,12),3600)
  this.shell=batch(profile(false),590,.39,.26)
  this.roof=batch(profile(true),150,.3,.26)
  this.sphere=batch(new T.IcosahedronGeometry(1,1),48,.48,.48)
  this.contact=contacts()
  this.batches.push(this.contact);scene.add(this.contact)
  this.cache=new Map()
 }
 clearBent(g){
  if(!g?.bent)return
  this.scene.remove(g.bent);g.bent.geometry.dispose();g.bent=null
 }
 reset(){for(const g of this.cache.values())this.clearBent(g);for(const mesh of this.batches)mesh.count=0;this.cache.clear();this.last=null}
 dispose(){this.reset();this.bentMat.dispose();this.coating.dispose();for(const mesh of this.batches){this.scene.remove(mesh);mesh.material.dispose();mesh.geometry.dispose();mesh.dispose()}}
 draw(mesh,c,x,y,z,w,h,d,q=I){
  const local=t.compose(position.set(x,y,z),q,scale.set(w,h,d)).premultiply(this.frame)
  const type=c===glass?3:c===rubber||c===dark?1:c===steel||c===silver?2:c===white||c===red||c===amber?4:0
  this.parts.push([mesh,c,local.clone(),type,local.elements[13],this.parts.length*.413])
 }
 box(c,x,y,z,w,h,d,q=I,shape=this.rect){this.draw(shape,c,x,y,z,w,h,d,q)}
 tubeAt(c,x,y,z,r,h,q=I){this.draw(this.tube,c,x,y,z,r,h,r,q)}
 rod(c,a,b,r,wide=0){
  const diff=b.clone().sub(a),mid=a.clone().lerp(b,.5),h=diff.length()
  if(h<.002)return
  this.draw(wide?this.rect:this.tube,c,mid.x,mid.y,mid.z,wide||r,h,r,Q().setFromUnitVectors(Y,diff.normalize()))
 }
 panel(b,paint,loose=false){
  const saved=this.frame,s=Math.sign(b.x),tag=b.tag
  if(!loose)this.frame=saved.clone().multiply(tx(b.x,b.y,b.z,rx(b.rx)))
  const c=tag==='bumper'?steel:['rear','guard','grille'].includes(tag)?dark:paint
  this.box(c,0,0,0,b.w,b.h,b.d,I,['hood','trunk','roof'].includes(tag)?this.shell:this.rect)
  if(tag==='door')this.box(silver,s*.044,.135,.24,.036,.04,.17)
  if(tag==='bumper'||tag==='rear')this.box(white,0,.036,b.nz*(b.d*.5+.01),.39,.135,.024)
  if(tag==='trunk'){
   this.box(dark,0,.129,.216,1.55,.063,.22)
   for(const side of pair)this.box(dark,.55*side,.08,.216,.079,.139,.1)
  }
  if(tag==='guard')for(let i=-5;i<=5;i++)this.box(amber,i*.174,0,.058,.073,.36,.04,rz(-.43))
  if(tag==='cover')for(let i=-2;i<=2;i++)this.box(dark,s*.041,0,i*.188,.035,.445,.083)
  if(tag==='grille')for(let i=-2;i<=2;i++)this.box(steel,0,i*.083,-.059,1.256,.023,.043)
  if(tag==='side'){
   this.box(dark,s*.038,.176,0,.025,.071,b.d)
   this.box(white,s*.038,-.206,0,.025,.078,b.d)
  }
  if(tag==='roof'){
   this.tubeAt(dark,0,.097,.456,.13,.059)
   this.tubeAt(amber,0,.202,.456,.101,.161)
   this.tubeAt(white,0,.283,.456,.081,.021)
   for(const side of pair)this.box(white,side*.416,.006,-.77,.194,.114,.092)
  }
  this.frame=saved
 }
 skins(a){
  const {parts,windows}=panels(a.kind)
  parts.forEach((b,i)=>{if(!(a.peeled>>i&1))this.panel(b,a.paint)})
  windows.forEach((b,i)=>{if(!(a.shattered>>i&1))this.box(glass,b.x,b.y,b.z,b.w,b.h,b.d,rx(b.rx).multiply(rz(b.rz)))})
 }
 // A vehicle's local matrices are reused until its panels deform or its rig moves.
 body(a){
  this.skinStart=0;this.skinEnd=undefined
  const paint=a.paint,kind=a.kind
  const box=this.box.bind(this),tube=this.tubeAt.bind(this),rod=this.rod.bind(this)
  const car=kind==='car',bus=kind==='bus',truck=kind==='truck'
  this.frame=M()
  if(car||truck||bus){
   const w=car?.95:truck?1.13:1.21,l=car?2.12:truck?3.02:4.52
   const front=-l,rear=l,d=2*l,z=0
   this.skins(a)
   box(dark,0,-.216,z,2*w-.16,.17,d-.08)
   box(paint,0,.03,z,w*2-(car?.19:.08),.46,d,I,this.shell)
   box(dark,0,.014,z,w*2-(car?.176:.05),.072,d-.05)
   box(rubber,0,.08,front,.9,.21,.052)
   for(let i=0;i<3;i++)box(steel,0,.015+i*.07,front-.032,.81,.018,.018)
   for(const s of pair){
    box(white,s*(w-.32),.13,front,.39,.137,.068)
    box(amber,s*(w-.12),.126,front,.086,.14,.08)
    box(a.brake?0xff7044:red,s*(w-.294),.13,rear,.43,.16,.058)
    box(dark,s*w,-.16,.1,.08,.097,car?1.84:truck?2:4.7)
    if(car){
     for(const edge of [-1.485,1.487])box(paint,s*.857,.125,edge,.096,.3,1.205)
     if(!(a.peeled&(1<<(s<0?4:6)))){
      box(dark,s*.98,.391,-.78,.25,.12,.176,ry(s*.32),this.shell)
      box(shine,s*1.01,.393,-.689,.16,.079,.016,ry(s*.32))
     }
    }else{
     box(dark,s*(w+.051),1.1,front+.32,.19,.29,.13)
     box(steel,s*w,.962,front+.32,.28,.045,.052)
    }
   }
   if(car){
    box(dark,0,.314,.106,1.798,.079,2.337)
    box(paint,0,.863,.201,1.538,.096,1.685,I,this.shell)
    if(a.shattered)for(const s of pair){
     box(dark,s*.411,.479,.001,.49,.418,.13,rx(.17))
     box(rubber,s*.411,.69,.04,.302,.148,.129)
    }
    if(a.peeled&4){
     box(dark,0,.275,-1.581,1.461,.099,.894)
     box(rubber,0,.342,-1.58,.864,.117,.616)
     for(let i=-2;i<=2;i++)box(steel,i*.138,.412,-1.58,.077,.059,.533)
    }
    if(a.peeled&8)box(rubber,0,.272,1.748,1.446,.064,.582)
    for(const s of pair){
     rod(paint,v(.875*s,.35,-1.136),v(.735*s,.846,-.605),.077,.064)
     rod(paint,v(.875*s,.35,1.347),v(.735*s,.846,.986),.136,.096)
     box(dark,s*.83,.574,.17,.063,.51,.081,rz(s*.26))
    }
    box(red,0,.79,1.068,.47,.037,.037)
   }else{
    const len=bus?d:2.04,mid=front+len*.5
    box(a.peeled?0x454f5b:paint,0,.555,mid,w*2-.095,.704,len-.045)
    box(paint,0,.865,mid,w*2-.031,.077,len-.02)
    box(bus?white:paint,0,1.83,mid,w*2-.062,.22,len-.05,I,this.shell)
    if(truck)box(dark,0,1.286,front+len-.06,w*2-.11,.915,.121)
    box(dark,0,1.269,front-.032,.06,.82,.066,rx(.068))
    for(const s of pair){
     const n=bus?9:2
     for(let k=0;k<=n;k++){
      box(dark,s*(w-.019),1.29,front+k*len/n,.082,.867,.073)
      if(a.shattered&&k<n)box(dark,s*(w-.462),1.038,front+(k+.8)*len/n,.624,.417,.102,rx(.19))
     }
     if(bus){
      for(const j of [front+.756,.53])box(dark,s*w,.916,j,.069,1.67,.082)
      for(let i=0;i<4;i++)box(steel,s*w,.574,rear-.37-i*.19,.048,.114,.128)
     }
     for(let i=0;i<3;i++)box(amber,s*(.48+i*.24),1.818,front,.094,.087,.087)
    }
    // Rubber wipers, a narrow sun visor, and layered radiator fins.
    box(dark,0,1.695,front-.038,2*w-.13,.073,.16)
    for(const s of pair){
     rod(rubber,v(s*.29,.87,front-.086),v(s*.65,1.072,front-.1),.016)
     rod(rubber,v(s*.32,1.04,front-.109),v(s*.93,1.117,front-.112),.018)
     box(red,s*(w-.148),.546,rear-.015,.108,.328,.088)
    }
    if(bus){
     for(const s of pair){
      box(steel,s*(w+.028),.911,mid,.039,.032,len-.097)
      box(steel,s*(w+.028),1.533,mid,.038,.027,len-.112)
      for(const z of [front+.11,rear-.11])box(amber,s*(w+.04),.48,z,.047,.1,.142)
     }
     box(dark,0,.572,rear-.01,1.76,.311,.085)
     for(let i=0;i<3;i++)box(steel,0,.456+i*.105,rear+.044,1.69,.028,.035)
     box(silver,0,1.968,.31,1.37,.21,2.66,I,this.shell)
     for(let i=0;i<6;i++)box(dark,0,2.085,-.58+i*.31,1.11,.033,.095)
    }else{
     this.skinEnd=this.parts.length
     const tilt=Math.max(a.arm,a.bucket)*.94
     rod(steel,v(0,.29,-.3),v(0,.41+Math.sin(tilt)*2.72,2.8-Math.cos(tilt)*2.72),.11)
     this.frame=tx(0,.34,2.8,rx(tilt))
     box(steel,0,.012,-1.78,2.18,.144,3.56)
     for(const s of pair){
      box(paint,s*1.055,.56,-1.78,.12,1.075,3.55)
      box(dark,s*1.05,1.092,-1.78,.2,.112,3.66)
      for(let i=0;i<6;i++)box(amber,s*1.134,.56,-i*.663-.12,.068,.96,.129,rx(.093))
     }
     for(const u of [0,-3.5])box(paint,0,.56,u,2.08,1.06,.105)
     for(let i=-3;i<4;i++)box(dark,i*.31,.55,.067,.065,.97,.044)
    }
   }
   return
  }
  const [track,yy,r,ax]=wheels[kind],end=ax[2]
  box(dark,0,-.036,0,track*2,.533,2*end+.67)
  for(const s of pair){
   box(rubber,s*(track-.09),yy,0,.524,.754,end*2+.5)
   for(const t of pair){
    box(dark,s*(track-.095),yy+t*.336,0,.561,.114,end*2+.38)
    for(let i=-6;i<=6;i++)box(steel,s*(track-.095),yy+t*.38,end*i/6,.585,.062,.063)
    for(let i=0;i<5;i++){
     const a=(i-2)*.504
     box(0x656057,s*(track-.09),yy+Math.sin(a)*.431,t*(end+Math.cos(a)*.431),.573,.135,.064,rx(-t*a))
    }
    tube(steel,s*(track+.185),yy,t*end*.53,.205,.078,rz(half))
    tube(dark,s*(track+.221),yy,t*end*.53,.122,.085,rz(half))
   }
  }
  const swivel=ry(kind==='dozer'?0:a.swing)
  this.skinStart=this.parts.length
  this.frame=tx(0,0,0,swivel)
  this.skins(a)
  tube(steel,0,.226,0,1.02,.19)
  tube(dark,0,.297,0,1.096,.08)
  for(const s of pair){
   // Recessed service bays, anti-slip steps, grab rails and fasteners.
   const x=s*1.117
   box(dark,x,.545,-.18,.241,.277,1.68)
   for(const z of [-.83,-.36,.11,.58]){
    box(0x625444,x+s*.127,.555,z,.035,.207,.381)
    box(silver,x+s*.154,.603,z-.107,.022,.028,.085)
   }
   box(steel,x,.38,-.409,.459,.064,1.337)
   for(let k=0;k<6;k++)box(dark,x+s*.141,.424,k*.192-.856,.159,.025,.087)
   if(s===-1||kind==='dozer'){
    const a=v(s*1.163,.783,-.892),b=v(s*1.163,1.472,-.806),c=v(s*1.163,1.472,.169),d=v(s*1.163,.778,.226)
    rod(steel,a,b,.031);rod(steel,b,c,.031);rod(steel,c,d,.031)
   }
  }
  box(paint,0,.568,.117,2.419,.452,end*2+.62,I,this.shell)
  box(paint,0,1.069,1.089,2.17,.718,1.307,I,this.shell)
  box(steel,0,.811,1.791,2.17,.071,.128)
  box(dark,0,1.331,1.735,1.958,.131,.126)
  for(let i=-3;i<=3;i++)tube(steel,.294*i,1.341,1.809,.028,.041,rx(half))
  box(rubber,-.148,1.435,1.079,1.091,.038,.767)
  for(let i=0;i<7;i++)box(steel,-.148,1.465,.775+.101*i,1.02,.031,.029)
  const cabX=kind==='dozer'?0:-.61
  box(dark,cabX,.926,-.281,1.021,.302,1.349)
  box(dark,cabX,1.304,.041,.582,.626,.145,rx(.117))
  box(rubber,cabX,1.598,.069,.383,.228,.168)
  for(const s of pair)for(const z of [-.958,.382])box(paint,cabX+s*.496,1.488,z,.092,1.349,.098)
  box(dark,cabX,1.232,-.286,1.076,.055,1.413)
  box(rubber,cabX,2.023,-.279,1.072,.067,1.415)
  for(const x of [cabX-.524,cabX+.524]){
   box(dark,x,1.549,-.01,.033,.932,.063)
   box(silver,x,1.119,.201,.072,.052,.151)
  }
  rod(rubber,v(cabX-.24,1.278,-.987),v(cabX+.193,1.785,-.989),.018)
  rod(rubber,v(cabX-.145,1.669,-.997),v(cabX+.353,1.759,-.997),.017)
  box(steel,cabX,1.011,.409,.793,.078,.036)
  for(const s of pair){
   box(dark,cabX+s*.582,1.843,-.884,.219,.046,.06)
   box(steel,cabX+s*.691,1.809,-.884,.081,.23,.147)
  }
  tube(dark,.83,1.512,.95,.112,1.218)
  tube(steel,.83,2.123,.95,.134,.124)
  tube(rubber,.83,2.183,.95,.102,.026)
  for(let i=0;i<3;i++)tube(0x665e53,.83,1.576+.127*i,.95,.124,.062)
  for(const s of pair){
   box(red,.845*s,.645,end+.32,.28,.132,.074)
  }
  this.skinEnd=this.parts.length
  if(kind==='dozer'){
   const tip=v(...a.tip)
   for(const s of pair){
    const b=tip.clone().add(v(s*1.19,0,.14))
    rod(dark,v(s*1.292,0,.22),b,.217,.176)
    const start=v(s*.78,.77,-1.285)
    rod(silver,start,b,.077);rod(0xc68813,start,start.clone().lerp(b,.57),.135)
    rod(dark,start.clone().lerp(b,.54),start.clone().lerp(b,.61),.144)
   }
   this.frame=tx(...a.tip,rx(a.angle).multiply(ry(a.swing*.4)))
   box(paint,0,0,0,3.337,1.217,.266)
   box(steel,0,-.557,-.161,3.389,.192,.226,rx(.257))
   box(paint,0,.571,-.125,3.374,.24,.295,rx(-.38))
   for(let i=-5;i<=5;i++)tube(dark,.287*i,-.54,-.286,.038,.047,rx(half))
   for(const s of pair)box(paint,1.667*s,.035,-.19,.115,1.297,.62)
   return
  }
  const tip=v(...a.tip).applyQuaternion(swivel.clone().invert())
  if(kind==='excavator'){
   const elbow=v(...a.elbow).applyQuaternion(swivel.clone().invert()),base=v(.296,1.02,-.72)
   elbow.x=.202
   rod(paint,base,elbow,.4,.37)
   rod(paint,elbow,tip,.321,.312)
   // Lift cylinder, stick linkage and bucket ram span moving pivots.
   const ram=(a,b)=>{
    const at=f=>a.clone().lerp(b,f)
    rod(silver,a,b,.069);rod(0x41444b,a,at(.55),.104)
    rod(0xcb8518,at(.02),at(.49),.111);rod(dark,at(.49),at(.57),.12)
    for(const p of [a,b])tube(steel,...p.toArray(),.091,.255,rz(half))
   }
   const lift=base.clone().lerp(elbow,.63).add(v(.169,-.195,.04))
   ram(v(.49,.837,-1.294),lift)
   const bend=elbow.clone().add(v(.054,.392,-.112))
   rod(paint,elbow,bend,.229,.245)
   ram(base.clone().lerp(elbow,.22).add(v(.041,.19,0)),bend)
   const linkage=tip.clone().add(v(.051,.08,.523).applyQuaternion(rx(a.angle)))
   ram(elbow.clone().lerp(tip,.12).add(v(.139,.052,.149)),linkage)
   rod(dark,linkage,tip,.142,.118)
   // Bundled hoses cross the knuckle with a flexible return loop.
   for(const delta of [0,.083]){
    const path=[base.clone().add(v(.227,.14+delta,.01)),elbow.clone().add(v(.253,.241+delta,.199)),
     elbow.clone().add(v(.286,.33+delta,-.119)),elbow.clone().add(v(.252,.058,-.358-delta)),
     elbow.clone().lerp(tip,.88).add(v(.207,.05,-.12-delta)),tip.clone().add(v(.224,.033,.06))]
    for(let i=1;i<path.length;i++)rod(rubber,path[i-1],path[i],.029)
   }
   for(const p of [base,elbow,tip]){
    tube(dark,...p.toArray(),.249,.459,rz(half));tube(steel,...p.toArray(),.132,.49,rz(half))
   }
   this.frame.multiply(tx(...tip.toArray(),rx(a.angle)))
   box(dark,0,-.398,.126,1.272,.17,1.044)
   box(steel,0,-.083,-.415,1.267,.856,.214,rx(-.181))
   for(const s of pair)box(dark,s*.584,-.096,.024,.145,.766,1.032,rx(-.195))
   for(let i=-2;i<=2;i++){
    box(0x736350,i*.259,-.377,.688,.163,.145,.422,rx(.196))
    box(steel,i*.259,-.394,.916,.142,.119,.22,rx(.29),this.shell)
   }
  }else{
   const base=v(.3,1.07,-.76),a1=base.clone().lerp(tip,.65)
   rod(dark,base,tip,.354,.349)
   rod(paint,base,a1,.515,.491)
   rod(dark,v(.3,1.02,1.071),tip,.04)
   rod(steel,v(.323,.664,-1.45),a1,.093)
   rod(dark,v(.323,.664,-1.45),base.clone().lerp(tip,.314),.152)
   for(let i=0;i<4;i++)rod(dark,base.clone().lerp(tip,.478+.051*i),base.clone().lerp(tip,.503+.051*i),.521,.5)
   tube(amber,...tip.toArray(),.313,.411,rz(half))
   tube(dark,...tip.toArray(),.191,.46,rz(half))
  }
 }
 distant(a){
  const kind=a.kind,car=kind==='car',bus=kind==='bus',truck=kind==='truck'
  const [w,y,r,ax]=wheels[kind],l=car?2.11:bus?4.5:truck?3.01:ax[2]+.4
  this.frame=M()
  this.box(dark,0,-.19,0,2*w,.28,2*l)
  this.box(a.paint,0,.16,0,2*w+.22,car?.39:1.06,2*l,I,this.shell)
  this.box(glass,0,car?.58:1.23,truck?-1.95:0,w*2,car?.51:1,car?2.51:bus?8.84:2,I,car?this.roof:this.shell)
  this.box(a.paint,0,car?.857:1.79,truck?-1.95:0,w*1.92,.11,car?1.68:bus?8.84:2)
  if(truck)this.box(a.paint,0,.82,1.02,2.09,1.07,3.56)
  for(const s of pair)for(const z of [ax[0],ax[ax.length-1]])this.box(rubber,s*w,y,z,.31,2*r,2*r)
 }
 tyre(track,r){
  this.frame=M()
  const tube=this.tubeAt.bind(this),d=track?.46:.288
  tube(rubber,0,0,0,r,d,rz(half))
  tube(track?dark:steel,0,0,0,r*.702,d+.026,rz(half))
  tube(track?steel:dark,0,0,0,r*.511,d+.035,rz(half))
  tube(track?amber:silver,0,0,0,r*.267,d+.073,rz(half))
  if(!track)for(let i=0;i<3;i++)this.box(silver,0,0,0,d+.052,r*.17,r*1.196,rx(i*Math.PI/3))
 }
 add(parts,world){
  for(const [mesh,c,matrix,type,height,seed] of parts){
   if(mesh.count>=mesh.instanceMatrix.count)continue
   const i=mesh.count++
   mesh.setMatrixAt(i,t.multiplyMatrices(world,matrix))
   mesh.setColorAt(i,color.set(c))
   mesh.geometry.attributes.fleetFinish.setXYZ(i,type,height,seed+this.seed)
  }
 }
 update(data){
  if(!data||data===this.last)return
  this.last=data
  for(const mesh of this.batches)mesh.count=0
  const live=new Set()
  for(const group of this.cache.values())if(group.bent)group.bent.visible=false
  for(const a of data.vehicles){
   live.add(a.id)
   const distance=this.camera?position.fromArray(a.pose).distanceToSquared(this.camera.position):0
   if(distance>14400)continue
   const base=pose(a.pose),[x,y,r,ax]=wheels[a.kind],track=!!a.tip
   this.seed=a.id*.251
   if(a.pose[1]<2.3){
    const [px,py,pz]=a.pose,b=base.elements
    const len=a.kind==='bus'?10.33:a.kind==='truck'?7.03:5.38
    const strength=(track?.73:.59)*Math.max(0,Math.min(1,(2.3-py)*.8))
    const index=this.contact.count++
    this.contact.setMatrixAt(index,t.makeRotationY(Math.atan2(b[8],b[10])).scale(scale.set(x*2.94,1,len)).setPosition(px,.082,pz))
    this.contact.setColorAt(index,color.setRGB(strength,0,0))
   }
   let group=this.cache.get(a.id)
   if(!group||group.kind!==a.kind){
    this.clearBent(group)
    this.parts=[];this.tyre(track,r)
    this.cache.set(a.id,group={kind:a.kind,tyres:this.parts})
   }
   if(distance>2025&&!track&&!a.loose.length&&!a.damage){
    if(!group.low){this.parts=[];this.distant(a);group.low=this.parts}
    this.add(group.low,base);continue
   }
   const damage=[a.paint,a.shattered,a.peeled,a.marks].join()
   const state=[damage,a.arm,a.swing,a.bucket,a.brake].join()
   const yaw=track&&a.kind!=='dozer'?a.swing:0
   if(group.state!==state){
    this.parts=[];this.body(a)
    group.body=this.parts;group.state=state
    // Keep the mesh in the rotating cab's frame. Steering, wheel motion,
    // brake lights and hydraulic articulation never retessellate the dents.
    if(group.damage!==damage){
     this.clearBent(group)
     group.damage=damage;group.skip=null
     if(a.marks?.length){
      const region=this.parts.slice(this.skinStart,this.skinEnd)
      const {keep,geometry}=crumple(a,region,this.rect,this.shell)
      if(geometry){
       const live=new Set(keep)
       group.skip=region.map(part=>!live.has(part))
       if(yaw)geometry.rotateY(-yaw)
       const mesh=group.bent=new T.Mesh(geometry,this.bentMat)
       mesh.receiveShadow=mesh.castShadow=true;mesh.matrixAutoUpdate=false
       this.scene.add(mesh)
      }
     }
    }
    if(group.skip)group.body=this.parts.filter((p,i)=>!group.skip[i-this.skinStart])
   }
   if(group.bent){
    group.bent.visible=true;group.bent.matrix.copy(base);group.bent.matrixWorldNeedsUpdate=true
    if(yaw)group.bent.matrix.multiply(t.makeRotationY(yaw))
   }
   this.add(group.body,base)
   for(let i=0;i<ax.length*2;i++){
    const q=ry(!track&&i<2?a.steer*.44:0).multiply(rx(a.spin))
    const wheel=a.loose[i]?pose(a.loose[i]):tx(x*pair[i%2],y,ax[i>>1],q).premultiply(base)
    this.add(group.tyres,wheel)
   }
   if(a.ball){
    const tip=v(...a.tip).applyMatrix4(base),p=v().fromArray(a.ball),top=p.clone().lerp(tip,.15)
    this.parts=[];this.frame=M()
    this.rod(rubber,tip,p,.041);this.rod(steel,top,p,.107)
    this.draw(this.sphere,dark,...p.toArray(),.879,.879,.879,Q().fromArray(a.ball,3))
    this.add(this.parts,this.frame)
   }
  }
  for(const b of data.parts||[]){
   this.seed=b.owner*.251
   this.parts=[];this.frame=M()
   this.panel(panels(b.kind).parts[b.index],b.paint,true)
   this.add(this.parts,pose(b.pose))
  }
  for(const [id,g] of this.cache)if(!live.has(id)){this.clearBent(g);this.cache.delete(id)}
  for(const mesh of this.batches){
   mesh.visible=!!mesh.count
   for(const a of [mesh.instanceMatrix,mesh.instanceColor,mesh.geometry.attributes.fleetFinish]){
    if(!a||!mesh.count)continue
    a.clearUpdateRanges();a.addUpdateRange(0,mesh.count*a.itemSize);a.needsUpdate=true
   }
  }
 }
}
