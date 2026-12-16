import * as T from './three.module.js'

// Motion is driven by the same clock as the worker's contact. Positions are
// in camera space. Each hand stays on the shaft while the forward grip slides.
export const HAMMER_CYCLE=.60, HAMMER_CONTACT=.225
const V=T.Vector3, PI=Math.PI, TAU=PI*2
const v=(...p)=>new V(...p)
const up=v(0,1,0),out=v(0,0,1)

function finish(kind){
 const n=256,p=new Uint8ClampedArray(n*n*4)
 let seed=1127
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const source=Float32Array.from({length:n*n},rand)
 const at=(i,j)=>source[(i&255)+((j&255)<<8)]
 function noise(u,w,x,y){
  const a=u*x,b=w*y,i=Math.floor(a),j=Math.floor(b),s=a-i,t=b-j
  const l=(i+x)%x,r=(i+x+1)%x,f=(j+y)%y,g=(j+y+1)%y
  return (1-t)*(at(l,f)*(1-s)+at(r,f)*s)+t*(at(l,g)*(1-s)+at(r,g)*s)
 }
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const u=(i+.5)/n,w=(j+.5)/n,cloud=noise(u,w,7,9),dot=rand()-.5
  let R,G,B
  if(kind==='hickory'){
   const x=u+.018*Math.sin(TAU*w)+.006*Math.sin(2*TAU*w)+.009*cloud
   const grain=noise(x,w,99,4),late=Math.pow(.5+.5*Math.sin(TAU*(x*26+.55*noise(x,w,7,4))),5)
   R=188+51*grain+20*cloud+dot*17-42*late-(grain<.15?35:0)
   G=R*(.85+.135*grain);B=R*(.73+.23*grain)
  }else if(kind==='steel'){
   const pits=noise(u,w,81,58),scuff=noise(u+.06*w,w,201,4)
   R=170+cloud*44+dot*26+pits*34-(pits<.16?56:0)+(scuff>.87?56:0)
   G=R*(cloud<.27?.79:1);B=R*(cloud<.27?.65:1)
  }else{
   const grain=noise(u,w,81,78),line=noise(u+.07*cloud,w,16,21)
   R=162+40*line+38*cloud+30*grain+dot*33-(line<.146?46:0)-(grain<.14?22:0)
   G=R*(.9+.16*grain);B=R*(.79+.23*grain)
  }
  const k=(j*n+i)*4
  p[k]=R;p[k+1]=G;p[k+2]=B;p[k+3]=255
 }
 const map=new T.DataTexture(new Uint8Array(p.buffer),n,n)
 map.wrapS=map.wrapT=T.RepeatWrapping;map.colorSpace=T.SRGBColorSpace
 map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter
 map.generateMipmaps=true;map.anisotropy=2;map.needsUpdate=true
 return new T.MeshStandardMaterial({vertexColors:true,map,roughness:kind==='steel'?.5:.82,metalness:kind==='steel'?.48:0})
}

