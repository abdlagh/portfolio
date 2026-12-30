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
  addFont('https://fonts.googleapis.com/css2?family=Alexandria:wght@300;400;500;600;700;800&display=swap');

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
    '.pf-root[dir="rtl"] span,.pf-root[dir="rtl"] .pf-hero-title,.pf-root[dir="rtl"] .pf-eyebrow{font-family:"Alexandria","Alexandria",sans-serif !important;letter-spacing:0 !important}',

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
    '.pf-root[dir="rtl"] .pf-btn{font-family:"Alexandria",sans-serif !important;letter-spacing:0 !important;text-transform:none}',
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
  var SOUND_SRC = './portfolio-voiceover.mp3';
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
    if (!muted && audio && audio.paused) { try { var rp = audio.play(); if (rp && rp.catch) rp.catch(function () {}); } catch (err) {} }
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

  /* owner-supplied cover photo for the Tilal Houses (Fursan) card only */
  var FUR_COVER = './TILAL-COVER.jpg';

  /* More of his Behance projects, added 2026-12-30 on his pick */
  var NEWP = [
    { k: 'mad', tEn: 'Modern Design / Apartment in Madinaty', tAr: '\u062A\u0635\u0645\u064A\u0645 \u0639\u0635\u0631\u064A / \u0634\u0642\u0629 \u2014 \u0645\u062F\u064A\u0646\u062A\u064A', catEn: 'Interior Design', catAr: '\u062A\u0635\u0645\u064A\u0645 \u062F\u0627\u062E\u0644\u064A',
      dEn: 'Modern interior design for an apartment in Madinaty, with full 3D visualization.',
      dAr: '\u062A\u0635\u0645\u064A\u0645 \u062F\u0627\u062E\u0644\u064A \u0639\u0635\u0631\u064A \u0644\u0634\u0642\u0629 \u0641\u064A \u0645\u062F\u064A\u0646\u062A\u064A\u060C \u0628\u0625\u0638\u0647\u0627\u0631 \u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0643\u0627\u0645\u0644.',
      imgs: ['./MADINATY-2.jpg', './MADINATY-3.jpg', './MADINATY-4.jpg', './MADINATY-5.jpg', './MADINATY-9.jpg', './MADINATY-1.jpg', './MADINATY-6.jpg', './MADINATY-7.jpg', './MADINATY-8.jpg'] },
    { k: 'kit', tEn: 'Kitchen', tAr: '\u0645\u0637\u0628\u062E', catEn: 'Interior Design', catAr: '\u062A\u0635\u0645\u064A\u0645 \u062F\u0627\u062E\u0644\u064A',
      dEn: 'Modern kitchen design with 3D visualization.',
      dAr: '\u062A\u0635\u0645\u064A\u0645 \u0645\u0637\u0628\u062E \u0639\u0635\u0631\u064A \u0628\u0625\u0638\u0647\u0627\u0631 \u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F.',
      imgs: ['./KITCHEN-1.jpg'] },
    { k: 'bed', tEn: 'Modern Bedroom', tAr: '\u063A\u0631\u0641\u0629 \u0646\u0648\u0645 \u0639\u0635\u0631\u064A\u0629', catEn: 'Interior Design', catAr: '\u062A\u0635\u0645\u064A\u0645 \u062F\u0627\u062E\u0644\u064A',
      dEn: 'Modern bedroom design with 3D visualization.',
      dAr: '\u062A\u0635\u0645\u064A\u0645 \u063A\u0631\u0641\u0629 \u0646\u0648\u0645 \u0639\u0635\u0631\u064A\u0629 \u0628\u0625\u0638\u0647\u0627\u0631 \u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F.',
      imgs: ['./BEDROOM-1.jpg', './BEDROOM-2.jpg'] },
    { k: 'bath', tEn: 'Bathroom', tAr: '\u062D\u0645\u0627\u0645', catEn: 'Interior Design', catAr: '\u062A\u0635\u0645\u064A\u0645 \u062F\u0627\u062E\u0644\u064A',
      dEn: 'Bathroom design with 3D visualization.',
      dAr: '\u062A\u0635\u0645\u064A\u0645 \u062D\u0645\u0627\u0645 \u0628\u0625\u0638\u0647\u0627\u0631 \u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F.',
      imgs: ['./BATHROOM-1.jpg', './BATHROOM-2.jpg'] },
    { k: 'liv1', tEn: 'Living Room', tAr: '\u0635\u0627\u0644\u0629 \u0645\u0639\u064A\u0634\u0629 (\u0661)', catEn: 'Interior Design', catAr: '\u062A\u0635\u0645\u064A\u0645 \u062F\u0627\u062E\u0644\u064A',
      dEn: 'Living room design with 3D visualization.',
      dAr: '\u062A\u0635\u0645\u064A\u0645 \u0635\u0627\u0644\u0629 \u0645\u0639\u064A\u0634\u0629 \u0628\u0625\u0638\u0647\u0627\u0631 \u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F.',
      imgs: ['./LIVING1-1.jpg', './LIVING1-2.jpg'] },
    { k: 'liv2', tEn: 'Living Room (2)', tAr: '\u0635\u0627\u0644\u0629 \u0645\u0639\u064A\u0634\u0629 (\u0662)', catEn: 'Interior Design', catAr: '\u062A\u0635\u0645\u064A\u0645 \u062F\u0627\u062E\u0644\u064A',
      dEn: 'A second living room design with 3D visualization.',
      dAr: '\u062A\u0635\u0645\u064A\u0645 \u0635\u0627\u0644\u0629 \u0645\u0639\u064A\u0634\u0629 \u062B\u0627\u0646\u064D \u0628\u0625\u0638\u0647\u0627\u0631 \u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F.',
      imgs: ['./LIVING2-1.jpg'] },
    { k: 'plan', tEn: '2D Design of an Apartment', tAr: '\u062A\u0635\u0645\u064A\u0645 \u062B\u0646\u0627\u0626\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0644\u0634\u0642\u0629', catEn: 'Technical Documentation', catAr: '\u0627\u0644\u062A\u0648\u062B\u064A\u0642 \u0627\u0644\u0641\u0646\u064A',
      dEn: '2D apartment layout drawings.',
      dAr: '\u0645\u062E\u0637\u0637\u0627\u062A \u062B\u0646\u0627\u0626\u064A\u0629 \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0644\u0634\u0642\u0629.',
      imgs: ['./PLAN2D-1.jpg'] },
    { k: 'ph1', tEn: 'Pharmacy', tAr: '\u0635\u064A\u062F\u0644\u064A\u0629', catEn: 'Interior Design', catAr: '\u062A\u0635\u0645\u064A\u0645 \u062F\u0627\u062E\u0644\u064A',
      dEn: 'Pharmacy interior design with 3D visualization.',
      dAr: '\u062A\u0635\u0645\u064A\u0645 \u0635\u064A\u062F\u0644\u064A\u0629 \u0645\u0646 \u0627\u0644\u062F\u0627\u062E\u0644 \u0628\u0625\u0638\u0647\u0627\u0631 \u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F.',
      imgs: ['./PHARMACY-1.jpg'] },
    { k: 'ph2', tEn: 'Classy Pharmacy', tAr: '\u0635\u064A\u062F\u0644\u064A\u0629 \u0643\u0644\u0627\u0633\u064A\u0643', catEn: 'Interior Design', catAr: '\u062A\u0635\u0645\u064A\u0645 \u062F\u0627\u062E\u0644\u064A',
      dEn: 'Classic-style pharmacy interior design with 3D visualization.',
      dAr: '\u062A\u0635\u0645\u064A\u0645 \u0635\u064A\u062F\u0644\u064A\u0629 \u0643\u0644\u0627\u0633\u064A\u0643 \u0645\u0646 \u0627\u0644\u062F\u0627\u062E\u0644 \u0628\u0625\u0638\u0647\u0627\u0631 \u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F.',
      imgs: ['./PHARMACY2-1.jpg'] }
  ];

  /* Behance project: Exterior design of "Beit Alwatan", New Damietta */
  var BEIT = {
    tEn: 'Exterior Design \u2014 "Beit Alwatan", New Damietta',
    tAr: '\u062A\u0635\u0645\u064A\u0645 \u0648\u0627\u062C\u0647\u0627\u062A \u2014 \u0628\u064A\u062A \u0627\u0644\u0648\u0637\u0646\u060C \u062F\u0645\u064A\u0627\u0637 \u0627\u0644\u062C\u062F\u064A\u062F\u0629',
    catEn: '3D Visualization', catAr: '\u062A\u0635\u0648\u0631 \u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F',
    dEn: 'Exterior design and visualization of a residential building in the Beit Alwatan project, New Damietta.',
    dAr: '\u062A\u0635\u0645\u064A\u0645 \u0627\u0644\u0648\u0627\u062C\u0647\u0627\u062A \u0627\u0644\u062E\u0627\u0631\u062C\u064A\u0629 \u0648\u0625\u0638\u0647\u0627\u0631 \u0645\u0639\u0645\u0627\u0631\u064A \u0644\u0645\u0628\u0646\u0649 \u0633\u0643\u0646\u064A \u0641\u064A \u0645\u0634\u0631\u0648\u0639 \u0628\u064A\u062A \u0627\u0644\u0648\u0637\u0646 \u0628\u062F\u0645\u064A\u0627\u0637 \u0627\u0644\u062C\u062F\u064A\u062F\u0629.',
    imgs: ['./BEIT-1.jpg', './BEIT-2.jpg', './BEIT-3.jpg', './BEIT-4.jpg', './BEIT-5.jpg', './BEIT-6.jpg'],
    vEn: 'View gallery \u2192', vAr: '\u0639\u0631\u0636 \u0627\u0644\u0645\u0639\u0631\u0636 \u2190'
  };
  var pfGal = BEIT.imgs, pfGalIdx = 0;
  function pfGalShow(i) {
    var img = document.getElementById('pf-gal-img');
    if (!img) return;
    pfGalIdx = (i + pfGal.length) % pfGal.length;
    img.src = pfGal[pfGalIdx];
    img.alt = 'Project image ' + (pfGalIdx + 1);
  }
  function openGal(arr, start) {
    if (arr && arr.length) pfGal = arr;
    var ov = document.getElementById('pf-gal-lb');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'pf-gal-lb';
      ov.setAttribute('style', 'position:fixed;inset:0;z-index:99999;background:rgba(4,9,17,.95);display:flex;align-items:center;justify-content:center;padding:24px');
      ov.innerHTML = '<img id="pf-gal-img" alt="" style="max-width:92vw;max-height:86vh;object-fit:contain;border:1px solid rgba(201,169,110,.4)">' +
        '<button id="pf-gal-prev" aria-label="Previous image" style="position:absolute;inset-inline-start:24px;top:50%;transform:translateY(-50%);background:rgba(10,20,36,.85);color:#e8d3a5;border:1px solid #22344f;font-size:26px;width:46px;height:46px;border-radius:50%;cursor:pointer">&#8249;</button>' +
        '<button id="pf-gal-next" aria-label="Next image" style="position:absolute;inset-inline-end:24px;top:50%;transform:translateY(-50%);background:rgba(10,20,36,.85);color:#e8d3a5;border:1px solid #22344f;font-size:26px;width:46px;height:46px;border-radius:50%;cursor:pointer">&#8250;</button>' +
        '<button id="pf-gal-close" aria-label="Close gallery" style="position:absolute;top:18px;inset-inline-end:22px;background:transparent;color:#e8d3a5;border:1px solid #22344f;font-size:18px;width:38px;height:38px;border-radius:50%;cursor:pointer">&#215;</button>';
      document.body.appendChild(ov);
      ov.addEventListener('click', function (e) {
        var id = e.target && e.target.id;
        if (id === 'pf-gal-next') pfGalShow(pfGalIdx + 1);
        else if (id === 'pf-gal-prev') pfGalShow(pfGalIdx - 1);
        else if (id === 'pf-gal-close' || e.target === ov) ov.remove();
      });
      document.addEventListener('keydown', function (e) {
        var box = document.getElementById('pf-gal-lb');
        if (!box) return;
        if (e.key === 'Escape') box.remove();
        else if (e.key === 'ArrowRight') pfGalShow(pfGalIdx + 1);
        else if (e.key === 'ArrowLeft') pfGalShow(pfGalIdx - 1);
      });
    }
    pfGalShow(start || 0);
  }

  var FURSAN = {
    tEn: 'Tilal Houses \u2014 Fursan Project',
    tAr: '\u0645\u0634\u0631\u0648\u0639 \u0628\u064A\u0648\u062A \u062A\u0644\u0627\u0644-\u0627\u0644\u0641\u0631\u0633\u0627\u0646',
    oldEn: 'FURSAN Residential Complex',
    oldAr: '\u0645\u062C\u0645\u0639 \u0627\u0644\u0641\u0631\u0633\u0627\u0646 \u0627\u0644\u0633\u0643\u0646\u064A'
  };

  var ROLES = [
    { tEn: 'Tilal Houses \u2014 Fursan Project', tAr: '\u0645\u0634\u0631\u0648\u0639 \u0628\u064A\u0648\u062A \u062A\u0644\u0627\u0644-\u0627\u0644\u0641\u0631\u0633\u0627\u0646',
      oldEn: 'FURSAN Residential Complex', oldAr: '\u0645\u062C\u0645\u0639 \u0627\u0644\u0641\u0631\u0633\u0627\u0646 \u0627\u0644\u0633\u0643\u0646\u064A',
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
    /* project sheet-number badges removed per owner request */
    Array.prototype.forEach.call(document.querySelectorAll('.pf-sheet'), function (el) {
      el.remove();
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

      /* Owner-supplied current-role statement (2026-12-28): keep a single paragraph
         and use his exact wording in place of the earlier equivalent sentence. */
      Array.prototype.forEach.call(aboutCol.querySelectorAll('p'), function (p) {
        var t = (p.textContent || '').trim();
        if (t.indexOf('At Al Aboud Group') === 0 || t.indexOf('At Al-Abood Group') === 0 ||
            t.indexOf('\u0641\u064a \u0645\u062c\u0645\u0648\u0639\u0629 \u0627\u0644\u0639\u0628\u0648\u062f') === 0) {
          setText(p, ar
            ? 'في مجموعة العبود بالرياض، أقود الأعمال المعمارية لعدد ٣١٦ فيلا في ضاحية الفرسان، وأنا مسؤول عن تنفيذ البلوك الخامس الذي يضم ٣٤ فيلا، مع توفير موثّق يقارب ٥٠٠ ألف ريال تحقّق من خلال مراجعة أوامر التغيير وتحسين المواد.'
            : 'At Al-Abood Group in Riyadh, I lead the architectural works for 316 villas in Fursan District, and I am responsible for delivering Block 5, which comprises 34 villas, with documented savings of close to SAR 500,000 achieved through reviewing change orders and improving materials.');
        }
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
        if (title !== r.tEn && title !== r.tAr && title !== r.oldEn && title !== r.oldAr) return;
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
        /* owner-supplied total scale: whole Fursan complex is 316 villas; his own package (Block 5, 34 villas) stays in the role line */
        if (r.tEn === FURSAN.tEn) {
          var desc = card.querySelector('.pf-info p:not(.pf-prole)');
          setText(desc, ar
            ? 'مجمع سكني ضخم يضم ٣١٦ فيلا، بتصميم معماري شامل وإشراف كامل على الموقع.'
            : 'A 316-villa residential complex with comprehensive architectural design and full site supervision.');
        }
      });
    });

    /* Featured projects: Tilal Houses (Fursan) first in the grid, and the app
       cards kept after every project card. */
    var pgrid = document.querySelector('.pf-pgrid');
    if (pgrid) {
      Array.prototype.forEach.call(pgrid.querySelectorAll('.pf-pcard'), function (c) {
        var h = c.querySelector('.pf-info h4');
        var t = h ? h.textContent.trim() : '';
        if (c.getAttribute('data-k') === 'trax') { if (c.style.order !== '1') c.style.order = '1'; return; }
        var catEl = c.querySelector('.pf-cat');
        var catTx = catEl ? catEl.textContent.trim() : '';
        if (catTx === 'Technical Documentation' || catTx === '\u0627\u0644\u062A\u0648\u062B\u064A\u0642 \u0627\u0644\u0641\u0646\u064A') {
          if (c.style.order !== '-2') c.style.order = '-2';
        }
        if (t === FURSAN.tEn || t === FURSAN.tAr || t === FURSAN.oldEn || t === FURSAN.oldAr) {
          if (c.style.order !== '-3') c.style.order = '-3';
          setText(h, ar ? FURSAN.tAr : FURSAN.tEn);
          var fim = c.querySelector('.pf-thumb img');
          if (fim && fim.getAttribute('src') !== FUR_COVER) {
            fim.removeAttribute('srcset');
            fim.setAttribute('src', FUR_COVER);
          }
        } else if (t.indexOf('Alrasd') === 0 || t.indexOf('\u0631\u0635\u062F') === 0 ||
                   t.indexOf('Jinaey') === 0 || t.indexOf('\u062C\u0646\u0627\u0626\u064A') === 0) {
          if (c.style.order !== '2') c.style.order = '2';
        }
      });
    }

    /* Beit Alwatan project card (his Behance project), placed after the
       technical-documentation cards and before the rest of the projects. */
    var beitCard = document.querySelector('.pf-pcard[data-k="beit"]');
    var beitDonor = null;
    Array.prototype.forEach.call(document.querySelectorAll('.pf-pgrid .pf-pcard'), function (c) {
      if (beitDonor || c.getAttribute('data-k') === 'beit') return;
      var cat = c.querySelector('.pf-cat');
      var ct = cat ? cat.textContent.trim() : '';
      if (ct === 'Technical Documentation' || ct === '\u0627\u0644\u062A\u0648\u062B\u064A\u0642 \u0627\u0644\u0641\u0646\u064A') beitDonor = c;
    });
    if (!beitCard && beitDonor) {
      beitCard = beitDonor.cloneNode(true);
      beitCard.setAttribute('data-k', 'beit');
      beitCard.removeAttribute('href');
      beitCard.style.cursor = 'pointer';
      var brole = beitCard.querySelector('.pf-prole');
      if (brole) brole.remove();
      var bimg = beitCard.querySelector('.pf-thumb img');
      if (bimg) {
        bimg.removeAttribute('srcset');
        bimg.setAttribute('src', BEIT.imgs[0]);
        bimg.setAttribute('loading', 'lazy');
        bimg.setAttribute('alt', ar ? '\u0628\u064A\u062A \u0627\u0644\u0648\u0637\u0646 \u2014 \u062F\u0645\u064A\u0627\u0637 \u0627\u0644\u062C\u062F\u064A\u062F\u0629' : 'Beit Alwatan exterior design, New Damietta');
      }
      var bcnt = beitCard.querySelector('.pf-count');
      if (bcnt) setText(bcnt, ar ? '\u0666 \u0635\u0648\u0631' : '6 images');
      beitDonor.parentNode.insertBefore(beitCard, beitDonor.nextSibling);
      beitCard.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        openGal(BEIT.imgs, 0);
      });
    }
    if (beitCard) {
      if (beitCard.style.order !== '-1') beitCard.style.order = '-1';
      var bbadge = beitCard.querySelector('.pf-count');
      if (bbadge) setText(bbadge, ar ? '\u0666 \u0635\u0648\u0631' : '6 images');
      setText(beitCard.querySelector('.pf-cat'), ar ? BEIT.catAr : BEIT.catEn);
      setText(beitCard.querySelector('.pf-info h4'), ar ? BEIT.tAr : BEIT.tEn);
      setText(beitCard.querySelector('.pf-info p:not(.pf-prole)'), ar ? BEIT.dAr : BEIT.dEn);
      setText(beitCard.querySelector('.pf-view'), ar ? BEIT.vAr : BEIT.vEn);
    }

    /* Additional Behance project cards, in the order he picked */
    Array.prototype.forEach.call(document.querySelectorAll('.pf-pcard[data-k="undefined"]'), function (bad) { bad.remove(); });
    var newpAnchor = beitCard || beitDonor;
    NEWP.forEach(function (np) {
      var card = document.querySelector('.pf-pcard[data-k="' + np.k + '"]');
      if (!card) {
        var don = beitDonor || document.querySelector('.pf-pgrid .pf-pcard');
        if (!don) return;
        card = don.cloneNode(true);
        card.setAttribute('data-k', np.k);
        card.removeAttribute('href');
        card.style.cursor = 'pointer';
        var rl = card.querySelector('.pf-prole');
        if (rl) rl.remove();
        var im = card.querySelector('.pf-thumb img');
        if (im) { im.removeAttribute('srcset'); im.setAttribute('loading', 'lazy'); }
        var bd = card.querySelector('.pf-count');
        if (bd) setText(bd, (ar ? '\u0669 \u0635\u0648\u0631' : '') );
        var gridEl = document.querySelector('.pf-pgrid');
        if (gridEl) gridEl.appendChild(card);
        else don.parentNode.insertBefore(card, don.nextSibling);
        newpAnchor = card;
        card.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          openGal(np.imgs, 0);
        });
      }
      if (card.style.order !== '0') card.style.order = '0';
      var im2 = card.querySelector('.pf-thumb img');
      if (im2 && im2.getAttribute('src') !== np.imgs[0]) { im2.removeAttribute('srcset'); im2.setAttribute('src', np.imgs[0]); }
      var n = np.imgs.length;
      var bd2 = card.querySelector('.pf-count');
      if (bd2) setText(bd2, ar ? (n === 1 ? '\u0635\u0648\u0631\u0629 \u0648\u0627\u062D\u062F\u0629' : (n + ' \u0635\u0648\u0631')) : (n + (n === 1 ? ' image' : ' images')));
      setText(card.querySelector('.pf-cat'), ar ? np.catAr : np.catEn);
      setText(card.querySelector('.pf-info h4'), ar ? np.tAr : np.tEn);
      setText(card.querySelector('.pf-info p:not(.pf-prole)'), ar ? np.dAr : np.dEn);
      setText(card.querySelector('.pf-view'), ar ? '\u0639\u0631\u0636 \u0627\u0644\u0645\u0639\u0631\u0636 \u2190' : 'View gallery \u2192');
    });

    /* Featured-projects counter: keep it equal to the number of project cards
       (the three digital side projects are not counted as featured projects). */
    var statB = null;
    Array.prototype.forEach.call(document.querySelectorAll('.pf-stat'), function (st) {
      var sp = st.querySelector('span');
      var t = sp ? sp.textContent.trim() : '';
      if (!statB && (t === 'Featured Projects' || t.indexOf('\u0645\u0634\u0631\u0648\u0639') >= 0)) statB = st.querySelector('b');
    });
    if (statB) {
      var pcount = 0;
      Array.prototype.forEach.call(document.querySelectorAll('.pf-pgrid .pf-pcard'), function (c) {
        var k = c.getAttribute('data-k');
        if (k === 'trax') return;
        var h = c.querySelector('h4');
        var t2 = h ? h.textContent.trim() : '';
        if (t2.indexOf('Alrasd') === 0 || t2.indexOf('\u0631\u0635\u062F') === 0 ||
            t2.indexOf('Jinaey') === 0 || t2.indexOf('\u062C\u0646\u0627\u0626\u064A') === 0) return;
        pcount++;
      });
      setText(statB, String(pcount));
    }

    /* The old Fursan name must not survive anywhere else (viewer title,
       captions): replace exact matches only. */
    (function () {
      var root = document.querySelector('.pf-root') || document.body;
      if (!root || !document.createTreeWalker) return;
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      var n;
      while ((n = w.nextNode())) {
        var v = n.nodeValue;
        if (v === FURSAN.oldEn || v === FURSAN.oldAr) n.nodeValue = ar ? FURSAN.tAr : FURSAN.tEn;
      }
    })();

    /* TRAX card - the owner's own brand, described as a personal side project,
       placed immediately before the Alrasd card. */
    var TRAX = {
      href: 'https://shop.trax-store.workers.dev/',
      img: './TRAX-STORE.png',
      catEn: 'Digital Design', catAr: '\u062A\u0635\u0645\u064A\u0645 \u0631\u0642\u0645\u064A',
      tEn: 'TRAX \u2014 Sportswear Store & Android App',
      tAr: '\u062A\u0631\u0627\u0643\u0633 \u2014 \u0645\u062A\u062C\u0631 \u0645\u0644\u0627\u0628\u0633 \u0631\u064A\u0627\u0636\u064A\u0629 \u0648\u062A\u0637\u0628\u064A\u0642 \u0623\u0646\u062F\u0631\u0648\u064A\u062F',
      dEn: 'Personal side project: my own sportswear brand, with a live online store and an Android app.',
      dAr: '\u0645\u0634\u0631\u0648\u0639 \u062C\u0627\u0646\u0628\u064A \u0634\u062E\u0635\u064A: \u0628\u0631\u0627\u0646\u062F\u064A \u0627\u0644\u062E\u0627\u0635 \u0644\u0644\u0645\u0644\u0627\u0628\u0633 \u0627\u0644\u0631\u064A\u0627\u0636\u064A\u0629\u060C \u0628\u0645\u062A\u062C\u0631 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A \u0645\u0628\u0627\u0634\u0631 \u0648\u062A\u0637\u0628\u064A\u0642 \u0623\u0646\u062F\u0631\u0648\u064A\u062F.',
      vEn: 'Visit the store \u2192',
      vAr: '\u0632\u064A\u0627\u0631\u0629 \u0627\u0644\u0645\u062A\u062C\u0631 \u2190'
    };
    var traxCard = document.querySelector('.pf-pcard[data-k="trax"]');
    var rasdCard = null;
    Array.prototype.forEach.call(document.querySelectorAll('.pf-pcard'), function (c) {
      if (c.getAttribute('data-k') === 'trax') return;
      var h = c.querySelector('.pf-info h4');
      var title = h ? h.textContent.trim() : '';
      if (!rasdCard && (title.indexOf('Alrasd') === 0 || title.indexOf('\u0631\u0635\u062F') === 0)) rasdCard = c;
    });
    if (rasdCard) {
      if (!traxCard) {
        traxCard = rasdCard.cloneNode(true);
        traxCard.setAttribute('data-k', 'trax');
        var tthumb = traxCard.querySelector('.pf-thumb');
        if (tthumb) tthumb.className = 'pf-thumb';
        var timg = traxCard.querySelector('img');
        if (timg) {
          timg.setAttribute('src', TRAX.img);
          timg.setAttribute('loading', 'lazy');
          timg.setAttribute('alt', ar ? '\u0648\u0627\u062C\u0647\u0629 \u0645\u062A\u062C\u0631 \u062A\u0631\u0627\u0643\u0633' : 'TRAX online store home page');
        }
        rasdCard.parentNode.insertBefore(traxCard, rasdCard);
      }
      if (traxCard.getAttribute('href') !== TRAX.href) traxCard.setAttribute('href', TRAX.href);
      traxCard.setAttribute('target', '_blank');
      traxCard.setAttribute('rel', 'noreferrer');
      setText(traxCard.querySelector('.pf-cat'), ar ? TRAX.catAr : TRAX.catEn);
      setText(traxCard.querySelector('.pf-info h4'), ar ? TRAX.tAr : TRAX.tEn);
      setText(traxCard.querySelector('.pf-info p:not(.pf-prole)'), ar ? TRAX.dAr : TRAX.dEn);
      setText(traxCard.querySelector('.pf-view'), ar ? TRAX.vAr : TRAX.vEn);
    }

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
