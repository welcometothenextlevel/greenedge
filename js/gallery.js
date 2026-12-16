(function () {
  'use strict';
  var items = [].slice.call(document.querySelectorAll('.gal li'));
  var btns = [].slice.call(document.querySelectorAll('.filters button'));
  var count = document.querySelector('.count');
  var box = document.querySelector('.box'), img = box.querySelector('img'), cap = box.querySelector('.cap');
  var shown = items, at = 0, startX = null;

  /* Filter. gallery.html#colorbond opens with that filter on. */
  function filter(key) {
    if (!btns.some(function (b) { return b.dataset.f === key; })) key = 'all';
    btns.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.f === key); });
    shown = items.filter(function (li) {
      var on = key === 'all' || li.dataset.t.split(' ').indexOf(key) > -1;
      li.hidden = !on;
      if (on) li.classList.add('in');
      return on;
    });
    count.textContent = shown.length + (shown.length === 1 ? ' photo' : ' photos');
  }
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      filter(b.dataset.f);
      history.replaceState(null, '', b.dataset.f === 'all' ? location.pathname + location.search : '#' + b.dataset.f);
    });
  });
  function fromHash() { if (location.hash !== '#quote' && location.hash !== '#main') filter(location.hash.slice(1) || 'all'); }
  window.addEventListener('hashchange', fromHash);
  fromHash();

  /* Lightbox */
  function show(i) {
    at = (i + shown.length) % shown.length;
    var a = shown[at].querySelector('a'), t = a.querySelector('img');
    img.src = a.href;
    img.alt = t.alt;
    cap.textContent = shown[at].querySelector('figcaption').textContent + ' (' + (at + 1) + ' of ' + shown.length + ')';
  }
  items.forEach(function (li) {
    li.querySelector('a').addEventListener('click', function (e) {
      if (!box.showModal || e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      show(shown.indexOf(li));
      box.showModal();
      document.documentElement.style.overflow = 'hidden';
    });
  });
  box.addEventListener('close', function () {
    document.documentElement.style.overflow = '';
    shown[at].querySelector('a').focus();
  });
  box.querySelector('.close').addEventListener('click', function () { box.close(); });
  box.querySelector('.prev').addEventListener('click', function () { show(at - 1); });
  box.querySelector('.next').addEventListener('click', function () { show(at + 1); });
  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });
  img.addEventListener('pointerdown', function (e) { startX = e.clientX; });
  img.addEventListener('pointerup', function (e) {
    if (startX === null) return;
    var d = e.clientX - startX; startX = null;
    if (Math.abs(d) > 45) show(at + (d < 0 ? 1 : -1));
  });
  img.addEventListener('dragstart', function (e) { e.preventDefault(); });
})();
