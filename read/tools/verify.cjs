/* node read/tools/verify.cjs */
const assert = require('node:assert/strict');
global.window=global;
for (const f of ['words','examples','advanced','deck','naskh-layout','hafs-layout','naskh-paths','hafs-paths'])require('../'+f+'.js');
const {cards,byId,levels,letters,images,choose,normal,bases}=Learn;
assert.equal(levels.length,13);
assert.equal(letters.length,29);
assert.equal(vocabulary.length,270);
assert.equal(cards.length,Object.keys(byId).length);
const strings=new Set();
const positions=new Set();
function verifyPosition(c,f){
 const [word,index]=f.ex;
 const units=word.match(/.[\u064b-\u065f\u0670]*/gu);
 const exact=f.text.replace(/ـ/g,'');
 assert.equal(units[index],exact,word+' '+f.text);
 assert.equal(exact[1],Learn.vowels[c.v]);
 assert.equal(normal(exact[0]),c.l);
 const left=index+1<units.length;
 const right=index>0&&!'اأإآدذرزوؤء'.includes(units[index-1][0]);
 assert.equal(f.p,left?(index===0?1:2):(right?3:0),word+' position '+f.p);
 assert.equal(f.text.startsWith('ـ'),right,word+' joins previous');
 assert.equal(f.text.endsWith('ـ'),left&&!'اأإآدذرزوؤء'.includes(exact[0]),word+' joins next');
 assert.notEqual(units[index+1],'ايو'[c.v],word+' has a long vowel');
 if(!c.v)assert.notEqual(units[index+1],'ى');
 positions.add(c.l+c.v+f.p);
}
for (const c of cards){
 if(c.lv>=3&&c.lv<=6)assert.ok(c.matched,c.id);
 if(c.lv===3)assert.ok(c.ex[0].includes(c.text),c.text);

 assert.ok(c.id&&c.text&&c.say&&levels[c.lv],JSON.stringify(c));
 for(const f of [c,...(c.forms||[])]){
  if(c.lv===2&&f.p!=null)verifyPosition(c,f);
  if (f.ex){
   const [word,index,id]=f.ex;
   assert.equal(normal(bases(word))[index],c.l,word);
   if(id)assert.ok(images[id],id);
  }
  if(f.pic)assert.ok(images[f.pic],f.pic);
  for(let s of [f.text,f.short,f.joint,f.name,f.ex?.[0],...(f.parts||[])])if(s)strings.add(s.replace(/[.،!؟]$/,'').trim());
 }
}
assert.equal(positions.size,336);
for(const text of strings)for(const face of ['naskh','hafs']){
 const [box,lines]=global[face+'layout'][text]||[];
 assert.ok(box&&box[2]>0&&box[3]>0&&lines.length>0,face+' '+text);
 for(const [id] of lines)assert.ok(id&&global[face+'paths'][id],face+' '+text);
}
const opts={lv:[1],ls:['ب'],pos:[],ms:[],front:[],allForms:false};
const first=choose({...opts,lv:[0],ls:[]});
assert.equal(first.length,84);
assert.deepEqual(first.slice(0,6).map(c=>c.text),['بَ','بِ','بُ','تَ','تِ','تُ']);
assert.equal(new Set(first.map(c=>c.text)).size,84);
for(const card of first) {
 assert.match(card.text,/^[ء-ي][َُِ]$/u);
 assert.equal(card.say,card.text);
 assert.ok(!card.name&&!card.ex&&!card.pic&&!card.forms&&card.p==null);
}
assert.deepEqual(choose({...opts,lv:[0],ms:[1],allForms:true}).map(c=>c.text),['بِ']);
assert.deepEqual(choose({...opts,lv:[0],ls:['ا']}).map(c=>c.text),['أَ','إِ','أُ']);
assert.deepEqual(choose(opts).map(c=>c.text),['ب','بـ','ـبـ','ـب']);
assert.equal(choose({...opts,allForms:true})[0].forms.length,4);
assert.deepEqual(choose({...opts,lv:[3]}).map(c=>c.text),['بَا','بِي','بُو']);
assert.equal(choose({...opts,lv:[4,5],front:[1],pos:[3]}).length,4);
assert.equal(choose({...opts,lv:[2],pos:[2],ms:[0]})[0].text,'ـبَـ');
assert.ok(advanced.every(c=>c.title[0]&&c.note[1]));
for(const sign of ['ً','ٌ','ٍ','ࣰ','ࣱ','ࣲ','ۢ','ۭ','ۥ','ۦ','۟','۠'])assert.ok(advanced.some(c=>c.text.includes(sign)),sign);
console.log(cards.length+' unique cards and variants, '+strings.size+' strings in each script. All passed.');

// Check all letter prompts before publishing. Common keys share a single clip.
global.self=global;
require('../version.js');
const fs=require('node:fs'),path=require('node:path');
const read=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const html=read('index.html'),sw=read('sw.js');
assert.match(READ_VERSION,/^\d+\.\d+\.\d+$/);
assert.ok(sw.includes('version.js?v='+READ_VERSION));
assert.ok(html.includes("media-src 'self' data: blob:"));
for(const bank of ['short','names','long']){
 const file='audio/'+bank+'.js';
 assert.ok(html.includes(file+'?v='+READ_VERSION)&&sw.includes("'"+file+"'"),file);
 require('../'+file);
}
const targets=new Set(cards.filter(c=>c.lv<=3).map(c=>c.say));
assert.equal(targets.size,197);
for(const text of targets){
 const raw=ReadClips[text];
 assert.ok(raw,text+' missing audio');
 const data=Buffer.from(raw,'base64');
 assert.ok(data.length>850,text);
 if(data.toString('ascii',0,3)!=='ID3'){
  // At 64 kbit/s and 24 kHz each unpadded MPEG-2 Layer III frame is 192 bytes.
  assert.equal(data.length%192,0,text+' frame length');
  for(let at=0;at<data.length;at+=192){
   assert.equal(data.readUInt16BE(at),0xfff3,text+' MPEG sync');
   assert.equal(data[at+2]&0xfe,0x84,text+' bitrate and sample rate');
  }
 }
}
console.log('Read '+READ_VERSION+' • '+targets.size+' built-in readings verified.');

// Keep the digits consistent with the TV remote in both interface languages.
for(const file of ['index.html','reader.js','deck.js','examples.js','words.js','advanced.js','style.css','manifest.webmanifest']){
 assert.doesNotMatch(read(file),/[\u0660-\u0669\u06f0-\u06f9]/u,'Use digits 0–9 in '+file);
}

// Read each exact Arabic phrase before splitting combined examples.
// Some pronunciation tips contain commas and must be kept intact.
require('../audio/edge.js');
assert.equal(ReadGuides.length,levels.length);
assert.ok(html.includes('audio/edge.js?v='+READ_VERSION));
assert.ok(sw.includes("'audio/edge.js'"));
const required=new Set(ReadGuides);
for(const c of cards){
  required.add(c.say);
  for(const item of [c,...(c.forms||[])])if(item.ex)required.add(item.ex[0]);
}
for(const word of required){
  if(ReadClips[word])continue;
  const id=ReadEdge[word];
  assert.match(id,/^[a-z0-9-]+$/,word);
  const file=fs.readFileSync(path.join(__dirname,'../audio/edge/'+id+'.mp3'));
  assert.ok(file.length>850&&file[0]===255&&(file[1]&224)===224,word+' MPEG');
}
assert.equal(required.size,targets.size+Object.keys(ReadEdge).length);
console.log('Arabic MP3 coverage',required.size,'including',ReadGuides.length,'exercise guides.');
