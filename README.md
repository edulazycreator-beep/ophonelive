# OPhoneLive — situs resmi

Landing page statis untuk **OPhoneLive**, aplikasi Android live streaming (kamera HP, capture card USB, input Wi-Fi → RTMP/RTMPS/SRT/RTSP/HTTP-FLV/NDI, overlay, subtitle otomatis).

Situs: https://edulazycreator-beep.github.io/ophonelive/

## Isi

| Berkas | Keterangan |
|---|---|
| `index.html` | Satu halaman: hero + mockup studio, fitur, sumber video, subtitle, alur 3 langkah, unduh APK, FAQ, **donasi (QRIS + DANA)**, footer |
| `style.css` | Semua gaya, palet dari `ui/theme/Color.kt` aplikasi (`#14080e`, `#519d48`, `#9bd192`, `#ff3b30`) |
| `script.js` | Menu HP (drawer + scrim), gulir halus untuk tautan anchor, animasi muncul saat digulir (`[data-reveal]` + IntersectionObserver), sorot kata subtitle, ganti caption mockup, dialog DANA (`<dialog>` + salin nomor) |
| `assets/img/` | `logo.png` (ikon aplikasi 512²), `favicon-32.png`, `favicon-192.png`, `apple-touch-icon.png`, `podcast.jpg`, `singer.jpg`, `og.jpg` (1200×630). `mascot.png` masih ada di folder tapi **tidak dipakai** (dihapus dari hero 27 Des 2026). |
| `assets/fonts/` | Host Grotesk (variable 300–800) + Poppins 400/500/600, subset latin, woff2, lisensi OFL. **Font di-host sendiri** — tidak ada permintaan ke Google Fonts. |

HTML/CSS/JS murni, tanpa build step.

Bagian **Harga (paket) dan grup WhatsApp sudah dihapus** 27 Des 2026 — jangan ditambahkan lagi tanpa diminta.

## Donasi (`#donasi`, 27 Des 2026)

- Kartu **QRIS** — sekarang masih tombol nonaktif "Donasi QRIS segera". Begitu gambar QRIS dikirim pemilik: simpan ke `assets/img/qris.png`, ganti `<span class="btn btn-soon" …>Donasi QRIS segera</span>` jadi `<img src="assets/img/qris.png" alt="Kode QRIS donasi OPhoneLive" width="360" height="360">` (boleh tetap dibungkus `<details>` bila gambarnya besar).
- Kartu **DANA** — nomor **0812-2015-6169** a.n. Munawar Tamimi. Tombol "Donasi DANA" membuka `<dialog id="dlgDana">` (`showModal`), tombol di dalamnya menyalin `081220156169` ke clipboard; bila clipboard ditolak, pesan "Salin manual: …" muncul.
- Tautan `#donasi` ada di nav, drawer HP, dan footer.
- Nomor berasal dari data surat lamaran (ingatan sesi lama), sudah dikonfirmasi pemilik 27 Des 2026.

Catatan struktur: tidak ada `.kicker` (label kecil di atas heading), tidak ada `<br>` paksa di heading (`text-wrap: balance` yang mengatur), tinggi tombol minimal 44px, dan `#fitur` memakai daftar bergaris (bukan kartu) dengan judul menempel di kiri pada ≥1100px. Tidak ada kartu CTA penutup (`.cta-end`) — dihapus atas permintaan; halaman berakhir di FAQ lalu footer.

## Mengubah tautan unduhan

Tombol "Unduh APK" di bagian `#unduh` (label penuh sebelumnya "Unduh APK debug (build 70)", diperpendek atas permintaan) menunjuk langsung ke rilis:

```
https://github.com/edulazycreator-beep/YukLive/releases/download/build-70/OPhoneLive-0.1.0-debug-70.apk
```

Di sebelahnya ada tombol nonaktif "Unduh APK di Play Store (coming soon)". Kalau aplikasi sudah tayang di Play Store, ganti `<span class="btn btn-soon">` menjadi `<a class="btn btn-primary" href="URL_PLAY_STORE">`.

## Menjalankan lokal

Buka `index.html` langsung di peramban, atau:

```bash
python3 -m http.server 8080
```

## Aset

Ikon/logo aplikasi dari kiriman kak Munawar (`OPhoneLive-icon.png`). Foto dan maskot dibuat dengan model gambar SD-Turbo di VPS, latar maskot dihapus dengan BiRefNet. Gambar OG dirender dengan Pillow memakai font Host Grotesk + logo.
