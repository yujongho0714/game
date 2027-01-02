// 합친 판 시험: 방과 방 사이
import * as S from '../src/sim.js';import * as A from '../src/room_auto.js';import * as L from '../src/room_law.js';import * as Mp from '../src/room_map.js';import * as Sv from '../src/room_save.js';
const PP=S.PP;let bad=0;const ok=(n,c,x='')=>{if(!c)bad++;console.log(c?'맞음':'틀림',n,x)};
const SHOP=[['bung','붕어빵','',0],['truck','트럭','',50000],['snack','분식','',90000]];
// 호점 값 + 계약
ok('트럭 2호점 값',Mp.price('truck#2',['bung','truck'],SHOP)===55000);ok('2호점 건물주는 1호점과 같음',L.lordOf('truck#2')===L.lordOf('truck'));
const q=L.cost(55000,'wol');ok('2호점 월세 계약 = 창업비+보증금 10%',q.sum===60500,q.sum);
// 정산이 장부에도 적히고, 두 폰이 갈라져도 한 번
{const mk=()=>({money:1000,open:['bung','truck','truck#2'],shops:{truck:{tiles:{},staff:[]},'truck#2':{tiles:{},staff:[]}},rm:{v:1,at:1e6,tx:[],sh:{truck:{a:{net:80000,need:{}}},'truck#2':{a:{net:40000,need:{}}}}},tx:{}});
 const H=36e5,a=mk(),b=mk(),z=A.settle(a,1e6+8*H,null);ok('호점도 저절로 범',z.rows.length===2&&z.sum===120000,z.sum);ok('장부에 적힘',a.tx[z.tx][0]===120000&&a.money===121000);
 A.settle(b,1e6+9*H,null);const n=Sv.mergeTx(a,b);ok('갈라진 다른 폰의 같은 정산은 또 안 들어감',n===0&&a.money===121000,n);
 const c=mk();const y=A.settle(c,1e6+8*H,null,k=>k==='truck'?.85:1);ok('문제 있는 가게는 15% 적게',y.sum===108000,y.sum);
 const d=mk();const w=A.settle(d,1e6+8*H,'truck');ok('1호점에서 일하면 2호점만 저절로',w.rows.length===1&&w.rows[0].id==='truck#2')}
// 하루 끝: 은행·월세·점장 월급·알바가 모두 한 번씩, 저장에 모든 방 값이 남음
{const s=Object.assign(S.newGame('truck',null),{slow:0,mb:0});s.br=2;S.addPlayer(s,'h');s.ct=L.sign('truck#2',55000,'wol');s.ph=PP.phOK(null);s.ph.mg={i:0,on:1,buy:1,d:0};s.money=1e6;S.waitDo(s,{d:'buy',t:'chair',a:'o',p:'1,1'},'h');S.waitDo(s,{d:'off'},'h');const m0=s.money;S.setReady(s,'h');ok('장사 시작',s.phase==='open');let g=0,mx=0;while(s.phase==='open'&&g++<4e4){if(g===100)s.rev+=200000;S.step(s,1/30);mx=Math.max(mx,(s.q||[]).length)}
 ok('하루가 끝남',s.phase==='result',s.time);const r=s.rt||{};ok('월세·관리비·점장 월급이 나감',r.rent>0&&r.fee>0&&s.mp>0,[r.rent,r.fee,s.mp]);const ms=s.ms&&s.ms.ok?s.ms.r:0;ok('돈 셈이 맞음',s.money===m0+s.rev-(s.dfee||0)-(s.pay||0)-(s.debt||0)-r.rent-r.fee-s.mp+ms,[s.money-m0,s.rev]);
 ok('점장 장부는 2호점 이름으로',!!s.ph.led['truck#2']&&!s.ph.led.truck,Object.keys(s.ph.led));const sv=JSON.parse(JSON.stringify(S.saveOf(s)));ok('바깥 물건 저장',sv.wt&&sv.wt.g['1,1'].t==='chair');const a={tx:{}};Sv.mark(a,s,'truck#2',5);ok('장부 금액 = 오늘 정말 남은 돈',Object.values(a.tx)[0][0]===s.rev-(s.dfee||0)-(s.pay||0)-r.rent-r.fee-s.mp+ms)}
// 건물 주인, 매출대장, 배달비
{const s=Object.assign(S.newGame('bung',null),{slow:0,mb:0,day:3});s.br=2;S.addPlayer(s,'h');s.ct=L.buyB('bung#2',33000,L.sign('bung#2',33000,'wol'));s.ph=PP.phOK(null);s.ph.mg={i:0,on:1,buy:1,d:0};s.money=1e6;const m0=s.money;S.setReady(s,'h');let g=0;while(s.phase==='open'&&g++<4e4){if(g===100){s.rev+=300000;s.dd=[2,20000,500,3000]}S.step(s,1/30)}
 const r=s.rt,ms=s.ms&&s.ms.ok?s.ms.r:0;ok('내 건물이면 월세·관리비 0, 2층 월세가 들어옴',r.rent===0&&r.fee===0&&r.ten>0,r);ok('배달비까지 돈 셈 맞음',s.dfee===3500&&s.money===m0+s.rev-3500-(s.pay||0)-(s.debt||0)-s.mp+r.ten+ms,[s.money-m0,s.dfee,s.mp]);const q=S.ledger(s,1);ok('매출대장 남은 돈 = 정말 남은 돈',q.net===s.money-m0,[q.net,s.money-m0]);const a={tx:{}};Sv.mark(a,s,'bung#2',5);ok('장부도 같음(은행 빚 빼고)',Object.values(a.tx)[0][0]===s.money-m0+(s.debt||0));const n=S.newGame('bung',JSON.parse(JSON.stringify(S.saveOf(s))));ok('매출대장 저장됨',n.led.length===1&&n.led[0][12]===s.mp)}
// 모든 가게, 줄·폰·월세 켜고 사흘
for(const sh of Object.keys(S.SHOPS)){const s=Object.assign(S.newGame(sh,null),{slow:0,hard:1,mb:0,day:5});S.addPlayer(s,'h');s.ph=PP.phOK(null);s.money=3e6;s.ct=L.sign(sh,1e5,'wol');S.expand(s);for(const r of Object.keys(S.rolesOf(s)).slice(0,2))S.hire(s,r);let d=0,e='';try{for(;d<3;d++){S.setReady(s,'h');if(s.phase!=='open'){e='시작 안 됨 '+s.phase;break}let g=0;while(s.phase==='open'&&g++<4e4)S.step(s,1/30);if(s.phase!=='result'){e='안 끝남';break}S.nextDay(s);if(s.phase==='pick')S.pickCard(s,null);s.mb=0}}catch(x){e=x.stack.slice(0,300)}ok(sh+' 사흘',!e&&Number.isFinite(s.money),e||s.money)}
console.log('틀림',bad)
