// 방2: 알바 인격(꿈·버릇·기억·친밀도·부탁·재롱), 단골 손님, 점장, 폰 알림 규칙. 화면은 room_phone.js
// sim.js 를 부르지 않고, 필요한 것은 X(sim.js 의 PX)로 받음. 숫자는 모두 여기 R 에 있음
export const R={
  quiet:[30,45],        // 폰은 이만큼(분)에 한 번만. 가게 늘리기·방치 가게의 연락과 알바 부탁이 같이 씀
  live:{wait:8,gap:180},// 지금 보고 있는 가게 문제: 몇 초 이어지면 알리나, 다음 알림까지 몇 초(진짜 시간)
  cut:.85,              // 문제가 남아 있는 방치 가게 수입 배수(-15%)
  show:{gap:[70,120],t:4.2,tip:400,near:3,min:.35}, // 재롱: 사이(초), 길이(초), 손님 한 명 팁(원), 같이 보는 손님 수, 급한 손님이 있으면 안 함
  love:{praise:2,day:1,ask:9,edu:2,show:.5},        // 친밀도가 오르는 크기
  ask:{every:4,keep:3,snack:2000,stage:5000},       // 부탁: 며칠에 한 번, 며칠 기다리나, 드는 돈
  mg:{hire:50000,cut:.05,max:40000,auto:15000,keep:3},// 점장: 뽑는 값, 하루 매출 몫, 하루 최대, 알아서 쓰는 한도(원), 가게 돈이 그 몇 배는 있어야
  rg:{p:.16,day:2,pat:1.3,same:.7,gift:5,pay:1000}  // 단골: 올 확률, 하루 몇 명, 참을성, 지난번 음식을 또 찾을 확률, 몇 번째마다 선물, 선물(원)
};
const pick=l=>l[Math.random()*l.length|0],rng=([a,b])=>a+Math.random()*(b-a),hash=v=>{v=Math.imul((v>>>0)^(v>>>15),0x2c1b3c6d);v=Math.imul(v^(v>>>12),0x297a2d39);return(v^(v>>>15))>>>0};

// ── 꿈: [이름, 재주, 재롱 말, 손님 말, 평소 말]
export const DREAM={
  sing:{n:'가수',w:'노래',go:['한 곡 뽑겠습니다!','이 노래는 손님 거예요'],ok:['노래 잘한다!','앙코르!'],say:['오늘 밤에도 연습하러 가요','제 목소리, 손님한테 들렸을까요?','노래 대회 신청서 써 놨어요','불판 소리에 음을 맞춰 봤어요']},
  dance:{n:'댄서',w:'춤',go:['발이 먼저 움직여요!','원, 투, 원 투 쓰리!'],ok:['춤 좀 추네!','멋지다!'],say:['서 있을 때도 발은 연습 중이에요','새 안무 짰어요. 이름은 뒤집개 춤','무대에서 떨리면 여기 생각하려고요','음악 나오면 못 참아요']},
  magic:{n:'마술사',w:'마술',go:['자, 여기 아무것도 없죠?','눈 크게 뜨고 보세요'],ok:['어떻게 했지?','우아, 신기해!'],say:['동전이 어디 갔게요?','모자에서 비둘기 꺼내는 게 꿈이에요','어제는 카드를 두 장이나 안 떨어뜨렸어요','손님 눈이 커질 때가 제일 좋아요']},
  gag:{n:'개그맨',w:'개그',go:['붕어빵이 바다에 가면? 퉁퉁 불어요!','왕이 넘어지면? 킹콩!'],ok:['아하하, 뭐야!','웃겨서 눈물 나'],say:['웃긴 얘기 적는 공책이 세 권째예요','사장님 방금 웃으셨죠?','오늘 개그는 아직 안 식었어요','아무도 안 웃으면 제가 웃으면 돼요']},
  paint:{n:'화가',w:'그림',go:['잠깐만요, 금방 그려 드릴게요','지금 그 표정 딱 좋아요'],ok:['나랑 똑같다!','집에 걸어 둘래'],say:['노을 색이 시럽 색이랑 똑같아요','손님 얼굴은 다 달라서 재밌어요','언젠가 전시회 하면 꼭 오세요','영수증 뒤에 그려도 되죠?']},
  ball:{n:'축구 선수',w:'공 묘기',go:['안 떨어뜨리고 열 번!','잘 보세요, 무릎 다음 머리!'],ok:['발재간 좋네!','국가대표감이다'],say:['출근도 뛰어서 했어요','쟁반 나르기도 훈련이에요','골 넣으면 이 가게 이름 외칠게요','다리에 힘이 남아요']},
  photo:{n:'사진가',w:'사진',go:['하나, 둘, 셋!','빛 좋다. 여기 보세요'],ok:['사진 잘 나왔다!','나 이거 보내 줘요'],say:['김 오를 때가 제일 예쁘게 나와요','골목 사진만 백 장 넘게 찍었어요','사장님 뒷모습도 찍어 놨어요','밤 불빛은 숨 참고 찍어야 해요']},
  poet:{n:'시인',w:'시',go:['손님께 한 줄 드릴게요','제목, 따끈한 봉투'],ok:['마음이 따뜻해지네','한 줄 더 해 줘요'],say:['방금 좋은 문장이 떠올랐는데 잊었어요','손님 말투는 다 시 같아요','비 오는 날엔 두 줄이 더 나와요','공책에 사장님 얘기도 있어요']}};
