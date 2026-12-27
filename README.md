# OPhoneLive — situs resmi

Landing page statis untuk **OPhoneLive**, aplikasi Android live streaming (kamera HP, capture card USB, input Wi-Fi → RTMP/RTMPS/SRT/RTSP/HTTP-FLV/NDI, overlay, subtitle otomatis).

Situs: https://edulazycreator-beep.github.io/ophonelive/

## Isi

| Berkas | Keterangan |
|---|---|
| `index.html` | Satu halaman: hero + mockup studio, fitur, sumber video, subtitle, alur 3 langkah, harga (gratis + donasi berpilihan nominal) + tautan grup WhatsApp, unduh APK, FAQ, CTA penutup `.cta-end` |
| `style.css` | Semua gaya, palet dari `ui/theme/Color.kt` aplikasi (`#14080e`, `#519d48`, `#9bd192`, `#ff3b30`) |
| `script.js` | Menu HP (drawer + scrim), sorot kata subtitle, ganti caption mockup, pemilih nominal donasi |
| `assets/img/` | `logo.png` (ikon aplikasi 512²), `favicon-32.png`, `favicon-192.png`, `apple-touch-icon.png`, `podcast.jpg`, `singer.jpg`, `og.jpg` (1200×630). `mascot.png` masih ada di folder tapi **tidak dipakai** (dihapus dari hero 27 Des 2026). |
| `assets/fonts/` | Host Grotesk (variable 300–800) + Poppins 400/500/600, subset latin, woff2, lisensi OFL. **Font di-host sendiri** — tidak ada permintaan ke Google Fonts. |

HTML/CSS/JS murni, tanpa build step.

Catatan struktur: tidak ada `.kicker` (label kecil di atas heading), tidak ada `<br>` paksa di heading (`text-wrap: balance` yang mengatur), tinggi tombol minimal 44px, dan `#fitur` memakai daftar bergaris (bukan kartu) dengan judul menempel di kiri pada ≥1100px. Setelah FAQ ada `.cta-end` (ajakan unduh penutup).

## Donasi (Saweria)

Kartu **Traktir pengembang** di `#harga` punya pemilih nominal: Rp 0, 5.000, 10.000, 25.000, 100.000, 250.000, 500.000, 1.000.000, dan Custom.

- `data-amount` pada tiap `.amt-opt` = nominal (Rupiah). `data-amount="custom"` memunculkan kolom isian.
- Tombol `#donateBtn` mengarah ke `https://saweria.co/wartamimi`; teksnya ikut berubah ("Traktir Rp 25.000 lewat Saweria"). Nominal **Rp 0** mengubah tombol jadi "Unduh APK gratis" (anchor `#unduh`).
- **Saweria tidak menerima nominal lewat URL** (sudah diuji 27 Des 2026: `?amount=`, `?nominal=`, `?value=`, `/wartamimi/5000` tidak mengisi kolom nominal). Jadi nominal **disalin ke papan klip** saat tombol donasi diklik, lalu pengguna menempelnya di kolom nominal Saweria. Teks petunjuk di bawah tombol (#donateHint) menjelaskan hal ini.

Ganti akun cukup di variabel `SAWERIA` di `script.js` dan `href` tombol `#donateBtn` di `index.html`.

## Mengubah tautan unduhan

Tombol "Unduh APK debug (build 70)" di bagian `#unduh` menunjuk langsung ke rilis:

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
