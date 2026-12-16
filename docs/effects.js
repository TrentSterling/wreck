import {bakeImpacts,impactSound} from './impact-sound.js?v=61'
import * as T from './three.module.js';

// Visual randomness must not consume any part of the simulation's replay stream.
function stream(seed) {
  return (lo=0, hi=1) => {
    seed ^= seed<<13; seed ^= seed>>>17; seed ^= seed<<5;
    return lo + (hi-lo)*((seed>>>0)/4294967296);
  };
}

// A single soft, turbulent opacity field. Every puff samples it at a different
// orientation, and crossfades from a compact plume into the wispy edges.
function cloudTexture(){
  const n=128, data=new Uint8Array(n*n*4), rand=stream(73491);
  const levels=[4,8,16,32,64].map(k=>{
    const field=Float32Array.from({length:k*k},()=>rand(-1,1));
    return (x,y)=>{
      let u=x*k,v=y*k,i=u|0,j=v|0; u-=i;v-=j;
      u*=u*(3-2*u);v*=v*(3-2*v);
      let a=j*k,b=(j+1)%k*k,c=(i+1)%k;
      return (field[a+i]*(1-u)+field[a+c]*u)*(1-v)+(field[b+i]*(1-u)+field[b+c]*u)*v;
    };
  });
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const x=(i+.5)/n,y=(j+.5)/n,d=Math.hypot(x-.5,y-.5)*2;
    let f=0,w=.57;
    for(let level of levels){f+=w*level(x,y);w*=.58;}
    const a=(j*n+i)*4;
    data[a]=Math.min(255,Math.max(0,(1-d*d+f*.65)*230))*Math.max(0,Math.min(1,(1-d)*3));
    data[a+1]=Math.max(0,1-d)**2*255;
    data[a+2]=Math.min(1,Math.max(0,f*.35+.64))*255;
    // A second independent noise field drives eddies at the advancing rim.
    data[a+3]=Math.min(1,Math.max(0,.52+.26*levels[1](y,x)+.13*levels[2](y,x)+.07*levels[4](y,x)))*255;
  }
  let t=new T.DataTexture(data,n,n,T.RGBAFormat);
  t.wrapT=t.wrapS=T.RepeatWrapping;
  t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;
  return t;
}

// Read the existing directional shadow at the four corners of a plume or
// once per flying chip vertex. No depth pass or per-fragment PCF required.
const dustLight=`
  uniform highp sampler2DShadow sunDepth;
  uniform mat4 lightFromWorld;
  uniform vec3 sunDir;
  uniform bool hasSun;
  float sunAt(vec3 p) {
    if(!hasSun)return .76;
    vec3 q=(lightFromWorld*vec4(p,1.)).xyz;
    vec2 edge=smoothstep(vec2(0.),vec2(.055),min(q.xy,1.-q.xy));
    return mix(.7,texture(sunDepth,vec3(q.xy,q.z-.00035)),edge.x*edge.y);
  }`;

function lighting(scene){
  const sun=scene.children.find(o=>o.isDirectionalLight&&o.castShadow);
  const sunDir={value:new T.Vector3(-.65,1,.64).normalize()};
  const uniforms={sunDepth:{value:null},hasSun:{value:false},
    lightFromWorld:{value:sun?.shadow.matrix||new T.Matrix4()},sunDir};
  function sync(renderer){
    const depth=renderer.shadowMap.enabled&&sun?.shadow.map?.depthTexture;
    uniforms.hasSun.value=!!depth&&depth.compareFunction!=null;
    uniforms.sunDepth.value=uniforms.hasSun.value?depth:null;
    if(sun)sunDir.value.subVectors(sun.position,sun.target.position).normalize();
  }
  return {uniforms,sync};
}

