/* Zad Oubaida — unified local search */
(function () {
  'use strict';
  var input = document.getElementById('query');
  var button = document.getElementById('searchBtn');
  var category = document.getElementById('category');
  var status = document.getElementById('status');
  var resultsBox = document.getElementById('results');
  var records = [];
  var ready = false;
  var timer;

  function norm(value) {
    return String(value || '')
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
      .replace(/[إأآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/[ًٌٍَُِّْـ]/g, '')
      .replace(/[^\u0600-\u06FFa-z0-9\s]/gi, ' ')
      .replace(/\s+/g, ' ').trim();
  }

  function add(type, title, text, source, url) {
    if (!text && !title) return;
    records.push({ type: type, title: String(title || type), text: String(text || ''),
      source: String(source || ''), url: url || '#' });
  }

  function balancedLiteral(source, marker, opener, closer) {
    var start = source.indexOf(marker);
    if (start < 0) return null;
    start = source.indexOf(opener, start + marker.length);
    if (start < 0) return null;
    var depth = 0, quote = '', escaped = false;
    for (var i = start; i < source.length; i++) {
      var ch = source[i];
      if (quote) {
        if (escaped) escaped = false;
        else if (ch === '\\') escaped = true;
        else if (ch === quote) quote = '';
        continue;
      }
      if (ch === '"' || ch === "'" || ch === '`') { quote = ch; continue; }
      if (ch === opener) depth++;
      if (ch === closer && --depth === 0) return source.slice(start, i + 1);
    }
    return null;
  }

  function parseLiteral(source, marker, opener, closer) {
    var raw = balancedLiteral(source, marker, opener, closer);
    if (!raw) return null;
    try { return JSON.parse(raw.replace(/,\s*([}\]])/g, '$1')); }
    catch (e) { return null; }
  }

  function addSharedData() {
    if (typeof ADHKAR !== 'undefined') ADHKAR.forEach(function (x) {
      add('الأذكار', x.title, x.text, x.ref, './adhkar.html');
    });
    if (typeof AZKAR_MORNING !== 'undefined') AZKAR_MORNING.forEach(function (x) {
      add('الأذكار', 'أذكار الصباح: ' + x.title, x.text, x.ref, './azkar-morning.html');
    });
    if (typeof AZKAR_EVENING !== 'undefined') AZKAR_EVENING.forEach(function (x) {
      add('الأذكار', 'أذكار المساء: ' + x.title, x.text, x.ref, './azkar-evening.html');
    });
    if (typeof DAILY_AYAT !== 'undefined') DAILY_AYAT.forEach(function (x) {
      add('القرآن', 'آية مختارة', x.text, x.src, './quran.html');
    });
    if (typeof NAWAWI_HADITHS !== 'undefined') NAWAWI_HADITHS.forEach(function (x, i) {
      add('الأحاديث', x.title || ('حديث ' + (i + 1)), x.text, 'الأربعون النووية', './nawawi.html');
    });
    if (typeof ARTICLES !== 'undefined') Object.keys(ARTICLES).forEach(function (key) {
      var x = ARTICLES[key];
      var body = String(x.body || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
      add('المقالات', x.title, body, 'مقالات زاد عبيدة', './articles.html');
    });
  }

  async function loadQuran() {
    try {
      var response = await fetch('./quran.json');
      if (!response.ok) throw new Error('quran.json ' + response.status);
      var data = await response.json();
      var list = Array.isArray(data) ? data : (data.ayahs || data.verses || data.quran || data.data || []);
      list.forEach(function (x) {
        var s = Number(x.surah_id || x.surah || x.sura || x.chapter || x.surah_number || x.sura_no);
        var n = Number(x.ayah_number || x.ayah || x.aya || x.verse || x.verse_number || x.numberInSurah || x.number_in_surah || x.aya_no);
        var text = x.text_uthmani || x.text || x.aya_text || x.content || '';
        if (s && text) add('القرآن', 'سورة ' + (typeof SURAH_NAMES !== 'undefined' ? SURAH_NAMES[s - 1] : s) + (n ? ' — الآية ' + n : ''),
          text, 'القرآن الكريم', './quran.html#' + s + (n ? ':' + n : ''));
      });
      return list.length;
    } catch (e) {
      console.warn('[ZadSearch] Quran index unavailable', e);
      return 0;
    }
  }

  async function loadDuas() {
    try {
      var response = await fetch('./duas.html');
      if (!response.ok) return 0;
      var html = await response.text();
      var data = parseLiteral(html, 'const D =', '{', '}');
      if (!data || !Array.isArray(data.duas)) return 0;
      data.duas.forEach(function (x) {
        var cat = data.cats && data.cats[x.c] ? data.cats[x.c].n : 'الأدعية';
        add('الأدعية', cat, x.t, x.r + (x.b ? ' — ' + x.b : ''), './duas.html');
      });
      return data.duas.length;
    } catch (e) {
      console.warn('[ZadSearch] Duas index unavailable', e);
      return 0;
    }
  }

  async function loadHadiths() {
    try {
      var response = await fetch('./nawawi.html');
      if (!response.ok) return 0;
      var html = await response.text();
      var data = parseLiteral(html, 'var NAWAWI_50 =', '[', ']');
      if (!Array.isArray(data)) return 0;
      data.forEach(function (x, i) {
        add('الأحاديث', x.title || ('الحديث ' + (i + 1)), x.text,
          (x.source || '') + (x.narrator ? ' — ' + x.narrator : ''), './nawawi.html#hadith-' + (i + 1));
      });
      return data.length;
    } catch (e) {
      console.warn('[ZadSearch] Hadith index unavailable', e);
      return 0;
    }
  }

  async function loadArticles() {
    try {
      var frame = document.createElement('iframe');
      frame.src = './articles.html';
      frame.title = 'فهرس المقالات';
      frame.tabIndex = -1;
      frame.setAttribute('aria-hidden', 'true');
      frame.style.cssText = 'position:absolute;width:1px;height:1px;left:-10000px;top:-10000px;border:0';
      document.body.appendChild(frame);
      await new Promise(function (resolve) {
        var done = false;
        var finish = function () { if (!done) { done = true; resolve(); } };
        frame.addEventListener('load', finish, { once: true });
        setTimeout(finish, 9000);
      });
      var doc = frame.contentDocument;
      var cards = doc ? doc.querySelectorAll('.article-card') : [];
      cards.forEach(function (card) {
        var title = card.querySelector('h3');
        var body = card.querySelector('p');
        if (title) add('المقالات', title.textContent, body ? body.textContent : '',
          'مقالات زاد عبيدة', './articles.html');
      });
      frame.remove();
      return cards.length;
    } catch (e) {
      console.warn('[ZadSearch] Articles index unavailable', e);
      return 0;
    }
  }

  function render(items, query) {
    resultsBox.replaceChildren();
    if (!items.length) {
      var empty = document.createElement('div');
      empty.className = 'empty';
      empty.textContent = query ? 'لا توجد نتائج مطابقة. جرّب كلمة أخرى أو اختر كل الأقسام.' : 'اكتب كلمة للبحث في محتوى زاد عبيدة.';
      resultsBox.appendChild(empty);
      return;
    }
    items.slice(0, 60).forEach(function (item) {
      var article = document.createElement('article');
      article.className = 'result';
      var head = document.createElement('div'); head.className = 'result-head';
      var title = document.createElement('h2'); title.textContent = item.title;
      var tag = document.createElement('span'); tag.className = 'kind'; tag.textContent = item.type;
      head.append(title, tag);
      var excerpt = document.createElement('p'); excerpt.className = 'excerpt';
      excerpt.textContent = item.text.length > 260 ? item.text.slice(0, 260) + '…' : item.text;
      var source = document.createElement('p'); source.className = 'source'; source.textContent = item.source;
      var link = document.createElement('a'); link.className = 'open'; link.href = item.url; link.textContent = 'فتح القسم';
      article.append(head, excerpt, source, link);
      resultsBox.appendChild(article);
    });
  }

  function search() {
    if (!ready) { status.textContent = 'لا يزال فهرس البحث قيد التجهيز…'; return; }
    var query = norm(input.value);
    if (!query) { render([], ''); status.textContent = 'اكتب كلمة أو عبارة لبدء البحث.'; return; }
    var words = query.split(' ').filter(Boolean);
    var chosen = category.value;
    var found = records.map(function (item) {
      if (chosen !== 'all' && item.type !== chosen) return null;
      var haystack = norm(item.title + ' ' + item.text + ' ' + item.source);
      var score = 0, matched = 0;
      words.forEach(function (word) { if (haystack.indexOf(word) !== -1) { matched++; score += (norm(item.title).indexOf(word) !== -1 ? 3 : 1); } });
      return matched === words.length ? { item: item, score: score } : null;
    }).filter(Boolean).sort(function (a, b) { return b.score - a.score; }).map(function (x) { return x.item; });
    render(found, query);
    status.textContent = found.length ? 'عدد النتائج: ' + found.length + (found.length > 60 ? ' — عُرضت أول 60 نتيجة.' : '') : 'لم نعثر على نتائج لهذه العبارة.';
  }

  async function init() {
    addSharedData();
    status.textContent = 'جارٍ فهرسة القرآن والأذكار والأحاديث والأدعية والمقالات…';
    var counts = await Promise.all([loadQuran(), loadDuas(), loadHadiths(), loadArticles()]);
    ready = true;
    status.textContent = 'اكتمل تجهيز البحث. عدد المواد المفهرسة: ' + records.length + '.';
    if (input.value.trim()) search();
    else render([], '');
    console.info('[ZadSearch] indexed', { quran: counts[0], duas: counts[1], hadiths: counts[2], articles: counts[3], total: records.length });
  }

  button.addEventListener('click', search);
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter') search(); });
  input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(search, 220); });
  category.addEventListener('change', search);
  init();
})();