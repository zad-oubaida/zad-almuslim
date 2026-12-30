# ۞ زاد عبيدة Golden Bot | Zad Oubaida Golden Bot

<p align="center">
  <img src="assets/zadoubaida-golden-bot.webp" width="176" alt="الشعار الرسمي لزاد عبيدة Golden Bot">
  <br>
  <strong>ZADoubaida Golden Bot</strong>
  <br>
  <em>مساعد آلي لمراقبة سلامة ملفات المشروع وإصدار تقارير صيانة موثّقة</em>
</p>

<p align="center">
  <a href="https://github.com/zad-oubaida/zad-almuslim/actions/workflows/golden-bot.yml">
    <img src="https://github.com/zad-oubaida/zad-almuslim/actions/workflows/golden-bot.yml/badge.svg" alt="Golden Bot health check">
  </a>
</p>

## الهوية والشعار
- **الاسم المعتمد:** زاد عبيدة Golden Bot (ZADoubaida Golden Bot).
- **الشعار الرسمي:** الصورة الخضراء والذهبية الموجودة في `assets/zadoubaida-golden-bot.webp`. تُستخدم في هذه الوثيقة وواجهة المستودع وتعليقات المراجعة عند الإشارة إليها.
- **حساب المساهم:** [golden-bot](https://github.com/golden-bot). صورة الحساب الدائرية والاسم والنبذة الظاهرة في قائمة Contributors تُدار من إعدادات حساب GitHub نفسه، ولا يمكن تغييرها من ملفات المستودع.

## المهام الفعلية
1. فحص وجود الملفات الأساسية والتأكد من أنها غير فارغة.
2. تشغيل الفحص عند تحديث ملفات المشروع، أو يدوياً، أو أسبوعياً.
3. إصدار تقرير صيانة في `reports/golden-bot/latest.md` يتضمن نتيجة التشغيل ورابطه ومعرّف المراجعة.
4. إظهار ملخص النتيجة داخل GitHub Actions.
5. إظهار حالة الفحص عبر شارة الحالة في أعلى هذه الوثيقة.

## الحماية وحدود الصلاحيات
- صلاحية GitHub Actions محدودة بما يحتاجه سير العمل لنشر تقرير الفحص.
- لا يعدّل البوت ملفات الموقع أو إعداداته أو المحتوى الشرعي ضمن فحص الصحة.
- الفحص يتحقق من وجود الملفات وحجمها؛ ولا يحاول تفسير القرآن أو الحديث أو الفتاوى.
- لا تُضاف أسرار أو مفاتيح وصول إلى المستودع.
- التشغيل محدود بثلاث دقائق، ويُلغي التشغيل الأقدم عند تداخل تشغيلين من المجموعة نفسها.

## الملفات التي يفحصها
تشمل الملفات الأساسية المعرّفة في سير العمل، ومنها `README.md` و`GOLDEN-BOT.md` و`index.html` و`manifest.json` وشعار الموقع وصفحات القرآن والاستماع وملفات القرآن والتفسير المحددة في إعدادات الفحص.

## معلومات الحساب والروابط
- **حساب المساهم:** [golden-bot](https://github.com/golden-bot).
- **الموقع الرسمي:** https://zad-oubaida.github.io/zad-almuslim/
- **Instagram:** https://www.instagram.com/zad_oubaida/
- لتغيير الصورة الدائرية الظاهرة بجانب `golden-bot` في Contributors، يجب تسجيل الدخول إلى حساب `golden-bot` وتغيير Profile picture من إعدادات الحساب. لا يمكن فرض صورة حساب GitHub عبر README أو GitHub Actions.

## التشغيل والمتابعة
من تبويب **Actions** اختر **Golden Bot — Repository Health Check** ثم **Run workflow**. يعرض GitHub ملخص الفحص، ويُحدّث البوت تقريره في مجلد التقارير.

> هذا البوت أداة صيانة برمجية، وليس جهة علمية أو شرعية، ولا ينشئ فتاوى أو ينسب أقوالاً إلى العلماء.
