# 가게별 영상에 게임 소리 입히기: python3 tools/mix_v12.py 가게,가게  (게임이 실제로 낸 소리 기록 그대로)
import json,subprocess,sys,os,glob,numpy as np,soundfile as sf
from PIL import Image,ImageDraw,ImageFont
os.chdir('/home/claude/foodstreet');FPS=20;sr=44100;N=dict(bung='붕어빵 포장마차',truck='푸드트럭',tang='탕후루',cafe='카페',burger='패스트푸드',pizza='피자',rest='레스토랑',buffet='뷔페',motel='모텔',hotel='호텔');F=ImageFont.truetype('/tmp/Jua2.ttf',50);C={}
def rd(f):
    if f not in C:C[f]=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'dist/s/{f}.mp3','-f','f32le','-ac','2','-ar',str(sr),'-'],capture_output=True).stdout,np.float32).reshape(-1,2)
    return C[f]
def rate(w,r):
    if abs(r-1)<.01:return w
    i=np.arange(0,len(w)-1,r);j=i.astype(int);q=(i-j)[:,None];return w[j]*(1-q)+w[j+1]*q
for k in sys.argv[1].split(','):
    J=json.load(open(f'/tmp/f12_{k}.json'));P=sorted(glob.glob(f'/tmp/f12_{k}/*.jpg'));n=len(P);T=int(n/FPS*sr);m=np.zeros((T+sr*6,2))
    for f,s,v,r,dl in J['log']:
        w=rate(rd(s),r)*v;i=int((f/FPS+dl)*sr);m[i:i+len(w)]+=w[:max(0,len(m)-i)]
    for L in('lp_wash','lp_cart','lp_grill','lp_fire','sizzle'):
        g=np.array([q.get(L,0) for q in J['lp']]);
        if not g.max():continue
        w=rd('sizzle_1' if L=='sizzle' else L);w=w[4410:-4410];w=np.tile(w,(T//len(w)+2,1))[:T];e=np.interp(np.arange(T)/sr*FPS,np.arange(len(g)),g);a=int(.12*sr);c=np.cumsum(np.concatenate([np.full(a,e[0]),e]));e=(c[a:]-c[:-a])[:T]/a;m[:T]+=w*e[:,None]
    m*=1.7;b=rd('bgm_b')[int(.5*sr):];m[:T]+=np.tile(b,(2,1))[:T]*.075;m=m[:T];m=np.tanh(m*1.5)*.85;m[-sr:]*=np.linspace(1,0,sr)[:,None];sf.write(f'/tmp/f12_{k}.wav',m,sr)
    t=N[k];w=int(F.getlength(t))+56;tag=Image.new('RGBA',(w,78),(0,0,0,0));d=ImageDraw.Draw(tag);d.rounded_rectangle((0,0,w-1,77),20,fill=(232,71,47,235));d.text((28,39),t,font=F,fill='#fff6e2',anchor='lm');tag.save(f'/tmp/tag_{k}.png')
    subprocess.run(['ffmpeg','-v','error','-y','-framerate',str(FPS),'-i',f'/tmp/f12_{k}/%05d.jpg','-i',f'/tmp/tag_{k}.png','-i',f'/tmp/f12_{k}.wav','-filter_complex',"[0]scale=1280:720:flags=lanczos[a];[a][1]overlay=(W-w)/2:590:enable='lt(t,2.5)'",'-c:v','libx264','-pix_fmt','yuv420p','-crf','21','-c:a','aac','-b:a','160k','-movflags','+faststart','-shortest',f'/home/claude/yasik_play_{k}.mp4'],check=True)
    print(k,n,sorted({s for _,s,*_ in J['log']}),{q for l in J['lp'] for q,v in l.items() if v},'최대',round(float(np.abs(m).max()),2),'평균',round(float(20*np.log10(np.sqrt((m**2).mean()))),1),flush=True)
