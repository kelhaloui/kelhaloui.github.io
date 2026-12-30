'use strict';
// Run with node _tests/qisas-pages.cjs. The headless harness exercises the
// reader's no-canvas fallback. Verify the real fonts separately in a browser.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(path.join(__dirname,'../qisas',f),'utf8');
const box={document:{getElementById(){return {}},addEventListener(){}},localStorage:{getItem(){return null}},addEventListener(){}};
box.window=box;
vm.createContext(box);
for(const name of ['book','pauses','ayat'])vm.runInContext(read(name+'.js'),box);
const src=read('app.js'),boot=src.lastIndexOf('home();save();');
assert.ok(boot>0);
vm.runInContext(src.slice(0,boot)+
 'window.layout=function(k,w,h,s,d){n=k;window.innerWidth=w;window.innerHeight=h;u.size=s;u.density=d;paginate();return {pages,flat,holy,original:words(n),plain}};})();',box);
const screens=[[360,640],[768,1024],[1280,720],[1920,1080],[3840,2160]];
let cases=0,pageCount=0,quotes=0,joined=0,wordCount=0;
const invalid=new Set();
function verifyText(k,{flat,holy,original}){
  const raw=original.flat(),excerpts=box.QISAS_AYAT[k]||[];
  let old=0,now=0;
  function prose(end){
    while(old<end){assert.equal(flat[now],raw[old]);assert.equal(holy[now],'');now++;old++}
  }
  assert.equal(raw.filter(t=>t.includes('﴿')).length,excerpts.length);
  for(const r of excerpts){
    prose(r.at);
    assert.ok(raw[old].includes('﴿'));
    assert.ok(raw[old+r.length-1].includes('﴾'));
    const len=r.length-(r.join||[]).length;
    const words=flat.slice(now,now+len);
    const clean=s=>s.replace(/\s+/g,'');
    const visible=words.join('').split('﴿').slice(1).join('').replace(/﴾[^﴾]*$/,'').replace(/[۝﴾]/g,'');
    assert.equal(visible,clean(r.verses.map(v=>v[1]).join('')),'excerpt in chapter '+k);
    for(const [ref,text] of r.verses){
      assert.match(ref,/^\d+:\d+$/);
      const count=text.replace(/\s+([ۖۗۘۙۚۛۜ۩])/g,'$1').split(/\s+/).length;
      for(let i=0;i<count;i++)assert.equal(holy[now++],ref);
    }
    old+=r.length;quotes++;joined+=r.length-len;
  }
  prose(raw.length);
  assert.equal(now,flat.length);
  wordCount+=now;
}
for(let k=1;k<=box.BOOK.length;k++){
  let first=true;
  for(const [w,h] of screens)for(let s=0;s<3;s++)for(let d=0;d<3;d++){
    const model=box.layout(k,w,h,s,d);
    if(first){verifyText(k,model);first=false}
    const {pages,flat,original,plain}=model;
    const start=k===12?original.slice(0,4).flat().length:-1;
    let offset=0;
    for(const page of pages){
      assert.ok(page.length>=1&&page.length<=d+1);
      for(const part of page){
        assert.equal(part.start,offset);
        assert.ok(part.text.length>0);
        for(const t of part.text)assert.equal(t,flat[offset++]);
      }
      if(start>=0&&offset>start&&offset<=start+original[4].length)
        assert.ok([7,12,17].includes(offset-start),'إلى مكة');
      const last=plain(flat[offset-1]);
      if(/^(?:[وف]?(?:لا|لم|لن|في|عن|من|إلى|على|يا|ثم|أو|أن|إلا)|و|ف)$|:$/.test(last))
        invalid.add(k+'/'+offset+' '+flat.slice(Math.max(0,offset-3),offset+2).join(' '));
      assert.doesNotMatch(page[0].text[0],/^[ۖۗۘۙۚۛۜ۩۝﴾،؛؟!]/);
      pageCount++;
    }
    assert.equal(offset,flat.length);
    cases++;
  }
}
assert.deepEqual([...invalid],[]);
assert.equal(quotes,281);
assert.equal(joined,48);
console.log({chapters:box.BOOK.length,cases,pageCount,quotes,joined,wordCount});
