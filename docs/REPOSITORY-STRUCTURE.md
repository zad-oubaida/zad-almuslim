# Repository structure and safe-maintenance notes

This repository is a GitHub Pages static website. File paths are part of the public site contract: HTML links, scripts, stylesheets, the web app manifest, sitemap, and Service Worker may depend on exact paths.

## Runtime files — preserve their paths

- Root HTML pages: public site routes and content pages.
- `assets/`: browser JavaScript, stylesheets, page data, icons, and reciter images.
- `quran.json` and `tafsir-muyassar.json`: core Quran and tafsir data; never remove or rewrite as a cleanup task.
- `sw.js`, `manifest.json`, `webpushr-sw.js`: PWA, offline caching, and push integration. Do not rename or remove without a dedicated migration and device testing.
- `sitemap.xml` and `robots.txt`: search discovery and crawler policy.
- `.github/workflows/` and `.github/scripts/`: repository checks and automation.

## Supporting material

- `tools/`: read-only Quran audit notebooks. They are development tools, not website runtime assets.
- `archive/`: historical ZIP backups and installation notes. They are not needed by the website at runtime, but are retained as project history until the owner confirms they may be removed or moved outside GitHub.

## Audit findings — do not delete automatically

The following files did not appear as direct script references in the HTML pages inspected, but some are referenced by the Service Worker cache list or may be legacy/fallback material. Treat them as quarantine candidates only after a complete runtime and deployment check:

- `assets/install-modal.js` — not directly included by the inspected HTML pages; it is listed in `sw.js`.
- `assets/zad-redesign.css` and `assets/zad-redesign.js` — not directly included by the inspected HTML pages; both are listed in `sw.js`.
- `assets/comon.html` — JavaScript-like shared-code draft with a misleading `.html` extension; no live page reference was found in the inspected pages.
- `home.html` — contains JavaScript-like fallback code rather than a normal HTML document; no sitemap or page-navigation use was established.
- `assets/quran-audio.js` — no direct reference was found in the inspected HTML pages; the audio page appears to contain its own inline implementation.
- `archive/*.zip` — historical backups, not runtime dependencies.

No files were removed or renamed as part of this documentation-only change.

## Required checks before any cleanup

1. Search all HTML, CSS, JavaScript, JSON, XML, and Service Worker references for the exact path.
2. Check direct public URLs, navigation links, sitemap entries, and cached/offline behavior.
3. Test the affected page online and offline on desktop and mobile.
4. For Quran, tafsir, adhkar, hadith, audio, authentication, and prayer features, require feature-specific verification before accepting a cleanup.
5. Keep a reversible commit and verify GitHub Pages deployment before considering the cleanup complete.
