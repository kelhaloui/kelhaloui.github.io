(function(){
'use strict';
var $=function(id){return document.getElementById(id)},app=$('app'),layer=$('layer'),book=window.BOOK;
var paths={
 soundOn:'M3 9H7L12 5V19L7 15H3Z M16 8Q20 12 16 16 M19 5Q25 12 19 19',
 soundOff:'M3 9H7L12 5V19L7 15H3Z M16 9L22 15 M16 15L22 9',
 haltVoice:'M6 6H18V18H6Z',rewindVoice:'M4 5V11H10 M4 11A8.2 8.2 0 1 1 6.2 18',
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
function fresh(name,f){return {name:name,f:f,marked:[],pos:{},done:{},won:{},last:0,size:1,density:0,style:0,layout:0,narration:0}}
try{data=JSON.parse(localStorage.getItem(key))}catch(e){localOK=false}
if(!data||!data.profiles||!data.profiles[data.current])data={current:0,profiles:[fresh('القارِئ الصَّغير',0)]};
data.profiles.forEach(function(p){if(p.narration!==1)p.narration=0;if(p.layout!==1&&p.layout!==2)p.layout=0});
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
// Entries use the original one-based sentence number, independent of page size.
function sceneFor(k,si){
 var arr=window.SCENES&&window.SCENES[k-1];
 if(!arr||!arr.length)return '';
 var id=arr[0][0];for(var i=1;i<arr.length&&arr[i][1]<=si;i++)id=arr[i][0];
 return id
}
function imagePath(id){return 'art/'+id+'.jpg?v=1.4.0'}
var sceneImage;
function placeScene(){
 var slot=$('picture');if(!slot||!document.createElement)return;
 var id=slot.getAttribute('data-scene');if(!id)return;
 if(!sceneImage){sceneImage=document.createElement('img');sceneImage.alt=''}
 if(sceneImage.getAttribute('data-scene')!==id){
  sceneImage.setAttribute('data-scene',id);sceneImage.alt=window.ALT[id];sceneImage.src=imagePath(id)
 }
 slot.appendChild(sceneImage)
}
function modeName(){return ['beside','above','textOnly'][u.layout||0]}
function paperWidth(w,h){
 var usable=Math.min(w*.95,1680)*.953;
 if(!u.layout&&w>=851)return usable-Math.min(usable*.375,Math.max(232,h-(h<=800?268:326)))-w*.022;
 return usable-10
}
function sceneLayout(){
 return options('مَوْضِعُ الصُّورَةِ','layout',['بِجَانِبِ النَّصِّ','فَوْقَ النَّصِّ','النَّصُّ وَحْدَهُ'])+
 '<div class="miniScene '+modeName()+'" id="miniScene">'+(u.layout===2?'':'<img class="smallPic" alt="">')+'<div><strong>'+book[n-1].t+'</strong><span></span><span></span><span></span></div></div>'
}
function setSmall(){
 var m=$('miniScene');if(!m||!m.querySelector)return;
 var img=m.querySelector('img');var id=view==='read'&&pages[page]?pages[page][0].scene:sceneFor(view==='chapters'?next(story):first(),1);
 if(img&&id)img.src=imagePath(id)
}
function meter(num,total){return '<span class="meter"><i style="width:'+(100*num/total)+'%"></i></span>'}
// Narration is opt-in for each reader. Audio progress never moves the bookmark.
var audio=window.QisasAudio;
function speakIcon(on){return icon(on?'soundOn':'soundOff')}
function voiceButtons(){
 if(view!=='read'&&view!=='quiz')return '';
 var on=!!u.narration;
 return '<span id="voiceTools">'+
 btn('narrate',speakIcon(on),'round glass voiceToggle',on?'إِيقَافُ السَّرْدِ':'تَشْغِيلُ السَّرْدِ الآلِيِّ','id="narrate" aria-pressed="'+on+'"')+
 (on?btn('repeatVoice',icon('rewindVoice'),'round glass','إِعَادَةُ السَّرْدِ','id="repeatVoice"'):'')+'</span>'
}
function refreshVoice(){
 var tools=$('voiceTools');if(tools)tools.outerHTML=voiceButtons()
}
function playing(on){
 var b=$('repeatVoice');if(!b)return;
 b.innerHTML=icon(on?'haltVoice':'rewindVoice');
 b.title=on?'إِيقَافٌ':'إِعَادَةُ السَّرْدِ';b.setAttribute('aria-label',b.title)
}
function narrate(word){
 audio.stop();
 if(dialog||!u.narration||(view!=='read'&&view!=='quiz'))return;
 var a=0,b=0;
 if(view==='read'){
  if(typeof word==='number'||method()){a=typeof word==='number'?word:cursor;b=a+1}
  else{a=pages[page][0].start;b=page+1<pages.length?pages[page+1][0].start:flat.length}
 }
 audio.play(n,a,b,view==='quiz',playing,function(){toast('تَعَذَّرَ تَشْغِيلُ الصَّوْتِ. حَاوِلْ مَرَّةً أُخْرَى.')})
}
function toggleVoice(){
 audio.stop();u.narration=u.narration?0:1;save();refreshVoice();
 if(dialog==='settings'){settings();focusOn('narration:'+u.narration);return}
 narrate()
}
function repeatVoice(){
 if(!u.narration)toggleVoice();
 else if(audio.playing())audio.stop();
 else narrate()
}
function controls(short){
return '<div class="cluster">'+voiceButtons()+btn('guide',icon('remote'),'glass round tvhelp','أزرار التحكم')+btn('settings',icon('gear'),'round glass','إعدادات القراءة')+btn('awards','<span class="star">'+icon('star')+'</span>'+stars(),'glass count','نجومي '+stars())+btn('profile',face(u.f)+(short?'':'<span class="who">'+esc(u.name)+'</span>'+icon('down','down')),'glass profile','القارئ '+u.name)+'</div>'}
function nav(title,read){return '<header class="night mini"><div class="shell navbar">'+btn(read?'chapters:'+story:'home',icon(read?'list':'home')+(read?'الفُصُول':'مَكْتَبَتِي'),'glass')+'<h2>'+title+'</h2>'+controls(true)+'</div></header>'}
function star(){return '<span class="star">'+icon('star')+'</span>'}
function fav(s){var ok=u.marked.indexOf(s)!==-1;return btn('fav:'+s,icon('heart'),'fav'+(ok?' liked':''),(ok?'إزالة من المفضلة ':'إضافة إلى المفضلة ')+stories[s],'aria-pressed="'+ok+'"')}
function titleFor(s){return 'قِصَّةُ '+['إِبْرَاهِيمَ','يُوسُفَ','نُوحٍ','هُودٍ','صَالِحٍ','مُوسَى','شُعَيْبٍ','دَاوُدَ وَسُلَيْمَانَ','أَيُّوبَ','يُونُسَ','زَكَرِيَّا','عِيسَى ابْنِ مَرْيَمَ'][s]}

var shelf=0,section=0,choices=[],pageCount=1,origin='home',shelfFilter=0;
function keycap(i){return '<i class="cap">'+i+'</i>'}
function pagePicker(p){
 return pageCount<2?'':'<div class="picker">'+btn('turn:-1','السَّابِقَة','turn before','',p===0?'disabled':'')+
 '<span role="status">'+(p+1)+' مِنْ '+pageCount+'</span>'+btn('turn:1','التَّالِيَة','turn after','',p+1===pageCount?'disabled':'')+'</div>'
}
function turn(by){
 var lessons=view==='chapters',p=lessons?section:shelf;
 if(p+by<0||p+by>=pageCount)return;
 if(lessons){section+=by;chapters()}else{shelf+=by;home()}
 window.scrollTo(0,0)
}
function home(){
var yes=view==='favs';
var navigation=btn('home',icon('book')+'مَكْتَبَتِي',yes?'':'here')+btn('favs',icon('heart')+'مُفَضَّلَاتِي',yes?'here':'')+btn('awards',icon('trophy')+'إِنْجَازَاتِي');
var banner='<header class="night cover"><div class="shell navbar"><nav class="navlinks">'+navigation+'</nav>'+controls(false)+'</div><div class="intro"><h1>'+icon('shine','spark')+'قَصَصُ النَّبِيِّينَ'+icon('shine','spark l')+'</h1><div class="byline">أَبُو الْحَسَنِ عَلِيٌّ النَّدْوِيُّ</div>'+btn('read:'+first(),icon('book')+(u.last?'أُوَاصِلُ الْقِرَاءَةَ':'أَبْدَأُ الْقِرَاءَةَ'),'gold')+'</div></header>';
var tabs=['الكُلّ','أَقْرَؤُهَا','أَكْمَلْتُهَا'].map(function(t,i){return btn('filter:'+i,t,filter===i?'sel':'','','aria-pressed="'+(filter===i)+'"')}).join('');
var shown=[];
stories.forEach(function(name,i){
 var a=count(i),b=len(i),started=Object.keys(u.pos).some(function(x){return getStory(+x)===i});
 if((yes&&u.marked.indexOf(i)<0)||(filter===1&&(!started||a===b))||(filter===2&&a!==b))return;
 shown.push({i:i,name:name,a:a,b:b,started:started})
});
pageCount=Math.max(1,Math.ceil(shown.length/6));shelf=Math.min(shelf,pageCount-1);
choices=[];var cards='';
shown.slice(6*shelf,6*shelf+6).forEach(function(item,slot){
 var i=item.i,a=item.a,b=item.b,started=item.started,name=item.name;
 var label=b===1?'فَصْلٌ وَاحِدٌ':b===2?'فَصْلَانِ':b+(b<=10?' فُصُول':' فَصْلًا');
 var action='chapters:'+i;
 if(!yes)choices.push(action);
 var inside=art(i)+(yes?'':keycap(slot+1))+'<span class="cardline"><span class="storyname">'+name+'</span><span class="badge">'+(a===b?icon('check'):icon('book'))+(started?a+' مِنْ '+b:label)+'</span></span>'+(started?meter(a,b):'');
 cards+='<article class="story">'+btn(action,inside,'storyopen',(yes?'':(slot+1)+' · ')+titleFor(i)+'، '+label)+fav(i)+'</article>'
});
app.innerHTML=banner+'<main class="shell library"><div class="between sectionbar"><h2 class="heading">'+icon(yes?'heart':'book')+(yes?'قِصَصِي الْمُفَضَّلَةُ':'اِخْتَرْ قِصَّتَكَ')+'</h2>'+pagePicker(shelf)+'<div class="tabs">'+tabs+'</div></div>'+(cards?'<div class="grid">'+cards+'</div>':'<section class="empty">'+icon(yes?'heart':'book')+'<h3>'+(filter?'لَا تُوجَدُ قِصَصٌ هُنَا بَعْدُ':'اِضْغَطْ عَلَى الْقَلْبِ لِحِفْظِ قِصَّةٍ هُنَا')+'</h3><br>'+btn('home','كُلُّ الْقِصَصِ','primary')+'</section>')+'</main>';
 remoteBar()
}
function chapters(){
 var a=count(story),b=len(story),k=next(story),lessons='';
 pageCount=Math.ceil(b/6);section=Math.max(0,Math.min(section,pageCount-1));choices=[];
 for(var j=starts[story]+6*section;j<Math.min(starts[story+1],starts[story]+6*section+6);j++){
 var entry=book[j-1];if(!entry)continue;
 var action='read:'+j;choices.push(action);
 var cover=sceneFor(j,1);
 var chip=cover?'<span class="thumb" style="background-image:url('+imagePath(cover)+')">'+keycap(choices.length)+'</span>':keycap(choices.length);
 lessons+=btn(action,chip+'<span class="lessonTitle"><small>الْفَصْلُ '+(j-starts[story]+1)+'</small>'+entry.t+'</span>'+(u.done[j]?star():''),'lesson'+(u.done[j]?' done':j===k?' current':''));
 }
 app.innerHTML=nav('قَصَصُ النَّبِيِّينَ')+'<main class="content shell"><div class="panel summary">'+art(story)+'<div class="detail"><h1>'+titleFor(story)+'</h1><p>'+(story===7?'عَلَيْهِمَا السَّلَامُ':'عَلَيْهِ السَّلَامُ')+' · '+a+' مِنْ '+b+'</p>'+meter(a,b)+btn('read:'+k,icon('book')+(a===b?'أَقْرَأُ مِنْ جَدِيدٍ':a||u.pos[k]?'أُوَاصِلُ الْقِرَاءَةَ':'أَبْدَأُ الْقِرَاءَةَ'),'primary')+'</div></div><div class="between lessonbar"><h2 class="heading">'+icon('list')+'فُصُولُ الْقِصَّةِ</h2>'+pagePicker(section)+'</div><div class="lessons">'+lessons+'</div></main>';
 remoteBar()
}

function achievements(){
 var d=Object.keys(u.done).length,q=Object.keys(u.won).length,c=stories.filter(function(_,i){return count(i)===len(i)}).length;
 var prizes=[['book','أَوَّلُ خُطْوَةٍ','أَكْمِلْ فَصْلًا',d>0],['bulb','ذَكِيٌّ','أَجِبْ عَنْ سُؤَالٍ',q>0],['star','نَجْمُ الْقِرَاءَةِ','اِجْمَعْ 10 نُجُومٍ',stars()>=10],['award','قَارِئٌ مُجْتَهِدٌ','أَكْمِلْ قِصَّةً',c>0],['words','مُسْتَكْشِفٌ','أَكْمِلْ 5 قِصَصٍ',c>=5],['trophy','بَطَلُ الْمَكْتَبَةِ','أَكْمِلْ كُلَّ الْقِصَصِ',c===12]];
 app.innerHTML=nav('إِنْجَازَاتِي')+'<main class="shell content"><h2 class="heading">'+face(u.f)+esc(u.name)+'</h2><div class="stats">'+[['star',stars(),'نُجُومِي'],['book',d,'فُصُولِي'],['bulb',q,'إِجَابَاتِي الصَّحِيحَةُ']].map(function(v){return '<div class="stat panel">'+icon(v[0])+'<div><strong>'+v[1]+'</strong>'+v[2]+'</div></div>'}).join('')+'</div><h2 class="heading">'+icon('award')+'أَوْسِمَتِي</h2><div class="lessons">'+prizes.map(function(v){return '<article class="panel prize '+(v[3]?'':'locked')+'"><div class="reward">'+icon(v[0])+'</div><h3>'+v[1]+'</h3><p>'+(v[3]?'حَصَلْتَ عَلَيْهِ':v[2])+'</p></article>'}).join('')+'</div></main>';
 remoteBar()
}
function words(k){return book[k-1].s.map(function(s){return s.replace(/\s+([،؛.؟!])/g,'$1').replace(/\s+([۝﴾–])/g,'$1').replace(/﴿\s+/g,'﴿').split(/\s+/)})}
var size=50,cursor=0,flat=[],styles=['النَّصُّ','كَلِمَةٌ كَلِمَةً','تَتَبُّعُ الْكَلِمَاتِ'];
function method(){return u.style||0}
function modeStrip(){
 return '<div class="modes" role="group" aria-label="طَرِيقَةُ الْقِرَاءَةِ">'+styles.map(function(t,i){
 return btn('style:'+i,'<i>'+(i+5)+'</i>'+t,method()===i?'chosen':'',t,'aria-pressed="'+(method()===i)+'"')}).join('')+'</div>'
}
function changeStyle(i){
 audio.stop();
 u.style=i;save();picked=-1;
 if(view==='read'){page=indexPage(cursor);drawReader();if(!dialog){topFocus('advance');narrate()}}
 if(dialog==='settings'){settings();focusOn('style:'+i)}
}

var holy=[],verseEnds={},chapterCuts=[];
function editionWords(text){
 // Keep the pause signs attached to the word they follow.
 return text.replace(/\s+([ۖۗۘۙۚۛۜ۩])/g,'$1').split(/\s+/)
}
function prepareChapter(k){
 var raw=words(k),original=[].concat.apply([],raw),passages=(window.QISAS_AYAT||{})[k]||[];
 var rewrite={},refs={},ends={},oldStart=0;
 holy=[];verseEnds={};chapterCuts=[];flat=[];var wStart=[];
 passages.forEach(function(r){
  var at=r.at,stop=at+r.length,tail=original[stop-1].split('﴾')[1];
  r.verses.forEach(function(verse,v){
   var list=editionWords(verse[1]);
   list.forEach(function(t,j){
    if(at===r.at)t=(r.prefix||'')+'﴿'+t;
    if(j===list.length-1){
     if(v===r.verses.length-1)t+='﴾'+tail;
     else{
      var here=verse[0].split(':')[0],there=r.verses[v+1][0].split(':')[0];
      t+=here===there?'۝':'﴾';
      ends[at]=true
     }
    }
    if(!j&&v&&r.verses[v-1][0].split(':')[0]!==verse[0].split(':')[0])t='﴿'+t;
    refs[at]=verse[0];rewrite[at]=t;at++;
    if(r.join&&r.join.indexOf(at-r.at)!==-1){rewrite[at]=null;at++}
   })
  })
 });
 var all=raw.map(function(tokens,i){
  var list=[],cuts=(window.QISAS_PAUSES||{})[k+'.'+(i+1)]||[],allowed=[];
  tokens.forEach(function(w,j){
   var originalAt=oldStart+j;
   if(rewrite[originalAt]!==null){
    var value=rewrite[originalAt]||w;
    if(ends[originalAt])verseEnds[flat.length+1]=true;
    holy.push(refs[originalAt]||'');wStart.push(originalAt);flat.push(value);list.push(value)
   }
   if(cuts.indexOf(j+1)!==-1||verseEnds[flat.length]){
    if(allowed[allowed.length-1]!==list.length)allowed.push(list.length)
   }
  });
  chapterCuts.push(allowed);oldStart+=tokens.length;return list
 });
 // Migrate saved positions from v1.1 once, including joined vocatives.
 if(passages.length&&u.pos[k]!=null&&!(u.uthmani&&u.uthmani[k])){
  var was=u.pos[k],now=0;
  while(now+1<wStart.length&&wStart[now+1]<=was)now++;
  u.pos[k]=now
 }
 if(passages.length){if(!u.uthmani)u.uthmani={};u.uthmani[k]=true}
 return all
}
function verseClass(i){return holy[i]?' ayah':''}
// Pages use whole source sentences. Optional cuts are reviewed word offsets,
// never a character count. Word offsets stay stable across modes and sizes.
function plain(t){return t.replace(/[\u064b-\u065f\u0670\u06d6-\u06ed\u08f0-\u08f2]/g,'')}
function linked(t){
 return /^(?:[وف]?(?:لا|لم|لن|في|من|عن|إلى|على|أن|إن|ما|قد|هل|يا|ثم|إذا|لما|إلا|ليس|ليست|هو|هي|كان|كانت|غير|كل|هذا|هذه|أي|بين|بعد|قبل|عند|إذ|حتى|لو|أو|الذي|التي|الذين|ابن|بن)|و|ف)$/.test(plain(t))
}
function sentenceGroups(all){
 var groups=[],from=0,idx=0,pauses=[],firstSentence=0;
 all.forEach(function(tokens,i){
  var marks=chapterCuts[i];
  marks.forEach(function(offset){
   if(offset>0&&offset<tokens.length)pauses.push(idx+offset)
  });
  idx+=tokens.length;
  // A quotation belongs with the words introducing it.
  if(i+1<all.length&&/[:،]$/.test(tokens[tokens.length-1]))return;
  groups.push({start:from,end:idx,pauses:pauses,si:firstSentence});from=idx;pauses=[];firstSentence=i+1
 });
 return groups
}
function pageMetrics(w,h){
 var compact=w<=680,wide=w>=851;
 var width=paperWidth(w,h);
 var pad=0;
 var leading=compact?1.82:wide&&h<=800?1.78:1.88;
 if(holy.some(Boolean))leading=Math.max(leading,1.92);
 var fixed=(compact?370:!wide?358:h<=800?272:335)+((u.layout===1||(!u.layout&&!wide))?Math.min(205,h*.23):0);
 var room=Math.max(size*leading*2,h-fixed);
 var ctx=null;
 if(document.createElement){
  var canvas=document.createElement('canvas');
  if(canvas.getContext)ctx=canvas.getContext('2d')
 }
 if(ctx)ctx.font='600 '+size+'px Naskh,serif';
 var gap=ctx?ctx.measureText(' ').width:.25*size;
 var widths=flat.map(function(t,i){
  if(ctx&&(!i||!!holy[i]!==!!holy[i-1]))ctx.font=holy[i]?'400 '+size+'px Mushaf,Naskh,serif':'600 '+size+'px Naskh,serif';
  return (ctx?ctx.measureText(t).width:plain(t).length*size*.5)+size*.08
 });
 return {width:Math.max(120,width-pad-12),lines:Math.max(2,Math.min(4,Math.floor(room/(size*leading)))),gap:gap,widths:widths}
}
function attach(i){
 return linked(flat[i])&&!(i&&linked(flat[i-1]))&&!!holy[i]===!!holy[i+1]
}
function lineCount(start,end,m){
 var lines=1,used=0;
 for(var i=start;i<end;i++){
  var px=m.widths[i];
  if(i+1<end&&attach(i))px+=m.gap+m.widths[++i];
  if(used&&used+m.gap+px>m.width){lines++;used=0}
  used+=px+(used?m.gap:0)
 }
 return lines
}
function splitSentence(group,m){
 var stops=[group.start].concat(group.pauses,[group.end]),last=stops.length-1;
 if(last===1||lineCount(group.start,group.end,m)<=m.lines)return [group.end];
 // Prefer a few balanced parts. A punctuation mark wins a close tie.
 var scores=[],nextStop=[];scores[last]=0;
 for(var i=last-1;i>=0;i--){
  scores[i]=Infinity;
  for(var j=i+1;j<=last;j++){
   var lines=lineCount(stops[i],stops[j],m);
   if(lines>m.lines&&j>i+1)break;
   var penalty=100+Math.pow(m.lines-lines,2)*2;
   if(stops[j]-stops[i]<4)penalty+=14;
   if(j!==last&&!verseEnds[stops[j]]&&!/[،؛؟!۝﴾.]$/.test(flat[stops[j]-1]))penalty+=6;
   if(j!==last&&verseEnds[stops[j]])penalty-=10;
   if(penalty+scores[j]<scores[i]){scores[i]=penalty+scores[j];nextStop[i]=j}
  }
 }
 var ends=[];
 for(var at=0;at<last;){at=nextStop[at];ends.push(stops[at])}
 return ends
}
function paginate(){
 var w=window.innerWidth,h=window.innerHeight;
 size=Math.round(Math.min(w<680?[31,38,46][u.size]:h<=800?[42,53,66][u.size]:[50,63,80][u.size],w*(w<680?.114:.084)));
 var all=prepareChapter(n);pages=[];
 var m=pageMetrics(w,h),per=[1,2,3][u.density],used=0,whole=[];
 function flush(){if(whole.length)pages.push(whole);whole=[];used=0}
 sentenceGroups(all).forEach(function(group){
  var si=group.si;
  var ends=splitSentence(group,m),from=group.start;
  ends.forEach(function(end){
   var part={start:from,text:flat.slice(from,end),si:si,scene:sceneFor(n,si+1)};
   var lines=lineCount(from,end,m);
   if(ends.length>1){flush();pages.push([part])}
   else{
    if((whole.length&&whole[0].scene!==part.scene)||whole.length>=per||used+lines>m.lines)flush();
    whole.push(part);used+=lines
   }
   from=end
  })
 });
 flush()
}
// Fit only when a complete phrase would go behind the TV controls.
function fitPassage(){
 var area=app.querySelector('.pageText'),bar=$('remoteBar'),row=$('readingRow');
 if(!row||!area||!area.clientWidth||!bar||!area.getBoundingClientRect)return;
 var w=window.innerWidth,h=window.innerHeight,deck=app.querySelector('.reader .panel');
 var stacked=(u.layout===1||(!u.layout&&w<851))&&!!pages[page][0].scene;
 var reserve=bar.offsetHeight+14;
 var top=row.getBoundingClientRect().top+(window.pageYOffset||0);
 var extra=deck.getBoundingClientRect().bottom-row.getBoundingClientRect().bottom;
 var available=Math.max(120,h-top-reserve-extra);
 var imgH=stacked?Math.min(222,Math.max(90,available*.39)):Math.min(available-14,row.clientWidth*.375);
 var maxTxt=available-12-(stacked?imgH+8:0);
 row.style.setProperty('--photo',Math.round(imgH)+'px');
 row.style.setProperty('--readingHeight',Math.max(120,available)+'px');
 var para=area.querySelector(method()===1?'.solo':'.sentence');
 if(!para||!para.offsetHeight)return;
 var solo=method()===1;
 function fits(){
  return area.scrollWidth<=area.clientWidth+2&&area.offsetHeight<=maxTxt+2
 }
 function setSize(px){if(solo)para.style.fontSize=px+'px';else area.style.setProperty('--size',px+'px')}
 var lo=Math.min(size,w<680?23:30),hi=solo?parseInt(para.style.fontSize,10):size;
 if(fits())return;
 while(lo<hi){
  var mid=Math.ceil((lo+hi)/2);setSize(mid);
  if(fits())lo=mid;else hi=mid-1
 }
 setSize(lo);
 if(!fits()&&stacked){
  var smaller=Math.max(76,imgH-(area.offsetHeight-maxTxt));
  row.style.setProperty('--photo',Math.floor(smaller)+'px')
 }
}
function indexPage(ix){var z=0;for(var i=0;i<pages.length;i++){if(pages[i][0].start<=ix)z=i}return z}

function read(k){
 audio.stop();
 if(!book[k-1])return;
 if(dialog)closeAll();
 if(view==='home'||view==='favs'){origin=view;shelfFilter=filter}
 dialog='';layer.innerHTML='';view='read';n=k;story=getStory(k);section=Math.floor((n-starts[story])/6);u.last=n;picked=-1;
 paginate();cursor=Math.min(flat.length-1,Math.max(0,u.pos[n]||0));page=indexPage(cursor);drawReader();topFocus('advance');narrate()
}
function drawReader(){
 var lesson=book[n-1],which=method(),wordwise=which!==0,isolated=which===1;
 var progress=wordwise?cursor:page,total=wordwise?flat.length:pages.length,atEnd=progress===total-1;
 u.pos[n]=cursor;save();
 var body;
 if(isolated){
 var glyphs=flat[cursor].replace(/[\u064b-\u065f\u0670\u06d6-\u06ed\u08f0-\u08f2]/g,'').length;
 var fontsize=Math.floor(Math.min(size*1.8,paperWidth(window.innerWidth,window.innerHeight)*.93/Math.max(3,glyphs*.63)));
 body='<p class="solo" aria-live="polite" aria-atomic="true" style="font-size:'+fontsize+'px">'+btn('advance',esc(flat[cursor]),'singleWord'+verseClass(cursor),flat[cursor],'id="w'+cursor+'"')+'</p>';
 }else{
 body=pages[page].map(function(c){return '<p class="sentence'+(holy.slice(c.start,c.start+c.text.length).some(Boolean)?' hasAyah':'')+'">'+c.text.map(function(w,i){
 var ix=c.start+i,lit=which===2?ix===cursor:ix===picked;
 var term=btn('word:'+ix,esc(w),'word'+verseClass(ix)+(lit?' reading':''),w,'id="w'+ix+'" aria-pressed="'+lit+'"'+(lit?' aria-current="step"':''))
 return (i<c.text.length-1&&attach(ix)?'<span class="linked">':'')+term+(i>0&&attach(ix-1)?'</span>':'')
 }).join(' ')+'</p>'}).join('')
 }
 var head='<div class="between readhead"><div class="chapter-id"><span class="bookIcon">'+icon('book')+'</span><div><div class="meta">الْفَصْلُ '+(n-starts[story]+1)+' مِنْ '+len(story)+'</div><h1>'+lesson.t+'</h1></div></div>'+modeStrip()+'</div>';
 var navrow=btn('prev','السَّابِقُ','plain turnPage','السَّابِقُ',progress===0?'disabled':'')+'<div role="status" class="pageIndex">'+(wordwise?'الْكَلِمَةُ ':'')+(progress+1)+' مِنْ '+total+'</div>'+btn('advance',atEnd?icon('check')+'أَتْمَمْتُ':'التَّالِي','primary turnPage');
 var pic=u.layout===2||!pages[page][0].scene?'':'<figure class="scenePic" id="picture" data-scene="'+pages[page][0].scene+'"></figure>';
 app.innerHTML=nav(titleFor(story),true)+'<main class="shell reader"><section class="panel">'+head+meter(progress+1,total)+'<div id="readingRow" class="readingRow '+modeName()+'"><div class="pageText" style="--size:'+size+'px">'+body+'</div>'+pic+'</div><div class="bottomRow"><div class="actions" id="actions"></div><div class="gamebar">'+navrow+'</div></div></section></main>';
 $('actions').innerHTML=btn('gloss',icon('words')+'مَعَانِي الْكَلِمَاتِ','soft')+btn('print',icon('book')+'النَّصُّ الْأَصْلِيُّ','pale')+btn('guide',icon('remote')+'أَزْرَارُ التَّحَكُّمِ','plain shortkeys');
 placeScene();remoteBar();fitPassage();
}
function highlight(i){
 if(method()===2){cursor=i;drawReader();narrate(i);return}
 var old=document.querySelector('.reading');if(old){old.classList.remove('reading');old.setAttribute('aria-pressed','false');old.removeAttribute('aria-current')}
 picked=picked===i?-1:i;var w=$('w'+picked);if(w){w.classList.add('reading');w.setAttribute('aria-pressed','true');w.setAttribute('aria-current','step');cursor=i;u.pos[n]=i;save()}
 narrate(i)
}
function moveReading(by){
 audio.stop();
 var prevPage=page;
 if(method()){
 if(cursor+by>=flat.length){finish();return}
 cursor=Math.max(0,cursor+by);page=indexPage(cursor)
 }else{
 if(page+by>=pages.length){finish();return}
 page=Math.max(0,page+by);cursor=pages[page][0].start
 }
 picked=-1;drawReader();narrate();
 if(prevPage!==page)window.scrollTo(0,0);
 focusOn('advance');
 if(method()===2){var el=$('w'+cursor);if(el){var r=el.getBoundingClientRect();if(r.top<5||r.bottom>window.innerHeight-$('remoteBar').offsetHeight-8)el.scrollIntoView({block:'center'})}}
}

var menuItems=[
 ['book','أُوَاصِلُ الْقِرَاءَةَ'],['home','مَكْتَبَتِي'],['list','فُصُولُ الْقِصَّةِ'],
 ['heart','مُفَضَّلَاتِي'],['trophy','إِنْجَازَاتِي'],['face','تَغْيِيرُ الْقَارِئِ'],
 ['gear','الإِعْدَادَاتُ'],['remote','دَلِيلُ الأَزْرَارِ'],['down','التَّطْبِيقَاتُ']
];
function quick(){
 if(dialog==='quick'){closeModal();return}
 modal('quick','الْقَائِمَةُ السَّرِيعَةُ','<div class="quickGrid">'+menuItems.map(function(pair,i){
  return btn('quick:'+(i+1),keycap(i+1)+(pair[0]==='face'?face(u.f):icon(pair[0]))+'<span>'+pair[1]+'</span>','quickItem')
 }).join('')+'</div>');
 layer.querySelector('.dialog').classList.add('menuSheet')
}
function leave(){
 if(window.location&&window.location.protocol.indexOf('http')===0&&window.location.pathname.indexOf('/qisas/')===0){
  window.location.assign('/');return
 }
 if(view!=='home')go('home')
}
function menuChoice(i){
 var current=view==='read'||view==='quiz'||view==='end'||view==='chapters';
 if(i===8){guide();return}
 if(i===7){settings();return}
 if(i===6){profiles();return}
 closeAll();
 switch(i){
 case 1:if(view!=='read')read(view==='chapters'?next(story):first());break;
 case 2:go('home');break;
 case 3:if(!current){story=getStory(first());origin='home';shelfFilter=0;shelf=Math.floor(story/6)}
 go('chapters');break;
 case 4:go('favs');break;
 case 5:go('awards');break;
 case 9:leave();break
 }
}
function guide(){
 if(dialog==='guide'){closeModal();return}
 var rows=[['1 – 6','اخْتَرْ قِصَّةً أَوْ فَصْلًا بِرَقْمِ الزِّرِّ الظَّاهِرِ.'],['1 – 3','اخْتَرْ إِجَابَتَكَ فِي السُّؤَالِ.'],['4','أَعِدْ سَمَاعَ السُّؤَالِ أَوْ أَوْقِفِ الصَّوْتَ.'],['0','دَلِيلُ الأَزْرَارِ']];
 var readRows=[['1','فُصُولُ الْقِصَّةِ'],['2','مَعَانِي الْكَلِمَاتِ'],['3','النَّصُّ الْأَصْلِيُّ'],['4','إِعْدَادَاتُ الْقِرَاءَةِ، ثُمَّ 1 لِتَشْغِيلِ السَّرْدِ أَوْ إِيقَافِهِ'],['5',styles[0]],['6',styles[1]],['7',styles[2]],['8','تَصْغِيرُ الْخَطِّ'],['9','تَكْبِيرُ الْخَطِّ']];
 function list(items){return items.map(function(item){return '<div class="keyrow"><b dir="ltr">'+item[0]+'</b><span>'+item[1]+'</span></div>'}).join('')}
 modal('guide','دَلِيلُ الأَزْرَارِ','<p class="muted">حَرِّكِ الْمُؤَشِّرَ بِالْأَسْهُمِ، وَاضْغَطْ زِرَّ الْمُوَافَقَةِ لِلِاخْتِيَارِ.</p>'+
 list(['السَّابِقُ','التَّالِي','رُجُوعٌ أَوْ إِغْلَاقٌ','الْقَائِمَةُ السَّرِيعَةُ'].map(function(t,i){return ['<i class="swatch c'+i+'"></i>'+colNames[i],t]}))+
 '<p class="line muted">فِي قِرَاءَةِ الْكَلِمَاتِ، تَنْقُلُكَ كُلُّ ضَغْطَةٍ عَلَى الأَحْمَرِ أَوِ الأَخْضَرِ كَلِمَةً وَاحِدَةً.</p>'+
 list(rows)+'<h3 class="line">أَثْنَاءَ الْقِرَاءَةِ</h3>'+list(readRows)+btn('close','حَسَنًا','primary wide line'))
}

function finish(){
 u.done[n]=1;u.pos[n]=0;save();view='end';
 showResult(false);
}
var answeredQuiz=false;
function showResult(answered){
 audio.stop();
 answeredQuiz=answered;
 view='end';var last=n===starts[story+1]-1;
 app.innerHTML=nav(stories[story],true)+'<main class="shell"><div class="panel quiz"><div class="reward">'+icon(answered?'trophy':'star')+'</div><h1>'+(answered?'إِجَابَةٌ صَحِيحَةٌ!':'أَحْسَنْتَ! أَكْمَلْتَ الْفَصْلَ')+'</h1><div class="bits" style="justify-content:center;margin-bottom:22px">'+star()+(u.won[n]?star():'')+'<span>'+(u.won[n]?'نَجْمَتَانِ لِهَذَا الْفَصْلِ':'نَجْمَةٌ لِهَذَا الْفَصْلِ')+'</span></div><div class="answers">'+(!answered?btn('quiz',icon('bulb')+'سُؤَالُ الْفَصْلِ','gold'):'')+btn(last?'chapters:'+story:'read:'+(n+1),last?'فُصُولُ الْقِصَّةِ':'الْفَصْلُ التَّالِي','primary')+btn('read:'+n,icon('book')+'أَقْرَأُ مِنْ جَدِيدٍ','soft')+'</div></div></main>';
 remoteBar();topFocus(answered?(last?'chapters:'+story:'read:'+(n+1)):'quiz')
}
function quiz(start){
 audio.stop();
 view='quiz';var q=book[n-1].q;
 if(start){wrong=-1;quizChoices=[1,2,3];for(var k=2;k>0;k--){var i=Math.floor(Math.random()*(k+1)),x=quizChoices[i];quizChoices[i]=quizChoices[k];quizChoices[k]=x}}
 app.innerHTML=nav(stories[story],true)+'<main class="shell"><div class="panel quiz"><div class="between"><h2 class="heading">'+icon('bulb')+'سُؤَالٌ صَغِيرٌ</h2>'+'</div><h1>'+q[0]+'</h1><div class="answers">'+quizChoices.map(function(i,slot){return btn('answer:'+i,keycap(slot+1)+'<span>'+q[i]+'</span>','plain'+(wrong===i?' miss':''))}).join('')+'</div><p class="line" role="status">'+(wrong>0?'حَاوِلْ مَرَّةً أُخْرَى':'')+'</p></div></main>';remoteBar();topFocus(start?'answer:'+quizChoices[0]:'answer:'+wrong);if(start)narrate()
}

var modalStack=[];
function modal(what,heading,inside){
 for(var z=0;z<modalStack.length;z++){
  if(modalStack[z].type===what){modalStack.length=z+1;closeModal();return}
 }
 if(!dialog)returnFocus=document.activeElement&&document.activeElement.getAttribute('data-a');
 if(dialog&&dialog!==what&&!(dialog.indexOf('print')===0&&what.indexOf('print')===0)){
  var old=layer.firstElementChild;
  modalStack.push({type:dialog,node:old,top:old?old.scrollTop:0});
  if(old)layer.removeChild(old)
 }
 dialog=what;
 layer.innerHTML='<section class="dialog panel" role="dialog" aria-modal="true" aria-labelledby="heading"><div class="between"><h2 id="heading">'+heading+'</h2>'+btn('close',icon('close'),'round pale','إِغْلَاق')+'</div>'+inside+'</section>';
 document.body.style.overflow='hidden';app.setAttribute('aria-hidden','true');if('inert' in app)app.inert=true;focusOn('close');remoteBar()
}
function closeAll(){
 modalStack=[];closeModal(true)
}
function closeModal(leaving){
 var settingsOpen=dialog==='settings';
 var prior=modalStack.pop();layer.innerHTML='';
 if(prior){
  dialog=prior.type;
  if(prior.node){layer.appendChild(prior.node);prior.node.scrollTop=prior.top}
  if(dialog==='printLoading'){printView();return}
  if(dialog==='settings'){settings();return}
  remoteBar();return
 }
 dialog='';document.body.style.overflow='';app.removeAttribute('aria-hidden');if('inert' in app)app.inert=false;remoteBar();
 if(view==='read')fitPassage();
 focusOn(returnFocus);
 if(!leaving&&settingsOpen)narrate()
}
function gloss(){
 var q=book[n-1].q;
 modal('gloss','مَعَانِي الْكَلِمَاتِ',[4,6].map(function(i){return '<div class="gloss"><div><strong>'+q[i]+'</strong><p>'+q[i+1]+'</p></div>'+'</div>'}).join('')+btn('close','أَعُودُ لِلْقِرَاءَةِ','primary wide line'))
}
function options(label,field,labels){return '<section class="line"><h3>'+label+'</h3><div class="selects">'+labels.map(function(s,i){return btn(field+':'+i,s,u[field]===i?'primary':'plain','','aria-pressed="'+(u[field]===i)+'"')}).join('')+'</div></section>'}
function settings(){
 modal('settings','إِعْدَادَاتُ الْقِرَاءَةِ',options('1 · السَّرْدُ الصَّوْتِيُّ','narration',['إِيقَاف','تَشْغِيل'])+'<p class="muted voiceNote">قِرَاءَةٌ آلِيَّةٌ لِلنَّصِّ وَالِاقْتِبَاسَاتِ. لِسَمَاعِ تِلَاوَةِ الْقُرْآنِ اِسْتَمِعْ إِلَى قَارِئٍ.</p><h3 class="line">طَرِيقَةُ الْقِرَاءَةِ</h3>'+modeStrip()+sceneLayout()+options('حَجْمُ الْخَطِّ','size',['كَبِير','أَكْبَر','كَبِير جِدًّا'])+options('عَدَدُ الْجُمَلِ فِي الصَّفْحَةِ','density',['1','2','3'])+'<p class="muted line">نَعْرِضُ الْجُمْلَةَ كَامِلَةً إِنِ اتَّسَعَتِ الصَّفْحَةُ، وَنَقِفُ عِنْدَ تَمَامِ الْمَعْنَى إِذَا طَالَتْ.</p>'+btn('close','تَمَّ','primary wide line')+btn('guide',icon('remote')+'أَزْرَارُ التَّحَكُّمِ','soft wide line')+btn('about','عَنِ الْكِتَابِ','wide'))
 setSmall()
}
function profiles(){
 modal('profile','مَنْ يَقْرَأُ الْيَوْمَ؟','<div class="members">'+data.profiles.map(function(p,i){return btn('select:'+i,face(p.f)+esc(p.name)+(i===data.current?icon('check'):''),i===data.current?'soft':'plain')}).join('')+'</div>'+btn('new',icon('plus')+'قَارِئٌ جَدِيدٌ','primary wide line')+btn('edit','تَعْدِيلُ اسْمِي وَصُورَتِي','wide')+'<p class="muted">'+(localOK?'يُحْفَظُ تَقَدُّمُكَ عَلَى هَذَا الْجِهَازِ.':'التَّخْزِينُ غَيْرُ مُتَاحٍ، لَنْ تُحْفَظَ الْقِرَاءَةُ بَعْدَ الْإِغْلَاقِ.')+'</p>')
}
function editor(existing){
 edit=existing;selectedFace=edit?u.f:data.profiles.length%faces.length;
 modal('edit',edit?'تَعْدِيلُ الْقَارِئِ':'قَارِئٌ جَدِيدٌ','<label for="name">اِسْمِي</label><input class="input" id="name" type="text" maxlength="22" autocomplete="off" placeholder="اُكْتُبْ اِسْمًا بِالْعَرَبِيَّةِ" value="'+(edit?esc(u.name):'')+'"><h3>صُورَتِي</h3><div class="faces">'+faces.map(function(a,i){return btn('face:'+i,face(i),i===selectedFace?'sel':'',['أَسَد','أَرْنَب','بَانْدَا','نَمِر','كَتْكُوت','ثَعْلَب','قِطّ','كُوَالَا'][i])}).join('')+'</div>'+btn('create','حِفْظٌ','primary line wide'));
 $('name').focus()
}
function select(i){
 audio.stop();data.current=i;u=data.profiles[i];save();closeAll();go('home')}
function about(){
 modal('about','عَنِ الْكِتَابِ','<div class="gloss"><div><strong>تَهْذِيبُ قَصَصِ النَّبِيِّينَ</strong><p>الشَّيْخُ أَبُو الْحَسَنِ عَلِيٌّ الْحَسَنِيُّ النَّدْوِيُّ رَحِمَهُ اللَّهُ</p><p>تَهْذِيبُ أَحْمَدَ صَالِحٍ وَمُحَمَّدِ أَيُّوبَ</p><p class="muted">الإِصْدَارُ <bdi dir="ltr">1.5.0</bdi></p></div></div><p>نُقِلَتِ الْقِصَصُ مِنَ النُّسْخَةِ الْمُصَوَّرَةِ، وَقَدْ تَخْتَلِفُ بَعْضُ الْحَرَكَاتِ وَعَلَامَاتِ الْوَقْفِ. أُضِيفَتِ الْأَسْئِلَةُ وَشُرُوحُ الْكَلِمَاتِ وَالرُّسُومُ التَّوْضِيحِيَّةُ لِلصِّغَارِ.</p><p class="muted line">الآيَاتُ بَيْنَ الْقَوْسَيْنِ ﴿ ﴾ بِالرَّسْمِ الْعُثْمَانِيِّ بِرِوَايَةِ حَفْصٍ عَنْ عَاصِمٍ، بِخَطِّ مُصْحَفِ الْمَدِينَةِ النَّبَوِيَّةِ. <a href="https://qurancomplex.gov.sa/quran-developer-platform" rel="noreferrer" target="_blank">مَصْدَرُ النَّصِّ الْقُرْآنِيِّ</a></p>'+btn('close','حَسَنًا','primary wide line'))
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
 var el=a==='advance'&&!dialog?app.querySelector('.gamebar [data-a="advance"]'):(dialog?layer:app).querySelector('[data-a="'+a+'"]');if(el&&document.body.classList.contains('tabbing')){try{el.focus({preventScroll:true})}catch(e){el.focus()}}
}
function topFocus(a){window.scrollTo(0,0);focusOn(a)}

function go(to){
 audio.stop();
 var was=view;
 if(dialog)closeAll();
 view=to;
 if(to==='home'||to==='favs'){
  filter=0;shelf=0;origin=to;shelfFilter=0;home();topFocus('read:'+first())
 }
 if(to==='chapters'){
  if(was==='home'||was==='favs'){origin=was;shelfFilter=filter}
  var lesson=/^(read|end|quiz)$/.test(was)&&getStory(n)===story?n:next(story);
  section=Math.floor((lesson-starts[story])/6);chapters();topFocus('read:'+lesson)
 }
 if(to==='awards'){achievements();topFocus('home')}
}
function act(a){
 if(!a)return;var tmp=a.split(':'),id=tmp[0],i=+tmp[1],q;
 switch(id){
 case 'home':case 'favs':case 'awards':go(id);break;
 case 'remote':command(tmp[1]);break;
 case 'turn':turn(i);break;
 case 'quick':menuChoice(i);break;
 case 'filter':filter=i;shelf=0;home();focusOn(a);break;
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
 case 'narrate':toggleVoice();break;
 case 'repeatVoice':repeatVoice();break;
 case 'narration':if(i!==u.narration)toggleVoice();break;
 case 'about':about();break;
 case 'layout':case 'size':case 'density':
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
document.addEventListener('pointerdown',function(){document.body.classList.remove('keys');document.body.classList.remove('tabbing')});
function back(){
 if(dialog){closeModal();return}
 if(view==='quiz'){showResult(false);return}
 if(view==='read'||view==='end'){go('chapters');return}
 if(view==='chapters'){view=origin;filter=shelfFilter;home();topFocus('chapters:'+story);return}
 if(view!=='home'){go('home');return}
 leave()
}

var colNames=['الأَحْمَرُ','الأَخْضَرُ','الأَصْفَرُ','الأَزْرَقُ'],colourKeys=['red','green','yellow','blue'];
function remoteBar(){
 var bar=$('remoteBar');if(!bar)return;
 var labels=['السَّابِقُ','التَّالِي',dialog?'إِغْلَاق':'رُجُوع',dialog==='quick'?'إِغْلَاقُ الْقَائِمَةِ':'الْقَائِمَةُ'];
 var help=[],off=[false,false],p;
 if(dialog){
  if(dialog==='quick')help=[['1–9','اخْتَرْ']];
  if(dialog==='settings')help=[['1',u.narration?'إِيقَافُ السَّرْدِ':'تَشْغِيلُ السَّرْدِ'],['5–7','طَرِيقَةُ الْقِرَاءَةِ']];
 }else if(view==='read'){
  p=method()?cursor:page;off[0]=p===0;
  if(p===(method()?flat.length:pages.length)-1)labels[1]='أَتْمَمْتُ';
  labels[2]='الفُصُول';
  help=[['1','الفُصُول'],['2','المَعَانِي'],['3','الأَصْل'],['4','الضَّبْط'],['5–7','الْقِرَاءَة'],['8','تَصْغِير'],['9','تَكْبِير']]
 }else if(view==='home'||view==='chapters'||view==='favs'){
  p=view==='chapters'?section:shelf;
  off=[p===0,p+1>=pageCount];if(view==='home')labels[2]='التَّطْبِيقَات';
  if(choices.length)help=[[choices.length>1?'1–'+choices.length:'1',view==='home'?'اخْتَرْ قِصَّةً':'اخْتَرْ فَصْلًا']]
 }else if(view==='quiz')help=[['1–3','اخْتَرْ إِجَابَةً'],['4','الصَّوْتُ']];
 else if(view==='end'){
  labels[0]='إِعَادَة';labels[1]=!answeredQuiz?'السُّؤَال':n+1<starts[story+1]?'الْفَصْلُ التَّالِي':'الفُصُول'
 }
 help.push(['0',dialog==='guide'?'إِغْلَاق':'الدَّلِيل']);
 var html='<div class="colors">'+labels.map(function(t,i){
  return btn('remote:'+colourKeys[i],'<i class="swatch c'+i+'"></i>'+t,'colorKey',colNames[i]+' · '+t,off[i]?'disabled':'')
 }).join('')+'</div><div class="digits">'+help.map(function(pair){
  var key=pair[0],body='<b dir="ltr">'+key+'</b>'+pair[1];
  return key.length===1?btn('remote:'+key,body,'digitKey'):'<span class="digitKey">'+body+'</span>'
 }).join('')+'</div>';
 if(bar._rendered!==html){bar.innerHTML=html;bar._rendered=html}
 document.body.classList.toggle('readerKeys',help.length>3);
 bar.classList.toggle('detailed',help.length>3);
}
function adjust(by){
 audio.stop();
 var sizeIndex=Math.max(0,Math.min(2,u.size+by));
 u.size=sizeIndex;paginate();page=indexPage(cursor);drawReader();window.scrollTo(0,0);
 toast(['خَطٌّ كَبِيرٌ','خَطٌّ أَكْبَرُ','خَطٌّ كَبِيرٌ جِدًّا'][u.size])
}
function scrollPanel(by){
 var scroller=dialog?layer.querySelector(dialog==='print'?'.scan':'.dialog'):null;
 if(scroller)scroller.scrollTop+=by*scroller.clientHeight*.72;
 else if(window.scrollBy)window.scrollBy(0,by*innerHeight*.65)
}
function step(by){
 if(dialog){scrollPanel(by);return}
 if(view==='read'){
  if(by<0&&(method()?cursor:page)===0)return;
  moveReading(by);return
 }
 if(view==='home'||view==='chapters'||view==='favs'){turn(by);return}
 if(view==='end'){
  if(by<0)read(n);
  else if(!answeredQuiz)quiz(true);
  else if(n+1<starts[story+1])read(n+1);
  else go('chapters');
  return
 }
 scrollPanel(by)
}
function command(key){
 if(key==='yellow'){back();return}
 if(key==='blue'){quick();return}
 if(key==='green'||key==='red'){step(key==='green'?1:-1);return}
 if(key==='0'){guide();return}
 var digit=Number(key);
 if(dialog){
  if(dialog==='quick')menuChoice(digit);
  else if(dialog==='settings'&&digit===1)toggleVoice();
  else if(dialog==='settings'&&digit>=5&&digit<=7)changeStyle(digit-5);
  return
 }
 if(view==='home'||view==='chapters'){if(choices[digit-1])act(choices[digit-1]);return}
 if(view==='quiz'){if(digit===4)repeatVoice();else if(quizChoices[digit-1])act('answer:'+quizChoices[digit-1]);return}
 if(view!=='read')return;
 if(digit<=4)act(['','chapters:'+story,'gloss','print','settings'][digit]);
 else if(digit<=7)changeStyle(digit-5);
 else adjust(digit===8?-1:1)
}
function remoteKey(e){
 var k=e.key||'',code=e.keyCode||e.which,physical=e.code||'';
 if((code>=37&&code<=40)||/^(?:Arrow)?(?:Left|Right|Up|Down)$/.test(k))return '';
 if(/^Numpad/.test(physical)&&k&&k!=='Unidentified'&&!/^[0-9]$/.test(k))return '';
 var c=({403:'red',404:'green',405:'yellow',406:'blue',112:'red',113:'green',114:'yellow',115:'blue'})[code];
 if(c)return c;
 var matches=/^(?:ColorF[0-3]|Colou?r|VK|Key)?(Red|Green|Yellow|Blue)(?:Button)?$/i;
 var col=matches.exec(k.replace(/[ _-]/g,''))||matches.exec(physical.replace(/[ _-]/g,''));
 if(col)return col[1].toLowerCase();
 if(/^[0-9]$/.test(k))return k;
 if(/^(Digit|Numpad)\d$/.test(physical))return physical.slice(-1);
 if(code>=48&&code<=57)return String(code-48);
 if(code>=96&&code<=105)return String(code-96);
 if(/^(Escape|Back|Backspace|BrowserBack|GoBack)$/.test(k)||[8,27,461,10009].indexOf(code)!==-1)return 'yellow';
 return ''
}
document.addEventListener('keydown',function(e){
 if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.isComposing)return;
 if(e.key==='Tab'){document.body.classList.add('tabbing');return}
 if(!dialog&&(view==='read'||view==='quiz')&&(e.key==='MediaPlayPause'||e.keyCode===179)){
  e.preventDefault();if(!e.repeat)repeatVoice();return
 }
 var key=remoteKey(e);
 if(!key)return;
 if(e.target.tagName==='INPUT'&&(/^[1-9]$/.test(key)||e.key==='Backspace'||e.keyCode===8))return;
 e.preventDefault();e.stopPropagation();
 if(e.repeat)return;
 document.body.classList.remove('tabbing');document.body.classList.add('keys');
 command(key)
});

var startTouch;
document.addEventListener('touchstart',function(e){startTouch=(!dialog&&view==='read'&&e.touches.length===1&&e.target.closest('.pageText'))?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});
document.addEventListener('touchend',function(e){if(!startTouch||dialog||view!=='read')return;var dx=e.changedTouches[0].clientX-startTouch[0],dy=e.changedTouches[0].clientY-startTouch[1];startTouch=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*2){if(e.cancelable)e.preventDefault();moveReading(dx>0?1:-1)}},{passive:false});
var resizeTimer;
function reflow(){
 audio.stop();
 if(view==='read'){paginate();page=indexPage(cursor);drawReader()}
}
window.addEventListener('resize',function(){clearTimeout(resizeTimer);resizeTimer=setTimeout(reflow,150)});
if(document.fonts&&document.fonts.load){
 Promise.all([document.fonts.load('400 50px Mushaf'),document.fonts.load('600 50px Naskh')]).then(reflow,reflow)
}
home();save();
if(!localOK)toast('يَتَعَذَّرُ حِفْظُ التَّقَدُّمِ عَلَى هَذَا الْجِهَازِ');
})();
