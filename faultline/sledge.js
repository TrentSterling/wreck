import * as T from './three.module.js'

// Motion is driven by the same clock as the worker's contact. Positions are
// in camera space. Each hand stays on the shaft while the forward grip slides.
export const HAMMER_CYCLE=.60, HAMMER_CONTACT=.225
const contact=HAMMER_CONTACT/HAMMER_CYCLE
const V=T.Vector3, PI=Math.PI, TAU=PI*2
const v=(...p)=>new V(...p)
const up=v(0,1,0),out=v(0,0,1)

function finish(kind){
 const n=256,p=new Uint8ClampedArray(n*n*4),finishMap=kind==='steel'?new Uint8ClampedArray(p.length):null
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
  const k=(j*n+i)*4
  let R,G,B
  if(kind==='hickory'){
   const x=u+.009*Math.sin(TAU*w)+.009*Math.sin(3*TAU*w)+.023*cloud
   const grain=noise(x,w,77,6),late=Math.pow(.5+.5*Math.sin(TAU*(x*26+.55*noise(x,w,7,4))),5)
   R=169+63*grain+42*cloud+dot*18-29*late-(grain<.19?30:0)
   G=R*(.85+.135*grain);B=R*(.73+.23*grain)
  }else if(kind==='steel'){
   const pits=noise(u,w,81,58),scuff=noise(u+.32*w+.003*cloud,w,197,5)
   R=115+cloud*74+dot*33+pits*61+54*scuff-(pits<.16?56:0)+(scuff>.84?66:0)
   G=R*(.85+.15*Math.min(1,cloud*3));B=R*(.7+.3*Math.min(1,cloud*3))
   finishMap[k]=102+66*pits+dot*16-(scuff>.84?43:0)
   finishMap[k+1]=157+61*cloud+36*pits-48*scuff
   finishMap[k+3]=255
  }else{
   const grain=noise(u,w,81,78),line=noise(u+.07*cloud,w,16,21)
   R=137+40*line+42*cloud+38*grain+dot*42+16*Math.sin(i*2.4+j*1.5)-(line<.146?46:0)-(grain<.14?22:0)
   G=R*(.9+.16*grain);B=R*(.79+.23*grain)
  }
  p[k]=R;p[k+1]=G;p[k+2]=B;p[k+3]=255
 }
 function tiled(data){
  const tex=new T.DataTexture(new Uint8Array(data.buffer),n,n)
  tex.wrapS=tex.wrapT=T.RepeatWrapping
  tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter
  tex.generateMipmaps=true;tex.anisotropy=2;tex.needsUpdate=true
  return tex
 }
 const map=tiled(p),steel=finishMap&&tiled(finishMap)
 map.colorSpace=T.SRGBColorSpace
 // The worn, polished patches and oxidized areas respond differently when
 // the player's view turns relative to the key light.
 return new T.MeshStandardMaterial({
  vertexColors:true,map,roughnessMap:steel,bumpMap:steel,bumpScale:.00028,
  roughness:steel?.84:kind==='leather'?.7:.62,metalness:steel?.18:0
 })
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
  g.rotateZ(rz).rotateY(ry).rotateX(rx).translate(x,y,z)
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
 // Continuous radial normals on turned handles, collars and sleeves.
 function profile(rows,segs,axis='y'){
  const pos=(i,j)=>{
   const [h,a,b]=rows[i],t=j*TAU/segs
   const x=a*Math.cos(t),z=b*Math.sin(t)
   return axis==='z'?v(x,-z,h):v(x,h,z)
  }
  const col=new T.Color(),n=new V()
  for(let i=0;i<rows.length-1;i++)for(let j=0;j<segs;j++){
   const corners=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]],base=xyz.length/3
   for(const [k,l] of corners){
    const p=pos(k,l)
    n.crossVectors(pos(i+1,l).sub(pos(i,l)),pos(k,l+1).sub(pos(k,l-1))).normalize()
    xyz.push(p.x,p.y,p.z);norm.push(n.x,n.y,n.z)
    uv.push(l/segs,rows[k][0]*1.42)
    col.set(rows[i][3])
    if(rows[k][4])col.multiplyScalar(rows[k][4])
    rgb.push(col.r,col.g,col.b)
   }
   idx.push(base,base+1,base+2,base,base+2,base+3)
  }
 }
 function panel(points,color){
  const base=xyz.length/3
  const n=points[1].clone().sub(points[0]).cross(points[2].clone().sub(points[0])).normalize()
  const c=new T.Color(color)
  for(const p of points){
   xyz.push(p.x,p.y,p.z);norm.push(n.x,n.y,n.z);rgb.push(c.r,c.g,c.b)
   uv.push(p.x*4.5+p.z*2,p.y*5.4-p.z*5.1)
  }
  for(let k=1;k<points.length-1;k++)idx.push(base,base+k,base+k+1)
 }
 fn({push,oval,strap,pipe,bend,profile,panel})
 const geo=new T.BufferGeometry()
 for(const [k,a,d] of [['position',xyz,3],['normal',norm,3],['uv',uv,2],['color',rgb,3]])geo.setAttribute(k,new T.Float32BufferAttribute(a,d))
 geo.setIndex(idx)
 return new T.Mesh(geo,material)
}

