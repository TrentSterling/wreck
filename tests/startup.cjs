const assert=require('node:assert/strict')
const {chromium}=require('playwright')
;(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader']})
try{
const p=await b.newPage({viewport:{width:640,height:360}})
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,150))})
let block=true,seen={}
await p.route('**/*',route=>{
 let name=new URL(route.request().url()).pathname.split('/').pop()
 seen[name]=(seen[name]||0)+1
 if(name==='houses.js'||name==='game.js'&&block||['game.js','worker.js'].includes(name)&&seen[name]===1)return route.fulfill({status:503,body:'maintenance'})
 return route.continue()
})
await p.goto(process.argv[2]||'http://127.0.0.1:8080/',{waitUntil:'domcontentloaded'})
await p.waitForSelector('#boot button',{timeout:10000})
assert.match(await p.locator('#boot').innerText(),/HTTP 503/)
assert.equal(seen['game.js'],3)
block=false;seen={}
await p.click('#boot button')
await p.waitForSelector('#launch:enabled',{timeout:140000})
assert(!seen['houses.js'])
assert.equal(seen['game.js'],2)
assert.equal(seen['worker.js'],2)
await p.evaluate(()=>document.getElementById('launch').click())
await p.waitForSelector('body.play',{timeout:90000})
console.log('playing',await p.locator('#address').textContent())
}finally{await b.close()}
})()
