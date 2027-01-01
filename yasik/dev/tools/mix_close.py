# 손맛 모음 영상: 가게별 9초씩 이어 붙이고 게임 소리를 입힘
import json,subprocess,os,glob,re,numpy as np,soundfile as sf
from PIL import Image,ImageDraw,ImageFont
src=open('/home/claude/foodstreet/tools/mix_v12.py').read();exec(src[:src.index('for k in sys.argv')].replace('import json','import sys,json',1));FPS=15
N=[('burger','햄버거: 토마토와 양파 직접 썰기','burger'),('pizza','피자: 진짜 장작 화덕','pizza'),('beer','생맥주: 기울여 따르고 거품 올리기','chick')]
os.system('rm -rf /tmp/fpall;mkdir /tmp/fpall');q=0;A=[]
for k,t,B in N:
    if not os.path.exists(f'/tmp/fq_{k}.json'):print('없음',k);continue
    J=json.load(open(f'/tmp/fq_{k}.json'));P=sorted(glob.glob(f'/tmp/fq_{k}/*.jpg'));n=len(P);T=int(n/FPS*sr);m=np.zeros((T+sr*4,2))
    for f,s,v,r,dl in J['log']:
        w=rate(rd(s),r)*v;i=int((f/FPS+dl)*sr);m[i:i+len(w)]+=w[:max(0,len(m)-i)]
    for L in('lp_wash','lp_cart','lp_grill','lp_fire','lp_fry','lp_boil','lp_hall'):
        g=np.array([z.get(L,0) for z in J['lp']]);
        if g.max():
            w=rd(L)[4410:-4410];w=np.tile(w,(T//len(w)+2,1))[:T];m[:T]+=w*np.interp(np.arange(T)/sr*FPS,np.arange(len(g)),g)[:,None]
    bb=rd('bgm_'+B)[int(.5*sr):];bb=np.tile(bb,(2,1))[:T];fa=np.minimum(1,np.minimum(np.arange(T),T-np.arange(T))/(sr*.4))[:,None];A.append(m[:T]*1.7+bb*.13*fa);W_=int(F.getlength(t))+56
    for i,f in enumerate(P):
        im=Image.open(f).convert('RGB').resize((1280,720),3)
        d=ImageDraw.Draw(im);d.rounded_rectangle((40,640,40+W_,704),20,fill=(232,71,47));d.text((40+W_//2,672),t,font=F,fill='#fff6e2',anchor='mm');im.save(f'/tmp/fpall/{q:05d}.jpg',quality=92);q+=1
    print(k,n,sorted({s for _,s,*_ in J['log']}))
m=np.concatenate(A);m=np.tanh(m*1.5)*.85;sf.write('/tmp/fpall.wav',m,sr)
subprocess.run('ffmpeg -v error -y -framerate 15 -i /tmp/fpall/%05d.jpg -i /tmp/fpall.wav -c:v libx264 -pix_fmt yuv420p -crf 21 -c:a aac -b:a 160k -movflags +faststart -shortest /home/claude/yasik_cooking_closeup.mp4',shell=True,check=True)
