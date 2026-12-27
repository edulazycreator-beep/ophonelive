# OPhoneLive — situs resmi

Landing page statis untuk **OPhoneLive**, aplikasi Android live streaming (kamera HP, capture card USB, input Wi-Fi → RTMP/RTMPS/SRT/RTSP/HTTP-FLV/NDI, overlay, subtitle otomatis).

Situs: https://edulazycreator-beep.github.io/ophonelive/
Aplikasi: https://github.com/edulazycreator-beep/YukLive

## Isi

| Berkas | Keterangan |
|---|---|
| `index.html` | Satu halaman: hero + mockup studio, fitur, sumber video, subtitle, alur 3 langkah, harga (gratis + traktir pengembang), unduh APK, FAQ |
| `style.css` | Semua gaya, palet dari `ui/theme/Color.kt` aplikasi (`#14080e`, `#519d48`, `#9bd192`, `#ff3b30`) |
| `script.js` | Menu HP (drawer + scrim), sorot kata subtitle, ganti caption mockup |
| `assets/img/` | `podcast.jpg`, `singer.jpg`, `mascot.png` (transparan), `og.jpg` (1200×630), `favicon.svg` |

HTML/CSS/JS murni, tanpa build step. Font Host Grotesk + Poppins dari Google Fonts (OFL).

## Mengubah tautan dukungan

Bagian `#harga` berisi dua kartu: **Gratis** (semua fitur, Rp 0) dan **Traktir pengembang** (sukarela). Tombol donasi ada di kartu kedua dan menunjuk ke:

```
https://saweria.co/munawartamimi
```

Ganti bila akun Saweria/Trakteer milikmu berbeda (ada penanda `<!-- GANTI ... -->` di `index.html`). Untuk QRIS statis, tambahkan gambarnya ke `assets/img/` lalu ganti tautan tombol ke `assets/img/qris.png`.

## Mengubah tautan unduhan

Tombol "Unduh APK debug (build 70)" di bagian `#unduh` menunjuk langsung ke rilis:

```
https://github.com/edulazycreator-beep/YukLive/releases/download/build-70/OPhoneLive-0.1.0-debug-70.apk
```

Ganti `build-70` dan nama berkas kalau ada rilis baru, lalu perbarui juga baris ukuran/tanggal di bawah tombol.

## Menjalankan lokal

Buka `index.html` langsung di peramban, atau:

```bash
python3 -m http.server 8080
```

## Aset

Foto dan maskot dibuat dengan model gambar SD-Turbo di VPS, latar maskot dihapus dengan BiRefNet. Gambar OG dirender dengan Pillow memakai font Host Grotesk.
