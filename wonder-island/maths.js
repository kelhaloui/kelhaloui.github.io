/* The same puzzle can be rebuilt after a language change or a TV restart. */
(function (root) {
  'use strict';
  var phrases = {
    nest0: ['Count the leaves for the nest.', 'Compte les feuilles pour le nid.', 'هَيَّا نَعُدُّ أَوْرَاقَ الشَّجَرِ لِلْعُشِّ.'],
    nest1: ['How many fireflies light up the nest?', 'Combien de lucioles éclairent le nid ?', 'كَمْ يَرَاعَةً تُضِيءُ الْعُشَّ؟'],
    nest2: ['Count the taps on the egg.', 'Compte les coups sur la coquille.', 'هَيَّا نَعُدُّ النَّقَرَاتِ عَلَى الْبَيْضَةِ.'],
    rescue0: ['Three planks and two more. How many in all?', 'Trois planches et deux de plus. Combien en tout ?', 'ثَلَاثَةُ أَلْوَاحٍ وَلَوْحَانِ آخَرَانِ. كَمْ لَوْحًا فِي الْمَجْمُوعِ؟'],
    rescue1: ['One of five tracks fades. How many are left?', 'Une des cinq traces s’efface. Combien en reste-t-il ?', 'اِخْتَفَى أَثَرٌ وَاحِدٌ مِنْ خَمْسَةِ آثَارٍ. كَمْ أَثَرًا بَقِيَ؟'],
    rescue2: ['Two stars and one more. How many light the way?', 'Deux étoiles et une autre. Combien éclairent le chemin ?', 'نَجْمَتَانِ وَنَجْمَةٌ أُخْرَى. كَمْ نَجْمَةً تُضِيءُ الطَّرِيقَ؟'],
    count: ['How many are there?', 'Combien y en a-t-il ?', 'كَمْ عَدَدُهَا؟'],
    blue: ['How many are blue?', 'Combien sont bleus ?', 'كَمْ عَدَدُ الْأَشْكَالِ الزَّرْقَاءِ؟'],
    red: ['How many are red?', 'Combien sont rouges ?', 'كَمْ عَدَدُ الْأَشْكَالِ الْحَمْرَاءِ؟'],
    shorter: ['Which row is shorter?', 'Quelle rangée est la plus courte ?', 'أَيُّ الصَّفَّيْنِ أَقْصَرُ؟'],
    longer: ['Which row is longer?', 'Quelle rangée est la plus longue ?', 'أَيُّ الصَّفَّيْنِ أَطْوَلُ؟'],
    circles: ['How many circles are there?', 'Combien de cercles y a-t-il ?', 'كَمْ دَائِرَةً تَرَى؟'],
    squares: ['How many squares are there?', 'Combien de carrés y a-t-il ?', 'كَمْ مُرَبَّعًا تَرَى؟'],
    triangles: ['How many triangles are there?', 'Combien de triangles y a-t-il ?', 'كَمْ مُثَلَّثًا تَرَى؟'],
    bigger: ['Which number is bigger?', 'Quel nombre est le plus grand ?', 'مَا الْعَدَدُ الْأَكْبَرُ؟'],
    smaller: ['Which number is smaller?', 'Quel nombre est le plus petit ?', 'مَا الْعَدَدُ الْأَصْغَرُ؟'],
    next: ['Which number comes next?', 'Quel nombre vient ensuite ?', 'مَا الْعَدَدُ التَّالِي؟'],
    missing: ['Which number is missing?', 'Quel nombre manque ?', 'مَا الْعَدَدُ النَّاقِصُ؟'],
    add: ['How many altogether?', 'Combien en tout ?', 'كَمْ عَدَدُهَا فِي الْمَجْمُوعِ؟'],
    sub: ['How many are left?', 'Combien en reste-t-il ?', 'كَمْ بَقِيَ مِنْهَا؟'],
    multiply: ['How many in all the groups?', 'Combien dans tous les groupes ?', 'كَمْ عَدَدُهَا فِي كُلِّ الْمَجْمُوعَاتِ مَعًا؟'],
    share: ['Share equally. How many in each group?', 'Partage à parts égales. Combien par groupe ?', 'لِنُقَسِّمْهَا بِالتَّسَاوِي. كَمْ فِي كُلِّ مَجْمُوعَةٍ؟'],
    half: ['What is half of #?', 'Quelle est la moitié de # ?', 'مَا نِصْفُ الْعَدَدِ #؟'],
    quarter: ['What is a quarter of #?', 'Quel est le quart de # ?', 'مَا رُبْعُ الْعَدَدِ #؟'],
    tens: ['Which number do these tens and ones make?', 'Quel nombre forment ces dizaines et unités ?', 'مَا الْعَدَدُ الَّذِي تُكَوِّنُهُ هَذِهِ الْعَشَرَاتُ وَالْآحَادُ؟']
  };
  var icons = {
    bay: ['fish', 'shell'], forest: ['leaf', 'firefly'], peak: ['snowflake', 'footprint'],
    garden: ['berry', 'leaf'], cave: ['crystal', 'star'], reef: ['shell', 'fish'],
    nest: ['leaf', 'berry'], rescue: ['plank', 'footprint'], coop: ['berry', 'star']
  };
  function integer(n) { return Math.floor(Number(n)) || 0; }

  function make(level, step, scene, lang, seed) {
    level = Math.max(1, Math.min(10, integer(level)));
    step = Math.max(0, integer(step));
    var ix = lang === 'fr' ? 1 : lang === 'ar' ? 2 : 0;
    // Keep the puzzle independent of the selected language.
    var state = (integer(seed) ^ (step + 1) * 2654435761 ^ level * 65537) >>> 0;
    function pick(lo, hi) {
      state = (1664525 * state + 1013904223) >>> 0;
      return lo + Math.floor((hi - lo + 1) * state / 4294967296);
    }
    function shuffle(arr) {
      for (var i = arr.length - 1; i > 0; i--) {
        var j = pick(0, i), swap = arr[i];
        arr[i] = arr[j];
        arr[j] = swap;
      }
      return arr;
    }
    function text(key) { return phrases[key][ix]; }
    var destinations = icons[scene] || icons.bay;
    var q = {kind: '', icon: destinations[pick(0, 1)], a: 0, b: 0, op: '', items: [],
             display: '', prompt: '', tokens: [], answer: 0, choices: []};
    function question(key, tokens) {
      q.prompt = text(key);
      q.tokens = tokens || [key];
    }
    function options(min, max, preferred) {
      var n = level === 1 ? 2 : 3, nearby = [], pool = [], i;
      function add(x) {
        if (x >= min && x <= max && x !== q.answer && pool.indexOf(x) === -1) pool.push(x);
      }
      for (i = 0; preferred && i < preferred.length; i++) add(preferred[i]);
      for (i = 1; i < 4; i++) {
        nearby.push(q.answer - i, q.answer + i);
      }
      shuffle(nearby).forEach(add);
      for (i = min; pool.length < n - 1 && i <= max; i++) add(i);
      q.choices = shuffle([q.answer].concat(pool.slice(0, n - 1)));
    }
    function count(n, max) {
      q.kind = 'count';
      q.a = q.answer = n;
      question('count');
      options(1, max);
    }
    function shapes(max, colours) {
      q.kind = colours ? 'colours' : 'shapes';
      var names = shuffle(colours ? ['red','blue'] : ['circle', 'square', 'triangle']);
      q.op = names[0];
      q.a = pick(Math.min(max, 4), max);
      q.answer = pick(1, q.a - 1);
      for (var i = 0; i < q.a; i++) {
        q.items.push(i < q.answer ? q.op : names[pick(1, names.length - 1)]);
      }
      shuffle(q.items);
      question(colours ? q.op : q.op + 's');
      options(1, max, [q.a]);
    }
    function compare(max, measure) {
      q.kind = measure ? 'measure' : 'compare';
      q.a = pick(1, max);
      q.b = pick(1, max - 1);
      if (q.b >= q.a) q.b++;
      var big = !!pick(0, 1);
      q.op = big ? '>' : '<';
      q.answer = big ? Math.max(q.a, q.b) : Math.min(q.a, q.b);
      q.choices = [q.a, q.b];
      question(measure ? (big ? 'longer' : 'shorter') : (big ? 'bigger' : 'smaller'));
    }
    function sequence(max, stride, backwards, end) {
      q.kind = 'sequence';
      var gap = end ? 3 : pick(1, 2);
      var start = pick(0, Math.floor(max / stride) - 3) * stride;
      if (backwards) start += 3 * stride;
      q.a = start;
      q.b = backwards ? -stride : stride;
      for (var i = 0; i < 4; i++) {
        if (i === gap) {
          q.answer = start + i * q.b;
          q.items.push('?');
        } else {
          q.items.push(start + i * q.b);
        }
      }
      q.display = q.items.join('   ');
      question(end ? 'next' : 'missing');
      q.tokens = q.tokens.concat(q.items.slice(0, end ? 3 : 4).map(function (item) {
        return item === '?' ? 'what' : item;
      }));
      options(0, max, shuffle([q.answer - stride, q.answer + stride, q.answer + 2 * stride, q.answer - 2 * stride]));
    }
    function arithmetic(a, b, sub, max, missing) {
      q.kind = missing ? 'missing' : sub ? 'sub' : 'add';
      q.op = sub ? '−' : '+';
      q.a = a;
      q.b = missing ? (sub ? a - b : a + b) : b;
      q.answer = missing ? b : sub ? a - b : a + b;
      var word = sub ? 'minus' : 'plus';
      if (missing) {
        q.display = a + ' ' + q.op + ' ? = ' + q.b;
        question('missing', ['missing', a, word, 'what', 'is', q.b]);
      } else {
        q.display = a + ' ' + q.op + ' ' + q.b + ' = ?';
        question(q.kind, [a, word, b, 'equals']);
      }
      options(0, max);
    }
    function sums(max, sub, missing, total) {
      var limit = total || pick(max === 5 ? 2 : max === 10 ? 5 : 11, max);
      var part = pick(1, Math.min(limit - 1, 10));
      arithmetic(sub ? limit : limit - part, part, sub, max, missing);
    }
    function tens() {
      q.kind = 'tens';
      q.a = pick(1, 9);
      q.b = pick(1, 9);
      q.answer = q.a * 10 + q.b;
      q.display = (q.a * 10) + ' + ' + q.b + ' = ?';
      q.op = '+';
      question('tens', [q.a * 10, 'plus', q.b, 'equals']);
      options(10, 99, shuffle([q.answer + 10, q.answer - 10, q.b * 10 + q.a]));
    }
    function groups(kind, groups, size) {
      q.kind = kind;
      var total = groups * size;
      if (kind === 'multiply') {
        q.a = groups;
        q.b = size;
        q.op = '×';
        q.display = q.a + ' × ' + q.b + ' = ?';
        q.answer = total;
        question(kind, [q.a, 'times', q.b, 'equals']);
        options(1, 20, [q.a + q.b, total - groups]);
      } else {
        q.a = total;
        q.b = groups;
        q.op = '÷';
        q.answer = size;
        if (kind === 'fraction') {
          var part = groups === 2 ? 'half' : 'quarter';
          q.display = (groups === 2 ? '½' : '¼') + ' × ' + total + ' = ?';
          question(part, [part, total]);
          q.prompt = q.prompt.replace('#', total);
        } else {
          q.display = total + ' ÷ ' + groups + ' = ?';
          question(kind, [total, 'divided', groups, 'equals']);
        }
        options(1, total, [groups]);
      }
    }
    var turn = step % 10;
    if (scene === 'nest' && step < 3) {
      count(step + 1, 3);
      q.icon = ['leaf', 'firefly', 'egg'][step];
      question('nest' + step);
    } else if (scene === 'rescue' && step < 3) {
      arithmetic([3, 5, 2][step], [2, 1, 1][step], step === 1, 5);
      q.icon = ['plank', 'footprint', 'star'][step];
      question('rescue' + step);
    } else if (level === 1) {
      count([1, 2, 3, 1, 3, 2, 3, 1, 2, 3][turn], 3);
    } else if (level === 2) {
      if (turn === 4) shapes(5, true);
      else if (turn === 7) shapes(5);
      else count([3, 4, 5, 2, 0, 4, 1, 0, 3, 5][turn], 5);
    } else if (level === 3) {
      if (turn === 2 || turn === 7) compare(10);
      else if (turn === 4) shapes(8);
      else if (turn === 6) shapes(9, true);
      else if (turn === 8) compare(7, true);
      else count([6, 7, 0, 8, 0, 9, 0, 0, 0, 10][turn], 10);
    } else if (level === 4) {
      if (turn === 1) shapes(10, true);
      else if (turn === 4) compare(8, true);
      else if (turn === 6) shapes(10);
      else if (turn === 8) compare(10);
      else sequence(10, turn === 7 || turn === 9 ? 2 : 1, turn === 3 || turn === 5, turn < 4 || turn === 7);
    } else if (level === 5) {
      if (turn === 8) arithmetic(pick(2, 5), 0, true, 5, false);
      else sums(5, turn % 2 === 1, false);
    } else if (level === 6) {
      if (turn === 4 || turn === 9) sums(10, turn === 9, true, 10);
      else if (turn === 7) arithmetic(5, 5, true, 10, false);
      else sums(10, turn % 2 === 1, false, turn > 5 ? 10 : 0);
    } else if (level === 7) {
      if (turn === 0 || turn === 2 || turn === 4 || turn === 8) count(turn === 8 ? 20 : 11 + 3 * (turn / 2) + pick(0, 2), 20);
      else if (turn === 3 || turn === 7) sequence(20, turn === 3 ? 1 : 2, turn === 7, false);
      else sums(10, turn === 5 || turn === 9, true, 10);
    } else if (level === 8) {
      sums(20, turn % 2 === 1, turn === 6 || turn === 9);
    } else if (level === 9) {
      if (turn === 0 || turn === 3 || turn === 6 || turn === 8) tens();
      else sequence(100, [1, 1, 2, 1, 5, 10, 1, 2, 1, 10][turn], turn === 7, turn === 1 || turn === 4);
    } else {
      var tasks = ['multiply', 'share', 'fraction', 'multiply', 'share', 'fraction', 'multiply', 'share', 'fraction', 'multiply'];
      var kind = tasks[turn];
      var groupCount = (turn === 0 || turn === 1 || turn === 2) ? 2 : kind === 'fraction' ? 4 : pick(2, 4);
      groups(kind, groupCount, pick(2, 5));
    }
    return q;
  }
  root.Maths = {make: make};
}(window));