export const DKEY=Object.keys(DREAM);
// ── 버릇: [이름, 말]
export const HABIT=[['숫자 세기',['지금까지 봉투 몇 개 나갔게요?','계단은 세면서 올라와요']],['콧노래',['흠흠흠… 아, 들렸어요?','콧노래가 나오면 기분 좋은 거예요']],['간판에 인사하기',['간판한테 인사하고 왔어요','간판도 오늘 기분 좋아 보여요']],['메모하기',['적어 뒀어요. 손님은 덜 달게','메모장이 또 꽉 찼어요']],['모자 고쳐 쓰기',['모자가 자꾸 돌아가요','모자 똑바로 됐어요?']],['혼잣말',['이건 이쪽, 저건 저쪽… 네? 혼잣말이에요','혼자 얘기하면 덜 틀려요']],['길고양이 챙기기',['고양이가 오늘도 기다리고 있었어요','물그릇 갈아 주고 왔어요']],['뒷정리 두 번 하기',['한 번 더 닦아야 마음이 놓여요','불 껐는지 두 번 봐요']],['하늘 보기',['오늘은 별이 보여요','달이 붕어빵 색이에요']],['일찍 오기',['삼십 분 먼저 왔어요','일찍 오면 골목이 조용해서 좋아요']]];
// 말투(성격 다섯과 짝): 친해질수록 바뀌는 말 [서먹, 편함, 단짝]
const CLOSE=[[['저 잘하고 있는 거죠!'],['사장님이랑 있으면 금방 가요!'],['사장님 가게가 제 가게 같아요!']],[['필요하시면 불러 주세요'],['이제 눈빛만 봐도 알겠어요'],['오래 같이 일하고 싶습니다']],[['저기… 아니에요'],['저, 여기 와서 말이 늘었어요'],['사장님한테는 말할 수 있어요']],[['사장님 웃는 거 한 번 봤습니다'],['저 없으면 심심하실걸요'],['사장님은 제 첫 번째 팬이에요']],[['순서대로 하고 있어요'],['사장님 걸음 소리도 구별돼요'],['이 가게 일지는 제가 끝까지 쓸게요']]];
export const TALK=['씩씩하게 말해요','차분하게 말해요','조그맣게 말해요','장난스럽게 말해요','또박또박 말해요'];
export const closeOf=a=>a>=75?2:a>=30?1:0,CLOSEN=['서먹한 사이','편한 사이','단짝'];
// ── 인격 만들기. 옛 저장의 직원도 처음 볼 때 저절로 생김
export function soul(s,w){if(w.ps)return w.ps;const h=hash((w.v>>>0)+w.id.charCodeAt(1)*7919),used=(s.staff||[]).filter(q=>q.ps).map(q=>q.ps.dr),L=DKEY.filter(k=>!used.includes(k)),l=L.length?L:DKEY;
  const old=w.xp>0||w.lv>1;return w.ps={dr:l[h%l.length],hb:(h>>>8)%HABIT.length,t:(w.v>>>0)%5,d:old?Math.max(1,Math.min(s.day-1||1,Math.round((w.xp||0)/40))):0,c:0,a:old?Math.min(40,10+(w.lv-1)*8):8,mm:[[old?'old':'first',s.day]],la:s.day+(h>>>16)%3}}
