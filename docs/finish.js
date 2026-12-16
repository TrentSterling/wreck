import {airPass,composeAir} from './light-shafts.js?v=60'
import * as T from './three.module.js'

// A fracture can stall a single frame while the rest of the scene is cheap.
// Measure typical frame time in consecutive half-second windows. Ease the
// resolution down before dropping a detail level or disabling shadows.
export function adaptiveQuality(coarse=false){
 const modes=['high','high','balanced','balanced','lite','lite']
 let level=coarse?2:0,slow=0,fast=0
 function reset(){slow=fast=0}
 function observe(sortedMs){
  if(!sortedMs.length)return false
  const typical=sortedMs[Math.floor(sortedMs.length*.6)]
  const threshold=level<3?28:level===3?40:80
  slow=typical>threshold?slow+(typical>68?2:1):0
  fast=typical<17.6&&sortedMs[Math.floor(sortedMs.length*.9)]<23?fast+1:0
  if(slow>=6&&level<modes.length-1)level++
  else if(fast>=12&&level>0)level--
  else return false
  reset();return true
 }
 function ratio(setting,pixels,dpr){
  const high=Math.min(Math.sqrt(2800000/pixels),dpr,1.5)
  const balanced=Math.min(Math.sqrt(1650000/pixels),high,1)
  const lite=Math.min(Math.sqrt(850000/pixels),balanced,.72)
  if(setting==='economy')return Math.min(lite,.58,Math.sqrt(490000/pixels))
  if(setting!=='auto')return setting==='high'?high:setting==='balanced'?balanced:lite
  return [high,Math.sqrt(high*balanced),balanced,Math.sqrt(balanced*lite),lite,Math.min(lite,.55)][level]
 }
 return {get mode(){return modes[level]},observe,ratio,reset}
}

// Single triangle, one scene render. Reuse the hardware depth buffer instead
// of drawing the city again for surface normals or storing per-instance AO.
const vertexShader=`
 varying vec2 vUv;
 void main(){
   gl_Position=vec4(position.xy,0.,1.);
   vUv=position.xy*.5+.5;
 }`

const fragmentShader=`
 uniform sampler2D image;
 uniform highp sampler2D zMap;
 uniform vec2 px,invLens;
 uniform vec2 clipPlanes;
 uniform bool highDetail;
 varying vec2 vUv;
 ${composeAir}

 // Positive view-space depth. Three uses the standard perspective projection.
 float viewDepth(vec2 uv){
   float d=texture2D(zMap,uv).r;
   return clipPlanes.x/(1.-d*clipPlanes.y);
 }
 vec3 offsetAt(vec2 stepPx,vec3 eyeRay,float centerZ){
   vec2 dv=stepPx*px;
   float z=viewDepth(vUv+dv);
   return eyeRay*(z-centerZ)+vec3(2.*dv*invLens*z,0.);
 }
 // The shorter of two one-sided tangents stays on the current surface at
 // cutouts and broken edges. This avoids outlining silhouettes against sky.
 vec3 tangentAt(vec2 stepPx,vec3 ray,float z){
   vec3 a=offsetAt(stepPx,ray,z);
   vec3 b=-offsetAt(-stepPx,ray,z);
   return dot(a,a)<dot(b,b)?a:b;
 }
 float blocker(vec2 dir,vec3 normalV,vec3 ray,float z,float radius){
   vec2 offsetPx=floor(dir*radius+.5);
   vec3 v=offsetAt(offsetPx,ray,z);
   float r2=dot(v,v);
   float invD=inversesqrt(max(1.e-7,r2));
   float a=max(0.,(dot(normalV,v)-.0012)*invD-.086);
   // Finite support keeps a distant building from darkening foreground rubble.
   return a*max(0.,1.-r2*1.6);
 }
 float obscurance(){
   float z=viewDepth(vUv);
   if(z>48.)return 0.;
   vec3 ray=vec3((2.*vUv-1.)*invLens,-1.);
   vec3 tx=tangentAt(vec2(1.,0.),ray,z);
   vec3 ty=tangentAt(vec2(0.,1.),ray,z);
   vec3 n=cross(tx,ty);
   n*=inversesqrt(max(dot(n,n),1.e-22));
   float width=2.*px.y*invLens.y*z;
   float radius=clamp(.48/width,2.4,26.);
   // Three pairs at two radii. Slight subpixel interleaving hides repeating
   // rings. No animated noise or temporal history during impact or rewind.
   float phase=fract(dot(floor(gl_FragCoord.xy),vec2(.25,.5)))-.375;
   vec2 dir=normalize(vec2(1.,.26+phase*.72));
   const mat2 rotate60=mat2(.5,.8660254,-.8660254,.5);
   const mat2 rotate30=mat2(.8660254,.5,-.5,.8660254);
   float o=0.;
   for(int i=0;i<3;i++){
     // Reuse the nearest pair for tight seams on broken surfaces. Keep
     // the distant pair for large overhangs. Sampling cost stays fixed.
     float r=highDetail?max(1.45,radius*(.105+.154*float(i))):mix(1.5,radius,.26+.22*float(i));
     o+=blocker(dir,n,ray,z,r)+blocker(-dir,n,ray,z,r);
     if(highDetail){
       vec2 side=rotate30*dir;
       o+=blocker(side,n,ray,z,radius)+blocker(-side,n,ray,z,radius);
     }
     dir=rotate60*dir;
   }
   return min(.69,o*(highDetail?.198:.328))*(1.-smoothstep(24.,48.,z));
 }
 float luma(vec3 c){return sqrt(max(0.,dot(c,vec3(.24,.66,.10))));}
 vec3 rgb(vec2 delta){return texture2D(image,vUv+delta).rgb;}
 // Restrict anti-aliasing to contrast edges, and blend only along contours.
 vec3 edgeColor(){
   vec3 c=rgb(vec2(0.));
   vec2 d=px*.75;
   float nw=luma(rgb(vec2(-d.x,d.y))),ne=luma(rgb(d));
   float sw=luma(rgb(-d)),se=luma(rgb(vec2(d.x,-d.y)));
   float l=luma(c);
   float lo=min(l,min(min(nw,ne),min(sw,se)));
   float hi=max(l,max(max(nw,ne),max(sw,se)));
   float contrast=hi-lo;
   if(contrast<max(.062,hi*.14))return c;
   vec2 dir=vec2(nw+ne-sw-se,nw+sw-ne-se);
   vec2 along=clamp(dir/(min(abs(dir.x),abs(dir.y))+.04+.035*(nw+sw+ne+se)),-3.,3.)*px;
   vec3 a=(rgb(along/6.)+rgb(-along/6.))*.5;
   vec3 b=.5*a+.25*(rgb(along*.5)+rgb(-along*.5));
   float y=luma(b);
   return mix(c,(y<lo||y>hi)?a:b,.84*smoothstep(.06,.22,contrast));
 }
 void main(){
   vec3 c=edgeColor();
   float ao=obscurance();
   c*=1.-vec3(1.,.961,.902)*ao;
   c=atmosphere(c,viewDepth(vUv));
   // A shallow S curve with cooler shade and a warm daylight shoulder.
   float lum=dot(c,vec3(.2126,.7152,.0722));
   c=mix(vec3(lum),c,1.022);
   c*=1.+(lum-.24)*(1.-lum)*.64;
   // Compress the high end gently so hazy clouds and light tubes retain color.
   vec3 peak=max(c-.68,0.);
   c=min(c,vec3(.68))+peak/(1.+peak*1.46);
   c+=vec3(.001,.002,.004)*(1.-lum)+vec3(.013,.003,-.011)*lum;
   gl_FragColor=vec4(clamp(c,0.,1.),1.);
   #include <colorspace_fragment>
 }`