function mallet(steel,wood){
 const group=new T.Group()
 const ash=0xf2a758,ink=0x241e1a
 group.add(part(wood,({profile,push})=>{
  push(new T.CircleGeometry(1,20).rotateX(PI*.5).scale(.028,1,.036).translate(0,-1.143,0),ink)
  // Turned oval hickory handle. Grain runs continuously past both grips.
  profile([
   [-1.143,.028,.036,ink],[-1.138,.033,.039,ink],[-1.119,.034,.039,0x673115],
   [-1.114,.033,.038,ash],[-1.08,.03,.033,ash,.76],[-.81,.026,.031,ash,.81],
   [-.63,.027,.032,ash],[-.57,.028,.032,ash,.65],[-.51,.028,.033,ash,.37],
   [-.43,.028,.033,ash,.6],[-.364,.028,.033,ash,.84],[-.32,.028,.033,ash],
   [-.238,.029,.034,ash],[-.182,.029,.034,ash,.8],[-.157,.03,.034,ash,.48],
   [-.1,.029,.033,ink]
  ],24)
 }))
 group.add(part(steel,({profile,pipe,strap,panel})=>{
  const oxide=0x242328,black=0x16151a,edge=0x88817b,face=0xaeada8,gold=0xffae36
  // Oversize forged billet. Broad flat cheeks with narrow battered arrises,
  // polished lips and a slight crown on each of the two striking surfaces.
  const half=[
   [0,.071,.077,.017,oxide],[.067,.071,.077,.017,0x29272a],
   [.11,.070,.075,.017,0x25252a],[.145,.071,.076,.017,0x302e32],
   [.154,.071,.076,.017,0x383637],[.16,.070,.075,.017,0x5c5858],
   [.17,.062,.067,.012,0x817c75],[.173,.058,.063,.012,face]
  ]
  const left=half.slice(1).reverse().map(([x,a,b,r],i)=>[-x,a,b,r,half[half.length-i-2][4]])
  const rows=[...left,...half]
  function corner([x,a,b,r],j){
   const y=[-a+r,-a,-a,-a+r,a-r,a,a,a-r]
   const z=[b,b-r,-b+r,-b,-b,-b+r,b-r,b]
   return v(x,y[j&7],z[j&7])
  }
  for(let i=1;i<rows.length;i++){
   const a=rows[i-1],b=rows[i]
   for(let j=0;j<8;j++){
    const color=j%2===0&&Math.abs(a[0]+b[0])<.31?0x5c544d:a[4]
    panel([corner(a,j+1),corner(b,j+1),corner(b,j),corner(a,j)],color)
   }
  }
  for(const sign of [-1,1]){
   const row=sign<0?rows[0]:rows.at(-1)
   panel(Array.from({length:8},(_,i)=>corner(row,i*sign)),face)
   for(let i=0;i<28;i++){
    const a=i*2.399,r=.056*Math.sqrt((i+.5)/28)
    strap(i%3===0?0x69665c:0xd2caba,sign*.1731,Math.sin(a)*r,Math.cos(a)*r,.00045,.0006+.0005*(i%3),.003+.009*((i*7)%9)/9,.4+.05*i)
   }
  }
  // Bright spots along the exposed bevel and worn enamel around the edge.
  for(let i=0;i<44;i++){
   const x=.14*Math.sin(i*27.331),a=Math.abs(x)
   const roll=1-Math.max(0,Math.abs(a-.11)/.04)
   const z=.0685+.0027*Math.cos(i*5.83)-.002*roll
   strap(i%3===1?0x433431:0xb4a99b,x,z-.1313+.003*roll,z,.0006+.00045*(i%3),.004+.001*(i%8),.0006,PI/4,0,.55*Math.cos(i*1.2))
  }
  // Metal ferrule and recessed eye.
  profile([[-.18,.029,.034,black],[-.178,.032,.037,edge],[-.174,.033,.038,black],
   [-.169,.033,.038,gold],[-.163,.034,.039,black],[-.16,.034,.039,0x555057],
   [-.153,.034,.039,0x3c3b41],[-.115,.038,.043,0x646064],[-.11,.038,.043,oxide],
   [-.106,.038,.043,0x424047],[-.089,.04,.046,0x282932],[-.078,.046,.05,black],
   [-.067,.048,.053,black]],24)
  pipe(black,[0,.07,0],[0,.073,0],.046,.042,12)
  pipe(edge,[0,.073,0],[0,.074,0],.042,.04,12)
  pipe(0xbb7c45,[0,.074,0],[0,.075,0],.037,.036,14)
  for(const sign of [-1,1])strap(0x514539,0,.075,sign*.009,.06,.002,.004,0,.13)
  // Embossed capacity plate. Baked lettering stays sharp at glancing angles.
  strap(black,0,0,.0772,.132,.081,.002)
  strap(gold,0,0,.0784,.126,.075,.001)
  for(const xx of [-.056,.056]){
   pipe(black,[xx,0,.0787],[xx,0,.0795],.005,.004,10)
   pipe(edge,[xx,0,.0795],[xx,0,.0802],.003,.0027,8)
  }
  const letters=[[2,6,2,2,7],[7,5,5,5,7],[4,4,4,4,7],[6,5,6,5,6]]
  letters.forEach((rows,k)=>rows.forEach((row,j)=>{
   for(let i=0;i<3;i++)if((row>>(2-i))&1){
    const x=(k-1.5)*.024+(i-1)*.006+(k<2?-.002:.002)
    strap(black,x,.009*(2-j),.079,.0061,.0091,.0006)
   }
  }))
  for(const sign of [-1,1])strap(0x985a22,0,sign*.031,.079,.113,.002,.0005)
 }))
 return group
}

