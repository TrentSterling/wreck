// Foundry 5. Each facade infill, gallery and roof panel lands on the same
// posts and seats that are visible from the shop floor. All dimensions in m.
export function foundry(add,link){
 const concrete=0xeadcc1,porcelain=0xfff4d5,iron=0x293d44,teal=0x19747a,blue=0x234e5b
 const gold=0xffb921,orange=0xed6028,rust=0xa95338,glass=0x60949e,ash=0xa69e90
 const X=[-6.25,-2.15,2.15,6.25],Z=[-6.5,-2.9,.7,4.3],signs=[-1,1]
 const put=(parent,x,y,z,w,h,d,m,c,role='trim',rz=0,rx=0)=>{
  const id=add(x,y,z,w,h,d,m,c,role,rz,rx)
  if(parent!=null)link(parent,id)
  return id
 }
 const metal=(parent,x,y,z,w,h,d,c,role,rz,rx)=>put(parent,x,y,z,w,h,d,'metal',c,role,rz,rx)
 const bind=(i,b)=>{link(i,b);return i}
 const floor=[],posts=[],caps=[],ties=[]
 const base=(x,z)=>floor[(x<-2.15?0:x>2.15?2:1)+3*(z<-2.9?0:z>.7?2:1)]
 for(let j=0;j<3;j++)for(let i=0;i<3;i++){
  const l=X[i]-(i===0?.25:0),r=X[i+1]+(i===2?.25:0)
  const b=Z[j]-(j===0?.25:0),f=Z[j+1]+(j===2?.25:0)
  floor.push(add((l+r)/2,.09,(b+f)/2,r-l-.005,.18,f-b-.005,'concrete',(i+j)%2?0xb2aca0:0xbeb8ac,'foundation'))
 }
 // Front bollard guards and diagonal hazard plates.
 function hazard(parent,x,z,side){
  const panel=metal(parent,x,.89,z,.401,1.024,.047,iron)
  for(let j=0;j<4;j++)put(panel,x,.521+j*.244,z+.032,.404,.113,.021,'paint',gold,'trim',side*.49)
 }
 for(const z of Z){
  const row=[]
  posts.push(row)
  for(const x of X){
   const front=z===4.3,inner=Math.abs(x)<3&&z<4.3&&z>-6.5
   const span=inner?.265:.436
   const anchor=base(x,z)
   const foot=put(anchor,x,.322,z,span+.082,.284,span+.082,'concrete',ash,'frame')
   const post=put(foot,x,3.283,z,span,5.638,span,inner?'metal':'concrete',inner?teal:concrete,'frame')
   row.push(post)
   put(post,x,5.92,z,span+.101,.316,span+.114,'concrete',concrete)
   if(front)hazard(post,x,z+.284,Math.sign(x))
   if(inner){
    for(const s of signs)metal(post,x,3.281,z+s*.15,.34,5.61,.031,blue)
    hazard(post,x,z+.193,Math.sign(x))
   }
   if(!inner&&Math.abs(x)>6){
    const side=Math.sign(x)
    metal(post,x+side*.244,2.66,z,.049,4.233,.187,teal)
   }
  }
 }
 // Portal beams, toothed steel lattice and longitudinal bearing ledgers.
 for(let j=0;j<4;j++){
  caps[j]=[];ties[j]=[]
  for(let i=0;i<3;i++){
   const span=X[i+1]-X[i],x=(X[i+1]+X[i])/2,z=Z[j]
   const h=bind(put(posts[j][i],x,6.297,z,span-.006,.39,.444,'concrete',concrete,'frame'),posts[j][i+1])
   const bottom=metal(h,x,6.551,z,span-.012,.116,.23,blue,'roof')
   ties[j][i]=bottom
   const upper=metal(null,x,7.354,z,span-.014,.126,.194,teal,'roof')
   for(let k=0;k<5;k++){
    const a=metal(bottom,x+(k-2)*span/5,6.953,z,Math.hypot(span/5,.702),.089,.109+.008*(k%2),teal,'roof',(k%2?-1:1)*Math.atan2(.702,span/5))
    link(a,upper)
   }
   caps[j][i]=upper
   if(j===0||j===3){
    const out=j===0?-1:1
    const fascia=metal(h,x,6.944,z+.239*out,span-.008,.894,.142,teal,'skin')
    metal(fascia,x,6.583,z+.322*out,span-.012,.082,.033,gold)
    for(let b=0;b<9;b++)metal(fascia,x+(b-4)*span/9,7.015,z+.332*out,.051,.604,.046,blue)
    metal(h,x,6.27,z+.245*out,span-.016,.071,.041,blue)
    const returnLip=metal(upper,x,7.517,z+.206*out,span-.006,.198,.412,blue)
    metal(returnLip,x,7.655,z+.266*out,span-.013,.077,.369,teal)
   }
  }
 }
 // Roof cassettes and translucent daylight strips. Keep the west side
 // solid to catch heavy impacts from the adjacent construction crane.
 for(let j=0;j<3;j++)for(let i=0;i<3;i++){
  const z=Z[j]+1.8,x=(X[i]+X[i+1])/2,w=X[i+1]-X[i]
  if(!i||i===2){
   const side=i===0?-1:1,k=i===0?0:3
   const beam=bind(metal(posts[j][k],X[k],6.27,z,.358,.31,3.148,teal,'frame'),posts[j+1][k])
   const fascia=metal(beam,side*6.25,6.929,z,.179,1.002,3.243,teal,'skin')
   metal(fascia,side*6.371,6.573,z,.068,.087,3.252,gold)
  }
  const purlins=[]
  for(const side of signs){
   purlins.push(bind(metal(caps[j][i],x+side*w*.33,7.476,z,.137,.117,3.596,iron,'roof'),caps[j+1][i]))
  }
  for(let k=0;k<3;k++){
   const sky=i===1&&k===1
   const outer=i===0&&k===0?-1:i===2&&k===2?1:0
   const px=x+(k-1)*w/3+outer*.185,span=w/3+Math.abs(outer)*.37
   const panel=put(purlins[k===2?1:0],px,7.603,z,span-.007,.136,3.592,sky?'glass':'metal',sky?0x9bcfda:0x486369,sky?'glass':'roof')
   if(k===1)link(panel,purlins[1])
   for(const s of signs)metal(panel,px+s*(span*.5-.063),7.704,z,.045,.069,3.574,sky?iron:0x60808a)
  }
 }
 // Local wall coordinates keep glass, returns and jambs aligned at corners.
 function bay(j,i,lateral=false){
  const front=!lateral&&j===3,sgn=j?1:-1,u=lateral?Z[i]+1.8:(X[i]+X[i+1])/2
  const width=(lateral?3.6:X[i+1]-X[i])-.448,v=lateral?X[j]:Z[j]
  const left=lateral?posts[i][j]:posts[j][i],right=lateral?posts[i+1][j]:posts[j][i+1]
  const place=(p,du,y,t,w,h,d,m,c,r='trim')=>lateral
   ?put(p,v+sgn*t,y,u+du,d,h,w,m,c,r)
   :put(p,u+du,y,v+sgn*t,w,h,d,m,c,r)
  const band=bind(place(left,0,3.637,0,width,.357,.323,'concrete',concrete,'frame'),right)
  place(band,0,3.664,.203,width-.015,.213,.079,'metal',teal)
  function wallLights(parent,bottom,top,columns,rows){
   const h=(top-bottom)/rows,w=width/columns
   for(let k=0;k<=columns;k++){
    const du=(k-columns*.5)*w
    const jamb=place(parent,du,(bottom+top)/2,.025,.055,top-bottom-.006,.145,'metal',iron)
    if(k===columns)continue
    for(let row=0;row<rows;row++){
     const c=du+w/2
     place(jamb,c,bottom+(row+.5)*h,-.015,w-.057,h-.058,.043,'glass',row%2?0x75a4ad:glass,'glass')
     place(jamb,c,bottom+row*h+.0004,.019,w-.063,.055,.108,'metal',blue)
    }
   }
  }
  if(front&&i===1){
   const head=place(band,0,3.945,.12,width-.006,.25,.398,'metal',blue,'skin')
   for(const s of signs){
    place(head,s*(width*.5-.053),1.82,.077,.1,3.268,.207,'metal',iron)
    place(band,s*1.436,3.277,.357,.696,.159,.264,'metal',iron)
   }
   const awning=place(head,0,3.969,.684,4.2,.113,.916,'metal',teal,'skin')
   place(awning,0,3.933,1.152,4.256,.168,.069,'paint',gold)
   for(let k=-1;k<=1;k++)place(awning,k*1.38,3.872,.737,1.194,.067,.139,'paint',porcelain)
   // An oversize enamel 05 marker has separate removable strokes.
   const back=place(head,0,5.05,.095,width,1.954,.253,'metal',blue,'skin')
   for(const s of signs){
    place(back,s*1.809,5.052,.253,.101,1.843,.071,'paint',gold)
    for(let n=0;n<4;n++)place(back,s*(1.21+n*.153),5.052,.254,.066,1.287,.067,'metal',teal)
   }
   for(const k of [0,1]){
    const cx=k?.515:-.515
    const stroke=(x,y,w,h)=>place(back,cx+x,5.052+y,.279,w,h,.108,'paint',k?gold:porcelain)
    for(const s of signs)stroke(0,s*.66,.803,.166)
    if(k){
     stroke(0,0,.803,.153)
     for(const s of signs)stroke(s*.32,-s*.328,.163,.494)
    }else for(const s of signs)stroke(s*.32,0,.163,1.15)
   }
   return
  }
  wallLights(band,3.824,6.096,front?4:3,2)
  if(front&&i===0){
   // Independently mounted shutter slats with a glazed inspection course.
   for(let k=0;k<8;k++){
    const y=.392+k*.408
    if(k===5){
     for(let b=-1;b<=1;b++){
      const pane=place(b<1?left:right,b*width/3,y,.02,width/3-.044,.348,.045,'glass',glass,'glass')
      place(pane,b*width/3,y,.078,.052,.344,.057,'metal',iron)
     }
     continue
    }
    const slat=place(k%2?left:right,0,y,.019,width-.006,.399,.118,'metal',k===0?blue:teal,'skin')
    place(slat,0,y-.152,.098,width-.012,.058,.047,'metal',blue)
    if(k===0)place(slat,0,y+.058,.098,width-.023,.093,.041,'paint',gold)
    if(k===3)place(slat,-.49,y-.018,.133,.431,.071,.11,'metal',iron)
   }
   for(const s of signs)place(s>0?right:left,s*(width*.5-.053),1.812,.162,.111,3.245,.143,'metal',blue)
  }else{
   const high=front?1.011:lateral?1.41:2.062
   const skirt=place(left,0,(.183+high)/2,0,width,high-.183,.116,'brick',rust,'skin')
   // Wall infill sits on the slab and has ties on both jambs.
   link(skirt,right);link(skirt,lateral?base(v,u):base(u,v))
   const sill=place(skirt,0,high+.059,.008,width-.009,.118,.279,'concrete',concrete)
   wallLights(sill,high+.125,3.454,3,front?2:1)
  }
 }
 for(const j of [0,3])for(let i=0;i<3;i++){bay(j,i);bay(j,i,true)}
 // West ramp up to the back gallery. Flush treads share the slope so the
 // player capsule doesn't snag. The lower landing remains open on both sides.
 const slope=Math.atan2(3.30,6.4),run=Math.hypot(3.30,6.4)
 const access=metal(base(-3.75,2.27),-3.75,1.768,-.93,1.48,.109,run,blue,'floor',0,slope)
 for(let k=0;k<19;k++){
  const f=(k+.5)/19
  metal(access,-3.75,.18+3.3*f,2.27-6.4*f,1.466,.019,run/19-.01,k%4===0?gold:ash,'trim',0,slope)
 }
 for(const s of signs){
  const x=-3.75+s*.77
  const stringer=metal(access,x,1.877,-.93,.081,.196,run-.081,blue,'trim',0,slope)
  for(let k=0;k<7;k++)metal(stringer,x,.728+k*.539,2.204-k*1.046,.055,1.014,.053,gold)
  metal(stringer,x,2.833,-.93,.07,.064,run-.063,gold,'trim',0,slope)
 }
 function railing(deck,x,z,width,alongZ=false){
  const section=(du,y,w,h,d,c)=>alongZ?metal(deck,x,y,z+du,d,h,w,c):metal(deck,x+du,y,z,w,h,d,c)
  const foot=section(0,3.571,width,.182,.075,blue)
  deck=null
  const upper=section(0,4.54,width,.074,.068,gold)
  const mid=section(0,4.027,width,.044,.042,gold)
  const n=Math.ceil(width/1.42)
  for(let j=0;j<=n;j++){
   const bar=section((width-.07)*(j/n-.5),4.071,.049,.951,.051,gold)
   link(foot,bar);link(bar,mid);link(bar,upper)
  }
 }
 const decks=[]
 for(let i=0;i<3;i++){
  const left=i===0?-5.986:X[i],right=i===2?5.986:X[i+1],x=(left+right)/2,w=right-left
  const beam=bind(metal(posts[0][i],x,3.206,-6.111,w-.014,.223,.288,teal,'frame'),posts[0][i+1])
  const deck=metal(beam,x,3.403,-5.154,w-.009,.154,2.024,ash,'floor')
  decks.push(deck)
  metal(deck,x,3.283,-4.22,w-.016,.085,.102,blue)
  if(!i){link(access,deck);railing(deck,-5.285,-4.19,1.363);railing(deck,-2.524,-4.19,.662)}
  else if(i===1)railing(deck,0,-4.19,4.214)
  else railing(deck,3.235,-4.19,2.124)
 }
 // East catwalk and electrical cabinets.
 for(let j=0;j<3;j++){
  const start=j===0?-4.134:Z[j],end=j===2?4.023:Z[j+1],z=(start+end)/2
  const beam=bind(metal(posts[j][3],5.883,3.174,Z[j]+1.8,.302,.248,3.342,teal,'frame'),posts[j+1][3])
  const deck=metal(beam,5.168,3.405,z,1.627,.15,end-start-.009,ash,'floor')
  metal(deck,4.467,3.227,z,.135,.205,end-start-.046,iron)
  railing(deck,4.405,z,end-start-.049,true)
  if(j===2)railing(deck,5.205,3.952,1.487)
 }
 for(let i=0;i<5;i++){
  const x=-.74+i*.81
  const cabinet=metal(decks[x<2?1:2],x,4.452,-5.736,.794,1.944,.678,blue,'prop')
  const door=metal(cabinet,x,4.438,-5.379,.749,1.833,.038,teal,'prop')
  metal(door,x,4.918,-5.337,.433,.26,.055,iron)
  for(let j=0;j<3;j++){
   metal(door,x-.128+j*.128,4.908,-5.296,.068,.073,.028,j===i%3?orange:gold)
   metal(door,x,3.847+j*.064,-5.339,.454,.033,.042,blue)
  }
  metal(door,x-.274,4.365,-5.311,.044,.223,.101,porcelain)
 }
 // Traveling bridge hoist. Pulley case, cable runs, hook and rails all
 // detach independently. The empty centre stays clear to drive through.
 for(const s of signs){
  const col=s===1?2:1
  const track=bind(metal(posts[1][col],s*1.961,5.767,-1.1,.195,.231,3.878,gold,'frame'),posts[2][col])
  metal(track,s*1.96,5.637,-1.1,.278,.055,3.921,iron)
 }
 const girder=bind(metal(posts[2][1],0,5.465,.7,4.046,.271,.281,gold,'frame'),posts[2][2])
 for(const s of signs)metal(girder,0,5.467+s*.15,.7,4.095,.051,.316,orange)
 const trolley=metal(girder,.974,5.151,.7,.77,.297,.54,blue,'prop')
 const pulley=metal(null,.974,4.105,.7,.541,.261,.245,orange,'prop')
 for(const s of signs){
  bind(metal(trolley,.974+s*.221,4.618,.7,.033,.776,.032,iron),pulley)
  metal(trolley,.974+s*.232,5.157,.991,.097,.211,.049,gold)
 }
 for(let i=-1;i<=1;i++)put(pulley,.974+i*.141,4.111,.836,.065,.231,.032,'paint',iron,'trim',-.43)
 const hook=metal(pulley,.974,3.881,.7,.079,.211,.087,iron)
 const bend=metal(hook,1.047,3.757,.7,.204,.076,.094,iron)
 metal(bend,1.131,3.844,.7,.052,.141,.083,iron)
 // Warm glass strip-lights on suspended trays.
 for(let j=0;j<3;j++)for(let i=0;i<3;i++){
  const x=(X[i]+X[i+1])/2,z=Z[j]+1.8,y=5.635+(j===1&&i===1?.32:0)
  const tie=bind(metal(ties[j][i],x,6.51,z,.109,.16,3.573,blue,'roof'),ties[j+1][i])
  const rail=metal(null,x,y,z,.351,.107,2.113,iron)
  for(const s of signs){
   bind(metal(rail,x,(6.43+y)/2,z+s*.907,.033,6.43-y,.035,iron),tie)
   put(rail,x+s*.079,y-.077,z,.102,.054,2.021,'paint',0xfffddd)
  }
 }
 // A freestanding rack of spares. Each tote rests on one shelf, and the
 // steel shelves stay up until their uprights are pulled away.
 for(let j=0;j<2;j++){
  const z=-2.391+j*3.172,legs=[]
  for(const s of signs)for(const d of signs){
   const x=4.965+s*.513,at=z+d*1.418
   legs.push(metal(base(x,at),x,1.508,at,.086,2.656,.082,teal,'prop'))
  }
  for(let t=0;t<3;t++){
   const y=.394+t*.837
   const deck=metal(legs[0],4.965,y,z,1.083,.089,2.788,ash,'prop')
   for(const l of legs.slice(1))link(deck,l)
   metal(deck,4.397,y,z,.063,.148,2.78,orange)
   for(let b=0;b<4;b++){
    const h=.36+.061*((t+2*b+j)%4),at=z+(b-1.5)*.666
    const box=put(deck,4.929,y+.045+h*.5,at,.854,h,.611,b%2?'wood':'paint',[0xd1a576,gold,0xa64a30,blue][(b+j+t)%4],'prop')
    metal(box,4.479,y+.052+h*.63,at,.052,.076,.179,iron)
   }
  }
 }
 function crate(parent,x,y,z,size){
  const body=put(parent,x,y+size*.5,z,size,size,size,'wood',0xc18b54,'prop')
  for(const s of signs){
   const trim=size*.5+.022
   put(body,x,y+size*(.5+s*.417),z+trim,size-.01,.099,.044,'wood',0xf3cb87)
   put(body,x+s*(size*.5-.066),y+size*.5,z+trim,.117,size-.243,.041,'wood',0xf3cb87)
   metal(body,x+s*.32*size,y+size+.015,z,.051,.028,size-.021,iron)
  }
  put(body,x,y+size*.5,z+size*.5+.046,size*1.035,.094,.055,'wood',0xe8b472,'trim',.767)
  return body
 }
 crate(base(-5.32,4.39),-5.32,.021,4.984,.807)
 for(const [x,z] of [[-3.26,3.357],[3.079,3.097],[3.278,-1.167],[-1.486,-5.362],[1.148,-5.319],[-5.278,-2.084]]){
  const lower=crate(base(x,z),x,.18,z,1.029)
  if(z<1)crate(lower,x,.18+1.058,z,.826)
 }
 for(let s of signs)for(let j=0;j<3;j++){
  const z=Z[j]+1.8
  put(base(0,z),s*1.62,.192,z,.073,.009,3.54,'paint',gold)
 }
}
