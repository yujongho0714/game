# 가짜 서버로 묶기. 인자가 old 면 바꾸기 전 소스
set -e; cd /home/claude/foodstreet; S=${1:-src}; O=${2:-/tmp/distm}; F=${3:-tools/fnet.js}
rm -rf /tmp/srcm /home/claude/foodstreet/.sm; mkdir -p $O; cp -r $S .sm; cp $F .sm/net.js; cp -r dist/. $O/
npx esbuild .sm/main.js --bundle --format=esm --outfile=$O/app.js --log-level=warning; rm -rf .sm
