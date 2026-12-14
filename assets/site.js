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
  var grid = document.getElementById('film-grid');
  (window.FILMS || []).forEach(function (f) {
    var el = document.createElement('div');
    if (!f.src) {
      el.className = 'film soon';
      el.textContent = f.title || 'Coming soon';
    } else {
      el.className = 'film rv';
      el.setAttribute('data-play', f.src);
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      el.innerHTML = (f.poster ? '<img loading="lazy" alt="" src="' + f.poster + '">' : '') +
        '<div class="cap"><b>' + f.title + '</b>' + (f.topic || '') + '</div>';
    }
    grid.appendChild(el);
  });

  // video modal
  var modal = document.getElementById('modal'), mv = modal.querySelector('video');
  function openV(src) { mv.src = src; modal.classList.add('open'); mv.play().catch(function () {}); }
  function closeV() { mv.pause(); mv.removeAttribute('src'); mv.load(); modal.classList.remove('open'); }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-play]');
    if (t) { e.preventDefault(); openV(t.getAttribute('data-play')); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeV();
    if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.hasAttribute('data-play')) {
      e.preventDefault(); openV(document.activeElement.getAttribute('data-play'));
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