// All panels, gouges, welt strips and seams for a moving part are baked
// into one indexed mesh using their final colors and original local UVs.
function part(material,fn){
 const xyz=[],norm=[],uv=[],rgb=[],idx=[]
 const push=(g,color)=>{
  const a=g.attributes,c=new T.Color(color),base=xyz.length/3
  xyz.push(...a.position.array)
  norm.push(...a.normal.array)
  uv.push(...a.uv.array)
  for(let i=0;i<a.position.count;i++)rgb.push(c.r,c.g,c.b)
  for(const i of g.index.array)idx.push(i+base)
  g.dispose()
 }
 function oval(c,x,y,z,w,h,d,rx=0,ry=0,rz=0){
  const g=w<.035?new T.SphereGeometry(1,8,5):new T.SphereGeometry(1,12,8)
  g.scale(w/2,h/2,d/2).rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z)
  push(g,c)
 }
 function strap(c,x,y,z,w,h,d,rx=0,ry=0,rz=0){
  const g=new T.BoxGeometry(w,h,d)
  g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z)
  push(g,c)
 }
 function pipe(c,a,b,r,R=r,n=8){
  const p=v(...a),q=v(...b),mid=p.clone().lerp(q,.5),delta=q.sub(p)
  const g=new T.CylinderGeometry(R,r,delta.length(),n)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(up,delta.normalize()))
  push(g.translate(mid.x,mid.y,mid.z),c)
 }
 function bend(c,path,r,n=12,s=8){
  const arc=new T.CatmullRomCurve3(path.map(a=>v(...a)))
  push(new T.TubeGeometry(arc,n,r,s),c)
  if(r>.004)for(const [x,y,z] of [path[0],path.at(-1)])oval(c,x,y,z,r*2,r*2,r*2)
 }
 // Profiles run along the local Y axis. Distinct normals on each flat of
 // the forged head, continuous normals through the turned wooden shaft.
 function profile(rows,segs,axis='y',facets=false){
  const pos=(i,j)=>{
   const [h,a,b]=rows[i],t=(j+(facets?.5:0))*TAU/segs
   const x=a*Math.cos(t),z=b*Math.sin(t)
   return axis==='x'?v(h,-x,z):axis==='z'?v(x,-z,h):v(x,h,z)
  }
  const col=new T.Color(),cross=new V(),n=new V()
  for(let i=0;i<rows.length-1;i++)for(let j=0;j<segs;j++){
   const corners=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]],base=xyz.length/3
   const a=pos(i,j),b=pos(i+1,j)
   cross.crossVectors(b.sub(a),pos(i+1,j+1).sub(a)).normalize()
   for(const [k,l] of corners){
    const p=pos(k,l)
    if(facets)n.copy(cross)
    else n.crossVectors(pos(i+1,l).sub(pos(i,l)),pos(k,l+1).sub(pos(k,l-1))).normalize()
    xyz.push(p.x,p.y,p.z);norm.push(n.x,n.y,n.z)
    uv.push(l/segs,rows[k][0]*(facets?3.5:1.42))
    col.set(rows[i][3])
    if(!facets&&rows[k][4])col.multiplyScalar(rows[k][4])
    rgb.push(col.r,col.g,col.b)
   }
   idx.push(base,base+1,base+2,base,base+2,base+3)
  }
 }
 fn({push,oval,strap,pipe,bend,profile})
 const geo=new T.BufferGeometry()
 for(const [k,a,d] of [['position',xyz,3],['normal',norm,3],['uv',uv,2],['color',rgb,3]])geo.setAttribute(k,new T.Float32BufferAttribute(a,d))
 geo.setIndex(idx)
 return new T.Mesh(geo,material)
}

