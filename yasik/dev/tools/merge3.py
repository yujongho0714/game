# 줄이 아주 긴 파일을 세 갈래로 합치기: 글자를 ; { } , 에서 잘라 git merge-file 로 합친 뒤 다시 붙임
# python3 merge3.py 기준.js 방A.js 방B.js 결과.js  -> 부딪친 곳 수를 알려 줌(0 이면 그대로 쓰면 됨)
import re,subprocess,sys,tempfile,os
M='\u241e\n';b,x,y,o=sys.argv[1:5];d=tempfile.mkdtemp();f=[]
for i,p in enumerate((x,b,y)):
    q=os.path.join(d,str(i));open(q,'w',encoding='utf8').write(re.sub(r'([;{},])(?!\n)',r'\1'+M,open(p,encoding='utf8').read()));f.append(q)
r=subprocess.run(['git','merge-file','-p','-L','A','-L','base','-L','B',*f],capture_output=True,text=True)
open(o,'w',encoding='utf8').write(r.stdout.replace(M,''));print('부딪친 곳',r.returncode)
