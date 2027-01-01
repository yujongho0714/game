import * as S from '../src/sim.js';
let bad=0;const ok=(n,c,x='')=>{if(!c)bad++;console.log(c?'맞음':'틀림',n,x)};
const shops=Object.keys(S.SHOPDEF).filter(k=>k!=='bung');
for(const sh of shops){const s=S.newGame(sh,null);S.addPlayer(s,'h');const need=S.igNeed(s),has=Object.values(s.tiles).filter(a=>S.isIg(a.t)).map(a=>a.t.slice(3));
 const miss=need.filter(g=>!has.includes(g)),cn=Object.values(s.tiles).filter(a=>a.t==='counter').length;
 // 통까지 갈 수 있고 기구에서 가까운지
 let far=0;for(const m of s.menu){const N=S.NEED[m];if(!N||!S.TWO[m])continue;for(const q in N)for(const g of N[q]){if(!g)continue;const A=Object.keys(s.tiles).filter(k=>s.tiles[k].t===m),B=Object.keys(s.tiles).filter(k=>s.tiles[k].t==='ig_'+g);if(!A.length||!B.length)continue;for(const a of A){const[x,y]=a.split(',').map(Number);far=Math.max(far,Math.min(...B.map(b=>{const[u,v]=b.split(',').map(Number);return Math.hypot(u-x,v-y)})))}}}
 console.log('  ',sh,'메뉴',s.menu.join(' '),'| 통',has.join(' '),'| 없음',miss.join(' ')||'-','| 남은 조리대',cn,'| 가장 먼',far.toFixed(1));
 ok(sh+' 배치',!S.layoutBad(s),S.layoutBad(s)||'')}
// 음식마다: 재료 들고 끝까지
for(const sh of shops){const all=Object.keys(S.NEED);const s0=S.newGame(sh,null);for(const m of s0.menu){if(!S.NEED[m]||!S.TWO[m])continue;const s=S.newGame(sh,null);S.addPlayer(s,"h");s.players.h.auto=1;S.setReady(s,"h");s.spawnT=1e9;s.cust=[];s.funT=1e9;const p=s.players.h,k=Object.keys(s.tiles).find(k=>s.tiles[k].t===m);if(!k)continue;const a=s.tiles[k],[x,y]=k.split(',').map(Number);let sw=0,wrong=0,last='',lo=0;
 for(let i=0;i<30*90&&a.st!=='d';i++){S.step(s,1/30);s.cust=[];if(i%6)continue;const g=S.needAt(s,k,'h');if(g&&!(p.hold&&p.hold.g===g)){const st0=a.st+a.rp,r0=s.rev;S.grab(s,'h',k,1);if(a.st+a.rp!==st0)wrong++;const b=Object.keys(s.tiles).find(q=>s.tiles[q].t==='ig_'+g);S.grab(s,'h',b,1);sw++;if(!p.hold||p.hold.g!==g)lo++;continue}S.grab(s,'h',k,1)}
 ok(sh+' '+m,a.st==='d'&&!wrong&&!lo,'바꿔 들기 '+sw+' '+a.st+a.rp);S.grab(s,'h',k,1);if(p.hold&&p.hold.k==='ing')ok(sh+' '+m+' 담기',false,JSON.stringify(p.hold))}}
{const s=S.newGame('rest',null);S.addPlayer(s,'h');S.addPlayer(s,'g');S.setReady(s,'h');S.setReady(s,'g');const b=Object.keys(s.tiles).find(q=>s.tiles[q].t==='ig_salt');S.grab(s,'h',b);S.grab(s,'g',b);ok('둘이 같은 소금',s.players.h.hold?.g==='salt'&&s.players.g.hold?.g==='salt');S.grab(s,'h',b);ok('다시 누르면 내려놓기',!s.players.h.hold);S.drop(s,'g');ok('놓기 단추',!s.players.g.hold&&!(s.floor||[]).length)}
{const s=S.newGame('rest',null);S.addPlayer(s,'h');S.setIng(s,0);ok('끄면 통이 사라짐',!Object.values(s.tiles).some(a=>S.isIg(a.t)));S.setIng(s,1);ok('켜면 다시',Object.values(s.tiles).some(a=>S.isIg(a.t)));const t=JSON.parse(JSON.stringify(S.saveOf(s)));const u=S.newGame('rest',t);ok('저장',Object.values(u.tiles).filter(a=>S.isIg(a.t)).length===Object.values(s.tiles).filter(a=>S.isIg(a.t)).length)}
// 안내대로 하루(혼자)
for(const sh of shops)for(const d of[1,6]){const s=S.newGame(sh,null);S.addPlayer(s,'h');s.day=d;s.seed=7;s.players.h.auto=1;S.setReady(s,"h");const p=s.players.h;let t=0,lost=0,sv=0,ig=0,cd=0;
 while(s.phase==='open'&&t<900){t+=1/30;cd--;const g=S.planFor(s,'h');p.at=g?g.st||g.k:null;if(p.hold&&p.hold.k==='ing')ig++;
  if(g&&g.k){const Q=S.walk(s,p,g.k);if(Q){const q=Q.length>1?Q[1]:Q[0],dx=q[0]+.5-p.x,dy=q[1]+.5-p.y,l=Math.hypot(dx,dy),v=Math.min(l,S.spd(s)*.75/30);if(Q.length>1||l>.08){p.x+=dx/(l||1)*v;p.y+=dy/(l||1)*v}else if(cd<=0){cd=10;S.grab(s,'h',g.k,1)}}}
  S.step(s,1/30);for(const e of s.ev.splice(0))if(e.k==='serve')sv++}
 lost=s.lost;ok(sh+' 안내대로 '+d+'일',sv>=4&&!lost);console.log('  ',sh,d+'일',t.toFixed(0)+'초 판 것',sv,'놓침',lost,'번돈',s.rev,'목표',S.target(s),'재료 든 시간',(ig/30).toFixed(0))}
console.log('틀림 합계',bad);
// 넓히기, 메뉴 전부, 저장 뒤에도 통이 다 있고 배치가 멀쩡한지
for(const sh of shops){const s=S.newGame(sh,null);S.addPlayer(s,'h');s.money=1e9;const bad0=bad;for(let L=0;L<4;L++){for(const m of S.SHOPDEF[sh].menu)S.sideSet(s,m,1);const has=new Set(Object.values(s.tiles).filter(a=>S.isIg(a.t)).map(a=>a.t.slice(3))),miss=S.igNeed(s).filter(g=>!has.has(g));const dup=Object.values(s.tiles).filter(a=>S.isIg(a.t)).length!==has.size;
  if(miss.length||dup||S.layoutBad(s))ok(sh+' 크기 '+L,false,'없음 '+miss.join()+' 겹침 '+dup+' '+(S.layoutBad(s)||''));
  const u=S.newGame(sh,JSON.parse(JSON.stringify(S.saveOf(s))));if(S.layoutBad(u)||Object.values(u.tiles).filter(a=>S.isIg(a.t)).length!==has.size)ok(sh+' 저장 '+L,false);S.expand(s)}
 if(bad===bad0)ok(sh+' 메뉴 전부·넓히기·저장',true)}
console.log('틀림 합계',bad);
