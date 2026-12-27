# Domain ophonelive.web.id

Situs dilayani **GitHub Pages dengan custom domain di root** — sama seperti `9droid.my.id`.

- Domain: `https://ophonelive.web.id/` (repo `edulazycreator-beep/ophonelive`, folder root = isi situs)
- URL lama `https://edulazycreator-beep.github.io/ophonelive/` otomatis dialihkan GitHub ke domain baru.

## Record DNS yang harus ada (panel IDCloudHost → domain → tab DNS)

| Tipe | Nama | Nilai |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `edulazycreator-beep.github.io` |

Empat A record dipakai supaya situs tetap hidup walau satu IP GitHub bermasalah.

### `www.ophonelive.web.id` (opsional)

Cukup **satu record** — GitHub Pages otomatis 301 `www` → apex dan sertifikat www ikut terbit:

| Tipe | Nama | Nilai |
|---|---|---|
| CNAME | `www` | `edulazycreator-beep.github.io` |

Setelah ditambah: `bash domain/pasang-www.sh --tunggu` (menunggu record, lalu memeriksa `https://www.ophonelive.web.id/` → 301 ke `https://ophonelive.web.id/`). Tidak perlu apa pun di GitHub.

**Catatan sertifikat:** kalau CNAME `www` baru ditambah *setelah* sertifikat apex terbit, sertifikat lama hanya memuat `ophonelive.web.id`, jadi `https://www…` sempat gagal (SSL). GitHub menerbitkan sertifikat baru berisi apex + www dalam ±1 jam. Pantau dengan `bash domain/pantau-sertifikat-www.sh 90`.

- `http://www.ophonelive.web.id/` **sudah** 301 ke `https://ophonelive.web.id/` walau sertifikat www belum ada.
- Hapus lalu tambah ulang custom domain lewat API **tidak** memaksa sertifikat baru (PUT `cname` mengembalikan sertifikat lama). Dan PUT dengan `https_enforced:true` saat sertifikat belum terdaftar gagal 404 "The certificate does not exist yet" — set `https_enforced` belakangan.
- Jangan hapus CNAME `www` saat menunggu; GitHub butuh record itu tetap ada ketika memeriksa domain untuk penerbitan sertifikat.

## Langkah aktifkan

1. Tambahkan record di atas (TTL bebas, 300–3600 dtk).
2. Jalankan `bash domain/pasang-domain.sh --tunggu` dari folder repo.
   Skrip ini: ubah `canonical`/`og` ke domain baru, tulis `CNAME`, `sitemap.xml`, `robots.txt`, commit & push, set custom domain lewat GitHub Pages API, tunggu sertifikat Let's Encrypt terbit, lalu paksa HTTPS.
3. Cek: `curl -I https://ophonelive.web.id/` → `HTTP/2 200`.

Kalau skrip tidak dijalankan: cukup tekan **Save** domain `ophonelive.web.id` di Settings → Pages repo, tunggu 5–30 menit sampai sertifikat terbit, lalu centang *Enforce HTTPS*.

## Opsi: Cloudflare seperti 9droid.my.id

`9droid.my.id` memakai Cloudflare (proxy/CDN) yang meneruskan ke GitHub Pages. Untuk itu:

1. Cloudflare → Add site → `ophonelive.web.id`, salin 2 nameserver Cloudflare.
2. Di IDCloudHost → tab **Nameserver** → ganti ke 2 NS Cloudflare. Tunggu status *Active*.
3. Cloudflare DNS: `A @ 185.199.108.153` (dst. 4 record) + `CNAME www edulazycreator-beep.github.io`, Proxy **ON** (awalnya OFF dulu sampai sertifikat GitHub terbit).

Tidak wajib: tanpa Cloudflare pun HTTPS dan kecepatan sama, karena GitHub Pages sudah CDN sendiri.
