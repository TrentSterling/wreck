import * as T from './three.module.js';
import {firedFinish,lampFinish} from './fired-finish.js';
import {muralTexture} from './mosaic.js';

// Periodic value noise. All patterns repeat in metres, not once per mesh.
const fract=x=>x-Math.floor(x), smooth=x=>x*x*(3-2*x);
function hash(x,y){
  let n=Math.imul(x,374761393)+Math.imul(y,668265263);
  n=Math.imul(n^(n>>>13),1274126177); return ((n^(n>>>16))>>>0)/4294967296;
}
function noise(u,v,w,h=w){
  const x=fract(u)*w,y=fract(v)*h,i=x|0,j=y|0,a=smooth(x-i),b=smooth(y-j),k=(i+1)%w,l=(j+1)%h;
  return (1-b)*((1-a)*hash(i,j)+a*hash(k,j))+b*((1-a)*hash(i,l)+a*hash(k,l));
}
const clamp=x=>Math.min(1,Math.max(0,x));
function tile(p,n,w,h,srgb=true){
  const t=new T.DataTexture(new Uint8Array(p.buffer),n,n);
  if(srgb)t.colorSpace=T.SRGBColorSpace;
  t.wrapS=t.wrapT=T.RepeatWrapping;
  t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;
  t.generateMipmaps=true;t.repeat.set(1/w,1/h);t.anisotropy=2;t.needsUpdate=true;
  return t;
}
function* texture(n,w,h,fn){
  const p=new Uint8ClampedArray(n*n*4);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    if(x===0&&y%32===0)yield;
    const i=(x+y*n)*4,c=fn((x+.5)/n,(y+.5)/n,hash(x,y)-.5);
    p[i]=p[i+1]=p[i+2]=c;p[i+3]=255;
  }
  return tile(p,n,w,h);
}

// One shared, filtered sample per exterior fragment. Wide damp patches, gravity
// streaks, flaked finish and salt bloom inhabit separate channels. Generation
// happens once, away from the frame loop and the destruction worker.
function* weatherMap(){
  const n=512,p=new Uint8ClampedArray(n*n*4);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    if(x===0&&y%32===0)yield;
    const i=(x+y*n)*4,u=(x+.5)/n,v=(y+.5)/n,g=hash(x,y)-.5;
    const wide=noise(u,v,5,4),patch=noise(u+.3,v,13,12);
    const grain=noise(u,v,171,146),crust=noise(u+.1,v,47,34);
    const micro=grain*.58+crust*.42+g*.36;
    // Slight lateral drift, with occasional narrow streaks around wider runs.
    const a=u+.005*(patch-.5)+.001*(grain-.5);
    const fan=noise(a,v,57,5),drip=noise(a,v,251,8);
    const shadow=.46*wide+.31*patch+.23*micro;
    const runs=.47*fan+.32*drip+.21*micro;
    p[i]=255*clamp((shadow-.31)*2.5);
    p[i+1]=255*clamp((runs-.54)*3.45);
    p[i+2]=255*clamp((.49*micro+.36*crust+.15*patch-.45)*2.7);
    p[i+3]=255*clamp((.35*patch+.28*grain+.27*crust+.1*drip+.11*g-.62)*6);
  }
  return tile(p,n,1,1,false);
}

