/* Portfolio additions v2: architectural blueprint identity, better Arabic
   font, CV-grounded experience bullets, opening sound with mute, SCE
   certificate zoom, expanded About, extra services, per-project roles.
   Works alongside the compiled bundle: injects DOM/CSS and keeps it in
   sync on re-renders and language toggles. */
(function () {
  'use strict';

  /* ---------- fonts ---------- */
  function addFont(href) {
    if (document.querySelector('link[href="' + href + '"]')) return;
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = href;
    document.head.appendChild(l);
  }
  var pre1 = document.createElement('link'); pre1.rel = 'preconnect'; pre1.href = 'https://fonts.googleapis.com'; document.head.appendChild(pre1);
  var pre2 = document.createElement('link'); pre2.rel = 'preconnect'; pre2.href = 'https://fonts.gstatic.com'; pre2.crossOrigin = 'anonymous'; document.head.appendChild(pre2);
  addFont('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap');
  addFont('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap');

  /* ---------- identity CSS ---------- */
  var st = document.createElement('style');
  st.textContent = [
    /* palette: deep blueprint */
    '.pf-root{--pf-bg:#0a1424;--pf-panel:#0f1d33;--pf-line:#22344f;--pf-gold:#C9A96E;--pf-gold2:#e8d3a5;--pf-text:#ece9df;--pf-muted:#93a3bd}',

    /* blueprint grid backdrop */
    '.pf-root{background-color:#0a1424;background-image:' +
      'linear-gradient(rgba(112,150,205,.055) 1px,transparent 1px),' +
      'linear-gradient(90deg,rgba(112,150,205,.055) 1px,transparent 1px),' +
      'linear-gradient(rgba(112,150,205,.028) 1px,transparent 1px),' +
      'linear-gradient(90deg,rgba(112,150,205,.028) 1px,transparent 1px);' +
      'background-size:140px 140px,140px 140px,28px 28px,28px 28px}',

    /* drawing-sheet frame with corner registration marks */
    '.pf-frame-x{position:fixed;inset:10px;border:1px solid rgba(201,169,110,.28);pointer-events:none;z-index:60}',
    '.pf-frame-x i{position:absolute;width:14px;height:14px}',
    '.pf-frame-x i:before,.pf-frame-x i:after{content:"";position:absolute;background:rgba(201,169,110,.7)}',
    '.pf-frame-x i:before{left:6px;top:0;width:2px;height:14px}',
    '.pf-frame-x i:after{left:0;top:6px;width:14px;height:2px}',
    '.pf-frame-x i:nth-child(1){left:-8px;top:-8px}.pf-frame-x i:nth-child(2){right:-8px;top:-8px}',
    '.pf-frame-x i:nth-child(3){left:-8px;bottom:-8px}.pf-frame-x i:nth-child(4){right:-8px;bottom:-8px}',
    '@media(max-width:640px){.pf-frame-x{inset:6px}}',

    /* typography */
    '.pf-root h1,.pf-root h2,.pf-root h3,.pf-root .pf-hero-title,.pf-root .pf-brand-name,.pf-root .pf-stat b{font-family:"Space Grotesk","Montserrat",sans-serif;letter-spacing:.01em}',
    '.pf-root .pf-eyebrow{font-family:"Space Grotesk","Montserrat",sans-serif;letter-spacing:.32em;text-transform:uppercase}',
    '.pf-root[dir="rtl"],.pf-root[dir="rtl"] h1,.pf-root[dir="rtl"] h2,.pf-root[dir="rtl"] h3,.pf-root[dir="rtl"] h4,' +
    '.pf-root[dir="rtl"] p,.pf-root[dir="rtl"] li,.pf-root[dir="rtl"] a,.pf-root[dir="rtl"] button,' +
    '.pf-root[dir="rtl"] span,.pf-root[dir="rtl"] .pf-hero-title,.pf-root[dir="rtl"] .pf-eyebrow{font-family:"IBM Plex Sans Arabic","Cairo",sans-serif !important;letter-spacing:0 !important}',

    /* section heads: elevation marker + dimension rule */
    '.pf-sec-head{position:relative;padding-top:6px}',
    '.pf-mark{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border:1px solid var(--pf-gold);border-radius:50%;color:var(--pf-gold);font-family:"Space Grotesk",monospace;font-size:11px;font-weight:600;letter-spacing:.05em;margin-bottom:10px;position:relative;background:rgba(201,169,110,.06)}',
    '.pf-mark:before{content:"";position:absolute;left:50%;top:-5px;width:1px;height:5px;background:var(--pf-gold)}',
    '.pf-mark:after{content:"";position:absolute;left:50%;bottom:-5px;width:1px;height:5px;background:var(--pf-gold)}',
    '.pf-rule{position:relative;height:1px !important;background:linear-gradient(90deg,var(--pf-gold),rgba(201,169,110,.15)) !important}',
    '.pf-rule:before,.pf-rule:after{content:"";position:absolute;top:-4px;width:1px;height:9px;background:var(--pf-gold)}',
    '.pf-rule:before{left:0}.pf-rule:after{right:0}',
    '.pf-dim{position:absolute;left:50%;transform:translateX(-50%);top:-8px;white-space:nowrap;font-family:"Space Grotesk",monospace;font-size:9px;letter-spacing:.18em;color:var(--pf-muted);background:var(--pf-bg);padding:0 8px}',

    /* project cards: drawing sheets */
    '.pf-pcard{border:1px solid var(--pf-line) !important;position:relative;overflow:hidden}',
    '.pf-pcard:after{content:"";position:absolute;right:0;bottom:0;width:44px;height:44px;pointer-events:none;' +
      'background:repeating-linear-gradient(45deg,rgba(201,169,110,.14) 0 1px,transparent 1px 6px)}',
    '.pf-sheet{position:absolute;top:8px;left:8px;z-index:3;font-family:"Space Grotesk",monospace;font-size:10px;font-weight:600;letter-spacing:.12em;color:var(--pf-gold);background:rgba(10,20,36,.82);border:1px solid rgba(201,169,110,.45);padding:2px 7px}',
    
    /* service cards: crosshair + technical border */
    '.pf-scard{border:1px solid var(--pf-line) !important;position:relative}',
    '.pf-scard:before{content:"+";position:absolute;top:8px;right:12px;color:rgba(201,169,110,.5);font-family:"Space Grotesk",monospace;font-size:14px;font-weight:400}',
    '.pf-root[dir="rtl"] .pf-scard:before{right:auto;left:12px}',
    '.pf-num{font-family:"Space Grotesk",monospace !important}',

    /* chips, buttons, certs */
    '.pf-chip{border:1px solid var(--pf-line) !important;border-radius:2px !important}',
    '.pf-btn{border-radius:0 !important;letter-spacing:.14em;text-transform:uppercase;font-family:"Space Grotesk","Montserrat",sans-serif !important;font-size:11px !important}',
    '.pf-root[dir="rtl"] .pf-btn{font-family:"IBM Plex Sans Arabic",sans-serif !important;letter-spacing:0 !important;text-transform:none}',
    '.pf-cert,.pf-ccard{border:1px solid var(--pf-line) !important}',
    '.pf-cert-primary{border:1px solid rgba(201,169,110,.5) !important;box-shadow:0 0 0 1px rgba(201,169,110,.12)}',

    /* hero */
    '.pf-hero-title{letter-spacing:.06em}',
    '.pf-frame{border:1px solid rgba(201,169,110,.4) !important;outline:1px solid rgba(201,169,110,.14);outline-offset:6px}',

    /* injected content */
    '.pf-sce{cursor:zoom-in;transition:.3s}.pf-sce:hover{border-color:var(--pf-gold)}',
    '.pf-prole{margin-top:8px !important;font-size:12px !important}.pf-prole b{color:var(--pf-gold);font-weight:600}',

    /* sound button */
    '.pf-snd{position:fixed;bottom:20px;left:20px;z-index:9990;width:44px;height:44px;border-radius:50%;border:1px solid #C9A96E !important;background:rgba(10,20,36,.92) !important;color:#C9A96E !important;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:.25s;padding:0 !important}',
    '.pf-snd:hover{background:rgba(201,169,110,.18) !important}',
    '.pf-snd svg{width:20px;height:20px;fill:none !important;stroke:#C9A96E !important;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;display:block}',
    '.pf-snd .pf-snd-off{display:none}.pf-snd.pf-muted .pf-snd-off{display:inline}.pf-snd.pf-muted .pf-snd-on{display:none}'
  ].join('\n');
  document.head.appendChild(st);

  /* ---------- sheet frame corners ---------- */
  if (!document.querySelector('.pf-frame-x')) {
    var fx = document.createElement('div');
    fx.className = 'pf-frame-x';
    fx.innerHTML = '<i></i><i></i><i></i><i></i>';
    document.body.appendChild(fx);
  }

  /* ---------- opening sound with mute ---------- */
  var SOUND_SRC = 'data:audio/mpeg;base64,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qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqTEFNRTMuMTAwqqqqqv/7EMTWA8AAAaQAAAAgAAA0gAAABKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//sQxNYDwAABpAAAACAAADSAAAAEqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+xDE1gPAAAGkAAAAIAAANIAAAASqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7EMTWA8AAAaQAAAAgAAA0gAAABKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//sQxNYDwAABpAAAACAAADSAAAAEqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+xDE1gPAAAGkAAAAIAAANIAAAASqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqg==';
  var sndBtn = document.createElement('button');
  sndBtn.type = 'button';
  sndBtn.className = 'pf-snd';
  sndBtn.title = 'Sound on/off';
  sndBtn.setAttribute('aria-label', 'Toggle sound');
  sndBtn.innerHTML =
    '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path class="pf-snd-on" d="M16 9c1.2 1.5 1.2 4.5 0 6"/><path class="pf-snd-on" d="M18.5 7c2 2.5 2 7.5 0 10"/><path class="pf-snd-off" d="M16 9l6 6M22 9l-6 6"/></svg>';
  document.body.appendChild(sndBtn);

  var audio = null, played = false;
  var muted = false;
  try { muted = localStorage.getItem('pf-sound') === 'off'; } catch (e) {}
  function paintSnd() { sndBtn.classList.toggle('pf-muted', muted); }
  paintSnd();

  function playIntro() {
    if (played || muted) return;
    played = true;
    try {
      audio = new Audio(SOUND_SRC);
      window.__pfAudio = audio;
      audio.volume = 0.6;
      var p = audio.play();
      if (p && p.catch) p.catch(function () { played = false; });
    } catch (e) { played = false; }
  }
  /* autoplay attempt, else first gesture */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', playIntro);
  } else {
    playIntro();
  }
  document.addEventListener('pointerdown', playIntro, { once: false });
  document.addEventListener('keydown', playIntro, { once: false });

  sndBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    muted = !muted;
    try { localStorage.setItem('pf-sound', muted ? 'off' : 'on'); } catch (err) {}
    if (muted && audio) { try { audio.pause(); audio.currentTime = 0; } catch (err) {} }
    paintSnd();
  });

  /* ---------- SCE certificate zoom ---------- */
  document.addEventListener('click', function (e) {
    var img = e.target && e.target.closest ? e.target.closest('.pf-sce') : null;
    if (img) {
      e.preventDefault();
      e.stopPropagation();
      window.open(img.src, '_blank', 'noopener');
    }
  }, true);

  function boostAr() {
    var root = document.querySelector('.pf-root');
    if (!root) return;
    var rtl = root.getAttribute('dir') === 'rtl';
    Array.prototype.forEach.call(root.querySelectorAll('p, li'), function (el) {
      if (rtl) {
        var cs = getComputedStyle(el);
        var m = cs.color.match(/[\d.]+/g);
        if (m) {
          var r = +m[0], g = +m[1], b = +m[2];
          var lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
          if (b >= r && lum < 200 && !el.getAttribute('data-pf-boost')) {
            el.setAttribute('data-pf-boost', '1');
            el.style.color = '#eae6da';
          }
        }
        if (!el.getAttribute('data-pf-w')) { el.setAttribute('data-pf-w', '1'); el.style.fontWeight = '500'; }
      } else {
        if (el.getAttribute('data-pf-boost')) { el.style.color = ''; el.removeAttribute('data-pf-boost'); }
        if (el.getAttribute('data-pf-w')) { el.style.fontWeight = ''; el.removeAttribute('data-pf-w'); }
      }
    });
  }

  function isAr() {
    var r = document.querySelector('.pf-root');
    return !!(r && r.getAttribute('dir') === 'rtl');
  }

  /* ---------- content ---------- */
  var ABOUT = [
    {
      en: 'Promoted from Architect to Senior Architect within two years, I moved from project design and site supervision to full ownership of the architectural package — from shop drawings and consultant material approvals to handing over completed residential units to their owners under National Housing Company (NHC) requirements.',
      ar: 'ترقّيت من مهندس معماري إلى مهندس معماري أول خلال عامين، منتقلًا من التصميم والإشراف على الموقع إلى المسؤولية الكاملة عن الحزمة المعمارية — من الرسومات التنفيذية واعتمادات المواد من الاستشاري حتى تسليم الوحدات السكنية المكتملة لملّاكها وفق متطلبات الشركة الوطنية للإسكان.'
    },
    {
      en: 'Earlier in Egypt, I designed 10 residential and commercial units in Madinaty and the exterior elevations of a pharmaceutical factory in Badr City, and delivered interior and exterior design for more than 15 private clients — work that built the cost-estimation and material-selection discipline behind my documented savings today.',
      ar: 'وفي وقت سابق بمصر صممت ١٠ وحدات سكنية وتجارية في مدينتي وواجهات مصنع أدوية في مدينة بدر، ونفذت تصميمًا داخليًا وخارجيًا لأكثر من ١٥ عميلًا خاصًا — خبرات بنت انضباط تقدير التكاليف واختيار المواد الذي يقف وراء الوفورات الموثقة اليوم.'
    }
  ];

  var SERVICES = [
    {
      k: 'vendor', donorEn: 'Cost Estimation & BOQ', donorAr: 'تقدير التكاليف وحصر الكميات',
      titleEn: 'Vendor Negotiation & Material Approvals', titleAr: 'التفاوض مع الموردين واعتماد المواد',
      descEn: 'Negotiating with vendors and securing consultant material approvals to protect budget, specifications, and schedule.',
      descAr: 'التفاوض مع الموردين واستخراج اعتمادات المواد من الاستشاري لحماية الميزانية والمواصفات والجدول الزمني.'
    },
    {
      k: 'handover', donorEn: 'Project Management', donorAr: 'إدارة المشاريع',
      titleEn: 'Handover & Owner Acceptance', titleAr: 'التسليم واستلام الملّاك',
      descEn: 'Managing residential unit handovers to owners and securing NHC sign-off and final acceptance.',
      descAr: 'إدارة تسليم الوحدات السكنية للملّاك واستيفاء اعتماد الشركة الوطنية للإسكان والاستلام النهائي.'
    },
    {
      k: 'finishing', donorEn: 'Site Supervision', donorAr: 'الإشراف الميداني',
      titleEn: 'Finishing Works Supervision', titleAr: 'الإشراف على أعمال التشطيب',
      descEn: 'Supervising finishing phases with close attention to detail and client satisfaction.',
      descAr: 'الإشراف على مراحل التشطيب بعناية دقيقة بالتفاصيل وحرص على رضا العميل.'
    }
  ];

  var ROLES = [
    { tEn: 'FURSAN Residential Complex', tAr: 'مجمع الفرسان السكني',
      en: 'Sole owner of the Block 5 architectural package (34 villas, ~22M SAR) from shop drawings to handover; BOQ and cost control across the development; material approvals; coordination of 150–200 personnel; NHC-compliant delivery.',
      ar: 'المالك الوحيد للحزمة المعمارية للبلوك الخامس (٣٤ فيلا بنحو ٢٢ مليون ريال) من الرسومات التنفيذية حتى التسليم؛ حصر الكميات وضبط التكاليف على مستوى المشروع؛ اعتمادات المواد؛ تنسيق ١٥٠–٢٠٠ فرد؛ وتسليم وفق متطلبات الشركة الوطنية للإسكان.' },
    { tEn: 'Mockup Villa — Fursan Project', tAr: 'فيلا نموذجية — مشروع الفرسان',
      en: 'Independently designed, secured approvals, and executed all architectural works; delivered ahead of schedule to support early client sign-off.',
      ar: 'تصميم مستقل واستخراج الاعتمادات وتنفيذ جميع الأعمال المعمارية، مع التسليم قبل الموعد المخطط لدعم الاعتماد المبكر من العميل.' },
    { tEn: 'Director General Office — Arar', tAr: 'مكتب المدير العام — عرعر',
      en: 'Produced 3D visualizations and detailed drawings for the Public Prosecution Building, used in stakeholder presentations to secure design approval.',
      ar: 'إنتاج مرئيات ثلاثية الأبعاد ورسومات تفصيلية لمبنى النيابة العامة، استُخدمت في عروض أصحاب المصلحة لاعتماد التصميم.' },
    { tEn: 'Staff Wings Restoration — Riyadh', tAr: 'ترميم أجنحة الموظفين — الرياض',
      en: 'Project Manager for the SAR 4M restoration; coordinated 90–100 personnel and completed the full scope in two months instead of four.',
      ar: 'مدير مشروع الترميم بقيمة ٤ ملايين ريال؛ تنسيق ٩٠–١٠٠ فرد وإنجاز النطاق كاملًا في شهرين بدلًا من أربعة.' },
    { tEn: "Pharmaceutical Factory — Badr City", tAr: 'مصنع دوائي — مدينة بدر',
      en: 'Designed the exterior elevations and supervised execution under pharmaceutical-grade safety and material-handling protocols with zero compliance violations.',
      ar: 'تصميم الواجهات الخارجية والإشراف على التنفيذ وفق اشتراطات السلامة وتداول المواد للمصانع الدوائية وبدون أي مخالفات.' },
    { tEn: "Naqaa' Center — Mental Health", tAr: 'مركز نقاء للصحة النفسية',
      en: 'Designed 2D plans for an existing concrete building on an accelerated timeline.',
      ar: 'تصميم اللوحات ثنائية الأبعاد لمبنى خرساني قائم بجدول زمني مضغوط.' },
    { tEn: 'Shop Drawings for Tile Works', tAr: 'رسومات تنفيذية لأعمال البلاط',
      en: 'Prepared detailed shop drawings and secured consultant and developer material approvals, resolving specification conflicts before execution.',
      ar: 'إعداد رسومات تنفيذية تفصيلية واستخراج اعتمادات المواد من الاستشاري والمطوّر، وحل تعارضات المواصفات قبل التنفيذ.' }
  ];

  /* two more CV-grounded bullets per job (+1 for Freelance, all the CV supports) */
  var EXPADD = [
    { org: 'Al Aboud', items: [
      { en: 'Directed quantity surveying, BOQ preparation, and cost-control tracking across the development, ensuring compliance with NHC, consultant, and project quality requirements.',
        ar: 'إدارة أعمال حصر الكميات وإعداد جداول الكميات ومتابعة ضبط التكاليف على مستوى المشروع، مع الالتزام بمتطلبات الشركة الوطنية للإسكان والاستشاري ومعايير الجودة.' },
      { en: 'Generated approximately SAR 500K in project savings — SAR 300K through material and vendor optimization and SAR 200K through site execution efficiencies — while maintaining approved specifications.',
        ar: 'تحقيق وفر قدره نحو ٥٠٠ ألف ريال — ٣٠٠ ألف من تحسين المواد والموردين و٢٠٠ ألف من كفاءة التنفيذ بالموقع — مع الالتزام بالمواصفات المعتمدة.' }
    ]},
    { org: "Inshaa'", items: [
      { en: 'Designed the exterior elevations of a pharmaceutical factory in Badr City and supervised on-site execution under pharmaceutical-grade safety and material-handling protocols, with zero compliance violations.',
        ar: 'تصميم الواجهات الخارجية لمصنع أدوية في مدينة بدر والإشراف على التنفيذ الميداني وفق اشتراطات السلامة وتداول المواد للمنشآت الدوائية، بدون أي مخالفات.' },
      { en: 'Designed the architectural elevations of the Beit Alwatan project in New Damietta and secured the owner’s approval for construction.',
        ar: 'تصميم الواجهات المعمارية لمشروع «بيت الوطن» بدمياط الجديدة والحصول على اعتماد المالك للتنفيذ.' }
    ]},
    { org: 'Freelance', items: [
      { en: 'Served more than 15 private residential clients, carrying each project from concept through client approval.',
        ar: 'خدمة أكثر من ١٥ عميلًا خاصًا في المشاريع السكنية، من الفكرة حتى اعتماد العميل لكل مشروع.' }
    ]}
  ];

  function setText(node, txt) {
    if (node && node.textContent !== txt) node.textContent = txt;
  }

  function decorate() {
    /* section markers + drawing numbers */
    var heads = document.querySelectorAll('.pf-sec-head');
    Array.prototype.forEach.call(heads, function (h, i) {
      if (!h.querySelector('.pf-mark')) {
        var m = document.createElement('span');
        m.className = 'pf-mark';
        m.textContent = String(i + 1).padStart(2, '0');
        h.insertBefore(m, h.firstChild);
      }
      var rule = h.querySelector('.pf-rule');
      if (rule && !rule.querySelector('.pf-dim')) {
        var d = document.createElement('span');
        d.className = 'pf-dim';
        d.textContent = 'DWG ' + String(i + 1).padStart(2, '0') + ' / ' + String(heads.length).padStart(2, '0');
        rule.appendChild(d);
      }
    });
    /* project sheet numbers */
    var cards = document.querySelectorAll('.pf-pcard');
    Array.prototype.forEach.call(cards, function (c, i) {
      if (!c.querySelector('.pf-sheet')) {
        var s = document.createElement('span');
        s.className = 'pf-sheet';
        s.textContent = 'A-' + (101 + i);
        c.appendChild(s);
      }
    });
  }

  function apply(ar) {
    /* About paragraphs */
    var aboutCol = document.querySelector('.pf-about-grid > div');
    if (aboutCol) {
      var existing = aboutCol.querySelectorAll('.pf-add-p');
      ABOUT.forEach(function (pair, i) {
        var p = existing[i];
        if (!p) {
          p = document.createElement('p');
          p.className = 'pf-add-p';
          aboutCol.appendChild(p);
        }
        setText(p, ar ? pair.ar : pair.en);
      });
    }

    /* Experience bullets (match by stable item order, language-independent) */
    Array.prototype.forEach.call(document.querySelectorAll('.pf-exp-item'), function (item, idx) {
      var ul = item.querySelector('ul');
      var grp = EXPADD[idx];
      if (!ul || !grp) return;
      grp.items.forEach(function (b, i) {
        var li = ul.querySelector('.pf-add-li[data-i="' + i + '"]');
        if (!li) {
          li = document.createElement('li');
          li.className = 'pf-add-li';
          li.setAttribute('data-i', i);
        }
        setText(li, ar ? b.ar : b.en);
        /* keep our bullets after the bundle's own, self-healing on re-renders */
        if (ul.lastElementChild !== li) ul.appendChild(li);
      });
    });

    /* Services */
    var grid = document.querySelector('.pf-sgrid');
    if (grid) {
      SERVICES.forEach(function (svc) {
        var card = grid.querySelector('.pf-add-s[data-k="' + svc.k + '"]');
        if (!card) {
          var donor = null;
          Array.prototype.forEach.call(grid.querySelectorAll('.pf-scard'), function (c) {
            var h = c.querySelector('h4');
            if (!donor && h && (h.textContent.trim() === svc.donorEn || h.textContent.trim() === svc.donorAr)) donor = c;
          });
          if (!donor) return;
          card = donor.cloneNode(true);
          card.classList.add('pf-add-s');
          card.setAttribute('data-k', svc.k);
          grid.appendChild(card);
        }
        setText(card.querySelector('h4'), ar ? svc.titleAr : svc.titleEn);
        setText(card.querySelector('p'), ar ? svc.descAr : svc.descEn);
      });
      Array.prototype.forEach.call(grid.querySelectorAll('.pf-scard'), function (c, i) {
        var num = c.querySelector('.pf-num');
        setText(num, String(i + 1).padStart(2, '0'));
      });
    }

    /* Project roles */
    Array.prototype.forEach.call(document.querySelectorAll('.pf-pcard'), function (card) {
      var h = card.querySelector('.pf-info h4');
      if (!h) return;
      var title = h.textContent.trim();
      ROLES.forEach(function (r) {
        if (title !== r.tEn && title !== r.tAr) return;
        var p = card.querySelector('.pf-prole');
        if (!p) {
          p = document.createElement('p');
          p.className = 'pf-prole';
          var b = document.createElement('b');
          p.appendChild(b);
          p.appendChild(document.createTextNode(''));
          var info = card.querySelector('.pf-info');
          var view = info && info.querySelector('.pf-view');
          info && info.insertBefore(p, view || null);
        }
        setText(p.querySelector('b'), ar ? 'دوري: ' : 'My role: ');
        setText(p.childNodes[1], ar ? r.ar : r.en);
      });
    });

    decorate();
  }

  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    setTimeout(function () {
      queued = false;
      try { apply(isAr()); boostAr(); } catch (e) { /* keep the page safe */ }
    }, 120);
  }

  function boot() {
    var root = document.getElementById('root');
    if (!root) return;
    new MutationObserver(schedule).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['dir'], characterData: true });
    apply(isAr());
    boostAr();
    setTimeout(boostAr, 800);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
