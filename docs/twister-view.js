import * as T from './three.module.js'

// Seeded tileable value noise. Reuse a single mipmapped 64 KiB tile for the
// funnel and for every dust and condensation puff. No canvas or frame uploads.
function cloudNoise(random){
 const size=256,pixels=new Uint8Array(size*size),grid=new Float32Array(size*size)
 for(let i=0;i<grid.length;i++)grid[i]=random()
 const cubic=t=>t*t*(3-2*t)
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  let value=0
  for(let f=4,a=.48;f<=128;f*=2,a*=.53){
   const u=x*f/size,v=y*f/size,i=Math.floor(u),j=Math.floor(v),s=cubic(u-i),t=cubic(v-j)
   const k=(i+1)%f,m=(j+1)%f
   value+=a*((1-t)*(grid[j*f+i]*(1-s)+grid[j*f+k]*s)+t*(grid[m*f+i]*(1-s)+grid[m*f+k]*s))
  }
  pixels[y*size+x]=Math.min(255,Math.round(value*255))
 }
 const map=new T.DataTexture(pixels,size,size,T.RedFormat)
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter
 map.generateMipmaps=true;map.needsUpdate=true
 return map
}

const field=`
 uniform float stormTime, intensity;
 const float tau=6.283185307;
 vec2 bend(float h){
  return (vec2(sin(h*7.+stormTime*.84),cos(h*9.+stormTime*.69))*2.5
          +vec2(4.,-2.)*h)*smoothstep(0.,.5,h);
 }
 float widthAt(float h){
  return (1.75+.57*cos(8.*h+stormTime*1.78)+8.*h+25.*pow(h,6.))
         *(.4+.6*intensity);
 }
`
const color=`
 gl_FragColor=vec4(rgb,alpha);
 #include <colorspace_fragment>
`

// World-space angular UVs keep the helical streaks moving independently of
// the larger, slowly bending funnel. Both axes are periodic at the seam.
const funnelVS=field+`
 varying vec2 st;
 varying float sunlit,edge;
 void main(){
  float h=uv.y;
  float a=uv.x*tau;
  vec2 r=vec2(cos(a),sin(a));
  float phase=a+h*6.-stormTime*1.32;
  float radius=widthAt(h)*(1.+.07*sin(phase*3.)+.055*cos(phase*5.+h*10.));
  vec2 center=bend(h)+r*radius;
  vec3 p=vec3(center.x,h*39.-.4+.56*h*sin(phase*2.),center.y);
  vec4 w=modelMatrix*vec4(p,1.);
  vec3 n=normalize(vec3(r.x,-.17-3.8*pow(h,5.),r.y));
  edge=abs(dot(n,normalize(cameraPosition-w.xyz)));
  sunlit=.5+.5*dot(r,vec2(-.707,.707));
  st=vec2(uv.x,h);
  gl_Position=projectionMatrix*viewMatrix*w;
 }`
const funnelFS=`
 uniform sampler2D mist;
 uniform float intensity,stormTime;
 varying vec2 st;
 varying float sunlit,edge;
 void main(){
  float h=st.y;
  vec2 flow=vec2(st.x*2.-stormTime*.49+2.2*h,h*3.7-stormTime*.47);
  float q=texture2D(mist,flow).r;
  float n=texture2D(mist,vec2(flow.x*1.5,flow.y*3.4+q*.3)).r;
  float curl=texture2D(mist,vec2(flow.x*2.,flow.y*8.+q*.6+n*.17)).r;
  float density=.51*q+.32*n+.17*curl;
  float bright=clamp(.21+.38*sunlit+1.35*(density-.5)+.23*(1.-edge),.0,1.);
  vec3 rgb=mix(vec3(.035,.06,.092),vec3(.8,.88,.91),bright*bright);
  rgb=mix(vec3(.31,.2,.124)*(.5+bright),rgb,smoothstep(.015,.19,h));
  float alpha=intensity*(.58+.39*smoothstep(.29,.59,density))*
     smoothstep(.0,.34,edge+.78*(density-.5))*(1.-smoothstep(.72,1.,h));
  ${color}
 }`

// Each instance is a soft turbulent billboard. Rings of dust, condensation
// scud and the cloud base share one draw call and use simulation time.
const puffVS=field+`
 attribute vec4 seed;
 varying vec2 tile;
 varying vec4 shade;
 varying vec2 pUV;
 void main(){
  pUV=uv;
  float base=step(.65,seed.w);
  float high=step(.93,seed.w);
  float life=fract(seed.x+stormTime*mix(.073,.28,base)*(1.-.9*high));
  float h=mix(.035+.72*life,.003+.103*life,base)+.72*high;
  float a=seed.y*tau+stormTime*(2.38-1.87*h)*(1.+.25*seed.x);
  vec2 r=vec2(cos(a),sin(a));
  vec2 pt=bend(h)+r*widthAt(h)*(.8+.45*seed.z+base*(1.-high)*1.75*(1.-life));
  float size=(2.5+4.7*seed.z)*(1.+h*1.34)*(.5+.5*intensity);
  vec4 center=modelViewMatrix*vec4(pt.x,h*39.,pt.y,1.);
  float ca=cos(a*.74),sa=sin(a*.74);
  center.xy+=mat2(ca,sa,-sa,ca)*position.xy*size;
  float light=dot(r,vec2(-.707,.707))*.22+.76;
  vec3 rgb=mix(vec3(.49,.325,.175),vec3(.51,.62,.72),smoothstep(.012,.24,h));
  shade=vec4(rgb*light,smoothstep(.0,.22,life)*(1.-smoothstep(.56,1.,life))*
    intensity*smoothstep(.65,4.,-center.z)*(.45+.24*base));
  tile=uv+seed.xy*5.;
  gl_Position=projectionMatrix*center;
 }`
