// 방4 시험: 돈 셈을 손으로 계산한 답과 맞춰 봄 (node test/room4.mjs)
import*as A from'../src/room_auto.js';import*as L from'../src/room_law.js';
let bad=0,n=0;const eq=(t,a,b)=>{n++;const v=JSON.stringify(a)===JSON.stringify(b);if(!v)bad++;console.log(v?'맞음':'틀림',t,v?'':JSON.stringify(a)+' != '+JSON.stringify(b))};const H=36e5,T=1.8e12;
const S=(o={})=>({id:'truck',net:100000,on:1,since:0,...o}),sum=(s,h)=>A.offline([].concat(s),T,T+h*H).sum;
// 손 계산 답: 100,000 × 12.5% = 1시간 12,500
eq('1시간 12,500',sum(S(),1),12500);eq('30분 6,250',sum(S(),.5),6250);eq('8시간 100,000',sum(S(),8),100000);eq('9시간도 8시간치',sum(S(),9),100000);eq('사흘도 8시간치',sum(S(),72),100000);
eq('0시간',sum(S(),0),0);eq('시계가 거꾸로 가면 0',sum(S(),-5),0);eq('직접 장사 중이면 0',sum(S({live:1}),4),0);eq('인정 멈추면 0',sum(S({on:0}),4),0);eq('적자·0원이면 0',sum(S({net:0}),4),0);eq('순수익이 음수여도 0',sum(S({net:-5000}),4),0);
eq('2시간 전에 쉬기 시작한 가게는 그때부터',A.offline([S({since:T+2*H})],T,T+4*H).sum,25000);
const wol=L.sign('truck',50000,'wol'),jeon=L.sign('truck',50000,'jeon');
eq('월세 4시간: 50,000-10,000-1,500',sum(S({c:wol}),4),38500);eq('전세 4시간: 50,000-1,500',sum(S({c:jeon}),4),48500);eq('내 가게는 그대로',sum(S({c:{t:'own'}}),4),50000);eq('두 가게 합',sum([S({c:wol}),S({id:'cafe',net:40000})],4),58500);
eq('지난 정산 시각이 없으면 0',A.offline([S()],0,T).sum,0);eq('이상한 시각이면 0',A.offline([S()],NaN,T).sum,0);
eq('거래번호는 시작 시각만 봄',A.offline([S()],T,T+H).tx===A.offline([S()],T,T+2*H).tx,true);eq('시작이 다르면 번호도 다름',A.offline([S()],T,T+H).tx===A.offline([S()],T+1,T+H).tx,false);
// 계약 값
eq('푸드트럭 월세: 50,000+50,000',L.cost(50000,'wol'),{fee:50000,dep:50000,sum:100000});eq('푸드트럭 전세: 50,000+400,000',L.cost(50000,'jeon'),{fee:50000,dep:400000,sum:450000});eq('호텔 전세 387,000,000',L.cost(43000000,'jeon').sum,387000000);eq('다시 열 때 절반',L.cost(50000,'wol',1),{fee:25000,dep:50000,sum:75000});
eq('이익 217,900: 월세 43,580 관리비 6,530',L.dues(wol,217900),{rent:43580,fee:6530,used:0});eq('적자면 0원',L.dues(wol,-3000),{rent:0,fee:0,used:0});eq('이익 0이면 0원',L.dues(wol,0),{rent:0,fee:0,used:0});eq('내 가게 0원',L.dues({t:'own'},1e6),{rent:0,fee:0,used:0});eq('공짜 달이면 관리비만',L.dues({...wol,free:1},100000),{rent:0,fee:3000,used:1});eq('공짜 반 달',L.dues({...wol,free:.5},100000),{rent:10000,fee:3000,used:.5});
// 법: 5% 상한, 한 해 안에는 못 올림, 두 번 못 올림
eq('20%를 불러도 5%',+L.raised(.2,.2).toFixed(4),.21);{const c={...wol,m:11.9};eq('한 해 전에는 안 옴',L.visit('truck',c),null);eq('한 해 전에는 못 올림',L.canRaise(c),false)}
{let maxP=0,asks=0,less=1,same=1,gap=1,years=0,lowUp=0;for(const k of['truck','snack','tang','cafe','burger','chick','pub','pizza','rest','buffet','motel','hotel'])for(const t of['wol','jeon'])for(const a of['yes','cut']){const c=L.sign(k,500000,t);let lastUp=0;for(let m=1;m<=360;m++){L.pass(c,1,0);const v=L.visit(k,c);if(!v)continue;years++;if(JSON.stringify(L.visit(k,c))!==JSON.stringify(v))same=0;const b=t==='jeon'?c.dep:c.r,r=L.answer(k,c,a,1e9),z=t==='jeon'?c.dep:c.r;if(v.ask){asks++;maxP=Math.max(maxP,z/b-1);if(a==='cut'&&z>v.yes)less=0;if(a==='cut'&&z>b)lowUp++;if(z>b){if(m-lastUp<12)gap=0;lastUp=m}}if(L.visit(k,c))same=0;if(z<b)bad++}}
  eq('30년을 살아도 한 번에 5% 넘게 안 오름 '+maxP.toFixed(4),maxP<=.05+1e-9,true);eq('올린 뒤 한 해 안에 또 안 올림',gap,1);eq('깎아 달라고 하면 늘 더 쌈',less,1);eq('같은 해에는 같은 말, 대답하면 다시 안 옴',same,1);console.log('   찾아온 해',years,'올려 달라고 한 해',asks)}
{const c={...L.sign('snack',100000,'jeon'),m:12,who:'book'};const d0=c.dep;const q=L.answer('snack',c,'yes',0);eq('전세 돈이 없으면 그대로(마이너스 없음)',[q.pay,c.dep===d0,d0],[0,true,800000])}
// 접기: 보증금 전액, 여닫기로 돈 못 벎
eq('보증금 전액 반환',L.leave({...jeon},1,1e9),{dep:400000,key:0,sum:400000});eq('권리금은 창업비 40%까지',L.leave(wol,10,1e9),{dep:50000,key:20000,sum:70000});eq('순수익 5,000이면 권리금 10,000',L.leave(wol,10,5000).key,10000);{let loop=-1e9;for(const o of[50000,1500000])for(const t of['wol','jeon'])for(const g of[0,1])loop=Math.max(loop,L.leave(L.sign('x',o,t,g),9,1e9).sum-L.cost(o,t,g).sum);eq('열고 접기를 되풀이하면 늘 손해 '+loop,loop<0,true)}
eq('전세로 바꾸기 차액 350,000',L.toJeon(wol),350000);
{let hi=0,lo=9;for(const k of['truck','snack','tang','cafe','burger'])for(const p of['wol','w30','w50','jeon']){const c=L.sign(k,500000,p),b=p==='jeon'?c.dep:c.r;for(let m=1;m<=2000;m++){L.pass(c,1,0);if(L.visit(k,c))L.answer(k,c,'yes',1e12)}const z=(p==='jeon'?c.dep:c.r)/b;hi=Math.max(hi,z);lo=Math.min(lo,z)}eq('160년을 살아도 처음의 1.5배까지만 '+hi.toFixed(3),hi<=1.5001&&lo>1.4,true)}
// 보증금 네 단계: 많이 맡길수록 월세가 쌈 (분식집 100,000원)
eq('보증금 1·2·3·8배',Object.keys(L.LAW.plan).map(p=>L.cost(100000,p).dep),[100000,200000,300000,800000]);eq('이익 10만 원의 월세 20,000·15,000·10,000·0',Object.keys(L.LAW.plan).map(p=>L.dues(L.sign('snack',100000,p),100000).rent),[20000,15000,10000,0]);
// 건물: 푸드트럭 50,000 x 20 = 1,000,000. 2층 월세 0.2% = 한 달 2,000. 되팔면 900,000
{const b=L.buyB('truck',50000,wol);eq('건물 값에서 보증금 50,000을 뺌',L.buyCost('truck',50000,wol),{price:1000000,dep:50000,sum:950000});eq('포장마차가 제일 쌈 600,000',L.priceB('bung',0),600000);eq('2층 월세 2,000',L.tenPay(b),2000);eq('건물주는 월세·관리비 0',L.dues(b,1e6),{rent:0,fee:0,used:0});eq('건물주한테는 건물주가 안 옴',L.visit('truck',{...b,m:120}),null);
 eq('4시간: 자동 50,000 + 2층 1,000',sum(S({c:b}),4),51000);eq('자동이 아니어도 2층 월세는 들어옴',sum(S({c:b,on:0}),4),1000);eq('이틀 비워도 한 달치',sum(S({c:b,on:0}),48),2000);eq('직접 장사 중이면 그 시간엔 0',sum(S({c:b,live:1}),4),0);
 const q=L.sellB(b);eq('되팔기 900,000에서 보증금 50,000 다시 맡김',[q.price,q.sum,q.to.t,q.to.dep],[900000,850000,'wol',50000]);eq('사고팔면 늘 손해',q.sum-L.buyCost('truck',50000,wol).sum,-100000);eq('원래 내 가게는 팔아도 내 가게',L.sellB(L.buyB('bung',0,null)).to,null);eq('내 가게는 접을 수 없음',L.leave(b,99,1e6).sum,0)}