const memo=(p,m)=>{p.mm=[...(p.mm||[]),m].slice(-6)},up=(p,n)=>{p.a=Math.max(0,Math.min(100,p.a+n))};
// 기억 한 줄. 말풍선과 폰에서 같이 씀
export const MEM={first:()=>'처음 출근한 날',old:()=>'사장님과 처음 불 켠 날',praise:x=>`칭찬을 ${x}번 들은 날`,ask:x=>({rest:'푹 쉬게 해 준 날',praise:'칭찬 세 번 해 준 날',learn:'일을 가르쳐 준 날',snack:'간식 사 준 날',stage:'무대를 응원해 준 날'})[x],show:x=>`${DREAM[x]?DREAM[x].w:'재주'} 보여 주고 박수받은 날`,lv:x=>x===2?'매니저가 된 날':'100일이 된 날'};
const memSay=(s,p)=>{const m=pick(p.mm||[['first',s.day]]),n=s.day-m[1];return n<1?`오늘이 ${(MEM[m[0]]||MEM.first)(m[2])}이에요`:`${(MEM[m[0]]||MEM.first)(m[2])}, 벌써 ${n}일 전이네요`};
// 말풍선 말: 가끔 그 사람만의 말로 바꿈. 없으면 null → 원래 말(crewtalk)
export function say(k,w,s){const p=w&&w.ps;if(!p||!DREAM[p.dr])return null;const D=DREAM[p.dr];if(k==='show')return pick(D.go);if(!['idle','hi','bye','happy'].includes(k)||Math.random()>(k==='idle'?.75:.4))return null;const r=Math.random();return r<.34?pick(D.say):r<.58?pick(HABIT[p.hb][1]):r<.78?pick(CLOSE[p.t][closeOf(p.a)]):memSay(s,p)}
export const clap=k=>pick((DREAM[k]||DREAM.sing).ok);
export function praised(s,w,fresh){const p=soul(s,w);if(!fresh)return;p.c++;p.pd=p.pd===undefined||p.pn!==s.day?1:p.pd+1;p.pn=s.day;up(p,R.love.praise);if(p.c===1||p.c%10===0)memo(p,['praise',s.day,p.c]);if(p.rq&&p.rq.k==='praise'&&p.pd>=3)granted(s,w)}
// ── 부탁: 안 들어줘도 아무 일 없음
export const ASK={rest:{t:'내일 하루 쉬고 싶어요',h:'상점 알바 칸에서 쉬게 하기를 누르면 돼요',b:'하루 쉬게 해 주기'},praise:{t:'오늘 칭찬 세 번만 해 주세요',h:'장사 중에 가까이 가서 하트를 세 번 보내요'},learn:{t:'일을 더 배우고 싶어요',h:'상점 알바 칸에서 교육을 한 번 시켜 줘요'},snack:{t:'간식 먹고 힘내고 싶어요',h:'간식을 사 주면 기분이 좋아져요',b:'간식 사 주기',c:R.ask.snack},stage:{t:'이번에 작은 무대에 서게 됐어요',h:'꽃다발을 보내 응원해요',b:'꽃다발 보내기',c:R.ask.stage}};
function granted(s,w){const p=w.ps,k=p.rq&&p.rq.k;if(!k)return;p.rq=null;up(p,R.love.ask);w.md=Math.min(100,(w.md??70)+15);memo(p,['ask',s.day,k]);p.ad=(p.ad||0)+1;s.evP=1;if(s.ph)s.ph.q=s.ph.q.filter(c=>!(c.kind==='ask'&&c.who&&c.who.id===w.id))}
function askNew(s,w){const p=w.ps,L=['praise','snack',...(p.a>=30?['stage']:[]),...((w.tr||0)>=3?['rest','rest']:[]),...(w.edd!==s.day&&Object.values(w.ed||{}).reduce((a,b)=>a+b,0)<9?['learn']:[])];p.rq={k:pick(L),day:s.day};p.la=s.day}
// ── 재롱
const showOK=(s,X)=>{const W=s.cust.filter(c=>c.st==='wait'&&c.sp!=='rider');return W.length&&!W.some(c=>c.p/c.pm<R.show.min)&&s.time<X.dayLen(s)-20?W:null};
// 참이면 이 직원은 이번 차례 일을 안 함
export function showStep(s,w,dt,X){const p=soul(s,w),h=w.sh;if(!h){p.sT=(p.sT??rng(R.show.gap)*.45)-dt;if(p.sT>0||w.hold||(s.staff||[]).some(q=>q.sh))return false;const L=showOK(s,X);if(!L){p.sT=4;return false}let b=null,bl=99;for(const c of L){const k=X.serveAt(s,c);if(!k)continue;const r=X.bfs(s,w,k);if(r&&r.length<bl){bl=r.length;b=[c,k]}}if(!b||bl>11){p.sT=8;return false}w.sh={k:p.dr,c:b[0].id,tk:b[1],t:0,on:0,w:0};w.tk=null;w.to=null}
  const q=w.sh,c=s.cust.find(c=>c.id===q.c&&c.st==='wait'),[x,y]=q.tk.split(',').map(Number),end=()=>{w.sh=null;p.sT=rng(R.show.gap);w.rt=0;return false};if(!q.on){q.w+=dt;if(!c||q.w>7)return end();const P=X.bfs(s,w,q.tk);if(!P)return end();const g=P.length>1?P[1]:P[0],dx=g[0]+.5-w.x,dy=g[1]+.5-w.y,d=Math.hypot(dx,dy);if(P.length>1||d>.05){const v=Math.min(d,3*dt);if(d){w.x+=dx/d*v;w.y+=dy/d*v;w.dx=dx/d;w.dy=dy/d}w.mv=1;return true}q.on=1;w.mv=0;const D=Math.hypot(x+.5-w.x,y+.5-w.y)||1;w.dx=(x+.5-w.x)/D;w.dy=(y+.5-w.y)/D;X.emit(s,'shw',{a:'go',x:w.x,y:w.y,w:w.id,s:q.k});return true}
  q.t+=dt;w.mv=0;for(const c of s.cust)if(c.st==='wait')c.p=Math.min(c.pm,c.p+dt);if(q.t<R.show.t)return true;
  // 끝: 앞 손님과 둘레 손님이 팁을 줌. 친할수록, 기분이 좋을수록 조금 더
  const L=s.cust.filter(c=>c.st==='wait'&&c.sp!=='rider').sort((a,b)=>(b.id===q.c)-(a.id===q.c)).slice(0,R.show.near),v=Math.round(L.length*R.show.tip*X.pm(s)*(1+p.a/200)*(.8+(w.md??70)/350)/100)*100;
  if(v){s.rev+=v;s.tips+=v;w.md=Math.min(100,(w.md??70)+3);up(p,R.love.show);p.sn=(p.sn||0)+1;p.st=(p.st||0)+v;if(p.sn===1||p.sn%15===0)memo(p,['show',s.day,p.dr])}X.emit(s,'shw',{a:'end',x:w.x,y:w.y,w:w.id,s:q.k,v,c:L.map(c=>c.id)});end();return true}
