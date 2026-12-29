import * as S from '../src/sim.js';let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'맞음':'틀림',n,x)};
const mk=()=>{const s=S.newGame('bung',null);S.addPlayer(s,'h');return s};
{const s=mk();S.decoSet(s,{t:['  ','왼쪽글씨가너무너무길어요정말','<b>x</b>']});ok('글씨 다듬기',s.dz.t[0]==='붕어빵'&&[...s.dz.t[1]].length===10&&[...s.dz.t[2]].length<=10,s.dz.t.join('|'))}
{const s=mk();s.money=1000;S.decoSet(s,{c:'aw',i:1});ok('돈 모자라면 안 사짐',s.dz.aw===0&&s.money===1000&&!S.decoN(s));s.money=50000;S.decoSet(s,{c:'aw',i:1});S.decoSet(s,{c:'pr',i:3});const m=s.money;S.decoSet(s,{c:'aw',i:0});S.decoSet(s,{c:'aw',i:1});S.decoSet(s,{c:'pr',i:3});ok('한 번 사면 다시 안 냄',m===41000&&s.money===m&&s.dz.aw===1&&!s.dz.pr.length&&S.decoN(s)===2)}
{const s=mk(),a=S.dayCfg(s).pat;s.money=99999;S.decoSet(s,{c:'ht',i:0});S.decoSet(s,{c:'ht',i:1});ok('난로 참을성',Math.abs(S.dayCfg(s).pat/a-1.4)<.001&&S.decoN(s)===0&&s.money===71999);const t=S.newGame('bung',S.saveOf(s));ok('저장',Math.abs(S.heatN(t)-.4)<.001&&t.own.ht1===1)}
{const v=S.saveOf(mk());delete v.dz;delete v.own;const t=S.newGame('bung',v);t.money=9e4;S.decoSet(t,{c:'ht',i:0});ok('옛 저장도 열림',t.dz.t[0]==='붕어빵'&&S.heatN(t)===.15)}
{const s=mk();S.setReady(s,'h');S.decoSet(s,{sg:2});ok('장사 중엔 안 바뀜',!s.dz.sg)}
{const s=mk();s.money=9e6;S.step(s,.03);const a=s.mst;S.expand(s);S.expand(s);S.expand(s);s.tiles['5,5']={t:'packer',i:null,p:0};s.tiles['7,5']={t:'robo'};s.rec.tot=299;S.step(s,.03);const b=s.mst;S.decoSet(s,{sg:6});const lock=s.dz.sg;s.rec.tot=300;S.step(s,.03);const t=S.newGame('bung',S.saveOf(s));ok('명인',!a&&!b&&lock===0&&s.mst===1&&s.dz.sg===6&&t.mst===1&&t.rec.tot===300)}
{const s=mk();for(let d=0;d<2;d++){S.setReady(s,'h');s.served=7;s.time=999;s.cust=[];S.step(s,.03);S.nextDay(s);S.pickCard(s,null)}ok('누적 손님',s.rec.tot===14,s.rec.tot)}
process.exit(bad?1:0);
