(function(){
'use strict';
var $=function(id){return document.getElementById(id)},app=$('app'),layer=$('layer'),book=window.BOOK;
var paths={
 book:'M12 6C9 3 5 3 2 4v15c3-1 7-1 10 2 3-3 7-3 10-2V4c-3-1-7-1-10 2v15',
 heart:'M20.8 5.9c-2.3-2.5-6.3-2.5-8.8.5-2.5-3-6.5-3-8.8-.5C.6 9 2.2 13 5 15.6l7 6 7-6C21.8 13 23.4 9 20.8 5.9Z',
 trophy:'M6 3h12v6c0 9-12 9-12 0zM6 5H2c0 5 1 7 5 7m11-7h4c0 5-1 7-5 7m-5 4v4m-5 1h10',
 star:'M10.9 2.9q1.1-2 2.2 0l2.45 4.86 5.34.82q2.22.27.62 1.98l-3.84 3.83.91 5.38q.36 2.12-1.7 1.08L12 18.35l-4.88 2.5q-2.06 1.04-1.7-1.08l.91-5.38-3.84-3.83q-1.6-1.71.62-1.98l5.34-.82Z',
 gear:'M9.3 3.3 10 1.8h4l.7 1.5.3 1.2 1.8 1.05 2.3-.62 2.1 3.48-1.7 1.67v3.84l1.7 1.67-2.1 3.48-2.3-.62L15 19.5l-1 2.7h-4l-1-2.7-1.8-1.05-2.3.62-2.1-3.48 1.7-1.67v-3.84L2.8 8.41l2.1-3.48 2.3.62L9 4.5ZM15.5 12a3.5 3.5 0 1 0-7 0 3.5 3.5 0 0 0 7 0',
 down:'M6 9l6 6 6-6',close:'m6 6 12 12M18 6 6 18',check:'m4 13 5 5L20 6',plus:'M12 4v16M4 12h16',
 shine:'M12 0C13.6 8.5 15.5 10.3 24 12 15.5 13.7 13.6 15.6 12 24 10.4 15.6 8.5 13.7 0 12 8.5 10.3 10.4 8.5 12 0Z',
 home:'M3 10 12 2l9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
 list:'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',
 remote:'M9 2h6q3 0 3 3v14q0 3-3 3H9q-3 0-3-3V5q0-3 3-3ZM15 9a3 3 0 1 0-6 0 3 3 0 0 0 6 0M10 15h.1M14 15h.1M10 18h.1M14 18h.1',
 award:'M6 12 4 22l5-2 3 2 3-2 5 2-2-10M19 9a7 7 0 1 1-14 0 7 7 0 0 1 14 0M9 9l2 2 4-4',
 words:'M5 2h15v16H5a3 3 0 0 0 0 5h15M2 20V5a3 3 0 0 1 3-3M8 8h7M8 12h5',
 bulb:'M9 18c0-5-4-4-4-9a7 7 0 0 1 14 0c0 5-4 4-4 9zM10 22h4',
 bookmark:'M5 3h14v18l-7-5-7 5Z'
};
function icon(key,cls){return '<svg class="'+(cls||'')+'" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="'+(key==='shine'?0:1.9)+'" stroke-linecap="round" stroke-linejoin="round" fill="'+(/^(star|shine)$/.test(key)?'currentColor':'none')+'"><path d="'+paths[key]+'"/></svg>'}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function btn(a,inside,cls,label,extra){return '<button type="button" data-a="'+a+'" class="'+(cls||'')+'" '+(label?'aria-label="'+esc(label)+'" title="'+esc(label)+'" ':'')+(extra||'')+'>'+inside+'</button>'}
var stories=['إِبْرَاهِيم','يُوسُف','نُوح','هُود','صَالِح','مُوسَى','شُعَيْب','دَاوُد وَسُلَيْمَان','أَيُّوب','يُونُس','زَكَرِيَّا','عِيسَى ابْنُ مَرْيَم'];
var starts=[1,17,42,64,75,88,116,120,127,128,130,132,140];
var faces=['🦁','🐰','🐼','🐯','🐥','🦊','🐱','🐨'];
var key='qisas.reader.v1',data,localOK=true;
function fresh(name,f){return {name:name,f:f,marked:[],pos:{},done:{},won:{},last:0,size:1,density:0,style:0}}
try{data=JSON.parse(localStorage.getItem(key))}catch(e){localOK=false}
if(!data||!data.profiles||!data.profiles[data.current])data={current:0,profiles:[fresh('القارِئ الصَّغير',0)]};
var u=data.profiles[data.current],view='home',filter=0,story=0,n=1,page=0,pages=[],toastTimer,dialog='',returnFocus,selectedFace=0,edit=false,quizChoices=[],wrong=-1,picked=-1;
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch(e){localOK=false}}
function toast(t){clearTimeout(toastTimer);$('toast').textContent=t;toastTimer=setTimeout(function(){$('toast').textContent=''},3800)}
function getStory(k){var s=0;while(starts[s+1]<=k)s++;return s}
function len(s){return starts[s+1]-starts[s]}
function count(s){var c=0;for(var j=starts[s];j<starts[s+1];j++)if(u.done[j])c++;return c}
function stars(){return Object.keys(u.done).length+Object.keys(u.won).length}
function next(s){if(u.last&&getStory(u.last)===s&&!u.done[u.last])return u.last;for(var j=starts[s];j<starts[s+1];j++)if(!u.done[j])return j;return starts[s]}
function first(){if(u.last&&!u.done[u.last])return u.last;for(var k=u.last+1;k<140;k++)if(!u.done[k])return k;for(k=1;k<140;k++)if(!u.done[k])return k;return 1}
function face(f){return '<span class="face" aria-hidden="true">'+faces[f]+'</span>'}
function art(i){return '<span class="art" aria-hidden="true" style="background-position:'+([.36,50,99.64][i%3])+'% '+([.2,33.4,66.6,99.7][Math.floor(i/3)])+'%"></span>'}
function meter(num,total){return '<span class="meter"><i style="width:'+(100*num/total)+'%"></i></span>'}
function controls(short){
return '<div class="cluster">'+btn('guide',icon('remote'),'glass round tvhelp','أزرار التحكم')+btn('settings',icon('gear'),'round glass','إعدادات القراءة')+btn('awards','<span class="star">'+icon('star')+'</span>'+stars(),'glass count','نجومي '+stars())+btn('profile',face(u.f)+(short?'':'<span class="who">'+esc(u.name)+'</span>'+icon('down','down')),'glass profile','القارئ '+u.name)+'</div>'}
function nav(title,read){return '<header class="night mini"><div class="shell navbar">'+btn(read?'chapters:'+story:'home',icon(read?'list':'home')+(read?'الفُصُول':'مَكْتَبَتِي'),'glass')+'<h2>'+title+'</h2>'+controls(true)+'</div></header>'}
function star(){return '<span class="star">'+icon('star')+'</span>'}
function fav(s){var ok=u.marked.indexOf(s)!==-1;return btn('fav:'+s,icon('heart'),'fav'+(ok?' liked':''),(ok?'إزالة من المفضلة ':'إضافة إلى المفضلة ')+stories[s],'aria-pressed="'+ok+'"')}
function titleFor(s){return 'قِصَّةُ '+['إِبْرَاهِيمَ','يُوسُفَ','نُوحٍ','هُودٍ','صَالِحٍ','مُوسَى','شُعَيْبٍ','دَاوُدَ وَسُلَيْمَانَ','أَيُّوبَ','يُونُسَ','زَكَرِيَّا','عِيسَى ابْنِ مَرْيَمَ'][s]}
function home(){
var yes=view==='favs';
var navigation=btn('home',icon('book')+'مَكْتَبَتِي',yes?'':'here')+btn('favs',icon('heart')+'مُفَضَّلَاتِي',yes?'here':'')+btn('awards',icon('trophy')+'إِنْجَازَاتِي');
var banner='<header class="night cover"><div class="shell navbar"><nav class="navlinks">'+navigation+'</nav>'+controls(false)+'</div><div class="intro"><h1>'+icon('shine','spark')+'قَصَصُ النَّبِيِّينَ'+icon('shine','spark l')+'</h1><div class="byline">أَبُو الْحَسَنِ عَلِيٌّ النَّدْوِيُّ</div>'+btn('read:'+first(),icon('book')+(u.last?'أُوَاصِلُ الْقِرَاءَةَ':'أَبْدَأُ الْقِرَاءَةَ'),'gold')+'</div></header>';
var tabs=['الكُلّ','أَقْرَؤُهَا','أَكْمَلْتُهَا'].map(function(t,i){return btn('filter:'+i,t,filter===i?'sel':'','','aria-pressed="'+(filter===i)+'"')}).join('');
var cards='';
stories.forEach(function(name,i){
 var a=count(i),b=len(i),started=Object.keys(u.pos).some(function(x){return getStory(+x)===i});
 if((yes&&u.marked.indexOf(i)<0)||(filter===1&&(!started||a===b))||(filter===2&&a!==b))return;
 var label=b===1?'فَصْلٌ وَاحِدٌ':b===2?'فَصْلَانِ':b+(b<=10?' فُصُول':' فَصْلًا');
 var inside=art(i)+'<span class="cardline"><span class="storyname">'+name+'</span><span class="badge">'+(a===b?icon('check'):icon('book'))+(started?a+' مِنْ '+b:label)+'</span></span>'+(started?meter(a,b):'');
 cards+='<article class="story">'+btn('chapters:'+i,inside,'storyopen',titleFor(i)+'، '+label)+fav(i)+'</article>';
});
app.innerHTML=banner+'<main class="shell library"><div class="between sectionbar"><h2 class="heading">'+icon(yes?'heart':'book')+(yes?'قِصَصِي الْمُفَضَّلَةُ':'اِخْتَرْ قِصَّتَكَ')+'</h2><div class="tabs">'+tabs+'</div></div>'+(cards?'<div class="grid">'+cards+'</div>':'<section class="empty">'+icon(yes?'heart':'book')+'<h3>'+(filter?'لَا تُوجَدُ قِصَصٌ هُنَا بَعْدُ':'اِضْغَطْ عَلَى الْقَلْبِ لِحِفْظِ قِصَّةٍ هُنَا')+'</h3><br>'+btn('home','كُلُّ الْقِصَصِ','primary')+'</section>')+'</main>';
}
function chapters(){
 var a=count(story),b=len(story),k=next(story),lessons='';
 for(var j=starts[story];j<starts[story+1];j++){
 var entry=book[j-1];if(!entry)continue;
 lessons+=btn('read:'+j,'<span class="num">'+(j-starts[story]+1)+'</span><span>'+entry.t+'</span>'+(u.done[j]?star():''),'lesson'+(u.done[j]?' done':j===k?' current':''));
 }
 app.innerHTML=nav('قَصَصُ النَّبِيِّينَ')+'<main class="content shell"><div class="panel summary">'+art(story)+'<div class="detail"><h1>'+titleFor(story)+'</h1><p>'+(story===7?'عَلَيْهِمَا السَّلَامُ':'عَلَيْهِ السَّلَامُ')+' · '+a+' مِنْ '+b+'</p>'+meter(a,b)+btn('read:'+k,icon('book')+(a===b?'أَقْرَأُ مِنْ جَدِيدٍ':a||u.pos[k]?'أُوَاصِلُ الْقِرَاءَةَ':'أَبْدَأُ الْقِرَاءَةَ'),'primary')+'</div></div><h2 class="heading">'+icon('list')+'فُصُولُ الْقِصَّةِ</h2><div class="lessons">'+lessons+'</div></main>';
}
function achievements(){
 var d=Object.keys(u.done).length,q=Object.keys(u.won).length,c=stories.filter(function(_,i){return count(i)===len(i)}).length;
 var prizes=[['book','أَوَّلُ خُطْوَةٍ','أَكْمِلْ فَصْلًا',d>0],['bulb','ذَكِيٌّ','أَجِبْ عَنْ سُؤَالٍ',q>0],['star','نَجْمُ الْقِرَاءَةِ','اِجْمَعْ 10 نُجُومٍ',stars()>=10],['award','قَارِئٌ مُجْتَهِدٌ','أَكْمِلْ قِصَّةً',c>0],['words','مُسْتَكْشِفٌ','أَكْمِلْ 5 قِصَصٍ',c>=5],['trophy','بَطَلُ الْمَكْتَبَةِ','أَكْمِلْ كُلَّ الْقِصَصِ',c===12]];
 app.innerHTML=nav('إِنْجَازَاتِي')+'<main class="shell content"><h2 class="heading">'+face(u.f)+esc(u.name)+'</h2><div class="stats">'+[['star',stars(),'نُجُومِي'],['book',d,'فُصُولِي'],['bulb',q,'إِجَابَاتِي الصَّحِيحَةُ']].map(function(v){return '<div class="stat panel">'+icon(v[0])+'<div><strong>'+v[1]+'</strong>'+v[2]+'</div></div>'}).join('')+'</div><h2 class="heading">'+icon('award')+'أَوْسِمَتِي</h2><div class="lessons">'+prizes.map(function(v){return '<article class="panel prize '+(v[3]?'':'locked')+'"><div class="reward">'+icon(v[0])+'</div><h3>'+v[1]+'</h3><p>'+(v[3]?'حَصَلْتَ عَلَيْهِ':v[2])+'</p></article>'}).join('')+'</div></main>';
}
function words(k){return book[k-1].s.map(function(s){return s.replace(/\s+([،؛.؟!])/g,'$1').replace(/\s+([۝﴾–])/g,'$1').replace(/﴿\s+/g,'﴿').split(/\s+/)})}
var chunks=[],size=50,cursor=0,flat=[],styles=['النَّصُّ','كَلِمَةٌ كَلِمَةً','تَتَبُّعُ الْكَلِمَاتِ'];
function method(){return u.style||0}
function modeStrip(){
 return '<div class="modes" role="group" aria-label="طَرِيقَةُ الْقِرَاءَةِ">'+styles.map(function(t,i){
 return btn('style:'+i,'<i>'+(i+5)+'</i>'+t,method()===i?'chosen':'',t,'aria-pressed="'+(method()===i)+'"')}).join('')+'</div>'
}
function changeStyle(i){
 u.style=i;save();picked=-1;
 if(view==='read'){page=indexPage(cursor);drawReader();if(!dialog)topFocus('advance')}
 if(dialog==='settings'){settings();focusOn('style:'+i)}
}

function paginate(){
 var w=window.innerWidth,h=window.innerHeight;
 size=Math.round(Math.min(w<680?[34,43,52][u.size]:[46,60,75][u.size],w*(w<680?.123:.084)));
 var limit=Math.max(12,Math.floor((Math.min(1350,w*.8)/size)*Math.max(2,Math.floor((h-(w<680?360:425))/(size*1.98)))*1.6));
 var all=words(n),idx=0;chunks=[];pages=[];flat=[].concat.apply([],all);
 var per=[1,2,3][u.density],max=Math.min(limit,per*56);
 all.forEach(function(list,i){
 var section=[],used=0;
 list.forEach(function(t,j){
 var width=t.replace(/[\u064b-\u065f\u0670\u06d6-\u06ed]/g,'').length+1;
 if(section.length&&used+width>max){chunks.push({text:section,si:i,start:idx-section.length,num:used});section=[];used=0}
 section.push(t);used+=width;idx++;
 });
 if(section.length)chunks.push({text:section,si:i,start:idx-section.length,num:used});
 });
 var p=[],left=max;
 chunks.forEach(function(c){
 if(p.length&&(p.length>=per||c.num>left)){pages.push(p);p=[];left=max}
 p.push(c);left-=c.num;
 });
 if(p.length)pages.push(p);
}
function indexPage(ix){var z=0;for(var i=0;i<pages.length;i++){if(pages[i][0].start<=ix)z=i}return z}

function read(k){
 if(!book[k-1])return;
 dialog='';layer.innerHTML='';view='read';n=k;story=getStory(k);filter=0;u.last=n;picked=-1;
 paginate();cursor=Math.min(flat.length-1,Math.max(0,u.pos[n]||0));page=indexPage(cursor);drawReader();topFocus('advance')
}
function drawReader(){
 var lesson=book[n-1],which=method(),wordwise=which!==0,isolated=which===1;
 var progress=wordwise?cursor:page,total=wordwise?flat.length:pages.length,atEnd=progress===total-1;
 u.pos[n]=cursor;save();
 var body;
 if(isolated){
 var glyphs=flat[cursor].replace(/[\u064b-\u065f\u0670\u06d6-\u06ed]/g,'').length;
 var fontsize=Math.floor(Math.min(size*1.8,window.innerWidth*.76/Math.max(3,glyphs*.63)));
 body='<p class="solo" aria-live="polite" aria-atomic="true" style="font-size:'+fontsize+'px">'+btn('advance',esc(flat[cursor]),'singleWord',flat[cursor])+'</p>';
 }else{
 body=pages[page].map(function(c){return '<p class="sentence">'+c.text.map(function(w,i){
 var ix=c.start+i,lit=which===2?ix===cursor:ix===picked;
 return btn('word:'+ix,esc(w),'word'+(lit?' reading':''),w,'id="w'+ix+'" aria-pressed="'+lit+'"'+(lit?' aria-current="step"':''))
 }).join(' ')+'</p>'}).join('')
 }
 var head='<div class="between readhead"><div class="chapter-id">'+art(story)+'<div><div class="meta">الْفَصْلُ '+(n-starts[story]+1)+' مِنْ '+len(story)+'</div><h1>'+lesson.t+'</h1></div></div>'+modeStrip()+'</div>';
 var navrow='<div class="gamebar">'+btn('prev','السَّابِقُ','plain','',progress===0?'disabled':'')+'<div role="status" class="pageIndex">'+(wordwise?'الْكَلِمَةُ ':'')+(progress+1)+' مِنْ '+total+'</div>'+btn('advance',atEnd?icon('check')+'أَتْمَمْتُ':'التَّالِي','primary')+'</div>';
 app.innerHTML=nav(stories[story],true)+'<main class="shell reader"><section class="panel">'+head+meter(progress+1,total)+'<div class="pageText" style="--size:'+size+'px">'+body+'</div><div class="actions" id="actions"></div></section>'+navrow+'</main>';
 $('actions').innerHTML=btn('gloss',icon('words')+'مَعَانِي الْكَلِمَاتِ','soft')+btn('print',icon('book')+'النَّصُّ الْأَصْلِيُّ','pale')+btn('guide',icon('remote')+'أَزْرَارُ التَّحَكُّمِ','plain shortkeys');
 if(document.body.classList.contains('keys'))showHints();
}
function highlight(i){
 if(method()===2){cursor=i;drawReader();return}
 var old=document.querySelector('.reading');if(old){old.classList.remove('reading');old.setAttribute('aria-pressed','false');old.removeAttribute('aria-current')}
 picked=picked===i?-1:i;var w=$('w'+picked);if(w){w.classList.add('reading');w.setAttribute('aria-pressed','true');w.setAttribute('aria-current','step');cursor=i;u.pos[n]=i;save()}
}
function moveReading(by){
 var prevPage=page;
 if(method()){
 if(cursor+by>=flat.length){finish();return}
 cursor=Math.max(0,cursor+by);page=indexPage(cursor)
 }else{
 if(page+by>=pages.length){finish();return}
 page=Math.max(0,page+by);cursor=pages[page][0].start
 }
 picked=-1;drawReader();
 if(prevPage!==page)window.scrollTo(0,0);
 focusOn('advance');
 if(method()===2){var el=$('w'+cursor);if(el){var r=el.getBoundingClientRect();if(r.top<5||r.bottom>window.innerHeight-4)el.scrollIntoView({block:'center'})}}
}
function showHints(){
 var r=document.querySelector('.reader');if(!r||$('hotkeys')||innerWidth<850)return;
 var h=document.createElement('div');h.id='hotkeys';h.className='hotkeys';
 h.innerHTML=['الفُصُول','المَعَانِي','الأَصْل','الإِعْدَادَات','الْمُسَاعَدَة'].map(function(t,i){return '<span><i class="dot d'+i+'">'+(i===4?0:i+1)+'</i>'+t+'</span>'}).join('');
 r.appendChild(h)
}
function guide(){
 var rows=[['يسار أو موافق','الْكَلِمَةُ أَوِ الصَّفْحَةُ التَّالِيَةُ'],['يمين','الْكَلِمَةُ أَوِ الصَّفْحَةُ السَّابِقَةُ'],['أعلى أو أسفل','تَكْبِيرُ الْخَطِّ أَوْ تَصْغِيرُهُ'],['رجوع','الرُّجُوعُ أَوِ الْإِغْلَاقُ'],['أحمر','فُصُولُ الْقِصَّةِ'],['أخضر','مَعَانِي الْكَلِمَاتِ'],['أصفر','النَّصُّ الْأَصْلِيُّ'],['أزرق','إِعْدَادَاتُ الْقِرَاءَةِ'],['القراءة','النَّصُّ الْعَادِيُّ'],['القراءة','كَلِمَةٌ كَلِمَةً'],['القراءة','تَتَبُّعُ الْكَلِمَاتِ'],['مساعدة','أَزْرَارُ التَّحَكُّمِ']];
 modal('guide','أَزْرَارُ التَّحَكُّمِ','<p class="muted">فِي الْمَكْتَبَةِ، تَنَقَّلْ بِالْأَسْهُمِ وَاضْغَطْ عَلَى زِرِّ الْمُوَافَقَةِ لِلِاخْتِيَارِ.</p><h3 class="line">أَثْنَاءَ الْقِرَاءَةِ</h3>'+rows.map(function(row,i){return '<div class="keyrow"><b>'+(i>=4?'<i class="dot d'+(i-4)+'">'+(i===11?0:i-3)+'</i>':'')+row[0]+'</b><span>'+row[1]+'</span></div>'}).join('')+btn('close','حَسَنًا','primary wide line'));
}
function finish(){
 u.done[n]=1;u.pos[n]=0;save();view='end';
 showResult(false);
}
function showResult(answered){
 view='end';var last=n===starts[story+1]-1;
 app.innerHTML=nav(stories[story],true)+'<main class="shell"><div class="panel quiz"><div class="reward">'+icon(answered?'trophy':'star')+'</div><h1>'+(answered?'إِجَابَةٌ صَحِيحَةٌ!':'أَحْسَنْتَ! أَكْمَلْتَ الْفَصْلَ')+'</h1><div class="bits" style="justify-content:center;margin-bottom:22px">'+star()+(u.won[n]?star():'')+'<span>'+(u.won[n]?'نَجْمَتَانِ لِهَذَا الْفَصْلِ':'نَجْمَةٌ لِهَذَا الْفَصْلِ')+'</span></div><div class="answers">'+(!answered?btn('quiz',icon('bulb')+'سُؤَالُ الْفَصْلِ','gold'):'')+btn(last?'chapters:'+story:'read:'+(n+1),last?'فُصُولُ الْقِصَّةِ':'الْفَصْلُ التَّالِي','primary')+btn('read:'+n,icon('book')+'أَقْرَأُ مِنْ جَدِيدٍ','soft')+'</div></div></main>';
 topFocus(answered?(last?'chapters:'+story:'read:'+(n+1)):'quiz')
}
function quiz(start){
 view='quiz';var q=book[n-1].q;
 if(start){wrong=-1;quizChoices=[1,2,3];for(var k=2;k>0;k--){var i=Math.floor(Math.random()*(k+1)),x=quizChoices[i];quizChoices[i]=quizChoices[k];quizChoices[k]=x}}
 app.innerHTML=nav(stories[story],true)+'<main class="shell"><div class="panel quiz"><div class="between"><h2 class="heading">'+icon('bulb')+'سُؤَالٌ صَغِيرٌ</h2>'+'</div><h1>'+q[0]+'</h1><div class="answers">'+quizChoices.map(function(i){return btn('answer:'+i,q[i],'plain'+(wrong===i?' miss':''))}).join('')+'</div><p class="line" role="status">'+(wrong>0?'حَاوِلْ مَرَّةً أُخْرَى':'')+'</p></div></main>';topFocus(start?'answer:'+quizChoices[0]:'answer:'+wrong)
}

function modal(what,heading,inside){
 if(!dialog)returnFocus=document.activeElement&&document.activeElement.getAttribute('data-a');
 dialog=what;
 layer.innerHTML='<section class="dialog panel" role="dialog" aria-modal="true" aria-labelledby="heading"><div class="between"><h2 id="heading">'+heading+'</h2>'+btn('close',icon('close'),'round pale','إِغْلَاق')+'</div>'+inside+'</section>';
 document.body.style.overflow='hidden';app.setAttribute('aria-hidden','true');if('inert' in app)app.inert=true;focusOn('close')
}
function closeModal(){
 dialog='';layer.innerHTML='';document.body.style.overflow='';app.removeAttribute('aria-hidden');if('inert' in app)app.inert=false;focusOn(returnFocus)
}
function gloss(){
 var q=book[n-1].q;
 modal('gloss','مَعَانِي الْكَلِمَاتِ',[4,6].map(function(i){return '<div class="gloss"><div><strong>'+q[i]+'</strong><p>'+q[i+1]+'</p></div>'+'</div>'}).join('')+btn('close','أَعُودُ لِلْقِرَاءَةِ','primary wide line'))
}
function options(label,field,labels){return '<section class="line"><h3>'+label+'</h3><div class="selects">'+labels.map(function(s,i){return btn(field+':'+i,s,u[field]===i?'primary':'plain','','aria-pressed="'+(u[field]===i)+'"')}).join('')+'</div></section>'}
function settings(){
 modal('settings','إِعْدَادَاتُ الْقِرَاءَةِ','<h3 class="line">طَرِيقَةُ الْقِرَاءَةِ</h3>'+modeStrip()+options('حَجْمُ الْخَطِّ','size',['كَبِير','أَكْبَر','كَبِير جِدًّا'])+options('عَدَدُ الْجُمَلِ فِي الصَّفْحَةِ','density',['1','2','3'])+'<p class="muted line">نُقَسِّمُ الْجُمَلَ الطَّوِيلَةَ لِتَسْهُلَ قِرَاءَتُهَا.</p>'+btn('close','تَمَّ','primary wide line')+btn('guide',icon('remote')+'أَزْرَارُ التَّحَكُّمِ','soft wide line')+btn('about','عَنِ الْكِتَابِ','wide'))
}
function profiles(){
 modal('profile','مَنْ يَقْرَأُ الْيَوْمَ؟','<div class="members">'+data.profiles.map(function(p,i){return btn('select:'+i,face(p.f)+esc(p.name)+(i===data.current?icon('check'):''),i===data.current?'soft':'plain')}).join('')+'</div>'+btn('new',icon('plus')+'قَارِئٌ جَدِيدٌ','primary wide line')+btn('edit','تَعْدِيلُ اسْمِي وَصُورَتِي','wide')+'<p class="muted">'+(localOK?'يُحْفَظُ تَقَدُّمُكَ عَلَى هَذَا الْجِهَازِ.':'التَّخْزِينُ غَيْرُ مُتَاحٍ، لَنْ تُحْفَظَ الْقِرَاءَةُ بَعْدَ الْإِغْلَاقِ.')+'</p>')
}
function editor(existing){
 edit=existing;selectedFace=edit?u.f:data.profiles.length%faces.length;
 modal('edit',edit?'تَعْدِيلُ الْقَارِئِ':'قَارِئٌ جَدِيدٌ','<label for="name">اِسْمِي</label><input class="input" id="name" type="text" maxlength="22" autocomplete="off" placeholder="اُكْتُبْ اِسْمًا بِالْعَرَبِيَّةِ" value="'+(edit?esc(u.name):'')+'"><h3>صُورَتِي</h3><div class="faces">'+faces.map(function(a,i){return btn('face:'+i,face(i),i===selectedFace?'sel':'',['أَسَد','أَرْنَب','بَانْدَا','نَمِر','كَتْكُوت','ثَعْلَب','قِطّ','كُوَالَا'][i])}).join('')+'</div>'+btn('create','حِفْظٌ','primary line wide'));
 if(!document.body.classList.contains('keys'))$('name').focus()
}
function select(i){data.current=i;u=data.profiles[i];save();closeModal();go('home')}
function about(){
 modal('about','عَنِ الْكِتَابِ','<div class="gloss"><div><strong>تَهْذِيبُ قَصَصِ النَّبِيِّينَ</strong><p>الشَّيْخُ أَبُو الْحَسَنِ عَلِيٌّ الْحَسَنِيُّ النَّدْوِيُّ رَحِمَهُ اللَّهُ</p><p>تَهْذِيبُ أَحْمَدَ صَالِحٍ وَمُحَمَّدِ أَيُّوبَ</p><p class="muted">الإِصْدَارُ <bdi dir="ltr">1.0.0</bdi></p></div></div><p>نُقِلَتِ الْقِصَصُ مِنَ النُّسْخَةِ الْمُصَوَّرَةِ، وَقَدْ تَخْتَلِفُ بَعْضُ الْحَرَكَاتِ وَعَلَامَاتِ الْوَقْفِ. أُضِيفَتِ الْأَسْئِلَةُ وَشُرُوحُ الْكَلِمَاتِ لِلصِّغَارِ.</p>'+btn('close','حَسَنًا','primary wide line'))
}
var job=0;
function printView(){
 var part=story+1,here=n,run=++job;
 if(window.SCAN_READY[part]){displayPrint();return}
 modal('printLoading','صَفَحَاتُ الْكِتَابِ','<p role="status">جَارٍ تَحْمِيلُ الصَّفَحَاتِ…</p>');
 var script=document.createElement('script');
 script.src='pages/'+part+'.js?v=1.0.0';
 function result(){
  if(script.parentNode)script.parentNode.removeChild(script);
  if(run!==job||here!==n||dialog!=='printLoading')return;
  if(window.SCAN_READY[part])displayPrint();
  else modal('printError','تَعَذَّرَ فَتْحُ الصَّفَحَاتِ',btn('print','حَاوِلْ مَرَّةً أُخْرَى','primary wide'));
 }
 script.onload=script.onerror=result;
 document.head.appendChild(script);
}
function displayPrint(){
 var rows=window.PRINTS[n-1];
 var inside=rows.map(function(entry){
 var pg=entry[0],width=entry[1],height=entry[2],y=entry[3],y2=entry[4];
 return '<figure><figcaption>صَفْحَة '+pg+'</figcaption><div style="position:relative;overflow:hidden;padding-top:'+((y2-y)*100/width)+'%"><img style="position:absolute;top:0;right:0;transform:translateY(-'+(100*y/height)+'%)" src="'+window.SCANS[pg]+'" alt="صَفْحَة '+pg+'"></div></figure>'}).join('');
 modal('print','صَفَحَاتُ الْكِتَابِ',btn('zoom',icon('plus')+'تَكْبِير','soft')+'<div class="scan">'+inside+'</div>'+btn('close','أَعُودُ لِلْقِرَاءَةِ','primary wide'));
 layer.querySelector('.dialog').classList.add('printed')
}
function focusOn(a){
 if(!a)return;
 var el=a==='advance'&&!dialog?app.querySelector('.gamebar [data-a="advance"]'):(dialog?layer:app).querySelector('[data-a="'+a+'"]');if(el&&document.body.classList.contains('keys')){try{el.focus({preventScroll:true})}catch(e){el.focus()}}
}
function topFocus(a){window.scrollTo(0,0);focusOn(a)}
function go(to){
 view=to;filter=0;
 if(to==='home'||to==='favs'){home();topFocus('read:'+first())}
 if(to==='chapters'){chapters();topFocus('read:'+next(story))}
 if(to==='awards'){achievements();topFocus('home')}
}
function act(a){
 if(!a)return;var tmp=a.split(':'),id=tmp[0],i=+tmp[1],q;
 switch(id){
 case 'home':case 'favs':case 'awards':go(id);break;
 case 'filter':filter=i;home();focusOn(a);break;
 case 'fav':
 var ix=u.marked.indexOf(i);if(ix<0)u.marked.push(i);else u.marked.splice(ix,1);save();home();focusOn(a);break;
 case 'read':read(i);break;
 case 'chapters':story=i;go('chapters');break;
 case 'advance':case 'prev':moveReading(id==='advance'?1:-1);break;
 case 'style':changeStyle(i);break;
 case 'word':highlight(i);break;
 case 'guide':guide();break;
 case 'gloss':gloss();break;
 case 'quiz':quiz(true);break;
 case 'answer':if(i===1){u.won[n]=1;save();showResult(true)}else{wrong=i;quiz(false)}break;
 case 'settings':settings();break;
 case 'about':about();break;
 case 'size':case 'density':
 u[id]=i;save();
 if(view==='read'){paginate();page=indexPage(cursor);drawReader()}
 settings();focusOn(a);break;
 case 'profile':profiles();break;
 case 'new':case 'edit':editor(id==='edit');break;
 case 'select':select(i);break;
 case 'face':selectedFace=i;layer.querySelectorAll('.faces button').forEach(function(el,j){el.classList.toggle('sel',i===j)});break;
 case 'create':
 var name=$('name').value.trim().replace(/\s+/g,' ');
 if(!/^[\u0621-\u063a\u0641-\u065f\u0670\u0671 ]+$/.test(name)||!/[ء-ي]/.test(name)){toast('اُكْتُبْ اِسْمًا بِحُرُوفٍ عَرَبِيَّةٍ');$('name').focus();return}
 if(edit){u.name=name;u.f=selectedFace;select(data.current)}
 else {data.profiles.push(fresh(name,selectedFace));select(data.profiles.length-1)}
 break;
 case 'close':closeModal();break;
 case 'print':printView();break;
 case 'zoom':var big=layer.querySelector('.scan').classList.toggle('large');layer.querySelector('[data-a="zoom"]').textContent=big?'تَصْغِير':'تَكْبِير';break;
 }
}
document.addEventListener('click',function(e){var target=e.target.closest('button[data-a]');if(target&&!target.disabled){act(target.getAttribute('data-a'));return}if(e.target===layer)closeModal()});
document.addEventListener('pointerdown',function(){document.body.classList.remove('keys')});
function back(){
 if(dialog){if(dialog==='edit')profiles();else closeModal();return}
 if(view==='read'||view==='end'||view==='quiz'){go('chapters');return}
 if(view!=='home')go('home')
}
function spatial(key){
 var base=dialog?layer:app,cur=document.activeElement;
 var all=Array.prototype.slice.call(base.querySelectorAll('button:enabled,input')).filter(function(el){return el.offsetWidth&&el.offsetHeight});
 if(all.indexOf(cur)<0){var goal=dialog?'close':view==='read'?'advance':view==='home'||view==='favs'?'read:'+first():view==='chapters'?'read:'+next(story):'home';focusOn(goal);if(document.activeElement===cur&&all[0])all[0].focus();return}
 var r=cur.getBoundingClientRect(),xc=r.left+r.width/2,yc=r.top+r.height/2,best,score=Infinity,vert=key==='ArrowDown'||key==='ArrowUp',sign=/Down|Right/.test(key)?1:-1;
 all.forEach(function(t){if(t===cur)return;
 var box=t.getBoundingClientRect(),dx=box.left+box.width/2-xc,dy=box.top+box.height/2-yc;
 var dist=(vert?dy:dx)*sign,across=Math.abs(vert?dx:dy);
 var sep=vert?Math.max(0,r.left-box.right,box.left-r.right):Math.max(0,r.top-box.bottom,box.top-r.bottom);
 if(dist<6)return;
 var cost=dist+sep*5+across*.35;if(cost<score){score=cost;best=t}
 });
 if(best){best.focus();best.scrollIntoView({block:'nearest',inline:'nearest'})}
 else if(vert){var panel=dialog?layer.querySelector('.dialog'):window;panel.scrollBy(0,sign*innerHeight*.6)}
}
function readKey(k){
 var up=k==='ArrowUp';
 if(up||k==='ArrowDown'){
 u.size=Math.max(0,Math.min(2,u.size+(up?1:-1)));paginate();page=indexPage(cursor);drawReader();topFocus('advance');toast(['خَطٌّ كَبِيرٌ','خَطٌّ أَكْبَرُ','خَطٌّ كَبِيرٌ جِدًّا'][u.size]);return
 }
 if(k==='ArrowRight'||k==='PageUp'){if(method()?cursor>0:page>0)act('prev');else toast(method()?'أَوَّلُ كَلِمَةٍ':'أَوَّلُ صَفْحَةٍ');return}
 act('advance')
}
document.addEventListener('keydown',function(e){
 if(e.altKey||e.ctrlKey||e.metaKey)return;
 var code=e.keyCode||e.which,k=e.key;
 if(k==='Return')k='Enter';if(k==='Back')k='Backspace';if(/^(Left|Right|Up|Down)$/.test(k))k='Arrow'+k;
 if(!k||k==='Unidentified')k=({37:'ArrowLeft',38:'ArrowUp',39:'ArrowRight',40:'ArrowDown',13:'Enter',33:'PageUp',34:'PageDown',27:'Escape',8:'Backspace'})[code];
 if(code>=48&&code<=57)k=String(code-48);if(code>=96&&code<=105)k=String(code-96);
 var input=e.target.tagName==='INPUT',hold=function(){e.preventDefault();e.stopPropagation()};
 document.body.classList.add('keys');
 if(k==='Escape'||k==='BrowserBack'||k==='GoBack'||code===10009||code===461||(k==='Backspace'&&!input)){
 if(view==='home'&&!dialog){
 if(window.location.pathname.indexOf('/qisas/')===0&&location.protocol.indexOf('http')===0){hold();if(!e.repeat)window.location.assign('/')}
 return
 }
 hold();if(!e.repeat)back();return}
 if(input&&k==='Enter'){hold();act('create');return}
 if(input&&!/Arrow(Up|Down)/.test(k))return;
 var sc=({403:'1',404:'2',405:'3',406:'4',112:'1',113:'2',114:'3',115:'4'})[code]||({ColorF0Red:'1',ColorF1Green:'2',ColorF2Yellow:'3',ColorF3Blue:'4',Red:'1',Green:'2',Yellow:'3',Blue:'4'})[k]||k;
 if((view==='read'||dialog==='settings')&&/^[567]$/.test(sc)){
 hold();if(e.repeat)return;
 if(dialog&&dialog!=='settings')closeModal();
 changeStyle(Number(sc)-5);return
 }
 if(sc==='0'||(view==='read'&&/^[1-4]$/.test(sc))||(!dialog&&sc==='4')){
 hold();if(e.repeat)return;
 var requested=['guide','chapters','gloss','print','settings'][Number(sc)];
 if(dialog){var last=dialog;closeModal();if(last===requested||(requested==="print"&&last==="printLoading"))return}
 act(sc==='1'?'chapters:'+story:requested);return
 }
 if(dialog==='print'){
 var scan=layer.querySelector('.scan');
 if(/^Arrow/.test(k)||k==='PageDown'||k==='PageUp'){hold();
 var dx=k==='ArrowRight'?scan.clientWidth*.55:k==='ArrowLeft'?-scan.clientWidth*.55:0;
 var dy=/Down/.test(k)?1:/Up/.test(k)?-1:0;scan.scrollLeft+=dx;scan.scrollTop+=dy*scan.clientHeight*.72;return}
 if(k==='Enter'||k==='OK'||k==='Select'){hold();if(!e.repeat)act('zoom');return}
 }
 if(dialog==='guide'&&/^Arrow(Up|Down)/.test(k)){hold();layer.querySelector('.dialog').scrollTop+=k==='ArrowUp'?-120:120;return}
 if(!dialog&&view==='read'){
 showHints();
 if(/^Arrow/.test(k)||k==='PageUp'||k==='PageDown'||k==='Enter'||k==='Select'||k==='Accept'||k==='OK'){
 if(k==='Enter'&&e.target.tagName==='BUTTON'&&e.target.getAttribute('data-a')!=='advance'&&e.target.hasAttribute('data-tabfocus'))return;
 hold();if(!e.repeat||k==='ArrowUp'||k==='ArrowDown')readKey(k);return}
 }
 if(k==='Tab'){document.addEventListener('focusin',function(t){if(t.target.tagName==='BUTTON')t.target.setAttribute('data-tabfocus','')},{once:true});return}
 if(/^Arrow/.test(k)){hold();spatial(k);return}
 if(k==='Enter'||k==='Select'||k==='OK'||k==='Accept'){
 hold();if(e.repeat)return;
 var el=document.activeElement;if(!el||el.tagName!=='BUTTON'){spatial('ArrowDown');el=document.activeElement}
 if(el&&el.tagName==='BUTTON'&&!el.disabled)act(el.getAttribute('data-a'));return}
});
var startTouch;
document.addEventListener('touchstart',function(e){startTouch=(!dialog&&view==='read'&&e.touches.length===1&&e.target.closest('.pageText'))?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});
document.addEventListener('touchend',function(e){if(!startTouch||dialog||view!=='read')return;var dx=e.changedTouches[0].clientX-startTouch[0],dy=e.changedTouches[0].clientY-startTouch[1];startTouch=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*2){if(e.cancelable)e.preventDefault();moveReading(dx>0?1:-1)}},{passive:false});
var resizeTimer;
window.addEventListener('resize',function(){clearTimeout(resizeTimer);resizeTimer=setTimeout(function(){if(view==='read'&&!dialog){paginate();page=indexPage(cursor);drawReader()}},150)});
home();save();
if(!localOK)toast('يَتَعَذَّرُ حِفْظُ التَّقَدُّمِ عَلَى هَذَا الْجِهَازِ');
})();
