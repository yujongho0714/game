# 멀리서도 보이는 통통한 재료(재료통·손에 드는 것·순서 그림) → dist/a/fd6.bin + src/fd6.json
import os,sys
D_=os.path.dirname(os.path.abspath(__file__));a6=open(D_+'/food6.py',encoding='utf8').read()
exec(a6[:a6.rindex('exec(a3[')]);DEF.clear()
# 모두 가로 .8 안쪽, 바닥 y=0
def lettuce(m,x,y,z,r):
    lump(m,(x,y+r*.80,z),(r*.80,r*.78,r*.80),('#a9dd66','#6cb83e'),amp=.10,fq=4,sub=4,kind='gloss')
    for i in range(3):frill(m,y+r*(.50-.18*i),r*(1.05-.02*i),('#9ad858','#4f9f30'),r*.20,i+1,8) if 0 else None
    for i in range(9):
        a=i*2*PI/9;lump(m,(x+math.cos(a)*r*.62,y+r*(.62+.10*(i%2)),z+math.sin(a)*r*.62),(r*.16,r*.60,r*.46),(('#b8e678','#5fae38'),('#8fd052','#4a9a2e'))[i%2],rot=(0,-a,-.34),amp=.14,fq=4,sub=3,seed=i,kind='gloss')
def tomato(m,x,y,z,r):
    lump(m,(x,y+r*.84,z),(r,r*.84,r),('#f0452e','#cc2a1a'),amp=.03,sub=4,kind='gloss');m.tube('#4a8a2c',[(x,y+r*1.60,z),(x+r*.06,y+r*1.86,z)],r*.07,'clay',6)
    for i in range(5):a=i*2*PI/5;lump(m,(x+math.cos(a)*r*.30,y+r*1.64,z+math.sin(a)*r*.30),(r*.34,r*.04,r*.11),('#5faa38','#3f7f26'),rot=(0,-a,-.18),sub=2,amp=.05)
def carrot(m,x,y,z,s,ry):
    c,q=math.cos(ry),math.sin(ry)
    for i in range(7):t=i/6;lump(m,(x+(t-.5)*.5*s*c,y+.075*s,z+(t-.5)*.5*s*q),(.07*s,(.075-.045*t)*s,(.075-.045*t)*s),('#ff9a34','#ee7a1c'),rot=(0,-ry,0),amp=.04,sub=3,kind='gloss')
    for i in range(4):lump(m,(x-.33*s*c,y+(.075+.03*(i-1.5))*s,z-.33*s*q+(i-1.5)*.03*s),(.10*s,.018*s,.02*s),('#6fbf40','#3f8f2a'),rot=(0,-ry,(i-1.5)*.3),sub=2,amp=.1)
def bottle(m,x,z,c,h=.42,r=.10,cap=None):
    m.lathe(c,[(0,0),(r*.94,0),(r,.02),(r,h*.60),(r*.86,h*.70),(r*.40,h*.77)],x,0,z,'gloss',26);m.lathe(cap or c,[(r*.52,h*.75),(r*.52,h*.81),(r*.16,h*.98),(r*.10,h),(0,h)],x,0,z,'gloss',20);m.lathe('#fff6e2',[(r*1.012,h*.20),(r*1.012,h*.48)],x,0,z,'clay',26)
@dish('ig_salt')
def _(m):
    m.lathe('#eef5fa',[(0,0),(.17,0),(.185,.02),(.150,.34),(.145,.36)],0,0,0,'gloss',30);m.lathe('#ffffff',[(.178,.03),(.160,.24)],0,0,0,'clay',30)
    m.lathe('#aeb6c2',[(.155,.355),(.165,.37),(.160,.42),(.11,.475),(0,.49)],0,0,0,'metal',30)
    for i in range(7):a=i*PI/3;q=0 if i==6 else .07;lump(m,(math.cos(a)*q,.487-q*.22,math.sin(a)*q),(.012,.006,.012),('#4a4a55','#4a4a55'),sub=1,amp=0)
    for i in range(5):a=i*2.4;lump(m,(math.cos(a)*.27,.012,math.sin(a)*.24),(.05,.014,.04),('#ffffff','#eef2f8'),sub=2,amp=.2)
