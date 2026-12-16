import * as T from './three.module.js';
import {buildSledge} from './sledge.js'
export {HAMMER_CYCLE,HAMMER_CONTACT} from './sledge.js'

// Build small, bevelled mechanical parts in local space, then bake to one
// indexed vertex-color mesh per finish. No per-detail draw calls or textures.
const V=T.Vector3, PI=Math.PI, half=PI/2;
const boot=0x252c33, rubber=0x141b22, seam=0x35414a, steel=0x808d92, edge=0xbdc9c8,
orange=0xf36c15, amber=0xffb52b, ivory=0xffeed1, red=0xb43810, teal=0x119c97, mint=0x67ffff, fabric=0x344354;
function beveled(w,h,d,r){
  if(!r)return new T.BoxGeometry(w,h,d);
  r=Math.min(w*.48,h*.48,d*.48,r);
  let g=new T.BoxGeometry(1,1,1,3,3,3),p=g.attributes.position,n=g.attributes.normal,a=new V();
  for(let i=0;i<p.count;i++){
    let x=p.getX(i),y=p.getY(i),z=p.getZ(i);
    a.set(Math.abs(x)>.4?Math.sign(x):0,Math.abs(y)>.4?Math.sign(y):0,Math.abs(z)>.4?Math.sign(z):0).normalize();
    p.setXYZ(i,Math.sign(x)*(w/2-r)+r*a.x,Math.sign(y)*(h/2-r)+r*a.y,Math.sign(z)*(d/2-r)+r*a.z);
    n.setXYZ(i,a.x,a.y,a.z);
  }
  return g;
}
function assembly(materials,fn){
  let sets=materials.map(()=>({pos:[],norm:[],rgb:[],idx:[]})),group=new T.Group();
  function push(g,c,finish=0){
    let b=sets[finish],t=new T.Color(c),offset=b.pos.length/3;
    b.pos.push(...g.attributes.position.array);b.norm.push(...g.attributes.normal.array);
    for(let i=0;i<g.attributes.position.count;i++)b.rgb.push(t.r,t.g,t.b);
    for(let i of g.index.array)b.idx.push(i+offset);
    g.dispose();
  }
  function box(c,x,y,z,w,h,d,r=0,rx=0,ry=0,rz=0,finish=0){
    let g=beveled(w,h,d,r);if(rx)g.rotateX(rx);if(ry)g.rotateY(ry);if(rz)g.rotateZ(rz);
    push(g.translate(x,y,z),c,finish);
  }
  function tube(c,x,y,z,r,d,r2=r,axis='z',finish=1,segments=24){
    let g=new T.CylinderGeometry(r2,r,d,segments);
    if(axis==='z')g.rotateX(half);if(axis==='x')g.rotateZ(-half);
    push(g.translate(x,y,z),c,finish);
  }
  function rod(c,from,to,r,s=r,finish=0){
    let a=new V(...from),b=new V(...to),delta=b.clone().sub(a),mid=a.lerp(b,.5);
    let g=new T.CylinderGeometry(s,r,delta.length(),14);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new V(0,1,0),delta.normalize()));
    push(g.translate(mid.x,mid.y,mid.z),c,finish);
  }
  function glove(x,y,z,side,accent){
    const end=[x+side*.115,y-.22,z+.24],wrist=[x+side*.02,y-.05,z+.039];
    rod(fabric,end,wrist,.088,.055);
    for(let i=0;i<4;i++){
      let t=i*.019;
      rod([rubber,seam,accent,boot][i],[wrist[0]+side*t*.4,wrist[1]-t,wrist[2]+t],[wrist[0]+side*(t+.019)*.4,wrist[1]-t-.019,wrist[2]+t+.019],.057+t*.23,.059+t*.22);
    }
    box(boot,x+side*.016,y,z+.013,.097,.104,.091,.025,.16);
    box(seam,x+side*.049,y,z+.013,.049,.083,.084,.016,.16);
    for(let j=0;j<4;j++){
      let yy=y+.037-j*.023,zz=z-.021+Math.abs(j-1.5)*.005;
      box(rubber,x-side*.015,yy,zz,.09,.024,.042,.009,.04,.26*side,.04*side);
      box(0x3b4347,x+side*.042,yy,zz,.042,.021,.045,.007,.08,.31*side);
      box(0x4d565c,x+side*.06,yy+.003,zz,.011,.015,.026,.003);
    }
    box(boot,x-side*.031,y+.028,z+.023,.038,.054,.083,.016,.64,-.37*side);
    box(seam,x-side*.04,y+.044,z-.004,.03,.03,.044,.012,.54,-.42*side);
    box(accent,x+side*.071,y-.015,z+.031,.005,.04,.015,.002,.24);
  }
  fn(box,tube,rod,glove);
  sets.forEach((s,i)=>{
    if(!s.pos.length)return;
    let g=new T.BufferGeometry();
    for(let [attr,arr] of [['position',s.pos],['normal',s.norm],['color',s.rgb]])g.setAttribute(attr,new T.Float32BufferAttribute(arr,3));
    g.setIndex(s.idx);group.add(new T.Mesh(g,materials[i]));
  });
  return group;
}

