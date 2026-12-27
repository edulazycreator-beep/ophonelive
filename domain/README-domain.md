# Domain: wartamimi.web.id/ophonelive

Situs tetap di GitHub Pages (`edulazycreator-beep/ophonelive`), domain kak Munawar
jadi pintu depannya lewat **Cloudflare Worker** (proxy path).

## Kenapa perlu Worker?
GitHub Pages hanya bisa menaruh *custom domain* di **root** domain
(`https://wartamimi.web.id/`), tidak bisa di path `/ophonelive`. Worker mencegat
`wartamimi.web.id/*` lalu mengambil isi dari GitHub Pages.

## Kondisi DNS saat ini (28 Des 2026)
`wartamimi.web.id` didelegasikan ke `103.229.72.219` (Masterweb) dan
`103.25.222.114` (IDCloudHost), dan **keduanya menolak query** → domain belum
bisa dibuka sama sekali. Perlu diatur ulang di panel registrar/hosting.

## Langkah (sekali saja)

1. **Pindahkan DNS ke Cloudflare** (domain `tamimi.web.id` sudah di Cloudflare,
jadi tinggal "Add a site" → `wartamimi.web.id` → paket Free).
   Cloudflare memberi 2 nameserver, mis. `xxx.ns.cloudflare.com`.
2. **Ganti nameserver** di panel tempat domain dibeli (Masterweb/registrar) ke
   dua NS itu. Tunggu 5–60 menit sampai status Cloudflare "Active".
3. **Deploy Worker** — pilih salah satu:
   - **Cara A (token, otomatis)**: buat API token di dash.cloudflare.com →
     *My Profile → API Tokens → Create Token → Edit Cloudflare Workers* +
     izin **Zone → DNS → Edit** dan **Zone → Workers Routes → Edit** untuk zona
     `wartamimi.web.id`. Lalu di VPS:
     ```bash
     CF_API_TOKEN=xxxxx bash deploy-worker.sh
     ```
   - **Cara B (manual, tanpa token)**: dash.cloudflare.com → *Workers & Pages →
     Create → Worker* bernama `ophonelive-proxy` → Edit code → tempel isi
     `worker.js` → Deploy. Lalu di **Websites → wartamimi.web.id → Workers Routes**:
     tambah rute `wartamimi.web.id/*` → Worker `ophonelive-proxy`. Terakhir di
     **DNS → Records** tambah record `A` nama `@` isi `192.0.2.1` **Proxied**
     (angka itu cuma pancingan; semua trafik diambil Worker).
4. **Uji**: `https://wartamimi.web.id/ophonelive/` → tampil situs;
   `https://wartamimi.web.id/` → dialihkan ke `/ophonelive/`.

## Perilaku Worker
| Permintaan | Jawaban |
|---|---|
| `/ophonelive/…` | diteruskan ke `edulazycreator-beep.github.io/ophonelive/…` (200) |
| `/ophonelive` | 301 → `/ophonelive/` |
| `/` atau path lain | 302 → `/ophonelive/` |
| selain GET/HEAD | 405 |

Cache Cloudflare 600 dtk (`cacheEverything`). Location dari GitHub Pages yang
absolut ditulis ulang ke domain sendiri.

## Kalau tidak jadi pakai Worker
- **Subdomain** `ophonelive.wartamimi.web.id`: cukup CNAME `ophonelive` →
  `edulazycreator-beep.github.io` (Proxied off) + file `CNAME` di repo berisi
  `ophonelive.wartamimi.web.id`.
- **Root** `wartamimi.web.id`: A `@` → 185.199.108.153/109/110/111, CNAME `www`
  → `edulazycreator-beep.github.io`, file `CNAME` berisi `wartamimi.web.id`,
  aktifkan HTTPS di Settings → Pages.