@dish('ig_meat')
def _(m):meat(m,1.55,.02,0,.06,-.02,.25);meat(m,1.45,.115,0,.02,.06,-.35,seed=4)
@dish('ig_patty')
def _(m):
    for i,(x,z,y) in enumerate(((-.19,-.10,0),(.20,-.08,0),(0,.13,.075))):patty(m,y,.235,0,x,z,i)
@dish('ig_saus')
def _(m):
    for i in range(4):
        z=-.21+.14*i if i<3 else -.07;y=.072 if i<3 else .185;m.tube('#e0785a',[(-.30,y+.02,z),(-.15,y-.005,z),(.15,y-.005,z),(.30,y+.02,z)],.072,'gloss',14)
        for d in(-1,1):lump(m,(d*.30,y+.02,z),(.072,.072,.072),('#e0785a','#cf6244'),sub=3,amp=.02,kind='gloss')
@dish('ig_ckn')
def _(m):drum(m,1.9,4,-.13,0,.10,.3,3);drum(m,1.9,4,.16,0,-.10,2.6,5);thigh(m,1.9,4,.17,0,.16,.4);thigh(m,1.8,4,-.17,0,-.17,1.4)
@dish('ig_fish')
def _(m):
    for k,(x,z,y,r) in enumerate(((-.02,-.13,0,.06),(.03,.13,0,-.05))):
        for j in range(7):
            X=-.30+.10*j;lump(m,(x+X*math.cos(r),.085,z+X*math.sin(r)),(.066,.085-.010*abs(j-2),.125-.010*abs(j-2)),(('#ff8a50','#f46e34'),('#ffa070','#fb7f46'))[j%2],rot=(0,-r,.35),pw=2.6,amp=.02,sub=3,kind='gloss')
        for j in range(6):X=-.25+.10*j;lump(m,(x+X*math.cos(r),.100,z+X*math.sin(r)),(.010,.075-.009*abs(j-2),.120-.010*abs(j-2)),('#ffe8d8','#ffe0cc'),rot=(0,-r,.35),sub=2,amp=.02,kind='gloss')
@dish('ig_shrimp')
def _(m):
    for k,(x,z,ry) in enumerate(((-.17,-.09,0),(.18,-.06,2.4),(0,.17,1.0))):
        for j in range(8):
            a=-.5+j*.50;q=.13;px,pz=math.cos(a)*q,math.sin(a)*q;c,s_=math.cos(ry),math.sin(ry);lump(m,(x+px*c-pz*s_,.075,z+px*s_+pz*c),(.060-.004*j,.068-.005*j,.052),(('#ffb59a','#f58a68'),('#ffd2c0','#fba284'))[j%2],rot=(0,-(a+ry),0),sub=3,amp=.03,kind='gloss')
        a=-.5+8*.5;px,pz=math.cos(a)*.13,math.sin(a)*.13;c,s_=math.cos(ry),math.sin(ry)
        for d in(-1,1):lump(m,(x+px*c-pz*s_+.02*d,.045,z+px*s_+pz*c+.02),(.055,.016,.030),('#f2603c','#d8482a'),rot=(0,-(a+ry)+d*.5,0),sub=2,amp=.05,kind='gloss')
@dish('ig_pota')
def _(m):
    for i,(x,z,y,r) in enumerate(((-.19,-.10,0,.17),(.17,-.12,0,.18),(-.06,.17,0,.165),(.24,.15,0,.13),(.0,.0,.20,.155))):lump(m,(x,y+r*.72,z),(r*1.18,r*.80,r*.92),('#e2b874','#c08c4c'),rot=(0,i*1.1,0),amp=.09,fq=2.4,sub=4,spot=6,seed=i,dec=.7)
