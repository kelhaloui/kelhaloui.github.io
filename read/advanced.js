/*
 * Reading practice. Ref strings identify the surah and ayah, not a whole
 * verse. Excerpts checked against QPC Hafs via quran.ai (ar-qpc-hafs).
 * QPC-specific character slots are mapped to standard Unicode for the
 * site's fonts: open tanwin U+08F0–2, round zero U+06DF, low sin U+06E3.
 * Sign explanations follow the Madinah Mushaf appendix, Hafs, 1441 AH.
 * https://bayyin.org/fusha/dabt
 * https://quranpedia.app/books/b13896/s26.html
 * https://home.moe.gov.om/files/manaheg/ict-g03-cls1-4-guide-arabic-for-parent.pdf
 *
 * focus indexes count grapheme clusters including spaces. Keep base and
 * marks together. For recitation signs the speech prompt teaches the rule,
 * since generic text-to-speech cannot be relied on to model recitation.
 */
(function () {
  'use strict';
  var cards = [];
  function add(group, id, text, focus, title, note, say, ref) {
    var card = {id: id, group: group, text: text, focus: focus,
                title: title, note: note, say: say || note[0]};
    if (ref) card.ref = ref;
    cards.push(card);
  }
  function sign(id, ref, text, focus, ar, en, tip, hint) {
    add('signs', id, text, focus, [ar, en], [tip, hint], tip, ref);
  }
  sign('high-alif', '2:25', 'هَٰذَا', [0], 'الألف الخنجرية', 'Small upright alif',
    'فوق الهاء ألف صغيرة. مُدَّ الصوت حركتين.', 'See the small alif above ه? Hold the vowel for two beats.');
  sign('wasl', '1:2', 'ٱلۡحَمۡدُ', [0], 'همزة الوصل', 'Connecting hamza',
    'اِنْطِقِ الهمزة عند البدء، واتركها عند وصل الكلمة بما قبلها.', 'Sound the hamza when you start here. Skip it if you link from a previous word.');
  sign('sukun', '112:1', 'قُلۡ', [1], 'السكون في المصحف', 'Qur’an sukun',
    'فوق اللام رأس خاء بلا نقطة. انطق اللام من غير حركة.', 'The mark above ل looks like the top of خ without its dot. Add no vowel.');
  sign('madd', '79:34', 'ٱلطَّآمَّةُ', [3], 'علامة المدّ', 'Lengthening sign',
    'فوق الألف علامة المدّ. في هذه الكلمة نَمُدُّ الألف ستّ حركات.', 'Find the wave above the alif. In this word, hold it for six beats.');
  sign('madd-join', '110:1', 'جَآءَ', [1,2], 'المدّ المتصل', 'Madd within a word',
    'تأتي الهمزة بعد حرف المدّ في الكلمة نفسها. أَطِلِ الصوت قبل الهمزة.', 'The hamza comes after the long vowel in the same word. Stretch the vowel before it.');
  sign('madd-separate', '2:4', 'بِمَآ أُنزِلَ', [2,4], 'المدّ المنفصل', 'Madd across words',
    'حرف المدّ في آخر كلمة، والهمزة في أول الكلمة التالية.', 'Find the long vowel at the end of the first word and the hamza starting the next.');
  sign('small-waw', '2:251', 'دَاوُۥدُ', [3], 'الواو الصغيرة', 'Small waw',
    'ابحث عن الواو الصغيرة بعد الواو المضمومة. اقرأها واو مدّ.', 'Find the small waw after وُ. It makes the vowel long.');
  sign('small-ya', '2:258', 'يُحۡيِۦ', [3], 'الياء الصغيرة', 'Small ya',
    'الياء الصغيرة بعد الياء المكسورة حرف مدّ. مُدَّ الصوت حركتين.', 'The small ya after يِ lengthens the sound for two beats.');
  sign('link-waw', '110:3', 'إِنَّهُۥ كَانَ', [2,3], 'صلة الهاء بواو', 'Linking with a small waw',
    'عند الوصل نَمُدُّ ضمة الهاء هنا حركتين. وعند الوقف نسكّن الهاء.', 'When joining these words, hold the vowel on هُ for two beats. At a stop, end on هْ.');
  sign('link-ya', '78:15', 'بِهِۦ حَبࣰّا', [1,2], 'صلة الهاء بياء', 'Linking with a small ya',
    'عند الوصل نَمُدُّ كسرة الهاء هنا حركتين. وعند الوقف نسكّن الهاء.', 'When joining these words, hold the vowel on هِ for two beats. At a stop, end on هْ.');
  sign('link-long', '2:255', 'عِندَهُۥٓ إِلَّا', [3,4,6], 'الصلة الكبرى', 'A longer link',
    'بعد الواو الصغيرة همزة. أَطِلِ المدّ عند الوصل هنا.', 'A hamza follows the small waw. Hold the sound longer when joining.');
  sign('zero', '98:2', 'يَتۡلُوا۟', [4], 'الصفر المستدير', 'Round zero',
    'الألف ذات الدائرة الصغيرة صامتة عند الوصل وعند الوقف.', 'The alif with the little circle is silent both when joining and when stopping.');
  sign('zero-waw', '2:5', 'أُو۟لَٰٓئِكَ', [1], 'واو عليها صفر', 'Silent waw',
    'فوق الواو دائرة صغيرة. انتقل من الهمزة المضمومة إلى اللام مباشرة.', 'The circle marks a silent waw. Go straight from أُ to ل.');
  sign('oval', '7:12', 'أَنَا۠ خَيۡرࣱ', [2], 'الصفر المستطيل', 'Upright oval',
    'أَثْبِتِ الألف عند الوقف على أَنَا، واحذف صوتها عند الوصل.', 'Read the final alif of أَنَا when stopping. Drop its length when linking to the next word.');

  // All three vowels, three ways of writing each ending.
  sign('clear-a', '105:3', 'طَيۡرًا أَبَابِيلَ', [2,5], 'فتحتان مركّبتان', 'Stacked pair above',
    'الفتحتان إحداهما فوق الأخرى. أَظْهِرْ صوت النون قبل الهمزة عند الوصل.', 'One stroke sits above the other. Sound the final ن clearly before the hamza when joining.');
  sign('clear-u', '9:128', 'حَرِيصٌ عَلَيۡكُم', [3,5], 'ضمتان مركّبتان', 'Joined double damma',
    'انظر إلى الضمتين المتداخلتين. أَظْهِرْ صوت النون قبل العين عند الوصل.', 'The two marks sit together. Sound the final ن clearly before ع when joining.');
  sign('clear-i', '13:7', 'قَوۡمٍ هَادٍ', [2,4], 'كسرتان مركّبتان', 'Stacked pair below',
    'الكسرتان إحداهما تحت الأخرى. أَظْهِرْ صوت النون قبل الهاء عند الوصل.', 'The strokes line up below م. Sound the final ن clearly before ه when joining.');
  sign('open-a', '78:12', 'سَبۡعࣰا شِدَادࣰا', [2,5], 'فتحتان متتابعتان', 'Staggered pair above',
    'تقدّمت فتحة على الأخرى. أَخْفِ التنوين مع غُنّة قبل الشين عند الوصل.', 'The strokes are offset. Before ش, soften the final ن into a nasal sound when joining.');
  sign('open-u', '37:10', 'شِهَابࣱ ثَاقِبࣱ', [3,5], 'ضمتان متتابعتان', 'Two separate dammas',
    'تقدّمت ضمة على الأخرى. أَخْفِ التنوين مع غُنّة قبل الثاء عند الوصل.', 'The two marks are apart. Before ث, soften the final ن into a nasal sound when joining.');
  sign('open-i', '99:8', 'ذَرَّةࣲ شَرࣰّا', [2,4], 'كسرتان متتابعتان', 'Staggered pair below',
    'تقدّمت كسرة على الأخرى. أَخْفِ التنوين مع غُنّة قبل الشين عند الوصل.', 'The strokes are offset below ة. Keep a nasal sound before ش when joining.');
  sign('merge-full', '88:8', 'يَوۡمَئِذࣲ نَّاعِمَةࣱ', [4,6], 'التنوين والإدغام الكامل', 'Tanwin that merges fully',
    'بعد الكسرتين المتتابعتين نون مشدّدة. أَدْغِمِ التنوين فيها مع غُنّة.', 'A doubled ن follows the offset marks. Merge into it with a nasal sound.');
  sign('merge-soft', '11:90', 'رَحِيمࣱ وَدُودࣱ', [3,5], 'التنوين والإدغام الناقص', 'Tanwin that merges partly',
    'بعد الضمتين المتتابعتين واو بلا شدّة. أَدْغِمِ التنوين فيها وأَبْقِ الغُنّة.', 'The waw has no shadda. Join the ending to و while keeping a nasal sound.');
  sign('merge-lam', '2:2', 'هُدࣰى لِّلۡمُتَّقِينَ', [1,4], 'إدغام بغير غُنّة', 'Merging without a nasal sound',
    'بعد الفتحتين المتتابعتين لام مشدّدة. أَدْغِمِ التنوين في اللام بغير غُنّة.', 'The offset marks lead to a doubled ل. Merge into it without a nasal sound.');
  sign('meem-a', '76:2', 'سَمِيعَۢا بَصِيرًا', [3,6], 'الإقلاب مع الفتح', 'Small mim with fatha',
    'حلّت ميم صغيرة محلّ الفتحة الثانية. عند الوصل اقلب التنوين ميمًا مخفاة مع غُنّة قبل الباء.', 'A small م replaces the second stroke. Join with a soft nasal م before ب.');
  sign('meem-u', '3:119', 'عَلِيمُۢ بِذَاتِ', [3,5], 'الإقلاب مع الضم', 'Small mim with damma',
    'حلّت ميم صغيرة محلّ الضمة الثانية. عند الوصل اقلب التنوين ميمًا مخفاة مع غُنّة قبل الباء.', 'A small م replaces the second damma. Join with a soft nasal م before ب.');
  sign('meem-i', '80:16', 'كِرَامِۭ بَرَرَةࣲ', [3,5], 'الإقلاب مع الكسر', 'Small mim with kasra',
    'تحت الميم كسرة وميم صغيرة. عند الوصل اقلب التنوين ميمًا مخفاة مع غُنّة قبل الباء.', 'Below م are a kasra and a small م. Join with a soft nasal م before ب.');
  sign('meem-nun', '2:33', 'أَنۢبِئۡهُم', [1,2], 'الإقلاب مع النون', 'Small mim above nun',
    'فوق النون ميم صغيرة. اقلب النون ميمًا مخفاة مع غُنّة قبل الباء.', 'The small م sits on ن. Make a soft nasal م sound before ب.');
  sign('nun-clear', '1:7', 'أَنۡعَمۡتَ', [1,2], 'نون ظاهرة', 'Clear nun',
    'فوق النون سكون. أَظْهِرْ صوتها قبل العين.', 'Look for the sukun above ن. Sound the ن clearly before ع.');
  sign('nun-hide', '2:25', 'مِن تَحۡتِهَا', [1,3], 'نون مخفاة', 'Hidden nun',
    'ليس فوق النون سكون هنا. أَخْفِ النون مع غُنّة قبل التاء عند الوصل.', 'Here ن has no mark. Soften it into a nasal sound before ت when joining.');
  sign('nun-merge', '76:2', 'مِن نُّطۡفَةٍ', [1,3], 'نون مدغمة', 'Merged nun',
    'النون الأولى بلا علامة والثانية مشدّدة. اجمعهما في نون واحدة مشدّدة مع غُنّة.', 'The first ن has no mark. Join both into one doubled ن with a nasal sound.');

  // Less frequent signs and stopping marks.
  sign('small-nun', '21:88', 'نُـۨجِي', [1], 'النون الصغيرة', 'Small nun',
    'بعد النون المضمومة نون صغيرة ساكنة. ابحث عنها فوق الخط.', 'Find the small second ن above the line. It has no vowel.');
  sign('raised-ya', '2:258', 'إِبۡرَٰهِـۧمُ', [4], 'الياء المرتفعة', 'Raised ya',
    'الياء الصغيرة بين الهاء والميم تُطيل كسرة الهاء.', 'A tiny raised ya between ه and م lengthens the vowel on هِ.');
  sign('raised-sin', '2:245', 'وَيَبۡصُۜطُ', [3], 'سين فوق الصاد', 'Small sin above sad',
    'فوق الصاد سين صغيرة. في هذا الموضع تقرأ الصاد سينًا.', 'Find the tiny س above ص. Read this letter as س here.');
  sign('lower-sin', '52:37', 'ٱلۡمُصَۣيۡطِرُونَ', [3], 'سين تحت الصاد', 'Small sin below sad',
    'تحت الصاد سين صغيرة. القراءة بالصاد هنا أشهر.', 'Find the small س below ص. The more common reading here keeps ص.');
  sign('soft-hamza', '41:44', 'ءَا۬عۡجَمِيࣱّ', [1], 'تسهيل الهمزة', 'Softened hamza',
    'هنا تُسَهَّلُ الهمزة الثانية بين الهمزة والألف. استمع إلى معلّمك.', 'The second hamza is softened towards an alif. Listen to a teacher for this sound.');
  sign('imala', '11:41', 'مَجۡر۪ىٰهَا', [2], 'الإمالة', 'A tilted vowel',
    'علامة تحت الراء. تميل الفتحة نحو الكسرة والألف نحو الياء. استمع إلى معلّمك.', 'Look under ر. The vowel tilts towards a kasra and the alif towards a ya. Ask a teacher to model it.');
  sign('ishmam', '12:11', 'تَأۡمَ۬نَّا', [2,3], 'الإشمام والرَّوْم', 'Two ways to read this word',
    'ابحث عن العلامة قرب الميم. من أوجه القراءة ضمّ الشفتين بلا صوت. شاهد معلّمك.', 'Look near م. One reading involves silently rounding the lips. Watch a teacher demonstrate it.');
  sign('pause', '83:14', 'بَلۡۜ رَانَ', [1], 'السَّكْت', 'Brief pause',
    'السين الصغيرة فوق اللام علامة سكت. توقّف لحظة من غير أن تأخذ نَفَسًا ثم أكمل.', 'The tiny س above ل tells you to pause briefly without breathing in, then go on.');
  sign('stop-necessary', '6:36', 'يَسۡمَعُونَۘ', [5], 'الوقف اللازم', 'Required stop',
    'الميم الصغيرة هنا علامة وقف. قِفْ عندها ليبقى المعنى واضحًا.', 'This little م marks a stop. Pause here to keep the meaning clear.');
  sign('stop-better', '2:255', 'ٱلۡأَرۡضِۗ', [4], 'الوقف أولى', 'Better to pause',
    'الأفضل هنا أن تقف، ويجوز أن تواصل القراءة.', 'The small قلى means it is better to pause here. You may also go on.');
  sign('go-better', '2:5', 'رَّبِّهِمۡۖ', [3], 'الوصل أولى', 'Better to continue',
    'الأفضل هنا أن تواصل القراءة، ويجوز أن تقف.', 'The small صلى means it is better to go on. You may also pause.');
  sign('stop-optional', '2:255', 'ٱلۡقَيُّومُۚ', [5], 'الوقف الجائز', 'Either is fine',
    'الجيم الصغيرة علامة وقف جائز. لك أن تقف أو تواصل القراءة.', 'The small ج gives you a choice. You may stop here or keep reading.');
  sign('stop-pair', '2:2', 'رَيۡبَۛ فِيهِۛ', [2,6], 'وقف التعانق', 'Paired pauses',
    'علامتان في كلٍّ منهما ثلاث نقاط. إذا وقفت عند إحداهما فلا تقف عند الأخرى.', 'Find both groups of three dots. If you stop at one, continue past the other.');
  sign('section', '11:41', '۞', [0], 'علامة الرُّبع', 'Section marker',
    'تشير هذه النجمة إلى بداية جزء من المصحف. لا تُقرأ بصوت.', 'This star marks a section boundary. Skip the star when reading aloud.');
  sign('sajda', '96:19', '۩', [0], 'علامة السجدة', 'Prostration marker',
    'هذه علامة موضع سجدة التلاوة. لا نقرأ العلامة بصوت.', 'This symbol marks a place of prostration. The symbol itself is silent.');

  // Ordinary classroom examples for all 14 sun and 14 moon letters.
  // They are reading exercises, not verse quotations.
  var sun = ['التُّفَّاحُ','الثَّوْبُ','الدُّبُّ','الذِّئْبُ','الرُّمَّانُ','الزَّهْرَةُ','السَّمَكُ',
             'الشَّمْسُ','الصَّقْرُ','الضِّفْدَعُ','الطَّائِرُ','الظِّلُّ','اللَّيْلُ','النَّجْمُ'];
  var moon = ['الْأَسَدُ','الْبَيْتُ','الْجَمَلُ','الْحُوتُ','الْخُبْزُ','الْعَيْنُ','الْغُرَابُ',
              'الْفِيلُ','الْقَمَرُ','الْكِتَابُ','الْمَاءُ','الْهِلَالُ','الْوَرْدُ','الْيَدُ'];
  function article(word, sunny) {
    var letter = word.replace(/[\u064b-\u065f]/g,'')[2];
    var note = sunny
      ? ['ابحث عن الشدّة فوق حرف «' + letter + '». شَدِّدْهُ من غير أن تنطق لام التعريف.', 'Find the shadda on ' + letter + '. Double that letter and skip the sound of ل.']
      : ['انطق اللام الساكنة بوضوح قبل حرف «' + letter + '».', 'Read the ل clearly before ' + letter + '. Notice the sukun on the ل.'];
    add('signs', (sunny ? 'sun-' : 'moon-') + letter, word, [1,2],
      sunny ? ['اللام الشمسية','Sun letter'] : ['اللام القمرية','Moon letter'], note, word);
  }
  sun.forEach(function (word, i) { article(word, true); article(moon[i], false); });

  function form(id, text, focus, ar, en, tip, hint) {
    add('forms', id, text, focus, [ar,en], [tip,hint], text);
  }
  form('la', 'لَا', [0,1], 'اللام والألف', 'Lam with alif',
    'هنا حرفان متصلان. تتبع اللام ثم الألف.', 'Trace two letters in one shape. Start with ل and follow it into ا.');
  form('la-joined', 'سَلَامٌ', [1,2], 'لام وألف وسط الكلمة', 'Lam and alif inside a word',
    'تتصل السين باللام، وتنتهي الوصلة عند الألف.', 'Follow س into ل. Their joining line ends at ا, before م.');
  form('la-upper', 'لَأْلَأَ', [0,1,2,3], 'لام وألف مهموزة', 'Lam with hamza above',
    'كم همزة فوق الألف ترى؟ في الكلمة لامان وألفان عليهما همزتان.', 'Count the two hamzas. Each sits above an alif joined to a lam.');
  form('la-lower', 'لِإِبْرَاهِيمَ', [0,1], 'همزة تحت الألف', 'Hamza below a joined alif',
    'الهمزة تحت الألف مع أنها متصلة باللام.', 'Find the hamza below the alif even though the alif joins the lam.');
  form('la-madda', 'الْآنَ', [1,2], 'لام وألف ممدودة', 'Lam with alif madda',
    'ابحث عن المدّة فوق الألف المتصلة باللام.', 'Spot the wave above the alif where it joins the lam.');
  form('two-lam', 'لِلْقَمَرِ', [0,1], 'لامان متجاورتان', 'Two lams side by side',
    'ابدأ بلام مكسورة تليها لام ساكنة.', 'Read the first ل with a kasra and the next ل with a sukun.');
  form('alif-high', 'أَسَدٌ', [0], 'همزة فوق الألف', 'Hamza above alif',
    'تجلس الهمزة فوق الألف في أول الكلمة.', 'Look just above the first alif for the hamza.');
  form('alif-low', 'إِبْرَةٌ', [0], 'همزة تحت الألف', 'Hamza below alif',
    'اجتمع تحت الألف هنا همزة وكسرة.', 'Look below ا for both the hamza and its kasra.');
  form('hamza-waw', 'لُؤْلُؤٌ', [1,3], 'الهمزة على الواو', 'Hamza on waw',
    'في الكلمة همزتان على واوين. الأولى ساكنة.', 'Find both hamzas sitting on waw. The first has a sukun.');
  form('hamza-ya', 'بِئْرٌ', [1], 'الهمزة على نبرة', 'Hamza on a seat',
    'تجلس الهمزة على شكل يشبه الياء بلا نقطتين.', 'The hamza sits on a shape like a ya without its two dots.');
  form('hamza-line', 'مَاءٌ', [2], 'الهمزة على السطر', 'Hamza on the line',
    'الهمزة بعد الألف مكتوبة وحدها على السطر.', 'The hamza stands on its own on the line after ا.');
  form('madda', 'آذَانٌ', [0], 'الألف الممدودة', 'Alif madda',
    'ابدأ بهمزة مفتوحة بعدها ألف مدّ.', 'Start with a hamza followed by the long sound of ا.');
  form('short-alif', 'فَتَى', [2], 'الألف المقصورة', 'Alif shaped like a ya',
    'لاحظ أن الألف الأخيرة بلا نقطتين. اقرأها ألف مدّ.', 'The last letter has no dots. It gives the long vowel of ا.');
  form('ya-end', 'كُرْسِيٌّ', [3], 'ياء في آخر الكلمة', 'Final ya',
    'هذه ياء مشدّدة لها نقطتان تحتها.', 'Find two dots below ي and a shadda above it.');
  form('ta-round', 'وَرْدَةٌ', [3], 'تاء مربوطة منفصلة', 'Detached round ta',
    'ابحث عن النقطتين فوق التاء. الدال قبلها لا يتصل بها.', 'Look for two dots. The preceding د leaves the round ta separate.');
  form('ta-joined', 'سَمَكَةٌ', [3], 'تاء مربوطة متصلة', 'Joined round ta',
    'هنا تتصل التاء المربوطة بالكاف. انظر إلى النقطتين.', 'This round ta joins ك. Find its two dots.');
  form('ta-open', 'بِنْتٌ', [2], 'تاء مفتوحة', 'Open ta',
    'تظلّ التاء تاءً عند الوقف على الكلمة.', 'Keep the ت sound even when pausing at the end of this word.');
  form('ha-start', 'هِلَالٌ', [0], 'الهاء في البداية', 'Ha at the beginning',
    'تتصل الهاء باللام. تتبّع شكل الهاء بقلمك في الهواء.', 'Follow ه into ل. Trace the first letter in the air.');
  form('ha-middle', 'نَهْرٌ', [1], 'هاء بين حرفين', 'Ha joined on both sides',
    'تتصل الهاء بالنون والراء. انظر فوق السطر وتحته.', 'The ه connects to both ن and ر. Look above and below the line.');
  form('ha-after', 'مَاهِرٌ', [2], 'هاء بعد الألف', 'Ha after alif',
    'الهاء في وسط الكلمة، لكنها تشبه هاء البداية لأن الألف لا يتصل بها.', 'The ه is in the middle but looks like an initial ه. The alif leaves a gap.');
  form('ha-end', 'وَجْهٌ', [2], 'هاء متصلة بلا نقط', 'Joined final ha',
    'هذه هاء في آخر الكلمة، من غير نقطتين فوقها.', 'This final ه has no dots above it.');
  form('ha-single', 'مِيَاهٌ', [3], 'هاء منفصلة بلا نقط', 'Detached final ha',
    'بعد الألف هاء منفصلة على شكل حلقة.', 'Look for a separate loop after ا. It is the letter ه.');
  form('kaf-end', 'سَمَكٌ', [2], 'الكاف في النهاية', 'Kaf at the end',
    'في جوف الكاف علامة صغيرة هي جزء من شكل الحرف.', 'Find the little shape inside the final ك. It is part of the letter.');
  form('kaf-start', 'كَوْكَبٌ', [0,2], 'كافان متشابهتان', 'Two similar kaf shapes',
    'الكاف الثانية تشبه الأولى لأن الواو لا تتصل بما بعدها.', 'Both ك shapes look alike. The و leaves a gap before the second one.');
  form('ayn', 'عَيْنٌ', [0], 'العين في البداية', 'Initial ayn',
    'انظر إلى فتحة شكل العين في أول الكلمة.', 'Notice the open curve at the start of ع.');
  form('ayn-joined', 'مِلْعَقَةٌ', [2], 'العين بين حرفين', 'Medial ayn',
    'تتصل العين باللام والقاف فيتغيّر شكل رأسها.', 'See how the top of ع changes when joined to ل and ق.');
  form('ayn-end', 'إِصْبَعٌ', [3], 'العين في النهاية', 'Final ayn',
    'تتصل العين بالباء ثم ينزل ذيلها تحت السطر.', 'Follow the ع from ب down into the curve below the line.');
  form('jim', 'نَجْمٌ', [1], 'جيم بين حرفين', 'Joined jim',
    'ابحث عن نقطة الجيم تحت الوصلة بين النون والميم.', 'Look for the dot below the joining line between ن and م.');
  form('ba-repeat', 'بَابٌ', [0,2], 'باءان في كلمة', 'Two forms of ba',
    'تتصل الباء الأولى بالألف. الباء الأخيرة منفصلة.', 'The first ب joins ا. The final ب stands alone.');
  form('mim-repeat', 'مِشْمِشٌ', [0,2], 'ميمان في كلمة', 'Two forms of mim',
    'تتبّع الميم في أول الكلمة ثم بين الشينين.', 'Trace the first م and then the م between the two ش letters.');

  function word(id, ref, text, focus, say, ar, en, tip, hint) {
    add('quran', id, text, focus, [ar,en], [tip,hint], say, ref);
  }
  word('say', '112:1', 'قُلۡ', [0,1], 'قُلْ', 'ضمّة وسكون', 'Damma and sukun',
    'ضُمَّ القاف ثم انطق اللام الساكنة.', 'Start with قُ and finish on لْ.');
  word('he', '112:1', 'هُوَ', [0,1], 'هُوَ', 'حركتان قصيرتان', 'Two short vowels',
    'الهاء مضمومة والواو مفتوحة. اقرأ الحرفين من غير مدّ.', 'Read هُ and وَ with short vowels.');
  word('with', '94:5', 'مَعَ', [0,1], 'مَعَ', 'فتحة على كل حرف', 'Two short vowels',
    'كلا الحرفين مفتوح. لا تضف ألفًا بعد العين.', 'Each letter takes a fatha. Keep the second vowel short too.');
  word('in', '110:2', 'فِي', [0,1], 'فِي', 'مدّ بالياء', 'Long vowel with ya',
    'بعد الفاء المكسورة ياء مدّ.', 'Stretch the kasra on فِ into the following ي.');
  word('not', '112:3', 'لَمۡ', [1], 'لَمْ', 'ميم ساكنة', 'Final mim',
    'أَطْبِقِ الشفتين على الميم من غير أن تضيف حركة.', 'Close your lips on م without adding a vowel.');
  word('day', '1:4', 'يَوۡمِ', [0,1], 'يَوْمِ', 'واو ساكنة', 'Waw after fatha',
    'ابدأ بالياء المفتوحة ثم انتقل إلى الواو الساكنة.', 'Glide from يَ into وْ, then read مِ.');
  word('made', '105:1', 'فَعَلَ', [1], 'فَعَلَ', 'ثلاثة أحرف', 'Three letters',
    'افتح الحروف الثلاثة وانتبه إلى العين في الوسط.', 'Read three short vowels. Notice ع in the middle.');
  word('created', '96:1', 'خَلَقَ', [0,2], 'خَلَقَ', 'الخاء والقاف', 'Kha and qaf',
    'نقطة واحدة فوق الخاء ونقطتان فوق القاف.', 'Look for one dot above خ and two above ق.');
  word('said', '7:12', 'قَالَ', [0,1], 'قَالَ', 'مدّ بالألف', 'Long vowel with alif',
    'أَطِلْ فتحة القاف بالألف ثم اقرأ اللام المفتوحة.', 'Hold the long vowel after ق and keep the vowel on ل short.');
  word('was', '110:3', 'كَانَ', [0,1], 'كَانَ', 'الكاف والألف', 'Kaf and alif',
    'تتصل الكاف بالألف وتأتي النون منفصلة.', 'Follow ك into ا. The ن stands apart.');
  word('lord', '96:1', 'رَبِّكَ', [1], 'رَبِّكَ', 'باء مشدّدة', 'Doubled ba',
    'على الباء شدّة ومعها كسرة. اجمع الباءين في صوت واحد مشدّد.', 'The shadda and kasra go with ب. Hold the doubled consonant together.');
  word('taught', '96:4', 'عَلَّمَ', [1], 'عَلَّمَ', 'لام مشدّدة', 'Doubled lam',
    'تُقرأ اللام المشدّدة لامين، أولاهما ساكنة والثانية مفتوحة.', 'The doubled ل combines لْ and لَ.');
  word('refuge', '113:1', 'أَعُوذُ', [1,2], 'أَعُوذُ', 'مدّ بالواو', 'Long vowel with waw',
    'بعد العين المضمومة واو مدّ. لاحظ نقطة الذال.', 'Hold the vowel after عُ. Find the dot on ذ.');
  word('read', '96:1', 'ٱقۡرَأۡ', [0,3], 'اِقْرَأْ', 'همزتان مختلفتان', 'Two different hamzas',
    'إذا بدأت بهذه الكلمة فاكسر همزة الوصل. وفي آخرها همزة ساكنة.', 'Begin this word with a kasra. Finish on a hamza with no vowel.');
  word('guide', '1:6', 'ٱهۡدِنَا', [0,1], 'اِهْدِنَا', 'همزة وصل في البداية', 'Starting with a connecting hamza',
    'ابدأ هنا بكسر همزة الوصل ثم انطق الهاء الساكنة.', 'Start here with a kasra followed by هْ.');
  word('book', '2:2', 'ٱلۡكِتَٰبُ', [3], 'الْكِتَابُ', 'ألف فوق التاء', 'Small alif over ta',
    'تدلّ الألف الصغيرة على مَدِّ فتحة التاء.', 'The little alif above ت makes its vowel long.');
  word('pen', '96:4', 'بِٱلۡقَلَمِ', [0,1,2], 'بِالْقَلَمِ', 'الباء قبل همزة الوصل', 'Joining after ba',
    'انتقل من الباء المكسورة إلى اللام الساكنة مباشرة.', 'Go directly from بِ to لْ, past the connecting hamza.');
  word('elephant', '105:1', 'ٱلۡفِيلِ', [2,3], 'الْفِيلِ', 'ياء بعد كسرة', 'Ya after kasra',
    'في وسط الكلمة ياء مدّ بعد الفاء المكسورة.', 'Find فِ and the long vowel ي in the middle.');
  word('house', '106:3', 'ٱلۡبَيۡتِ', [2,3], 'الْبَيْتِ', 'ياء بعد فتحة', 'Ya after fatha',
    'انتقل من الباء المفتوحة إلى الياء الساكنة.', 'Glide from بَ into يْ. Notice the fatha on ب.');
  word('sun', '55:5', 'ٱلشَّمۡسُ', [1,2], 'الشَّمْسُ', 'حرف شمسي', 'Sun letter',
    'اقرأ الشين مشدّدة ولا تنطق اللام.', 'Double the ش and leave the ل silent.');
  word('moon', '55:5', 'وَٱلۡقَمَرُ', [2,3], 'وَالْقَمَرُ', 'حرف قمري', 'Moon letter',
    'بعد الواو اقرأ اللام الساكنة بوضوح ثم القاف.', 'After وَ, read the ل clearly before ق.');
  word('night', '91:4', 'وَٱلَّيۡلِ', [2,4], 'وَاللَّيْلِ', 'لام في المصحف', 'The doubled lam',
    'تُرسم اللام المشدّدة هنا لامًا واحدة عليها شدّة. وفي آخر الكلمة لام مكسورة.', 'The doubled lam appears as one ل with a shadda. Find the other ل at the end.');
  word('daylight', '91:3', 'وَٱلنَّهَارِ', [3], 'وَالنَّهَارِ', 'نون مشدّدة', 'Doubled nun',
    'انطق النون المشدّدة مع غُنّة.', 'Hold the nasal sound of the doubled ن.');
  word('summer', '106:2', 'وَٱلصَّيۡفِ', [3,4], 'وَالصَّيْفِ', 'صاد مشدّدة', 'Doubled sad',
    'اقرأ الصاد المشدّدة ثم الياء الساكنة.', 'Double ص then glide into يْ.');
  word('trip', '106:2', 'رِحۡلَةَ', [1,3], 'رِحْلَةَ', 'تاء مربوطة', 'Round ta',
    'عند الوصل اقرأ التاء مفتوحة، وعند الوقف اقرأها هاءً ساكنة.', 'Read تَ when linking this word. At a stop, end on هْ.');
  word('scale', '55:7', 'ٱلۡمِيزَانَ', [2,3,4,5], 'الْمِيزَانَ', 'مدّان في كلمة', 'Two long vowels',
    'بعد الميم ياء مدّ، وبعد الزاي ألف مدّ.', 'Find the long ي after مِ and the long ا after زَ.');
  word('kawthar', '108:1', 'ٱلۡكَوۡثَرَ', [1,3], 'الْكَوْثَرَ', 'سكونان في كلمة', 'Two sukun signs',
    'على اللام والواو سكون. انتبه إلى الثاء ذات النقاط الثلاث.', 'Find the sukun on ل and و. Notice the three dots above ث.');
  word('chests', '114:5', 'صُدُورِ', [1,2], 'صُدُورِ', 'ضمّة قصيرة وأخرى طويلة', 'A short and a long vowel',
    'قَصِّرْ ضمة الصاد ومُدَّ ضمة الدال بالواو.', 'Keep صُ short. Hold the vowel on دُ with و.');
  word('believed', '103:3', 'ءَامَنُوا۟', [0,1,5], 'آمَنُوا', 'ألف تُقرأ وألف صامتة', 'Two different alifs',
    'بعد الهمزة ألف مدّ. أمّا الألف الأخيرة فعليها دائرة فلا تُنطق.', 'The first alif gives a long vowel. The last one has a circle and is silent.');
  word('worship', '1:5', 'نَعۡبُدُ', [1], 'نَعْبُدُ', 'عين ساكنة', 'Ayn with sukun',
    'أَسْكِنِ العين ثم اضْمُمْ الباء.', 'Read ع without a vowel, then move on to بُ.');

  window.advanced = cards;
}());