// RG stores running bond. BA stores aligned headers and bed faces. Each
// pair is clay luminance and a filtered mortar mask, avoiding shader loops.
function* masonryMap(){
  const n=512,p=new Uint8ClampedArray(n*n*4);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    if(x===0&&y%32===0)yield;
    const i=(x+y*n)*4,u=(x+.5)/n,v=(y+.5)/n,g=hash(x,y)-.5;
    const crumb=noise(u,v,114,137),clay=noise(u,v,42,49),dust=noise(u+.3,v,16,13);
    const row=v*16,j=row|0,hy=fract(row),ragged=(crumb-.53)*.057+.025*g;
    const flake=clamp((crumb*.6+clay*.4+g*.14-.67)*5);
    const width=Math.max(.026,.049+ragged+.065*flake);
    const face=152+clay*44+crumb*27+dust*23+g*39-67*flake-(g<-.46?23:0);
    for(let side=0;side<2;side++){
      const column=u*8+(side?0:(j%2)*.5),hx=fract(column);
      const edge=Math.min(Math.min(hx,1-hx)*(side?1.38:2.75),hy,1-hy);
      const mortar=edge<width;
      const lift=hy>.78&&hy<.94?13:0;
      const rim=edge<width+.047?((hy<.33||hx>.81)?-42:15):0;
      p[i+side*2]=mortar?139+clay*46+g*30+(hy>.84?23:0):face+hash((column|0)%8,j)*42+rim+lift;
      p[i+side*2+1]=mortar?0:255;
    }
  }
  return tile(p,n,1.76,1.28);
}

// One prefiltered harbor panorama shared by panes and flying shards.
// Direction-only sampling keeps all edges continuous across the six faces.
function probe(){
  const faces=[],n=192;
  for(let f=0;f<6;f++){
    const c=document.createElement('canvas');c.width=c.height=n;
    const ctx=c.getContext('2d'),img=ctx.createImageData(n,n),a=img.data;
    for(let i=0;i<n*n;i++){
      const u=(i%n+.5)*2/n-1,v=((i/n|0)+.5)*2/n-1;
      // Three flips the X axis for a cube loaded from six images.
      const x=-(f===0?1:f===1?-1:f===5?-u:u);
      const y=f===2?1:f===3?-1:-v;
      const z=f===0?-u:f===1?u:f===2?v:f===3?-v:f===4?1:-1;
      const len=Math.sqrt(x*x+y*y+z*z);
      const turn=fract(Math.atan2(x,z)/(2*Math.PI)),h=y/len;
      const light=clamp((-17*x+33*y-51*z)/(63.1*len));
      const distance=1-Math.max(h,0),haze=distance*distance,glare=light**8;
      const clouds=clamp((noise(turn,h,15,5)*.63+noise(turn,h,71,13)*.25+noise(turn,h,233,62)*.12-.46)*5);
      const cloud=clouds*(1.-haze);
      let r=52+158*haze+160*cloud+114*glare;
      let g=104+122*haze+122*cloud+87*glare;
      let b=154+86*haze+86*cloud+59*glare;
      const block=turn*47,k=block|0,zone=hash(k,0),bay=fract(block);
      const skyline=.031+.18*zone**3+.026*noise(turn,h,10,3);
      if(h<skyline){
        const lit=fract(bay*7)>.25&&fract(h*51)>.32;
        const windows=lit?32+hash(k*7+(bay*7|0),51*h|0)*56:0;
        const sunward=bay<.29?12:0;
        const level=45+windows+sunward+25*zone;
        r=level*.82;g=level;b=level*1.15;
      }
      if(h<.014+.041*noise(turn,h,87,32)){
        const shade=22+noise(turn,h,520,71)*38;
        r=shade*.68;g=shade;b=shade*.85;
      }
      if(h<-.044){
        const quayside=40+noise(turn,h,32,15)*21+glare*52+(h<-.18?21:0);
        r=quayside;g=quayside*1.05;b=quayside*1.07;
      }
      a[i*4]=Math.min(255,r);a[i*4+1]=Math.min(255,g);a[i*4+2]=Math.min(255,b);a[i*4+3]=255;
    }
    ctx.putImageData(img,0,0);faces.push(c);
  }
  const cube=new T.CubeTexture(faces);cube.colorSpace=T.SRGBColorSpace;cube.needsUpdate=true;return cube;
}

