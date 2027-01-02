# 올리기 전 전체 시험
cd /home/claude/foodstreet; rm -rf /tmp/srcm; cp -r src /tmp/srcm; cp tools/fnet.js /tmp/srcm/net.js; cp -r dist/. /tmp/distm/; npx esbuild /tmp/srcm/main.js --bundle --format=esm --outfile=/tmp/distm/app.js --log-level=warning
rm -f /tmp/q_*
(for t in room gim; do timeout 280 python3 tools/try_$t.py > /tmp/q_$t 2>&1; done)& (timeout 280 python3 tools/try_stall.py > /tmp/q_stall 2>&1)& (timeout 280 python3 tools/try_pub.py > /tmp/q_pub 2>&1; timeout 200 python3 tools/try_two.py > /tmp/q_two 2>&1)& (timeout 300 python3 tools/try_pad.py > /tmp/q_pad 2>&1)& (timeout 400 python3 tools/try_half.py > /tmp/q_half 2>&1)& wait
for f in room stall pub two gim pad half; do echo $f 맞음 $(grep -c 맞음 /tmp/q_$f) 틀림 $(grep -c 틀림 /tmp/q_$f) 오류 $(grep -c "Error" /tmp/q_$f); done; grep -h 틀림 /tmp/q_*
