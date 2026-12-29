import * as S from '../src/sim.js';
const dist=(p,k)=>{const[x,y]=k.split(',').map(Number);return Math.abs(p.x-x-.5)+Math.abs(p.y-y-.5)};
function run(shop,day,np,cards,seed,lag){const s=S.newGame(shop);s.seed=seed;s.day=day;S.addPlayer(s,'h');if(np>1)S.addPlayer(s,'g');
  for(const c of cards){if(c==='oden'){s.phase='prep';S.sideSet(s,'oden',1);continue}s.phase='pick';s.pick=[c];S.pickCard(s,c)}
  for(const id in s.players)S.setReady(s,id);if(s.phase!=='open')throw Error('not open '+JSON.stringify(s.ev));
  const B={};for(const id in s.players)B[id]={w:0,claim:null};
  const all=t=>Object.keys(s.tiles).filter(k=>s.tiles[k].t===t);let guard=0;
  while(s.phase==='open'&&guard++<30000){
    const claimed=new Set(Object.values(B).map(b=>b.claim));
    for(const id in s.players){const p=s.players[id],b=B[id];
      if(b.w>0){b.w-=1/30;if(b.w<=0&&b.go){const g=b.go;b.go=null;b.claim=null;const[x,y]=g.k.split(',').map(Number);p.x=Math.max(1.5,Math.min(7.5,x+.5));p.y=Math.max(1.5,Math.min(5.5,y+.5));if(g.act){p.act=1;p.tk=g.k;b.hold=g.act}else S.grab(s,id,g.k)}continue}
      if(b.hold>0){b.hold-=1/30;if(b.hold<=0)p.act=0;continue}
      claimed.delete(b.claim);const near=a=>a.filter(k=>!claimed.has(k)).sort((x,y)=>dist(p,x)-dist(p,y))[0];
      const go=(k,act)=>{if(!k)return false;b.claim=k;b.go={k,act};b.w=dist(p,k)*.8/S.spd(s)+lag;return true};
      const h=p.hold,wait=s.cust.filter(c=>c.st==='wait').sort((a,b)=>a.p-b.p),same=(a,b)=>[...a].sort().join()===[...b].sort().join();
      const srv=c=>all('serve').find(k=>s.tiles[k].slot===c.slot);
      if(h&&h.c&&h.c.length){const c=wait.find(c=>same(c.o,h.c));if(c&&go(srv(c)))continue}
      const avail=x=>x==='oden'?all('oden').some(k=>s.tiles[k].n>0):x.startsWith('fish')?all('mold').some(k=>s.tiles[k].st==='done'&&'fish:'+s.tiles[k].f===x):x==='bun'||x==='cheese_c'?true:Object.keys(s.tiles).some(k=>['counter','grill','board'].includes(s.tiles[k].t)&&s.tiles[k].i?.k===x);
      const rest=(c,h)=>{const o=[...c.o];for(const x of h.c){const i=o.indexOf(x);if(i<0)return null;o.splice(i,1)}return o};
      if(h&&h.c){const c=wait.find(c=>rest(c,h));const nx=c&&rest(c,h).some(avail);b.st=(nx||!h.c)?0:(b.st||0)+1/30;if(b.st>.5&&h.c.length+1){b.st=0;const f=near(all('counter').filter(k=>!s.tiles[k].i&&!k.endsWith(',0')));if(!c&&h.c.length){go(near(all('bin')));continue}if(f&&go(f))continue}}
      if(!h){const ck=near(all('counter').filter(k=>{const i=s.tiles[k].i;return i&&i.c&&wait.some(c=>{const o=rest(c,i);return o&&(o.length===0||o.some(avail))})}));if(ck&&go(ck))continue;
        if(shop==='bung'){const w=wait.flatMap(c=>c.o),bad=all('mold').filter(k=>s.tiles[k].st==='done'&&!w.includes('fish:'+s.tiles[k].f));if(bad.length&&w.some(x=>x.startsWith('fish')&&!avail(x))&&!all('mold').some(k=>['empty','a','b','batter','fill','flip'].includes(s.tiles[k].st))&&go(near(bad)))continue}}
      if(shop==='bung'){const M=all('mold'),st=x=>M.filter(k=>s.tiles[k].st===x);
        if(!h||h.k!=='x'){if(near(st('flip'))&&go(near(st('flip')),.1))continue;if(near(st('burnt'))&&go(near(st('burnt')),1.2))continue}
        if(!h){const need=wait.length;if(st('done').length&&need&&!Object.values(s.players).some(q=>q.hold&&q.hold.k==='bag')&&go(near(all('bag'))))continue;
          if(near(st('fill'))&&go(near(all('batter'))))continue;const emp=near(st('empty')),bt=near(st('batter'));
          if(bt){const f=s.menu.filter(m=>m.startsWith('fish')).map(m=>m.slice(5));const w=wait.flatMap(c=>c.o);const cnt=f.map(x=>w.filter(o=>o==='fish:'+x).length-M.filter(k=>s.tiles[k].f===x).length*2);const t=f[cnt.indexOf(Math.max(...cnt))];if(go(near(all(t))))continue}
          if(emp&&go(near(all('batter'))))continue;
          if(st('done').length&&need&&go(near(all('bag'))))continue;continue}
        if(h.k==='batter'){if(near(st('fill'))){go(near(st('fill')));continue}if(!go(near(st('empty'))))go(near(all('batter')));if(!st('empty').length&&h.n===S.BAL.jug)go(near(all('batter')));continue}
        if(h.k==='bean'||h.k==='custard'){if(!go(near(st('batter'))))go(near(all('bin')));continue}
        if(h.k==='fish'){go(near(all('bin')));continue}
        if(h.k==='bag'){const c=wait.find(c=>{const o=[...c.o];return h.c.every(x=>{const i=o.indexOf(x);if(i<0)return false;o.splice(i,1);return true})});
          if(!c){if(h.c.length>0&&!s.cust.length)continue;if(h.c.length)go(near(all('bin')));continue}
          const o=[...c.o];h.c.forEach(x=>o.splice(o.indexOf(x),1));const x=o.find(x=>x==='oden'?s.tiles[all('oden')[0]].n>0:st('done').some(k=>'fish:'+s.tiles[k].f===x));
          if(x)go(x==='oden'?all('oden')[0]:near(st('done').filter(k=>'fish:'+s.tiles[k].f===x)));continue}
        go(near(all('bin')))
      }else{const G=all('grill'),gi=k=>s.tiles[k].i?.k,cnt=all('counter'),brd=all('board')[0],bi=s.tiles[brd].i;
        const pat=G.filter(k=>gi(k)==='patty'),has=k=>cnt.filter(c=>s.tiles[c].i?.k===k);
        if(!h){const plate=cnt.filter(k=>s.tiles[k].i?.k==='plate');
          if(G.some(k=>gi(k)==='pattyburnt')&&go(near(G.filter(k=>gi(k)==='pattyburnt'))))continue;
          if(bi&&S.PREP[bi.k]&&go(near([brd]),S.BAL.chop+.05))continue;
          if(bi&&!S.PREP[bi.k]&&go(near([brd])))continue;
          const pr=all('plates')[0];if(s.tiles[pr].n<2&&s.tiles[all('sink')[0]].n>0&&go(near(all('sink')),S.BAL.wash+.05))continue;
          if(wait.length>Object.values(s.players).filter(q=>q.hold?.k==='plate').length&&s.tiles[pr].n>0&&go(near([pr])))continue;
          if(near(G.filter(k=>!gi(k)))&&s.cust.length&&go(near(all('pattyraw'))))continue;
          const v=s.menu.filter(m=>m==='lettuce_c'||m==='tomato_c').find(m=>has(m).length<2);if(v&&!bi&&go(near(all(v.slice(0,-2)))))continue;continue}
        if(h.k==='pattyraw'){go(near(G.filter(k=>!gi(k))));continue}
        if(h.k==='lettuce'||h.k==='tomato'){if(!bi)go(near([brd]));continue}
        if(h.k==='lettuce_c'||h.k==='tomato_c'){go(near(cnt.filter(k=>!s.tiles[k].i)));continue}
        if(h.k==='plate'){const c=wait.find(c=>h.c.every(x=>c.o.includes(x)));if(!c){if(h.c.length&&wait.length)go(near(all('bin')));continue}
          const n=c.o.filter(x=>!h.c.includes(x));for(const x of n){let k;if(x==='bun')k=near(all('bun'));else if(x==='cheese_c')k=near(all('cheese'));else if(x==='patty')k=near(pat);else k=near([...has(x),...(bi?.k===x?[brd]:[])]);if(k&&go(k))break}
          continue}
        go(near(all('bin')))}
    }
    S.step(s,1/30)}
  if(guard>=30000)throw Error('stuck');return s}
for(const shop of['bung'])for(const np of[2,1])for(const[day,cards]of[[1,[]],[2,[shop==='bung'?'custard':'cheese']],[3,shop==='bung'?['custard','oden']:['cheese','tomato']],[5,shop==='bung'?['custard','oden','fire','shoes']:['cheese','tomato','fire','shoes']],[7,shop==='bung'?['custard','oden','fire','shoes','rumor']:['cheese','tomato','fire','shoes','rumor']]]){
  let rows=[.35,.8].map(lag=>{let ok=0,rev=0,lost=0,sv=0,tg=0;const N=30;for(let i=0;i<N;i++){const s=run(shop,day,np,cards,1000+i*77,lag);ok+=s.ok;rev+=s.rev;lost+=s.lost;sv+=s.served;tg=s.tg}return`lag${lag}: win ${Math.round(ok/N*100)}% served ${(sv/N).toFixed(1)} lost ${(lost/N).toFixed(1)} rev ${Math.round(rev/N)}/${tg}`});
  console.log(shop,np+'p','day'+day,rows.join(' | '))}
