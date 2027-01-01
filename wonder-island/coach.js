/* Small, self-contained teaching prompts. A hint never changes the fact. */
(function(root){
'use strict';
var labels={"yes":["Yes! You found it!","Bravo, tu as trouvé !","أَحْسَنْتَ! وَجَدْتَ الْجَوَابَ!"],"again":["You tried again and got it!","Tu as réessayé et tu as réussi !","حَاوَلْتَ مِنْ جَدِيدٍ وَنَجَحْتَ!"],"total":["Yes! You found the total!","Bravo, tu as trouvé le total !","مُمْتَازٌ! وَجَدْتَ الْمَجْمُوعَ!"],"left":["Yes! That’s how many are left!","Bravo, c’est ce qui reste !","أَحْسَنْتَ! هَذَا مَا بَقِيَ!"],"share":["Yes! Equal shares!","Bravo, les parts sont égales !","مُمْتَازٌ! الْحِصَصُ مُتَسَاوِيَةٌ!"],"found":["You found the missing number!","Tu as trouvé le nombre manquant !","وَجَدْتَ الْعَدَدَ النَّاقِصَ!"],"counted":["Great counting!","Bravo, tu as bien compté !","أَحْسَنْتَ الْعَدَّ!"],"together":["Let’s check together!","Vérifions ensemble !","هَيَّا نَتَحَقَّقْ مَعًا!"],"look":["Let’s take another look.","Regardons encore.","لِنَنْظُرْ مَرَّةً أُخْرَى."],"start":["Start at","Pars de","نَبْدَأُ مِنْ"],"add":["Count on, one at a time.","Avance d’un en un.","عُدَّ إِلَى الْأَمَامِ وَاحِدًا وَاحِدًا."],"sub":["Count back, one at a time.","Recule d’un en un.","عُدَّ إِلَى الْخَلْفِ وَاحِدًا وَاحِدًا."],"zero":["Take zero away. Nothing changes!","On ne retire rien. Le nombre reste le même.","لَا نَطْرَحُ شَيْئًا. يَبْقَى الْعَدَدُ كَمَا هُوَ."],"missing":["Count the steps between the numbers.","Compte les pas entre les deux nombres.","عُدَّ الْخُطُوَاتِ بَيْنَ الْعَدَدَيْنِ."],"tens":["Count the tens, then the ones.","Compte les dizaines, puis les unités.","عُدَّ الْعَشَرَاتِ ثُمَّ الْآحَادَ."],"multiply":["Add one group at a time.","Ajoute un groupe à la fois.","أَضِفْ مَجْمُوعَةً فِي كُلِّ مَرَّةٍ."],"divide":["Share equally. Count one group.","Partage en parts égales. Compte une part.","وَزِّعْ بِالتَّسَاوِي. عُدَّ مَجْمُوعَةً وَاحِدَةً."],"try":["Your turn!","À toi de jouer !","حَانَ دَوْرُكَ!"],"got":["You did it!","Tu as réussi !","عَمَلٌ رَائِعٌ!"]};
var offsets={"ar":{"yes":[0,21168],"again":[21168,16272],"total":[37440,22608],"left":[60048,21024],"share":[81072,24912],"found":[105984,15264],"counted":[121248,11952],"together":[133200,15120],"look":[148320,16272],"start":[164592,12384],"add":[176976,22032],"sub":[199008,21744],"zero":[220752,30816],"missing":[251568,19728],"tens":[271296,19152],"multiply":[290448,19584],"divide":[310032,32256],"try":[342288,11232],"got":[353520,12384]},"en":{"yes":[0,14976],"again":[14976,11232],"total":[26208,17568],"left":[43776,18720],"share":[62496,15840],"found":[78336,11088],"counted":[89424,7776],"together":[97200,10368],"look":[107568,10944],"start":[118512,7200],"add":[125712,13680],"sub":[139392,13824],"zero":[153216,23328],"missing":[176544,15408],"tens":[191952,15552],"multiply":[207504,12240],"divide":[219744,20736],"try":[240480,6048],"got":[246528,5904]},"fr":{"yes":[0,10368],"again":[10368,12960],"total":[23328,13392],"left":[36720,11520],"share":[48240,12528],"found":[60768,10656],"counted":[71424,11664],"together":[83088,9792],"look":[92880,8496],"start":[101376,5040],"add":[106416,8064],"sub":[114480,8352],"zero":[122832,22752],"missing":[145584,12672],"tens":[158256,15984],"multiply":[174240,9936],"divide":[184176,22032],"try":[206208,6912],"got":[213120,6912]}};
var words={
  myturn:['My turn!','À moi !','دَوْرِي!'],
  countWithMe:['Let’s count together!','Comptons ensemble !','هَيَّا نَعُدُّ مَعًا!'],
  help:['Show a hint','Un indice','تَلْمِيحٌ'],
  how:['Show me how','Montre-moi','أَرِنِي كَيْفَ'],
  think:['Take your time','Prends ton temps','خُذْ وَقْتَكَ'],
  check:['Let’s work it out','Cherchons ensemble','لِنَحُلَّهَا مَعًا'],
  missing:['How many steps from # to %?','Combien de pas de # à % ?','كَمْ خُطْوَةً مِنْ # إِلَى %؟'],
  add:['Start at #. Count on % more.','Pars de #. Avance de % pas.','اِبْدَأْ مِنْ # وَتَقَدَّمْ بِمِقْدَارِ %.'],
  sub:['Start at #. Count back %.','Pars de #. Recule de % pas.','اِبْدَأْ مِنْ # وَتَرَاجَعْ بِمِقْدَارِ %.'],
  share:['Share # into % equal groups.','Répartis # en % groupes égaux.','وَزِّعْ # عَلَى % مَجْمُوعَاتٍ مُتَسَاوِيَةٍ.'],
  fraction:['Make % equal groups. Count one group.','Fais % parts égales. Compte une part.','كَوِّنْ % مَجْمُوعَاتٍ مُتَسَاوِيَةٍ. عُدَّ عَنَاصِرَ وَاحِدَةٍ مِنْهَا.'],
  multiply:['# groups of %. Add each group.','# groupes de %. Ajoute chaque groupe.','عَدَدُ الْمَجْمُوعَاتِ #. فِي كُلٍّ مِنْهَا %.'],
  fingers:['You can use your fingers.','Tu peux utiliser tes doigts.','يُمْكِنُكَ اسْتِخْدَامُ أَصَابِعِكَ.'],
  review:['Remember this one?','Tu te souviens ?','هَلْ تَتَذَكَّرُ؟'],
  match:['Point to each one as you count.','Montre chaque objet en comptant.','أَشِرْ إِلَى كُلِّ شَيْءٍ وَأَنْتَ تَعُدُّ.'],
  compare:['Look at both groups.','Regarde les deux groupes.','اُنْظُرْ إِلَى الْمَجْمُوعَتَيْنِ.'],
  pattern:['What changes at each step?','Qu’est-ce qui change à chaque étape ?','مَا الَّذِي يَتَغَيَّرُ فِي كُلِّ خُطْوَةٍ؟']
};
function text(k,lg,q){
 var s=(words[k]||labels[k])[lg==='ar'?2:lg==='fr'?1:0];
 return q?s.replace('#',q.a).replace('%',q.b):s
}
function operation(q){return /^(add|sub|missing|multiply|share|fraction|tens)$/.test(q.kind)}
function strategy(q){
 if(q.kind==='sub'&&!q.b)return 'zero';
 if(operation(q))return q.kind;
 return q.kind==='sequence'?'pattern':q.kind==='compare'||q.kind==='measure'?'compare':'match'
}
function cheer(q,s){
 if(s.manual)return 'together';
 if(s.tried>0&&!s.given)return 'again';
 if(s.given)return 'got';
 return ({add:'total',sub:'left',multiply:'total',tens:'total',missing:'found',sequence:'found',fraction:'share',share:'share',count:'counted'})[q.kind]||'yes'
}
// Each entry is a mathematical step, not a fixed duration. The app lights
// the corresponding objects when the recording actually starts.
function steps(q){
 var seq=[],k=q.kind,i;
 if(k==='add'||k==='sub'||k==='missing'){
   var n=k==='missing'?Math.abs(q.b-q.a):q.b;
   if(k==='missing'){for(i=1;i<=n;i++)seq.push(i)}
   else{seq=[q.a];for(i=1;i<=n;i++)seq.push(q.a+(k==='add'?i:-i))}
 }else if(k==='multiply'){for(i=1;i<=q.a;i++)seq.push(i*q.b)}
 else if(k==='tens'){seq=[q.a*10,q.answer]}
 else if(k==='share'||k==='fraction'){for(i=1;i<=q.answer;i++)seq.push(i)}
 return seq
}
function explain(q){
 var name=strategy(q);
 return '@'+(name==='share'||name==='fraction'?'divide':name)
}
root.Coach={words:labels,offsets:offsets,text:text,operation:operation,strategy:strategy,cheer:cheer,steps:steps,explain:explain};
}(window));
