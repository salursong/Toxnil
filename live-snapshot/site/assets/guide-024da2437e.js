/* menus on the health guides and About; they work like the home page's */
(function () {
  var nav = document.querySelector('.nav'), btn = document.querySelector('.menu-btn'), items = [].slice.call(document.querySelectorAll('.nav-item'));
  if (!nav || !btn) return;
  function show(item, on) {
    items.forEach(function (i) {
      var open = on && i === item;
      i.querySelector('.mega').hidden = !open;
      i.querySelector('.nav-link').setAttribute('aria-expanded', open);
    });
  }
  items.forEach(function (i) {
    var b = i.querySelector('.nav-link');
    i.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && innerWidth > 999) show(i, true); });
    i.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && innerWidth > 999) show(i, false); });
    b.addEventListener('click', function (e) { show(i, e.pointerType === 'mouse' && innerWidth > 999 || b.getAttribute('aria-expanded') !== 'true'); });
  });
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', open);
    btn.querySelector('path').setAttribute('d', open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16');
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') show(null, false); });
  document.addEventListener('click', function (e) { if (!e.target.closest('.nav-item')) show(null, false); });
  // the free shipping offer is for India only
  try {
    if (!/^Asia\/(Kolkata|Calcutta)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone)) document.querySelectorAll('.announce .m > span:first-child').forEach(function (s) { s.remove(); });
  } catch (e) {}
})();
