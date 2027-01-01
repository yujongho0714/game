# 운영자 꾸미기 공짜 시험
import subprocess,time
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','8781','-d','dist'],stdout=-3,stderr=-3);time.sleep(.6)
ok=lambda n,c,x='':print('맞음' if c else '틀림',n,x,flush=True)
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  for W,H in((820,380),(400,780)):
   g=b.new_page(viewport={'width':W,'height':H});g.set_default_timeout(60000);g.on('pageerror',lambda e:print('틀림 ERR',str(e)[:300]))
   g.goto('http://localhost:8781/?al=0');g.wait_for_function('window.__g',polling=200);g.wait_for_timeout(500)
   g.evaluate("[...document.querySelectorAll('button')].find(b=>/꾸미기/.test(b.textContent)).click()");g.wait_for_selector('#opd');g.wait_for_timeout(1200)
   n0=g.locator('.dress .it em').count();g.click('#opd');g.wait_for_timeout(600);ok(f'{W} 값 표시 사라짐',n0>0 and g.locator('.dress .it em').count()==0,n0)
   look=lambda:g.evaluate("JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>/look$/.test(k))))")
   bad=0;nt=g.locator('.dress .tabs button').count()
   for i in range(nt):
    g.locator('.dress .tabs button').nth(i).click();g.wait_for_timeout(120);q=g.locator('.dress .it').last;v=q.get_attribute('data-v');q.click();g.wait_for_timeout(120)
    if v not in map(str,look().values()):bad+=1;print('안 입혀짐',i,v)
    if g.locator('#by').count():bad+=1
   ok('모든 칸 마지막 것도 바로 입힘',bad==0,nt);g.screenshot(path=f'/tmp/v19/op{W}.png');L=look();g.click('#opd');g.wait_for_timeout(300);g.click('#ok');g.wait_for_timeout(300);ok('꺼도 입은 옷은 그대로',look()==L);g.close()
finally:s.kill()
