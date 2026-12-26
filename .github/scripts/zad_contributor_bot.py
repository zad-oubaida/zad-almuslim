#!/usr/bin/env python3
"""Read-only heuristic PR reviewer. Never executes contributor code."""
import json
import os
import re
import sys
import urllib.error
import urllib.request

API = "https://api.github.com"
MARKER = "<!-- zad-oubaida-python-review-bot -->"
TITLE = "🤖 زاد عبيدة | Python Review Bot"
MAX_PAGES = 10
PROTECTED = [
    re.compile(r"(^|/)(quran|mushaf|tafsir|adhkar|azkar|hadith|ahadith|dua|duas|audio|recitation|recitations)(/|\.|$)", re.I),
    re.compile(r"(^|/)sw\.js$", re.I),
]
SECRETS = [
    re.compile(r"\bgh[pousr]_[A-Za-z0-9_]{20,}\b"),
    re.compile(r"\bgithub_pat_[A-Za-z0-9_]{20,}\b"),
    re.compile(r"\bAKIA[0-9A-Z]{16}\b"),
    re.compile(r"\bAIza[0-9A-Za-z_-]{30,}\b"),
    re.compile(r"\bxox[baprs]-[A-Za-z0-9-]{10,}\b"),
    re.compile(r"\bsk_live_[A-Za-z0-9]{16,}\b"),
    re.compile(r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----"),
    re.compile(r"""(?i)\bservice_role\s*[:=]\s*['"][^'"]{12,}['"]"""),
]
WORKFLOW = re.compile(r"^\.github/workflows/.*\.ya?ml$", re.I)
CONFIG = re.compile(r"(^|/)(\.env(?:\..*)?|.*secret.*|.*credential.*)$", re.I)
REPOSITORY = re.compile(r"^[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+$")
PR_NUMBER = re.compile(r"^[1-9][0-9]{0,9}$")


def api(path, token, method="GET", payload=None):
    if method not in ("GET", "POST", "PATCH") or not path.startswith("/repos/") or ".." in path:
        raise RuntimeError("Rejected invalid GitHub API request.")
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    headers = {
        "Accept": "application/vnd.github+json",
        "Authorization": "Bearer " + token,
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "Zad-Oubaida-Python-Review-Bot/3.0",
    }
    if data is not None:
        headers["Content-Type"] = "application/json"
    request = urllib.request.Request(API + path, data=data, method=method, headers=headers)
    try:
        with urllib.request.urlopen(request, timeout=20) as response:
            raw = response.read()
            return json.loads(raw.decode("utf-8")) if raw else None
    except urllib.error.HTTPError as exc:
        raise RuntimeError("GitHub API returned HTTP " + str(exc.code)) from None
    except (urllib.error.URLError, TimeoutError):
        raise RuntimeError("GitHub API connection failed or timed out.") from None


def pages(path, token):
    results = []
    for page in range(1, MAX_PAGES + 1):
        separator = "&" if "?" in path else "?"
        batch = api(path + separator + "per_page=100&page=" + str(page), token)
        if not isinstance(batch, list) or not batch:
            break
        results.extend(batch)
        if len(batch) < 100:
            break
    return results


def safe(value, limit=160):
    value = str(value or "").replace("\r", " ").replace("\n", " ")
    value = re.sub(r"[\x00-\x1f\x7f]", "", value)
    return value[:limit] + ("…" if len(value) > limit else "")


def markdown(value, limit=160):
    value = safe(value, limit)
    special = set("\\\\*_{}[]()#+.!|>") | {chr(96)}
    return "".join("\\\\" + char if char in special else char for char in value)


def protected(files):
    return [
        item.get("filename", "?")
        for item in files
        if any(pattern.search(item.get("filename", "")) for pattern in PROTECTED)
    ]


def secret_hits(files):
    return [
        item.get("filename", "?")
        for item in files
        if any(pattern.search(item.get("patch") or "") for pattern in SECRETS)
    ]


def missing_patches(files):
    return [item.get("filename", "?") for item in files if item.get("patch") is None]


def category(path):
    if any(pattern.search(path) for pattern in PROTECTED):
        return "محتوى قرآني/شرعي أو صوتي حساس"
    if WORKFLOW.search(path):
        return "إعدادات الأتمتة والصلاحيات"
    if CONFIG.search(path):
        return "إعدادات قد تحتوي أسراراً"
    extension = path.rsplit(".", 1)[-1].lower() if "." in path else ""
    if extension in ("html", "css", "js", "mjs"):
        return "واجهة الموقع أو سلوكه"
    if extension in ("py", "yml", "yaml"):
        return "منطق برمجي أو إعدادات"
    if extension in ("json", "xml", "webmanifest"):
        return "بيانات أو إعدادات"
    if extension in ("md", "txt"):
        return "توثيق"
    return "ملفات أخرى"


def comment(pr, files):
    author = markdown((pr.get("user") or {}).get("login", "غير معروف"), 80)
    title = markdown(pr.get("title", "بدون عنوان"), 200)
    added = sum(int(item.get("additions") or 0) for item in files)
    removed = sum(int(item.get("deletions") or 0) for item in files)
    sensitive = protected(files)
    secrets = secret_hits(files)
    incomplete = missing_patches(files)
    workflows = [item.get("filename", "?") for item in files if WORKFLOW.search(item.get("filename", ""))]
    configs = [item.get("filename", "?") for item in files if CONFIG.search(item.get("filename", ""))]

    risk, reasons = "منخفض مبدئياً", []
    if not files or incomplete:
        risk = "غير مكتمل — يلزم فحص يدوي"
        reasons.append("لم تتوفر كل أجزاء التغييرات للفحص الآلي.")
    if sensitive:
        risk = "مرتفع — يلزم تدقيق متخصص"
        reasons.append("توجد ملفات قرآنية أو شرعية أو صوتية حساسة.")
    if secrets or configs:
        risk = "مرتفع — يلزم فحص أمني"
        reasons.append("ظهرت مؤشرات أسرار محتملة أو ملفات إعدادات حساسة.")
    if workflows and risk == "منخفض مبدئياً":
        risk = "متوسط — راجع صلاحيات الأتمتة"
        reasons.append("تغيّرت ملفات GitHub Actions.")
    if added + removed > 1200 and risk == "منخفض مبدئياً":
        risk = "متوسط — تغيير واسع"
        reasons.append("حجم التغيير كبير.")

    lines = [
        MARKER, "## " + TITLE, "",
        "وصل طلب السحب #" + str(pr.get("number", "?")) + " وأجرى البوت تحليلاً أولياً.",
        "",
        "> هذا فحص ساكن آلي، وليس مراجعة بشرية أو موافقة على الدمج. لا يشغّل البوت كود المساهم ولا يعدّل ملفات الموقع.",
        "", "### 1. ملخص طلب السحب",
        "- العنوان: " + title, "- المساهم: " + author,
        "- الملفات المتغيرة: " + str(len(files)),
        "- الأسطر المضافة: +" + str(added),
        "- الأسطر المحذوفة: -" + str(removed),
        "- مستوى المخاطر الأولي: **" + risk + "**",
        "", "### 2. الملفات التي رصدها البوت",
    ]
    if files:
        for item in files[:40]:
            lines.append("- " + markdown(item.get("filename", "?"), 140) + " — " +
                         safe(item.get("status", "modified"), 30) + " — " +
                         category(item.get("filename", "")))
        if len(files) > 40:
            lines.append("- توجد " + str(len(files) - 40) + " ملفات أخرى لم تُعرض.")
    else:
        lines.append("- لم يتمكن البوت من جلب قائمة الملفات؛ راجع طلب السحب يدوياً.")

    lines += ["", "### 3. فحوصات الحساسية والأمان"]
    if sensitive:
        lines.append("- **ملفات حساسة:**")
        lines.extend("- " + markdown(path, 140) for path in sensitive[:20])
        lines.append("- يلزم تدقيق المصدر والنص والصوت يدوياً قبل أي دمج.")
    else:
        lines.append("- لم تُكتشف أسماء ملفات تطابق قائمة الحماية القرآنية/الشرعية/الصوتية.")
    if secrets:
        lines.append("- **أنماط أسرار محتملة:**")
        lines.extend("- " + markdown(path, 140) + " — لم تُعرض قيمة المطابقة." for path in secrets[:20])
    else:
        lines.append("- لم تُكتشف الأنماط المحددة للمفاتيح في أجزاء diff المتاحة؛ هذا لا يثبت خلو الملفات من الأسرار.")
    if incomplete:
        lines.append("- **ملفات لم تتوفر أجزاء diff الخاصة بها:**")
        lines.extend("- " + markdown(path, 140) for path in incomplete[:20])
        lines.append("- قد تشمل ملفات ثنائية أو تغييرات كبيرة؛ افحصها يدوياً.")
    if configs:
        lines.append("- ملفات إعدادات حساسة الاسم: " + ", ".join(markdown(path, 100) for path in configs[:15]))
    if workflows:
        lines.append("- ملفات سير العمل المتغيرة: " + ", ".join(markdown(path, 100) for path in workflows[:15]))
        lines.append("- افحص أقل الصلاحيات ومصادر التنفيذ ومنع تشغيل كود غير موثوق مع رمز كتابة.")
    if reasons:
        lines += ["", "**أسباب التصنيف:**"] + ["- " + reason for reason in reasons]
    else:
        lines.append("- لم تظهر مؤشرات عالية الخطورة وفق قواعد الفحص المحدودة.")

    lines += [
        "", "### 4. قائمة التحقق قبل الدمج",
        "- [ ] فهم الهدف ومطابقة التغييرات لوصف طلب السحب.",
        "- [ ] مراجعة جميع الملفات والتغييرات يدوياً.",
        "- [ ] اختبار الروابط والتصميم وتجربة الهاتف.",
        "- [ ] التأكد من عدم كشف مفاتيح Supabase أو GitHub أو بيانات خاصة.",
        "- [ ] عدم تعديل القرآن والتفسير والأذكار والأحاديث والتلاوات دون تدقيق موثوق.",
        "- [ ] مراجعة sw.js وPWA والتخزين المؤقت إذا كانت ضمن التغيير.",
        "- [ ] انتظار نجاح GitHub Actions وإجراء اختبار مناسب.",
        "- [ ] الحصول على موافقة بشرية قبل الدمج.",
        "", "### 5. قرار البوت",
        "**الحالة: بانتظار المراجعة البشرية.** لا يدمج البوت طلبات السحب ولا يصلح التغييرات تلقائياً.",
        "", "### 6. حدود الفحص",
        "- يعتمد على أسماء الملفات وبعض أنماط الأسرار في أجزاء diff التي توفرها GitHub.",
        "- لا يشغّل كود المساهم ولا يتحقق من صحة النصوص الشرعية أو جودة الترجمة أو المظهر الفعلي.",
        "- قد تحدث نتائج إيجابية أو سلبية كاذبة؛ القرار النهائي للمراجع البشري.",
        "", "— **زاد عبيدة | فريق الجودة والأتمتة**",
    ]
    return "\\n".join(lines)


def main():
    token = os.getenv("GITHUB_TOKEN", "")
    repository = os.getenv("GITHUB_REPOSITORY", "")
    number = os.getenv("PR_NUMBER", "")
    if not token or not REPOSITORY.fullmatch(repository) or not PR_NUMBER.fullmatch(number):
        raise RuntimeError("Missing or invalid GitHub environment configuration.")
    pull_request = api("/repos/" + repository + "/pulls/" + number, token)
    if pull_request.get("state") != "open":
        print("Skipped: pull request is no longer open.")
        return
    files = pages("/repos/" + repository + "/pulls/" + number + "/files", token)
    body = comment(pull_request, files)
    comments = pages("/repos/" + repository + "/issues/" + number + "/comments", token)
    previous = next((item for item in comments
                     if (item.get("user") or {}).get("type") == "Bot"
                     and MARKER in (item.get("body") or "")), None)
    if previous:
        result = api("/repos/" + repository + "/issues/comments/" + str(previous["id"]),
                     token, "PATCH", {"body": body})
    else:
        result = api("/repos/" + repository + "/issues/" + number + "/comments",
                     token, "POST", {"body": body})
    print("Python review bot completed for PR #" + number + "; files analysed: " + str(len(files)))
    print("Comment URL: " + str(result.get("html_url", "available in PR conversation")))


if __name__ == "__main__":
    try:
        main()
    except Exception as error:
        print("Bot failed safely: " + type(error).__name__ + ": " + str(error), file=sys.stderr)
        raise SystemExit(1)
