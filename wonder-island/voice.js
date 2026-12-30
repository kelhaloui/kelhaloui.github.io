/* Each range in a language pack is an independently decodable mono MP3. */
(function (root) {
  'use strict';
  var index={"en":{"0":[0,0,3265],"1":[0,3265,2743],"2":[0,6008,2482],"3":[0,8490,2612],"4":[0,11102,2873],"5":[0,13975,3265],"6":[0,17240,3004],"7":[0,20244,3396],"8":[0,23640,2220],"9":[0,25860,3135],"10":[0,28995,2612],"11":[0,31607,3526],"12":[0,35133,3265],"13":[0,38398,3657],"14":[0,42055,3788],"15":[0,45843,3657],"16":[0,49500,3918],"17":[0,53418,4441],"18":[0,57859,3265],"19":[0,61124,3918],"20":[0,65042,3526],"21":[0,68568,4963],"22":[0,73531,4833],"23":[0,78364,4833],"24":[0,83197,5094],"25":[0,88291,5486],"26":[0,93777,5224],"27":[0,99001,5616],"28":[0,104617,4571],"29":[0,109188,5355],"30":[0,114543,3526],"31":[0,118069,4833],"32":[0,122902,4702],"33":[0,127604,4702],"34":[0,132306,5094],"35":[0,137400,5355],"36":[0,142755,5094],"37":[0,147849,5486],"38":[0,153335,4441],"39":[0,157776,5224],"40":[0,163000,3526],"41":[0,166526,4963],"42":[0,171489,4833],"43":[0,176322,4833],"44":[0,181155,5094],"45":[0,186249,5486],"46":[0,191735,5224],"47":[0,196959,5486],"48":[0,202445,4571],"49":[0,207016,5355],"50":[0,212371,3265],"51":[0,215636,4833],"52":[0,220469,4833],"53":[0,225302,4702],"54":[0,230004,5094],"55":[0,235098,5355],"56":[0,240453,5094],"57":[0,245547,5486],"58":[0,251033,4441],"59":[0,255474,5224],"60":[0,260698,3526],"61":[0,264224,5094],"62":[0,269318,5094],"63":[0,274412,4963],"64":[0,279375,5355],"65":[0,284730,5616],"66":[0,290346,5486],"67":[0,295832,5747],"68":[0,301579,4702],"69":[0,306281,5616],"70":[0,311897,4049],"71":[0,315946,5486],"72":[0,321432,5355],"73":[0,326787,5355],"74":[0,332142,5616],"75":[0,337758,6008],"76":[0,343766,5747],"77":[0,349513,6139],"78":[0,355652,5094],"79":[0,360746,5877],"80":[0,366623,2743],"81":[0,369366,4310],"82":[0,373676,4179],"83":[0,377855,4179],"84":[0,382034,4441],"85":[0,386475,4833],"86":[0,391308,4571],"87":[0,395879,4963],"88":[0,400842,3918],"89":[0,404760,4702],"90":[0,409462,3526],"91":[0,412988,4833],"92":[0,417821,4702],"93":[0,422523,4702],"94":[0,427225,4963],"95":[0,432188,5355],"96":[0,437543,5094],"97":[0,442637,5486],"98":[0,448123,4441],"99":[0,452564,5224],"100":[0,457788,4702],"plus":[0,462490,2743],"minus":[0,465233,3396],"times":[0,468629,3657],"divided":[0,472286,5747],"equals":[0,478033,4963],"what":[0,482996,4571],"is":[0,487567,3657],"half":[0,491224,5877],"quarter":[0,497101,8098],"nest0":[0,505199,9535],"nest1":[0,514734,12408],"nest2":[0,527142,8490],"rescue0":[0,535632,17371],"rescue1":[0,553003,16979],"rescue2":[0,569982,19200],"count":[0,589182,6269],"circles":[0,595451,9012],"squares":[0,604463,9012],"triangles":[0,613475,9796],"bigger":[0,623271,7314],"smaller":[0,630585,7967],"next":[0,638552,8751],"missing":[0,647303,7575],"blue":[0,654878,6139],"red":[0,661017,5616],"shorter":[0,666633,7053],"longer":[0,673686,6661],"t0":[10,0,23902],"t1":[10,23902,26514],"t2":[10,50416,5616],"t3":[10,56032,8490],"t4":[10,64522,9535],"t5":[10,74057,12800],"t6":[10,86857,13714],"t7":[10,100571,19461],"t8":[10,120032,19200],"t9":[10,139232,19069],"t10":[10,158301,17502],"t11":[10,175803,14759],"t12":[10,190562,13845],"t13":[10,204407,16065],"t14":[10,220472,10579],"t15":[10,231051,13192],"t16":[10,244243,10710],"t17":[10,254953,10057],"t18":[10,265010,10971],"t19":[10,275981,9143],"t20":[10,285124,12930],"t21":[10,298054,12539],"t22":[10,310593,11494],"t23":[10,322087,13584],"t24":[10,335671,14106],"t25":[10,349777,18286],"t26":[10,368063,14628],"t27":[10,382691,14106],"t28":[10,396797,18547],"t29":[10,415344,17633],"t30":[10,432977,18286],"t31":[10,451263,22726],"t32":[10,473989,18286],"t33":[10,492275,13192],"t34":[10,505467,22988],"t35":[10,528455,18155],"t36":[10,546610,16849],"t37":[10,563459,20506],"t38":[10,583965,16326],"t39":[10,600291,19984],"t40":[10,620275,19461]},"fr":{"0":[0,0,2873],"1":[0,2873,1698],"2":[0,4571,1828],"3":[0,6399,2482],"4":[0,8881,2612],"5":[0,11493,2612],"6":[0,14105,2482],"7":[0,16587,2612],"8":[0,19199,2220],"9":[0,21419,2743],"10":[0,24162,2351],"11":[0,26513,2612],"12":[0,29125,2743],"13":[0,31868,3004],"14":[0,34872,3657],"15":[0,38529,2743],"16":[0,41272,2743],"17":[0,44015,3004],"18":[0,47019,3135],"19":[0,50154,3526],"20":[0,53680,2220],"21":[0,55900,3526],"22":[0,59426,3265],"23":[0,62691,3788],"24":[0,66479,4049],"25":[0,70528,3788],"26":[0,74316,3788],"27":[0,78104,3788],"28":[0,81892,3526],"29":[0,85418,3788],"30":[0,89206,2873],"31":[0,92079,3657],"32":[0,95736,3526],"33":[0,99262,3918],"34":[0,103180,4310],"35":[0,107490,4049],"36":[0,111539,3918],"37":[0,115457,3918],"38":[0,119375,3788],"39":[0,123163,4179],"40":[0,127342,3265],"41":[0,130607,4441],"42":[0,135048,4179],"43":[0,139227,4702],"44":[0,143929,4963],"45":[0,148892,4571],"46":[0,153463,4571],"47":[0,158034,4571],"48":[0,162605,4310],"49":[0,166915,4702],"50":[0,171617,3657],"51":[0,175274,4702],"52":[0,179976,4571],"53":[0,184547,4963],"54":[0,189510,5224],"55":[0,194734,4833],"56":[0,199567,4833],"57":[0,204400,4833],"58":[0,209233,4702],"59":[0,213935,5094],"60":[0,219029,3788],"61":[0,222817,4963],"62":[0,227780,4702],"63":[0,232482,5224],"64":[0,237706,5486],"65":[0,243192,5224],"66":[0,248416,5094],"67":[0,253510,5224],"68":[0,258734,4833],"69":[0,263567,5224],"70":[0,268791,5224],"71":[0,274015,5616],"72":[0,279631,5486],"73":[0,285117,5747],"74":[0,290864,6400],"75":[0,297264,5486],"76":[0,302750,5355],"77":[0,308105,5877],"78":[0,313982,5877],"79":[0,319859,6269],"80":[0,326128,4179],"81":[0,330307,4441],"82":[0,334748,4833],"83":[0,339581,5224],"84":[0,344805,5355],"85":[0,350160,5224],"86":[0,355384,5224],"87":[0,360608,5224],"88":[0,365832,4963],"89":[0,370795,5224],"90":[0,376019,5355],"91":[0,381374,5355],"92":[0,386729,5616],"93":[0,392345,5747],"94":[0,398092,6400],"95":[0,404492,5486],"96":[0,409978,5486],"97":[0,415464,5747],"98":[0,421211,5877],"99":[0,427088,6269],"100":[0,433357,2351],"plus":[0,435708,2743],"minus":[0,438451,2482],"times":[0,440933,2482],"divided":[0,443415,4702],"equals":[0,448117,5616],"what":[0,453733,4049],"is":[0,457782,3135],"half":[0,460917,6269],"quarter":[0,467186,5486],"nest0":[0,472672,7314],"nest1":[0,479986,10188],"nest2":[0,490174,8359],"rescue0":[0,498533,14106],"rescue1":[0,512639,16979],"rescue2":[0,529618,16196],"count":[0,545814,6269],"circles":[0,552083,8620],"squares":[0,560703,8228],"triangles":[0,568931,9143],"bigger":[0,578074,7706],"smaller":[0,585780,7837],"next":[0,593617,7184],"missing":[0,600801,5486],"blue":[0,606287,5486],"red":[0,611773,6008],"shorter":[0,617781,8490],"longer":[0,626271,8098],"t0":[10,0,20506],"t1":[10,20506,22726],"t2":[10,43232,5355],"t3":[10,48587,7967],"t4":[10,56554,6400],"t5":[10,62954,10710],"t6":[10,73664,14890],"t7":[10,88554,17633],"t8":[10,106187,19330],"t9":[10,125517,14498],"t10":[10,140015,14628],"t11":[10,154643,12539],"t12":[10,167182,12539],"t13":[10,179721,10971],"t14":[10,190692,12669],"t15":[10,203361,11755],"t16":[10,215116,10057],"t17":[10,225173,8490],"t18":[10,233663,8359],"t19":[10,242022,8490],"t20":[10,250512,10449],"t21":[10,260961,9926],"t22":[10,270887,13192],"t23":[10,284079,11886],"t24":[10,295965,12016],"t25":[10,307981,14237],"t26":[10,322218,15151],"t27":[10,337369,14890],"t28":[10,352259,18286],"t29":[10,370545,17241],"t30":[10,387786,17241],"t31":[10,405027,18416],"t32":[10,423443,19200],"t33":[10,442643,12016],"t34":[10,454659,18547],"t35":[10,473206,15282],"t36":[10,488488,11755],"t37":[10,500243,17502],"t38":[10,517745,13322],"t39":[10,531067,14106],"t40":[10,545173,19722]},"ar":{"0":[0,0,3788],"1":[0,3788,5355],"2":[0,9143,5486],"3":[0,14629,5877],"4":[0,20506,5355],"5":[0,25861,5094],"6":[0,30955,4310],"7":[0,35265,5224],"8":[0,40489,7053],"9":[0,47542,5486],"10":[0,53028,5486],"11":[0,58514,7837],"12":[0,66351,7706],"13":[0,74057,9273],"14":[0,83330,8620],"15":[0,91950,8490],"16":[0,100440,7575],"17":[0,108015,8751],"18":[0,116766,10579],"19":[0,127345,8882],"20":[0,136227,6792],"21":[0,143019,11886],"22":[0,154905,11494],"23":[0,166399,12277],"24":[0,178676,11363],"25":[0,190039,11102],"26":[0,201141,10710],"27":[0,211851,11363],"28":[0,223214,13453],"29":[0,236667,11886],"30":[0,248553,8098],"31":[0,256651,12800],"32":[0,269451,12669],"33":[0,282120,13453],"34":[0,295573,12539],"35":[0,308112,12408],"36":[0,320520,11886],"37":[0,332406,12539],"38":[0,344945,14628],"39":[0,359573,13192],"40":[0,372765,7314],"41":[0,380079,12539],"42":[0,392618,12277],"43":[0,404895,13061],"44":[0,417956,12147],"45":[0,430103,11886],"46":[0,441989,11494],"47":[0,453483,12147],"48":[0,465630,14237],"49":[0,479867,12669],"50":[0,492536,7314],"51":[0,499850,11755],"52":[0,511605,11494],"53":[0,523099,12408],"54":[0,535507,11494],"55":[0,547001,11233],"56":[0,558234,10710],"57":[0,568944,11494],"58":[0,580438,13584],"59":[0,594022,12016],"60":[0,606038,6139],"61":[0,612177,10971],"62":[0,623148,10841],"63":[0,633989,11624],"64":[0,645613,10710],"65":[0,656323,10449],"66":[0,666772,9926],"67":[0,676698,10710],"68":[0,687408,12800],"69":[0,700208,11363],"70":[0,711571,7314],"71":[0,718885,12016],"72":[0,730901,11886],"73":[0,742787,12669],"74":[0,755456,11755],"75":[0,767211,11494],"76":[0,778705,11102],"77":[0,789807,11755],"78":[0,801562,13845],"79":[0,815407,12277],"80":[0,827684,7837],"81":[0,835521,12539],"82":[0,848060,12408],"83":[0,860468,13192],"84":[0,873660,12277],"85":[0,885937,12016],"86":[1,0,11624],"87":[1,11624,12277],"88":[1,23901,14367],"89":[1,38268,12800],"90":[1,51068,7445],"91":[1,58513,12016],"92":[1,70529,11755],"93":[1,82284,12539],"94":[1,94823,11755],"95":[1,106578,11494],"96":[1,118072,10971],"97":[1,129043,11755],"98":[1,140798,13714],"99":[1,154512,12277],"100":[1,166789,4049],"plus":[1,170838,4702],"minus":[1,175540,5486],"times":[1,181026,4049],"divided":[1,185075,9012],"equals":[1,194087,7837],"what":[1,201924,5877],"is":[1,207801,6400],"half":[1,214201,11233],"quarter":[1,225434,10841],"nest0":[1,236275,20375],"nest1":[1,256650,18155],"nest2":[1,274805,20767],"rescue0":[1,295572,39967],"rescue1":[1,335539,36571],"rescue2":[1,372110,32914],"count":[1,405024,8490],"circles":[1,413514,10971],"squares":[1,424485,10449],"triangles":[1,434934,10579],"bigger":[1,445513,12016],"smaller":[1,457529,12539],"next":[1,470068,12800],"missing":[1,482868,12539],"blue":[1,495407,16326],"red":[1,511733,16588],"shorter":[1,528321,11886],"longer":[1,540207,11494],"t0":[10,0,41796],"t1":[10,41796,38661],"t2":[10,80457,11102],"t3":[10,91559,13061],"t4":[10,104620,21812],"t5":[10,126432,17502],"t6":[10,143934,24947],"t7":[10,168881,36963],"t8":[10,205844,38400],"t9":[10,244244,32000],"t10":[10,276244,25339],"t11":[10,301583,27167],"t12":[10,328750,22596],"t13":[10,351346,17894],"t14":[10,369240,22073],"t15":[10,391313,21290],"t16":[10,412603,20245],"t17":[10,432848,15412],"t18":[10,448260,24686],"t19":[10,472946,17371],"t20":[10,490317,21943],"t21":[10,512260,23641],"t22":[10,535901,21290],"t23":[10,557191,21812],"t24":[10,579003,21290],"t25":[10,600293,25730],"t26":[10,626023,28996],"t27":[10,655019,20637],"t28":[10,675656,30171],"t29":[10,705827,26906],"t30":[10,732733,35396],"t31":[10,768129,37877],"t32":[10,806006,32653],"t33":[10,838659,26384],"t34":[10,865043,32000],"t35":[11,0,24947],"t36":[11,24947,23771],"t37":[11,48718,27167],"t38":[11,75885,28343],"t39":[11,104228,26253],"t40":[11,130481,38269]}};
  var lines=[["Can we make a cosy nest? Three little games will help this egg hatch.","Préparons un nid douillet. Trois petits jeux aideront cet œuf à éclore.","لنبنِ عشًّا دافئًا. ستساعدنا ثلاث ألعاب على فقس البيضة."],["A little flag is waving across the water. Let’s build a bridge to reach our friend!","Un drapeau bouge sur l’autre rive. Construisons un pont pour sauver notre ami !","علم صغير يلوّح لنا من بعيد. لنبنِ جسرًا لننقذ صديقنا!"],["Your egg hatched!","Ton œuf a éclos !","فقست البيضة!"],["You saved a little friend!","Tu as sauvé un petit ami !","أنقذت صديقًا صغيرًا!"],["Your little friend can stand!","Ton ami tient debout !","صديقك الصغير يستطيع الوقوف!"],["Look! Your friend is following you.","Regarde ! Ton ami te suit.","انظر! صديقك يتبعك."],["Your friend found a path to a secret map!","Ton ami a trouvé un chemin vers une carte secrète !","اكتشف صديقك طريقًا إلى خريطة سرّية!"],["The bridge is ready! A little flag waves on the other side.","Le pont est prêt ! Un petit drapeau flotte de l’autre côté.","الجسر جاهز! يرفرف علم صغير على الضفة الأخرى."],["The tracks lead to a cave. Something moves in the dark.","Les traces mènent à une grotte. Quelque chose bouge dans le noir.","تقودنا الآثار إلى كهف. شيء ما يتحرّك في الظلام."],["The stars light up the cave. Who’s waiting inside?","Les étoiles éclairent la grotte. Qui nous attend ?","أضاءت النجوم الكهف. من ينتظرنا في الداخل؟"],["A tiny sneeze. Did you see that puff of smoke?","Un petit éternuement. Tu as vu la fumée ?","عطسة صغيرة! هل رأيت الدخان؟"],["A little stomp! Can you stomp too?","Un petit boum ! Tape du pied aussi !","صوت قدم صغيرة! هل تدقّ الأرض بقدمك؟"],["A little chime. A rainbow appears!","Un tintement. Un arc-en-ciel apparaît !","رنين خفيف! ظهر قوس قزح!"],["Squeak, squeak! The egg feels cold.","Cui-cui ! La coquille est froide.","صوصو! القشرة باردة."],["Listen. Is the egg purring?","Écoute. Est-ce que cet œuf ronronne ?","اسمع! هل هذا صوت خرخرة؟"],["Three little claws have scratched the shell.","Trois petites griffes ont rayé la coquille.","ثلاثة مخالب صغيرة خدشت القشرة."],["A long tail is tapping inside!","Une longue queue tape à l’intérieur !","ذيل طويل يقرع القشرة من الداخل!"],["A shiny horn is peeking out!","Une corne brillante apparaît !","قرن لامع يطلّ من البيضة!"],["A little orange beak pokes through!","Un petit bec orange apparaît !","منقار برتقالي صغير يطلّ من البيضة!"],["A furry paw is reaching out!","Une patte toute douce dépasse !","مخلب ناعم يطلّ من البيضة!"],["Two wings stretch out. Who is it?","Deux ailes se déplient. Qui est-ce ?","جناحان ينفتحان. من يا ترى؟"],["Little green spikes! Who is it?","Des pointes vertes ! Qui est-ce ?","أشواك خضراء صغيرة! من يا ترى؟"],["A rainbow mane! Who is it?","Une crinière arc-en-ciel ! Qui est-ce ?","شعر بألوان الطيف! من يا ترى؟"],["Black and white feathers! Who is it?","Des plumes noires et blanches ! Qui est-ce ?","ريش أبيض وأسود! من يا ترى؟"],["Whiskers and a tiny meow! Who is it?","Des moustaches et un miaou ! Qui est-ce ?","شوارب ومواء خافت! من يا ترى؟"],["A glowing star lies beside our nest. Who left it?","Une étoile brille près du nid. Qui l’a laissée ?","نجمة تلمع قرب العش. من تركها؟"],["Two more stars lead to a bush. Achoo!","Deux étoiles nous guident vers un buisson. Atchoum !","نجمتان تقوداننا إلى شجيرة. من عطس؟"],["A little dragon is drawing your friend in stars!","Un petit dragon dessine ton ami avec des étoiles !","تنين صغير يرسم صديقك بالنجوم!"],["We waved at the empty lighthouse. It blinked back!","On a salué le phare désert. Il a clignoté en retour !","لوّحنا للمنارة الخالية فردّت علينا بومضة!"],["The light points to a bottle. There’s a map inside.","La lumière montre une bouteille. Elle contient une carte.","يشير الضوء إلى زجاجة بداخلها خريطة."],["The map leads to a hidden door. Someone is tapping!","La carte mène à une porte secrète. Quelqu’un frappe !","تقود الخريطة إلى باب خفيّ. هناك من يطرق الباب!"],["A penguin fixed the light but got stuck. You found the way out!","Un manchot a réparé le phare. Tu lui as montré la sortie !","أصلح البطريق المنارة وعلق فيها. ساعدته على الخروج!"],["A pink hoofprint! Why are the flowers turning grey?","Une empreinte rose ! Pourquoi les fleurs deviennent-elles grises ?","أثر حافر وردي! لماذا تفقد الأزهار ألوانها؟"],["Drops of colour lead to a sleeping cloud.","Des gouttes de couleur mènent à un nuage endormi.","قطرات ملوّنة تقودنا إلى سحابة نائمة."],["A unicorn tickles the cloud. Rainbow rain paints every flower!","Une licorne chatouille le nuage. La pluie colore les fleurs !","يدغدغ وحيد القرن السحابة فتمطر ألوانًا على الزهور!"],["Boom, boom. The ground shakes under our feet.","Boum, boum. Le sol tremble sous nos pieds.","دُم دُم! الأرض تهتزّ تحت أقدامنا."],["A row of shells jumps each time we hear the sound.","Une rangée de coquillages saute à chaque bruit.","تقفز الأصداف كلّما سمعنا الصوت."],["A dinosaur is learning to dance. Stomp with your new friend!","Un dinosaure apprend à danser. Tape du pied avec lui !","ديناصور يتعلّم الرقص. حرّك قدميك معه!"],["The moon has vanished from the pond. Where is it?","La lune a disparu de l’étang. Où est-elle ?","اختفى القمر من البركة. أين هو؟"],["A little tail sweeps the water. The stars wobble too!","Une queue frôle l’eau. Les étoiles dansent aussi !","ذيل صغير يلامس الماء فتهتزّ النجوم أيضًا!"],["A kitten stops splashing. Look, the moon is back!","Le chaton cesse de patauger. Regarde, la lune est revenue !","توقفت القطة عن اللعب بالماء. انظر، عاد القمر!"]];
  var names={"plus":["plus","plusse","زَائِد"],"minus":["minus","moins","نَاقِص"],"times":["times","fois","فِي"],"divided":["divided by","divisé par","مَقْسُومٌ عَلَى"],"equals":["equals what?","ça fait combien ?","يُسَاوِي كَمْ؟"],"what":["what number","quel nombre","أَيِّ عَدَد"],"is":["equals","égale","يُسَاوِي"],"half":["What is half of","Quelle est la moitié de","مَا نِصْفُ الْعَدَد"],"quarter":["What is one quarter of","Quel est le quart de","مَا رُبْعُ الْعَدَد"],"nest0":["Count the leaves for the nest.","Compte les feuilles pour le nid.","هَيَّا نَعُدُّ أَوْرَاقَ الشَّجَرِ لِلْعُشّ."],"nest1":["How many fireflies light up the nest?","Combien de lucioles éclairent le nid ?","كَمْ يَرَاعَةً تُضِيءُ الْعُشّ؟"],"nest2":["Count the taps on the egg.","Compte les coups sur la coquille.","هَيَّا نَعُدُّ النَّقَرَاتِ عَلَى الْبَيْضَة."],"rescue0":["Three planks and two more. How many in all?","Trois planches et deux de plus. Combien en tout ?","ثَلَاثَةُ أَلْوَاحٍ وَلَوْحَانِ آخَرَان. كَمْ لَوْحًا فِي الْمَجْمُوع؟"],"rescue1":["One of five tracks fades. How many are left?","Une des cinq traces s’efface. Combien en reste-t-il ?","اِخْتَفَى أَثَرٌ وَاحِدٌ مِنْ خَمْسَةِ آثَار. كَمْ أَثَرًا بَقِي؟"],"rescue2":["Two stars and one more. How many light the way?","Deux étoiles et une autre. Combien éclairent le chemin ?","نَجْمَتَانِ وَنَجْمَةٌ أُخْرَى. كَمْ نَجْمَةً تُضِيءُ الطَّرِيق؟"],"count":["How many are there?","Combien y en a-t-il ?","كَمْ عَدَدُهَا؟"],"circles":["How many circles are there?","Combien de cercles y a-t-il ?","كَمْ دَائِرَةً تَرَى؟"],"squares":["How many squares are there?","Combien de carrés y a-t-il ?","كَمْ مُرَبَّعًا تَرَى؟"],"triangles":["How many triangles are there?","Combien de triangles y a-t-il ?","كَمْ مُثَلَّثًا تَرَى؟"],"bigger":["Which number is bigger?","Quel nombre est le plus grand ?","مَا الْعَدَدُ الْأَكْبَر؟"],"smaller":["Which number is smaller?","Quel nombre est le plus petit ?","مَا الْعَدَدُ الْأَصْغَر؟"],"next":["Which number comes next?","Quel nombre vient ensuite ?","مَا الْعَدَدُ التَّالِي؟"],"missing":["Which number is missing?","Quel nombre manque ?","مَا الْعَدَدُ النَّاقِص؟"],"blue":["How many are blue?","Combien sont bleus ?","كَمْ عَدَدُ الْأَشْكَالِ الزَّرْقَاء؟"],"red":["How many are red?","Combien sont rouges ?","كَمْ عَدَدُ الْأَشْكَالِ الْحَمْرَاء؟"],"shorter":["Which row is shorter?","Quelle rangée est la plus courte ?","أَيُّ الصَّفَّيْنِ أَقْصَر؟"],"longer":["Which row is longer?","Quelle rangée est la plus longue ?","أَيُّ الصَّفَّيْنِ أَطْوَل؟"]};
  var code={en:'en-GB',fr:'fr-FR',ar:'ar-SA'}, pos={en:0,fr:1,ar:2};
  var bank={}, loading={}, ac, current, player, url, utterance, timer=0, cycle=0;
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
      req.open('GET', 'sound/'+file+'.mp3?v=1.0.0', true);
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
        for(var j=0;j<lines.length;j++)if(lines[j][pos[lang]]===written){k='t'+j;break;}
      }else if(names[k])written=names[k][pos[lang]];
      var loc=index[lang][k];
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
  root.voice={say:say,stop:stop};
}(window));
