/* Counting pieces. Each SVG owns its gradients so rows can mix and repeat pieces. */
(function (root) {
  'use strict';
  var serial = 0;
  root.itemArt = function (name) {
    var id = 'wi-piece-' + (++serial) + '-';
    var n = 0, defs = '', s = '';
    function paint(colours, linear) {
      var key = id + (++n), tag = linear ? 'linearGradient' : 'radialGradient';
      var stops = colours.split(' '), out = '';
      for (var k = 0; k < stops.length; k++) {
        out += '<stop offset="' + Math.round(100 * k / (stops.length - 1)) + '%" stop-color="#' + stops[k] + '"/>';
      }
      defs += '<' + tag + ' id="' + key + '" ' + (linear ? 'x1="26%" y1="0%" x2="57%" y2="100%"' : 'cx="34%" cy="21%" r="81%"') + '>' + out + '</' + tag + '>';
      return 'url(#' + key + ')';
    }
    function tint(c) { return c === 'none' || c.indexOf('url(') === 0 ? c : '#' + c; }
    function edge(colour, width) {
      return colour ? ' stroke="' + tint(colour) + '" stroke-width="' + width + '"' : '';
    }
    function path(d, colour, stroke, width, alpha) {
      s += '<path d="' + d + '" fill="' + tint(colour) + '"' + edge(stroke, width) + (alpha ? ' opacity="' + alpha + '"' : '') + '/>';
    }
    function line(d,c,w,a) { path(d,'none',c,w,a); }
    function oval(x,y,rx,ry,c,angle,stroke,w,alpha) {
      s += '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + tint(c) + '"' + (angle ? ' transform="rotate(' + angle + ' ' + x + ' ' + y + ')"' : '') + edge(stroke,w) + (alpha ? ' opacity="' + alpha + '"' : '') + '/>';
    }
    function gleam(x,y,rx,ry,r) { oval(x,y,rx,ry,'ffffff',r || -28,null,0,0.87); }
    function softShadow(y,w,h) { oval(50,y,w,h || 4,'281655',0,null,0,0.15); }
    function box(x,y,w,h,r,fill,stroke,sw) {
      s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + tint(fill) + '"' + edge(stroke,sw) + '/>';
    }
    function pair(draw) {
      draw();
      s += '<g transform="translate(100 0) scale(-1 1)">';
      draw();
      s += '</g>';
    }
    var a, b, c, i, d;
    switch (name) {
      case 'leaf':
        softShadow(91,31);
        path('M18 77C3 49 17 24 45 18Q70 13 84 6Q88 3 90 10C97 54 81 82 52 86Q33 89 18 77Z',
          paint('f0fc77 a9ec32 51c91c 0a983d 08703e'),'11633f',3.5);
        path('M20 77Q58 55 86 13Q99 85 48 84Q33 84 20 77Z',paint('8add1d 43bd22 07863a 046542',true));
        path('M16 60Q10 28 48 20Q77 15 86 9Q75 20 45 28Q21 35 16 60Z','ebff85');
        line('M10 91Q16 80 33 68Q66 45 81 20','236a31',7);
        line('M25 72Q21 51 34 37M43 59Q38 46 51 31M61 43Q62 32 67 26M33 68Q56 76 68 65M53 52Q66 57 78 45','cefc50',3.4);
        line('M10 90Q17 79 34 67Q66 44 81 20','e1fc66',4.5);
        oval(70,66,7,8,paint('d9fffb 46d998 0c9266'),19,'157557',1.4);
        gleam(68,63,2.9,2.1);
        break;
      case 'firefly':
        softShadow(94,21);
        a = paint('ffffff bdfbff 80d5fa 48a4e5');
        pair(function () {
          line('M43 28Q38 11 26 10','2d3564',4.5);
          oval(25,10,5.7,5.7,'ffcc26',0,'aa5214',1.8);
          gleam(24,8,2,1.5);
          path('M45 60C22 19 0 31 6 48Q10 61 45 60Z',a,'275595',2.6);
          path('M43 58Q7 48 8 68C10 83 29 77 43 58Z',a,'275595',2.6);
          line('M12 45Q13 37 23 42M14 64Q17 60 25 61','ffffff',3);
        });
        oval(50,69,24,25,paint('fffde5 fff872 ffda14 f99c05'),0,'9d4b1d',3);
        path('M27 62Q30 40 50 41Q71 40 73 62Q51 73 27 62Z',paint('8483e9 433a87 191d52'),'20204f',2.3);
        line('M29 63Q52 73 71 63','fff797',2.5);
        gleam(39,74,5,3,-32);
        oval(50,39,25,21,paint('928be7 6057b0 373472 1e2054'),0,'191945',3);
        pair(function () {
          oval(40,39,6,8,'fffdf8');
          oval(41,40,3.6,5.4,'270f35');
          gleam(40,38,1.9,1.9);
          oval(33,47,4,2.6,'fa84a7');
        });
        line('M46 49Q50 54 54 49','ffffff',2.5);
        gleam(41,26,5,2.8);
        break;
      case 'egg':
        softShadow(93,22,3.5);
        path('M44 10Q50 -1 56 10L65 34L89 44Q100 50 89 56L65 66L56 90Q50 101 44 90L35 66L11 56Q0 50 11 44L35 34Z',
          paint('ffffc9 ffef40 ffc200 ff8c04 eb5510'),'a7480a',3);
        path('M50 10L59 40L88 50L59 57L50 89L42 57L11 50L42 40Z','fff260');
        path('M50 12L42 41L12 50L50 50Z','fffde2');
        path('M50 50L87 50L59 57L50 88Z','ffb40c');
        path('M50 26Q50 50 74 50Q50 50 50 74Q50 50 26 50Q50 50 50 26Z','fffefa');
        break;
      case 'plank':
        softShadow(76,44,4);
        path('M5 34L95 31L96 69L91 75L8 75L4 69Z','98401b','713118',3);
        path('M5 32L9 27L37 27L40 32L44 27L91 27L96 33L96 59L90 65L61 65L57 61L54 65L8 65L4 60Z',
          paint('ffdd89 ffb44f e98025 cf601b',true),'763417',3);
        line('M9 34L13 31H34M48 31H89L92 35','ffe9a2',3.6);
        line('M9 45Q34 39 49 43T90 42M10 58Q27 51 50 56T88 56','b55a21',2.6,0.74);
        oval(37,50,10,5,'c25e22',-4);
        oval(37,50,6,2,'ffbb55',-4);
        a=paint('fffbe7 b3b6c6 605b7d');
        pair(function () {
          oval(15,48,5,5,a,0,'6d3b25',2.3);
          gleam(14,46,2,1.3);
        });
        break;
      case 'footprint':
        softShadow(91,29);
        a=paint('ffd795 ee9943 b35927 77331e');
        b=paint('ffda90 e88944 91351d');
        pair(function () {
          oval(36,24,11.6,16,a,-12,'682915',3);
          oval(15,45,10.5,14,a,-25,'682915',3);
        });
        path('M49 45Q37 45 30 57C22 66 10 75 20 86Q25 92 37 88Q50 83 63 88C86 95 93 76 71 58Q63 45 49 45Z',b,'66270f',3);
        line('M29 73Q35 66 40 59Q44 53 50 53','ffe8ad',4.5);
        gleam(31,18,4,5,25);
        gleam(59,18,4.5,5,24);
        gleam(10,41,3.4,4.5,13);
        gleam(80,40,4,4.6,8);
        break;
      case 'fish':
        softShadow(89,35);
        a=paint('ffb032 ff6d11 ef340b cf2245',true);
        path('M30 52C9 30 1 31 7 48Q11 55 6 65C0 84 20 71 32 60Z',a,'a53219',3);
        line('M13 43L23 53M13 66L23 58','ffd06b',3);
        path('M44 36Q32 20 44 15Q59 9 70 27L67 34Z',a,'ae3517',3);
        line('M48 21Q55 18 60 24','ffe98c',3.3);
        path('M45 73Q35 91 54 86Q66 82 65 74Z',a,'ae3517',3);
        path('M23 55C27 30 55 18 76 29C101 42 102 68 77 77Q44 89 23 55Z',
          paint('ffed7a ffc21b ff8a07 ff5e10 f03e13'),'a0340a',3.2);
        path('M39 34Q28 52 38 70L47 76Q33 53 50 29Z',paint('fffcea fff2c7 f99b71',true));
        path('M60 27Q46 52 59 79L69 78Q53 52 71 29Z',paint('ffffff fff4c2 ffaa7a',true));
        path('M53 57C32 46 33 72 53 65Q58 62 53 57Z',a,'b14712',2);
        oval(75,47,10,12,'fffef9');
        oval(77,48,6.8,8.5,'3c202a');
        gleam(75,44,3,3);
        line('M77 63Q82 69 89 62','752136',3.3);
        oval(70,61,5.2,3,'ff8266',0,null,0,0.86);
        gleam(54,33,6,2.8,-18);
        break;
      case 'berry':
        softShadow(94,23,3);
        path('M50 26C21 15 5 35 13 58Q18 75 40 90Q50 98 60 90Q82 75 87 57C94 33 78 15 50 26Z',
          paint('ffb3ae ff5157 f51d3b d20542 9c0035'),'8f1633',3);
        path('M33 27Q13 29 15 49Q16 55 18 56Q17 33 36 31Z','ff9385');
        a=paint('edff63 ffc12f');
        [[27,49],[43,45],[60,48],[76,45],[34,63],[51,61],[68,62],[43,77],[58,76]].forEach(function (p) {
          oval(p[0],p[1],3.1,4.9,'b60526',0,null,0,0.65);
          oval(p[0],p[1]+1,2.5,3.8,a);
        });
        line('M49 25Q52 12 64 7','287120',8);
        line('M48 23Q52 10 62 7','bde942',3);
        path('M50 19Q64 11 82 19L66 25Q76 29 77 37Q60 37 54 31L46 41L40 31Q33 36 22 35Q26 27 34 24L21 17Q38 12 50 19Z',
          paint('e1ff4c 9bd818 299a37 117631',true),'20681e',2.5);
        line('M32 19Q38 18 45 22M58 20L65 18','f5ff92',2.7);
        gleam(25,39,6,2.9,-47);
        break;
      case 'snowflake':
        softShadow(93,24,3);
        a=paint('efffff 96e9ff 48bffa 228ddc',true);
        for (i=0;i<3;i++) {
          c=['1261aa',a,'d6feff'][i];
          for(var r=0;r<6;r++) {
            s+='<g transform="rotate('+(r*60)+' 50 50)">';
            line('M50 50L50 8M38 19L50 30L62 19',c,[13,8,2.45][i]);
            s+='</g>';
          }
        }
        path('M50 32L66 41L66 59L50 68L34 59L34 41Z',paint('fffafa a1f0ff 4fcaff 2082d0'),'136db9',2.4);
        path('M50 39L60 45L60 55L50 61L40 55L40 45Z','e2ffff');
        path('M50 44L56 50L50 56L44 50Z','3ab5ec');
        break;
      case 'shell':
        softShadow(89,29);
        a=paint('ffefe0 ffb4c5 ff689a e84f8b ad2e67',true);
        path('M35 76C9 61 -3 42 13 33Q12 20 29 20Q35 10 50 15Q65 10 71 20Q88 20 87 33C103 42 91 61 65 76L70 84Q50 91 30 84Z',a,'9d2458',3.3);
        b=paint('fffcdf ffc1cb fc6b9d de347c',true);
        pair(function(){
          path('M44 77Q9 53 13 32Q14 17 29 20Q24 41 44 77Z',b,'ce4179',2);
          path('M48 79Q24 44 29 20C32 7 48 10 50 19L50 77Z',b,'da4077',2.3);
          line('M20 39Q16 29 24 27M35 33Q32 17 43 18','fff2e5',4.5);
          line('M10 43Q10 50 19 56','ffd9c9',3.3);
        });
        path('M49 76Q31 7 50 7Q69 7 51 76Z',paint('fffde6 ffbad4 ff77ae d63f72',true),'c94577',2.5);
        line('M47 21Q47 15 50 14','ffffff',3.5);
        path('M34 79Q49 71 66 79L70 85Q50 91 30 85Z',paint('ffe2b6 ff9a8d f9617b',true),'b8355d',2.5);
        break;
      case 'star':
        softShadow(91,33);
        d='M44 12Q50 0 56 12L67 32L89 36Q101 38 92 48L76 64L79 85Q81 96 70 91L50 81L30 91Q19 96 21 85L24 64L8 48Q-1 38 11 36L33 32Z';
        path(d, paint('fff9a2 ffec44 ffd614 fda500 ed7210'),'ad4c03',3.1);
        path('M51 12L60 38L90 40L66 55L73 84L50 66L27 84L35 55L10 40L39 38Z','ffcf15');
        path('M51 12L39 38L10 40L50 50Z','fff67b');
        path('M50 50L27 84L50 70L73 84Z','ffad05');
        path('M50 50L90 40L65 56L73 84Z','ffba00');
        line('M14 43L35 39Q39 38 41 34L48 18','fffce0',5);
        gleam(29,48,5,2.5,-11);
        line('M29 85L46 76','ffda37',3.5);
        break;
      case 'crystal':
        softShadow(92,26);
        path('M18 32L45 6Q49 2 55 6L83 32L73 74L50 96L26 74Z',
          paint('ffcdff e580fb a744f1 5428d5 482099',true),'442293',3.7);
        path('M20 32L46 8L38 35Z','f4cfff');
        path('M38 35L46 8L57 8L64 35L51 28Z','f48ffd');
        path('M57 9L80 32L64 35Z','db72ff');
        path('M20 32L38 35L44 67L28 72Z',paint('cd96ff 9066ff 7951ff',true));
        path('M38 35L51 28L64 35L56 67H44Z',paint('ffccff c55bff 7c3afb',true));
        path('M64 35L80 32L71 72L56 67Z',paint('a847e6 5a25d1',true));
        path('M28 72L44 67L50 93Z','9d73ff');
        path('M44 67L56 67L50 93Z','d692fd');
        line('M24 31L37 33L49 28M39 36L43 55','fff8ff',3.3);
        gleam(34,24,8,3,-44);
        break;
      case 'square':
        softShadow(93,36);
        box(9,9,82,82,9,paint('b3ffff 4dc7ff 2878ed 183fb3'),'163f99',3);
        box(14,14,72,69,6,paint('7cefff 3ea9ff 256fe5',true));
        line('M17 33V23Q17 17 24 17H57','c6faff',5);
        line('M64 17H73','e3fdff',5);
        break;
      case 'triangle':
        softShadow(90,38);
        path('M44 12Q50 2 56 12L94 79Q99 89 87 89H13Q1 89 6 79Z',paint('fff8a7 ffdf29 ffa516 f47705',true),'ad4800',3.2);
        path('M50 14L87 80H13Z',paint('fff992 fff03b ffb307',true));
        line('M21 67L46 23M18 73L17 75','fffbe6',5);
        break;
      case 'block':
        box(1.5,1.5,97,97,9,'078e98','005673',3);
        box(5,5,90,82,7,paint('97fff1 31e5cd 16bab8',true));
        line('M10 30V16Q10 10 16 10H86','d8fff7',5.5);
        path('M95 17V88L90 92H12L22 82H82Z','007393',null,0,0.51);
        break;
      case 'circle':
      case 'red':
      case 'blue':
      default:
        softShadow(92,31,4);
        a = name === 'blue' ? '9beaff 3eafff 1d73ff 1251d8 152d99' : 'ffada6 ff5b54 f82528 da081d b10923';
        oval(50,49,43,43,paint(a),0,name === 'blue' ? '102681' : '990f22',3.3);
        path('M14 49Q18 15 48 11Q67 10 78 25Q37 16 14 49Z','ffffff',null,0,0.2);
        gleam(34,24,11,5.7,-32);
        gleam(22,36,3,3.5,30);
        line('M29 80Q48 94 69 81','ffffff',3,0.23);
    }
    return '<svg width="100%" height="100%" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round"><defs>' + defs + '</defs>' + s + '</svg>';
  };
}(window));
