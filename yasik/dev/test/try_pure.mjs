// 순수 규칙 시험: 손으로 계산한 답과 견줌
import*as V from'./src/room_save.js';import*as B from'./src/room_map.js';
let bad=0;const eq=(n,a,b)=>{const k=JSON.stringify(a)===JSON.stringify(b);if(!k)bad++;console.log(k?'맞음':'틀림',n,k?'':JSON.stringify(a)+' != '+JSON.stringify(b))},G=(o)=>({money:0,open:['bung'],shops:{},...o});
eq('없음',V.read(null),{n:1});eq('깨진 글자',V.read('{"mon'),{x:1});eq('돈이 글자',V.read('{"money":"1","open":[],"shops":{}}'),{x:1});eq('돈이 없음값',V.read('{"money":null,"open":[],"shops":{}}'),{x:1});
const S=G({sn:10,sat:5,tg:'aa|10',money:100}),sS=JSON.stringify(S);
eq('이어받은 저장이면 씀',V.judge(sS,{base:'aa|10',wid:'bb',sn:11}),1);eq('모르는 저장이면 안 씀',V.judge(sS,{base:'aa|9',wid:'bb',sn:99}),0);eq('내가 쓴 것(답이 늦음)이면 씀',V.judge(sS,{base:'aa|8',wid:'aa',sn:11}),1);eq('더 나중 내 저장이 있으면 그만',V.judge(sS,{base:'aa|8',wid:'aa',sn:9}),2);eq('비었으면 씀',V.judge(null,{base:'aa|1',wid:'bb',sn:1}),1);
eq('옛 버전이 이어 쓴 저장은 다른 이름표',V.tagOf({...S,sn:11,sat:7}),'o|11|7');
const L=G({sn:30,sat:9,tg:'cc|30',bs:'aa|10',money:150});eq('폰에서 이어진 것이면 폰 것',V.choose(S,L).a.money,150);
const S2=G({sn:12,sat:20,tg:'dd|12',money:500});eq('갈라졌으면 서버 것(번호가 작아도)',V.choose(S2,L).a.money,500);eq('밀린 폰 복사본은 남김',V.choose(S2,L).lost.money,150);
eq('둘 다 옛 저장이면 지금처럼 번호 큰 쪽',V.choose(G({sn:5,money:1}),G({sn:6,money:2})).a.money,2);eq('둘 다 옛 저장, 서버가 큼',V.choose(G({sn:7,money:1}),G({sn:6,money:2})).a.money,1);
const a=G({money:1000});eq('정산 한 번',[V.settle(a,'x1',300,1),a.money],[300,1300]);eq('같은 번호 두 번째는 0',[V.settle(a,'x1',300,2),a.money],[0,1300]);
// 서버는 오늘 5000까지 앎. 폰은 12000까지 벌고 끝냄 -> 7000만 더함. 이미 닿은 정산 9000은 안 더함
const q=G({money:50000,tx:{d1:[5000,1,0]}}),l=G({tx:{d0:[9000,0,9000],d1:[12000,1,5000],d2:[4000,2,0]}});eq('갈라진 날 번 돈 차이만',[V.mergeTx(q,l),q.money],[11000,61000]);eq('또 불러도 0',[V.mergeTx(q,l),q.money],[0,61000]);
const s={phase:'open',rev:700,day:3},m=G({});V.mark(m,s,'bung',1);s.rev=900;V.mark(m,s,'bung',2);s.phase='result';s.pay=100;V.mark(m,s,'bung',3);V.mark(m,s,'bung',4);eq('하루는 장부 한 줄, 시급 뺀 돈',Object.values(m.tx).map(x=>x[0]),[800]);s.phase='prep';V.mark(m,s,'bung',5);s.phase='open';s.rev=10;s.day=4;V.mark(m,s,'bung',6);eq('다음 날은 새 줄',Object.keys(m.tx).length,2);
for(let i=0;i<400;i++)V.settle(a,'z'+i,1,10+i);eq('장부는 안 넘침',Object.keys(a.tx).length<=V.KEEP.tx,true);
const SH=[['bung','붕',0,0],['truck','트',0,50000],['snack','분',0,100000]],P=(k,o)=>B.price(k,o,SH);
eq('붕어빵 2호점 3만x1.1',P('bung#2',['bung']),33000);eq('3호점은 2호점 뒤에',P('bung#3',['bung']),null);eq('붕어빵 3호점 3만x1.25=37500 반올림',P('bung#3',['bung','bung#2']),38000);eq('분식 4호점 10만x1.4',P('snack#4',['bung','truck','snack','snack#2','snack#3']),140000);eq('5호점 없음',P('bung#5',['bung','bung#2','bung#3','bung#4']),null);eq('이미 있으면 없음',P('bung#2',['bung','bung#2']),null);eq('다음 가게 개업값 그대로',P('truck',['bung','bung#2']),50000);eq('건너뛰기 안 됨',P('snack',['bung']),null);eq('열쇠',[B.kindK('bung#2'),B.noK('bung#2'),B.noK('bung'),B.keyOf({shop:'bung'}),B.keyOf({shop:'bung',br:3})],['bung',2,1,'bung','bung#3']);
console.log(bad?'틀림 '+bad:'모두 맞음');process.exitCode=bad?1:0;
