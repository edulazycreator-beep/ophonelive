/* OPhoneLive — interaksi ringan tanpa library */
(function () {
  'use strict';

  var kurangiGerak = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

  /* --- gulir halus untuk semua tautan anchor --- */
  var nav = document.getElementById('nav');
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.charAt(0) !== '#' || href.length < 2) return;
    if (a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    var tujuan = document.getElementById(href.slice(1));
    if (!tujuan) return;
    e.preventDefault();
    var tinggi = nav ? nav.getBoundingClientRect().height : 0;
    var atas = href === '#utama' ? 0 : tujuan.getBoundingClientRect().top + window.pageYOffset - tinggi - 12;
    window.scrollTo({ top: Math.max(0, atas), behavior: kurangiGerak ? 'auto' : 'smooth' });
    if (window.history && window.history.pushState) window.history.pushState(null, '', href);
  });

  window.addEventListener('popstate', function () {
    var id = (location.hash || '').slice(1);
    if (!id) return;
    var tujuan = document.getElementById(id);
    if (!tujuan) return;
    var tinggi = nav ? nav.getBoundingClientRect().height : 0;
    var atas = Math.max(0, tujuan.getBoundingClientRect().top + window.pageYOffset - tinggi - 12);
    window.scrollTo({ top: atas, behavior: kurangiGerak ? 'auto' : 'smooth' });
  });

  /* --- elemen muncul bertahap saat digulir --- */
  /* hero tidak ikut: elemen di layar pertama harus tampil seketika (LCP) */
  var PILIH = '.stat, .sec-head, .card, .src, .split-copy > *, .sub-demo, .steps li, .dl-copy > *, .spec > div, details, .don';
  var simpul = document.querySelectorAll(PILIH);
  if (simpul.length && !kurangiGerak && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('reveal-on');
    var hitung = new Map();
    Array.prototype.forEach.call(simpul, function (el) {
      var induk = el.parentNode;
      var ke = hitung.get(induk) || 0;
      hitung.set(induk, ke + 1);
      el.setAttribute('data-reveal', '');
      el.style.setProperty('--d', String(Math.min(ke, 5)));
    });
    var pengamat = new IntersectionObserver(function (entri) {
      entri.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        pengamat.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });
    Array.prototype.forEach.call(simpul, function (el) {
      if (el.getBoundingClientRect().bottom < 0) el.classList.add('is-in');
      else pengamat.observe(el);
    });
  }

  /* --- QRIS: tertutup dulu, terhapus dengan sapuan saat tombol ditekan --- */
  var qrBox = document.getElementById('qrBox');
  var qrBtn = document.getElementById('qrBtn');
  if (qrBox && qrBtn) {
    qrBtn.addEventListener('click', function () {
      if (qrBox.classList.contains('is-on')) return;
      qrBtn.setAttribute('aria-expanded', 'true');
      qrBox.classList.add('is-on');
      try { qrBox.focus({ preventScroll: true }); } catch (err) { qrBox.focus(); }
    });
    /* jaring pengaman: begitu sapuan selesai, penutup dibuang total dari tampilan */
    var qrVeil = qrBox.querySelector('.qr-veil');
    var qrSweep = qrBox.querySelector('.qr-sweep');
    if (qrVeil) {
      qrVeil.addEventListener('animationend', function () {
        qrVeil.hidden = true;
        if (qrSweep) qrSweep.hidden = true;
      });
    }
  }

  /* --- dialog donasi --- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-dlg]'), function (tombol) {
    tombol.addEventListener('click', function () {
      var dlg = document.getElementById(tombol.getAttribute('data-dlg'));
      if (!dlg || typeof dlg.showModal !== 'function') return;
      if (dlg.open) return;
      dlg.showModal();
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll('dialog.dlg'), function (dlg) {
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg) dlg.close();
    });
  });

  /* --- salin nomor DANA --- */
  var salin = document.getElementById('copyDana');
  var danaHint = document.getElementById('danaHint');
  var danaNum = document.getElementById('danaNum');
  if (salin && danaNum) {
    var pesan = function (teks) {
      if (!danaHint) return;
      danaHint.textContent = teks;
      clearTimeout(pesan._t);
      pesan._t = setTimeout(function () { danaHint.textContent = ''; }, 3000);
    };
    var nomor = danaNum.textContent.replace(/\s+/g, '');
    salin.addEventListener('click', function () {
      var gagal = function () { pesan('Salin manual: ' + nomor); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(nomor).then(function () {
          pesan('Nomor ' + nomor + ' sudah disalin.');
        }, gagal);
      } else {
        gagal();
      }
    });
  }

  /* --- garis nav saat digulir --- */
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
