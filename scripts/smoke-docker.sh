#!/usr/bin/env bash
set -euo pipefail

image=${1:?Pass the image tag to test}
mount=()
if [[ -n ${2:-} ]]; then
  mount=(--mount "type=bind,src=$2,dst=/usr/share/nginx/html,readonly")
fi
response=$(mktemp)
trap 'rm -f "$response"' EXIT
container=$(docker run --detach --publish 127.0.0.1::80 "${mount[@]}" "$image")
trap 'docker rm --force "$container" >/dev/null; rm -f "$response"' EXIT

url="http://$(docker port "$container" 80/tcp)"
curl -fsS --retry 5 --retry-all-errors --retry-delay 1 --max-time 10 \
  --include --output "$response" "$url/"
grep -qi '^X-Content-Type-Options: nosniff' "$response"
grep -qi '^Cache-Control: public, max-age=60, must-revalidate' "$response"

responsive_image=$(grep -oE '/_astro/wikiloc-capture\.[[:alnum:]_-]+\.webp [0-9]+w' \
  "$response" | sed -n '1s/ .*//p')
curl -fsS --max-time 10 --dump-header "$response" --output /dev/null \
  "$url$responsive_image"
grep -qi '^Content-Type: image/webp' "$response"
grep -qi '^Cache-Control: public, max-age=31536000, immutable' "$response"

curl -fsS --max-time 10 --output "$response" "$url/track/poxta-trail.gpx"
cmp public/track/poxta-trail.gpx "$response"

status=$(curl -sS --max-time 10 --output "$response" --write-out '%{http_code}' \
  --include "$url/ci-missing-page")
test "$status" = 404
grep -qi '^Cache-Control: no-store' "$response"
grep -Fq '404 · BIDEZIDORREZ KANPO' "$response"
