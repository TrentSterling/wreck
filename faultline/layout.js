// All gameplay systems use this same ordered lot table, including fast travel.
// The original three houses keep IDs 0..2 so recorded impacts can be replayed.
export const streets=['Oak','Pine','Cedar','Sycamore','Maple','Ash']
export const districts=[]
const residential=['villa','ranch','ranch','villa','ranch','villa','shop']
function buildRow(i,j,facing){
 for(let k=-1;k<=1;k++){
  const id=districts.length,seed=(Math.imul(id+9,1664525)+1013904223)>>>0
  const x=i*60+15*k,z=j*56+(facing<0?-24:0)
  const downtown=j===-1&&Math.abs(i)<=1||i===1&&j===0
  let kind
  if(id<3)kind='house'
  else if(i===-1&&j===-2&&facing===1&&k<=0)kind=k===0?'foundry':'gantry'
  else if(i===-1&&j===-2&&facing===-1&&k===0)kind='pier'
  else if(downtown)kind=(i===0&&j===-1&&k===0||k===(facing===1?-1:1)&&i!==1)?'apartment':(seed%4===0?'shop':'tower')
  else if(j===-2||i===-2&&j<1)kind=['warehouse','shop','warehouse','warehouse','apartment'][((seed>>>7)+id)%5]
  else if((i===0&&j===0)||(j===1&&i===1)||i===2&&j===-1)kind=['apartment','shop','apartment','shop','ranch'][(seed>>>6)%5]
  else kind=residential[(seed>>>3)%residential.length]
  const street=streets[j+(facing===1?3:2)]
  const address=(100*(i+3)+50+24*k+(facing<0?1:0))+' '+street+' St'
  districts.push({id,x,z,kind,facing,i,j,seed,address})
  if(id===65)districts[id].lab=true
 }
}
buildRow(0,0,1)
for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)for(const facing of [1,-1]){
 if(i||j||facing!==1)buildRow(i,j,facing)
}
export const kindNames={pier:'North Quay',foundry:'Foundry 5',gantry:'Shipyard crane',house:'Bungalow',villa:'Villa',ranch:'Ranch',tower:'High-rise',shop:'Storefront',warehouse:'Warehouse',apartment:'Apartments'}
