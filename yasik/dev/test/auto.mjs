import * as S from '../src/sim.js';
// 기계만으로 붕어빵이 끝까지 만들어지고, 사람은 봉투만 건넴
function lay(lv,two,full){const s=Object.assign(S.newGame('bung',null),{slow:0});S.addPlayer(s,'h');S.addPlayer(s,'g');s.money=9e6;Object.assign(s.players.h,{x:1.5,y:1.5});Object.assign(s.players.g,{x:1.5,y:3.5});for(let i=0;i<lv;i++)S.expand(s);if(two){s.menu.push('fish:custard')}
  const set=(k,t,o={})=>s.tiles[k]={t,i:null,p:0,n:0,...(t==='mold'?{st:'empty',fx:1}:{}),...(t==='warmer'?{c:[]}:{}),...o};
  delete s.tiles['3,3'];delete s.tiles['4,3'];delete s.tiles['5,3'];for(const k of['3,4','5,4','7,4'])delete s.tiles[k];
  set('3,2','pourer');set('2,3','filler');set('3,3','mold');set('4,3','picker');set('5,3','mold');set('5,2','pourer');set('6,3','filler');set('4,4','belt',{d:2});set('4,5','warmer');set('5,5','packer');
  return s}
for(const lv of[1,3])for(const two of[1]){let R={ok:0,served:0,lost:0,rev:0,burnt:0};const N=20;for(let q=0;q<N;q++){const s=lay(lv,two);s.seed=77*q+5;s.day=5;S.setReady(s,'h');S.setReady(s,'g');if(s.phase!=='open')throw Error(JSON.stringify(s.ev.slice(-2)));let w=0,g=0;
  while(s.phase==='open'&&g++<15000){const k=Object.keys(s.tiles).find(k=>s.tiles[k].t==='packer'),p=s.players.h;w-=1/30;if(w<=0){if(!p.hold&&s.tiles[k].i&&s.tiles[k].p>=1){S.grab(s,'h',k);w=1.6}else if(p.hold){const c=s.cust.find(c=>c.st==='wait'&&[...c.o].sort().join()===[...p.hold.c].sort().join());if(c){S.grab(s,'h',Object.keys(s.tiles).find(t=>s.tiles[t].slot===c.slot));w=1.6}else p.hold=null}}
    for(const k in s.tiles)if(s.tiles[k].t==='warmer'&&s.tiles[k].c.length>8)throw Error('진열대 넘침');S.step(s,1/30)}
  if(g>=15000)throw Error('안 끝남');R.ok+=s.ok;R.served+=s.served;R.lost+=s.lost;R.rev+=s.rev;R.burnt+=s.stat.burnt}
  console.log('넓이',lv,two?'팥+슈크림':'팥',Object.fromEntries(Object.entries(R).map(([k,v])=>[k,+(v/N).toFixed(2)])))}
// 넓히기: 산 물건이 하나도 안 사라지는지, 손 닿는지, 저장하고 불러와도 같은지
{const s=Object.assign(S.newGame('bung',null),{slow:0});S.addPlayer(s,'h');s.money=1e6;for(const t of['warmer','picker','belt','pourer']){S.buy(s,t,'h');const k=S.dropSpot&&{warmer:'8,2',picker:'6,4',belt:'0,3',pourer:'4,6'}[t];S.grab(s,'h',k);if(s.players.h.lift)S.sell(s,'h');if(S.layoutBad(s))throw Error('처음부터 '+t)}const cnt=s=>{const o={};for(const a of Object.values(s.tiles))o[a.t]=(o[a.t]||0)+1;return o};const a=cnt(s);
 for(let i=0;i<3;i++){S.expand(s);const b=cnt(s);for(const t in a)if(!['counter','serve'].includes(t)&&a[t]!==b[t])throw Error('사라짐 '+t);if(S.layoutBad(s))throw Error(S.layoutBad(s));for(let x=0;x<S.W;x++)for(let y=0;y<S.H;y++)if((x===0||y===0||x===S.W-1||y===S.H-1)&&!s.tiles[x+','+y])throw Error('벽 구멍 '+x+','+y)}
 S.buy(s,'belt','h');const sv=JSON.parse(JSON.stringify(S.saveOf(s))),n=Object.assign(S.newGame('bung',sv),{slow:0});console.log('넓히기 뒤',S.W,S.H,'손에 든 벨트 저장',cnt(s).belt,'→',cnt(n).belt,'기록',JSON.stringify(n.rec));
 const m0=n.money;S.addPlayer(n,'h');S.buy(n,'packer','h');S.sell(n,'h');console.log('샀다 팔기 차액',m0-n.money);S.setSize(0)}
