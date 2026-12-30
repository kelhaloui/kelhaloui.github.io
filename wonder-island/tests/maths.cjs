'use strict';
const assert = require('node:assert/strict');
global.window = globalThis;
require('../maths.js');
const scenes = 'bay forest peak garden cave reef coop'.split(' ');
const prompts = new Set(), seen = new Set(), keys = new Set();
const vocabulary = new Set(('nest0 nest1 nest2 rescue0 rescue1 rescue2 count red blue longer shorter circles squares triangles plus minus times divided equals missing next bigger smaller half quarter what is').split(' '));
let checks = 0;
function validate(q) {
  const {answer, a, b, op, items, choices, tokens} = q;
  seen.add(q.kind);
  assert.ok(q.prompt && q.prompt.indexOf('#') === -1);
  assert.ok(q.icon);
  prompts.add(q.prompt);
  assert.ok(tokens.length);
  for (const t of tokens) {
    if (typeof t === 'number') assert.ok(Number.isInteger(t) && t >= 0 && t <= 100);
    else {
      keys.add(t);
      assert.ok(vocabulary.has(t), t);
    }
  }
  assert.ok([2, 3].includes(choices.length));
  assert.ok(choices.includes(answer));
  assert.equal(choices.length, new Set(choices).size);
  for (const c of choices) assert.ok(Number.isInteger(c) && c >= 0 && c <= 100);
  switch (q.kind) {
    case 'count': assert.equal(answer, a); assert.ok(a > 0 && a <= 20); break;
    case 'add': assert.equal(a + b, answer); assert.ok(a + b <= 20); break;
    case 'sub': assert.equal(a - b, answer); assert.ok(a <= 20); break;
    case 'compare':
    case 'measure':
      assert.deepEqual(choices, [a, b]);
      assert.equal(answer, op === '<' ? Math.min(a,b) : Math.max(a,b)); break;
    case 'colours':
    case 'shapes':
      assert.equal(items.length, a); assert.ok(new Set(items).size > 1);
      assert.equal(answer, items.filter(i => i === op).length); break;
    case 'missing': assert.equal(b, op === '+' ? a + answer : a - answer); break;
    case 'multiply': assert.equal(a * b, answer); assert.ok(a*b<=20); break;
    case 'fraction': assert.ok(b===2||b===4);
    case 'share': assert.equal(answer * b, a); assert.ok(a<=20); break;
    case 'tens': assert.equal(a*10+b, answer); break;
    case 'sequence':
      assert.equal(items.filter(t=>t==='?').length,1);
      for (let i=0;i<items.length;i++) {
        const expected = a + i*b;
        assert.ok(expected>=0 && expected<=100);
        assert.equal(items[i]==='?'?answer:items[i],expected);
      }
      break;
    default: throw Error('Unknown kind: '+q.kind);
  }
  checks++;
}
for (let seed=0; seed<64; seed++) {
  for(let level=1;level<=10;level++) {
    for(let step=0;step<10;step++) {
      for (const scene of scenes) {
        const q = Maths.make(level,step,scene,'en',seed);
        validate(q);
        if (!seed) assert.deepEqual(q,Maths.make(level,step,scene,'en',seed));
        for(const lang of ['ar','fr']) {
          const other=Maths.make(level,step,scene,lang,seed);
          validate(other);
          assert.notEqual(other.prompt,q.prompt);
          assert.deepEqual({...other,prompt:q.prompt},q);
        }
      }
    }
  }
}
for(const lang of ['ar','fr','en']) for (let i=0;i<3;i++) {
  const young=Maths.make(1,i,'nest',lang,114);
  const older=Maths.make(5,i,'rescue',lang,114);
  validate(young);
  validate(older);
  assert.equal(young.answer, i+1);
  assert.equal(older.answer, 5-i);
}
assert.equal(seen.size,13);
assert.deepEqual(keys,vocabulary);
console.log({checks,kinds:seen.size,prompts:prompts.size,cues:keys.size});
