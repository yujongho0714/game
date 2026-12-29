# 캐릭터 모음 사진: python3 tools/shot_look.py
import subprocess,time,json,base64,sys
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','8195','-d','dist'],stdout=-3,stderr=-3);time.sleep(.7)
JS=open('tools/shot2.py').read().split('JS="""')[1].split('"""')[0]
try:
 with P() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':400,'height':300}).new_page()
  g.on('pageerror',lambda e:print('ERR',e));g.add_init_script('('+JS+')()');g.goto('http://localhost:8195/');g.wait_for_function('window.__g',timeout=90000,polling=200);g.evaluate('__step(3,.03)')
  g.evaluate("""()=>{window.__sheet=async(list,px,o,cols)=>{const c=document.createElement('canvas');c.width=cols*px;c.height=Math.ceil(list.length/cols)*(px+24);const x=c.getContext('2d');x.fillStyle='#f2e6cf';x.fillRect(0,0,c.width,c.height);x.font='18px Jua';x.textAlign='center';for(let i=0;i<list.length;i++){const[n,L,oo]=list[i],ch=new __g.M.Chef({...__g.M.defLook(0),hat:'none',ap:-1,...L});ch.anim(.01,0,0,0);const im=new Image;im.src=__g.W.icon(ch.root,px,oo||o);await im.decode();x.drawImage(im,i%cols*px,Math.floor(i/cols)*(px+24),px,px);x.fillStyle='#3a2320';x.fillText(n,i%cols*px+px/2,Math.floor(i/cols)*(px+24)+px+14)}return c.toDataURL('image/png')}}""")
  def sheet(name,js,px,o,cols):open(f'/tmp/lk_{name}.png','wb').write(base64.b64decode(g.evaluate(f"()=>__sheet({js},{px},{json.dumps(o)},{cols})").split(',')[1]))
  near={'from':[.45,1.05,2.0],'at':[0,.8,0]};full={'from':[.9,1.15,3.6],'at':[0,.6,0]};hd={'from':[.8,1.35,3.0],'at':[0,.88,0]}
  sheet('eye',"__g.M.FACE.map((f,i)=>[f[1],{face:f[0],ec:i%10,skin:[0,5,1,6][i%4],hair:i%2?'curtain':'wave',hc:i%6}])",230,near,6)
  sheet('mo',"[...__g.M.MOUTH.map(f=>[f[1],{mo:f[0],lc:1,face:'star',ec:4}]),...__g.M.MARK.map(f=>[f[1],{mk:f[0],face:'round'}])]",200,near,6)
  sheet('out',"__g.M.OUTFIT.map((f,i)=>[f[1],{out:f[0],oc:({longpad:10,santa:0,dino:3,suit:9,trench:12,kimjang:7,dobok:10})[f[0]]??5,face:'smile'}])",240,full,7)
  sheet('back',"['longpad','hood','dino','trench'].map(o=>[o,{out:o,oc:3}]).concat([['cape',{ex:'cape'}],['wing',{ex:'wing'}],['wave',{hair:'wave'}]])",220,{'from':[-1.5,1.3,-3.2],'at':[0,.6,0]},7)
  sheet('hat',"__g.M.HAT.map((f,i)=>[f[1],{hat:f[0],tc:[0,5,11,2][i%4],hair:i%2?'bob':'dandy'}])",220,hd,6)
  sheet('hair',"__g.M.HAIR.map((f,i)=>[f[1],{hair:f[0],hc:i%7}])",220,hd,6)
  sheet('ex',"__g.M.EXTRA.map((f,i)=>[f[1],{ex:f[0],tc:[0,5,7][i%3]}])",220,full,6)
  sheet('skin',"__g.M.SKIN.map((f,i)=>['피부 '+(i+1),{skin:i,face:'star',ec:i%10}])",150,near,8)
finally:s.kill()
