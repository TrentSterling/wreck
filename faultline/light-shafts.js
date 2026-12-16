import * as T from './three.module.js'

// Quarter/third resolution single scattering. The same live PCF depth map
// that shades rubble also occludes the air, including behind the camera.
// Stop the walk at real geometry. Store an optical depth and the surface
// distance with the lighting for discontinuity-aware reconstruction.
// 4 KiB of periodic 3D noise. Interpolate on the GPU and advect in
// world space so a player circling a plume sees the same lit folds.
function turbulence(){
 const size=16,data=new Uint8Array(size**3)
 let seed=190943
 for(let i=0;i<data.length;i++)data[i]=(seed=Math.imul(seed,1664525)+1013904223)>>>24
 const field=new T.Data3DTexture(data,size,size,size)
 field.format=T.RedFormat
 field.wrapS=field.wrapT=field.wrapR=T.RepeatWrapping
 field.minFilter=field.magFilter=T.LinearFilter
 field.needsUpdate=true
 return field
}
const fogShader=`
 varying vec2 vUv;
 uniform highp sampler2D zMap;
 uniform highp sampler2DShadow sunDepth;
 uniform sampler2D image;
 uniform vec2 invLens,clipPlanes,px;
 uniform mat4 worldFromEye,lightFromWorld;
 uniform vec3 sunDir;
 uniform vec4 cloud[4],density;
 uniform bool highDetail,hasPlume;
 uniform highp sampler3D turbulenceMap;
 uniform float wind;
 float jitter(){
   return fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 }
 float highlight(vec2 uv){
   vec3 c=texture2D(image,uv).rgb;
   float brightness=dot(c,vec3(.33,.58,.09));
   return smoothstep(.68,1.,brightness);
 }
 void main(){
   vec3 ray=mat3(worldFromEye)*vec3((vUv*2.-1.)*invLens,-1.);
   vec3 origin=worldFromEye[3].xyz;
   float depth=clipPlanes.x/(1.-texture2D(zMap,vUv).x*clipPlanes.y);
   float path=min(26.,depth*length(ray));
   ray=normalize(ray);
   float dl=path/(highDetail?24.:12.);
   float bias=jitter();
   vec3 offset=ray*dl;
   vec3 q=origin+offset*bias;
   vec3 shadow=(lightFromWorld*vec4(q,1.)).xyz;
   vec3 ds=mat3(lightFromWorld)*offset;
   float light=0.,haze=0.;
   vec3 drift=vec3(.25,.47,.0625)*wind;
   for(int i=0;i<24;i++){
     if(!highDetail&&i>=12)break;
     vec2 boundary=smoothstep(vec2(.0),vec2(.055),min(shadow.xy,1.-shadow.xy));
     float lit=mix(.63,texture(sunDepth,vec3(shadow.xy,shadow.z-.00016)),boundary.x*boundary.y);
     float dust=0.;
     if(hasPlume)for(int j=0;j<4;j++){
       if(density[j]<=0.)continue;
       vec3 dv=(q-cloud[j].xyz)*cloud[j].w;
       float fall=max(0.,1.-dot(dv,dv));
       dust+=density[j]*fall*fall;
     }
     if(highDetail&&dust>.0001){
       vec3 st=(q-drift)*.09765625;
       float curl=textureLod(turbulenceMap,st,0.).r;
       float grit=textureLod(turbulenceMap,st.zxy*2.+.076*curl,0.).r;
       dust*=.27+1.58*smoothstep(.13,.87,.71*curl+.29*grit);
       lit*=1.-min(.32,dust*1.3);
     }
     float thick=.0044*(1.-.66*smoothstep(2.,17.,q.y))+min(.24,dust*1.52);
     float tau=thick*dl;
     // Rational half-step approximation to 1-exp(-tau). Near dust
     // attenuates the illumination of the more distant billows.
     float veil=(1.-haze)*tau/(1.+.5*tau);
     light+=veil*lit;
     haze+=veil;
     q+=offset;shadow+=ds;
   }
   float angle=clamp(.5+.5*dot(ray,sunDir),0.,1.);
   float scatter=.39+.42*angle*angle+1.57*pow(angle,18.);
   // Bloom seed is separate from haze. A bright window never changes
   // how much of the room is in shadow.
   vec2 r=px*2.4;
   float glare=(highlight(vUv+r)+highlight(vUv-r)+highlight(vUv+vec2(r.x,-r.y))+highlight(vUv+vec2(-r.x,r.y)))*.25;
   gl_FragColor=vec4(min(1.,scatter*light*3.),min(1.,haze*2.),min(1.,depth/26.),glare);
 }`

