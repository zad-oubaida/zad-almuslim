'use strict';
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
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
    {c:'companions',q:'من الصحابي الذي اشتهر بأنه كاتب الوحي، وجمع القرآن في عهد أبي بكر؟',a:['زيد بن ثابت','بلال بن رباح','أبو هريرة','سلمان الفارسي'],k:0,e:'كلّف أبو بكر الصديق زيد بن ثابت رضي الله عنهما بجمع القرآن بعد اليمامة.',s:'صحيح البخاري، حديث 4986.'},
    {c:'companions',q:'من الصحابي الذي وصفه النبي ﷺ بأنه أمين هذه الأمة؟',a:['أبو عبيدة بن الجراح','خالد بن الوليد','سعد بن أبي وقاص','عبد الرحمن بن عوف'],k:0,e:'قال النبي ﷺ: «لكل أمة أمين، وأمين هذه الأمة أبو عبيدة بن الجراح».',s:'صحيح البخاري، حديث 4382؛ صحيح مسلم، حديث 2419.'}
  ];

  var BEST_KEY = 'zad_quiz_best_v1';
  var PROFILE_KEY = 'zad_quiz_profile_v2';
  var CATEGORIES = {
    quran: { name: 'القرآن الكريم' },
    hadith: { name: 'السنة النبوية' },
    seerah: { name: 'السيرة النبوية' },
    worship: { name: 'العبادات' },
    companions: { name: 'الصحابة' }
  };

  var ADVANCED_BANK = [
    {c:'quran',q:'ما السورة التي وردت فيها البسملة في موضعين: في بدايتها وداخل إحدى آياتها؟',a:['سورة النمل','سورة التوبة','سورة مريم','سورة يوسف'],k:0,e:'وردت البسملة في أول سورة النمل، ثم في الآية 30 ضمن كتاب سليمان عليه السلام: «إنه من سليمان وإنه بسم الله الرحمن الرحيم».',s:'القرآن الكريم: سورة النمل، الآية 30.',id:'a0'},
    {c:'quran',q:'في أي آية ورد ذكر بيعة الرضوان؟',a:['آل عمران: 103','الفتح: 18','التوبة: 40','الأنفال: 41'],k:1,e:'قال تعالى: «لقد رضي الله عن المؤمنين إذ يبايعونك تحت الشجرة»، وهي الآية الثامنة عشرة من سورة الفتح.',s:'القرآن الكريم: سورة الفتح، الآية 18.',id:'a1'},
    {c:'quran',q:'ما المقصود بالسورتين الزهراوين في الحديث؟',a:['الفاتحة والإخلاص','البقرة وآل عمران','الأنعام والأعراف','الفلق والناس'],k:1,e:'ورد في صحيح مسلم الحث على قراءة الزهراوين، وهما سورة البقرة وسورة آل عمران.',s:'صحيح مسلم، حديث 804.',id:'a2'},
    {c:'hadith',q:'كيف عرّف حديث جبريل الإحسان؟',a:['أن تعبد الله كأنك تراه','أن تكثر من المال','أن تترك مخالطة الناس','أن تصوم كل يوم'],k:0,e:'جاء في حديث جبريل: «أن تعبد الله كأنك تراه، فإن لم تكن تراه فإنه يراك».',s:'صحيح مسلم، حديث 8.',id:'a3'},
    {c:'hadith',q:'من الصحابي الذي روى حديث جبريل المشهور في مراتب الدين؟',a:['أبو هريرة','عمر بن الخطاب','عبد الله بن عمر','أنس بن مالك'],k:1,e:'يرويه عمر بن الخطاب رضي الله عنه، وفيه سؤال جبريل عن الإسلام والإيمان والإحسان.',s:'صحيح مسلم، حديث 8.',id:'a4'},
    {c:'seerah',q:'ما اسم البيعة التي أخذها النبي ﷺ من الصحابة تحت الشجرة؟',a:['بيعة العقبة','بيعة الرضوان','بيعة النساء','بيعة النصرة'],k:1,e:'وقعت بيعة الرضوان في الحديبية، وأثنى الله على أهلها في سورة الفتح.',s:'القرآن الكريم: سورة الفتح، الآية 18.',id:'a5'},
    {c:'seerah',q:'ما الغزوة التي وصف القرآن يومها بأنه «يوم الفرقان»؟',a:['أحد','الخندق','بدر','حنين'],k:2,e:'ورد وصف يوم الفرقان في سياق الحديث عن يوم التقى الجمعان في بدر.',s:'القرآن الكريم: سورة الأنفال، الآية 41؛ كتب السيرة.',id:'a6'},
    {c:'companions',q:'من الصحابي الذي أشار بحفر الخندق في غزوة الأحزاب وفق المشهور في كتب السيرة؟',a:['سلمان الفارسي','أبو هريرة','بلال بن رباح','زيد بن ثابت'],k:0,e:'تذكر كتب السيرة أن سلمان الفارسي رضي الله عنه أشار بحفر الخندق، وهي خطة دفاعية عُرفت بها الغزوة.',s:'السيرة النبوية لابن هشام؛ زاد المعاد لابن القيم، أحداث غزوة الخندق.',id:'a7'},
    {c:'worship',q:'ما الوقت الذي ورد النهي فيه عن الصلاة بعد أداء صلاة العصر؟',a:['حتى تغرب الشمس','حتى يدخل وقت العشاء','حتى منتصف الليل','حتى شروق الشمس'],k:0,e:'ورد النهي عن الصلاة بعد العصر حتى تغرب الشمس، مع وجود تفصيل فقهي في أنواع الصلوات المستثناة.',s:'صحيح البخاري، حديث 586؛ صحيح مسلم، حديث 827.',id:'a8'},
    {c:'seerah',q:'ما الاسم القرآني الذي اشتهرت به غزوة الخندق؟',a:['غزوة الأحزاب','غزوة بدر','غزوة حنين','غزوة تبوك'],k:0,e:'سميت في القرآن سورة الأحزاب، وورد ذكر اجتماع الأحزاب على المسلمين في الآيات الأولى من السورة.',s:'القرآن الكريم: سورة الأحزاب، الآية 9 وما بعدها؛ كتب السيرة.',id:'a9'}
  ];

  var TRUE_FALSE_BANK = [
    {id:'tf0',type:'tf',c:'quran',q:'سورة التوبة هي السورة التي لا تبدأ بالبسملة في المصحف.',truth:true,e:'صحيح؛ سورة التوبة لا تُفتتح بالبسملة في المصحف.',s:'المصحف الشريف: سورة التوبة.'},
    {id:'tf1',type:'tf',c:'quran',q:'آية الكرسي هي الآية 255 من سورة آل عمران.',truth:false,e:'غير صحيح؛ آية الكرسي هي الآية 255 من سورة البقرة.',s:'القرآن الكريم: سورة البقرة، الآية 255.'},
    {id:'tf2',type:'tf',c:'seerah',q:'وقعت غزوة بدر الكبرى في السنة الثانية للهجرة.',truth:true,e:'صحيح؛ وقعت غزوة بدر الكبرى في رمضان من السنة الثانية للهجرة.',s:'السيرة النبوية لابن هشام؛ زاد المعاد لابن القيم.'},
    {id:'tf3',type:'tf',c:'seerah',q:'هاجر النبي ﷺ من مكة إلى الطائف.',truth:false,e:'غير صحيح؛ كانت الهجرة النبوية من مكة إلى المدينة المنورة.',s:'القرآن الكريم: سورة التوبة، الآية 40؛ صحيح البخاري، حديث 3653.'},
    {id:'tf4',type:'tf',c:'hadith',q:'عدد أركان الإسلام في حديث «بني الإسلام على خمس» أربعة أركان.',truth:false,e:'غير صحيح؛ نص الحديث على خمسة أركان.',s:'صحيح البخاري، حديث 8؛ صحيح مسلم، حديث 16.'},
    {id:'tf5',type:'tf',c:'hadith',q:'من كمال الإسلام أن يسلم الناس من لسان المسلم ويده.',truth:true,e:'صحيح؛ هذا معنى حديث «المسلم من سلم المسلمون من لسانه ويده».',s:'صحيح البخاري، حديث 10؛ صحيح مسلم، حديث 40.'},
    {id:'tf6',type:'tf',c:'quran',q:'أول ما نزل من القرآن صدر سورة المدثر.',truth:false,e:'غير صحيح؛ أول ما نزل صدر سورة العلق، «اقرأ باسم ربك الذي خلق».',s:'صحيح البخاري، حديث 3؛ سورة العلق، الآيات 1–5.'},
    {id:'tf7',type:'tf',c:'companions',q:'أبو بكر الصديق رضي الله عنه رافق النبي ﷺ في الهجرة.',truth:true,e:'صحيح؛ كان أبو بكر رضي الله عنه مع النبي ﷺ في الغار وفي طريق الهجرة.',s:'القرآن الكريم: سورة التوبة، الآية 40؛ صحيح البخاري، حديث 3653.'}
  ];

  var VERSE_BANK = [
    {id:'v0',c:'quran',q:'أكمل الآية: «الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ»',a:['الرَّحْمَٰنِ الرَّحِيمِ','مَالِكِ يَوْمِ الدِّينِ','إِيَّاكَ نَعْبُدُ','اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ'],k:0,e:'الآية التالية في سورة الفاتحة هي: «الرَّحْمَٰنِ الرَّحِيمِ».',s:'القرآن الكريم: سورة الفاتحة، الآيتان 2–3.'},
    {id:'v1',c:'quran',q:'أكمل الآية: «قُلْ هُوَ اللَّهُ أَحَدٌ»',a:['اللَّهُ الصَّمَدُ','لَمْ يَلِدْ وَلَمْ يُولَدْ','وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ','مِن شَرِّ مَا خَلَقَ'],k:0,e:'تليها الآية: «اللَّهُ الصَّمَدُ».',s:'القرآن الكريم: سورة الإخلاص، الآيتان 1–2.'},
    {id:'v2',c:'quran',q:'أكمل الآية: «قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ»',a:['وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ','مِن شَرِّ مَا خَلَقَ','وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ','وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ'],k:1,e:'تليها الآية: «مِن شَرِّ مَا خَلَقَ».',s:'القرآن الكريم: سورة الفلق، الآيتان 1–2.'},
    {id:'v3',c:'quran',q:'أكمل الآية: «إِنَّا أَنزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ»',a:['لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ','وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ','تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا','سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ'],k:1,e:'تليها الآية: «وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ».',s:'القرآن الكريم: سورة القدر، الآيتان 1–2.'},
    {id:'v4',c:'quran',q:'أكمل الآية: «وَالْعَصْرِ»',a:['إِنَّ الْإِنسَانَ لَفِي خُسْرٍ','إِلَّا الَّذِينَ آمَنُوا','وَتَوَاصَوْا بِالْحَقِّ','وَتَوَاصَوْا بِالصَّبْرِ'],k:0,e:'تليها الآية: «إِنَّ الْإِنسَانَ لَفِي خُسْرٍ».',s:'القرآن الكريم: سورة العصر، الآيتان 1–2.'},
    {id:'v5',c:'quran',q:'أكمل الآية: «اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ»',a:['لَهُ مَا فِي السَّمَاوَاتِ','لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ','وَهُوَ الْعَلِيُّ الْعَظِيمُ','مَن ذَا الَّذِي يَشْفَعُ عِندَهُ'],k:1,e:'يتواصل نص آية الكرسي بقوله تعالى: «لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ».',s:'القرآن الكريم: سورة البقرة، الآية 255.'}
  ];

  var TIMELINE_QUESTION = {
    id:'timeline0',type:'timeline',c:'seerah',q:'رتّب هذه المحطات من السيرة النبوية من الأقدم إلى الأحدث.',
    events:[
      {id:'hijra',text:'الهجرة النبوية إلى المدينة (1 هـ)'},
      {id:'badr',text:'غزوة بدر الكبرى (2 هـ)'},
      {id:'uhud',text:'غزوة أُحد (3 هـ)'},
      {id:'hudaybiya',text:'صلح الحديبية (6 هـ)'},
      {id:'makkah',text:'فتح مكة (8 هـ)'}
    ],
    e:'بدأ الترتيب بالهجرة في السنة الأولى، ثم بدر في الثانية، وأحد في الثالثة، والحديبية في السادسة، وفتح مكة في الثامنة للهجرة.',
    s:'السيرة النبوية لابن هشام؛ زاد المعاد لابن القيم، أحداث الأعوام 1–8 هـ.'
  };

  var MATCH_QUESTION = {
    id:'match0',type:'match',c:'quran',q:'اربط كل سورة بالمعلومة الصحيحة.',
    pairs:[
      {id:'fatiha',left:'سورة الفاتحة',right:'السبع المثاني'},
      {id:'baqara',left:'سورة البقرة',right:'توجد فيها آية الكرسي'},
      {id:'qadr',left:'سورة القدر',right:'فيها ذكر ليلة خير من ألف شهر'},
      {id:'naml',left:'سورة النمل',right:'وردت فيها البسملة ضمن الآية 30'}
    ],
    e:'الفاتحة هي السبع المثاني، وآية الكرسي في البقرة، وسورة القدر تتحدث عن ليلة القدر، وفي النمل ورد كتاب سليمان متضمنًا البسملة.',
    s:'القرآن الكريم: الفاتحة 1:1–7؛ البقرة 2:255؛ القدر 97:1–3؛ النمل 27:30؛ صحيح البخاري، حديث 4474.'
  };

  var SEASONS = {
    ramadan:[
      {id:'sr0',c:'worship',q:'في أي آية سُمّي شهر رمضان وذُكر الأمر بصيامه؟',a:['البقرة: 183','البقرة: 185','آل عمران: 97','المائدة: 3'],k:1,e:'تذكر الآية 185 من سورة البقرة شهر رمضان صراحة، وتبين أن من شهد الشهر فليصمه.',s:'القرآن الكريم: سورة البقرة، الآية 185.'},
      {id:'sr1',c:'hadith',q:'ما جزاء من صام رمضان إيمانًا واحتسابًا كما في الحديث؟',a:['غفر له ما تقدم من ذنبه','وجب له الحج','غفر له كل ما سيأتي حتمًا','لا يكتب عليه عمل'],k:0,e:'قال النبي ﷺ: «من صام رمضان إيمانًا واحتسابًا غفر له ما تقدم من ذنبه».',s:'صحيح البخاري، حديث 38؛ صحيح مسلم، حديث 760.'},
      {id:'sr2',c:'hadith',q:'ماذا ورد في الحديث عند دخول شهر رمضان؟',a:['تغلق أبواب الجنة','تفتح أبواب السماء وتغلق أبواب جهنم وتصفد الشياطين','يتوقف الليل والنهار','تتغير أوقات الصلوات'],k:1,e:'ورد في الحديث أن أبواب السماء تفتح، وأبواب جهنم تغلق، وتصفد الشياطين عند دخول رمضان.',s:'صحيح البخاري، حديث 1899؛ صحيح مسلم، حديث 1079.'},
      {id:'sr3',c:'quran',q:'في أي سورة ورد أن ليلة القدر خير من ألف شهر؟',a:['سورة الدخان','سورة القدر','سورة العلق','سورة البينة'],k:1,e:'ورد ذلك في الآية الثالثة من سورة القدر.',s:'القرآن الكريم: سورة القدر، الآية 3.'}
    ],
    hajj:[
      {id:'sh0',c:'worship',q:'ما الموقف الذي جاء في الحديث أنه ركن عظيم من أركان الحج بلفظ «الحج عرفة»؟',a:['الطواف','الوقوف بعرفة','رمي الجمار','السعي'],k:1,e:'ورد في الحديث «الحج عرفة»، وفيه بيان عظم شأن الوقوف بعرفة في الحج.',s:'جامع الترمذي، حديث 889، وحسّنه وصححه أهل العلم؛ سنن أبي داود، حديث 1949.'},
      {id:'sh1',c:'quran',q:'ما الشرط الذي ذكرته آية الحج في وجوبه على الناس؟',a:['أن يكون المسلم مقيمًا في مكة','الاستطاعة إليه سبيلًا','أن يكون قد حج عن غيره','أن يكون متزوجًا'],k:1,e:'قال تعالى: «ولله على الناس حج البيت من استطاع إليه سبيلًا»، فالاستطاعة شرط الوجوب.',s:'القرآن الكريم: سورة آل عمران، الآية 97.'},
      {id:'sh2',c:'quran',q:'في أي سورة وردت عبارة «الحج أشهر معلومات»؟',a:['البقرة','النساء','التوبة','الحج'],k:0,e:'وردت العبارة في سورة البقرة ضمن أحكام الحج.',s:'القرآن الكريم: سورة البقرة، الآية 197.'},
      {id:'sh3',c:'quran',q:'إلى أي بيت يتوجه المسلمون في الطواف؟',a:['المسجد النبوي','الكعبة المشرفة','المسجد الأقصى','مسجد قباء'],k:1,e:'الطواف عبادة حول الكعبة المشرفة في المسجد الحرام.',s:'القرآن الكريم: سورة الحج، الآية 29؛ صحيح مسلم، كتاب الحج.'}
    ],
    dhulhijjah:[
      {id:'sd0',c:'hadith',q:'ما فضل العمل الصالح في الأيام العشر الأولى من ذي الحجة؟',a:['لا فضل لها على غيرها','هو أحب إلى الله من العمل في غيرها من الأيام','يقتصر الفضل على الصيام فقط','لا يشرع فيها إلا الحج'],k:1,e:'ورد أن العمل الصالح في هذه الأيام أحب إلى الله من العمل في غيرها، كما في حديث ابن عباس.',s:'صحيح البخاري، حديث 969؛ جامع الترمذي، حديث 757.'},
      {id:'sd1',c:'worship',q:'ما فضل صيام يوم عرفة لغير الحاج كما في حديث أبي قتادة؟',a:['يكفّر السنة الماضية والقادمة','يكفّر شهرًا واحدًا','يكفّر السنة الماضية فقط','ليس له فضل خاص'],k:0,e:'ورد أن صيام يوم عرفة يكفّر السنة التي قبله والسنة التي بعده. والسؤال هنا عن غير الحاج.',s:'صحيح مسلم، حديث 1162.'},
      {id:'sd2',c:'quran',q:'أي سورة تضم الآية التي أقسم الله فيها بليالٍ عشر؟',a:['الفجر','الضحى','الليل','الشمس'],k:0,e:'قال تعالى: «وَلَيَالٍ عَشْرٍ» في سورة الفجر. ويدخل في تفسيرها أقوال لأهل العلم، منها عشر ذي الحجة.',s:'القرآن الكريم: سورة الفجر، الآية 2؛ تفسير ابن كثير عند الآية.'},
      {id:'sd3',c:'seerah',q:'في أي يوم من شهر ذي الحجة يكون يوم عرفة؟',a:['السابع','الثامن','التاسع','العاشر'],k:2,e:'يوم عرفة هو اليوم التاسع من ذي الحجة، وهو يوم الوقوف بعرفة للحجاج.',s:'كتب مناسك الحج المعتمدة؛ صحيح مسلم، حديث 1162.'}
    ]
  };

  var state = {
    mode:'daily', category:null, questions:[], index:0, selected:null, checked:false,
    answers:[], currentOptions:[], timelineOrder:[], challenge:false
  };
  var selectedDifficulty = 'all';

  function emptyProfile(){
    return {runs:0,answered:0,correct:0,best:0,byCategory:{},dailyDates:[],saved:[],review:[],history:[]};
  }
  function safeGet(key){try{return localStorage.getItem(key);}catch(e){return null;}}
  function safeSet(key,value){try{localStorage.setItem(key,value);}catch(e){}}
  function loadProfile(){
    var p=emptyProfile();
    try{
      var saved=JSON.parse(safeGet(PROFILE_KEY)||'{}');
      Object.keys(p).forEach(function(k){if(saved[k]!==undefined)p[k]=saved[k];});
      if(!p.byCategory||typeof p.byCategory!=='object')p.byCategory={};
      p.best=Math.max(Number(p.best)||0,Number(safeGet(BEST_KEY))||0);
      ['dailyDates','saved','review','history'].forEach(function(k){if(!Array.isArray(p[k]))p[k]=[];});
    }catch(e){}
    return p;
  }
  var profile=loadProfile();
  function persist(){safeSet(PROFILE_KEY,JSON.stringify(profile));}
  function shuffle(list,random){
    var copy=list.slice();
    for(var i=copy.length-1;i>0;i--){var j=Math.floor(random()*(i+1));var t=copy[i];copy[i]=copy[j];copy[j]=t;}
    return copy;
  }
  function pick(list,count){return shuffle(list,Math.random).slice(0,Math.min(count,list.length));}
  function todayKey(){
    var parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Algiers',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
    var map={};parts.forEach(function(p){map[p.type]=p.value;});
    return map.year+'-'+map.month+'-'+map.day;
  }
  function dateShift(dateString,amount){
    var p=dateString.split('-').map(Number);
    var d=new Date(Date.UTC(p[0],p[1]-1,p[2]+amount));
    return d.toISOString().slice(0,10);
  }
  function currentStreak(){
    var dates=profile.dailyDates.slice().sort();
    if(!dates.length)return 0;
    var last=dates[dates.length-1],today=todayKey();
    if(last!==today&&last!==dateShift(today,-1))return 0;
    var streak=0,cursor=last;
    while(dates.indexOf(cursor)!==-1){streak++;cursor=dateShift(cursor,-1);}
    return streak;
  }
  function allQuestionPools(){
    var regular=BANK.map(function(q,i){q._uid='b'+i;q._type=q._type||'mcq';return q;});
    var advanced=ADVANCED_BANK.map(function(q){q._uid=q.id;q._type='mcq';return q;});
    var tf=TRUE_FALSE_BANK.map(function(q){q._uid=q.id;return q;});
    var verses=VERSE_BANK.map(function(q){q._uid=q.id;q._type='mcq';return q;});
    TIMELINE_QUESTION._uid=TIMELINE_QUESTION.id;
    MATCH_QUESTION._uid=MATCH_QUESTION.id;
    Object.keys(SEASONS).forEach(function(key){SEASONS[key].forEach(function(q){q._uid=q.id;q._type='mcq';});});
    return regular.concat(advanced,tf,verses,[TIMELINE_QUESTION,MATCH_QUESTION],SEASONS.ramadan,SEASONS.hajj,SEASONS.dhulhijjah);
  }
  var ALL_QUESTIONS=allQuestionPools();
  function findQuestion(id){return ALL_QUESTIONS.filter(function(q){return q._uid===id;})[0]||null;}
  function difficultyOf(q){
    var idx=BANK.indexOf(q);
    if(idx<0)return q._difficulty||'hard';
    var same=BANK.filter(function(x){return x.c===q.c;});
    var pos=same.indexOf(q);
    return pos<4?'easy':'medium';
  }
  function difficultyPool(list){
    if(selectedDifficulty==='all')return list.slice();
    if(selectedDifficulty==='hard')return list.filter(function(q){return q._difficulty==='hard'||ADVANCED_BANK.indexOf(q)!==-1;});
    return list.filter(function(q){return difficultyOf(q)===selectedDifficulty;});
  }
  function baseBank(){
    var pool=BANK.concat(ADVANCED_BANK);
    return difficultyPool(pool);
  }
  function chooseCategory(key,count){
    var pool=baseBank().filter(function(q){return q.c===key;});
    if(!pool.length)pool=BANK.filter(function(q){return q.c===key;});
    return pick(pool,count);
  }
  function dailyQuestions(){
    var rand=Number(todayKey().replace(/-/g,''))||1;
    var keys=Object.keys(CATEGORIES);
    return keys.map(function(key){
      var pool=baseBank().filter(function(q){return q.c===key;});
      if(!pool.length)pool=BANK.filter(function(q){return q.c===key;});
      return pool[rand%pool.length];
    });
  }
  function mcq(q){
    var copy={};
    Object.keys(q).forEach(function(k){copy[k]=q[k];});
    copy._type=q._type||q.type||'mcq';
    return copy;
  }
  function normalizeQuestion(q){
    var copy=mcq(q);
    if(!copy._uid)copy._uid=copy.id||copy.q;
    return copy;
  }
  function setScreen(name){
    $('quizHome').hidden=name!=='home';
    $('quizPlay').hidden=name!=='play';
    $('quizResult').hidden=name!=='result';
    if(name==='play')$('quizPlay').scrollIntoView({behavior:'smooth',block:'start'});
    if(name==='result')$('quizResult').scrollIntoView({behavior:'smooth',block:'start'});
    if(name==='home')$('quizHome').scrollIntoView({behavior:'smooth',block:'start'});
  }
  function start(mode,category,provided){
    state.mode=mode;state.category=category||null;state.index=0;state.selected=null;state.checked=false;
    state.answers=[];state.challenge=mode==='challenge';
    var questions=[];
    if(provided)questions=provided.slice();
    else if(mode==='daily')questions=dailyQuestions();
    else if(mode==='all')questions=pick(baseBank(),10);
    else if(mode==='category')questions=chooseCategory(category,5);
    else if(mode==='weak'){
      var cats=Object.keys(CATEGORIES),rank=cats.map(function(key){
        var x=profile.byCategory[key]||{correct:0,total:0};
        return {key:key,ratio:x.total?x.correct/x.total:1,total:x.total};
      }).filter(function(x){return x.total>0;}).sort(function(a,b){return a.ratio-b.ratio;});
      var weak=rank.length?rank[0].key:cats[Math.floor(Math.random()*cats.length)];
      state.category=weak;questions=chooseCategory(weak,1);
    }else if(mode==='truefalse')questions=pick(TRUE_FALSE_BANK,6);
    else if(mode==='verse')questions=pick(VERSE_BANK,5);
    else if(mode==='timeline')questions=[TIMELINE_QUESTION];
    else if(mode==='match')questions=[MATCH_QUESTION];
    else if(mode==='companion')questions=pick(difficultyPool(BANK.concat(ADVANCED_BANK)).filter(function(q){return q.c==='companions';}),5);
    else if(mode==='recall')questions=pick(baseBank(),5).map(function(q){var x=mcq(q);x._type='recall';return x;});
    else if(mode==='learning')questions=pick(baseBank(),5);
    else if(mode==='season')questions=pick(SEASONS[category]||SEASONS.ramadan,4);
    else if(mode==='review'||mode==='saved'){
      var ids=mode==='review'?profile.review:profile.saved;
      questions=ids.map(findQuestion).filter(Boolean).map(function(q){return normalizeQuestion(q);});
    }
    state.questions=questions.map(normalizeQuestion);
    if(!state.questions.length){alert('لا توجد أسئلة كافية في هذا الاختيار بعد. جرّب مستوى آخر.');setScreen('home');return;}
    setScreen('play');renderQuestion();
  }
  function setFeedback(correct,explanation,source,why){
    $('answerFeedback').className='quiz-feedback show '+(correct?'good':'bad');
    $('feedbackTitle').textContent=correct?'إجابة صحيحة، أحسنت!':'الإجابة تحتاج إلى مراجعة';
    $('feedbackExplanation').textContent=explanation||'';
    $('feedbackSource').textContent=source?'المصدر: '+source:'';
    $('feedbackWhy').textContent=why||explanation||'';
    $('feedbackWhyWrap').hidden=!(why||explanation);
    $('checkAnswer').hidden=true;
    $('nextQuestion').hidden=false;
    $('nextQuestion').textContent=state.index===state.questions.length-1?'عرض النتيجة':'السؤال التالي';
  }
  function resetSpecialAreas(){
    $('answerOptions').hidden=false;$('answerOptions').textContent='';
    $('timelineArea').hidden=true;$('timelineArea').textContent='';
    $('matchArea').hidden=true;$('matchArea').textContent='';
    $('recallArea').hidden=true;
    $('recallInput').value='';$('recallGrade').hidden=true;
    $('answerFeedback').className='quiz-feedback';
    $('feedbackTitle').textContent='';$('feedbackExplanation').textContent='';$('feedbackSource').textContent='';
    $('feedbackWhy').textContent='';$('feedbackWhyWrap').hidden=true;
    $('checkAnswer').hidden=false;$('checkAnswer').disabled=true;
    $('nextQuestion').hidden=true;
  }
  function updateSavedButton(q){
    var isSaved=profile.saved.indexOf(q._uid)!==-1;
    $('saveQuestion').setAttribute('aria-pressed',isSaved?'true':'false');
    $('saveQuestion').textContent=isSaved?'★ محفوظ':'☆ حفظ السؤال';
  }
  function renderQuestion(){
    var item=state.questions[state.index];
    state.selected=null;state.checked=false;state.currentOptions=[];
    resetSpecialAreas();
    $('questionCategory').textContent=(CATEGORIES[item.c]||{}).name||'تحدي معرفي';
    $('questionCounter').textContent='السؤال '+(state.index+1)+' من '+state.questions.length;
    var percent=Math.round((state.index/state.questions.length)*100);
    $('progressFill').style.width=percent+'%';
    $('progressBar').setAttribute('aria-valuenow',String(percent));
    $('questionText').textContent=item.q;
    updateSavedButton(item);
    $('reportQuestion').disabled=false;
    if(item._type==='timeline'){
      $('answerOptions').hidden=true;$('timelineArea').hidden=false;
      state.timelineOrder=shuffle(item.events,Math.random).map(function(x){return x.id;});
      renderTimeline(item);
    }else if(item._type==='match'){
      $('answerOptions').hidden=true;$('matchArea').hidden=false;
      renderMatch(item);
    }else if(item._type==='recall'){
      $('answerOptions').hidden=true;$('recallArea').hidden=false;
      $('checkAnswer').hidden=true;
    }else{
      var labels=['أ','ب','ج','د'];
      var opts=item._type==='tf'?[{text:'صحيح',correct:item.truth},{text:'خطأ',correct:!item.truth}]:
        item.a.map(function(text,index){return {text:text,correct:index===item.k};});
      opts=shuffle(opts,Math.random);state.currentOptions=opts;
      opts.forEach(function(opt,index){
        var btn=document.createElement('button');btn.type='button';btn.className='quiz-option';
        btn.setAttribute('aria-pressed','false');
        var letter=document.createElement('span');letter.className='option-letter';letter.textContent=item._type==='tf'?(index===0?'✓':'✕'):labels[index];
        var label=document.createElement('span');label.textContent=opt.text;
        btn.appendChild(letter);btn.appendChild(label);
        btn.addEventListener('click',function(){selectOption(index);});
        $('answerOptions').appendChild(btn);
      });
    }
    $('quizPlay').scrollIntoView({behavior:'smooth',block:'start'});
  }
  function renderTimeline(item){
    $('timelineArea').textContent='';
    state.timelineOrder.forEach(function(id,index){
      var event=item.events.filter(function(x){return x.id===id;})[0];
      var row=document.createElement('div');row.className='quiz-order-row';
      var label=document.createElement('span');label.textContent=(index+1)+'. '+event.text;row.appendChild(label);
      var controls=document.createElement('div');controls.className='quiz-order-controls';
      var up=document.createElement('button');up.type='button';up.textContent='↑';up.setAttribute('aria-label','تحريك إلى أعلى');up.disabled=index===0;up.dataset.orderIndex=String(index);up.dataset.orderDirection='-1';
      var down=document.createElement('button');down.type='button';down.textContent='↓';down.setAttribute('aria-label','تحريك إلى أسفل');down.disabled=index===state.timelineOrder.length-1;down.dataset.orderIndex=String(index);down.dataset.orderDirection='1';
      controls.appendChild(up);controls.appendChild(down);row.appendChild(controls);$('timelineArea').appendChild(row);
    });
    $('checkAnswer').disabled=false;
  }
  function renderMatch(item){
    $('matchArea').textContent='';
    var options=shuffle(item.pairs.map(function(p){return p.right;}),Math.random);
    item.pairs.forEach(function(pair,index){
      var row=document.createElement('label');row.className='quiz-match-row';
      var left=document.createElement('b');left.textContent=pair.left;row.appendChild(left);
      var select=document.createElement('select');select.dataset.matchIndex=String(index);
      var empty=document.createElement('option');empty.value='';empty.textContent='اختر المطابقة';select.appendChild(empty);
      options.forEach(function(text){var option=document.createElement('option');option.value=text;option.textContent=text;select.appendChild(option);});
      select.addEventListener('change',function(){var all=Array.prototype.every.call($('matchArea').querySelectorAll('select'),function(x){return !!x.value;});$('checkAnswer').disabled=!all;});
      row.appendChild(select);$('matchArea').appendChild(row);
    });
    $('checkAnswer').disabled=true;
  }
  function selectOption(index){
    if(state.checked)return;
    state.selected=index;
    Array.prototype.forEach.call($('answerOptions').children,function(btn,i){btn.setAttribute('aria-pressed',i===index?'true':'false');});
    $('checkAnswer').disabled=false;
  }
  function rememberReview(item,correct){
    if(item._type==='timeline'||item._type==='match')return;
    var idx=profile.review.indexOf(item._uid);
    if(correct){if(idx!==-1)profile.review.splice(idx,1);}
    else if(idx===-1)profile.review.push(item._uid);
  }
  function finishAnswer(correct,selectedText,item){
    var answer={question:item,selected:selectedText,correct:!!correct,correctText:item._type==='tf'?(item.truth?'صحيح':'خطأ'):item.a?item.a[item.k]:'الترتيب الصحيح'};
    state.answers.push(answer);state.checked=true;
    rememberReview(item,!!correct);
    persist();
    if(item._type==='timeline'){
      var right=item.events.map(function(x){return x.id;});
      var solution=right.map(function(id){return item.events.filter(function(x){return x.id===id;})[0].text;}).join(' ← ');
      setFeedback(correct,correct?'ترتيب صحيح. '+item.e:'الترتيب الصحيح: '+solution+'. '+item.e,item.s,item.e);
    }else if(item._type==='match'){
      setFeedback(correct,correct?'أحسنت، جميع المطابقات صحيحة. '+item.e:'راجع المطابقات: '+item.e,item.s,item.e);
    }else{
      var explanation=item.e||'';
      if(!correct)explanation='الإجابة الصحيحة: '+answer.correctText+'. '+explanation;
      setFeedback(correct,explanation,item.s,item.why||item.e);
    }
    Array.prototype.forEach.call($('answerOptions').children,function(btn,i){
      btn.disabled=true;
      if(state.currentOptions[i]&&state.currentOptions[i].correct)btn.classList.add('is-correct');
      else if(i===state.selected)btn.classList.add('is-wrong');
    });
    $('saveQuestion').disabled=false;
  }
  function checkAnswer(){
    if(state.checked)return;
    var item=state.questions[state.index];
    if(item._type==='timeline'){
      var right=item.events.map(function(x){return x.id;});
      var correct=right.every(function(id,i){return state.timelineOrder[i]===id;});
      finishAnswer(correct, state.timelineOrder.join(','),item);return;
    }
    if(item._type==='match'){
      var selects=Array.prototype.slice.call($('matchArea').querySelectorAll('select'));
      if(selects.some(function(x){return !x.value;}))return;
      var correct=selects.every(function(select){var pair=item.pairs[Number(select.dataset.matchIndex)];return select.value===pair.right;});
      finishAnswer(correct,selects.map(function(x){return x.value;}).join('، '),item);return;
    }
    if(state.selected===null)return;
    var chosen=state.currentOptions[state.selected];
    finishAnswer(chosen.correct,chosen.text,item);
  }
  function completeRun(){
    var total=state.answers.length;
    var correct=state.answers.filter(function(x){return x.correct;}).length;
    var percent=total?Math.round(correct/total*100):0;
    if(state.mode!=='learning'){
      profile.runs+=1;profile.answered+=total;profile.correct+=correct;profile.best=Math.max(profile.best,percent);
      state.answers.forEach(function(a){
        var c=a.question.c||'quran';
        if(!profile.byCategory[c])profile.byCategory[c]={correct:0,total:0};
        profile.byCategory[c].total+=1;
        if(a.correct)profile.byCategory[c].correct+=1;
      });
      if(state.mode==='daily'){
        var day=todayKey();if(profile.dailyDates.indexOf(day)===-1)profile.dailyDates.push(day);
        profile.dailyDates=profile.dailyDates.slice(-180);
      }
      profile.history.push({date:todayKey(),mode:state.mode,correct:correct,total:total,percent:percent});
      profile.history=profile.history.slice(-40);
      persist();
    }
    return {correct:correct,total:total,percent:percent};
  }
  function showResult(){
    var result=completeRun(),correct=result.correct,total=result.total,percent=result.percent,wrong=total-correct;
    $('resultScore').innerHTML=correct+'<small> / '+total+'</small>';
    $('correctCount').textContent=correct;$('wrongCount').textContent=wrong;$('resultPercent').textContent=percent+'%';
    $('resultHeading').textContent=state.mode==='learning'?'أكملت جولة التعلّم':percent===100?'إتقان رائع!':percent>=80?'أحسنت، نتيجة مميزة!':percent>=60?'عمل جيد، واصل التعلّم!':'محاولة طيبة، تعلّمك هو المكسب!';
    $('resultMessage').textContent=state.mode==='learning'?'أكملت الأسئلة دون تسجيل نتيجة في إحصائياتك.': 'راجع التوضيحات والمصادر، وستزداد معرفتك بإذن الله.';
    $('reviewList').textContent='';
    state.answers.forEach(function(answer,index){
      var box=document.createElement('div');box.className='quiz-review-item';
      var title=document.createElement('b');title.textContent=(index+1)+'. '+answer.question.q;
      var resultLine=document.createElement('p');resultLine.className=answer.correct?'review-ok':'review-no';
      resultLine.textContent=answer.correct?'إجابتك: '+answer.selected+' — صحيحة':'إجابتك: '+answer.selected+' — الصحيحة: '+answer.correctText;
      var source=document.createElement('p');source.textContent='المصدر: '+(answer.question.s||'');
      box.appendChild(title);box.appendChild(resultLine);box.appendChild(source);$('reviewList').appendChild(box);
    });
    $('retryQuiz').textContent='إعادة '+(state.mode==='daily'?'تحدي اليوم':state.mode==='category'?'اختبار المجال':'الاختبار');
    $('progressFill').style.width='100%';$('progressBar').setAttribute('aria-valuenow','100');
    setScreen('result');renderDashboard();
  }
  function nextQuestion(){
    if(!state.checked)return;
    if(state.index<state.questions.length-1){state.index++;renderQuestion();}
    else showResult();
  }
  function addEventListeners(){
    document.addEventListener('click',function(event){
      var startBtn=event.target.closest('[data-start]');
      if(startBtn){
        var mode=startBtn.dataset.start;
        if(['daily','all','truefalse','verse','timeline','match','companion','recall','learning','weak'].indexOf(mode)!==-1){
          event.preventDefault();event.stopPropagation();
          start(mode);return;
        }
      }
      var categoryBtn=event.target.closest('[data-category]');
      if(categoryBtn){event.preventDefault();event.stopPropagation();start('category',categoryBtn.dataset.category);return;}
      var seasonBtn=event.target.closest('[data-season]');
      if(seasonBtn){event.preventDefault();event.stopPropagation();start('season',seasonBtn.dataset.season);return;}
      var orderBtn=event.target.closest('[data-order-index]');
      if(orderBtn){var at=Number(orderBtn.dataset.orderIndex),to=at+Number(orderBtn.dataset.orderDirection);if(to>=0&&to<state.timelineOrder.length){var tmp=state.timelineOrder[at];state.timelineOrder[at]=state.timelineOrder[to];state.timelineOrder[to]=tmp;renderTimeline(state.questions[state.index]);}return;}
      var listBtn=event.target.closest('[data-open-list]');
      if(listBtn){openLocalList(listBtn.dataset.openList);return;}
      var reviewBtn=event.target.closest('[data-review-id]');
      if(reviewBtn){var q=findQuestion(reviewBtn.dataset.reviewId);if(q)start('review',null,[q]);return;}
    },true);
    $('checkAnswer').addEventListener('click',checkAnswer);
    $('nextQuestion').addEventListener('click',nextQuestion);
    $('quitQuiz').addEventListener('click',function(){setScreen('home');});
    $('backToCategories').addEventListener('click',function(){setScreen('home');});
    $('retryQuiz').addEventListener('click',function(){start(state.mode,state.category,(state.challenge||state.mode==='review'||state.mode==='saved')?state.questions:null);});
    $('saveQuestion').addEventListener('click',function(){
      var q=state.questions[state.index],i=profile.saved.indexOf(q._uid);
      if(i===-1)profile.saved.push(q._uid);else profile.saved.splice(i,1);
      persist();updateSavedButton(q);renderDashboard();
    });
    $('reportQuestion').addEventListener('click',function(){
      var q=state.questions[state.index];
      var subject=encodeURIComponent('ملاحظة حول سؤال في مسابقة زاد عبيدة');
      var body=encodeURIComponent('السؤال: '+q.q+'\nالمصدر الظاهر: '+(q.s||'غير مذكور')+'\nالملاحظة: ');
      window.location.href='mailto:zadoubaida@gmail.com?subject='+subject+'&body='+body;
    });
    $('suggestedQuiz').addEventListener('click',function(){start('weak');});
    $('challengeFriend').addEventListener('click',function(){shareChallenge(pick(baseBank(),5));});
    $('shareResultChallenge').addEventListener('click',function(){shareChallenge(state.questions);});
    $('downloadCertificate').addEventListener('click',downloadCertificate);
    $('shareResult').addEventListener('click',shareResult);
    $('revealRecall').addEventListener('click',function(){
      var item=state.questions[state.index];
      $('feedbackTitle').textContent='الإجابة النموذجية';
      $('feedbackExplanation').textContent=item.a[item.k]+'. '+item.e;
      $('feedbackSource').textContent='المصدر: '+item.s;
      $('feedbackWhy').textContent=item.why||item.e;
      $('feedbackWhyWrap').hidden=false;
      $('answerFeedback').className='quiz-feedback show';
      $('recallGrade').hidden=false;
      $('revealRecall').disabled=true;
    });
    $('recallKnown').addEventListener('click',function(){finishAnswer(true,'تذكرتها',state.questions[state.index]);$('recallGrade').hidden=true;});
    $('recallMissed').addEventListener('click',function(){finishAnswer(false,'احتجت إلى كشف الإجابة',state.questions[state.index]);$('recallGrade').hidden=true;});
    document.querySelectorAll('[data-difficulty]').forEach(function(btn){
      btn.addEventListener('click',function(){
        selectedDifficulty=btn.dataset.difficulty;
        document.querySelectorAll('[data-difficulty]').forEach(function(x){x.classList.toggle('active',x===btn);});
      });
    });
  }
  function renderBadges(){
    var categoriesUsed=Object.keys(profile.byCategory).filter(function(k){return profile.byCategory[k].total>0;}).length;
    var streak=currentStreak();
    var longest=0,run=0,dates=profile.dailyDates.slice().sort();
    dates.forEach(function(d,i){run=(i>0&&d===dateShift(dates[i-1],1))?run+1:1;longest=Math.max(longest,run);});
    var badges=[
      {icon:'✦',name:'البداية',hint:'أكمل أول اختبار',earned:profile.runs>=1},
      {icon:'♛',name:'إتقان',hint:'احصل على 100%',earned:profile.history.some(function(x){return x.percent===100;})},
      {icon:'◆',name:'المثابر',hint:'أكمل تحدي 3 أيام متتالية',earned:longest>=3},
      {icon:'۞',name:'المتنوع',hint:'اختبر المجالات الخمسة',earned:categoriesUsed>=5},
      {icon:'★',name:'المراجع',hint:'أكمل 10 اختبارات',earned:profile.runs>=10},
      {icon:'▣',name:'المهتم',hint:'احفظ 5 أسئلة',earned:profile.saved.length>=5}
    ];
    $('quizBadges').textContent='';
    badges.forEach(function(b){
      var el=document.createElement('div');el.className='quiz-badge'+(b.earned?' earned':'');
      var icon=document.createElement('span');icon.textContent=b.icon;
      var name=document.createElement('b');name.textContent=b.name;
      var hint=document.createElement('small');hint.textContent=b.earned?'تم الحصول عليها':b.hint;
      el.appendChild(icon);el.appendChild(name);el.appendChild(hint);$('quizBadges').appendChild(el);
    });
  }
  function renderCalendar(){
    var root=$('quizCalendar');root.textContent='';
    var today=todayKey(),dates=[];
    for(var i=20;i>=0;i--)dates.push(dateShift(today,-i));
    dates.forEach(function(date){
      var done=profile.dailyDates.indexOf(date)!==-1;
      var d=document.createElement('div');d.className='quiz-calendar-day'+(done?' done':'');
      var b=document.createElement('b');b.textContent=String(Number(date.slice(-2)));
      var s=document.createElement('span');s.textContent=done?'✓':'·';
      d.title=date;d.appendChild(b);d.appendChild(s);root.appendChild(d);
    });
    $('streakNote').textContent='سلسلتك الحالية: '+currentStreak()+' يوم. يُسجَّل اليوم عند إكمال تحدي اليوم بالكامل.';
  }
  function renderDashboard(){
    var accuracy=profile.answered?Math.round(profile.correct/profile.answered*100):null;
    $('statRuns').textContent=profile.runs;
    $('statAccuracy').textContent=accuracy===null?'—':accuracy+'%';
    $('statAnswered').textContent=profile.answered;
    $('statStreak').textContent=currentStreak();
    $('statBest').textContent=profile.best?profile.best+'%':'—';
    $('bestScore').textContent=profile.best?profile.best+'%':'—';
    var entries=Object.keys(profile.byCategory).filter(function(k){return profile.byCategory[k].total>0;}).map(function(k){return {key:k,rate:profile.byCategory[k].correct/profile.byCategory[k].total};}).sort(function(a,b){return b.rate-a.rate;});
    $('categoryStrength').textContent=entries.length?'أقوى مجال: '+CATEGORIES[entries[0].key].name+' ('+Math.round(entries[0].rate*100)+'%). '+(entries.length>1?'يحتاج إلى مراجعة: '+CATEGORIES[entries[entries.length-1].key].name+'.':''):'أكمل بعض الاختبارات لعرض المجالات الأقوى والتي تحتاج إلى مراجعة.';
    $('savedCount').textContent=profile.saved.length;$('reviewCount').textContent=profile.review.length;
    $('savedPreview').textContent='';
    var previews=profile.saved.slice(-3).reverse();
    previews.forEach(function(id){
      var q=findQuestion(id);if(!q)return;
      var b=document.createElement('button');b.type='button';b.className='quiz-list-item';b.textContent=q.q;b.dataset.reviewId=id;$('savedPreview').appendChild(b);
    });
    renderCalendar();renderBadges();
  }
  function openLocalList(kind){
    var ids=kind==='saved'?profile.saved:profile.review;
    if(!ids.length){alert(kind==='saved'?'لم تحفظ أي سؤال بعد. استخدم زر «حفظ السؤال» أثناء الاختبار.':'لا توجد أسئلة مسجلة للمراجعة الآن.');return;}
    var questions=ids.map(findQuestion).filter(Boolean);
    if(!questions.length){alert('تعذر العثور على الأسئلة المحفوظة في هذا الإصدار.');return;}
    start(kind,null,questions);
  }
  function shareText(){
    var c=state.answers.filter(function(a){return a.correct;}).length,t=state.answers.length,p=t?Math.round(c/t*100):0;
    return 'أنهيت اختبارًا في مسابقة زاد عبيدة! نتيجتي: '+c+' من '+t+' ('+p+'%). اختبر معلوماتك: https://zad-oubaida.github.io/zad-almuslim/quiz.html';
  }
  async function sharePayload(payload,title){
    if(navigator.share){try{await navigator.share({title:title,text:payload});return;}catch(e){if(e&&e.name==='AbortError')return;}}
    try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(payload);}else{var area=document.createElement('textarea');area.value=payload;area.style.position='fixed';area.style.opacity='0';document.body.appendChild(area);area.select();var ok=document.execCommand('copy');area.remove();if(!ok)throw new Error('copy');}alert('تم نسخ الرابط أو النتيجة. يمكنك لصقها ومشاركتها.');}
    catch(e){alert('تعذرت المشاركة من هذا المتصفح.');}
  }
  function shareResult(){sharePayload(shareText(),'نتيجتي في مسابقة زاد عبيدة');}
  function shareChallenge(questions){
    var ids=questions.map(function(q){return q._uid;}).filter(Boolean);
    var url=window.location.origin+window.location.pathname+'?challenge='+encodeURIComponent(ids.join(','));
    sharePayload('هذا تحدٍ من مسابقة زاد عبيدة. أجب عن الأسئلة نفسها ثم قارن نتيجتك بنتيجتي:\n'+url,'تحدٍّ من زاد عبيدة');
  }
  function escapeXml(s){return String(s).replace(/[<>&'"]/g,function(c){return {'<':'&lt;','>':'&gt;','&':'&amp;',"'":'&apos;','"':'&quot;'}[c];});}
  function downloadCertificate(){
    var c=state.answers.filter(function(a){return a.correct;}).length,t=state.answers.length,p=t?Math.round(c/t*100):0;
    var date=todayKey();
    var svg='<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#061b16"/><stop offset=".55" stop-color="#0b4938"/><stop offset="1" stop-color="#071f19"/></linearGradient><linearGradient id="gold"><stop stop-color="#f6e2ad"/><stop offset=".5" stop-color="#e7bd62"/><stop offset="1" stop-color="#bd8b35"/></linearGradient></defs><rect width="1080" height="1350" fill="url(#g)"/><rect x="34" y="34" width="1012" height="1282" rx="28" fill="none" stroke="url(#gold)" stroke-width="4"/><rect x="54" y="54" width="972" height="1242" rx="20" fill="none" stroke="#d9b45f" stroke-opacity=".35" stroke-width="2"/><text x="540" y="230" text-anchor="middle" fill="#e7bd62" font-size="78" font-family="serif">۞ زاد عبيدة ۞</text><text x="540" y="420" text-anchor="middle" fill="#fff5d9" font-size="66" font-family="serif">شهادة إنجاز</text><text x="540" y="510" text-anchor="middle" fill="#d4e5dc" font-size="36" font-family="sans-serif">مسابقة المعرفة الإسلامية</text><circle cx="540" cy="760" r="165" fill="#e7bd62" fill-opacity=".12" stroke="url(#gold)" stroke-width="5"/><text x="540" y="790" text-anchor="middle" fill="#fff0c9" font-size="116" font-weight="bold" font-family="sans-serif">'+p+'%</text><text x="540" y="1010" text-anchor="middle" fill="#ffffff" font-size="46" font-family="sans-serif">الإجابات الصحيحة: '+c+' من '+t+'</text><text x="540" y="1100" text-anchor="middle" fill="#e7bd62" font-size="34" font-family="sans-serif">تعلّم · اختبر · ارتقِ بمعرفتك</text><text x="540" y="1200" text-anchor="middle" fill="#d4e5dc" font-size="28" font-family="sans-serif">التاريخ: '+date+'</text><text x="540" y="1250" text-anchor="middle" fill="#d4e5dc" font-size="23" font-family="sans-serif">zad-oubaida.github.io/zad-almuslim</text></svg>';
    var blob=new Blob([svg],{type:'image/svg+xml;charset=utf-8'});var url=URL.createObjectURL(blob);
    var a=document.createElement('a');a.href=url;a.download='zad-obeida-quiz-certificate.svg';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url);},1500);
  }
  function setChallengeFromUrl(){
    try{
      var params=new URLSearchParams(window.location.search),raw=params.get('challenge');
      if(!raw)return;
      var qs=raw.split(',').map(findQuestion).filter(Boolean);
      if(qs.length&&qs.length<=12){start('challenge',null,qs);$('questionCategory').textContent='تحدي الأصدقاء';}
    }catch(e){}
  }
  addEventListeners();
  renderDashboard();
  setChallengeFromUrl();

})();
