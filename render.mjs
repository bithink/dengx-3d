import { chromium } from 'playwright-core';
import fs from 'fs'; import os from 'os'; import path from 'path';
import { createServer } from 'http';
fs.mkdirSync('frames',{recursive:true});
let exe=process.env.CHROME_PATH||'';
if(!exe){ try{ exe=chromium.executablePath(); }catch{} }
if(!exe||!fs.existsSync(exe)){
  const cache=path.join(os.homedir(),'.cache/ms-playwright');
  const cari=(dir)=>{ for(const e of fs.readdirSync(dir,{withFileTypes:true})){
    const p=path.join(dir,e.name);
    if(e.isDirectory()){ const r=cari(p); if(r) return r; }
    else if(e.name==='chrome-headless-shell'||e.name==='chrome') return p;
  } return ''; };
  exe=cari(cache);
}
console.log('chromium:',exe);
const browser=await chromium.launch({executablePath:exe,
  args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});
const page=await browser.newPage({viewport:{width:1080,height:1920}});
const srv=createServer((req,res)=>{const f=process.cwd()+decodeURIComponent(req.url.split('?')[0]);
  res.setHeader('Content-Type',f.endsWith('.js')?'text/javascript':'text/html');
  fs.createReadStream(f).on('error',()=>{res.writeHead(404);res.end();}).pipe(res);});
await new Promise(r=>srv.listen(0,'127.0.0.1',r));
await page.goto(`http://127.0.0.1:${srv.address().port}/scene.html`);
await page.waitForFunction(()=>window.siap===true);
const fps=Number(process.env.FPS||30),dur=Number(process.env.DUR||6),total=fps*dur,t0=Date.now();
for(let i=0;i<total;i++){
  await page.evaluate(t=>window.renderFrame(t), i/fps);
  await page.screenshot({path:`frames/f${String(i).padStart(4,'0')}.png`});
  if(i%30===0) console.log(i+'/'+total);
}
await browser.close(); srv.close();
console.log('render frame selesai',total,'frame dalam',((Date.now()-t0)/1000).toFixed(1),'detik');
