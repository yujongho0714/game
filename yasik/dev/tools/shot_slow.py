import re
exec(open('tools/tap_ges.py').read().split("  st=lambda n=1")[0].replace("8261","8281")+"""  st=lambda n=1,d=.033:g.evaluate('([n,d])=>__step(n,d)',[n,d]);st(3);g.click('#so');st(2);g.click('.shop');st(4);g.click('#n');st(4);g.wait_for_timeout(300);g.screenshot(path='/tmp/slow1.png')
  for i in range(3):g.click('#hm');st(4);print(g.inner_text('#hm'),g.evaluate('()=>[__g.st.slow,__g.st.hard]'))
  g.screenshot(path='/tmp/slow2.png')
finally:s.kill()
""")
