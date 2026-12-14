(function () {
  // sticky nav border + active link
  var nav = document.querySelector('header.nav');
  var links = Array.prototype.slice.call(document.querySelectorAll('nav.links a'));
  function onScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 10);
    var pos = window.scrollY + 120, cur = null;
    links.forEach(function (a) {
      var s = document.querySelector(a.getAttribute('href'));
      if (s && s.offsetTop <= pos) cur = a;
    });
    links.forEach(function (a) { a.classList.toggle('on', a === cur); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // mobile menu
  var btn = document.querySelector('.menu-btn'), menu = document.getElementById('links');
  btn.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  links.forEach(function (a) { a.addEventListener('click', function () { menu.classList.remove('open'); btn.setAttribute('aria-expanded', false); }); });

  // films grid
  var wrapF = document.getElementById('film-series');
  function tile(f, hidden) {
    var el = document.createElement('div');
    el.className = 'film' + (hidden ? ' more' : ' rv');
    el.setAttribute('data-play', f.src);
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.setAttribute('aria-label', 'Play ' + f.title);
    el.innerHTML = '<img loading="lazy" alt="" src="' + f.poster + '">' +
      '<div class="cap"><b>' + f.title + '</b>' + (f.topic || '') + '</div>';
    return el;
  }
  (window.FILM_SERIES || []).forEach(function (s) {
    var box = document.createElement('div');
    box.className = 'series';
    box.innerHTML = '<div class="series-head rv"><h3>' + s.name + '</h3><span class="mono">' + s.films.length +
      (s.films.length === 1 ? ' film' : ' films') + '</span><p>' + s.note + '</p></div>';
    var grid = document.createElement('div');
    grid.className = 'films';
    s.films.forEach(function (f, i) { grid.appendChild(tile(f, i >= s.show)); });
    box.appendChild(grid);
    if (s.films.length > s.show) {
      var b = document.createElement('button');
      b.className = 'btn btn-ghost more-btn';
      b.type = 'button';
      b.textContent = 'All ' + s.films.length + ' films';
      b.setAttribute('aria-expanded', 'false');
      b.addEventListener('click', function () {
        var open = grid.classList.toggle('all');
        b.setAttribute('aria-expanded', open);
        b.textContent = open ? 'Show fewer' : 'All ' + s.films.length + ' films';
        if (!open) box.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      box.appendChild(b);
    }
    wrapF.appendChild(box);
  });

  // video modal
  var modal = document.getElementById('modal'), mv = modal.querySelector('video'), mi = modal.querySelector('img');
  var lastFocus = null;
  function openV(src) { lastFocus = document.activeElement; modal.classList.remove('img'); mv.src = src; modal.classList.add('open'); mv.play().catch(function () {}); }
  function openI(src, alt) { lastFocus = document.activeElement; modal.classList.add('img', 'open'); mi.src = src; mi.alt = alt || ''; }
  function closeV() {
    mv.pause(); mv.removeAttribute('src'); mv.load(); mi.removeAttribute('src');
    modal.classList.remove('open', 'img');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  // images marked data-zoom open full size
  document.querySelectorAll('img[data-zoom]').forEach(function (im) {
    im.setAttribute('tabindex', '0');
    im.setAttribute('role', 'button');
  });
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-play]');
    if (t) { e.preventDefault(); openV(t.getAttribute('data-play')); return; }
    var z = e.target.closest('img[data-zoom]');
    if (z) { e.preventDefault(); openI(z.getAttribute('data-zoom') || z.getAttribute('src'), z.getAttribute('alt')); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeV();
    var a = document.activeElement;
    if ((e.key === 'Enter' || e.key === ' ') && a) {
      if (a.hasAttribute('data-play')) { e.preventDefault(); openV(a.getAttribute('data-play')); }
      else if (a.hasAttribute('data-zoom')) { e.preventDefault(); openI(a.getAttribute('data-zoom') || a.getAttribute('src'), a.getAttribute('alt')); }
    }
  });
  modal.querySelector('.x').addEventListener('click', closeV);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeV(); });

  // lazy videos: load and play only while visible
  var lazyV = document.querySelectorAll('video[data-src]');
  function vis(v, on) {
    if (on) { if (!v.src) v.src = v.getAttribute('data-src'); var p = v.play(); if (p) p.catch(function () {}); }
    else if (v.src) v.pause();
  }
  if ('IntersectionObserver' in window) {
    var vio = new IntersectionObserver(function (es) { es.forEach(function (x) { vis(x.target, x.isIntersecting); }); }, { rootMargin: '200px 0px' });
    lazyV.forEach(function (v) { vio.observe(v); });
  } else { lazyV.forEach(function (v) { v.src = v.getAttribute('data-src'); }); }

  // simple tab groups (game kits)
  function tabs(btnSel, attr, panelAttr) {
    var btns = document.querySelectorAll(btnSel);
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        btns.forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
        document.querySelectorAll('[' + panelAttr + ']').forEach(function (p) {
          var show = p.getAttribute(panelAttr) === b.getAttribute(attr);
          p.hidden = !show; p.classList.toggle('on', show);
        });
      });
    });
  }
  tabs('.kt', 'data-kit', 'data-panel');

  // Blender → film compare slider
  var CMP = {
    mv: { l: 'Blender', r: 'Final film', pairs: [
      ['10-beam-lock', 'A map locks into the beam'], ['05-beam-symbols', 'Reading symbols on the beam'], ['08-tower-base', 'The tower platform behind the speaker'],
      ['04-distant-tower', 'Telescope view of the tower base'], ['07-basket-row', 'Sorting into baskets'], ['06-division-model', 'Setting out groups and pieces'], ['09-platform', 'The crew at the stair landing']],
      a: 'blender', b: 'final', pre: 'math' },
    sw: { l: 'Blender', r: 'Work in progress', pairs: [
      ['04-lamp-and-planet', 'The striped planet beside the lamp'], ['07-robot-orbit', 'The robot circles the instructor'], ['09-inner-planets', 'Pointing toward the inner planets'],
      ['05-striped-planet', 'Model planet in the pupil’s hands'], ['06-orbital-motion', 'Demonstrating the arc of an orbit'], ['08-robot-spin', 'The robot spins near the telescope'], ['10-robot-return', 'Robot returns to the instructor']],
      a: 'blender', b: 'wip', pre: 'space' },
    br: { l: 'Location plate', r: 'Work in progress', pairs: [
      ['04-court', 'A wide view of the sports court'], ['01-entrance', 'The entrance gate and a new arrival'], ['02-courtyard', 'Running across the courtyard'],
      ['03-classroom', 'Classroom clock and raised hands'], ['05-catch', 'Celebrating a catch by the court']],
      a: 'plate', b: 'wip', pre: 'brazil' }
  };
  var cmp = document.getElementById('cmp');
  if (cmp) {
    var ia = cmp.querySelector('.ca'), ib = cmp.querySelector('.cb'), rng = cmp.querySelector('input'),
      th = document.getElementById('cmpThumbs'), cap = document.getElementById('cmpCap'),
      L = document.getElementById('cmpL'), R = document.getElementById('cmpR'), cur = 'mv';
    function src(set, id, k) { return 'assets/img/v2/cmp/' + set.pre + '-' + id + '-' + k + '.jpg'; }
    function show(i) {
      var set = CMP[cur], p = set.pairs[i];
      ia.src = src(set, p[0], set.a); ib.src = src(set, p[0], set.b);
      cap.textContent = p[1];
      th.querySelectorAll('button').forEach(function (b, j) { b.classList.toggle('on', j === i); });
    }
    function load(key) {
      cur = key; var set = CMP[key]; L.textContent = set.l; R.textContent = set.r; th.innerHTML = '';
      set.pairs.forEach(function (p, i) {
        var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', p[1]);
        b.innerHTML = '<img loading="lazy" alt="" src="' + src(set, p[0], set.b) + '">';
        b.addEventListener('click', function () { show(i); });
        th.appendChild(b);
      });
      show(0);
    }
    rng.addEventListener('input', function () { cmp.style.setProperty('--p', rng.value + '%'); });
    document.querySelectorAll('.bt').forEach(function (b) {
      b.addEventListener('click', function () {
        document.querySelectorAll('.bt').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
        load(b.getAttribute('data-bl'));
      });
    });
    load('mv');
  }

  // reveal on scroll
  var rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { threshold: 0.12 });
    rv.forEach(function (el) { io.observe(el); });
  } else { rv.forEach(function (el) { el.classList.add('in'); }); }
})();
