#!/usr/bin/env bash
# Pantau sampai sertifikat GitHub Pages memuat www.ophonelive.web.id,
# lalu verifikasi https://www.ophonelive.web.id/ → 301 ke https://ophonelive.web.id/
# Pakai: bash domain/pantau-sertifikat-www.sh [menit]   (default 60)
set -uo pipefail
DOMAIN="ophonelive.web.id"
WWW="www.$DOMAIN"
APEX_URL="https://$DOMAIN/"
MENIT="${1:-60}"
ITER=$(( MENIT * 4 ))   # tiap 15 dtk

cek_san() {
  echo | timeout 12 openssl s_client -connect "$DOMAIN:443" -servername "$WWW" 2>/dev/null \
    | openssl x509 -noout -ext subjectAltName 2>/dev/null \
    | tr -d '\n' | grep -q "DNS:$WWW"
}

for i in $(seq 1 "$ITER"); do
  if cek_san; then
    hdr=$(curl -sSI --max-time 15 "https://$WWW/" 2>/dev/null | tr -d '\r' || true)
    code=$(printf '%s\n' "$hdr" | awk 'NR==1{print $2}')
    loc=$(printf '%s\n' "$hdr" | awk 'tolower($1)=="location:"{print $2; exit}')
    echo "✓ $(date +%H:%M:%S) sertifikat memuat $WWW — https://$WWW/ → $code ${loc:-}"
    case "$code" in
      301|302|307|308) echo "✓ www aktif, dialihkan ke $APEX_URL"; exit 0 ;;
    esac
    echo "  (sertifikat sudah benar, redirect belum muncul — cek lagi)"
  else
    echo "  [$(date +%H:%M:%S)] sertifikat belum memuat $WWW"
  fi
  sleep 15
done
echo "✗ Sertifikat belum memuat $WWW setelah $MENIT menit."
exit 1
