// KKYU portfolio — small progressive enhancements. Every page reads fine without this file.
(function () {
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
      var w = word.scrollWidth || 1;
      var fs = Math.max(60, Math.floor(100 * avail / w));
      kv.style.setProperty('--fs', fs + 'px');
      // Split exactly through the middle of the capital letters, measured from the font itself
      var c = document.createElement('canvas').getContext('2d');
      c.font = getComputedStyle(word).fontStretch + ' 900 ' + fs + 'px Archivo';
      c.font = '900 ' + fs + 'px Archivo';
      var m = c.measureText('KKYU');
      if (m.actualBoundingBoxAscent && m.fontBoundingBoxAscent) {
        var cap = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
        var half = (fs - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2;
        var top = half + (m.fontBoundingBoxAscent - m.actualBoundingBoxAscent);
        kv.style.setProperty('--kv-half', (cap / 2).toFixed(1) + 'px');
        kv.style.setProperty('--kv-off', (-top).toFixed(1) + 'px');
        kv.style.setProperty('--kv-off2', (-(top + cap / 2)).toFixed(1) + 'px');
      }
    };
    fit();
    window.addEventListener('resize', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) {
      var band = function () {
        var r = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.6)));
        kv.style.setProperty('--kv-gap', (0.09 + r * 0.12).toFixed(3) + 'em');
      };
      window.addEventListener('scroll', band, { passive: true });
      band();
    }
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
})();