// ── 단골 손님: 얼굴·이름·말투가 정해져 있고, 지난번 음식을 기억함
export const REG={
  man:{n:'만득 아저씨',look:{skin:2,hair:'short',hc:0,out:'kimjang',oc:3,hat:'gunbam',face:'proud',ex:'must',mk:'none',mo:'base',ap:-1},first:'허허, 이 집 냄새에 끌려왔구먼',hi:f=>`사장님, 지난번 ${f} 그거 또 주게!`,eat:f=>`크으, 역시 ${f}! 이 맛이야`,gift:'이건 내가 주는 정일세',d:'두부 가게를 삼십 년 하신 분'},
  eun:{n:'은서 씨',look:{skin:0,hair:'pony',hc:1,out:'trench',oc:12,hat:'none',face:'sleepy',ex:'glass',mk:'none',mo:'base',ap:-1},first:'야근 끝나고 처음 와 봐요',hi:f=>`퇴근하면서 ${f} 생각만 했어요`,eat:()=>'이제야 하루가 끝난 것 같아요',gift:'맨날 고마워서요. 작은 거예요',d:'병원에서 밤에 일하는 간호사'},
  chun:{n:'춘배 기사님',look:{skin:5,hair:'perm',hc:2,out:'track',oc:9,hat:'cap',face:'smile',ex:'none',mk:'none',mo:'grin',ap:-1},first:'손님이 여기 맛있다길래 차 세웠지요',hi:f=>`어이쿠, 오늘도 ${f} 하나 싣고 갑시다`,eat:()=>'기름값보다 이게 더 힘이 나요',gift:'오늘 손님이 많았어요. 나눠야지',d:'골목을 제일 잘 아는 택시 기사'},
  ok:{n:'옥분 여사님',look:{skin:1,hair:'bun',hc:9,out:'hanbok',oc:5,hat:'none',face:'moon',ex:'glass',mk:'blush',mo:'lips',ap:-1},first:'어머, 젊은 사장님들이 하는 가게네',hi:f=>`그때 그 ${f}, 우리 영감도 좋아하더라`,eat:()=>'옛날 생각나는 맛이야',gift:'둘이서 맛난 거 사 먹어요',d:'노래 교실 반장님'},
  jun:{n:'준이 씨',look:{skin:0,hair:'spiky',hc:3,out:'hood',oc:6,hat:'none',face:'round',ex:'scarf',mk:'freck',mo:'base',ap:-1},first:'공부하다 배고파서 나왔어요',hi:f=>`저 또 왔어요. ${f} 먹으면 외운 게 안 날아가요`,eat:()=>'이거 먹고 한 장 더 볼게요',gift:'저 시험 붙었어요! 한턱낼게요',d:'자격증 시험을 준비하는 청년'}};
