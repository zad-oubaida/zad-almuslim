# ۞ زاد عبيدة Golden Bot | Zad Oubaida Golden Bot

<p align="center">
  <img src="assets/zadoubaida-golden-bot.webp" width="176" alt="الشعار الرسمي لزاد عبيدة Golden Bot"><br>
  <strong>ZADoubaida Golden Bot</strong><br>
  <em>مساعد آلي لمراقبة سلامة ملفات المشروع وإصدار تقرير صيانة موثّق</em>
</p>

<p align="center">
  <a href="https://github.com/zad-oubaida/zad-almuslim/actions/workflows/golden-bot.yml">
    <img src="https://github.com/zad-oubaida/zad-almuslim/actions/workflows/golden-bot.yml/badge.svg" alt="Golden Bot health check">
  </a>
</p>

## الهوية والشعار
- **الاسم المعتمد:** زاد عبيدة Golden Bot (Zad Oubaida Golden Bot).
- **هوية المساهم:** يستخدم المستودع حساب GitHub باسم `golden-bot` لتسجيل بعض مساهمات البوت. صورة الحساب واسمه وملفه التعريفي في قائمة Contributors تخص حساب GitHub نفسه، ولا يمكن تغييرها من ملفات هذا المستودع. أما الصورة أعلاه فهي الشعار الرسمي المستخدم داخل المشروع والتعليقات.
- **الشعار:** [الصورة الرسمية للبوت](assets/zadoubaida-golden-bot.webp)، وتُعرض في هذه الوثيقة وملف README وتعليقات المراجعة.

## المهام الفعلية
1. فحص وجود الملفات الأساسية والتأكد من أنها غير فارغة.
2. تشغيل الفحص عند تحديث ملفات المشروع، أو يدوياً، أو أسبوعياً.
3. إصدار تقرير صيانة حقيقي في `reports/golden-bot/latest.md` يتضمن نتيجة التشغيل ورابطه ومعرّف المراجعة.
4. إظهار ملخص النتيجة داخل GitHub Actions.
5. إظهار حالة الفحص عبر شارة الحالة في أعلى هذه الوثيقة.

## الحماية وحدود الصلاحيات
- صلاحية GitHub Actions هي `contents: write` لأن البوت ينشر تقريره فقط.
- لا يعدّل البوت ملفات الموقع أو إعداداته أو المحتوى الشرعي.
- الفحص يتحقق من وجود الملفات وحجمها فقط؛ ولا يحاول تفسير القرآن أو الحديث أو الفتاوى.
- لا تُضاف أسرار أو مفاتيح وصول إلى المستودع.
- التشغيل محدود بثلاث دقائق، ويُلغي التشغيل الأقدم عند تداخل تشغيلين من المجموعة نفسها.

## الملفات التي يفحصها
`README.md`، `GOLDEN-BOT.md`، `index.html`، `manifest.json`، شعار الموقع، صفحات القرآن والاستماع، وملفات القرآن والتفسير المحددة في سير العمل.

## معلومات الحساب والروابط\n- **حساب المساهم:** [golden-bot](https://github.com/golden-bot).\n- **الموقع الرسمي:** https://zad-oubaida.github.io/zad-almuslim/\n- **Instagram:** https://www.instagram.com/zad_oubaida/\n- لتحديث الصورة الدائرية الظاهرة بجانب `golden-bot` في Contributors، يجب تسجيل الدخول إلى حساب `golden-bot` ثم تغيير Profile picture من إعدادات الحساب. لا يمكن فرض صورة حساب عبر README أو GitHub Actions.\n\n## التشغيل والمتابعة
من تبويب **Actions** اختر **Golden Bot — Repository Health Check** ثم **Run workflow**. يعرض GitHub ملخص الفحص، ويُحدّث البوت تقريره في مجلد التقارير.

> هذا البوت أداة صيانة برمجية، وليس جهة علمية أو شرعية، ولا ينشئ فتاوى أو ينسب أقوالاً إلى العلماء.
