# 새 캐릭터 크게: python3 tools/chef_big.py 나올파일
import subprocess,time,sys,base64
from playwright.sync_api import sync_playwright as P
PD='/tmp/cb_dist';subprocess.run(f'rm -rf {PD};mkdir {PD};cd /home/claude/foodstreet/dist;cp -r $(ls | grep -v "^v$") {PD}/',shell=True)
s=subprocess.Popen(['python3','-m','http.server','8768','-d',PD],stdout=-3,stderr=-3);time.sleep(.6);JS=open('/home/claude/foodstreet/tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':900,'height':500}).new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:print('ERR',str(e)[:500]))
  g.add_init_script('('+JS+')()');g.goto('http://localhost:8768/');g.wait_for_function('window.__g',polling=200);g.evaluate('__step(2,1/30)')
  r=g.evaluate("""async()=>{const M=__g.M,W=__g.W,a={...M.defLook(0),hat:'none'},c=M.defLook(1),L=[{...a,hair:'dandy',hc:0,out:'hoodie',oc:3},{...c,hat:'none',hair:'long',hc:2,out:'dress',oc:6},{...a,hair:'wolf',hc:5,ec:3,out:'leather',oc:0},{...c,hat:'none',hair:'twin',hc:7,ec:5,out:'overall',oc:4}].map(l=>({...l,out:M.OUTFIT.some(o=>o[0]===l.out)?l.out:M.OUTFIT[3][0]})),w=460,h=640,cv=document.createElement('canvas');cv.width=w*4;cv.height=h;const x=cv.getContext('2d');x.fillStyle='#e8d8bc';x.fillRect(0,0,cv.width,h);for(let i=0;i<4;i++){const q=new M.Chef(L[i]);q.anim(.01,0,0,0);const im=new Image;im.src=W.icon(q.root,900,{from:[.5,.95,3.0],at:[0,.64,0]});await im.decode();x.drawImage(im,i*w-130,-45,720,720)}return[cv.toDataURL(),M.OUTFIT.map(o=>o[0]).join(' ')]}""")
  open(sys.argv[1],'wb').write(base64.b64decode(r[0].split(',')[1]));print(r[1]);b.close()
finally:s.kill()