export function makeFinish(renderer,light){
 const size=new T.Vector2()
 const target=new T.WebGLRenderTarget(1,1,{
  colorSpace:T.SRGBColorSpace,generateMipmaps:false,stencilBuffer:false,
  depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType)
 })
 const uniforms={
  image:{value:target.texture},zMap:{value:target.depthTexture},
  invLens:{value:new T.Vector2()},clipPlanes:{value:new T.Vector2()},
  px:{value:new T.Vector2()},highDetail:{value:true}
 }
 const mat=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms,depthWrite:false,
  depthTest:false,blending:T.NoBlending,toneMapped:false})
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3))
 const pass=new T.Mesh(geometry,mat),orthographic=new T.OrthographicCamera(-1,1,1,-1,0,1)
 // Keep dynamic fracture shaders on the same output color space in both
 // views. Switching to the canvas would compile a second set mid-collapse.
 const copy=new T.Mesh(geometry,new T.ShaderMaterial({
  uniforms:{image:uniforms.image},vertexShader,depthTest:false,depthWrite:false,
  blending:T.NoBlending,toneMapped:false,fragmentShader:`
   varying vec2 vUv;
   uniform sampler2D image;
   void main(){
    gl_FragColor=texture2D(image,vUv);
    #include <colorspace_fragment>
   }`
 }))
 copy.frustumCulled=false
 const air=airPass(renderer,geometry,vertexShader,uniforms,light)
 pass.frustumCulled=false
 function render(scene,camera,quality,xray){
  if(quality==='lite'||!camera.isPerspectiveCamera||renderer.capabilities.isWebGL2===false){
   renderer.clear();renderer.render(scene,camera);return
  }
  renderer.getDrawingBufferSize(size)
  if(!size.x||!size.y)return
  target.setSize(size.x,size.y)
  const projection=camera.projectionMatrix.elements
  uniforms.px.value.set(1/size.x,1/size.y)
  uniforms.invLens.value.set(1/projection[0],1/projection[5])
  uniforms.clipPlanes.value.set(camera.near,1-camera.near/camera.far)
  uniforms.highDetail.value=quality==='high'
  renderer.setRenderTarget(target)
  renderer.clear();renderer.render(scene,camera)
  if(!xray)air.render(size,camera,orthographic)
  renderer.setRenderTarget(null)
  renderer.clear();renderer.render(xray?copy:pass,orthographic)
 }
 function dispose(){air.dispose();target.dispose();geometry.dispose();mat.dispose();copy.material.dispose()}
 async function prepare(scene,camera,quality){
  const saved=renderer.getRenderTarget()
  if(quality!=='lite')renderer.setRenderTarget(target)
  try{
   if(renderer.extensions.has('KHR_parallel_shader_compile'))await renderer.compileAsync(scene,camera)
   else renderer.compile(scene,camera)
  }finally{renderer.setRenderTarget(saved)}
 }
 return {render,dispose,air,prepare}
}
