// Materials lab, 174 Sycamore. Independent test beds keep a pierced coupon
// from bringing down its neighbours. The two-storey tower is a single frame.
const ink=0x1d3440,gold=0xffac18,white=0xf8f3e4,teal=0x146869,red=0x8b2637
export function lab(add,link){
 function put(parent,...args){const id=add(...args);link(parent,id);return id}
 function pad(x,z,w,d){return add(x,.08,z,w,.16,d,'concrete',0x878582,'foundation')}
 const posts=[]
 for(const sign of [-1,1]){
  const x=6.43*sign,z=5.85
  const post=put(pad(x,z,.77,.77),x,1.88,z,.36,3.44,.36,'metal',ink,'frame')
  posts.push(post)
  for(let i=0;i<3;i++)put(post,x,.52+i*.34,z+.193,.353,.155,.026,'paint',gold,'trim')
  // Two windows flank the central pair of solid test panels.
  const frame=put(pad(sign*5.46,4.5,1.75,.62),sign*5.46,1.56,4.5,1.68,2.8,.095,'glass',0x9dd7de,'glass')
  put(frame,sign*5.46,2.99,4.5,1.71,.06,.105,'metal',gold,'trim')
 }
 const portal=put(posts[0],0,3.74,5.85,13.34,.28,.49,'metal',ink,'frame')
 link(posts[1],portal)
 put(portal,0,3.692,6.11,13.18,.079,.03,'paint',gold,'trim')
 const fascia=put(portal,0,4.52,5.85,6.96,1.28,.205,'metal',ink,'skin')
 // Physical modular lettering LAB 06. Each stroke can fall from its backing.
 const bars=[[0,.38,.59,.092],[.25,.19,.092,.28],[.25,-.19,.092,.28],[0,-.38,.59,.092],[-.25,-.19,.092,.28],[-.25,.19,.092,.28],[0,0,.59,.092]]
 for(const [i,strokes] of ['345','012456','0123456','012345','023456'].entries()){
  const x=(i-2)*.82+(i<3?-.18:.18)
  for(const k of strokes){
   const [u,v,w,h]=bars[k]
   put(fascia,x+u,4.52+v,5.979,w,h,.053,'paint',i<3?white:gold,'trim')
  }
 }
 for(const side of [-1,1]){
  for(let i=0;i<3;i++)put(fascia,side*(2.53+i*.27),4.52,5.979,.147,.83,.053,'paint',gold,'trim',-.31)
  // Ribbed skylights on independent rear posts leave the tower visible.
  const rx=side*6.43
  const upright=put(pad(rx,3.84,.52,.52),rx,1.88,3.84,.205,3.44,.205,'metal',ink,'frame')
  const rail=put(upright,side*3.8,3.71,3.84,5.61,.22,.22,'metal',ink,'frame')
  for(let i=0;i<=5;i++){
   const rib=put(rail,side*(1.08+i*1.08),3.71,4.7775,.075,.14,1.655,'metal',ink,'frame')
   link(rib,portal)
   if(i<5){
    const pane=put(rib,side*(1.62+i*1.08),3.798,4.7775,1.072,.036,1.65,'glass',0x86b4ce,'glass')
    link(pane,portal);link(pane,rail)
   }
  }
  put(rail,side*3.70,3.594,3.84,5.13,.012,.14,'paint',white,'trim')
  const x=side*2.55,base=pad(x,4.5,2.95,.7)
  if(side<0)put(base,x,1.56,4.5,2.8,2.8,.30,'concrete',0xb6b0a6,'skin')
  else{
   const front=add(x,1.56,4.6,2.8,2.8,.04,'plaster',white,'skin')
   const rear=add(x,1.56,4.39,2.8,2.8,.06,'siding',0x327f79,'skin')
   for(const u of [-1.34,-.38,.38,1.34]){
    const stud=put(base,x+u,1.56,4.5,.085,2.8,.16,'wood',0xc98f4e,'frame')
    link(stud,front);link(stud,rear)
   }
  }
  put(base,x,.09,4.867,2.91,.081,.034,'paint',gold,'trim')
 }
 // Transverse material bays. Full-width gaps let players examine both faces.
 function bay(side,z,mat,color,d=.18){
  const x=side*5.72,base=pad(x,z,.82,2.93)
  const wall=put(base,x,1.56,z,d,2.8,2.78,mat,color,'skin')
  put(wall,x,3.01,z,d+.065,.10,2.80,'metal',ink,'trim')
  put(base,x-side*.427,.09,z,.034,.081,2.89,'paint',gold,'trim')
 }
 bay(-1,1.94,'brick',0xab5034,.26)
 bay(1,1.94,'metal',0x488593,.08)
 bay(-1,-1.36,'wood',0xac733f,.15)
 bay(1,-1.36,'concrete',teal,.21)
 bay(-1,-4.66,'roof',0x384454,.18)
 bay(1,-4.66,'fabric',0xdf824a,.14)
 bay(-1,-7.96,'concrete',red,.21)
 bay(1,-7.96,'paint',gold,.12)
 // A flush deck on two joists gives a planking target between bays.
 const deck=add(-3.74,.255,-1.36,2.28,.15,2.92,'wood',0xba855c,'floor')
 for(const z of [-2.64,-.08]){
  const sleeper=pad(-3.74,z,2.26,.18)
  const bearer=put(sleeper,-3.74,.17,z,2.25,.02,.17,'metal',ink,'frame')
  link(bearer,deck)
 }
 // The open back tower is visible over the entrance. Two floors, four
 // discrete posts per floor. No bonds to the test gallery beside it.
 let base=pad(0,-6.56,4.74,4.90)
 for(let i=0;i<2;i++){
  const y=.16+i*3.36
  const slab=add(0,y+3.23,-6.56,4.74,.26,4.90,'concrete',0xbcb5a8,i?'roof':'floor')
  for(const x of [-1.65,1.65])for(const z of [-4.61,-8.51]){
   const column=put(base,x,y+1.55,z,.54,3.10,.54,'concrete',i?red:teal,'frame')
   link(column,slab)
   for(const h of [.22,2.86])put(column,x,y+h,z+.285,.53,.103,.03,'paint',gold,'trim')
  }
  put(slab,0,y+3.23,-4.09,4.72,.15,.04,'metal',gold,'trim')
  for(const x of [-2.26,2.26])put(slab,x,y+3.82,-6.56,.079,.92,4.84,'glass',0x98c6d5,'glass')
  base=slab
 }
}
