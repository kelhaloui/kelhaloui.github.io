/* Each Edge TTS recording in a language pack is an independently decodable mono MP3. */
(function (root) {
  'use strict';
  var index={"ar":{"0":[0,0,11232],"1":[0,11232,12528],"2":[0,23760,11808],"3":[0,35568,11232],"4":[0,46800,11232],"5":[0,58032,11232],"6":[0,69264,11232],"7":[0,80496,11232],"8":[0,91728,12240],"9":[0,103968,11232],"10":[0,115200,11232],"11":[0,126432,12816],"12":[0,139248,12960],"13":[0,152208,13968],"14":[0,166176,14256],"15":[0,180432,13536],"16":[0,193968,13536],"17":[0,207504,13824],"18":[0,221328,14976],"19":[0,236304,13680],"20":[0,249984,12384],"21":[0,262368,16704],"22":[0,279072,16128],"23":[0,295200,17136],"24":[0,312336,16704],"25":[0,329040,16416],"26":[0,345456,16128],"27":[0,361584,16272],"28":[0,377856,18000],"29":[0,395856,16272],"30":[0,412128,12240],"31":[0,424368,17136],"32":[0,441504,16848],"33":[0,458352,17424],"34":[0,475776,17424],"35":[0,493200,16992],"36":[0,510192,16704],"37":[0,526896,16992],"38":[0,543888,18288],"39":[0,562176,16704],"40":[0,578880,12096],"41":[0,590976,16992],"42":[1,0,16560],"43":[1,16560,17280],"44":[1,33840,17280],"45":[1,51120,16704],"46":[1,67824,16560],"47":[1,84384,16704],"48":[1,101088,17856],"49":[1,118944,16416],"50":[1,135360,11808],"51":[1,147168,16560],"52":[1,163728,16416],"53":[1,180144,16992],"54":[1,197136,16560],"55":[1,213696,16272],"56":[1,229968,15984],"57":[1,245952,16416],"58":[1,262368,17712],"59":[1,280080,16128],"60":[1,296208,11952],"61":[1,308160,16416],"62":[1,324576,15840],"63":[1,340416,16848],"64":[1,357264,16272],"65":[1,373536,16128],"66":[1,389664,15840],"67":[1,405504,16272],"68":[1,421776,17424],"69":[1,439200,15984],"70":[1,455184,12096],"71":[1,467280,16416],"72":[1,483696,16272],"73":[1,499968,16848],"74":[1,516816,16416],"75":[1,533232,16128],"76":[1,549360,15840],"77":[2,0,16128],"78":[2,16128,17712],"79":[2,33840,15984],"80":[2,49824,12528],"81":[2,62352,17280],"82":[2,79632,16704],"83":[2,96336,17568],"84":[2,113904,17136],"85":[2,131040,16992],"86":[2,148032,16704],"87":[2,164736,16992],"88":[2,181728,18144],"89":[2,199872,16848],"90":[2,216720,11808],"91":[2,228528,16560],"92":[2,245088,16128],"93":[2,261216,16992],"94":[2,278208,16416],"95":[2,294624,16416],"96":[2,311040,15840],"97":[2,326880,16272],"98":[2,343152,17424],"99":[2,360576,15984],"100":[2,376560,11232],"plus":[2,387792,11232],"minus":[2,399024,11232],"times":[2,410256,12960],"divided":[2,423216,13392],"equals":[2,436608,13536],"what":[2,450144,12240],"is":[2,462384,11664],"half":[2,474048,14256],"quarter":[2,488304,14400],"nest0":[2,502704,21600],"nest1":[2,524304,18288],"nest2":[2,542592,20592],"rescue0":[3,0,37872],"rescue1":[3,37872,37728],"rescue2":[3,75600,35280],"count":[3,110880,12384],"circles":[3,123264,14112],"squares":[3,137376,14544],"triangles":[3,151920,14832],"bigger":[3,166752,14832],"smaller":[3,181584,14976],"next":[3,196560,14976],"missing":[3,211536,15408],"blue":[3,226944,18432],"red":[3,245376,18288],"shorter":[3,263664,15840],"longer":[3,279504,16272],"t0":[3,295776,41616],"t1":[3,337392,43056],"t2":[3,380448,13680],"t3":[3,394128,17424],"t4":[3,411552,21888],"t5":[3,433440,23040],"t6":[3,456480,26640],"t7":[4,0,37152],"t8":[4,37152,37728],"t9":[4,74880,33840],"t10":[4,108720,27936],"t11":[4,136656,32112],"t12":[4,168768,27936],"t13":[4,196704,24192],"t14":[4,220896,25920],"t15":[4,246816,24624],"t16":[4,271440,23904],"t17":[4,295344,19440],"t18":[4,314784,26352],"t19":[4,341136,20592],"t20":[4,361728,27360],"t21":[4,389088,28224],"t22":[4,417312,27072],"t23":[4,444384,26784],"t24":[5,0,27648],"t25":[5,27648,29664],"t26":[5,57312,32544],"t27":[5,89856,24480],"t28":[5,114336,28080],"t29":[5,142416,26496],"t30":[5,168912,37152],"t31":[5,206064,37440],"t32":[5,243504,35424],"t33":[5,278928,27936],"t34":[5,306864,31248],"t35":[5,338112,29232],"t36":[5,367344,21744],"t37":[5,389088,32544],"t38":[5,421632,27360],"t39":[6,0,29232],"t40":[6,29232,36720]},"en":{"0":[0,0,5760],"1":[0,5760,5040],"2":[0,10800,4896],"3":[0,15696,5616],"4":[0,21312,5184],"5":[0,26496,5760],"6":[0,32256,6192],"7":[0,38448,5904],"8":[0,44352,5040],"9":[0,49392,5472],"10":[0,54864,5328],"11":[0,60192,6192],"12":[0,66384,6048],"13":[0,72432,7200],"14":[0,79632,7200],"15":[0,86832,7200],"16":[0,94032,7488],"17":[0,101520,7632],"18":[0,109152,6336],"19":[0,115488,7056],"20":[0,122544,6192],"21":[0,128736,7776],"22":[0,136512,8208],"23":[0,144720,7632],"24":[0,152352,7200],"25":[0,159552,7920],"26":[0,167472,8496],"27":[0,175968,8208],"28":[0,184176,7344],"29":[0,191520,7920],"30":[0,199440,6192],"31":[0,205632,7920],"32":[0,213552,7632],"33":[0,221184,7776],"34":[0,228960,7344],"35":[0,236304,8064],"36":[0,244368,8496],"37":[0,252864,7920],"38":[0,260784,7488],"39":[0,268272,7632],"40":[0,275904,6192],"41":[0,282096,7776],"42":[0,289872,7632],"43":[0,297504,7920],"44":[0,305424,7344],"45":[0,312768,7920],"46":[0,320688,8352],"47":[0,329040,7920],"48":[0,336960,7632],"49":[0,344592,7776],"50":[0,352368,6048],"51":[0,358416,7632],"52":[0,366048,7488],"53":[0,373536,7776],"54":[0,381312,7200],"55":[0,388512,7920],"56":[0,396432,8496],"57":[1,0,7920],"58":[1,7920,7488],"59":[1,15408,7488],"60":[1,22896,6624],"61":[1,29520,8064],"62":[1,37584,7776],"63":[1,45360,8064],"64":[1,53424,7632],"65":[1,61056,8496],"66":[1,69552,8928],"67":[1,78480,8352],"68":[1,86832,7776],"69":[1,94608,7920],"70":[1,102528,6768],"71":[1,109296,8496],"72":[1,117792,8352],"73":[1,126144,8496],"74":[1,134640,7920],"75":[1,142560,8640],"76":[1,151200,9216],"77":[1,160416,8928],"78":[1,169344,8064],"79":[1,177408,8496],"80":[1,185904,5472],"81":[1,191376,6912],"82":[1,198288,6768],"83":[1,205056,7056],"84":[1,212112,6624],"85":[1,218736,7344],"86":[1,226080,7776],"87":[1,233856,7344],"88":[1,241200,6912],"89":[1,248112,6912],"90":[1,255024,6336],"91":[1,261360,7776],"92":[1,269136,7488],"93":[1,276624,7776],"94":[1,284400,7200],"95":[1,291600,7920],"96":[1,299520,8352],"97":[1,307872,8064],"98":[1,315936,7488],"99":[1,323424,7632],"100":[1,331056,8064],"plus":[1,339120,5040],"minus":[1,344160,6624],"times":[1,350784,5760],"divided":[1,356544,8496],"equals":[1,365040,8064],"what":[1,373104,7344],"is":[1,380448,6480],"half":[1,386928,8640],"quarter":[1,395568,11088],"nest0":[2,0,12960],"nest1":[2,12960,17424],"nest2":[2,30384,11664],"rescue0":[2,42048,26208],"rescue1":[2,68256,26496],"rescue2":[2,94752,27216],"count":[2,121968,9072],"circles":[2,131040,12528],"squares":[2,143568,11952],"triangles":[2,155520,12816],"bigger":[2,168336,10512],"smaller":[2,178848,11376],"next":[2,190224,11952],"missing":[2,202176,10800],"blue":[2,212976,9360],"red":[2,222336,8928],"shorter":[2,231264,9792],"longer":[2,241056,9936],"t0":[2,250992,33120],"t1":[2,284112,37008],"t2":[2,321120,8496],"t3":[2,329616,11808],"t4":[2,341424,13104],"t5":[2,354528,20736],"t6":[2,375264,18288],"t7":[3,0,27936],"t8":[3,27936,27792],"t9":[3,55728,26928],"t10":[3,82656,25632],"t11":[3,108288,21168],"t12":[3,129456,21456],"t13":[3,150912,24192],"t14":[3,175104,17856],"t15":[3,192960,16992],"t16":[3,209952,14976],"t17":[3,224928,13536],"t18":[3,238464,14832],"t19":[3,253296,13536],"t20":[3,266832,20880],"t21":[3,287712,20592],"t22":[3,308304,19152],"t23":[3,327456,20736],"t24":[3,348192,23040],"t25":[3,371232,27792],"t26":[4,0,22464],"t27":[4,22464,20304],"t28":[4,42768,26640],"t29":[4,69408,26064],"t30":[4,95472,27072],"t31":[4,122544,31680],"t32":[4,154224,27504],"t33":[4,181728,16416],"t34":[4,198144,32112],"t35":[4,230256,25632],"t36":[4,255888,19872],"t37":[4,275760,31536],"t38":[4,307296,24336],"t39":[4,331632,28080],"t40":[4,359712,28512]},"fr":{"0":[0,0,5040],"1":[0,5040,3024],"2":[0,8064,3744],"3":[0,11808,4320],"4":[0,16128,5184],"5":[0,21312,6192],"6":[0,27504,5328],"7":[0,32832,5472],"8":[0,38304,4896],"9":[0,43200,4896],"10":[0,48096,5040],"11":[0,53136,4752],"12":[0,57888,4752],"13":[0,62640,5760],"14":[0,68400,5760],"15":[0,74160,4896],"16":[0,79056,5760],"17":[0,84816,6336],"18":[0,91152,6336],"19":[0,97488,6048],"20":[0,103536,4464],"21":[0,108000,6768],"22":[0,114768,5616],"23":[0,120384,6048],"24":[0,126432,6480],"25":[0,132912,7488],"26":[0,140400,6624],"27":[0,147024,6480],"28":[0,153504,6336],"29":[0,159840,7056],"30":[0,166896,5904],"31":[0,172800,6624],"32":[0,179424,5616],"33":[0,185040,6048],"34":[0,191088,6624],"35":[0,197712,7488],"36":[0,205200,7056],"37":[0,212256,7056],"38":[0,219312,6624],"39":[0,225936,6912],"40":[0,232848,6048],"41":[0,238896,6912],"42":[0,245808,5760],"43":[0,251568,6192],"44":[0,257760,6768],"45":[0,264528,7776],"46":[0,272304,7344],"47":[0,279648,7344],"48":[0,286992,7200],"49":[0,294192,7056],"50":[0,301248,6624],"51":[0,307872,8064],"52":[0,315936,6336],"53":[0,322272,7056],"54":[0,329328,7488],"55":[0,336816,8064],"56":[0,344880,7488],"57":[0,352368,7488],"58":[0,359856,7344],"59":[0,367200,7488],"60":[0,374688,6912],"61":[0,381600,7776],"62":[0,389376,6768],"63":[0,396144,7200],"64":[1,0,7632],"65":[1,7632,8064],"66":[1,15696,8064],"67":[1,23760,7920],"68":[1,31680,7488],"69":[1,39168,8208],"70":[1,47376,7920],"71":[1,55296,8640],"72":[1,63936,7776],"73":[1,71712,8208],"74":[1,79920,8352],"75":[1,88272,8208],"76":[1,96480,8208],"77":[1,104688,9072],"78":[1,113760,8784],"79":[1,122544,9216],"80":[1,131760,5904],"81":[1,137664,6336],"82":[1,144000,6624],"83":[1,150624,7344],"84":[1,157968,8208],"85":[1,166176,8640],"86":[1,174816,8352],"87":[1,183168,8352],"88":[1,191520,7776],"89":[1,199296,8064],"90":[1,207360,8352],"91":[1,215712,7776],"92":[1,223488,8064],"93":[1,231552,8352],"94":[1,239904,9072],"95":[1,248976,8208],"96":[1,257184,8496],"97":[1,265680,9216],"98":[1,274896,9216],"99":[1,284112,9360],"100":[1,293472,4320],"plus":[1,297792,5184],"minus":[1,302976,4032],"times":[1,307008,4320],"divided":[1,311328,8064],"equals":[1,319392,7344],"what":[1,326736,6480],"is":[1,333216,4752],"half":[1,337968,8928],"quarter":[1,346896,8784],"nest0":[1,355680,10800],"nest1":[1,366480,13248],"nest2":[1,379728,12240],"rescue0":[2,0,23040],"rescue1":[2,23040,25344],"rescue2":[2,48384,25056],"count":[2,73440,9792],"circles":[2,83232,11376],"squares":[2,94608,11664],"triangles":[2,106272,12672],"bigger":[2,118944,10368],"smaller":[2,129312,10800],"next":[2,140112,10944],"missing":[2,151056,8784],"blue":[2,159840,7488],"red":[2,167328,8928],"shorter":[2,176256,11808],"longer":[2,188064,11664],"t0":[2,199728,30672],"t1":[2,230400,32688],"t2":[2,263088,8496],"t3":[2,271584,11088],"t4":[2,282672,9072],"t5":[2,291744,18144],"t6":[2,309888,18432],"t7":[2,328320,25488],"t8":[2,353808,27936],"t9":[2,381744,22896],"t10":[3,0,20592],"t11":[3,20592,19728],"t12":[3,40320,20016],"t13":[3,60336,19440],"t14":[3,79776,19440],"t15":[3,99216,14400],"t16":[3,113616,12816],"t17":[3,126432,10800],"t18":[3,137232,11664],"t19":[3,148896,12384],"t20":[3,161280,18576],"t21":[3,179856,17856],"t22":[3,197712,20736],"t23":[3,218448,20160],"t24":[3,238608,20016],"t25":[3,258624,23184],"t26":[3,281808,23904],"t27":[3,305712,19152],"t28":[3,324864,26064],"t29":[3,350928,25056],"t30":[3,375984,25632],"t31":[4,0,27216],"t32":[4,27216,26640],"t33":[4,53856,16272],"t34":[4,70128,27936],"t35":[4,98064,22608],"t36":[4,120672,16992],"t37":[4,137664,26784],"t38":[4,164448,21024],"t39":[4,185472,22608],"t40":[4,208080,29376]}};
  var lines=[["Can we make a cosy nest? Three little games will help this egg hatch.","Préparons un nid douillet. Trois petits jeux aideront cet œuf à éclore.","لِنَبْنِ عُشًّا دَافِئًا. سَتُسَاعِدُنَا ثَلَاثُ أَلْعَابٍ عَلَى فَقْسِ الْبَيْضَةِ."],["A little flag is waving across the water. Let’s build a bridge to reach our friend!","Un drapeau bouge sur l’autre rive. Construisons un pont pour sauver notre ami !","عَلَمٌ صَغِيرٌ يُلَوِّحُ لَنَا مِنْ بَعِيدٍ. لِنَبْنِ جِسْرًا لِنُنْقِذَ صَدِيقَنَا!"],["Your egg hatched!","Ton œuf a éclos !","فَقَسَتِ الْبَيْضَةُ!"],["You saved a little friend!","Tu as sauvé un petit ami !","أَنْقَذْتَ صَدِيقًا صَغِيرًا!"],["Your little friend can stand!","Ton ami tient debout !","صَدِيقُكَ الصَّغِيرُ يَسْتَطِيعُ الْوُقُوفَ!"],["Look! Your friend is following you.","Regarde ! Ton ami te suit.","اُنْظُرْ! صَدِيقُكَ يَتْبَعُكَ."],["Your friend found a path to a secret map!","Ton ami a trouvé un chemin vers une carte secrète !","اِكْتَشَفَ صَدِيقُكَ طَرِيقًا إِلَى خَرِيطَةٍ سِرِّيَّةٍ!"],["The bridge is ready! A little flag waves on the other side.","Le pont est prêt ! Un petit drapeau flotte de l’autre côté.","الْجِسْرُ جَاهِزٌ! يُرَفْرِفُ عَلَمٌ صَغِيرٌ عَلَى الضِّفَّةِ الْأُخْرَى."],["The tracks lead to a cave. Something moves in the dark.","Les traces mènent à une grotte. Quelque chose bouge dans le noir.","تَقُودُنَا الْآثَارُ إِلَى كَهْفٍ. شَيْءٌ مَا يَتَحَرَّكُ فِي الظَّلَامِ."],["The stars light up the cave. Who’s waiting inside?","Les étoiles éclairent la grotte. Qui nous attend ?","أَضَاءَتِ النُّجُومُ الْكَهْفَ. مَنْ يَنْتَظِرُنَا فِي الدَّاخِلِ؟"],["A tiny sneeze. Did you see that puff of smoke?","Un petit éternuement. Tu as vu la fumée ?","عَطْسَةٌ صَغِيرَةٌ! هَلْ رَأَيْتَ الدُّخَانَ؟"],["A little stomp! Can you stomp too?","Un petit boum ! Tape du pied aussi !","صَوْتُ قَدَمٍ صَغِيرَةٍ! هَلْ تَدُقُّ الْأَرْضَ بِقَدَمِكَ؟"],["A little chime. A rainbow appears!","Un tintement. Un arc-en-ciel apparaît !","رَنِينٌ خَفِيفٌ! ظَهَرَ قَوْسُ قُزَحَ!"],["Squeak, squeak! The egg feels cold.","Cui-cui ! La coquille est froide.","صُوصُو! الْقِشْرَةُ بَارِدَةٌ."],["Listen. Is the egg purring?","Écoute. Est-ce que cet œuf ronronne ?","اِسْمَعْ! هَلْ هَذَا صَوْتُ خَرْخَرَةٍ؟"],["Three little claws have scratched the shell.","Trois petites griffes ont rayé la coquille.","ثَلَاثَةُ مَخَالِبَ صَغِيرَةٍ خَدَشَتِ الْقِشْرَةَ."],["A long tail is tapping inside!","Une longue queue tape à l’intérieur !","ذَيْلٌ طَوِيلٌ يَقْرَعُ الْقِشْرَةَ مِنَ الدَّاخِلِ!"],["A shiny horn is peeking out!","Une corne brillante apparaît !","قَرْنٌ لَامِعٌ يُطِلُّ مِنَ الْبَيْضَةِ!"],["A little orange beak pokes through!","Un petit bec orange apparaît !","مِنْقَارٌ بُرْتُقَالِيٌّ صَغِيرٌ يُطِلُّ مِنَ الْبَيْضَةِ!"],["A furry paw is reaching out!","Une patte toute douce dépasse !","مِخْلَبٌ نَاعِمٌ يُطِلُّ مِنَ الْبَيْضَةِ!"],["Two wings stretch out. Who is it?","Deux ailes se déplient. Qui est-ce ?","جَنَاحَانِ يَنْفَتِحَانِ. مَنْ يَا تُرَى؟"],["Little green spikes! Who is it?","Des pointes vertes ! Qui est-ce ?","أَشْوَاكٌ خَضْرَاءُ صَغِيرَةٌ! مَنْ يَا تُرَى؟"],["A rainbow mane! Who is it?","Une crinière arc-en-ciel ! Qui est-ce ?","شَعْرٌ بِأَلْوَانِ الطَّيْفِ! مَنْ يَا تُرَى؟"],["Black and white feathers! Who is it?","Des plumes noires et blanches ! Qui est-ce ?","رِيشٌ أَبْيَضُ وَأَسْوَدُ! مَنْ يَا تُرَى؟"],["Whiskers and a tiny meow! Who is it?","Des moustaches et un miaou ! Qui est-ce ?","شَوَارِبُ وَمُوَاءٌ خَافِتٌ! مَنْ يَا تُرَى؟"],["A glowing star lies beside our nest. Who left it?","Une étoile brille près du nid. Qui l’a laissée ?","نَجْمَةٌ تَلْمَعُ قُرْبَ الْعُشِّ. مَنْ تَرَكَهَا؟"],["Two more stars lead to a bush. Achoo!","Deux étoiles nous guident vers un buisson. Atchoum !","نَجْمَتَانِ تَقُودَانِنَا إِلَى شُجَيْرَةٍ. مَنْ عَطَسَ؟"],["A little dragon is drawing your friend in stars!","Un petit dragon dessine ton ami avec des étoiles !","تِنِّينٌ صَغِيرٌ يَرْسُمُ صَدِيقَكَ بِالنُّجُومِ!"],["We waved at the empty lighthouse. It blinked back!","On a salué le phare désert. Il a clignoté en retour !","لَوَّحْنَا لِلْمَنَارَةِ الْخَالِيَةِ فَرَدَّتْ عَلَيْنَا بِوَمْضَةٍ!"],["The light points to a bottle. There’s a map inside.","La lumière montre une bouteille. Elle contient une carte.","يُشِيرُ الضَّوْءُ إِلَى زُجَاجَةٍ بِدَاخِلِهَا خَرِيطَةٌ."],["The map leads to a hidden door. Someone is tapping!","La carte mène à une porte secrète. Quelqu’un frappe !","تَقُودُ الْخَرِيطَةُ إِلَى بَابٍ خَفِيٍّ. هُنَاكَ مَنْ يَطْرُقُ الْبَابَ!"],["A penguin fixed the light but got stuck. You found the way out!","Un manchot a réparé le phare. Tu lui as montré la sortie !","أَصْلَحَ الْبِطْرِيقُ الْمَنَارَةَ وَعَلِقَ فِيهَا. سَاعَدْتَهُ عَلَى الْخُرُوجِ!"],["A pink hoofprint! Why are the flowers turning grey?","Une empreinte rose ! Pourquoi les fleurs deviennent-elles grises ?","أَثَرُ حَافِرٍ وَرْدِيٍّ! لِمَاذَا تَفْقِدُ الْأَزْهَارُ أَلْوَانَهَا؟"],["Drops of colour lead to a sleeping cloud.","Des gouttes de couleur mènent à un nuage endormi.","قَطَرَاتٌ مُلَوَّنَةٌ تَقُودُنَا إِلَى سَحَابَةٍ نَائِمَةٍ."],["A unicorn tickles the cloud. Rainbow rain paints every flower!","Une licorne chatouille le nuage. La pluie colore les fleurs !","يُدَغْدِغُ وَحِيدُ الْقَرْنِ السَّحَابَةَ فَتُمْطِرُ أَلْوَانًا عَلَى الزُّهُورِ!"],["Boom, boom. The ground shakes under our feet.","Boum, boum. Le sol tremble sous nos pieds.","دُمْ دُمْ! الْأَرْضُ تَهْتَزُّ تَحْتَ أَقْدَامِنَا."],["A row of shells jumps each time we hear the sound.","Une rangée de coquillages saute à chaque bruit.","تَقْفِزُ الْأَصْدَافُ كُلَّمَا سَمِعْنَا الصَّوْتَ."],["A dinosaur is learning to dance. Stomp with your new friend!","Un dinosaure apprend à danser. Tape du pied avec lui !","دِينَاصُورٌ يَتَعَلَّمُ الرَّقْصَ. حَرِّكْ قَدَمَيْكَ مَعَهُ!"],["The moon has vanished from the pond. Where is it?","La lune a disparu de l’étang. Où est-elle ?","اِخْتَفَى الْقَمَرُ مِنَ الْبِرْكَةِ. أَيْنَ هُوَ؟"],["A little tail sweeps the water. The stars wobble too!","Une queue frôle l’eau. Les étoiles dansent aussi !","ذَيْلٌ صَغِيرٌ يُلَامِسُ الْمَاءَ فَتَهْتَزُّ النُّجُومُ أَيْضًا!"],["A kitten stops splashing. Look, the moon is back!","Le chaton cesse de patauger. Regarde, la lune est revenue !","تَوَقَّفَتِ الْقِطَّةُ عَنِ اللَّعِبِ بِالْمَاءِ. اُنْظُرْ، عَادَ الْقَمَرُ!"]];
  var names={"plus":["plus","plusse","زَائِدُ"],"minus":["minus","moins","نَاقِصُ"],"times":["times","fois","مَضْرُوبٌ فِي"],"divided":["divided by","divisé par","مَقْسُومٌ عَلَى"],"equals":["equals what?","ça fait combien ?","يُسَاوِي كَمْ؟"],"what":["what number","quel nombre","أَيُّ عَدَدٍ"],"is":["equals","égale","يُسَاوِي"],"half":["What is half of","Quelle est la moitié de","مَا نِصْفُ الْعَدَدِ"],"quarter":["What is one quarter of","Quel est le quart de","مَا رُبْعُ الْعَدَدِ"],"nest0":["Count the leaves for the nest.","Compte les feuilles pour le nid.","هَيَّا نَعُدُّ أَوْرَاقَ الشَّجَرِ لِلْعُشِّ."],"nest1":["How many fireflies light up the nest?","Combien de lucioles éclairent le nid ?","كَمْ يَرَاعَةً تُضِيءُ الْعُشَّ؟"],"nest2":["Count the taps on the egg.","Compte les coups sur la coquille.","هَيَّا نَعُدُّ النَّقَرَاتِ عَلَى الْبَيْضَةِ."],"rescue0":["Three planks and two more. How many in all?","Trois planches et deux de plus. Combien en tout ?","ثَلَاثَةُ أَلْوَاحٍ وَلَوْحَانِ آخَرَانِ. كَمْ لَوْحًا فِي الْمَجْمُوعِ؟"],"rescue1":["One of five tracks fades. How many are left?","Une des cinq traces s’efface. Combien en reste-t-il ?","اِخْتَفَى أَثَرٌ وَاحِدٌ مِنْ خَمْسَةِ آثَارٍ. كَمْ أَثَرًا بَقِيَ؟"],"rescue2":["Two stars and one more. How many light the way?","Deux étoiles et une autre. Combien éclairent le chemin ?","نَجْمَتَانِ وَنَجْمَةٌ أُخْرَى. كَمْ نَجْمَةً تُضِيءُ الطَّرِيقَ؟"],"count":["How many are there?","Combien y en a-t-il ?","كَمْ عَدَدُهَا؟"],"circles":["How many circles are there?","Combien de cercles y a-t-il ?","كَمْ دَائِرَةً تَرَى؟"],"squares":["How many squares are there?","Combien de carrés y a-t-il ?","كَمْ مُرَبَّعًا تَرَى؟"],"triangles":["How many triangles are there?","Combien de triangles y a-t-il ?","كَمْ مُثَلَّثًا تَرَى؟"],"bigger":["Which number is bigger?","Quel nombre est le plus grand ?","مَا الْعَدَدُ الْأَكْبَرُ؟"],"smaller":["Which number is smaller?","Quel nombre est le plus petit ?","مَا الْعَدَدُ الْأَصْغَرُ؟"],"next":["Which number comes next?","Quel nombre vient ensuite ?","مَا الْعَدَدُ التَّالِي؟"],"missing":["Which number is missing?","Quel nombre manque ?","مَا الْعَدَدُ النَّاقِصُ؟"],"blue":["How many are blue?","Combien sont bleus ?","كَمْ عَدَدُ الْأَشْكَالِ الزَّرْقَاءِ؟"],"red":["How many are red?","Combien sont rouges ?","كَمْ عَدَدُ الْأَشْكَالِ الْحَمْرَاءِ؟"],"shorter":["Which row is shorter?","Quelle rangée est la plus courte ?","أَيُّ الصَّفَّيْنِ أَقْصَرُ؟"],"longer":["Which row is longer?","Quelle rangée est la plus longue ?","أَيُّ الصَّفَّيْنِ أَطْوَلُ؟"]};
  var code={en:'en-GB',fr:'fr-FR',ar:'ar-LY'}, pos={en:0,fr:1,ar:2};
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
      req.open('GET', 'sound/edge/'+file+'.mp3?v=1.5.1', true);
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
  // Brief tactile footsteps and a sparkle at the end of the path.
  var effects=[];
  function steps(flying,quiet){
    if(!ac||ac.state!=='running')return;
    function hit(when,from,to,level,len){
      var tone=ac.createOscillator(),gain=ac.createGain(),at=ac.currentTime+when;
      tone.frequency.setValueAtTime(from,at);tone.frequency.exponentialRampToValueAtTime(to,at+len);
      gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(level*(quiet ? .32:1),at+.009);
      gain.gain.exponentialRampToValueAtTime(.0001,at+len);
      tone.connect(gain);gain.connect(ac.destination);tone.start(at);tone.stop(at+len+.01);
      tone.onended=function(){tone.disconnect();gain.disconnect()};effects.push(tone)
    }
    try{
      for(var i=0;i<6;i++)hit(.14+i*.23,flying?370:171+i%2*44,flying?640:80,.039,flying ? .18:.092);
      hit(1.56,600,1280,.043,.19);hit(1.69,950,1610,.035,.24)
    }catch(_){}
  }
  function stop(){
    while(effects.length)try{effects.pop().stop()}catch(_){}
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
      if(k.charAt(0)==='?'&&root.Questions){
        var id=k.slice(1);
        loc=root.Questions.offsets[lang][id];
        if(loc)written=root.Questions.labels[id][pos[lang]];
      }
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
  root.voice={prepare:function(lang){fetchPack(lang+'walk0',function(){})},steps:steps,say:say,stop:stop,arabicCaption:arabicCaption};
}(window));
