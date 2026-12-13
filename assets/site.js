// KKYU portfolio — small progressive enhancements. Every page reads fine without this file.
(function () {
  // Case headers: wait for the web font (max 1.2s) so the title doesn't rewrap and shift the page
  (function () {
    var d = document.documentElement, t = document.querySelector('.ch-title');
    var ok = function () { d.classList.add('fonts-ok'); };
    if (!t || !document.fonts || !document.fonts.load) return ok();
    setTimeout(ok, 1200);
    document.fonts.load('700 40px Pretendard', t.textContent).then(ok, ok);
  })();
  // Sticky header: translucent after scrolling
  var header = document.querySelector('.site-header');
  var kvHero = document.querySelector('.kv-hero');
  var darkHeader = header && header.classList.contains('is-dark');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('scrolled', window.scrollY > 8);
      if (darkHeader && kvHero) header.classList.toggle('is-dark', kvHero.getBoundingClientRect().bottom > header.offsetHeight);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Section reveal (content starts visible when JS or IntersectionObserver is missing)
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el, i) {
      var sib = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.style.transitionDelay = Math.min(sib, 5) * 60 + 'ms';
      io.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }
  // Printing, and tools that never scroll, still get every section
  var showAll = function () { items.forEach(function (el) { el.classList.add('in'); }); };
  window.addEventListener('beforeprint', showAll);
  setTimeout(showAll, 4000);

  // Key visual: fit the wordmark to the width, open the band on scroll, Seoul clock
  var kv = document.querySelector('.kv');
  if (kv) {
    var word = kv.querySelector('.kv-word');
    var fit = function () {
      kv.style.setProperty('--fs', '100px');
      var cs = getComputedStyle(kv);
      var avail = kv.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      var wa = word.querySelector('.kv-a');
      var w = (wa && wa.offsetWidth) || word.scrollWidth || 1;
      var fs = Math.max(60, Math.floor(97 * avail / w));
      kv.style.setProperty('--fs', fs + 'px');
      // Split exactly through the middle of the capital letters, measured from the font itself
      var c = document.createElement('canvas').getContext('2d');
      c.font = '900 ' + fs + 'px Archivo';
      var m = c.measureText('H'); // flat cap height, no overshoot from round letters
      if (m.actualBoundingBoxAscent && m.fontBoundingBoxAscent) {
        var cap = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
        var half = (fs - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2;
        var top = half + (m.fontBoundingBoxAscent - m.actualBoundingBoxAscent);
        kv.style.setProperty('--kv-half', (cap / 2).toFixed(1) + 'px');
        kv.style.setProperty('--kv-off', (-top).toFixed(1) + 'px');
        kv.style.setProperty('--kv-off2', (-(top + cap / 2)).toFixed(1) + 'px');
      }
    };
    // FINTECH PATHFINDER is longer: narrow its width axis until it fills the same line
    var fitB = function () {
      var a = kv.querySelector('.kv-a'), b = kv.querySelector('.kv-b');
      if (!a || !b || !a.offsetWidth) return;
      var lo = 62, hi = 125, target = a.offsetWidth;
      for (var k = 0; k < 9; k++) {
        var mid = (lo + hi) / 2;
        kv.style.setProperty('--kv-bs', mid + '%');
        if (b.offsetWidth > target) hi = mid; else lo = mid;
      }
      kv.style.setProperty('--kv-bs', lo.toFixed(1) + '%');
    };
    var fitAll = function () { fit(); fitB(); };
    // Letters change one by one, in a scattered order
    kv.querySelectorAll('.kv-a, .kv-b').forEach(function (el, n) {
      var txt = el.textContent, isB = el.classList.contains('kv-b');
      el.textContent = '';
      for (var i = 0; i < txt.length; i++) {
        var l = document.createElement('span');
        l.className = 'l';
        l.textContent = txt[i] === ' ' ? '\u00a0' : txt[i];
        var r = ((i * 7 + 3) % txt.length) / txt.length; // fixed pseudo-random order, same in both halves
        l.style.setProperty('--t', (isB ? 0.32 : 0.12) + r * 0.42);
        el.appendChild(l);
      }
    });
    fitAll();
    window.addEventListener('resize', fitAll);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll);
  }
  var clock = document.querySelector('[data-clock]');
  if (clock && window.Intl) {
    var fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit', hour12: false });
    var tick = function () { clock.textContent = 'SEOUL ' + fmt.format(new Date()); };
    tick();
    setInterval(tick, 30000);
  }

  // Email copy buttons
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var status = document.getElementById(btn.getAttribute('aria-describedby'));
      var done = function (msg) {
        if (!status) return;
        status.textContent = '';
        requestAnimationFrame(function () { status.textContent = msg; });
        clearTimeout(btn._t);
        btn._t = setTimeout(function () { status.textContent = ''; }, 3000);
      };
      var fallback = function () {
        var code = btn.parentElement && btn.parentElement.querySelector('code');
        if (code && window.getSelection) window.getSelection().selectAllChildren(code);
        done('주소를 선택했습니다. 복사해 주세요');
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done('복사했습니다'); }, fallback);
      } else {
        fallback();
      }
    });
  });

  // Agent map: pick a node to show its detail
  var map = document.querySelector('[data-agent-map]');
  if (map) {
    var nodes = map.querySelectorAll('[data-agent]');
    var panels = document.querySelectorAll('[data-agent-panel]');
    var select = function (id) {
      nodes.forEach(function (n) { n.setAttribute('aria-pressed', n.getAttribute('data-agent') === id ? 'true' : 'false'); });
      panels.forEach(function (p) { p.hidden = p.getAttribute('data-agent-panel') !== id; });
    };
    nodes.forEach(function (n) {
      n.addEventListener('click', function () {
        select(n.getAttribute('data-agent'));
        var panel = document.getElementById(n.getAttribute('aria-controls'));
        if (panel && panel.getBoundingClientRect().top > window.innerHeight * 0.7) {
          var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
          panel.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
        }
      });
    });
    select(map.getAttribute('data-default') || nodes[0].getAttribute('data-agent'));
  }

  // About: reveal the second FP name (First Penguin -> Fintech Pathfinder)
  var fpn = document.querySelector('.fp-names');
  if (fpn) requestAnimationFrame(function () { setTimeout(function () { fpn.classList.add('is-in'); }, 60); });

  // ---------- v6 motion layer ----------
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE = window.matchMedia && matchMedia('(pointer: fine)').matches;
  var root = document.documentElement;
  var add = function (cls, parent) { var d = document.createElement('div'); d.className = cls; (parent || document.body).appendChild(d); return d; };

  // Fixed layers: grain, velocity blur, progress line, depth gauge
  if (!RM) { add('grain').setAttribute('aria-hidden', 'true'); }
  var prog = add('progress'); prog.setAttribute('aria-hidden', 'true');
  var depth = add('depth'); depth.setAttribute('aria-hidden', 'true');
  // Phones: the depth chip shows only while scrolling, so it never sits on text at rest
  var depthIdle; window.addEventListener('scroll', function () { depth.classList.add('is-scrolling'); clearTimeout(depthIdle); depthIdle = setTimeout(function () { depth.classList.remove('is-scrolling'); }, 1200); }, { passive: true });
  depth.innerHTML = '<span>DEPTH</span><span class="depth-line"></span><span class="depth-v">0m</span>';
  var depthV = depth.querySelector('.depth-v');
  // The dive: two fixed water layers crossfade (compositor only) and the gauge steps section by section
  var stops = [].slice.call(document.querySelectorAll('main section, main > header, main .case-section, main .wl-row:not(.wl-row--head)'));
  var MAXD = 200, PIND = 12, stopY = [], stopD = [], lastStep = -1;
  stops.forEach(function (el, i) { stopD.push(Math.round(PIND + (MAXD - PIND) * Math.pow(i / Math.max(6, stops.length - 1), 1.3))); });
  var baseD = stopD.slice();
  // Every page reaches the floor at 200m: the page bottom is the last stop
  var measureStops = function () {
    stopY = stops.map(function (el) { return el.getBoundingClientRect().top + window.scrollY; });
    stopD = baseD.slice();
    // Home: the pin ends at 12m and the sections carry on from there, no jump
    if (pin) {
      var pe = pin.getBoundingClientRect().top + window.scrollY + pinSpan * 0.85 + window.innerHeight * 0.45;
      var ny = [pe], nd = [PIND];
      stopY.forEach(function (yy, k) { if (yy > pe + 1) { ny.push(yy); nd.push(stopD[k]); } });
      stopY = ny; stopD = nd;
    }
    var endY = document.documentElement.scrollHeight - window.innerHeight * 0.55;
    if (!stopY.length || endY > stopY[stopY.length - 1]) { stopY.push(endY); stopD.push(MAXD); }
    else stopD[stopD.length - 1] = MAXD;
  };
  // One depth for one scroll position: the pin counts 0 to 12m, then depth eases between section tops
  var depthAt = function (y, kp) {
    if (kp !== null && kp < 1) return { d: kp * PIND, i: -1 };
    var c = y + window.innerHeight * 0.45 * Math.min(1, y / window.innerHeight), i = -1;
    for (var k = 0; k < stopY.length; k++) if (stopY[k] <= c) i = k;
    if (i < 0) return { d: PIND, i: -1 };
    var d0 = stopD[i], d1 = i + 1 < stopD.length ? stopD[i + 1] : d0, y0 = stopY[i], y1 = i + 1 < stopY.length ? stopY[i + 1] : y0 + 1;
    var t = Math.min(1, Math.max(0, (c - y0) / Math.max(1, y1 - y0)));
    return { d: Math.max(PIND, d0 + (d1 - d0) * t), i: i };
  };
  var pageMaxD = MAXD;
  // The footer already reads 200m: the phone chip steps aside there
  var closeEl = document.querySelector('.close');
  if (closeEl && 'IntersectionObserver' in window) new IntersectionObserver(function (es) { depth.classList.toggle('at-close', es[0].isIntersecting); }, { rootMargin: '0px 0px -30% 0px' }).observe(closeEl);

  // Headlines: split into words that rise out of blur
  if (!RM && 'IntersectionObserver' in window) {
    var heads = document.querySelectorAll('main h1:not(.fp-names), main .title1, main h2.display2, .footer-cta .display2, .case-section > h2');
    var hio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); hio.unobserve(e.target); } });
    }, { threshold: 0.2 });
    heads.forEach(function (h) {
      var i = 0, nodes = Array.prototype.slice.call(h.childNodes);
      nodes.forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            var o = document.createElement('span'); o.className = 'sw';
            var inner = document.createElement('span'); inner.className = 'sw-i'; inner.style.setProperty('--i', i++); inner.textContent = part;
            o.appendChild(inner); frag.appendChild(o);
          });
          h.replaceChild(frag, n);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') {
          var o2 = document.createElement('span'); o2.className = 'sw';
          var in2 = document.createElement('span'); in2.className = 'sw-i'; in2.style.setProperty('--i', i++);
          h.replaceChild(o2, n); in2.appendChild(n); o2.appendChild(in2);
        }
      });
      h.classList.add('split');
      hio.observe(h);
    });
    setTimeout(function () { heads.forEach(function (h) { h.classList.add('is-in'); }); }, 6000);
  }

  // Results: numbers rise in once the band enters
  var rbs = document.querySelectorAll('.case-body .results');
  rbs.forEach(function (rb) { [].forEach.call(rb.children, function (c, i) { c.style.setProperty('--ri', i); }); });
  if (!RM && 'IntersectionObserver' in window) {
    var rio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); rio.unobserve(e.target); } }); }, { threshold: 0.15 });
    rbs.forEach(function (rb) { rio.observe(rb); });
    setTimeout(function () { rbs.forEach(function (rb) { rb.classList.add('is-in'); }); }, 8000);
  } else rbs.forEach(function (rb) { rb.classList.add('is-in'); });

  // Images: curtain reveal
  if (!RM && 'IntersectionObserver' in window) {
    var imgs = document.querySelectorAll('.card-media, .frame--img, .shots img');
    var iio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); iio.unobserve(e.target); } });
    }, { threshold: 0.12 });
    imgs.forEach(function (el) {
      if (el.tagName === 'IMG') { var w = document.createElement('span'); w.className = 'img-reveal img-wrap'; el.parentNode.insertBefore(w, el); w.appendChild(el); el = w; }
      else el.classList.add('img-reveal');
      iio.observe(el);
    });
    window.addEventListener('beforeprint', function () { document.querySelectorAll('.img-reveal').forEach(function (el) { el.classList.add('is-in'); }); });
    setTimeout(function () { document.querySelectorAll('.img-reveal').forEach(function (el) { el.classList.add('is-in'); }); }, 1500);
  }

  // Scroll loop: velocity, progress, depth, pinned key visual, parallax
  var pin = document.querySelector('[data-kv-pin]');
  var pinSpan = 1;
  var measurePin = function () { if (pin) pinSpan = pin.offsetHeight - window.innerHeight + (parseFloat(getComputedStyle(root).getPropertyValue('--web-header-h')) || 64); };
  var swaps = [].slice.call(document.querySelectorAll('.kv-full, .kv-short')), hero = pin && pin.querySelector('.kv-hero');
  var waterK = function () { return window.innerWidth <= 1023 ? 0.5 : 0.56; };
  var measureAll = function () { measurePin(); measureStops(); };
  measureAll(); window.addEventListener('resize', measureAll); window.addEventListener('load', measureAll);
  var photo = document.querySelector('.fp-photo img');
  var lastY = window.scrollY, vel = 0, ticking = false;
  var loop = function () {
    var y = window.scrollY, max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    var p = Math.min(1, y / max);
    vel += ((y - lastY) - vel) * 0.18; lastY = y;
    var v = Math.max(-1, Math.min(1, vel / 60));
    prog.style.setProperty('--p', p.toFixed(4));
    var kp = null;
    if (pin && !RM) {
      // Read everything first, then write
      var r = pin.getBoundingClientRect(), span = pinSpan;
      kp = Math.min(1, Math.max(0, -r.top / Math.max(1, span * 0.85)));
      var hr = hero ? hero.getBoundingClientRect() : r, waterY = hr.top + hr.height * (1 - kp * waterK());
      var cuts = swaps.map(function (el) { var b = el.getBoundingClientRect(); return b.height ? Math.min(b.height, Math.max(0, waterY - b.top)) : -1; });
      pin.style.setProperty('--p', kp.toFixed(4));
      // The word changes exactly where the water passes
      swaps.forEach(function (el, i) { if (cuts[i] >= 0) el.style.setProperty('--cut', cuts[i].toFixed(1) + 'px'); });
    }
    if (depthV) {
      var dd = depthAt(y, kp);
      depthV.textContent = Math.round(dd.d) + 'm';
      depth.style.setProperty('--p', Math.min(1, dd.d / pageMaxD).toFixed(4));
      if (dd.i !== lastStep) { lastStep = dd.i; if (dd.i >= 0) { depth.classList.remove('is-step'); void depth.offsetWidth; depth.classList.add('is-step'); } }
    }
    if (photo && !RM) {
      var pr = photo.parentNode.getBoundingClientRect();
      if (pr.bottom > 0 && pr.top < window.innerHeight) photo.style.transform = 'translateY(' + ((pr.top + pr.height / 2 - window.innerHeight / 2) * -0.12).toFixed(1) + 'px) scale(1.12)';
    }
    if (Math.abs(vel) > 0.05) requestAnimationFrame(loop); else { ticking = false; }
  };
  var kick = function () { if (!ticking) { ticking = true; requestAnimationFrame(loop); } };
  window.addEventListener('scroll', kick, { passive: true });
  window.addEventListener('resize', kick);
  ticking = true; loop();

  if (!RM && FINE) {
    // Cursor follower that grows over cards
    var cur = add('cursor'); cur.setAttribute('aria-hidden', 'true'); cur.innerHTML = '<b>VIEW</b>';
    var cx = 0, cy = 0, tx = 0, ty = 0, moving = false;
    var follow = function () {
      cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
      cur.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
      if (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.3) requestAnimationFrame(follow); else moving = false;
    };
    window.addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY; cur.classList.add('on');
      if (!moving) { moving = true; requestAnimationFrame(follow); }
      var t = e.target.closest && e.target.closest('a.card, .stat, .tl-item--payoff a, .next-case a');
      cur.classList.toggle('big', !!t);
      // Key visual: wordmark halves drift with the pointer
      if (pin) pin.style.setProperty('--kx', ((e.clientX / window.innerWidth) - 0.5).toFixed(3) * 2);
    }, { passive: true });
    document.addEventListener('pointerleave', function () { cur.classList.remove('on'); });

    // Magnetic buttons
    document.querySelectorAll('.btn').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.25).toFixed(1) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.35).toFixed(1) + 'px)';
      });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });

  }

  // Fit display lines to their container width
  var fits = document.querySelectorAll('[data-fit]');
  var fitLines = function () {
    fits.forEach(function (el) {
      el.style.fontSize = '';
      if (el.getAttribute('data-fit') === 'wide' && window.innerWidth < 720) return;
      var box = el.parentElement.clientWidth;
      el.style.display = 'inline-block'; el.style.fontSize = '100px';
      var w = el.offsetWidth; el.style.display = '';
      if (w) el.style.fontSize = Math.floor(100 * box / w * 0.99) + 'px';
    });
  };
  if (fits.length) { fitLines(); window.addEventListener('resize', fitLines); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitLines); }

  // Footer clock with seconds; header hides near the end of the page
  var cf = document.querySelector('[data-clock-full]');
  if (cf && window.Intl) {
    var f2 = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Seoul', weekday: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    var t2 = function () { cf.textContent = f2.format(new Date()).replace(',', '').toUpperCase() + ' KST'; };
    t2(); setInterval(t2, 1000);
  }
  if (header) {
    var hideNearEnd = function () {
      var left = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      header.classList.toggle('hide', left < 300 && window.scrollY > 300);
    };
    window.addEventListener('scroll', hideNearEnd, { passive: true });
  }

  // Work list: filters, list/grid, direction-aware hover, cursor preview
  var wl = document.querySelector('[data-wl]');
  if (wl) {
    var fbtn = document.querySelectorAll('[data-filter]'), vbtn = document.querySelectorAll('[data-view]');
    fbtn.forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-filter');
        fbtn.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        var n = 0;
        wl.querySelectorAll('[data-cat]').forEach(function (el) { var off = k !== 'all' && el.getAttribute('data-cat') !== k; el.classList.toggle('is-off', off); el.inert = off; if (off) el.setAttribute('aria-hidden', 'true'); else { el.removeAttribute('aria-hidden'); if (el.classList.contains('wl-row')) n++; } });
        var st = document.getElementById('wl-status'); if (st) st.textContent = b.textContent.trim() + ' ' + n + '건';
      });
    });
    vbtn.forEach(function (b) {
      b.addEventListener('click', function () {
        vbtn.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        wl.setAttribute('data-view-mode', b.getAttribute('data-view'));
        wl.querySelectorAll('.reveal, .img-reveal').forEach(function (el) { el.classList.add('in', 'is-in'); });
      });
    });
    var pv = null, pvi = null;
    wl.querySelectorAll('a.wl-row').forEach(function (r) {
      r.addEventListener('pointerenter', function (e) {
        var rc = r.getBoundingClientRect();
        r.style.setProperty('--o-y', e.clientY < rc.top + rc.height / 2 ? '50% 0%' : '50% 100%');
        r.classList.add('is-hover');
        var src = r.getAttribute('data-img');
        if (pv && src && FINE && !RM) { pvi.src = src; pv.classList.add('on'); }
      });
      r.addEventListener('pointerleave', function (e) {
        var rc = r.getBoundingClientRect();
        r.style.setProperty('--o-y', e.clientY < rc.top + rc.height / 2 ? '50% 0%' : '50% 100%');
        r.classList.remove('is-hover');
        if (pv) pv.classList.remove('on');
      });
      r.addEventListener('pointermove', function (e) {
        if (!pv) return;
        pv.style.setProperty('--px', (e.clientX + 24) + 'px');
        pv.style.setProperty('--py', (e.clientY - 90) + 'px');
      });
    });
  }

  // Case pages: vertical scroll drives a horizontal strip on wide screens
  var hs = document.querySelector('[data-hs]');
  if (hs && !RM) {
    var track = hs.querySelector('.hs-track'), sticky = hs.querySelector('.hs-sticky');
    var bar = document.createElement('span'); bar.className = 'hs-progress'; bar.setAttribute('aria-hidden', 'true'); sticky.appendChild(bar);
    var dist = 0;
    var setup = function () {
      var wide = window.innerWidth >= 1024;
      hs.classList.toggle('is-h', wide);
      if (!wide) { hs.style.height = ''; track.style.setProperty('--hx', '0px'); return; }
      dist = Math.max(0, track.scrollWidth - window.innerWidth);
      hs.style.height = (sticky.offsetHeight + dist) + 'px';
      move();
    };
    var move = function () {
      if (!hs.classList.contains('is-h')) return;
      var top = hs.getBoundingClientRect().top - (header ? header.offsetHeight : 0);
      var k = Math.min(1, Math.max(0, -top / Math.max(1, dist)));
      track.style.setProperty('--hx', (-k * dist).toFixed(1) + 'px');
      sticky.style.setProperty('--hp', k.toFixed(4));
    };
    setup();
    window.addEventListener('resize', setup);
    window.addEventListener('load', setup);
    hs.querySelectorAll('img').forEach(function (im) { if (!im.complete) im.addEventListener('load', setup); });
    window.addEventListener('scroll', move, { passive: true });
  }
})();

