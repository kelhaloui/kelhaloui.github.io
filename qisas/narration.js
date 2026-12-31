// One active chapter and player. Decode the chapter once and schedule just the
// requested words. The final MP3 frames are reserved for the quiz question.
(function(root){
'use strict';
var version='1.5.0',ctx=null,node=null,tag=null,url='',request=null,cache=null;
var token=0,timer=0,lit=null,active=false,callback=null;
function mark(i){
 var next=i<0?null:document.getElementById('w'+i);
 if(next===lit)return;
 if(lit)lit.classList.remove('speaking');
 lit=next;
 if(lit)lit.classList.add('speaking')
}
function stop(){
 ++token;clearInterval(timer);mark(-1);
 if(request){request.abort();request=null}
 if(node){node.onended=null;try{node.stop();node.disconnect()}catch(e){}node=null}
 if(tag){tag.onended=tag.onerror=null;tag.pause();tag.removeAttribute('src');tag.load()}
 if(url){URL.revokeObjectURL(url);url=''}
 active=false;
 if(callback){var end=callback;callback=null;end(false)}
}
function wake(){
 try{
  var AC=root.AudioContext||root.webkitAudioContext;
  if(AC&&!ctx)ctx=new AC();
  if(ctx&&ctx.state==='suspended'){var res=ctx.resume();if(res&&res.catch)res.catch(function(){})}
 }catch(e){}
}
function play(chapter,first,last,quiz,state,problem){
 stop();wake();
 var turn=token,cue=root.QISAS_TIMES&&root.QISAS_TIMES[chapter-1];
 function fail(){if(turn===token){stop();problem()}}
 if(!cue||(!quiz&&!(first>=0&&last>first&&last<=cue[0].length)))return fail();
 active=true;callback=state;state(true);
 // Cues include a small MP3 timing correction. Keep a short lead-in at
 // the start and finish just before the next word, even in word mode.
 var words=cue[0],start=quiz?cue[1]:first===0?0:Math.max(0,words[first]-28);
 var end=quiz?cue[2]:last===words.length?cue[1]:words[last]-12;
 var pos=quiz?-1:first;
 function paint(now){
  if(quiz||turn!==token)return;
  while(pos+1<last&&words[pos+1]<=now)pos++;
  mark(pos)
 }
 function finished(){if(turn===token)stop()}
 function asTag(){
  if(turn!==token)return;
  // The fallback includes only complete 24 ms MPEG frames for the chosen
  // passage. Even on slow TVs it cannot run on into the quiz.
  try{
   var frame=Math.floor(start/24),tail=Math.max(frame+1,Math.floor(end/24));
   url=URL.createObjectURL(new Blob([cache.raw.slice(frame*144,tail*144)],{type:'audio/mpeg'}));
   if(!tag)tag=new Audio();
   tag.onended=finished;tag.onerror=fail;tag.src=url;
   var p=tag.play();if(p&&p.catch)p.catch(fail);
   timer=setInterval(function(){paint(frame*24+tag.currentTime*1000)},40)
  }catch(e){fail()}
 }
 function schedule(buffer){
  if(turn!==token)return;
  if(!ctx||ctx.state==='suspended'||ctx.state==='closed')return asTag();
  try{
   node=ctx.createBufferSource();node.buffer=buffer;node.connect(ctx.destination);
   node.onended=finished;var at=ctx.currentTime;
   node.start(at,start/1000,(end-start)/1000);
   paint(start);timer=setInterval(function(){paint(start+(ctx.currentTime-at)*1000)},38)
  }catch(e){asTag()}
 }
 function ready(){
  if(!ctx)return asTag();
  if(cache.buffer)return schedule(cache.buffer);
  var item=cache;
  try{ctx.decodeAudioData(item.raw.slice(0),function(b){item.buffer=b;schedule(b)},asTag)}
  catch(e){asTag()}
 }
 if(cache&&cache.n===chapter){ready();return}
 cache=null;
 try{
  var xhr=request=new XMLHttpRequest();
  xhr.open('GET','audio/'+chapter+'.mp3?v='+version,true);
  xhr.responseType='arraybuffer';xhr.timeout=25000;
  xhr.onerror=xhr.ontimeout=fail;
  xhr.onload=function(){
   if(turn!==token)return;
   request=null;
   if(xhr.status>=400||!xhr.response||xhr.response.byteLength!==cue[2]*6)return fail();
   cache={n:chapter,raw:xhr.response};ready()
  };
  xhr.send()
 }catch(e){fail()}
}
root.QisasAudio={play:play,stop:stop,playing:function(){return active}};
root.addEventListener('pagehide',stop);
document.addEventListener('visibilitychange',function(){if(document.hidden)stop()})
})(window);
