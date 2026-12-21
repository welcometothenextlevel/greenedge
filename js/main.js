(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* Menu */
  var burger = $('.burger'), nav = $('.nav'), subBtn = $('.nav button'), sub = $('.sub');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (!open) setSub(false);
  }
  function setSub(open) {
    sub.classList.toggle('open', open);
    subBtn.setAttribute('aria-expanded', open);
  }
  burger.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  subBtn.addEventListener('click', function () { setSub(!sub.classList.contains('open')); });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.top')) { setMenu(false); setSub(false); }
    else if (!e.target.closest('.nav') && !e.target.closest('.burger')) { setSub(false); }
  });
  $$('.nav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); setSub(false); }); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (sub.classList.contains('open')) { setSub(false); subBtn.focus(); }
    else if (nav.classList.contains('open')) { setMenu(false); burger.focus(); }
  });

  /* Fade in on scroll */
  var items = $$('.r');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (i) { io.observe(i); });
  } else { items.forEach(function (i) { i.classList.add('in'); }); }

  /* Quote form: opens WhatsApp with the details filled in. The visitor still presses send there. */
  var form = $('form.q');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = function (n) { return form.elements[n].value.trim(); };
    var text = 'Hi Greenedge, I would like a quote.\n\nName: ' + v('name') + '\nPhone: ' + v('phone') +
      '\nSuburb: ' + v('suburb') + '\nService: ' + v('service') + '\n\n' + v('text');
    var url = form.action + '?text=' + encodeURIComponent(text);
    var win = window.open(url, '_blank');
    if (win) win.opener = null; else location.href = url;
    var done = document.createElement('div');
    done.className = 'done';
    done.tabIndex = -1;
    done.setAttribute('role', 'status');
    done.innerHTML = '<h3>One more step: press send in WhatsApp.</h3><p>Your details are filled in there, and you can add photos. If WhatsApp did not open, <a target="_blank" rel="noopener">open it here</a> or call <a href="tel:+61447233448">0447 233 448</a>.</p>';
    $('a', done).href = url;
    form.replaceWith(done);
    done.focus();
  });
})();