/* v8 · smooth dive: inertial scrolling on mouse/trackpad only (touch and reduced motion keep native scroll) */
(function () {
  if (!window.Lenis) return;
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (RM || !FINE) return;
  var lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95 });
  window.__lenis = lenis;
  var raf = function (t) { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href').slice(1), el = id && document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    var h = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--web-header-h')) || 56;
    lenis.scrollTo(el, { offset: -h, duration: 1.4 });
    history.replaceState(null, '', '#' + id);
  });
})();

/* R1 · manifesto: words fill in reading order as the block crosses the viewport */
(function () {
  var m = document.querySelector('[data-fill]'); if (!m) return;
  var ws = [].slice.call(m.querySelectorAll('.mw'));
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { ws.forEach(function (w) { w.style.setProperty('--f', 1); }); return; }
  var tick = function () {
    var r = m.getBoundingClientRect(), vh = window.innerHeight;
    var p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
    var pos = p * (ws.length + 3);
    ws.forEach(function (w, i) { w.style.setProperty('--f', Math.min(1, Math.max(0, (pos - i) / 3)).toFixed(3)); });
  };
  window.addEventListener('scroll', function () { requestAnimationFrame(tick); }, { passive: true });
  window.addEventListener('resize', tick); tick();
})();

/* Work list: a preview that follows the cursor over each row */
(() => {
  if (!matchMedia('(hover: hover) and (min-width: 1024px)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rows = document.querySelectorAll('a.wl-row .wl-th img');
  if (!rows.length) return;
  const peek = document.createElement('div'); peek.className = 'wl-peek'; peek.setAttribute('aria-hidden', 'true');
  const im = document.createElement('img'); im.alt = ''; peek.appendChild(im); document.body.appendChild(peek);
  let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
  const loop = () => { cx += (x - cx) * .18; cy += (y - cy) * .18; peek.style.left = cx + 'px'; peek.style.top = cy + 'px'; raf = Math.abs(x - cx) + Math.abs(y - cy) > .5 ? requestAnimationFrame(loop) : 0; };
  rows.forEach(t => { const row = t.closest('a.wl-row');
    row.addEventListener('mouseenter', e => { im.src = t.currentSrc || t.src; x = cx = Math.round(window.innerWidth * 0.62); y = cy = e.clientY; peek.classList.add('is-on'); });
    row.addEventListener('mouseleave', () => peek.classList.remove('is-on'));
    row.addEventListener('mousemove', e => { y = e.clientY; if (!raf) raf = requestAnimationFrame(loop); });
  });
})();

/* R2 · case gallery: native swipe, counter and arrow buttons */
(function () {
  document.querySelectorAll('[data-cg]').forEach(function (g) {
    var t = g.querySelector('[data-cg-track]'), items = [].slice.call(t.children), out = g.querySelector('[data-cg-i]');
    var prev = g.querySelector('[data-cg-prev]'), next = g.querySelector('[data-cg-next]');
    var idx = function () {
      var x = t.scrollLeft, best = 0, d = Infinity;
      items.forEach(function (el, i) { var dd = Math.abs(el.offsetLeft - t.offsetLeft - parseFloat(getComputedStyle(t).paddingLeft) - x); if (dd < d) { d = dd; best = i; } });
      if (t.scrollLeft + t.clientWidth >= t.scrollWidth - 4) best = items.length - 1;
      return best;
    };
    var sync = function () { var i = idx(); if (out) out.textContent = String(i + 1).padStart(2, '0'); if (prev) prev.disabled = t.scrollLeft < 4; if (next) next.disabled = t.scrollLeft + t.clientWidth >= t.scrollWidth - 4; };
    var go = function (d) { var i = Math.max(0, Math.min(items.length - 1, idx() + d)); t.scrollTo({ left: items[i].offsetLeft - items[0].offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
    if (prev) prev.addEventListener('click', function () { go(-1); });
    if (next) next.addEventListener('click', function () { go(1); });
    t.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } });
    t.addEventListener('scroll', function () { requestAnimationFrame(sync); }, { passive: true });
    window.addEventListener('resize', sync); sync();
  });
})();

/* R3 · gallery frames: light screenshots get a paper mat */
(function () {
  document.querySelectorAll('.cg-item img').forEach(function (img) {
    var test = function () {
      try {
        var c = document.createElement('canvas'); c.width = 8; c.height = 8;
        var x = c.getContext('2d'); x.drawImage(img, 0, 0, 8, 8);
        var d = x.getImageData(0, 0, 8, 8).data, s = 0;
        for (var i = 0; i < d.length; i += 4) s += (d[i] + d[i + 1] + d[i + 2]) / 3;
        if (s / (d.length / 4) > 165) img.parentNode.classList.add('is-paper');
      } catch (e) {}
    };
    if (img.complete && img.naturalWidth) test(); else img.addEventListener('load', test);
  });
})();