export const regLook=c=>REG[c.rg]&&REG[c.rg].look;
export function regCome(s,c){if(s.day<2||c.sp||c.idn||c.gp||(s.rgN||0)>=R.rg.day||s.cust.some(q=>q.rg&&q!==c)||Math.random()>R.rg.p)return;const G=s.rg||(s.rg={}),L=Object.keys(REG).filter(k=>(G[k]||{}).d!==s.day);if(!L.length)return;const k=pick(L),g=G[k];c.rg=k;s.rgN=(s.rgN||0)+1;c.p=c.pm=c.pm*R.rg.pat;if(g&&g.l&&s.menu.includes(g.l)&&!c.o.includes(g.l)&&Math.random()<R.rg.same)c.o=[g.l,...c.o.slice(1)];c.sm=g&&c.o.includes(g.l)?1:0}
function regTick(s,X){for(const c of s.cust){if(!c.rg)continue;const g=(s.rg||(s.rg={}))[c.rg];if(c.st==='wait'&&!c.rh){c.rh=1;X.emit(s,'rgs',{a:'hi',c:c.id,r:c.rg,f:c.sm&&g?g.l:'',z:(g?g.n:0)+1})}else if((c.st==='happy'||c.st==='eat')&&!c.re){c.re=1;const o=c.got||c.o,n=(g?g.n:0)+1;s.rg[c.rg]={n,l:o[0],d:s.day};let v=0;if(n%R.rg.gift===0){v=Math.round(R.rg.pay*X.pm(s)/100)*100;s.rev+=v;s.tips+=v}X.emit(s,'rgs',{a:'eat',c:c.id,r:c.rg,f:o[0],z:n,v})}}}
// ── 점장: 저장 하나에 한 명. 모든 가게를 같이 봄
export const MG=[{n:'서윤',d:'꼼꼼한 사람. 장부를 세 번 봐요',look:{skin:0,hair:'bob',hc:0,out:'suit',oc:9,hat:'none',face:'cool',ex:'glass',mk:'none',mo:'base',ap:-1},hi:'사장님, 장부 정리해 뒀습니다',ok:'처리했습니다, 사장님'},{n:'도현',d:'푸근한 사람. 알바들이 잘 따라요',look:{skin:2,hair:'dandy',hc:1,out:'trench',oc:12,hat:'none',face:'smile',ex:'none',mk:'none',mo:'base',ap:-1},hi:'사장님 오셨어요? 가게는 편안합니다',ok:'제가 봐 뒀어요, 사장님'},{n:'미자',d:'호탕한 사람. 목소리가 커요',look:{skin:1,hair:'perm',hc:0,out:'kimjang',oc:1,hat:'none',face:'proud',ex:'scarf',mk:'blush',mo:'lips',ap:-1},hi:'사장님! 오늘도 잘 벌었어요!',ok:'사장님, 그건 내가 벌써 했지!'}];
export const ph0=()=>({q:[],log:[],nx:0,lv:0,sn:{},id:1,mg:null,led:{}});
export const phOK=p=>p&&Array.isArray(p.q)?{...ph0(),...p}:ph0();
const logP=(P,t,m)=>{P.log=[{t,m,at:Date.now()},...(P.log||[])].slice(0,12)};
// 다른 방이 바깥 문제를 고치는 방법을 여기에 붙임: FIX['stock']=(call,s,root)=>{...}
export const FIX={};
const SK=s=>(s.br||1)>1?s.shop+'#'+s.br:s.shop; // 호점까지 들어간 가게 열쇠
// ── 폰 알림 넣기. 돌려주는 값: 알림 번호 / 'mg'(점장이 해결) / 0(아직 조용한 시간이거나 같은 일이 이미 있음)
// o={shop,who,kind,msg,fix:{t:단추 글,how:방법,cost:돈,act:{}},big:1 이면 점장이 안 맡음}, W={money, pay(돈)}
export function put(P,o,W={},now=Date.now()){const same=c=>c.shop===o.shop&&c.kind===o.kind;if(P.q.some(same))return 0;const f=o.fix||{},cost=f.cost||0;if((P.sn[o.shop+'/'+o.kind]||0)>now)return 0;
  if(!o.live&&now<(P.nx||0))return 0;if(o.live&&now<(P.lv||0))return 0;
  const M=P.mg;if(M&&M.on&&!o.big&&o.kind!=='ask'&&(!cost||(M.buy!==0&&cost<=R.mg.auto&&(W.money||0)>=cost*R.mg.keep))&&(f.act||FIX[o.kind])){const c={id:P.id++,...o,fix:f};if((W.fix||(()=>0))(c)){M.fx=(M.fx||0)+1;M.sp=(M.sp||0)+cost;logP(P,'mg',(o.done||o.msg)+(cost?' ('+cost.toLocaleString('ko-KR')+'원)':''));if(o.live)P.lv=now+R.live.gap*1e3;return'mg'}}
  if(o.live)P.lv=now+R.live.gap*1e3;else P.nx=now+rng(R.quiet)*6e4;
  const c={id:P.id++,shop:o.shop,who:o.who||null,kind:o.kind,msg:String(o.msg||'').slice(0,60),fix:{t:f.t||'해결하기',how:f.how||'',cost,act:f.act||null,ic:f.ic||''},at:now,...(o.live?{live:1}:{}),...(o.done?{done:o.done}:{})};P.q=[...P.q,c].slice(-5);return c.id}
