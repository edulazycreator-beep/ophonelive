# OPhoneLive — situs resmi

Landing page statis untuk **OPhoneLive**, aplikasi Android live streaming (kamera HP, capture card USB, input Wi-Fi, NDI → RTMP/RTMPS/SRT/RTSP, overlay, subtitle otomatis). **NDI dan HTTP-FLV hanya input, bukan tujuan siaran**.

Situs: https://ophonelive.web.id/

## Isi

| Berkas | Keterangan |
|---|---|
| `index.html` | Satu halaman: hero + mockup studio, fitur, input (`#input`, 14 item), overlay (`#overlay`), subtitle, alur 3 langkah, tangkapan layar, **harga (`#harga`, Gratis & Pro)**, unduh APK, cara pasang (`#pasang`), FAQ, kritik & saran, footer |
| `privasi.html` | Kebijakan privasi, disusun dari kode aplikasi build 70 (masih berlaku untuk build 71). Perbarui kalau aplikasi mulai memakai layanan baru |
| `style.css` | Semua gaya, palet dari `ui/theme/Color.kt` aplikasi (`#14080e`, `#519d48`, `#9bd192`, `#ff3b30`) |
| `script.js` | Menu HP (drawer + scrim), gulir halus untuk tautan anchor, animasi muncul saat digulir (`[data-reveal]` + IntersectionObserver), form kritik → WhatsApp |
| `assets/img/` | `logo.png` (ikon aplikasi, dikecilkan ke 108²), `favicon-32.png`, `favicon-192.png`, `apple-touch-icon.png`, `og.jpg` = kartu berbagi 1200×630 (logo + judul "Live Streaming Multicamera — Gratis untuk Android"). `shots/` = tangkapan layar asli aplikasi versi 29 Des 2026 (tanpa olahan): `studio-landscape.webp` (hero 1200×543), `subtitle.webp`, `beranda.webp` (432×1568), `pengaturan.webp`. `studio.webp` dan `mascot.png` dihapus 28 Des 2026. |
| `assets/fonts/` | Host Grotesk (variable 300–800) + Poppins 400/500/600, subset latin, woff2, lisensi OFL. **Font di-host sendiri** — tidak ada permintaan ke Google Fonts. |

HTML/CSS/JS murni, tanpa build step.

## Harga (`#harga`, 29 Des 2026)

Dua kartu: **Gratis** (Rp 0, selamanya) dan **Pro** dengan tiga pilihan masa: 1 Bulan Rp 29.000, 1 Tahun Rp 199.000, Selamanya Rp 399.000. Angka ini disamakan dengan `core/license/Plan.kt` di repo YukLive — kalau harga di aplikasi berubah, ganti di sini juga.

- Tombol **Beli lisensi** = `wa.me/6737126597?text=…` (nomor penjual di `SELLER_WHATSAPP` YukLive) dengan pesan berisi pilihan paket.
- Isi paket Gratis/Pro diambil dari `strings.xml` (free_* dan pro_*). Satu kode lisensi untuk satu HP, ditukarkan di Pengaturan → Lisensi → Tukarkan lisensi.
- Bagian **Donasi (QRIS + DANA) sudah dihapus** 29 Des 2026 bersama `assets/img/qris.png` — jangan ditambahkan lagi tanpa diminta.
- Tautan `#harga` ada di nav desktop, drawer HP, dan footer.

Catatan struktur: tidak ada `.kicker` (label kecil di atas heading), tidak ada `<br>` paksa di heading (`text-wrap: balance` yang mengatur), tinggi tombol minimal 44px, dan `#fitur` memakai daftar bergaris (bukan kartu) dengan judul menempel di kiri pada ≥1100px. Tidak ada kartu CTA penutup (`.cta-end`) — dihapus atas permintaan; halaman berakhir di FAQ, bagian Kritik & saran, lalu footer.

## Mengubah tautan unduhan

Tombol "Unduh APK V2" di hero dan bagian `#unduh` menunjuk ke satu tautan unduhan (30 Des 2026: APK rilis 0.2.0 / build 93, package `com.yuklive.app`, 43.751.603 byte = 41,7 MB, ditandatangani kunci rilis `CN=wartamimi, O=OPhoneLive`):

```
https://ai.wartamimi.web.id/unduh/OPhoneLive.apk
```

Di sebelahnya ada tombol nonaktif "Unduh APK di Play Store (coming soon)". Kalau aplikasi sudah tayang di Play Store, ganti `<span class="btn btn-soon">` menjadi `<a class="btn btn-primary" href="URL_PLAY_STORE">`.

Setiap ganti APK, ganti juga: kedua tautan unduhan sama (hero + `#unduh`), tanggal, ukuran, dan versi di `#unduh` serta blok `.spec`.

APK rilis ini memakai package `com.yuklive.app` (bukan `.debug` lagi) dan ditandatangani kunci rilis (`CN=wartamimi, O=OPhoneLive`), jadi tidak bisa dipasang berdampingan dengan build debug lama `com.yuklive.app.debug`.

## Mengisi kontak

Cari `KONTAK` di `index.html` (footer) dan `privasi.html`, ganti `EMAIL_KAMU`, lalu hapus tanda komentar `<!--` dan `-->`.

## Menjalankan lokal

Buka `index.html` langsung di peramban, atau:

```bash
python3 -m http.server 8080
```

## Aset

Ikon/logo aplikasi dari kiriman kak Munawar (`OPhoneLive-icon.png`). Foto dan maskot dibuat dengan model gambar SD-Turbo di VPS, latar maskot dihapus dengan BiRefNet. Gambar OG dirender dengan Pillow memakai font Host Grotesk + logo.
