// 만드는 순서 시험
import * as S from '../src/sim.js';let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'맞음':'틀림',n,x)};
const T=(s,t)=>Object.keys(s.tiles).find(k=>s.tiles[k].t===t),mk=(...q)=>{const s=S.newGame('bung',null);S.addPlayer(s,'h');for(const x of q)S.sideSet(s,x,1);S.setReady(s,'h');s.spawnT=999;return s};
for(const[side,t,item,n]of[['tteok','tteok','tteok',3],['hotteok','hotteok','hotteok',3],['hotbar','fryer','hb:chili',4],['sotteok','fryer','hb:sotteok',2]])for(const slow of[0,1]){const s=mk(side),k=T(s,t),a=s.tiles[k],L=[];s.cust=[{id:1,slot:0,o:[item],p:9e3,pm:9e3,st:'wait',t:9,v:1}];let g=0;
  while(g++<3000){const h=S.hint(s,'h',k);if(h.g==='담기')break;if(h.g){if(slow&&h.a)for(let i=0;i<220;i++)S.step(s,1/30);L.push(h.g);S.grab(s,'h',k)}S.step(s,1/30)}
  const N=a.t==='fryer'?a.c.length:a.n;S.grab(s,'h',k);const H=s.players.h.hold;ok(item+(slow?' 천천히':' 빨리'),N===n&&H&&H.c.join()===item&&!!H.gd===!slow,L.join(' > ')+` = ${N}개, 황금 ${H&&H.gd||0}, ${(g/30).toFixed(1)}초`)}
{const s=mk('hotbar','sotteok'),k=T(s,'fryer');S.grab(s,'h',k);const l=s.tiles[k].mk.l.length;for(let i=0;i<60;i++)S.step(s,1/30);const u=S.newGame('bung',S.saveOf(s));S.addPlayer(u,'h');S.setReady(u,'h');ok('만들다 저장해도 다음 날 깨끗',l===4&&!u.tiles[T(u,'fryer')].mk)}
{const s=mk('tteok'),a=s.tiles[T(s,'tteok')];s.cust=[{id:1,slot:0,o:['tteok'],p:50,pm:50,st:'wait',t:9,v:1},{id:2,slot:1,o:['fish:bean'],p:50,pm:50,st:'wait',t:9,v:1}];a.st='q';for(let i=0;i<300;i++)S.step(s,1/30);const[x,y]=s.cust.map(c=>50-c.p);ok('내 음식 만드는 걸 보면 천천히 지침',x<4&&y>9.8,x.toFixed(1)+' / '+y.toFixed(1))}
{const s=mk('sotteok'),k=T(s,'fryer'),a=s.tiles[k];Object.assign(a,{w:['sotteok','sotteok'],tn:3,p:1});const Z=S.hint(s,'h',k).z;for(let i=0;i<3;i++)S.grab(s,'h',k);ok('양념은 3번 바르고, 손동작 표시',Z==='brush'&&a.c.length===2&&!S.hint(s,'h',k).z)}
process.exit(bad?1:0);
