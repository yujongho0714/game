# 손맛 모음 영상: 가게별 9초씩 이어 붙이고 게임 소리를 입힘
import json,subprocess,os,glob,re,numpy as np,soundfile as sf
from PIL import Image,ImageDraw,ImageFont
src=open('/home/claude/foodstreet/tools/mix_v12.py').read();exec(src[:src.index('for k in sys.argv')].replace('import json','import sys,json',1));FPS=15
N=[('rest','스테이크 불꽃 올리기'),('burger','버거 착착 쌓기'),('pizza','피자 반죽 던지기'),('cafe','라테 우유 붓기'),('truck','감자튀김 탈탈 털기'),('tang','탕후루 시럽 돌리기'),('buffet','김밥 탁탁 썰기'),('hotel','호텔 이불 팡'),('motel','수건 팡')]
os.system('rm -rf /tmp/fpall;mkdir /tmp/fpall');q=0;A=[]
for k,t in N:
    if not os.path.exists(f'/tmp/fp_{k}.json'):print('없음',k);continue
    J=json.load(open(f'/tmp/fp_{k}.json'));P=sorted(glob.glob(f'/tmp/fp_{k}/*.jpg'));n=len(P);T=int(n/FPS*sr);m=np.zeros((T+sr*4,2))
    for f,s,v,r,dl in J['log']:
        w=rate(rd(s),r)*v;i=int((f/FPS+dl)*sr);m[i:i+len(w)]+=w[:max(0,len(m)-i)]
    for L in('lp_wash','lp_cart','lp_grill','lp_fire'):
        g=np.array([z.get(L,0) for z in J['lp']]);
        if g.max():
            w=rd(L)[4410:-4410];w=np.tile(w,(T//len(w)+2,1))[:T];m[:T]+=w*np.interp(np.arange(T)/sr*FPS,np.arange(len(g)),g)[:,None]
    A.append(m[:T]);W_=int(F.getlength(t))+56
    for i,f in enumerate(P):
        im=Image.open(f).convert('RGB').resize((1280,720),3)
        d=ImageDraw.Draw(im);d.rounded_rectangle((640-W_//2,128,640+W_//2,200),20,fill=(232,71,47));d.text((640,164),t,font=F,fill='#fff6e2',anchor='mm');im.save(f'/tmp/fpall/{q:05d}.jpg',quality=92);q+=1
    print(k,n,sorted({s for _,s,*_ in J['log']}))
m=np.concatenate(A)*1.7;b=rd('bgm_b')[int(.5*sr):];b=np.tile(b,(3,1))[:len(m)];m=np.tanh((m+b*.075)*1.5)*.85;sf.write('/tmp/fpall.wav',m,sr)
subprocess.run('ffmpeg -v error -y -framerate 15 -i /tmp/fpall/%05d.jpg -i /tmp/fpall.wav -c:v libx264 -pix_fmt yuv420p -crf 21 -c:a aac -b:a 160k -movflags +faststart -shortest /home/claude/yasik_cooking.mp4',shell=True,check=True)