const hide=0xb46530,lightHide=0xdc8d49,thread=0xe6b978
const fabric=0x302e30,tread=0x424043,shadow=0x171619
function glove(leather,s){
 return part(leather,({oval,pipe,bend})=>{
  // Hand coordinates follow the grip. X is the heel, Y runs up the shaft
  // and Z is the palm side of the forefinger. Mirror only around the shaft.
  const arc=(path)=>path.map(([x,y,z])=>[x,y,z*s])
  function seam(path,count,shade=thread){
   const line=arc(path)
   bend(shadow,line,.0014,12,4)
   const curve=new T.CatmullRomCurve3(line.map(a=>v(...a)))
   for(let i=0;i<count;i++){
    const a=curve.getPoint(i/count),b=curve.getPoint((i+.59)/count)
    pipe(shade,a.toArray(),b.toArray(),.00165,.00165,4)
   }
  }
  oval(fabric,.037,-.005,-s*.042,.114,.148,.073,0,-s*.14)
  oval(hide,.044,.012,-s*.03,.114,.149,.068,0,-s*.32)
  oval(0x593825,.069,-.001,s*.004,.094,.132,.083,-s*.13)
  oval(fabric,.073,-.012,s*.013,.087,.127,.084,0,0,-.16)
  oval(0x282629,.038,.002,-s*.062,.098,.136,.049,0,-s*.28)
  for(let j=0;j<4;j++){
   const yy=.056-j*.037,r=[.018,.0186,.018,.0167][j]
   const tip=[.009,.017,.013,.001][j],drop=j===3?.005:0
   const p=[ [.022,yy,-.047],[-.02,yy+.003,-.042],[-.043+drop,yy+.002,-.026],
    [-.049+drop,yy,0],[-.039+drop,yy-.002,.03],[-.019,yy-.006,.044],[tip,yy-.008,.048]]
   bend([0x6c462d,0x6b4731,0x60412e,0x603c27][j],arc(p),r,15,10)
   // Rubber finger caps, flex grooves and a continuous sewn outside welt.
   const cap=p.slice(3).map(([x,y,z])=>[x-.0015,y,z+.003])
   bend(tread,arc(cap),r*.979,10,10)
   const pad=new T.CatmullRomCurve3(cap.map(a=>v(...a)))
   function padPoint(u,a){
    const p=pad.getPoint(u),d=pad.getTangent(u)
    return [p.x-d.z*Math.cos(a)*r*.96,p.y+Math.sin(a)*r*.96,p.z+d.x*Math.cos(a)*r*.96]
   }
   seam(Array.from({length:7},(_,i)=>padPoint(i/6,-.31)),8,0xa58a68)
   for(let k=0;k<3;k++){
    const t=.38+k*.126
    bend(shadow,arc([padPoint(t,-.16),padPoint(t,.46),padPoint(t,1)]),.00135,6,5)
   }
  }
  // Thenar leather wraps around the top finger in a continuous arc.
  const thumb=[[.076,.036,.009],[.052,.069,.035],[.021,.085,.052],
   [-.011,.083,.058],[-.037,.069,.052],[-.046,.046,.034]]
  bend(hide,arc(thumb),.024,16,10)
  oval(hide,.057,.04,.026*s,.088,.094,.073,-s*.14,-s*.15)
  oval(lightHide,.032,.059,.038*s,.068,.065,.058,-s*.13,-s*.41)
  seam([[-.05,.058,.053],[-.031,.071,.074],[-.009,.083,.081],[.014,.089,.076]],9,0x8c572a)
  oval(fabric,.059,.066,.043*s,.079,.044,.046,-s*.3,-s*.29,-.39)
  seam([[.086,.047,.054],[.058,.052,.064],[.026,.061,.068],[.007,.068,.076]],9)
  seam([[-.007,.069,.077],[-.029,.058,.073],[-.048,.043,.056],[-.059,.037,.041]],8)
  for(let i=0;i<4;i++){
   const x=.04+i*.009
   bend(shadow,arc([[x,.055,.063],[x+.008,.066,.061],[x+.015,.08,.051]]),.0014,5,5)
  }
  seam([[.061,-.056,.038],[.076,-.022,.054],[.074,.019,.049],[.064,.041,.043]],12,0xa38463)
 })
}
function sleeve(mat){
 return part(mat,({profile,pipe})=>{
  // Rib knit and a narrow workwear cuff sit flush against the palm heel.
  profile([[-.024,.044,.042,fabric],[.002,.057,.053,0x574137],
   [.019,.061,.062,fabric],[.047,.068,.065,shadow],
   [.053,.068,.065,0xdb771c],[.059,.069,.066,0xffb835],
   [.063,.069,.066,0x955224],[.066,.069,.066,shadow],
   [.071,.069,.066,fabric],[.077,.066,.065,0x232427]],20,'z')
  for(let i=0;i<34;i++){
   const a=i*TAU/34
   pipe(0x494446,[.06*Math.cos(a),.061*Math.sin(a),.019],[.068*Math.cos(a),.065*Math.sin(a),.046],.0016,.0016,4)
  }
  profile([[.068,.061,.062,0x2a282a],[.082,.068,.067,0x3a3939],
    [.11,.075,.074,0x2d3033],[.125,.079,.078,0x3c4046],
    [.154,.073,.073,0x29292c],[.18,.086,.08,0x424340],
    [.235,.078,.08,0x272a2e],[.263,.085,.08,0x383b3e],
    [.282,.095,.094,0x474c50],[.56,.103,.096,0x383b40],
    [1.45,.105,.109,0x262933]],18,'z')
 })
}

