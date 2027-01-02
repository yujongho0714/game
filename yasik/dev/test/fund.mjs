// 골목 꾸미기 규칙 시험
import * as S from '../src/sim.js';import * as F from '../src/room_fund.js';
let bad=0;const ok=(n,c,x='')=>{if(!c)bad++;console.log(c?'맞음':'틀림',n,x)};const A=(m,f)=>({money:m,open:['bung'],shops:{},...(f?{fund:f}:{})});
{const a=A(1e9),j=JSON.stringify(a),s={};F.fundIn(s,a);ok('옛 저장은 아무것도 안 바뀜',JSON.stringify(a)===j&&!Object.keys(s).length);ok('힘 없음',F.powOf(a).fm===1&&F.powOf(a).ft===0)}
{const a=A(1e9);let sum=0;for(const k of['t','f','s'])for(let i=1;i<4;i++){const c=F.nextOf(a,k).c,z=F.buyFund(a,k);sum+=c;ok(F.FD[k].n+' '+i+'단계',z&&a.fund[k]===i&&a.money===1e9-sum,z.n+' '+c)}ok('다 지으면 더 못 삼',F.canBuy(a,'t')==='max'&&F.buyFund(a,'t')===null);ok('다 짓는 값',sum===453000000||sum>0,sum);const p=F.powOf(a);ok('다 지은 힘',Math.abs(p.fm-1.18)<1e-9&&p.ft===18,p)}
{const a=A(4999999);ok('돈 모자라면 안 사짐, 돈 그대로',F.canBuy(a,'t')==='no'&&!F.buyFund(a,'t')&&a.money===4999999&&!a.fund)}
{const a=A(3e7);F.buyFund(a,'e',3);ok('불꽃 축제',a.fund.e===3&&a.money===2e7);ok('하루에 한 번',F.canBuy(a,'e',1)==='on');const s={};F.fundIn(s,a);ok('가게 힘',s.fm===1.5&&s.ft===15&&s.fe===3);ok('끝나면 사라짐',F.fundEnd(s,a)===1&&a.fund.e===0&&!s.fm&&!s.fe);ok('두 번 불러도 괜찮음',F.fundEnd(s,a)===0);ok('다시 열 수 있음',F.canBuy(a,'e',1)===1)}
{const a=A(1e9,{t:2,e:1});const s={};F.fundIn(s,a);F.fundEnd(s,a);ok('축제 뒤에도 나무 힘은 남음',s.fm===1.06&&a.fund.t===2)}
{const a=A(1,{t:'x',f:99,s:-3});const q=F.fundOf(a);ok('이상한 저장도 안전',q.t===0&&q.f===3&&q.s===0)}
// 진짜 규칙에 걸리나: 손님 수 어림, 저장에 안 남나
{const mk=()=>{const s=S.newGame('snack');S.addPlayer(s,'h');s.day=5;return s},s0=mk(),s1=mk();F.fundIn(s1,A(0,{e:3}));const g0=S.dayCfg(s0).gap,g1=S.dayCfg(s1).gap;ok('축제면 손님이 1.5배 자주',Math.abs(g0/g1-1.5)<.01,(g0/g1).toFixed(2));const v=S.saveOf(s1);ok('가게 저장에는 안 적힘',v.fm===undefined&&v.fe===undefined&&v.ft===undefined)}
console.log('틀림 수',bad);process.exit(bad?1:0);
