// Compact residential kits. Each bay has its own studs, lintels, siding and
// windows. Furniture is a leaf on the floor graph and cannot prop up a roof.
export function buildCottage(kind,seed,add,link){
  const villa=kind==='villa',sides=[-1,1];
  const [paint,color,slate]=[
    [0x72a9ae,0xc64c3e,0x345165],[0xf1cd78,0x3a6660,0x755045],
    [0xcf6552,0x334958,0x393e51],[0x87a985,0x92402f,0x574948],
    [0x7292bb,0x253c44,0x384758],[0xe2b09e,0x435951,0x583e40],
    [0xf2e3c3,0x317d85,0xb15635],[0x669289,0x88322e,0x39455d]
  ][(seed>>>8)%8];
  const ivory=0xfff5db,oak=0xbd8452,brick=seed%3?0xaa5641:0x936752,black=0x293749,stone=0xcac2b4,glass=0x709db1;
  const X=(villa?4.13:4.98)+(seed%4)*.148,Z=3.74+((seed>>>4)%3)*.198,F=.38,H=2.84;
  const B=X*.4,top=F+H+(villa?H+.16:0), pitch=(villa?.56:.29)+((seed>>>3)%4)*.027;
  const step=(n,make)=>Array.from({length:n},(_,i)=>make(i));
  function put(parent,...a){
    const id=add(...a);
    if(parent!==null)link(parent,id);
    return id;
  }
  function attach(id,other){link(id,other);return id}
  const floor=[],footings=[];
  for(let i=0;i<5;i++){
    const x=(i-2)*B;
    footings[i]=[];
    floor.push(sides.map(s=>{
      const slab=put(null,x,.124,s*Z*.5,B-.006,.248,Z-.005,'concrete',stone,'foundation');
      footings[i].push(slab);
      return put(slab,x,.314,s*Z*.5,B-.008,.132,Z-.006,'wood',oak,'floor');
    }));
  }
  const deck=(x,z,level=floor)=>level[Math.max(0,Math.min(4,Math.floor((x+X)/B)))][z>0?1:0];
  // The lot seed multiplier is divisible by five. Mix in the higher bits
  // so full brick ranches actually occur in this city.
  const wallSurface=villa?'plaster':((seed>>>12)%5?'siding':'brick');
  function wall(level,s,side,upper){
    const y=F+(upper?H+.16:0),front=!side&&s>0,extent=side?Z-.146:X,n=side?3:5;
    const face=side?X:Z,span=2*extent/n;
    const at=(parent,u,v,q,w,h,d,mat,c,r='trim')=>side?
      put(parent,s*(face+q),y+v,u,d,h,w,mat,c,r):
      put(parent,u,y+v,s*(face+q),w,h,d,mat,c,r);
    const column=step(n+1,i=>{
      const u=i*span-extent,base=side?deck(s*X,u,level):deck(u,s*Z,level);
      return at(base,u,(H-.18)*.5,0,.124,H-.18,.147,'wood',oak,'frame');
    });
    const beam=step(n,i=>{
      const u=(i+.5)*span-extent,bay=span-.007;
      const head=attach(at(column[i],u,H-.09,0,bay-.007,.18,.157,'wood',oak,'frame'),column[i+1]);
      const doorway=front&&i===2&&!upper;
      const window=side?i===1:i===1||i===3||(!front||upper)&&i===2;
      const mat=upper?'siding':wallSurface,tint=mat==='brick'?brick:upper?ivory:paint;
      const panel=(a,b)=>{
        const id=at(column[i],u,(a+b)*.5,.127,bay,b-a-.004,.105,mat,tint,'skin');
        if(mat==='brick'){
          link(id,column[i+1]);
          if(!a)link(id,side?deck(s*X,u,footings):deck(u,s*Z,footings));
        }
        return id;
      };
      if(!window&&!doorway){
        panel(0,H);
        if(front&&!upper&&mat!=='brick'){
          const skirt=at(column[i],u,.279,.21,bay,.55,.061,'brick',brick,'skin');
          link(skirt,column[i+1]);link(skirt,deck(u,s*Z,footings));
        }
        return head;
      }
      const lintel=at(head,u,2.53,.123,bay,.61,.114,mat,tint,'skin');
      at(lintel,u,2.244,.218,span-.015,.136,.095,'paint',ivory);
      if(doorway){
        const slab=at(column[i],u,1.109,.077,bay-.085,2.21,.139,'paint',color,'skin');
        at(slab,u,1.616,.16,bay*.64,.764,.036,'glass',glass,'glass');
        at(slab,u,.608,.169,bay*.71,.714,.056,'paint',color);
        at(slab,u+bay*.393,.969,.206,.105,.137,.135,'metal',0xeabe6c);
      }else{
        const sill=panel(0,.835);
        const pane=at(column[i],u,1.527,.049,bay-.106,1.381,.037,'glass',glass,'glass');
        const trim=at(sill,u,.828,.22,bay-.016,.105,.18,'paint',ivory);
        if(front&&!upper&&!villa){
          const planter=at(trim,u,.73,.397,bay*.815,.268,.261,'wood',color,'prop');
          for(let t=0;t<5;t++){
            const atX=u+(t-2)*bay*.151;
            const leaf=at(planter,atX,.93,.395,bay*.146,.181,.211,'leaf',t%2?0x557939:0x628944,'prop');
            at(leaf,atX,.998+.021*(t%3),.456,.124,.128,.141,'leaf',t%2?0xfbc344:0xed674a,'prop');
          }
        }
        at(pane,u,1.53,.105,.065,1.38,.074,'paint',ivory);
        if(front){
          at(pane,u,1.617,.144,bay-.105,.052,.062,'paint',ivory);
          for(const sign of sides)at(pane,u+sign*(bay*.5-.119),1.526,.154,.201,1.373,.125,'paint',upper?color:ivory);
        }
      }
      return head;
    });
    if(front)for(const sign of sides)at(column[sign>0?n:0],sign*X,H*.5,.213,.174,H-.014,.131,'paint',ivory);
    return beam;
  }
  function storey(level,upper){
    return {ends:sides.map(s=>wall(level,s,false,upper)),flanks:sides.map(s=>wall(level,s,true,upper))};
  }
  const downstairs=storey(floor,false);
  let walls=downstairs;
  const partition=step(5,i=>{
    const x=villa&&i===0?-X+.154:(i-2)*B;
    const post=put(deck(x,-.02),x,F+H*.5,-.021,.116,H,.133,'wood',oak,'frame');
    if(i!==1&&i!==3&&(!villa||i!==0))put(post,x,F+1.392,-.126,B-.008,2.777,.075,'plaster',0xe3d1ab,'skin');
    return post;
  });
  let upstairs;
  if(villa){
    upstairs=step(5,i=>sides.map((s,j)=>{
      if(i===0&&s<0){
        // Leave an actual stairwell in the upper floor. The return beam and
        // corner stud carry the wall above it, clear of the stair treads.
        const stringer=put(downstairs.ends[j][i],-X+.118,F+H+.08,-Z*.5,.224,.16,Z-.005,'wood',oak,'floor');
        attach(stringer,partition[0]);
        const run=(Z-.634)/12;
        let prev=floor[0][0];
        for(let t=0;t<12;t++)prev=put(prev,-2*B+.107,F+(t+.5)*.25,-(11.5-t)*run,B-.301,.25,run-.004,'wood',oak,'floor');
        return stringer;
      }
      const joist=put(downstairs.ends[j][i],(i-2)*B,F+H+.08,s*Z*.5,B-.005,.16,Z-.005,'wood',oak,'floor');
      return attach(joist,partition[i]);
    }));
    walls=storey(upstairs,true);
  }
  // Independent timber bents with pitched shingle panels on both slopes.
  const angle=Math.atan(pitch),k=Math.hypot(1,pitch),ridge=top+X*pitch;
  const count=5,over=X+.42;
  for(let i=0;i<count;i++){
    const z=Z*(i/2-1),end=i===0||i===count-1,j=i===0?0:1,sign=j?1:-1;
    const rafters=sides.map((s,a)=>{
      const base=end?walls.ends[j][a*4]:walls.flanks[a][i-1];
      const run=over-.068,x=(over+.068)*.5;
      const beam=put(base,s*X*.5,top+.082,z,X-.008,.164,.133,'wood',oak,'roof');
      const r=put(beam,s*x,ridge+.107-x*pitch,z,run*k,.196,.14,'wood',oak,'roof',-s*angle);
      const span=Z*.5-.008;
      let endSheet;
      for(let b=0;b<2;b++){
        const u=.051+(b+.5)*(over-.051)/2;
        endSheet=put(r,s*u,ridge+.287-u*pitch,z,(over-.051)*k/2-.006,.143,span,'roof',slate,'skin',-s*angle);
      }
      put(r,s*over,ridge+.162-over*pitch,z,.138,.298,span-.003,'paint',ivory,'trim');
      if(end){
        // Columnar gable boards start on the tie. Front trim is carried by the slope.
        for(let b=0;b<6;b++){
          const u=X*(b+.5)/6,h=(X-u)*pitch;
          put(beam,s*u,top+.065+h*.5,z+.126*sign,X/6-.007,h,.103,'siding',villa?paint:ivory,'skin');
        }
        put(endSheet,s*x,ridge+.121-x*pitch,z+.25*Z*sign,run*k-.012,.232,.145,'paint',ivory,'trim',-s*angle);
      }
      return r;
    });
    put(rafters[0],0,ridge+.309,z,.24,.143,Z*.5-.015,'metal',slate,'trim');
    attach(rafters[0],rafters[1]);
  }
  const width=villa?2.32:3.68+(seed%3)*.38;
  for(const s of sides){
    const pier=put(null,s*width*.5,.135,Z+1.252,width-.012,.27,1.962,'brick',brick,'foundation');
    const plank=put(pier,s*width*.5,.325,Z+1.232,width-.008,.11,1.988,'wood',oak,'floor');
    const x=s*(width-.239),z=Z+1.962;
    const base=put(plank,x,.734,z,.451,.708,.466,'brick',brick,'frame');
    const pole=put(base,x,1.897,z,.218,1.618,.219,'paint',ivory,'frame');
    const lintel=put(pole,s*width*.5,2.801,z,width-.005,.19,.241,'paint',ivory,'roof');
    const shade=put(lintel,s*width*.5,3.051,Z+1.303,width-.002,.184,2.194,'roof',slate,'skin',0,villa?0:.185);
    put(shade,s*width*.5,villa?3.012:2.805,Z+2.39,width-.007,.158,.137,'paint',ivory,'trim');
    if(villa){
      const baluster=put(shade,s*(width-.171),3.622,Z+2.225,.103,.96,.098,'paint',ivory,'trim');
      const rail=put(baluster,s*width*.5,4.109,Z+2.225,width-.006,.092,.135,'paint',color,'trim');
      for(let i=0;i<6;i++)put(rail,s*(i+.41)*.339,3.61,Z+2.225,.063,.935,.071,'paint',ivory,'trim');
    }else{
      const rail=put(base,s*(width*.5+.32),1.033,z,width-1.042,.092,.109,'wood',oak,'trim');
      for(let i=0;i<7;i++)put(rail,s*(.751+(width-1.313)*i/6),.693,z,.07,.615,.074,'paint',ivory,'trim');
    }
  }
  put(null,0,.096,Z+2.461,2.24,.192,.437,'concrete',stone,'foundation');
  // Living room, kitchen and sleeping area.
  const prop=(parent,...args)=>put(parent,...args,'prop');
  const sofa=prop(deck(-2,1.269),-2,.586,1.269,2.381,.412,.93,'fabric',0x315958);
  prop(sofa,-2,1.05,.93,2.372,.522,.261,'fabric',0x547e78);
  for(const s of sides){
    prop(sofa,-2+s*.585,.9,1.405,1.157,.214,.615,'fabric',0x72978e);
    prop(sofa,-2+s*1.267,.728,1.27,.151,.696,.917,'fabric',0x345f5a);
  }
  const rug=prop(deck(-2,2.357),-2,.396,2.666,3.112,.032,1.706,'fabric',color);
  const box=prop(rug,-2,.623,2.467,1.428,.422,.728,'wood',oak);
  prop(box,-2,.873,2.467,1.61,.079,.842,'wood',0xe3a662);
  for(let i=0;i<3;i++){
    const x=1.163+i*.824;
    const lower=prop(deck(x,.5),x,.821,.5,.815,.882,.814,'paint',0x35576b);
    prop(lower,x,1.311,.5,.819,.098,.891,'concrete',ivory);
    prop(lower,x,.858,.94,.742,.725,.053,'paint',paint);
  }
  const fridge=prop(deck(3.6,.523),3.6,1.392,.523,.714,2.024,.852,'metal',0xb6c3c5);
  prop(fridge,3.345,1.345,.99,.054,.707,.093,'metal',black);
  const y=villa?F+H+.16:F;
  const bx=villa?.781:-1.943;
  const bed=prop(deck(bx,-1.972,upstairs||floor),bx,y+.224,-1.972,2.088,.448,2.392,'wood',oak);
  const mattress=prop(bed,bx,y+.56,-1.972,2.026,.224,2.308,'fabric',paint);
  for(const s of sides)prop(mattress,bx+s*.487,y+.766,-2.719,.858,.188,.54,'fabric',ivory);
  // Brick flue, overhanging coping and terracotta pot.
  let flue=deck(.57*X,-.54*Z);
  const courses=Math.ceil((top+pitch*X*.43+.7-F)/.81);
  for(let i=0;i<courses;i++)flue=put(flue,.57*X,F+.405+i*.81,-.54*Z,.729,.806,.777,'brick',brick,'frame');
  const cap=put(flue,.57*X,F+.81*courses+.072,-.54*Z,.891,.144,.928,'concrete',stone,'trim');
  put(cap,.57*X,F+.81*courses+.268,-.54*Z,.38,.248,.39,'brick',0xaa5736,'trim');
}
