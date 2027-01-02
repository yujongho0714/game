# 방4: 보증금 네 단계, 건물 사기·되팔기, 2층 월세
T=open('/home/claude/foodstreet/tools/try_room4.py').read();exec(T[:T.index("try:\n")]);B=T[T.index("  def page():"):T.index("  g=page()")]
import textwrap
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':760,'height':360})
  exec(textwrap.dedent(B),globals())
  try:
    g=page();g.wait_for_selector('.mapv');g.evaluate('__g.alley.money=30000000')
    clk(g,'.sgs[data-k=snack]');g.wait_for_timeout(200);clk(g,'.sgs[data-k=snack]');g.wait_for_selector('.tk4');clk(g,'[data-t=w50]');g.wait_for_timeout(200);shot(g,'plan4');clk(g,'#go');g.wait_for_function("__g.alley.open.includes('snack')");ok('보증금 3배: 2,400,000 내고 월세 10%',g.evaluate('[__g.alley.money,__g.alley.rm.sh.snack.c.r]')==[27600000,.1]);g.wait_for_selector('.mapv');g.wait_for_timeout(500)
    clk(g,'#ct');g.wait_for_selector('#by');shot(g,'deed2');clk(g,'#by');g.wait_for_selector('.bldg');shot(g,'buy');clk(g,'#go');g.wait_for_timeout(100);clk(g,'#go');g.wait_for_selector('.own2');shot(g,'owner',300);ok('건물 12,000,000 - 보증금 1,800,000, 두 번 눌러도 한 번',g.evaluate('__g.alley.money')==17400000,g.evaluate('__g.alley.money'));clk(g,'#n');g.wait_for_selector('.mapv');ok('저장됨',sv(g)['rm']['sh']['snack']['c']['t']=='buy');g.wait_for_timeout(300);ok('골목에 내 건물 표시','내 건물' in g.evaluate("document.querySelector('.minf').textContent"),g.evaluate("document.querySelector('.minf').textContent"))
    # 세로 폰
    g.set_viewport_size({'width':390,'height':844});g.wait_for_timeout(300);clk(g,'#ct');g.wait_for_selector('.bldg');shot(g,'bldg_port');g.set_viewport_size({'width':760,'height':360});clk(g,'#sb');g.wait_for_selector('#y');clk(g,'#y');g.wait_for_selector('.mapv');ok('되팔면 10,800,000 - 1,800,000, 월세 10%로 돌아감',g.evaluate('[__g.alley.money,__g.alley.rm.sh.snack.c.t,__g.alley.rm.sh.snack.c.r]')==[26400000,'wol',.1],g.evaluate('__g.alley.money'))
    # v61 때 싸게 한 계약이 있는 저장
    g.evaluate("()=>{__g.alley.rm.sh.snack.c={t:'wol',open:100000,dep:10000,r:.08,m:0,last:0,seen:0,free:0,who:'book'};__g.RM.deed('snack',()=>__g.map())}");g.wait_for_selector('.deed');ok('옛 싼 계약은 8% 그대로 보임','8%' in g.evaluate("document.querySelector('.deed').innerText") and '10,000' in g.evaluate("document.querySelector('.deed').innerText"));clk(g,'#n');g.wait_for_selector('.mapv');g.wait_for_timeout(600)
    # 원래 내 가게(푸드트럭)도 건물을 살 수 있고, 하루 장사하면 영수증에 나옴
    g.wait_for_timeout(300);clk(g,'.sgs[data-k=truck]');g.wait_for_timeout(300);clk(g,'#ct');g.wait_for_selector('#by');ok('내 가게는 접기 없음',not g.query_selector('#sh'));clk(g,'#by');g.wait_for_selector('#go');clk(g,'#go');g.wait_for_selector('.own2');clk(g,'#n');g.wait_for_selector('.mapv');g.wait_for_timeout(500);clk(g,'.sgs.cur');g.wait_for_function("__g.mode==='play'&&!__g.st.demo");g.evaluate('__g.st.mb=0');g.wait_for_timeout(800);m=g.evaluate('__g.st.money');g.evaluate("__g.run({k:'ready'},'h')");g.wait_for_function("__g.st.phase==='open'");g.evaluate("()=>{const s=__g.st;s.cust=[];s.time=__g.S.dayLen(s)-.05}");g.wait_for_function("__g.st.phase==='result'");ok('0원 번 날에도 2층 월세 2,000, 마이너스 없음',g.evaluate('__g.st.money')-m-g.evaluate('__g.st.rev+(__g.st.oth||0)')==2000 and g.evaluate('__g.st.rt.rent')==0,g.evaluate('__g.st.money')-m);shot(g,'rcp2',2500)
  except Exception as e:
   print(str(e)[:150]);g.evaluate('window.DR=1');g.wait_for_timeout(500);g.screenshot(path=OUT+'/err.png');print(g.evaluate("document.querySelector('#ui').innerText.slice(0,300)"))
  print('틀린 것',bad)
finally:s.kill()
