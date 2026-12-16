// Concrete substrates retain their original meter-space UVs all the way
// through dents and fracture. Select a finish before applying albedo or wear.
// Loose faces use an 8-bit linear tint so allow a half step per channel.
import {Color} from './three.module.js'
const matches=hex=>'all(lessThan(abs(tint-vec3('+new Color(hex).toArray().map(x=>x.toFixed(6)).join(',')+')),vec3(.0021)))'
export const firedFinish=`
uniform sampler2D muralAtlas;
float glazeLevel=0.;
float relief=0.;
vec3 firedSurface(vec3 base,vec3 tint,vec2 st,float height,float texel,vec4 wear) {
  bool teal=${matches(0x146869)};
  bool red=${matches(0x8b2637)};
  bool floorStone=${matches(0xbcb5a8)};
  bool panel=${matches(0xe3d6bc)};
  bool mural=${matches(0xf5ecdb)};
  if(!(teal||red||floorStone||panel||mural))return base;
  // The mural uses local projection so each surviving triangle retains
  // exactly its portion of the art when the rest of the wall is removed.
  vec2 metres=st*1.50;
  if(mural)base=texture2D(muralAtlas,metres/vec2(6.72,3.16)).rgb*(.48+.56*texel);
  bool pier=teal||red;
  bool wainscot=panel&&height<1.08;
  bool glazed=pier||wainscot||mural;
  vec2 size=pier?vec2(.14533,.145):panel?vec2(1.049,1.0867):mural?vec2(6.72,3.16)*23./vec2(2048.,960.):vec2(.652,.612);
  vec2 uv=metres/size;
  if(mural)uv.y-=960./23.;
  vec2 footprint=max(fwidth(metres),vec2(.0001));
  float aa=max(.001,fwidth(height));
  if(pier||panel){
    float ed=panel?abs(height-1.05)-.030:min(abs(height-.405),abs(height-2.955))-.055;
    float stripe=1.-smoothstep(-aa*.5,aa*.5,ed);
    vec3 body=panel?mix(vec3(.007,.138,.141),tint,smoothstep(1.047,1.053,height)):tint;
    base=mix(body,vec3(1.,.345,.024),stripe)*(.68+.39*texel);
  }
  // Recessed grout with a bright return on the upper and left lips.
  // Limit coverage to the projected width as each cell becomes subpixel.
  vec2 centre=fract(uv)-.5;
  vec2 edge=size*(.5-abs(centre));
  float joint=(glazed?.0018:.0027)*(.84+.32*wear.b);
  vec2 reveal=clamp((joint-edge)/footprint+.5,0.,1.)*min(vec2(1.),2.*joint/footprint);
  vec2 lip=clamp((joint+.0023-edge)/footprint+.5,0.,1.)*min(vec2(1.),.005/footprint);
  float grout=max(reveal.x,reveal.y);
  float rim=dot(max(vec2(0.),lip-reveal),sign(centre)*vec2(-1.,1.));
  vec2 cell=floor(uv);
  float kiln=fract(52.982*fract(dot(cell,vec2(.06711056,.00583715))))-.5;
  base*=1.+kiln*(glazed?.161:.082)+.28*rim;
  base+=max(0.,rim)*vec3(.068,.075,.078);
  vec3 fill=glazed?vec3(.046,.049,.047):vec3(.094,.077,.062);
  base=mix(base,fill*(.78+.37*wear.r),.85*grout);
  glazeLevel=glazed?(1.-grout)*(.76+.24*kiln-.3*wear.a):.0;
  relief=.00038*rim-.0024*grout;
  return base;
}`
export const lampFinish=`
  if(${matches(0xfffddd)})totalEmissiveRadiance+=vec3(1.65,1.19,.76);
`
