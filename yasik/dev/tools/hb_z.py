# 크게 보기와 두 손가락
D="__g.HOME.v.BD.v.D"
setup(['house',{'it':[{'t':'mat','x':0,'y':0,'r':0}],'wl':0,'fl':0}]);g.click('#myh');step(.5);cl('.hr [data-a=edit]');cl('.hr [data-a=bd]');step(.2)
a=xy(7,4);b_=xy(8,4);w0=b_[0]-a[0];P="(t,id,x,y)=>document.querySelector('.hom .hv').dispatchEvent(new PointerEvent(t,{pointerId:id,clientX:x,clientY:y,pointerType:'touch',bubbles:true}))"
pe=lambda t,i,x,y:ev("([t,i,x,y])=>("+P+")(t,i,x,y)",[t,i,x,y])
pe('pointerdown',1,a[0],a[1]);ok('한 손가락은 칠함',ev(f"Object.keys({D}.tl).length")==1);pe('pointerdown',2,b_[0]+60,a[1]);ok('두 손가락이 닿으면 칠한 것 취소',ev(f"Object.keys({D}.tl).length")==0 and ev('__g.HOME.v.BD.v.un.length')==0)
pe('pointermove',1,a[0]-60,a[1]);pe('pointermove',2,b_[0]+120,a[1]);pe('pointerup',1,a[0]-60,a[1]);pe('pointerup',2,b_[0]+120,a[1]);z=ev('__g.HOME.v.BD.v.zm.z');c=xy(7,4);d=xy(8,4);ok('벌리면 커짐',z>1.3 and abs((d[0]-c[0])/w0-z)<.05,[round(z,2),round(w0),round(d[0]-c[0])])
ok('놓은 뒤 안 칠해짐',ev(f"Object.keys({D}.tl).length")==0);q=xy(6.5,4.5);g.mouse.click(*q);ok('크게 본 채로 그 칸이 맞게 칠해짐',ev(D+".tl['6,4']")==2,ev(f"JSON.stringify({D}.tl)"));step(.2);pic('zoom');lap('크게 보기')
cl('.bhx [data-a=big]');e=xy(8,4)[0]-xy(7,4)[0];ok('작게 보기로 돌아옴',abs(e-w0)<1);cl('.bhx [data-a=big]');ok('단추로 크게',ev('__g.HOME.v.BD.v.zm.z')==2);ev("()=>{__g.HOME.v.BD.set({tab:'p',br:'one',pk:6})}");q=xy(5,0,1.6);g.mouse.click(*q);ok('크게 본 채로 벽지',ev(f"Object.keys({D}.wp).length")==1,ev(f"JSON.stringify({D}.wp)"))
cl('.bb [data-go]');cl('.bdq #go');step(.3);ok('공사 중엔 원래 크기',abs(xy(8,4)[0]-xy(7,4)[0])>0 and ev('__g.HOME.v.C.zoom')==1);cl('.hr [data-a=fin]');step(.2)