function mallet(steel,wood){
 const group=new T.Group()
 const ash=0xdf9e5e,ink=0x363332
 group.add(part(wood,({profile,strap,push})=>{
  push(new T.CircleGeometry(1,18).rotateX(PI*.5).scale(.019,1,.025).translate(0,-.873,0),ink)
  profile([
   [-.873,.019,.025,ink],[-.87,.026,.029,ink],[-.855,.027,.03,0x7c4521],
   [-.85,.026,.029,ash],[-.805,.022,.025,ash,.92],[-.68,.02,.023,ash,.57],
   [-.48,.022,.025,ash,.92],[-.415,.022,.025,ash,.93],[-.33,.022,.026,ash,.75],
   [-.235,.021,.025,ash],[-.165,.023,.027,ash],[-.086,.026,.029,ash,.85],
   [.057,.027,.033,0xbd7e41],[.067,.025,.031,0xae7239]
  ],18)
  // Metal-backed leather overstrike guard.
  profile([[-.162,.022,.027,0x38221b],[-.157,.027,.031,0x67391f],
   [-.149,.029,.032,0x321d15],[-.143,.029,.032,0x784329],
   [-.087,.034,.036,0x4a2918],[-.083,.035,.037,0x261d18],
   [-.068,.037,.039,0x362317]],18)
  for(const y of [-.135,-.127,-.119,-.111,-.103,-.095]){
   const r=.032+(y+.135)*.08
   strap(0xe9c48e,0,y,r,.002,.005,.002)
  }
  for(const y of [-.213,-.204,-.184])profile([[y,.023,.0275,ink],[y+.004,.023,.0275,ink]],18)
  profile([[-.197,.023,.0275,0xdda437],[-.187,.023,.0275,0xdda437]],18)
 }))
 group.add(part(steel,({profile,pipe,strap,push})=>{
  const face=0xb4b2aa,edge=0x969493,oxide=0x35343a,black=0x27282b
  const end=[
   [0,.076,.073,oxide],[.047,.076,.073,0x545250],[.052,.075,.071,black],
   [.084,.067,.064,0x3b3936],[.094,.066,.063,oxide],[.108,.068,.065,0x232327],
   [.139,.078,.074,0x484749],[.146,.079,.075,0x343336],[.158,.079,.075,edge],
   [.171,.078,.074,0x68686b],[.18,.069,.066,face],[.182,.063,.061,face]
  ]
  const left=end.slice(1).reverse().map(([x,a,b,c],i)=>[-x,a,b,end[end.length-i-2][3]])
  profile([...left,...end],8,'x',true)
  // Recessed octagonal eye with end grain and two driven wedges.
  pipe(black,[0,.063,0],[0,.072,0],.048,.043,8)
  pipe(edge,[0,.072,0],[0,.074,0],.043,.041,8)
  pipe(0xb78b5e,[0,.074,0],[0,.075,0],.037,.036,10)
  // Plate sits flush on the camera-facing bevel. Explicitly rotate the
  // hardware around the head, so no decals float off the cheek at grazing angles.
  function mark(color,x,y,z,w,h,d,turn=0,lean=0){
   const pitch=Math.atan(.073/.076),cs=Math.cos(pitch),sn=Math.sin(pitch)
   const g=new T.BoxGeometry(w,h,d)
   g.rotateZ(turn).rotateY(lean).rotateX(pitch)
   push(g.translate(x,cs*y-sn*z,sn*y+cs*z),color)
  }
  for(const sign of [-1,1]){
   pipe(face,[sign*.18,0,0],[sign*.183,0,0],.068,.064,8)
   // Abraded strike faces and worn polished corners.
   for(let i=0;i<14;i++){
    const a=Math.sin(i*2.443),b=Math.cos(i*2.443),r=(i%5)*.009
    strap(i%3===0?0x69665c:0xd2caba,sign*.1834,a*r,b*r,.001,.002,.008+.015*((i*7)%9)/9,.4+.05*i)
   }
   strap(0x484440,0,.075,sign*.009,.06,.002,.004,0,.13)
   // Old ochre enamel stripes and burnishing on the two outer arrises.
   for(let i=0;i<3;i++)mark(0xe1a642,sign*(.116+i*.0095),.001,.065+(i*.0027),.005,.032,.002,-.24,-sign*.283)
   for(let i=0;i<11;i++){
    const u=Math.sin(i*24.113)*.017
    mark((i%4===0?0xa29888:0x6a6663),sign*(.021+u),i%2?.026:-.026,.069,.004+.005*(i%3),.0008,.001,.085*(i%4-2))
   }
  }
  // Small maker's stamp in the broad flat cheek.
  const dark=0x14161b,light=0xd6c9a9
  mark(dark,0,.001,.069,.081,.041,.002)
  for(let i=0;i<3;i++)mark(0xf7b340,-.03+i*.007,0,.0704,.003,.022,.001,-.32)
  const letters=[['111','101','111','101','111'],['100','100','100','100','111'],['110','101','110','101','110']]
  letters.forEach((rows,k)=>rows.forEach((row,j)=>[...row].forEach((bit,i)=>{
   if(bit==='1')mark(light,-.005+k*.015+i*.0037,.009-j*.0046,.0705,.0038,.0047,.001)
  })))
  for(const [x,y] of [[-.04,-.019],[-.026,.021],[.005,-.019],[.035,.019],[.027,-.019]])
   mark(0x666259,x,y,.0706,.006,.002,.001,.4)
 }))
 return group
}