@dish('ig_bread')
def _(m):
    for x,z,q in((-.19,-.09,1),(.20,-.07,1),(.0,.16,1.02)):
        bun(m,.10,.205*q,.145*q,seed=int(x*100)+40) if 0 else lump(m,(x,.115,z),(.205*q,.135*q,.205*q),('#eab05a','#c97f2e'),pw=2.5,amp=.015,sub=4,kind='gloss')
        for i in range(14):a=i*2.4;e=.15*math.sqrt(i/14);lump(m,(x+math.cos(a)*e,.252-e*e*2.2,z+math.sin(a)*e),(.014,.007,.009),('#fff3cf','#f7e2ac'),rot=(0,a,0),sub=1,amp=0)
@dish('ig_hbun')
def _(m):
    for i,z in enumerate((-.17,.0,.17)):lump(m,(0,.095,z),(.32,.100,.082),('#eab05a','#c97f2e'),pw=2.6,amp=.015,sub=4,kind='gloss');m.tube('#fff0cf',[(-.26,.188,z),(0,.196,z),(.26,.188,z)],.014,'clay',6)
@dish('ig_veg')
def _(m):lettuce(m,-.14,0,-.08,.23);tomato(m,.22,0,-.12,.145);tomato(m,.10,0,.18,.135);carrot(m,-.10,0,.27,.62,.12)
@dish('ig_sauce')
def _(m):bottle(m,-.13,0,'#dd2c1c');bottle(m,.13,.02,'#ffc21e')
@dish('ig_cheese')
def _(m):
    bottle(m,.19,-.06,'#dd2c1c',.42,.095)
    for i in range(4):m.box(('#ffc22e','#ffd150')[i%2],.36,.040,.36,-.12,.02+.042*i,.02,'gloss',.006,ry=.12*i-.1)
@dish('ig_fruit')
def _(m):
    g=random.Random(3)
    for x,z,r in((-.18,.10,.15),(-.05,-.14,.14)):
        lump(m,(x,r*1.0,z),(r*.92,r*1.08,r*.92),('#f23a44','#cf1e2c'),amp=.03,sub=4,kind='gloss',dec=.9)
        for i in range(16):a=i*2.4;h=-.6+1.3*i/16;q=math.sqrt(max(0,1-h*h));lump(m,(x+math.cos(a)*q*r*.93,r*(1.0+h*1.08),z+math.sin(a)*q*r*.93),(.008,.012,.008),('#ffe08a','#ffe08a'),sub=1,amp=0)
        for i in range(6):a=i*PI/3;lump(m,(x+math.cos(a)*r*.38,r*2.02,z+math.sin(a)*r*.38),(r*.42,r*.06,r*.15),('#6fc040','#3f8f2a'),rot=(0,-a,-.25),sub=2,amp=.05)
    for i in range(13):
        k=(0,0,0,0,0,0,1,1,1,1,2,2,3)[i];a=i*2.4;q=(.115,.085,.05,0)[k];lump(m,(.20+math.cos(a)*q,.075+.095*k,.07+math.sin(a)*q),(.066,.066,.066),('#8a5fc0','#5c3a92'),sub=3,amp=.02,kind='gloss')
@dish('ig_syrup')
def _(m):
    m.lathe('#f2a22e',[(0,0),(.19,0),(.205,.03),(.205,.25),(.17,.32),(.12,.34)],0,0,0,'gloss',32);m.lathe('#fff6e2',[(.209,.08),(.209,.22)],0,0,0,'clay',32);m.lathe('#8a5a30',[(.13,.33),(.135,.35),(.135,.41),(0,.415)],0,0,0,'clay',26);m.tube('#f2a22e',[(.20,.27,0),(.29,.24,0),(.29,.12,0),(.20,.09,0)],.022,'gloss',8)
