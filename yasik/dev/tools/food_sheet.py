# 음식 완성 모습을 한 장에. python3 tools/food_sheet.py 나올파일 [음식,음식]
import subprocess,time,sys,base64
from playwright.sync_api import sync_playwright as P
OUT=sys.argv[1];only=sys.argv[2].split(',') if len(sys.argv)>2 else None
PD='/tmp/fs_dist';subprocess.run(f'rm -rf {PD};mkdir {PD};cd /home/claude/foodstreet/dist;cp -r $(ls | grep -v "^v$") {PD}/',shell=True)
s=subprocess.Popen(['python3','-m','http.server','8767','-d',PD],stdout=-3,stderr=-3);time.sleep(.6);JS=open('/home/claude/foodstreet/tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':900,'height':500}).new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:print('ERR',str(e)[:500]));g.on('console',lambda m:m.type=='error' and print('C',m.text[:500]))
  g.add_init_script('('+JS+')()');g.goto('http://localhost:8767/');g.wait_for_function('window.__g',polling=200);g.evaluate('__step(2,1/30)')
  r=g.evaluate("""async only=>{const M=__g.M,W=__g.W,S=__g.S;await M.loadMore();let L=[];for(const k in S.SHOPDEF)for(const m of S.SHOPDEF[k].menu)if(!S.isDk(m)&&!L.includes(m))L.push(m);if(only)L=only;const n=only?Math.min(4,L.length):8,w=only?460:230,c=document.createElement('canvas');c.width=n*w;c.height=Math.ceil(L.length/n)*w;const x=c.getContext('2d');x.fillStyle='#e8d8bc';x.fillRect(0,0,c.width,c.height);const miss=[];
   for(let i=0;i<L.length;i++){let o;try{o=M.bl(L[i])}catch(e){miss.push(L[i]);continue}o.geometry.computeBoundingBox();const b=o.geometry.boundingBox,s=Math.max(b.max.x-b.min.x,b.max.y-b.min.y,b.max.z-b.min.z);const cy=(b.max.y+b.min.y)/2,cx=(b.max.x+b.min.x)/2,cz=(b.max.z+b.min.z)/2;o.position.set(-cx/s,-cy/s,-cz/s);o.scale.setScalar(1/s);const im=new Image;im.src=W.icon(o,w,{from:[.35,1.9,2.3],at:[0,0,0]});await im.decode();x.drawImage(im,(i%n)*w,Math.floor(i/n)*w,w,w);x.fillStyle='#4a2c1e';x.font='18px Jua';x.fillText(L[i]+' '+S.MENU[L[i]].n,(i%n)*w+6,Math.floor(i/n)*w+20)}return[c.toDataURL('image/png'),miss,L]}""",only)
  open(OUT,'wb').write(base64.b64decode(r[0].split(',')[1]));print('없음',r[1]);print(len(r[2]),' '.join(r[2]));b.close()
finally:s.kill()