const hide=0x925632,lightHide=0xc7864b,crease=0x402318,thread=0xd9ac72,welt=0x54311e
function glove(leather,side){
 return part(leather,({oval,strap,pipe,bend,profile})=>{
  const s=side
  // Rounded palm and stitched thumb saddle around the oval handle.
  oval(hide,s*.033,-.003,.024,.086,.146,.118,-.15,-.13*s)
  oval(0x774428,s*.009,-.01,.055,.112,.131,.099)
  oval(welt,s*.05,-.001,.008,.06,.125,.112,-.03,.42*s)
  oval(0xb4733c,s*.052,-.001,.005,.061,.121,.109,-.03,.42*s)
  const stitch=(path,steps,size=.00125,color=thread)=>{
   const curve=new T.CatmullRomCurve3(path.map(a=>v(...a)))
   for(let i=0;i<steps;i++){
    const a=curve.getPoint(i/steps),b=curve.getPoint((i+.56)/steps)
    pipe(color,a.toArray(),b.toArray(),size,size,4)
   }
  }
  // A continuous arc wraps each padded finger from the dorsal side,
  // around the wood, and back to its own tip. Pinky sits slightly lower.
  for(let j=0;j<4;j++){
   const yy=.047-j*.032,tip=.009-j*.003,d=j===3?.0147:.0167
   const p=[[s*.045,yy,.004],[s*.041,yy+.001,-.026],
    [s*.016,yy+.001,-.046],[s*-.014,yy,-.045],
    [s*-.036,yy,-.024],[s*-.038,yy-.003,tip]]
   bend([0xc8884e,0xb97943,0xa96838,0x9b5a35][j],p,d,15,8)
   oval(lightHide,s*.048,yy,-.027,.026,d*1.8,.032,.2,.53*s)
   oval(0x744124,s*-.037,yy-.002,tip,.033,d*1.94,.029)
   const mid=[[s*.036,yy+d*.7,-.039],[0,yy+d*.7,-.057],[s*-.032,yy+d*.7,-.035]]
   bend(welt,mid,.00175,7,4)
   stitch(mid,7,.0011)
   // Thumb-side welt, reinforced fingertips and knuckle creases.
   oval(welt,s*-.045,yy,-.02,.019,d*1.82,.032,-.11,-.4*s)
   oval(hide,s*-.047,yy,-.02,.018,d*1.65,.031,-.11,-.4*s)
   pipe(0x774526,[s*-.056,yy-.008,-.021],[s*-.057,yy+.006,-.018],.0012)
  }
  oval(hide,s*-.014,.023,.051,.084,.088,.064,-.06,.2*s,-.36*s)
  bend(0x7c4626,[[s*-.008,.03,.054],[s*-.036,.056,.031],
   [s*-.049,.061,.002],[s*-.046,.051,-.019]],.022)
  bend(0xc48248,[[s*-.012,.037,.063],[s*-.041,.061,.032],
   [s*-.052,.067,.004],[s*-.051,.052,-.022]],.0195)
  oval(0x9c5931,s*-.05,.051,-.022,.041,.049,.047,-.37,.19*s)
  const thumbLine=[[s*-.018,.051,.076],[s*-.055,.073,.035],[s*-.071,.066,-.004],[s*-.066,.045,-.027]]
  bend(welt,thumbLine,.0025,10,4);stitch(thumbLine,12)
  const heel=[[s*-.029,-.016,.091],[s*-.014,.011,.099],[s*.019,.028,.0955],[s*.042,.016,.091],[s*.055,-.014,.081]]
  bend(welt,heel,.0024,14,5)
  stitch(heel.map(([x,y,z])=>[x,y,z+.002]),15,.001)
  const back=[[s*.065,.043,.033],[s*.083,.014,.023],[s*.08,-.021,.018],[s*.063,-.047,.015]]
  bend(welt,back,.0025,10,4);stitch(back,12)
 })
}
function sleeve(mat){
 return part(mat,({profile,strap,pipe})=>{
  // Worn gauntlet cuff, dark fastening strap, welt and brass snap.
  profile([[.061,.048,.052,crease],[.069,.057,.059,hide],[.093,.06,.059,welt],
   [.1,.064,.063,0x583726],[.126,.067,.068,crease],[.13,.068,.068,hide],
   [.157,.079,.076,lightHide],[.164,.08,.077,welt],[.171,.075,.072,crease]],20,'z')
  for(let i=0;i<28;i++){
   const a=i*TAU/28,b=a+.106
   pipe(thread,[.078*Math.cos(a),.075*Math.sin(a),.152],[.078*Math.cos(b),.075*Math.sin(b),.152],.0013,.0013,4)
  }
  for(const t of [-.032,.023]){
   strap(0x714026,t,.06,.114,.013,.01,.022,.05,.1,-t*11)
  }
  pipe(0x4d3424,[.008,.057,.114],[.008,.066,.114],.01)
  pipe(0xc09050,[.008,.066,.114],[.008,.068,.114],.008,.007,10)
  profile([[.03,.037,.037,welt],[.061,.048,.052,welt]],20,'z')
  profile([[.152,.068,.067,0x302c28],[.173,.073,.071,0x453e36],
    [.189,.079,.075,0x303238],[.224,.084,.082,0x59534c],
    [.244,.075,.076,0x393635],[.29,.094,.081,0x424340],
    [.337,.089,.09,0x272a2e],[.359,.085,.08,0x383b3e],
    [.382,.095,.094,0x474c50],[.56,.103,.096,0x383b40],
    [1.45,.105,.109,0x262933]],18,'z')
 })
}

