import assert from 'node:assert/strict'
import {adaptiveQuality} from '../docs/finish.js'

const auto=adaptiveQuality()
const ratio=(setting='auto')=>auto.ratio(setting,1920*1080,1)
const sample=(ms,count)=>{for(let i=0;i<count;i++)auto.observe(Array(Math.ceil(550/ms)).fill(ms))}
assert.equal(adaptiveQuality(true).mode,'balanced')
assert.equal(auto.mode,'high')
// Isolated long frames and a short burst should not change graphics.
for(let i=0;i<16;i++)assert.equal(auto.observe([...Array(20).fill(16.67),300]),false)
sample(100,2);sample(16.67,1);sample(33,5)
assert.equal(ratio(),ratio('high'))
sample(33,1)
assert.equal(auto.mode,'high')
assert(ratio()>ratio('balanced')&&ratio()<ratio('high'))
sample(33,30)
assert.equal(auto.mode,'balanced')
assert(ratio()>ratio('lite')&&ratio()<ratio('balanced'))
sample(100,6)
assert.equal(auto.mode,'lite')
assert(ratio()<ratio('lite'))
assert.equal(ratio('high'),1)
sample(16.67,11);auto.reset();sample(16.67,1)
assert.equal(auto.mode,'lite')
sample(16.67,60)
assert.equal(auto.mode,'high')
assert.equal(ratio(),ratio('high'))
console.log('Auto graphics retains short bursts, eases sustained load and recovers.')
