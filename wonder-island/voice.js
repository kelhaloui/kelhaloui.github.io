/* Each Piper recording in a language pack is an independently decodable mono MP3. */
(function (root) {
  'use strict';
  var index={"ar":{"0":[0,0,9718],"1":[0,9718,10971],"2":[0,20689,10345],"3":[0,31034,12539],"4":[0,43573,10971],"5":[0,54544,10345],"6":[0,64889,10345],"7":[0,75234,10031],"8":[0,85265,14106],"9":[0,99371,9091],"10":[0,108462,8464],"11":[0,116926,15360],"12":[0,132286,16300],"13":[0,148586,18181],"14":[0,166767,17868],"15":[0,184635,17554],"16":[0,202189,17241],"17":[0,219430,17241],"18":[0,236671,21002],"19":[0,257673,15987],"20":[0,273660,12852],"21":[0,286512,22883],"22":[0,309395,23510],"23":[0,332905,21943],"24":[0,354848,21943],"25":[0,376791,21316],"26":[0,398107,21316],"27":[0,419423,21316],"28":[0,440739,23197],"29":[0,463936,20062],"30":[0,483998,11598],"31":[0,495596,24137],"32":[0,519733,20689],"33":[0,540422,21943],"34":[0,562365,23197],"35":[0,585562,21002],"36":[0,606564,20689],"37":[0,627253,21943],"38":[0,649196,24764],"39":[0,673960,20689],"40":[0,694649,11912],"41":[0,706561,21943],"42":[0,728504,24764],"43":[0,753268,23197],"44":[1,0,22883],"45":[1,22883,21316],"46":[1,44199,21943],"47":[1,66142,21629],"48":[1,87771,25078],"49":[1,112849,21943],"50":[1,134792,12539],"51":[1,147331,20062],"52":[1,167393,21943],"53":[1,189336,20689],"54":[1,210025,21316],"55":[1,231341,19749],"56":[1,251090,20062],"57":[1,271152,19749],"58":[1,290901,22883],"59":[1,313784,17868],"60":[1,331652,11598],"61":[1,343250,20062],"62":[1,363312,21002],"63":[1,384314,20689],"64":[1,405003,20689],"65":[1,425692,19435],"66":[1,445127,20062],"67":[1,465189,19435],"68":[1,484624,22883],"69":[1,507507,18495],"70":[1,526002,12852],"71":[1,538854,22256],"72":[1,561110,22883],"73":[1,583993,22570],"74":[1,606563,23197],"75":[1,629760,21629],"76":[1,651389,20689],"77":[1,672078,21629],"78":[1,693707,25078],"79":[1,718785,20689],"80":[1,739474,11598],"81":[1,751072,20689],"82":[2,0,20376],"83":[2,20376,21002],"84":[2,41378,22570],"85":[2,63948,20376],"86":[2,84324,20062],"87":[2,104386,20689],"88":[2,125075,23824],"89":[2,148899,19749],"90":[2,168648,11598],"91":[2,180246,22256],"92":[2,202502,22570],"93":[2,225072,22883],"94":[2,247955,21629],"95":[2,269584,20062],"96":[2,289646,20376],"97":[2,310022,20689],"98":[2,330711,23824],"99":[2,354535,19435],"100":[2,373970,9718],"plus":[2,383688,10971],"minus":[2,394659,12225],"times":[2,406884,10658],"divided":[2,417542,20062],"equals":[2,437604,15360],"what":[2,452964,11598],"is":[2,464562,13479],"half":[2,478041,18181],"quarter":[2,496222,19122],"nest0":[2,515344,39811],"nest1":[2,555155,30093],"nest2":[2,585248,37303],"rescue0":[2,622551,66456],"rescue1":[2,689007,68336],"rescue2":[3,0,63007],"count":[3,63007,15360],"circles":[3,78367,22570],"squares":[3,100937,19749],"triangles":[3,120686,21316],"bigger":[3,142002,22256],"smaller":[3,164258,21943],"next":[3,186201,21629],"missing":[3,207830,21002],"blue":[3,228832,29153],"red":[3,257985,29153],"shorter":[3,287138,25705],"longer":[3,312843,22883],"t0":[3,335726,82129],"t1":[3,417855,84637],"t2":[3,502492,21943],"t3":[3,524435,31974],"t4":[3,556409,41691],"t5":[3,598100,35109],"t6":[3,633209,54544],"t7":[3,687753,71471],"t8":[4,0,69904],"t9":[4,69904,57365],"t10":[4,127269,44826],"t11":[4,172095,59559],"t12":[4,231654,44826],"t13":[4,276480,33541],"t14":[4,310021,42945],"t15":[4,352966,48588],"t16":[4,401554,47020],"t17":[4,448574,36362],"t18":[4,484936,54230],"t19":[4,539166,38243],"t20":[4,577409,44199],"t21":[4,621608,49528],"t22":[4,671136,45453],"t23":[4,716589,44513],"t24":[5,0,48901],"t25":[5,48901,51722],"t26":[5,100623,58305],"t27":[5,158928,46707],"t28":[5,205635,61753],"t29":[5,267388,55798],"t30":[5,323186,69590],"t31":[5,392776,74606],"t32":[5,467382,67709],"t33":[5,535091,61753],"t34":[5,596844,65515],"t35":[5,662359,49842],"t36":[5,712201,42632],"t37":[6,0,58305],"t38":[6,58305,45453],"t39":[6,103758,60813],"t40":[6,164571,69277]},"en":{"0":[0,0,11912],"1":[0,11912,10031],"2":[0,21943,8464],"3":[0,30407,9718],"4":[0,40125,9718],"5":[0,49843,10971],"6":[0,60814,12539],"7":[0,73353,10658],"8":[0,84011,10971],"9":[0,94982,10031],"10":[0,105013,8464],"11":[0,113477,11912],"12":[0,125389,11285],"13":[0,136674,15987],"14":[0,152661,15047],"15":[0,167708,14106],"16":[0,181814,13793],"17":[0,195607,15047],"18":[0,210654,14106],"19":[0,224760,16614],"20":[0,241374,11912],"21":[0,253286,15987],"22":[0,269273,16927],"23":[0,286200,15987],"24":[0,302187,17554],"25":[0,319741,17241],"26":[0,336982,18495],"27":[0,355477,16927],"28":[0,372404,16927],"29":[0,389331,17241],"30":[0,406572,12852],"31":[0,419424,15360],"32":[0,434784,15987],"33":[0,450771,15987],"34":[0,466758,17868],"35":[0,484626,18495],"36":[0,503121,20062],"37":[0,523183,17554],"38":[0,540737,16927],"39":[0,557664,18495],"40":[0,576159,11912],"41":[0,588071,16927],"42":[0,604998,17554],"43":[0,622552,15047],"44":[0,637599,16614],"45":[0,654213,18181],"46":[0,672394,19435],"47":[0,691829,17241],"48":[0,709070,15987],"49":[0,725057,15987],"50":[0,741044,13479],"51":[0,754523,15673],"52":[1,0,16614],"53":[1,16614,17868],"54":[1,34482,17868],"55":[1,52350,17868],"56":[1,70218,19749],"57":[1,89967,17241],"58":[1,107208,18495],"59":[1,125703,17241],"60":[1,142944,14420],"61":[1,157364,16300],"62":[1,173664,17868],"63":[1,191532,18181],"64":[1,209713,17868],"65":[1,227581,18808],"66":[1,246389,22883],"67":[1,269272,19122],"68":[1,288394,18495],"69":[1,306889,17554],"70":[1,324443,13479],"71":[1,337922,17554],"72":[1,355476,16614],"73":[1,372090,18808],"74":[1,390898,18181],"75":[1,409079,18495],"76":[1,427574,21002],"77":[1,448576,18495],"78":[1,467071,17241],"79":[1,484312,18808],"80":[1,503120,11598],"81":[1,514718,15047],"82":[1,529765,15987],"83":[1,545752,15360],"84":[1,561112,15987],"85":[1,577099,15047],"86":[1,592146,18495],"87":[1,610641,16300],"88":[1,626941,15987],"89":[1,642928,16614],"90":[1,659542,13479],"91":[1,673021,16927],"92":[1,689948,18181],"93":[1,708129,18808],"94":[1,726937,18808],"95":[1,745745,19749],"96":[2,0,21002],"97":[2,21002,18808],"98":[2,39810,18181],"99":[2,57991,18181],"100":[2,76172,15360],"plus":[2,91532,12225],"minus":[2,103757,12852],"times":[2,116609,14106],"divided":[2,130715,17554],"equals":[2,148269,17554],"what":[2,165823,15673],"is":[2,181496,15047],"half":[2,196543,16614],"quarter":[2,213157,22570],"nest0":[2,235727,26018],"nest1":[2,261745,34795],"nest2":[2,296540,26018],"rescue0":[2,322558,46393],"rescue1":[2,368951,46707],"rescue2":[2,415658,47334],"count":[2,462992,17241],"circles":[2,480233,23824],"squares":[2,504057,20689],"triangles":[2,524746,22570],"bigger":[2,547316,18181],"smaller":[2,565497,19749],"next":[2,585246,22883],"missing":[2,608129,20689],"blue":[2,628818,17554],"red":[2,646372,15360],"shorter":[2,661732,18808],"longer":[2,680540,17241],"t0":[2,697781,64261],"t1":[3,0,73352],"t2":[3,73352,18495],"t3":[3,91847,23824],"t4":[3,115671,26645],"t5":[3,142316,34482],"t6":[3,176798,34482],"t7":[3,211280,53603],"t8":[3,264883,56425],"t9":[3,321308,48901],"t10":[3,370209,45767],"t11":[3,415976,36676],"t12":[3,452652,39811],"t13":[3,492463,44826],"t14":[3,537289,30093],"t15":[3,567382,36676],"t16":[3,604058,29153],"t17":[3,633211,27272],"t18":[3,660483,29153],"t19":[3,689636,29466],"t20":[3,719102,38557],"t21":[4,0,39184],"t22":[4,39184,33228],"t23":[4,72412,37930],"t24":[4,110342,38557],"t25":[4,148899,52036],"t26":[4,200935,42005],"t27":[4,242940,38243],"t28":[4,281183,54230],"t29":[4,335413,51722],"t30":[4,387135,49842],"t31":[4,436977,62694],"t32":[4,499671,46393],"t33":[4,546064,34168],"t34":[4,580232,63007],"t35":[4,643239,50155],"t36":[4,693394,42005],"t37":[5,0,59873],"t38":[5,59873,43886],"t39":[5,103759,54544],"t40":[5,158303,51096]},"fr":{"0":[0,0,13374],"1":[0,13374,11702],"2":[0,25076,12120],"3":[0,37196,16300],"4":[0,53496,12956],"5":[0,66452,13374],"6":[0,79826,14210],"7":[0,94036,14210],"8":[0,108246,12120],"9":[0,120366,12956],"10":[0,133322,13374],"11":[0,146696,14210],"12":[0,160906,17136],"13":[0,178042,12956],"14":[0,190998,18390],"15":[0,209388,17554],"16":[0,226942,13374],"17":[0,240316,16300],"18":[0,256616,15046],"19":[0,271662,19644],"20":[0,291306,17554],"21":[0,308860,18390],"22":[0,327250,18390],"23":[0,345640,22151],"24":[0,367791,24241],"25":[0,392032,23405],"26":[0,415437,23823],"27":[0,439260,21315],"28":[0,460575,25495],"29":[0,486070,25495],"30":[0,511565,13374],"31":[0,524939,24659],"32":[0,549598,22151],"33":[0,571749,24241],"34":[0,595990,26331],"35":[0,622321,25495],"36":[0,647816,25495],"37":[0,673311,26331],"38":[0,699642,20897],"39":[0,720539,24241],"40":[0,744780,17554],"41":[1,0,22987],"42":[1,22987,16300],"43":[1,39287,22569],"44":[1,61856,26331],"45":[1,88187,21733],"46":[1,109920,22987],"47":[1,132907,25913],"48":[1,158820,25077],"49":[1,183897,25077],"50":[1,208974,14628],"51":[1,223602,20062],"52":[1,243664,18390],"53":[1,262054,19226],"54":[1,281280,22151],"55":[1,303431,23405],"56":[1,326836,25495],"57":[1,352331,23823],"58":[1,376154,23405],"59":[1,399559,22987],"60":[1,422546,17136],"61":[1,439682,22151],"62":[1,461833,20062],"63":[1,481895,20480],"64":[1,502375,24241],"65":[1,526616,24659],"66":[1,551275,25495],"67":[1,576770,24241],"68":[1,601011,23405],"69":[1,624416,22151],"70":[1,646567,26331],"71":[1,672898,27167],"72":[1,700065,23405],"73":[1,723470,27585],"74":[1,751055,28003],"75":[2,0,25495],"76":[2,25495,25077],"77":[2,50572,25913],"78":[2,76485,26749],"79":[2,103234,28003],"80":[2,131237,14210],"81":[2,145447,22987],"82":[2,168434,18390],"83":[2,186824,22151],"84":[2,208975,24659],"85":[2,233634,28839],"86":[2,262473,28003],"87":[2,290476,28839],"88":[2,319315,22151],"89":[2,341466,25913],"90":[2,367379,26331],"91":[2,393710,27167],"92":[2,420877,22987],"93":[2,443864,24659],"94":[2,468523,35108],"95":[2,503631,28421],"96":[2,532052,28421],"97":[2,560473,31346],"98":[2,591819,28839],"99":[2,620658,30511],"100":[2,651169,11284],"plus":[2,662453,12120],"minus":[2,674573,12956],"times":[2,687529,11702],"divided":[2,699231,21733],"equals":[2,720964,18390],"what":[2,739354,17972],"is":[2,757326,12956],"half":[3,0,23823],"quarter":[3,23823,22151],"nest0":[3,45974,30511],"nest1":[3,76485,34690],"nest2":[3,111175,35526],"rescue0":[3,146701,53498],"rescue1":[3,200199,67709],"rescue2":[3,267908,71471],"count":[3,339379,23823],"circles":[3,363202,31764],"squares":[3,394966,30093],"triangles":[3,425059,35526],"bigger":[3,460585,27585],"smaller":[3,488170,29675],"next":[3,517845,29675],"missing":[3,547520,22569],"blue":[3,570089,18808],"red":[3,588897,22151],"shorter":[3,611048,31346],"longer":[3,642394,31346],"t0":[3,673740,87353],"t1":[4,0,84427],"t2":[4,84427,28003],"t3":[4,112430,38870],"t4":[4,151300,29257],"t5":[4,180557,48483],"t6":[4,229040,62275],"t7":[4,291315,75650],"t8":[4,366965,75232],"t9":[4,442197,66455],"t10":[4,508652,61857],"t11":[4,570509,49319],"t12":[4,619828,51409],"t13":[4,671237,46393],"t14":[4,717630,48901],"t15":[5,0,43049],"t16":[5,43049,39288],"t17":[5,82337,33854],"t18":[5,116191,33854],"t19":[5,150045,41377],"t20":[5,191422,45557],"t21":[5,236979,44303],"t22":[5,281282,56842],"t23":[5,338124,60604],"t24":[5,398728,47647],"t25":[5,446375,60604],"t26":[5,506979,58932],"t27":[5,565911,61440],"t28":[5,627351,80248],"t29":[6,0,76904],"t30":[6,76904,75232],"t31":[6,152136,77322],"t32":[6,229458,75232],"t33":[6,304690,50991],"t34":[6,355681,76486],"t35":[6,432167,59350],"t36":[6,491517,45975],"t37":[6,537492,71471],"t38":[6,608963,60186],"t39":[6,669149,62275],"t40":[7,0,73978]}};
  var lines=[["Can we make a cosy nest? Three little games will help this egg hatch.","Préparons un nid douillet. Trois petits jeux aideront cet œuf à éclore.","لِنَبْنِ عُشًّا دَافِئًا. سَتُسَاعِدُنَا ثَلَاثُ أَلْعَابٍ عَلَى فَقْسِ الْبَيْضَةِ."],["A little flag is waving across the water. Let’s build a bridge to reach our friend!","Un drapeau bouge sur l’autre rive. Construisons un pont pour sauver notre ami !","عَلَمٌ صَغِيرٌ يُلَوِّحُ لَنَا مِنْ بَعِيدٍ. لِنَبْنِ جِسْرًا لِنُنْقِذَ صَدِيقَنَا!"],["Your egg hatched!","Ton œuf a éclos !","فَقَسَتِ الْبَيْضَةُ!"],["You saved a little friend!","Tu as sauvé un petit ami !","أَنْقَذْتَ صَدِيقًا صَغِيرًا!"],["Your little friend can stand!","Ton ami tient debout !","صَدِيقُكَ الصَّغِيرُ يَسْتَطِيعُ الْوُقُوفَ!"],["Look! Your friend is following you.","Regarde ! Ton ami te suit.","اُنْظُرْ! صَدِيقُكَ يَتْبَعُكَ."],["Your friend found a path to a secret map!","Ton ami a trouvé un chemin vers une carte secrète !","اِكْتَشَفَ صَدِيقُكَ طَرِيقًا إِلَى خَرِيطَةٍ سِرِّيَّةٍ!"],["The bridge is ready! A little flag waves on the other side.","Le pont est prêt ! Un petit drapeau flotte de l’autre côté.","الْجِسْرُ جَاهِزٌ! يُرَفْرِفُ عَلَمٌ صَغِيرٌ عَلَى الضِّفَّةِ الْأُخْرَى."],["The tracks lead to a cave. Something moves in the dark.","Les traces mènent à une grotte. Quelque chose bouge dans le noir.","تَقُودُنَا الْآثَارُ إِلَى كَهْفٍ. شَيْءٌ مَا يَتَحَرَّكُ فِي الظَّلَامِ."],["The stars light up the cave. Who’s waiting inside?","Les étoiles éclairent la grotte. Qui nous attend ?","أَضَاءَتِ النُّجُومُ الْكَهْفَ. مَنْ يَنْتَظِرُنَا فِي الدَّاخِلِ؟"],["A tiny sneeze. Did you see that puff of smoke?","Un petit éternuement. Tu as vu la fumée ?","عَطْسَةٌ صَغِيرَةٌ! هَلْ رَأَيْتَ الدُّخَانَ؟"],["A little stomp! Can you stomp too?","Un petit boum ! Tape du pied aussi !","صَوْتُ قَدَمٍ صَغِيرَةٍ! هَلْ تَدُقُّ الْأَرْضَ بِقَدَمِكَ؟"],["A little chime. A rainbow appears!","Un tintement. Un arc-en-ciel apparaît !","رَنِينٌ خَفِيفٌ! ظَهَرَ قَوْسُ قُزَحَ!"],["Squeak, squeak! The egg feels cold.","Cui-cui ! La coquille est froide.","صُوصُو! الْقِشْرَةُ بَارِدَةٌ."],["Listen. Is the egg purring?","Écoute. Est-ce que cet œuf ronronne ?","اِسْمَعْ! هَلْ هَذَا صَوْتُ خَرْخَرَةٍ؟"],["Three little claws have scratched the shell.","Trois petites griffes ont rayé la coquille.","ثَلَاثَةُ مَخَالِبَ صَغِيرَةٍ خَدَشَتِ الْقِشْرَةَ."],["A long tail is tapping inside!","Une longue queue tape à l’intérieur !","ذَيْلٌ طَوِيلٌ يَقْرَعُ الْقِشْرَةَ مِنَ الدَّاخِلِ!"],["A shiny horn is peeking out!","Une corne brillante apparaît !","قَرْنٌ لَامِعٌ يُطِلُّ مِنَ الْبَيْضَةِ!"],["A little orange beak pokes through!","Un petit bec orange apparaît !","مِنْقَارٌ بُرْتُقَالِيٌّ صَغِيرٌ يُطِلُّ مِنَ الْبَيْضَةِ!"],["A furry paw is reaching out!","Une patte toute douce dépasse !","مِخْلَبٌ نَاعِمٌ يُطِلُّ مِنَ الْبَيْضَةِ!"],["Two wings stretch out. Who is it?","Deux ailes se déplient. Qui est-ce ?","جَنَاحَانِ يَنْفَتِحَانِ. مَنْ يَا تُرَى؟"],["Little green spikes! Who is it?","Des pointes vertes ! Qui est-ce ?","أَشْوَاكٌ خَضْرَاءُ صَغِيرَةٌ! مَنْ يَا تُرَى؟"],["A rainbow mane! Who is it?","Une crinière arc-en-ciel ! Qui est-ce ?","شَعْرٌ بِأَلْوَانِ الطَّيْفِ! مَنْ يَا تُرَى؟"],["Black and white feathers! Who is it?","Des plumes noires et blanches ! Qui est-ce ?","رِيشٌ أَبْيَضُ وَأَسْوَدُ! مَنْ يَا تُرَى؟"],["Whiskers and a tiny meow! Who is it?","Des moustaches et un miaou ! Qui est-ce ?","شَوَارِبُ وَمُوَاءٌ خَافِتٌ! مَنْ يَا تُرَى؟"],["A glowing star lies beside our nest. Who left it?","Une étoile brille près du nid. Qui l’a laissée ?","نَجْمَةٌ تَلْمَعُ قُرْبَ الْعُشِّ. مَنْ تَرَكَهَا؟"],["Two more stars lead to a bush. Achoo!","Deux étoiles nous guident vers un buisson. Atchoum !","نَجْمَتَانِ تَقُودَانِنَا إِلَى شُجَيْرَةٍ. مَنْ عَطَسَ؟"],["A little dragon is drawing your friend in stars!","Un petit dragon dessine ton ami avec des étoiles !","تِنِّينٌ صَغِيرٌ يَرْسُمُ صَدِيقَكَ بِالنُّجُومِ!"],["We waved at the empty lighthouse. It blinked back!","On a salué le phare désert. Il a clignoté en retour !","لَوَّحْنَا لِلْمَنَارَةِ الْخَالِيَةِ فَرَدَّتْ عَلَيْنَا بِوَمْضَةٍ!"],["The light points to a bottle. There’s a map inside.","La lumière montre une bouteille. Elle contient une carte.","يُشِيرُ الضَّوْءُ إِلَى زُجَاجَةٍ بِدَاخِلِهَا خَرِيطَةٌ."],["The map leads to a hidden door. Someone is tapping!","La carte mène à une porte secrète. Quelqu’un frappe !","تَقُودُ الْخَرِيطَةُ إِلَى بَابٍ خَفِيٍّ. هُنَاكَ مَنْ يَطْرُقُ الْبَابَ!"],["A penguin fixed the light but got stuck. You found the way out!","Un manchot a réparé le phare. Tu lui as montré la sortie !","أَصْلَحَ الْبِطْرِيقُ الْمَنَارَةَ وَعَلِقَ فِيهَا. سَاعَدْتَهُ عَلَى الْخُرُوجِ!"],["A pink hoofprint! Why are the flowers turning grey?","Une empreinte rose ! Pourquoi les fleurs deviennent-elles grises ?","أَثَرُ حَافِرٍ وَرْدِيٍّ! لِمَاذَا تَفْقِدُ الْأَزْهَارُ أَلْوَانَهَا؟"],["Drops of colour lead to a sleeping cloud.","Des gouttes de couleur mènent à un nuage endormi.","قَطَرَاتٌ مُلَوَّنَةٌ تَقُودُنَا إِلَى سَحَابَةٍ نَائِمَةٍ."],["A unicorn tickles the cloud. Rainbow rain paints every flower!","Une licorne chatouille le nuage. La pluie colore les fleurs !","يُدَغْدِغُ وَحِيدُ الْقَرْنِ السَّحَابَةَ فَتُمْطِرُ أَلْوَانًا عَلَى الزُّهُورِ!"],["Boom, boom. The ground shakes under our feet.","Boum, boum. Le sol tremble sous nos pieds.","دُمْ دُمْ! الْأَرْضُ تَهْتَزُّ تَحْتَ أَقْدَامِنَا."],["A row of shells jumps each time we hear the sound.","Une rangée de coquillages saute à chaque bruit.","تَقْفِزُ الْأَصْدَافُ كُلَّمَا سَمِعْنَا الصَّوْتَ."],["A dinosaur is learning to dance. Stomp with your new friend!","Un dinosaure apprend à danser. Tape du pied avec lui !","دِينَاصُورٌ يَتَعَلَّمُ الرَّقْصَ. حَرِّكْ قَدَمَيْكَ مَعَهُ!"],["The moon has vanished from the pond. Where is it?","La lune a disparu de l’étang. Où est-elle ?","اِخْتَفَى الْقَمَرُ مِنَ الْبِرْكَةِ. أَيْنَ هُوَ؟"],["A little tail sweeps the water. The stars wobble too!","Une queue frôle l’eau. Les étoiles dansent aussi !","ذَيْلٌ صَغِيرٌ يُلَامِسُ الْمَاءَ فَتَهْتَزُّ النُّجُومُ أَيْضًا!"],["A kitten stops splashing. Look, the moon is back!","Le chaton cesse de patauger. Regarde, la lune est revenue !","تَوَقَّفَتِ الْقِطَّةُ عَنِ اللَّعِبِ بِالْمَاءِ. اُنْظُرْ، عَادَ الْقَمَرُ!"]];
  var names={"plus":["plus","plusse","زَائِدُ"],"minus":["minus","moins","نَاقِصُ"],"times":["times","fois","فِي"],"divided":["divided by","divisé par","مَقْسُومٌ عَلَى"],"equals":["equals what?","ça fait combien ?","يُسَاوِي كَمْ؟"],"what":["what number","quel nombre","أَيُّ عَدَدٍ"],"is":["equals","égale","يُسَاوِي"],"half":["What is half of","Quelle est la moitié de","مَا نِصْفُ الْعَدَدِ"],"quarter":["What is one quarter of","Quel est le quart de","مَا رُبْعُ الْعَدَدِ"],"nest0":["Count the leaves for the nest.","Compte les feuilles pour le nid.","هَيَّا نَعُدُّ أَوْرَاقَ الشَّجَرِ لِلْعُشِّ."],"nest1":["How many fireflies light up the nest?","Combien de lucioles éclairent le nid ?","كَمْ يَرَاعَةً تُضِيءُ الْعُشَّ؟"],"nest2":["Count the taps on the egg.","Compte les coups sur la coquille.","هَيَّا نَعُدُّ النَّقَرَاتِ عَلَى الْبَيْضَةِ."],"rescue0":["Three planks and two more. How many in all?","Trois planches et deux de plus. Combien en tout ?","ثَلَاثَةُ أَلْوَاحٍ وَلَوْحَانِ آخَرَانِ. كَمْ لَوْحًا فِي الْمَجْمُوعِ؟"],"rescue1":["One of five tracks fades. How many are left?","Une des cinq traces s’efface. Combien en reste-t-il ?","اِخْتَفَى أَثَرٌ وَاحِدٌ مِنْ خَمْسَةِ آثَارٍ. كَمْ أَثَرًا بَقِيَ؟"],"rescue2":["Two stars and one more. How many light the way?","Deux étoiles et une autre. Combien éclairent le chemin ?","نَجْمَتَانِ وَنَجْمَةٌ أُخْرَى. كَمْ نَجْمَةً تُضِيءُ الطَّرِيقَ؟"],"count":["How many are there?","Combien y en a-t-il ?","كَمْ عَدَدُهَا؟"],"circles":["How many circles are there?","Combien de cercles y a-t-il ?","كَمْ دَائِرَةً تَرَى؟"],"squares":["How many squares are there?","Combien de carrés y a-t-il ?","كَمْ مُرَبَّعًا تَرَى؟"],"triangles":["How many triangles are there?","Combien de triangles y a-t-il ?","كَمْ مُثَلَّثًا تَرَى؟"],"bigger":["Which number is bigger?","Quel nombre est le plus grand ?","مَا الْعَدَدُ الْأَكْبَرُ؟"],"smaller":["Which number is smaller?","Quel nombre est le plus petit ?","مَا الْعَدَدُ الْأَصْغَرُ؟"],"next":["Which number comes next?","Quel nombre vient ensuite ?","مَا الْعَدَدُ التَّالِي؟"],"missing":["Which number is missing?","Quel nombre manque ?","مَا الْعَدَدُ النَّاقِصُ؟"],"blue":["How many are blue?","Combien sont bleus ?","كَمْ عَدَدُ الْأَشْكَالِ الزَّرْقَاءِ؟"],"red":["How many are red?","Combien sont rouges ?","كَمْ عَدَدُ الْأَشْكَالِ الْحَمْرَاءِ؟"],"shorter":["Which row is shorter?","Quelle rangée est la plus courte ?","أَيُّ الصَّفَّيْنِ أَقْصَرُ؟"],"longer":["Which row is longer?","Quelle rangée est la plus longue ?","أَيُّ الصَّفَّيْنِ أَطْوَلُ؟"]};
  var code={en:'en-GB',fr:'fr-FR',ar:'ar-SA'}, pos={en:0,fr:1,ar:2};
  var bank={}, loading={}, ac, current, player, url, utterance, timer=0, cycle=0;
  // Recaps saved before 1.1.1 contain the previous, partly vocalised captions.
  function arabicKey(text) {return text.replace(/[\u064b-\u0652\u0670]/g,'')}
  var arabicLines=Object.create(null);
  lines.forEach(function(line,i){arabicLines[arabicKey(line[2])]=i});
  function arabicCaption(text) {
    var i=arabicLines[arabicKey(text)];
    return i===undefined ? text : lines[i][2];
  }
  function wake() {
    try {
      var Engine = root.AudioContext || root.webkitAudioContext;
      if (!ac && Engine) ac=new Engine();
      if (ac && ac.state==='suspended') {
        var ready=ac.resume();
        if(ready&&ready.catch)ready.catch(function(){});
      }
    }catch(_){}
  }
  document.addEventListener('keydown',wake,true);
  document.addEventListener('touchend',wake,true);
  document.addEventListener('click',wake,true);

  function fetchPack(file, next) {
    if (bank[file]) return next(bank[file]);
    if (loading[file]) { loading[file].push(next); return; }
    loading[file]=[next];
    var req=new XMLHttpRequest();
    function finish(data) {
      var callbacks=loading[file];
      if (!callbacks) return;
      delete loading[file];
      if (data) bank[file]=data;
      callbacks.forEach(function(f){f(data);});
    }
    try {
      req.open('GET', 'sound/piper/'+file+'.mp3?v=1.1.0', true);
      req.responseType='arraybuffer';
      req.timeout=15000;
      req.onload=function(){finish((req.status===200||req.status===0)&&req.response?req.response:null);};
      req.ontimeout=req.onerror=req.onabort=function(){finish(null);};
      req.send();
    } catch(_){ finish(null); }
  }
  function release() {
    if (player) {
      player.onerror=player.onended=null;
      try {player.pause();}catch(_){}
    }
    if (url) { root.URL.revokeObjectURL(url);url=null; }
  }
  function stop(){
    cycle++;
    clearTimeout(timer);
    if(current) {
      current.onended=null;
      try {current.stop();}catch(_){}
      try {current.disconnect();}catch(_){}
      current=null;
    }
    release();
    if(utterance) {
      utterance.onend=utterance.onerror=null;
      try {root.speechSynthesis.cancel();}catch(_){}
      utterance=null;
    }
  }
  function say(lang, tokens, onToken, done) {
    stop();wake();
    var run=cycle, n=0;
    if(!index[lang])lang='en';
    function next(){
      if(run!==cycle)return;
      if(n>=tokens.length){if(done)done();return;}
      var i=n++, t=tokens[i], k=String(t), written=String(t), started=false, finished=false;
      if(t && typeof t==='object'){
        written=t.text||'';
        if(lang==='ar')written=arabicCaption(written);
        for(var j=0;j<lines.length;j++)if(lines[j][pos[lang]]===written){k='t'+j;break;}
      }else if(names[k])written=names[k][pos[lang]];
      var loc=index[lang][k];
      if(k.charAt(0)==='@'&&root.Coach){
        var cue=k.slice(1),span=root.Coach.offsets[lang][cue];
        if(span){loc=['coach',span[0],span[1]];written=root.Coach.words[cue][pos[lang]];}
      }
      function start() {
        if(run===cycle&&!started){started=true;if(onToken)onToken(t,i);}
      }
      function end(){
        if(run!==cycle||finished)return;
        finished=true;
        clearTimeout(timer);
        release();
        if(current)try{current.disconnect();}catch(_){}
        current=null;utterance=null;
        if(n===tokens.length){if(done)done();}
        else timer=setTimeout(next,typeof t==='number'&&typeof tokens[n]==='number'?130:35);
      }
      function nativeVoice(){
        if(run!==cycle||finished)return;
        start();
        try{
          var u=utterance=new root.SpeechSynthesisUtterance(written);
          u.lang=code[lang];u.rate=0.88;
          u.onend=u.onerror=end;
          timer=setTimeout(end,Math.max(3500,written.length*140));
          root.speechSynthesis.speak(u);
        }catch(_){timer=setTimeout(end,400);}
      }
      function tagPlay(bytes){
        if(run!==cycle||finished)return;
        try{
          if(!player)player=new Audio();
          url=root.URL.createObjectURL(new Blob([bytes],{type:'audio/mpeg'}));
          var failed=false;
          function fallback(){if(!failed&&run===cycle&&!finished){failed=true;clearTimeout(timer);release();nativeVoice();}}
          player.onended=end;player.onerror=fallback;
          player.src=url;start();timer=setTimeout(fallback,14000);
          var promise=player.play();
          if(promise&&promise.catch)promise.catch(fallback);
        }catch(_){release();nativeVoice();}
      }
      if(!loc)return nativeVoice();
      fetchPack(lang+loc[0],function(buffer){
        if(run!==cycle||finished)return;
        if(!buffer||buffer.byteLength<loc[1]+loc[2])return nativeVoice();
        var bytes=buffer.slice(loc[1],loc[1]+loc[2]);
        if(!ac||ac.state==='suspended'||ac.state==='closed')return tagPlay(bytes);
        function fallback(){tagPlay(buffer.slice(loc[1],loc[1]+loc[2]));}
        try{
          ac.decodeAudioData(bytes,function(decoded){
            if(run!==cycle||finished)return;
            try{
              current=ac.createBufferSource();
              current.buffer=decoded;current.connect(ac.destination);
              current.onended=end;start();current.start(0);
            }catch(_){fallback();}
          },fallback);
        }catch(_){fallback();}
      });
    }
    next();
  }
  root.voice={say:say,stop:stop,arabicCaption:arabicCaption};
}(window));