export const cutOf=(P,shop)=>P&&P.q.some(c=>c.shop===shop&&!c.live&&c.kind!=='ask')?R.cut:1;
export const earn=(P,shop,v,day)=>{const L=P.led[shop]||(P.led[shop]={l:0,t:0,n:0});L.l=v;L.t+=v;L.n++;if(day!=null)L.d=day};
// ── 지금 가게의 문제: 기계가 음식을 놓을 데가 없거나, 짝이 되는 기구가 없거나, 기름이 거멈
const GN={warmer:'진열대',packer:'자동 포장기'};
export function troubles(s,X){const T=s.tiles,L=[],ks=Object.keys(T),C=t=>X.cost(s,t),W=ks.filter(k=>T[k].t==='warmer'||T[k].t==='freezer'),add=(kind,k,msg,t,how,act,cost,ic,done)=>{if(!L.some(q=>q.kind===kind))L.push({kind,k,msg,fix:{t,how,cost:cost||0,act,ic},done})};
  for(const k of ks){const a=T[k],w=X.why(s,k);
    if(w==='진열대 필요'||(a.t==='picker'&&a.bl&&!W.length))add('shelf',k,a.t==='packer'?'포장기가 꺼내 갈 진열대가 없어요':'집게 로봇이 음식을 내려놓을 데가 없어요','바로 설치','기계 가까운 빈 조리대에 진열대를 놓으면 저절로 쌓여요',{k:'put',t:'warmer',at:k},C('warmer'),'warmer','진열대를 놓았어요');
    else if(w==='포장기 필요')add('packer',k,'서빙 로봇이 나를 봉투가 없어요. 포장기가 있어야 해요','바로 설치','자동 포장기를 놓으면 봉투에 담고, 로봇이 손님에게 가져가요',{k:'put',t:'packer',at:k},C('packer'),'packer','자동 포장기를 놓았어요');
    else if(w)add('spot',k,`${X.name(a.t)}${a.t==='picker'?'이':'가'} 혼자 떨어져 있어서 쉬고 있어요`,'알맞은 자리로 옮기기',(a.t==='picker'?'조리 기구':'붕어빵 틀')+' 바로 옆 칸에 두면 다시 일해요',{k:'move',at:k,to:a.t==='picker'?'cook':'mold'},0,a.t,'기계를 알맞은 자리로 옮겼어요');
    // 진열대가 있으면: 그 음식이 이미 쌓여 있으면 문제가 아님. 하나도 없는데 꽉 차서 못 놓을 때만 말함
    else if(a.t==='picker'&&a.bl&&W.length){const x=X.stuck(s,k);if(x&&!W.some(z=>T[z].c.includes(x)))add('full',k,'진열대가 꽉 차서 새 음식을 못 놓아요','하나 더 설치','진열대를 하나 더 놓으면 음식마다 자리가 생겨요',{k:'put',t:'warmer',at:k},C('warmer'),'warmer','진열대를 하나 더 놓았어요')}
    else if(a.t==='belt'&&a.bl&&a.i){const e=X.beltEnd(s,k);if(e&&(!T[e]||(T[e].t==='counter'&&!T[e].fix&&!T[e].i)))add('belt',k,'벨트 끝에 받을 것이 없어서 음식이 멈췄어요','바로 설치','벨트 끝에 진열대를 놓으면 음식이 쏙 들어가요',{k:'put',t:'warmer',at:k,ex:e},C('warmer'),'warmer','벨트 끝에 진열대를 놓았어요')}
    else if(X.oil(s,a))add('oil',k,'튀김 기름이 거메졌어요','새 기름으로 갈기','식용유 통을 가져와 갈아도 되고, 여기서 바로 갈아도 돼요',{k:'oil',at:k},0,'oilc','기름을 갈았어요')}
  return L}