// A single reflection sample per pixel. Thin edge-on panes and the bevels
// of glass fragments absorb and reflect more light than the clear centre.
export function glazing(dirt,seam,cut){
  return `
    #ifdef USE_ENVMAP
      vec3 eyeDir=normalize(vViewPosition);
      vec3 reflected=reflect(-eyeDir,normal);
      vec3 direction=transformNormalByInverseViewMatrix(reflected,viewMatrix);
      vec3 harbor=textureCube(envMap,envMapRotation*direction).rgb;
      float cosTheta=abs(dot(eyeDir,normal));
      float grazing=1.-cosTheta;
      float fresnel=.19+.62*grazing*grazing*grazing;
      float dustFilm=clamp(${dirt},0.,1.);
      float fractureEdge=${cut};
      float rimLight=${seam};
      float glint=0.;
      #if NUM_DIR_LIGHTS > 0
        glint=pow(max(dot(reflected,directionalLights[0].direction),0.),143.);
      #endif
      float scatter=.28+.23*rimLight+.51*fractureEdge+.2*dustFilm;
      diffuseColor.a=min(.98,scatter+fresnel+.47*glint);
      outgoingLight=(outgoingLight*vec3(.54,.63,.68)*scatter+harbor*vec3(.84,.96,1.)*fresnel)/diffuseColor.a;
      outgoingLight+=vec3(.21,.49,.63)*fractureEdge+vec3(2.5,2.13,1.8)*glint;
    #endif
  `
}
// Same number of courses and half-bond offset as the breakable unit layout.
// Projecting from local minima keeps mortar fixed when the camera moves.
const masonryUv=`
  bool alongX=dim.x>=dim.z;
  bool bed=abs(normal.y)>.5;
  bool header=!bed && (alongX?abs(normal.x)>.5:abs(normal.z)>.5);
  vec3 f=panelPosition+.5;
  float columns=max(1.,floor(max(dim.x,dim.z)/.22+.5));
  float headers=max(1.,floor(min(dim.x,dim.z)/.11+.5));
  float rows=max(1.,floor(dim.y/.08+.5));
  float wide=alongX?f.x:f.z;
  float thin=alongX?f.z:f.x;
  vec2 cells=vec2(header?thin*headers:wide*columns,bed?thin*headers:f.y*rows);
  if(bed)cells.x+=.5*mod(clamp(floor(f.y*rows+.5)-step(0.,normal.y),0.,rows-1.),2.);
  vAligned=(header||bed)?1.:0.;
  vMapUv=cells/vec2(8.,16.);
`;
const facadeUv=`
  // The rest-space projection prevents projected damp marks from sliding over
  // detached panels. Changing the camera's instance packing never changes them.
  vec3 source=restOrigin+panelPosition*dim;
  bool flatFace=abs(normal.y)>.5;
  vec2 facade=vec2(abs(normal.x)>.5?source.z:source.x,flatFace?source.z:source.y);
  vec2 offset=abs(normal.x)>.5?vec2(restOrigin.x,0.):vec2(restOrigin.z,0.);
  if(flatFace)offset=vec2(0.,restOrigin.y);
  vWeather=vec3(facade*vec2(.237,.307)+offset*.173,source.y);
`;
// Sample an individual brick in the same space as its original wall. The
// offset is stored in wall coordinates so the pattern stays on loose clay
// as it spins. Clamp the raised lip to the outside face for UV projection.
const unitUv=`
  #ifdef COURSE_UNIT
    vec3 cell=dim;
    #ifdef LOOSE_UNIT
      cell+=vec3(.004);
    #endif
    panelPosition=(cellOffset+clamp(position,-.5,.5)*cell)/wallSize;
    dim=wallSize;
    vec3 f0=panelPosition+.5;
    vec2 outerUV=abs(normal.y)>.5?vec2(f0.x,normal.y>0.?1.-f0.z:f0.z):
      abs(normal.x)>.5?vec2(normal.x>0.?1.-f0.z:f0.z,f0.y):vec2(normal.z>0.?f0.x:1.-f0.x,f0.y);
    vec2 panelSpan=vec2(abs(normal.x)>.5?dim.z:dim.x,abs(normal.y)>.5?dim.z:dim.y);
    float plane=abs(normal.y)>.5?panelPosition.y:(abs(normal.x)>.5?panelPosition.x:panelPosition.z);
    vSection=1.-step(.4998,abs(plane));
    if(vSection<.5) vEdgeMetres=vec4(outerUV,1.-outerUV)*panelSpan.xyxy;
  #endif
`;
// Damaged skin uses the same projection and response as the intact facade.
// Fresh cuts and exposed reinforcement never inherit paint or old rust.
export function remainingFinish(mats){
 const layers=Object.keys(mats)
 const branch=layers.map((key,i)=>['wood','siding','metal','concrete','plaster','paint','roof'].includes(key)
  ?'if(kind=='+i+'.) {'+finish(key)+'}':'').join('\n')
 return `
 ${firedFinish}
 uniform sampler2D weatherAtlas;
 vec3 oldSurface(vec3 base,float kind,float texel,vec3 at,vec2 coatingUV,vec3 tint){
  vec3 vWeather=at;
  vec4 sampledDiffuseColor=vec4(texel);
  vec4 diffuseColor=vec4(base,1.);
  vec4 wear=texture2D(weatherAtlas,at.xy);
  float blotch=smoothstep(.45,.98,wear.r);
  float trickle=wear.g*(.42+.76*wear.r);
  float groundDirt=1.-smoothstep(.04,.67,at.z+.39*(.5-wear.r)-.18*wear.b);
  float nearEdge=0.;
  float salt=wear.a*(.34+.64*wear.r);
  ${branch}
  float soil=clamp(.39*blotch+.33*trickle+.47*groundDirt,0.,.84);
  return diffuseColor.rgb*(vec3(1.065)-soil*vec3(.97,1.015,1.102));
 }`
}

