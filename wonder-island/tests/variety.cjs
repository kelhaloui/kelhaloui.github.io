/* From the repo root run node wonder-island/tests/variety.cjs */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = {};
for (const file of ['maths.js', 'coach.js', 'questions.js', 'variety.js']) {
  const src = fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
  vm.runInNewContext(src, {window:root}, {filename:file});
}
const {Variety, Maths, Coach, Questions} = root;
const ids = ['afterNum','beforeNum','countPairs','doubleNum','fishOnly','makeTen',
             'oneLess','oneMore','patternNext','starsOnly'];
const scenes = ['garden','bay','forest','peak','cave','reef'];
const languages = ['en','fr','ar'];
const seen = new Set();
const outcomes = new Map();
const icons = ['circle','square','triangle'];

for (const id of ids) {
  assert.equal(Questions.labels[id] && Questions.labels[id].length, 3, 'Missing translations for '+id);
  languages.forEach((lang, i) => {
    assert.ok(Questions.labels[id][i].trim(), lang+' '+id);
    assert.ok(Questions.offsets[lang][id], 'Missing recording for '+lang+' '+id);
  });
}

function verify(q, level) {
  const {answer, a, b, items, variant:id} = q;
  assert.ok(Number.isInteger(answer) && answer >= 0 && answer <= 100);
  assert.ok(q.choices.length === 2 || q.choices.length === 3);
  assert.equal(new Set(q.choices).size, q.choices.length);
  assert.ok(q.choices.includes(answer));
  if (!id) return;
  seen.add(id);
  if (!outcomes.has(id)) outcomes.set(id, new Set());
  outcomes.get(id).add(JSON.stringify([q.display, q.items, q.choices]));
  assert.equal(q.tokens[0], '?'+id);
  if (q.kind === 'pattern') {
    assert.equal(id, 'patternNext');
    assert.equal(q.tokens.length, 1);
    assert.equal(items[items.length - 1], '?');
    assert.ok(items.length >= 5 && items.length <= 9);
    assert.deepEqual(Array.from(q.symbols), icons);
    assert.equal(Questions.labels['shape'+answer][0].toLowerCase().includes(icons[answer]), true);
    const run = Array.from(items).slice(0, -1);
    assert.ok(new Set(run).size >= 2);
    // Infer the shortest repeat from visible symbols alone.
    const period = [2, 3].find(p => run.length >= 2*p && run.every((s, i) => s === run[i % p]));
    assert.ok(period);
    assert.equal(q.symbols[answer], run[run.length % period]);
    for (const x of q.choices) assert.ok(icons.includes(q.symbols[x]));
    return;
  }
  const max = [0,3,5,10,10,5,10,20,20,100,20][level];
  assert.ok(q.choices.every(x => Number.isInteger(x) && x >= 0 && x <= max));
  if (id === 'fishOnly' || id === 'starsOnly') {
    assert.equal(q.kind, level === 1 ? 'count' : 'shapes');
    assert.equal(q.op, id === 'fishOnly' ? 'fish' : 'star');
    assert.equal(q.tokens.length, 1);
    assert.equal(a, items.length);
    assert.equal(answer, items.filter(icon => icon === q.op).length);
    assert.ok(answer > 0 && answer < a && a <= max);
    assert.equal(new Set(items).size, 2);
    if (level === 1) {
      assert.equal(q.choices.length, 2);
      assert.ok(q.choices.every(n => n === 1 || n === 2));
    }
    return;
  }
  assert.equal(q.tokens.length, 2);
  assert.equal(q.tokens[1], id === 'doubleNum' ? b : a);
  if (q.kind === 'sequence') {
    const before = id === 'beforeNum';
    assert.equal(answer, a + (before ? -1 : 1));
    assert.deepEqual(Array.from(items), before ? ['?', a] : [a, '?']);
    if (level === 9) assert.equal(Math.max(a, answer) % 10, 0);
    return;
  }

  assert.ok(Coach.operation(q), id+' must hide the worked answer');
  assert.equal(q.items.length, 0);
  assert.equal(q.display.split('?').length, 2);
  assert.equal(q.display, id === 'makeTen' ? a+' + ? = 10' : a+' '+q.op+' '+b+' = ?');
  if (id === 'oneLess') assert.equal(answer, a - 1);
  else if (id === 'oneMore') assert.equal(answer, a + 1);
  else if (id === 'doubleNum') assert.equal(answer, b * 2);
  else if (id === 'countPairs') { assert.equal(b, 2); assert.equal(answer * b, a); }
  else if (id === 'makeTen') assert.equal(answer + a, 10);
  else assert.fail('Unexpected variant '+id);
  const steps = Coach.steps(q);
  assert.equal(steps[steps.length - 1], answer, id);
  assert.ok(steps.every(x => x >= 0 && x <= max));
}

let total = 0;
for (let level = 1; level <= 10; level++) {
  for (const scene of ['nest', 'rescue', 'coop']) {
    for (let step = 0; step < 3; step++) {
      const args = [level, step, scene, 'ar', 10];
      assert.deepEqual(Variety.make(...args), Maths.make(...args));
    }
  }
  for (let seed = 0; seed < 64; seed++) {
    const scene = scenes[seed % scenes.length];
    let variants = 0, firstNew = Infinity;
    for (let step = 0; step < 10; step++) {
      const args = [level, step, scene, 'en', seed * 15269 + step * 3571];
      const q = Variety.make(...args);
      verify(q, level);
      if (q.variant) {
        variants++;
        if (step >= 3) firstNew = Math.min(firstNew, step);
      } else {
        assert.deepEqual(q, Maths.make(...args));
      }
      for (let lang = 1; lang < languages.length; lang++) {
        const translated = Variety.make(level, step, scene, languages[lang], args[4]);
        if (q.variant) assert.equal(translated.prompt, Questions.labels[q.variant][lang]);
        assert.deepEqual({...translated, prompt:''}, {...q, prompt:''});
      }
      // App review mode rotates the old choices. It must not corrupt a future turn.
      q.choices.shift();
      assert.ok(Variety.make(...args).choices.length === q.choices.length + 1);
      total += 3;
    }
    assert.ok(variants >= 3 && variants <= 5, 'Practice balance at level '+level);
    assert.ok(firstNew <= 5, 'No variety immediately after the introduction at level '+level);
  }
}
assert.deepEqual([...seen].sort(), ids);
for (const [id, values] of outcomes) assert.ok(values.size > 1, id+' never varies');
const saved = root.Questions;
root.Questions = null;
assert.deepEqual(Variety.make(1,4,'garden','ar',2), Maths.make(1,4,'garden','ar',2));
root.Questions = saved;
console.log(total+' turns in three languages tested, '+seen.size+' new prompts, original openings preserved.');
