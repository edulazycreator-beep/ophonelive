#!/usr/bin/env bash
# Jalankan SETELAH https://wartamimi.web.id/ophonelive/ hidup (Worker aktif).
# Mengubah canonical + og:url + og:image di index.html ke domain baru, lalu commit & push.
set -euo pipefail

URL="https://wartamimi.web.id/ophonelive/"
SITE="$(cd "$(dirname "$0")/.." && pwd)"

kode=$(curl -sS -o /tmp/op.html -w '%{http_code}' -L -m 25 "$URL" || true)
if [ "$kode" != "200" ] || ! grep -q OPhoneLive /tmp/op.html; then
  echo "✗ $URL belum hidup (HTTP $kode). Selesaikan dulu DNS + Worker, baru jalankan ini."
  exit 1
fi
echo "✓ domain hidup (HTTP 200)"

sed -i 's#https://edulazycreator-beep.github.io/ophonelive/#https://wartamimi.web.id/ophonelive/#g' \
  "$SITE/index.html"

git -C "$SITE" diff --stat
if git -C "$SITE" diff --quiet; then
  echo "Tidak ada perubahan (sudah memakai domain baru)."
  exit 0
fi

cat > "$SITE/sitemap.xml" <<'XML'
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://wartamimi.web.id/ophonelive/</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
XML
printf 'User-agent: *\nAllow: /\nSitemap: https://wartamimi.web.id/ophonelive/sitemap.xml\n' > "$SITE/robots.txt"

git -C "$SITE" add index.html sitemap.xml robots.txt
git -C "$SITE" commit -q -m "Pakai domain wartamimi.web.id/ophonelive: canonical, og, sitemap, robots"
git -C "$SITE" push -q origin HEAD:main
echo "✓ selesai: canonical & og sekarang ke $URL"
