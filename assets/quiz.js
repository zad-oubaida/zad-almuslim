/* زاد عبيدة — محرك مسابقة المعرفة الإسلامية */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var BEST_KEY = 'zad_quiz_best_v1';
  var categories = {
    quran: { name: 'القرآن الكريم', count: 'أسئلة القرآن' },
    hadith: { name: 'السنة النبوية', count: 'أسئلة السنة' },
    seerah: { name: 'السيرة النبوية', count: 'أسئلة السيرة' },
    worship: { name: 'العبادات', count: 'أسئلة العبادات' },
    companions: { name: 'الصحابة', count: 'أسئلة الصحابة' }
  };

  /* الأسئلة مختارة من نصوص قرآنية ومصادر حديثية وتواريخ مشهورة موثقة. */
  var BANK = [
    {c:'quran',q:'ما السورة التي تُسمّى أمّ الكتاب؟',a:['سورة البقرة','سورة الفاتحة','سورة الإخلاص','سورة الكهف'],k:1,e:'سُمّيت الفاتحة أمّ الكتاب وأمّ القرآن، وهي السبع المثاني.',s:'صحيح البخاري، كتاب التفسير، تفسير سورة الفاتحة؛ القرآن الكريم.'},
    {c:'quran',q:'في أي سورة توجد آية الكرسي؟',a:['آل عمران','النساء','البقرة','المائدة'],k:2,e:'آية الكرسي هي الآية رقم 255 من سورة البقرة.',s:'القرآن الكريم: سورة البقرة، الآية 255.'},
    {c:'quran',q:'ما السورة التي لا تبدأ بالبسملة في المصحف؟',a:['الأنفال','التوبة','يونس','هود'],k:1,e:'سورة التوبة هي السورة الوحيدة في المصحف التي لا تبدأ بالبسملة.',s:'المصحف الشريف: سورة التوبة.'},
    {c:'quran',q:'كم عدد آيات سورة الكوثر؟',a:['3 آيات','5 آيات','7 آيات','10 آيات'],k:0,e:'سورة الكوثر ثلاث آيات، وهي أقصر سور القرآن عددًا للآيات.',s:'القرآن الكريم: سورة الكوثر.'},
    {c:'quran',q:'ما أطول آية في القرآن الكريم؟',a:['آية الكرسي','آية الدَّين','آخر آية من البقرة','آية النور'],k:1,e:'آية الدَّين هي الآية 282 من سورة البقرة، وهي أطول آية في القرآن.',s:'القرآن الكريم: سورة البقرة، الآية 282.'},
    {c:'quran',q:'ما المقصود بالسبع المثاني في أشهر التفسير؟',a:['سورة الإخلاص','سورة الفاتحة','سورة الناس','سورة الملك'],k:1,e:'فسّر النبي ﷺ السبع المثاني بأنها سورة الفاتحة.',s:'صحيح البخاري، كتاب التفسير، حديث تفسير السبع المثاني.'},
    {c:'quran',q:'في أي سورة ورد أن ليلة القدر خير من ألف شهر؟',a:['سورة الدخان','سورة القدر','سورة العلق','سورة البينة'],k:1,e:'ورد ذلك صريحًا في سورة القدر.',s:'القرآن الكريم: سورة القدر، الآية 3.'},
    {c:'quran',q:'ما أول ما نزل من القرآن على النبي ﷺ؟',a:['سورة الفاتحة كاملة','أول آيات سورة العلق','سورة المدثر كاملة','آية الكرسي'],k:1,e:'أول ما نزل صدر سورة العلق: اقرأ باسم ربك الذي خلق، إلى آخر الآيات الأولى.',s:'صحيح البخاري، كتاب بدء الوحي، حديث 3؛ سورة العلق: 1–5.'},

    {c:'hadith',q:'من راوي حديث «إنما الأعمال بالنيات»؟',a:['أبو هريرة رضي الله عنه','عمر بن الخطاب رضي الله عنه','ابن عباس رضي الله عنهما','أنس بن مالك رضي الله عنه'],k:1,e:'يرويه عمر بن الخطاب رضي الله عنه، وهو من الأحاديث الجامعة في النية.',s:'صحيح البخاري، حديث 1؛ صحيح مسلم، حديث 1907.'},
    {c:'hadith',q:'كم عدد أركان الإسلام كما في حديث «بني الإسلام على خمس»؟',a:['أربعة','خمسة','ستة','سبعة'],k:1,e:'ذكر الحديث خمسة أركان: الشهادتين، الصلاة، الزكاة، الحج، وصوم رمضان.',s:'صحيح البخاري، حديث 8؛ صحيح مسلم، حديث 16.'},
    {c:'hadith',q:'ما الذي يبقى للإنسان من عمله بعد موته كما في الحديث؟',a:['ثلاثة أمور','أربعة أمور','أمران','أمر واحد'],k:0,e:'إذا مات الإنسان انقطع عمله إلا من صدقة جارية، أو علم ينتفع به، أو ولد صالح يدعو له.',s:'صحيح مسلم، حديث 1631.'},
    {c:'hadith',q:'بماذا أوصى النبي ﷺ من كان يؤمن بالله واليوم الآخر؟',a:['أن يكثر الكلام','أن يقلّد الناس','أن يقل خيرًا أو يصمت','أن يعتزل الناس دائمًا'],k:2,e:'الحديث يربط الإيمان بحفظ اللسان، وإكرام الجار، وإكرام الضيف.',s:'صحيح البخاري، حديث 6018؛ صحيح مسلم، حديث 47.'},
    {c:'hadith',q:'كم درجة تزيد صلاة الجماعة على صلاة الفذ في الحديث المشهور؟',a:['سبع درجات','سبع عشرة درجة','خمس وعشرون درجة','سبع وعشرون درجة'],k:3,e:'ورد فضل صلاة الجماعة بسبع وعشرين درجة في رواية صحيحة.',s:'صحيح البخاري، حديث 645؛ صحيح مسلم، حديث 650.'},
    {c:'hadith',q:'ما العمل الذي وصفه النبي ﷺ بأنه «شطر الإيمان»؟',a:['الصبر','الطهور','الصلاة','الصدقة'],k:1,e:'قال رسول الله ﷺ: «الطهور شطر الإيمان».',s:'صحيح مسلم، حديث 223.'},
    {c:'hadith',q:'أي عبارة وردت في الحديث عن أحب الأعمال إلى الله؟',a:['أدومها وإن قل','أطولها دائمًا','ما كان أمام الناس','ما كان مرة واحدة'],k:0,e:'قالت عائشة رضي الله عنها إن أحب الأعمال إلى الله أدومها وإن قل.',s:'صحيح البخاري، حديث 6464؛ صحيح مسلم، حديث 783.'},
    {c:'hadith',q:'ما معنى «المسلم من سلم المسلمون من لسانه ويده»؟',a:['أن يترك العمل','أن يكف أذاه عن الناس','أن لا يتكلم مطلقًا','أن يبتعد عن المجتمع'],k:1,e:'من كمال الإسلام أن يأمن الناس أذى المسلم في قوله وفعله.',s:'صحيح البخاري، حديث 10؛ صحيح مسلم، حديث 40.'},

    {c:'seerah',q:'إلى أي مدينة هاجر النبي ﷺ من مكة؟',a:['الطائف','القدس','المدينة المنورة','خيبر'],k:2,e:'هاجر النبي ﷺ من مكة إلى المدينة، وكانت الهجرة حدثًا مفصليًا في التاريخ الإسلامي.',s:'السيرة النبوية لابن هشام؛ صحيح البخاري، كتاب مناقب الأنصار.'},
    {c:'seerah',q:'من رافق النبي ﷺ في الهجرة إلى المدينة؟',a:['عمر بن الخطاب','أبو بكر الصديق','عثمان بن عفان','علي بن أبي طالب'],k:1,e:'كان أبو بكر الصديق رضي الله عنه رفيق النبي ﷺ في الغار وفي طريق الهجرة.',s:'القرآن الكريم: سورة التوبة، الآية 40؛ صحيح البخاري، حديث 3653.'},
    {c:'seerah',q:'من أول زوجات النبي ﷺ؟',a:['عائشة رضي الله عنها','حفصة رضي الله عنها','خديجة رضي الله عنها','أم سلمة رضي الله عنها'],k:2,e:'خديجة بنت خويلد رضي الله عنها هي أول زوجات النبي ﷺ.',s:'السيرة النبوية لابن هشام؛ صحيح البخاري، كتاب مناقب الأنصار.'},
    {c:'seerah',q:'في أي عمر نزل الوحي على النبي ﷺ؟',a:['25 سنة','35 سنة','40 سنة','45 سنة'],k:2,e:'بدأ نزول الوحي على رسول الله ﷺ وهو ابن أربعين سنة.',s:'صحيح البخاري، كتاب بدء الوحي؛ السيرة النبوية.'},
    {c:'seerah',q:'ما اسم الغار الذي كان فيه النبي ﷺ وأبو بكر أثناء الهجرة؟',a:['غار حراء','غار ثور','غار أحد','غار بدر'],k:1,e:'اختبأ النبي ﷺ وأبو بكر في غار ثور أثناء طريق الهجرة.',s:'القرآن الكريم: سورة التوبة، الآية 40؛ كتب السيرة.'},
    {c:'seerah',q:'في أي سنة هجرية وقعت غزوة بدر الكبرى؟',a:['السنة الأولى','السنة الثانية','السنة الثالثة','السنة الخامسة'],k:1,e:'وقعت غزوة بدر الكبرى في السنة الثانية للهجرة.',s:'السيرة النبوية لابن هشام؛ زاد المعاد لابن القيم.'},
    {c:'seerah',q:'في أي سنة هجرية كان فتح مكة؟',a:['السنة السادسة','السنة السابعة','السنة الثامنة','السنة العاشرة'],k:2,e:'كان فتح مكة في السنة الثامنة للهجرة.',s:'السيرة النبوية لابن هشام؛ زاد المعاد لابن القيم.'},
    {c:'seerah',q:'من أم النبي ﷺ؟',a:['آمنة بنت وهب','حليمة السعدية','صفية بنت عبد المطلب','فاطمة بنت أسد'],k:0,e:'آمنة بنت وهب هي والدة رسول الله ﷺ.',s:'السيرة النبوية لابن هشام؛ كتب السيرة المعتمدة.'},

    {c:'worship',q:'كم صلاة مفروضة على المسلم في اليوم والليلة؟',a:['ثلاث صلوات','أربع صلوات','خمس صلوات','ست صلوات'],k:2,e:'الصلوات المفروضة خمس في اليوم والليلة.',s:'صحيح البخاري، حديث 46؛ صحيح مسلم، حديث 11، في حديث الأعرابي.'},
    {c:'worship',q:'كم ركعة فرض صلاة الفجر؟',a:['ركعتان','ثلاث ركعات','أربع ركعات','خمس ركعات'],k:0,e:'صلاة الفجر المفروضة ركعتان.',s:'صحيح البخاري، كتاب مواقيت الصلاة؛ صحيح مسلم، كتاب صلاة المسافرين.'},
    {c:'worship',q:'في أي شهر يصوم المسلمون صيام الفريضة؟',a:['شعبان','رمضان','شوال','ذي الحجة'],k:1,e:'فرض الله صيام شهر رمضان على المسلمين.',s:'القرآن الكريم: سورة البقرة، الآية 183.'},
    {c:'worship',q:'كم شوطًا يطوف الحاج حول الكعبة؟',a:['خمسة أشواط','ستة أشواط','سبعة أشواط','ثمانية أشواط'],k:2,e:'الطواف حول الكعبة سبعة أشواط.',s:'صحيح مسلم، كتاب الحج؛ صفة حج النبي ﷺ.'},
    {c:'worship',q:'ما الصلاة التي تُختم بها صلاة الليل غالبًا؟',a:['الضحى','الوتر','الإشراق','الكسوف'],k:1,e:'قال النبي ﷺ: «اجعلوا آخر صلاتكم بالليل وترًا».',s:'صحيح البخاري، حديث 998؛ صحيح مسلم، حديث 751.'},
    {c:'worship',q:'ما القبلة التي يتوجه إليها المسلمون في الصلاة؟',a:['المسجد الأقصى','المسجد النبوي','الكعبة المشرفة','جبل عرفات'],k:2,e:'أُمر المسلمون بالتوجه إلى المسجد الحرام في الصلاة.',s:'القرآن الكريم: سورة البقرة، الآية 144.'},
    {c:'worship',q:'ما العبادة التي يبدأ فيها المسلم بالطواف حول الكعبة في العمرة؟',a:['السعي','الطواف','الوقوف بعرفة','رمي الجمار'],k:1,e:'الطواف حول الكعبة من أعمال العمرة، ويكون سبعة أشواط.',s:'صحيح مسلم، كتاب الحج؛ أبواب صفة الحج والعمرة.'},
    {c:'worship',q:'ما الركن الذي يلي الشهادتين في أركان الإسلام؟',a:['الصلاة','الحج','الصيام','الزكاة'],k:0,e:'في حديث بني الإسلام على خمس جاء بعد الشهادتين إقامة الصلاة.',s:'صحيح البخاري، حديث 8؛ صحيح مسلم، حديث 16.'},

    {c:'companions',q:'من أول الخلفاء الراشدين؟',a:['عمر بن الخطاب','أبو بكر الصديق','عثمان بن عفان','علي بن أبي طالب'],k:1,e:'أبو بكر الصديق رضي الله عنه أول الخلفاء الراشدين.',s:'صحيح البخاري، كتاب فضائل أصحاب النبي ﷺ؛ كتب التاريخ الإسلامي.'},
    {c:'companions',q:'من الصحابي الملقب بالفاروق؟',a:['أبو عبيدة بن الجراح','علي بن أبي طالب','عمر بن الخطاب','سعد بن أبي وقاص'],k:2,e:'اشتهر عمر بن الخطاب رضي الله عنه بلقب الفاروق.',s:'كتب فضائل الصحابة والتاريخ الإسلامي.'},
    {c:'companions',q:'من الصحابي الذي لُقّب بذي النورين؟',a:['عثمان بن عفان','طلحة بن عبيد الله','الزبير بن العوام','عبد الرحمن بن عوف'],k:0,e:'عثمان بن عفان رضي الله عنه لُقّب بذي النورين لزواجه من ابنتي رسول الله ﷺ.',s:'كتب فضائل الصحابة والسيرة النبوية.'},
    {c:'companions',q:'من الصحابي المعروف بكثرة رواية الحديث؟',a:['أبو هريرة','أبو جهل','أبو لهب','أبو سفيان'],k:0,e:'أبو هريرة رضي الله عنه من أكثر الصحابة رواية للحديث.',s:'سير أعلام النبلاء للذهبي؛ الإصابة في تمييز الصحابة لابن حجر.'},
    {c:'companions',q:'من أول مؤذن في الإسلام؟',a:['عبد الله بن مسعود','بلال بن رباح','زيد بن ثابت','خالد بن الوليد'],k:1,e:'بلال بن رباح رضي الله عنه مؤذن رسول الله ﷺ.',s:'صحيح البخاري، كتاب الأذان؛ صحيح مسلم، فضائل بلال.'},
    {c:'companions',q:'من الصحابي الذي نام في فراش النبي ﷺ ليلة الهجرة؟',a:['علي بن أبي طالب','أبو بكر الصديق','عثمان بن عفان','سعد بن معاذ'],k:0,e:'نام علي بن أبي طالب رضي الله عنه في فراش النبي ﷺ ليلة خروجه للهجرة.',s:'السيرة النبوية لابن هشام؛ كتب المغازي والسيرة.'},
    {c:'companions',q:'من الصحابي الذي اشتهر بأنه كاتب الوحي، وجمع القرآن في عهد أبي بكر؟',a:['زيد بن ثابت','بلال بن رباح','أبو هريرة','سلمان الفارسي'],k:0,e:'كلّف أبو بكر الصديق زيد بن ثابت رضي الله عنهما بجمع القرآن بعد اليمامة.',s:'صحيح البخاري، حديث 4986.'},
    {c:'companions',q:'من الصحابي الذي أشار بحفر الخندق في غزوة الأحزاب؟',a:['سلمان الفارسي','أبو ذر الغفاري','عمار بن ياسر','المقداد بن عمرو'],k:0,e:'اشتهرت مشورة سلمان الفارسي رضي الله عنه بحفر الخندق حول المدينة.',s:'كتب السيرة والمغازي، ومنها زاد المعاد لابن القيم.'}
  ];

  var state = {
    mode: 'daily',
    category: null,
    questions: [],
    index: 0,
    selected: null,
    checked: false,
    answers: [],
    lastMode: 'daily'
  };

  function safeGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function safeSet(key, value) {
    try { localStorage.setItem(key, value); } catch (e) {}
  }
  function shuffle(list, random) {
    var copy = list.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(random() * (i + 1));
      var t = copy[i]; copy[i] = copy[j]; copy[j] = t;
    }
    return copy;
  }
  function systemRandom() { return Math.random(); }
  function daySeed() {
    var p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Algiers', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    var n = 2166136261;
    for (var i = 0; i < p.length; i++) { n ^= p.charCodeAt(i); n = Math.imul(n, 16777619); }
    return function () { n += 0x6D2B79F5; var t = n; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function dailyQuestions() {
    var rnd = daySeed();
    var keys = Object.keys(categories);
    return keys.map(function (key) {
      var pool = BANK.filter(function (item) { return item.c === key; });
      return shuffle(pool, rnd)[0];
    });
  }
  function allQuestions() {
    return shuffle(BANK, systemRandom).slice(0, 10);
  }
  function categoryQuestions(key) {
    var pool = BANK.filter(function (item) { return item.c === key; });
    return shuffle(pool, systemRandom).slice(0, Math.min(5, pool.length));
  }
  function updateBest() {
    var best = Number(safeGet(BEST_KEY) || 0);
    $('bestScore').textContent = best ? best + '%' : '—';
  }
  function setScreen(name) {
    $('quizHome').hidden = name !== 'home';
    $('quizPlay').hidden = name !== 'play';
    $('quizResult').hidden = name !== 'result';
    if (name === 'play') $('quizPlay').scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (name === 'result') $('quizResult').scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (name === 'home') $('quizHome').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function start(mode, category) {
    state.mode = mode;
    state.category = category || null;
    state.lastMode = mode;
    state.questions = mode === 'daily' ? dailyQuestions() : mode === 'all' ? allQuestions() : categoryQuestions(category);
    state.index = 0;
    state.selected = null;
    state.checked = false;
    state.answers = [];
    setScreen('play');
    renderQuestion();
  }
  function renderQuestion() {
    var item = state.questions[state.index];
    state.selected = null;
    state.checked = false;
    $('questionCategory').textContent = categories[item.c].name;
    $('questionCounter').textContent = 'السؤال ' + (state.index + 1) + ' من ' + state.questions.length;
    var percent = Math.round((state.index / state.questions.length) * 100);
    $('progressFill').style.width = percent + '%';
    $('progressBar').setAttribute('aria-valuenow', String(percent));
    $('questionText').textContent = item.q;
    $('answerOptions').textContent = '';
    $('answerFeedback').className = 'quiz-feedback';
    $('feedbackTitle').textContent = '';
    $('feedbackExplanation').textContent = '';
    $('feedbackSource').textContent = '';
    $('checkAnswer').hidden = false;
    $('checkAnswer').disabled = true;
    $('nextQuestion').hidden = true;
    var labels = ['أ', 'ب', 'ج', 'د'];
    var opts = item.a.map(function (text, index) { return { text: text, correct: index === item.k }; });
    opts = shuffle(opts, systemRandom);
    state.currentOptions = opts;
    opts.forEach(function (opt, index) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option';
      btn.setAttribute('aria-pressed', 'false');
      var letter = document.createElement('span');
      letter.className = 'option-letter';
      letter.textContent = labels[index];
      var label = document.createElement('span');
      label.textContent = opt.text;
      btn.appendChild(letter);
      btn.appendChild(label);
      btn.addEventListener('click', function () { selectOption(index); });
      $('answerOptions').appendChild(btn);
    });
  }
  function selectOption(index) {
    if (state.checked) return;
    state.selected = index;
    Array.prototype.forEach.call($('answerOptions').children, function (btn, i) {
      btn.setAttribute('aria-pressed', i === index ? 'true' : 'false');
    });
    $('checkAnswer').disabled = false;
  }
  function checkAnswer() {
    if (state.selected === null || state.checked) return;
    var item = state.questions[state.index];
    var selectedOption = state.currentOptions[state.selected];
    var correct = selectedOption.correct;
    state.checked = true;
    state.answers.push({ question: item, selected: selectedOption.text, correct: correct, correctText: item.a[item.k] });
    Array.prototype.forEach.call($('answerOptions').children, function (btn, i) {
      btn.disabled = true;
      if (state.currentOptions[i].correct) btn.classList.add('is-correct');
      else if (i === state.selected) btn.classList.add('is-wrong');
    });
    $('answerFeedback').className = 'quiz-feedback show ' + (correct ? 'good' : 'bad');
    $('feedbackTitle').textContent = correct ? 'إجابة صحيحة، أحسنت!' : 'ليست الإجابة الصحيحة';
    $('feedbackExplanation').textContent = (correct ? '' : 'الإجابة الصحيحة: ' + item.a[item.k] + '. ') + item.e;
    $('feedbackSource').textContent = 'المصدر: ' + item.s;
    $('checkAnswer').hidden = true;
    $('nextQuestion').hidden = false;
    $('nextQuestion').textContent = state.index === state.questions.length - 1 ? 'عرض النتيجة' : 'السؤال التالي';
  }
  function nextQuestion() {
    if (!state.checked) return;
    if (state.index < state.questions.length - 1) {
      state.index++;
      renderQuestion();
    } else {
      showResult();
    }
  }
  function showResult() {
    var correct = state.answers.filter(function (answer) { return answer.correct; }).length;
    var total = state.questions.length;
    var percent = Math.round((correct / total) * 100);
    var wrong = total - correct;
    $('resultScore').innerHTML = correct + '<small> / ' + total + '</small>';
    $('correctCount').textContent = correct;
    $('wrongCount').textContent = wrong;
    $('resultPercent').textContent = percent + '%';
    $('resultHeading').textContent = percent === 100 ? 'إتقان رائع!' : percent >= 80 ? 'أحسنت، نتيجة مميزة!' : percent >= 60 ? 'عمل جيد، واصل التعلّم!' : 'محاولة طيبة، تعلّمك هو المكسب!';
    $('resultMessage').textContent = percent === 100 ? 'أجبت عن جميع الأسئلة بشكل صحيح.' : 'راجع التوضيحات والمصادر، وستزداد معرفتك بإذن الله.';
    $('reviewList').textContent = '';
    state.answers.forEach(function (answer, index) {
      var box = document.createElement('div');
      box.className = 'quiz-review-item';
      var title = document.createElement('b');
      title.textContent = (index + 1) + '. ' + answer.question.q;
      var result = document.createElement('p');
      result.className = answer.correct ? 'review-ok' : 'review-no';
      result.textContent = answer.correct ? 'إجابتك: ' + answer.selected + ' — صحيحة' : 'إجابتك: ' + answer.selected + ' — الصحيحة: ' + answer.correctText;
      var source = document.createElement('p');
      source.textContent = 'المصدر: ' + answer.question.s;
      box.appendChild(title); box.appendChild(result); box.appendChild(source);
      $('reviewList').appendChild(box);
    });
    var best = Number(safeGet(BEST_KEY) || 0);
    if (percent > best) safeSet(BEST_KEY, String(percent));
    updateBest();
    $('retryQuiz').textContent = 'إعادة ' + (state.mode === 'daily' ? 'تحدي اليوم' : state.mode === 'category' ? 'اختبار المجال' : 'الاختبار');
    $('progressFill').style.width = '100%';
    $('progressBar').setAttribute('aria-valuenow', '100');
    setScreen('result');
  }
  function shareText() {
    var correct = state.answers.filter(function (answer) { return answer.correct; }).length;
    var total = state.questions.length;
    var percent = Math.round((correct / total) * 100);
    return 'أنهيت اختبارًا في مسابقة زاد عبيدة!\nنتيجتي: ' + correct + ' من ' + total + ' (' + percent + '%).\nاختبر معلوماتك أنت أيضًا:\nhttps://zad-oubaida.github.io/zad-almuslim/quiz.html';
  }
  async function shareResult() {
    var text = shareText();
    if (navigator.share) {
      try { await navigator.share({ title: 'نتيجتي في مسابقة زاد عبيدة', text: text, url: 'https://zad-oubaida.github.io/zad-almuslim/quiz.html' }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(text);
      else {
        var input = document.createElement('textarea');
        input.value = text; input.style.position = 'fixed'; input.style.opacity = '0';
        document.body.appendChild(input); input.select();
        var ok = document.execCommand('copy'); input.remove();
        if (!ok) throw new Error('copy failed');
      }
      alert('تم نسخ النتيجة. يمكنك لصقها ومشاركتها.');
    } catch (e) { alert('تعذرت مشاركة النتيجة من هذا المتصفح.'); }
  }

  document.addEventListener('click', function (event) {
    var startButton = event.target.closest('[data-start]');
    if (startButton) { start(startButton.getAttribute('data-start'), null); return; }
    var categoryButton = event.target.closest('[data-category]');
    if (categoryButton) { start('category', categoryButton.getAttribute('data-category')); return; }
  });
  $('checkAnswer').addEventListener('click', checkAnswer);
  $('nextQuestion').addEventListener('click', nextQuestion);
  $('quitQuiz').addEventListener('click', function () { setScreen('home'); });
  $('backToCategories').addEventListener('click', function () { setScreen('home'); });
  $('retryQuiz').addEventListener('click', function () { start(state.mode, state.category); });
  $('shareResult').addEventListener('click', shareResult);
  updateBest();
})();