set -e
cd /home/claude/foodstreet
python3 - <<'P'
import re,subprocess,glob
t=''.join(open(f,encoding='utf8').read() for f in glob.glob('src/*.js')+['dist/index.html'])
ch=''.join(sorted(set(c for c in t if ord(c)>126)|set(map(chr,range(32,127)))))
# 이름 입력용 흔한 글자도
ch+=''.join(chr(c) for c in range(0xAC00,0xD7A4) if (chr(c).encode('euc-kr','ignore')))
open('/tmp/ch.txt','w',encoding='utf8').write(ch)
P
[ -f /tmp/Jua.ttf ] || true
V=$(date +%s); sed -i -E "s/v=(__V__|[0-9]+)/v=$V/g" dist/index.html
npx esbuild src/main.js --bundle --format=esm --minify --target=es2021 --outfile=dist/app.js --log-level=warning
ls -la dist/app.js
