#!/usr/bin/env bash
# Deploy Worker + rute untuk https://wartamimi.web.id/ophonelive/ di Cloudflare.
# Pakai: CF_API_TOKEN=xxxx bash deploy-worker.sh
set -euo pipefail

: "${CF_API_TOKEN:?Set dulu: export CF_API_TOKEN=...}"
ZONE_NAME="wartamimi.web.id"
SCRIPT="ophonelive-proxy"
ROUTE="wartamimi.web.id/*"
DIR="$(cd "$(dirname "$0")" && pwd)"
API="https://api.cloudflare.com/client/v4"

py() { python3 -c "import sys,json;d=json.load(sys.stdin);$1"; }

zone_id=$(curl -sS -H "Authorization: Bearer $CF_API_TOKEN" "$API/zones?name=$ZONE_NAME" \
  | py 'print((d.get("result") or [{}])[0].get("id",""))') || true
if [ -z "$zone_id" ]; then
  echo "✗ Zona $ZONE_NAME tidak ditemukan di akun Cloudflare ini."
  echo "  1) Tambahkan domain di dash.cloudflare.com -> Add a site"
  echo "  2) Ganti nameserver di panel registrar ke NS yang diberikan Cloudflare"
  exit 1
fi
echo "✓ zona $zone_id"

# Record DNS dummy (proxied) supaya trafik hostname sampai ke Worker
curl -sS -X POST "$API/zones/$zone_id/dns_records" \
  -H "Authorization: Bearer $CF_API_TOKEN" -H "content-type: application/json" \
  --data "{\"type\":\"A\",\"name\":\"$ZONE_NAME\",\"content\":\"192.0.2.1\",\"ttl\":1,\"proxied\":true,\"comment\":\"dummy untuk Cloudflare Worker /ophonelive\"}" \
  | py 'print("  dns:", d.get("success"), (d.get("errors") or [{}])[0].get("message",""))'

# Unggah Worker (ES module)
meta='{"main_module":"worker.js","compatibility_date":"2024-11-01"}'
account_id=$(curl -sS -H "Authorization: Bearer $CF_API_TOKEN" "$API/zones/$zone_id" \
  | py 'print(d["result"]["account"]["id"])')
echo "✓ akun $account_id"
curl -sS -X PUT "$API/accounts/$account_id/workers/scripts/$SCRIPT" \
  -H "Authorization: Bearer $CF_API_TOKEN" \
  -F "metadata=$meta;type=application/json" \
  -F "worker.js=@$DIR/worker.js;type=application/javascript+module" \
  | py 'print("  worker:", d.get("success"), (d.get("errors") or [{}])[0].get("message",""))'

# Rute
curl -sS -X POST "$API/zones/$zone_id/workers/routes" \
  -H "Authorization: Bearer $CF_API_TOKEN" -H "content-type: application/json" \
  --data "{\"pattern\":\"$ROUTE\",\"script\":\"$SCRIPT\"}" \
  | py 'print("  rute:", d.get("success"), (d.get("errors") or [{}])[0].get("message",""))'

echo "Selesai. Uji setelah ±1 menit: https://$ZONE_NAME/ophonelive/"
