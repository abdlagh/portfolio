/* Portfolio additions: SCE certificate opens full size, expanded About,
   more CV-grounded services, and per-project roles. Works alongside the
   compiled bundle: injects extra DOM and keeps it in sync on re-renders. */
(function () {
  'use strict';

  var st = document.createElement('style');
  st.textContent =
    '.pf-sce{cursor:zoom-in;transition:.3s}' +
    '.pf-sce:hover{border-color:var(--pf-gold)}' +
    '.pf-prole{margin-top:8px !important;font-size:12px !important}' +
    '.pf-prole b{color:var(--pf-gold);font-weight:600}';
  document.head.appendChild(st);

  // SCE accreditation certificate: open full size on click (delegated, survives re-renders)
  document.addEventListener('click', function (e) {
    var img = e.target && e.target.closest ? e.target.closest('.pf-sce') : null;
    if (img) {
      e.preventDefault();
      e.stopPropagation();
      window.open(img.src, '_blank', 'noopener');
    }
  }, true);

  function isAr() {
    var r = document.querySelector('.pf-root');
    return !!(r && r.getAttribute('dir') === 'rtl');
  }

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

  function setText(node, txt) {
    if (node && node.textContent !== txt) node.textContent = txt;
  }

  function apply(ar) {
    // About paragraphs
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

    // Services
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
      // renumber all service cards
      Array.prototype.forEach.call(grid.querySelectorAll('.pf-scard'), function (c, i) {
        var num = c.querySelector('.pf-num');
        setText(num, String(i + 1).padStart(2, '0'));
      });
    }

    // Project roles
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
  }

  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    setTimeout(function () {
      queued = false;
      try { apply(isAr()); } catch (e) { /* keep the page safe */ }
    }, 50);
  }

  function boot() {
    var root = document.getElementById('root');
    if (!root) return;
    new MutationObserver(schedule).observe(root, { childList: true, subtree: true });
    apply(isAr());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
