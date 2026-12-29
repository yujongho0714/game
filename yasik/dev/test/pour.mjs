import * as S from '../src/sim.js';let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'맞음':'틀림',n,x)};
const B='fish:bean',C='fish:custard';
const mk=(held,put,ords=[[B,B]])=>{const s=S.newGame('bung',null);S.addPlayer(s,'h');S.addPlayer(s,'g');S.setReady(s,'h');S.setReady(s,'g');s.cust=ords.map((o,i)=>({id:90+i,slot:i,o,p:60,pm:60,st:'wait',t:0,v:1}));const p=s.players.h;Object.assign(s.players.g,{x:8.5,y:5.5});p.x=1.5;p.y=5.5;p.dx=-1;p.dy=0;p.hold=held&&{k:'bag',c:[...held]};s.tiles['0,5'].i=put&&{k:'bag',c:[...put]};return[s,p,()=>S.grab(s,'h','0,5'),()=>[p.hold.c.length,s.tiles['0,5'].i.c.length]+'']};
{const[s,p,g,n]=mk([],[B,B,B]);const L=[S.hint(s,'h','0,5').g];g();L.push(n());g();L.push(n());g();L.push(n());g();L.push(n());ok('빈 봉투로 3개 봉투에서 하나씩',L.join(' ')==='옮겨 담기 1,2 2,1 3,0 3,0',L.join(' '))}
{const[s,p,g,n]=mk([B,B,B],[]);const L=[];g();L.push(n());g();L.push(n());g();L.push(n());ok('든 봉투에서 빈 봉투로 하나씩(왔다 갔다 안 함)',L.join(' ')==='2,1 1,2 0,3',L.join(' '))}
{const[s,p,g]=mk([],[B,C,B],[[B,C]]);g();g();ok('주문에 맞는 것부터',[...p.hold.c].sort().join()===[B,C].join(),p.hold.c.join())}
{const[s,p,g,n]=mk([B,B,B,B],[C]);g();ok('꽉 차면 안 옮김',s.tiles['0,5'].i.c.length===1&&!p.hold&&[...Object.values(s.tiles).map(a=>a.i),...(s.floor||[]).map(f=>f.i)].some(i=>i&&i.k==='bag'&&i.c.length===4),'든 봉투는 옆에 내려놓음')}
{const[s,p,g,n]=mk([],[B,B,B]);g();p.x=4;p.x=1.5;p.y=6.4;S.grab(s,'h','0,5');ok('갔다 와도 이어서',n()==='2,1',n())}
{const[s,p,g]=mk([],null);const q=s.players.g;Object.assign(q,{x:4.5,y:4.5,dx:-1,dy:0,hold:{k:'bag',c:[B,B,B]}});Object.assign(p,{x:3.6,y:4.5,dx:1,dy:0});S.grab(s,'h',null);ok('짝꿍 봉투에서 1개',p.hold&&p.hold.c.length===1&&q.hold.c.length===2)}
{const[s,p]=mk([],null);s.floor=[{x:3.9,y:4.5,i:{k:'bag',c:[B,B,B]}}];Object.assign(p,{x:3.4,y:4.5,dx:1,dy:0});const h=S.hint(s,'h',null).g;S.grab(s,'h',null);S.grab(s,'h',null);ok('바닥 봉투에서',p.hold&&p.hold.c.length===2&&s.floor[0].i.c.length===1,h)}
{const[s,p]=mk([B,B,B],null);const L=[];const at=k=>{const[x,y]=k.split(',').map(Number);p.x=x+.5;p.y=y+.5};for(let i=0;i<9;i++){const q=S.guide(s,'h');if(!q){L.push('없음');break}L.push(q.t);at(q.k);S.grab(s,'h',q.k);if(q.t==='손님에게 주기')break}ok('도우미대로 하면 손님까지',L.at(-1)==='손님에게 주기'&&s.served===1,L.join(' > '))}
process.exit(bad?1:0);