function finish(name){
  switch(name){
    case 'wood':return `
      diffuseColor.gb*=vec2(.77,.55)+vec2(.26,.48)*sampledDiffuseColor.r;
      diffuseColor.rgb+=vec3(.11,.09,.054)*salt;
    `;
    case 'paint':case 'siding':return `
      float peel=smoothstep(.76,.94,wear.b+.42*nearEdge+.22*wear.a+.10*trickle);
      peel=max(peel,1.-smoothstep(.19,.33,sampledDiffuseColor.r));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.32,.196,.094)*(.53+.53*wear.r),peel*.84);
      diffuseColor.rgb*=1.-.35*trickle;
      diffuseColor.rgb+=vec3(.096,.082,.057)*salt;
    `;
    case 'metal':return `
      // Rust blooms at wet edges and runs in streaks onto the finish.
      float metalWear=wear.b+.41*nearEdge+.22*trickle;
      float oxide=smoothstep(.74,.98,metalWear);
      float stain=smoothstep(.51,.83,metalWear)*trickle;
      diffuseColor.rgb*=1.-vec3(.07,.25,.37)*stain;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.21,.073,.024)*(.41+.69*wear.r),oxide*.86);
    `;
    case 'concrete':case 'brick':case 'plaster':return `
      ${name==='concrete'?'diffuseColor.rgb=firedSurface(diffuseColor.rgb,tint,coatingUV,vWeather.z,sampledDiffuseColor.r,wear);':''}
      float tide=groundDirt*(1.-groundDirt)*wear.a*wear.b;
      diffuseColor.rgb+=vec3(.18,.16,.123)*salt*(.33+groundDirt)+vec3(.17,.15,.128)*tide;
      diffuseColor.rgb*=1.-vec3(.18,.071,.24)*groundDirt*wear.b;
    `;
    case 'roof':return `
      diffuseColor.rgb+=vec3(.05,.059,.018)*smoothstep(.55,.94,wear.r)*wear.b;
      diffuseColor.rgb*=1.-.24*trickle;
    `;
    case 'glass':return `
      diffuseColor.rgb+=vec3(.11,.15,.17)*seam+vec3(.06,.05,.029)*trickle;
      diffuseColor.a=min(.97,diffuseColor.a+.16*trickle);
    `;
    default:return '';
  }
}

