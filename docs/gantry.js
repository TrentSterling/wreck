// The hoist sits on the cantilever, clear of the adjacent hall's roof.
// Every bracket rides its own carrier. Only the four rail shoes touch ground.
export function gantry(add,link){
 const orange=0xff7119,sun=0xff9630,oxide=0xb54014,dark=0x303944,steel=0x54606a,
  black=0x19222c,yellow=0xffbf26,cream=0xffebbb,glass=0x386881,Z=1.05
 function piece(parent,x,y,z,w,h,d,col=orange,role='trim',rz=0,rx=0,mat='metal',shape){
  const id=add(x,y,z,w,h,d,mat,col,role,rz,rx,shape)
  if(parent!=null)link(parent,id)
  return id
 }
 const span=(a,b,...args)=>{
  const i=piece(a,...args)
  if(b!=null)link(i,b)
  return i
 }
 // In-plane beams with a constant cross section and load-bearing end joints.
 const xy=(a,b,x0,y0,x1,y1,z,h,d,col,role='frame',shape)=>
  span(a,b,(x0+x1)/2,(y0+y1)/2,z,Math.hypot(x1-x0,y1-y0),h,d,col,role,Math.atan2(y1-y0,x1-x0),0,'metal',shape)
 const zy=(a,b,z0,y0,z1,y1,x,w,d,col,role='frame')=>
  span(a,b,x,(y0+y1)/2,(z0+z1)/2,w,Math.hypot(z1-z0,y1-y0),d,col,role,0,Math.atan2(z1-z0,y1-y0))
 const supports=[],columns=[]
 for(const x of [-4,4]){
  const shoes=[],legs=[]
  for(const side of [-1,1]){
   const z=Z+side*3.15
   const pad=piece(null,x,.13,z,1.31,.26,1.74,0x9f9a8d,'foundation',0,0,'concrete')
   const shoe=piece(pad,x,.455,z,.94,.386,1.39,dark,'frame')
   shoes.push(shoe)
   for(const s of [-1,1]){
    const wheel=piece(shoe,x+s*.51,.48,z,.098,.365,.38,steel,'trim',0,.78)
    piece(wheel,x+s*.59,.48,z,.065,.218,.225,black)
   }
   const base=piece(shoe,x,.862,z,.815,.43,1.094,orange,'frame')
   for(let j=-1;j<=1;j++)piece(base,x+j*.24,.86,z+side*.558,.134,.399,.04,black,'trim',-.42)
   const leg=zy(base,null,z,1.056,Z+side*.8,12.09,x,.594,.63,orange)
   legs.push(leg)
   // Long raised edge stiffeners along both faces of the tapered trestles.
   for(const lip of [-1,1])zy(leg,null,z+lip*.32,1.09,Z+side*.8+lip*.32,12.02,x,.704,.069,lip>0?sun:oxide,'trim')
   if(x<0&&side===1){
    const box=piece(leg,x,1.569,z+.32,.62,.82,.424,dark,'prop')
    const bezel=piece(box,x,1.65,z+.55,.546,.56,.073,yellow)
    piece(bezel,x,1.65,z+.657,.354,.355,.168,0xee2716,'trim',0,0,'paint','switch')
    for(let j=0;j<2;j++)piece(box,x-.145+j*.29,1.30,z+.539,.215,.067,.039,j?0xc7ff94:cream)
   }
  }
  span(shoes[0],shoes[1],x,.556,Z,.56,.29,5.02,oxide,'frame')
  const cap=span(legs[0],legs[1],x,12.15,Z,.942,.399,2.86,oxide,'frame')
  supports.push(cap);columns.push(legs)
  const lower=span(legs[0],legs[1],x,4.225,Z,.455,.25,4.97,orange,'frame')
  const upper=span(legs[0],legs[1],x,8.44,Z,.457,.252,3.22,sun,'frame')
  for(const side of [-1,1]){
   zy(lower,upper,Z+side*2.49,4.25,Z,8.34,x,.307+side*.006,.223,orange)
   zy(upper,cap,Z+side*1.603,8.51,Z,11.99,x,.31+side*.006,.207,orange)
   // Axle castings with a dark thrust plate and a bright lock nut.
   const y=12.088,z=Z+side*1.5
   const pivot=piece(cap,x,y,z,.744,.737,.22,sun,'trim',.785)
   const thrust=piece(pivot,x,y,z+side*.143,.528,.52,.126,dark)
   piece(thrust,x,y,z+side*.245,.267,.256,.107,cream,'trim',.785)
  }
 }
 // Access ladder leans with the right front leg.
 const lean=-2.35/11.034
 const ladderZ=y=>Z+3.505+lean*(y-1.056)
 const rails=[-.271,.271].map(dx=>zy(columns[1][1],null,ladderZ(1.08),1.08,ladderZ(11.91),11.91,4+dx,.07,.063,dark,'trim'))
 for(let i=0;i<25;i++){
  const y=1.32+i*.432
  span(...rails,4,y,ladderZ(y)+.027,.514,.049,.053,i%5?steel:yellow)
 }
 // Warren girders have independent front and rear load paths. The short
 // welded cassettes let overhanging sections peel away under their own load.
 const girders=[],top=[],end=-5.84,pitch=1.94,count=10
 for(let i=0;i<count;i++){
  const a=end+i*pitch,x=a+pitch/2
  const low=[],high=[]
  for(const k of [0,1]){
   const s=k?1:-1,z=Z+s*.782
   const anchor=i===0?supports[0]:i===5?supports[1]:null
   const l=piece(anchor,x,12.55,z,pitch-.004,.407,.346,orange,'frame')
   const u=piece(null,x,14.157,z,pitch-.005,.299,.281,sun,'frame')
   low.push(l);high.push(u)
   if(i){link(l,girders[i-1][k]);link(u,top[i-1][k])}
   const y0=i%2?14.05:12.704,y1=i%2?12.704:14.05
   xy(l,u,a+.055,y0,a+pitch-.055,y1,z,.18,.193,k?sun:oxide)
   span(l,u,a+.038,13.382,z,.158,1.335,.226,orange,'frame')
   const gusset=piece(l,a+.079,12.592,z+s*.196,.282,.284,.067,oxide,'trim',.785)
   if(k)piece(gusset,a+.079,12.592,z+.249,.105,.106,.047,cream,'trim',.785)
  }
  girders.push(low);top.push(high)
  span(...low,x,12.531,Z,.274,.306,1.262,steel,'frame')
  span(...high,x,14.163,Z,.169,.187,1.336,orange,'frame')
  // Open maintenance catwalk with a yellow handrail and kick plate.
  const deck=piece(high[1],x,14.328,Z+1.008,pitch-.009,.101,.671,dark)
  const rail=piece(deck,a+.065,14.79,Z+1.289,.057,.84,.061,yellow)
  for(const dy of [0,.4])piece(rail,x,14.79+dy,Z+1.303,pitch-.011,.052,.071,yellow)
 }
 const tip=end+count*pitch
 for(let k=0;k<2;k++){
  const z=Z+(k?1:-1)*.782
  span(girders.at(-1)[k],top.at(-1)[k],tip-.065,13.38,z,.17,1.317,.23,orange,'frame')
  xy(columns[0][k],girders[2][k],-4,10.26,-1.77,12.42,z,.308,.27,orange)
  xy(columns[1][k],girders[6][k],4,10.26,6.22,12.42,z,.309,.271,orange)
 }
 // Winch house and stacked ballast at the short end.
 const rack=span(...girders[0],-5.05,12.017,Z,1.748,.747,1.841,orange,'frame')
 let ballast=rack
 for(let i=0;i<4;i++)ballast=piece(ballast,-5.05,11.51-i*.254,Z,1.677,.238,1.657,i%2?steel:dark)
 for(let i=-2;i<3;i++)piece(rack,-5.05+i*.27,11.97,Z+.95,.154,.51,.069,black,'trim',-.395)
 // King's post and multiple tension stays define the silhouette above the deck.
 const peak=piece(null,3.80,17.085,Z,.59,.488,1.935,orange,'frame')
 for(const k of [0,1]){
  const z=Z+(k?1:-1)*.782
  xy(top[4][k],peak,2.46,14.236,3.77,17.102,z,.253,.242,orange)
  xy(top[5][k],peak,5.06,14.236,3.83,17.102,z,.243,.247,orange)
  xy(peak,top[0][k],3.66,17.21,-5.47,14.209,z,.067,.07,black)
  xy(peak,top[9][k],3.92,17.20,13.13,14.216,z,.069,.074,black)
  xy(peak,top[8][k],3.89,17.01,10.77,14.286,z,.061,.063,steel)
 }
 const light=piece(peak,3.8,17.42,Z,.304,.19,.295,dark)
 piece(light,3.8,17.62,Z,.219,.226,.22,0xff3114,'trim',0,0,'paint')
 // Forward-glazed operator cab, suspended from the trolley track.
 const cab=piece(girders[6][1],7.01,12.2,Z+1.42,1.864,.286,1.909,orange,'frame')
 const shell=piece(cab,7.01,11.093,Z+.597,1.663,1.992,.181,oxide,'frame')
 const sill=piece(shell,7.01,10.14,Z+1.396,1.702,.26,1.577,dark,'frame')
 const panel=piece(sill,7.01,10.46,Z+2.136,1.693,.416,.123,sun)
 for(const s of [-1,1]){
  piece(cab,7.01+s*.774,11.364,Z+1.397,.089,1.35,1.397,glass,'glass',0,0,'glass')
  piece(sill,7.01+s*.791,10.441,Z+1.384,.113,.39,1.358,orange)
  zy(cab,panel,Z+2.142,10.624,Z+2.323,12.069,7.01+s*.77,.112,.101,sun,'trim')
  piece(cab,7.01+s*.367,11.366,Z+2.231,.682,1.416,.058,glass,'glass',0,.125,'glass')
  piece(cab,7.01+s*.61,12.101,Z+2.421,.291,.125,.092,cream)
 }
 zy(cab,panel,Z+2.149,10.638,Z+2.327,12.058,7.01,.078,.089,dark,'trim')
 piece(cab,7.01,12.316,Z+1.938,2.006,.1,1.129,sun)
 // Twin falls, sheave, lifting hook and load. The eye underneath the hook
 // is the only structural connection between the ball and its suspension.
 const x=12.35
 const trolley=span(...girders[9],x,12.218,Z,1.715,.33,2.11,dark,'frame')
 const hookZ=Z+2.27,stays=[]
 for(const side of [-1,1]){
  const a=piece(trolley,x+side*.55,12.22,Z+1.99,.23,.31,1.88,orange,'frame')
  stays.push(a)
  zy(trolley,a,Z+.69,12.118,Z+1.75,12.082,x+side*.55,.114,.126,oxide,'trim')
 }
 const head=span(...stays,x,11.969,hookZ,1.325,.215,.925,yellow,'frame')
 const block=piece(null,x,11.387,hookZ,.732,.421,.463,yellow,'frame')
 for(const s of [-1,1]){
  xy(head,block,x+s*.448,11.924,x+s*.214,11.544,hookZ,.077,.079,black,'frame','cable')
  piece(stays[s>0?1:0],x+s*.584,12.387,hookZ+.655,.283,.284,.124,steel,'trim',.785)
  piece(block,x+s*.181,11.387,hookZ+.251,.13,.388,.051,black,'trim',-.41)
 }
 const stem=piece(block,x+.074,11.055,hookZ,.14,.28,.148,dark,'frame')
 const hook=piece(stem,x+.012,10.91,hookZ,.322,.126,.136,steel,'frame',.14)
 piece(hook,x-.132,10.98,hookZ,.093,.184,.117,steel,'trim',-.32)
 const eye=piece(hook,x,10.799,hookZ,.231,.197,.217,dark,'frame',0,0,'metal','cable')
 piece(eye,x,9.88,hookZ,1.72,1.72,1.72,0x3f4953,'frame',0,0,'metal','ball')
}
