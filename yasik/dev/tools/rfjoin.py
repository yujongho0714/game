# 진짜 음식 묶기: 원래 네 가지(tools/rf0) + 음식방 결과 → dist/a/rf.bin, rf.webp, src/rf.json
import json,os,subprocess,sys,glob
from PIL import Image
F='/home/claude/foodstreet';R='/home/claude/aaa/yasik/rooms';C,T=8,320
os.makedirs('/tmp/rf',exist_ok=True);K=F+'/tools/rf0'
if not os.path.exists(K):
    os.makedirs(K);subprocess.run(f'cp {F}/dist/a/rf.bin {F}/dist/a/rf.webp {F}/src/rf.json {K}/',shell=True,check=True)
J0=json.load(open(K+'/rf.json'));B0=open(K+'/rf.bin','rb').read();im0=Image.open(K+'/rf.webp').convert('RGB')
SKIP=set(sys.argv[1].split(',')) if len(sys.argv)>1 else set()
L=[];SET={}
def walk(d):
    for k,v in d.items():
        if isinstance(v,dict):walk(v)
        elif isinstance(v,list):SET.update({n:k.replace('set_','').replace('.webp','') for n in v})
        else:SET[k]=str(v).replace('set_','').replace('.webp','')
walk(json.load(open(R+'/food1/tiles.json')))
for r in('food1','food2','food3'):
    for g in sorted(glob.glob(f'{R}/{r}/out/*.glb')):
        n=os.path.basename(g)[:-4]
        if n in SKIP:continue
        subprocess.run(['cp',g,'/tmp/rf/']);w=g[:-4]+'.webp';L.append((n,w if os.path.exists(w) else f'{R}/{r}/out/set_{SET[n]}.webp'))
W=list(dict.fromkeys(w for _,w in L));TILE={n:W.index(w) for n,w in L}
subprocess.run(['node',F+'/tools/packall.mjs',','.join(n for n,_ in L)],check=True,env={**os.environ,'TILE':json.dumps(TILE)})
J=json.load(open(F+'/src/rf.json'));B=open(F+'/dist/a/rf.bin','rb').read();pad=(4-len(B0)%4)%4;off=len(B0)+pad
for q in J.values():
    q['t']+=len(J0)
    for k in'pnuqki':q[k]+=off
J={**J0,**J};n=len(J0)+len(W);rows=(n-1)//C+1;im=Image.new('RGB',(C*T,rows*T),'#806040')
for i,k in enumerate(J0):t=J0[k]['t'];im.paste(im0.crop((t%4*512,t//4*512,t%4*512+512,t//4*512+512)).resize((T,T),Image.LANCZOS),(i%C*T,i//C*T))
for i,w in enumerate(W):i+=len(J0);im.paste(Image.open(w).convert('RGB').resize((T,T),Image.LANCZOS),(i%C*T,i//C*T))
im.save(F+'/dist/a/rf.webp',quality=86);open(F+'/dist/a/rf.bin','wb').write(B0+b'\0'*pad+B);json.dump(J,open(F+'/src/rf.json','w'))
print(len(J),'가지',n,'칸',im.size,len(B0)+pad+len(B)>>10,'KB');print('점 많은 것',[(k,q['v']) for k,q in J.items() if q['v']>6000])
