#!/usr/bin/env bash
# Verifikasi www.ophonelive.web.id → https://ophonelive.web.id/
# Tidak perlu API: GitHub Pages otomatis 301 ke apex selama CNAME www mengarah ke
# edulazycreator-beep.github.io (atau A ke IP GitHub Pages).
# Pakai: bash domain/pasang-www.sh            (cek sekali)
#        bash domain/pasang-www.sh --tunggu   (tunggu record www, maks 3 jam)
set -uo pipefail

DOMAIN="ophonelive.web.id"
WWW="www.$DOMAIN"
APEX_URL="https://$DOMAIN/"
TARGET="edulazycreator-beep.github.io"
RESOLVERS="candra.ns.dnscloud.id dewi.ns.dnscloud.id 8.8.8.8 9.9.9.9 1.1.1.1"
TUNGGU=0
[ "${1:-}" = "--tunggu" ] && TUNGGU=1

# 0 = belum ada record, cetak jenis record saat ditemukan
rec_www() {
  local r c a
  for r in $RESOLVERS; do
    c=$(timeout 8 dig +short CNAME "$WWW" "@$r" 2>/dev/null | head -1 | sed 's/\.$//')
    if [ -n "$c" ]; then
      printf 'CNAME→%s\n' "$c"
      [ "$c" = "$TARGET" ] && return 0
    fi
    a=$(timeout 8 dig +short A "$WWW" "@$r" 2>/dev/null | head -1)
    case "$a" in
      185.199.108.153|185.199.109.153|185.199.110.153|185.199.111.153)
        printf 'A→%s\n' "$a"; return 0 ;;
    esac
  done
  return 1
}

found=0
if rec=$(rec_www); then
  found=1
elif [ "$TUNGGU" = "1" ]; then
  echo "… menunggu record CNAME www ($WWW → $TARGET), maks 3 jam"
  for i in $(seq 1 720); do
    sleep 15
    if rec=$(rec_www); then found=1; break; fi
  done
fi

if [ "$found" = "0" ]; then
  echo "✗ Belum ada record untuk $WWW."
  echo "  IDCloudHost → DNS → + Tambah record:"
  echo "    Tipe: CNAME · Nama: www · Nilai: $TARGET"
  exit 1
fi
echo "✓ Record www ditemukan ($rec)"

# GitHub Pages: harus 301 → apex (sertifikat SAN www biasanya terbit beberapa menit)
for i in $(seq 1 80); do
  hdr=$(curl -sSI --max-time 15 "https://$WWW/" 2>/dev/null | tr -d '\r' || true)
  code=$(printf '%s\n' "$hdr" | awk 'NR==1{print $2}')
  loc=$(printf '%s\n' "$hdr" | awk 'tolower($1)=="location:"{print $2; exit}')
  case "$code" in
    301|302|307|308)
      case "$loc" in
        "$APEX_URL"|"$APEX_URL"*|"https://$DOMAIN")
          echo "✓ https://$WWW/ → $code ke $loc"
          echo "✓ www aktif dan dialihkan ke $APEX_URL"
          exit 0 ;;
      esac
      echo "  [$i] $code → $loc (belum ke apex)" ;;
    200) echo "  [$i] 200 langsung di www (bukan redirect) — dicek ulang";;
    525|526|530|*SSL*|000) echo "  [$i] code=$code (sertifikat/HTTPS belum siap)";;
    "") echo "  [$i] belum bisa dihubungi";;
    *) echo "  [$i] code=$code";;
  esac
  sleep 15
done
echo "✗ Record www ada tetapi redirect HTTPS belum terverifikasi setelah 20 menit."
echo "  Cek GitHub → Settings → Pages → 'www.ophonelive.web.id' / tombol Renew certificate."
exit 1
