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

  // reveal on scroll
  var rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { threshold: 0.12 });
    rv.forEach(function (el) { io.observe(el); });
  } else { rv.forEach(function (el) { el.classList.add('in'); }); }
})();
