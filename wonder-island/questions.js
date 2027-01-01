// Edge TTS prompts, indexed by pack, byte offset and length.
window.Questions={labels:{
  "age": [
    "How old are you?",
    "Quel âge as-tu ?",
    "كَمْ عُمُرُكَ؟"
  ],
  "egg": [
    "Which little friend is hiding inside?",
    "Quel petit ami se cache dedans ?",
    "أَيُّ صَدِيقٍ صَغِيرٍ يَخْتَبِئُ فِي الدَّاخِلِ؟"
  ],
  "map": [
    "Where next?",
    "Où allons-nous ?",
    "إِلَى أَيْنَ؟"
  ],
  "choose": [
    "Choose your island",
    "Choisis ton île",
    "اِخْتَرْ جَزِيرَتَكَ"
  ],
  "point": [
    "Point to the right number.",
    "Montre le bon nombre.",
    "أَشِرْ إِلَى الْعَدَدِ الصَّحِيحِ."
  ],
  "teamCount": [
    "How many berries can you find?",
    "Combien de baies vois-tu ?",
    "كَمْ حَبَّةَ تُوتٍ تَرَى؟"
  ],
  "teamAdd": [
    "Three berries and two more. How many in all?",
    "Trois baies et deux de plus. Combien en tout ?",
    "ثَلَاثُ حَبَّاتِ تُوتٍ وَحَبَّتَانِ إِضَافِيَّتَانِ. كَمِ الْمَجْمُوعُ؟"
  ],
  "add": [
    "How many altogether?",
    "Combien en tout ?",
    "كَمْ عَدَدُهَا فِي الْمَجْمُوعِ؟"
  ],
  "sub": [
    "How many are left?",
    "Combien en reste-t-il ?",
    "كَمْ بَقِيَ مِنْهَا؟"
  ],
  "multiply": [
    "How many in all the groups?",
    "Combien dans tous les groupes ?",
    "كَمْ عَدَدُهَا فِي كُلِّ الْمَجْمُوعَاتِ مَعًا؟"
  ],
  "share": [
    "Share equally. How many in each group?",
    "Partage à parts égales. Combien par groupe ?",
    "لِنُقَسِّمْهَا بِالتَّسَاوِي. كَمْ فِي كُلِّ مَجْمُوعَةٍ؟"
  ],
  "tens": [
    "Which number do these tens and ones make?",
    "Quel nombre forment ces dizaines et unités ?",
    "مَا الْعَدَدُ الَّذِي تُكَوِّنُهُ هَذِهِ الْعَشَرَاتُ وَالْآحَادُ؟"
  ],
  "review": [
    "Remember this one?",
    "Tu te souviens ?",
    "هَلْ تَتَذَكَّرُ؟"
  ],
  "or": [
    "or",
    "ou bien",
    "أَمْ"
  ],
  "gap": [
    "How many steps from",
    "Combien de pas de",
    "كَمْ خُطْوَةً مِنْ"
  ],
  "to": [
    "to",
    "jusqu’à",
    "إِلَى"
  ],
  "pattern": [
    "What changes at each step?",
    "Qu’est-ce qui change à chaque étape ?",
    "مَا الَّذِي يَتَغَيَّرُ فِي كُلِّ خُطْوَةٍ؟"
  ],
  "half4": [
    "What is half of 4?",
    "Quelle est la moitié de 4 ?",
    "مَا نِصْفُ الْعَدَدِ 4؟"
  ],
  "half6": [
    "What is half of 6?",
    "Quelle est la moitié de 6 ?",
    "مَا نِصْفُ الْعَدَدِ 6؟"
  ],
  "half8": [
    "What is half of 8?",
    "Quelle est la moitié de 8 ?",
    "مَا نِصْفُ الْعَدَدِ 8؟"
  ],
  "half10": [
    "What is half of 10?",
    "Quelle est la moitié de 10 ?",
    "مَا نِصْفُ الْعَدَدِ 10؟"
  ],
  "quarter8": [
    "What is a quarter of 8?",
    "Quel est le quart de 8 ?",
    "مَا رُبْعُ الْعَدَدِ 8؟"
  ],
  "quarter12": [
    "What is a quarter of 12?",
    "Quel est le quart de 12 ?",
    "مَا رُبْعُ الْعَدَدِ 12؟"
  ],
  "quarter16": [
    "What is a quarter of 16?",
    "Quel est le quart de 16 ?",
    "مَا رُبْعُ الْعَدَدِ 16؟"
  ],
  "quarter20": [
    "What is a quarter of 20?",
    "Quel est le quart de 20 ?",
    "مَا رُبْعُ الْعَدَدِ 20؟"
  ],
  "fishOnly": [
    "How many fish can you see?",
    "Combien de poissons vois-tu ?",
    "كَمْ سَمَكَةً تَرَى؟"
  ],
  "starsOnly": [
    "How many stars can you see?",
    "Combien d’étoiles vois-tu ?",
    "كَمْ نَجْمَةً تَرَى؟"
  ],
  "beforeNum": [
    "Which number comes just before?",
    "Quel nombre vient juste avant ?",
    "مَا الْعَدَدُ الَّذِي يَأْتِي قَبْلَ هَذَا الْعَدَدِ مُبَاشَرَةً؟"
  ],
  "afterNum": [
    "Which number comes just after?",
    "Quel nombre vient juste après ?",
    "مَا الْعَدَدُ الَّذِي يَأْتِي بَعْدَ هَذَا الْعَدَدِ مُبَاشَرَةً؟"
  ],
  "oneMore": [
    "What is one more than this number?",
    "Si tu ajoutes un, combien obtiens-tu ?",
    "إِذَا أَضَفْنَا وَاحِدًا إِلَى هَذَا الْعَدَدِ، فَكَمْ يُصْبِحُ؟"
  ],
  "oneLess": [
    "What is one less than this number?",
    "Si tu enlèves un, combien reste-t-il ?",
    "إِذَا طَرَحْنَا وَاحِدًا مِنْ هَذَا الْعَدَدِ، فَكَمْ يَبْقَى؟"
  ],
  "patternNext": [
    "Which shape comes next?",
    "Quelle forme vient ensuite ?",
    "مَا الشَّكْلُ التَّالِي؟"
  ],
  "doubleNum": [
    "What is double this number?",
    "Quel est le double de ce nombre ?",
    "مَا ضِعْفُ هَذَا الْعَدَدِ؟"
  ],
  "countPairs": [
    "How many in each of two equal groups?",
    "Deux groupes égaux. Combien dans chacun ?",
    "كَمْ فِي كُلِّ مَجْمُوعَةٍ إِذَا قَسَمْنَا بِالتَّسَاوِي بَيْنَ مَجْمُوعَتَيْنِ؟"
  ],
  "makeTen": [
    "How many more do we need to make ten?",
    "Combien faut-il ajouter pour faire dix ?",
    "كَمْ نُضِيفُ لِنَصِلَ إِلَى عَشَرَةٍ؟"
  ],
  "shape0": [
    "A circle!",
    "Un cercle !",
    "دَائِرَةٌ!"
  ],
  "shape1": [
    "A square!",
    "Un carré !",
    "مُرَبَّعٌ!"
  ],
  "shape2": [
    "A triangle!",
    "Un triangle !",
    "مُثَلَّثٌ!"
  ],
  "grow6": [
    "Ready to explore!",
    "En route pour l’aventure !",
    "هَيَّا نَسْتَكْشِفُ الْجَزِيرَةَ!"
  ],
  "grow9": [
    "Look! Your friend has grown!",
    "Regarde, ton ami a grandi !",
    "اُنْظُرْ! لَقَدْ كَبِرَ صَدِيقُكَ!"
  ],
  "grow12": [
    "Your friend can fly!",
    "Ton ami peut voler !",
    "صَدِيقُكَ يَسْتَطِيعُ الطَّيَرَانَ!"
  ],
  "grow18": [
    "You found the magic crown!",
    "Tu as trouvé la couronne magique !",
    "وَجَدْتَ التَّاجَ السِّحْرِيَّ!"
  ],
  "grow27": [
    "Look at that rainbow trail!",
    "Regarde cet arc-en-ciel !",
    "اُنْظُرْ إِلَى قَوْسِ قُزَحَ!"
  ]
},offsets:{"ar":{"age":["ask0",0,11376],"egg":["ask0",11376,23328],"map":["ask0",34704,11232],"choose":["ask0",45936,13824],"point":["ask0",59760,17712],"teamCount":["ask0",77472,15408],"teamAdd":["ask0",92880,38160],"add":["ask0",131040,16704],"sub":["ask0",147744,13392],"multiply":["ask0",161136,21888],"share":["ask0",183024,31104],"tens":["ask0",214128,28368],"review":["ask0",242496,12528],"or":["ask0",255024,11232],"gap":["ask0",266256,13392],"to":["ask0",279648,11232],"pattern":["ask0",290880,20592],"half4":["ask0",311472,15696],"half6":["ask0",327168,15696],"half8":["ask0",342864,16992],"half10":["ask0",359856,15264],"quarter8":["ask0",375120,17136],"quarter12":["ask0",392256,17856],"quarter16":["ask0",410112,17568],"quarter20":["ask0",427680,17136],"fishOnly":["walk0",0,13824],"starsOnly":["walk0",13824,12960],"beforeNum":["walk0",26784,27216],"afterNum":["walk0",54000,27072],"oneMore":["walk0",81072,29664],"oneLess":["walk0",110736,27648],"patternNext":["walk0",138384,14544],"doubleNum":["walk0",152928,16128],"countPairs":["walk0",169056,31968],"makeTen":["walk0",201024,18720],"shape0":["walk0",219744,11232],"shape1":["walk0",230976,11376],"shape2":["walk0",242352,11376],"grow6":["walk0",253728,16128],"grow9":["walk0",269856,23760],"grow12":["walk0",293616,18720],"grow18":["walk0",312336,16560],"grow27":["walk0",328896,16128]},"en":{"age":["ask0",0,8640],"egg":["ask0",8640,16416],"map":["ask0",25056,7344],"choose":["ask0",32400,9216],"point":["ask0",41616,12096],"teamCount":["ask0",53712,13536],"teamAdd":["ask0",67248,26064],"add":["ask0",93312,10368],"sub":["ask0",103680,9504],"multiply":["ask0",113184,12240],"share":["ask0",125424,22608],"tens":["ask0",148032,18000],"review":["ask0",166032,9504],"or":["ask0",175536,4176],"gap":["ask0",179712,10944],"to":["ask0",190656,4320],"pattern":["ask0",194976,12816],"half4":["ask0",207792,10224],"half6":["ask0",218016,11232],"half8":["ask0",229248,10224],"half10":["ask0",239472,10800],"quarter8":["ask0",250272,11376],"quarter12":["ask0",261648,12816],"quarter16":["ask0",274464,13248],"quarter20":["ask0",287712,12672],"fishOnly":["walk0",0,11808],"starsOnly":["walk0",11808,12960],"beforeNum":["walk0",24768,14400],"afterNum":["walk0",39168,13968],"oneMore":["walk0",53136,13536],"oneLess":["walk0",66672,14256],"patternNext":["walk0",80928,11952],"doubleNum":["walk0",92880,11664],"countPairs":["walk0",104544,16848],"makeTen":["walk0",121392,16560],"shape0":["walk0",137952,6336],"shape1":["walk0",144288,5904],"shape2":["walk0",150192,6912],"grow6":["walk0",157104,8496],"grow9":["walk0",165600,17136],"grow12":["walk0",182736,10080],"grow18":["walk0",192816,11664],"grow27":["walk0",204480,11232]},"fr":{"age":["ask0",0,6912],"egg":["ask0",6912,13104],"map":["ask0",20016,5616],"choose":["ask0",25632,8064],"point":["ask0",33696,9792],"teamCount":["ask0",43488,10080],"teamAdd":["ask0",53568,22176],"add":["ask0",75744,6912],"sub":["ask0",82656,9072],"multiply":["ask0",91728,10080],"share":["ask0",101808,23184],"tens":["ask0",124992,15840],"review":["ask0",140832,6768],"or":["ask0",147600,4320],"gap":["ask0",151920,8064],"to":["ask0",159984,5328],"pattern":["ask0",165312,11664],"half4":["ask0",176976,10944],"half6":["ask0",187920,11088],"half8":["ask0",199008,10944],"half10":["ask0",209952,11088],"quarter8":["ask0",221040,10512],"quarter12":["ask0",231552,10512],"quarter16":["ask0",242064,10224],"quarter20":["ask0",252288,8928],"fishOnly":["walk0",0,11088],"starsOnly":["walk0",11088,10080],"beforeNum":["walk0",21168,11088],"afterNum":["walk0",32256,11808],"oneMore":["walk0",44064,16128],"oneLess":["walk0",60192,16416],"patternNext":["walk0",76608,10656],"doubleNum":["walk0",87264,11664],"countPairs":["walk0",98928,21312],"makeTen":["walk0",120240,15264],"shape0":["walk0",135504,5760],"shape1":["walk0",141264,5328],"shape2":["walk0",146592,6480],"grow6":["walk0",153072,9360],"grow9":["walk0",162432,13104],"grow12":["walk0",175536,7920],"grow18":["walk0",183456,11520],"grow27":["walk0",194976,10656]}}};