// 카드 버리기: 메뉴와 기구가 같이 빠지고 저장에도 남음. 아무것도 안 해도 하루가 끝나고 다음 날로 넘어감
{const s=Object.assign(S.newGame('bung',null),{slow:0});S.addPlayer(s,'h');s.phase='pick';s.pick=['custard','fire','jar'];S.pickCard(s,'custard');const has=()=>Object.values(s.tiles).some(t=>t.t==='custard');if(!has()||s.menu.length!==2)throw Error('카드 안 들어감');S.dropCard(s,'custard');if(has()||s.menu.length!==1||s.cards.custard)throw Error('카드 안 버려짐');
 s.phase='pick';s.pick=['fire'];S.pickCard(s,null);if(s.phase!=='prep'||s.cards.fire)throw Error('안 뽑기');
 for(let d=0;d<8;d++){S.setReady(s,'h');let g=0;while(s.phase==='open'&&g++<15000)S.step(s,1/30);if(s.phase!=='result')throw Error('하루가 안 끝남');const e=s.ez,l=s.lost,t=(g/30).toFixed(0);S.nextDay(s);S.pickCard(s,null);if(d===0||d===7)console.log('손 놓고 있기',d+1+'일째 놓친 손님',l,'걸린 시간',t+'초','느긋함',e,'→',s.day+'일째')}}
// 로봇 + 냉동 보관대: 사람이 손 놓고 있어도 다 팔림. 남은 것은 다음 날로 넘어감
for(const hard of[0,1])for(const n of[1,2]){const s=lay(1,1);s.hard=hard;s.day=6;s.tiles['7,2']={t:'robo',i:null,p:0,n:0};if(n>1)s.tiles['8,2']={t:'robo',i:null,p:0,n:0};s.tiles['3,5']={t:'freezer',i:null,p:0,n:0,c:['bean','custard']};Object.assign(s.players.h,{x:1.5,y:1.5});Object.assign(s.players.g,{x:1.5,y:2.5});S.setReady(s,'h');S.setReady(s,'g');if(s.phase!=='open')throw Error(JSON.stringify(s.ev.slice(-1)));let g=0;while(s.phase==='open'&&g++<15000){S.step(s,1/30);for(const a of Object.values(s.tiles))if(a.b&&(a.b.x<0||a.b.y<0||isNaN(a.b.x)))throw Error('로봇 자리')}
 const fz=s.tiles['3,5'].c.length,sv=S.newGame('bung',JSON.parse(JSON.stringify(S.saveOf(s))));console.log(hard?'하드':'보통','로봇',n,'대: 손님',s.served,'놓침',s.lost,'매출',s.rev,'냉동',fz,'넣음',s.kept,'떨이',s.sale,'저장 뒤',sv.tiles['3,5'].c.length,'미션',S.msText(s.ms),s.ms.ok)}
// 부딪힘: 보통은 통과, 하드는 막힘
for(const hard of[0,1]){const s=Object.assign(S.newGame('bung',null),{slow:0});S.addPlayer(s,'h');S.addPlayer(s,'g');s.hard=hard;Object.assign(s.players.h,{x:1.5,y:1.5});Object.assign(s.players.g,{x:4.5,y:1.5});for(let i=0;i<60;i++)S.move(s,s.players.h,1,0,1/30,'h');console.log(hard?'하드':'보통','걸어간 자리',s.players.h.x.toFixed(2))}
