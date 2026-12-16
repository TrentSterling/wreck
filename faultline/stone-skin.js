import * as T from './three.module.js'

// One tile for every crater, rubble face and cut. Pack a periodic stone field
// once on the CPU. A pair of filtered lookups replaces a Voronoi search for
// every pixel. RGBA = value, height, mineral warmth, distance from the joint.
let gravel
const unit=v=>Math.max(0,Math.min(v,1))
export function gravelAtlas(){
 if(gravel)return gravel
 const n=256,cells=16,w=n/cells,bytes=new Uint8Array(n*n*4)
 let seed=72971
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
 const sites=Array.from({length:cells*cells},()=>({
  x:.08+.84*rand(),y:.08+.84*rand(),tint:rand(),value:rand(),lift:rand(),dx:rand()-.5,dy:rand()-.5
 }))
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  let near=9,next=9,stone,px,py
  const j=(rand()-.5)*.078,i=(rand()-.5)*.078
  const u=(x+.5)/w+i,v=(y+.5)/w+j
  for(let b=(y>>4)-1;b<=(y>>4)+1;b++)for(let a=(x>>4)-1;a<=(x>>4)+1;a++){
   const s=sites[(b&15)*cells+(a&15)]
   const dx=u-a-s.x,dy=v-b-s.y,d=dx*dx+dy*dy
   if(d<near){next=near;near=d;stone=s;px=dx;py=dy}
   else next=Math.min(next,d)
  }
  const gap=Math.sqrt(next)-Math.sqrt(near),rim=unit((gap-.037)*7)
  const grain=rand()-.5,facet=px*stone.dx+py*stone.dy
  const chip=grain<-.464?-.28:grain>.473?.18:0
  const at=(y*n+x)*4
  bytes[at]=255*unit(.21+rim*(.11+.44*stone.value+.28*facet)+grain*.22+chip)
  bytes[at+1]=255*unit(.15+rim*(.19+.33*stone.lift+.47*facet)+grain*.11+chip*.32)
  bytes[at+2]=255*stone.tint
  bytes[at+3]=255*unit(gap)
 }
 gravel=new T.DataTexture(bytes,n,n)
 gravel.wrapS=gravel.wrapT=T.RepeatWrapping
 gravel.magFilter=T.LinearFilter;gravel.minFilter=T.LinearMipmapLinearFilter
 gravel.generateMipmaps=true;gravel.needsUpdate=true
 return gravel
}
const stoneShader=`
 uniform sampler2D gravelMap;
 float chipHeight=0.,burnish=0.;
 // New faces expose the substrate. Centimetre pores in fired clay have a
 // red body with pale inclusions, gypsum has much finer chalky pinholes.
 vec3 coreFinish(vec3 tint,vec2 st,bool clay){
   vec4 gritCell=texture2D(gravelMap,st*(clay?5.8:12.4));
   float pores=(1.-smoothstep(.04,.29,gritCell.r))*smoothstep(.48,.74,gritCell.b);
   float lime=smoothstep(.78,1.,gritCell.b)*smoothstep(.21,.8,gritCell.a);
   chipHeight+=(gritCell.g-.45-pores*.63)*(clay?.0036:.0017);
   vec3 dustColor=mix(tint,vec3(.85,.78,.66),lime*(clay?.68:.2));
   return dustColor*(.58+.84*gritCell.r-.39*pores);
 }
 vec3 aggregateFinish(vec2 pt,float weight){
   vec4 rock=texture2D(gravelMap,pt*2.45);
   vec4 sand=texture2D(gravelMap,mat2(5.9,4.6,-4.6,5.9)*pt);
   float cavity=smoothstep(.018,.14,rock.a+.095*(sand.r-.5));
   vec3 grain=mix(vec3(.73,.79,.89),vec3(1.13,1.025,.88),rock.b);
   float albedo=(.14+.86*rock.r)*(.26+.74*sand.r)*(.44+.56*cavity);
   chipHeight+=weight*(.008*(rock.g-.5)+.0025*(sand.g-.5));
   // Small specular facets, darker seams and a thin dust line where
   // individual stones part from the binder.
   float facet=smoothstep(.48,.86,rock.g)*cavity;
   burnish=max(burnish,.19*facet*weight);
   float paste=(1.-abs(2.*cavity-1.))*sand.r;
   return grain*(albedo+.111*paste+.068*facet);
 }`
// Convert the metric height to a view-space normal. Derivatives are taken
// outside the material branch, including on oblique moving fracture faces.
export function stoneFinish(s){
 s.uniforms.gravelMap={value:gravelAtlas()}
 s.fragmentShader=stoneShader+'\n'+s.fragmentShader.replace('#include <lights_phong_fragment>',`
   #include <lights_phong_fragment>
   material.specularColor+=burnish*vec3(.38,.402,.43);
   material.specularShininess+=burnish*55.;
 `).replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   vec2 chipSlope=vec2(dFdx(chipHeight),dFdy(chipHeight));
   vec3 chipDx=dFdx(-vViewPosition),chipDy=dFdy(-vViewPosition);
   if(chipHeight!=0.){
     vec3 a=cross(chipDy,normal),b=cross(normal,chipDx);
     float denom=dot(chipDx,a);
     vec3 slope=(chipSlope.x*a+chipSlope.y*b)*sign(denom)/max(1.e-10,abs(denom));
     normal=normalize(normal-slope*inversesqrt(1.+dot(slope,slope)));
   }
 `)
}