// Camera-space head center, shaft direction, strike axis and sliding grip
// distances. A brief check at contact precedes the downward follow-through.
const rest=[.68,-.15,-.90, .888,.181,-.422, .426,-.025,.907, .49,1.046]
const keys=[
 [0,...rest],
 [.11,.78,-.046,-.84, .823,.306,-.48, .47,.02,.878, .472,1.017],
 [.21,.77,.154,-.85, .717,.504,-.47, .55,.038,.812, .43,.97],
 [.283,.58,.176,-.99, .571,.726,-.38, .542,.054,.817, .475,.951],
 [contact,.042,.037,-1.188, .21,.94,-.27, .25,.22,.946, .587,.854],
 [.418,.004,.004,-1.17, .18,.95,-.26, .19,.22,.94, .601,.849],
 [.53,-.123,-.092,-1.073, .116,.85,-.494, -.056,.49,.861, .626,.853],
 [.624,-.096,-.112,-1.023, .117,.804,-.55, -.076,.554,.811, .609,.865],
 [.793,.338,-.131,-.998, .557,.558,-.595, .326,.541,.766, .55,1.014],
 [1,...rest]
]
function interpolate(t,out){
 let j=1
 while(j<keys.length-1&&keys[j][0]<t)j++
 const a=keys[Math.max(0,j-2)],b=keys[j-1],c=keys[j],d=keys[Math.min(j+1,keys.length-1)]
 const h=c[0]-b[0],k=(t-b[0])/h,f=k*k*(3-2*k)
 for(let i=1;i<b.length;i++){
  const arrive=j===1?0:(c[i]-a[i])/(c[0]-a[0])*(b[0]===contact?.18:1)
  const leave=j===keys.length-1?0:(d[i]-b[i])/(d[0]-b[0])*(c[0]===contact?.18:1)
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
  const free=Math.min(1,Math.abs(t-contact)*7)
  const narrow=Math.max(0,1.76-aspect)
  const head=hammer.position.set(
   p[1]*(1-.51*narrow*free)+free*bob,
   p[2]+free*(sway-swap*.58-.095*narrow),
   p[3]-narrow*.29
  )
  y.fromArray(p,4)
  y.y+=free*(bob*.71+sway*.94)
  y.normalize()
  x.fromArray(p,7)
  z.crossVectors(x,y).normalize();x.crossVectors(y,z)
  hammer.quaternion.setFromRotationMatrix(basis.makeBasis(x,y,z))
  for(const {s:side,hand,arm} of arms){
   hand.position.copy(head).addScaledVector(y,-p[side===1?10:11])
   elbow.set(side*(.36+.104*aspect),-.639,-.27)
   x.set(.31,-.96,.19)
   z.crossVectors(x,y).normalize()
   x.crossVectors(y,z).normalize()
   hand.quaternion.setFromRotationMatrix(basis.makeBasis(x,y,z))
   wrist.copy(hand.position).addScaledVector(x,.072).addScaledVector(z,-side*.006)
   delta.subVectors(elbow,wrist).normalize()
   arm.position.copy(wrist)
   arm.quaternion.setFromUnitVectors(out,delta)
  }
 }
 return group
}
