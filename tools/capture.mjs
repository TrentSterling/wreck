// npm install --no-save playwright && npx playwright install chromium
// node tools/capture.mjs [--video]   # ffmpeg required only for --video
import {stage,shots,frame} from './capture-scene.mjs'
import {createRequire} from 'node:module'
import {execFileSync} from 'node:child_process'
import {createServer} from 'node:http'
import {mkdtemp,mkdir,readFile,writeFile,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join,extname} from 'node:path'

const {chromium}=createRequire(import.meta.url)('playwright')
const work=await mkdtemp(join(tmpdir(),'wreck-'))
const dist=join(work,'site'),video=process.argv.includes('--video')
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.mjs':'text/javascript','.wasm':'application/wasm','.jpg':'image/jpeg','.woff2':'font/woff2'}
const server=createServer(async(req,res)=>{
 const url=new URL(req.url,'http://localhost')
 const path=url.pathname==='/'?'index.html':url.pathname.slice(1)
 if(!/^[\w.-]+$/.test(path)){res.writeHead(404).end();return}
 try{
  const body=await readFile(join(dist,path))
  res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream'}).end(body)
 }catch{res.writeHead(404).end()}
})
let browser
try{
 await stage(dist)
 await mkdir('captures',{recursive:true})
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader']})
 for(const [scene,width,filename] of [['house',1280,'social.jpg'],['loading',1920,'loading.jpg'],...(video?[['card',768,'loop.mp4']]:[])]){
  const page=await browser.newPage({viewport:{width:768,height:432}})
  page.on('pageerror',e=>console.error(e))
  page.on('console',m=>{if(m.type()==='error')console.error(m.text())})
  await page.goto('http://127.0.0.1:'+server.address().port+'/')
  await page.waitForFunction(()=>typeof window.photograph==='function',null,{timeout:180000})
  const clip=filename.endsWith('.mp4')
  const end=clip?87:shots[scene].still
  for(let t=0;t<=end;t+=3){
   const data=await page.evaluate(args=>window.photograph(args),frame(scene,t,width,clip||t===end))
   if(!data)continue
   const jpeg=Buffer.from(data.jpg,'base64')
   if(jpeg.length<12000)throw Error('Likely empty capture')
   await writeFile(clip?join(work,'frame'+t/3+'.jpg'):join('captures',filename),jpeg)
   if(t===end||t%30===0)console.log(filename,t,data.pieces,'detached',jpeg.length,'bytes')
  }
  await page.close()
  if(clip){
   // Cut the duplicated endpoint frames to keep motion continuous at the seam.
   const filter='scale=640:360,format=yuv420p,split=2[a][b];[b]reverse,trim=start_frame=1:end_frame=29,setpts=PTS-STARTPTS[r];[a][r]concat=n=2:v=1:a=0'
   execFileSync('ffmpeg',['-nostdin','-v','error','-y','-framerate','20','-i',join(work,'frame%d.jpg'),
    '-filter_complex',filter,'-an','-codec:v','libx264','-crf','26','-movflags','+faststart',join('captures',filename)])
  }
 }
}finally{
 await browser?.close()
 server.close()
 await rm(work,{recursive:true,force:true})
}
