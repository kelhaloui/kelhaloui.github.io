'use strict';
const vm = require('node:vm'), fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const dir=path.resolve(__dirname,'../qisas');
function read(file){return fs.readFileSync(path.join(dir,file),'utf8')}
const src=read('app.js').replace(/\}\)\(\);?\s*$/, 'window.inspectTV=function(){return {u,n,story,view,dialog,page,cursor,flat,quizChoices,wrong,pages,starts}};window.doTV=act;})();');
const book=read('book.js'), prints=read('prints.js');
const no=()=>{};
const codes={Red:403,Green:404,Yellow:405,Blue:406,ArrowLeft:37,ArrowRight:39,ArrowUp:38,ArrowDown:40,Enter:13,Backspace:8};
const names={Red:'ColorF0Red',Green:'ColorF1Green',Yellow:'ColorF2Yellow',Blue:'ColorF3Blue'};
function env(){
 const byId={},events={},storage={};let callbacks=[],doc;
 class El {
   constructor(tag='div',attr=''){this.tagName=tag.toUpperCase();this.style={setProperty(){}};this.classList=new Set();this.classList.contains=this.classList.has; this.classList.remove=this.classList.delete;this.classList.toggle=(k,want)=>{let yes=want==null?!this.classList.has(k):want;if(yes)this.classList.add(k);else this.classList.delete(k);return yes};
    this.attrs={};this.children=[];this.raw='';this.scrollTop=0;this.scrollLeft=0;this.offsetHeight=50;this.offsetWidth=120;this.clientHeight=360;this.clientWidth=640;this.scrollHeight=1024;this.scrollWidth=960;this.disabled=/\bdisabled\b/.test(attr); this.inert=false; this.dataset={};
    for(const pair of attr.matchAll(/([\w:.-]+)="([^"]*)"/g))this.setAttribute(pair[1],pair[2]);}
   set id(v){this.attrs.id=v; byId[v]=this}
   get id(){return this.attrs.id}
   get className(){return [...this.classList].join(' ')}
   set className(v){this.classList.clear();for(let s of v.split(/\s+/))if(s)this.classList.add(s)}
   set innerHTML(v){this.raw=v;this.cache=null}
   get innerHTML(){return this.raw}
   get firstElementChild(){const first=this.elements()[0];if(first)first.wrapperHTML=this.raw;return first||null}
   getAttribute(k){return this.attrs[k]??null}
   setAttribute(k,v){this.attrs[k]=String(v);if(k==='id')this.id=v;if(k==='class')this.className=v;if(k.startsWith('data-')) this.dataset[k.slice(5)]=v}
   removeAttribute(k){delete this.attrs[k]}
   hasAttribute(k){return k in this.attrs}
   getBoundingClientRect(){return {height:50,width:120,top:20,bottom:70,left:20,right:140}}
   focus(){doc.activeElement=this}
   blur(){doc.activeElement=doc.body}
   contains(obj){return this===obj||this.elements().includes(obj)}
   matches(sel){sel=sel.trim().split(/\s+/).pop();const tag=sel.match(/^[a-z]+/i);if(tag&&tag[0].toUpperCase()!==this.tagName)return false;
    for(let m of sel.matchAll(/\[([\w-]+)(?:="([^"]*)")?\]/g)){if(!this.hasAttribute(m[1]) || (m[2]&&this.attrs[m[1]]!==m[2]))return false}
    for(let m of sel.matchAll(/\.([\w-]+)/g))if(!this.classList.has(m[1]))return false;
    if(sel.includes(':enabled')&&this.disabled)return false;
    return !sel.startsWith('#')||sel.slice(1)===this.id}
   closest(s){return this.matches(s)?this:null}
   elements(){if(this.cache)return this.cache;return this.cache=Array.from(this.raw.matchAll(/<([a-z][a-z0-9]*)([^>]*)>/gi),([_,tag,att])=>new El(tag,att))}
   querySelectorAll(s){return this.elements().filter(e=>s.split(',').some(t=>e.matches(t)))}
   querySelector(s){return this.querySelectorAll(s)[0]||null}
   appendChild(e){if(e.wrapperHTML)this.innerHTML=e.wrapperHTML;this.children.push(e);e.parentNode=this;if(e.tagName==='SCRIPT') {cx.SCAN_READY[1]=true;e.onload()}}
   removeChild(e){if(e.wrapperHTML)this.innerHTML=''}
   click(){if(!this.disabled)emit('click',{target:this})}
   scrollIntoView(){} scrollBy(x,y){this.scrollTop+=y||0}
   addEventListener(){} removeEventListener(){}
 }
 const get=id=>byId[id]||(byId[id]=new El());
 doc={body:new El('body'),head:new El('head'),documentElement:new El('html'),getElementById:id=>{if(id==='picture'||id==='readingRow')return get('app').querySelector('#'+id);if(id==='miniScene')return get('layer').querySelector('#miniScene');return get(id)},createElement:t=>new El(t),addEventListener,removeEventListener:no,querySelectorAll:s=>['app','layer'].flatMap(i=>get(i).querySelectorAll(s)),querySelector:s=>doc.querySelectorAll(s)[0]||null};
 doc.activeElement=doc.body;
 function addEventListener(k,f){(events[k]||(events[k]=[])).push(f)}
 function emit(k,e){for(let f of events[k]||[])f(e)}
 const cx={document:doc,addEventListener,removeEventListener:no,innerWidth:1280,innerHeight:720,scrollY:0,scrollTo:no,scrollBy:no,location:{protocol:'https:',pathname:'/qisas/',assign(v){this.href=v}},setTimeout:no,clearTimeout:no,requestAnimationFrame:f=>f(),localStorage:{setItem(k,v){storage[k]=v},getItem:k=>storage[k]},console};
 cx.Math=Object.create(Math);cx.Math.random=()=>Math.random();cx.window=cx;vm.createContext(cx);for(let s of [book,prints,read('pauses.js'),read('ayat.js'),read('scenes.js'),src])vm.runInContext(s,cx);
 function send(name,opts={}){
   let num=/^[0-9]$/.test(name),prevented=false;name=String(name);let e={type:'keydown',key:names[name]||name,code:num?'Digit'+name:name,keyCode:num?48+Number(name):codes[name]||0,target:doc.activeElement,repeat:false,preventDefault(){prevented=true},stopPropagation:no,stopImmediatePropagation:no,...opts};e.which=e.keyCode;
   emit('keydown',e);emit('keyup',{...e,type:'keyup'});return prevented
 }
 function keys(...ks){ks.forEach(k=>send(k));return cx.inspectTV()}
 function actions(root='app'){return Array.from(get(root).innerHTML.matchAll(/data-a="([^"]+)"/g),a=>a[1])}
 const state=cx.inspectTV;
 function at(view,d=''){assert.equal(state().view,view,'expect '+view+' got '+state().view); assert.equal(state().dialog,d,'expect dialog '+d+' got '+state().dialog)}
 return {rng:(...values)=>{cx.Math.random=()=>values.shift()??0},send,keys,actions,state,at,app:get('app'),layer:get('layer'),loc:cx.location,act:cx.doTV,doc};
}
const fail=[];let total=0;
function test(title,fn){++total;try{fn(env());console.log('PASS',title)}catch(e){fail.push(title);console.log('FAIL',title,e.message);if(process.env.STACK||e.name!=='AssertionError')console.log(e.stack.split('\n').filter(s=>s.length<400).slice(0,6).join('\n'))}}
const eq=assert.equal;
test('DOM baseline: real app, book, read, mode, quiz and answers',({act,state,at,keys,actions})=>{
  at('home');act('chapters:0');at('chapters');act('read:1');at('read');assert(state().flat.length>1);act('style:1');act('advance');eq(state().cursor,1);act('prev');eq(state().cursor,0);act('quiz');at('quiz');eq(actions().filter(i=>i.startsWith('answer:')).length,3);act('answer:1');at('end');
});
test('all 12 story and 139 chapter keys across paginated lists',()=>{
 let count=0;
 for(let story=0;story<12;story++){
   let {keys,at,state,actions}=env();
   if(story>=6)keys('Green');
   eq(actions().filter(i=>i.startsWith('chapters:')).length,6,'six visible stories');
   keys(story%6+1);at('chapters');eq(state().story,story);let a=state().starts[story],b=state().starts[story+1];
   for(let k=a;k<b;k++){
     if(k>a&&(k-a)%6===0)keys('Green');
     keys((k-a)%6+1);at('read');eq(state().n,k,'chapter '+k);count++;
     keys('Yellow');at('chapters')
   }
   if(b-a>6){for(let i=0;i<Math.floor((b-a-1)/6);i++)keys('Red');keys(1);at('read');eq(state().n,a);keys('Yellow')}
   keys('Yellow');at('home')
 }
 eq(count,139)
});
test('next, previous, no skipping on repeats, modes, sizes and guide',({keys,state,at,send})=>{
 keys(1,1);at('read');keys(5,'Green');eq(state().page,1);keys('Red');eq(state().page,0);
 for(let mode of [6,7]){keys(mode);eq(state().u.style,mode-5);keys('Green');eq(state().cursor,1);send('Green',{repeat:true});eq(state().cursor,1);keys('Red');eq(state().cursor,0);keys('Red');eq(state().cursor,0)}
 keys(8);eq(state().u.size,0);keys(9,9);eq(state().u.size,2);keys(9);eq(state().u.size,2);keys(0);at('read','guide');keys('Yellow');at('read');
});
test('no arrows or pointer OK captured as extra reading actions',({act,send,state,at,doc})=>{
 for(let step of ['home','chapters:0','read:1','style:1','guide','close','settings','close','profile','close','quiz']){
   act(step);
   for(let k of ['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter','OK','Select']){
     const before=JSON.stringify(state());let capture=send(k,{target:doc.body});eq(JSON.stringify(state())===before,true,step+' changed on '+k);
     if(k.startsWith('Arrow'))eq(capture,false,step+' intercepted '+k)
   }
 }
});
test('reader shortcuts 1–4, pointer windows and yellow back',({act,keys,at})=>{
 act('read:1');
 for(const [digit,dialog] of [[2,'gloss'],[3,'print'],[4,'settings']]){keys(digit);at('read',dialog);keys('Yellow');at('read')}
 keys(1);at('chapters');keys('Yellow');at('home')
});
test('blue menu 1–9 from reader, returns without overlay',()=>{
 const expected=[null,['read'],['home'],['chapters'],['favs'],['awards'],['read','profile'],['read','settings'],['read','guide']];
 for(let i=1;i<=9;i++){const {act,at,keys,state,loc}=env();act('read:1');keys('Blue');assert(state().dialog,'menu missing');keys(i);if(i!==9)at(...expected[i]);else eq(loc.href,'/')}
});
test('quiz keys match displayed order for all answer permutations',({act,keys,at,state,actions,rng})=>{
 let orders=new Set();for(let run=0;run<6;run++){rng(((run%3)+0.2)/3,(Math.floor(run/3)+0.2)/2);act('read:1');act('quiz');let q=actions().filter(k=>k.startsWith('answer:')).map(k=>+k.split(':')[1]);eq(q.length,3);orders.add(q.join(','));
 for(let wrong of [2,3]){keys(q.indexOf(wrong)+1);at('quiz');eq(state().wrong,wrong)}
 keys(q.indexOf(1)+1);at('end');eq(state().u.won[1],1)} eq(orders.size,6);
});
test('variant raw numeric colour and numpad codes',({act,send,state,at})=>{
 act('read:1');send('6',{key:'Unidentified',code:'Numpad6',keyCode:102});eq(state().u.style,1);send('Green',{key:'Unidentified',code:''});eq(state().cursor,1);send('Red',{key:'Unidentified',code:''});eq(state().cursor,0);send('Blue',{key:'Unidentified',code:''});assert(state().dialog);send('Yellow',{key:'Unidentified',code:''});at('read');
});
test('modal isolation and quick menu from reader overlays',({act,keys,state,at})=>{
 act('read:1');keys(6,'Green');
 for(let d of ['gloss','print','profile','about']){
   act(d);at('read',d);let before=JSON.stringify(state());
   keys(1,2,3,4,5,6,7,8,9);eq(JSON.stringify(state())===before,true,'shortcut leaked from '+d);at('read',d);keys('Yellow');at('read')
 }
 keys('Blue',3);at('chapters');keys(1);at('read');eq(state().cursor,1)
});
test('word highlight crosses pages and preserves place when switching modes',({act,keys,state,at})=>{
 act('read:1'); keys(6);let count=state().flat.length;for(let i=1;i<count;i++){
   keys('Green');eq(state().cursor,i);if(i===1)keys(7);
   if(i>=2){eq(state().u.style,2);assert(state().pages[state().page][0].start<=i);}
 }
 for(let i=count-2;i>=0;i--){keys('Red');eq(state().cursor,i)}
 eq(state().page,0);at('read')
});
test('hold yellow or green does not cascade through windows',({keys,send,at,act,state})=>{
  act('read:1');keys(7,'Green');eq(state().cursor,1);keys('Yellow');at('chapters');send('Yellow',{repeat:true});at('chapters');
  keys('Yellow');at('home');keys('Green');send('Green',{repeat:true});keys(1);at('chapters');eq(state().story,6);
});
test('empty library filter has no accidental number selections',({act,keys,at})=>{
 act('filter:2');keys(1,2,3,4,5,6);at('home');
});
test('end of chapter cannot be reached by a held colour from the last word',({act,keys,at,send,state})=>{
 act('read:1');keys(6);const last=state().flat.length-1;for(let i=0;i<last;i++)keys('Green');eq(state().cursor,last);send('Green',{repeat:true});at('read');keys('Green');at('end');eq(state().u.done[1],1);eq(state().u.pos[1],0)
});
test('direction keys on number pad do not open shortcuts',({keys,send,at,state})=>{
 keys(1,1,7);for(const [k,code] of [['ArrowLeft','Numpad4'],['ArrowRight','Numpad6'],['ArrowDown','Numpad2'],['ArrowUp','Numpad8']]){
  eq(send(k,{code}),false);at('read');eq(state().cursor,0);eq(state().u.style,2)
 }
});
test('unassigned digits in auxiliary screens stay unassigned',({act,at,keys})=>{
 for(const view of ['favs','awards']){act(view);keys(1,2,3,4,5,6,7,8,9);at(view)}
 act('read:1');keys(4,1,2,3,4,8,9);at('read','settings');
});
test('opening an existing quick menu does not stack duplicates',({keys,at})=>{
 keys(1,1,'Blue',7,'Blue',7,'Blue');at('read','quick');keys('Yellow');at('read')
});
test('picture settings keep the current word and can hide artwork',({act,state,at,app,keys,layer})=>{
 act('read:1');keys(7,'Green','Green',4);at('read','settings');eq(state().u.layout,0);
 for(let i of [1,2,0]){
  act('layout:'+i);eq(state().u.layout,i);eq(state().cursor,2);
  assert(layer.innerHTML.includes('miniScene '+['beside','above','textOnly'][i]));
  eq(app.innerHTML.includes('id="picture"'),i!==2);
  eq(!!layer.querySelector('img'),i!==2)
 }
 keys('Yellow');at('read');eq(state().cursor,2)
});
test('pages show the expected picture and Arabic description in both directions',({act,state,at,keys,app})=>{
 for(let n=1;n<=139;n++){
  act('read:'+n);keys(5);const s=state();eq(s.page,0);at('read');
  function check(i){
   let slot=app.querySelector('#picture');let id=slot.getAttribute('data-scene');eq(id,s.pages[i][0].scene);
   let img=slot.children[0];eq(img.getAttribute('data-scene'),id);assert(img.src.startsWith('art/'+id+'.jpg'));assert(img.alt)
  }
  for(let i=0;i<s.pages.length;i++){if(i)keys('Green');eq(state().page,i);check(i)}
  for(let i=s.pages.length-2;i>=0;i--){keys('Red');eq(state().page,i);check(i)}
 }
});
let wordsChecked=0;
test('every chapter both word modes, both directions via green and red',({keys,act,at,state,send,app})=>{
 let {starts}=state();
 for(let chapter=1;chapter<=139;chapter++){
   act('read:'+chapter);let total=state().flat.length;
   for(let mode of [6,7]){
     send(mode);let current=0;
     function visible(){
       let s=state();if(s.cursor!==current||s.n!==chapter||s.view!=='read'||s.u.pos[chapter]!==current||s.u.style!==mode-5)throw Error('state mismatch '+chapter+'/'+current);
       if(mode===7&&!(app.innerHTML.includes('id="w'+current+'" aria-pressed="true"')))throw Error('highlight missing '+chapter+'/'+current);
       if(mode===6&&!app.innerHTML.includes(s.flat[current].replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')))throw Error('word missing '+chapter+'/'+current);
       eq(app.querySelector('#picture').getAttribute('data-scene'),s.pages[s.page][0].scene);
       wordsChecked++;
     }
     visible();
     while(current<total-1){send('Green');current++;visible()}
     while(current>0){send('Red');current--;visible()}
   }
 }
});console.log('words checked',wordsChecked);

console.log(total-fail.length+'/'+total+' suites passed');process.exitCode=fail.length?1:0;
