for W,H in((844,390),(390,844)):
 exec(open('tools/tap_ges.py').read().split("  st=lambda n=1")[0].replace("8261",'8291' if W>H else '8292').replace("{'width':844,'height':390}","{'width':W,'height':H}")+"""  st=lambda n=1,d=.033:g.evaluate('([n,d])=>__step(n,d)',[n,d]);st(3);g.click('#so');st(2);g.click('.shop');st(4);g.click('#n');st(4);g.click('#hm');st(4);g.wait_for_timeout(300);g.screenshot(path=f'/tmp/lv_{W}.png');g.click('[data-v="1"]');st(4);print(g.inner_text('#hm'),g.evaluate('()=>[__g.st.slow,__g.st.hard]'));g.screenshot(path=f'/tmp/lv2_{W}.png')
finally:s.kill()
""")
