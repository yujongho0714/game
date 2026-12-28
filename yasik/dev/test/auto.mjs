import * as S from '../src/sim.js';
// 기계만으로 붕어빵이 끝까지 만들어지고, 사람은 봉투만 건넴
function lay(lv,two,full){const s=S.newGame('bung',null);S.addPlayer(s,'h');S.addPlayer(s,'g');s.money=9e6;Object.assign(s.players.h,{x:1.5,y:1.5});Object.assign(s.players.g,{x:1.5,y:3.5});for(let i=0;i<lv;i++)S.expand(s);if(two){s.menu.push('fish:custard')}
  const set=(k,t,o={})=>s.tiles[k]={t,i:null,p:0,n:0,...(t==='mold'?{st:'empty',fx:1}:{}),...(t==='warmer'?{c:[]}:{}),...o};
  delete s.tiles['3,3'];delete s.tiles['4,3'];delete s.tiles['5,3'];
  set('3,2','pourer');set('2,3','filler');set('3,3','mold');set('4,3','picker');set('5,3','mold');set('5,2','pourer');set('6,3','filler');set('4,4','belt',{d:2});set('4,5','warmer');set('5,5','packer');
  return s}
for(const lv of[0,1,2,3])for(const two of[0,1]){let R={ok:0,served:0,lost:0,rev:0,burnt:0};const N=20;for(let q=0;q<N;q++){const s=lay(lv,two);s.seed=77*q+5;s.day=5;S.setReady(s,'h');S.setReady(s,'g');if(s.phase!=='open')throw Error(JSON.stringify(s.ev.slice(-2)));let w=0,g=0;
  while(s.phase==='open'&&g++<9000){const k=Object.keys(s.tiles).find(k=>s.tiles[k].t==='packer'),p=s.players.h;w-=1/30;if(w<=0){if(!p.hold&&s.tiles[k].i&&s.tiles[k].p>=1){S.grab(s,'h',k);w=1.6}else if(p.hold){const c=s.cust.find(c=>c.st==='wait'&&[...c.o].sort().join()===[...p.hold.c].sort().join());if(c){S.grab(s,'h',Object.keys(s.tiles).find(t=>s.tiles[t].slot===c.slot));w=1.6}else p.hold=null}}
    for(const k in s.tiles)if(s.tiles[k].t==='warmer'&&s.tiles[k].c.length>8)throw Error('진열대 넘침');S.step(s,1/30)}
  if(g>=9000)throw Error('안 끝남');R.ok+=s.ok;R.served+=s.served;R.lost+=s.lost;R.rev+=s.rev;R.burnt+=s.stat.burnt}
  console.log('넓이',lv,two?'팥+슈크림':'팥',Object.fromEntries(Object.entries(R).map(([k,v])=>[k,+(v/N).toFixed(2)])))}
// 넓히기: 산 물건이 하나도 안 사라지는지, 손 닿는지, 저장하고 불러와도 같은지
{const s=S.newGame('bung',null);S.addPlayer(s,'h');s.money=1e6;for(const t of['warmer','picker','belt','pourer']){S.buy(s,t,'h');const k=S.dropSpot&&{warmer:'8,2',picker:'6,4',belt:'0,3',pourer:'4,6'}[t];S.grab(s,'h',k);if(s.players.h.lift)S.sell(s,'h');if(S.layoutBad(s))throw Error('처음부터 '+t)}const cnt=s=>{const o={};for(const a of Object.values(s.tiles))o[a.t]=(o[a.t]||0)+1;return o};const a=cnt(s);
 for(let i=0;i<3;i++){S.expand(s);const b=cnt(s);for(const t in a)if(!['counter','serve'].includes(t)&&a[t]!==b[t])throw Error('사라짐 '+t);if(S.layoutBad(s))throw Error(S.layoutBad(s));for(let x=0;x<S.W;x++)for(let y=0;y<S.H;y++)if((x===0||y===0||x===S.W-1||y===S.H-1)&&!s.tiles[x+','+y])throw Error('벽 구멍 '+x+','+y)}
 S.buy(s,'belt','h');const sv=JSON.parse(JSON.stringify(S.saveOf(s))),n=S.newGame('bung',sv);console.log('넓히기 뒤',S.W,S.H,'손에 든 벨트 저장',cnt(s).belt,'→',cnt(n).belt,'기록',JSON.stringify(n.rec));
 const m0=n.money;S.addPlayer(n,'h');S.buy(n,'packer','h');S.sell(n,'h');console.log('샀다 팔기 차액',m0-n.money);S.setSize(0)}