@dish('ig_cone')
def _(m):
    for x,z in((-.20,-.06),(.20,-.04),(0,.14)):
        m.lathe('#e2a556',[(0,0),(.05,0),(.125,.34),(.14,.35),(.14,.40),(.115,.40),(.10,.33)],x,0,z,'clay',20)
        for k in range(3):m.lathe('#b9762e',[(.062+.026*k,.08+.09*k),(.067+.026*k,.09+.09*k),(.066+.026*k,.10+.09*k)],x,0,z,'clay',20)
def bowl(m,c,r,h,x=0,z=0):m.lathe(c,[(0,0),(r*.55,0),(r*.92,h*.6),(r,h),(r*.95,h),(r*.86,h*.6),(r*.5,h*.16),(0,h*.16)],x,0,z,'gloss',34)
@dish('ig_top')
def _(m):
    bowl(m,'#f4f4ee',.34,.20);lump(m,(0,.17,0),(.30,.13,.30),('#7a2f3c','#4e1a26'),amp=.05,sub=4,kind='gloss');g=random.Random(1)
    for i in range(26):a=i*2.4;q=.27*math.sqrt(i/26);lump(m,(math.cos(a)*q,.29-q*q*1.4,math.sin(a)*q),(.036,.028,.028),('#8f3a48','#5a1f2c'),rot=(0,a,0),sub=2,amp=.02,kind='gloss')
    for x,z,c in((-.1,.05,'#ffd6de'),(.10,.02,'#d8f0c4'),(.0,-.12,'#ffffff')):m.box(c,.09,.08,.09,x,.33,z,'clay',.018,ry=x*6)
@dish('ig_ptop')
def _(m):
    bowl(m,'#f4f4ee',.34,.18);g=random.Random(2);lump(m,(0,.14,0),(.30,.11,.30),('#fff1b8','#ffe28a'),amp=.10,fq=5,sub=4)
    for i in range(7):a=i*2.4;q=.20*math.sqrt((i+.5)/7);m.lathe(('#d9402e','#c2321f')[i%2],[(0,0),(.082,0),(.086,.012),(.082,.024),(0,.026)],math.cos(a)*q,.25-q*.35,math.sin(a)*q,'gloss',18)
    for i in range(5):a=i*2.4+1;q=.22;lump(m,(math.cos(a)*q,.235,math.sin(a)*q),(.07,.012,.04),('#5fae3c','#3a7a26'),rot=(0,a,.2),sub=2,amp=.05,kind='gloss')
@dish('ig_bean')
def _(m):
    lump(m,(0,.17,0),(.27,.19,.24),('#c9a06a','#a87e48'),pw=3,amp=.04,sub=4);m.lathe('#b98d55',[(.19,.30),(.25,.37),(.27,.40),(.24,.40),(.19,.35)],0,0,0,'clay',26);lump(m,(0,.36,0),(.22,.06,.22),('#4e2c1a','#351c0f'),amp=.05,sub=3)
    for i in range(22):a=i*2.4;q=.19*math.sqrt(i/22);lump(m,(math.cos(a)*q,.415-q*.25,math.sin(a)*q),(.042,.028,.030),('#6b3d22','#3e2212'),rot=(0,a*1.7,0),sub=2,amp=.02,kind='gloss')
@dish('ig_milk')
def _(m):
    m.box('#ffffff',.27,.34,.27,0,.17,0,'clay',.012).box('#4a94dc',.274,.12,.274,0,.10,0,'clay',.010)
    for d in(-1,1):m.box('#f2f6fb',.27,.018,.175,0,.395,d*.060,'clay',.004,rx=d*.80)
    m.box('#4a94dc',.27,.07,.022,0,.475,0,'clay',.004)
@dish('ig_ice')
def _(m):
    m.lathe('#b9c2cc',[(0,0),(.24,0),(.31,.24),(.325,.25),(.30,.25),(.23,.03)],0,0,0,'metal',34);g=random.Random(5)
    for i in range(15):a=i*2.4;q=.22*math.sqrt(i/15);m.box(('#dff2ff','#f4fbff','#c6e6fa')[i%3],.12,.12,.12,math.cos(a)*q,.25+.05*(i%3)-q*.2,math.sin(a)*q,'gloss',.022,ry=i*1.3,rx=g.uniform(-.5,.5))
