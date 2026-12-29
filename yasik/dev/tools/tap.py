# 톡 눌러서 걸어가 잡기·놓기, 놓기 버튼, 준비 때 기구 옮기기를 실제 손가락 입력으로 시험
import subprocess,time
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','8126','-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':412,'height':883},has_touch=True).new_page()
  g.on('console',lambda m:print('LOG',m.text[:300]) if m.type=='error' else None);g.on('pageerror',lambda e:print('ERR',e))
  g.add_init_script('('+JS+')()');g.goto('http://localhost:8126/');g.wait_for_function('window.__g',timeout=90000,polling=200)
  st=lambda n=1:g.evaluate('n=>__step(n,.033)',n)
  tile=lambda k:g.evaluate('k=>__g.W.tileXY(k,__g.st.tiles[k]?.5:0)',k)
  def tap(k):x,y=tile(k);g.touchscreen.tap(x,y);st(60)
  info=lambda:g.evaluate("()=>{const p=__g.st.players.h;return [p.hold&&p.hold.k+(p.hold.c?':'+p.hold.c:''),p.lift&&p.lift.t,__g.st.phase]}")
  st(3);g.click('#so');st(2);g.click('.shop');st(5);g.click('#n');st(3);g.evaluate('__g.W.R.render=()=>{}')
  tap('3,4');print('준비: 불판 톡 → 듦',info());tap('3,3');print('빈 칸 톡 → 놓음',info(),g.evaluate("__g.st.tiles['3,3']&&__g.st.tiles['3,3'].t"))
  tap('3,3');tap('3,4');print('원래대로',info())
  g.click('.rdy .btn');st(3);tap('0,2');print('반죽 톡',info());tap('7,4');print('틀 톡(붓기)',info(),g.evaluate("__g.st.tiles['7,4'].st"))
  print('버튼 글자',g.inner_text('#bGrab'),'| 놓기 보임',g.is_visible('#bGrab'))
  if g.is_visible('#bGrab'):g.tap('#bGrab')
  else:g.tap('#bGrab')
  st(3);print('놓기 버튼',info());tap('0,3');print('팥 톡',info());tap('7,4');print('속 넣기',g.evaluate("__g.st.tiles['7,4'].st"));g.tap('#bGrab') if g.is_visible('#bGrab') else g.tap('#bGrab');st(3);print('놓기',info())
  g.click('#bSnd');st(1);g.wait_for_timeout(300);g.screenshot(path='/tmp/snd.png');g.click('.sfx [data-k=pour][data-i="2"]');print('고른 소리',g.evaluate("localStorage.yasik_sfx"));g.click('#n');st(3);g.wait_for_timeout(300);g.screenshot(path='/tmp/now.png')
finally:s.kill()
