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

  /* --- pemilih nominal donasi (Saweria) --- */
  var opts = Array.prototype.slice.call(document.querySelectorAll('.amt-opt'));
  var donateBtn = document.getElementById('donateBtn');
  var donateHint = document.getElementById('donateHint');
  var customBox = document.getElementById('customBox');
  var customInput = document.getElementById('customAmount');
  var SAWERIA = 'https://saweria.co/wartamimi';
  var HINT_DETAIL = 'Nominalnya disalin otomatis saat tombol ditekan — tinggal tempel di kolom nominal di halaman Saweria.';
  var HINT_KOSONG = 'Isi nominalnya dulu, misalnya 75000, supaya bisa disalin otomatis.';
  var HINT_GAGAL = 'Penyalinan otomatis tidak diizinkan browser ini. Salin nominalnya manual, lalu tempel di halaman Saweria.';
  var nominal = 5000;
  var MAKS_DIGIT = 7;

  var rupiah = function (n) {
    return 'Rp ' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };
  var setHint = function (teks) {
    if (donateHint) donateHint.textContent = teks;
  };
  var bacaCustom = function () {
    var angka = parseInt(String(customInput && customInput.value || '').replace(/[^\d]/g, ''), 10);
    return isNaN(angka) || angka <= 0 ? -1 : angka;
  };

  var atur = function () {
    if (!donateBtn) return;
    if (nominal === 0) {
      donateBtn.textContent = 'Unduh APK gratis';
      donateBtn.href = '#unduh';
      donateBtn.removeAttribute('target');
      donateBtn.removeAttribute('rel');
      setHint('Tanpa donasi — aplikasinya tetap gratis. Tekan tombol untuk mengunduh APK.');
    } else if (nominal > 0) {
      donateBtn.href = SAWERIA;
      donateBtn.target = '_blank';
      donateBtn.rel = 'noopener';
      donateBtn.textContent = 'Traktir ' + rupiah(nominal) + ' lewat Saweria';
      setHint(HINT_DETAIL);
    } else {
      donateBtn.href = SAWERIA;
      donateBtn.target = '_blank';
      donateBtn.rel = 'noopener';
      donateBtn.textContent = 'Buka Saweria';
      setHint(HINT_KOSONG);
    }
  };

  if (opts.length && donateBtn) {
    var pilih = function (opt) {
      opts.forEach(function (o) { o.setAttribute('aria-checked', 'false'); });
      opt.setAttribute('aria-checked', 'true');
      var nilai = opt.getAttribute('data-amount');
      if (nilai === 'custom') {
        if (customBox) customBox.hidden = false;
        nominal = bacaCustom();
        if (customInput) customInput.focus();
      } else {
        if (customBox) customBox.hidden = true;
        nominal = parseInt(nilai, 10) || 0;
      }
      atur();
    };

    opts.forEach(function (opt, i) {
      opt.addEventListener('click', function () { pilih(opt); });
      opt.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        var next = opts[(i + (e.key === 'ArrowRight' ? 1 : opts.length - 1)) % opts.length];
        next.focus();
        pilih(next);
      });
    });

    if (customInput) {
      customInput.addEventListener('input', function () {
        var bersih = String(customInput.value).replace(/[^\d]/g, '').replace(/^0+/, '').slice(0, MAKS_DIGIT);
        if (bersih !== customInput.value) customInput.value = bersih;
        nominal = bacaCustom();
        atur();
      });
    }

    donateBtn.addEventListener('click', function () {
      if (nominal <= 0) return;
      if (!(navigator.clipboard && navigator.clipboard.writeText)) {
        setHint(HINT_GAGAL);
        return;
      }
      navigator.clipboard.writeText(String(nominal)).then(function () {
        setHint(rupiah(nominal) + ' sudah disalin. Tempel di kolom nominal di halaman Saweria, lalu isi nama dan pesanmu.');
      }, function () {
        setHint(HINT_GAGAL);
      });
    });

    atur();
  }

})();
