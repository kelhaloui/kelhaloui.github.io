/* Each row is a short, complete thought a parent can read aloud. */
var places=['bay','forest','peak','garden','cave','reef'];
var names=[
['Bubble Bay','Baie des bulles','خليج الفقاعات'],['Firefly Forest','Forêt des lucioles','غابة اليراعات'],['Snowy Peak','Pic enneigé','قمة الثلج'],['Bloom Garden','Jardin fleuri','حديقة الزهور'],['Crystal Cave','Grotte de cristal','كهف البلور'],['Beacon Reef','Récif du phare','شِعاب المنارة']];
var pets=['dragon','dino','unicorn','penguin','cat'];
var petNames=[['Dragon','Dragon','التنين'],['Dinosaur','Dinosaure','الديناصور'],['Unicorn','Licorne','وحيد القرن المجنّح'],['Penguin','Manchot','البطريق'],['Kitten','Chaton','القطة']];
var clues=[
[['A tiny sneeze. Did you see that puff of smoke?','Un petit éternuement. Tu as vu la fumée ?','عطسة صغيرة! هل رأيت الدخان؟'],['A little stomp! Can you stomp too?','Un petit boum ! Tape du pied aussi !','صوت قدم صغيرة! هل تدقّ الأرض بقدمك؟'],['A little chime. A rainbow appears!','Un tintement. Un arc-en-ciel apparaît !','رنين خفيف! ظهر قوس قزح!'],['Squeak, squeak! The egg feels cold.','Cui-cui ! La coquille est froide.','صوصو! القشرة باردة.'],['Listen. Is the egg purring?','Écoute. Est-ce que cet œuf ronronne ?','اسمع! هل هذا صوت خرخرة؟']],
[['Three little claws have scratched the shell.','Trois petites griffes ont rayé la coquille.','ثلاثة مخالب صغيرة خدشت القشرة.'],['A long tail is tapping inside!','Une longue queue tape à l’intérieur !','ذيل طويل يقرع القشرة من الداخل!'],['A shiny horn is peeking out!','Une corne brillante apparaît !','قرن لامع يطلّ من البيضة!'],['A little orange beak pokes through!','Un petit bec orange apparaît !','منقار برتقالي صغير يطلّ من البيضة!'],['A furry paw is reaching out!','Une patte toute douce dépasse !','مخلب ناعم يطلّ من البيضة!']],
[['Two wings stretch out. Who is it?','Deux ailes se déplient. Qui est-ce ?','جناحان ينفتحان. من يا ترى؟'],['Little green spikes! Who is it?','Des pointes vertes ! Qui est-ce ?','أشواك خضراء صغيرة! من يا ترى؟'],['A rainbow mane! Who is it?','Une crinière arc-en-ciel ! Qui est-ce ?','شعر بألوان الطيف! من يا ترى؟'],['Black and white feathers! Who is it?','Des plumes noires et blanches ! Qui est-ce ?','ريش أبيض وأسود! من يا ترى؟'],['Whiskers and a tiny meow! Who is it?','Des moustaches et un miaou ! Qui est-ce ?','شوارب ومواء خافت! من يا ترى؟']]];
var rescueText=[
['The bridge is ready! A little flag waves on the other side.','Le pont est prêt ! Un petit drapeau flotte de l’autre côté.','الجسر جاهز! يرفرف علم صغير على الضفة الأخرى.'],
['The tracks lead to a cave. Something moves in the dark.','Les traces mènent à une grotte. Quelque chose bouge dans le noir.','تقودنا الآثار إلى كهف. شيء ما يتحرّك في الظلام.'],
['The stars light up the cave. Who’s waiting inside?','Les étoiles éclairent la grotte. Qui nous attend ?','أضاءت النجوم الكهف. من ينتظرنا في الداخل؟']];
var skills=[
['Numbers 1–3','Nombres de 1 à 3','الأعداد 1–3'],['Count to 5','Compter jusqu’à 5','العدّ إلى 5'],['Compare to 10','Comparer jusqu’à 10','المقارنة إلى 10'],['Number patterns','Suites de nombres','الأنماط العددية'],['Sums to 5','Calculs jusqu’à 5','الحساب إلى 5'],['Sums to 10','Calculs jusqu’à 10','الحساب إلى 10'],['Count to 20','Compter jusqu’à 20','العدّ إلى 20'],['Sums to 20','Calculs jusqu’à 20','الحساب إلى 20'],['Tens and ones','Dizaines et unités','العشرات والآحاد'],['Groups & fractions','Groupes et fractions','المجموعات والكسور']];
var tales=[
[
['Little stars','Petites étoiles','نجوم صغيرة'],
['A glowing star lies beside our nest. Who left it?','Une étoile brille près du nid. Qui l’a laissée ?','نجمة تلمع قرب العش. من تركها؟'],
['Two more stars lead to a bush. Achoo!','Deux étoiles nous guident vers un buisson. Atchoum !','نجمتان تقوداننا إلى شجيرة. من عطس؟'],
['A little dragon is drawing your friend in stars!','Un petit dragon dessine ton ami avec des étoiles !','تنين صغير يرسم صديقك بالنجوم!']
],[
['The lighthouse signal','Le signal du phare','إشارة المنارة'],
['We waved at the empty lighthouse. It blinked back!','On a salué le phare désert. Il a clignoté en retour !','لوّحنا للمنارة الخالية فردّت علينا بومضة!'],
['The light points to a bottle. There’s a map inside.','La lumière montre une bouteille. Elle contient une carte.','يشير الضوء إلى زجاجة بداخلها خريطة.'],
['The map leads to a hidden door. Someone is tapping!','La carte mène à une porte secrète. Quelqu’un frappe !','تقود الخريطة إلى باب خفيّ. هناك من يطرق الباب!'],
['A penguin fixed the light but got stuck. You found the way out!','Un manchot a réparé le phare. Tu lui as montré la sortie !','أصلح البطريق المنارة وعلق فيها. ساعدته على الخروج!']
],[
['Rainbow tracks','Traces multicolores','آثار ملوّنة'],
['A pink hoofprint! Why are the flowers turning grey?','Une empreinte rose ! Pourquoi les fleurs deviennent-elles grises ?','أثر حافر وردي! لماذا تفقد الأزهار ألوانها؟'],
['Drops of colour lead to a sleeping cloud.','Des gouttes de couleur mènent à un nuage endormi.','قطرات ملوّنة تقودنا إلى سحابة نائمة.'],
['A unicorn tickles the cloud. Rainbow rain paints every flower!','Une licorne chatouille le nuage. La pluie colore les fleurs !','يدغدغ وحيد القرن السحابة فتمطر ألوانًا على الزهور!']
],[
['The tiny drummer','Le petit tambour','الطبّال الصغير'],
['Boom, boom. The ground shakes under our feet.','Boum, boum. Le sol tremble sous nos pieds.','دُم دُم! الأرض تهتزّ تحت أقدامنا.'],
['A row of shells jumps each time we hear the sound.','Une rangée de coquillages saute à chaque bruit.','تقفز الأصداف كلّما سمعنا الصوت.'],
['A dinosaur is learning to dance. Stomp with your new friend!','Un dinosaure apprend à danser. Tape du pied avec lui !','ديناصور يتعلّم الرقص. حرّك قدميك معه!']
],[
['The missing moon','La lune disparue','القمر المفقود'],
['The moon has vanished from the pond. Where is it?','La lune a disparu de l’étang. Où est-elle ?','اختفى القمر من البركة. أين هو؟'],
['A little tail sweeps the water. The stars wobble too!','Une queue frôle l’eau. Les étoiles dansent aussi !','ذيل صغير يلامس الماء فتهتزّ النجوم أيضًا!'],
['A kitten stops splashing. Look, the moon is back!','Le chaton cesse de patauger. Regarde, la lune est revenue !','توقفت القطة عن اللعب بالماء. انظر، عاد القمر!']
]];
var endings=[0,3,2,1,4];

