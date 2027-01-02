// 김밥 재료 직접 집기 규칙 시험
import * as S from '../src/sim.js';import {GBK,GBSET} from '../src/room_gimbap.js';
let bad=0;const ok=(n,c,x='')=>{if(!c)bad++;console.log(c?'맞음':'틀림',n,x)};
const tub=(s,g)=>Object.keys(s.tiles).find(k=>s.tiles[k].t==='ig_'+g),st_=(s,t)=>Object.keys(s.tiles).find(k=>s.tiles[k].t===t);
const mk=(menu,sv)=>{const s=S.newGame('snack',sv||null);S.addPlayer(s,'h',{},'a');s.mb=0;s.money=9e6;for(const m of menu)if(!s.menu.includes(m))S.sideSet(s,m,1);return s};
const wait=(s,n=10)=>{for(let j=0;j<n;j++)S.step(s,1/30)};
for(const g of Object.keys(S.GIM))for(const ord of['차례','거꾸로']){const s=mk([g]);if(g!=='gimbap')S.sideSet(s,'gimbap',0);S.ensureIng(s);S.setReady(s,'h');s.spawnT=1e9;const k=st_(s,g),a=s.tiles[k],p=s.players.h;if(!k||s.phase!=='open'){ok(g,0,s.phase);continue}
  for(let i=0;i<20&&a.st!=='q';i++){const n=S.needAt(s,k,'h');if(n&&!(p.hold&&p.hold.g===n))S.grab(s,'h',tub(s,n));S.grab(s,'h',k);wait(s)}
  ok(g+' '+ord+' 속 놓을 차례',a.st==='q'&&!p.hold,[a.st,p.hold&&p.hold.g]);
  S.grab(s,'h',k);ok(g+' 빈손이면 창 안 뜨고 재료를 알려 줌',!p.fy&&!(a.ms||[]).length&&/필요/.test((S.hint(s,'h',k)||{}).w||''),(S.hint(s,'h',k)||{}).w);
  const L=S.GIM[g].map((_,i)=>i);if(ord==='거꾸로')L.reverse();let n=0,hand=0;
  for(const i of L){const key=GBK[S.GIM[g][i]],t=tub(s,key);if(t){S.grab(s,'h',t);if(!(p.hold&&p.hold.g===key)){ok('집기 '+key,0);break}n++}else hand++}
  // 위에서는 집기만 봄. 이제 하나씩 집어 와 올림
  p.hold=null;p.bk=null;p.sb=null;let good=1;const T=L.filter(i=>tub(s,GBK[S.GIM[g][i]])),H=L.filter(i=>!T.includes(i));
  for(const i of T){S.grab(s,'h',tub(s,GBK[S.GIM[g][i]]));S.grab(s,'h',k);if(a.ms[a.ms.length-1]!==i)good=0;if(a.st==='q'&&p.hold)good=0;wait(s,4)}
  for(const i of H){S.grab(s,'h',k);wait(s,4)}
  ok(g+' '+ord+' 집어 와서 하나씩',good&&a.st==='r'&&new Set(a.ms).size===S.GIM[g].length,`통 ${T.length} 맨손 ${H.length} 놓은 차례 ${a.ms.join('')}`);
  for(let i=0;i<30&&a.st!=='d';i++){S.grab(s,'h',k);wait(s,5)}ok(g+' 다 됨',a.st==='d',a.st)}
// 같은 것 두 번, 다른 음식 재료
{const s=mk([]);S.setReady(s,'h');s.spawnT=1e9;const k=st_(s,'gimbap'),a=s.tiles[k],p=s.players.h;a.st='q';a.rp=0;a.ms=null;S.grab(s,'h',tub(s,'gcar'));S.grab(s,'h',k);S.grab(s,'h',tub(s,'gcar'));S.grab(s,'h',k);ok('당근 두 번은 안 올라감',a.rp===1&&a.ms.join()==='1',a.ms);p.hold=null;S.grab(s,'h',tub(s,'noodle'));S.grab(s,'h',k);ok('면은 안 올라감',a.rp===1);
 p.hold=null;const g=S.guide(s,'h');ok('길 안내가 다음 재료통으로',g&&s.tiles[g.k]&&s.tiles[g.k].t==='ig_gdan',g&&s.tiles[g.k].t+' '+g.t);
 const s2=S.newGame('snack',S.saveOf(s));ok('저장하고 다시 열어도 통이 그대로',!!tub(s2,'gcar')&&!S.layoutBad(s2))}
// 재료 들기를 끄면 옛 창
{const s=mk([]);S.setIng(s,0);ok('재료 들기 끄면 통 없음',!tub(s,'gcar'));S.setReady(s,'h');s.spawnT=1e9;const k=st_(s,'gimbap'),a=s.tiles[k],p=s.players.h;a.st='q';a.rp=0;a.ms=null;S.grab(s,'h',k);ok('그때는 옛 창이 뜸',p.fy===k);for(const i of[3,0,1,2,5,4])S.fryPick(s,'h',i);ok('옛 창으로도 됨',a.st==='r'&&!p.fy,a.st)}
// 여러 개 들기
{const s=mk([]);S.setReady(s,'h');s.spawnT=1e9;const p=s.players.h,n=S.kindN(s,'h');ok('들 수 있는 수',n>=1,n)}
// 가게가 꽉 차도 새 기구를 놓을 수 있음, 빈 조리대 남음
for(let lv=0;lv<4;lv++){const s=S.newGame('snack',null);S.addPlayer(s,'h');s.money=1e9;for(let i=0;i<lv;i++)S.expand(s);for(const m of S.SHOPDEF.snack.menu)S.sideSet(s,m,1);S.ensureIng(s);const c=Object.values(s.tiles).filter(a=>a.t==='counter').length,mis=s.menu.filter(m=>S.TWO[m]&&!S.isDk(m)&&!st_(s,m)),base=['rice','gim','noodle','egg','salt','dough','veg','meat','mandu'].filter(g=>!tub(s,g));ok(`넓이 ${lv} 메뉴 다 켜기`,s.menu.length===16&&!mis.length&&!base.length&&c>=2&&!S.layoutBad(s),`빈 조리대 ${c}, 속 재료통 ${Object.values(GBK).filter(g=>tub(s,g)).length}`)}
// 자동 기계만, 알바만
{const s=mk([]);for(const m of['tbk','ramen'])S.sideSet(s,m,0);for(let i=0;i<4;i++)S.upgrade(s,'au_gimbap');S.setReady(s,'h');s.spawnT=1e9;const k=st_(s,'gimbap'),a=s.tiles[k];let t=0;if(a.st==='e')S.grab(s,'w0',k);while(a.st!=='d'&&t++<3000)S.step(s,1/30);ok('자동 기계가 김밥을 만듦',a.st==='d',[a.st,t/30|0])}
console.log('틀림 수',bad);process.exit(bad?1:0);
