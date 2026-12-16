// All coordinates are local to a lot. Only join manufactured parts at their
// sockets: proximity to a partition or piece of furniture never creates a bond.
export function buildHouse(h,add,link){
  const [siding,cream,shutter,door,slate,brick,oak] = [
    [0x6094ac,0xfff5df,0x2b4b5a,0xcc6438,0x344451,0x9f5240,0xb58656],
    [0xeca947,0xfff9e8,0x254643,0xb43226,0x36414b,0xb65e42,0xb87744],
    [0xa6b691,0xfff1da,0x47544c,0x376976,0x774b3a,0x98553e,0xc18e64]
  ][h];
  const dark=0x293337,stone=0xcbc4b3,glass=0x80b3c9,stud=0xd59b5d,brass=0xdba555;
  const F=.54,H=3.66, pitch=[.59,.49,.37][h];
  function put(parent,...args){
    let i=add(...args);
    if(parent!==null)link(parent,i);
    return i;
  }
  function pair(a,b){if(a!==b)link(a,b);return a;}
  const clamp=(x,l,u)=>Math.max(l,Math.min(u,x));
  const record=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
  const near=(spans,x)=>(spans.find(s=>x<=s.end+.001)??spans.at(-1)).id;
  const raised=(shade,n)=>((clamp((shade>>16)+n,0,255)<<16)|(clamp(((shade>>8)&255)+n,0,255)<<8)|clamp((shade&255)+n,0,255));
  // Masonry footings, timber sill joists and segmented floorboards.
  const feet=record(5,i=>record(4,j=>put(null,2*i-4,.138,2*j-3,1.995,.276,1.995,'concrete',stone,'foundation')));
  const footing=(x,z)=>feet[clamp(Math.floor((x+5)/2),0,4)][clamp(Math.floor((z+4)/2),0,3)];
  const joists=record(11,i=>record(4,j=>put(footing(i-4.98,2*j-3),clamp(i-5,-4.95,4.95),.368,j*2-3,.095,.184,1.99,'wood',stud,'floor')));
  const floor=record(5,i=>record(16,j=>{
    const f=put(joists[2*i][j>>2],i*2-4,.5,j*.5-3.75,1.996,.08,.496,'wood',raised(oak,((j*13+i*7)%17)-8),'floor');
    pair(f,joists[2*i+1][j>>2]);pair(f,joists[2*i+2][j>>2]);return f;
  }));
  const deck=(x,z)=>floor[clamp(Math.floor((x+5)/2),0,4)][clamp(Math.floor((z+4)*2),0,15)];
  const lampBases=[];
  // Wall factory translates tangent/normal coordinates for each elevation.
  function wall(side,sign){
    const front=!side&&sign===1, dist=side?5:4;
    const bounds=side?[-3.87,-3.16,-1.66,0,1.66,3.16,3.87]:[-5,-4.25,-2.55,-.95,.95,2.55,4.25,5];
    const support=u=>side?deck(sign*4.9,u):deck(u,sign*3.9);
    const at=(base,u,y,v,w,a,b,m,c,r='trim')=>side?
      put(base,sign*(dist+v),y,u,b,a,w,m,c,r):
      put(base,u,y,sign*(dist+v),w,a,b,m,c,r);
    const posts=bounds.map(u=>at(support(u),u,1.995,0,.094,2.91,.15,'wood',stud,'frame'));
    const top=[];
    for(let i=0;i<bounds.length-1;i++){
      const L=bounds[i],R=bounds[i+1],u=(L+R)/2,width=R-L;
      const windowed=i===1||i===bounds.length-3||(!front&&!side&&i===3);
      const entrance=front&&i===3;
      const plate=at(posts[i],u,3.555,0,width-.004,.21,.15,'wood',stud,'frame');
      pair(plate,posts[i+1]);top.push({end:R,id:plate});
      const middle=entrance||windowed?null:at(support(u),u,1.995,0,.085,2.91,.15,'wood',stud,'frame');
      if(middle!==null)pair(plate,middle);
      const fill=(y,n,base)=>{
        for(let k=0;k<n;k++){
          const tint=(k*3+i*5)%7-3;
          const course=at(base,u,y+(k+.5)*.195,.117,width-.003,.192,.082,'siding',raised(siding,tint),'skin');
          if(front&&k===9&&Math.abs(u)===1.75)lampBases.push(course);
        }
        const slices=Math.ceil(n/7);
        for(let k=0;k<slices;k++)at(base,u+(!side&&L===-5?.066:!side&&R===5?-.066:0),y+(k+.5)*n*.195/slices,-.1,width-.012-(!side&&(L===-5||R===5)?.132:0),n*.195/slices-.007,.05,'plaster',0xeee1c9,'skin');
      };
      if(!windowed&&!entrance){fill(F,16,middle);continue;}
      const header=at(posts[i],u,2.965,0,width-.097,.17,.15,'wood',stud,'frame');
      pair(header,posts[i+1]);
      const cripple=at(header,u,3.25,0,.096,.4,.142,'wood',stud,'frame');
      pair(cripple,plate);fill(2.88,4,cripple);
      if(entrance){
        // One hinged slab, inset panels, transom, glazed sidelights and brass hardware.
        const slab=at(posts[i],0,1.697,.028,1.184,2.306,.1,'paint',door,'skin');
        const topLight=at(slab,0,2.387,.092,.916,.62,.026,'glass',glass,'glass');
        for(let x of [-.158,.158])at(topLight,x,2.387,.12,.028,.61,.025,'paint',door);
        at(topLight,0,2.387,.149,.91,.03,.025,'paint',door);
        for(let x of [-.254,.254])for(let y of [1.025,1.71]){
          const inset=at(slab,x,y,.094,.425,.56,.032,'paint',raised(door,-30));
          at(inset,x,y,.13,.373,.506,.039,'paint',raised(door,6));
        }
        const brassPlate=at(slab,.505,1.52,.115,.088,.264,.062,'metal',brass);
        at(brassPlate,.505,1.54,.195,.092,.084,.096,'metal',brass);
        for(let s of [-1,1]){
          const jamb=at(posts[i+(s>0?1:0)],s*.936,1.706,.154,.12,2.348,.15,'paint',cream);
          at(jamb,s*.634,1.706,.105,.08,2.348,.16,'paint',cream);
          at(jamb,s*.773,1.713,.052,.205,2.31,.045,'glass',glass,'glass');
          for(let y of [1.07,1.66,2.25])at(jamb,s*.773,y,.115,.205,.042,.07,'paint',cream);
        }
        at(header,0,2.922,.177,2.076,.14,.174,'paint',cream);
        continue;
      }
      const sill=at(posts[i],u,1.256,0,width-.097,.128,.15,'wood',stud,'frame');
      pair(sill,posts[i+1]);
      const lower=at(sill,u,.866,0,.096,.652,.141,'wood',stud,'frame');
      fill(F,4,lower);
      const pane=at(sill,u,2.1,.035,width-.118,1.554,.04,'glass',glass,'glass');
      for(let s of [-1,1]){
        const col=at(posts[i+(s>0?1:0)],u+s*(width/2-.01),2.1,.148,.13,1.584,.166,'paint',cream);
        at(col,u+s*(width/2-.085),2.1,.082,.043,1.56,.056,'paint',cream);
        if(front){
          const su=u+s*(width*.5+.292);
          const board=at(col,su,2.11,.198,.409,1.69,.07,'wood',shutter);
          for(let k of [-1,1])at(board,su+k*.169,2.11,.248,.052,1.686,.04,'paint',raised(shutter,10));
          for(let k=-4;k<=4;k++)at(board,su,2.11+k*.18,.254,.283,.053,.038,'paint',raised(shutter,12));
        }
      }
      at(header,u,2.928,.177,width+.24,.139,.166,'paint',cream);
      at(header,u,3.019,.202,width+.32,.041,.2,'paint',cream);
      at(sill,u,1.282,.188,width+.22,.122,.217,'paint',cream);
      at(pane,u,2.101,.128,width-.115,.074,.095,'paint',cream);
      at(pane,u,2.1,.116,.049,1.53,.061,'paint',cream);
      at(pane,u,2.483,.11,width-.115,.034,.036,'paint',cream);
      if(front){
        const box=at(sill,u,1.119,.35,width+.07,.254,.342,'wood',raised(shutter,10),'prop');
        at(box,u,1.22,.533,width+.13,.075,.05,'paint',cream);
        for(let k=0;k<10;k++){
          const dx=u+width*(k-4.5)/10;
          const flower=at(box,dx,1.29+(k%3)*.03,.352+(k%2)*.053,.181,.142,.195,'leaf',k%2?0x527333:0x6b8f3c,'prop');
          at(flower,dx,1.355+(k%3)*.046,.426,.108,.108,.112,'leaf',[0xf14843,0xffd457,0xfffbdf,0xe25a70][k%4],'prop');
        }
      }
    }
    if(!side)for(let s of [-1,1])at(posts[s===1?posts.length-1:0],s*5.005,2.1,.177,.314,3.11,.145,'paint',cream);
    for(let i=0;i<bounds.length-1;i++){
      const u=(bounds[i]+bounds[i+1])/2;
      const skirt=at(support(u),u,.264,.045,bounds[i+1]-bounds[i]-.003,.51,.083,'brick',brick,'skin');
      link(skirt,side?footing(sign*4.9,u):footing(u,sign*3.9));
      at(support(u),u,.55,.208,bounds[i+1]-bounds[i]-.003,.083,.093,'paint',cream);
    }
    return top;
  }
  const front=wall(false,1),back=wall(false,-1),left=wall(true,-1),right=wall(true,1);
  const angle=Math.atan(pitch),k=Math.hypot(1,pitch),ridge=H+5*pitch;
  // The 9 trusses are separate support islands above their local wall section.
  for(let j=0;j<9;j++){
    const z=4-j, end=j===0||j===8, face=j===0?front:back;
    const segment=[];
    for(let s of [-1,1]){
      const wallid=end?near(face,3.4*s):near(s<0?left:right,z);
      const outer=put(wallid,s*4.04,ridge-4.04*pitch+.12,z,3.065*k,.206,.144,'wood',stud,'roof',-s*angle);
      const inner=put(outer,s*1.278,ridge-1.278*pitch+.12,z,2.444*k-.012,.206,.144,'wood',stud,'roof',-s*angle);
      const tie=put(end?near(face,1.75*s):wallid,s*2.5,3.748,z,4.992,.174,.125,'wood',stud,'roof');
      if(!end)for(let x of [1.249,3.658])put(tie,x*s,3.633,z,2.397,.046,.994,'plaster',cream,'skin');
      const brace=put(tie,s*2.503,H+1.25*pitch+.094,z,.101,2.5*pitch-.21,.118,'wood',stud,'roof');
      pair(brace,inner);
      const sheets=[];
      for(let b=0;b<4;b++){
        // Stop the sheet and underlay shy of the ridge. The ridge cap
        // bridges the seam, keeping both slopes from cutting through each other.
        const inset=b===0?.032:0,u=(b+.5)*1.4+inset/2;
        const slab=put(b<2?inner:outer,s*u,ridge-u*pitch+.292,z,(1.4-inset)*k-.008,.092,.997,'roof',raised(slate,(b*4+j*3)%9-4),'skin',-s*angle);
        sheets.push(slab);
        put(slab,s*u,ridge-u*pitch+.241,z,(1.4-inset)*k-.012,.024,.993,'wood',0x906543,'skin',-s*angle);
      }
      put(outer,s*5.596,ridge-5.596*pitch+.119,z,.144,.318,.985,'paint',cream,'trim');
      put(outer,s*5.717,ridge-5.596*pitch+.191,z,.095,.102,.997,'metal',shutter,'trim');
      if(j%2===0)put(outer,s*5.302,H-.238,z,.573,.105,.132,'paint',cream,'trim',s*.643);
      segment.push({outer,inner,tie,sheets});
    }
    pair(segment[0].inner,segment[1].inner);pair(segment[0].tie,segment[1].tie);
    put(segment[0].inner,0,ridge+.338,z,.236,.091,.982,'metal',slate,'trim');
    if(!end)continue;
    const sign=j===0?1:-1,ventY=H+pitch*2.666;
    let attic;
    // Each course of gable boards hangs on a nearby stud. The vent is screwed
    // through the course directly behind it, never suspended from a rafter.
    for(let s of [-1,1]){
      const t=segment[s<0?0:1];
      const rows=Math.round(5*pitch/.173);
      const studs=[];
      for(let x of [.084,.8,1.7,2.65,3.6,4.5]){
        const dy=(5-x)*pitch-.176;
        if(dy>.045)studs.push({x,id:put(t.tie,s*x,H+.175+dy/2,sign*4,.095,dy,.122,'wood',stud,'frame')});
      }
      for(let r=0;r<rows;r++){
        const w=5*(rows-r-.5)/rows, rise=5*pitch/rows;
        const base=r===0?t.tie:studs.reduce((a,b)=>Math.abs(b.x-w/2)<Math.abs(a.x-w/2)?b:a).id;
        const course=put(base,s*w/2,H+(r+.5)*rise,sign*4.125,w-.006,rise-.004,.099,'siding',raised(siding,-7),'skin');
        if(s<0&&r===Math.floor((ventY-H)/rise))attic=course;
      }
      put(t.tie,2.512*s,3.687,sign*4.234,5.017,.163,.11,'paint',cream,'trim');
      for(let x of [1.432,4.191]){
        const brace=t.sheets[x<2?1:2];
        put(brace,s*x,ridge-x*pitch+.131,sign*4.476,(x<2?2.70:2.783)*k,.241,.124,'paint',cream,'trim',-s*angle);
        put(brace,s*x,ridge-x*pitch+.312,sign*4.54,(x<2?2.709:2.787)*k,.078,.149,'paint',shutter,'trim',-s*angle);
      }
      for(let i=0;i<4;i++){
        const x=1.45+i*1.026;
        put(x<2.5?t.inner:t.outer,s*x,ridge-x*pitch-.056,sign*4.295,.128,.143,.246,'paint',cream,'trim',-s*angle);
      }
    }
    if(h===0){
      const pane=put(attic,0,ventY,sign*4.206,1.56,1.169,.06,'glass',glass,'glass');
      for(let x of [-.78,0,.78])put(pane,x,ventY,sign*4.261,.082,1.242,.065,'paint',cream,'trim');
      for(let y of [-.584,0,.584])put(pane,0,ventY+y,sign*4.271,1.653,.081,.062,'paint',cream,'trim');
    }else{
      const screen=put(attic,0,ventY,sign*4.205,1.049,.735,.046,'metal',dark,'trim');
      for(let s of [-1,1]){
        put(screen,s*.541,ventY,sign*4.254,.099,.72,.127,'paint',cream,'trim');
        put(screen,0,ventY+s*.411,sign*4.254,1.18,.101,.123,'paint',cream,'trim');
      }
      for(let i=-3;i<=3;i++)put(screen,0,ventY+i*.098,sign*4.277,.983,.05,.14,'paint',0xe4decd,'trim',0,.26*sign);
    }
  }
  // Chimney stack on the rear slope.
  let chimney=deck(3.38,-1.44);
  const courses=Math.ceil((ridge+.08-F)/.413);
  for(let i=0;i<courses;i++)chimney=put(chimney,3.38,F+(i+.5)*.413,-1.44,.779,.41,.887,'brick',brick,'frame');
  const cap=put(chimney,3.38,F+courses*.413+.088,-1.44,.966,.176,1.078,'concrete',stone,'trim');
  for(let z of [-1.674,-1.213])put(cap,3.38,F+courses*.413+.31,z,.296,.285,.297,'brick',0xbf623e,'trim');
  // A projecting portico, narrow on the cottage and full width on the ranch.
  const W=[1.53,2.18,4.68][h], reach=5.847;
  const bases=record(Math.ceil(W),i=>put(null,-W+W*(2*i+1)/Math.ceil(W),.188,5.02,2*W/Math.ceil(W)-.006,.376,1.726,'brick',brick,'foundation'));
  const porch=record(8,i=>put(bases[Math.floor(i*bases.length/8)],-W+(i+.5)*W*.25,.458,5.029,W*.25-.007,.164,1.759,'wood',oak,'floor'));
  for(let i=0;i<2;i++)put(null,0,.09*(2-i),6.052+i*.309,2.035+i*.23,.18*(2-i),.301,'concrete',stone,'foundation');
  const poles=[];
  for(let s of [-1,1]){
    const base=porch[s===1?7:0],x=s*(W-.23);
    const pier=put(base,x,.835,5.666,.423,.59,.42,'brick',brick,'frame');
    const plinth=put(pier,x,1.187,5.666,.496,.114,.485,'paint',cream,'frame');
    const post=put(plinth,x,2.092,5.666,.222,1.699,.222,'paint',cream,'frame');
    const capital=put(post,x,3.005,5.666,.334,.136,.344,'paint',cream,'frame');
    put(post,x,1.294,5.666,.28,.098,.28,'paint',cream,'trim');
    put(post,x,2.895,5.666,.265,.081,.265,'paint',cream,'trim');
    put(pier,x,.875,4.846,.086,.086,1.226,'paint',cream,'trim');
    put(plinth,x,1.323,4.846,.137,.074,1.226,'wood',oak,'trim');
    for(let i=0;i<7;i++)put(base,x,.913,4.264+i*.185,.057,.742,.056,'paint',cream,'trim');
    if(W>2){
      const n=put(porch[Math.floor((s*1.116+W)*4/W)],s*1.116,.929,5.666,.143,.778,.144,'paint',cream,'trim');
      poles.push(n);
      const len=W-1.641;
      put(n,s*1.116,1.361,5.666,.211,.087,.211,'wood',oak,'trim');
      const rail=put(n,s*(1.19+len*.5),.697,5.666,len,.079,.107,'paint',cream,'trim');
      put(n,s*(1.19+len*.5),1.226,5.666,len,.079,.107,'wood',oak,'trim');
      for(let i=0;i<Math.ceil(len/.16);i++)put(rail,s*(1.19+(i+.5)*len/Math.ceil(len/.16)),.965,5.666,.058,.473,.058,'paint',cream,'trim');
    }
    const top=put(capital,s*W*.5,3.166,5.666,W-.002,.187,.231,'paint',cream,'roof');
    put(top,s*W*.5,3.211,5.823,W-.004,.067,.074,'wood',oak,'trim');
    put(top,s*(W-.481),2.893,5.664,.488,.097,.128,'paint',cream,'trim',-s*.787);
    if(h===2){
      let sheet=top;
      for(let j=3;j>=0;j--){
        sheet=put(sheet,s*(W*.5+.061),3.666-.14*j,4.349+j*.504,W+.11,.124,.52,'roof',slate,'skin',0,.271);
        if(j===3)put(sheet,s*W*.5,3.236,6.099,W-.002,.175,.123,'paint',cream,'trim');
      }
      continue;
    }
    const rise=h===1?.92:1.038,slope=rise/W,theta=Math.atan(slope);
    const rafter=put(top,s*(W+.042)*.5,3.271+(W-.042)*.5*slope,5.66,(W-.042)*Math.hypot(1,slope),.114,.144,'wood',stud,'roof',-s*theta);
    const ext=W+.178;
    let sheet=rafter;
    for(let j=1;j>=0;j--)sheet=put(sheet,s*(ext+.046)*.5,3.413+rise-(ext+.046)*.5*slope,4.591+j*.945,(ext-.046)*Math.hypot(1,slope)-.008,.139,.941,'roof',slate,'skin',-s*theta);
    for(let j=0;j<6;j++){
      let w=W*(1-(j+.5)/6);
      put(rafter,s*w*.5,3.267+rise*(j+.5)/6,5.836,w-.002,rise/6-.003,.083,'siding',siding,'skin');
    }
    put(rafter,s*(ext+.062)*.5,3.278+rise-(ext+.062)*.5*slope,6.026,(ext-.062)*Math.hypot(1,slope),.194,.153,'paint',cream,'trim',-s*theta);
    put(rafter,s*(ext+.024)*.5,3.416+rise-(ext+.024)*.5*slope,6.115,(ext-.024)*Math.hypot(1,slope),.061,.16,'paint',shutter,'trim',-s*theta);
    put(rafter,s*(W-.2)*.223,3.251+rise*.229,5.929,Math.hypot((W-.2)*.445,rise*.46)-.105,.093,.095,'paint',cream,'trim',-s*Math.atan2(rise*.46,(W-.2)*.445));
    if(s===1){
      put(rafter,0,3.427+rise,5.069,.162,.103,1.914,'metal',shutter,'trim');
      put(rafter,0,3.32+rise,6.128,.171,.218,.162,'paint',cream,'trim');
    }
    if(s===1)put(rafter,0,3.255+rise*.5,5.927,.113,rise,.074,'paint',cream,'trim');
  }
  if(h===2)for(let s of [-1,1])put(poles[s>0?1:0],s*1.12,2.236,5.666,.196,1.66,.197,'paint',cream,'trim');
  for(let s of [-1,1]){
    const base=lampBases[s<0?0:1],x=1.311*s;
    const mount=put(base,x,2.362,4.21,.143,.246,.106,'metal',dark,'trim');
    put(mount,x,2.38,4.365,.153,.226,.176,'glass',0xffdd8e,'glass');
    for(let t of [-1,1])put(mount,x,2.38+t*.148,4.365,.216,.072,.208,'metal',dark,'trim');
  }
  // Rooms and finishes. Furnishings attach to their own floor patch.
  const prop=(p,x,y,z,w,a,d,m,c)=>put(p,x,y,z,w,a,d,m,c,'prop');
  const cabinet=0x45696a;
  const kitchenWall=[];
  for(let i=0;i<8;i++){
    const x=-4.13+1.18*i;
    if(i===1||i===5)continue;
    const part=put(deck(x,-.83),x,2.024,-.83,.099,2.967,.099,'wood',stud,'frame');
    for(let s of [-1,1])for(let k of [0,1]){
      const board=put(part,x,1.31+1.54*k,-.83+s*.078,1.176,1.535,.054,'plaster',s>0?0xeee0c2:0xacc7c1,'skin');
      if(k&&s>0&&x>0)kitchenWall.push({x,board});
    }
    prop(part,x,.616,-.699,1.177,.153,.047,'paint',cream);
  }
  for(let i=0;i<3;i++){
    const x=-3.94+i*.769;
    const seat=prop(deck(x,-.08),x,.77,-.08,.762,.376,.91,'fabric',0x285859);
    prop(seat,x,1.028,.031,.757,.198,.692,'fabric',0x4d8984);
    prop(seat,x,1.25,-.423,.762,.581,.216,'fabric',0x4c807b);
    if(i!==1)put(seat,x,1.331,-.132,.434,.395,.168,'fabric',i?0xf4d29a:0xcf6937,'prop',i?-.17:.21);
  }
  for(let x of [-4.416,-1.923])prop(deck(x,-.08),x,.978,-.08,.19,.795,.913,'fabric',0x315c5c);
  const rug=prop(deck(-3.19,1.58),-3.19,.555,1.58,3.012,.025,1.986,'fabric',0xc78357);
  const benches=[-1,1].map(s=>prop(rug,-3.19+s*.65,.761,1.592,.102,.395,.636,'metal',dark));
  const tabletop=prop(benches[0],-3.19,1.013,1.592,1.737,.106,.782,'wood',oak);pair(tabletop,benches[1]);
  for(let i=0;i<3;i++)prop(tabletop,-3.52,1.095+i*.056,1.57,.343,.055,.294,'paint',[0x254f53,0xf3c583,0xac5944][i]);
  // Eat-in kitchen.
  for(let i=0;i<4;i++){
    let x=1.38+i*.763;
    const base=prop(deck(x,-.317),x,.985,-.317,.755,.885,.693,'paint',cabinet);
    prop(base,x,1.482,-.317,.762,.105,.784,'concrete',cream);
    for(let y of [.824,1.22]){
      const panel=prop(base,x,y,.055,.713,.355,.037,'paint',0x719393);
      prop(panel,x,y+.1,.099,.223,.03,.042,'metal',brass);
    }
    const upper=prop(kitchenWall.reduce((a,b)=>Math.abs(b.x-x)<Math.abs(a.x-x)?b:a).board,x,2.65,-.467,.759,.909,.512,'wood',oak);
    prop(upper,x,2.65,-.184,.718,.834,.048,'paint',cream);
  }
  const fridge=prop(deck(4.37,-.245),4.37,1.576,-.245,.819,2.056,.816,'metal',0xa9b4b3);
  for(let y of [1.186,2.223]){
    prop(fridge,4.37,y,.204,.813,y>2?.718:1.283,.074,'metal',0xd6dedb);
    prop(fridge,4.067,y,.275,.042,.483,.059,'metal',dark);
  }
  const table=prop(null,2.71,1.297,1.879,1.873,.095,1.048,'wood',oak);
  for(let s of [-1,1])for(let r of [-1,1]){
    let x=2.71+.713*s,z=1.879+.387*r;
    pair(table,prop(deck(x,z),x,.896,z,.093,.715,.092,'wood',oak));
    const chair=prop(null,x,.992,z+.407*r,.502,.106,.495,'wood',oak);
    prop(chair,x,1.273,z+.643*r,.493,.484,.068,'paint',cabinet);
    for(let a of [-1,1])pair(chair,prop(deck(x+.174*a,z+.407*r),x+.174*a,.738,z+.407*r,.064,.396,.411,'wood',oak));
  }
  // Rear bedroom and study.
  const bed=prop(deck(-2.518,-2.536),-2.518,.735,-2.536,2.092,.386,2.254,'wood',oak);
  const mattress=prop(bed,-2.518,1.056,-2.536,2.028,.249,2.203,'fabric',cream);
  prop(mattress,-2.518,1.241,-2.19,2.06,.12,1.539,'fabric',0x678a94);
  for(let s of [-1,1]){
    prop(mattress,-2.518+s*.492,1.27,-3.303,.879,.171,.47,'fabric',cream);
    const x=-2.518+s*1.444,stand=prop(deck(x,-3.31),x,.891,-3.31,.603,.71,.635,'wood',oak);
    const stem=prop(stand,x,1.449,-3.31,.073,.383,.074,'metal',brass);
    prop(stem,x,1.683,-3.31,.411,.269,.381,'fabric',cream);
  }
  for(let i=0;i<4;i++){
    let x=1.264+.704*i;
    const shelf=prop(deck(x,-1.259),x,1.658,-1.259,.7,2.221,.098,'wood',oak);
    for(let r=0;r<5;r++){
      const plank=prop(shelf,x,.689+r*.471,-1.493,.698,.065,.37,'wood',oak);
      for(let b=0;b<3;b++)prop(plank,x-.211+b*.211,.878+r*.471,-1.463,.186,.304,.233,'fabric',[0xad4735,0x2e585c,0xe4bb70,0x8c9e8b][(i+b+r)%4]);
    }
  }
}
