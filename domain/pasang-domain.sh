#!/usr/bin/env bash
# Aktifkan https://ophonelive.web.id/ (root domain) untuk repo ophonelive.
# Syarat: record DNS A sudah mengarah ke GitHub Pages.
# Pakai:  bash domain/pasang-domain.sh          (cek sekali, gagal kalau DNS belum ada)
#         bash domain/pasang-domain.sh --tunggu  (tunggu sampai 30 menit sampai DNS muncul)
set -euo pipefail

DOMAIN="ophonelive.web.id"
URL="https://$DOMAIN/"
REPO="edulazycreator-beep/ophonelive"
IPS="185.199.108.153 185.199.109.153 185.199.110.153 185.199.111.153"
SITE="$(cd "$(dirname "$0")/.." && pwd)"
TUNGGU=0
[ "${1:-}" = "--tunggu" ] && TUNGGU=1

RESOLVERS="8.8.8.8 9.9.9.9 1.1.1.1 candra.ns.dnscloud.id dewi.ns.dnscloud.id"
ada_ip() {
  local n=0 jawab
  for ip in $IPS; do
    for r in $RESOLVERS; do
      jawab=$(timeout 8 dig +short A "$DOMAIN" @"$r" 2>/dev/null || true)
      if printf '%s\n' "$jawab" | grep -qx "$ip"; then
        n=$((n+1)); break
      fi
    done
  done
  echo "$n"
}

jumlah=$(ada_ip)
if [ "$jumlah" -eq 0 ] && [ "$TUNGGU" = "1" ]; then
  echo "… menunggu record A $DOMAIN (maks 30 menit)"
  for i in $(seq 1 180); do
    sleep 10
    jumlah=$(ada_ip)
    [ "$jumlah" -gt 0 ] && break
  done
fi
if [ "$jumlah" -eq 0 ]; then
  echo "✗ Belum ada record A mengarah ke GitHub Pages untuk $DOMAIN."
  echo "  Tambahkan dulu di IDCloudHost → DNS:"
  echo "    A  @    185.199.108.153"
  echo "    A  @    185.199.109.153"
  echo "    A  @    185.199.110.153"
  echo "    A  @    185.199.111.153"
  echo "    CNAME www  edulazycreator-beep.github.io"
  exit 1
fi
echo "✓ DNS terdeteksi ($jumlah dari 4 IP GitHub Pages)"

# 1) canonical + og ke domain baru
sed -i "s#https://edulazycreator-beep.github.io/ophonelive/#${URL}#g" "$SITE/index.html" "$SITE/README.md"

# 2) file CNAME (mengaktifkan custom domain di GitHub Pages)
printf '%s\n' "$DOMAIN" > "$SITE/CNAME"

# 3) sitemap + robots
cat > "$SITE/sitemap.xml" <<XML
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${URL}</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
XML
printf 'User-agent: *\nAllow: /\nSitemap: %ssitemap.xml\n' "$URL" > "$SITE/robots.txt"

# 4) commit + push
cd "$SITE"
git add index.html README.md CNAME sitemap.xml robots.txt
git diff --cached --quiet || git commit -q -m "Pakai domain sendiri: https://$DOMAIN/ (CNAME, canonical, og, sitemap, robots)"
git push -q origin HEAD:main
echo "✓ push selesai"

# 5) set custom domain di GitHub Pages API
gh api -X PUT "repos/$REPO/pages" -f "cname=$DOMAIN" >/dev/null
echo "✓ custom domain diset di GitHub Pages"

# 6) tunggu sertifikat HTTPS terbit
for i in $(seq 1 40); do
  st=$(gh api "repos/$REPO/pages" --jq '.https_certificate.state // "none"' 2>/dev/null || echo none)
  echo "  sertifikat: $st"
  [ "$st" = "approved" ] && break
  sleep 15
done
gh api -X PUT "repos/$REPO/pages" -F https_enforced=true >/dev/null || true

# 7) verifikasi
for t in 1 2 3 4 5 6; do
  kode=$(curl -sS -o /tmp/op-domain.html -w '%{http_code}' -L -m 25 "$URL" || true)
  if [ "$kode" = "200" ] && grep -q OPhoneLive /tmp/op-domain.html; then
    echo "✓ $URL hidup (HTTP 200)"
    break
  fi
  echo "  coba lagi ($t): HTTP $kode …"; sleep 15
done
curl -sSI -m 20 "$URL" | grep -i '^server\|^HTTP' || true
curl -sSI -m 20 "https://edulazycreator-beep.github.io/ophonelive/" | grep -i '^HTTP\|^location' || true
