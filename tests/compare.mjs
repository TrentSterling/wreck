// node tests/compare.mjs /tmp/old-1 /tmp/old-2 ... -- /tmp/new-1 /tmp/new-2 ...
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const args=process.argv.slice(2),cut=args.indexOf('--')
assert(cut>0&&args.length===cut*2+1,'supply paired logs separated by --')
function read(path){
 const log=readFileSync(path,'utf8').trim().split('\n').map(s=>JSON.parse(s))
 assert.deepEqual(log.map(e=>e.scene),['build','spawn','column','gallery','crane','brick','street','scan','storm','cooldown','replay','reset','restart'])
 return Object.fromEntries(log.map(e=>[e.scene,e]))
}
const groups=[args.slice(0,cut).map(read),args.slice(cut+1).map(read)]
const base=groups[0][0]
function median(list){
 const a=list.sort((a,b)=>a-b),m=Math.floor(a.length/2)
 return a.length%2?a[m]:+(0.5*(a[m]+a[m-1])).toFixed(2)
}
function pair(f){return groups.map(g=>median(g.map(f))).join(' → ')}
const scenes=Object.keys(base).filter(k=>base[k].signature)
for(const log of groups.flat()){
 assert.equal(log.build.props,base.build.props)
 for(const id of scenes)for(const k of ['count','peak','colliders','detached','broken','fractures','signature'])
  assert.equal(log[id][k],base[id][k],id+' '+k)
}
const rows=scenes.map(id=>{
 const metric=(k,i=1)=>pair(v=>v[id][k][i])
 return {scene:id,peak:base[id].peak,'work p95':metric('work'),'work p99':metric('work',2),'view p95':metric('view'),'view p99':metric('view',2),'view max':metric('view',3),'triangles':pair(v=>v[id].tris),'draws':pair(v=>v[id].calls)}
})
console.table(rows)
console.log('Matched',scenes.length,'checkpoints across',cut*2,'runs')
for(const metric of ['cpuMs','view','work']){
 const total=v=>scenes.reduce((n,k)=>n+(metric==='cpuMs'?v[k][metric]:v[k][metric][4]),0)
 console.log(metric==='cpuMs'?'CPU ms':'samples > 16.67 ms '+metric,pair(v=>+total(v).toFixed(1)))
}
for(const i of [0,1,3])console.log('Scan p'+[50,95,99,100][i],pair(v=>v.scan.swap[i]))
for(const k of ['replay','reset'])console.log(k,pair(v=>v[k].ms))