function billboards(scene,tex,capacity,additive,camera,light) {
  const quad=new T.PlaneGeometry(1,1);
  const geo=new T.InstancedBufferGeometry();
  geo.index=quad.index; geo.setAttribute('position',quad.attributes.position);geo.setAttribute('uv',quad.attributes.uv);
  function attr(name) {
    const a=new T.InstancedBufferAttribute(new Float32Array(capacity*4),4);
    a.setUsage(T.DynamicDrawUsage);geo.setAttribute(name,a);return a;
  }
  const center=attr('centerSize'), tint=attr('tintOpacity'), shape=attr('shape');
  let mesh=new T.Mesh(geo,new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:additive?T.AdditiveBlending:T.NormalBlending,
    uniforms:{cloud:{value:tex},...light.uniforms},
    vertexShader:`
      ${additive?'':dustLight}
      attribute vec4 centerSize, tintOpacity, shape;
      varying vec4 sampleUV;
      varying vec4 colorA;
      void main(){
        float c=cos(shape.x),s=sin(shape.x);
        vec4 v=modelViewMatrix*vec4(centerSize.xyz,1.);
        vec2 off=position.xy*vec2(1.,shape.y)*centerSize.w;
        v.xy+=mat2(c,s,-s,c)*off;
        sampleUV=vec4(uv,shape.zw);
        colorA=tintOpacity;
        float depth=-v.z;
        colorA.a*=smoothstep(.22,1.75,depth)*(1.-smoothstep(45.,95.,depth));
        // Prevent large billboards engulfing the lens on close-up strikes.
        colorA.a*=1.-smoothstep(.18,1.2,centerSize.w/max(.25,depth))*.79;
        if(colorA.a<.004){gl_Position=vec4(2.,2.,2.,1.);return;}
        ${additive?'':`
        vec3 sunEye=mat3(viewMatrix)*sunDir;
        vec2 corner=mat2(c,s,-s,c)*position.xy;
        vec3 worldOffset=vec3(corner*centerSize.w,0.)*mat3(viewMatrix);
        float lit=sunAt(centerSize.xyz+worldOffset*.83);
        float rim=.86+.58*dot(corner,sunEye.xy)+.25*max(0.,-sunEye.z);
        colorA.rgb*=mix(vec3(.255,.245,.236),vec3(1.16,1.06,.93),lit)*rim;`}
        gl_Position=projectionMatrix*v;
      }`,
    fragmentShader:`
      uniform sampler2D cloud;
      varying vec4 sampleUV;
      varying vec4 colorA;
      void main(){
        vec4 field=texture2D(cloud,sampleUV.xy);
        ${additive?'gl_FragColor=vec4(colorA.rgb,colorA.a*(field.r*.36+field.g));':`
        // Curl a finer octave through the original puff. The transparent
        // edges shear away first as the pressure dissipates.
        vec2 curl=field.ba-vec2(.64,.52);
        float t=sampleUV.z;
        vec2 hot=sampleUV.xy*(1.41+.42*t)+curl*(.39+.47*t)+vec2(sampleUV.w,.17*t);
        vec2 grit=texture2D(cloud,hot).ba;
        float grain=grit.x+.63*grit.y+.41*field.b;
        float density=smoothstep(.91+ .26*t,1.41,grain);
        float fade=field.r*(.19+1.05*density)*colorA.a;
        vec3 tint=colorA.rgb*(.59+.79*grit.y+.53*field.b-.32*field.r);
        gl_FragColor=vec4(tint,min(.53,fade));`}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  }));
  if(!additive)mesh.onBeforeRender=light.sync;
  scene.add(mesh);mesh.renderOrder=additive?5:4;mesh.frustumCulled=false;mesh.visible=false;
  // Bound overdraw, especially when standing inside a collapse. The
  // screen-space footprint matters far more than the number of puffs.
  const look=new T.Quaternion(),view=new T.Vector3()
  let fill=0,scale=1,fx=1,fy=1
  return {
    begin(){
      look.copy(camera.quaternion).invert()
      fx=camera.projectionMatrix.elements[0]
      fy=camera.projectionMatrix.elements[5]
      fill=0
    },
    put(i,p,t) {
      view.set(p.x,p.y,p.z).sub(camera.position).applyQuaternion(look)
      const depth=-view.z
      if(depth<.27||depth>91)return false
      const alpha=p.alpha*(1-t)**1.8*Math.min(1,t*35+.35)
      if(alpha<.012)return false
      const r=Math.min(depth*(additive?1.17:.81),p.radius*(.29+Math.sqrt(t)*.95))
      if(Math.abs(view.x)>depth/fx+r*.8||Math.abs(view.y)>depth/fy+r*.8)return false
      center.setXYZW(i,p.x,p.y,p.z,r)
      tint.setXYZW(i,p.tint.r,p.tint.g,p.tint.b,alpha)
      shape.setXYZW(i,p.angle+p.spin*t,p.ratio,t,p.seed)
      fill+=fx*fy*r*r*p.ratio/(4*depth*depth)
      return true
    },
    finish(n,dt=1) {
      const budget=additive?1.6:3.45
      const target=fill>budget?Math.sqrt(budget/fill):1
      scale=n?Math.min(target,scale+dt*1.65):1
      if(scale<1)for(let i=3;i<4*n;i+=4)center.array[i]*=scale
      geo.instanceCount=n;mesh.visible=n>0
      if(n){
        center.clearUpdateRanges();center.addUpdateRange(0,n*4);
        tint.clearUpdateRanges();tint.addUpdateRange(0,n*4);
        shape.clearUpdateRanges();shape.addUpdateRange(0,n*4);
        center.needsUpdate=tint.needsUpdate=shape.needsUpdate=true;
      }
    }
  };
}

function sound(camera){
  let ctx,bus,noise,clatter,limiter,materialSound,muted=false,nextBird=0;
  const rand=stream(3668), direction=new T.Vector3(),right=new T.Vector3(),forward=new T.Vector3();
  let later=0,hitLater=0,clatterLater=0;
  function unlock(){
    try {
      if(!ctx){
        const WebAudio=window.AudioContext||window.webkitAudioContext;
        if(!WebAudio)return;
        ctx=new WebAudio({latencyHint:'interactive'});
        limiter=ctx.createDynamicsCompressor();limiter.threshold.value=-13;limiter.ratio.value=6;
        limiter.attack.value=.004;limiter.release.value=.2;
        bus=ctx.createGain();bus.gain.value=muted?0:.74;limiter.connect(bus).connect(ctx.destination);
        noise=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate);
        const arr=noise.getChannelData(0);
        for(let i=0;i<arr.length;i++)arr[i]=rand(-1,1);
        // Bake a bed of dozens of uneven, ringing collisions. One voice per
        // avalanche instead of a filter / oscillator tree per splinter.
        clatter=ctx.createBuffer(1,Math.floor(ctx.sampleRate*1.66),ctx.sampleRate);
        const tail=clatter.getChannelData(0);
        for(let i=0;i<92;i++){
          const time=rand()**1.47,offset=Math.floor(time*ctx.sampleRate*1.43);
          const pitch=rand(190,870)*(i%4?1:3.8),length=rand(.032,.19);
          const vol=rand(.13,.48)*(1-time*.8);
          for(let j=0;j<length*ctx.sampleRate;j++){
            const u=j/ctx.sampleRate,phase=u*pitch*6.283;
            tail[offset+j]+=vol*Math.exp(-u*6/length)*Math.min(1,u*1400)*
              (.42*Math.sin(phase)+.22*Math.sin(2.8*phase)+rand(-1,1)*Math.exp(-u*59));
          }
        }
        let breeze=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
        breeze.buffer=noise;breeze.loop=true;filter.type='lowpass';filter.frequency.value=680;gain.gain.value=.033;
        breeze.connect(filter).connect(gain).connect(limiter);breeze.start();
        materialSound=impactSound(ctx,limiter,camera,stream(451911));
        nextBird=ctx.currentTime+rand(4,9);
      }
      if(ctx.state==='suspended')ctx.resume().catch(()=>{});
    }catch{ctx=null;}
  }
  function mute(v){
    muted=v;
    if(bus)bus.gain.setTargetAtTime(v?0:.74,ctx.currentTime,.03);
  }
  function event(point,level=1,pan=0){
    let travel=0,cutoff=20000
    if(point){
      direction.subVectors(point,camera.position);
      const d=direction.length();
      travel=Math.max(0,d-3)*.0029;
      level*=Math.min(1,6/(4+.42*d));
      right.set(1,0,0).applyQuaternion(camera.quaternion);
      forward.set(0,0,-1).applyQuaternion(camera.quaternion);
      pan=.88*direction.normalize().dot(right);
      cutoff=15000/(1+.047*d+2.3*Math.max(0,-direction.dot(forward)));
    }
    const mix=ctx.createGain();mix.gain.value=level;
    if(ctx.createStereoPanner){
      const lr=ctx.createStereoPanner();lr.pan.value=pan;mix.connect(lr).connect(limiter);
    }else mix.connect(limiter);
    const time=ctx.currentTime+travel;
    return function layer(kind,f0,f1,volume,duration,start=0,attack=.002,Q=.75){
      const t=time+start,env=ctx.createGain();let node,osc=kind==='sine'||kind==='triangle',freq;
      if(osc) {
        node=ctx.createOscillator();node.type=kind;freq=node.frequency;node.connect(env);
      } else {
        node=ctx.createBufferSource();node.buffer=kind==='rubble'?clatter:noise;
        const filt=ctx.createBiquadFilter();filt.type=kind==='rubble'?'lowpass':kind;filt.Q.value=Q;
        if(kind==='rubble')node.playbackRate.value=rand(.84,1.22);
        freq=filt.frequency;node.connect(filt).connect(env);
      }
      freq.setValueAtTime(osc?f0:Math.min(f0,cutoff),t);
      freq.exponentialRampToValueAtTime(osc?f1:Math.min(f1,cutoff),t+duration*.85);
      env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(volume,t+attack);
      env.gain.exponentialRampToValueAtTime(.0001,t+duration);env.connect(mix);
      if(osc)node.start(t);else node.start(t,kind==='rubble'?0:rand(0,1));
      node.stop(t+duration+.01);
    };
  }
  function ready(){return !muted&&ctx&&ctx.state==='running';}
  function fire(tool){
    if(!ready())return;
    const play=event();
    if(tool===0){
      play('bandpass',1900,350,.28,.23,0,.045);
    }else if(tool===1){
      play('lowpass',4400,380,1,.42);
      play('triangle',184,51,.5,.28);
      play('bandpass',700,3600,.32,.41,.02,.04);
      play('bandpass',2400,1300,.3,.09,.17);
    }else{
      play('sine',145,580,.14,.23);play('triangle',585,292,.05,.22,.04);
      play('bandpass',1300,900,.13,.22);
    }
  }
  function blast(p){
    if(!ready())return;
    const play=event(p,1.4);
    play('rubble',8200,3400,.72,2.25,.21,.2);
    play('triangle',157,40,.17,.61,.146,.018);
    play('lowpass',7500,850,1.05,.32);
    play('sine',118,29,.82,.77,.013,.014);
    play('lowpass',500,75,2.4,1.85,.015,.027);
    play('bandpass',940,140,.9,1.26,.085,.055);
    play('lowpass',850,160,.53,1.1,.23,.016);
    for(let i=0;i<7;i++)play('bandpass',rand(1500,5100),600,rand(.08,.23),rand(.11,.37),rand(.1,.74));
  }
  function impact(p,m,power,hit){
    if(!ready())return;
    materialSound(p,m,power,hit);
    if(hit){if(ctx.currentTime<hitLater)return;hitLater=ctx.currentTime+.042;}
    else{if(ctx.currentTime<later)return;later=ctx.currentTime+rand(.046,.09);}
    const play=event(p,(hit?.89:.48)*(.24+.76*power)),j=rand(.83,1.17);
    if(power>.73&&ctx.currentTime>clatterLater&&!['glass','fabric','metal'].includes(m)){
      clatterLater=ctx.currentTime+.24;
      play('rubble',4900,1500,hit?.13:.34,hit?.82:1.35,.053,.031);
    }
    if(m==='glass'||m==='metal'){
      const glass=m==='glass';
      play('highpass',glass?3000:1900,5700,.31,glass?.31:.11);
      if(!glass)play('sine',147*j,65,.28,.22);
      let f=glass?rand(1950,2750):rand(480,960);
      for(let i=0;i<(glass?3:2);i++){
        let k=f*rand(.89,2.7);
        play('sine',k,k*.985,.09/(1+i*.35),rand(.15,.57),i?rand(.01,glass?.29:.032):0);
      }
    }else if(m==='wood'||m==='siding'||m==='paint'){
      play('sine',172*j,73,.41,.19);
      play('triangle',290*j,133*j,.24,.129);
      play('bandpass',1250*j,430,.75,.16);
      for(let i=0;i<3;i++)play('bandpass',rand(2000,4200),820,.54,rand(.038,.096),rand(.002,.078));
    }else{
      play('sine',156*j,62,.42,.21);
      if(m==='brick'||m==='concrete')play('lowpass',370,85,1.15,.51,.013,.011);
      play('lowpass',m==='fabric'?720:3500,470,.7,.24);
      if(m!=='fabric')play('bandpass',3500,1300,.28,.38,.05,.015);
    }
  }
  function tick(){
    if(!ready()||ctx.currentTime<nextBird)return;
    nextBird=ctx.currentTime+rand(8,22);
    const play=event(null,.014,rand(-.95,.95)),f=rand(1850,2600);
    play('sine',f,f*1.31,1,.17,0,.04);play('sine',f*1.35,f*.94,.77,.26,.18,.04);
  }
  // Transients are spatialized and limited independently of ordinary debris.
  let nextCreak=0,nextRumble=0,nextShock=0,nextBed=0,nextCrackle=0;
  function creak(p,m,power){
    if(!ready()||ctx.currentTime<nextCreak)return;
    nextCreak=ctx.currentTime+.16;
    const play=event(p,.18+.58*power),f=(m==='metal'?275:139)*rand(.84,1.21);
    play('triangle',f,f*1.49,.14,.48,0,.09);
    play('bandpass',f*2,f*3.23,.42,.55,0,.05,6);
    for(let i=0;i<4;i++)play('bandpass',rand(690,2200),480,.38,.075,rand(.04,.23));
  }
  function rumble(p,power){
    if(!ready()||ctx.currentTime<nextRumble)return;
    nextRumble=ctx.currentTime+.21;
    const play=event(p,.18+.76*power);
    const after=rand(.126,.28),pitch=rand(.85,1.12);
    play('lowpass',730,89,1.72,1.46,.018,.044);
    play('sine',103*pitch,34,.39,.72,.021,.015);
    play('rubble',4100,1400,.7,1.45,.016,.061);
    play('triangle',89*pitch,41,.19*power,.66,after,.021);
    play('lowpass',510,98,1.21*power,1.05,after,.038);
  }
  function whoosh(p,power){
    if(!ready())return;
    const play=event(p,power);
    play('bandpass',311,2530,.85,.26,0,.086);
    play('lowpass',1770,134,.93,.56,.074,.008);
    play('triangle',217,72,.22,.31,.029,.05);
  }
  function shock(p,radius){
    if(!ready()||ctx.currentTime<nextShock)return;
    nextShock=ctx.currentTime+.14;
    const play=event(p,.75+.12*radius);
    play('sine',171,37,1.07,.52,0,.008);
    play('sine',65,30,.66,.92,.061,.02);
    play('bandpass',1700,390,.83,.33,0,.021);
    play('lowpass',520,72,1.97,1.51,.026,.017);
    play('rubble',7000,2750,.63,1.14,.136,.04);
  }
  // A bounded set of persistent voices. Nothing is built per frame. Let a
  // voice fade and stop after it has left earshot or the game is paused.
  const loops=new Map();
  function loop(key,type,hz,amp,pan=0,q=.75){
    const now=ctx.currentTime;
    let voice=loops.get(key);
    if(amp<.0005){
      if(voice){
        voice.gain.setTargetAtTime(0,now,.033);voice.node.stop(now+.18);
        loops.delete(key);
      }
      return;
    }
    if(!voice){
      const osc=type==='triangle'||type==='sawtooth',output=ctx.createGain();
      const node=osc?ctx.createOscillator():ctx.createBufferSource();
      const stereo=ctx.createStereoPanner?.();
      let freq;
      output.gain.value=0;
      if(osc){
        node.type=type;freq=node.frequency;node.connect(output);
      }else{
        const filter=ctx.createBiquadFilter();
        node.buffer=noise;node.loop=true;
        filter.type=type;filter.Q.value=q;freq=filter.frequency;
        node.connect(filter).connect(output);
      }
      if(stereo)output.connect(stereo).connect(limiter);
      else output.connect(limiter);
      freq.value=hz;
      if(osc)node.start();else node.start(now,rand(0,2.9));
      voice={node,freq,gain:output.gain,pan:stereo?.pan};
      loops.set(key,voice);
    }
    voice.freq.setTargetAtTime(hz,now,.058);
    voice.gain.setTargetAtTime(amp,now,.068);
    voice.pan?.setTargetAtTime(pan,now,.05);
  }
  function nearest(list,jet=false){
    let near,d=36*36;
    if(list)for(const p of list){
      if(jet&&!p.jet)continue;
      const r=camera.position.distanceToSquared(p);
      if(r<d){near=p;d=r;}
    }
    return near;
  }
  function ambient(data,dt){
    if(!ctx||!data||!ready()){
      for(const key of loops.keys())loop(key,null,0,0);
      nextBed=0;
      return;
    }
    const now=ctx.currentTime;
    if(now<nextBed)return;
    nextBed=now+.041;
    const storm=data.twister,car=data.fleet?.driving;
    right.set(1,0,0).applyQuaternion(camera.quaternion);
    let strength=0,pan=0;
    if(storm){
      direction.set(storm.x,4,storm.z).sub(camera.position);
      strength=storm.power*Math.max(0,1-direction.length()/71);
      pan=.69*direction.normalize().dot(right);
    }
    const gust=.73+.15*Math.sin(now*2.41)+.12*Math.sin(now*5.68);
    loop('gust','lowpass',132+gust*276,1.84*strength*gust,pan);
    loop('whistle','bandpass',411+gust*460,.52*strength,pan,3);
    loop('roar','triangle',48+gust*21,.18*strength,pan);
    const speed=car?.speed||0,light=car?.kind==='car';
    const ratio=Math.min(1,speed/(light?116:57));
    const revs=(light?53:39)+(light?136:73)*ratio+1.17*Math.sin(40*now);
    loop('motor','triangle',revs,car?.13+.11*ratio:0);
    loop('exhaust','sawtooth',revs*.51,car?.032+.037*ratio:0);
    loop('road','lowpass',299+914*ratio,.29*ratio);
    const fire=nearest(data.hazards?.fires),water=nearest(data.hazards?.water,true);
    if(fire){
      direction.subVectors(fire,camera.position);
      const level=Math.max(0,1-direction.length()/36)**2;
      loop('burn','lowpass',414+gust*353,level*.47,.68*direction.normalize().dot(right));
      if(now>=nextCrackle){
        nextCrackle=now+rand(.085,.42);
        event(fire,level*.42)('highpass',rand(1300,3200),500,.66,rand(.023,.1));
      }
    }else loop('burn',null,0,0);
    if(water){
      direction.subVectors(water,camera.position);
      const level=Math.max(0,1-direction.length()/36)**2;
      loop('water','bandpass',1610+gust*340,.29*level,.63*direction.normalize().dot(right),.56);
    }else loop('water',null,0,0);
  }
  function breakup(p,m,power){if(ready())materialSound(p,m,power,false)}
  return {unlock,mute,fire,blast,impact,tick,creak,rumble,whoosh,shock,ambient,breakup};
}

// The heavy, interactive pieces live in Rapier. This pool is for secondary
// splinters, stone spall, glass, flakes and luminous streaks. The CPU writes a
// spawn record only once, and changes just a clock while the debris is flying.
function chipPool(scene,tex,light){
  const capacity=3072,stride=16,geometry=new T.InstancedBufferGeometry();
  // Surface derivatives provide flat normals, so all twelve triangles can
  // share eight vertices and reuse the same ballistic transform calculations.
  const wedges=[];
  for(let i=0;i<6;i++)wedges.push(6,(i+1)%6,i,7,i,(i+1)%6);
  geometry.setIndex(wedges);
  function solid(name,ring,top,bottom){
    geometry.setAttribute(name,new T.Float32BufferAttribute([...ring.flat(),...top,...bottom],3));
  }
  solid('position',[[-.57,-.18,-.4],[-.18,.18,-.49],[.48,.13,-.41],[.27,-.34,.04],[.63,.12,.38],[-.29,.21,.41]],[-.26,.5,.08],[.08,-.5,.01]);
  solid('stone',[[-.44,.14,-.21],[-.21,-.2,-.46],[.18,.23,-.39],[.54,-.12,.1],[.2,.16,.52],[-.4,-.18,.25]],[.01,.53,.09],[-.09,-.5,.01]);
  solid('flake',[[-.55,.21,-.43],[-.24,-.28,-.38],[.07,.17,-.22],[.62,-.13,.03],[.27,.12,.2],[-.19,-.3,.55]],[-.19,.5,.03],[.02,-.5,.11]);
  const data=new Float32Array(capacity*stride);
  const buffer=new T.InstancedInterleavedBuffer(data,stride).setUsage(T.DynamicDrawUsage);
  for(const [i,k] of ['birth','forceLife','extent','dye'].entries())
    geometry.setAttribute(k,new T.InterleavedBufferAttribute(buffer,4,4*i));
  const clock={value:0},sky={value:new T.Color(0xc7dff1)},fog={value:.012};
  const mat=new T.ShaderMaterial({
    side:T.DoubleSide,uniforms:{clock,cloud:{value:tex},sky,fogDensity:fog,...light.uniforms},
    vertexShader:`
      ${dustLight}
      attribute vec3 stone,flake;
      attribute vec4 birth,forceLife,extent,dye;
      uniform float clock;
      varying vec3 world;
      varying vec3 tone;
      varying vec3 coords;
      varying float kind,sunlit;
      mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
      void main(){
        float age=clock-birth.w,life=forceLife.w;
        if(age<0.||age>=life){gl_Position=vec4(2.,2.,2.,1.);return;}
        kind=extent.w;
        float seed=dye.w;
        vec3 v=forceLife.xyz;
        float shrink=smoothstep(0.,min(.56,life*.44),life-age);
        float floorY=.003+.5*extent.y*shrink;
        float above=max(0.,birth.y-floorY);
        float speed=sqrt(v.y*v.y+24.*above);
        float fall=(v.y+speed)/12.;
        bool filament=kind>4.5&&kind<5.5;
        bool glowing=kind>3.5&&kind<4.5;
        bool glass=kind>5.5;
        bool metal=kind>2.5&&kind<3.5;
        // Contact duration = 2 * impact speed * restitution / gravity.
        // Dust flakes stop almost dead. Metal swarf skips and glass skates.
        float bounce=filament?.012:glass?.022:metal?.061:kind<.5?.019:.029;
        float arc=speed*(bounce+.019*seed);
        float rebound=clamp(age-fall,0.,arc),b2=clamp(age-fall-arc,0.,arc*.27);
        float a=min(age,fall);
        float contact=max(0.,age-fall);
        float skid=1.-exp(-5.*max(0.,contact-arc*1.27));
        float grip=glass?.69:metal?.43:.24;
        float travel=a+(grip+.19*seed)*rebound+grip*.58*b2+(glass?.107:.022)*skid;
        if(filament)travel/=(1.+.9*travel);
        vec3 p=vec3(birth.x,floorY,birth.z);
        p.xz+=v.xz*travel/(1.+.24*travel);
        p.y+=max(0.,above+a*(v.y-6.*a))+6.*(rebound*(arc-rebound)+b2*(arc*.27-b2));
        // The thin chips flutter sideways. A hard shard keeps skipping
        // along a tile before sliding and shedding its last bit of spin.
        if(filament)p.xz+=a*vec2(sin(seed*29.+a*12.),cos(a*6.+seed*41.))*.11;
        vec2 tile=abs(mod(p.xz+vec2(30.,40.),vec2(60.,56.))-vec2(30.,28.));
        if(tile.x<26.&&tile.y<24.&&(tile.x>24.||tile.y>22.))
          p.y+=.067*(1.-smoothstep(.0,.15,p.y-floorY));
        float dist=distance(cameraPosition,p);
        if(dist>84.||dist<.42){gl_Position=vec4(2.,2.,2.,1.);return;}
        vec3 q=(filament||kind<.5)?position:(kind<1.5?stone:flake);
        q.x*=.79+.42*fract(seed*111.);
        q.z+=q.x*fract(seed*11.9)*.29;
        q.x+=q.z*(seed-.5)*.76;
        q.z+=q.y*(fract(seed*13.1)-.5)*.53;
        // Fold torn sheet along its crease and taper the ends of splinters.
        // Reuse the same eight vertices for every material.
        if(metal)q.y+=abs(q.x)*(.53+seed*.91)-.21;
        if(filament||kind<.5)q.yz*=.93-.94*q.x;
        if(glass)q.z*=.87-1.14*q.x;
        coords=q+vec3(seed);
        vec3 d=q*extent.xyz*shrink;
        tone=dye.rgb;
        if(glowing){
          // Trail length follows speed and the normal impulse at the bounce.
          float vy=age<fall?v.y-12.*age:6.*(arc-2.*rebound);
          vec3 velocity=vec3(v.x,vy,v.z);
          velocity.xz*=age<fall?1.:.33;
          vec3 aim=normalize(velocity+vec3(.0001));
          vec3 side=normalize(cross(aim,abs(aim.y)<.92?vec3(0,1,0):vec3(1,0,0)));
          d=aim*d.x*min(1.,.085*length(velocity))+side*d.y+cross(aim,side)*d.z;
          float heat=clamp(1.-age/life,0.,1.);
          tone*=vec3(1.+4.7*heat,.25+3.6*heat*heat,.18+heat*heat*heat*3.6);
        }else{
          float turn=seed*6.28+(travel+.07*skid)*(6.+20.*fract(seed*19.5));
          float settle=smoothstep(0.,.14+arc,contact);
          // Decay only the remaining rotation to the closest flat face.
          vec2 tilt=mod(vec2(turn,turn*1.37)+3.14159,6.28318)-3.14159;
          d.xy=rot(tilt.x*(1.-settle))*d.xy;
          d.zy=rot(tilt.y*(1.-settle))*d.zy;
          d.xz=rot(turn*.67+seed*7.)*d.xz;
          float lift=.5*(abs(sin(tilt.x*(1.-settle)))*extent.x+
                         abs(sin(tilt.y*(1.-settle)))*extent.z);
          p.y=max(p.y,floorY+lift*shrink*.78);
          tone*=.74+.26*smoothstep(0.,.47,p.y);
        }
        world=p+d;
        sunlit=glowing?1.:sunAt(p);
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,
    fragmentShader:`
      varying vec3 world;
      varying vec3 tone;
      varying vec3 coords;
      varying float kind,sunlit;
      uniform sampler2D cloud;
      uniform vec3 sky,sunDir;
      uniform float fogDensity;
      void main(){
        vec3 n=normalize(cross(dFdx(world),dFdy(world)));
        vec3 light=sunDir;
        vec3 view=normalize(cameraPosition-world);
        vec2 uv=coords.xz+coords.y*vec2(.32,.73);
        vec2 fields=texture2D(cloud,uv*((kind<.5||kind>4.5&&kind<5.5)?vec2(.24,4.1):vec2(1.3))+.5).ba;
        float grain=fields.x+.37*(fields.y-.5);
        float diffuse=max(dot(n,light),0.);
        vec3 c=tone*(.26+.13*n.y+.95*diffuse*sunlit)*(.43+.91*grain);
        if(kind>2.5&&kind<3.5)c+=vec3(.66,.89,1.)*(.23*pow(1.-abs(dot(n,view)),3.)+
          1.9*sunlit*pow(max(0.,dot(view,reflect(-light,n))),19.));
        if(kind>5.5){
          vec3 ref=reflect(-view,n);
          float edge=pow(max(0.,1.-abs(dot(n,view))),3.);
          float flash=pow(max(0.,dot(ref,light)),39.)*sunlit;
          c=mix(.12*tone,sky,.1+.56*smoothstep(.04,.82,ref.y));
          c+=vec3(.81,.95,1.)*(edge*(.39+.74*sunlit)+flash*6.);
        }
        if(kind>3.5&&kind<4.5)c=tone;
        float f=length(cameraPosition-world)*fogDensity;
        gl_FragColor=vec4(mix(c,sky,1.-exp(-f*f)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const mesh=new T.Mesh(geometry,mat);
  mesh.onBeforeRender=light.sync;
  mesh.frustumCulled=false;mesh.visible=false;geometry.instanceCount=0;scene.add(mesh);
  let next=0,pending=0,last=0;
  function add(x,y,z,vx,vy,vz,sx,sy,sz,kind,tint,seed,life,delay){
    const idx=next*stride;
    data[idx]=x;data[idx+1]=y;data[idx+2]=z;data[idx+3]=clock.value+delay;
    data[idx+4]=vx;data[idx+5]=vy;data[idx+6]=vz;data[idx+7]=life;
    data[idx+8]=sx;data[idx+9]=sy;data[idx+10]=sz;data[idx+11]=kind;
    data[idx+12]=tint.r;data[idx+13]=tint.g;data[idx+14]=tint.b;data[idx+15]=seed;
    geometry.instanceCount=Math.max(geometry.instanceCount,next+1);
    next=(next+1)%capacity;pending++;
    last=Math.max(clock.value+delay+life,last);
  }
  function reset(){
    next=pending=last=clock.value=geometry.instanceCount=0;
    mesh.visible=false;
  }
  function update(dt){
    if(!last)return;
    clock.value+=dt;
    if(clock.value>=last){reset();return;}
    if(pending){
      const n=Math.min(capacity,pending),start=(next+capacity-n)%capacity;
      if(buffer.updateRanges.length>4){
        // The scanner may have hidden a previous upload.
        buffer.clearUpdateRanges();buffer.addUpdateRange(0,data.length);
      }else{
        buffer.addUpdateRange(start*stride,Math.min(n,capacity-start)*stride);
        if(start+n>capacity)buffer.addUpdateRange(0,(start+n-capacity)*stride);
      }
      buffer.needsUpdate=true;pending=0;
    }
    const scan=typeof document!=='undefined'&&document.body.classList.contains('scan');
    mesh.visible=!scan;
    if(scene.fog){sky.value.copy(scene.fog.color);fog.value=scene.fog.density||.012;}
  }
  return {add,reset,update};
}

export function makeFX(scene,camera) {
  const rand=stream(4531),audio=sound(camera),tex=cloudTexture();
  const MAX_CLOUDS=224;
  const light=lighting(scene);
  const smoke=billboards(scene,tex,MAX_CLOUDS,false,camera,light),flames=billboards(scene,tex,MAX_CLOUDS,true,camera,light);
  const clouds=Array.from({length:MAX_CLOUDS},()=>({tint:new T.Color(),life:0}));
  const chips=chipPool(scene,tex,light),tint=new T.Color();
  const flash=new T.PointLight(0xff9137,0,12,1.6);
  // Keep light count constant to avoid a shader recompile on the first blast.
  scene.add(flash);
  let ci=0,untilImpact=0,untilTrail=0,cloudTime=0,hitBudget=10,gibBudget=14;
  let plumeBudget=46,chipBudget=1080,releaseBudget=28;
  const wind=new T.Vector3(),burstOrigin=new T.Vector3()
  let burstTime=0
  const normal=new T.Vector3(),tangent=new T.Vector3(),across=new T.Vector3(),jet=new T.Vector3()
  const local=new T.Vector3(),toEye=new T.Vector3(),inverse=new T.Matrix4()
  // Only a direct contact has a known struck face. Back-project the contact
  // into the current oriented member, including a moving compound's rotation.
  // Existing fracture meshes are authored in metres rather than unit space.
  function orient(pos,item){
    toEye.subVectors(camera.position,pos).normalize()
    if(!toEye.lengthSq())toEye.set(0,1,0)
    normal.copy(toEye)
    if(item?.current?.isMatrix4&&item.p){
      local.copy(pos).applyMatrix4(inverse.copy(item.current).invert())
      const {w,h,d}=item.p
      if(!item.shard||item.p.clay)local.set(local.x*w,local.y*h,local.z*d)
      let face=0,best=Math.abs(Math.abs(local.x)-w*.5)
      const y=Math.abs(Math.abs(local.y)-h*.5),z=Math.abs(Math.abs(local.z)-d*.5)
      if(y<best){best=y;face=1}
      if(z<best){best=z;face=2}
      if(best<.22){
        normal.set(0,0,0).setComponent(face,1).transformDirection(item.current)
        if(normal.dot(toEye)<0)normal.negate()
        if(!normal.lengthSq())normal.copy(toEye)
      }
    }
    basis()
  }
  function basis(){
    if(Math.abs(normal.y)<.97)tangent.set(0,1,0)
    else tangent.set(0,0,1)
    tangent.cross(normal).normalize()
    across.crossVectors(normal,tangent)
  }
  function grainAngle(item,angle){
    if(!item?.current?.isMatrix4||!item.p)return angle
    const {w,h,d,originalSize}=item.p
    const x=originalSize?.[0]??w,y=originalSize?.[1]??h,z=originalSize?.[2]??d
    local.set(0,0,0).setComponent(x>=y&&x>=z?0:y>z?1:2,1).transformDirection(item.current)
    if(Math.abs(local.dot(normal))>.96)return angle
    return Math.atan2(local.dot(across),local.dot(tangent))
  }
  function fromBurst(pos){
    if(burstTime<=0)return false
    const d=pos.distanceToSquared(burstOrigin)
    if(d<.008||d>25)return false
    normal.subVectors(pos,burstOrigin).normalize()
    basis()
    return true
  }
  function spray(angle,spread){
    return jet.copy(normal).addScaledVector(tangent,spread*Math.cos(angle))
      .addScaledVector(across,spread*Math.sin(angle)).normalize()
  }
  const dustColor={wood:0xe1bc8c,paint:0xd9c4a5,siding:0xe1cfb1,roof:0x97887e,
    concrete:0xd7d1c8,brick:0xc08e73,plaster:0xebe4d6,fabric:0xa19787}
  // A brief spray peels off in the strike plane, heavy powder follows it
  // down the face, and only the fine suspended fraction catches the wind.
  function contactDust(p,m,power,heading){
    if(!dustColor[m]||camera.position.distanceToSquared(p)>44*44)return
    const hard=m==='concrete'||m==='brick'||m==='plaster'
    const size=(hard?1:.71)*(.57+.43*power)
    const count=Math.min(plumeBudget,hard?8:5)
    plumeBudget-=count
    for(let i=0;i<count;i++){
      const fast=i<3,falling=!fast&&i%2===1
      const dir=spray(heading+i*2.094+rand(-.49,.49),fast?rand(.83,1.92):rand(.22,1.11))
      const speed=(fast?rand(3.3,5.2):rand(.57,1.32))*size
      const life=fast?rand(.35,.69):falling?rand(1.36,1.85):rand(2.4,3.43)
      const radius=(fast?rand(.41,.71):falling?rand(.77,1.07):rand(1.05,1.52))*size
      const pufflet=puff(p,dustColor[m],radius,life,0,(fast?.54:falling?.39:.3)*(hard?1:.72))
      pufflet.tint.multiplyScalar(rand(.73,1.13))
      pufflet.x=p.x+normal.x*.07;pufflet.y=Math.max(.046,p.y+normal.y*.07);pufflet.z=p.z+normal.z*.07
      pufflet.vx=dir.x*speed;pufflet.vz=dir.z*speed
      pufflet.vy=dir.y*speed+(fast?.12:falling?-.67:.69)
      pufflet.drag=fast?7.1:falling?1.78:2.65
      pufflet.drift=fast?0:falling?-.72:.19
      pufflet.roll=!fast
      pufflet.ratio=fast?rand(.62,.9):rand(.93,1.41)
      pufflet.lag=fast?rand(0,.021):rand(.043,.144)
      cloudTime=Math.max(cloudTime,pufflet.lag+life)
    }
  }
  function pressure(p,m,power,scale,amount){
    if(plumeBudget<=0||!dustColor[m]||camera.position.distanceToSquared(p)>66*66)return
    const hard=m==='concrete'||m==='brick'||m==='plaster'
    const size=scale*(hard?1:.79)*(.51+power*.49)
    const base=rand(-3.14,3.14)
    const count=Math.min(amount,plumeBudget)
    plumeBudget-=count
    for(let i=0;i<count;i++){
      const angle=base+i*2.4+rand(-.41,.41)
      const c=Math.cos(angle),s=Math.sin(angle),low=i%3!==2
      const radius=size*rand(.62,1.6),speed=(1.3+size)*rand(.44,1.25)
      const life=rand(1.1,1.88)+(hard?.67:.18)+size*.35
      const shade=hard&&i%4===1?0xdccbb2:dustColor[m]
      const pufflet=puff(p,shade,radius,life,0,rand(.24,.46)*Math.min(1,.5+power))
      pufflet.roll=true
      pufflet.vx=c*speed;pufflet.vz=s*speed
      pufflet.vy=low?rand(-.41,.33):rand(.82,2.12)
      pufflet.drift=low?-.24:.23
      pufflet.drag=low?1.57:1.28
      pufflet.angle=rand(-.23,.23);pufflet.spin=rand(-.9,.9)
      pufflet.x=p.x+c*.09;pufflet.z=p.z+s*.09
      pufflet.y=Math.max(.04,p.y+(low?rand(-.15,.13):rand(.01,.19)))
      pufflet.ratio=low?rand(.4,.71):rand(.77,1.15)
      pufflet.lag=low?rand(0,.07):rand(.05,.24)
      cloudTime=Math.max(cloudTime,life+pufflet.lag)
    }
  }
  function puff(pos,color,radius,life,speed,alpha,hot=false,offset=0){
    let p=clouds[ci++%MAX_CLOUDS],a=rand(0,Math.PI*2),dx=Math.cos(a),dz=Math.sin(a);
    p.x=pos.x+dx*offset;p.y=pos.y+rand(-.18,.24)*radius;p.z=pos.z+dz*offset;
    p.vx=dx*speed;p.vz=dz*speed;p.vy=speed*rand(-.2,.68)+rand(.08,.5);
    p.angle=a;p.ratio=rand(.72,1.15);p.spin=rand(-1.36,1.36);
    p.roll=false;p.lag=0;p.drag=p.drift=null;p.seed=rand();p.radius=radius;p.life=p.max=life;p.tint.set(color);p.hot=hot;p.alpha=alpha;
    cloudTime=Math.max(cloudTime,life);return p;
  }
  function scatter(pos,mat,color,power,count,force,delay=0,heading=null){
    const dist=camera.position.distanceToSquared(pos)
    if(dist>84*84||chipBudget<=0)return
    count=Math.min(chipBudget,dist>42*42?Math.ceil(count*.38):count)
    chipBudget-=count
    const timber=mat==='wood'||mat==='paint'||mat==='siding',glass=mat==='glass'
    const hard=mat==='brick'||mat==='concrete',spark=mat==='spark'
    const pressureJet=heading===null&&fromBurst(pos)
    const front=heading!==null||pressureJet
    if(pressureJet){heading=rand(-3.14,3.14);force*=1.33}
    if(!front)heading=rand(-3.14,3.14)
    // Several local jets have a clearer source than uniform spherical spray.
    for(let i=0;i<count;i++){
      const sector=i%3-1
      // Opposing jets along the grain, radial sprays off a pane, and
      // glancing streaks from the edge of a metal tear.
      const a=front&&timber?heading+(i%2)*Math.PI+rand(-.31,.31)
        :front&&glass?heading+2.39996*i+rand(-.08,.08)
        :front&&spark?heading+(i%2)*Math.PI+rand(-.44,.44)
        :heading+sector*2.094+rand(-.55,.55)
      const v=force*rand(.2,1)
      const fiber=timber&&i%4===1,fine=fiber||rand()<.47,heavy=!fine&&i%5===0
      const size=(fine?rand(.009,.036):heavy?rand(.058,.12):rand(.033,.074))*(.48+power*.59)
      const kind=spark?4:fiber?5:glass?6:mat==='metal'?3:timber&&rand()>.2?0:hard&&rand()>.18?1:2
      const sx=spark?rand(.11,.64):size*(fiber?rand(4.2,8.1):kind===0?rand(2.8,5.1):rand(1.15,1.96))
      const sy=spark?rand(.007,.02):size*(fiber?.087:kind===0?rand(.13,.38):kind===1?rand(.48,1.04):glass?.095:rand(.13,.46))
      const sz=spark?sy:size*(fiber?.18:kind===0?rand(.19,.54):rand(.58,1.37))
      tint.set(color)
      if(timber&&i%3!==1)tint.set(i%2?0xe4b479:0x79462c)
      if(fiber)tint.set(i%3===1?0xefca91:0xc08a57)
      if(glass)tint.set(i%2?0xd4f2ff:0x75afc2)
      if(hard&&i%4===1)tint.set(mat==='brick'?0xe1b399:0xcfc7ae)
      if(hard&&i%5===2)tint.set(mat==='brick'?0xa45838:0x696562)
      tint.multiplyScalar(rand(.59,1.25))
      const life=spark?rand(.18,.58):fine?rand(1.7,4.3):rand(5.7,10.1)
      const kick=(heavy?.57:fine?1.16:1)*(hard&&!fine?.76:1)
      if(front){
        spray(a,pressureJet?rand(.2,1.15):fiber||spark?rand(1.8,4.3):glass?rand(.95,3.1):rand(.48,2.13))
        // A few slivers cross the back of a shattered pane.
        if(glass&&i%3===0)jet.addScaledVector(normal,-2*jet.dot(normal))
      }
      else jet.set(Math.cos(a),0,Math.sin(a))
      const y=front?jet.y*v*kick+.47:rand(-.29,.76)*force*kick+.72
      chips.add(pos.x+jet.x*.071,pos.y+(front?jet.y*.071:rand(-.06,.11)),pos.z+jet.z*.071,
        jet.x*v*kick,y,jet.z*v*kick,
        sx,sy,sz,kind,tint,rand(),life,rand(0,delay))
    }
  }
  function glint(p,power,metal,heading=null){
    const flash=puff(p,metal?0xffce90:0xe3f4ff,.34+.47*power,.19,1.2,.82,true)
    flash.ratio=.12
    if(metal)scatter(p,'spark',0xffbd5d,power,Math.ceil(8+power*19),5+6*power,.076,heading)
  }
  function gibs(p,m,c,power=.58){
    if(gibBudget<=0||power<.12||camera.position.distanceToSquared(p)>70*70)return
    gibBudget--
    scatter(p,m,c,power,Math.ceil(13+power*23),2.5+power*5.6,.12)
    if(power>.47){
      if(m==='metal'||m==='glass')glint(p,power,m==='metal')
      else pressure(p,m,power,1.29,3)
      audio.impact(p,m,power,false)
    }
  }
  function fray(p,m,c,power=.5,item){
    if(releaseBudget<=0||camera.position.distanceToSquared(p)>83*83)return
    releaseBudget--
    const wood=m==='wood'||m==='siding'||m==='paint'
    audio.breakup(p,m,power)
    let heading=null
    if(burstTime<=0&&item?.current?.isMatrix4&&(wood||m==='glass')){
      orient(p,item)
      heading=wood?grainAngle(item,0):rand(-3.14,3.14)
    }
    scatter(p,m,c,power,Math.ceil((wood?23:17)+power*21),3.4+power*6.3,.095,heading)
    if(m==='glass'||m==='metal')glint(p,power,m==='metal')
    else pressure(p,m,power,1.46,3)
  }
  function hit(p,m,c,power=1,item){
    if(hitBudget<=0)return
    hitBudget--
    audio.impact(p,m,power,true)
    if(!fromBurst(p))orient(p,item)
    let heading=rand(-3.14,3.14)
    if(m==='wood'||m==='siding'||m==='paint')heading=grainAngle(item,heading)
    scatter(p,m,c,power,Math.ceil(19+31*power),2+5*power,.043,heading)
    if(m==='glass'||m==='metal')glint(p,power,m==='metal',heading)
    else contactDust(p,m,power,heading)
  }
  function blast(p){
    burstOrigin.copy(p);burstTime=.072
    audio.blast(p);
    flash.position.copy(p);flash.intensity=290;
    puff(p,0xffefc7,7.1,.32,.07,3.9,true);
    for(let i=0;i<10;i++){
      const a=puff(p,0xffb348,rand(3,6),rand(.15,.36),rand(4,12),2,true,.38);
      a.ratio=rand(.027,.085);a.spin*=.18;
    }
    for(let i=0;i<13;i++)puff(p,i%3===0?0xffda65:0xff680e,rand(1.6,3.4),rand(.24,.6),rand(3,11),2.5,true,.12);
    for(let i=0;i<14;i++)puff(p,i%3===0?0x7d7064:0xcbb79f,rand(2.1,4.65),rand(1.21,2.1),rand(2.85,7.3),rand(.42,.76),false,rand(.28,.76));
    for(let i=0;i<8;i++) {
      const haze=puff(p,0xe0d5c2,rand(2.6,4.9),rand(3.8,5.4),rand(1.8,3.7),.22,false,rand(.7,1.9));
      haze.ratio=rand(.48,.89);haze.vy=rand(.05,.8);
    }
    for(let i=0;i<12;i++)puff(p,0xe4cdaa,rand(.7,1.55),rand(.51,1.15),rand(6,13),.47);
    // A spreading collar of ground dust lags the faster ejecta. Higher
    // impacts leave a suspended plume rather than kicking up dirt far below.
    for(let i=0;i<12;i++){
      const cloud=puff(p,i%3===0?0xaf9b88:0xe4d8c0,rand(2.4,4.7),rand(3,5.5),rand(4,7),rand(.22,.39),false,.73);
      cloud.ratio=rand(.32,.61);cloud.vy=rand(.31,.67);cloud.roll=true;
      if(p.y<4.4)cloud.y=rand(.13,.73);
      cloud.lag=rand(.06,.27);cloudTime=Math.max(cloudTime,cloud.life+cloud.lag);
    }
    // Release the actual materials through the following fracture events.
    // Empty-air bursts only throw short-lived incandescent specks.
    scatter(p,'spark',0xffaf48,1,68,19,.052);
  }
  // Let the opposite end of a falling slab land in the same frame without
  // turning the many contacts inside a single pile into individual bursts.
  const lastImpact=new T.Vector3()
  let extraImpact=true
  function impact(p,m,c,power=.5){
    if(power<.055||camera.position.distanceToSquared(p)>85*85)return
    if(untilImpact>0){
      if(!extraImpact||power<.67||lastImpact.distanceToSquared(p)<5)return
      extraImpact=false
    }else{
      untilImpact=.051;extraImpact=true;lastImpact.copy(p)
    }
    audio.impact(p,m,power,false);
    if(power>.24){
      scatter(p,m,c,power,Math.ceil(16*power),1.2+3.4*power,.04);
      if(m==='metal'&&power>.61)glint(p,power,true)
      else if(m==='glass')glint(p,power,false)
      else pressure(p,m,power,power>.65?1.62:1.05,power>.65?5:1);
    }
  }
  // Two nested rings on a short-lived pressure front. Keep the shell open
  // from inside so a ground slam never whites out the player's entire view.
  const waveGeo=new T.SphereGeometry(1,40,24);
  const ringGeo=new T.RingGeometry(.947,1,80);
  const waves=Array.from({length:4},()=>{
    const shell=new T.Mesh(waveGeo,new T.ShaderMaterial({
      transparent:true,depthWrite:false,blending:T.AdditiveBlending,
      uniforms:{fade:{value:0}},
      vertexShader:`
        varying float rim;
        void main(){
          vec4 p=modelViewMatrix*vec4(position,1.);
          rim=1.-abs(dot(normalize(p.xyz),normalize(normalMatrix*normal)));
          gl_Position=projectionMatrix*p;
        }`,
      fragmentShader:`
        varying float rim;
        uniform float fade;
        void main(){
          gl_FragColor=vec4(vec3(.26,.76,1.),fade*(.04+pow(max(.0,rim),3.)*1.42));
          #include <colorspace_fragment>
        }`
    }));
    const ring=new T.Mesh(ringGeo,new T.MeshBasicMaterial({
      color:0xb9f7ff,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide
    }));
    ring.material.forceSinglePass=true;
    shell.visible=ring.visible=false;shell.renderOrder=ring.renderOrder=6;
    scene.add(shell,ring);
    return {shell,ring,t:1,r:0};
  });
  let nextWave=0,creakWait=0,rumbleWait=0;
  function creak(p,m,c,power=.6){
    if(creakWait>0)return;
    creakWait=.12;
    audio.creak(p,m,power);
    if(m!=='glass')puff(p,0xdbc4a5,.43+power,.65,.77,.23);
    // Before a support lets go a thin stream of grit leaks out of its joints.
    if(m!=='metal')scatter(p,m,c,power*.57,10,.69,.38)
  }
  function rumble(p,m,c,power=.75){
    if(rumbleWait>0)return;
    rumbleWait=.085;
    audio.rumble(p,power);audio.breakup(p,m,power);
    if(camera.position.distanceToSquared(p)>75*75)return;
    const count=Math.min(4,plumeBudget)
    plumeBudget-=count
    for(let i=0;i<count;i++){
      const dust=puff(p,i%2?0xc0ad9b:0xd6cfc4,rand(1.65,3.34),rand(2.5,4.21),rand(1.1,2.83),.33*power);
      dust.ratio=rand(.65,1.21);dust.roll=true;
      dust.lag=rand(.09,.42);dust.drift=.31;dust.vy=rand(.51,1.66)
      cloudTime=Math.max(cloudTime,dust.life+dust.lag)
    }
    pressure(p,m==='metal'?'concrete':m,power,2.36,7)
    if(m==='metal')glint(p,power,true)
    scatter(p,m||'concrete',c??0xaa9b89,power,33,4,.26);
  }
  function whoosh(p,m,c,power=.88){
    audio.whoosh(p,power);
    for(let i=0;i<5;i++){
      const haze=puff(p,0xa1ebff,1.84,.18,2,.52,true,.45);
      haze.ratio=.075;
    }
  }
  function shock(p,m,c,radius=3.2){
    const wave=waves[nextWave++%waves.length];
    wave.r=radius;wave.t=0;
    wave.shell.position.copy(p);wave.ring.position.copy(p);
    if(p.y<1.6){
      wave.ring.rotation.set(-Math.PI/2,0,0);
      wave.ring.position.y=Math.max(.17,p.y);
    }else wave.ring.quaternion.copy(camera.quaternion);
    audio.shock(p,radius);
    puff(p,0xb6f6ff,radius*1.75,.23,0,2.1,true);
    for(let i=0;i<28;i++){
      const speed=radius*rand(1.25,2.15);
      const dust=puff(p,i%3?0xd2c4ad:0xb6d8e4,rand(1.3,3.4),rand(.71,1.91),speed,.45,false,.2);
      dust.vy=rand(.39,1.8);dust.roll=true;dust.ratio=.56;
      if(p.y<1.6)dust.y=.16;
    }
    scatter(p,'spark',0x98efff,1,56,13,.036);
    scatter(p,m||'concrete',c??0x9a8c7d,.93,68,radius*2.6,.115);
  }
  function trail(p){
    if(untilTrail>0)return;
    untilTrail=.014;
    puff(p,0xffac49,.58,.18,.18,1.8,true);
    puff(p,0xece3d6,.53,.56,.26,.48);
  }
  function reset(){
    for(let p of clouds)p.life=0;
    for(const w of waves){w.t=1;w.shell.visible=w.ring.visible=false;}
    audio.ambient(null,0);
    creakWait=rumbleWait=0;plumeBudget=46;chipBudget=1080;releaseBudget=28;hitBudget=10;gibBudget=14;wind.set(0,0,0);
    chips.reset();
    ci=untilImpact=untilTrail=cloudTime=burstTime=0;
    flash.intensity=0;smoke.finish(0);flames.finish(0);
  }
  function update(dt){
    audio.tick();hitBudget=10;gibBudget=14;plumeBudget=46;chipBudget=1080;releaseBudget=28;
    creakWait-=dt;rumbleWait-=dt;
    for(const w of waves)if(w.t<1){
      const t=w.t=Math.min(1,w.t+dt/.46);
      const r=w.r*(.09+1.17*(1-(1-t)**2));
      w.shell.visible=w.ring.visible=t<1;
      w.shell.scale.setScalar(r);w.ring.scale.setScalar(r*.92);
      w.shell.material.uniforms.fade.value=(1-t)**1.44;
      w.ring.material.opacity=.89*(1-t)**1.2;
    }
    untilImpact-=dt;untilTrail-=dt;burstTime-=dt;
    if(flash.intensity>0){
      flash.intensity*=Math.exp(-dt*18);
      if(flash.intensity<2)flash.intensity=0;
    }
    if(cloudTime>0){
      cloudTime-=dt;
      let n=0,f=0;
      smoke.begin();flames.begin();
      const scanner=typeof document!=='undefined'&&document.body.classList.contains('scan')
      for(const p of clouds){
        if(p.life<=0)continue
        let step=dt
        if(p.lag>0){
          p.lag-=dt
          if(p.lag>0)continue
          step=-p.lag
        }
        if((p.life-=step)<=0)continue;
        let t=1-p.life/p.max;
        // Closed-form drag keeps the spray compact even during a long frame.
        const k=p.drag??(p.hot?3.1:p.roll?1.18:2.5),drag=Math.exp(-step*k)
        const travel=(1-drag)/k,drift=p.drift??(p.roll?.28:.47)
        const eddy=p.roll?Math.sin(9*t+p.seed*6.28)*.51:0
        const gust=wind.z/(1+.005*((p.x-wind.x)**2+(p.z-wind.y)**2))
        const wx=.58-(p.z-wind.y)*gust,wz=(p.x-wind.x)*gust
        p.x+=p.vx*travel+(wx*t+eddy)*step;p.z+=p.vz*travel+(wz*t-eddy)*step
        p.y=Math.max(.035,p.y+(p.vy-drift)*travel+drift*step)
        p.vx*=drag;p.vz*=drag;p.vy=(p.vy-drift)*drag+drift
        if(p.roll)p.ratio+=((p.y<.08?.43:.94)-p.ratio)*(1-Math.exp(-step*1.09))
        if(!scanner){
          if(p.hot){if(flames.put(f,p,t))f++}
          else if(smoke.put(n,p,t))n++
        }
      }
      smoke.finish(n,dt);flames.finish(f,dt);
    }
    chips.update(dt);
  }
  function ambient(data,dt){
    const tw=data?.twister
    if(tw)wind.set(tw.x,tw.z,tw.power*1.68)
    else wind.set(0,0,0)
    audio.ambient(data,dt)
  }
  return {bake:yieldFrame=>bakeImpacts(camera,stream(451911),yieldFrame),unlock:audio.unlock,mute:audio.mute,fire:audio.fire,update,reset,fray,gibs,hit,blast,impact,trail,creak,rumble,whoosh,shock,ambient};
}
