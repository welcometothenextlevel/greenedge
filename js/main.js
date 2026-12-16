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

  /* Quote form */
  var form = $('form.q');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = $('button', form), msg = $('.msg', form);
    msg.textContent = '';
    btn.disabled = true;
    btn.textContent = 'Sending';
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (res) {
        if (!res.ok) throw new Error(res.status);
        var done = document.createElement('div');
        done.className = 'done';
        done.tabIndex = -1;
        done.setAttribute('role', 'status');
        done.innerHTML = '<h3>Thanks, your request has been sent.</h3><p>We will call you back to talk through the job. If it is urgent, call <a href="tel:+61447233448">0447 233 448</a>.</p>';
        form.replaceWith(done);
        done.focus();
      })
      .catch(function () {
        btn.disabled = false;
        btn.textContent = 'Send my request';
        msg.textContent = 'Sorry, that did not send. Please call 0447 233 448 or try again.';
      });
  });
})();
