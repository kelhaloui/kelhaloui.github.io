/* Small, self-contained teaching prompts. A hint never changes the fact. */
(function(root){
'use strict';
var labels={"yes":["Yes! You found it!","Bravo, tu as trouvé !","أَحْسَنْتَ! وَجَدْتَ الْجَوَابَ!"],"again":["You tried again and got it!","Tu as réessayé et tu as réussi !","حَاوَلْتَ مِنْ جَدِيدٍ وَنَجَحْتَ!"],"total":["Yes! You found the total!","Bravo, tu as trouvé le total !","مُمْتَازٌ! وَجَدْتَ الْمَجْمُوعَ!"],"left":["Yes! That’s how many are left!","Bravo, c’est ce qui reste !","أَحْسَنْتَ! هَذَا مَا بَقِيَ!"],"share":["Yes! Equal shares!","Bravo, les parts sont égales !","مُمْتَازٌ! الْحِصَصُ مُتَسَاوِيَةٌ!"],"found":["You found the missing number!","Tu as trouvé le nombre manquant !","وَجَدْتَ الْعَدَدَ النَّاقِصَ!"],"counted":["Great counting!","Bravo, tu as bien compté !","أَحْسَنْتَ الْعَدَّ!"],"together":["Let’s check together!","Vérifions ensemble !","هَيَّا نَتَحَقَّقْ مَعًا!"],"look":["Let’s take another look.","Regardons encore.","لِنَنْظُرْ مَرَّةً أُخْرَى."],"start":["Start at","Pars de","نَبْدَأُ مِنْ"],"add":["Count on, one at a time.","Avance d’un en un.","عُدَّ إِلَى الْأَمَامِ وَاحِدًا وَاحِدًا."],"sub":["Count back, one at a time.","Recule d’un en un.","عُدَّ إِلَى الْخَلْفِ وَاحِدًا وَاحِدًا."],"zero":["Take zero away. Nothing changes!","On ne retire rien. Le nombre reste le même.","لَا نَطْرَحُ شَيْئًا. يَبْقَى الْعَدَدُ كَمَا هُوَ."],"missing":["Count the steps between the numbers.","Compte les pas entre les deux nombres.","عُدَّ الْخُطُوَاتِ بَيْنَ الْعَدَدَيْنِ."],"tens":["Count the tens, then the ones.","Compte les dizaines, puis les unités.","عُدَّ الْعَشَرَاتِ ثُمَّ الْآحَادَ."],"multiply":["Add one group at a time.","Ajoute un groupe à la fois.","أَضِفْ مَجْمُوعَةً فِي كُلِّ مَرَّةٍ."],"divide":["Share equally. Count one group.","Partage en parts égales. Compte une part.","وَزِّعْ بِالتَّسَاوِي. عُدَّ مَجْمُوعَةً وَاحِدَةً."],"try":["Your turn!","À toi de jouer !","حَانَ دَوْرُكَ!"],"got":["You did it!","Tu as réussi !","عَمَلٌ رَائِعٌ!"]};
var offsets={"ar":{"yes":[0,27585],"again":[27585,30720],"total":[58305,27899],"left":[86204,29780],"share":[115984,29466],"found":[145450,21943],"counted":[167393,17868],"together":[185261,22883],"look":[208144,25391],"start":[233535,15673],"add":[249208,38870],"sub":[288078,36989],"zero":[325067,45767],"missing":[370834,36989],"tens":[407823,34168],"multiply":[441991,34482],"divide":[476473,49842],"try":[526315,16300],"got":[542615,17554]},"en":{"yes":[0,18495],"again":[18495,21629],"total":[40124,22570],"left":[62694,25078],"share":[87772,22883],"found":[110655,20376],"counted":[131031,15360],"together":[146391,17554],"look":[163945,23510],"start":[187455,14733],"add":[202188,26331],"sub":[228519,28212],"zero":[256731,40751],"missing":[297482,32914],"tens":[330396,29780],"multiply":[360176,26645],"divide":[386821,36676],"try":[423497,12852],"got":[436349,14106]},"fr":{"yes":[0,32600],"again":[32600,28839],"total":[61439,44721],"left":[106160,31764],"share":[137924,40960],"found":[178884,28839],"counted":[207723,35108],"together":[242831,25077],"look":[267908,28839],"start":[296747,12120],"add":[308867,19226],"sub":[328093,21733],"zero":[349826,57678],"missing":[407504,37198],"tens":[444702,42213],"multiply":[486915,30511],"divide":[517426,61857],"try":[579283,18390],"got":[597673,17554]}};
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
