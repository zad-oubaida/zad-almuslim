#!/usr/bin/env python3
"""Read-only heuristic PR reviewer. Never executes contributor code."""
import json, os, re, sys, urllib.error, urllib.request
API="https://api.github.com"
MARKER="<!-- zad-oubaida-python-review-bot -->"
TITLE="🤖 زاد عبيدة Golden Bot | Python Review"
PROTECTED=[re.compile(r"(^|/)(quran|mushaf|tafsir|adhkar|azkar|hadith|ahadith|dua|duas|audio|recitation|recitations)(/|\.|$)",re.I),re.compile(r"(^|/)sw\.js$",re.I)]
SECRETS=[re.compile(r"\bgh[pousr]_[A-Za-z0-9_]{20,}\b"),re.compile(r"\bgithub_pat_[A-Za-z0-9_]{20,}\b"),re.compile(r"\bAKIA[0-9A-Z]{16}\b"),re.compile(r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----"),re.compile(r"(?i)\bservice_role\s*[:=]\s*['\"][^'\"]{12,}['\"]")]
WORKFLOW=re.compile(r"^\.github/workflows/.*\.ya?ml$",re.I)
CONFIG=re.compile(r"(^|/)(\.env(?:\..*)?|.*secret.*|.*credential.*)$",re.I)

def api(path,token,method="GET",payload=None):
    data=json.dumps(payload).encode() if payload is not None else None
    req=urllib.request.Request(API+path,data=data,method=method,headers={"Accept":"application/vnd.github+json","Authorization":"Bearer "+token,"X-GitHub-Api-Version":"2022-11-28","User-Agent":"Zad-Oubaida-Golden-Bot/2.1",**({"Content-Type":"application/json"} if data else {})})
    try:
        with urllib.request.urlopen(req,timeout=20) as response:
            raw=response.read()
            return json.loads(raw.decode()) if raw else None
    except urllib.error.HTTPError as exc:
        raise RuntimeError("GitHub API HTTP "+str(exc.code)) from exc

def pages(path,token):
    out=[]
    for page in range(1,11):
        sep="&" if "?" in path else "?"
        batch=api(path+sep+"per_page=100&page="+str(page),token)
        if not isinstance(batch,list) or not batch: break
        out.extend(batch)
        if len(batch)<100: break
    return out

def safe(value,limit=160):
    value=str(value or "").replace(chr(96),"'").replace("\r"," ").replace("\n"," ")
    return value[:limit]+("…" if len(value)>limit else "")

def protected(files):
    return [f.get("filename","?") for f in files if any(p.search(f.get("filename","")) for p in PROTECTED)]

def secret_hits(files):
    return [f.get("filename","?") for f in files if any(p.search(f.get("patch") or "") for p in SECRETS)]

def category(path):
    if any(p.search(path) for p in PROTECTED): return "محتوى قرآني/شرعي أو صوتي حساس"
    if WORKFLOW.search(path): return "إعدادات الأتمتة والصلاحيات"
    if CONFIG.search(path): return "إعدادات قد تحتوي أسراراً"
    ext=path.rsplit(".",1)[-1].lower() if "." in path else ""
    if ext in ("html","css","js","mjs"): return "واجهة الموقع أو سلوكه"
    if ext in ("py","yml","yaml"): return "منطق برمجي أو إعدادات"
    if ext in ("json","xml","webmanifest"): return "بيانات أو إعدادات"
    if ext in ("md","txt"): return "توثيق"
    return "ملفات أخرى"

def comment(pr,files):
    author=safe((pr.get("user") or {}).get("login","غير معروف"),80)
    title=safe(pr.get("title","بدون عنوان"),200)
    added=sum(int(f.get("additions") or 0) for f in files)
    removed=sum(int(f.get("deletions") or 0) for f in files)
    sensitive,secrets=protected(files),secret_hits(files)
    workflows=[f.get("filename","?") for f in files if WORKFLOW.search(f.get("filename",""))]
    configs=[f.get("filename","?") for f in files if CONFIG.search(f.get("filename",""))]
    risk,reasons="منخفض مبدئياً",[]
    if sensitive:
        risk="مرتفع — يلزم تدقيق متخصص"
        reasons.append("توجد ملفات شرعية أو قرآنية أو صوتية حساسة.")
    if secrets or configs:
        risk="مرتفع — يلزم فحص أمني"
        reasons.append("ظهرت مؤشرات أسرار محتملة أو ملفات إعدادات حساسة.")
    if workflows and risk=="منخفض مبدئياً":
        risk="متوسط — راجع صلاحيات الأتمتة"
        reasons.append("تغيّرت ملفات GitHub Actions.")
    if added+removed>1200 and risk=="منخفض مبدئياً":
        risk="متوسط — تغيير واسع"
        reasons.append("حجم التغيير كبير.")
    lines=[MARKER,"## "+TITLE,"","![الشعار الرسمي لزاد عبيدة Golden Bot](https://raw.githubusercontent.com/zad-oubaida/zad-almuslim/main/assets/zadoubaida-golden-bot.webp)","","**زاد عبيدة Golden Bot | Zad Oubaida Golden Bot** — مساعد الصيانة والمراجعة الآلية لمستودع زاد عبيدة.","","الموقع: https://zad-oubaida.github.io/zad-almuslim/  |  Instagram: https://www.instagram.com/zad_oubaida/","","مرحباً @"+author+"، وصل طلب السحب #"+str(pr.get("number","?"))+" وأجرى البوت تحليلاً أولياً.","","> هذا فحص ساكن آلي، وليس مراجعة بشرية أو موافقة على الدمج. لا يشغّل البوت كود المساهم ولا يعدّل ملفات الموقع.","","### 1. ملخص طلب السحب","- العنوان: "+title,"- المساهم: @"+author,"- الملفات المتغيرة: "+str(len(files)),"- الأسطر المضافة: +"+str(added),"- الأسطر المحذوفة: -"+str(removed),"- مستوى المخاطر الأولي: **"+risk+"**","","### 2. الملفات التي رصدها البوت"]
    if files:
        for f in files[:35]:
            path=safe(f.get("filename","?"),140)
            lines.append("- "+path+" — "+safe(f.get("status","modified"),30)+" — "+category(f.get("filename","")))
        if len(files)>35: lines.append("- توجد "+str(len(files)-35)+" ملفات أخرى لم تُعرض.")
    else: lines.append("- لم يتمكن البوت من جلب قائمة الملفات؛ راجع طلب السحب يدوياً.")
    lines += ["","### 3. فحوصات الحساسية والأمان"]
    if sensitive:
        lines.append("- **ملفات حساسة:**")
        lines.extend("- "+safe(x,140) for x in sensitive[:20])
        lines.append("- يلزم تدقيق المصدر والنص والصوت يدوياً قبل أي دمج.")
    else: lines.append("- لم تُكتشف أسماء ملفات تطابق قائمة الحماية القرآنية/الشرعية/الصوتية.")
    if secrets:
        lines.append("- **أنماط أسرار محتملة:**")
        lines.extend("- "+safe(x,140)+" — لم تُعرض قيمة المطابقة." for x in secrets[:20])
    else: lines.append("- لم تُكتشف الأنماط المحددة للمفاتيح الشائعة في أجزاء diff المتاحة؛ هذا لا يثبت خلو الملفات من الأسرار.")
    if configs: lines.append("- ملفات إعدادات حساسة الاسم: "+", ".join(safe(x,100) for x in configs[:15]))
    if workflows:
        lines.append("- ملفات سير العمل المتغيرة: "+", ".join(safe(x,100) for x in workflows[:15]))
        lines.append("- افحص أقل الصلاحيات ومصادر التنفيذ ومنع تشغيل كود غير موثوق مع رمز كتابة.")
    if reasons: lines += ["","**أسباب التصنيف:**"]+["- "+x for x in reasons]
    else: lines.append("- لم تظهر مؤشرات عالية الخطورة وفق قواعد الفحص المحدودة.")
    lines += ["","### 4. قائمة التحقق قبل الدمج","- [ ] فهم الهدف ومطابقة التغييرات لوصف طلب السحب.","- [ ] مراجعة جميع الملفات والتغييرات يدوياً.","- [ ] اختبار الروابط والتصميم وتجربة الهاتف.","- [ ] التأكد من عدم كشف مفاتيح Supabase أو GitHub أو بيانات خاصة.","- [ ] عدم تعديل القرآن والتفسير والأذكار والأحاديث والتلاوات دون تدقيق موثوق.","- [ ] مراجعة sw.js وPWA والتخزين المؤقت إذا كانت ضمن التغيير.","- [ ] انتظار نجاح GitHub Actions وإجراء اختبار مناسب.","- [ ] الحصول على موافقة بشرية قبل الدمج.","","### 5. قرار البوت","**الحالة: بانتظار المراجعة البشرية.** لا يدمج البوت طلبات السحب ولا يصلح التغييرات تلقائياً.","","### 6. حدود الفحص","- يعتمد على أسماء الملفات وبعض أنماط الأسرار في أجزاء diff التي توفرها GitHub.","- لا يشغّل كود المساهم ولا يتحقق من صحة النصوص الشرعية أو جودة الترجمة أو المظهر الفعلي.","- قد تحدث نتائج إيجابية أو سلبية كاذبة؛ القرار النهائي للمراجع البشري.","","— **زاد عبيدة Golden Bot | فريق الجودة والأتمتة**"]
    return "\n".join(lines)

def main():
    token,repo,number=os.getenv("GITHUB_TOKEN"),os.getenv("GITHUB_REPOSITORY",""),os.getenv("PR_NUMBER","")
    if not token or not re.fullmatch(r"[^/]+/[^/]+",repo) or not number.isdigit(): raise RuntimeError("Missing required GitHub environment configuration.")
    pr=api("/repos/"+repo+"/pulls/"+number,token)
    files=pages("/repos/"+repo+"/pulls/"+number+"/files",token)
    body=comment(pr,files)
    comments=pages("/repos/"+repo+"/issues/"+number+"/comments",token)
    old=next((c for c in comments if (c.get("user") or {}).get("type")=="Bot" and MARKER in (c.get("body") or "")),None)
    if old: result=api("/repos/"+repo+"/issues/comments/"+str(old["id"]),token,"PATCH",{"body":body})
    else: result=api("/repos/"+repo+"/issues/"+number+"/comments",token,"POST",{"body":body})
    print("Python review bot completed for PR #"+number+"; files analysed: "+str(len(files)))
    print("Comment URL: "+str(result.get("html_url","available in PR conversation")))

if __name__=="__main__":
    try: main()
    except Exception as exc:
        print("Bot failed safely: "+type(exc).__name__+": "+str(exc),file=sys.stderr)
        raise SystemExit(1)
