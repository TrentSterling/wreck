import * as T from './three.module.js'

// "Last Crossing". The glaze belongs to the original slab. Fragments reuse
// its member-space UVs so a shard carries just its own little bit of the scene.
export function muralTexture(){
 const c=document.createElement('canvas'),w=c.width=2048,h=c.height=960
 const g=c.getContext('2d')
 const tex=new T.CanvasTexture(c)
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
 if(!g.createLinearGradient)return tex
 let seed=279113
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const rect=(color,...box)=>{g.fillStyle=color;g.fillRect(...box)}
 const poly=(color,...pts)=>{
  g.fillStyle=color;g.beginPath();g.moveTo(pts[0],pts[1])
  for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1])
  g.closePath();g.fill()
 }
 const disk=(color,x,y,r)=>{g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
 const gradient=(top,bottom,y0,y1)=>{
  const grad=g.createLinearGradient(0,y0,0,y1)
  grad.addColorStop(0,top);grad.addColorStop(1,bottom);return grad
 }
 rect('#7e2638',0,0,w,h)
 rect('#123743',0,0,w,812)
 rect('#efae43',0,65,w,16);rect('#efae43',0,787,w,10)
 rect(gradient('#54a8b6','#ffdf9a',89,510),0,90,w,682)
 disk('#ffd36b',1290,374,223);disk('#fa9d38',1290,374,201)
 for(let i=0;i<20;i++)rect('#fff0c276',400+rand()*1100,155+rand()*257,20+rand()*219,4+rand()*9)
 for(let j=0;j<3;j++){
  for(let x=-50;x<w;x+=150){
   const y=365+51*j+rand()*53-135*Math.abs(x-1190)/1190
   poly(['#6d9e9d','#397d83','#225a66'][j],x-270,534,x,y,x+105,y+33,x+310,534)
  }
 }
 // Angular liner, gold portholes, twin funnels and bow wave.
 rect(gradient('#178d96','#0a3449',490,776),0,490,w,286)
 for(let i=0;i<360;i++){
  const x=rand()*w,y=rand()*281+490
  rect(Math.abs(x-1250)<rand()*220+50?'#ffe799ae':rand()<.57?'#6dcaba80':'#16324c70',x,y,13+rand()*99,2+rand()*6)
 }
 poly('#f36d39',389,517,1073,517,1017,560,460,560)
 poly('#122a3c',335,441,763,441,1165,391,1080,525,408,525)
 poly('#f7e2b8',451,441,451,357,874,357,874,427,763,441)
 rect('#fdf0c8',540,308,255,54)
 for(let x=466;x<857;x+=33)rect('#1c4d59',x,370,20,26)
 for(let x=553;x<787;x+=33)rect('#163551',x,320,19,21)
 for(const x of [562,674]){
  poly('#c64131',x,308,x-20,231,x+44,231,x+63,308)
  poly('#162e43',x-20,231,x-25,209,x+39,209,x+44,231)
 }
 for(let x=482;x<1040;x+=39)disk('#ffc14b',x,467,7)
 poly('#ecf5d5',947,563,1178,488,1121,538,1492,549,1282,565)
 poly('#82d1bf',44,585,494,541,621,567,794,578)
 for(const [x,y,r] of [[1505,228,60],[1645,268,40],[1434,307,32],[237,194,51]]){
  poly('#123341',x-r,y,x-r*.55,y+2,x,y+r*.28,x+r*.62,y-r*.19,x+r,y-r*.14,x+r*.5,y,x,y+r*.55)
 }
 for(let x=0;x<w;x+=23)for(let y=0;y<h;y+=23){
  rect(rand()>.5?'rgba(245,221,177,'+rand()*.157+')':'rgba(12,35,41,'+rand()*.127+')',x,y,23,23)
  rect('#251f246c',x,y,1.6,23);rect('#251f2473',x,y,23,1.6)
  rect('#ffffea59',x+2,y+2,1,20);rect('#ffffea42',x+2,y+2,20,1)
  if(rand()<.15)rect('#2520236a',x+rand()*21,y+rand()*21,1+rand()*2,1+rand()*2)
 }
 return tex
}
