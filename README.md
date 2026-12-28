# OPhoneLive — situs resmi

Landing page statis untuk **OPhoneLive**, aplikasi Android live streaming (kamera HP, capture card USB, input Wi-Fi, NDI → RTMP/RTMPS/SRT/RTSP, overlay, subtitle otomatis). **NDI dan HTTP-FLV hanya input, bukan tujuan siaran**.

Situs: https://ophonelive.web.id/

## Isi

| Berkas | Keterangan |
|---|---|
| `index.html` | Satu halaman: hero + mockup studio, fitur, sumber video, subtitle, alur 3 langkah, unduh APK, cara pasang (`#pasang`), FAQ, **donasi (QRIS + DANA)**, footer |
| `privasi.html` | Kebijakan privasi, disusun dari kode aplikasi build 70 (masih berlaku untuk build 71). Perbarui kalau aplikasi mulai memakai layanan baru |
| `style.css` | Semua gaya, palet dari `ui/theme/Color.kt` aplikasi (`#14080e`, `#519d48`, `#9bd192`, `#ff3b30`) |
| `script.js` | Menu HP (drawer + scrim), gulir halus untuk tautan anchor, animasi muncul saat digulir (`[data-reveal]` + IntersectionObserver), sorot kata subtitle, ganti caption mockup, dialog DANA (`<dialog>` + salin nomor) |
| `assets/img/` | `logo.png` (ikon aplikasi, dikecilkan ke 108²), `favicon-32.png`, `favicon-192.png`, `apple-touch-icon.png`, `og.jpg` (1200×630). `shots/` = tangkapan layar asli aplikasi; **di `studio-landscape.webp` (gambar utama) gambar kameranya diganti color bar 8 warna, dan itu disebutkan di keterangan gambarnya**. `studio.webp` dan `mascot.png` dihapus 28 Des 2026: yang pertama memperlihatkan jam overlay terpotong, yang kedua tidak dipakai. |
| `assets/fonts/` | Host Grotesk (variable 300–800) + Poppins 400/500/600, subset latin, woff2, lisensi OFL. **Font di-host sendiri** — tidak ada permintaan ke Google Fonts. |

HTML/CSS/JS murni, tanpa build step.

Bagian **Harga (paket) dan grup WhatsApp sudah dihapus** 27 Des 2026 — jangan ditambahkan lagi tanpa diminta.

## Donasi (`#donasi`, 27 Des 2026)

- Kartu **QRIS** — gambar kode QRIS asli (dari pemilik, 27 Des 2026) di `assets/img/qris.png` (600×600, hitam-putih, quiet zone 4 modul, merchant TAMI MEDIA). Ditampilkan dalam kotak putih `.qr` (maks 240px) supaya kontras pindai terjaga. **QRIS tidak langsung tampil**: kotaknya tertutup lapisan gelap bergaris dengan tombol **Tampilkan QRIS** di tengah; setelah ditekan, penutup tersapu (animasi `qrHapus` + kilau `qrSapu`) dan kode QR muncul tajam. Tombol hanya sekali pakai (tidak ada tombol sembunyikan lagi).
- Kartu **DANA** — nomor **0812-2015-6169** a.n. Munawar Tamimi, ditampilkan besar di `.don-num`. Tombol "Donasi DANA" membuka `<dialog id="dlgDana">` (`showModal`), tombol di dalamnya menyalin `081220156169` ke clipboard; bila clipboard ditolak, pesan "Salin manual: …" muncul.
- Tautan `#donasi` ada di nav, drawer HP, dan footer.
- Nomor berasal dari data surat lamaran (ingatan sesi lama), sudah dikonfirmasi pemilik 27 Des 2026.

Catatan struktur: tidak ada `.kicker` (label kecil di atas heading), tidak ada `<br>` paksa di heading (`text-wrap: balance` yang mengatur), tinggi tombol minimal 44px, dan `#fitur` memakai daftar bergaris (bukan kartu) dengan judul menempel di kiri pada ≥1100px. Tidak ada kartu CTA penutup (`.cta-end`) — dihapus atas permintaan; halaman berakhir di FAQ, bagian Donasi, lalu footer.

## Mengubah tautan unduhan

Tombol "Unduh APK" di bagian `#unduh` (label penuh sebelumnya "Unduh APK debug (build 70)", diperpendek atas permintaan) menunjuk langsung ke rilis terbaru (build 71, 28 Des 2026):

```
https://github.com/edulazycreator-beep/YukLive/releases/download/build-71/OPhoneLive-0.1.0-debug-71.apk
```

Di sebelahnya ada tombol nonaktif "Unduh APK di Play Store (coming soon)". Kalau aplikasi sudah tayang di Play Store, ganti `<span class="btn btn-soon">` menjadi `<a class="btn btn-primary" href="URL_PLAY_STORE">`.

Setiap ganti APK, ganti juga: kedua tautan unduhan, tanggal dan ukuran di `#unduh`, serta kode SHA-256 di `#pasang` (`sha256sum namafile.apk`).

APK debug memakai package `com.yuklive.app.debug`, jadi versi Play Store (`com.yuklive.app`) terpasang sebagai aplikasi terpisah. Jangan menulis bahwa pembaruan APK debug lewat Play Store.

## Mengisi kontak

Cari `KONTAK` di `index.html` (footer) dan `privasi.html`, ganti `EMAIL_KAMU`, lalu hapus tanda komentar `<!--` dan `-->`.

## Menjalankan lokal

Buka `index.html` langsung di peramban, atau:

```bash
python3 -m http.server 8080
```

## Aset

Ikon/logo aplikasi dari kiriman kak Munawar (`OPhoneLive-icon.png`). Foto dan maskot dibuat dengan model gambar SD-Turbo di VPS, latar maskot dihapus dengan BiRefNet. Gambar OG dirender dengan Pillow memakai font Host Grotesk + logo.
