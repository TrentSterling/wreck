import {remainingFinish,finishUniforms} from './materials.js?v=60'
import {stoneFinish} from './stone-skin.js?v=60'
import * as T from './three.module.js'
const noise=(x,y,z)=>{
 const v=Math.sin(x*131.27+y*318.15+z*291.78)*4817.07
 return v-Math.floor(v)
}
import {deformGeometry} from './dent-mesh.js?v=55'
// The scar follows the original material coordinates through every bend.
// Two scales of noise expose aggregate and splintering along radial cracks.
// Shared response code for both original meshes and batched debris.
export const response=mat=>mat==='metal'?1:mat==='concrete'?-1:mat==='plaster'?-2:
 mat==='wood'||mat==='paint'||mat==='siding'?2:0
export const fragment=`
 varying vec3 vRest;
 uniform vec4 footprint[6];
 uniform vec3 impactAxis[6];
 uniform int scarCount;
 uniform float ductile,grainAxis;
 float grit(vec3 p){
   p=fract(p*.1031);p+=dot(p,p.yzx+33.33);
   return fract((p.x+p.y)*p.z);
 }
 float irregular(vec3 p){
   vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   vec3 x=vec3(1,0,0),y=x.zxy,z=x.yzx;
   return mix(mix(mix(grit(i),grit(i+x),f.x),mix(grit(i+y),grit(i+x+y),f.x),f.y),
     mix(mix(grit(i+z),grit(i+x+z),f.x),mix(grit(i+y+z),grit(i+x+y+z),f.x),f.y),f.z);
 }
`
export const damage=`
 // Defer the three 3D noise fields until a real footprint reaches
 // this pixel. The unmarked part of a wall needs none of them.
 float crumb=0.,block=0.,coarse=0.,dust=0.;
 bool noiseReady=false;

 float shade=1.,chip=0.,fissure=0.;
 float spall=0.,powder=0.;
 vec2 chipPlane=vRest.xy;
 for(int j=0;j<6;j++){
  if(j>=scarCount)break;
  vec3 axis=abs(impactAxis[j]);
  vec3 d=(vRest-footprint[j].xyz)/footprint[j].w;
  float t=length(d);
  if(t>1.66)continue;
  if(!noiseReady){
   crumb=irregular(vRest*73.);block=irregular(vRest*24.);
   coarse=irregular(vRest*11.);dust=grit(floor(vRest*390.));
   noiseReady=true;
  }
  float power=length(axis);
  float fall=clamp(power*1.65,0.,1.);
  float edge=t+.29*(coarse-.5)+.24*(block-.5)+.15*(crumb-.5);
  if(ductile>1.5){
   // Fibre checks run along the original member, even after a split.
   vec2 fibre=axis.x>.01?d.yz:axis.y>.01?d.xz:d.xy;
   if(grainAxis>1.5||(grainAxis>.5&&axis.z>.01))fibre=fibre.yx;
   float line=fibre.y+.075*(block-.5)+.039*(crumb-.5);
   float split=1.-smoothstep(.006,.045,abs(line));
   float reach=1.-smoothstep(.46,1.58,t+.19*(coarse-.5));
   fissure=max(fissure,fall*split*reach);
   float ellipse=length(vec2(.92*fibre.x,1.69*line))+.22*(crumb-.5);
   chip=max(chip,fall*reach*(1.-smoothstep(.34,.5,ellipse)));
   shade=min(shade,1.-fall*.44*(1.-smoothstep(.05,.74,t)));
  }else if(ductile>.5){
   float worn=(1.-smoothstep(.15,.27,edge))*(.76+.24*dust);
   float tear=1.-smoothstep(.0,.044,abs(edge-.64));
   chip=max(chip,fall*max(worn,tear*smoothstep(.46,.72,crumb)));
   shade*=1.-.61*(1.-smoothstep(.0,.61,t))*fall;
  }else{
   vec2 plane=axis.x>.01?d.yz:axis.y>.01?d.xz:d.xy;
   float a=atan(plane.y,plane.x+.00001);
   float jag=(coarse-.5)*1.5+(block-.5)*.81+(crumb-.5)*.36;
   float branches=abs(sin(a*4.+jag+.48*sin(a*5.+t*3.)));
   float fork=abs(sin(a*8.+jag+.85*t));
   float f=(1.-smoothstep(.014,.099,branches*max(t,.3)))*(1.-smoothstep(.54,1.62,t+.42*(coarse-.5)));
   f+=.52*(1.-smoothstep(.015,.11,fork))*(1.-smoothstep(.2,.8,t));
   if(ductile<-.5){
    // Crushed mortar in the core, a broken pale rim and tapered, branched
    // hairlines beyond. The same grain follows the member after a split.
    float phase=grit(footprint[j].xyz*100.)*6.283;
    float path=3.*a+phase+.78*jag+.52*sin(5.*a+2.2*t+phase);
    float hair=abs(sin(path))*max(.31,t);
    float forkLine=abs(sin(path-.87*t+.61+block*.35))*max(.36,t);
    float split=1.-smoothstep(.003,.053,hair);
    split=max(split,.75*(1.-smoothstep(.001,.032,forkLine))*(1.-smoothstep(.7,1.22,t)));
    split*=1.-smoothstep(.69,1.52,t+.25*sin(a*2.+phase)+.28*(coarse-.5));
    fissure=max(fissure,fall*split);
    float chipped=(1.-smoothstep(.52,.575,edge))*fall;
    if(chipped>chip)chipPlane=axis.x>.01?vRest.yz:axis.y>.01?vRest.xz:vRest.xy;
    chip=max(chip,chipped);
    spall=max(spall,fall*(1.-smoothstep(.575,.633,edge)));
    powder=max(powder,fall*(1.-smoothstep(.63,.96,edge)));
    shade=min(shade,1.-fall*.6*(1.-smoothstep(.06,.72,edge)));
   }else{
    fissure=max(fissure,min(1.,f)*fall);
    chip=max(chip,(1.-smoothstep(.53,.58,edge))*fall);
    shade*=1.-fall*.71*(1.-smoothstep(0.,.78,edge));
   }
  }
 }
 vec3 raw=ductile>.5?vec3(.69,.72,.75)*(.46+.54*crumb):vec3(.38,.318,.264)*(.24+.86*crumb+.44*dust);
 if(ductile>1.5){
  raw=vec3(.81,.53,.268)*(.39+.44*crumb+.22*dust);
  chipHeight+=.0015*chip*(crumb-.4)-.0026*fissure;
 }else if(ductile>.5){
  burnish=max(burnish,.82*chip);
  chipHeight+=chip*(dust-.45)*.0015;
 }else if(ductile<-.5){
  if(chip>0.){
   if(ductile< -1.5)raw=coreFinish(vec3(.82,.76,.65),chipPlane,false);
   else raw=aggregateFinish(chipPlane,chip)*(.42+.53*block+.34*dust);
  }
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.53,.48,.406)*(.51+.82*crumb),powder*(.21+.13*dust));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.54,.485,.398)*(.58+.52*dust),spall);
  chipHeight+=.002*(spall-chip)-.0013*fissure;
 }
 diffuseColor.rgb=mix(diffuseColor.rgb,raw,chip)*max(.14,shade)*(1.-.89*fissure);
`
function surface(p,hits,mats){
 const mat=new T.MeshPhongMaterial({map:mats[p.mat].map,color:p.color,specular:p.mat==='metal'?0x959697:0x101010,shininess:p.mat==='metal'?34:6,flatShading:p.mat==='concrete'})
 const fp=[],axes=[]
 for(let i=0;i<6;i++){
  const h=hits[i]||[0,0,0,0,1,0]
  fp.push(new T.Vector4(...h.slice(0,3),h[4]));axes.push(new T.Vector3().setComponent(h[3],h[5]))
 }
 mat.customProgramCacheKey=()=>'plastic-scar-gravel-'+p.mat
 mat.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{footprint:{value:fp},impactAxis:{value:axes},scarCount:{value:hits.length},ductile:{value:response(p.mat)},grainAxis:{value:[p.w,p.h,p.d].indexOf(Math.max(p.w,p.h,p.d))}})
  s.vertexShader='attribute vec3 rest; varying vec3 vRest;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vRest=rest;')
  s.fragmentShader=fragment+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+damage)
  stoneFinish(s)
  if(mats[p.mat].weatherMap){
   finishUniforms(s,mats)
   s.uniforms.weatherAtlas={value:mats[p.mat].weatherMap}
   s.uniforms.home={value:new T.Vector3(p.x,p.y,p.z)}
   s.vertexShader='uniform vec3 home; varying vec3 vOld;\n'+s.vertexShader.replace('vRest=rest;',`
    vRest=rest;
    vec3 src=home+rest;
    bool side=abs(normal.x)>.5,top=abs(normal.y)>.5;
    vec2 facade=vec2(side?src.z:src.x,top?src.z:src.y);
    vec2 delta=top?vec2(0.,home.y):vec2(side?home.x:home.z,0.);
    vOld=vec3(facade*vec2(.237,.307)+delta*.173,src.y);
   `)
   s.fragmentShader='varying vec3 vOld;\n'+remainingFinish(mats)+s.fragmentShader.replace('#include <color_fragment>',
    '#include <color_fragment>\n diffuseColor.rgb=oldSurface(diffuseColor.rgb,'+Object.keys(mats).indexOf(p.mat)+'.,sampledDiffuseColor.r,vOld,vMapUv,diffuse);\n')
   if(p.mat==='concrete')s.fragmentShader=s.fragmentShader.replace('#include <alphamap_fragment>',`
    glazeLevel*=1.-spall;
    chipHeight+=(relief+.0031*sampledDiffuseColor.r)*(1.-spall);
    #include <alphamap_fragment>
   `)
  }
 }
 const heavy=hits.some(h=>h[5]>.95)
 const mesh=new T.Mesh(deformGeometry(p,hits,heavy?13:6),mat)
 if(p.mat==='concrete'&&p.core&&heavy)reinforce(mesh,p,hits)
 return mesh
}
// Embed a ribbed cage behind the original cover. The dent itself reveals
// the rods, and they share the member transform during progressive collapse.
function reinforce(mesh,p,hits){
 const dims=[p.w,p.h,p.d],k=dims.indexOf(Math.max(...dims)),h=hits[0],n=h[3]
 if(k===n||dims[n]<.24||dims[k]<.7||Math.min(...dims)<.08)return
 const u=3-k-n
 const steel=new T.MeshPhongMaterial({color:0x6e4130,specular:0xc19171,shininess:14})
 const profile=[]
 const ribs=Math.min(94,Math.ceil(dims[k]/.018))
 for(let r=0;r<=ribs;r++)profile.push(new T.Vector2(.0097+(r%2)*.002,(r/ribs-.5)*dims[k]))
 const shape=new T.LatheGeometry(profile,8)
 const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3().setComponent(k,1))
 const rods=new T.InstancedMesh(shape,steel,4)
 let j=0
 for(const side of [-1,1])for(const dir of [-1,1]){
  const pos=new T.Vector3().setComponent(u,dir*Math.min(.092,dims[u]*.31)).setComponent(n,side*(dims[n]*.5-.056))
  rods.setMatrixAt(j++,new T.Matrix4().makeRotationFromQuaternion(q).setPosition(pos))
 }
 rods.receiveShadow=true;mesh.add(rods)
}
function ball(mats){
 const geometry=new T.SphereGeometry(.5,100,64)
 const c=new T.Color(),colors=[],pos=geometry.attributes.position
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),y=Math.abs(pos.getY(i)),z=pos.getZ(i)
  const stripe=y<.115&&y>.09||y<.079&&Math.sin(Math.atan2(x,z)*11+pos.getY(i)*20)>0
  c.set(stripe?0xf69c19:0x35414c).multiplyScalar(.58+.74*noise(x,y,z))
  colors.push(c.r,c.g,c.b)
  if(y<.1)pos.setXYZ(i,x*1.018,pos.getY(i),z*1.018)
 }
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const m=new T.MeshPhongMaterial({map:mats.metal.map,vertexColors:true,shininess:22,specular:0x969690})
 return new T.Mesh(geometry,m)
}
export function damageView(scene,mats){
 const active=new Map(),unit=new T.Matrix4()
 let scanning=false
 function free(a){
  const m=active.get(a)
  if(m){scene.remove(m);m.traverse(o=>{o.geometry.dispose();o.material.dispose();if(o.isInstancedMesh)o.dispose()});active.delete(a)}
 }
 function show(a,xray,defer=false){
  const round=a.p.shape==='ball',count=a.revision||0
  if(!round&&!count&&!active.has(a))return false
  let m=active.get(a)
  if(a.hidden||xray||!round&&!count||a.idx<0){if(m)m.visible=false;return false}
  if(defer&&!m)return false
  if(!m||!defer&&m.version!==count){
   free(a)
   // Never replace an on-screen crater with the original instance. A
   // culled surface can be reconstructed from the current replay revision.
   if(!round&&active.size>=256){
    for(const [old,obj] of active){
     if(old.p.shape!=='ball'&&(old.hidden||old.idx<0&&!obj.visible))free(old)
     if(active.size<220)break
    }
   }
   const p=a.p
   m=round?ball(mats):surface(p,a.history.get(count),mats)
   m.matrixAutoUpdate=false;m.version=count;m.castShadow=m.receiveShadow=true
   active.set(a,m);scene.add(m)
  }
  m.matrix.copy(a.current)
  if(!round)m.matrix.multiply(unit.makeScale(1/a.p.w,1/a.p.h,1/a.p.d))
  m.matrixWorldNeedsUpdate=true;m.visible=!scanning
  return true
 }
 function stain(a,hits){
  if(!a.history)a.history=new Map()
  a.revision=(a.revision||0)+1
  a.history.set(a.revision,hits)
 }
 function warm(group){
  for(const mat of ['concrete','metal','plaster','paint','wood','siding','roof']){
   if(!mats[mat])continue
   if(mat==='concrete'){
    const m=surface({mat,core:true,x:0,y:0,z:0,w:.51,h:3.7,d:.51,color:0x146869},[[0,0,.255,2,.35,1]],mats)
    m.castShadow=m.receiveShadow=true
    group.add(m)
   }
   group.add(surface({mat,x:0,y:0,z:0,w:.22,h:.22,d:.08,color:0xffffff},[[0,0,.04,2,.3,.6]],mats))
  }
 }
 return {show,stain,warm,setX(on){
  scanning=on
  for(const [a,m] of active)m.visible=!on&&a.idx>=0&&!a.hidden&&!!(a.revision||a.p.shape==='ball')
 },cull(scan=false){for(const [a,m] of active)if(a.idx<0||a.hidden){m.visible=false;if(a.hidden||(!scan&&active.size>224))free(a)}},reset(){for(const a of active.keys())free(a)}}
}
