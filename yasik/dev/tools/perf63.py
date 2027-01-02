import sys;sys.path.insert(0,'/home/claude/mrg/tools')
import h as HH
from h import *
import subprocess as sp
D=sys.argv[1];o=sp.Popen
HH.subprocess.Popen=lambda a,**k:o([D if x=='/tmp/distm' else x for x in a],**k)
with game(884,412,1,int(sys.argv[2])) as g:
    enter(g);print(D,g.evaluate("""()=>{const r=[];const G=__g;const W=G.W;const info=W.r?.info||W.R?.info||W.renderer?.info;const t=()=>{const a=performance.now();__step(5,.05);return Math.round((performance.now()-a)/5)};r.push('준비',t(),t());G.run({k:'ready'},'h');__step(10,.05);r.push('장사',t(),t(),t());if(info)r.push(info.render.calls,info.render.triangles);return r}"""),flush=True)
