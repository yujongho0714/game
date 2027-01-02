// 모든 가게의 모든 칸: 들기 → 다른 빈 칸 → 저장·불러오기 → 넓히기 → 치우기. 숫자가 줄거나 사라지면 틀림
globalThis.localStorage=undefined;const S=await import('./src/sim.js');let bad=0;const no=(n,x='')=>{bad++;console.log('틀림',n,x)};
const cnt=s=>{const o={};for(const k in s.tiles){const t=s.tiles[k].t;o[t]=(o[t]||0)+1}return o},J=JSON.stringify,key=(x,y)=>x+','+y,mk=(k,sv)=>{const s=S.newGame(k,sv||null);S.addPlayer(s,'h',null,'a');s.money=9e7;s.mb=0;s.players.h.cr=1;return s};
for(const k of['bung',...Object.keys(S.SHOPDEF)]){const ks=Object.keys(mk(k).tiles);let mv=0,types=new Set;
  for(const f of ks){const s=mk(k),p=s.players.h,a=s.tiles[f],c0=J(cnt(s));S.grab(s,'h',f);if(!p.lift){no(k+' 못 들음 '+a.t,f);continue}types.add(a.t);
    // 놓을 곳: 손님 자리는 규칙에 맞는 칸
    let ok=0;const C=[];for(let x=0;x<S.W;x++)for(let y=0;y<S.H;y++)C.push(key(x,y));C.sort((u,v)=>(u.length*7+u.charCodeAt(0)*3)%11-(v.length*7+v.charCodeAt(0)*3)%11);
    for(const q of C){if(q===f||s.tiles[q]&&s.tiles[q].t==='decov')continue;const o=s.tiles[q];if(a.t!=='serve'&&o&&a.t!=='decov')continue;S.grab(s,'h',q);if(!p.lift){ok=1;break}}
    if(!ok){no(k+' 못 놓음 '+a.t,f);continue}mv++;if(J(Object.entries(cnt(s)).sort())!==J(Object.entries(JSON.parse(c0)).sort()))no(k+' 개수 달라짐 '+a.t,J(cnt(s)));
    const n=new Set(Object.values(s.tiles).filter(q=>q.t==='serve').map(q=>q.slot));for(const i of n){const at=Object.keys(s.tiles).find(q=>s.tiles[q].t==='serve'&&s.tiles[q].slot===i);if(S.SPOS[i].join()!==at)no(k+' 손님 자리 어긋남',S.SPOS[i]+' '+at)}
    const s2=mk(k,S.saveOf(s));const A=Object.keys(s.tiles).sort().map(q=>q+s.tiles[q].t).join(),B=Object.keys(s2.tiles).sort().map(q=>q+s2.tiles[q].t).join();if(A!==B)no(k+' 저장 뒤 달라짐 '+a.t,f);
    const e0=cnt(s2),sl0=S.SLOTS.length;S.expand(s2);const e1=cnt(s2);for(const t in e0)if((e1[t]||0)<e0[t]&&t!=='counter'&&t!=='decow')no(k+' 넓힌 뒤 줄어듦 '+t,a.t+' '+e0[t]+'→'+(e1[t]||0));if((e1.serve||0)!==S.SLOTS.length)no(k+' 넓힌 뒤 손님 자리',e1.serve+'/'+S.SLOTS.length+' '+a.t);S.setSize(0,k)}
  // 없애기
  const s=mk(k),gone={},left={};for(const f of Object.keys(s.tiles)){const a=s.tiles[f];if(!a)continue;S.crSell(s,'h',f);if(s.players.h.lift)no(k+' 없애다 손에 남음',a.t);(s.tiles[f]?left:gone)[a.t]=1}
  // 하루 돌려 보기: 손님 자리를 모두 옮긴 채 장사 시작이 되는지
  const d=mk(k),E=[];for(let x=0;x<S.W;x++)for(let y=0;y<S.H;y++)E.push(key(x,y));let m=0;for(const f of Object.keys(d.tiles).filter(q=>d.tiles[q].t==='serve')){S.grab(d,'h',f);for(const q of E){if(q===f)continue;const was=d.tiles[q];if(was&&was.t==='serve')continue;S.grab(d,'h',q);if(!d.players.h.lift){m++;break}}}
  d.players.h.cr=0;const fr=[];for(let x=1;x<S.W-1;x++)for(let y=1;y<S.H-1;y++)if(!d.tiles[key(x,y)])fr.push([x,y]);const mid=fr.sort((a,b)=>Math.hypot(a[0]-S.W/2,a[1]-S.H/2)-Math.hypot(b[0]-S.W/2,b[1]-S.H/2))[0];d.players.h.x=mid[0]+.5;d.players.h.y=mid[1]+.5;S.setReady(d,'h');if(d.phase!=='open')no(k+' 장사 시작 안 됨',J(d.ev.slice(-2)));else{for(let i=0;i<30*60&&d.phase==='open';i++)S.step(d,1/30);if(!d.cust.length&&!d.lost&&!d.served)no(k+' 손님이 안 옴')}
  console.log('맞음',k,'옮김',mv+'/'+ks.length,'종류',types.size,'| 못 없앤 것:',Object.keys(left).join(' ')||'없음')}
console.log('틀림 '+bad);process.exitCode=bad?1:0;
