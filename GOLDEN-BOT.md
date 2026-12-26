# ۞ ZADoubaida Golden Bot

<p align="center">
  <img src="assets/zadoubaida-golden-bot.svg" width="128" alt="ZADoubaida Golden Bot avatar"><br>
  <strong>ZADoubaida Golden Bot</strong><br>
  <em>مساعد آلي لمراقبة سلامة ملفات المشروع وإصدار تقرير صيانة موثّق</em>
</p>

<p align="center">
  <a href="https://github.com/zad-oubaida/zad-almuslim/actions/workflows/golden-bot.yml">
    <img src="https://github.com/zad-oubaida/zad-almuslim/actions/workflows/golden-bot.yml/badge.svg" alt="Golden Bot health check">
  </a>
</p>

## الهوية والشعار
- **الاسم المعتمد:** ZADoubaida Golden Bot.
- **النوع:** مساعد صيانة آلي يعمل من خلال GitHub Actions، وليس حساب GitHub مستقلاً؛ لذلك لا يمكن تعيين صورة حساب مستقلة له في قائمة Contributors.
- **الشعار:** [الصورة الرسمية للبوت](assets/zadoubaida-golden-bot.svg)، وتُعرض في هذه الوثيقة وملف README.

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

## التشغيل والمتابعة
من تبويب **Actions** اختر **Golden Bot — Repository Health Check** ثم **Run workflow**. يعرض GitHub ملخص الفحص، ويُحدّث البوت تقريره في مجلد التقارير.

> هذا البوت أداة صيانة برمجية، وليس جهة علمية أو شرعية، ولا ينشئ فتاوى أو ينسب أقوالاً إلى العلماء.
