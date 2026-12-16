import * as T from './three.module.js'

// The navigation boundary is the edge of the northern quay. Everything
// beyond the coping is scenery. No physics objects or extra shadow pass.
export function waterfront(scene,cloud){
 const g=new T.Group()
 g.name='Outer harbor'
 scene.add(g)
 const V=(...args)=>new T.Vector3(...args),C=c=>new T.Color(c)
 let seed=73165
 const r=(lo=0,hi=1)=>lo+(hi-lo)*((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const pick=a=>a[Math.floor(r(0,a.length))]
 const parts=[],up=V(0,1,0)
 const cube=(x,y,z,w,h,d,c,rot=new T.Quaternion())=>{
  parts.push([new T.Matrix4().compose(V(x,y,z),rot,V(w,h,d)),C(c)])
 }
 const strut=(a,b,w,c)=>{
  const m=a.clone().lerp(b,.5),dir=b.clone().sub(a)
  cube(m.x,m.y,m.z,w,dir.length(),w,c,new T.Quaternion().setFromUnitVectors(up,dir.normalize()))
 }
 // Long, faceted terminals and the upper stories of the old port.
 cube(0,-1.2,-243,508,3.7,20,0x48484c)
 for(let x=-244;x<244;x+=4.5)cube(x,-.53,-232.9,.61,3.19,1.1,0x28323a)
 const windows=[]
 for(let row=0;row<2;row++){
  for(let x=-227;x<220;){
   const w=r(8,19),z=r(-268,-253)-row*24,h=r(8,26)+row*r(5,23),d=r(10,18)
   const tint=pick([0x596879,0x786865,0x98a9ac,0x3e535f,0x887f79,0x707779])
   windows.push([new T.Matrix4().makeScale(w,h,d).setPosition(x,h/2,z),C(tint)])
   cube(x,h+.15,z,w+.45,.43,d+.55,0x434d5b)
   cube(x-1,h+1,z,w*.48,2,d*.48,0x65727b)
   if(h>20)cube(x+1,h+2,z,.156,5,.156,0x303746)
   x+=w+r(.3,4.9)
  }
 }
 const wall=new T.MeshLambertMaterial()
 wall.onBeforeCompile=s=>{
  s.vertexShader='varying vec2 bay;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    vec3 offset=instanceMatrix[3].xyz;
    vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
    bay=vec2((abs(normal.x)>.5?p.z:p.x)*.73,(p.y-offset.y*2.)*.38);`)
  s.fragmentShader='varying vec2 bay;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 q=fract(bay);
   float pane=step(.22,q.y)*step(q.y,.93)*step(.13,q.x);
   float cell=fract(52.982*fract(dot(floor(bay),vec2(.06711056,.00583715))));
   vec3 win=mix(vec3(.016,.032,.052),vec3(.24,.35,.41),cell*cell);
   diffuseColor.rgb=mix(diffuseColor.rgb,win,pane*.84);`)
 }
 // Isolate the long spans. A single 500 m pier used to keep the whole
 // port in both the frustum and the command buffer even facing inland.
 const box=new T.BoxGeometry()
 const mesh=(data,material)=>{
  const sectors=new Map()
  for(const item of data){
   const e=item[0].elements
   const key=Math.hypot(e[0],e[1],e[2])>100?'span':Math.floor(e[12]/80)
   if(!sectors.has(key))sectors.set(key,[])
   sectors.get(key).push(item)
  }
  for(const sector of sectors.values())batch(sector,material)
 }
 const batch=(data,material)=>{
  const m=new T.InstancedMesh(box,material,data.length)
  data.forEach(([matrix,color],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,color)})
  m.computeBoundingSphere();g.add(m);return m
 }
 mesh(windows,wall)
 const rust=0xcf5327,black=0x23313c,ivory=0xddd8c8
 for(let x=-195;x<202;x+=29){
  const z=-241+r(-1,1)
  const n=Math.floor(r(1,3))
  for(let j=0;j<n;j++){
   const h=r(3.7,7.2)
   cube(x,h/2,z-j*4,20,h,3.84,pick([0x934c32,0x475d66,0x386c73,0x928479]))
   cube(x,h,z-j*4,20.4,.27,4.1,black)
  }
 }
 for(const x of [-132,-104,-41,-13,64,98,149]){
  const z=-235,h=r(10,14),s=x< -63||x>47?1:-1
  for(const a of [-1,1])for(const b of [-1,1]){
   strut(V(x+a*3,0,z+1.5*b),V(x+a,h,z+.6*b),.61,black)
   strut(V(x+a*3,0,z+1.5*b),V(x-a,h,z+.6*b),.22,rust)
  }
  cube(x,h,z,7.2,1.34,3.6,rust)
  cube(x-s*2,h+1.38,z,3.1,1.57,2.34,ivory)
  const peak=V(x-2*s,h+7,z),tip=V(x+17*s,h+10,z)
  strut(V(x+2*s,h,z),peak,.44,rust)
  strut(V(x-3*s,h,z),peak,.48,rust)
  strut(peak,tip,.115,black)
  for(const d of [-.55,.55])strut(V(x+s,h+d,z),V(tip.x,tip.y+d,z),.28,rust)
  for(let i=0;i<14;i++){
   const a=V(x+s,h,z).lerp(tip,i/14),b=V(x+s,h,z).lerp(tip,(i+1)/14)
   a.y+=i%2?-.55:.55;b.y+=i%2?.55:-.55
   strut(a,b,.124,rust)
  }
  cube(tip.x,tip.y-5.25,z,.073,10.5,.073,black)
  cube(tip.x,tip.y-10.5,z,.72,.44,.73,black)
 }
 // Cable-stayed link, with the central channel deliberately left open.
 const z=-207
 cube(66,7.8,z,191,1.14,5.55,ivory)
 cube(66,7.16,z,191,.21,4.8,black)
 for(let x=-20;x<170;x+=20)cube(x,2.62,z,1.14,9.04,3.1,ivory)
 for(const x of [0,80])for(const d of [-1,1]){
  strut(V(x,-1,z+3*d),V(x,32,z+d*.39),1.13,ivory)
  for(const side of [-1,1])for(let k=0;k<10;k++){
   strut(V(x,31.5-k*.87,z+d*(.39+.068*k)),V(x+side*(29-k*2.45),8.41,z+d*2.67),.104,ivory)
  }
 }
 cube(0,-.71,-156.3,308,1.42,.61,0x656064)
 for(let x=-150;x<=152;x+=6){
  cube(x,.151,-156.21,.37,.34,.43,black)
  cube(x,.338,-156.21,.65,.104,.535,0xe69c27)
  cube(x,-.482,-156.69,.62,1.5,.29,black)
  for(let j=1;j<6;j++)cube(x+j,.013,-156.06,.978,.024,.196,j%2?black:0xf3ad2b)
 }
 mesh(parts,new T.MeshLambertMaterial())
 // A scrolling two-scale slope field perturbs a coarse horizon reflection.
 // Cost is two filtered noise reads, no second render of the world.
 const water=new T.Mesh(new T.PlaneGeometry(511,81),new T.ShaderMaterial({
  uniforms:{map:{value:cloud},seconds:{value:0}},
  vertexShader:`varying vec3 P;void main(){
   vec4 p=modelMatrix*vec4(position,1.);P=p.xyz;
   gl_Position=projectionMatrix*viewMatrix*p;
  }`,
  fragmentShader:`varying vec3 P;uniform sampler2D map;uniform float seconds;
   void main(){
    vec3 E=normalize(cameraPosition-P);
    float d=length(cameraPosition-P),t=seconds;
    vec2 uv=P.xz*vec2(.075,.204);
    vec2 n=vec2(texture2D(map,uv+vec2(.012,.04)*t).r,
                texture2D(map,mat2(.61,.53,-.47,.67)*uv+vec2(-.025,.016)*t).r)-.5;
    n+=.55*(texture2D(map,vec2(.017,.049)*P.xz-.013*t).rr-.5);
    n+=.24*(texture2D(map,(uv+vec2(-.016,.05)*t)*3.04).rr-.5);
    vec3 N=normalize(vec3(.27*n.y,1.,.45*n.x+.23*n.y));
    vec3 refl=reflect(-E,N);
    float sky=smoothstep(.038,.19,refl.y+.053*sin(refl.x*34.));
    float f=pow(1.-clamp(dot(E,N),0.,1.),4.);
    vec3 deep=vec3(.009,.115,.142)+.044*n.y;
    vec3 reflection=mix(vec3(.024,.091,.113),vec3(.24,.418,.54),sky);
    vec3 c=mix(deep,reflection,.145+.66*f);
    c+=vec3(1.,.81,.52)*pow(max(dot(refl,normalize(vec3(-17.,33.,-51.))),0.),260.)*2.4;
    c=mix(c,vec3(.45,.52,.62),smoothstep(43.,176.,d)*.61);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`
 }))
 water.renderOrder=9;water.rotation.x=-Math.PI/2;water.position.set(0,-1.23,-196.5)
 water.onBeforeRender=()=>{water.material.uniforms.seconds.value=performance.now()*.001}
 g.add(water)
}
