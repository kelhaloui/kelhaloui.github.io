/* Wonder Island: add short practice turns without changing the story or
   the original lesson generator. Keep the inputs identical for a review. */
(function (root) {
  'use strict';

  // Index by level, then by turn within a block of ten. Blank turns keep
  // the existing lessons, in particular zero, fractions and skip counting.
  var lesson = [
    {},
    {1: 'fishOnly', 4: 'starsOnly', 7: 'fishOnly', 9: 'starsOnly'},
    {1: 'starsOnly', 3: 'afterNum', 5: 'patternNext', 8: 'fishOnly'},
    {1: 'afterNum', 3: 'fishOnly', 5: 'beforeNum', 6: 'patternNext'},
    {0: 'beforeNum', 2: 'patternNext', 5: 'afterNum', 8: 'patternNext'},
    {1: 'oneLess', 3: 'oneMore', 5: 'doubleNum', 7: 'oneLess'},
    {1: 'oneLess', 3: 'makeTen', 5: 'doubleNum', 8: 'oneMore'},
    {1: 'beforeNum', 3: 'starsOnly', 5: 'afterNum', 9: 'makeTen'},
    {0: 'doubleNum', 2: 'oneMore', 5: 'oneLess', 7: 'doubleNum'},
    {1: 'afterNum', 4: 'beforeNum', 8: 'afterNum'},
    {1: 'countPairs', 3: 'doubleNum', 7: 'countPairs', 9: 'doubleNum'}
  ];

  function make(level, step, scene, lang, seed) {
    var base = root.Maths.make(level, step, scene, lang, seed);
    level = Math.max(1, Math.min(10, Math.floor(Number(level)) || 1));
    step = Math.max(0, Math.floor(Number(step)) || 0);
    if (scene === 'coop' || (step < 3 && (scene === 'nest' || scene === 'rescue'))) return base;

    var id = lesson[level][step % 10];
    var labels = root.Questions && root.Questions.labels;
    var language = lang === 'fr' ? 1 : lang === 'ar' ? 2 : 0;
    // A TV may still have the previous prompt pack while updating.
    if (!id || !labels || !labels[id] || !labels[id][language]) return base;

    // No language or clock input. A replay or a saved review gets the same
    // values, order of objects and answer buttons, even after a restart.
    var state = ((Number(seed) || 0) ^ ((step + 7) * 2654435761) ^ (level * 65537)) >>> 0;
    function pick(lo, hi) {
      state = (1664525 * state + 1013904223) >>> 0;
      return lo + Math.floor((hi - lo + 1) * state / 4294967296);
    }
    function shuffle(items) {
      for (var i = items.length - 1; i > 0; i--) {
        var j = pick(0, i), t = items[i];
        items[i] = items[j];
        items[j] = t;
      }
      return items;
    }

    var q = {
      kind: '', variant: id, icon: base.icon, a: 0, b: 0, op: '',
      items: [], display: '', prompt: labels[id][language], tokens: ['?' + id],
      answer: 0, choices: []
    };

    // Prefer plausible distractors, including the unfiltered set size or
    // the result of moving one step in the opposite direction.
    function options(min, max, guesses) {
      var n = level === 1 ? 2 : 3, values = [q.answer], i;
      function offer(x) {
        if (values.length < n && x >= min && x <= max && values.indexOf(x) < 0) values.push(x);
      }
      guesses.forEach(offer);
      for (i = 1; values.length < n && i <= max - min; i++) {
        shuffle([q.answer - i, q.answer + i]).forEach(offer);
      }
      q.choices = shuffle(values);
    }

    function findItems() {
      var fish = id === 'fishOnly';
      var min = level === 1 ? 2 : level === 2 ? 3 : level === 3 ? 6 : 11;
      var max = level === 1 ? 3 : level === 2 ? 5 : level === 3 ? 10 : 20;
      // Level 1 keeps the count-together, matching and replay actions.
      // The renderer draws q.items and counts only items matching q.op.
      q.kind = level === 1 ? 'count' : 'shapes';
      q.op = fish ? 'fish' : 'star';
      var other = fish ? 'shell' : 'berry';
      q.answer = pick(level === 7 ? 10 : 1, max - 1);
      q.a = pick(Math.max(min, q.answer + 1), max);
      for (var i = 0; i < q.a; i++) q.items.push(i < q.answer ? q.op : other);
      shuffle(q.items);
      options(1, max, level === 1 ? [3 - q.answer] : [q.a, q.a - q.answer]);
    }

    function neighbour() {
      var before = id === 'beforeNum', max = level === 2 ? 5 : level <= 4 ? 10 : level === 7 ? 20 : 100;
      q.kind = 'sequence';
      if (level === 9) {
        // Cross a tens boundary in each direction, e.g. 39 to 40.
        q.a = pick(2, 10) * 10 - (before ? 0 : 1);
      } else {
        var min = level === 7 ? 10 : 1;
        q.a = pick(min + (before ? 1 : 0), max - (before ? 0 : 1));
      }
      q.b = before ? -1 : 1;
      q.answer = q.a + q.b;
      q.items = before ? ['?', q.a] : [q.a, '?'];
      q.display = q.items.join('   ');
      q.tokens.push(q.a);
      options(level === 7 ? 10 : 1, max, [q.a - q.b, q.a + 2 * q.b]);
    }

    function pattern() {
      // Two full repetitions give a child enough information to see the
      // pattern. Indices here are private choice IDs, never spoken numbers.
      var designs = level === 2 ? ['01'] : level === 3 ? ['01', '012'] : ['001', '011', '012'];
      var unit = designs[pick(0, designs.length - 1)], visible = 2 * unit.length + pick(0, unit.length - 1);
      q.kind = 'pattern';
      // Keep the picture and the spoken shape ID in agreement after a
      // shuffle. The two-button lesson uses only the two visible symbols.
      q.symbols = ['circle', 'square', 'triangle'];
      var order = shuffle([0, 1, 2]);
      q.choices = shuffle(order.slice(0, level === 2 ? 2 : 3));
      for (var i = 0; i < visible; i++) q.items.push(q.symbols[order[+unit.charAt(i % unit.length)]]);
      q.items.push('?');
      q.answer = order[+unit.charAt(visible % unit.length)];
      q.a = q.items.length;
    }

    function operation() {
      // Use Coach's existing operation types. The starting card contains
      // only the known operands. The working is constructed after a try.
      var max = level === 5 ? 5 : level === 6 || level === 7 ? 10 : 20;
      var min = level === 8 ? 10 : 1, more = id === 'oneMore';
      var spoken, guesses;
      if (id === 'makeTen') {
        q.kind = 'missing';
        q.a = pick(1, 9);
        q.b = 10;
        q.op = '+';
        q.answer = q.b - q.a;
        q.display = q.a + ' + ? = 10';
        spoken = q.a;
        guesses = [q.answer - 1, q.answer + 1];
      } else if (id === 'countPairs') {
        q.kind = 'share';
        q.a = pick(2, 5) * 2;
        q.b = 2;
        q.op = '÷';
        q.answer = q.a / q.b;
        spoken = q.a;
        guesses = [q.a - 2, q.answer + 1];
      } else if (id === 'doubleNum') {
        var n = pick(level === 8 ? 6 : level === 5 ? 1 : 2, level === 5 ? 2 : level === 10 ? 5 : max / 2);
        q.kind = level === 10 ? 'multiply' : 'add';
        q.a = level === 10 ? 2 : n;
        q.b = n;
        q.op = level === 10 ? '×' : '+';
        q.answer = 2 * n;
        spoken = n;
        guesses = [n + 1, q.answer - 1];
      } else {
        q.kind = more ? 'add' : 'sub';
        q.a = pick(min + (more ? 0 : 1), max - (more ? 1 : 0));
        q.b = 1;
        q.op = more ? '+' : '−';
        q.answer = q.a + (more ? 1 : -1);
        spoken = q.a;
        guesses = [q.a + (more ? -1 : 1), q.a];
      }
      if (!q.display) q.display = q.a + ' ' + q.op + ' ' + q.b + ' = ?';
      q.tokens.push(spoken);
      options(0, max, guesses);
    }

    if (id === 'fishOnly' || id === 'starsOnly') findItems();
    else if (id === 'beforeNum' || id === 'afterNum') neighbour();
    else if (id === 'patternNext') pattern();
    else operation();
    return q;
  }

  root.Variety = {make: make};
}(window));
