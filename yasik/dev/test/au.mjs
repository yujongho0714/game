// 반자동 → 자동 단계 시험
import * as S from '../src/sim.js';let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'맞음':'틀림',n,x)};
const T=(s,t)=>Object.keys(s.tiles).find(k=>s.tiles[k].t===t);
for(const[side,t]of[['tteok','tteok'],['hotteok','hotteok'],['hotbar','fryer'],['sotteok','fryer']]){const L=[];for(let lv=0;lv<4;lv++){const s=S.newGame('bung',null);S.addPlayer(s,'h');S.sideSet(s,side,1);s.up['au_'+t]=lv;S.setReady(s,'h');s.spawnT=999;s.cust=[{id:1,slot:0,o:['fish:bean'],p:9e3,pm:9e3,st:'wait',t:9,v:1}];const k=T(s,t),a=s.tiles[k];let taps=0,g=0;const got=()=>t==='fryer'?a.c.length>0:a.st==='d';
  while(!got()&&g++<2400){S.step(s,1/30);const n=taps;if(lv<3&&g%40===1&&S.hint(s,'h',k).g&&!got()){const st=JSON.stringify([a.st,a.tn,a.mk&&a.mk.i,a.rp]);const u=S.guide(s,'h','side');if(u&&u.k===k){S.grab(s,'h',k);taps++}}}
  L.push(got()?taps:'안됨')}ok(side+' 단계마다 누르는 횟수',L[0]>L[1]&&L[1]>L[2]&&L[2]===1&&L[3]===0,L.join(' > '))}
// 4단계: 아무도 안 움직여도 포장·로봇까지
{const s=S.newGame('bung',null);S.addPlayer(s,'h');s.money=1e7;for(let i=0;i<2;i++)S.expand(s);for(const q of['tteok','hotteok','hotbar','sotteok'])S.sideSet(s,q,1);for(const t of['tteok','hotteok','fryer'])for(let i=0;i<4;i++)S.upgrade(s,'au_'+t);ok('4단계까지만',s.up.au_tteok===4&&(S.upgrade(s,'au_tteok'),s.up.au_tteok===4));
  const free=[];for(let y=2;y<S.H-2;y++)for(let x=2;x<S.W-2;x++)if(!s.tiles[x+','+y])free.push(x+','+y);s.tiles['5,4']={t:'packer',i:null,p:0,n:0};s.tiles['8,4']={t:'robo',i:null,p:0,n:0};s.players.h.x=1.5;s.players.h.y=1.5;S.setReady(s,'h');s.menu=s.menu.filter(m=>m!=='fish:bean').concat('fish:bean');let n=0;const O=[['tteok'],['hotteok','hb:chili'],['hb:sotteok'],['tteok','hotteok'],['hb:cheese','tteok']];s.spawnT=1e9;
  for(let i=0;i<9000&&s.served<15;i++){if(s.cust.filter(c=>c.st==='wait').length<2&&n<15){const sl=[0,1,2,3].find(q=>!s.cust.some(c=>c.slot===q));if(sl!=null)s.cust.push({id:900+n,slot:sl,o:[...O[n++%5]],p:90,pm:90,st:'wait',t:9,v:n})}s.time=20;s.rush=9;s.spawnT=1e9;S.step(s,1/30)}ok('사람 없이 만들고 싸고 나르기',s.served===15&&s.lost===0,`받음 ${s.served} 놓침 ${s.lost}`);const u=S.newGame('bung',S.saveOf(s));ok('저장',u.up.au_fryer===4)}
process.exit(bad?1:0);