const puffFS=`
 uniform sampler2D mist;
 varying vec2 tile;
 varying vec4 shade;
 varying vec2 pUV;
 void main(){
   vec2 diff=pUV-.5;
   float n=texture2D(mist,tile).r;
   float alpha=shade.a*smoothstep(.0,.16,.13-dot(diff,diff)+(n-.41)*.33);
   vec3 rgb=shade.rgb*(.52+n);
   ${color}
 }`

const fleckVS=field+`
 attribute vec4 seed;
 varying vec3 tint;
 void main(){
  float life=fract(seed.x+stormTime*(.118+.11*seed.w));
  float h=.005+.67*life*life;
  float a=seed.y*tau+stormTime*(1.19+seed.w*1.2);
  vec2 pt=bend(h)+vec2(cos(a),sin(a))*(widthAt(h)+.96+seed.z*7.);
  vec3 local=position*vec3(.03+.48*seed.w*seed.w,.05+.12*seed.z,.048);
  float b=a*(1.+floor(seed.y*7.)),c=cos(b),s=sin(b);
  local.xy=mat2(c,s,-s,c)*local.xy;
  local.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*local.xz;
  float fade=smoothstep(.0,.065,life)*(1.-smoothstep(.77,1.,life));
  vec3 pos=vec3(pt.x,39.*h+.48*sin(b),pt.y)+local*fade*intensity;
  tint=mix(vec3(.047,.048,.045),vec3(.73,.44,.21),seed.z*seed.z);
  if(seed.y>.7)tint=vec3(.12,.17,.032);
  if(seed.y<.13)tint=vec3(.8,.81,.78);
  tint*=.68+.32*c;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
 }`
const fleckFS=`
 varying vec3 tint;
 void main(){
  vec3 rgb=tint;
  float alpha=1.;
  ${color}
 }`
const softVS=`
 varying vec2 st;
 void main(){
  st=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`
const softFS=`
 varying vec2 st;
 uniform float intensity;
 void main(){
  vec3 rgb=vec3(.012,.019,.037);
  float alpha=.58*(1.-smoothstep(.0,.25,dot(st,st)))*intensity;
  ${color}
 }`

export class TwisterView{
 constructor(scene){
  const group=this.group=new T.Group()
  scene.add(group);group.visible=false;group.name='Twister'
  let state=223
  const random=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296}
  const uniforms=this.uniforms={mist:{value:cloudNoise(random)},stormTime:{value:0},intensity:{value:0}}
  function instances(base,n){
   const geo=new T.InstancedBufferGeometry()
   geo.index=base.index;geo.attributes=base.attributes
   const data=new Float32Array(n*4)
   for(let j=0;j<data.length;j++)data[j]=random()
   geo.setAttribute('seed',new T.InstancedBufferAttribute(data,4))
   geo.instanceCount=n
   return geo
  }
  function draw(geo,vertexShader,fragmentShader,order,solid=false){
   const mat=new T.ShaderMaterial({uniforms,vertexShader,fragmentShader,transparent:!solid,depthWrite:solid,
     side:order===3?T.DoubleSide:T.FrontSide,toneMapped:false})
   mat.forceSinglePass=true
   const mesh=new T.Mesh(geo,mat)
   mesh.frustumCulled=false;mesh.renderOrder=order
   group.add(mesh)
   return mesh
  }
  const shade=draw(new T.PlaneGeometry(32,32),softVS,softFS,2)
  shade.rotation.x=-Math.PI/2;shade.position.y=.035
  shade.material.polygonOffset=true;shade.material.polygonOffsetFactor=-1
  draw(new T.PlaneGeometry(1,1,64,86),funnelVS,funnelFS,3)
  draw(instances(new T.PlaneGeometry(),98),puffVS,puffFS,4)
  draw(instances(new T.TetrahedronGeometry(1),260),fleckVS,fleckFS,1,true)
 }
 update(data,dt){
  if(!data)return this.reset()
  this.group.visible=true
  this.group.position.set(data.x,0,data.z)
  this.uniforms.stormTime.value=data.t
  this.uniforms.intensity.value=data.power
 }
 reset(){this.group.visible=false}
}
