/* OPhoneLive — interaksi ringan tanpa library */
(function () {
  'use strict';

  /* --- menu HP --- */
  var burger = document.getElementById('burger');
  var drawer = document.getElementById('drawer');
  var scrim = document.getElementById('scrim');
  if (burger && drawer) {
    var tutup = function () {
      drawer.hidden = true;
      if (scrim) scrim.hidden = true;
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', 'Buka menu');
    };
    burger.addEventListener('click', function () {
      var buka = drawer.hidden;
      drawer.hidden = !buka;
      if (scrim) scrim.hidden = !buka;
      burger.setAttribute('aria-expanded', String(buka));
      burger.setAttribute('aria-label', buka ? 'Tutup menu' : 'Buka menu');
    });
    drawer.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') tutup();
    });
    if (scrim) {
      scrim.addEventListener('click', tutup);
      scrim.addEventListener('touchmove', tutup);
    }
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') tutup();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 900) tutup();
    });
  }

  /* --- garis nav saat digulir --- */
  var nav = document.getElementById('nav');
  var onScroll = function () {
    if (!nav) return;
    nav.style.boxShadow = window.scrollY > 8 ? '0 12px 30px -18px rgba(0,0,0,.9)' : 'none';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* --- subtitle demo: sorot kata berurutan --- */
  var kata = document.querySelectorAll('.sub-cap .word');
  if (kata.length) {
    var urutan = 0;
    setInterval(function () {
      for (var i = 0; i < kata.length; i++) kata[i].classList.remove('on');
      var a = urutan % kata.length;
      var b = (urutan + 1) % kata.length;
      kata[a].classList.add('on');
      kata[b].classList.add('on');
      urutan = (urutan + 2) % kata.length;
    }, 1400);
  }

  /* --- teks caption di mockup HP berganti --- */
  var cap = document.querySelector('.pv-caption span');
  if (cap) {
    var baris = [
      'selamat malam semuanya',
      'terima kasih sudah mampir',
      'kita mulai dari episode 12'
    ];
    var n = 0;
    setInterval(function () {
      n = (n + 1) % baris.length;
      cap.style.opacity = '0';
      setTimeout(function () {
        cap.textContent = baris[n];
        cap.style.opacity = '1';
      }, 320);
    }, 3500);
  }

})();
