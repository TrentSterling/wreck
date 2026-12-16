import {districts,kindNames,streets} from './layout.js?v=60'
const $=id=>document.getElementById(id)
export function cityMap(plan,loss,travel){
 const el=$('mapGrid'),buttons=[]
 const types={pier:'dock',gantry:'dock',foundry:'dock',ranch:'home',villa:'home',house:'home',apartment:'apt',shop:'retail',tower:'tall',warehouse:'factory'}
 const describe=s=>{
  const [start,end]=plan.lots[s.id]
  const damage=Math.round(100*loss[s.id]/(end-start))
  $('selection').textContent=s.address+'  ·  '+(s.lab?'Materials Lab':kindNames[s.kind])
  $('condition').textContent=damage?damage+'% destroyed':'Intact'
 }
 for(let j=-2;j<3;j++)for(let i=-2;i<3;i++){
  const block=document.createElement('div');block.className='block'
  for(let facing of [-1,1]){
   const row=districts.filter(s=>s.i===i&&s.j===j&&s.facing===facing)
   for(const s of row){
    const b=document.createElement('button')
    b.title=(s.lab?'Materials Lab':kindNames[s.kind])+' · '+s.address;b.setAttribute('aria-label',b.title)
    b.className=types[s.kind]
    if(s.lab){b.style.boxShadow='inset 0 0 0 2px #ffc337';b.style.backgroundColor='#a56c17'}
    b.onmouseenter=b.onfocus=()=>describe(s)
    b.onclick=()=>travel(s)
    block.append(b);buttons[s.id]=b
   }
  }
  el.append(block)
 }
 for(const name of streets){
  const t=document.createElement('span');t.textContent=name;$('roadLabels').append(t)
 }
 const pin=$('you')
 return (pos,near)=>{
  for(const s of districts){
   const [lo,hi]=plan.lots[s.id]
   buttons[s.id].classList.toggle('damaged',loss[s.id]>0)
   buttons[s.id].classList.toggle('ruin',loss[s.id]>.6*(hi-lo))
  }
  describe(near)
  pin.style.left=100*(pos.x+150)/300+'%'
  pin.style.top=100*(pos.z+152)/280+'%'
  $('cityMap').showModal()
 }
}
