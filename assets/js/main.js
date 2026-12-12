/* Deepak Jaish — portfolio behaviour (no dependencies) */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* ------------------------------------------------------------
   * Sheet style: paper / blueprint
   * ---------------------------------------------------------- */
  function initSheetToggle() {
    var btn = $('#sheet-toggle');
    if (!btn) return;
    var label = $('.sheet-toggle-label', btn);
    var meta = $('meta[name="theme-color"]');

    function apply(theme, save) {
      root.setAttribute('data-theme', theme);
      var isBlue = theme === 'blueprint';
      btn.setAttribute('aria-pressed', String(isBlue));
      if (label) label.textContent = isBlue ? 'Blueprint' : 'Paper';
      if (meta) meta.setAttribute('content', isBlue ? '#0f3a6b' : '#f3f0e6');
      if (save) { try { localStorage.setItem('dj-sheet', theme); } catch (e) {} }
    }

    apply(root.getAttribute('data-theme') === 'blueprint' ? 'blueprint' : 'paper', false);
    btn.addEventListener('click', function () {
      apply(root.getAttribute('data-theme') === 'blueprint' ? 'paper' : 'blueprint', true);
    });
  }

  /* ------------------------------------------------------------
   * Mobile menu
   * ---------------------------------------------------------- */
  function initMenu() {
    var btn = $('#menu-btn');
    var nav = $('#site-nav');
    if (!btn || !nav) return;

    function set(open) {
      nav.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    }
    btn.addEventListener('click', function () { set(!nav.classList.contains('is-open')); });
    $all('a', nav).forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { set(false); btn.focus(); }
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 900) set(false); }, { passive: true });
  }

  /* ------------------------------------------------------------
   * Scroll spy for nav
   * ---------------------------------------------------------- */
  function initScrollSpy() {
    if (!('IntersectionObserver' in window)) return;
    var links = $all('.site-nav a');
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.remove('is-current'); a.removeAttribute('aria-current'); });
        var a = map[en.target.id];
        if (a) { a.classList.add('is-current'); a.setAttribute('aria-current', 'true'); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    $all('main section[id]').forEach(function (s) { io.observe(s); });
  }

  /* ------------------------------------------------------------
   * Reveal on scroll
   * ---------------------------------------------------------- */
  function initReveal() {
    var els = $all('[data-reveal]');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------------------
   * Toast + copy
   * ---------------------------------------------------------- */
  var toastTimer;
  function toast(msg) {
    var t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('is-on'); }, 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy') ? resolve() : reject(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }

  function initCopy() {
    $all('[data-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        copyText(btn.getAttribute('data-copy')).then(
          function () { toast('Email copied to clipboard'); btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = 'Copy'; }, 1800); },
          function () { toast('Could not copy. Select the address instead.'); }
        );
      });
    });
  }

  /* ------------------------------------------------------------
   * Project line drawings (viewBox 0 0 160 100)
   * ---------------------------------------------------------- */
  var ICONS = {
    rover:
      '<path d="M8 84 H152"/>' +
      '<path class="dash" d="M8 90 H152"/>' +
      '<rect x="38" y="38" width="80" height="30" rx="4"/>' +
      '<rect x="50" y="28" width="52" height="10" rx="2"/>' +
      '<circle cx="56" cy="72" r="12"/><circle cx="56" cy="72" r="3"/>' +
      '<circle cx="102" cy="72" r="12"/><circle cx="102" cy="72" r="3"/>' +
      '<path d="M118 58 H132 V66 H118"/>' +
      '<path class="accent" d="M125 66 L120 84 M125 66 L130 84"/>' +
      '<path d="M60 28 V16"/><circle cx="60" cy="13" r="2.5"/>',
    gripper:
      '<rect x="12" y="38" width="24" height="24" rx="2"/>' +
      '<circle cx="24" cy="50" r="5"/>' +
      '<path d="M36 44 H56 V56 H36"/>' +
      '<path d="M56 44 L92 26 Q112 22 118 38"/>' +
      '<path d="M56 56 L92 74 Q112 78 118 62"/>' +
      '<path d="M72 36 l3 5 M86 29 l3 5 M72 64 l3 -5 M86 71 l3 -5"/>' +
      '<circle class="accent" cx="124" cy="50" r="12"/>' +
      '<path class="dash" d="M124 14 V86"/>',
    nodes:
      '<rect x="8" y="14" width="42" height="18" rx="9"/>' +
      '<rect x="8" y="68" width="42" height="18" rx="9"/>' +
      '<rect x="62" y="41" width="40" height="18" rx="9"/>' +
      '<rect x="114" y="14" width="38" height="18" rx="9"/>' +
      '<rect x="114" y="68" width="38" height="18" rx="9"/>' +
      '<path d="M50 23 L64 45 M50 77 L64 55 M102 45 L116 29 M102 55 L116 71"/>' +
      '<path class="accent" d="M133 32 V68"/>' +
      '<path class="dash" d="M4 50 H58 M106 50 H156"/>',
    pcb:
      '<rect x="20" y="12" width="120" height="76" rx="5"/>' +
      '<circle cx="30" cy="22" r="3"/><circle cx="130" cy="22" r="3"/><circle cx="30" cy="78" r="3"/><circle cx="130" cy="78" r="3"/>' +
      '<rect x="64" y="36" width="30" height="30" rx="2"/>' +
      '<path d="M69 36 V30 M76 36 V30 M83 36 V30 M90 36 V30 M69 66 V72 M76 66 V72 M83 66 V72 M90 66 V72"/>' +
      '<path class="accent" d="M76 30 V20 H112 V42 H122"/><circle class="accent" cx="125" cy="42" r="2.5"/>' +
      '<path d="M90 72 V80 H116"/><circle cx="119" cy="80" r="2.5"/>' +
      '<rect x="32" y="38" width="9" height="28"/>' +
      '<path d="M41 52 H64"/>',
    sorter:
      '<circle cx="22" cy="72" r="10"/><circle cx="124" cy="72" r="10"/>' +
      '<path d="M22 62 H124 M22 82 H124"/>' +
      '<rect x="34" y="50" width="12" height="12"/>' +
      '<rect class="accent" x="62" y="50" width="12" height="12"/>' +
      '<rect x="90" y="50" width="12" height="12"/>' +
      '<rect x="57" y="8" width="24" height="14" rx="2"/>' +
      '<path d="M64 22 H74 V27 H64 Z"/>' +
      '<path class="dash" d="M66 27 L52 50 M72 27 L86 50"/>' +
      '<path d="M134 58 L150 42"/><circle cx="134" cy="58" r="3"/>' +
      '<path d="M134 86 V96 H156 V86"/>',
    dashboard:
      '<rect x="12" y="10" width="136" height="80" rx="4"/>' +
      '<path d="M12 22 H148"/>' +
      '<circle cx="20" cy="16" r="1.6"/><circle cx="26" cy="16" r="1.6"/><circle cx="32" cy="16" r="1.6"/>' +
      '<path d="M22 32 V78 H94"/>' +
      '<path class="accent" d="M24 66 L34 60 L44 68 L54 48 L64 54 L74 40 L84 46 L92 36"/>' +
      '<path class="dash" d="M22 52 H94"/>' +
      '<path d="M106 44 A14 14 0 0 1 134 44"/><path d="M120 44 L127 34"/>' +
      '<path d="M108 80 V68 M116 80 V60 M124 80 V64 M132 80 V56"/>'
  };

  function iconSvg(name, label) {
    var body = ICONS[name] || ICONS.rover;
    return '<svg viewBox="0 0 160 100" role="img" aria-label="' + esc(label) + '">' + body + '</svg>';
  }

  var CATEGORY_LABEL = { hardware: 'Hardware', software: 'Software', hybrid: 'Hybrid' };

  /* ------------------------------------------------------------
   * Projects: register, filters, detail sheet
   * ---------------------------------------------------------- */
  function initProjects() {
    var grid = $('#project-grid');
    var data = window.PROJECTS || [];
    if (!grid) return;

    grid.innerHTML = data.map(function (p) {
      var cat = CATEGORY_LABEL[p.category] || p.category;
      return (
        '<article class="card" data-category="' + esc(p.category) + '" data-reveal>' +
          '<div class="card-top"><span class="card-part">' + esc(p.id) + '</span><span class="card-cat">' + esc(cat) + '</span></div>' +
          '<div class="card-art">' + iconSvg(p.icon, 'Line drawing for ' + p.title) +
            (p.sample ? '<span class="stamp" title="Sample entry">SAMPLE</span>' : '') +
          '</div>' +
          '<div class="card-body">' +
            '<h3><button class="card-open" type="button" data-id="' + esc(p.id) + '" aria-haspopup="dialog">' + esc(p.title) + '</button></h3>' +
            '<p>' + esc(p.summary) + '</p>' +
            '<ul class="card-tags">' + (p.tags || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
            '<span class="card-more" aria-hidden="true">Open sheet →</span>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    /* Filters */
    var filters = $all('.filter');
    filters.forEach(function (f) {
      f.addEventListener('click', function () {
        var want = f.getAttribute('data-filter');
        filters.forEach(function (o) {
          var on = o === f;
          o.classList.toggle('is-active', on);
          o.setAttribute('aria-pressed', String(on));
        });
        $all('.card', grid).forEach(function (c) {
          c.classList.toggle('is-hidden', want !== 'all' && c.getAttribute('data-category') !== want);
        });
      });
    });

    /* Detail sheet */
    var dialog = $('#project-sheet');
    var body = $('#sheet-body');
    var lastOpener = null;
    if (!dialog || !body) return;

    function linkBtn(url, text, solid) {
      if (url) {
        return '<a class="btn ' + (solid ? 'btn-solid' : 'btn-line') + '" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(text) + ' ↗</a>';
      }
      return '<span class="btn btn-line is-disabled" aria-disabled="true">' + esc(text) + ' · soon</span>';
    }

    function open(p, opener) {
      var cat = CATEGORY_LABEL[p.category] || p.category;
      var links = p.links || {};
      body.innerHTML =
        '<div class="sheet-head">' +
          '<p class="kicker">' + esc(p.id) + ' · ' + esc(cat) + (p.sample ? ' &nbsp;<span class="tbd-tag">Sample</span>' : '') + '</p>' +
          '<h3 id="sheet-title">' + esc(p.title) + '</h3>' +
        '</div>' +
        '<div class="sheet-art">' + iconSvg(p.icon, 'Line drawing for ' + p.title) + '</div>' +
        '<div class="sheet-cols">' +
          '<div>' +
            '<h4>Problem</h4><p>' + esc(p.problem) + '</p>' +
            '<h4>Approach</h4><ul>' + (p.approach || []).map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ul>' +
          '</div>' +
          '<div>' +
            '<h4>Specifications</h4>' +
            '<table class="sheet-specs"><tbody>' +
              (p.specs || []).map(function (r) { return '<tr><th scope="row">' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>'; }).join('') +
            '</tbody></table>' +
            '<div class="sheet-links">' + linkBtn(links.code, 'Source', true) + linkBtn(links.demo, 'Demo', false) + '</div>' +
          '</div>' +
        '</div>';

      lastOpener = opener || null;
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
      root.style.overflow = 'hidden';
    }

    function close() {
      if (typeof dialog.close === 'function') dialog.close();
      else { dialog.removeAttribute('open'); onClosed(); }
    }
    function onClosed() {
      root.style.overflow = '';
      if (lastOpener) lastOpener.focus();
    }

    grid.addEventListener('click', function (e) {
      var card = e.target.closest('.card');
      if (!card) return;
      var btn = $('.card-open', card);
      var id = btn && btn.getAttribute('data-id');
      var p = data.filter(function (x) { return x.id === id; })[0];
      if (p) open(p, btn);
    });

    $('#sheet-close').addEventListener('click', close);
    dialog.addEventListener('click', function (e) { if (e.target === dialog) close(); });
    dialog.addEventListener('close', onClosed);
  }

  /* ------------------------------------------------------------
   * Fig. 1 — 2-DOF planar arm with inverse kinematics
   * ---------------------------------------------------------- */
  function initArm() {
    var svg = $('#arm-svg');
    var hero = $('.hero');
    if (!svg || !hero) return;

    var B = { x: 230, y: 282 };        // shoulder joint (svg units; y down)
    var L1 = 120, L2 = 95, R = L1 + L2;
    var GROUND = B.y + 26;
    var el = function (id) { return document.getElementById(id); };
    var nodes = {
      l1: ['arm-l1-o', 'arm-l1-i', 'arm-l1-c'].map(el),
      l2: ['arm-l2-o', 'arm-l2-i', 'arm-l2-c'].map(el),
      j0: el('arm-j0'), j1: el('arm-j1'), grip: el('arm-gripper'),
      arc1: el('arm-arc1'), arc2: el('arm-arc2'), ext: el('arm-ext'),
      t1: el('arm-t1'), t2: el('arm-t2'),
      l1Label: el('arm-l1-label'), l2Label: el('arm-l2-label'),
      target: el('arm-target'),
      roX: el('ro-x'), roY: el('ro-y'), roT1: el('ro-t1'), roT2: el('ro-t2')
    };

    /* Static geometry */
    el('arm-envelope').setAttribute('d', 'M' + (B.x - R) + ' ' + B.y + ' A' + R + ' ' + R + ' 0 0 1 ' + (B.x + R) + ' ' + B.y);
    setAttrs(el('arm-envelope-label'), { x: B.x, y: B.y - R - 10 });
    setAttrs(el('arm-ground'), { x1: B.x - 95, y1: GROUND, x2: B.x + 95, y2: GROUND });
    setAttrs(el('arm-ground-hatch'), { x: B.x - 95, y: GROUND, width: 190, height: 12 });
    el('arm-base').setAttribute('d',
      'M' + (B.x - 36) + ' ' + GROUND + ' L' + (B.x - 20) + ' ' + (B.y + 2) +
      ' H' + (B.x + 20) + ' L' + (B.x + 36) + ' ' + GROUND + ' Z');
    nodes.j0.setAttribute('transform', 'translate(' + B.x + ' ' + B.y + ')');

    function setAttrs(node, attrs) { for (var k in attrs) node.setAttribute(k, typeof attrs[k] === 'number' ? attrs[k].toFixed(2) : attrs[k]); }
    function line(node, a, b) { setAttrs(node, { x1: a.x, y1: a.y, x2: b.x, y2: b.y }); }
    function polar(c, r, ang) { return { x: c.x + r * Math.cos(ang), y: c.y - r * Math.sin(ang) }; }
    function wrap(a) { while (a > Math.PI) a -= 2 * Math.PI; while (a <= -Math.PI) a += 2 * Math.PI; return a; }
    function deg(a) { return a * 180 / Math.PI; }

    /* State */
    var q1 = Math.PI * 0.42, q2 = -1.1;     // current joint angles (rad, math convention)
    var g1 = q1, g2 = q2;                   // goal angles
    var branch = -1;                        // elbow branch sign (sign of q2)
    var lastPointer = 0;
    var pointerPt = null;
    var visible = true;
    var rafId = 0;
    var lastT = 0;
    var drawn = { q1: NaN, q2: NaN };

    function solve(tx, ty) {
      var dx = tx - B.x;
      var dy = Math.max(B.y - ty, 0);
      var d = Math.hypot(dx, dy);
      var dmin = 32, dmax = R - 0.5;
      if (d < 1e-6) { dx = dmin; dy = 0; d = dmin; }
      if (d < dmin || d > dmax) {
        var s = Math.min(Math.max(d, dmin), dmax) / d;
        dx *= s; dy *= s; d *= s;
      }
      var c = (d * d - L1 * L1 - L2 * L2) / (2 * L1 * L2);
      var a = Math.acos(Math.max(-1, Math.min(1, c)));
      var base = Math.atan2(dy, dx);

      function sol(sign) {
        var s2 = sign * a;
        var s1 = base - Math.atan2(L2 * Math.sin(s2), L1 + L2 * Math.cos(s2));
        return { q1: wrap(s1), q2: s2, elbowY: L1 * Math.sin(s1) };
      }
      var keep = sol(branch), other = sol(-branch);
      // Prefer the elbow-up pose, with hysteresis so the arm doesn't flip back and forth.
      var pick = other.elbowY > keep.elbowY + 18 ? other : keep;
      if (pick === other) branch = -branch;
      g1 = pick.q1; g2 = pick.q2;
    }

    function render() {
      var E = polar(B, L1, q1);
      var P = polar(E, L2, q1 + q2);

      nodes.l1.forEach(function (n) { line(n, B, E); });
      nodes.l2.forEach(function (n) { line(n, E, P); });
      nodes.j1.setAttribute('transform', 'translate(' + E.x.toFixed(2) + ' ' + E.y.toFixed(2) + ')');
      nodes.grip.setAttribute('transform', 'translate(' + P.x.toFixed(2) + ' ' + P.y.toFixed(2) + ') rotate(' + (-deg(q1 + q2)).toFixed(2) + ')');

      /* θ1 arc from the ground reference */
      var r1 = 40, a0 = polar(B, r1, 0), a1 = polar(B, r1, q1);
      nodes.arc1.setAttribute('d', 'M' + a0.x.toFixed(2) + ' ' + a0.y.toFixed(2) + ' A' + r1 + ' ' + r1 + ' 0 0 ' + (q1 >= 0 ? 0 : 1) + ' ' + a1.x.toFixed(2) + ' ' + a1.y.toFixed(2));
      var p1 = polar(B, r1 + 15, q1 / 2);
      setAttrs(nodes.t1, { x: p1.x, y: p1.y });

      /* θ2 arc from the extension of link 1 */
      var X = polar(E, 50, q1);
      line(nodes.ext, E, X);
      var r2 = 30, b0 = polar(E, r2, q1), b1 = polar(E, r2, q1 + q2);
      nodes.arc2.setAttribute('d', 'M' + b0.x.toFixed(2) + ' ' + b0.y.toFixed(2) + ' A' + r2 + ' ' + r2 + ' 0 0 ' + (q2 >= 0 ? 0 : 1) + ' ' + b1.x.toFixed(2) + ' ' + b1.y.toFixed(2));
      var p2 = polar(E, r2 + 15, q1 + q2 / 2);
      setAttrs(nodes.t2, { x: p2.x, y: p2.y });

      /* Link length notes, offset to the upper side of each link */
      placeLabel(nodes.l1Label, B, E, q1);
      placeLabel(nodes.l2Label, E, P, q1 + q2);

      nodes.roX.textContent = (P.x - B.x).toFixed(1);
      nodes.roY.textContent = (B.y - P.y).toFixed(1);
      nodes.roT1.textContent = deg(q1).toFixed(1) + '°';
      nodes.roT2.textContent = deg(q2).toFixed(1) + '°';
    }

    function placeLabel(node, a, b, ang) {
      var nx = Math.sin(ang), ny = Math.cos(ang);       // one perpendicular (svg coords)
      if (ny > 0 || (Math.abs(ny) < 1e-3 && nx > 0)) { nx = -nx; ny = -ny; }
      setAttrs(node, { x: (a.x + b.x) / 2 + nx * 24, y: (a.y + b.y) / 2 + ny * 24 });
    }

    function idleGoal(t) {
      if (reduceMotion) return { x: B.x + 95, y: B.y - 150 };
      var s = t / 1000;
      return { x: B.x + 118 * Math.sin(s * 0.45), y: B.y - 128 - 48 * Math.sin(s * 0.9 + 0.6) };
    }

    function frame(t) {
      rafId = 0;
      if (!visible || document.hidden) return;
      var dt = lastT ? Math.min((t - lastT) / 1000, 0.05) : 0.016;
      lastT = t;

      var following = pointerPt && (t - lastPointer < 2500);
      if (following) {
        solve(pointerPt.x, pointerPt.y);
      } else {
        var g = idleGoal(t);
        solve(g.x, g.y);
        nodes.target.classList.remove('is-on');
      }

      var k = reduceMotion ? 1 : 1 - Math.exp(-dt / 0.09);
      q1 = wrap(q1 + wrap(g1 - q1) * k);
      q2 = q2 + (g2 - q2) * k;

      if (Math.abs(q1 - drawn.q1) > 1e-4 || Math.abs(q2 - drawn.q2) > 1e-4) {
        render();
        drawn.q1 = q1; drawn.q2 = q2;
      }
      rafId = requestAnimationFrame(frame);
    }

    function start() {
      if (!rafId && visible) { lastT = 0; rafId = requestAnimationFrame(frame); }
    }

    function toSvg(e) {
      var m = svg.getScreenCTM();
      if (!m) return null;
      var pt = svg.createSVGPoint();
      pt.x = e.clientX; pt.y = e.clientY;
      return pt.matrixTransform(m.inverse());
    }

    function onPointer(e) {
      var p = toSvg(e);
      if (!p) return;
      pointerPt = p;
      lastPointer = performance.now();
      setAttrs(nodes.target, { transform: 'translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ')' });
      nodes.target.classList.add('is-on');
      start();
    }

    hero.addEventListener('pointermove', onPointer, { passive: true });
    hero.addEventListener('pointerdown', onPointer, { passive: true });
    hero.addEventListener('pointerleave', function () {
      lastPointer = 0;
      nodes.target.classList.remove('is-on');
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) start();
      }).observe(svg);
    }
    document.addEventListener('visibilitychange', function () { if (!document.hidden) start(); });

    render();
    start();
  }

  /* ------------------------------------------------------------ */
  function init() {
    var y = $('#year');
    if (y) y.textContent = String(new Date().getFullYear());

    initSheetToggle();
    initMenu();
    initProjects();     // render cards before reveal observes them
    initReveal();
    initScrollSpy();
    initCopy();
    initArm();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
