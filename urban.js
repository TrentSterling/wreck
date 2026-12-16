// Street-facing coordinates. Each deck cassette carries the next storey's
// columns. A facade bay, its glazing and any signage follow their own frame.
const palettes=[
 // brick     lintel    highlight   dark      glazing
 [0xaf563c,0xffebc4,0xc63731,0x293745,0x628caf],
 [0xcc974e,0xfff2d6,0x0e9c89,0x223c43,0x559598],
 [0x795252,0xffe2b2,0xf0912c,0x2e2b35,0x526884],
 [0xd06a48,0xe6eef0,0x285aa9,0x223448,0x4c86ad],
 [0xb4a78d,0xffeed1,0xf35844,0x233535,0x459696],
 [0x896451,0xf4ddbe,0x68ae44,0x464045,0x7c91a7]
]
const fronts=['CAFE','DELI','OPEN','FOOD','BANK','BAR','MART','BIKE','POST','PIZZA']
// Neon-style strokes. Each is a separate, pullable part of its sign.
const strokes={
 A:'04 10 24,02 22',B:'04 00 20 22 02,22 24 04',C:'20 00 04 24',
 D:'04 00 10 21 23 14 04',E:'20 00 04 24,02 22',F:'20 00 04,02 22',
 I:'00 20,10 14,04 24',K:'00 04,20 02 24',L:'00 04 24',M:'04 00 12 20 24',
 N:'04 00 24 20',O:'00 20 24 04 00',P:'04 00 20 22 02',R:'04 00 20 22 02,12 24',
 S:'20 00 02 22 24 04',T:'00 20,10 14',Z:'00 20 04 24'
}
export function buildUrban(kind,seed,add,link){
 const tower=kind==='tower',shop=kind==='shop',loft=kind==='warehouse',apt=kind==='apartment'
 let state=(Math.imul(seed,2654435761)^0x858d47)>>>0
 const rand=n=>Math.floor(((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)*n)
 const [brick,ivory,accent,iron,glaze]=palettes[rand(palettes.length)]
 const floors=tower?5+rand(6):apt?2+rand(3):1
 const rise=tower?3.22:apt?3.04:loft?5.46:4.18
 const trim=tower?[0x233750,0x3a5764,0x47677a,0xe8ece5][rand(4)]:ivory
 const masonry=loft?0x9c4b32:brick
 const pane=tower?[0x236694,0x379b98,0x457b98,0x537296,0x497482][rand(5)]:glaze
 const W=5.1,D=4.8,X=W*2/3,span=.32,foot=.21
 const top=foot+floors*rise,roof=0x434751,wall=0xd3cebe
 const attach=(s,...args)=>{const i=add(...args);if(s!=null)link(s,i);return i}
 function sign(s,word,x,y,z,width,height){
  const back=attach(s,x,y,z,width,height,.16,'paint',accent,'trim')
  for(const side of [-1,1])attach(back,x,y+side*(height*.5-.047),z+.109,width-.036,.069,.066,'paint',ivory,'trim')
  const unit=Math.min(height/6.25,width/(word.length*3.45))
  let k=0
  for(let i=0;i<word.length;i++){
   const cx=x+(i-(word.length-1)/2)*3.46*unit
   for(const path of strokes[word[i]].split(',')){
    const coords=path.split(' ')
    for(let j=1;j<coords.length;j++){
     const [ax,ay]=coords[j-1].split('').map(Number),[bx,by]=coords[j].split('').map(Number)
     const angle=Math.atan2(ay-by,bx-ax)
     attach(back,cx+(ax+bx-2)*unit*.5,y+(4-ay-by)*unit*.5,z+.109+(k++%7)*.004,
      unit*(Math.hypot(bx-ax,by-ay)+.22),unit*(.41+.018*(k%5)),.067,'paint',0xfff7d6,'trim',angle)
    }
   }
  }
 }
 // Three by two bays. Slabs meet only at edges. The upper floor's east
 // bay has an open stairwell with landings at alternating ends.
 const index=(x,z)=>(z<0?0:3)+Math.max(0,Math.min(2,Math.floor((x+W)/X)))
 let slabs=[],stairSupports=[],posts=[],lastBeam,ledges=[]
 const floorAt=(x,z)=>slabs[index(x,z)]
 const px=i=>-W+i*X,pz=i=>(i-1)*D
 const stair=2.54
 function floor(level){
  const base=level===0, y=foot+level*rise, isRoof=level===floors
  const role=base?'foundation':isRoof?'roof':'floor'
  const color=base?0xc5bbae:isRoof?roof:apt?0xac7441:0xd1d2c6
  slabs=[];stairSupports=[]
  for(let j=0;j<2;j++)for(let i=0;i<3;i++){
   const x=(i-1)*X,z=(j*2-1)*D*.5
   const spanX=X+(i!==1?.18:0),ox=x+(i-1)*.09
   const cut=!base&&i===2&&!isRoof,sz=D+.18-(cut?stair:0)
   const oz=z+(j*2-1)*(.09+(cut?stair*.5:0))
   const panel=add(ox,y-foot/2,oz,spanX-.006,foot,sz-.006,base?'concrete':isRoof?'roof':apt?'wood':'concrete',color,role)
   slabs.push(panel)
   if(!base){
    // Separate bearings for the outer frame and interior columns.
    link(panel,ledges[j*3+i])
    if(!cut)link(panel,posts[4+i+(i===2?1:0)])
   }
   if(cut){
    const strip=attach(panel,1.83,y-foot/2,(j-.5)*stair,.25,foot,stair-.009,'wood',color,role)
    link(strip,posts[6])
    const edge=attach(panel,5.106,y-foot/2,(j-.5)*stair,.335,foot,stair-.009,'wood',color,role)
    link(edge,posts[7]);if(j===1)stairSupports=[strip,edge]
   }
  }
 }
 floor(0)
 const foundation=slabs
 for(let level=0;level<floors;level++){
  const y=foot+level*rise,h=rise-foot,door=level===0,beam=.28
  posts=[];ledges=[]
  for(let j=0;j<3;j++)for(let i=0;i<4;i++){
   const x=px(i),z=pz(j),edge=j!==1
   // No isolated pier in the middle of an industrial hall.
   const material=tower||loft?'metal':edge?'brick':'wood'
   const color=tower?trim:loft?iron:edge?masonry:0x9d683f
   const high=edge?h-beam:h
   const p=attach(j===1&&i>=2&&level?stairSupports[i-2]:floorAt(x,z),x,y+high*.5,z,span,high,span,material,color,'frame')
   posts.push(p)
  }
  for(let side=0;side<4;side++){
   const lateral=side>1,front=side===1,signum=side%2?1:-1
   const length=lateral?D:X,distance=lateral?W:D
   for(let bay=0;bay<(lateral?2:3);bay++){
    const u=lateral?(bay-.5)*D:(bay-1)*X,width=length-span-.008
    const post=lateral?bay*4+(side===2?0:3):bay+side*8
    const support=posts[post],other=posts[post+(lateral?4:1)]
    const panel=(s,across,up,out,w,a,b,mat,col,role='trim')=>{
     const v=signum*(distance+out)
     return lateral?attach(s,v,y+up,across,b,a,w,mat,col,role):attach(s,across,y+up,v,w,a,b,mat,col,role)
    }
    const entry=door&&front&&bay===1,short=door&&!lateral&&side===0&&bay===1
    let lintel
    if(!lateral){
     const start=bay===0?-.157:0,end=bay===2?.157:0
     lintel=panel(support,u+(start+end)*.5,h-beam*.5,0,length+end-start-.006,beam,.331,tower||loft?'metal':'concrete',tower?trim:loft?iron:ivory,'frame')
     link(lintel,other);ledges.push(lintel)
     if(front&&bay===1)lastBeam=lintel
    }else{
     lintel=panel(support,u,h-beam*.5,0,width-.016,beam,.286,tower||loft?'metal':'concrete',tower?trim:loft?iron:ivory,'frame')
     link(lintel,other)
    }
    const ceiling=h-beam
    if(entry||short){
     const clear=loft?3.5:2.34
     const transom=panel(lintel,u,(clear+ceiling)*.5,0,width,ceiling-clear,.14,loft?'metal':'glass',loft?accent:pane,'skin')
     panel(transom,u,clear+.058,.093,width-.014,.093,.076,'metal',iron)
     if(!loft)for(const end of [-1,1]){
      const jamb=panel(transom,end*1.158,clear*.5,.021,.112,clear,.192,'metal',iron)
      panel(jamb,end*1.374,clear*.5,-.015,.316,clear-.012,.07,'glass',glaze,'glass')
     }
     if(front&&!shop&&!loft){
      const shade=panel(transom,u,2.585,.751,3.74,.146,1.378,'metal',accent)
      panel(shade,u,2.548,1.453,3.757,.172,.068,'paint',ivory)
     }
     continue
    }
    const shopwall=shop&&(!front&&(lateral||bay===0)),factory=loft&&(!front||bay===2)
    const low=factory?2.66:loft?1.84:shopwall?1.42:shop?.41:tower?.31:.84
    const c=panel(support,u,low*.5,0,width,low,.226,tower?'metal':'brick',tower?trim:masonry,'skin')
    if(!tower){
     link(c,other)
     link(c,lateral?floorAt(signum*distance,u):floorAt(u,signum*distance))
    }
    const gl=panel(c,u,(low+ceiling)*.5,-.023,width,ceiling-low,.06,'glass',pane,'glass')
    if(!tower||front)panel(gl,u,(low+ceiling)*.5,.031,.072,ceiling-low-.018,.068,'metal',iron)
    if(!tower)panel(c,u,low-.048,.151,width-.004,.105,.133,'concrete',ivory)
    if(apt&&!lateral||shop||loft){
     panel(gl,u,ceiling-(ceiling-low)*.34,.101,width-.016,.086,.09,'metal',iron)
    }
    if(loft||shop){
     for(const offset of [-1,1])panel(gl,u+offset*width*.275,(low+ceiling)*.5,.036,.066,ceiling-low-.012,.065,'metal',iron)
    }
    if(apt&&front&&level>0&&bay!==1){
     const slab=panel(c,u,.039,.786,width+.04,.15,1.346,'concrete',ivory)
     const rail=panel(slab,u,.593,1.409,width,.949,.067,'metal',iron)
     panel(rail,u,1.1,1.409,width+.04,.086,.086,'paint',accent)
     for(const e of [-1,1])panel(slab,u+e*(width-.106)*.5,.574,.731,.079,.91,1.24,'glass',glaze)
    }
    if(tower&&front){
     // Sun fins project past alternate window bays.
     panel(support,u-length*.5,(h-beam)*.5,.319,.126,h-beam-.018,.317,'metal',bay===1?accent:ivory)
    }
   }
  }
  if(level+1<floors){
   const slope=(level%2===0?1:-1)*Math.atan2(rise,stair*2)
   const stairX=level%2===0?2.694:4.198
   const path=attach(floorAt(stairX,Math.sign(slope)*3),stairX,y+rise*.5-.068,0,1.372,.127,Math.hypot(rise,stair*2)+.14,'wood',0xb88751,'floor',0,slope)
   for(const i of [-1,1])attach(path,stairX+i*.699,y+rise*.5+.031,0,.072,.24,Math.hypot(rise,stair*2)-.16,'metal',iron,'trim',0,slope)
  }
  if(!loft&&!shop){
   // Apartment kitchen, desks and a low divider leave both landings open.
   const partition=attach(floorAt(-3.5,-2.1),-3.47,y+1.315,-1.87,2.924,2.63,.093,'plaster',level%2?ivory:wall,'skin')
   const counter=attach(floorAt(-3.7,-2.5),-3.52,y+.445,-2.312,2.59,.89,.755,'wood',0x92603f,'prop')
   attach(counter,-3.52,y+.941,-2.312,2.745,.102,.798,'paint',ivory,'trim')
   if(apt){
    const seat=attach(floorAt(-3,2.4),-3.26,y+.222,2.87,2.68,.445,.923,'fabric',accent,'prop')
    attach(seat,-3.26,y+.71,3.173,2.653,.532,.27,'fabric',accent,'prop')
    for(const s of [-1,1])attach(seat,-3.26+s*1.19,y+.601,2.721,.31,.312,.611,'fabric',accent,'prop')
    attach(partition,-3.47,y+1.49,-1.8,1.54,.868,.057,'paint',iron,'trim')
    attach(floorAt(-3,1.5),-3.26,y+.20,1.62,1.418,.398,.622,'wood',0xa57949,'prop')
   }
  }
  if(!loft)floor(level+1)
 }
 if(loft){
  // Three trusses carry separate roof courses. Cut one bearing and its
  // share of the roof can peel away independently of the next bay.
  const pitch=.308+rand(4)*.055,theta=Math.atan(pitch),k=Math.hypot(1,pitch)
  const y=top-foot,rafters=[]
  for(let j=0;j<3;j++){
   const z=pz(j),bear=j===1?posts[4]:ledges[j===0?0:3]
   const tie=attach(bear,0,y+.107,z,10.458,.214,.252,'metal',iron,'roof')
   link(tie,j===1?posts[7]:ledges[j===0?2:5])
   const peak=attach(tie,0,y+.214+2.55*pitch,z,.155,5.10*pitch,.21,'metal',accent,'roof')
   rafters[j]=[]
   for(let s=0;s<2;s++){
    const side=s===0?-1:1
    const r=attach(tie,side*2.57,y+.279+2.53*pitch,z,5.124*k,.172,.18+s*.008,'metal',iron,'roof',-side*theta)
    link(r,peak);rafters[j][s]=r
    for(let i=0;i<4;i++){
     const x=.68+i*1.25,h=(5.1-x-.606)*pitch-.117
     if(h>.06)attach(tie,x*side,y+.221+h/2,z,1.22,h,.096,'glass',pane,'glass')
    }
   }
  }
  const purlins=[]
  for(let s=0;s<2;s++){
   purlins[s]=[]
   for(let j=0;j<2;j++){
    const p=attach(rafters[j][s],(s===0?-1:1)*2.7,y+.361+2.4*pitch,(j-.5)*D,.127,.147,D-.041,'metal',iron,'roof')
    link(p,rafters[j+1][s]);purlins[s].push(p)
   }
  }
  for(let s=0;s<2;s++)for(let j=0;j<6;j++){
   const z=(j-2.5)*1.74,side=s===0?-1:1
   const panel=attach(purlins[s][j<3?0:1],side*2.761,y+.449+2.339*pitch,z,5.512*k,.141,1.733-s*.008,'roof',roof,'skin',-side*theta)
   for(const e of [-1,1])attach(panel,side*2.792,y+.541+2.308*pitch,z+.717*e,5.519*k,.081,.065,'metal',iron,'trim',-side*theta)
  }
  for(let i=0;i<2;i++){
   const x=3.36+i*1.09,h=3.52-i*1.14
   let p=attach(rafters[0][1],x,y+.451+(5.1-x)*pitch+h*.5,-4.71,.706,h,.718,'brick',masonry,'trim')
   attach(p,x,y+.531+(5.1-x)*pitch+h,-4.71,.82,.16,.834,'metal',iron,'trim')
  }
  sign(lastBeam,'POST',0,y-.23,5.044,4.38,.982)
  for(let j=0;j<3;j++)for(let i=0;i<4;i++){
   const x=(j===2?1:-1)*(2.32+i*.648),z=-3.78+1.71*j
   let prev=floorAt(x,z),count=1+rand(4)
   for(let t=0;t<count;t++){
    const box=attach(prev,x,foot+.32+t*.644,z,.642,.64,1.101,'wood',0xe1a964,'prop')
    attach(box,x,foot+.32+t*.644,z+.574,.111,.618,.057,'metal',iron,'trim')
    prev=box
   }
  }
 }else{
  for(let si=0;si<2;si++){
   const side=si*2-1
   for(let bay=0;bay<3;bay++){
    const x=(bay-1)*X
    const lip=attach(slabs[si*3+bay],x,top+.16,side*4.81,X-.007,.32,.316,tower?'metal':'brick',tower?trim:masonry,'skin')
    attach(lip,x,top+.386,side*4.81,X-.012,.132,.47,'concrete',ivory,'trim')
   }
   for(let j=0;j<2;j++)attach(slabs[si*2+j*3],side*5.03,top+.168,(j-.5)*D,.273,.336,D-.354,'concrete',ivory,'trim')
  }
  const machine=attach(slabs[0],-3.374,top+.458,-2.12,2.023,.916,1.745,'metal',0x89979e,'trim')
  attach(machine,-3.374,top+.978,-2.12,2.111,.124,1.879,'metal',iron,'trim')
  for(let i=0;i<5;i++)attach(machine,-3.374,top+.161+i*.149,-1.226,1.628,.057,.062,'metal',iron,'trim')
  if(tower){
   const crown=1.77+rand(5)*.384
   const core=attach(slabs[1],0,top+crown*.5,-.664,3.27,crown,4.18,'concrete',trim,'skin')
   link(core,slabs[4])
   const lid=attach(core,0,top+crown+.14,-.664,3.548,.28,4.446,'metal',accent,'trim')
   for(let s of [-1,1]){
    attach(core,s*1.707,top+crown*.5,-.664,.143,crown-.023,4.079,'metal',iron,'trim')
    const pole=attach(lid,s*.928,top+crown+1.89,-.696,.157,3.237,.167,'metal',iron,'trim')
    if(s===1)attach(pole,s*.928,top+crown+4.76,-.696,.074,2.566,.073,'metal',ivory,'trim')
    attach(pole,s*.928,top+crown+3.618,-.696,.212,.221,.215,'paint',0xff5424,'trim')
   }
   for(let i=0;i<7;i++)attach(core,0,top+.313+i*(crown-.56)/6,1.499,2.746,.074,.164,'metal',ivory,'trim')
  }
  if(shop){
   const word=fronts[rand(fronts.length)]
   sign(slabs[4],word,0,top+.301,5.052,5.79,1.338)
   // Canvas awnings with individually detachable gores and valances.
   for(const side of [-1,1]){
    const rail=attach(ledges[side===-1?3:5],side*X,3.792,5.041,3.844,.329,.198,'metal',iron,'trim')
    for(let i=-4;i<=4;i++){
     const x=side*X+.417*i,color=i%2?accent:ivory
     const canopy=attach(rail,x,3.414,5.705,.414,.078,1.329,'fabric',color,'trim',0,.409)
     attach(canopy,x,3.037,6.319,.411,.222,.058,'fabric',color,'trim')
    }
   }
   const bar=attach(foundation[1],-.675,foot+.521,-2.257,5.782,1.042,1.034,'wood',0xbc7b45,'prop')
   const board=attach(bar,-.675,foot+1.112,-2.257,5.994,.14,1.16,'concrete',ivory,'prop')
   for(let i=0;i<4;i++)attach(board,-2.722+i*.445,foot+1.324,-2.047,.312,.284,.364,'paint',i%2?ivory:accent,'prop')
   attach(board,1.486,foot+1.365,-2.045,.765,.366,.474,'metal',iron,'prop')
   for(const side of [-1,1]){
    const x=side*4.394
    const shelf=attach(foundation[index(x,2)],x,foot+.905,1.535,.802,1.81,3.753,'wood',0xb97742,'prop')
    for(let row=0;row<3;row++){
     const bracket=attach(shelf,x-side*.555,foot+.32+row*.559,1.535,.343,.064,3.678,'wood',0x97643e,'prop')
     for(let n=0;n<7;n++){
      const boxHeight=.21+rand(4)*.042
      attach(bracket,x-side*.556,foot+.352+row*.559+boxHeight*.5,.04+n*.488,.292,boxHeight,.352,'paint',[accent,ivory,0xe3b938,0x55a29f,0xc9443a][rand(5)],'prop')
     }
    }
   }
  }
 }
}