// 바로 설치: 가까운 빈 조리대 → 없으면 빈 바닥. 놓은 자리를 돌려줌
const near=(k,l)=>{const[a,b]=k.split(',').map(Number);return l.sort((p,q)=>{const d=z=>{const[x,y]=z.split(',').map(Number);return Math.hypot(x-a,y-b)};return d(p)-d(q)})};
const DR4=[[1,0],[-1,0],[0,1],[0,-1]],nb=k=>{const[x,y]=k.split(',').map(Number);return DR4.map(([a,b])=>(x+a)+','+(y+b))};
export function fixDo(s,c,X){const A=(c.fix||{}).act,cost=(c.fix||{}).cost||0,T=s.tiles;if(s.money<cost)return 0;if(!A||A.k==='ext'){if(FIX[c.kind]&&FIX[c.kind](c,s,s.ph)===false)return 0;s.money-=cost;return 1}if(c.shop!==SK(s))return 0;
  const free=k=>T[k]&&T[k].t==='counter'&&!T[k].fix&&!T[k].i&&nb(k).some(n=>X.floor(s,n));let k=null;
  if(A.k==='put'){k=A.ex&&(!T[A.ex]||free(A.ex))?A.ex:near(A.at,Object.keys(T).filter(free))[0]||X.freeTile(s);if(!k)return 0;T[k]=X.blank(A.t)}
  else if(A.k==='move'){const m=T[A.at];if(!m)return 0;const S=near(A.at,Object.keys(T).filter(z=>z!==A.at&&(A.to==='mold'?T[z].t==='mold':X.pickable(T[z].t))));for(const z of S){const n=nb(z).filter(n=>n!==A.at);k=n.find(free);if(k){const o=T[k];T[k]=m;T[A.at]=o;break}k=n.find(n=>{if(!T[n]||T[n].fix||!T[n].t.startsWith('ig_'))return false;const o=T[n];T[n]=m;T[A.at]=o;if(!X.bad(s))return true;T[n]=o;T[A.at]=m;return false});if(k)break;k=n.find(n=>X.floor(s,n)&&!(T[n]=m,X.bad(s)?(delete T[n],1):0));if(k){const[x,y]=A.at.split(',').map(Number);if(x&&y&&x<X.W()-1&&y<X.H()-1)delete T[A.at];else T[A.at]={t:'counter',i:null};break}}if(!k)return 0;delete T[k].bl}
  else if(A.k==='oil'){const a=T[A.at];if(!a)return 0;a.ol=0;a.od=0;k=A.at}else return 0;
  const[x,y]=k.split(',').map(Number);for(const q of Object.values(s.players))if(Math.floor(q.x)===x&&Math.floor(q.y)===y){const n=nb(k).find(n=>X.floor(s,n));if(n){const[a,b]=n.split(',').map(Number);q.x=a+.5;q.y=b+.5}}for(const w of s.staff||[])if(w.x!=null&&Math.floor(w.x)===x&&Math.floor(w.y)===y)w.x=null;
  for(const z in T)delete T[z].bl;s.money-=cost;X.sync(s);X.emit(s,'phf',{x:x+.5,y:y+.5,t:c.done||'해결했어요',tk:k,v:cost});return 1}
// 누가 전화하나: 정리·요리 맡은 직원 → 아무 직원 → 기계 아저씨
const teller=(s,f)=>{const L=(s.staff||[]).filter(w=>w.on),w=L.find(w=>(w.jobs||[w.role]).some(j=>f.includes(j)))||L[0];return w?{id:w.id,n:w.name,v:w.v,r:w.role}:{n:'기계 아저씨',x:1}};
const wal=(s,X)=>({money:s.money,fix:c=>fixDo(s,c,X)});
// 매 걸음. 준비 시간에는 인격만 챙김
export function tick(s,dt,X){for(const w of s.staff||[])if(!w.ps)soul(s,w);if(s.phase!=='open'){if(s.phase==='prep'){s.pbT={};for(const w of s.staff||[]){const q=w.ps.rq;if(!q)continue;if((q.k==='rest'&&!w.on)||(q.k==='learn'&&w.edd===s.day))granted(s,w);else if(s.day-q.day>=R.ask.keep)w.ps.rq=null}}return}
  regTick(s,X);const P=s.ph;if(!P)return;if((s.pbC=(s.pbC||0)-dt)>0)return;s.pbC=1;const L=troubles(s,X),B=s.pbT||(s.pbT={});for(const k in B)if(!L.some(q=>q.kind===k))delete B[k];
  const gone=P.q.filter(c=>c.live&&c.shop===SK(s)&&!L.some(q=>q.kind===c.kind));if(gone.length)P.q=P.q.filter(c=>!gone.includes(c));
  for(const q of L){B[q.kind]=(B[q.kind]||0)+1;if(B[q.kind]<(q.kind==='oil'?25:R.live.wait))continue;const who=teller(s,['clean','side','cook']),r=put(P,{...q,shop:SK(s),who,live:1},wal(s,X));if(r==='mg')X.emit(s,'phm',{m:q.done,v:q.fix.cost});else if(r){X.emit(s,'phr',{i:r,w:who.id||'',m:q.msg});break}}
  // 부탁은 조용한 시간이 지났을 때만 폰으로 옴(직원 창에는 늘 보임)
  if(!P.q.length)for(const w of s.staff||[]){const p=w.ps;if(!w.on)continue;if(!p.rq&&s.day-p.la>=R.ask.every&&p.d>0)askNew(s,w);if(p.rq&&!p.rq.ph&&s.time>25){const A=ASK[p.rq.k],r=put(P,{shop:SK(s),kind:'ask',who:{id:w.id,n:w.name,v:w.v,r:w.role},msg:A.t,fix:{t:A.b||'알겠어요',how:A.h,cost:A.c||0,act:{k:'ask',w:w.id}}},{});if(r){p.rq.ph=1;X.emit(s,'phr',{i:r,w:w.id,m:A.t});break}}}}