@dish('ig_dough')
def _(m):
    m.lathe('#fffaf0',[(0,0),(.36,0),(.34,.012),(0,.02)],0,0,0,'clay',30);lump(m,(-.06,.15,-.04),(.25,.16,.24),('#fbeac6','#f0d6a2'),amp=.05,sub=4,kind='clay');lump(m,(.20,.085,.17),(.125,.09,.12),('#fbeac6','#f0d6a2'),amp=.05,sub=4)
    m.tube('#c98a4a',[(-.30,.06,.25),(.06,.06,.33)],.045,'clay',12)
@dish('ig_sweet')
def _(m):
    bowl(m,'#f2b7c4',.33,.20)
    for k,(r,y) in enumerate(((.27,.20),(.20,.28),(.12,.35),(.05,.41))):lump(m,(0,y,0),(r,.062,r),('#fffdf8','#f6ead8'),amp=.05,fq=4,sub=3,kind='gloss')
    for x,z in((-.17,.13),(.19,.08),(.0,-.19)):lump(m,(x,.29,z),(.075,.088,.075),('#f23a44','#cf1e2c'),sub=3,amp=.03,kind='gloss');lump(m,(x,.375,z),(.055,.012,.055),('#6fc040','#3f8f2a'),sub=2,amp=.15)
@dish('ig_powder')
def _(m):
    lump(m,(0,.19,0),(.27,.21,.21),('#f6ecd6','#e4d3b0'),pw=3.4,amp=.03,sub=4);m.box('#d23a24',.30,.16,.02,0,.19,.205,'clay',.008).box('#fff6e2',.20,.05,.022,0,.19,.207,'clay',.004);m.lathe('#eadcbc',[(.16,.34),(.22,.42),(.235,.44),(.21,.44),(.15,.38)],0,0,0,'clay',24);lump(m,(0,.42,0),(.185,.075,.17),('#ffffff','#f6f2ea'),amp=.08,sub=3)
@dish('ig_yang')
def _(m):
    bowl(m,'#c3c9d2',.35,.22);m.lathe('#d62c18',[(.30,.15),(.20,.175),(0,.18)],0,0,0,'gloss',34);lump(m,(-.08,.17,.05),(.10,.02,.07),('#f2583a','#d62c18'),sub=2,amp=.1,kind='gloss');m.tube('#a9793f',[(.02,.19,-.02),(.18,.30,-.13),(.34,.42,-.24)],.026,'clay',10);lump(m,(.0,.17,.0),(.09,.03,.07),('#b98848','#a07038'),sub=2,amp=.02)
@dish('ig_herb')
def _(m):
    m.box('#e7eef5',.46,.02,.34,0,.01,0,'gloss',.008).box('#ffe06a',.34,.15,.21,-.03,.095,-.03,'gloss',.016).box('#fff0a8',.06,.12,.20,.19,.08,-.02,'gloss',.012,rz=-.5) if 0 else m.box('#e7eef5',.56,.02,.40,0,.01,0,'gloss',.008).box('#ffdc55',.36,.16,.22,-.04,.10,-.05,'gloss',.016)
    rosem(m,.02,.05,.15,2.3,.15);rosem(m,.10,.20,-.04,1.7,.5)
@dish('ig_noodle')
def _(m):
    g=random.Random(7)
    for i in range(34):a=i*2.4;q=.085*math.sqrt(i/34);e=(g.uniform(-.06,.06),g.uniform(-.05,.05));m.tube(('#f9df8c','#f0cf6e')[i%2],[(-.34,.10+math.sin(a)*q+e[0],math.cos(a)*q+e[1]),(0,.10+math.sin(a)*q*.8,math.cos(a)*q*.8),(.34,.10+math.sin(a)*q-e[0],math.cos(a)*q-e[1])],.0125,'clay',5)
    m.lathe('#d23a24',[(.098,-.045),(.104,0),(.098,.045)],0,.10,0,'clay',20,rz=1.5708) if 0 else m.tube('#d23a24',[(-.05,.10,0),(.05,.10,0)],.094,'clay',20)
