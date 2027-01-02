// 진짜 net.js + 진짜 firebase 묶음을 내 컴퓨터 안의 시험 서버(firebase-server)에 붙여 봄. 진짜 서버에는 안 감
// 쓰는 법: FBS=<firebase-server 가 깔린 폴더> node try_fb.mjs
import {createRequire} from 'module';import {execSync} from 'child_process';import fs from 'fs';
const req=createRequire(process.env.FBS+'/x.js'),FS=req('firebase-server'),R='/home/claude/foodstreet/',ok=(n,c,x='')=>{console.log(c?'맞음':'틀림',n,x);if(!c)process.exitCode=1},zz=ms=>new Promise(r=>setTimeout(r,ms));
const B='/tmp/fbt';fs.rmSync(B,{recursive:true,force:true});fs.cpSync(R+'src',R+'.fbt',{recursive:true});const cfg=JSON.parse(fs.readFileSync(R+'src/fb.json'));cfg.databaseURL='http://localhost:5577?ns=test';fs.writeFileSync(R+'.fbt/fb.json',JSON.stringify(cfg));fs.writeFileSync(R+'.fbt/e.js',"export{Net}from'./net.js';export*from'./room_save.js'");
execSync(`npx esbuild .fbt/e.js --bundle --format=esm --platform=node --outfile=${B}/a.mjs --log-level=warning --banner:js="import{createRequire as __cr}from'module';const require=__cr(import.meta.url);"`,{cwd:R,stdio:'inherit'});fs.rmSync(R+'.fbt',{recursive:true});
if(!/localhost:5577/.test(fs.readFileSync(B+'/a.mjs','utf8')))throw Error('시험 서버 주소가 아님');
const srv=new FS(5577,'localhost',null);srv.clock=Date.now()+3600e3; // 폰 시계가 1시간 느린 셈
// 기기 하나 = 묶음 하나 + 폰 저장 하나
let N=0;const dev=async()=>{const i=++N;fs.copyFileSync(B+'/a.mjs',B+`/d${i}.mjs`);const m=await import(B+`/d${i}.mjs`),box={};const LS={g:(k,d)=>k in box?JSON.parse(box[k]):d,s:(k,v)=>{box[k]=JSON.stringify(v)}};globalThis.localStorage={setItem(){},getItem:()=>null};const o={m,box,LS,lost:0,msg:[]};o.KP=m.makeSave({LS,raw:k=>box[k]??null,toast:t=>o.msg.push(t),lost:()=>o.lost++});
  o.in=async(w=0)=>{o.net=new m.Net(w);o.role=await o.net.enter('248135');const r=await o.KP.open(o.net);o.net.flush=()=>o.KP.flush(o.net);o.a=r.a||{money:0,open:['bung'],shops:{}};return r};return o};
const val=async p=>srv.getValue(srv.baseRef.child('yasik/shops/248135/'+p)),sv=async()=>JSON.parse(await val('save'));
const OLD={money:777000,open:['bung','tang'],shops:{bung:{day:9}},sn:50,sat:1};
srv.baseRef.child('yasik/shops/248135').set({made:1,save:JSON.stringify(OLD)});
const A=await dev();let r=await A.in();ok('옛 저장을 그대로 읽음',r.a.money===777000&&r.a.shops.bung.day===9&&A.role==='host');
ok('시각은 서버 시각',Math.abs(A.net.now()-srv.clock)<3000,A.net.now()-Date.now());
A.a.money=778000;A.KP.put(A.net,A.a);await zz(300);let s=await sv();ok('거래로 저장, 수정번호 1',s.money===778000&&s.rv===1&&s.sn===51);ok('저장 시각도 서버 시각',Math.abs(s.sat-srv.clock)<3000);
for(let i=0;i<30;i++){A.a.money+=100;A.KP.put(A.net,A.a)}await zz(600);s=await sv();ok('연달아 30번 저장해도 마지막 값',s.money===781000,[s.money,s.rv]);ok('몰아서 적게 보냄',s.rv<8,s.rv);
// 옛 기기가 잠든 사이 다른 기기가 이어서 함
const C=await dev();srv.baseRef.child('yasik/shops/248135/host').remove();await C.in();ok('둘째 기기가 최신을 읽음',C.a.money===781000,C.role);C.a.money=900000;C.a.shops.bung.day=12;C.KP.put(C.net,C.a);await zz(300);
A.a.money=100;A.a.sn=500;A.KP.put(A.net,A.a);await zz(400);s=await sv();ok('옛 기기 저장(번호 더 큼)이 새 저장을 못 덮음',s.money===900000&&s.shops.bung.day===12,s.money);ok('옛 기기는 밀려남 알림',A.lost===1);
// 동시에 저장
const D=await dev(),E=await dev();await D.in();await E.in();D.a.money=1;E.a.money=2;D.KP.put(D.net,D.a);E.KP.put(E.net,E.a);await zz(600);s=await sv();ok('동시 저장은 한쪽만 이김',D.lost+E.lost===1&&s.money===(D.lost?2:1),[D.lost,E.lost,s.money]);
// 백업
const bk=Object.values(await val('bak')||{});ok('백업 칸은 3개까지, 모두 읽힘',bk.length>=1&&bk.length<=3&&bk.every(x=>JSON.parse(x).shops.bung),bk.length);
// 깨진 저장
srv.baseRef.child('yasik/shops/248135/save').set('{"money":12');const G=await dev();r=await G.in();ok('서버 저장이 깨지면 백업으로',r.a&&r.a.shops.bung.day>=9&&r.back===1,r.a&&r.a.money);
await zz(400);srv.baseRef.child('yasik/shops/248135/bak').remove();const H=await dev();let bad=0;try{await H.in()}catch(e){bad=e instanceof H.m.BadSave}ok('백업도 없으면 새 게임 대신 멈춤',bad===true);ok('깨진 저장도 안 지움',await val('save')==='{"money":12');
// 쓰기 막힘(규칙 거절)
srv.setRules({rules:{'.read':true,yasik:{shops:{$c:{'.write':false}}}}});G.a.money=5;G.KP.put(G.net,G.a);await zz(400);ok('쓰기가 막혀도 폰에는 남고 알림 한 번',JSON.parse(G.box.bak_248135).money===5&&G.msg.length===1&&!G.lost,G.msg);srv.setRules({rules:{'.read':true,'.write':true}});await zz(5600);ok('풀리면 저절로 다시 저장',(await sv()).money===5);
await G.net.leave();await zz(200);const g=[await val('host'),await val('guest')];ok('나가면 내 자리 비움',!g.some(v=>v&&v.id===G.net.id),g.map(v=>v&&v.id));process.exit();