// Center of steel, handle direction, strike axis, forward hand distance and
// rear hand distance. The head carries past the impact on a downward arc.
const keys=[
 [0, .39,.06,-.846, .759,.48,-.44, .672,-.30,.71, .335,.656],
 [.105, .465,.149,-.797, .64,.63,-.44, .716,-.19,.715, .329,.649],
 [.195, .501,.226,-.769, .55,.745,-.42, .69,.07,.79, .318,.641],
 [.261, .471,.212,-.858, .565,.714,-.45, .685,.11,.727, .348,.655],
 [.375, .126,.022,-1.059, .46,.70,-.552, .73,.19,.659, .458,.678],
 [.423, .054,-.014,-1.078, .391,.746,-.557, .79,.29,.59, .49,.692],
 [.55, -.095,-.1,-1.032, .236,.76,-.611, .911,.37,.33, .518,.707],
 [.675, -.066,-.125,-.996, .267,.722,-.642, .89,.30,.426, .507,.705],
 [.831, .204,-.064,-.928, .516,.554,-.66, .742,.097,.665, .418,.677],
 [1, .39,.06,-.846, .759,.48,-.44, .672,-.30,.71, .335,.656]
]
function interpolate(t,out){
 let j=1
 while(j<keys.length-1&&keys[j][0]<t)j++
 const a=keys[Math.max(0,j-2)],b=keys[j-1],c=keys[j],d=keys[Math.min(j+1,keys.length-1)]
 const h=c[0]-b[0],k=(t-b[0])/h,f=k*k*(3-2*k)
 for(let i=1;i<b.length;i++){
  const arrive=j===1?0:(c[i]-a[i])/(c[0]-a[0])
  const leave=j===keys.length-1?0:(d[i]-b[i])/(d[0]-b[0])
  out[i]=b[i]*(1-f)+c[i]*f+h*k*(1-k)*((1-k)*arrive-k*leave)
 }
}
export function buildSledge(){
 const group=new T.Group(),leather=finish('leather')
 const hammer=mallet(finish('steel'),finish('hickory'))
 const arms=[1,-1].map(s=>({s,hand:glove(leather,s),arm:sleeve(leather)}))
 group.add(hammer)
 for(const {hand,arm} of arms)group.add(hand,arm)
 const p=new Float32Array(12),x=v(),y=v(),z=v(),wrist=v(),elbow=v(),delta=v()
 const basis=new T.Matrix4()
 group.userData.pose=(recoil,aspect,bob,sway,swap)=>{
  const t=Math.min(1,Math.max(0,1-recoil))
  interpolate(t,p)
  const steady=Math.max(0,1-Math.abs(t-.375)*7),s=1-steady
  const narrow=Math.max(0,1.60-aspect),k=1-.51*narrow
  // Lower the tool out of the sight line at rest, keeping the impact pose.
  const resting=1-Math.min(1,Math.max(0,Math.min(t/.31,(1-t)/.36)))
  const down=resting*resting*(3-2*resting)
  const head=hammer.position.set((p[1]+.128*down)*(s*k+steady)+s*bob,p[2]+s*sway-swap*.58-.215*down,p[3]-narrow*.47-.184*down)
  y.fromArray(p,4).normalize()
  x.fromArray(p,7)
  z.crossVectors(x,y).normalize();x.crossVectors(y,z)
  hammer.quaternion.setFromRotationMatrix(basis.makeBasis(x,y,z))
  for(const {s:side,hand,arm} of arms){
   hand.position.copy(head).addScaledVector(y,-p[side===1?10:11])
   elbow.set(side*(.38+.12*aspect),-.535,-.035)
   z.subVectors(elbow,hand.position)
   // The rear wrist stays closer to the camera during the wind-up. This
   // keeps the glove from spinning as the forearm approaches the shaft axis.
   if(side<0)z.z+=.125
   z.normalize()
   x.crossVectors(y,z).normalize()
   z.crossVectors(x,y)
   hand.quaternion.setFromRotationMatrix(basis.makeBasis(x,y,z))
   wrist.copy(hand.position).addScaledVector(z,.035)
   delta.subVectors(elbow,wrist)
   arm.position.copy(wrist).addScaledVector(delta.normalize(),-.028)
   arm.quaternion.setFromUnitVectors(out,delta)
  }
 }
 return group
}