export function resetDay(s){s.rgN=0;s.pbT={};s.pbC=0;s.mp=0;for(const w of s.staff||[]){w.sh=null;if(w.ps)delete w.ps.sT}}
export function endDay(s,X){const P=s.ph;for(const w of s.staff||[]){const p=soul(s,w);w.sh=null;if(p.rb){delete p.rb;w.on=1;continue}if(w.on){p.d++;up(p,R.love.day);const g=w.lv>=5?2:w.lv>=3?1:0;if(p.g!=null&&g>p.g)memo(p,['lv',s.day,g]);p.g=g}}s.mp=0;if(!P)return;P.q=P.q.filter(c=>!(c.live&&c.shop===SK(s)));if(P.mg&&P.mg.on){s.mp=Math.max(0,Math.min(R.mg.max,Math.floor(s.rev*R.mg.cut/100)*100));s.money-=s.mp;P.mg.d=(P.mg.d||0)+1}earn(P,SK(s),s.rev,s.day)}
// ── 폰에서 누른 것(주인 화면에서만 처리)
export function cmd(s,o,X){const P=s.ph;if(!P)return;const c=o.i&&P.q.find(c=>c.id===o.i),off=()=>{P.q=P.q.filter(q=>q!==c)},msg=m=>X.emit(s,'msg',{m});
  if(o.a==='do'&&c){const A=c.fix.act||{};if(A.k==='ask'){const w=(s.staff||[]).find(w=>w.id===A.w);off();if(c.shop===SK(s)&&w&&w.ps.rq)askDo(s,w,X);return}if(c.live&&c.shop!==SK(s))return off();if(s.money<c.fix.cost)return msg('가게 돈이 모자람');if(c.live&&!troubles(s,X).some(q=>q.kind===c.kind)){off();return msg('이제 괜찮아졌어요')}if(fixDo(s,c,X)){off();logP(P,'do',c.done||c.msg);if(!c.live)X.emit(s,'phf',{t:c.done||'해결했어요',v:c.fix.cost})}else msg('놓을 자리가 없어요. 조리대를 하나 비워 주세요')}
  else if(o.a==='no'&&c){off();P.sn[c.shop+'/'+c.kind]=Date.now()+(c.live?20:45)*6e4;for(const k in P.sn)if(P.sn[k]<Date.now())delete P.sn[k]}
  else if(o.a==='ask'){const w=(s.staff||[]).find(w=>w.id===o.w);if(w&&w.ps&&w.ps.rq)askDo(s,w,X)}
  else if(o.a==='hire'&&MG[o.n]&&!P.mg){if(s.money<R.mg.hire)return msg('가게 돈이 모자람');if(s.phase==='open'&&s.money<R.mg.hire)return;s.money-=R.mg.hire;P.mg={i:o.n,on:1,buy:1,d:0,fx:0,sp:0};logP(P,'mg','첫 출근했습니다. 잘 부탁드려요, 사장님');X.emit(s,'phg',{z:o.n})}
  else if(P.mg&&o.a==='mgon')P.mg.on=P.mg.on?0:1;else if(P.mg&&o.a==='mgbuy')P.mg.buy=P.mg.buy?0:1}
function askDo(s,w,X){const k=w.ps.rq.k,A=ASK[k];if(!A.b)return;if(A.c){if(s.money<A.c)return X.emit(s,'msg',{m:'가게 돈이 모자람'});s.money-=A.c}if(k==='rest'){if(s.phase!=='prep'){w.ps.rsv=1;X.emit(s,'msg',{m:w.name+', 내일 하루 쉬어요'})}else{w.on=0;w.ps.rb=1}}granted(s,w);X.emit(s,'pha',{w:w.id,x:w.x??2,y:w.y??2,k})}
// 쉬기로 한 직원은 다음 준비 시간에 하루 쉼
export const restDue=s=>{for(const w of s.staff||[])if(w.ps&&w.ps.rsv){delete w.ps.rsv;w.on=0;w.ps.rb=1}};