export const composeAir=`
 uniform sampler2D airMap;
 uniform vec2 fogPixel;
 uniform bool hasAir;
 vec3 atmosphere(vec3 base,float depth){
   if(!hasAir)return base;
   float d=min(1.,depth/26.);
   vec2 p=vUv/fogPixel-.5,f=fract(p);
   p=(floor(p)+.5)*fogPixel;
   vec4 scatter=vec4(0.);
   float weight=0.;
   for(int i=0;i<4;i++){
    vec2 side=vec2(float(i%2),float(i/2));
    vec4 s=texture2D(airMap,p+side*fogPixel);
    vec2 w=mix(1.-f,f,side);
    float b=(w.x*w.y+.06)/(1.+abs(s.b-d)*225.);
    scatter+=b*s;weight+=b;
   }
   scatter/=max(weight,.0001);
   vec2 x=vec2(fogPixel.x,0.),y=vec2(0.,fogPixel.y);
   float halo=(texture2D(airMap,vUv+x*1.8).a+texture2D(airMap,vUv-x*1.8).a+
     texture2D(airMap,vUv+y*1.8).a+texture2D(airMap,vUv-y*1.8).a)*.25;
   vec3 radiant=vec3(1.,.843,.617)*scatter.r*.265+vec3(.11,.145,.18)*scatter.g*.36;
   vec3 soft=vec3(1.,.876,.65)*(.073*halo+.019*scatter.a);
   return base*(1.-scatter.g*.38)+radiant+soft;
 }`

export function airPass(renderer,geometry,vertexShader,shared,light){
 const target=new T.WebGLRenderTarget(1,1,{depthBuffer:false,generateMipmaps:false})
 const cloud=Array.from({length:4},()=>new T.Vector4()),density=new T.Vector4(0,0,0,0)
 const slots=Array.from({length:4},()=>({p:new T.Vector3(),life:0,age:0,strength:0}))
 const uniforms={...shared,sunDepth:{value:null},worldFromEye:{value:null},lightFromWorld:{value:null},
   turbulenceMap:{value:turbulence()},wind:{value:0},hasPlume:{value:false},
   cloud:{value:cloud},density:{value:density},sunDir:{value:new T.Vector3()}}
 Object.assign(shared,{hasAir:{value:false},airMap:{value:target.texture},fogPixel:{value:new T.Vector2()}})
 const material=new T.ShaderMaterial({vertexShader,fragmentShader:fogShader,uniforms,depthWrite:false,
  depthTest:false,blending:T.NoBlending,toneMapped:false})
 const pass=new T.Mesh(geometry,material)
 pass.frustumCulled=false
 function burst(point,amount){
  // Combine neighbouring failures into one plume. No per-particle lights.
  let slot=null,least=Infinity
  for(const s of slots){
   if(s.life>s.age&&s.p.distanceToSquared(point)<4){
    s.strength=Math.min(1.3,Math.max(s.strength,amount)+amount*.1)
    s.p.lerp(point,.15);s.age=Math.min(s.age,.52);s.life=2.25+s.strength*3.35
    return
   }
   const score=Math.max(0,s.life-s.age)*s.strength
   if(score<least){least=score;slot=s}
  }
  slot.p.copy(point);slot.age=0;slot.strength=amount;slot.life=2.25+amount*3.35
 }
 function advance(dt){
  uniforms.wind.value=(uniforms.wind.value+dt)%8192
  uniforms.hasPlume.value=false
  for(let i=0;i<4;i++){
   const s=slots[i],t=s.age+=dt
   if(t>=s.life){density.setComponent(i,0);continue}
   uniforms.hasPlume.value=true
   const radius=.46+s.strength*1.56+Math.sqrt(t)*1.31
   cloud[i].set(s.p.x+t*.28,s.p.y+Math.sqrt(t)*.71,s.p.z+t*.08,1/radius)
   density.setComponent(i,s.strength*.138*(1-t/s.life)**2)
  }
 }
 function render(size,camera,ortho){
  const shadow=light?.shadow,map=shadow?.map?.depthTexture
  shared.hasAir.value=!!map?.compareFunction
  if(!shared.hasAir.value)return
  const scale=shared.highDetail.value?.333:.235
  target.setSize(Math.max(1,Math.ceil(size.x*scale)),Math.max(1,Math.ceil(size.y*scale)))
  shared.fogPixel.value.set(1/target.width,1/target.height)
  uniforms.sunDepth.value=map
  uniforms.lightFromWorld.value=shadow.matrix
  uniforms.sunDir.value.subVectors(light.position,light.target.position).normalize()
  uniforms.worldFromEye.value=camera.matrixWorld
  renderer.setRenderTarget(target)
  renderer.render(pass,ortho)
 }
 return {burst,advance,render,reset(){for(const s of slots)s.life=0;density.setScalar(0);uniforms.hasPlume.value=false;uniforms.wind.value=0},dispose(){uniforms.turbulenceMap.value.dispose();material.dispose();target.dispose()}}
}
