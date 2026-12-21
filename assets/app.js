(function () {
  'use strict';

  var ICONS = {
    ledger: '<path d="M6 4h11a2 2 0 0 1 2 2v13a1 1 0 0 1-1 1H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="M8.5 8.5h6M8.5 12h6M8.5 15.5h3.5"/>',
    chart: '<path d="M4 19V5"/><path d="M4 19h16"/><path d="M8 16v-4M12.5 16V8M17 16v-6"/>',
    grid: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 10h16M4 14.5h16M10 5v14M15.5 5v14"/>',
    cpu: '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>',
    math: '<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M8.5 9h3M10 7.5v3M14.5 9h.01M14.5 13h.01M14.5 17h.01M8.5 15.5h3"/>',
    people: '<circle cx="9" cy="9" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><path d="M16 7.2a3 3 0 0 1 0 5.6M17.5 19a5.5 5.5 0 0 0-2-4.3"/>',
    globe: '<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.2 2.3 3.3 5 3.3 8S14.2 17.7 12 20c-2.2-2.3-3.3-5-3.3-8S9.8 6.3 12 4Z"/>',
    flask: '<path d="M10 3h4M11 3v5.2L5.6 18A2 2 0 0 0 7.3 21h9.4a2 2 0 0 0 1.7-3L13 8.2V3"/><path d="M7.8 15h8.4"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/>'
  };

  // كل مذكرة: { title, file, pages, desc }  ·  كل مادة: { id, name, en, icon, blurb, notes: [] }
  var DATA = {
    subjects: [
      {
        id: 'accounting', name: 'محاسبة مالية (1)', en: 'Financial Accounting', icon: 'ledger',
        blurb: 'الدورة المحاسبية كاملة من القيد للقوائم.',
        notes: [
          { title: 'الفصول ١ – ٤', file: 'accounting-1-4.pdf', pages: 46,
            desc: 'شرح الفصول الأربعة الأولى كاملة، بالجداول وأسئلة متوقعة.' },
          { title: 'الفصول ٥ – ٧', file: 'accounting-5-7.pdf', pages: 29,
            desc: 'الأوراق التجارية، الشيكات، وأخطاء المحاسبة.' },
          { title: 'شرح دفتري — الدورة المحاسبية', file: 'accounting-cycle.pdf', pages: 24,
            desc: 'تمرينك محلول خطوة بخطوة، والشرح تحت كل صفحة من ورقك.' }
        ]
      },
      {
        id: 'economics', name: 'اقتصاد جزئي', en: 'Microeconomics', icon: 'chart',
        blurb: 'المنهج القديم والمرونة وسلوك المستهلك.',
        notes: [
          { title: 'الفصول ١ – ٤', file: 'economics-ch1-4.pdf', pages: 50,
            desc: 'المنهج القديم كامل: شرح بالمصري، رسوم وجداول، وسكاشن ١–٣ من غير حل.' },
          { title: 'المرونة المبسطة', file: 'economics-elasticity.pdf', pages: 16,
            desc: 'مرونة الطلب والعرض بشرح مبسط وأمثلة، مع أسئلة السكشن.' },
          { title: 'ملخص سلوك المستهلك', file: 'economics-consumer-behavior.pdf', pages: 4,
            desc: 'ملخص فيديو سلوك المستهلك في أربع صفحات.' }
        ]
      },
      {
        id: 'management', name: 'مبادئ الإدارة', en: 'Principles of Management', icon: 'people',
        blurb: 'الفكر الإداري والتنظيم — الفصول كاملة.',
        notes: [
          { title: 'مبادئ الإدارة — كاملة', file: 'management-full.pdf', pages: 46,
            desc: 'الفكر الإداري + التنظيم — الفصول كاملة، ٤٦ صفحة' }
        ]
      },
      {
        id: 'science', name: 'علم وتكنولوجيا', en: 'Science & Technology', icon: 'flask',
        blurb: '٤ موضوعات من محاضرات الترم.',
        notes: [
          { title: 'المذكرة المبسطة — ٤ موضوعات', file: 'science-technology.pdf', pages: 45,
            desc: 'النانو تكنولوجي، الهندسة الوراثية، الطاقة المتجددة، وإعادة التدوير وإدارة المخلفات — شرح بالمصري وجداول وقاموس مصطلحات.' }
        ]
      },
      {
        id: 'it', name: 'مقدمة في تكنولوجيا المعلومات', en: 'Intro to IT', icon: 'cpu',
        blurb: 'الفصول ٤–٩ كاملة ثنائية اللغة، وشيتات الأسئلة.',
        notes: [
          { title: 'IT كامل ثنائي اللغة — الفصول ٤ إلى ٩', file: 'it-full-ch4-9-bilingual.pdf', pages: 60,
            desc: 'الفصول ٤-٩ كاملة + مقدمة المادة — ثنائية اللغة.' },
          { title: 'سكاشن IT', file: 'it-sections.pdf', pages: 42,
            desc: 'شيتات الأسئلة — الفصول ٤، ٥، ٧ ومحاضرة ٨ (الأسئلة بدون حل والإجابات في الآخر).' }
        ]
      },
      {
        id: 'math2', name: 'رياضة (2)', en: 'Mathematics 2', icon: 'math',
        blurb: 'الاحتمالات، والدوال والتفاضل والتكامل.',
        notes: [
          { title: 'الاحتمالات', file: 'math2-probability.pdf', pages: 53,
            desc: '٨ وحدات: شرح بالمصري، كل الأمثلة محلولة خطوة بخطوة، قواعد وجداول ورسومات، قاموس مصطلحات، وأسئلة متوقعة بإجاباتها.' },
          { title: 'الدوال والتفاضل والتكامل', file: 'math2-functions-calculus.pdf', pages: 45,
            desc: '٣ أبواب: الدوال، التفاضل، والتكامل — شرح مبسط، أمثلة محلولة، تطبيقات تجارية، وأسئلة متوقعة.' }
        ]
      },
      {
        id: 'english', name: 'English', en: 'English — First Term', icon: 'globe',
        blurb: 'الفصول ١–٤ وأسابيع ٨–١٠، ثنائي اللغة.',
        notes: [
          { title: 'الترم الأول — الفصول ١–٤ وأسابيع ٨–١٠', file: 'english-first-term.pdf', pages: 88,
            desc: 'الفصول ١-٤ + أسابيع ٨-١٠ — ثنائي اللغة، قاموس وتمارين بإجاباتها.' }
        ]
      }
    ],
    tools: [
      {
        id: 'planner', name: 'أدوات المذاكرة', en: 'Study Tools', icon: 'grid',
        blurb: 'ورق جاهز للطباعة يمشي معاك على الخطة.',
        notes: [
          { title: 'جدول المذاكرة — صفحة يومين A4', file: 'study-planner-a4.pdf', pages: 1,
            desc: 'ورقة فاضية بتصميم هادي، يومين في الصفحة، تطبعها وتكتب بخط إيدك.' }
        ]
      }
    ],
    soon: [
      { id: 'research', name: 'أبحاث وسكاشن', en: 'Research & Sections', icon: 'search' }
    ]
  };

  var AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  function ar(n) { return String(n).replace(/\d/g, function (d) { return AR_DIGITS[+d]; }); }
  function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || ICONS.search) + '</svg>';
  }
  function pagesOf(list) { return (list || []).reduce(function (a, n) { return a + n.pages; }, 0); }
  function allSubjects() { return DATA.subjects.concat(DATA.tools); }
  function findSubject(id) {
    var all = allSubjects();
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }
  function isTool(s) { return s.id === 'planner'; }

  /* ---------- PDF links (folder build + single-file build) ---------- */
  var blobCache = {};
  function b64Bytes(b64) {
    var bin = atob(b64), len = bin.length, bytes = new Uint8Array(len);
    for (var i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }
  function isEmbedded(file) { return !!(window.EMBEDDED_PDFS && window.EMBEDDED_PDFS[file]); }
  function pdfUrl(file) {
    if (!isEmbedded(file)) return Promise.resolve('pdfs/' + file);
    if (blobCache[file]) return blobCache[file];
    var bytes = b64Bytes(window.EMBEDDED_PDFS[file]);
    var make = Promise.resolve(bytes);
    if (window.EMBEDDED_PDFS_GZIP) {
      if (!('DecompressionStream' in window)) return Promise.reject(new Error('no DecompressionStream'));
      make = new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')))
        .arrayBuffer().then(function (buf) { return new Uint8Array(buf); });
    }
    blobCache[file] = make.then(function (data) {
      return URL.createObjectURL(new Blob([data], { type: 'application/pdf' }));
    });
    return blobCache[file];
  }
  function openNote(file) {
    if (!isEmbedded(file)) { window.open('pdfs/' + file, '_blank'); return; }
    var win = window.open('', '_blank');
    pdfUrl(file).then(function (url) {
      if (win && !win.closed) win.location.href = url;
      else { var again = window.open(url, '_blank'); if (!again) window.location.href = url; }
    }).catch(function () {
      if (win && !win.closed) win.close();
      window.open('pdfs/' + file, '_blank');
    });
  }
  function downloadNote(file) {
    function go(url) {
      var a = document.createElement('a');
      a.href = url; a.download = file; a.rel = 'noopener';
      document.body.appendChild(a); a.click(); a.remove();
    }
    pdfUrl(file).then(go).catch(function () { go('pdfs/' + file); });
  }

  /* ---------- small pieces ---------- */
  var WAVES = { plan: '#0e0d15', subjects: '#0a0911', tools: '#141220', footer: '#050508' };
  function wave(fill) {
    return '<div class="wave" aria-hidden="true"><svg viewBox="0 0 1440 120" preserveAspectRatio="none">' +
      '<path d="M0,74 C230,118 430,18 720,44 C1010,70 1220,122 1440,62 L1440,120 L0,120 Z" fill="' + fill + '"/></svg></div>';
  }
  function hasNotes(s) { return !!(s.notes && s.notes.length); }

  function cardHTML(s, i) {
    var ready = hasNotes(s);
    var meta = ready
      ? '<b>' + ar(s.notes.length) + '</b> ' + (s.notes.length === 1 ? 'مذكرة' : 'مذكرات') + ' · ' + ar(pagesOf(s.notes)) + ' صفحة'
      : '<span class="card-en">' + (s.en || '') + '</span>';
    var badge = ready ? '<span class="badge badge--ready">متاح</span>' : '<span class="badge badge--soon">قيد الإعداد</span>';
    var cta = ready
      ? '<span class="card-open"><span>افتح المادة</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m11 18-6-6 6-6"/></svg></span>'
      : '<span class="card-open"><span>المذكرات هتتضاف قريب</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 2"/></svg></span>';
    var tag = ready ? 'a' : 'div';
    var attrs = ready ? ' href="#/subject/' + s.id + '"' : '';
    return '<div class="card-wrap" style="--i:' + i + '">' +
      '<' + tag + ' class="card' + (ready ? '' : ' is-soon') + '" data-id="' + s.id + '" data-state="' + (ready ? 'ready' : 'soon') + '" data-name="' + s.name + ' ' + (s.en || '') + '"' + attrs + '>' +
        '<div class="card-head"><span class="card-icon">' + icon(s.icon) + '</span>' + badge + '</div>' +
        '<div class="card-body"><h3 class="card-title">' + s.name + '</h3>' +
          '<p class="card-meta">' + meta + '</p>' +
          (s.blurb ? '<p class="card-note">' + s.blurb + '</p>' : '') +
        '</div>' +
        '<div class="card-actions">' + cta + '</div>' +
      '</' + tag + '></div>';
  }

  function statsHTML() {
    var all = allSubjects();
    var ready = all.filter(hasNotes).length;
    var notes = all.reduce(function (a, s) { return a + (s.notes ? s.notes.length : 0); }, 0);
    var pages = all.reduce(function (a, s) { return a + pagesOf(s.notes); }, 0);
    return '<div class="stats" id="stats">' +
      '<div class="stat"><span class="stat-num" data-stat="subjects" data-count="' + ready + '">٠</span><span class="stat-lbl">مواد جاهزة</span></div>' +
      '<span class="stat-sep" aria-hidden="true"></span>' +
      '<div class="stat"><span class="stat-num" data-stat="notes" data-count="' + notes + '">٠</span><span class="stat-lbl">مذكرات</span></div>' +
      '<span class="stat-sep" aria-hidden="true"></span>' +
      '<div class="stat"><span class="stat-num" data-stat="pages" data-count="' + pages + '">٠</span><span class="stat-lbl">صفحة</span></div>' +
    '</div>';
  }

  /* ---------- views ---------- */
  function heroHTML() {
    return '<section class="hero">' +
      '<div class="wrap hero-grid">' +
        '<div class="hero-copy">' +
          '<p class="eyebrow reveal" style="--i:0">الترم الأول · ٢٠٢٦ / ٢٠٢٧</p>' +
          '<h1 class="hero-title reveal" style="--i:1">كل مذكرات الترم<br><span class="grad">في مكان واحد</span></h1>' +
          '<p class="hero-sub reveal" style="--i:2">كل مذكرة من مذكرات المواد جاهزة بصيغة PDF. افتح أي مذكرة في تاب جديد، أو نزّلها على الموبايل عشان تذاكرها من غير نت.</p>' +
          '<div class="reveal" style="--i:3">' + statsHTML() + '</div>' +
          '<div class="hero-actions reveal" style="--i:4">' +
            '<a class="btn btn--gold" href="#/" data-scroll="subjects"><span>اتفرّج على المواد</span>' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m11 18-6-6 6-6"/></svg></a>' +
            '<a class="btn btn--ghost" href="#/" data-scroll="plan">خطة المذاكرة قبل الامتحانات</a>' +
          '</div>' +
        '</div>' +
        '<div class="hero-art" id="heroArt" aria-hidden="true">' +
          '<div class="stage">' +
            '<div class="ring ring--a"></div><div class="ring ring--b"></div>' +
            '<div class="sheet sheet--back"><span class="sheet-edge"></span></div>' +
            '<div class="sheet sheet--mid"><span class="sheet-edge"></span></div>' +
            '<div class="sheet sheet--front"><span class="sheet-edge"></span>' +
              '<div class="sheet-head"><span class="sheet-badge">PDF</span><span class="sheet-dots"><i></i><i></i><i></i></span></div>' +
              '<div class="sheet-title"></div><div class="sheet-line w90"></div><div class="sheet-line w75"></div>' +
              '<div class="sheet-line w80"></div><div class="sheet-line w55"></div>' +
              '<div class="sheet-table"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>' +
              '<div class="sheet-line w60"></div>' +
            '</div>' +
            '<div class="chip3d chip3d--a">محاسبة مالية</div>' +
            '<div class="chip3d chip3d--b">اقتصاد جزئي</div>' +
            '<div class="chip3d chip3d--c">١٢ مذكرة</div>' +
          '</div>' +
        '</div>' +
      '</div>' + wave(WAVES.plan) +
    '</section>';
  }

  function planHTML() {
    return '<section class="band band--plan" id="plan">' +
      '<div class="wrap">' +
        '<div class="section-head reveal"><div>' +
          '<span class="kicker">خطة المذاكرة</span>' +
          '<h2 class="section-title">الخطة قبل الامتحانات</h2>' +
          '<p class="section-sub">المحاضرات بتخلص ٣١ ديسمبر، والامتحانات ٢ يناير – ٢١ يناير.</p>' +
        '</div></div>' +
        '<div class="plan-card reveal">' +
          '<div class="plan-grid">' +
            '<div class="plan-item"><span class="plan-label">آخر يوم محاضرات</span><strong class="plan-value">٣١ ديسمبر ٢٠٢٦</strong></div>' +
            '<div class="plan-track" aria-hidden="true"><span class="plan-fill"></span></div>' +
            '<div class="plan-item plan-item--end"><span class="plan-label">الامتحانات النهائية</span><strong class="plan-value">٢ يناير – ٢١ يناير ٢٠٢٧</strong></div>' +
          '</div>' +
          '<p class="plan-note">خد مذكرة واحدة كل يوم وراجع أسئلتها المتوقعة، وسيب يوم أخير لكل مادة تراجع فيها من غير ما تفتح حاجة جديدة.</p>' +
        '</div>' +
      '</div>' + wave(WAVES.subjects) +
    '</section>';
  }

  function subjectsHTML() {
    var i = 0, html = '';
    DATA.subjects.forEach(function (s) { html += cardHTML(s, i++); });
    DATA.soon.forEach(function (s) { html += cardHTML(s, i++); });
    return '<section class="band band--subjects" id="subjects">' +
      '<div class="wrap">' +
        '<div class="section-head">' +
          '<div><span class="kicker">المكتبة</span>' +
            '<h2 class="section-title reveal">المواد</h2>' +
            '<p class="section-sub reveal">اضغط على أي مادة تشوف مذكراتها كلها في صفحة لوحدها.</p></div>' +
          '<div class="toolbar reveal">' +
            '<label class="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg>' +
              '<input id="search" type="search" placeholder="دوّر على مادة…" autocomplete="off" aria-label="بحث في المواد"></label>' +
            '<div class="filters" role="group" aria-label="فلترة المواد">' +
              '<button class="filter is-active" data-filter="all" type="button">الكل</button>' +
              '<button class="filter" data-filter="ready" type="button">متاح</button>' +
              '<button class="filter" data-filter="soon" type="button">قيد الإعداد</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="grid" id="grid">' + html + '</div>' +
        '<p class="empty" id="empty" hidden>مفيش مادة بالاسم ده. جرّب كلمة تانية.</p>' +
      '</div>' + wave(WAVES.tools) +
    '</section>';
  }

  function toolsHTML() {
    var t = DATA.tools[0];
    return '<section class="band band--tools" id="tools">' +
      '<div class="wrap">' +
        '<div class="section-head"><div>' +
          '<span class="kicker">أدوات المذاكرة</span>' +
          '<h2 class="section-title reveal">ورق يطبع ويمشي معاك</h2>' +
          '<p class="section-sub reveal">صفحة يومين A4 جاهزة للطباعة، تكتب فيها اللي خلصته كل يوم.</p>' +
        '</div></div>' +
        '<a class="tools-card reveal" href="#/subject/' + t.id + '">' +
          '<span class="card-icon">' + icon(t.icon) + '</span>' +
          '<span class="tools-body"><h3 class="card-title">جدول المذاكرة</h3>' +
            '<p class="card-meta"><b>' + ar(t.notes[0].pages) + '</b> صفحة · يومين في الصفحة · A4</p>' +
            '<p class="card-note">' + t.notes[0].desc + '</p></span>' +
          '<span class="tools-art" aria-hidden="true"><span class="ta-sheet"><i></i><i></i><i></i><i></i></span></span>' +
          '<span class="tools-actions"><span class="btn btn--gold btn--sm">افتح الأداة' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m11 18-6-6 6-6"/></svg></span></span>' +
        '</a>' +
      '</div>' + wave(WAVES.footer) +
    '</section>';
  }

  function homeHTML() {
    return '<div class="view">' + heroHTML() + planHTML() + subjectsHTML() + toolsHTML() + '</div>';
  }

  var SVG_OPEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 5h5v5"/><path d="M19 5 11 13"/><path d="M18 14v4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h4"/></svg>';
  var SVG_DL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"/><path d="m7.5 10.5 4.5 4.5 4.5-4.5"/><path d="M5 19h14"/></svg>';

  function noteCardHTML(n, i) {
    return '<article class="note-card reveal" style="--i:' + i + '">' +
      '<span class="note-num">' + ar(i + 1) + '</span>' +
      '<div class="note-body"><h3>' + n.title + '</h3>' +
        '<p>' + n.desc + '</p>' +
        '<div class="note-chips"><span class="chip chip--gold">PDF</span><span class="chip">' + ar(n.pages) + ' صفحة</span></div>' +
      '</div>' +
      '<div class="note-actions">' +
        '<button class="nbtn nbtn--gold" type="button" data-open="' + n.file + '">فتح في تاب جديد' + SVG_OPEN + '</button>' +
        '<button class="nbtn" type="button" data-dl="' + n.file + '">تحميل الـ PDF' + SVG_DL + '</button>' +
      '</div>' +
    '</article>';
  }

  function subjectHTML(id) {
    var s = findSubject(id);
    if (!s) {
      return '<div class="view"><section class="subject-hero"><div class="wrap">' +
        '<div class="crumbs"><a href="#/">المواد</a><span class="sep">/</span><span>مش موجودة</span></div>' +
        '<h1 class="subject-title">الصفحة مش موجودة</h1>' +
        '<p class="subject-sub">المادة اللي بتدور عليها مش في المكتبة. ارجع للمواد وشوف المتاح.</p>' +
        '<div class="hero-actions"><a class="btn btn--gold" href="#/">رجوع للمواد</a></div>' +
        '</div></section></div>';
    }
    var notes = s.notes || [];
    var all = allSubjects();
    var idx = all.indexOf(s);
    var prev = idx > 0 ? all[idx - 1] : null;
    var next = idx > -1 && idx < all.length - 1 ? all[idx + 1] : null;

    var notesHtml = notes.length
      ? '<div class="notes-list">' + notes.map(noteCardHTML).join('') + '</div>'
      : '<div class="soon-panel reveal"><h3>المذكرات لسه بتتجمّع</h3><p>المادة دي ملهاش مذكرات في المكتبة لحد الآن. أول ما تنزل هتلاقيها هنا على طول.</p></div>';

    var navHtml = '<div class="page-nav reveal">' +
      (prev ? '<a class="pnav" href="#/subject/' + prev.id + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg><span><small>المادة اللي قبلها</small>' + prev.name + '</span></a>' : '<span></span>') +
      '<a class="pnav" href="#/">كل المواد</a>' +
      (next ? '<a class="pnav" href="#/subject/' + next.id + '"><span><small>المادة اللي بعدها</small>' + next.name + '</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m11 18-6-6 6-6"/></svg></a>' : '<span></span>') +
    '</div>';

    return '<div class="view">' +
      '<section class="subject-hero"><div class="wrap">' +
        '<div class="crumbs"><a href="#/">المواد</a><span class="sep">/</span><span>' + s.name + '</span></div>' +
        '<div class="subject-head">' +
          '<span class="subject-icon">' + icon(s.icon) + '</span>' +
          '<div><h1 class="subject-title reveal">' + s.name + '</h1>' +
            '<div class="subject-meta reveal" style="--i:1">' +
              (notes.length ? '<span class="meta-chip meta-chip--gold">' + ar(notes.length) + ' ' + (notes.length === 1 ? 'مذكرة' : 'مذكرات') + '</span><span class="meta-chip">' + ar(pagesOf(notes)) + ' صفحة</span>' : '<span class="meta-chip">قيد الإعداد</span>') +
              '<span class="meta-chip">' + (s.en || '') + '</span>' +
            '</div>' +
            (s.blurb ? '<p class="subject-sub reveal" style="--i:2">' + s.blurb + '</p>' : '') +
          '</div>' +
        '</div>' +
      '</div>' + wave('#0b0a12') + '</section>' +
      '<section class="notes-band"><div class="wrap wrap--narrow">' + notesHtml + navHtml + '</div></section>' +
    '</div>';
  }

  /* ---------- router ---------- */
  var app = document.getElementById('app');
  var pendingScroll = null;
  var currentRoute = null;

  function parseRoute() {
    var h = (location.hash || '').replace(/^#/, '');
    if (!h || h === '/' || h === '') return { name: 'home' };
    var m = /^\/subject\/([A-Za-z0-9_-]+)$/.exec(h);
    if (m) return { name: 'subject', id: m[1] };
    return { name: 'home' };
  }

  function setNav(route) {
    document.querySelectorAll('.nav a').forEach(function (a) {
      var key = a.getAttribute('data-nav');
      var on = (route.name === 'home' && key === 'home') || (route.name === 'subject' && route.id === 'planner' && key === 'planner');
      a.classList.toggle('is-active', !!on);
    });
  }

  function render() {
    var route = parseRoute();
    currentRoute = route;
    app.innerHTML = route.name === 'subject' ? subjectHTML(route.id) : homeHTML();

    var s = route.name === 'subject' ? findSubject(route.id) : null;
    document.title = s ? (s.name + ' — مكتبة المذاكرة') : 'مكتبة المذاكرة — الترم الأول ٢٠٢٦ / ٢٠٢٧';
    setNav(route);

    window.scrollTo(0, 0);
    setupReveal();
    setupTilt();
    if (route.name === 'home') { setupCounters(); setupParallax(); }
    setupFilter();

    if (pendingScroll) {
      var target = document.getElementById(pendingScroll);
      pendingScroll = null;
      if (target) setTimeout(function () { target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 120);
    }
  }

  window.addEventListener('hashchange', render);

  /* ---------- interactions ---------- */
  document.addEventListener('click', function (e) {
    var scrollLink = e.target.closest('[data-scroll]');
    if (scrollLink) {
      e.preventDefault();
      var target = scrollLink.getAttribute('data-scroll');
      if (currentRoute && currentRoute.name === 'home' && document.getElementById(target)) {
        document.getElementById(target).scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        pendingScroll = target;
        location.hash = '#/';
      }
      return;
    }
    var openBtn = e.target.closest('[data-open]');
    if (openBtn) { openNote(openBtn.getAttribute('data-open')); return; }
    var dlBtn = e.target.closest('[data-dl]');
    if (dlBtn) { downloadNote(dlBtn.getAttribute('data-dl')); return; }
  });

  /* ---------- reveal ---------- */
  var revealObserver = null;
  function setupReveal() {
    if (revealObserver) revealObserver.disconnect();
    var items = document.querySelectorAll('.reveal, .card-wrap');
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); revealObserver.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.1 });
    items.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- counters ---------- */
  function setupCounters() {
    var statsEl = document.getElementById('stats');
    if (!statsEl) return;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function run() {
      document.querySelectorAll('.stat-num').forEach(function (node) {
        var target = +node.getAttribute('data-count');
        if (reduce) { node.textContent = ar(target); return; }
        var start = null, dur = 1500;
        function step(t) {
          if (!start) start = t;
          var p = Math.min((t - start) / dur, 1);
          node.textContent = ar(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { run(); io.disconnect(); } });
      }, { threshold: 0.35 });
      io.observe(statsEl);
    } else run();
  }

  /* ---------- 3D tilt ---------- */
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function setupTilt() {
    if (reduceMotion) return;
    document.querySelectorAll('.card:not(.is-soon), .tools-card').forEach(function (card) {
      var raf = null;
      function reset() { if (raf) cancelAnimationFrame(raf); card.style.transform = ''; }
      card.addEventListener('pointermove', function (e) {
        var touch = e.pointerType === 'touch';
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        var maxY = touch ? 5 : 12, maxX = touch ? 4 : 10, lift = touch ? -2 : -8;
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(function () {
          card.style.transform = 'rotateY(' + ((px - 0.5) * -maxY).toFixed(2) + 'deg) rotateX(' + ((py - 0.5) * maxX).toFixed(2) + 'deg) translateY(' + lift + 'px)';
          card.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
          card.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
        });
      });
      card.addEventListener('pointerleave', reset);
      card.addEventListener('pointerup', reset);
      card.addEventListener('pointercancel', reset);
    });
  }

  /* ---------- hero parallax ---------- */
  function setupParallax() {
    var art = document.getElementById('heroArt');
    var hero = document.querySelector('.hero');
    if (!art || !hero || reduceMotion) return;
    var tx = 0, ty = 0, cx = 0, cy = 0, running = false;
    function loop() {
      cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06;
      art.style.setProperty('--mx', cx.toFixed(3));
      art.style.setProperty('--my', cy.toFixed(3));
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) requestAnimationFrame(loop);
      else running = false;
    }
    function kick() { if (!running) { running = true; requestAnimationFrame(loop); } }
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      hero.addEventListener('pointermove', function (e) {
        var r = hero.getBoundingClientRect();
        tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
        kick();
      });
      hero.addEventListener('pointerleave', function () { tx = 0; ty = 0; kick(); });
    }
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        art.style.setProperty('--sy', Math.max(-1, Math.min(1.4, (window.scrollY || 0) / 700)).toFixed(3));
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- search + filter (home) ---------- */
  function setupFilter() {
    var search = document.getElementById('search');
    if (!search) return;
    var filters = document.querySelectorAll('.filter');
    var empty = document.getElementById('empty');
    var state = 'all', query = '';
    function apply() {
      var cards = document.querySelectorAll('.card');
      var shown = 0, q = query.trim().toLowerCase();
      cards.forEach(function (card) {
        var name = (card.getAttribute('data-name') || '').toLowerCase();
        var st = card.getAttribute('data-state');
        var show = (!q || name.indexOf(q) !== -1) && (state === 'all' || st === state);
        card.parentElement.classList.toggle('is-hidden', !show);
        if (show) shown++;
      });
      empty.hidden = shown > 0;
    }
    search.addEventListener('input', function () { query = search.value; apply(); });
    filters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filters.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        state = btn.getAttribute('data-filter');
        apply();
      });
    });
    apply();
  }

  /* ---------- boot ---------- */
  if (!location.hash) history.replaceState(null, '', '#/');
  render();
})();