export function makeHands(){
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(54,1,.025,4);
  const light=new T.DirectionalLight(0xfff0d6,2.15),rim=new T.DirectionalLight(0xc0dfff,2.25);
  light.position.set(-4,6,2);rim.position.set(2,2,-4);
  scene.add(new T.HemisphereLight(0xfff6ea,0xb1b1c4,1.52),light,rim);
  const materials=[
    new T.MeshStandardMaterial({vertexColors:true,roughness:.69,metalness:.06}),
    new T.MeshStandardMaterial({vertexColors:true,roughness:.37,metalness:.37}),
    new T.MeshBasicMaterial({vertexColors:true,toneMapped:false})
  ];
  const hammer=buildSledge()
  const launcher=assembly(materials,(b,t,r,hand)=>{
    t(boot,0,0,0,.104,.66,.115);
    t(orange,0,0,-.068,.116,.383,.116,'z',0);
    for(let z of [-.287,-.254,.117,.17]){
      t(rubber,0,0,z,.125,.029);
      t(steel,0,0,z,.127,.008);
    }
    t(orange,0,0,-.324,.13,.046,.129,'z',0);
    t(seam,0,0,-.357,.137,.03,.13);
    t(edge,0,0,-.373,.133,.006);
    t(seam,0,0,.143,.132,.041);
    t(orange,0,0,.232,.123,.109,.129,'z',0);
    t(boot,0,0,.306,.142,.052,.14);
    t(steel,0,0,.285,.144,.009);
    t(seam,0,0,.333,.138,.02,.131);
    t(rubber,0,0,.341,.115,.014);
    t(boot,0,0,.349,.088,.01);
    for(let i=0;i<12;i++){
      let a=i*PI/6;
      b(boot,.127*Math.cos(a),.127*Math.sin(a),.31,.034,.032,.066,.005,0,0,a);
      t(steel,.123*Math.cos(a),.123*Math.sin(a),.345,.006,.004,.006,'z',1,6);
    }
    // Stepped armor panels, recessed vents and contrasting enamel bands
    b(red,-.093,0,-.057,.06,.143,.296,.012);
    b(orange,-.1,.003,-.056,.058,.128,.282,.011);
    b(rubber,-.129,.027,-.093,.008,.061,.171,.004);
    for(let j=0;j<6;j++)b(steel,-.133,.027,-.154+j*.024,.01,.042,.011,.002,.29);
    for(let j=0;j<3;j++)b(ivory,-.13,-.004,.012+j*.021,.004,.069,.011,0,-.36);
    for(let z of [-.178,.064])for(let y of [-.045,.048])t(steel,-.131,y,z,.006,.007,.006,'x',1,6);
    for(let z of [-.228,-.212,.091])t(ivory,0,0,z,.118,.01,.118,'z',0);
    b(seam,0,.116,-.051,.076,.039,.349,.007);
    for(let j=0;j<7;j++)b(boot,0,.142,-.196+j*.024,.085,.018,.016,.003);
    b(boot,0,.164,.057,.113,.089,.137,.015);
    b(orange,0,.175,.054,.118,.082,.113,.01);
    b(rubber,0,.174,.113,.096,.058,.018,.007);
    b(0x173436,0,.175,.123,.08,.042,.004);
    for(let j=0;j<5;j++)b(0x9bfadd,-.028+j*.014,.174,.126,.009,.024,.002,.0005,0,0,0,2);
    b(seam,0,.137,-.319,.05,.055,.038,.006);
    b(ivory,0,.155,-.297,.016,.012,.004);
    for(let z of [-.169,.185])b(boot,0,-.165,z,.052,.18,.063,.011);
    hand(-.012,-.174,-.173,-1,orange);hand(0,-.176,.174,1,orange);
    r(boot,[-.107,-.041,.15],[-.142,-.062,.248],.012);
  });
  const grabber=assembly(materials,(b,t,r,hand)=>{
    b(boot,0,0,.02,.234,.192,.424,.036);
    b(teal,0,.005,.045,.238,.2,.297,.028);
    t(boot,0,0,-.18,.124,.071);
    t(mint,0,0,-.224,.095,.026,.091,'z',2);
    t(steel,0,0,-.25,.112,.028);
    for(let i=0;i<3;i++){
      let a=i*2*PI/3+half,x=Math.cos(a),y=Math.sin(a),p=(s,z)=>[x*s,y*s,z];
      r(boot,p(.097,-.14),p(.186,-.25),.034,.028);
      r(teal,p(.186,-.25),p(.15,-.406),.033,.024);
      r(steel,p(.15,-.406),p(.107,-.45),.021,.016,1);
      r(mint,p(.107,-.45),p(.097,-.466),.017,.008,2);
      t(steel,x*.186,y*.186,-.25,.025,.04,.025,'z',1,8);
    }
    b(boot,-.117,.006,.047,.028,.112,.214,.01);
    for(let j=0;j<5;j++)b(mint,-.132,0,-.02+j*.032,.002,.067,.016,0,.35,0,0,2);
    b(rubber,0,.108,.029,.118,.037,.34,.008);
    for(let k=-1;k<=1;k++)t(k===0?mint:steel,k*.033,.131,.018,.012,.211,.012,'z',k===0?2:1);
    t(boot,0,0,.23,.119,.077);t(steel,0,0,.273,.1,.013);t(rubber,0,0,.285,.089,.021);
    t(mint,0,0,.297,.068,.006,.068,'z',2);t(seam,0,0,.301,.053,.004);
    for(let z of [-.096,.163])b(boot,0,-.142,z,.061,.17,.075,.012);
    hand(-.009,-.147,-.096,-1,teal);hand(0,-.154,.163,1,teal);
  });
  // Right hand in a closed guard. The index knuckle leads, the remaining
  // fingers curl under at staggered depths. +Z runs from wrist to elbow.
  const fist=assembly(materials,(b,t,r)=>{
    const enamel=0xf74a25,shadow=0x9c271e,gold=0xffaf27,light=0xb9ffff,slate=0x20283a;
    b(rubber,0,.003,.014,.188,.124,.184,.04);
    b(fabric,.002,.006,.038,.192,.123,.145,.034);
    for(let i=0;i<4;i++){
      const x=(i-1.5)*.046,bend=(i-1.35)*.105,drop=[0,.002,-.005,-.016][i],z=[-.063,-.069,-.061,-.045][i];
      b(rubber,x,drop-.004,z,.046,.119,.087,.018,.12,bend);
      b(seam,x,drop-.052,z+.015,.044,.052,.077,.016,-.29,bend);
      b(boot,x,drop-.056,z+.054,.041,.036,.054,.013,.32,bend);
      b(slate,x,drop+.04,z+.004,.049,.072,.105,.016,.12,bend,0,1);
      b(shadow,x,drop+.042,z,.046,.072,.089,.013,.17,bend);
      b(enamel,x,drop+.051,z-.006,.045,.066,.077,.012,.18,bend);
      b(gold,x,drop+.076,z-.024,.036,.016,.019,.004,.18,bend,0,1);
      b(rubber,x,drop+.078,z+.016,.034,.009,.015,.003,.19,bend);
      b(mint,x,drop+.083,z+.016,.023,.004,.006,.001,.19,bend,0,2);
      b(steel,x,drop+.057,z+.043,.036,.022,.026,.005,.21,bend,0,1);
    }
    // Offset thumb crosses the curled fingers, with a hinged saddle.
    b(slate,-.09,-.02,.014,.077,.09,.137,.028,-.4,.16,.18);
    b(shadow,-.109,-.011,.011,.049,.082,.124,.019,-.4,.16,.18);
    b(enamel,-.119,-.011,.013,.036,.075,.101,.017,-.4,.16,.18);
    t(boot,-.133,-.018,.025,.027,.013,.027,'x',1,10);
    t(steel,-.14,-.018,.025,.019,.006,.019,'x',1,8);
    t(gold,-.144,-.018,.025,.011,.005,.011,'x',1,6);
    b(boot,-.076,-.07,-.057,.067,.063,.11,.022,-.35,-.65,.11);
    b(enamel,-.088,-.065,-.06,.067,.055,.079,.017,-.35,-.65,.11);
    b(rubber,-.025,-.078,-.084,.091,.052,.056,.02,0,.19,-.03);
    // Floating dorsal armor, hexagonal bezel, illuminated power gauge.
    b(slate,0,.056,.039,.171,.046,.113,.015,-.08,0,0,1);
    b(shadow,0,.069,.04,.165,.036,.103,.013,-.08);
    b(enamel,0,.074,.04,.154,.035,.092,.013,-.08);
    for(const side of [-1,1]){
      b(gold,side*.062,.088,.039,.012,.009,.067,.003,-.08,side*-.1,0,1);
      b(ivory,side*.05,.091,.039,.006,.004,.057,.001,-.08,side*-.1);
    }
    for(const [c,y,radius,finish] of [[boot,.094,.048,1],[steel,.098,.041,1],[rubber,.101,.035,1],[mint,.104,.03,2],[teal,.106,.024,1],[light,.108,.015,2]])
      t(c,0,y,.041,radius,.007,radius,'y',finish,8);
    // Compression sleeve, ribbed wrist, flared power cuff.
    t(fabric,0,0,.5,.077,.85,.105,'z',0,16);
    for(let i=0;i<5;i++)t(i===2?amber:boot,0,0,.101+.011*i,.081,.008,.081,'z',0,16);
    t(rubber,0,0,.192,.091,.086,.096,'z',0,12);
    t(steel,0,0,.155,.092,.013,.098,'z',1,12);
    t(mint,0,0,.168,.096,.009,.096,'z',2,12);
    t(slate,0,0,.202,.101,.056,.104,'z',1,12);
    t(gold,0,0,.223,.105,.011,.106,'z',1,12);
    t(slate,0,0,.342,.097,.218,.109,'z',0,12);
    for(let k=0;k<8;k++){
      const ang=PI*k/4,x=Math.sin(ang),y=Math.cos(ang);
      b(shadow,.098*x,.098*y,.324,.075,.023,.205,.01,0,0,-ang);
      b(enamel,.107*x,.107*y,.321,.071,.019,.191,.008,0,0,-ang);
      b(boot,.116*x,.116*y,.327,.035,.01,.121,.004,0,0,-ang);
      for(let j=0;j<3;j++)b(j===0?light:mint,.122*x,.122*y,.288+j*.035,.021,.004,.025,.001,0,0,-ang,2);
      b(steel,.118*x,.118*y,.253,.016,.005,.012,.002,0,0,-ang,1);
    }
    t(boot,0,0,.441,.114,.026,.111,'z',0,12);
    t(steel,0,0,.46,.109,.015,.107,'z',1,12);
  });
  const tools=[hammer,launcher,grabber,fist];
  scene.add(...tools);
  let last=-1,swap=0,phase=0,speed=0;
  const inverseView=new T.Quaternion(),lastView=new T.Quaternion(),turn=new T.Quaternion();
  let dragX=0,dragY=0,tracking=false;
  function update(tool,dt,walking,recoil,holding,aspect,time,view){
    if(tool>3)tool=2;
    if(last!==tool){swap=last<0?0:1;last=tool;tools.forEach((item,i)=>item.visible=i===tool)}
    if(camera.aspect!==aspect){camera.aspect=aspect;camera.fov=54+Math.max(0,1.15-aspect)*19;camera.updateProjectionMatrix()}
    swap=Math.max(0,swap-dt*4.6);
    speed+=(walking-speed)*Math.min(1,dt*10);phase+=dt*speed*10;
    const bob=Math.sin(phase)*speed*.012,sway=Math.sin(time*1.85)*.003+Math.cos(phase*2)*speed*.009;
    const obj=tools[tool],k=Math.max(.55,Math.min(1.06,aspect/1.58));
    if(tool===0&&view){
      // Keep the key aligned with the world's sun while retaining a small
      // camera-space fill. Turning the view sweeps highlights along the steel.
      inverseView.copy(view).invert();
      light.position.set(-17,33,-51).normalize().applyQuaternion(inverseView);
      light.position.y+=.36;
      light.intensity=2.06;rim.intensity=1.39;
      // Follow mouse look with a short, bounded delay. Camera cuts and swaps
      // reseed the spring. The contact pose always remains on the reticle.
      if(tracking&&dt<.12&&Math.abs(view.dot(lastView))>.82){
        turn.multiplyQuaternions(inverseView,lastView);
        const sign=turn.w<0?-1:1,decay=Math.exp(-dt*15);
        dragX=T.MathUtils.clamp(dragX*decay-turn.y*sign*.43,-.045,.045);
        dragY=T.MathUtils.clamp(dragY*decay+turn.x*sign*.35,-.032,.032);
      }else dragX=dragY=0;
      lastView.copy(view);
      tracking=true;
    }else if(tracking){
      light.position.set(-4,6,2);light.intensity=2.15;rim.intensity=2.25;
      tracking=false;dragX=dragY=0;
    }
    if(tool===0){
      obj.userData.pose(recoil,aspect,bob+dragX,sway+dragY,swap)
    }else if(tool===3){
      // Quick extension along the sight line, then ease back to guard.
      const reach=Math.min(1,recoil*1.28),punch=reach*reach*(3-2*reach),twist=Math.sin(PI*reach);
      obj.position.set((.267-.224*punch)*Math.min(k,aspect*.89)+bob*(1-punch),-.145+sway+.104*punch+.012*twist-swap*.44,-.715-.175*punch);
      obj.rotation.set(.56-.25*punch+sway,.47*k-.17*punch,.56-.51*punch+.09*twist+bob);
      materials[2].color.setRGB(1+punch,1,1);
    }else{
      obj.position.set(.377*k+bob,-.282-Math.max(0,1-k)*.08+sway+.017*recoil-swap*.44,-.855+.087*recoil);
      obj.rotation.set(.185+sway+.12*recoil,.31*k+bob,.033+bob+.035*recoil);
      materials[2].color.set(holding?0xffac80:0xffffff);
    }
  }
  return {scene,camera,update};
}
