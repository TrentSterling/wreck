import {waterfront} from './waterfront.js?v=54'
import * as T from './three.module.js';

import {districts,streets} from './layout.js?v=60';

// Build static terrain and instanced, movable pieces in the same coordinate frame.
// Only send collision dimensions and attachment IDs across the worker boundary.
export function buildStreet(scene, solid) {
  const steps=buildStreetSteps(scene,solid)
  let step
  do{step=steps.next()}while(!step.done)
  return step.value
}

// Keep identical random streams across synchronous and time-sliced builds.
export function* buildStreetSteps(scene,solid){
  let seed = 592715;
  const rand = (min=0,max=1) => (seed = Math.imul(1664525,seed)+1013904223>>>0)/4294967296*(max-min)+min;
  const pick = a=>a[Math.floor(rand(0,a.length))];
  const V=(...args)=>new T.Vector3(...args), C=c=>new T.Color(c);
  const group=new T.Group(); group.name='Sycamore Avenue'; scene.add(group);
  function finish(task){
    let step
    do{step=task.next()}while(!step.done)
    return step.value
  }
  function bitmap(...args){return finish(bitmapSteps(...args))}
  function* bitmapSteps(width,height,fn,linear=false){
    const cn=document.createElement('canvas');cn.width=width;cn.height=height;
    const ctx=cn.getContext('2d'),task=fn(ctx,width,height);if(task?.next)yield* task;
    const t=new T.CanvasTexture(cn);
    t.wrapS=t.wrapT=T.RepeatWrapping;
    if(!linear)t.colorSpace=T.SRGBColorSpace;
    t.anisotropy=4;
    return t;
  };
  // Tileable octave noise, used both for the rolling cloud cover and lawn.
  const N=256, base=Float32Array.from({length:N*N},()=>rand());
  function noise(x,y,n=256){
    const i=Math.floor(x), j=Math.floor(y);
    let a=x-i,b=y-j;a*=a*(3-2*a);b*=b*(3-2*b);
    const p=i&(n-1),q=(i+1)&(n-1),s=(j&(n-1))*N,t=((j+1)&(n-1))*N;
    return (base[s+p]*(1-a)+base[s+q]*a)*(1-b)+(base[t+p]*(1-a)+base[t+q]*a)*b;
  }
  function pixels(...args){finish(pixelsSteps(...args))}
  function* pixelsSteps(ctx,n,gen,grade){
    const data=ctx.createImageData(n,ctx.canvas.height),p=data.data;
    for(let y=0,k=0;y<ctx.canvas.height;y++){
      if(y&&!(y%32)&&n>=512)yield;
      for(let x=0;x<n;x++,k+=4){
        p[k]=p[k+1]=p[k+2]=gen(x,y);p[k+3]=255;
        if(grade)grade(x,y,p,k);
      }
    }
    ctx.putImageData(data,0,0);
  }
  // Warp the low octaves once. Billows, their shadow sample and a higher
  // layer of wind-stretched ice clouds all reuse this mipmapped field.
  const cloudMap=yield* bitmapSteps(512,512,(g,n)=>pixelsSteps(g,n,(x,y)=>{
    const a=x+36*(noise(x/32+3.7,y/32,16)-.5)+10*(noise(x/8,y/8,64)-.5);
    const b=y+36*(noise(x/32,y/32+7.1,16)-.5)+10*(noise(x/8+17,y/8,64)-.5);
    return 255*(.48*noise(a/64,b/64,8)+.24*noise(a/32,b/32,16)+
      .14*noise(a/16,b/16,32)+.079*noise(a/8,b/8,64)+.04*noise(a/4,b/4,128)+.021*noise(x/2,y/2,256));
  }),true);
  const sky=new T.Mesh(new T.SphereGeometry(1,32,16),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,uniforms:{cloud:{value:cloudMap},horizon:{value:scene.fog?.color||C(0xc7dff1)}},
    vertexShader:`varying vec3 dir;
      void main(){dir=position;gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;}`,
    fragmentShader:`varying vec3 dir;
      uniform sampler2D cloud;
      uniform vec3 horizon;
      void main(){
        vec3 d=normalize(dir),sun=normalize(vec3(-17.,33.,-51.));
        float h=max(0.,d.y),mu=clamp(dot(d,sun),0.,1.);
        float air=smoothstep(.0,.43,h);
        vec3 skyBlue=mix(vec3(.084,.202,.396),vec3(.022,.081,.217),smoothstep(.16,.94,h));
        vec3 sky=mix(horizon,skyBlue,pow(air,.46));
        sky+=vec3(.31,.185,.07)*pow(mu,8.0)*(.4+.6*air);
        // Project toward two shallow domes to compress clouds at the skyline.
        vec2 wisps=mat2(.8,.6,-.6,.8)*d.xz*vec2(.108,.53)/(.30+h)+vec2(.15,.31);
        float veil=smoothstep(.515,.74,texture2D(cloud,wisps).r);
        sky=mix(sky,vec3(.87,.926,.986),veil*air*.32);
        vec2 uv=d.xz*.236/(.19+h)+vec2(.145,.15);
        float body=texture2D(cloud,uv).r;
        float shade=texture2D(cloud,uv+sun.xz*.033).r;
        float fleck=texture2D(cloud,uv*3.71+.348).r;
        float density=body+.14*(fleck-.5);
        float cover=smoothstep(.499,.614,density)*smoothstep(.038,.27,h);
        // Warm light catches the thin rim. The side facing away from
        // the sun stays cool and darker than the upper, illuminated lobes.
        float rim=1.-smoothstep(.548,.664,density);
        float light=smoothstep(-.093,.132,body-shade+.38*(density-.57)+.12*(fleck-.5));
        vec3 puff=mix(vec3(.248,.288,.366),vec3(.949,.862,.759),light);
        puff=mix(puff,vec3(1.,.953,.842),rim*(.23+.7*mu*mu));
        vec3 rgb=mix(sky,puff,.97*cover);
        float chord=length(d-sun);
        float disc=1.-smoothstep(.010,.010+max(.0005,fwidth(chord)),chord);
        float halo=(.19*pow(mu,62.)+.48*exp(-chord*24.))*(1.-.66*cover);
        rgb=mix(rgb,vec3(1.,.913,.726),halo);
        rgb=mix(rgb,vec3(1.,.989,.902),disc*(1.-.83*cover));
        gl_FragColor=vec4(rgb,1.);
        #include <colorspace_fragment>
      }`,toneMapped:false
  }));sky.frustumCulled=false;sky.renderOrder=100;group.add(sky);

  // Bake dirt into the existing maps once, leaving the street layout's seed,
  // draw count and depth surfaces unchanged. A separate stream drives scuffs.
  let grimeSeed=446610;
  const wear=(lo=0,hi=1)=>(grimeSeed=Math.imul(1664525,grimeSeed)+1013904223>>>0)/4294967296*(hi-lo)+lo;
  const sat=x=>Math.max(0,Math.min(1,x));
  function crack(g,x,y,angle,length,width,fork=true){
    g.beginPath();g.moveTo(x,y);
    const arms=[];
    for(let j=0;j<length;j++){
      const a=angle+wear(-.72,.72),step=wear(2,7);
      angle+=wear(-.23,.23);
      x+=Math.cos(a)*step;y+=Math.sin(a)*step;
      g.lineTo(x,y);
      if(fork&&j%10===5)arms.push([x,y,a+(wear()<.5?-1:1)*wear(.6,1.35)]);
    }
    g.strokeStyle='#4636273d';g.lineWidth=width*3;g.stroke();
    g.strokeStyle='#231e1baa';g.lineWidth=width;g.stroke();
    for(const [u,v,a] of arms)crack(g,u,v,a,Math.floor(wear(4,14)),width*.54,false);
  }
  yield;
  const turf=yield* bitmapSteps(512,512,function*(g,n){
    // Patchy yellow blades give way to warmer bare earth at the dry end.
    yield* pixelsSteps(g,n,(x,y)=>128+60*noise(x/64,y/64,8)+27*noise(x/16,y/16,32)+27*noise(x/4,y/4,128)+rand(-32,32)+7*Math.sin(4*Math.PI*x/n),
      (x,y,p,i)=>{
        const dry=noise((x+72)/32,(y-45)/32,16)*.64+noise(x/8,y/8,64)*.23+wear()*.13;
        const straw=sat((dry-.54)*4.4),dirt=sat((dry-.69)*6);
        p[i]+=39*straw-29*dirt;p[i+1]-=22*straw+57*dirt;p[i+2]+=9*straw+16*dirt;
      });
    for(let i=0;i<11500;i++){
      if(!(i%2048))yield;
      g.strokeStyle=rand()<.5?'#f9ffc54a':'#183e1538';let x=rand(0,n),y=rand(0,n);
      g.beginPath();g.moveTo(x,y);g.lineTo(x+rand(-2,2),y-rand(1,5));g.stroke();
    }
    // Dead leaves and fine twig litter.
    for(let i=0;i<155;i++){
      const x=wear(0,n),y=wear(0,n);
      g.fillStyle=wear()<.57?'#89632893':'#cfb351a3';
      g.beginPath();g.ellipse(x,y,wear(1.1,3),wear(.45,1.4),wear(0,3.14),0,6.284);g.fill();
    }
  });
  yield;
  const road=yield* bitmapSteps(768,512,function*(g,n){
    // The grain is isotropic. Four longitudinal wheel tracks pass through
    // lighter aggregate and change in strength across the lane.
    yield* pixelsSteps(g,n,(x,y)=>{
      const u=x/n,v=y/512;
      const gravel=noise(u*128,v*128,128),stone=rand(-51,47);
      const axle=Math.abs(Math.abs(y%256-128)-55);
      const rut=sat(1-axle/29);
      return 150+39*noise(u*8,v*8,8)+19*noise(32*u,32*v,32)+37*gravel+stone
        -rut*35*(.64+noise(u*4,v*4,4)*.46)-(stone<-35&&gravel<.5?52:0);
    },(x,y,p,k)=>{
      const u=x/n,v=y/512;
      const edge=sat((Math.abs(v-.5)-.39)*10);
      const soil=edge*(.6+noise(u*64,v*64,64))*(.45+wear());
      p[k]-=10*soil;p[k+1]-=36*soil;p[k+2]-=54*soil;
      const oil=noise(16*u,16*v,16)*.76+noise(64*u,64*v,64)*.18+wear(-.04,.04);
      const stain=sat((oil-.759)*12)*.35;
      p[k]*=1-stain;p[k+1]*=1-stain;p[k+2]*=1-.86*stain;
    });
    for(let i=0;i<18;i++){
      let x=rand(0,768),y=rand(0,512),a=rand(0,6.28);g.lineWidth=rand(.45,2.1);g.strokeStyle='#221f21a6';
      g.beginPath();g.moveTo(x,y);for(let j=0;j<16;j++){a+=rand(-.66,.66);x+=Math.cos(a)*rand(1,6);y+=Math.sin(a)*rand(1,6);g.lineTo(x,y);}g.stroke();
    }
    for(let i=0;i<12;i++){g.fillStyle='#fffceb19';g.fillRect(rand(0,768),rand(0,510),rand(5,117),rand(.4,2.4));}
    for(let i=0;i<5;i++)crack(g,wear(52,701),wear(85,435),wear(0,6.28),Math.floor(wear(22,39)),wear(1.1,2.15));
    // Faint overlapping rubber streaks, each made from individual tread lines.
    for(const [x,y,slope] of [[208,92,-.085],[435,299,.19]]){
      for(let j=0;j<16;j++){
        g.beginPath();g.moveTo(x+wear(-44,21),y+j);
        g.quadraticCurveTo(x+75,y+j+slope*31,x+wear(105,183),y+j+slope*153);
        g.strokeStyle='#100f1624';g.lineWidth=wear(.5,2);g.stroke();
      }
    }
  });
  yield;
  const cement=bitmap(128,128,(g,n)=>pixels(g,n,(x,y)=>173+58*noise(x/16,y/16,8)+22*noise(x/4,y/4,32)+rand(-42,25)));
  // Chipped enamel and flaking road paint. Project the latter in street metres
  // so a stop bar and a fifty-metre lane line wear at the same scale.
  const enamel=bitmap(128,128,(g,n)=>pixels(g,n,(x,y)=>{
    const soot=noise(x/4,y/32,4);
    return 224+wear(-14,21)+24*noise(x/16,y/16,8)-sat((soot-.6)*4)*53-(wear()<.027?74:0);
  }));
  const stripe=bitmap(256,256,(g,n)=>pixels(g,n,()=>wear(170,255),(x,y,p,k)=>{
    const chip=.48*noise(x/16,y/16,16)+.33*noise(x/4,y/4,64)+.19*wear();
    p[k+3]=chip<.29?0:255;
  }));
  const shadow=bitmap(64,64,g=>{
    const gradient=g.createRadialGradient(32,32,1,32,32,32);gradient.addColorStop(0,'#101610a9');gradient.addColorStop(.55,'#172b2148');gradient.addColorStop(1,'#16271c00');g.fillStyle=gradient;g.fillRect(0,0,64,64);
  });
  // Broad paved areas use one combined mesh per surface. Independent UV scales
  // keep the grain, curb lines and wheel tracks aligned at every intersection.
  yield;
  const concrete=bitmap(256,256,(g,n)=>{
    pixels(g,n,(x,y)=>{
      const edge=Math.min(x,y,n-1-x,n-1-y);
      const dirt=sat(1-edge/23)*noise(x/8,y/8,32);
      const body=170+63*noise(x/32,y/32,8)+24*noise(x/4,y/4,64);
      return body+rand(-23,20)-dirt*89-(wear()<.024?wear(35,114):0);
    },(x,y,p,k)=>{
      const rust=sat((noise(x/16,y/16,16)+wear(-.14,.07)-.73)*3);
      p[k]-=16*rust;p[k+1]-=40*rust;p[k+2]-=64*rust;
    });
    // Chipped joints and mortar dust. A short diagonal split avoids a continuous
    // repeated line across adjoining tiles when the instanced slabs rotate.
    g.fillStyle='#413c3382';g.fillRect(0,0,3,n);g.fillRect(0,n-3,n,3);
    g.fillStyle='#fff6e976';g.fillRect(3,0,1,n);g.fillRect(0,n-4,n,1);
    g.fillStyle='#675f5336';g.fillRect(0,0,n,4);g.fillRect(n-5,0,5,n);
    for(let i=0;i<115;i++){
      g.fillStyle=wear()<.5?'#5d544572':'#87817067';
      const u=wear(0,n),size=wear(.4,4);
      g.fillRect(u,n-size*1.65,wear(.5,3),size);g.fillRect(0,u,size,wear(.5,2));
    }
    crack(g,2,47,.53,16,1.05);
  });
  const land=new Map();
  function patch(tex,tint,x,z,w,d,du,dv,y=0,turn=false){
    if(!land.has(tex))land.set(tex,{v:[],uv:[],rgb:[],index:[]});
    const {v,uv,rgb,index}=land.get(tex),i=v.length/3,c=C(tint);
    v.push(x-w/2,y,z+d/2,x+w/2,y,z+d/2,x+w/2,y,z-d/2,x-w/2,y,z-d/2);
    if(turn)uv.push(du,0,du,dv,0,dv,0,0);else uv.push(0,0,du,0,du,dv,0,dv);
    for(let j=0;j<4;j++)rgb.push(c.r,c.g,c.b);
    index.push(i,i+1,i+2,i+2,i+3,i);
  }
  const unit=new T.BoxGeometry(),plane=new T.PlaneGeometry(),pole=new T.CylinderGeometry(.44,.55,1,6);
  yield;
  const hill=new T.IcosahedronGeometry(1,1),leaf=new T.SphereGeometry(1,7,4),bud=new T.OctahedronGeometry(1,0);
  const worldMat=new T.MeshLambertMaterial(),finishMat=new T.MeshLambertMaterial({map:enamel}),cementMat=new T.MeshLambertMaterial({map:cement});
  const shadowMat=new T.MeshBasicMaterial({map:shadow,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-.5,polygonOffsetUnits:-2});
  const paintMat=new T.MeshLambertMaterial({map:stripe,alphaTest:.43,polygonOffset:true,polygonOffsetFactor:-.5,polygonOffsetUnits:-2});
  paintMat.onBeforeCompile=s=>{
    s.vertexShader=s.vertexShader.replace('#include <uv_vertex>',
      '#include <uv_vertex>\n vMapUv=(instanceMatrix*vec4(position,1.)).xz*.38;');
  };
  const batches=new Map(),pieces=[],refs=[];
  group.userData.pieces=refs;
  let owner=-1;
  function part(kind,x,y,z,w,h,d,parent=-1){
    owner=pieces.length;pieces.push({kind,x,y,z,w,h,d,parent});refs.push([]);
    return owner;
  }
  function add(key,geo,x,y,z,w,h,d,c,rotation=0,mat=worldMat,shadows=true){
    // Spatial batches keep the camera and shadow pass from submitting
    // every sidewalk and tree in the city. Keep the assigned key on refs.
    if(key==='walk'||key==='grass'||key==='canopies'||key==='tubes'||key==='pipe'||key==='flowers'||key==='twigs')
      key+='@'+Math.floor((x+150)/100)+','+Math.floor((z+152)/94)
    if(!batches.has(key))batches.set(key,{geo,mat,shadows,entries:[]});
    const q=rotation?.isQuaternion?rotation:new T.Quaternion().setFromAxisAngle(V(0,1,0),rotation);
    if(owner>=0)refs[owner].push([key,batches.get(key).entries.length]);
    batches.get(key).entries.push([new T.Matrix4().compose(V(x,y,z),q,V(w,h,d)),C(c)]);
  }
  const flat=new T.Quaternion().setFromAxisAngle(V(1,0,0),-Math.PI/2);
  const ao=(x,z,w,d,y=.009)=>add('contact',plane,x,y,z,w,d,1,0xffffff,flat,shadowMat,false);
  const box=(x,y,z,w,h,d,c)=>add('furniture',unit,x,y,z,w,h,d,c,0,finishMat);
  const mark=(x,z,w,d,c,y=.004)=>add('paint',plane,x,y,z,w,d,1,c,flat,paintMat,false);
  function branch(start,end,r,c=0x654634){
    const dir=end.clone().sub(start),m=end.clone().add(start).multiplyScalar(.5);
    add('tubes',pole,m.x,m.y,m.z,r,dir.length(),r,c,new T.Quaternion().setFromUnitVectors(V(0,1,0),dir.normalize()),finishMat);
  }

  // Alternate yellow lane dashes with zebra crossings and stop bars. The
  // east-west strips own the pavement inside intersections.
  const chalk=0xeee8d9,gold=0xffc855;
  function lanes(x,z,vertical){
    const L=vertical?56:60,paint=(u,v,w,d,c)=>vertical?mark(x+v,z+u,d,w,c):mark(x+u,z+v,w,d,c);
    const n=vertical?10:11;
    for(let k=0;k<n;k++)paint((k-(n-1)/2)*4.02,0,2.24,.105,gold);
    for(const side of [-1,1]){
      const end=L/2-5.11;
      for(let k=-4;k<=4;k++)paint(end*side,k*.842,1.78,.41,chalk);
      paint((end-1.56)*side,(vertical?-1:1)*side*1.91,.25,3.63,chalk);
      paint(0,3.76*side,L-13,.064,chalk);
    }
  }
  for(let i=-2;i<=3;i++){
    const x=60*i-30,z=56*i-40;
    patch(road,0x757984,0,z,308,8,28,1);
    for(let j=-2;j<=2;j++){
      const u=60*j,v=56*j-12;
      patch(road,0x737982,x,v,8,48,4.5,1,0,true);
      lanes(u,z,false);lanes(x,v,true);
    }
  }
  const lawn=0x9aca61,sidewalk=0xf1e9d7,curb=0xe9e4dc;
  // Complementary fracture surfaces. The halves share one intact collider until
  // disturbed. UVs meet across the joint so the cut only appears when separated.
  const slabMat=new T.MeshLambertMaterial({map:concrete});
  const outline=[[-1,1],[-1,-1],[-.36,-1],[-.1,-.42],[.105,-.25],[0,0],[-.105,.25],[.1,.42],[.36,1]];
  function slabGeometry(side){
    const loop=outline.map(([x,z])=>new T.Vector2(x*side,z*side)),points=[],uv=[];
    function face(a,b,c,ay,by=ay,cy=ay){
      for(const [i,y] of [[a,ay],[b,by],[c,cy]]){
        const v=loop[i];points.push(v.x*.999,y*.038,v.y*.999);
        uv.push((v.x+1)/2,(v.y+1)/2);
      }
    }
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(loop,[])){
      face(c,b,a,1);face(a,b,c,-1);
    }
    for(let i=0;i<loop.length;i++){
      const j=(i+1)%loop.length;
      face(i,j,j,-1,1,-1);face(i,i,j,-1,1,1);
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(points,3));
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    geo.computeVertexNormals();return geo;
  }
  // Draw a cheap intact surface across town. Only loose slabs pay for the
  // angular inner faces and exposed aggregate on the fracture line.
  for(const i of [0,1]){
    const mesh=new T.InstancedMesh(slabGeometry(i?-1:1),slabMat,384);
    mesh.name='Scenery / slab '+i;
    for(let j=0;j<mesh.count;j++)mesh.setColorAt(j,C(sidewalk));
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.frustumCulled=false;mesh.count=0;mesh.receiveShadow=true;group.add(mesh);
  }
  function paving(x,z,w,d){
    patch(road,0x9a846b,x,z,w,d,w/2,d/2,-.004);
    for(let u=1-w/2;u<w/2;u+=2)for(let v=1-d/2;v<d/2;v+=2){
      const xx=x+u,zz=z+v;
      const tile=part('tile',xx,.031,zz,2,.076,2);
      const turn=((xx+zz/2)&3)*Math.PI/2;
      pieces[tile].turn=turn;
      add('walk',unit,xx,.031,zz,1.998,.076,1.998,C(sidewalk).multiplyScalar(wear(.84,1.035)),turn,slabMat,false);
      part('split',xx,.031,zz,2,.076,2,tile);
      pieces[owner].turn=turn;
      owner=-1;
    }
  }
  const ledge=(x,z,w,d)=>add('edging',unit,x,.033,z,w,.094,d,curb,0,cementMat,false);
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
    if(j===-2)yield;
    const x=i*60,z=j*56-12;
    patch(road,0xada9a1,x,z,48,4,6,.5);
    for(const s of [-1,1]){
      paving(x,z+s*23,52,2);
      paving(x+s*25,z,2,44);
      ledge(x,z+23.9*s,51.99,.19);
      ledge(x+25.9*s,z,.19,47.57);
      ledge(x,z+22.044*s,48,.085);
      ledge(x+24.044*s,z,.085,43.98);
      // Narrow inset drain grates along the gutter.
      for(let k=0;k<9;k++)mark(x+12.2*s+k*.061,z+24.113*s,.039,.185,0x353c44);
    }
    if((i+j)%2===0)for(const s of [-1,1]){
      // End bars mark the corners where the rear alleys meet the sidewalks.
      mark(x+23.8*s,z,.12,3.34,chalk);
    }
  }
  yield;
  waterfront(scene,cloudMap);
  // Keep the north shore clear without changing the city seed.
  for(const s of [-1,1]){
    if(s>0)patch(turf,lawn,0,-12+s*226,506,164,63,20);
    patch(turf,lawn,203.5*s,-12,99,288,12,36);
    for(let k=-7;k<=7;k++){
      const x=k*25+rand(-6,6),scale=rand(17,32);
      const farZ=-12+s*rand(175,202),peak=rand(18,43),hue=pick([0x648671,0x71906c,0x74927e]);
      if(s>0)add('ridges',hill,x,-9,farZ,scale*1.6,peak,scale,hue,0,worldMat,false);
      add('ridges',hill,s*rand(185,214),-9,x-12,scale,rand(17,39),scale*1.6,pick([0x648671,0x71906c,0x74927e]),0,worldMat,false);
    }
  }

  // All street-name blades share one texture atlas and draw call. Both
  // directions are readable since each sign has a separate reverse face.
  const labels=['1st Ave','2nd Ave','3rd Ave','4th Ave','5th Ave','6th Ave',...streets.map(s=>s+' St')];
  yield;
  const atlas=bitmap(512,1536,g=>{
    g.font='bold 76px sans-serif';g.textBaseline='middle';g.textAlign='center';
    labels.forEach((name,k)=>{
      g.fillStyle=k<6?'#0d5361':'#0b6b57';g.fillRect(0,k*128,512,128);
      g.strokeStyle='#dbfaed';g.lineWidth=4;g.strokeRect(7,k*128+7,498,114);
      g.fillStyle='#f6fff5';g.fillText(name,256,k*128+66,444);
    });
  });
  atlas.wrapS=atlas.wrapT=T.ClampToEdgeWrapping;
  const signMat=new T.MeshLambertMaterial({map:atlas});
  const signs=new T.PlaneGeometry(),rows=[];
  signMat.onBeforeCompile=s=>{
    s.vertexShader='attribute float labelRow;\n'+s.vertexShader.replace('#include <uv_vertex>',
      '#include <uv_vertex>\n vMapUv.y=(11.0-labelRow+vMapUv.y*.984+.008)/12.0;');
  };
  function blade(x,y,z,k,axis){
    box(x,y,z,axis?.08:1.74,.435,axis?1.74:.08,0x3d4b56);
    for(const s of [-1,1]){
      const yaw=axis?s*Math.PI/2:s<0?Math.PI:0;
      add('signs',signs,x+(axis?s*.046:0),y,z+(axis?0:s*.046),1.745,.438,1,0xffffff,yaw,signMat,false);
      rows.push(k);
    }
  }
  function lamp(x,z,s,i,j){
    const height=6.83;
    part('lamp',x,height/2,z,.19,height,.19);
    branch(V(x,0,z),V(x,height,z),.154,0x394b55);
    branch(V(x,height,z),V(x,height+.61,z+s*.88),.103,0x4d5e6a);
    branch(V(x,height+.61,z+s*.88),V(x,height+.61,z+s*2.23),.095,0x4d5e6a);
    branch(V(x,.04,z),V(x,.78,z),.245,0x38454c);
    box(x,height+.56,z+s*2.34,.39,.165,.84,0x344150);
    add('bulbs',unit,x,height+.451,z+s*2.35,.334,.06,.733,0xffefb8);
    let nearest=Infinity;
    for(const site of districts){
      const range=(site.x-x)**2+(site.z-z)**2;
      if(range<nearest){nearest=range;pieces[owner].lot=site.id}
    }
    ao(x,z,1,1,.073);
    if(i!==undefined){blade(x,3.42,z,j+6,false);blade(x,3.895,z,i,true);}
    pieces[owner].arm=s;owner=-1;
  }
  for(let i=0;i<6;i++)for(let j=0;j<6;j++){
    const x=60*i-150,z=56*j-152,s=i===5?-1:1,t=j===5?-1:1;
    lamp(x+s*5.17,z+t*4.58,-t,i,j);
    if(i!==5&&j!==0)lamp(x+19.35,z-4.45,1);
  }
  const barrel=new T.CylinderGeometry(.5,.5,1,12),dome=new T.SphereGeometry(1,10,6);
  function hydrant(x,z,s){
    part('hydrant',x,.49,z,.45,.86,.42);
    const red=0xd63428,gold=0xf4bd3e,iron=0x494e51;
    const ring=(y,w,h,c)=>add('pipe',barrel,x,y,z,w,h,w,c,0,finishMat);
    ring(.14,.405,.14,iron);ring(.44,.32,.54,red);ring(.73,.38,.088,gold);
    add('pipe dome',dome,x,.77,z,.183,.146,.183,red);
    ring(.926,.11,.072,iron);
    for(const sign of [-1,1]){
      branch(V(x+sign*.12,.55,z),V(x+sign*.257,.55,z),.169,red);
      branch(V(x+sign*.237,.55,z),V(x+sign*.287,.55,z),.184,gold);
      branch(V(x+sign*.28,.55,z),V(x+sign*.316,.55,z),.074,iron);
    }
    branch(V(x,.43,z+.11*s),V(x,.43,z+.224*s),.202,gold);
    branch(V(x,.43,z+.22*s),V(x,.43,z+.256*s),.118,iron);
    ao(x,z,.94,.94,.072);owner=-1;
  }
  function powerPole(x,z){
    const h=7.95;
    part('pole',x,h/2,z,.245,h,.245);
    branch(V(x,.038,z),V(x,h,z),.25,0x714c32);
    for(let i=0;i<3;i++)branch(V(x,1.4+i*.154,z),V(x,1.55+i*.154,z),.267,i%2?0x282c35:0xefa82f);
    box(x,h-.37,z,2.22,.154,.13,0x9b6b40);
    for(const s of [-1,1]){
      branch(V(x,h-1.26,z),V(x+.89*s,h-.38,z),.066,0x59656a);
      for(const k of [.58,.94]){
        branch(V(x+k*s,h-.3,z),V(x+k*s,h,z),.065,0x56686f);
        for(let j=0;j<3;j++)add('pipe',barrel,x+k*s,h-.13+j*.069,z,.139,.055,.139,0x96c5bb);
      }
    }
    add('pipe',barrel,x-.29,h-1.56,z,.436,.73,.436,0x8a9ea2);
    for(const y of [h-1.92,h-1.2])add('pipe',barrel,x-.29,y,z,.464,.062,.464,0x4b666f);
    ao(x,z,1,1,.073);owner=-1;
  }
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
    for(const s of [-1,1])hydrant(60*i+s*4.75,56*j-12+s*23.52,s);
    powerPole(60*i+20.35,56*j+11.51);
  }
  signs.setAttribute('labelRow',new T.InstancedBufferAttribute(new Float32Array(rows),1));
  // A small, reusable foliage texture and leaf sprays keep the canopies
  // legible at street level without individual geometry for each leaf.
  yield;
  const dappling=bitmap(128,128,(g,n)=>{
    pixels(g,n,(x,y)=>172+81*noise(x/16,y/16,8)+rand(-6,5));
    for(let j=0;j<720;j++){
      g.fillStyle=rand()<.45?'#37472759':'#fffdeea2';
      g.beginPath();g.ellipse(rand(0,n),rand(0,n),rand(1.6,3.4),rand(.65,1.56),rand(-3,3),0,Math.PI*2);g.fill();
    }
  });
  dappling.repeat.set(3,2);dappling.anisotropy=1;
  const leavesMat=new T.MeshLambertMaterial({map:dappling,vertexColors:true});
  // Shared indexed crowns use 40 transformed vertices per clump.
  const attr=leaf.attributes.position,tints=[];
  for(let i=0;i<attr.count;i++){
    const x=attr.getX(i),y=attr.getY(i),z=attr.getZ(i);
    const w=1+.087*Math.sin(x*17+y*9)*Math.cos(z*22+x*8);
    attr.setXYZ(i,x*w,y*w,z*w);const f=.99+y*.32;tints.push(f,f+.018,f);
  }
  leaf.setAttribute('color',new T.Float32BufferAttribute(tints,3));leaf.computeVertexNormals();
  const nrm=leaf.attributes.normal;
  for(let i=0;i<attr.count;i++){
    const v=V().fromBufferAttribute(nrm,i).lerp(V().fromBufferAttribute(attr,i).normalize(),.76).normalize();
    nrm.setXYZ(i,v.x,v.y,v.z);
  }
  const spray=bitmap(96,96,g=>{
    for(let i=0;i<54;i++){
      const a=rand(0,6.283),d=Math.sqrt(rand())*39,x=48+Math.sin(a)*d,y=48+Math.cos(a)*d;
      const width=rand(3,9);
      g.fillStyle=pick(['#f5eebc','#f9ffd6','#b8d794','#efffc6','#cbdc9f']);
      g.beginPath();g.ellipse(x,y,width,width*.5,a+rand(-.7,.7),0,Math.PI*2);g.fill();
    }
  });
  spray.anisotropy=1;
  const sprays=new T.MeshLambertMaterial({map:spray,alphaTest:.47,side:T.DoubleSide});
  const palette=[0x598131,0x739f38,0x618833,0x87a23c,0x3e7744,0x52843f,0x92a23f,0x5c893f,0xc99432];
  function crown(x,y,z,r,h,c,extra=0){
    const s=rand(.87,1.15);
    add('canopies',leaf,x,y,z,r*s,h,r/s,c,rand(0,6.28),leavesMat);
    for(let j=0;j<extra;j++){
      const ay=rand(-.88,.88),ang=j*2.4+rand(-.2,.2),f=Math.sqrt(1-ay*ay);
      const n=V(f*Math.cos(ang),ay,f*Math.sin(ang));
      const q=new T.Quaternion().setFromUnitVectors(V(0,0,1),n);
      q.multiply(new T.Quaternion().setFromEuler(new T.Euler(rand(-.73,.73),rand(-.74,.74),rand(0,6.28))));
      const w=rand(.6,1.0)*r;
      add('twigs',plane,x+n.x*r,y+n.y*h,z+n.z*r,w,w,1,C(c).multiplyScalar(1.35+.33*ay),q,sprays,false);
    }
  }
  const fiber=new T.ConeGeometry(.5,1,4);
  function tree(x,z,h,garden=false){
    const r=h*rand(.185,.25),cy=h*.7,c=C(garden?pick(palette.slice(0,6)):pick(palette));
    const br=V(x,h*.43,z);
    const cut=V(x,.59,z),width=h*.053;
    const stump=part('trunk',x,.295,z,width,.59,width);
    branch(V(x,-.06,z),cut,width*1.18);
    for(let i=0;i<8;i++){
      const a=i*2.4,reach=width*(.38+.24*Math.sin(a));
      add('fibers',fiber,x+Math.sin(a)*width*.29,.56+reach*.35,z+Math.cos(a)*width*.29,width*.29,reach,width*.18,i%2?0xf0bc79:0xbc864e,a);
    }
    for(let k=0;k<5;k++){
      const t=k*1.256637+.37,dx=Math.sin(t)*width,dz=Math.cos(t)*width;
      branch(V(x+dx,-.018,z+dz),V(x+dx*.22,.26,z+dz*.22),width*.39);
    }
    ao(x,z,1.42,1.42);
    const trunk=part('trunk',x,(br.y+.59)*.5,z,width,br.y-.59,width,stump);
    branch(cut,br,width);
    ao(x,z,r*3,r*2.7);
    part('limb',x,cy+.26*r,z,r*1.55,r*1.52,r*1.55,trunk);
    branch(br,V(x,cy+.19*r,z),width*.68);
    crown(x,cy+.26*r,z,r*.91,r,c,5);
    const count=garden?9:5;
    const phase=rand(0,6);
    for(let j=0;j<count;j++){
      const angle=phase+j*2.4,s=rand(.64,.93)*r,y=rand(-.45,.5);
      const p=V(x+Math.sin(angle)*s,cy+y*r,z+Math.cos(angle)*s);
      part('limb',p.x,p.y,p.z,r*.99,r*1.15,r*.99,trunk);
      branch(br,p,h*(j<3?.028:.018));
      const sh=c.clone().multiplyScalar(rand(.83,1.18)+y*.32);
      crown(p.x,p.y,p.z,r*rand(.48,.75),r*rand(.61,.85),sh,garden?11:4);
    }
    owner=-1;
  }
  const tuft=new T.BufferGeometry(),grassMat=new T.MeshLambertMaterial({side:T.DoubleSide});
  tuft.setAttribute('position',new T.Float32BufferAttribute([-.31,0,0,.17,0,0,.34,.84,.1,-.42,0,0,0,0,.14,-.33,.64,-.07, .2,0,.09,.4,0,0,.62,.56,0],3));
  tuft.computeVertexNormals();
  function flowerBed(x,z,color,thick){
    const h=rand(.31,.58),r=rand(.38,.59);
    part('shrub',x,h*.79,z,r*1.63,h*1.55,r*1.54);
    ao(x,z,r*3.1,r*2.86);
    if(thick)crown(x,h*.63,z,r,h,C(color),6);
    else add('hedge',bud,x,h*.67,z,r,h,r*.88,color,rand(0,6.28));
    const bloom=pick([0xff742b,0xffcf49,0xff8e9e,0xfffaed,0xf0505a]);
    for(let j=0;j<(thick?9:3);j++){
      const a=rand(0,6.28),t=rand(.2,.9),radius=rand(.041,.097);
      add('flowers',bud,x+Math.cos(a)*t*r,h*(.68+Math.sqrt(1-t*t)),z+Math.sin(a)*t*r,radius,radius*.73,radius,bloom,0,worldMat,false);
    }
    owner=-1;
  }

  for(const {x,z,kind,facing:f,i,id} of districts){
    if(id%16===0)yield;
    const side=Math.sign(x-i*60),width=side?16.5:15,mid=x+side*.75;
    const home=kind==='ranch'||kind==='villa'||kind==='house',hero=id<3;
    if(home){
      patch(turf,C(lawn).multiplyScalar(rand(.91,1.04)),mid,z,width,20,2,2.55);
      patch(concrete,0xf7ead9,x,z+f*7.95,1.97,4.1,1,3,.012);
      if(hero||rand()<.56)patch(concrete,0xdad8ce,x+f*6.18,z+f*7.88,2.46,4.24,1,2,.012);
      for(const k of [-1,1]){
        const start=hero?2.75:2.37,spacing=hero?.56:.79;
        const color=pick([0x416533,0x527d39,0x608633,0x799631]);
        for(let j=0;j<(hero?5:3);j++){
          const xx=x+k*(start+j*spacing);
          flowerBed(xx,z+f*((hero?5.14:7.02)+rand(-.22,.24)),color,hero);
        }
      }
      if(hero||rand()<.86)tree(x+f*rand(-6.96,-6.57),z+f*rand(7.84,8.96),rand(6.7,9.3),hero);
      if(hero||rand()<.46)tree(x+rand(-4,5),z-f*8.41,rand(7.1,11.9),hero);
      if(hero&&id===2)tree(x+6.93,z+4.5,8.7,true);
      for(let k=0;k<(hero?385:23);k++){
        let u=rand(-7.2,7.2),v=rand(6.11,9.99);
        if(Math.abs(u)<1.06||u>4.88)continue;
        let h=rand(.06,.17);
        add('grass',tuft,x+f*u,.004,z+f*v,h*.75,h,h,pick([0x81a641,0x7a993e,0xafb94e,0x588036]),rand(0,6.28),grassMat,false);
      }
    }else{
      const industrial=['warehouse','foundry','gantry','pier'].includes(kind);
      patch(industrial?road:concrete,industrial?0x928f90:0xd6d4cf,mid,z,width,20,industrial?2:9,industrial?2.5:11);
      if(industrial){
        for(let k=0;k<9;k++)mark(x+f*(1+k*.56),z+f*7.65,.26,1.06,gold);
        for(const k of [-1,1])mark(x+k*5.75,z+f*8.77,.094,2.41,gold);
      }else if(rand()<.83){
        const u=x-5.79*f,v=z+8.14*f;
        patch(turf,lawn,u,v,2.29,2.04,.35,.34,.006);
        tree(u,v,rand(5.42,7.18));
        for(const k of [-1,1])flowerBed(u+k*.64,v+f*.57,0x588236,false);
      }
    }
  }
  yield;
  for(const [map,{v,uv,rgb,index}] of land){
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(v,3));
    geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    geo.setIndex(index);geo.computeVertexNormals();
    const mat=new T.MeshLambertMaterial({vertexColors:true,map});
    const mesh=new T.Mesh(geo,mat);mesh.receiveShadow=true;group.add(mesh);
  }
  yield;
  for(const [key,{geo,mat,entries,shadows}] of batches){
    const mesh=new T.InstancedMesh(geo,mat,entries.length);
    mesh.name='Scenery / '+key;
    entries.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)});
    mesh.castShadow=shadows;mesh.receiveShadow=key!=='ridges'&&key!=='contact';
    mesh.computeBoundingSphere()
    // Trees can fly out of their home cell. Grow bounds on each move.
    if(key.includes('@')&&!key.startsWith('walk@')&&!key.startsWith('grass@')){
      const temp=new T.Sphere()
      mesh.setMatrixAt=function(i,m){
        T.InstancedMesh.prototype.setMatrixAt.call(this,i,m)
        if(m.elements[0]||m.elements[1]||m.elements[2])
          this.boundingSphere.union(temp.copy(geo.boundingSphere).applyMatrix4(m))
      }
    }
    group.add(mesh);
  }
  return pieces;
}