// v61 때 싸게 한 계약은 그대로
{const c={t:'wol',open:100000,dep:10000,r:.08,m:0,last:0,seen:0,free:0,who:'book'},b={t:'buy',price:3000000,m:0};eq('싼 계약: 이익 10만 원에 8,000 그대로',L.dues(c,100000).rent,8000);eq('싼 건물: 2층 월세 15,000 그대로',L.tenPay(b),15000);for(let m=1;m<=2000;m++){L.pass(c,1,0);if(L.visit('snack',c))L.answer('snack',c,'yes',1e9)}eq('싼 계약도 1.5배까지만',c.r<=.12001,true);eq('접으면 보증금 그대로',L.leave(c,9,0).dep,10000)}
eq('2호점도 같은 건물주',L.lordOf('truck#2').id,L.lordOf('truck').id);
// 저장
{const a={money:1000,open:['bung','truck'],shops:{bung:{tiles:{}},truck:{tiles:{a:{t:'robo'},b:{t:'hotdog'}},staff:[{on:1}]}}},a0=JSON.stringify(a);eq('옛 저장: 계약 없음 = 내 가게',A.ctOf(a,'truck'),{t:'own'});eq('읽기만 하면 저장이 안 바뀜',JSON.stringify(a),a0);
 eq('옛 저장 첫 정산은 0원, 시각만 적음',[A.settle(a,T),a.money,a.rm.at===T],[null,1000,true]);A.rec(a,'truck').a={net:100000,need:A.gear(a.shops.truck)};
 const b=JSON.parse(JSON.stringify(a));eq('4시간 정산',A.settle(a,T+4*H).sum,50000);eq('두 번 눌러도 한 번',[A.settle(a,T+4*H),a.money],[null,51000]);b.rm.tx=[...a.rm.tx];eq('다른 폰의 같은 정산은 막힘',[A.settle(b,T+5*H),b.money],[null,1000]);
 const s=a.shops.truck;delete s.tiles.a;eq('로봇을 빼면 멈춤',[A.missing(a.rm.sh.truck.a,s),A.settle(a,T+8*H)],[['robo'],null]);s.lifts=[{t:'robo'}];eq('손에 들고 있으면 있는 것',A.missing(a.rm.sh.truck.a,s),[]);delete s.lifts;s.tiles.z={t:'robo'};s.staff[0].on=0;eq('알바를 쉬게 하면 멈춤',A.missing(a.rm.sh.truck.a,s),['alba']);s.staff[0].on=1;eq('다시 넣으면 그때부터 이어짐',A.settle(a,T+9*H).sum,12500);eq('직접 장사하는 가게는 0',A.settle(a,T+12*H,'truck'),null);eq('나온 뒤부터 다시',A.settle(a,T+14*H).sum,25000)}
eq('합격',A.judge({served:24,rev:217900,wage:0,est:11}).ok,true);eq('손님 0명',A.judge({served:0,rev:0,wage:0,est:11}).why,'none');eq('6명은 모자람',A.judge({served:6,rev:100900,wage:0,est:10}).why,'few');eq('알바비: 시급 10,700 두 명 3시간 × 6/5 = 77,040',A.wageDay([10700,10700],1e6,{hrs:3,week:5,cap:.4}),77040);eq('알바비는 번 돈의 40%까지',A.wageDay([10700,10700],100000,{hrs:3,week:5,cap:.4}),40000);
console.log(n+'개 중 틀림',bad);process.exit(bad?1:0);
