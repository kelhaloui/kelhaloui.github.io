// Run from any directory. Optional argument: reference Unicode text keyed by 'sura:ayah'.
const assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path');
const crypto=require('node:crypto'), vm=require('node:vm');
const file=name=>fs.readFileSync(path.join(__dirname,'../qisas',name));
const digest=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
const w={};
for(const f of ['ayat.js','scenes.js']) vm.runInNewContext(file(f).toString(),{window:w});
const quotes=Object.values(w.QISAS_AYAT).flat(), parts=quotes.flatMap(q=>q.verses);
assert.equal(quotes.length,281);
assert.equal(parts.length,348);
assert.equal(new Set(parts.map(p=>p[0])).size,327);
const raw=JSON.stringify(parts);
assert.equal(digest(raw),'45a78c5443317050bf71a55d5f58253d2e34c1f7ae5cb0710051027af161ffa0','Recheck any changed passages against their source before updating the snapshot.');
assert.equal(digest(file('KFGQPCHafs.ttf')),'9ccd82324319bfe9e57efd34c830770ce86655f01661ca06b50e3b0c20073c57');
assert.match(file('KFGQPCHafs-LICENSE.txt').toString(),/King Fahd/);
assert.ok(file('app.css').includes('font-family:Mushaf;src:url("KFGQPCHafs.ttf")'));
for(const [cp,n] of [[0x06e1,1540],[0x0652,109],[0x06e0,14]])assert.equal(raw.split(String.fromCodePoint(cp)).length-1,n);
if(process.argv[2]){
 const ref=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
 for(const [key,excerpt] of parts)assert.ok((' '+ref[key]+' ').includes(' '+excerpt+' '),key+' '+excerpt);
 console.log('Checked all 348 excerpts against reference words, without normalisation.');
}
const scene=(n,s)=>w.SCENES[n-1].filter(x=>x[1]<=s).at(-1)[0];
for(const [ch,s,id] of [
 [12,4,'road'],[15,5,'kaaba'],[23,5,'y_rescue'],[28,5,'y_solitude'],
 [40,8,'y_honour'],[40,13,'y_prayer'],[58,9,'a_call'],[58,13,'a_pray'],[60,5,'a_board'],
 [78,10,'a_young'],[78,11,'a_salih'],[86,4,'a_plot'],[87,2,'a_night'],
 [104,7,'m_worry'],[113,1,'m_lesson'],[114,25,'m_coast'],[115,3,'m_wall'],
 [123,7,'f_absence'],[123,8,'f_return'],[129,1,'f_ship'],[131,8,'f_prayer']
]) assert.equal(scene(ch,s),id,ch+'.'+s);
console.log('PASS Madinah Hafs text, font, signs and illustration timing.');
