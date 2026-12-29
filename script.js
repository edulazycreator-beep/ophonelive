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
  var PILIH = '.stat, .sec-head, .promo, .card, #input .inv, .grp, .plan, .split-copy > *, .sub-shot, .steps li, .dl-copy > *, .spec > div, details, .shot, .pasang li';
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

  /* --- form kritik & saran dikirim lewat WhatsApp --- */
  var kForm = document.getElementById('kritikForm');
  if (kForm) {
    var kPesan = document.getElementById('kPesan');
    var kHitung = document.getElementById('kHitung');
    var kStatus = document.getElementById('kritikStatus');
    var WA_NOMOR = '6737126597';
    var kabar = function (teks) { if (kStatus) kStatus.textContent = teks; };
    if (kPesan && kHitung) {
      var hitungPesan = function () { kHitung.textContent = String(kPesan.value.length); };
      kPesan.addEventListener('input', hitungPesan);
      hitungPesan();
    }
    kForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var nama = (kForm.elements.nama.value || '').trim();
      var jenis = kForm.elements.jenis.value || 'Kritik & saran';
      var isi = kPesan ? kPesan.value.trim() : '';
      if (!isi) {
        kabar('Tulis dulu pesannya sebelum dikirim.');
        if (kPesan) kPesan.focus();
        return;
      }
      var teks = [
        'Halo, saya ' + (nama || 'pengguna OPhoneLive') + '.',
        '',
        'Kritik & saran untuk OPhoneLive — ' + jenis + ':',
        isi
      ].join('\n');
      var url = 'https://wa.me/' + WA_NOMOR + '?text=' + encodeURIComponent(teks);
      var tab = window.open(url, '_blank');
      if (tab) {
        try { tab.opener = null; } catch (err) {}
        kabar('WhatsApp dibuka di tab baru. Tekan kirim di sana.');
      } else {
        kabar('Membuka WhatsApp…');
        window.location.href = url;
      }
    });
  }

  /* --- toast singkat --- */
  var toast = document.getElementById('toast');
  var toastMsg = toast ? toast.querySelector('.toast-msg') : null;
  var toastTimer = null;
  var kasihToast = function (pesan, gagal) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = pesan;
    toast.classList.toggle('is-err', !!gagal);
    toast.classList.add('is-on');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.classList.remove('is-on'); }, 2600);
  };

  /* --- salin kode penukaran promo --- */
  var tombolSalin = document.querySelector('.promo-copy');
  if (tombolSalin) {
    var labelAsal = tombolSalin.textContent;
    var kodeSalin = tombolSalin.getAttribute('data-code') || '';
    var selesai = function (ok) {
      tombolSalin.textContent = ok ? 'Kode tersalin' : 'Salin manual: ' + kodeSalin;
      tombolSalin.classList.toggle('is-done', ok);
      kasihToast(ok ? 'Kode ' + kodeSalin + ' disalin ke papan klip' : 'Gagal menyalin otomatis. Salin manual: ' + kodeSalin, !ok);
      window.setTimeout(function () {
        tombolSalin.textContent = labelAsal;
        tombolSalin.classList.remove('is-done');
      }, 2200);
    };
    tombolSalin.addEventListener('click', function () {
      var kode = kodeSalin;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(kode).then(function () { selesai(true); }, function () { selesai(false); });
      } else {
        var kotak = document.createElement('textarea');
        kotak.value = kode;
        kotak.setAttribute('readonly', '');
        kotak.style.position = 'fixed';
        kotak.style.opacity = '0';
        document.body.appendChild(kotak);
        kotak.select();
        var berhasil = false;
        try { berhasil = document.execCommand('copy'); } catch (err) { berhasil = false; }
        document.body.removeChild(kotak);
        selesai(berhasil);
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
})();
