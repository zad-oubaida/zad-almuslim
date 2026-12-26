#!/usr/bin/env python3
"""Read-only health audit for the deployed Zad Oubaida website."""
import json, os, re, sys, time, urllib.error, urllib.parse, urllib.request
from html.parser import HTMLParser
from pathlib import Path

BASE = os.environ.get("SITE_URL", "https://zad-oubaida.github.io/zad-almuslim/").rstrip("/") + "/"
HOST = urllib.parse.urlparse(BASE).netloc
TIMEOUT = 18
MAX_PAGES = 250
UA = "ZadOubaida-BackgroundGuard/1.0 (read-only)"

class Parser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        for key in ("href", "src", "poster"):
            if attrs.get(key):
                self.links.append((tag, key, attrs[key].strip()))

def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=TIMEOUT) as r:
            return r.status, r.headers.get("Content-Type", ""), r.read(2_000_000), None
    except urllib.error.HTTPError as e:
        return e.code, e.headers.get("Content-Type", ""), b"", str(e)
    except Exception as e:
        return None, "", b"", str(e)

def internal(url):
    p = urllib.parse.urlparse(url)
    if p.netloc != HOST or p.scheme not in ("http", "https"):
        return None
    return urllib.parse.urlunparse((p.scheme, p.netloc, p.path or "/", "", p.query, ""))

def check(url):
    req = urllib.request.Request(url, method="HEAD", headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=TIMEOUT) as r:
            return r.status, None
    except urllib.error.HTTPError as e:
        if e.code not in (403, 405, 501):
            return e.code, str(e)
    except Exception:
        pass
    status, _, _, error = fetch(url)
    return status, error

def main():
    sitemap = urllib.parse.urljoin(BASE, "sitemap.xml")
    status, _, body, error = fetch(sitemap)
    pages = set()
    issues = []
    if status == 200:
        for raw in re.findall(rb"<loc>\s*(.*?)\s*</loc>", body, re.I):
            url = internal(raw.decode("utf-8", "ignore").strip().replace("&amp;", "&"))
            if url:
                pages.add(url)
    else:
        issues.append({"severity":"warning","type":"sitemap","url":sitemap,"status":status,"detail":error or "sitemap.xml unavailable"})
    pages.add(BASE)
    queue = list(pages)[:MAX_PAGES]
    resources = {}
    while queue and len(pages) <= MAX_PAGES:
        page = queue.pop(0)
        status, ctype, body, error = fetch(page)
        if status != 200:
            issues.append({"severity":"error","type":"page","url":page,"status":status,"detail":error or "page did not return HTTP 200"})
            continue
        if "html" not in ctype.lower() and not body.lstrip().lower().startswith((b"<!doctype html", b"<html")):
            continue
        parser = Parser()
        try:
            parser.feed(body.decode("utf-8","replace"))
        except Exception as e:
            issues.append({"severity":"warning","type":"html-parse","url":page,"detail":str(e)})
        for tag, attr, raw in parser.links:
            if raw.startswith(("#","data:","mailto:","tel:","javascript:")):
                continue
            target = internal(urllib.parse.urljoin(page, raw))
            if not target:
                continue
            resources.setdefault(target, (tag, attr, page))
            if target not in pages and len(pages) < MAX_PAGES and urllib.parse.urlparse(target).path.lower().endswith((".html","/")):
                pages.add(target)
                queue.append(target)
    for target, origin in resources.items():
        status, error = check(target)
        if status is None or status >= 400:
            issues.append({"severity":"error","type":"internal-resource","url":target,"status":status,
                           "source_page":origin[2],"detail":error or "internal link or asset unavailable"})
    errors = sum(x["severity"] == "error" for x in issues)
    warnings = sum(x["severity"] == "warning" for x in issues)
    report = {"site":BASE,"checked_at_utc":time.strftime("%Y-%m-%dT%H:%M:%SZ",time.gmtime()),
              "pages_checked":len(pages),"internal_targets_checked":len(resources),
              "errors":errors,"warnings":warnings,"issues":issues,
              "policy":"Read-only: no website files are edited or deployed."}
    Path("zad-background-report.json").write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding="utf-8")
    lines = ["# Zad Oubaida — Background Guard","",f"- Site: {BASE}",f"- Checked (UTC): {report['checked_at_utc']}",
             f"- Pages checked: {len(pages)}",f"- Internal links/assets checked: {len(resources)}",
             f"- Errors: **{errors}**",f"- Warnings: **{warnings}**","","## Findings and suggested next steps",""]
    if not issues:
        lines.append("No broken same-site pages, links, or assets were detected.")
    for x in issues:
        lines.append(f"- **{x['severity'].upper()} — {x['type']}**: \`{x['url']}\` (HTTP {x.get('status')})")
        if x.get("source_page"):
            lines.append(f"  - Found on: \`{x['source_page']}\`")
        lines.append(f"  - Detail: {x.get('detail','No additional detail')}")
        lines.append("  - Suggested review: verify the path, filename casing, deployment state, and whether the resource was intentionally removed.")
    lines += ["","## Safety","","Diagnostic only. No files were modified and no automatic repair or deployment was performed."]
    Path("zad-background-report.md").write_text("\n".join(lines)+"\n",encoding="utf-8")
    print("\n".join(lines))
    return 1 if errors else 0

if __name__ == "__main__":
    sys.exit(main())