// Both intact panels and loose boards use these rest coordinates. The long
// axis is in metres, and the short axis counts boards from the panel edge.
// Sample grain with continuous gradients across the per-board UV offsets.
export const floorShader=`
  uniform sampler2D plankMap;
  vec3 plankFinish(vec3 base,vec2 st){
    float row=floor(st.y),t=fract(st.y);
    // Quantize to the same 8-bit tint stored on loose pieces. Otherwise
    // adjacent floor panels would all start at the exact same knot.
    float panel=floor(base.r*255.+.5);
    vec3 seed=fract((row+1.+panel)*vec3(.618034,.754878,.414214));
    vec2 uv0=st*vec2(.5263158,.3203125);
    float grain=textureGrad(plankMap,uv0+seed.xy,dFdx(uv0),dFdy(uv0)).r;
    vec3 wood=base*grain*mix(vec3(.83,.72,.66),vec3(1.13,1.18,1.23),seed.z);
    wood.gb*=vec2(.77,.55)+vec2(.26,.48)*grain;
    vec2 px=max(vec2(.0001),fwidth(st)*vec2(1.,.205));
    float edge=min(t,1.-t)*.205;
    float bevel=clamp((.0055-edge)/px.y+.5,0.,1.)*min(1.,.011/px.y);
    float gap=clamp((.002-edge)/px.y+.5,0.,1.)*min(1.,.004/px.y);
    float dirt=(1.-smoothstep(.001,.022,edge))*(.31-.18*grain);
    wood*=max(.045,1.-dirt-.82*gap);
    wood+=vec3(.12,.089,.054)*step(.5,t)*bevel*(1.-gap);
    // Paired, recessed nail heads with a dark rim and a worn highlight.
    float nailX=fract((st.x+.21+.013*seed.x)/.48)-.5;
    vec2 pin=vec2(.48*nailX,edge-.022-.008*seed.y);
    float d=length(pin),aa=max(px.x,px.y);
    float mask=clamp((.006-d)/aa+.5,0.,1.)*min(1.,.012/aa);
    float glint=clamp((.0038-length(pin+vec2(.0006,.001)))/aa+.5,0.,1.);
    return mix(wood,vec3(.029,.018,.011)+vec3(.24,.20,.15)*glint,mask);
  }
`;

