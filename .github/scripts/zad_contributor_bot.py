#!/usr/bin/env python3
"""Read-only Pull Request reviewer for Zad Oubaida. Never executes contributor code."""
from __future__ import annotations
import base64, json, os, re, sys, urllib.error, urllib.parse, urllib.request

API = "https://api.github.com"
MARKER = "<!-- zad-oubaida-python-reviewer -->"
MAX_FILES = 300
PROTECTED = ("quran", "mushaf", "tafsir", "hadith", "adhkar", "dua", "supplication", "recitation", "audio", "tilawat")
SECRET_PATTERNS = (
    re.compile(r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----", re.I),
    re.compile(r"\bgh[pousr]_[A-Za-z0-9]{20,}\b"),
    re.compile(r"\bgithub_pat_[A-Za-z0-9_]{20,}\b"),
    re.compile(r"\bAKIA[0-9A-Z]{16}\b"),
    re.compile(r"(?i)\b(?:api[_-]?key|access[_-]?token|client[_-]?secret)\s*[:=]\s*['\"][^'\"]{12,}"),
)
CONFLICTS = re.compile(r"(?m)^\+\s*(?:<<<<<<<|=======|>>>>>>>)")

class GitHub:
    def __init__(self, token, repo):
        self.token, self.repo = token, repo

    def request(self, path, method="GET", payload=None):
        url = path if path.startswith("https://") else API + path
        data = json.dumps(payload).encode() if payload is not None else None
        req = urllib.request.Request(url, data=data, method=method, headers={
            "Accept": "application/vnd.github+json", "Authorization": "Bearer " + self.token,
            "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "Zad-Oubaida-Python-Reviewer/1.0",
            **({"Content-Type": "application/json"} if data else {}),
        })
        try:
            with urllib.request.urlopen(req, timeout=20) as response:
                raw = response.read()
                return json.loads(raw.decode("utf-8")) if raw else None
        except urllib.error.HTTPError as exc:
            detail = exc.read().decode("utf-8", "replace")[:400]
            raise RuntimeError(f"GitHub API HTTP {exc.code}: {detail}") from exc

    def list_files(self, number):
        result, page = [], 1
        while len(result) < MAX_FILES:
            batch = self.request(f"/repos/{self.repo}/pulls/{number}/files?per_page=100&page={page}")
            if not isinstance(batch, list) or not batch:
                break
            result.extend(batch)
            if len(batch) < 100:
                break
            page += 1
        return result[:MAX_FILES]

    def get_file(self, path, ref):
        encoded = urllib.parse.quote(path, safe="/")
        try:
            item = self.request(f"/repos/{self.repo}/contents/{encoded}?ref={urllib.parse.quote(ref, safe='')}")
            if not isinstance(item, dict) or item.get("encoding") != "base64":
                return None
            return base64.b64decode(item.get("content", "")).decode("utf-8")
        except (RuntimeError, ValueError, UnicodeDecodeError):
            return None

    def upsert_comment(self, number, body):
        comments = self.request(f"/repos/{self.repo}/issues/{number}/comments?per_page=100")
        old = next((c for c in comments if MARKER in c.get("body", "") and c.get("user", {}).get("type") == "Bot"), None)
        if old:
            self.request(f"/repos/{self.repo}/issues/comments/{old['id']}", "PATCH", {"body": body})
        else:
            self.request(f"/repos/{self.repo}/issues/{number}/comments", "POST", {"body": body})


def inspect_files(files, api, head_sha):
    findings, protected = [], []
    py_checked = additions = deletions = 0
    for item in files:
        path = item.get("filename", "(unknown)")
        lower, patch = path.lower(), item.get("patch") or ""
        additions += int(item.get("additions") or 0)
        deletions += int(item.get("deletions") or 0)
        if any(part in lower for part in PROTECTED):
            protected.append(path)
            findings.append(("مراجعة بشرية", path, "ملف قد يتضمن محتوى شرعياً أو تلاوات؛ لا يتحقق البوت من صحة المحتوى ولا يغيّره."))
        if patch:
            if CONFLICTS.search(patch):
                findings.append(("تحذير", path, "ظهرت علامات تعارض دمج ضمن الأسطر المضافة."))
            if any(pattern.search(patch) for pattern in SECRET_PATTERNS):
                findings.append(("خطر أمني", path, "نمط يشبه سراً أو مفتاحاً حساساً. حُجبت القيمة ولم تُنسخ إلى التقرير."))
        if lower.endswith(".py") and item.get("status") != "removed":
            source = api.get_file(path, head_sha)
            if source is None:
                findings.append(("تعذر الفحص", path, "تعذر جلب الملف للتحقق النحوي."))
            else:
                py_checked += 1
                try:
                    compile(source, path, "exec")
                except SyntaxError as exc:
                    findings.append(("فشل", path, f"خطأ صياغة Python عند السطر {exc.lineno}: {exc.msg}."))
    if len(files) >= MAX_FILES:
        findings.append(("حد الفحص", "Pull Request", f"بلغ الفحص حد {MAX_FILES} ملفاً وقد توجد ملفات إضافية."))
    if additions + deletions > 5000:
        findings.append(("مراجعة موسعة", "Pull Request", "حجم التغيير يتجاوز 5,000 سطر؛ يُنصح بتقسيمه."))
    return {"findings": findings, "protected": protected, "python_checked": py_checked,
            "additions": additions, "deletions": deletions}


def render_comment(pr, files, result):
    findings = result["findings"]
    severe = any(level in ("خطر أمني", "فشل") for level, _, _ in findings)
    needs_human = bool(findings or result["protected"])
    status = "🔴 يحتاج معالجة" if severe else ("🟠 يحتاج مراجعة بشرية" if needs_human else "🟢 لم تُكتشف مؤشرات ضمن الفحوصات المحدودة")
    author = pr.get("user", {}).get("login", "المساهم")
    lines = [
        MARKER, "## 🤖 زاد عبيدة | تقرير المراجع البرمجي Python", "",
        f"مرحباً **@{author}**، وشكراً لمساهمتك في تطوير منصة زاد عبيدة.",
        f"**طلب السحب:** #{pr.get('number')} — {pr.get('title', 'طلب مساهمة')}",
        f"**النتيجة الأولية:** {status}", "",
        "> هذا تقرير آلي أولي، وليس موافقة على الدمج ولا دليلاً على خلو المشروع من جميع الأخطاء.",
        "", "### 1. ملخص التغييرات",
        f"- الملفات التي أعادتها GitHub: **{len(files)}**",
        f"- الأسطر المضافة: **{result['additions']}**",
        f"- الأسطر المحذوفة: **{result['deletions']}**",
        f"- ملفات Python المفحوصة نحوياً: **{result['python_checked']}**", "",
        "### 2. الملفات المتغيرة",
    ]
    if files:
        for item in files[:80]:
            lines.append(f"- **{item.get('filename', '(unknown)')}** — {item.get('status', 'unknown')} (+{item.get('additions', 0)} / -{item.get('deletions', 0)})")
        if len(files) > 80:
            lines.append(f"- ... و{len(files) - 80} ملفاً إضافياً.")
    else:
        lines.append("- لم تُرجع واجهة GitHub ملفات لهذا الطلب.")
    lines += ["", "### 3. نتائج الفحص"]
    if findings:
        for level, path, detail in findings:
            lines.append(f"- **{level}** — {path}: {detail}")
    else:
        lines.append("- لم ترصد الفحوصات المحدودة مؤشرات تستدعي تنبيهاً.")
    lines += [
        "", "### 4. حماية المحتوى الشرعي",
        "- لا يصحح البوت الآيات أو الأحاديث أو الأدعية ولا يفسرها.",
        "- الملفات المرتبطة بالقرآن والتفسير والحديث والأذكار والتلاوات تُحال إلى مراجعة بشرية.",
        "- لا يغيّر البوت أي ملف ولا ينفّذ كود المساهم.",
        "", "### 5. قائمة المراجعة البشرية",
        "- [ ] مراجعة الفرق البرمجي كاملاً والتأكد من مطابقته لوصف الطلب.",
        "- [ ] التأكد من عدم إضافة مفاتيح API أو كلمات مرور أو بيانات خاصة.",
        "- [ ] تدقيق تغييرات GitHub Actions والصلاحيات والأسرار.",
        "- [ ] اختبار الموقع على الهاتف والحاسوب وفحص الروابط والموارد المتأثرة.",
        "- [ ] تدقيق شرعي مستقل لأي تغيير يمس القرآن أو التفسير أو الحديث أو الأذكار أو التلاوات.",
        "- [ ] انتظار نجاح فحوصات GitHub Actions قبل قرار الدمج.",
        "", "### 6. حدود هذا الفحص",
        "- فحص صياغة Python لا يشغّل ملفات المساهم ولا يثبت صحة سلوكها.",
        "- كشف الأسرار يعتمد على أنماط معروفة وقد يفوّت بعض الحالات أو يعطي إنذاراً كاذباً.",
        "- لا يتضمن هذا التقرير اختباراً بصرياً شاملاً أو تحققاً شرعياً.",
        "", "**قرار البوت:** لا يدمج طلبات السحب ولا يوافق عليها تلقائياً ولا يعدّل ملفات الموقع.",
        "", "— **فريق زاد عبيدة | Python Review Bot**",
    ]
    return "\n".join(lines)


def main():
    token, event_path = os.environ.get("GITHUB_TOKEN"), os.environ.get("GITHUB_EVENT_PATH")
    if not token or not event_path:
        print("GITHUB_TOKEN and GITHUB_EVENT_PATH are required.", file=sys.stderr)
        return 2
    with open(event_path, encoding="utf-8") as handle:
        event = json.load(handle)
    repo = event.get("repository", {}).get("full_name")
    pr = event.get("pull_request")
    if not pr:
        workflow_run = event.get("workflow_run", {})
        pull_requests = workflow_run.get("pull_requests", [])
        if not pull_requests:
            print("No associated Pull Request was supplied by the completed test workflow.", file=sys.stderr)
            return 0
        pr_number = int(pull_requests[0]["number"])
    else:
        pr_number = int(pr["number"])
    if not repo:
        print("Repository identity is missing from the event payload.", file=sys.stderr)
        return 2
    api = GitHub(token, repo)
    pr = api.request(f"/repos/{repo}/pulls/{pr_number}")
    files = api.list_files(pr_number)
    result = inspect_files(files, api, pr.get("head", {}).get("sha", ""))
    api.upsert_comment(pr_number, render_comment(pr, files, result))
    print(f"Published Python review for PR #{pr_number}; inspected {len(files)} file records.")
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except Exception as exc:
        print(f"Zad Oubaida Python reviewer failed: {exc}", file=sys.stderr)
        raise SystemExit(1)
