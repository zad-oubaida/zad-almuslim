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
    if (typeof ADHKAR !== 'undefined' && Array.isArray(ADHKAR)) ADHKAR.forEach(function (x) {
      if (x.category === 'morning') return;
      add('الأذكار', x.title, x.text, x.ref, './adhkar.html#dhikr-' + x.id);
    });
  }

  async function loadQuran() {
    try {
      var response = await fetch('./quran.json');
      if (!response.ok) throw new Error('quran.json ' + response.status);
      var data = await response.json();
      var list = Array.isArray(data) ? data : (data.ayahs || data.verses || data.quran || data.data || []);
      var before = records.length;
      list.forEach(function (x) {
        var s = Number(x.surah_id || x.surah || x.sura || x.chapter || x.surah_number || x.sura_no);
        var n = Number(x.ayah_number || x.ayah || x.aya || x.verse || x.verse_number || x.numberInSurah || x.number_in_surah || x.aya_no);
        var text = x.text_uthmani || x.text || x.aya_text || x.content || '';
        if (s && text) add('القرآن', 'سورة ' + (typeof SURAH_NAMES !== 'undefined' ? SURAH_NAMES[s - 1] : s) + (n ? ' — الآية ' + n : ''),
          text, 'القرآن الكريم', './quran.html#' + s + (n ? ':' + n : ''));
      });
      return records.length - before;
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
        add('الأدعية', 'دعاء: ' + x.t.slice(0, 70) + (x.t.length > 70 ? '…' : ''), x.t,
          cat + ' — ' + x.r + (x.b ? ' — ' + x.b : ''), './duas.html#dua-' + x.id);
      });
      return data.duas.length;
    } catch (e) {
      console.warn('[ZadSearch] Duas index unavailable', e);
      return 0;
    }
  }

  function decodeJsString(raw) {
    var body = raw.slice(1, -1), out = '';
    for (var i = 0; i < body.length; i++) {
      var ch = body[i];
      if (ch !== '\\') { out += ch; continue; }
      var next = body[++i];
      if (next === undefined) break;
      if (next === 'n') out += '\n';
      else if (next === 'r') out += '\r';
      else if (next === 't') out += '\t';
      else if (next === 'b') out += '\b';
      else if (next === 'f') out += '\f';
      else if (next === 'v') out += '\v';
      else if (next === '0') out += '\0';
      else if (next === '\\') out += '\\';
      else if (next === "'") out += "'";
      else if (next === '"') out += '"';
      else if (next === String.fromCharCode(96)) out += String.fromCharCode(96);
      else if (next === 'u' && /^[0-9a-fA-F]{4}$/.test(body.slice(i + 1, i + 5))) {
        out += String.fromCharCode(parseInt(body.slice(i + 1, i + 5), 16)); i += 4;
      } else if (next === 'x' && /^[0-9a-fA-F]{2}$/.test(body.slice(i + 1, i + 3))) {
        out += String.fromCharCode(parseInt(body.slice(i + 1, i + 3), 16)); i += 2;
      } else out += next;
    }
    return out;
  }

  function readStringField(objectSource, key) {
    var pattern = new RegExp('(?:^|[,\\s{])' + key + '\\s*:\\s*');
    var match = pattern.exec(objectSource);
    if (!match) return '';
    var start = match.index + match[0].length;
    while (/\s/.test(objectSource[start] || '')) start++;
    var quote = objectSource[start];
    var tick = String.fromCharCode(96);
    if (quote !== '"' && quote !== "'" && quote !== tick) return '';
    var escaped = false, end = -1;
    for (var i = start + 1; i < objectSource.length; i++) {
      var ch = objectSource[i];
      if (escaped) { escaped = false; continue; }
      if (ch === '\\') { escaped = true; continue; }
      if (ch === quote) { end = i; break; }
    }
    return end < 0 ? '' : decodeJsString(objectSource.slice(start, end + 1));
  }

  function splitJsProperties(objectSource) {
    var raw = objectSource.slice(1, -1);
    var parts = [], start = 0, curly = 0, square = 0, round = 0, quote = '', escaped = false;
    var tick = String.fromCharCode(96);
    for (var i = 0; i < raw.length; i++) {
      var ch = raw[i];
      if (quote) {
        if (escaped) escaped = false;
        else if (ch === '\\') escaped = true;
        else if (ch === quote) quote = '';
        continue;
      }
      if (ch === '"' || ch === "'" || ch === tick) { quote = ch; continue; }
      if (ch === '{') curly++;
      else if (ch === '}') curly--;
      else if (ch === '[') square++;
      else if (ch === ']') square--;
      else if (ch === '(') round++;
      else if (ch === ')') round--;
      else if (ch === ',' && curly === 0 && square === 0 && round === 0) {
        parts.push(raw.slice(start, i)); start = i + 1;
      }
    }
    parts.push(raw.slice(start));
    return parts.filter(function (part) { return part.trim(); });
  }

  function splitJsObjects(arraySource) {
    var items = [], depth = 0, quote = '', escaped = false, begin = -1;
    for (var i = 0; i < arraySource.length; i++) {
      var ch = arraySource[i];
      if (quote) {
        if (escaped) escaped = false;
        else if (ch === '\\') escaped = true;
        else if (ch === quote) quote = '';
        continue;
      }
      if (ch === '"' || ch === "'" || ch === '\`') { quote = ch; continue; }
      if (ch === '{') { if (depth === 0) begin = i; depth++; }
      else if (ch === '}') {
        depth--;
        if (depth === 0 && begin >= 0) { items.push(arraySource.slice(begin, i + 1)); begin = -1; }
      }
    }
    return items;
  }

  async function loadHadiths() {
    try {
      var response = await fetch('./nawawi.html');
      if (!response.ok) return 0;
      var html = await response.text();
      var marker = 'var NAWAWI_50 =';
      var at = html.indexOf(marker);
      if (at < 0) return 0;
      var open = html.indexOf('[', at + marker.length), depth = 0, quote = '', escaped = false, close = -1;
      for (var i = open; i < html.length; i++) {
        var ch = html[i];
        if (quote) {
          if (escaped) escaped = false;
          else if (ch === '\\') escaped = true;
          else if (ch === quote) quote = '';
          continue;
        }
        if (ch === '"' || ch === "'" || ch === '\`') { quote = ch; continue; }
        if (ch === '[') depth++;
        else if (ch === ']' && --depth === 0) { close = i; break; }
      }
      if (open < 0 || close < 0) return 0;
      var objects = splitJsObjects(html.slice(open + 1, close));
      objects.forEach(function (obj, i) {
        add('الأحاديث', readStringField(obj, 'title') || ('الحديث ' + (i + 1)),
          readStringField(obj, 'text'),
          [readStringField(obj, 'source'), readStringField(obj, 'narrator')].filter(Boolean).join(' — '),
          './nawawi.html#hadith-' + (i + 1));
      });
      return objects.length;
    } catch (e) {
      console.warn('[ZadSearch] Hadith index unavailable', e);
      return 0;
    }
  }

  async function loadArticles() {
    try {
      var response = await fetch('./articles.html');
      if (!response.ok) return 0;
      var html = await response.text();
      var count = 0;
      var sources = [
        { marker: 'Object.assign(window.EXTRA_ARTICLES,', label: 'مقالات زاد عبيدة' },
        { marker: 'const MY_ARTICLES =', label: 'مقالات زاد عبيدة' }
      ];
      sources.forEach(function (source) {
        var raw = balancedLiteral(html, source.marker, '{', '}');
        if (!raw) return;
        splitJsProperties(raw).forEach(function (part) {
          var keyMatch = /^\s*([A-Za-z_$][\w$]*)\s*:\s*/.exec(part);
          if (!keyMatch) return;
          var article = part.slice(keyMatch[0].length);
          var title = readStringField(article, 'title');
          var body = readStringField(article, 'body');
          if (!title || !body) return;
          body = body.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
          if (!body) return;
          add('المقالات', title, body, source.label, './articles.html#' + keyMatch[1]);
          count++;
        });
      });
      return count;
    } catch (e) {
      console.warn('[ZadSearch] Articles index unavailable', e);
      return 0;
    }
  }

  async function loadMorningAzkar() {
    try {
      var response = await fetch('./azkar-morning.html');
      if (!response.ok) return 0;
      var html = await response.text();
      var raw = balancedLiteral(html, 'window.ZAD_AZKAR.morning =', '[', ']');
      if (!raw) return 0;
      var objects = splitJsObjects(raw.slice(1, -1)), count = 0;
      objects.forEach(function (obj) {
        var id = readStringField(obj, 'id');
        var title = readStringField(obj, 't');
        var text = readStringField(obj, 'x');
        var source = readStringField(obj, 's');
        if (!id || !title || !text) return;
        add('الأذكار', 'أذكار الصباح: ' + title, text, source, './azkar-morning.html#dhikr-' + id);
        count++;
      });
      return count;
    } catch (e) {
      console.warn('[ZadSearch] Morning adhkar index unavailable', e);
      return 0;
    }
  }

  async function loadEveningAzkar() {
    try {
      var response = await fetch('./azkar-evening.html');
      if (!response.ok) return 0;
      var html = await response.text();
      var raw = balancedLiteral(html, 'var AZKAR =', '[', ']');
      if (!raw) return 0;
      var objects = splitJsObjects(raw.slice(1, -1)), count = 0;
      objects.forEach(function (obj) {
        var id = readStringField(obj, 'id');
        var title = readStringField(obj, 'title');
        var text = readStringField(obj, 'text');
        var source = readStringField(obj, 'ref');
        if (!id || !title || !text) return;
        add('الأذكار', 'أذكار المساء: ' + title, text, source, './azkar-evening.html#dhikr-' + id);
        count++;
      });
      return count;
    } catch (e) {
      console.warn('[ZadSearch] Evening adhkar index unavailable', e);
      return 0;
    }
  }

  async function loadSleepAzkar() {
    try {
      var response = await fetch('./azkar-sleep.html');
      if (!response.ok) return 0;
      var html = await response.text();
      var raw = balancedLiteral(html, 'const AZKAR_SLEEP =', '[', ']');
      if (!raw) return 0;
      var objects = splitJsObjects(raw.slice(1, -1)), count = 0;
      objects.forEach(function (obj) {
        var id = readStringField(obj, 'id');
        var title = readStringField(obj, 'title');
        var text = readStringField(obj, 'text');
        var source = readStringField(obj, 'ref');
        if (!id || !title || !text) return;
        add('الأذكار', 'أذكار النوم: ' + title, text, source, './azkar-sleep.html#dhikr-' + id);
        count++;
      });
      return count;
    } catch (e) {
      console.warn('[ZadSearch] Sleep adhkar index unavailable', e);
      return 0;
    }
  }

  function normalizedMap(value) {
    var original = String(value || ''), normalized = '', starts = [], ends = [];
    for (var i = 0; i < original.length;) {
      var code = original.codePointAt(i);
      var ch = String.fromCodePoint(code), nextIndex = i + ch.length;
      var piece = norm(ch);
      for (var j = 0; j < piece.length; j++) {
        var part = piece.charAt(j);
        if (part === ' ' && (!normalized || normalized.charAt(normalized.length - 1) === ' ')) {
          if (ends.length) ends[ends.length - 1] = nextIndex;
          continue;
        }
        normalized += part;
        starts.push(i);
        ends.push(nextIndex);
      }
      i = nextIndex;
    }
    return { text: normalized, starts: starts, ends: ends };
  }

  function matchRanges(value, query) {
    var map = normalizedMap(value), words = norm(query).split(' ').filter(Boolean), ranges = [];
    words.forEach(function (word) {
      var at = 0;
      while (word && (at = map.text.indexOf(word, at)) !== -1) {
        var endAt = at + word.length - 1;
        if (map.starts[at] !== undefined && map.ends[endAt] !== undefined) {
          ranges.push({ start: map.starts[at], end: map.ends[endAt] });
        }
        at += Math.max(1, word.length);
      }
    });
    ranges.sort(function (a, b) { return a.start - b.start || a.end - b.end; });
    var merged = [];
    ranges.forEach(function (range) {
      var last = merged[merged.length - 1];
      if (last && range.start <= last.end) last.end = Math.max(last.end, range.end);
      else merged.push({ start: range.start, end: range.end });
    });
    return merged;
  }

  function makeExcerpt(value, query, maxLength) {
    value = String(value || '');
    if (value.length <= maxLength) return value;
    var matches = matchRanges(value, query);
    var focus = matches.length ? matches[0].start : 0;
    var start = Math.max(0, focus - 85);
    if (start + maxLength > value.length) start = Math.max(0, value.length - maxLength);
    var end = Math.min(value.length, start + maxLength);
    return (start ? '…' : '') + value.slice(start, end) + (end < value.length ? '…' : '');
  }

  function appendHighlighted(node, value, query) {
    value = String(value || '');
    var ranges = matchRanges(value, query);
    if (!ranges.length) { node.textContent = value; return; }
    var fragment = document.createDocumentFragment(), cursor = 0;
    ranges.forEach(function (range) {
      if (range.start > cursor) fragment.appendChild(document.createTextNode(value.slice(cursor, range.start)));
      var mark = document.createElement('mark');
      mark.className = 'match';
      mark.textContent = value.slice(range.start, range.end);
      fragment.appendChild(mark);
      cursor = range.end;
    });
    if (cursor < value.length) fragment.appendChild(document.createTextNode(value.slice(cursor)));
    node.replaceChildren(fragment);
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
      var title = document.createElement('h2'); appendHighlighted(title, item.title, query);
      var tag = document.createElement('span'); tag.className = 'kind'; tag.textContent = item.type;
      head.append(title, tag);
      var excerpt = document.createElement('p'); excerpt.className = 'excerpt';
      appendHighlighted(excerpt, makeExcerpt(item.text, query, 260), query);
      var source = document.createElement('p'); source.className = 'source'; source.textContent = item.source;
      var link = document.createElement('a'); link.className = 'open'; link.href = item.url; link.textContent = 'فتح المحتوى';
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

  function removeDuplicateSharedAdhkar() {
    var specificTexts = new Set();
    records.forEach(function (item) {
      if (/^أذكار (الصباح|المساء|النوم):/.test(item.title)) {
        var key = norm(item.text);
        if (key) specificTexts.add(key);
      }
    });
    var seenShared = new Set();
    records = records.filter(function (item) {
      if (item.type !== 'الأذكار' || /^أذكار (الصباح|المساء|النوم):/.test(item.title)) return true;
      var key = norm(item.text);
      if (!key || specificTexts.has(key) || seenShared.has(key)) return false;
      seenShared.add(key);
      return true;
    });
  }

  async function init() {
    addSharedData();
    status.textContent = 'جارٍ فهرسة القرآن والأذكار والأحاديث والأدعية والمقالات…';
    var counts = await Promise.all([
      loadQuran(), loadDuas(), loadHadiths(), loadArticles(), loadMorningAzkar(), loadEveningAzkar(), loadSleepAzkar()
    ]);
    removeDuplicateSharedAdhkar();
    ready = true;
    var missing = [];
    if (!counts[0]) missing.push('القرآن');
    if (!counts[1]) missing.push('الأدعية');
    if (!counts[2]) missing.push('الأحاديث');
    if (!counts[3]) missing.push('المقالات');
    if (!counts[4]) missing.push('أذكار الصباح');
    if (!counts[5]) missing.push('أذكار المساء');
    if (!counts[6]) missing.push('أذكار النوم');
    status.textContent = 'اكتمل تجهيز البحث. عدد المواد المفهرسة: ' + records.length + '.' +
      (missing.length ? ' تعذّر تحميل: ' + missing.join('، ') + '.' : '');
    if (input.value.trim()) search();
    else render([], '');
    console.info('[ZadSearch] indexed', {
      quran: counts[0], duas: counts[1], hadiths: counts[2], articles: counts[3],
      morningAzkar: counts[4], eveningAzkar: counts[5], sleepAzkar: counts[6], total: records.length
    });
  }

  button.addEventListener('click', search);
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter') search(); });
  input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(search, 220); });
  category.addEventListener('change', search);
  init();
})();