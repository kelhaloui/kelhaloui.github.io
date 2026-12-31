(function(){
'use strict';
var $=function(id){return document.getElementById(id)}, ui=$('ui'),land=$('land');
var key='wonder-island.family.v1',data={profiles:[],lang:'en',mute:false,last:0}, volatile=false;
try { var old=JSON.parse(localStorage.getItem(key)); if(old && Array.isArray(old.profiles)) data=old; }catch(e){volatile=true}
var p=null,index=-1,view='title',from='title',over='',hot={},actions=[],tick=0,timer,tts=window.voice||{stop:function(){},say:function(l,a,f,d){a.forEach(function(v,i){if(f)f(v,i)});if(d)d()}},digit='',hint=false,selectedAge=3,joining=-1,coopStep=0,coopRight=false,lang=data.lang;

// The visual stage is reconstructed from completed challenges, including old saves.
var journeyTimer, lastLeg,revisiting=false;
function atlas(id){
 return '<i class="winged w'+id+'" style="background-position:'+(id%3*50)+'% '+(id<3?0:100)+'%"></i>'
}
function rainbow(){return '<i class="rainbow"></i>'}
function crown(){return '<svg class="crown" viewBox="0 0 100 74"><path fill="#ffb213" stroke="#a8570e" stroke-width="3" stroke-linejoin="round" d="M16 62L5 14 32 32 50 6 68 32 95 14 84 62Z"/><path fill="#fff580" d="M17 46L11 23 33 40 50 16 67 40 89 23 83 46Z"/><path stroke="#ffe87c" stroke-width="9" stroke-linecap="round" d="M18 60Q50 53 82 60"/><path fill="#04cfd7" stroke="#fff6b9" stroke-width="3" d="M50 25l10 12-10 13-10-13Z"/><g fill="#ffdd33" stroke="#fff396" stroke-width="2"><circle cx="7" cy="14" r="5"/><circle cx="50" cy="7" r="6"/><circle cx="93" cy="14" r="5"/></g></svg>'}
function badgeStar(){return '<i class="badgeStar">'+item('star')+'</i>'}
function avatar(a,mode){
 if(!Trail.known(a))return a.young?art('egg'+a.pet,mode||'questEgg'):'<div class="sos"><i></i><strong>SOS</strong></div>';
 var n=a.n,stage=Trail.stage(n),grown=stage>=4;
 return '<div class="buddy stage'+stage+' age'+Math.min(n,6)+' animal'+a.pet+'"><div class="figure">'+
  (stage>=6?rainbow():'')+(grown?atlas(a.pet):stage===3?'<i class="standing" style="background-position:33.33333% '+a.pet*25+'%"></i>':art(pets[a.pet]))+
  (stage===2||stage===3?badgeStar():'')+(stage>=5?crown():'')+
  (stage>=3?'<i class="glint"></i><i class="glint two"></i>':'')+'</div></div>'
}
function growth(a){
 var st=Trail.stage(a.n),goal=Trail.stops[st],from=Trail.stops[st-1]||0;
 var forms=[T('Baby','Bébé','صَغِيرٌ'),T('Star','Étoile','نَجْمَةٌ'),T('Explorer','Explorateur','مُسْتَكْشِفٌ'),T('Wings','Ailes','أَجْنِحَةٌ'),T('Crown','Couronne','تَاجٌ'),T('Rainbow','Arc-en-ciel','قَوْسُ قُزَحَ')];
 var filled=goal?Math.floor(100*(a.n-from)/(goal-from)):100;
 return '<div class="growth">'+txt(tr(petNames[a.pet]))+'<i><b style="width:'+filled+'%"></b></i>'+
 (goal?txt(forms[st])+' '+num((a.n-from)+' / '+(goal-from)):txt(forms[5])+ico('star'))+'</div>'
}
function tracks(r,spot,small){
 return '<div class="trailBar'+(small?' miniRoute':'')+'" aria-hidden="true">'+r.path.map(function(v,i){
  return '<div class="stop '+v+(i===spot?' now':i<spot?' past':'')+'">'+(i<spot?ico('tick'):i===3?(r.key==='nest'?art('egg'+p.pet,'finalEgg'):r.key==='rescue'?item('footprint'):atlas(5)):'')+'</div>'
 }).join('')+'</div>'
}
function weather(key){
 var theme=({forest:'glows',peak:'snow',garden:'petals',island:'bubbles',reef:'glows',lagoon:'bubbles',bridge:'petals',cave:'glows',portal:'glows'})[key];
 var s='<div class="air '+theme+'" aria-hidden="true">';
 for(var i=0;i<12;i++)s+='<i style="left:'+((i*41+4)%99)+'%;animation-delay:-'+(i*1.72%6)+'s;animation-duration:'+(4+i%5*1.12)+'s"></i>';
 return s+'</div>'
}
function takeStep(to,r){
 // Commit the destination before the animation. Reloading can never award a second step.
 p.page=to;lastLeg=r;p.lastWalk=r;save();nav('journey')
}
function travelled(){
 if(view!=='journey')return;
 if(revisiting){revisiting=false;view='map';pop('album');return}
 nav(p.page)
}
function walkScene(){
 var r=lastLeg,step=r.step+1,stop=r.path[step],n=p.n,stage=Trail.stage(n);
 var milestone=n>3&&Trail.stops.indexOf(n)!==-1;
 var title=milestone?tr(Questions.labels['grow'+n]):tr(Trail.spots[stop]);
 var hatched=Trail.known(p),moves;
 if(!hatched) moves=p.young?art('egg'+p.pet,'travEgg'):'<div class="tracking">'+item('footprint')+item('footprint')+'</div>';
 else if(stage>=4)moves=avatar(p);
 else moves='<div class="walking" style="background-position-y:'+p.pet*25+'%"></div>';
 var chest=step===3&&hatched;
 if(milestone)moves+='<i class="riseStars">'+ico('star')+ico('star')+ico('star')+'</i>';
 if(n===12)moves='<div class="beforeWings"><div class="walking" style="background-position-y:'+p.pet*25+'%"></div></div>'+moves;
 if(!hatched&&step===3)title=p.young?T('The egg is moving!','L’œuf bouge !','الْبَيْضَةُ تَتَحَرَّكُ!'):T('You found the trail!','Tu as trouvé la piste !','وَجَدْتَ الْأَثَرَ!');
 return '<section class="journey through-'+stop+(milestone?' milestone':'')+'">'+
 '<div class="viewTrail '+stop+'"></div>'+weather(stop)+
 '<div class="journeyTitle">'+txt(title)+'</div>'+tracks(r,step,false)+
 '<div class="ground">'+(stage>=6?'<div class="streaks"></div>':'')+
 '<div class="traveller '+(stage>=4?'soaring':'')+' at'+n+' sizeAt'+Math.min(n,9)+'">'+moves+'</div>'+
 '<div class="pickup">'+(chest?atlas(5):item(r.icon))+'</div><div class="treasure">'+item('star')+'</div>'+
 '<div class="puffs"><i></i><i></i><i></i></div></div>'+
 btn('OK 0 back',txt(T('Skip','Passer','تَخَطَّ'))+k('OK'),travelled,'glass skipTrip')+'</section>'
}
function runWalk(){
 var skipMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 var grow=p.n>3&&Trail.stops.indexOf(p.n)!==-1,span=skipMotion?440:grow?3750:2340;
 if(!data.mute&&!skipMotion){
  if(grow)speak(['?grow'+p.n]);
  if(tts.steps)tts.steps(Trail.stage(p.n)>=4,grow)
 }
 journeyTimer=setTimeout(travelled,span)
}
function markTrip(a){
 var r=Trail.route(a);Trail.progress(a,r);return r
}
var artwork={};
function warm(name){
 if(artwork[name])return;
 var pic=artwork[name]=new Image();
 pic.onerror=function(){delete artwork[name]};pic.src='art/'+name+'.png'
}
function mapBadge(i){
 var n=(p.trips||{})[places[i]]||0;
 return n?'<span class="visited">'+ico('tick')+(n>1?num(n):'')+'</span>':''
}
function pickPlace(i){
 p.place=places[i];play('question')
}
function road(){
 var r=Trail.route(p);return '<div class="myRoad">'+tracks(r,r.step+(p.solved?1:0),true)+'</div>'
}

// Keep a partially played 1.4 question intact until it has been completed.
data.profiles.forEach(function(a){if(a&&!a.trailVersion){if(a.page==='question')a.classic=true;a.trailVersion=1}});
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch(e){volatile=true}}
function T(en,fr,ar){return lang==='fr'?fr:lang==='ar'?ar:en}
function tr(a){return lang==='ar'&&tts.arabicCaption?tts.arabicCaption(a[2]):T.apply(null,a)}
function rtl(){return lang==='ar'?'rtl':'ltr'}
function txt(s){
 if(/[\u0621-\u064a]/.test(s)){
   // Keep a numerical range in ascending visual order inside an Arabic label.
   return '<span lang="ar" dir="rtl">'+s.replace(/\d+\s*–\s*\d+/g,num)+'</span>'
 }
 return '<span dir="'+rtl()+'">'+s+'</span>'
}
function num(n){return '<bdi dir="ltr">'+n+'</bdi>'}
function art(n,c){return '<img draggable="false" class="'+(c||'')+'" src="art/'+n+'.png" alt="">'}
function item(n){return '<i class="obj">'+window.itemArt(n)+'</i>'}
function pet(id,c){return '<div class="pet '+(c||'')+'">'+art(pets[id])+'</div>'}
function toast(msg){$('toast').dir=rtl();$('toast').textContent=msg;$('toast').className='show';clearTimeout(timer);timer=setTimeout(function(){$('toast').className=''},2700)}
var paths={
 sound:'<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="M16 8q4 4 0 8M19 4q7 8 0 16"/>',
 off:'<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',
 globe:'<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/>',
 back:'<path d="M20 12H4m7-7-7 7 7 7" stroke-width="3"/>',
 home:'<path d="M2 11 12 2l10 9m-17-2v12h5v-7h4v7h5V9"/>',
 star:'<path d="m12 2 3.1 6.6 7.2.9-5.3 5.1 1.3 7.2-6.3-3.5-6.3 3.5L7 14.6 1.7 9.5l7.2-.9Z" fill="#ffdb45" stroke="#ffb41b"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16" stroke-width="3"/>',
 play:'<path d="M6 4Q6 1 9 3l12 8q2 1 0 3L9 21q-3 2-3-1Z" fill="currentColor"/>',
 plus:'<path d="M4 12h16M12 4v16" stroke-width="3"/>',
 chart:'<path d="M5 20v-6m7 6V4m7 16V9" stroke-width="4"/>',
 next:'<path d="M4 12h16m-7-7 7 7-7 7" stroke-width="3"/>',
 tick:'<path d="m3 12 6 6L21 5" stroke-width="3"/>',
 map:'<path d="m2 5 6-3 8 3 6-3v17l-6 3-8-3-6 3zm6-3v17m8-14v17"/>',
 full:'<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>',
 apps:'<path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z" fill="currentColor"/>'
};
function ico(n){return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[n]+'</svg>'}
function k(n){return '<kbd class="k'+n+'" dir="ltr">'+({'R':'','G':'','Y':'','B':''}[n]===undefined?n:'')+'</kbd>'}
function btn(keys,html,fn,cls,label){
 var id=actions.push(fn)-1;
 if(keys)String(keys).split(' ').forEach(function(a){hot[a]=fn});
 return '<button type="button" data-act="'+id+'" class="'+(cls||'pill')+'"'+(label?' aria-label="'+label+'" title="'+label+'"':'')+'>'+html+'</button>'
}
function next(label,fn){return btn('OK',txt(label)+ico('next')+k('OK'),fn,'gold')}
function row(n,label,fn,active){return btn(String(n),k(n)+txt(label)+(active?ico('tick'):''),fn,'row'+(active?' on':''))}
function backButton(fn,keys){return btn(keys||'back 0',ico('back')+txt(T('Back','Retour','رُجُوعٌ'))+k('0'),fn)}
function bar(left,right){return '<header>'+left+'<div class="spacer"></div>'+right+'</header>'}
function footer(s){return '<footer>'+s+'</footer>'}
function language(){return btn('5',ico('globe')+txt(T('English','Français','الْعَرَبِيَّةُ'))+k(5),function(){pop('language')})}
function sound(){return btn('9',ico(data.mute?'off':'sound'),mute,'pill round',T('Sound · 9','Son · 9','الصَّوْتُ · 9'))}
function full(){return btn('4',ico('full'),function(){try{var elem=document.documentElement;var pr=document.fullscreenElement?document.exitFullscreen():elem.requestFullscreen?elem.requestFullscreen():elem.webkitRequestFullscreen();if(pr&&pr.catch)pr.catch(function(){})}catch(e){}},'pill round',T('Full screen · 4','Plein écran · 4','مِلْءُ الشَّاشَةِ · 4'))}
function mute(){data.mute=!data.mute;save();render()}
function speak(a,on,done){if(!data.mute)tts.say(lang,a,on,done);else if(done)done()}
function stop(){tick++;clearTimeout(journeyTimer);clearTimeout(guideTimer);tts.stop();$('toast').className=''}
function pop(n){over=n;render()}
function nav(n){view=n;over='';digit='';hint=false;render()}
function play(page){p.page=page;save();nav(page)}
function home(){p=null;index=-1;nav('title')}
function profiles(){p=null;index=-1;nav('profiles')}
function options(){pop('options')}
function choose(i){index=i;p=data.profiles[i];data.last=i;save();if(!p){selectedAge=3;nav('age')}else nav('recap')}
function start(age){
 var young=age<=4;
 p={trailVersion:1,age:age,young:young,level:[1,2,4,5][age-3],round:0,solo:!young,streak:0,rank:0,stats:{},n:0,seed:Math.floor(Math.random()*999999),pet:young?0:Math.floor(Math.random()*5),page:young?'eggs':'opening',place:young?'nest':'rescue',found:[],inbox:[],decor:[],house:0,route:young?[0,2,3,4,1]:[1,3,4,2,0],book:0,line:0,storyDone:0,turn:0,history:[],solved:false,tried:0,clue:-1};
 data.profiles[index]=p;play(p.page)
}
function title(){
 var startGame=function(){if(!data.profiles.length)choose(0);else profiles()};
 var first=T('Play','Jouer','اِلْعَبْ'),tag=T('Little explorers, big discoveries','Petits explorateurs, grandes découvertes','مُسْتَكْشِفُونَ صِغَارٌ، اِكْتِشَافَاتٌ كَبِيرَةٌ');
 return bar(language(),sound()+full())+
 '<div class="logo"><h1 aria-label="Wonder Island"><span>Wonder</span><span>Island</span></h1><div class="tag">'+txt(tag)+'</div>'+
 btn('OK 1 G',ico('play')+txt(first)+k('OK'),startGame,'gold play')+'</div>'+
 '<div class="cast">'+pet(3,'smallbird')+pet(0,'hero')+pet(4,'kitten')+'</div>'+
 '<div class="shines">'+ico('star')+ico('star')+ico('star')+'</div>'+
 footer(btn('0 back',ico('apps')+txt(T('My apps','Mes applis','تَطْبِيقَاتِي'))+k(0),function(){location.href='../'},'glass')+'<div class="spacer"></div>'+btn('8',ico('chart')+txt(T('Parents','Parents','لِلْأَهْلِ'))+k(8),function(){pop('parents')},'glass'))+
 '<div class="version">v1.5.0</div>'
}
function frame(heading,middle,bottom){return '<section class="center"><h2>'+txt(heading)+'</h2>'+middle+(bottom||'')+'</section>'}
function cards(title,fn,coop){
 var s='',list=data.profiles, numCards=Math.min(list.length+(coop?0:1),4);
 for(var i=0;i<numCards;i++)(function(i){
 var a=list[i],newOne=!a;
 if(coop&&index===i)return;
 var value=newOne?T('New island','Nouvelle île','جَزِيرَةٌ جَدِيدَةٌ'):T('Island ','Île ','جَزِيرَةٌ ')+num(i+1);
 s+=btn(''+(i+1),k(i+1)+(newOne?ico('plus'):'<div class="profileBuddy">'+avatar(a)+'</div>')+'<strong>'+txt(value)+'</strong>'+(newOne?'':'<small>'+txt(T('Age ','Âge ','الْعُمُرُ ')+num(a.age)+' · '+level(a))+'</small>'),function(){fn(i)},'card'+(newOne?' empty':''))
 })(i);
 if(!coop)hot.OK=function(){fn(Math.min(data.last,list.length))};
 return frame(title,'<div class="cards">'+s+'</div>')
}
function level(a){return T('Level ','Niveau ','الْمُسْتَوَى ')+num(a.level)}
function profileScreen(){
 return bar(backButton(home),language()+sound())+cards(T('Choose your island','Choisis ton île','اِخْتَرْ جَزِيرَتَكَ'),choose,false)
}
function ages(){
 return bar(backButton(data.profiles.length?profiles:home),sound())+frame(T('How old are you?','Quel âge as-tu ?','كَمْ عُمُرُكَ؟'),'<div class="cards ages">'+[3,4,5,6].map(function(n,i){return btn(n+' '+['R','G','Y','B'][i],k(['R','G','Y','B'][i])+'<b>'+n+'</b>'+txt(n<5?T('Play together','Ensemble','نَلْعَبُ مَعًا'):T('Solo play','En solo','أَلْعَبُ وَحْدِي')),function(){start(n)},'card')}).join('')+'</div><p class="sub">'+txt(T('Press your age on the remote. You can switch play modes anytime.','Tape ton âge sur la télécommande. Tu peux changer de mode à tout moment.','اِضْغَطْ رَقْمَ عُمُرِكَ عَلَى جِهَازِ التَّحَكُّمِ. يُمْكِنُكَ تَغْيِيرُ طَرِيقَةِ اللَّعِبِ لَاحِقًا.'))+'</p>')
}
function eggs(){
 return bar(backButton(profiles),sound())+frame(T('Pick a mystery egg','Choisis un œuf mystère','اِخْتَرْ بَيْضَةً غَامِضَةً'),'<div class="eggs">'+pets.map(function(a,i){return btn(String(i+1),art('egg'+i)+k(i+1),function(){p.pet=i;play('opening')},'eggChoice')}).join('')+'</div><p class="sub">'+txt(T('Which little friend is hiding inside?','Quel petit ami se cache dedans ?','أَيُّ صَدِيقٍ صَغِيرٍ يَخْتَبِئُ فِي الدَّاخِلِ؟'))+'</p>')
}

function menuBtn(keys){return btn(keys||'0 back',ico('menu')+txt(T('Menu','Menu','الْقَائِمَةُ'))+(keys?k('Y'):k(0)),options)}
function stepOut(){play(p.n>=6?'map':'question')}
function roundTitle(){return p.page==='tale'&&p.shownBook!==undefined?tr(tales[p.shownBook][0]):!Trail.known(p)?(p.young?T('The mystery egg','L’œuf mystère','الْبَيْضَةُ الْغَامِضَةُ'):T('The island rescue','Au secours !','مُهِمَّةُ الْإِنْقَاذِ')):p.n<6?T('A new friend','Un nouvel ami','صَدِيقٌ جَدِيدٌ'):tr(tales[p.route[p.book%5]][0])}
function recap(){
 var msg=p.n===0?T('A new adventure is waiting!','Une aventure t’attend !','مُغَامَرَةٌ جَدِيدَةٌ بِانْتِظَارِكَ!'):p.last?tr(p.last):tr(skills[p.level-1]);
 var gift=p.inbox.length?'<div class="gift">'+p.inbox.map(function(i){return item(i)}).join('')+txt(T('A gift for you!','Un cadeau pour toi !','هَدِيَّةٌ لَكَ!'))+'</div>':'';
 return bar(backButton(profiles),language()+sound())+story(roundTitle(),msg,next(T('Continue','Continuer','نُكْمِلُ'),function(){p.inbox=[];play(p.page)}),avatar(p,'bigEgg'),gift)
}
function story(h,m,ctl,ill,more){
 return '<section class="story"><div class="illustration">'+ill+'</div><div class="paper"><h2>'+txt(h)+'</h2><p>'+txt(m)+'</p>'+(more||'')+ctl+'</div></section>'
}
function sceneCard(){
 var n=p.n,h=roundTitle(),msg,image,button=T('Next','Suite','التَّالِي'),fn=function(){play('question')},extra='';
 if(view==='opening'){
 msg=p.young?T('Can we make a cosy nest? Three little games will help this egg hatch.','Préparons un nid douillet. Trois petits jeux aideront cet œuf à éclore.','لِنَبْنِ عُشًّا دَافِئًا. سَتُسَاعِدُنَا ثَلَاثُ أَلْعَابٍ عَلَى فَقْسِ الْبَيْضَةِ.'):T('A little flag is waving across the water. Let’s build a bridge to reach our friend!','Un drapeau bouge sur l’autre rive. Construisons un pont pour sauver notre ami !','عَلَمٌ صَغِيرٌ يُلَوِّحُ لَنَا مِنْ بَعِيدٍ. لِنَبْنِ جِسْرًا لِنُنْقِذَ صَدِيقَنَا!');
 image=p.young?art('egg'+p.pet,'bigEgg'):'<div class="sos"><i></i><strong>SOS</strong></div>';
 button=T('Let’s go','Allons-y','هَيَّا بِنَا')
 }else if(view==='clue'){
 h=T('Clue ','Indice ','الدَّلِيلُ ')+num(n)+' / 3';msg=tr(p.last);
 image=p.young?'<div class="eggReveal">'+item(n===3?'star':n===2?'footprint':'leaf')+art('egg'+p.pet,'bigEgg')+'</div>':item(['','plank','footprint','star'][n]);
 if(n===3){fn=function(){p.found=[p.pet];p.last=p.young?['Your egg hatched!','Ton œuf a éclos !','فَقَسَتِ الْبَيْضَةُ!']:['You saved a little friend!','Tu as sauvé un petit ami !','أَنْقَذْتَ صَدِيقًا صَغِيرًا!'];play('baby')};button=p.young?T('Hatch','Éclore','اِفْقِسِ الْبَيْضَةَ'):T('Find out','Découvrir','لِنَكْتَشِفْ')}
 }else if(view==='baby'||view==='grow'){
 h=tr(petNames[p.pet]);msg=tr(p.last);image=avatar(p);extra=growth(p);
 if(n===6){button=T('Open map','Voir la carte','الْخَرِيطَةُ');fn=function(){play('map')}}
 }else if(view==='tale'){
 var book=tales[p.shownBook],end=p.shownLine===book.length-1;
 h=tr(book[0]);msg=tr(p.last);image=avatar(p)+(end&&endings[p.shownBook]!==p.pet?'<div class="visitor">'+art(pets[endings[p.shownBook]])+'</div>':'<div class="treasureToken">'+item(['star','shell','crystal','footprint','fish'][p.shownBook])+'</div>');
 extra='<div class="dots">'+book.slice(1).map(function(_,i){return '<b class="'+(i<p.shownLine?'lit':'')+'"></b>'}).join('')+'</div>';
 button=T('Explore','Explorer','اِسْتَكْشِفْ');fn=function(){play('map')};
 if(p.house<Math.floor(p.n/3))extra+=btn('8',atlas(5)+txt(T('Decorate','Décorer','زَيِّنْ بَيْتَكَ'))+k(8),function(){pop('house')},'giftEarned')
 }
 return weather(scene())+bar(menuBtn(),sound())+story(h,msg,next(button,fn),image,extra)
}
function unlock(){return Math.min(6,3+Math.floor((p.n-6)/3))}
function mapScreen(){
 var outer=bar(menuBtn(),btn('7',ico('star')+num(p.n)+' · '+txt(T('Album','Album','الْأَلْبُومُ'))+k(7),function(){pop('album')}));
 var suggested=Trail.propose(p,places,unlock());
 var s=names.map(function(a,i){
 if(i>=unlock())return '<div class="cloud c'+i+'"><div></div></div>';
 return btn((i+1)+(i<3?' '+['R','G','Y'][i]:''),k(i+1)+txt(tr(a))+mapBadge(i),function(){pickPlace(i)},'pin c'+i+(i===suggested?' suggested':''))
 }).join('');
 return outer+'<div class="mapheading">'+txt(T('Where next?','Où allons-nous ?','إِلَى أَيْنَ؟'))+'</div>'+s+
 '<div class="mapBuddy c'+suggested+'">'+avatar(p)+'</div>'+
 footer(btn('8',ico('home')+txt(T('Treehouse','Cabane','بَيْتُ الشَّجَرَةِ'))+k(8),function(){pop('house')})+'<div class="spacer"></div>'+btn('OK',txt(T('Explore','Explorer','اِسْتَكْشِفْ'))+ico('next')+txt(tr(names[suggested]))+k('OK'),function(){pickPlace(suggested)},'gold goTrip')+'<div class="spacer"></div>'+btn('9 B',ico('plus')+txt(T('Family','Famille','الْعَائِلَةُ'))+k(9),function(){pop('family')}))
}
function scene(){
 if(!p)return 'island';
 if(view==='map')return 'map';
 if(view==='eggs'||view==='age'||view==='recap')return 'island';
 if(view==='journey')return lastLeg.path[lastLeg.step];
 if(view==='coop')return p.teamRounds?['island','forest','garden','peak','cave','lagoon'][(p.teamRounds-1)%6]:'garden';
 if((view==='clue'||view==='tale'||view==='grow'||view==='baby')&&p.arrival)return p.arrival;
 var r=Trail.route(p);return r.path[r.step]
}
function puzzle(){
 if(view==='coop'){
   var matchNo=p.teamRounds||0;
   if(matchNo){
    var idx=(matchNo-1)%6,place=['bay','forest','garden','peak','cave','reef'][idx],salt=p.seed+matchNo*59;
    var task=Variety.make(coopStep?5:1,coopStep?[2,1,5,6,3,9][idx]:[1,2,4,7,0,5][idx],place,lang,salt);
    task.team=true;return task
   }
   var pair=Maths.make(coopStep?5:1,coopStep?0:2,coopStep?'rescue':'garden',lang,p.seed);pair.icon='berry';if(coopStep){pair.prompt=T('Three berries and two more. How many in all?','Trois baies et deux de plus. Combien en tout ?','ثَلَاثُ حَبَّاتِ تُوتٍ وَحَبَّتَانِ إِضَافِيَّتَانِ. كَمِ الْمَجْمُوعُ؟');pair.tokens=[3,'plus',2,'equals']}else{pair.tokens=['count']}return pair}
 var q=(p.classic?Maths:Variety).make(p.level,p.n<3?p.n:p.round,p.n>=3&&p.n<6?'garden':p.place,lang,p.seed+p.n*3571);if(p.n>=3&&p.n<6&&q.kind==='count')q.icon='berry';return later(q)
}
// Keep one short queue per child. Revisit with different choices after
// two intervening tasks, without replacing any of the opening scenes.
var team={tried:0},guideTimer=0;
function learner(){return view==='coop'?team:p}
function isReview(){
 return p.n>=3&&p.reviews&&p.reviews.length&&p.reviews[0].due<=p.n&&p.reviews[0].level===p.level
}
function saveReview(q,manual){
 var queue=p.reviews||(p.reviews=[]),review=!!q.review;
 if(review)queue.shift();
 if(!manual&&Coach.operation(q)&&(p.tried||p.help||p.modelled)&&queue.length<3){
   var sample=review?q.origin:{level:p.level,turn:p.n<3?p.n:p.round,place:p.n<3?'rescue':p.n<6?'garden':p.place,seed:p.seed+p.n*3571};
   if(!queue.some(function(r){return r.fact===q.display}))queue.push({due:p.n+3,level:p.level,origin:sample,fact:q.display})
 }
}
function later(q){
 if(!isReview())return q;
 var o=p.reviews[0].origin,again=Variety.make(o.level,o.turn,o.place,lang,o.seed);
 if(again.display!==p.reviews[0].fact)again=Maths.make(o.level,o.turn,o.place,lang,o.seed);
 again.review=true;again.origin=o;
 if(o.place!=='rescue')again.icon=q.icon;
 again.choices.push(again.choices.shift());return again
}
function showHelp(){
 var s=learner(),q=puzzle();
 if(!Coach.operation(q)||s.solved||view==='coop'&&coopRight)return;
 if(!p.solo&&view!=='coop'&&s.help===1){guess(q.answer);return}
 s.help=Math.min(2,(s.help||0)+1);
 if(s===p){p.typed=digit='';save()}
 render()
}
function myTurn(){
 var s=learner();
 s.help=0;s.modelled=true;
 if(s===p){digit=p.typed='';save()}
 render()
}
function promptFor(q){
 return Coach.text(Coach.strategy(q),lang,q)
}
function words(k){return Coach.words[k][lang==='en'?0:lang==='fr'?1:2]}
function successKey(q){
 var s=learner();
 return Coach.cheer(q,{tried:s.tried,manual:s.manual===undefined?view!=='coop'&&!p.solo:s.manual,given:!!s.modelled||s.help===2})
}
function problem(q,solved){
 var s=learner(),phase=solved?2:s.help||0;
 var equation='<div class="eq" dir="ltr">'+q.display.split(' ').map(function(x){
  return x==='?'?'<b class="unknown">'+(phase===2?q.answer:'?')+'</b>':/^\d+$|^[¼½]$/.test(x)?'<strong>'+x+'</strong>':'<i>'+x+'</i>'
 }).join('')+'</div>';
 if(!phase)return '<div class="firstTry">'+equation+'<p>'+txt(Coach.text(q.review?'review':q.kind==='add'||q.kind==='sub'?'fingers':'think',lang))+'</p></div>';
 var a=q.a,b=q.b,c=q.icon,m='',kind=q.kind,steps=Coach.steps(q),plus=q.op==='+',g,i;
 if(kind==='add'||kind==='sub'||kind==='missing'){
  var change=kind==='missing'?q.answer:b,remain=plus?a:a-change;
  function tokens(n,cls){
   var h='';for(var j=0;j<n;j++){
    var step=kind==='missing'?j:j+1;
    h+='<div class="piece '+cls+'" data-hop="'+(cls==='start'?(kind==='missing'?-1:0):step)+'" style="--at:'+(cls==='start'?0:.95+j*.55)+'s">'+item(c)+'</div>'
   }return h
  }
  m='<div class="pieces '+((remain+change)>10?'many':'')+'">'+tokens(remain,'start')+tokens(change,plus?'join':'cross')+'</div>'
 }else if(kind==='tens'){
  for(i=0;i<a;i++)m+='<div class="rod" data-hop="0">'+new Array(11).join('<i></i>')+'</div>';
  m+='<div class="singles" data-hop="1">'+new Array(b+1).join('<i></i>')+'</div>'
 }else{
  var times=kind==='multiply',groups=times?a:b,each=times?b:a/b;
  for(g=0;g<groups;g++){
   m+='<div class="basket '+(!times&&!g?'focusPack':'')+'" '+(times?'data-hop="'+g+'"':'')+'>';
   for(i=0;i<each;i++)m+='<div class="piece deal" '+(!times&&!g?'data-hop="'+i+'"':'')+' style="--at:'+(.12+(times?g*.65:(i*groups+g)*.14))+'s">'+item(c)+'</div>';
   m+='</div>'
  }
 }
 var path='';
 if(phase===2)path='<div class="steps" dir="ltr">'+steps.map(function(v,i){return (i?'<i>›</i>':'')+'<b data-hop="'+i+'">'+v+'</b>'}).join('')+'</div>';
 return '<div class="worked '+(phase===2?'complete ':'guiding ')+'op-'+kind+'">'+equation+'<div class="model" dir="ltr">'+m+'</div>'+path+'</div>'
}
function lightStep(i){
 var parts=ui.querySelectorAll('[data-hop]'),track=ui.querySelectorAll('.steps b'),unknown=ui.querySelector('.worked.complete .unknown');
 if(unknown&&track.length&&!$('result'))unknown.textContent=i<track.length-1?'?':track[track.length-1].textContent;
 for(var j=0;j<parts.length;j++){
   var el=parts[j],n=+el.getAttribute('data-hop');
   el.classList.toggle('mark',n===i);
   el.classList.toggle('pending',n>i)
 }
}
function explain(q,solved,repeat){
 var s=learner(),steps=Coach.steps(q),full=solved||s.help===2,run=tick;
 clearTimeout(guideTimer);
 if(!full){
   var clue=q.kind==='missing'?['?gap',q.a,'?to',q.b,'@try']:[Coach.explain(q),'@try'];
   if(!data.mute)speak(repeat?spokenQuestion(q).concat(clue):clue);
   return
 }
 // First-try success needs only a short confirmation. Replay the
 // working with the numbered track when support was requested.
 var demo=repeat||!solved||s.manual||s.help||s.tried||s.modelled;
 var pre=solved?'@'+successKey(q):Coach.explain(q);
 if(!demo){
   if(!data.mute)speak([pre,q.answer]);return
 }
 lightStep(-1);
 if(data.mute){
   var at=0;
   function step(){if(tick!==run)return;lightStep(at++);if(at<steps.length)guideTimer=setTimeout(step,630)}
   step();return
 }
 speak([pre].concat(steps,solved?[]:['@try']),function(v,i){if(i&&i<=steps.length)lightStep(i-1)},function(){if(run===tick)lightStep(steps.length-1)})
}

function status(){
 var n=p.level;
 return p.stats[n]||(p.stats[n]={count:0,together:0,first:0,help:0})
}
function advance(){
 var route=markTrip(p);
 p.arrival=route.path[route.step+1];
 var s=status(),manual=p.manual===undefined?!p.solo:p.manual,first=p.tried===0&&!p.help&&!p.modelled,previous=p.level;
 saveReview(puzzle(),manual);delete p.classic;
 s.count++;if(manual)s.together++;else if(first)s.first++;else s.help++;
 p.streak=manual?p.streak:first?p.streak+1:0;
 if(manual||p.tried<=1)p.round++;
 if(!manual){p.struggles=p.tried>1?(p.struggles||0)+1:0;if(p.struggles>=2&&p.n>=3&&p.level>1){p.level--;p.round=0;p.struggles=0}}
 if(p.round>=10){
 if(p.level<10)p.level++;
 p.round=0
 }
 if(previous!==p.level)p.reviews=[];
 delete p.manual;p.help=0;p.modelled=false;
 p.n++;p.rank=Math.max(p.rank,p.level);p.solved=false;p.tried=0;p.counted=p.match=false;p.typed='';
 if(p.n<=3){
 p.last=p.young?clues[p.n-1][p.pet]:rescueText[p.n-1];takeStep('clue',route)
 }else if(p.n<=6){
 p.last=[
 ['Your little friend can stand!','Ton ami tient debout !','صَدِيقُكَ الصَّغِيرُ يَسْتَطِيعُ الْوُقُوفَ!'],
 ['Look! Your friend is following you.','Regarde ! Ton ami te suit.','اُنْظُرْ! صَدِيقُكَ يَتْبَعُكَ.'],
 ['Your friend found a path to a secret map!','Ton ami a trouvé un chemin vers une carte secrète !','اِكْتَشَفَ صَدِيقُكَ طَرِيقًا إِلَى خَرِيطَةٍ سِرِّيَّةٍ!']
 ][p.n-4];takeStep('grow',route)
 }else{
 p.turn++;
 if(p.turn%3===0){
 p.shownBook=p.route[p.book%5];p.shownLine=++p.line;
 var series=tales[p.shownBook];
 p.last=series[p.line];p.history.push(p.last);p.history=p.history.slice(-18);
 if(p.line===series.length-1){
 var partner=endings[p.shownBook];if(p.found.indexOf(partner)<0)p.found.push(partner);
 p.book++;p.line=0
 }
 takeStep('tale',route)
 }else takeStep('question',route)
 }
}
function sizes(n){return n>12?'tiny':n>6?'mini':n>3?'mid':''}
function objects(n,icon,base,cls){
 var s=''; for(var i=0;i<n;i++)s+='<div class="unit '+(cls||'')+'" data-i="'+(i+base)+'" style="animation-delay:'+(i*.085)+'s">'+item(icon)+'</div>';return s
}
function chunks(n,icon,base,cls){var out='';for(var i=0;i<n;i+=5)out+='<div class="chunk">'+objects(Math.min(n-i,5),icon,base+i,cls)+'</div>';return out}
function draw(q,solved){
 var a=q.a,b=q.b,c=q.icon,m='',eq=q.display,total=a,style='',op=q.op;
 if(q.kind==='compare'||q.kind==='measure'){style='compare';m=[a,b].map(function(val,i){return '<div class="pair">'+objects(val,q.kind==='measure'?'block':c,0,'')+'<strong>'+val+'</strong></div>'}).join('');
 }else if(q.kind==='sequence'){
 m=q.items.map(function(x){return '<b class="seq '+(x==='?'?'gap':'')+'">'+(x==='?'&&solved?q.answer:x)+'</b>'}).join('');eq=''
 }else if(q.kind==='pattern'){
 style='shapesLine';eq='';
 m=q.items.map(function(x){return '<b class="seq '+(x==='?'?'gap':'')+'">'+(x==='?'?(solved?item(q.symbols[q.answer]):'?'):item(x))+'</b>'}).join('')
 }else if(q.kind==='shapes'||q.kind==='colours'||q.variant==='fishOnly'||q.variant==='starsOnly'){
 m=q.items.map(function(x,i){return objects(1,x,i,x===op?'target count':'other')}).join('')
 }else if(q.kind==='count'){
 m=chunks(a,c,0,'count');
 if(c==='egg'&&view==='question'&&p.young&&p.n===2){
   m='<div class="tappingEgg">'+art('egg'+p.pet)+'<div class="taps">'+[1,2,3].map(function(){return '<b class="eggTap count">'+ico('star')+'</b>'}).join('')+'</div></div>'
 }
 }
 return '<div class="diagram '+style+' '+sizes(total)+'" dir="ltr">'+m+'</div>'+(eq?'<div class="eq" dir="ltr">'+eq.replace('?','<b>'+(solved?q.answer:'?')+'</b>')+'</div>':'')
}
// Read only the prompt and the known values until the child asks for help.
function spokenQuestion(q){
 if(view==='coop'&&!q.team)return [coopStep?'?teamAdd':'?teamCount'];
 if(view!=='coop'&&!p.solo&&p.match&&q.kind==='count')return ['?point'];
 var a=q.tokens.slice(),kind=q.kind;
 if(q.variant)return q.review?['?review'].concat(a):a;
 if(kind==='fraction')a=['?'+a[0]+a[1]];
 else if(/^(add|sub|multiply|share|tens)$/.test(kind)&&a.length>1)a[a.length-1]='?'+kind;
 else if(kind==='compare')a.push(q.a,'?or',q.b);
 if(q.review)a.unshift('?review');
 return a
}
function replay(q,solved,auto){
 if(view==='question'&&p.young&&p.n===2&&!solved){
   var egg=ui.querySelector('.tappingEgg');
   if(egg){egg.classList.remove('knock');void egg.offsetWidth;egg.classList.add('knock')}
 }
 if(Coach.operation(q)&&(solved||learner().help)){
   explain(q,solved,!auto);return
 }
 if(data.mute){if(!auto)toast(T('Sound is off','Son coupé','الصَّوْتُ مُغْلَقٌ'));return}
 if(solved||view==='question'&&!p.solo&&p.counted&&!p.match&&q.kind==='count'){
   var seq=[],answered=view==='coop'?coopRight:p.solved;
   if(q.kind==='count'){
     if($('result'))$('result').textContent='1';
     for(var i=1;i<=q.answer;i++)seq.push(i);
     if(answered&&successKey(q)!=='together')seq.push('@'+successKey(q))
   }else seq=['@'+successKey(q),q.kind==='pattern'?'?shape'+q.answer:q.answer];
   speak(seq,function(x,j){
     if(typeof x!=='number')return;
     var units=ui.querySelectorAll('.count');for(var z=0;z<units.length;z++)units[z].classList.toggle('glow',z===j);
     if($('result'))$('result').textContent=String(x)
   },function(){if($('result')&&q.kind!=='pattern')$('result').textContent=String(q.answer)})
 }else{
   var ask=spokenQuestion(q);
   if(learner().tried&&!Coach.operation(q))ask.unshift(q.kind==='sequence'||q.kind==='pattern'?'?pattern':'@look');
   speak(ask)
 }
}
function guess(x){
 var q=puzzle(),s=learner(),ok=x===q.answer;
 if(view==='coop'?coopRight:p.solved)return;
 if(view==='coop')coopRight=ok;
 else{
   digit=p.typed='';p.solved=ok;
   if(ok)p.manual=!p.solo;else p.streak=0
 }
 hint=!ok;
 if(!ok){
   s.tried++;
   if(Coach.operation(q))s.help=Math.min(2,(s.help||0)+1)
 }
 if(s===p)save();render()
}
function typeMode(){return view==='question'&&p.solo&&p.streak>=6&&p.level>=3&&!p.solved&&puzzle().kind!=='pattern'}
function keypad(){
 return '<div class="keypad">'+[1,2,3,4,5,6,7,8,9,0].map(function(x){return btn(''+x,''+x,function(){digit=(digit.length>=3?'':digit)+x;p.typed=digit;save();if($('extraHelp'))$('extraHelp').hidden=!!digit;$('typed').textContent=digit},'digit')}).join('')+btn('R',ico('back'),function(){digit=digit.slice(0,-1);p.typed=digit;save();if($('extraHelp'))$('extraHelp').hidden=!!digit;$('typed').textContent=digit||'?'},'digit del')+btn('OK G',k('OK'),function(){if(digit)guess(+digit);else if(!p.help||p.help<2)showHelp()},'gold enter')+'</div>'
}
function answerButtons(q,match){
 return '<div class="choices">'+q.choices.map(function(x,i){
 return btn((match?'':((i+1)+' '+['R','G','Y'][i])),(match?'':k(i+1))+(q.kind==='pattern'?item(q.symbols[x]):x),function(){guess(x)},'choice '+(q.kind==='pattern'?'shapeChoice ':'')+(match?'neutral':'color'+i))}).join('')+'</div>'
}
function question(){
 var q=puzzle(),coop=view==='coop',solved=coop?coopRight:p.solved,typed=typeMode(),match=!coop&&!p.solo&&p.match;
 var who=coop?(!!coopStep===(p.age<=data.profiles[joining].age)?joining:index):index;
 var friend=data.profiles[who],s=learner(),op=Coach.operation(q),phase=s.help||0,study=op&&phase===2&&!solved&&!!(coop||p.solo);
 if(study)typed=false;
 if(s.modelled)q.choices.push(q.choices.shift());
 hint=!!s.tried&&!solved;
 var header=bar(coop?backButton(function(){nav('map')}):menuBtn(typed?'Y back':null),'<div class="level">'+ico('star')+txt(coop?T('Island ','Île ','جَزِيرَةٌ ')+num(who+1):level(p))+'</div>'+btn(typed?'B':'B 4',ico('sound')+(typed?k('B'):k(4)),function(){replay(q,solved)},'pill',T('Replay','Réécouter','أَعِدِ الصَّوْتَ')));
 var f='',result='',msg=q.prompt,ctl='',pic=avatar(friend);
 if(coop&&!q.team&&coopStep===0)msg=T('How many berries can you find?','Combien de baies vois-tu ?','كَمْ حَبَّةَ تُوتٍ تَرَى؟');
 if(solved){
 result='<b id="result">'+(q.kind==='pattern'?item(q.symbols[q.answer]):q.answer)+'</b>';
 ctl=next(coop?T('Continue','Continuer','نُكْمِلُ'):T('Let’s go!','En route !','هَيَّا بِنَا!'),coop?function(){if(coopStep){p.teamRounds=(p.teamRounds||0)+1;p.decor.push('star');data.profiles[joining].decor.push('star');save();nav('map');toast(T('A star for each island!','Une étoile pour chaque île !','نَجْمَةٌ لِكُلِّ جَزِيرَةٍ!'))}else{team={tried:0};coopRight=false;coopStep=1;nav('coop')}}:advance);
 }else if(study){
 ctl=next(Coach.text('myturn',lang),myTurn)
 }else if(!p.solo&&!coop){
 if(q.kind==='count'&&p.n>=3&&p.level===1){
 if(match){msg=T('Point to the right number.','Montre le bon nombre.','أَشِرْ إِلَى الْعَدَدِ الصَّحِيحِ.');ctl=answerButtons(q,true)+next(T('Reveal','Vérifier','أَظْهِرِ الْإِجَابَةَ'),function(){guess(q.answer)})}
 else if(p.counted){result='<b id="result">'+q.answer+'</b>';ctl=next(T('Find it','Retrouve-le','اِبْحَثْ عَنْهُ'),function(){p.counted=false;p.match=true;save();render()})}
 else ctl=next(Coach.text('countWithMe',lang),function(){p.counted=true;save();render()})
 }else ctl=next(T('Reveal','Voir la réponse','أَظْهِرِ الْإِجَابَةَ'),function(){guess(q.answer)})
 }else if(typed){
 result='<b id="typed">'+(digit||'?')+'</b>';ctl=keypad()
 }else ctl=answerButtons(q,false);
 if(solved)msg=q.kind==='count'&&successKey(q)==='together'?Coach.text('countWithMe',lang):words(successKey(q));
 else if(op&&phase)msg=phase===2?Coach.text('check',lang):promptFor(q);
 else if(hint&&!op)f=txt(q.kind==='pattern'?Coach.text('pattern',lang):promptFor(q));
 var assist='';
 if(op&&!solved&&phase<2){
   var key=coop||p.solo?'OK':'5';
   var action=btn(typed?'':key,k(key)+txt(Coach.text(phase?'how':'help',lang)),showHelp,'pill helpBtn');
   assist='<div id="extraHelp" class="assist'+(hint?' hintText':'')+'"'+(typed&&digit?' hidden':'')+'>'+action+'</div>'
 }
 var meta=coop?T('Together','Ensemble','مَعًا'):tr(Trail.spots[scene()]);
 var step=coop?coopStep:p.n<6?p.n%3:p.turn%3;
 var badge='<span class="progress">'+txt(meta)+' <i>'+(step+1)+' / '+(coop?2:3)+'</i></span>';
 return header+'<div class="lesson '+(solved?'solved ':'')+(hint?'hint ':'')+(op?'doing':'')+'"><div class="mascot">'+pic+(coop?'':road())+'</div><div class="board">'+badge+'<h2>'+txt(msg)+'</h2>'+(op?problem(q,solved):draw(q,solved))+'</div></div>'+
 '<div class="answer">'+result+ctl+'</div>'+assist+(f?'<div class="hintText">'+f+'</div>':'')+
 (!coop&&!solved&&!typed?footer(btn('8',ico('back')+txt(T('Easier','Plus facile','أَسْهَلُ'))+k(8),easier,'glass')+'<div class="spacer"></div>'+btn('9',txt(mode())+k(9),toggleMode,'glass')):'')
}

function mode(){return p.solo?T('Solo','Solo','وَحْدِي'):T('Together','Ensemble','مَعًا')}
function dismiss(){pop('')}
function toggleMode(){p.solo=!p.solo;p.counted=p.match=false;digit=p.typed='';save();dismiss();toast(mode())}
function easier(){
 if(p.level===1||p.n<3){p.solo=false;p.counted=p.match=false;p.streak=0;save();dismiss();toast(T('Count together','Comptons ensemble','لِنَعُدَّ مَعًا'));return}
 setLevel(p.level-1)
}
function setLevel(n){delete p.manual;p.help=0;p.modelled=false;p.reviews=[];p.level=n;p.round=p.n<3?p.n:0;p.tried=0;p.streak=0;p.counted=p.match=p.solved=false;digit=p.typed='';save();dismiss();toast(level(p).replace(/<[^>]+>/g,''))}
function dialog(h,s,c,goBack){
 return '<div class="veil"><section role="dialog" aria-modal="true" class="panel '+(c||'')+'"><div class="heading"><h2>'+txt(h)+'</h2>'+backButton(goBack||dismiss)+'</div>'+s+'</section></div>'
}
function overlay(){
 var s='',other=function(n){return function(){pop(n)}},close=other('options');
 if(over==='language'){
 s=['English','Français','الْعَرَبِيَّةُ'].map(function(t,i){var a=['en','fr','ar'][i];return row(i+1,t,function(){data.lang=lang=a;save();dismiss()},a===lang)}).join('');
 return dialog(T('Language','Langue','اللُّغَةُ'),s)
 }
 if(over==='options'){
 s=row(1,T('Resume','Continuer','نُكْمِلُ'),dismiss)+row(2,mode()+' · '+T('Switch mode','Changer','تَغْيِيرُ النَّمَطِ'),toggleMode)+row(3,level(p)+' · '+tr(skills[p.level-1]),other('levels'))+row(4,T('Language','Langue','اللُّغَةُ'),other('language'))+row(5,T('Parent view','Suivi parental','مُتَابَعَةُ الْأَهْلِ'),other('progress'))+row(6,T('Switch island','Changer d’île','تَغْيِيرُ الْجَزِيرَةِ'),profiles);
 if(p.n>=6)s+=row(7,T('Map','Carte','الْخَرِيطَةُ'),function(){play('map')});
 s+=row(8,T('Title screen','Accueil','الْبِدَايَةُ'),home)+row(9,T('Sound','Son','الصَّوْتُ'),mute,!data.mute);
 hot.OK=dismiss;return dialog(T('Adventure menu','Menu de jeu','قَائِمَةُ الْمُغَامَرَةِ'),'<div class="twocol">'+s+'</div>','wide')
 }
 if(over==='levels'){
 var page=p.level>5?1:0;
 if(window.levelPage!==undefined)page=window.levelPage;
 s=skills.map(function(a,i){return Math.floor(i/5)!==page?'':row(i%5+1,num(i+1)+' · '+tr(a),function(){window.levelPage=undefined;setLevel(i+1)},p.level===i+1)}).join('')+row(6,page?'1 – 5':'6 – 10',function(){window.levelPage=1-page;render()});
 return dialog(T('Choose level','Choisir le niveau','اِخْتَرِ الْمُسْتَوَى'),s,'',close)
 }
 if(over==='parents'){
 s='<p>'+txt(T('Questions play aloud. Press Blue to hear them again. In Together mode, tell the story and press OK to count or reveal.','Les questions sont lues à voix haute. Le bouton bleu permet de réécouter. En mode Ensemble, raconte l’histoire et appuie sur OK pour compter ou vérifier.','تُقْرَأُ الْأَسْئِلَةُ تِلْقَائِيًّا. لِإِعَادَةِ السُّؤَالِ اضْغَطِ الزِّرَّ الْأَزْرَقَ. عِنْدَ اللَّعِبِ مَعًا اُحْكِ الْقِصَّةَ وَاضْغَطْ OK لِلْعَدِّ أَوْ لِعَرْضِ الْإِجَابَةِ.'))+'</p><p>'+txt(T('Use 0 for the game menu and 8 for easier puzzles. Progress stays in this browser.','0 ouvre le menu et 8 simplifie les exercices. La progression reste dans ce navigateur.','يَفْتَحُ 0 الْقَائِمَةَ وَيُسَهِّلُ 8 التَّمَارِينَ. يُحْفَظُ التَّقَدُّمُ فِي هَذَا الْمُتَصَفِّحِ.'))+'</p>';
 s+=data.profiles.map(function(a,i){return row(i+1,T('Island ','Île ','جَزِيرَةٌ ')+num(i+1)+' · '+level(a),function(){index=i;p=a;pop('progress')})}).join('');
 return dialog(T('For parents','Pour les parents','لِلْأَهْلِ'),s,'wide')
 }
 if(over==='progress'){
 s='<div class="stats"><div>'+[T('Skill','Compétence','الْمَهَارَةُ'),T('Together','Ensemble','مَعًا'),T('First try','Du premier coup','مِنْ أَوَّلِ مَرَّةٍ'),T('With help','Avec aide','بِمُسَاعَدَةٍ')].map(txt).join('')+'</div>';
 s+=skills.map(function(a,i){var z=p.stats[i+1]||{};return '<div class="'+(i+1===p.level?'active':'')+'">'+txt(num(i+1)+' · '+tr(a))+'<b>'+(z.together||0)+'</b><b>'+(z.first||0)+'</b><b>'+(z.help||0)+'</b></div>'}).join('')+'</div>';
 return dialog(T('Island ','Île ','جَزِيرَةٌ ')+num(index+1)+' · '+level(p),s,'wide',function(){if(view==='title'){index=-1;p=null;pop('parents')}else close()})
 }
 if(over==='album'){
 s='<div class="collection">'+pets.map(function(v,i){return i===p.pet?'<div class="albumBuddy">'+avatar(p)+'</div>':p.found.indexOf(i)!==-1?art(v):art('egg'+i,'locked')}).join('')+'</div><p>'+txt(T('Friends','Amis','الْأَصْدِقَاءُ')+' '+num(p.found.length+' / 5')+' · '+T('Mysteries solved','Mystères résolus','أَلْغَازٌ مَحْلُولَةٌ')+' '+num(p.book))+'</p>';
 s+=growth(p);
 if(p.lastWalk)s+=btn('OK',ico('play')+txt(T('Watch again','Revoir le trajet','شَاهِدِ الرِّحْلَةَ مُجَدَّدًا'))+k('OK'),function(){lastLeg=p.lastWalk;revisiting=true;nav('journey')},'revisit pill');
 if(p.history.length)s+='<p>'+txt(tr(p.history[p.history.length-1]))+'</p>';return dialog(T('My album','Mon album','أَلْبُومِي'),s,'wide')
 }
 if(over==='house'){
 var things=['leaf','star','shell','crystal','berry','snowflake'];
 s='<div class="room">'+avatar(p)+p.decor.slice(-6).map(function(it,i){return '<div class="trinket t'+i+'">'+item(it)+'</div>'}).join('')+'</div>';
 if(p.house<Math.floor(p.n/3)){
 s+='<div class="gifts">'+things.slice(p.house%2*3,p.house%2*3+3).map(function(a,i){return btn(i+1,k(i+1)+item(a),function(){p.decor.push(a);p.house++;save();render()},'row')}).join('')+'</div>';
 }else s+='<p>'+txt(T('A new decoration every three games.','Une décoration tous les trois jeux.','زِينَةٌ جَدِيدَةٌ بَعْدَ كُلِّ ثَلَاثِ أَلْعَابٍ.'))+'</p>';
 return dialog(T('My treehouse','Ma cabane','بَيْتِي'),s,'wide')
 }
 if(over==='family'){
 if(data.profiles.length<2)s=row(1,T('Create a second island','Créer une autre île','أَنْشِئْ جَزِيرَةً ثَانِيَةً'),function(){choose(1)});
 else s=row(1,T('Send a gift','Envoyer un cadeau','أَرْسِلْ هَدِيَّةً'),other('chooseGift'))+row(2,T('Team puzzle','Défi en équipe','لُغْزٌ مُشْتَرَكٌ'),other('chooseTeam'));
 return dialog(T('Family play','En famille','لَعِبٌ عَائِلِيٌّ'),s)
 }
 if(over==='chooseTeam'||over==='chooseGift'){
 data.profiles.forEach(function(a,i){if(i!==index)s+=row(i+1,T('Island ','Île ','جَزِيرَةٌ ')+num(i+1),function(){joining=i;if(over==='chooseTeam'){team={tried:0};coopStep=0;coopRight=false;nav('coop')}else pop('gift')})});
 return dialog(T('Choose an island','Choisis une île','اِخْتَرْ جَزِيرَةً'),s,'',other('family'))
 }
 if(over==='gift'){
 s='<div class="gifts">'+['star','crystal','shell'].map(function(a,i){return btn(i+1,k(i+1)+item(a),function(){var friend=data.profiles[joining];friend.inbox.push(a);friend.inbox=friend.inbox.slice(-4);friend.decor.push(a);save();dismiss();toast(T('Gift delivered!','Cadeau livré !','وَصَلَتِ الْهَدِيَّةُ!'))},'row')}).join('')+'</div>';
 return dialog(T('Choose a gift','Choisis un cadeau','اِخْتَرْ هَدِيَّةً'),s)
 }
}
function render(){
 stop();var token=tick;
 document.documentElement.lang=lang;hot={};actions=[];
 var html;
 if(view==='journey')html=walkScene();
 else if(view==='title')html=title();
 else if(view==='profiles')html=profileScreen();
 else if(view==='age')html=ages();
 else if(view==='eggs')html=eggs();
 else if(view==='recap')html=recap();
 else if(view==='map')html=mapScreen();
 else if(view==='question'||view==='coop'){if(view==='question')digit=p.typed||'';html=question()}
 else html=sceneCard();
 if(over){hot={};html='<div class="inactive" inert aria-hidden="true">'+html+'</div>'+overlay()}
 land.className=scene();ui.className=view;ui.innerHTML=html;
 if(volatile)ui.insertAdjacentHTML('beforeend','<span class="warning">'+txt(T('Saving unavailable','Sauvegarde indisponible','الْحِفْظُ غَيْرُ مُتَاحٍ'))+'</span>');
 if(view==='journey'){runWalk();return}
 if(view==='map'&&p.n<12)warm('walk');
 if(!over&&(view==='question'||view==='coop')){
 var q=puzzle(),done=view==='coop'?coopRight:p.solved;
 if(view==='question'){
   if(p.n>=3&&p.n<12)warm('walk');
   if(p.n>=5)warm('adult');
   if(p.n>=5&&tts.prepare&&!data.mute)tts.prepare(lang)
 }
 if(done){ui.insertAdjacentHTML('beforeend','<div class="prize">'+[1,2,3,4,5,6].map(function(){return ico('star')}).join('')+'</div>')}
 replayIfOn(q,done)
 }else if(!over&&['profiles','age','eggs','map'].indexOf(view)>=0){
   speak(['?'+({profiles:'choose',age:'age',eggs:'egg',map:'map'})[view]])
 }else if(!over&&p&&['opening','clue','baby','grow','tale'].indexOf(view)>=0){
   var storyText=ui.querySelector('.paper p');
   if(storyText){
     var readStory=function(){speak([{text:storyText.textContent}])};
     hot.B=hot['4']=readStory;
     if(p.solo||/[?؟]/.test(storyText.textContent))readStory()
   }
 }
}
function replayIfOn(q,d){replay(q,d,true)}
ui.addEventListener('click',function(e){
 var a=e.target.closest('button');if(a&&ui.contains(a)&&!a.closest('.inactive'))actions[+a.getAttribute('data-act')]()
});
window.addEventListener('keydown',function(e){
 if(e.altKey||e.ctrlKey||e.metaKey)return;
 var c=e.which||e.keyCode,key=e.key||'',n=key;
 if(c>=37&&c<=40||/^Arrow/.test(key))return;
 if(c>=403&&c<=406)n='RGYB'[c-403];
 else if(c>=48&&c<=57)n=String(c-48);
 else if(c>=96&&c<=105)n=String(c-96);
 else if(/^(Digit|Numpad)[0-9]$/.test(e.code||''))n=e.code.slice(-1);
 else if(/^(Enter|OK|Select|Return| )$/.test(key)||c===13){
 if(key==='Enter'&&document.activeElement&&document.activeElement.tagName==='BUTTON'&&ui.contains(document.activeElement)&&!document.activeElement.closest('.inactive')){if(e.repeat)e.preventDefault();return}
 n='OK'
 }else if([8,27,461,10009].indexOf(c)>=0||/^(Escape|Back|GoBack|BrowserBack|Backspace)$/.test(key))n='back';
 else ['red','green','yellow','blue'].forEach(function(s,i){if((key+' '+(e.code||'')).toLowerCase().indexOf(s)>=0||key.toLowerCase()===s[0])n='RGYB'[i]});
 if(hot[n]){e.preventDefault();if(!e.repeat)hot[n]()}
},true);
// Some TV remotes send a pointer click for OK, without a keyboard event.
ui.addEventListener('click',function(e){
 if(!e.target.closest('button')&&hot.OK&&!over&&['journey','question','clue','grow','baby','tale','opening','recap','coop'].indexOf(view)!==-1)hot.OK()
});
window.addEventListener('pagehide',stop);
window.addEventListener('pageshow',function(e){if(e.persisted&&view==='journey')travelled()});
render()
})();
