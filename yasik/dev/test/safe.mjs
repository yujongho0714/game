import * as S from '../src/sim.js';import * as V from '../src/vault.js';import{build}from'esbuild';let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'맞음':'틀림',n,x)};
globalThis.document={querySelector:()=>null};globalThis.addEventListener=()=>{};
await build({entryPoints:['src/safe.js'],bundle:true,format:'esm',outfile:'/tmp/safe_t.mjs',logLevel:'error'});const{makeSafe}=await import('/tmp/safe_t.mjs?'+Date.now());
const DB={};let fail=0,ackFail=0;class Net{async vtx(no,f){if(fail)throw Error('off');const r=f(DB[no]?JSON.parse(JSON.stringify(DB[no])):null);if(ackFail&&r.v&&DB[no]&&DB[no].out&&!Object.keys(r.v.out||{}).length)throw Error('ack');DB[no]=r.v;return r}}
DB['111111']=V.vNew(null,'H',1).v;ok('같은 번호 못 만듦',V.vNew(DB['111111'],'X',1).e==='used');
const mk=(code,sv)=>{const s=S.newGame('bung',sv||null);S.addPlayer(s,'h');S.addPlayer(s,'g');const o={s,sv:null};o.safe=makeSafe({net:()=>Object.assign(new Net,{code}),st:()=>s,id:()=>'h',S,Net,W:()=>({}),LS:{g:(k,d)=>d,s(){}},me:{},save:()=>{o.sv=JSON.parse(JSON.stringify(S.saveOf(s)))},pub(){}});return o};
const A=mk('1000'),B=mk('2000');A.s.money=50000;const tot=()=>A.s.money+B.s.money+(DB['111111'].m||0);
const R=(o,q,w='h')=>o.safe.run({k:'safe',no:'111111',h:'H',...q},w),last=o=>o.s.ev.filter(e=>e.k==='safe').at(-1);
await R(A,{d:'in',m:30000},'g');ok('돈 넣기(손님 쪽에서도)',A.s.money===20000&&DB['111111'].m===30000);
await R(B,{d:'out',m:1e12});ok('다른 가게에서 전부 꺼내기',B.s.money===30000&&DB['111111'].m===0&&!Object.keys(DB['111111'].out||{}).length);
await R(A,{d:'in',m:5000,h:'틀림'});ok('비밀번호 틀리면 돈 그대로',A.s.money===20000&&!Object.keys(A.s.vp).length&&last(A).e==='pin');
await R(A,{d:'in',m:-5});await R(A,{d:'in',m:'x'});await R(B,{d:'out',m:-9});ok('이상한 금액',tot()===50000);
const T=(o,t)=>Object.values(o.s.tiles).filter(a=>a.t===t).length;
S.buy(A.s,'warmer','h');A.s.players.h.lift=null;A.s.tiles['5,5']={t:'warmer',c:[],i:null,p:0,n:0};A.s.tiles['3,4'].fx=1;
await R(A,{d:'in',t:'warmer'});await R(A,{d:'in',t:'mold+'});ok('기구 넣기',T(A,'warmer')===0&&T(A,'mold')===1&&Object.keys(DB['111111'].it).length===2,JSON.stringify(DB['111111'].it));
await R(A,{d:'in',t:'mold'});ok('마지막 틀은 남김',T(A,'mold')===1&&last(A).e==='keep');await R(A,{d:'in',t:'bag'});await R(A,{d:'in',t:'counter'});ok('기본 기구는 못 넣음',Object.keys(DB['111111'].it).length===2);
const[i1,i2]=Object.keys(DB['111111'].it);await Promise.all([R(B,{d:'out',i:i2},'g'),R(B,{d:'out',i:i2})]);await R(B,{d:'x'}).catch(()=>{});ok('꺼내면 손에 듦, 두 번 눌러도 하나',B.s.players.g.lift?.t==='mold'&&B.s.players.g.lift.fx===1&&!B.s.players.h.lift);
await R(A,{d:'out',i:i2});ok('이미 꺼낸 기구',last(A).e==='gone');
// 넣다가 끊김 → 다시 열면 이어서
let t0=tot();const m0=DB['111111'].m;fail=1;await R(A,{d:'in',m:7000}).catch(()=>{});ok('끊기면 장부에 남음',Object.keys(A.sv.vp).length===1&&A.sv.money===t0-B.s.money-m0-7000);fail=0;
const A2=mk('1000',A.sv);await A2.safe.recover();ok('다시 열면 들어감',DB['111111'].m===m0+7000&&!Object.keys(A2.s.vp).length);await A2.safe.recover();ok('두 번 안 들어감',DB['111111'].m===m0+7000);
// 꺼낸 직후 꺼짐(가게 저장 전)
DB['111111']=V.vTake(DB['111111'],'H','zz','1000',{m:4000}).v;const mm=A2.s.money;await A2.safe.recover();ok('꺼내다 꺼져도 받음',A2.s.money===mm+4000&&!DB['111111'].out?.zz);
DB['111111'].out={zz:{to:'1000',m:4000}};await A2.safe.recover();ok('같은 거래 두 번 안 받음',A2.s.money===mm+4000);
S.setReady(A2.s,'h');S.setReady(A2.s,'g');const o=A2.s.money;await R(A2,{d:'in',m:1000});ok('장사 중엔 안 열림',A2.s.money===o);
process.exit(bad?1:0);