function surface(name,map,stains,options={}){
  const mat=new T.MeshPhongMaterial({map,specular:0x090909,shininess:6,...options});
  mat.name=name;mat.customProgramCacheKey=()=>'weathered-'+name;
  const brushed=['wood','metal','paint'].includes(name);
  const masonry=name==='brick',unit=name==='clay',wood=name==='wood';
  const weather=!unit&&name!=='fabric'&&name!=='leaf';
  mat.weatherMap=weather?stains:null
  const millimetres=({brick:7,clay:3,plaster:12,roof:7,concrete:14,glass:9,siding:5,paint:5})[name]||6;
  const stone=name==='concrete',paint=name==='paint';
  if(stone)mat.muralAtlas=muralTexture();
  mat.onBeforeCompile=shader=>{
    if(stone)finishUniforms(shader,{concrete:mat});
    const varying='varying vec4 vEdgeMetres;\n'+(masonry?'varying float vAligned;\n#ifdef COURSE_UNIT\n varying float vSection;\n#endif\n':'')+
      (weather?'varying vec3 vWeather;\n':'')+(wood?'varying vec2 vPlank;\n':'');
    if(weather)shader.uniforms.weatherAtlas={value:stains};
    if(wood)shader.uniforms.plankMap={value:map};
    shader.vertexShader=varying+(wood?'attribute float boardCount;\n':'')+(masonry?'#ifdef COURSE_UNIT\n attribute vec3 cellOffset, wallSize;\n#endif\n':'')+(weather?'attribute vec3 restOrigin;\n':'')+
      shader.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      ${wood?'vPlank=vec2(-1.);':''}
      #ifdef USE_INSTANCING
        vec3 dim=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
        vec2 span=vec2(abs(normal.x)>.5 ? dim.z:dim.x,abs(normal.y)>.5 ? dim.z:dim.y);
        vec2 local=(vec2(abs(normal.x)>.5?position.z:position.x,abs(normal.y)>.5?position.z:position.y)+.5)*span;
        vEdgeMetres=vec4(uv,1.-uv)*span.xyxy;
        ${brushed?'if(span.y>span.x) local=local.yx;':name==='roof'?'if(abs(normal.y)>.5) local=local.yx;':''}
        vMapUv=(mapTransform * vec3(local,1.)).xy;
        ${wood?`
          if(boardCount>.5 && abs(normal.y)>.5){
            // Prevent a rotating square panel from flipping grain direction.
            vec2 along=dim.z>dim.x+.00001?position.zx:position.xz;
            vPlank=(along+.5)*vec2(max(dim.x,dim.z),boardCount);
          }
        `:''}
        vec3 panelPosition=position;
        ${masonry?unitUv+masonryUv:''}
        ${unit?'vMapUv=(mapTransform*vec3(uv*span,1.)).xy;':''}
        ${weather?facadeUv:''}
      #else
        vEdgeMetres=vec4(1.);
        ${masonry?'vAligned=0.;':''}
        ${weather?'vWeather=vec3(uv,1.);':''}
      #endif
    `);
    if(wood)shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      vec4 sampledDiffuseColor=vec4(1.);
      if(vPlank.x<0.) {
        sampledDiffuseColor=texture2D(map,vMapUv);
        diffuseColor*=sampledDiffuseColor;
      }
    `);
    if(masonry)shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      vec4 tile=texture2D(map,vMapUv);
      vec2 bond=mix(tile.rg,tile.ba,vAligned);
      diffuseColor.rgb*=bond.x;
    `);
    // Thin bevels integrate over the pixel footprint to avoid sparkling in
    // motion. Variation in the chip band breaks up perfectly square borders.
    shader.fragmentShader=varying+(stone?firedFinish:'')+(wood?floorShader:'')+(weather?'uniform sampler2D weatherAtlas;\n':'')+
      shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      ${stone||paint?`
        vec3 tint=diffuse;
        #if defined(USE_COLOR) || defined(USE_COLOR_ALPHA)
          tint*=vColor.rgb;
        #endif
        ${stone?'vec2 coatingUV=vMapUv;':lampFinish}
      `:''}
      ${wood?'if(vPlank.x>=0.) {diffuseColor.rgb=plankFinish(diffuseColor.rgb,vPlank);} else {':''}
      ${masonry?'diffuseColor.rgb=mix(vec3(.56,.5,.413)*bond.x,diffuseColor.rgb,bond.y);':''}
      vec2 px=max(vec2(.0001),fwidth(vEdgeMetres.xy));
      vec2 band=vec2(${(millimetres/1000).toFixed(3)})+px*.57;
      vec4 bevel=clamp((band.xyxy-vEdgeMetres)/px.xyxy,0.,1.);
      bevel*=min(vec2(1.),${(millimetres/600).toFixed(4)}/px).xyxy;
      float top=max(bevel.x,bevel.w);
      float bottom=max(bevel.y,bevel.z);
      vec2 rim=min(vEdgeMetres.xy,vEdgeMetres.zw);
      float seam=1.-smoothstep(.0,${(millimetres/180).toFixed(4)},min(rim.x,rim.y));
      diffuseColor.rgb*=1.-.17*seam-.23*bottom+.27*top;
      diffuseColor.rgb+=vec3(1.,.93,.82)*(.047*top);
      ${weather?`
        vec4 wear=texture2D(weatherAtlas,vWeather.xy);
        float blotch=smoothstep(.45,.98,wear.r);
        float trickle=wear.g*(.42+.76*wear.r);
        float groundDirt=1.-smoothstep(.04,.67,vWeather.z+.39*(.5-wear.r)-.18*wear.b);
        float nearEdge=seam*(.44+.73*wear.b);
        float salt=wear.a*(.34+.64*wear.r);
        ${finish(name)}
        #ifdef COURSE_UNIT
          // An exposed return keeps a little of the pale mortar bed.
          float scuff=smoothstep(.38,.92,wear.b+.2*wear.a);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.405,.281)*(.43+.52*bond.x),vSection*(.095+.29*scuff));
        #endif
        float soil=clamp(.39*blotch+.33*trickle+.47*groundDirt+.18*nearEdge,0.,.84);
        diffuseColor.rgb*=vec3(1.065)-soil*vec3(.97,1.015,1.102);
      `:''}
      ${unit?`
        float chip=seam*(1.-smoothstep(.28,.72,sampledDiffuseColor.r));
        diffuseColor.rgb+=vec3(.12,.063,.039)*chip;
        float traces=(1.-smoothstep(.001,.0055,min(rim.x,rim.y)))*smoothstep(.45,.84,sampledDiffuseColor.r);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.27,.225,.181),.58*traces);
      `:''}
      ${wood?'}':''}
    `);
    if(name==='glass')shader.fragmentShader=shader.fragmentShader.replace('#include <envmap_fragment>',glazing('trickle+.12*wear.a','seam','0.'));
    // Derive a bounded surface gradient from already-filtered albedo.
    // It needs no extra taps and falls away naturally at distance.
    const mm=({concrete:3.1,brick:2.9,clay:1.6,metal:.7,wood:1.2,paint:.65,siding:1.2,plaster:1.8})[name];
    if(mm)shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      float heightField=${masonry?'bond.x+.58*bond.y':'sampledDiffuseColor.r'}*${mm*.001}${stone?'+relief':''};
      vec3 dX=-dFdx(vViewPosition),dY=-dFdy(vViewPosition);
      vec3 cX=cross(dY,normal),cY=cross(normal,dX);
      float area=dot(dX,cX);
      vec3 gradient=(dFdx(heightField)*cX+dFdy(heightField)*cY)*sign(area)/max(.00000001,abs(area));
      normal=normalize(normal-clamp(gradient,-.34,.34));
    `);
  };
  return mat;
}
export function materials(){
  const it=materialSteps()
  let r=it.next()
  while(!r.done)r=it.next()
  return r.value
}
export function* materialSteps(){
  const stains=yield* weatherMap();
  const build=(name,map,options)=>surface(name,map,stains,options);
  const wood=yield* texture(512,1.9,.64,(u,v,g)=>{
    // Sag the grain around two knots, preserving periodic boundaries.
    const dx=(u<.5?u-.228:u-.77)*2.15,dy=v-(u<.5?.635:.31);
    const r2=dx*dx+dy*dy,bend=Math.max(0,1-r2*18);
    const warp=noise(u,v,4,6),t=v+.028*warp+.005*noise(u,v,8,21)-dy*bend*bend*.84;
    const pore=noise(u,t,9,164),warm=noise(u,t,3,21);
    const ribbon=fract(t*39+warm*1.72+noise(u,t,6,12)*.39);
    const knot=r2<.007?Math.max(0,1-r2*144)*(68+42*Math.cos(Math.sqrt(r2)*300+warp*4)):0;
    const check=clamp((.48*warm+.52*pore-.7)*7);
    return 177+35*warp+46*warm+39*pore-65*ribbon**6+g*26-knot-
      (pore<.112?37:0)-(ribbon<.1?check*103:0);
  });
  const brick=yield* masonryMap();
  const clay=yield* texture(256,.42,.26,(u,v,g)=>{
    const crust=noise(u,v,25,32),ash=noise(u,v,6,8),pore=noise(u,v,91,76);
    const pit=clamp((.55*crust+.45*pore+.13*g-.66)*6);
    return 176+ash*41+crust*18+pore*39+g*37-pit*73-(g<-.447?36:0);
  });
  const roof=yield* texture(512,2.1,1.36,(u,v,g)=>{
    const y=v*8,x=u*7+((y|0)%2)*.5,fy=fract(y),fx=fract(x);
    const shingle=hash((x|0)%7,y|0),dapple=noise(u,v,44,33);
    const frayed=.038*dapple+.018*g;
    return 176+shingle*58+g*61+dapple*39-(fx<.016+frayed?105:0)-
      119*fy**5+(fy<.021+frayed?32:0)-(dapple+.21*g<.15?64:0);
  });
  const concrete=yield* texture(256,1.5,1.5,(u,v,g)=>{
    const patches=noise(u,v,7),pits=noise(u,v,93),stones=noise(u,v,36);
    const flaw=Math.abs(.68*patches+.32*stones-.37+.074*(pits-.5));
    const crack=flaw<.011&&stones<.51?64:0;
    return 176+48*patches+22*stones+24*pits+g*43-(g<-.462?43:0)-
      (pits<.18?67:pits<.225?-17:0)-crack;
  });
  const paint=yield* texture(256,1.32,.76,(u,v,g)=>{
    const coat=noise(u,v,6,7),grain=noise(u,v,7,101),scratch=noise(u,v,3,205);
    const chip=coat*.57+scratch*.34+grain*.09+g*.09;
    return (chip<.19?101:chip<.214?224:208)+27*coat+23*grain+12*scratch+g*18-
      (coat>.705&&scratch<.13?66:0);
  });
  const fabric=yield* texture(128,.25,.25,(u,v,g)=>211+20*Math.cos(u*201.062)+16*Math.sin(v*201.062)+g*26+noise(u,v,9)*13);
  const siding=yield* texture(512,1.6,1.536,(u,v,g)=>{
    const f=fract(v*8),grain=noise(u,v+.006*noise(u,v,5,13),5,189);
    const rain=noise(u,v,110,8),cloud=noise(u,v,6,9);
    const drip=clamp((.3-rain)*4)*clamp(1.45*f+.72*cloud-.72);
    const flake=clamp((grain*.52+rain*.21+cloud*.27+.14*g-.78)*14);
    return 204+32*grain+21*cloud+12*rain+g*16-95*f**8+(f<.056?26:0)-drip*58-flake*99;
  });
  const metal=yield* texture(128,.5,.5,(u,v,g)=>{
    const scratch=noise(u,v,3,111),oil=noise(u,v,7,4);
    return 189+42*scratch+g*23+oil*34-(scratch<.14&&oil<.43?56:0);
  });
  const plaster=yield* texture(256,1.25,1.25,(u,v,g)=>{
    const coat=noise(u,v,5),pock=noise(u,v,82);
    return 207+23*coat+19*noise(u,v,28)+17*pock+g*29-(pock<.09&&coat<.42?61:0);
  });
  const glass=yield* texture(128,1,1,(u,v,g)=>228+noise(u,v,48,2)*22+g*6+noise(u,v,13,3)*11);
  return {
    wood:build('wood',wood),siding:build('siding',siding),
    brick:build('brick',brick),clay:build('clay',clay),concrete:build('concrete',concrete),
    roof:build('roof',roof),paint:build('paint',paint,{specular:0x121212,shininess:21}),
    metal:build('metal',metal,{specular:0x636466,shininess:38}),
    glass:build('glass',glass,{specular:0xdddddd,shininess:105,envMap:probe(),
      combine:T.MixOperation,reflectivity:.52,transparent:true,opacity:.76,depthWrite:false}),
    fabric:build('fabric',fabric),plaster:build('plaster',plaster),
    leaf:build('leaf',concrete,{specular:0x0d0d0d})
  };
}

export function finishUniforms(shader,mats){
  shader.uniforms.muralAtlas={value:mats.concrete?.muralAtlas??null};
  // Keep the same specular lobe as a column changes from an instance
  // to a dented mesh, then to disjoint sections in the shard buffer.
  shader.fragmentShader=shader.fragmentShader.replace('#include <lights_phong_fragment>',`
    #include <lights_phong_fragment>
    material.specularColor+=glazeLevel*vec3(.18,.19,.2);
    material.specularShininess+=glazeLevel*53.;
  `);
}
