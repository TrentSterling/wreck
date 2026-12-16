import {build} from 'esbuild'
import {readFile,writeFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'

// The browser and its module worker run in separate contexts. Each bundle
// must load without importing any more scripts from the network.
const output=await build({entryPoints:['docs/game.js','docs/worker.js'],bundle:true,
 format:'esm',target:'es2022',minify:true,keepNames:true,outdir:'docs/dist',metafile:true,
 legalComments:'inline'})
const entries=[]
for(const name of ['game','worker']){
 const file='docs/dist/'+name+'.js'
 if(output.metafile.outputs[file].imports.length)throw Error('Unbundled dependency in '+file)
 entries.push('./dist/'+name+'.js?v='+createHash('sha256').update(await readFile(file)).digest('hex').slice(0,16))
}
const html=await readFile('docs/index.html','utf8')
const pattern=/const bundles=\[.*?\]/
if(!pattern.test(html))throw Error('Loader missing')
await writeFile('docs/index.html',html.replace(pattern,'const bundles='+JSON.stringify(entries)))
console.log(entries)
