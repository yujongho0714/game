import * as S from '../src/sim.js';
const ok=(n,c,x='')=>console.log(c?'맞음':'틀림',n,x);let s=S.newGame('snack',null);
ok('별 없으면 값 그대로',S.priceIt(s,'gimbap')===3900,S.priceIt(s,'gimbap'));
s.bt={d:1,n:1,w:[1,1],f:2,k:1};ok('두 번 이기면 별 하나',S.STR.starN(s)===1&&S.priceIt(s,'gimbap')===4500,S.sidesOf(s).gimbap.t+' '+S.sidesOf(s).gimbap.d);ok('다른 음식은 그대로',S.priceIt(s,'tbk')===S.priceIt(S.newGame('snack',null),'tbk'));
s.bt.w=[5,5];ok('열 번이면 셋',S.STR.starN(s)===3,S.sidesOf(s).gimbap.t+' '+S.priceIt(s,'gimbap'));const t=S.newGame('snack',JSON.parse(JSON.stringify(S.saveOf(s))));ok('저장 뒤에도',S.STR.starN(t)===3&&S.sidesOf(t).gimbap.t===S.sidesOf(s).gimbap.t);
const b=S.newGame('bung',null);b.bt={w:[2],k:0};ok('붕어빵 모든 맛',['fish:bean','fish:custard'].map(x=>S.priceIt(b,x)).join(),S.STR.adj(b));