@dish('ig_rnood')
def _(m):
    for s0 in range(2):
        for k in range(4):m.tube(('#f9df8c','#f2d070')[k%2],[(-.27+.54*t,.05+.10*s0+.025*math.sin(t*PI*14+k),-.20+.135*k+.035*math.sin(t*PI*14+k*1.6)) for t in np.linspace(0,1,30)],.030,"clay",4)
@dish('ig_egg')
def _(m):
    for x,z,y,c in((-.17,-.08,0,0),(.16,-.10,0,1),(.0,.15,0,0)):lump(m,(x,.155,z),(.125,.16,.125),(('#fbe6cc','#eccaa0'),('#fff6ea','#f2dcc0'))[c],amp=.01,sub=4,kind='gloss',dec=.9)
@dish('ig_rice')
def _(m):
    m.lathe('#3a3f4a',[(0,0),(.26,0),(.33,.06),(.34,.20),(.355,.21),(.32,.21),(.30,.08)],0,0,0,'gloss',34);lump(m,(0,.17,0),(.305,.15,.305),('#ffffff','#f6f0e4'),amp=.06,fq=5,sub=4);g=random.Random(4)
    for i in range(90):a=i*2.4;q=.27*math.sqrt(i/90);lump(m,(math.cos(a)*q,.322-q*q*1.5,math.sin(a)*q),(.030,.014,.014),('#ffffff','#fbf6ea'),rot=(0,g.uniform(0,6),g.uniform(-.4,.4)),sub=1,amp=0,kind='gloss')
@dish('ig_gim')
def _(m):
    for i in range(3):m.box(('#1d3a2a','#24482f')[i%2],.42,.012,.40,-.13,.008+.014*i,-.04,'clay',.003,ry=.05*i)
    m.box('#ffd21e',.58,.075,.075,.02,.085,-.14,'gloss',.014).box('#ffe04a',.58,.075,.075,.02,.085,-.05,'gloss',.014).box('#f58a24',.58,.065,.065,.02,.080,.045,'gloss',.012).box('#f29a9a',.58,.075,.085,.02,.085,.14,'gloss',.014)
    for i in range(6):lump(m,(-.24+.10*i,.085,.235),(.075,.045,.040),('#4f9a3e','#2f6f28'),amp=.12,sub=3,kind='gloss')
@dish('ig_mandu')
def _(m):
    for x,z,y in((-.18,-.10,0),(.18,-.10,0),(0,.13,0)):
        lump(m,(x,.10,z),(.19,.105,.125),('#fffaf0','#efe2c8'),amp=.03,sub=4,kind='gloss')
        for i in range(6):t=-.5+i/5;lump(m,(x+t*.28,.185-.10*t*t,z),(.026,.050,.030),('#fffdf6','#efe2c8'),rot=(.3,0,0),sub=2,amp=.03)
@dish('ig_cream')
def _(m):bottle(m,0,0,'#fff3df')
ST_=None
def can2(m,x,y,z,c,c2,s=1,h=.20,r=.062):
    m.lathe(c,[(r*.84*s,0),(r*s,.014*s),(r*s,(h-.02)*s),(r*.84*s,h*s)],x,y,z,'gloss',22);m.lathe(c2,[(r*1.012*s,h*.34*s),(r*1.012*s,h*.62*s)],x,y,z,'clay',22);m.lathe('#d3d9e0',[(r*.84*s,h*s),(r*.80*s,(h+.006)*s),(r*.74*s,(h-.006)*s),(0,(h-.006)*s)],x,y,z,'metal',22);m.lathe('#d3d9e0',[(0,0),(r*.84*s,0)],x,y,z,'metal',22)
