// North Quay ferry hall. Local +Z faces the sea. The gallery, wood baffles,
// glass lantern and platform roof have separate seats so a bay can fold
// without taking a neighboring bay's columns or the entire facade with it.
export function pier(add,link,overhang=()=>{}){
 const cream=0xe7ddcb,red=0x8b2637,tile=0x146869,ink=0x15313b,rail=0xb66e37,
       stone=0xbcb5a8,gold=0xffb233,light=0xfffddd,glass=0x88b0b9,oak=0xaf6740
 const tie=(a,b)=>{link(a,b);return a}
 const put=(parent,x,y,z,w,h,d,mat,c,role='trim',angle=0,tilt=0)=>{
  const id=add(x,y,z,w,h,d,mat,c,role,angle,tilt)
  if(parent!=null)link(id,parent)
  return id
 }
 const steel=(p,x,y,z,w,h,d,c=ink,role)=>put(p,x,y,z,w,h,d,'metal',c,role)
 const pour=(p,x,y,z,w,h,d,c=cream,role='frame')=>put(p,x,y,z,w,h,d,'concrete',c,role)
 const X=[-6.6,-3.6,0,3.6,6.6],Z=[-5.4,-1.35,3.95]
 const floor=[],post=[],beam=[]
 for(let i=0;i<4;i++){
  const x=(X[i]+X[i+1])/2,w=X[i+1]-X[i]
  floor.push(pour(null,x,.075,-.16,w-.005,.15,12.38,stone,'foundation'))
 }
 for(let j=0;j<3;j++){
  post[j]=[];beam[j]=[]
  for(let i=0;i<5;i++){
   if(i===2&&j!==1)continue
   const x=X[i],z=Z[j],s=i===2?.56:.46
   const p=pour(floor[Math.min(3,i)],x,1.803,z,s,3.3,s,j===1?red:tile)
   post[j][i]=p
   for(const [y,h,c] of [[.222,.134,ink],[3.372,.155,ink],[3.228,.094,gold]]){
    // The ceramic glaze carries the colored bands. These are separate
    // collars on the footing and the bearing seat.
    steel(p,x,y,z,s+.042,h,s+.042,c)
   }
  }
  for(let i=0;i<4;i++){
   const x=(X[i]+X[i+1])/2,w=X[i+1]-X[i]
   const l=post[j][i]??post[j][1],r=post[j][i+1]??post[j][3]
   const a=pour(l,x,3.643,Z[j],w-.008,.375,.534)
   if(i===1&&j!==1)tie(a,post[j][3])
   else if(i===2&&j!==1)tie(a,beam[j][1])
   else tie(a,r)
   beam[j][i]=a
   if(j!==1){
    const sign=j-1
    steel(a,x,3.607,Z[j]+sign*.29,w-.03,.248,.039,ink)
    steel(a,x,3.521,Z[j]+sign*.32,w-.04,.043,.017,gold)
   }
  }
 }
 // Painted concrete panel with its own UV domain, curbs and perimeter frame.
 const panel=pour(floor[1],0,1.772,3.95,6.72,3.16,.21,0xf5ecdb,'skin')
 tie(panel,floor[2]);tie(panel,post[2][1]);tie(panel,post[2][3])
 steel(panel,0,.17,3.95,6.69,.036,.257)
 steel(panel,0,3.405,3.95,6.69,.098,.253)
 function curtain(parent,x,z,width,count,across=false){
  const stride=width/count
  function part(parent,u,y,w,h,d,material='metal',color=ink){
   return put(parent,x+(across?0:u),y,z+(across?u:0),across?d:w,h,across?w:d,material,color,material==='glass'?'glass':'trim')
  }
  for(let n=0;n<=count;n++){
   const u=(n-count*.5)*stride
   const jamb=part(parent,u,1.797,.056,3.278,.126)
   if(n===count)continue
   const cx=u+stride/2
   part(jamb,cx,.223,stride-.059,.124,.119)
   part(jamb,cx,2.728,stride-.059,.064,.112)
   part(jamb,cx,1.49,stride-.061,2.404,.04,'glass',glass)
   part(jamb,cx,3.095,stride-.061,.663,.04,'glass',glass)
  }
 }
 for(const side of [-1,1]){
  const end=side===-1?0:3
  for(const j of [0,2])curtain(beam[j][end],side*5.1,Z[j],2.45,2)
  for(let j=0;j<2;j++){
   const z=(Z[j]+Z[j+1])/2,d=Z[j+1]-Z[j]
   curtain(post[j][side===-1?0:4],side*6.6,z,d-.55,j+2,true)
  }
 }
 const gallery=[]
 // The two central rear slabs rest on a single tiled pier at the gallery
 // edge. This is a real cantilever released by the same fasteners as the city.
 for(let j=0;j<2;j++)for(let i=0;i<4;i++){
  const x=(X[i]+X[i+1])/2,w=X[i+1]-X[i],z=(Z[j]+Z[j+1])/2,d=Z[j+1]-Z[j]
  const rear=!j&&i>0&&i<3
  const support=rear?post[1][2]:beam[1][i]
  const slab=pour(support,x,3.956,z,w-.009,.242,d-.009,stone,'floor')
  gallery.push(slab)
  if(!rear)tie(slab,beam[j*2][i])
  if(rear){
   const foot=pour(slab,x,5.559,-4.95,.46,2.956,.46,tile)
   pour(foot,x,7.165,z,w-.02,.248,d-.035,stone,'roof')
   steel(slab,x,4.169,-1.44,w-.01,.166,.083)
   const top=steel(null,x,5.081,-1.44,w-.01,.066,.076,rail)
   for(let k=-1;k<=1;k++){
    const pin=steel(slab,x+k*1.65,4.564,-1.44,.046,.968,.066)
    tie(top,pin)
   }
   for(const s of [-1,1])put(top,x+s*.825,4.637,-1.44,1.59,.766,.024,'glass',glass,'glass')
  }
  const grid=steel(slab,x,3.737,z,.155,.106,d-.56)
  for(let k=-5;k<=5;k++)put(grid,x+k*w/11,3.61,z,w/11-.036,.143,d-.58,'wood',k%2===0?oak:0x915236)
  for(const side of [-1,1]){
   const holder=steel(grid,x+side*w*.289,3.481,z,.131,.088,d*.515)
   put(holder,x+side*w*.289,3.423,z,.094,.025,d*.484,'paint',light)
  }
 }
 // Glazed boarding canopy. End bays are open on the sides, allowing a
 // player to walk underneath or land on its thin glass courses in flight.
 for(let i=0;i<4;i++){
  if(i===1||i===2)continue
  const w=X[i+1]-X[i],x=X[i]+w/2,b=beam[2][i]
  const frame=steel(b,x,3.904,6.217,w-.012,.127,.127,ink,'roof')
  for(let k=0;k<3;k++){
   const u=x+w*(k-1)/3
   const rib=tie(steel(b,u-w/6+.03,3.895,5.119,.058,.108,2.059,ink,'roof'),frame)
   put(rib,u+.03,3.939,5.124,w/3-.065,.054,2.038,'glass',0x83adbc,'glass')
  }
  steel(frame,x,3.958,6.301,w-.03,.041,.032,gold)
 }
 // A pair of independent spans reach from the quay to the gallery,
 // then from the gallery to the upper terrace. The projecting nose is
 // sacrificial. Side glazing and trim cannot prop up either overhang.
 const apron=pour(null,0,.059,8.16,6.95,.118,4.24,stone,'foundation')
 const seats=[]
 for(const side of [-1,1]){
  const x=side*3.21
  const pier=pour(gallery[side<0?5:6],x,5.38,-.89,.406,2.594,.406,tile)
  seats.push(pier)
  const wall=pour(gallery[side<0?5:6],side*3.38,5.49,1.13,.165,2.812,3.402,0xe3d6bc,'skin')
  steel(wall,side*3.38,6.944,1.13,.208,.087,3.42)
  for(let k=0;k<3;k++){
   const base=gallery[side<0?4:7],z=.84+k
   const railPost=steel(base,side*5.98,4.64,z,.084,1.123,.09)
   put(railPost,side*5.98,4.644,z-.491,.04,.89,.878,'glass',glass,'glass')
   steel(railPost,side*5.98,5.234,z-.488,.107,.058,.996,rail)
  }
 }
 const lintel=tie(pour(seats[0],0,6.856,-.89,6.84,.36,.45),seats[1])
 // Reinforced landing over the gallery balustrade.
 pour(lintel,0,7.165,-1.047,6.75,.248,.56,stone,'roof')
 function span(level,near,far,top,width,seat,supports,postZ,baseY){
  const mid=(near+far)/2,length=far-near,thick=.246
  const posts=supports.map((base,i)=>{
   const x=(i?1:-1)*(width/2+.38),h=top-thick-baseY-.01
   const p=pour(base,x,baseY+h/2,postZ,.506,h,.506,tile)
   steel(p,x*.89,top-thick-.066,postZ,1.056,.118,.555,ink)
   steel(p,x,baseY+.072,postZ,.544,.14,.544,ink)
   steel(p,x,baseY+.231,postZ,.525,.063,.525,gold)
   return p
  })
  const slab=pour(seat,0,top-thick/2,mid,width,thick,length,stone,'roof')
  for(const p of posts)tie(slab,p)
  const nose=pour(slab,0,top-.12,far+.081,width-.01,.238,.154,cream,'trim')
  steel(nose,0,top-.156,far+.169,width-.018,.067,.019,gold)
  for(const side of [-1,1]){
   const x=side*(width/2-.154)
   steel(slab,x,top-.314,mid,.112,.125,length-.89,ink)
   steel(slab,x,top+.009,mid,.09,.015,length-.06,gold)
   put(slab,side*.92,top-.271,mid,.093,.042,length-.92,'paint',light)
  }
  overhang(slab,seat,posts,nose,level,level===2?seats:[])
 }
 span(1,4.344,10.81,4.077,3.64,beam[2][1],[apron,apron],9.81,.122)
 span(2,-.635,3.69,7.289,3.59,lintel,[gallery[5],gallery[6]],3.38,4.08)
 // Threshold between the pivot and the gallery. It goes with the front lintel.
 pour(beam[2][1],0,3.956,4.139,5,.242,.378,stone,'floor')
 // Slatted benches planted to either side of the ticket hall.
 for(const s of [-1,1])for(const z of [.52,-3.57]){
  const x=s*5.071
  const legs=[-.81,.81].map(b=>steel(floor[s===1?3:0],x,.348,z+b,.55,.386,.084,0x713732,'prop'))
  for(let k=-2;k<=2;k++)tie(put(legs[0],x+k*.12,.589,z,.113,.082,2.16,'wood',0xd48d4a,'prop'),legs[1])
  for(const a of [-1,1])steel(legs[a>0?1:0],x+s*.329,.846,z+a*.81,.067,.699,.072,rail)
  for(let k=0;k<4;k++)tie(put(legs[0],x+s*.252,.749+k*.126,z,.071,.116,2.16,'wood',0xcb7940,'prop'),legs[1])
 }
 // A turquoise shuttered ticket kiosk. Each vertical board can tear
 // away without forcing a full-width break or losing its neighbors.
 const kiosk=steel(floor[3],5.1,.467,2.785,2.415,.616,.688,ink,'prop')
 for(const s of [-1,1])steel(kiosk,5.1+s*1.143,1.85,2.762,.132,1.932,.741,rail,'prop')
 put(kiosk,5.1,.832,2.7,2.458,.097,.929,'wood',0xda7d3a,'prop')
 const crown=steel(kiosk,5.1,2.921,2.75,2.61,.204,.965,tile,'prop')
 steel(crown,5.1,2.91,2.244,2.56,.038,.039,gold)
 for(let k=-6;k<=6;k++){
  const p=put(crown,5.1+k*.164,1.852,2.75,.158,1.92,.061,'wood',k%2?0x189d97:0x0f8986,'skin')
  put(p,5.1+k*.164,2.467,2.706,.155,.036,.018,'paint',gold)
 }
}
