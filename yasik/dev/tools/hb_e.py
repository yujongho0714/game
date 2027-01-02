# 눈으로 볼 사진: 바닥과 벽지 모두, 인부 가까이, 임시 가구, 숨바꼭질 집
def cam(x,y,z,d):ev("([x,y,z,d])=>{const v=__g.HOME.v,C=v.C;C.clearViewOffset();C.position.set(x-v.h.w/2,y+d*.62,z-v.h.h/2+d*.78);C.lookAt(x-v.h.w/2,y,z-v.h.h/2);C.updateProjectionMatrix();C.updateMatrixWorld()}",[x,y,z,d])
tl={f'{(i%5)*2+a},{1+(i//5)*2+b_}':i for i in range(13) for a in(0,1) for b_ in(0,1)};wp={}
for i in range(10):wp[f'h,{i},0,1']=i
wp['v,0,0,1']=10;wp['v,0,1,1']=10;wp['v,0,2,1']=11;wp['v,0,3,1']=11
setup(['apt',{'it':[],'wl':0,'fl':0,'tl':tl,'wp':wp,'bs':1}]);g.click('#myh');step(1);pic('cat')
setup(['house',{'it':[dict(t=t,x=x,y=y,r=0) for t,x,y in[('toilet',0,0),('basin',1,0),('shower',2,0),('washer',3,0),('tv3',4,0),('desk',6,0),('shelf',8,0),('curtain',9,0),('bunk',0,2),('box',2,2),('pool3',10,0),('pool1',10,3),('tramp',12,3),('sand',10,5),('tent',12,5)]],'wl':0,'fl':0,'bs':1}]);g.wait_for_selector('#myh');g.click('#myh');step(1);pic('fur')
# 인부 가까이
setup(['villa',{'it':[],'wl':0,'fl':0,'bs':1}]);g.wait_for_selector('#myh');g.click('#myh');step(.5)
def job(js,k,ts):
 cl('.hr [data-a=edit]');cl('.hr [data-a=bd]');ev("()=>{const B=__g.HOME.v.BD,v=B.v,h=__g.HOME.v.h,D=v.D,Q=v.Q;"+js+";B.ui()}");cl('.bb [data-go]');cl('.bdq #go')
 a=0
 for i,t in enumerate(ts):
  step(t-a);a=t;cam(4,.5,2.5,11);pic(k+str(i))
 cl('.hr [data-a=fin]');step(.5)
job("Q.setFloor(h,D,Q.boxCells([1,1],[6,4]),8)",'wf',[2.2,3.0]);job("Q.basePaper(D,7)",'wp',[2.2,3]);job("Q.setWall(h,D,['v,3,1','v,3,2','v,3,3','h,4,2','h,5,2'],'w')",'ww',[2.2,4.4])
# 숨바꼭질 집
wa={}
for e in'v,2,0 v,2,1 h,0,2 v,4,0 v,4,1 h,3,2 v,6,0 v,6,1 v,6,2 h,6,3 h,8,3 h,9,3 v,8,0 v,8,1 v,3,4 v,3,5 v,3,6 h,1,4 h,2,4 v,5,4 v,5,5 h,6,5 h,7,5 v,8,5 v,8,6 h,5,7 h,6,7 v,12,1 v,12,2 v,12,5 v,13,3 h,13,3 h,12,6 h,13,6'.split():wa[e]='w'
wa.update({'h,1,2':'d','h,2,2':'d','h,7,3':'a','v,8,2':'d','v,10,3':'g','v,10,4':'g','v,8,7':'a'})
setup(['house',{'it':[{'t':'ward','x':0,'y':0,'r':0},{'t':'curtain','x':3,'y':0,'r':0},{'t':'box','x':9,'y':0,'r':0},{'t':'bed1','x':7,'y':0,'r':0},{'t':'tent','x':13,'y':0,'r':0}],'wl':2,'fl':1,'wa':wa,'tl':{'2,0':10,'2,1':10,'3,0':10,'3,1':10},'bs':1}]);g.wait_for_selector('#myh');g.click('#myh');step(1);print('못 가는 방',ev("__g.HOME.v.BD.v.Q.blocked(__g.HOME.v.h,__g.HOME.v.R).length"));pic('hide');cl('.bhx [data-a=low]');step(1);pic('hidelow')