def pet(m,x,z,liq,cap,lab,s=1,y=0):
    m.lathe(liq,[(0,0),(.085*s,0),(.100*s,.02*s),(.094*s,.10*s),(.102*s,.17*s),(.102*s,.30*s),(.085*s,.37*s),(.036*s,.45*s),(.034*s,.475*s)],x,y,z,'gloss',26);m.lathe(lab,[(.1045*s,.175*s),(.1045*s,.295*s)],x,y,z,'clay',26);m.lathe(cap,[(.042*s,.465*s),(.042*s,.515*s),(0,.52*s)],x,y,z,'clay',18)
COL,CID=('#4a1c10','#e23a2a','#f4c14a'),('#4fbf6a','#f4f8f2','#ffffff')
@dish('dk_cola')
def _(m):pet(m,-.06,0,*COL,1.05);can2(m,.14,0,.06,'#4a1c10','#f4c14a',1.25)
@dish('dk_cider')
def _(m):pet(m,-.06,0,*CID,1.05);can2(m,.14,0,.06,'#43b463','#ffffff',1.25)
@dish('ig_mu')
def _(m):
    bowl(m,'#f6fbfb',.33,.20);g=random.Random(2);lump(m,(0,.13,0),(.27,.07,.27),('#eef6f2','#dcebe4'),sub=3)
    for i in range(22):a=i*2.4;q=.24*math.sqrt(i/22);m.box(('#ffffff','#f3f9f0','#eaf5ee')[i%3],.10,.10,.10,math.cos(a)*q,.21+.045*(i%3)-q*.25,math.sin(a)*q,'gloss',.014,ry=i*1.3,rx=g.uniform(-.6,.6))
@dish('ig_sc')
def _(m):
    for x,z,c in((-.17,-.06,'#c8261a'),(.17,-.04,'#c8261a'),(0,.16,'#ffc21e')):scup(m,4.4,x,0,z,c)
def mug(m,x,z,f,fo,s=1,y=0):
    m.lathe('#e6f0f4',[(0,0),(.092*s,0),(.100*s,.012*s),(.100*s,.035*s)],x,y,z,'gloss',26)
    if f>0:m.lathe('#f6b21e',[(.096*s,.035*s),(.100*s,(.035+.20*f)*s),(0,(.035+.20*f)*s)],x,y,z,'gloss',26)
    if f<1:m.lathe('#dfeaf0',[(.100*s,(.035+.20*f)*s),(.103*s,.27*s),(.096*s,.27*s),(.094*s,(.04+.20*f)*s)],x,y,z,'gloss',26)
    if fo>0:
        b0=.225 if f>.95 else .03+.20*f;t=b0+.01+.05*fo;m.lathe('#fffaf0',[((.101 if f>.95 else .092)*s,b0*s),((.106 if f>.95 else .092)*s,t*s),(.07*s,(t+.03*fo)*s),(0,(t+.04*fo)*s)],x,y,z,'clay',26)
        for i in range(8):a=i*PI/4;lump(m,(x+math.cos(a)*.075*s,y+(t+.008)*s,z+math.sin(a)*.075*s),((.036 if f>.95 else .018)*s,.020*s,(.036 if f>.95 else .018)*s),('#fffdf6','#f4ead6'),sub=2,amp=.05)
    m.tube('#e6f0f4',[(x+.095*s,y+.22*s,z),(x+.165*s,y+.20*s,z),(x+.170*s,y+.10*s,z),(x+.098*s,y+.065*s,z)],.016*s,'gloss',8)
