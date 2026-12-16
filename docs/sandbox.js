// Each card is a single game action. A garage pick immediately seats the player.
const icons={
 hero:'M12 2 3 6l2 10 7 6 7-6 2-10zM13 6l-4 6h6l-4 6',
 tornado:'M2 5q8-4 20-1M3 9q9-4 17-2M5 12l13-2M7 15l9-2M9 18l5-2M12 19l-3 3',
 fire:'M9 21Q0 18 7 8q0 5 3 4 5-5 1-10 11 6 8 15-1 3-5 4 3-4-2-7 1 4-3 7Z',
 water:'M12 2Q4 12 5 16a7 7 0 0 0 14 0Q20 12 12 2ZM9 15q0 3 3 3',
 blackout:'M14 2 4 14h7l-1 8 10-12h-7Z',
 clear:'M3 7h10a2.5 2.5 0 1 0-2.5-2.5M2 12h17a2.5 2.5 0 1 1-2.5 2.5M4 17h6a2.5 2.5 0 1 1-2.5 2.5',
 weld:'M5 19l-3-3 8-8 3 3-8 8Zm9-13 2-4m1 6 5-2m-5 5 4 2m-7 1 1 4M3 22h18',
 rope:'M5 7a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm14 6a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM5 7q0 14 7 14 7 0 7-8',
 hinge:'M10 3h4v18h-4zM9 5H2v14h7m6-14h7v14h-7M6 9v1m0 4v1m12-6v1m0 4v1M10 9h4m-4 6h4',
 freeze:'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3m0 16-3-3-3 3M3 11l4-2-1-4m12 0-1 4 4 2M3 13l4 2-1 4m12 0-1-4 4-2',
 duplicate:'M9 9h12v12H9zM6 15H3V3h12v3',
 thruster:'M8 13 16 3l5 5-10 8zM7 9l8 8m-9-3-4 5m7-2-3 5m-2-11-2 2',
 car:'M2 15v-4l4-1 4-4h6l4 5 2 1v4h-2m-5 0H9m-5 0H2M6 10h13m-5-4v4M4 16a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0m11 0a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0',
 truck:'M2 7h11v7H3zM13 14V6h5l4 6v4h-1m-5 0H9m-5 0H2M16 7v4h5M4 17a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0m12 0a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0',
 bus:'M2 16V5h18l2 7v4h-2m-5 0H9m-5 0H2m0-5h19M7 6v5m5-5v5m5-5v5M4 16a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0m11 0a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0',
 excavator:'M4 17h8a2 2 0 1 1 0 4H4a2 2 0 0 1 0-4zM2 15v-4h4V7h4l2 8zM11 10l5-7 5 9m-3-2-3-4m7 7-3 4-3-3 3-1z',
 dozer:'M4 16h8a2 2 0 1 1 0 4H4a2 2 0 0 1 0-4zM3 14V6h8v4l5 1v3zM2 5h10m2 13h5m-1-8q0 9 4 10h-4l-2-4',
 crane:'M4 17h7a2 2 0 1 1 0 4H4a2 2 0 0 1 0-4zM3 15V9h5l2 6zM9 10l9-8 2 2-10 10m9-9v8m-3 3a3 3 0 1 0 6 0 3 3 0 1 0-6 0'
}
export const tools=['hammer','launcher','grabber','hero','tornado','fire','water','blackout','weld','rope','hinge','freeze','duplicate','thruster']
export const names={hammer:'Hammer',launcher:'Launcher',grabber:'Grabber',hero:'Superhuman',tornado:'Tornado',fire:'Ignite',water:'Water main',blackout:'Blackout',clear:'Clear storm',
 car:'Coupe',truck:'Dump truck',bus:'City bus',excavator:'Excavator',dozer:'Bulldozer',crane:'Wrecking ball',
 weld:'Weld',rope:'Rope',hinge:'Hinge',freeze:'Freeze',duplicate:'Duplicate',thruster:'Thruster'}
export const hints={hero:'Click to punch · Right click to lift · B to slam · Shift to ram',tornado:'Click to send a tornado · Right click to clear',fire:'Click dry wood to ignite',water:'Click to flood an area and put out fire',blackout:'Click to cut power to a block',
 weld:'Pick two parts to weld',rope:'Pick two anchors for a rope',hinge:'Pick two parts to hinge',freeze:'Click to freeze or thaw',duplicate:'Click a part to clone it',thruster:'Click to attach or remove thrust'}
export const glyph=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
export function palette(pick){
 const content=document.getElementById('cards')
 for(const [title,group] of [['Powers & events',['hero','tornado','fire','water','blackout','clear']],['Garage',['car','truck','bus','excavator','dozer','crane']],['Physics tools',tools.slice(8)]]){
  const col=document.createElement('section')
  col.innerHTML='<h3>'+title+'</h3>'
  for(const k of group){
   const i=tools.indexOf(k),btn=document.createElement('button')
   btn.innerHTML=glyph(k)+'<span>'+names[k]+'</span>'+(i>=3&&i<8?'<kbd>'+(i+1)+'</kbd>':'')
   btn.dataset.choice=k;btn.onclick=()=>pick(k);col.append(btn)
  }
  content.append(col)
 }
}
