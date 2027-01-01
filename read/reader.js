(function(){
'use strict';
const {levels,marks,letters,position,images,choose,byId,keys,bases,normal} = Learn;
const $=id=>document.getElementById(id);
const escape=s=>String(s).replace(/[<>&"']/g,t=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[t]));
const storeKey='iqra-family-v1';
const baseCfg=lv=>({lv:[lv],ls:[],ms:[],pos:[],front:[],allForms:false,shuffle:false});
const defaults={font:'naskh',colour:'classic',sound:true,auto:false,slow:false,pictures:true,example:true,highlight:true,joined:'both',long:'both',forms:'each'};
function child(name=''){return {name,opts:{...defaults},stars:{},review:{},done:{},seen:{},cfg:baseCfg(0),at:0,order:[],remember:{}};}
let saved={soundStart:true,lang:'ar',who:0,kids:[child()]}, local=true;
try{const raw=JSON.parse(localStorage.getItem(storeKey));if(raw&&raw.kids&&raw.kids[raw.who])saved=raw;}catch(e){local=false;}
// Names are no longer a lesson. Preserve past stars, and route old flagged
// letters to their position examples. A name alone never earns vowel credit.
if(!saved.soundStart){
 for(const p of saved.kids){
   if(p.cfg.lv.includes(0)){
     p.at=0;p.order=[];
     if(p.cfg.lv.length===1)p.cfg=baseCfg(0);
   }
   delete p.done[0];delete p.remember[0];
   for(const id of Object.keys(p.review)){
     if(id.startsWith('letters-')){
       const alias='positions-'+id.slice(8)+'0';
       if(byId[alias]&&!p.stars[alias])p.review[alias]=1;
       delete p.review[id];
     }
   }
 }
 saved.soundStart=true;
}
let kid=saved.kids[saved.who],opt,deck=[],screen='study',back=false,draft,review=false,lastFocus='',edit=-1;
let noticeTimer,voiceSequence=0,variant=0;
const tr=(ar,en)=>saved.lang==='en'?en:ar, t=pair=>tr(...pair), num=String;
const main=$('main');
const icons={
 home:'M3 10 12 3l9 7v10h-6v-6H9v6H3Z', kid:'M4 21v-2a8 6 0 0 1 16 0v2M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 star:'m12 2 3 6.3 7 1-5 5 1.2 7-6.2-3.4-6.2 3.4 1.2-7-5-5 7-1Z',
 review:'M4 4v17M4 5q4-3 8 0t8 0v10q-4 3-8 0t-8 0',
 level:'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
 options:'M3 6h11m4 0h3M3 12h3m4 0h11M3 18h9m4 0h5M18 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M10 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M16 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 speak:'M3 9h4l5-5v16l-5-5H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14',
 prev:'m14 6-6 6 6 6', next:'m10 6 6 6-6 6',flip:'M20 8A9 9 0 0 0 4 7L2 11m0-6v6h6m-4 5a9 9 0 0 0 16 1l2-4m0 6v-6h-6',
 shuffle:'M3 6h2c7 0 7 12 14 12h2l-3-3m0 6 3-3M3 18h2q2 0 4-3m6-7q2-2 4-2h2l-3-3m0 6 3-3',
 check:'m4 12 5 5L20 6',plus:'M12 4v16M4 12h16',close:'m5 5 14 14M19 5 5 19',pen:'m3 21 5-1L21 7l-4-4L4 16zm11-15 4 4',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14'
};
function icon(id){return '<svg class="icon '+id+'" viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[id]+'"/></svg>';}
function btn(id,html,cls='',extra=''){return '<button type="button" id="'+id+'" data-act="'+id+'" class="'+cls+'" '+extra+'>'+html+'</button>';}
const pressed=v=>'aria-pressed="'+!!v+'"';
function floatNotice(text){
 clearTimeout(noticeTimer);$('notice').textContent=text;$('notice').hidden=false;
 noticeTimer=setTimeout(()=>$('notice').hidden=true,3800);
}
function save(){
 try{const state=review?{...saved,kids:saved.kids.map(c=>c===kid?{...c,at:usual}:c)}:saved;localStorage.setItem(storeKey,JSON.stringify(state));}catch(e){local=false;}
 if(!local)floatNotice(tr('التقدّم متاح في هذه الجلسة فقط.','Progress is available for this session only.'));
}
function shuffle(list){for(let i=list.length-1;i>0;--i){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]];}return list;}
function loadKid(){
 opt=kid.opts=Object.assign({},defaults,kid.opts);
 deck=choose(kid.cfg);
 if(!deck.length){kid.cfg=baseCfg(0);deck=choose(kid.cfg);}
 if(kid.cfg.shuffle){
   const set=new Set(deck.map(c=>c.id));
   const past=kid.order.filter(id=>set.has(id));
   if(past.length===deck.length)deck=past.map(id=>byId[id]);else shuffle(deck);
   kid.order=deck.map(c=>c.id);
 }
 review=false;kid.at=Math.min(kid.at,deck.length-1);back=false;
}
function start(cfg,resume=false){
 if(!review&&deck.length)kid.remember[deck[kid.at].lv]=deck[kid.at].id;
 kid.cfg=cfg;kid.order=[];kid.at=0;loadKid();
 if(resume&&cfg.lv.length===1&&!cfg.shuffle)kid.at=Math.max(0,deck.findIndex(x=>x.id===kid.remember[cfg.lv[0]]));
 go('study','card',true);
}
function cfgFor(lv){const cfg=baseCfg(lv);cfg.allForms=opt.forms==='together';return cfg;}
function childName(c,i){return escape(c.name||tr('القارئ ','Reader ')+num(i+1));}
function top(){
 const ar=saved.lang==='ar',title=tr('أَقْرَأُ بِالْعَرَبِيَّةِ','I Read Arabic');
 document.documentElement.lang=saved.lang;document.documentElement.dir=ar?'rtl':'ltr';document.title=title;
 $('top').innerHTML='<a href="/" class="brand" id="home" aria-label="'+tr('تطبيقاتي','My apps')+'"><img src="/ayah/270/assets/icon.svg" alt=""><span>'+title+'</span></a>'+
 '<nav>'+btn('profiles',icon('kid')+'<bdi>'+childName(kid,saved.who)+'</bdi><span class="score">'+icon('star')+num(Object.keys(kid.stars).length)+'</span>','profile')+
 btn('levels',icon('level')+tr('المستويات','Levels'))+btn('options',icon('options')+'<span>'+tr('الإعدادات','Settings')+'</span>','opts','aria-label="'+tr('الإعدادات','Settings')+'"')+
 btn('lang',tr('English','العربية'),'lang','lang="'+tr('en','ar')+'"')+'</nav>';
 $('foot').innerHTML='<a id="apps" href="/">'+icon('home')+tr('تطبيقاتي','My apps')+'</a><span>'+(screen==='study'?tr('↔ البطاقات · ↑ المستويات · ↓ الخيارات · موافق '+(deck[kid.at].lv?'للقلب':opt.sound?'للاستماع':'للتالي'),'↔ Cards · ↑ Levels · ↓ Controls · OK '+(deck[kid.at].lv?'to flip':opt.sound?'to listen':'for next')):tr('الأسهم للتنقّل · موافق للاختيار · رجوع للعودة','Arrows to move · OK to choose · Back to return'))+'</span><bdi class="version" dir="ltr">v'+READ_VERSION+'</bdi>';
}
const colours={'َ':'#c44032','ِ':'#1369b7','ُ':'#19804f','ْ':'#9156b4','ّ':'#b44c82','ً':'#c44032','ٍ':'#1369b7','ٌ':'#19804f','ۡ':'#9156b4','ࣰ':'#c44032','ࣱ':'#19804f','ࣲ':'#1369b7'};
function ink(text,focus=[],long=[],hafs=false){
 const s=text.replace(/[.،!؟]$/,'').trim();
 const f=hafs?'hafs':opt.font, layout=(window[f+'layout']||{})[s],paths=window[f+'paths'];
 if(!layout||!paths)return '<span class="fallback '+f+'" lang="ar" dir="rtl">'+escape(text)+'</span>';
 const [box,lines]=layout;
 const svg=lines.map(([id,x,y,i,m])=>{
   let colour='#182e2d';
   if(opt.colour!=='plain'){
     if(long.includes(i))colour='#1a6abe';
     if(m)colour=opt.colour==='multi'?colours[m]||'#a04891':'#cf393a';
   }else colour='#121212';
   if(opt.highlight&&focus.includes(i)&&!m)colour=opt.colour==='plain'?'#121212':'#00826c';
   return '<path fill="'+colour+'" transform="translate('+x+' '+y+')" d="'+paths[id]+'"/>';
 }).join('');
 return '<svg class="glyph" lang="ar" role="img" aria-label="'+escape(text)+'" viewBox="'+box.join(' ')+'" style="max-width:'+(box[2]/1000)+'em;max-height:'+(box[3]/1000)+'em"><g transform="scale(1 -1)">'+svg+'</g></svg>';
}
function picture(id){
 const w=images[id];if(!w)return '';
 const url='/ayah/270/'+w.image;
 return w.cell?'<div class="art crop" role="img" aria-label="'+escape(w.text)+'" style="background-image:url('+url+');background-position:'+(100*w.cell[0]/3)+'% '+(100*w.cell[1]/3)+'%"></div>':'<img class="art" src="'+url+'" alt="'+escape(w.text)+'">';
}
function mode(k){return opt[k]==='random'?['only','context','both'][variant]:opt[k];}
function sample(c){
 const ex=c.ex;
 return ex?ink(ex[0],[ex[1]],c.lv===3?[ex[1]+1]:[]):'';
}
function printed(c){
 if(back&&groupWords(c))return '<span class="answer-grid">'+c.forms.map(f=>
   '<span><small dir="auto">'+t(position[f.p])+'</small>'+(opt.pictures?picture(f.ex[2]):'')+'<span class="example">'+sample(f)+'</span></span>').join('')+'</span>';
 const joint=mode('joined');
 // Reveal the example in place of the target, including on saved cards.
 if(back&&opt.example&&c.ex&&!groupWords(c))return sample(c);
 if(c.forms&&c.joint&&joint==='context')return ink(c.joint,[1]);
 if(c.forms){
   const comparison=c.joint&&joint==='both';
   return '<div class="forms'+(comparison?' combined':'')+'" dir="rtl">'+c.forms.map(f=>'<div><small dir="auto">'+t(position[f.p])+'</small><div class="form">'+ink(f.text)+'</div></div>').join('')+(comparison?'<div><small dir="auto">'+tr('مع الحرف السابق','Together')+'</small><div class="form">'+ink(c.joint,[1])+'</div></div>':'')+'</div>';
 }
 if(c.lv===3&&opt.long==='both')return '<div class="pair" dir="rtl"><div><small dir="auto">'+tr('قصير','Short')+'</small>'+ink(c.short)+'</div><div><small dir="auto">'+tr('طويل','Long')+'</small>'+ink(c.text,[],[1])+'</div></div>';
 if(c.joint&&joint!=='only')return '<div class="pair" dir="rtl">'+(joint==='both'?'<div>'+ink(c.text)+'</div>':'')+'<div>'+ink(c.joint,[1])+'</div></div>';
 const focus=c.focus||(kid.cfg.ls.length?Array.from(c.letters).map((l,i)=>kid.cfg.ls.includes(l)?i:-1):[]);
 return ink(c.text,focus,c.lv===3?[1]:[],c.lv>=11);
}
function nameFor(c){
 if(c.title)return t(c.title);
 if(c.lv===1)return c.forms?tr('الأشكال الأربعة','Four positions'):t(position[c.p]);
 if(c.m!=null)return t(marks[c.m])+(c.p!=null?' · '+t(position[c.p]):'');
 return '';
}
function groupWords(c){return (c.lv===1||c.lv===2)&&c.forms&&opt.example;}
function clue(c){
 const word=c.ex&&c.ex[0],id=c.ex?c.ex[2]:c.pic,art=id&&opt.pictures;
 let heading=c.name||nameFor(c), note=c.note?t(c.note):'';
 if(!back)return '<img class="cover" src="book.svg" alt=""><div class="cover-title">'+tr('حَانَ دَوْرُكَ!','Your turn!')+'</div><span>'+tr('اقرأ ثم اقلب البطاقة','Read, then flip the card')+'</span>';
 if(groupWords(c))return opt.sound?'<span class="hear">'+icon('speak')+tr('استمع إلى الكلمات','Hear the words')+'</span>':tr('إخفاء','Hide');
 if(!heading&&!art)heading=tr('أحسنت!','Well done!');
 if(c.lv===7&&!art)note='<div class="parts" dir="rtl">'+c.parts.map(s=>'<span>'+ink(s)+'</span>').join('')+'</div>';
 if(c.lv===3)note=tr('أَطِلِ الصَّوْتَ حَرَكَتَيْنِ.','Hold the long vowel for two beats.');
 if(c.lv===4)note=tr('اقرأ الحرف الساكن مع ما قبله.','Read the still letter with the sound before it.');
 if(c.lv===5)note=tr('الشدّة حرفان، الأوّل ساكن والثاني متحرّك.','Double the letter. The first has no vowel, the second has a vowel.');
 if(c.lv===6)note=tr('نسمع نونًا ساكنة عند الوصل.','When joining, listen for a final نْ sound.');
 return (heading?'<h2 dir="auto">'+escape(heading)+'</h2>':'')+(art?picture(id):'')+
 (note?'<p>'+note+'</p>':'')+(c.ref?'<bdi dir="ltr" class="ref">'+escape(num(c.ref))+'</bdi>':'')+
 (word&&opt.example&&opt.sound?'<span class="hear">'+icon('speak')+tr('استمع إلى الكلمة','Hear the word')+'</span>':'');
}
function baseLetter(c){
 // Keep the base letter in the header as its shape changes or the card flips.
 const selected=kid.cfg.ls;
 return c.l||(!c.focus&&selected.length===1&&c.letters.includes(selected[0])?selected[0]:'');
}
function currentLetter(c){
 const l=baseLetter(c);
 if(!l)return '';
 const name=Learn.names[letters.indexOf(l)];
 const symbol='<span>'+tr('الحرف','Letter')+'</span><span class="letter-symbol" dir="rtl" lang="ar" role="img" aria-label="'+escape(name)+'">'+ink(l)+'</span>';
 return opt.sound?btn('letter',symbol+'<span class="listen-name">'+icon('speak')+'<bdi>5</bdi></span>','current-letter','aria-label="'+tr('استمع لاسم الحرف','Hear letter name')+' '+escape(name)+'" aria-keyshortcuts="5"'):'<span class="current-letter">'+symbol+'</span>';
}
function study(){
 const c=deck[kid.at];if(!c)return;
 const n=kid.at+1, count=deck.length;
 const title=review?tr('للمراجعة','Review'):t(levels[c.lv]);
 const letter=currentLetter(c);
 const sounds=c.lv===0;
 const guide=opt.sound?btn('guide',icon('speak')+'<bdi>6</bdi>'+'<span>'+tr('التَّوْجِيهُ','Guide')+'</span>','link','aria-keyshortcuts="6" aria-label="'+tr('اسْتَمِعْ إِلَى شَرْحِ التَّمْرِينِ','Hear the exercise instructions in Arabic')+'"'):'';
 const label=sounds?'':nameFor(c);
 const book=(c.ex||groupWords(c))&&back&&opt.example&&opt.sound;
 const id=c.ex?c.ex[2]:c.pic;
 const coloured=back&&opt.pictures&&id&&images[id];
 const fullCard=sounds||((c.lv===1||c.lv===2)&&(!back||groupWords(c)||!coloured));
 const btns=[['prev',tr('السابق','Previous')],['next',n===count?tr('النهاية','Finish'):tr('التالي','Next')],['flip',back?tr('إخفاء','Hide'):tr('اقلب البطاقة','Flip card')],['speak',c.lv===12&&c.ref?tr('اسمع الشرح','Hear the tip'):tr('استمع','Listen')]];
 main.innerHTML='<section class="stage'+(fullCard?' full-card':'')+(sounds?' sound-only':'')+'"><article class="panel">'+
 '<div class="line'+(letter?' has-letter':'')+'">'+btn('pick','<span>'+title+'</span>','link')+letter+btn('browse','<bdi>'+num(n)+' '+tr('من','of')+' '+num(count)+'</bdi>'+icon('level'),'count link','title="'+tr('اختر بطاقة','Choose a card')+'"')+'</div>'+
 '<div class="meter"><div style="width:'+100*n/count+'%"></div></div>'+
 '<div class="front">'+(label?'<span class="tag">'+label+'</span>':'')+'<div class="printed" id="card" tabindex="0" role="button" data-act="card" aria-live="polite" dir="rtl" lang="ar">'+printed(c)+'</div></div>'+
 '<div class="marks">'+btn('star',icon('star')+(kid.stars[c.id]?tr('أتقنتها','Mastered'):tr('قرأتُها','I can read it')),'master',pressed(kid.stars[c.id]))+guide+btn('review',icon('review')+(kid.review[c.id]?tr('للمراجعة','Saved for review'):tr('أراجعها','Practise again')),'again',pressed(kid.review[c.id]))+'</div></article>'+
 (fullCard?'':btn('hint',clue(c),'hint'+(back?' open':'')+(coloured?' with-picture':''),'style="--tint:'+(coloured?coloured.theme:'#e5f0e4')+'" aria-label="'+(book?(groupWords(c)?tr('استمع إلى الكلمات','Hear the words'):tr('استمع إلى الكلمة','Hear the word')):back?tr('إخفاء','Hide'):tr('اقلب البطاقة','Flip card'))+'"'))+'</section>'+
 '<div class="actions">'+btns.map(([key,name],i)=>((sounds&&i===2)||(i===3&&!opt.sound))?'':btn(key,'<span class="remote">'+(i+1)+'</span>'+icon(key)+name,'action','data-number="'+(i+1)+'"')).join('')+'</div>';
 kid.seen[c.id]=1;
 if(!review&&kid.cfg.lv.length===1)kid.remember[c.lv]=c.id;
 save();
}
function page(title,content,ret='close'){
 main.innerHTML='<section class="sheet"><div class="heading"><h1>'+title+'</h1>'+btn(ret,icon('close')+tr('رجوع','Back'),'back')+'</div>'+content+'</section>';
}
function heading(ar,en){return '<h2>'+tr(ar,en)+'</h2>';}
function progress(k){return Object.keys(k).length;}
function tiles(){
 const cfg=cfgFor(0);
 page(tr('اختر مستوى','Choose a level'),
 '<div class="row">'+btn('custom',icon('options')+tr('تدريب مخصّص','Custom practice'),'primary')+btn('random',icon('shuffle')+tr('خلط البطاقات الحالية','Shuffle current set'))+
 btn('saved',icon('review')+tr('للمراجعة','Review')+' · '+num(progress(kid.review)),'',progress(kid.review)?'':'disabled')+'</div>'+
 '<div class="tiles">'+levels.map((lv,i)=>{
 cfg.lv=[i];const group=choose(cfg),seen=group.filter(c=>kid.seen[c.id]).length;
 return btn('lv-'+i,'<span class="ordinal">'+(kid.done[i]?icon('check'):num(i+1))+'</span><span><strong>'+t(lv)+'</strong><small>'+num(seen)+' '+tr('من','of')+' '+num(group.length)+'</small></span><bdi class="preview" lang="ar" dir="rtl">'+lv[2]+'</bdi>','level'+(kid.cfg.lv.includes(i)?' current':''));
 }).join('')+'</div>');
}
let sheetIndex=0;
function browse(){
 const start=sheetIndex*12;
 const range=deck.slice(start,start+12);
 page(tr('اختر بطاقة','Choose a card'),
  '<div class="row">'+btn('earlier',icon('prev')+tr('السابق','Previous'),'',start?'':'disabled')+
  '<span>'+num(sheetIndex+1)+' '+tr('من','of')+' '+num(Math.ceil(deck.length/12))+'</span>'+
  btn('later',tr('التالي','Next')+icon('next'),'',start+12<deck.length?'':'disabled')+'</div>'+
  '<div class="browse">'+range.map((c,i)=>btn('jump-'+(start+i),'<span>'+num(start+i+1)+(kid.stars[c.id]?icon('star'):kid.review[c.id]?icon('review'):'')+'</span><div lang="ar" dir="rtl">'+ink(c.joint||c.text,c.focus||[],[],c.lv>=11)+'</div><small>'+escape(nameFor(c)||t(levels[c.lv]))+'</small>','jump',pressed(start+i===kid.at))).join('')+'</div>');
}
function filters(key,ar,en,labels,ids){
 return '<div class="filter">'+heading(ar,en)+'<div class="row">'+(key==='lv'?btn('every',tr('الكل','All'),'chip',pressed(draft.lv.length===levels.length)):btn('any-'+key,tr('الكل','All'),'chip',pressed(!draft[key].length)))+
 labels.map((label,i)=>btn('f-'+key+'-'+i,label,'chip',pressed(draft[key].includes(ids?ids[i]:i)))).join('')+'</div></div>';
}
function custom(){
 const count=choose(draft).length;
 page(tr('تدريب مخصّص','Custom practice'),
 '<div class="apply">'+btn('apply',icon('check')+tr('ابدأ','Start')+' · '+num(count),'primary',count?'':'disabled')+
 btn('mix',icon('shuffle')+tr('ترتيب عشوائي','Shuffle'),'',pressed(draft.shuffle))+
 btn('reset',tr('إعادة الضبط','Reset'))+(count?'':'<small role="status">'+tr('غيّر الاختيارات لتجد بطاقات.','Try another selection to find cards.')+'</small>')+'</div>'+
 filters('lv','المستويات','Levels',levels.map((lv,i)=>num(i+1)+' · '+t(lv)))+
 filters('ls','الحروف','Letters',letters.map(l=>'<span class="abc">'+l+'</span>'),letters)+
 '<p>'+tr('ينطبق اختيار الموضع على المستويات 2 و3 و5 فقط. في المستوى الأوّل يظهر حرف واحد مع حركته.','Position choices apply to levels 2, 3 and 5. Level 1 always shows one letter and one short vowel.')+'</p>'+
 btn('together',tr('الأشكال الأربعة على بطاقة واحدة','Four positions together'),'',pressed(draft.allForms))+
 (draft.allForms?'':filters('pos','موضع الحرف','Letter position',position.map(t)))+
 filters('ms','الحركات والعلامات','Vowels and marks',marks.map(t))+
 filters('front','الحركة قبل السكون والشدّة','Sound before sukun and shadda',marks.slice(0,3).map(t)));
}
function pickSetting(k,ar,en,choices){
 return '<div class="setting">'+heading(ar,en)+'<div class="row">'+choices.map(([val,a,e])=>btn('opt-'+k+'-'+val,tr(a,e),'chip',pressed(opt[k]===val))).join('')+'</div></div>';
}
function toggle(k,ar,en){
 return btn('toggle-'+k,tr(ar,en)+'<span class="switch"></span>','toggle',pressed(opt[k]));
}
function options(){
 const both=['both','معًا','Both'],random=['random','عشوائي','Random'];
 const common=[['only','الحرف فقط','Letter only'],['context','داخل الكلمة','In a word'],both,random];
 page(tr('إعدادات القارئ','Reader settings'),
 '<div class="prefs"><article>'+
 pickSetting('font','الخطّ','Script',[['naskh','النسخ','School Naskh'],['hafs','المصحف · حفص','Hafs · Madinah style']])+
 '<p>'+tr('تظهر الكلمات القرآنية وعلامات المصحف دائمًا بخط المصحف.','Quranic words and signs always use the Quranic typeface.')+'</p>'+
 pickSetting('colour','الألوان','Colours',[['plain','أسود','Black'],['classic','حركات حمراء ومدود زرقاء','Red marks, blue long vowels'],['multi','لون لكل حركة','Colour by mark']])+
 pickSetting('forms','أشكال الحروف','Letter positions',[['each','بطاقات منفصلة','Separate cards'],['together','بطاقة واحدة','One card']])+
 pickSetting('long','المدود','Long vowels',[['only','المدّ فقط','Long only'],['both','قصير وطويل','Short and long']])+
 pickSetting('joined','السكون والشدّة','Sukun and shadda',[common[0],['context','مع ما قبله','With preceding sound'],both,random])+
 '</article><article>'+heading('عند قلب البطاقة','On the reverse')+
 toggle('pictures','عرض الصور','Show pictures')+toggle('example','عرض الكلمة المثال','Show example word')+
 toggle('highlight','تمييز الحرف','Highlight the letter')+
 heading('الاستماع','Audio')+
 toggle('sound','تفعيل الصوت','Enable audio')+
 (opt.sound?toggle('auto','تشغيل تلقائي','Play each new card')+toggle('slow','قراءة بطيئة','Read slowly')+btn('test',icon('speak')+tr('تجربة الصوت','Test voice')):'')+
 '<p>'+tr('اِضْغَطِ الزِّرَّ الْأَزْرَقَ أَوْ 4 لِلِاسْتِمَاعِ، وَ5 لِسَمَاعِ اسْمِ الْحَرْفِ، وَ6 لِسَمَاعِ التَّوْجِيهِ. اِقْلِبِ الْبِطَاقَةَ ثُمَّ اضْغَطْ 4 لِسَمَاعِ الْمِثَالِ. التَّسْجِيلَاتُ بِصَوْتٍ آلِيٍّ. تَعَلَّمِ التِّلَاوَةَ مَعَ مُعَلِّمٍ.','Press blue or 4 to listen, 5 for the letter name or 6 for guidance in Arabic. Flip a card and press 4 to hear its example. All 13 levels have recorded synthetic speech. Learn recitation with a teacher.')+'</p>'+
 '<p>'+tr('تُحفَظ الخيارات والنجوم لكل قارئ في هذا المتصفح.','Each reader’s choices and stars are saved in this browser.')+'</p></article></div>');
}
function profiles(){
 page(tr('من يقرأ اليوم؟','Who is reading today?'),'<div class="profiles">'+saved.kids.map((p,i)=>
 '<div>'+btn('who-'+i,icon('kid')+'<bdi>'+childName(p,i)+'</bdi>','who',pressed(i===saved.who))+
 '<p>'+num(progress(p.stars))+tr(' نجوم · ',' stars · ')+num(progress(p.done))+tr(' مستويات مكتملة · ',' levels complete · ')+num(progress(p.review))+tr(' للمراجعة',' to review')+'</p>'+btn('edit-'+i,icon('pen')+tr('تعديل الاسم','Rename'),'link')+'</div>').join('')+'</div>'+
 btn('add',icon('plus')+tr('إضافة قارئ','Add reader'),'primary')+
 '<p>'+tr('الأسماء والتقدّم على هذا الجهاز فقط. يمكنك اختيار اسم مستعار.','Names and progress stay in this browser. You can use a nickname.')+'</p>');
}
function editor(){
 page(edit<0?tr('إضافة قارئ','Add reader'):tr('تعديل الاسم','Rename'),
 '<div class="row"><label for="name">'+tr('الاسم','Name')+'</label><input maxlength="24" dir="auto" id="name" autocomplete="off" value="'+(edit<0?'':escape(saved.kids[edit].name))+'">'+btn('save',icon('check')+tr('حفظ','Save'),'primary')+'</div>','profiles');
}
function finish(){
 const n=deck.filter(c=>kid.stars[c.id]).length,lv=kid.cfg.lv[0];
 page(tr('أَحْسَنْتَ!','Well done!'),'<div class="finish">'+icon('star')+'<h2>'+tr('وصلت إلى آخر بطاقة','You reached the last card')+'</h2><p>'+num(n)+tr(' نجوم من أصل ',' stars out of ')+num(deck.length)+'</p><div class="row">'+
 (!review&&kid.cfg.lv.length===1&&lv+1<levels.length?btn('advance',tr('المستوى التالي','Next level')+icon('next'),'primary'):'')+
 btn('again',icon('flip')+tr('مرّة أخرى','Repeat'))+btn('choose',icon('level')+tr('المستويات','Levels'))+'</div></div>');
}
function draw(id){
 const old=document.activeElement&&document.activeElement.id;
 top();
 ({study,browse,levels:tiles,custom,options,profiles,editor,finish})[screen]();
 const focus=$(id||old);
 if(focus&&!focus.disabled){
   try{focus.focus({preventScroll:true});}catch(e){focus.focus();}
 }
}
function go(view,focus,autoplay){
 if(screen==='study')lastFocus=document.activeElement.id||'next';
 stop();screen=view;variant=Math.floor(Math.random()*3);
 draw(focus);window.scrollTo(0,0);
 if($(focus)&&$(focus).getBoundingClientRect().bottom>innerHeight&&view!=='study')$(focus).scrollIntoView({block:'nearest'});
 if(autoplay&&opt.auto&&opt.sound)speak();
}
// Keep a single media element unlocked by the remote. Drop pending clips on
// navigation so the previous letter never continues into the next exercise.
let player=null,delay=0,watch=0,context,source,objectURL;
let pending;
function silence(){
 clearTimeout(watch);
 if(pending){pending.abort();pending=null;}
 if(source){source.onended=null;try{source.stop();}catch(e){}try{source.disconnect();}catch(e){}source=null;}
 if(player){player.onplaying=player.onended=player.onerror=null;player.pause();}
 if(objectURL){URL.revokeObjectURL(objectURL);objectURL=null;}
}
function stop(){
 voiceSequence++;
 clearTimeout(delay);
 silence();
 try{if(window.speechSynthesis)window.speechSynthesis.cancel();}catch(e){}
}
function hearName(){
 const l=baseLetter(deck[kid.at]);
 if(l&&opt.sound)speak(Learn.names[letters.indexOf(l)]);
}
function speak(words){
 if(!opt.sound)return;
 stop();
 const token=voiceSequence,c=deck[kid.at];
 const text=words||(c.short&&opt.long==='both'?c.short+'، '+c.say:c.say);
 // Several rule explanations contain commas. Prefer full recordings.
 const clips=window.ReadClips||{},edge=window.ReadEdge||{};
 const queue=clips[text]||edge[text]?[text]:text.split('، ');
 function noVoice(){
   if(token!==voiceSequence)return;
   const l=baseLetter(c);
   floatNotice(l?tr('تعذّر تشغيل هذا النص. اضغط 5 لسماع اسم الحرف.','This reading is unavailable. Press 5 for the letter name.'):
     tr('تَعَذَّرَ تَشْغِيلُ الصَّوْتِ. تَحَقَّقْ مِنَ الِاتِّصَالِ وَحَاوِلْ مَرَّةً أُخْرَى.','Couldn’t play the recording. Check the connection and try again.'));
 }
 function device(remaining){
   if(token!==voiceSequence)return;
   const engine=window.speechSynthesis;
   if(!engine||!window.SpeechSynthesisUtterance)return noVoice();
   try{
     const voices=engine.getVoices(),voice=voices.find(v=>/^ar\b/i.test(v.lang)&&/Omar/i.test(v.name))||voices.find(v=>/^ar[-_]LY/i.test(v.lang))||voices.find(v=>/^ar\b/i.test(v.lang));
     if(voices.length&&!voice)return noVoice();
     const phrase=new SpeechSynthesisUtterance(remaining);
     phrase.lang=voice?voice.lang:'ar-LY';if(voice)phrase.voice=voice;phrase.rate=opt.slow ? .62 : .9;
     phrase.onerror=noVoice;
     engine.speak(phrase);
   }catch(e){noVoice();}
 }
 let resumed;
 try{
   const AC=window.AudioContext||window.webkitAudioContext;
   if(AC&&(!context||context.state==='closed'))context=new AC();
   // Request playback while the key press is still active. Some TVs need
   // time to wake the audio output, even when the MP3 is already cached.
   if(context&&(context.state==='suspended'||context.state==='interrupted'))
     resumed=Promise.resolve(context.resume()).catch(()=>{});
 }catch(e){}
 function play(i){
   if(token!==voiceSequence)return;
   const word=queue[i],embedded=clips[word];
   const file=edge[word]?'audio/edge/'+edge[word]+'.mp3?v='+READ_VERSION:'';
   if(!file&&!embedded)return device(queue.slice(i).join('، '));
   // Keep the native player as the usual path. Decode the same MP3 bytes
   // if the TV rejects data URLs or never reports a media error.
   const routes=['media','buffer','blob'];
   let bytes;
   function readBytes(){
     if(bytes)return Promise.resolve(bytes);
     if(embedded){
       const raw=atob(embedded);
       const data=new Uint8Array(raw.length);
       for(let j=0;j<raw.length;j++)data[j]=raw.charCodeAt(j);
       return Promise.resolve(data.buffer);
     }
     if(window.AbortController)pending=new AbortController();
     return fetch(file,pending?{signal:pending.signal}:{}).then(r=>{
       if(!r.ok)throw Error('Reading unavailable');
       return r.arrayBuffer();
     });
   }
   let attempt=0;
   function active(n){return n===attempt&&token===voiceSequence;}
   function done(n){
     if(!active(n))return;
     attempt++;
     silence();
     if(i+1<queue.length)delay=setTimeout(()=>play(i+1),250);
   }
   function tryNext(){
     if(token!==voiceSequence)return;
     silence();
     const n=++attempt,route=routes[n-1];
     function fail(){if(active(n))tryNext();}
     function started(){
       if(!active(n))return;
       clearTimeout(watch);
     }
     function media(url){
       if(!active(n))return;
       if(!player){
         player=window.Audio?new Audio():document.createElement('audio');
         player.setAttribute('playsinline','');
         document.body.appendChild(player);
       }
       player.onerror=fail;
       player.onplaying=()=>{
         started();
         // Keep checking through longer readings, including stalls after
         // the first frame. Never replay a clip whose ended event was lost.
         let last=player.currentTime;
         function progress(){
           if(!active(n))return;
           if(player.ended)return done(n);
           if(player.currentTime<=last+.01)return fail();
           last=player.currentTime;
           watch=setTimeout(progress,1600);
         }
         if(active(n))watch=setTimeout(progress,1600);
       };
       player.onended=()=>done(n);
       player.src=url;
       player.muted=false;
       try{player.playbackRate=opt.slow ? .77 : 1;}catch(e){}
       const result=player.play();
       if(result&&result.catch)result.catch(fail);
     }
     try{
       if(!route)return device(queue.slice(i).join('، '));
       watch=setTimeout(fail,route==='media'?(file?3200:1600):4200);
       if(route==='media')return media(file||'data:audio/mpeg;base64,'+embedded);
       if(route==='buffer'&&(!context||context.state==='closed'))return fail();
       if(route==='blob'&&(!window.Blob||!window.URL||!URL.createObjectURL||!URL.revokeObjectURL))return fail();
       const data=readBytes();
       const ready=route==='buffer'&&resumed?Promise.all([data,resumed]).then(pair=>pair[0]):data;
       ready.then(raw=>{
         if(!active(n))return;
         pending=null;
         bytes=raw;
         if(route==='blob'){
           objectURL=URL.createObjectURL(new Blob([bytes],{type:'audio/mpeg'}));
           return media(objectURL);
         }
         if(context.state==='suspended'||context.state==='interrupted')return fail();
         context.decodeAudioData(bytes.slice(0),buffer=>{
           if(!active(n))return;
           try{
             source=context.createBufferSource();
             source.buffer=buffer;
             source.playbackRate.value=opt.slow ? .77 : 1;
             source.connect(context.destination);
             source.onended=()=>done(n);
             const start=context.currentTime, duration=buffer.duration/source.playbackRate.value;
             source.start(0);started();
             watch=setTimeout(()=>{
               if(!active(n))return;
               if(context.currentTime-start+.05<duration)fail();
               else done(n);
             },duration*1000+1600);
           }catch(e){fail();}
         },fail);
       }).catch(fail);
     }catch(e){fail();}
   }
   tryNext();
 }
 play(0);
}
function move(step){
 if(kid.at+step>=deck.length){
   if(!review&&kid.cfg.lv.length===1){
     const lv=kid.cfg.lv[0],entire=choose({...baseCfg(lv),allForms:kid.cfg.allForms});
     if(entire.every(c=>kid.seen[c.id]))kid.done[lv]=1;
   }
   save();return go('finish','again');
 }
 kid.at=Math.max(0,kid.at+step);back=false;go('study','card',true);
}
let usual=0;
function leaveReview(){if(review){kid.at=usual;loadKid();}}
function close(){
 if(screen==='custom')return go('levels','custom');
 if(screen==='editor')return go('profiles','add');
 if(screen==='study'){
  if(back){stop();back=false;return draw('card');}
  if(review){leaveReview();return go('levels','saved');}
  return go('levels','lv-'+deck[kid.at].lv);
 }
 go('study',lastFocus||'next');
}
function click(action){
 const [k,a,b]=action.split('-'),c=deck[kid.at];
 if(k==='lang'){stop();const draftName=$('name')&&$('name').value;saved.lang=tr('en','ar');save();draw('lang');if($('name'))$('name').value=draftName;return;}
 if(k==='close')return close();
 if(k==='browse'){sheetIndex=Math.floor(kid.at/12);return go('browse','jump-'+kid.at);}
 if(k==='later'||k==='earlier'){sheetIndex+=k==='later'?1:-1;return go('browse','jump-'+sheetIndex*12);}
 if(k==='jump'){kid.at=+a;back=false;return go('study','card',true);}
 if(['profiles','levels','options','choose','pick'].includes(k)){
   const view=k==='choose'||k==='pick'?'levels':k;
   return go(view,view==='levels'?'lv-'+c.lv:'close');
 }
 if(k==='lv'||k==='advance'){const lv=k==='advance'?kid.cfg.lv[0]+1:+a;leaveReview();return start(cfgFor(lv),true);}
 if(k==='custom'){draft=JSON.parse(JSON.stringify(kid.cfg));return go('custom','apply');}
 if(k==='random'){const cfg={...kid.cfg,shuffle:true};leaveReview();return start(cfg);}
 if(k==='apply'){leaveReview();opt.forms=draft.allForms?'together':'each';return start(draft);}
 if(k==='saved'){
   if(!review)usual=kid.at;
   const list=Object.keys(kid.review).map(id=>byId[id]).filter(Boolean);
   if(list.length){deck=list;review=true;kid.at=0;back=false;return go('study','card',true);}
 }
 if(k==='again'){if(review){leaveReview();if(!progress(kid.review))return go('levels','custom');return click('saved');}kid.at=0;back=false;return go('study','card',true);}
 if(k==='f'){
   let val=a==='ls'?letters[+b]:+b,list=draft[a];
   if(list.includes(val))list.splice(list.indexOf(val),1);else list.push(val);
   if(a==='pos')draft.allForms=false;
 }
 if(k==='any')draft[a]=[];
 if(k==='every')draft.lv=draft.lv.length===levels.length?[]:levels.map((_,i)=>i);
 if(k==='reset')draft={...cfgFor(0),lv:levels.map((_,i)=>i)};
 if(k==='mix')draft.shuffle=!draft.shuffle;
 if(k==='together'){draft.allForms=!draft.allForms;draft.pos=[];}
 if(k==='toggle'){opt[a]=!opt[a];if(a==='sound'&&!opt.sound)stop();}
 if(k==='opt'){
   opt[a]=b;
   if(a==='forms'){leaveReview();const old=deck[kid.at];kid.cfg.allForms=b==='together';kid.cfg.pos=[];kid.order=[];loadKid();
   kid.at=Math.max(0,deck.findIndex(x=>x.id===old.id||(x.lv===old.lv&&x.l===old.l&&x.v===old.v&&x.lead===old.lead)));}
 }
 if(k==='guide')return speak(window.ReadGuides[c.lv]);
 if(k==='test')return speak('بَ، بِ، بُ');
 if(k==='letter')return hearName();
 if(k==='who'){leaveReview();saved.who=+a;kid=saved.kids[saved.who];loadKid();return go('study','card');}
 if(k==='edit'||k==='add'){edit=k==='add'?-1:+a;return go('editor','name');}
 if(k==='save'){
   const name=$('name').value.trim();
   if(edit<0){saved.kids.push(child(name));return click('who-'+(saved.kids.length-1));}
   saved.kids[edit].name=name;save();return go('profiles','who-'+edit);
 }
 if(k==='star'||k==='review'){
   const table=k==='star'?kid.stars:kid.review,other=k==='star'?kid.review:kid.stars;
   if(table[c.id])delete table[c.id];else{table[c.id]=1;delete other[c.id];}
 }
 if(k==='prev'||k==='next')return move(k==='next'?1:-1);
 if(k==='card'){
   if(c.lv===0)return opt.sound?speak():move(1);
   return click('flip');
 }
 if(k==='speak')return speak(back&&opt.example?(groupWords(c)?c.forms.map(f=>f.ex[0]).join('، '):c.ex&&c.ex[0]):undefined);
 if((k==='flip'||k==='hint')&&c.lv===0)return;
 if(k==='hint'&&back&&groupWords(c)&&opt.sound)return speak(c.forms.map(f=>f.ex[0]).join('، '));
 if(k==='hint'&&back&&c.ex&&opt.example&&opt.sound)return speak(c.ex[0]);
 if(k==='flip'||k==='hint'){back=!back;stop();}
 save();draw(k==='hint'||k==='flip'?'card':action);
 if((k==='hint'||k==='flip')&&back&&opt.auto&&opt.sound&&opt.example&&(c.ex||groupWords(c)))click('speak');
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]');if(el&&!el.disabled)click(el.dataset.act);
});
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey)return;
 if(screen==='study'&&opt.sound&&e.target.tagName!=='INPUT'&&(e.key==='6'||e.keyCode===54||e.keyCode===102||e.code==='Digit6'||e.code==='Numpad6')){
   e.preventDefault();if(!e.repeat)click('guide');return;
 }
 if(screen==='study'&&e.target.tagName!=='INPUT'&&(e.key==='5'||e.keyCode===53||e.keyCode===101||e.code==='Digit5'||e.code==='Numpad5')){
   e.preventDefault();if(!e.repeat)hearName();return;
 }
 const key=LittleAyahRemote.keyForEvent(e);
 if(e.target.tagName==='INPUT'&&key!=='back'&&key!=='select'&&key!=='down'&&key!=='up')return;
 if(e.target.tagName==='INPUT'&&e.key==='Backspace')return;
 if(key==='back'){e.preventDefault();if(!e.repeat)close();return;}
 const colour=remoteColour(e);
 if(colour>=0&&screen==='study'){
   e.preventDefault();
   if(!e.repeat){click(['prev','next','flip','speak'][colour]);if($('card'))$('card').focus();}
   return;
 }
 if(!key)return;
 if(key==='select'){
   e.preventDefault();if(e.repeat)return;
   if(e.target.tagName==='INPUT')click('save');
   else if(e.target.closest('a,button,#card'))e.target.closest('a,button,#card').click();else if(screen==='study')click('flip');
   return;
 }
 if(!['left','right','up','down'].includes(key))return;
 e.preventDefault();
 if(screen==='study'&&key==='up'&&['star','review'].includes(document.activeElement.id))return $('card').focus();
 if(screen==='study'&&document.activeElement===$('card')){
   if(key==='up')return click('levels');
   if(key==='down')return $('star').focus();
   return move((key==='left'?1:-1)*tr(1,-1));
 }
 const nodes=Array.from(document.querySelectorAll('button:not(:disabled),a,input,#card')).filter(x=>x.offsetWidth>0);
 const current=nodes.indexOf(document.activeElement);
 if(current<0){($('next')||$('close')||nodes[0]).focus();return;}
 const rects=nodes.map(x=>x.getBoundingClientRect());
 const next=LittleAyahRemote.findNext(rects[current],rects,key);
 if(next>=0){nodes[next].focus();nodes[next].scrollIntoView({block:'nearest'});}
});
let touch;
main.addEventListener('touchstart',e=>{touch=e.touches[0];},{passive:true});
main.addEventListener('touchend',e=>{
 if(!touch||screen!=='study')return;
 const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
 if(Math.abs(dx)>65&&Math.abs(dx)>2*Math.abs(dy))move((dx>0?1:-1)*tr(1,-1));touch=null;
},{passive:true});
window.addEventListener('pagehide',stop);
loadKid();draw('card');
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{});
})();