@dish('beer')
def _(m):mug(m,-.12,-.02,1,1,1.25);mug(m,.14,.05,1,1,1.25)
for i,(f,fo) in enumerate(((0,0),(.35,.15),(.7,.25),(.98,.35),(1,.7),(1,1.1))):dish('br_%d'%i)(lambda m,f=f,fo=fo:mug(m,0,0,f,fo,1.05))
exec(a3[a3.index('def cab(m'):a3.index('@dish',a3.index('def cab(m'))]) if 0 else None
@dish('kb_beer')
def _(m):
    m.box('#5a3a26',.98,.46,.94,0,.23,0,'clay',.012).box('#3f2818',.98,.05,.90,0,.025,.01,'clay',.006).box('#e9dcc4',1,.045,1,0,.482,0,'clay',.010)
    m.box('#aab2bd',.78,.035,.42,0,.515,.16,'metal',.010).box('#3a4049',.70,.006,.34,0,.536,.16,'iron',.002)
    for i in range(7):m.box('#8f98a4',.70,.008,.012,0,.541,.02+.046*i,'metal',.002)
    for x in(-.28,.28):m.lathe('#d9a63a',[(0,0),(.060,0),(.060,.02),(.040,.04),(.040,.40),(.055,.42)],x,.505,-.27,'metal',20)
    m.tube('#d9a63a',[(-.34,.95,-.27),(.34,.95,-.27)],.062,'metal',18)
    for x in(-.20,.20):
        m.tube('#c9ced6',[(x,.95,-.24),(x,.95,-.10),(x,.90,-.06),(x,.86,-.05)],.022,'metal',12);m.lathe('#2b2f38',[(0,0),(.020,0),(.034,.14),(.030,.20),(0,.215)],x,.985,-.13,'gloss',16);m.lathe('#f4c14a',[(.0345,.07),(.0345,.13)],x,.985,-.13,'clay',16)
    m.lathe('#f6b21e',[(0,0),(.10,0),(.10,.02),(0,.02)],0,.95,-.215,'gloss',26,rx=1.5708)
@dish('ig_cold')
def _(m):
    W,H_,Dp='#d63a2a','#f4f8fb','#c3ccd6'
    m.box(W,.94,1.62,.10,0,.81,-.40,'clay',.02);
    for a in(-1,1):m.box(W,.07,1.62,.84,a*.435,.81,0,'clay',.02)
    m.box(W,.94,.20,.86,0,.10,0,'clay',.02).box(W,.94,.24,.86,0,1.56,0,'clay',.03).box('#fff6e2',.66,.12,.02,0,1.56,.435,'clay',.006).box(H_,.80,1.26,.02,0,.82,-.34,'clay',.004)
    for i in range(3):m.box('#eef4f8',.80,.022,.66,0,.24+.40*i,.0,'gloss',.006)
    for k,(y,f) in enumerate(((.255,0),(.655,1),(1.055,2))):
        if f==1:
            for i in range(4):can2(m,-.30+.20*i,y,.18,'#4a1c10' if i<2 else '#43b463','#f4c14a' if i<2 else '#ffffff',1.32,.19);can2(m,-.30+.20*i,y,-.04,'#4a1c10' if i<2 else '#43b463','#f4c14a' if i<2 else '#ffffff',1.32,.19)
        if f==0:
            for i in range(4):pet(m,-.30+.20*i,.14,*(COL if i<2 else CID),.64,y)
        if f==2:
            for i in range(3):
                x=-.27+.27*i
                if i<2:m.lathe('#f6fbfb',[(0,0),(.085,0),(.115,.09),(.12,.10),(.10,.10),(0,.085)],x,y,.14,'gloss',22);[m.box('#ffffff',.05,.05,.05,x+math.cos(j*2.4)*.055,y+.12,.14+math.sin(j*2.4)*.055,'gloss',.006,ry=j) for j in range(6)]
                else:scup(m,3.0,x,y,.14)
    m.tube('#dfe6ec',[(.36,.55,.47),(.36,1.12,.47)],.020,'metal',10)
exec(a3[a3.index("F1.clear()"):].replace('fd3','fd6').replace("('kb','bed','cab','chair')","('zz',)"))
