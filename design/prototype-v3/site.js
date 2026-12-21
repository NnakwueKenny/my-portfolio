(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  function all(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }

  /* Light and dark. Light is the first view; the choice is remembered on this device. */
  var modeBtn = document.getElementById('mode');
  function setMode(mode) {
    root.setAttribute('data-mode', mode);
    modeBtn.setAttribute('aria-pressed', String(mode === 'dark'));
    modeBtn.setAttribute('aria-label', mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }
  var saved = null;
  try { saved = localStorage.getItem('kn-mode'); } catch (e) {}
  setMode(saved === 'dark' ? 'dark' : 'light');
  modeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-mode') === 'dark' ? 'light' : 'dark';
    setMode(next);
    try { localStorage.setItem('kn-mode', next); } catch (e) {}
  });

  /* The time in Lagos, so a remote team can see when Kene is awake. */
  function tick() {
    try {
      var t = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Lagos' }).format(new Date());
      all('.lagos').forEach(function (el) { el.textContent = t + ' local time'; });
    } catch (e) {}
  }
  tick();
  setInterval(tick, 30000);

  /* Sections fade up the first time they come into view on each visit to a page. */
  var io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });
  }
  function reveal(scope) {
    all('.rv', scope).forEach(function (el) {
      if (!io || reduce.matches) { el.classList.add('in'); return; }
      el.classList.remove('in');
      io.observe(el);
    });
    all('.ld', scope).forEach(function (el, i) { el.style.setProperty('--i', i); });
  }

  /* Header and menu. */
  var top = document.querySelector('.top');
  var lastY = window.scrollY;
  var menu = document.getElementById('menu');
  var menuBtn = document.getElementById('menuBtn');
  function closeMenu() {
    menu.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open menu');
    document.body.style.overflow = '';
  }
  menuBtn.addEventListener('click', function () {
    if (menu.hidden) {
      menu.hidden = false;
      menuBtn.setAttribute('aria-expanded', 'true');
      menuBtn.setAttribute('aria-label', 'Close menu');
      document.body.style.overflow = 'hidden';
    } else { closeMenu(); }
  });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
  window.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) closeMenu(); });

  /* Project frames. */
  var ICONS = {
    desktop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="12" rx="1.8"/><path d="M9 20h6M12 16.5V20"/></svg>',
    tablet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="3" width="13" height="18" rx="2"/><path d="M11 18h2"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7.5" y="3" width="9" height="18" rx="2"/><path d="M11 18h2"/></svg>'
  };
  var KEYS = { desktop: 'd', tablet: 't', phone: 'p' };
  var tiles = [];
  var near = null;

  all('.tile').forEach(function (tile) {
    var t = {
      el: tile,
      id: tile.getAttribute('data-p'),
      devs: (tile.getAttribute('data-devs') || 'desktop,tablet,phone').split(','),
      stage: tile.querySelector('.stage'),
      floor: tile.querySelector('.floor'),
      frame: tile.querySelector('.frame'),
      screen: tile.querySelector('.screen'),
      img: tile.querySelector('.screen img'),
      group: tile.querySelector('.devices'),
      dev: null, y: 0, target: 0, loaded: false, near: false, ready: false
    };

    function size() {
      var W = t.floor.clientWidth, H = t.floor.clientHeight;
      if (!W) return;
      var w = t.dev === 'desktop' ? W : t.dev === 'tablet' ? Math.min(W, H * 0.82) : Math.min(W, H * 0.54);
      t.frame.style.width = Math.round(w) + 'px';
      t.frame.setAttribute('data-d', t.dev);
    }

    function show(src) {
      var pre = new Image();
      pre.onload = function () {
        t.img.src = src;
        t.img.style.opacity = '1';
        t.loaded = true;
        t.y = 0;
        t.img.style.transform = 'translate3d(0,0,0)';
        schedule();
      };
      t.img.style.opacity = '0';
      pre.src = src;
    }

    function setDev(dev, force) {
      if (t.dev === dev && !force) return;
      t.dev = dev;
      all('button', t.group).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-d') === dev)); });
      size();
      if (t.near) show('../../public/images/v3/' + t.id + '-' + KEYS[dev] + '.jpg');
    }

    if (t.devs.length > 1) {
      t.devs.forEach(function (dev) {
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('data-d', dev);
        b.setAttribute('aria-label', dev.charAt(0).toUpperCase() + dev.slice(1));
        b.setAttribute('aria-pressed', 'false');
        b.innerHTML = ICONS[dev];
        b.addEventListener('click', function () { setDev(dev); });
        t.group.appendChild(b);
      });
    } else { t.group.hidden = true; }

    t.size = size;
    t.wake = function () {
      if (t.near) return;
      t.near = true;
      show('../../public/images/v3/' + t.id + '-' + KEYS[t.dev] + '.jpg');
    };
    /* Called when the tile's page is shown: a hidden page has no width to measure. */
    t.enter = function () {
      if (!t.ready) {
        t.ready = true;
        /* Every frame opens on the desktop view. */
        setDev(tile.getAttribute('data-dev') || 'desktop', true);
      } else { size(); }
      if (near && !t.near) near.observe(t.el); else t.wake();
    };
    tiles.push(t);
  });

  if ('IntersectionObserver' in window) {
    near = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        tiles.forEach(function (t) { if (t.el === en.target) t.wake(); });
        near.unobserve(en.target);
      });
    }, { rootMargin: '700px 0px' });
  }

  /* As the page scrolls, each captured site moves inside its frame. */
  var ticking = false;
  function schedule() { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }
  function paint() {
    ticking = false;
    var vh = window.innerHeight, moving = false;
    tiles.forEach(function (t) {
      if (!t.loaded || !t.img.naturalWidth || !t.el.offsetParent) return;
      var r = t.stage.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      var sw = t.screen.clientWidth, sh = t.screen.clientHeight;
      var max = Math.max(0, t.img.naturalHeight * sw / t.img.naturalWidth - sh);
      /* Hold each site at its top until its frame reaches the header, then move as the frame scrolls away. */
      var p = (96 - r.top) / (r.height * 0.9);
      p = Math.max(0, Math.min(1, p));
      t.target = reduce.matches ? 0 : -p * max;
      t.y += (t.target - t.y) * 0.14;
      if (Math.abs(t.target - t.y) < 0.4) t.y = t.target; else moving = true;
      t.img.style.transform = 'translate3d(0,' + t.y.toFixed(1) + 'px,0)';
    });
    if (moving) schedule();
  }

  function onScroll() {
    var y = window.scrollY;
    top.classList.toggle('scrolled', y > 8);
    if (menu.hidden) top.classList.toggle('hide', y > lastY && y > 360);
    lastY = y;
    schedule();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { tiles.forEach(function (t) { if (t.ready) t.size(); }); schedule(); }, 120);
  });

  /* Pages. Each page is a section; the address after the # says which one is open. */
  var views = {};
  all('.view').forEach(function (v) { views[v.getAttribute('data-view')] = v; });
  var current = null, busy = false, queued = null;
  var curtain = document.querySelector('.curtain');

  function wanted() {
    var name = location.hash.replace('#', '');
    return views[name] ? name : 'home';
  }

  function open(name) {
    var next = views[name];
    if (current && current !== next) current.hidden = true;
    next.hidden = false;
    current = next;
    document.body.setAttribute('data-view', name);
    var section = next.getAttribute('data-nav') || name;
    all('.nav a, .menu a').forEach(function (a) {
      if (a.getAttribute('href') === '#' + section) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    lastY = 0;
    top.classList.remove('hide');
    reveal(next);
    reveal(document.querySelector('.closing'));
    tiles.forEach(function (t) { if (next.contains(t.el)) t.enter(); });
    schedule();
  }

  function go(name) {
    if (views[name] === current) { window.scrollTo({ top: 0, behavior: reduce.matches ? 'instant' : 'smooth' }); return; }
    if (reduce.matches || !current) { open(name); return; }
    if (busy) { queued = name; return; }
    busy = true;
    curtain.className = 'curtain up';
    setTimeout(function () {
      open(name);
      curtain.className = 'curtain out';
      setTimeout(function () {
        curtain.className = 'curtain';
        busy = false;
        if (queued) { var q = queued; queued = null; go(q); }
      }, 620);
    }, 560);
  }

  window.addEventListener('hashchange', function () { go(wanted()); });
  /* A link to the page already open still answers: it returns to the top. */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (a && views[a.getAttribute('href').slice(1)] === current) go(a.getAttribute('href').slice(1));
  });
  open(wanted());
  onScroll();

  /* The contact form. This prototype has nowhere to send, and says so rather than pretending. */
  var form = document.getElementById('contactForm');
  if (form) {
    var note = document.getElementById('formNote');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var missing = 0;
      all('input, textarea', form).forEach(function (f) {
        var bad = !f.value.trim() || (f.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.value.trim()));
        f.parentNode.classList.toggle('bad', bad);
        if (bad) missing++;
      });
      note.textContent = missing
        ? 'Fill in the highlighted ' + (missing === 1 ? 'field' : 'fields') + ' and try again.'
        : 'Nothing was sent: this is the prototype. On the live site this message goes to Kene’s inbox.';
    });
    form.addEventListener('input', function (e) { e.target.parentNode.classList.remove('bad'); });
  }

  /* Copy the address: many readers have no mail app wired to mailto. */
  all('.copy').forEach(function (copy) {
    var email = copy.parentNode.querySelector('.email');
    copy.addEventListener('click', function () {
      var address = email.textContent.trim();
      var done = function () { copy.textContent = 'Copied'; setTimeout(function () { copy.textContent = 'Copy address'; }, 1800); };
      var fallback = function () {
        var range = document.createRange();
        range.selectNodeContents(email);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        copy.textContent = 'Selected, now copy';
        setTimeout(function () { copy.textContent = 'Copy address'; }, 2400);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(address).then(done, fallback);
      else fallback();
    });
  });
})();
