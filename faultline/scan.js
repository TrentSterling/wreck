import * as T from './three.module.js'
import {districts} from './layout.js?v=60'

function memberName(p){
 if(p.faces)return 'Fragment'
 if(p.tier)return p.tier===1?'Gallery support':'Upper deck support'
 if(p.span)return p.span.level===1?'Gallery slab':'Upper deck slab'
 const site=districts[p.lot]
 const z=(p.z-site.z)*site.facing
 if(p.shape==='ball')return 'Wrecking ball'
 if(p.shape==='cable')return 'Hoist cable'
 if(['pier','foundry','gantry','shop','warehouse','apartment','tower'].includes(site.kind)){
  if(p.role==='foundation')return 'Foundation'
  if(p.role==='floor')return p.rx||p.rz?'Stair':'Floor slab'
  if(p.role==='roof')return p.rz||p.rx?'Rafter':'Roof deck'
  return p.h>Math.max(p.w,p.d)?'Column':'Beam'
 }
 if(p.role==='foundation')return p.mat==='concrete'?'Footing':'Post'
 if(p.role==='floor')return z>4?'Porch deck':p.h>.15?'Floor joist':'Floorboard'
 if(p.role==='roof')return p.rz?'Rafter':p.h>p.w?'Truss web':z>5?'Porch beam':'Rafter tie'
 if(p.mat==='brick')return z>5?'Pier':'Chimney'
 if(z>5)return p.h>1?'Porch post':p.y>2?'Capital':'Plinth'
 if(p.h>p.w&&p.h>p.d)return 'Stud'
 return p.y>3.3?'Top plate':p.y>2?'Header':'Window sill'
}
// Precision view. Draw instanced structural elements with analytic outlines,
// independent of lighting, without changing the simulation or rebuilding geometry.
export function scanner(scene,houses){
 const street=scene.getObjectByName('Sycamore Avenue'),normalSky=scene.background,normalFog=scene.fog
 const grid=new T.GridHelper(108,108,0x44a5ce,0x28658b)
 grid.material.transparent=true;grid.material.opacity=.41;grid.material.depthWrite=false
 grid.position.y=.025;grid.visible=false;scene.add(grid)
 const rim=new T.ShaderMaterial({vertexShader:`
 varying vec3 shade;varying vec3 localPos;varying vec3 side;varying float range;
 void main(){
   vec4 p=instanceMatrix*vec4(position,1.);
   vec3 n=normalize(mat3(instanceMatrix)*normal);
   localPos=position;side=abs(normal);
   range=distance(p.xyz,cameraPosition);
   shade=instanceColor*(.42+.47*dot(n,normalize(vec3(-.35,.68,.57))));
   gl_Position=projectionMatrix*viewMatrix*p;
 }`,
 fragmentShader:`
 varying vec3 shade;varying vec3 localPos;varying vec3 side;varying float range;
 void main(){
   vec3 gaps=(vec3(.5)-abs(localPos)+side)/max(fwidth(localPos),vec3(.00001));
   float border=1.-smoothstep(.12,1.12,min(gaps.x,min(gaps.y,gaps.z)));
   float fade=1.-smoothstep(4.,36.,range);
   vec3 c=shade*(.18+.46*fade)+vec3(.002,.011,.036);
   c+=border*(.6+.6*fade)*(shade+.055);
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
 }`})
 houses.structure.material.dispose();houses.structure.material=rim
 const dark=new T.MeshBasicMaterial({color:0x122a40})
 const props=[]
 street.traverse(m=>{if(m.isMesh)props.push([m,m.material,m.visible])})
 const highlight=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1.016,1.016,1.016)),new T.LineBasicMaterial({color:0xfff7a3,transparent:true,opacity:.98,depthTest:false,depthWrite:false}))
 highlight.frustumCulled=false;highlight.matrixAutoUpdate=false;highlight.renderOrder=55;highlight.visible=false;scene.add(highlight)
 const glow=new T.Mesh(new T.BoxGeometry(1.005,1.005,1.005),new T.MeshBasicMaterial({color:0xfff199,transparent:true,opacity:.27,depthWrite:false,depthTest:false}))
 glow.visible=false;glow.frustumCulled=false;glow.matrixAutoUpdate=false;glow.renderOrder=54;scene.add(glow)
 const joints=new T.InstancedMesh(new T.OctahedronGeometry(.065),new T.MeshBasicMaterial({color:0xfffcab,transparent:true,depthWrite:false,depthTest:false}),64)
 joints.visible=false;joints.frustumCulled=false;joints.renderOrder=56;scene.add(joints)
 // One index per visible socket list. Reuse storage while sweeping the
 // crosshair across nearby studs. Revisions also cover cuts during focus.
 let on=false,focus=null,revision=-1,wasLoose=false
 let nextEdge=new Int32Array(0)
 const head=new Map()
 function indexSockets(){
  const sockets=houses.sockets
  revision=sockets.revision
  head.clear()
  if(nextEdge.length<sockets.length*2)nextEdge=new Int32Array(sockets.length*3)
  for(let i=sockets.length-1;i>=0;--i){
   const {a,b}=sockets[i],k=i*2
   nextEdge[k]=head.get(a)??-1;head.set(a,k)
   nextEdge[k+1]=head.get(b)??-1;head.set(b,k+1)
  }
 }
 const target=document.getElementById('scanTarget')
 return {
  toggle(enabled){
   on=enabled;focus=null;target.hidden=true;highlight.visible=false
   document.body.classList.toggle('scan',on)
   grid.visible=on
   const harbor=scene.getObjectByName('Outer harbor')
   if(harbor)harbor.visible=!on
   for(const [m,orig,visible] of props){
    m.visible=on?!orig.isShaderMaterial&&!orig.transparent&&!orig.alphaTest:visible
    m.material=on?dark:orig
   }
   scene.background=on?new T.Color(0x071725):normalSky
   scene.fog=on?new T.FogExp2(0x0a2034,.046):normalFog
   houses.setX(on)
  },
  update(hit){
   if(!on)return
   const next=hit?houses.byId[hit.id]:null
   const changed=next&&revision!==houses.sockets.revision
   if(changed)indexSockets()
   if(next!==focus||changed||wasLoose!==hit?.loose){
    wasLoose=hit?.loose
    focus=next;joints.count=0
    if(focus&&!hit.loose)for(let k=head.get(hit.id)??-1;k>=0&&joints.count<64;k=nextEdge[k]){
     const e=houses.sockets[k>>1]
     const other=houses.byId[e.a===hit.id?e.b:e.a]
     if(other.detached||other.hidden)continue
     joints.setMatrixAt(joints.count++,e.pose)
    }
    joints.instanceMatrix.needsUpdate=true
   }
   if(target.hidden!==!focus)target.hidden=!focus
   if(!focus)return
   const name=memberName(focus.p)
   const status=hit.pinned?'Pivoting on rear beam':hit.loose?'Detached':hit.strain?'Overloaded':hit.health+'% intact'
   const label=name+' · '+hit.range.toFixed(1)+' m'
   const detail=status+(hit.loose?'':'  /  '+hit.links+' joint'+(hit.links===1?'':'s'))
   if(target.firstChild.textContent!==label)target.firstChild.textContent=label
   if(target.lastChild.textContent!==detail)target.lastChild.textContent=detail
  },
  draw(eye){
   if(on){grid.position.x=Math.round(eye.x);grid.position.z=Math.round(eye.z)}
   highlight.visible=on&&!!focus&&!focus.hidden&&!focus.shard
   glow.visible=highlight.visible
   joints.visible=highlight.visible&&!focus.detached&&joints.count>0
   if(highlight.visible)for(const m of [glow,highlight]){m.matrix.copy(focus.current);m.matrixWorldNeedsUpdate=true}
  }
 }
}
