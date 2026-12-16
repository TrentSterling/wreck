import assert from 'node:assert/strict'
import {drain,meter} from '../docs/performance.js'
import {citySteps,cityPlan} from '../docs/city.js'
import {adaptiveQuality} from '../docs/finish.js'
const p=await drain(citySteps()),q=cityPlan()
assert.deepEqual(p.edges,q.edges)
assert.deepEqual(p.nodes,q.nodes)
const a=adaptiveQuality()
assert(a.ratio('economy',2073600,1)<a.ratio('lite',2073600,1))
let available=false,ended=0,reads=0
const m=meter({getExtension:()=>({}),createQuery:()=>({}),beginQuery(){},endQuery(){ended++},getQueryParameter(_,key){if(key===1)return available;reads++;return 4200000},QUERY_RESULT_AVAILABLE:1,getParameter:()=>false,deleteQuery(){}})
for(let i=0;i<20;i++){m.begin();m.end()}
assert.equal(ended,1);assert.equal(reads,0)
available=true;m.begin();m.end();assert.match(m.line,/4.2 ms/)
console.log('Sliced plan parity, low power and nonblocking GPU timing passed')
