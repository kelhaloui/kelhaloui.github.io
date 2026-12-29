// All printed examples stay in Arabic in either interface language.
(function () {
'use strict';
const letters = Array.from('ابتثجحخدذرزسشصضطظعغفقكلمنهويء');
const names = 'أَلِف بَاء تَاء ثَاء جِيم حَاء خَاء دَال ذَال رَاء زَاي سِين شِين صَاد ضَاد طَاء ظَاء عَيْن غَيْن فَاء قَاف كَاف لَام مِيم نُون هَاء وَاو يَاء هَمْزَة'.split(' ');
const position = [['منفصل','Alone'],['أول الكلمة','Beginning'],['وسط الكلمة','Middle'],['آخر الكلمة','End']];
const vowels = ['َ','ِ','ُ'];
const marks = [['فتحة','Fatha'],['كسرة','Kasra'],['ضمة','Damma'],['سكون','Sukun'],['شدّة','Shadda'],['تنوين الفتح','Double fatha'],['تنوين الكسر','Double kasra'],['تنوين الضم','Double damma']];
const levels = [
 ['الحركات القصيرة','Short vowels','بَ بِ بُ'],['أشكال الحروف','Letter positions','بـ ـبـ ـب'],['الحركات مع الأشكال','Vowels in different positions','بَـ ـبِـ ـبُ'],
 ['المدود','Long vowels','بَا بِي بُو'],['السكون','Sukun','أَبْ'],['الشدّة','Shadda','رَبَّ'],['التنوين','Tanween','بًا بٍ بٌ'],
 ['تركيب الحروف','Blending','مَنْ'],['الكلمات المصوّرة','Picture words','قَمَرٌ'],['جمل قصيرة','Short sentences','هَذَا بَيْتٌ'],
 ['أشكال ووصلات','Other shapes & joins','لَا'],['كلمات قرآنية','Quranic words','ٱلْفَلَقِ'],['علامات المصحف','Hafs reading signs','هَٰذَا']
];
const images={};vocabulary.forEach(w=>images[w.id]=w);
const keys = ['sounds','positions','short','long','sukun','shadda','tanween','blend','words','sentences','forms','quran','signs'];
const nonJoin = 'ادذرزو';
const normal = s=>s.replace(/[أإؤئآ]/g,'ء').replace(/ٱ/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ت');
const bases = s=>s.replace(/[\u064b-\u065f\u0670\u06d6-\u06e4\u06e7-\u06ed\u08f0-\u08f2]/g,'');
function shape(l,p,m='') {
 if (l==='ء') return ['ء','أ','ئ','ء'][p]+m;
 return (p>1?'ـ':'')+l+m+((p===1||p===2)&&!nonJoin.includes(l)?'ـ':'');
}
const blend = ('مَنْ هَلْ لَمْ كَمْ مِنْ قُلْ خُذْ نَمْ كُنْ بَلْ عَنْ فِي لِي هُوَ هِيَ مَعَ أَنَا أَبٌ أُمٌّ أَخٌ يَدٌ دَمٌ فَمٌ جَدٌّ عَمٌّ حُبٌّ حَقٌّ بَابٌ دَارٌ نُورٌ مَاءٌ فِيلٌ كَتَبَ قَرَأَ رَسَمَ لَعِبَ رَكِبَ دَخَلَ خَرَجَ ذَهَبَ أَكَلَ شَرِبَ جَلَسَ وَقَفَ نَامَ قَامَ قَالَ رَأَى وَجَدَ حَمَلَ نَظَرَ فَتَحَ ضَحِكَ فَرِحَ سَمِعَ').split(' ');
// Pick a real word carrying the sound, not just one containing the same letter.
// Each unvowelled long-vowel carrier must actually be long in its example.
const extended=[
 ['أَخِي'],['حَنِينٌ'],['وَهَّاجٌ','lamp'],['ثَانٍ','number-two'],['ثُومٌ'],['جِيرَانٌ'],['نُجُومٌ','star'],['رَحِيمٌ'],['خُوخٌ'],
 ['ذَابَ'],['لَذِيذٌ','food'],['جُذُورٌ'],['وُرُودٌ','rose'],['أَزُورُ'],['كُرْسِيٌّ'],
 ['سُورٌ','wall'],['شَارِعٌ','road'],['شُمُوعٌ'],['شُوكَةٌ'],['صَابُونٌ'],['عَصِيرٌ','drink'],
 ['إِضَاءَةٌ','light'],['رَضِيعٌ'],['وُضُوءٌ'],['طَائِرٌ','birds'],['نَظَافَةٌ'],['عَظِيمٌ'],
 ['مَحْظُوظٌ'],['مَشْغُولٌ'],['عُصْفُورٌ','birds'],['كَاتِبٌ','verb-write'],
 ['كِيسٌ'],['حُلْوٌ'],['قُلُوبٌ','heart'],['مُوزٌ'],['نَسِيمٌ','wind'],['شَهِيدٌ'],
 ['زُهُورٌ','rose'],['وُورِيَ'],['يُحْيِي'],['طُيُورٌ','birds'],['آذَانٌ','ear'],['إِيمَانٌ'],['أُولَى'],
 ['ظُلْمَةٌ','night'],['يَدِي'],['مَزْرَعَةٌ','field'],['أَخْضَرُ','green'],['فَضْلٌ'],
 ['ظِفْرٌ'],['نَظْرَةٌ','verb-look'],['مَغْرِبٌ','evening'],['مَكْتَبٌ'],['بِئْرٌ','well'],
 ['حَجَّ'],['صِحَّةٌ'],['مِضَخَّةٌ'],['لَذَّةٌ'],['مَرَّ'],['هَزَّ'],['رَشَّ'],['قِصَّةٌ','book'],
 ['بَطَّةٌ'],['حَظٌّ'],['عَدَّ'],['مُعَلِّمٌ'],['شَعَّ','light'],['بَبَّغَاءٌ'],['يُشَغِّلُ'],
 ['تُفَّاحٌ'],['حَقٌّ'],['فَكَّ'],['نَبَّهَ'],['قُوَّةٌ','strong'],['السَّمَاءُ','sky'],
 ['يُسَمِّي'],['بُنِّيٌّ'],['ثَلَّاجَةٌ'],['هَدِيَّةٌ'],['تَحِيَّةٌ'],['رِيَاضِيٌّ'],['يُحَيِّي']
];
const endings=[
 ['كِتَابٌ','book'],['بَيْتٌ','house'],['مُثَلَّثٌ'],['ثَلْجٌ'],['تُفَّاحٌ'],['بِطِّيخٌ'],
 ['يَدٌ','hand'],['تِلْمِيذٌ'],['قَمَرٌ','moon'],['خُبْزٌ','bread'],['شَمْسٌ','sun'],['عُشٌّ','verb-be-patient'],
 ['قَمِيصٌ','shirt'],['بَيْضٌ'],['خَيْطٌ','thread'],['حِفْظٌ','verb-guard'],['شَارِعٌ','road'],
 ['صَمْغٌ'],['سَقْفٌ','roof'],['طَرِيقٌ','road'],['سَمَكٌ','fish'],['جَمَلٌ','camel'],['قَلَمٌ','pen'],
 ['عَيْنٌ','eye'],['وَجْهٌ','head'],['دَلْوٌ','bucket'],['ظَبْيٌ'],['جُزْءٌ']
];
const soundWords=[...vocabulary.map(x=>[x.text,x.id]),...extended,...endings];
const spans=s=>s.match(/.[\u064b-\u065f\u0670]*/gu)||[];
const bank=soundWords.map(([s,id])=>[s,id,spans(s)]);
function matchExample(c){
 if(c.lv===6){
   const [s,id]=endings[letters.indexOf(c.l)-1];
   const ending=['ًا','ٍ','ٌ'][c.v];
   return [s.replace(/ٌ$/,ending),bases(s).length-1,id];
 }
 let best=null,score=-1;
 for(const [s,id,groups] of bank){
  groups.forEach((g,i)=>{
   if(normal(g[0])!==c.l)return;
   const mark=c.lv===4?'ْ':c.lv===5?'ّ':vowels[c.v];
   if(c.lv===3){
     if(!s.startsWith(c.text,groups.slice(0,i).join('').length))return;
     if(c.text!=='آ'&&groups[i+1]!=='ايو'[c.v])return;
   }else if(!g.includes(mark))return;
   const pos=i===0?1:i===groups.length-1?3:2;
   const value=(id?6:0)-(s===c.text?3:0)+(pos===c.p?4:0)+(c.lv===5&&g.includes(vowels[c.v])?5:0)
    +(c.lead!=null&&i&&groups[i-1].includes(vowels[c.lead])?3:0)+(i===0?1:0)-groups.length/10;
   if(value>score){score=value;best=[s,i,id];}
  });
 }
 return best;
}
function build() {
 const all=[];
 function add(lv,key,props){
   const c=Object.assign({lv,id:keys[lv]+'-'+key},props);
   c.say=c.say||c.text;
   if(lv>=3&&lv<=6){
     const found=matchExample(c);
     if(found){c.ex=found;c.matched=true;}
   }
   c.letters=c.l||normal(bases(c.text));
   all.push(c);
 }
 letters.forEach((l,i)=>{
   const name=names[i], base={l,name,say:name};
   const separate=l==='ا'?['وَرْدًا',3,'rose']:shortExamples[l][0][0];
   const forms=position.map((_,p)=>({p,text:shape(l,p),ex:p?examples[l][p-1]:separate}));
   const note=nonJoin.includes(l)?['يتّصل بما قبله فقط، فلا يمتدّ الخطّ إلى الحرف التالي.','It joins only to the letter on its right. Look for a gap after it.']:l==='ء'?['تُكتب الهمزة وحدها أو على حرف. انظر إلى موضعها في المثال.','Hamza can stand alone or sit on a carrier. Look at the example.']:null;
   forms.forEach(f=>add(1,l+f.p,{...base,...f,note}));
   add(1,l+'all',{...base,text:l,forms,note,ex:separate});
   // Alif is a long vowel. Short initial vowel sounds use hamza on a carrier.
   if(l==='ا')return;
   vowels.forEach((m,v)=>{
     const a=['أَ','إِ','أُ'][v], sound=l==='ء'?a:l+m;
     // The first activity is deliberately independent of position and picture settings.
     add(0,l+v,{l,v,m:v,text:sound,say:sound});
     const ex=pictures[l];
     const common={l,name,ex,v,m:v};
     // A position exercise must never substitute the right sound in the wrong position.
     const hamza=['ء'+m,a,'ـئ'+m+'ـ','ـئ'+m];
     const forms=position.map((_,p)=>({p,text:l==='ء'?hamza[p]:shape(l,p,m),ex:shortExamples[l][p][v]}));
     forms.forEach(f=>add(2,l+v+f.p,{l,v,m:v,...f,say:sound}));
     add(2,l+v+'all',{l,v,m:v,text:sound,forms,say:sound});
     const long=l==='ء'?['آ','إِي','أُو'][v]:sound+'ايو'[v];
     add(3,l+v,{...common,text:long,short:sound,say:long});
     const ending=l==='ء'?'ء':l;
     add(6,l+v,{...common,text:ending+['ًا','ٍ','ٌ'][v],m:v+5,say:ending+['َنْ','ِنْ','ُنْ'][v]});
   });
   // Joined examples are read as a unit. Do not pronounce a bare sukun.
   ['أَ','إِ','أُ'].forEach((lead,j)=>{
     const seated=l==='ء'?['أ','ئ','ؤ'][j]:l;
     const prefix=l==='ء'?['بَ','بِ','بُ'][j]:lead;
     const joint=prefix+seated+'ْ';
     const common={l,name,ex:pictures[l],lead:j,m:3,say:joint};
     const forms=position.map((_,p)=>({p,text:shape(l,p,'ْ'),ex:p?examples[l][p-1]:pictures[l]}));
     forms.forEach(f=>add(4,l+j+f.p,{...common,...f,joint}));
     add(4,l+j+'all',{...common,text:l+'ْ',forms,joint});
     vowels.forEach((m,v)=>{
        if(l==='ء')return;
        const sh=l;
        const joint=prefix+sh+'ّ'+m;
        add(5,l+j+v,{l,name,ex:pictures[l],lead:j,v,m:4,text:l+'ّ'+m,joint,say:joint});
     });
   });
 });
 blend.forEach((text,i)=>{
   const w=vocabulary.find(w=>w.text===text);
   add(7,text,{text,pic:w&&w.id,parts:text.match(/.[\u064b-\u065f\u0670]*/gu)});
 });
 vocabulary.forEach(w=>add(8,w.id,{text:w.text,pic:w.id}));
 sentences.forEach(([text,pic])=>add(9,text,{text,pic}));
 advanced.forEach(a=>add(keys.indexOf(a.group),a.id,{...a,id:a.group+'-'+a.id}));
 return all;
}
const cards=build().sort((a,b)=>a.lv-b.lv);
const byId={};cards.forEach(c=>byId[c.id]=c);
function choose(cfg){
 const {lv,ls,pos,ms,front,allForms}=cfg;
 return cards.filter(c=>{
   if(!lv.includes(c.lv)) return false;
   if(ls.length && !ls.some(l=>c.letters.includes(l)||(c.lv===0&&l==='ا'&&c.l==='ء')))return false;
   if(c.m!=null&&ms.length&&!ms.includes(c.m))return false;
   if(c.lead!=null&&front.length&&!front.includes(c.lead))return false;
   if(c.p!=null||c.forms) {
      if(!!c.forms!==allForms)return false;
      if(!allForms&&pos.length&&!pos.includes(c.p))return false;
   }
   return true;
 });
}
window.Learn={letters,names,position,vowels,marks,levels,images,nonJoin,keys,cards,byId,choose,bases,normal};
})();
