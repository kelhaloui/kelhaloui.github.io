const assert=require("node:assert/strict");
const pw=require("playwright");
const fs=require("node:fs");
const http=require('node:http');
const path=require("node:path");
const server=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://127.0.0.1/');
 const f=path.resolve('.'+(url.pathname.endsWith('/')?url.pathname+'index.html':url.pathname));
 if(!f.startsWith(process.cwd()+'/')){res.writeHead(404);return res.end()}
 const type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.svg':'image/svg+xml','.woff2':'font/woff2'}[path.extname(f)]||'application/octet-stream';
 res.setHeader('content-type',type);
 if(fs.existsSync(f)&&fs.statSync(f).isFile())return res.end(fs.readFileSync(f));
 if(url.pathname==='/ayah/270/remote.js')return res.end("window.LittleAyahRemote={keyForEvent:function(){return ''}};");
 if(url.pathname.startsWith('/ayah/')||url.pathname.endsWith('.woff2'))return res.end();
 res.writeHead(404);res.end();
});
server.listen(0,'127.0.0.1',async()=>{
 const browser=await pw.chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
 try{
 const p=await browser.newPage({viewport:{width:1280,height:720}});
 p.setDefaultTimeout(5000);
 const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error('Page error',e.message.slice(0,160))});
 await p.addInitScript(()=>{
    window.played=[];
    const A=window.Audio;
    window.Audio=function(){const a=new A();window.lastSound=a;a.addEventListener('playing',()=>played.push(a.src.startsWith('data:')?'embedded':a.src.split('/').pop()));return a};
 });
 await p.goto('http://127.0.0.1:'+server.address().port+'/read/');
 await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
 const count=()=>p.evaluate(()=>window.played.length);
 async function hear(key,match){
   const old=await count();
   if(key.startsWith('#'))await p.click(key);
   else await p.keyboard.press(key);
   await p.waitForFunction(n=>window.played.length>n,old);
   const heard=await p.evaluate(()=>window.played[window.played.length-1]);
   if(match)assert.match(heard,match);
   return heard;
 }
 for(let lv=0;lv<13;lv++){
   await p.click('#levels');
   await p.click('#lv-'+lv);
   const card=await hear('4',lv>=4&&lv!==10?/\.mp3\?v=1\.3\.0/:null);
   const guide=await hear(lv%2?'6':'#guide',new RegExp('^g'+String(lv).padStart(2,'0')+'\\.mp3'));
   console.log('Level',lv+1,'card',card,'guide',guide);
   if(!lv)await hear('5',/embedded/);
   if(lv===2){
     await p.click('#flip');
     await hear('#speak',/\.mp3/);
   }
 }
 const status=await p.evaluate(async()=>{const r=await fetch(window.lastSound.src,{headers:{Range:'bytes=144-287'}});return [r.status,(await r.arrayBuffer()).byteLength]});
 assert.deepEqual(status,[206,144]);
 await p.context().setOffline(true);
 await hear('4',/\.mp3/);await hear('6',/\.mp3/);
 await p.context().setOffline(false);
 await p.click('#options');await p.click('#toggle-slow');await p.click('#close');await hear('4');
 assert.equal(await p.evaluate(()=>lastSound.playbackRate),0.77);
 await p.click('#options');await p.click('#toggle-sound');await p.click('#close');
 const old=await count();await p.keyboard.press('6');await p.keyboard.press('4');await p.waitForTimeout(300);assert.equal(await count(),old);
 await p.click('#options');await p.click('#toggle-sound');await p.click('#close');
 await p.click('#levels');await p.click('#lv-0');
 await p.evaluate(()=>{
  const src=AudioBufferSourceNode.prototype;
  const begin=src.start,end=src.stop;
  window.started=[];window.canceled=0;
  src.start=function(...args){started.push([this.buffer.duration,this.playbackRate.value]);return begin.apply(this,args)};
  src.stop=function(...args){canceled++;return end.apply(this,args)};
  const media=HTMLMediaElement.prototype,play=media.play;
  media.play=function(){
    if(this.src.startsWith('data:'))return Promise.reject(Error('Data URL rejected by TV'));
    if(this.src.startsWith('blob:'))return play.call(this);
    if(window.forceError)return Promise.reject(Error('TV rejected MP3'));
    return new Promise(()=>{});
  };
 });
 await p.keyboard.press('4');
 await p.waitForFunction(()=>started.length===1);
 assert.ok(await p.evaluate(()=>started[0][0]>.05&&Math.abs(started[0][1]-.77)<.001));
 await p.keyboard.press('6');
 await p.waitForFunction(()=>started.length===2);
 assert.ok(await p.evaluate(()=>started[1][0]>1));
 const stopped=await p.evaluate(()=>canceled);
 await p.click('#next');
 assert.equal(await p.evaluate(()=>canceled),stopped+1);
 await p.keyboard.press('6');await p.click('#next');await p.waitForTimeout(3500);
 assert.equal(await p.evaluate(()=>started.length),2);
 await p.evaluate(()=>{window.forceError=true;AudioContext.prototype.decodeAudioData=function(data,ok,bad){bad(Error('Decode failed'))}});
 await hear('4');
 assert.ok(await p.evaluate(()=>lastSound.src.startsWith('blob:')));
 console.log('PASS. Simulated TV with data URLs rejected, file playback stalled, active source canceled, pending retry canceled, blob replay verified.');
 assert.deepEqual(errors,[]);console.log('PASS. Played 13 levels and guides, example and letter, cached byte range, offline replay, slow and mute.');
 }catch(e){console.error(String(e).slice(0,520));process.exitCode=1}finally{await browser.close();server.close()}
});
