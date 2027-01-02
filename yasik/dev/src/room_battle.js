// 요리대결: 준비 시간에 상대 요리사와 맛대결. 단계마다 알맞은 때 한 번 누르면 나머지는 저절로 움직임
// 숫자, 사람, 대사는 맨 위 표에만. 저장은 가게마다 s.bt 하나(없으면 지금까지와 똑같음)
import * as T from 'three';
import * as M from './models.js';
import {TWO,target,priceIt} from './sim.js';
import {SIG,STAR,starN,leftTo,nameOf} from './room_star.js';
import {MENU} from './shops.js';
import {cookSync,cookAnim,onBoard,onTable,hasCook} from './cook.js';
const {Mk,GLOW,VM}=M,PI=Math.PI;
export const BT={
  lim:2,            // 가게마다 하루에 몇 번
  sweep:3.6,        // 표시가 끝까지 가는 초(클수록 느림)
  act:1.35,         // 누른 뒤 저절로 움직이는 초
  gap:.35,          // 단계 사이 쉬는 초
  end:1.1,          // 한 접시를 마치고 보여 주는 초
  many:8,           // 한 판에 적어도 이만큼 누르게 같은 음식을 여러 접시 만듦
  cnt:.85,          // 3, 2, 1 한 숫자에 걸리는 초
  gold:.075,        // 딱 맞는 칸 반쪽 너비
  low:.55,          // 아주 이르거나 늦어도 받는 맛(0~1)
  fall:1.6,         // 벗어난 만큼 덜 맛있어지는 정도
  win:[.15,.03],    // 이긴 상금: 하루 목표의 15% + 상대마다 3%
  join:.05,         // 참가 상금: 하루 목표의 5%
  min:[2000,500],   // 가장 적은 상금: 이김, 참가
  fame:[1,1,1,1,2], // 상대마다 오르는 명성
  rib:8,ribMax:3,   // 명성 여덟 칸이면 골목 리본 하나, 리본은 세 개까지
  up:2,upMax:6,     // 이긴 상대는 다음에 만나면 더 잘함
};
// 상대 요리사. sk 기본 솜씨(100점에서), b 맛·모양·정성 중 잘하는 것
export const RIV=[
  {n:'콩떡 할머니',t:'느긋한 손맛',sk:64,b:[0,-5,6],look:{skin:1,hair:'perm',hc:9,out:'hanbok',oc:13,ap:8,hat:'none',tc:0,face:'sleepy',ec:0,mo:'base',lc:1,mk:'blush',ex:'glass'},hi:'천천히 해도 맛은 그대로야',on:['서두르지 말고','옳지, 잘 익는다'],win:'아이고, 내가 이겼네. 또 놀러 와',lose:'손맛이 참 곱네. 내가 배웠어'},
  {n:'뚝딱 삼촌',t:'성격 급한 불 앞의 사나이',sk:72,b:[4,-6,0],look:{skin:3,hair:'spiky',hc:0,out:'overall',oc:0,ap:-1,hat:'none',tc:0,face:'proud',ec:1,mo:'grin',lc:0,mk:'band',ex:'none'},hi:'불은 세게, 손은 빠르게! 간다!',on:['뚝딱 뚝딱!','어, 벌써 됐나?'],win:'하하! 이 맛이지!',lose:'한 수 배웠다! 다음엔 천천히 볼까'},
  {n:'새침 하린',t:'접시 그림의 달인',sk:80,b:[-3,7,-1],look:{skin:0,hair:'wave',hc:7,out:'trench',oc:13,ap:-1,hat:'beret',tc:7,face:'cat',ec:5,mo:'smirk',lc:1,mk:'mole',ex:'none'},hi:'예쁘지 않으면 음식이 아니야',on:['여기 점 하나','음, 완벽해'],win:'봤지? 눈으로 먼저 먹는 거야',lose:'흥, 오늘은 네 접시가 더 예뻐'},
  {n:'먹보 강바위',t:'다섯 그릇 먹고 오는 사람',sk:87,b:[6,-3,2],look:{skin:2,hair:'short',hc:1,out:'dobok',oc:8,ap:-1,hat:'band',tc:0,face:'puppy',ec:0,mo:'fang',lc:0,mk:'blush',ex:'none'},hi:'만들다가 먹으면 안 되지? 참아 볼게',on:['꼬르륵','한 입만... 안 돼'],win:'이겼다! 이제 먹어도 되지?',lose:'네 음식 먹어 봤는데, 졌어. 더 줘'},
  {n:'달빛 명인',t:'골목의 전설',sk:92,b:[2,2,3],look:{skin:1,hair:'bun',hc:9,out:'hanbok',oc:9,ap:-1,hat:'none',tc:0,face:'moon',ec:4,mo:'flat',lc:0,mk:'none',ex:'must'},hi:'불 소리를 들어 보게. 때가 오면 알지',on:['지금이로군','조용히, 맛이 온다'],win:'좋은 대결이었네. 또 오게',lose:'이 골목에 새 명인이 났구먼'},
];
export const JUD=[
  {k:'맛',n:'냠냠 이장님',look:{skin:2,hair:'dandy',hc:14,out:'suit',oc:0,ap:-1,hat:'straw',tc:0,face:'smile',ec:0,mo:'grin',lc:0,mk:'blush',ex:'must'}},
  {k:'모양',n:'찰칵 기자',look:{skin:0,hair:'bob',hc:5,out:'stripe',oc:5,ap:-1,hat:'none',tc:2,face:'star',ec:4,mo:'omega',lc:1,mk:'freck',ex:'scarf'}},
  {k:'정성',n:'꼼꼼 꼬마',look:{skin:1,hair:'twin',hc:1,out:'dino',oc:3,ap:-1,hat:'rabbit',tc:8,face:'round',ec:1,mo:'o',lc:1,mk:'none',ex:'none'}},
];
// 가게마다 대표 음식
export {SIG};
// 붕어빵 단계: [틀 모습(기다릴 때), 글자, 움직임, 누른 뒤 틀 모습, 불에 익는 중인가]
const FISH=[['empty','반죽 붓기','pour','batter',0],['batter','팥 넣기','plop','fill',0],['fill','반죽 덮기','pour','a',0],['a','뒤집기','flip','b',1],['b','꺼내기','out','done',1]];
// ── 규칙(화면 없음)
const plates=O=>{const n=Math.ceil(BT.many/O.length);return Array.from({length:n},(_,r)=>O.map((q,i)=>({...q,r,rn:n,end:i===O.length-1}))).flat()};
export const stepsOf=k=>{if(k==='fish')return plates(FISH.map(f=>({q:f[0],t:f[1],mo:f[2],to:f[3],n:1,ht:f[4]})));const R=TWO[k],O=[];let h='';for(const q of R.L){const a=R.st[q];if(!a){if('abc'.includes(q))h=q;continue}O.push({q,t:a[0],mo:a[1],n:a[2]||1,ht:h});h=''}if(h)O.push({q:'d',t:'꺼내기',mo:'out',n:1,ht:h});return plates(O)};
export const zoneOf=(i,sd=0)=>.60+((i*37+sd*13)%5)*.035; // 딱 맞는 자리(단계마다 조금씩 다름)
export const grade=(u,z)=>{const d=Math.abs(u-z);return d<=BT.gold?1:Math.max(BT.low,1-(d-BT.gold)*BT.fall)};
export const dish=s=>SIG[s.shop]||'fish';
export const btOf=s=>{const b=s.bt||{};return{d:b.d||0,n:b.d===s.day?b.n||0:0,w:b.w||[],f:b.f||0}};
export const leftOf=s=>Math.max(0,BT.lim-btOf(s).n);
export const openTo=s=>{const w=btOf(s).w;let i=0;while(i<RIV.length-1&&w[i])i++;return i}; // 여기까지 도전할 수 있음
const rnd=v=>{let a=v>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const clampQ=q=>Math.max(BT.low,Math.min(1,+q||BT.low)),avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
// 맛: 불 앞에서 누른 단계, 모양: 나머지 단계, 정성: 모두의 평균에 딱 맞은 단계가 많을수록 조금 더
export function myScore(k,Q){const L=stepsOf(k),q=L.map((_,i)=>clampQ(Q[i])),h=q.filter((_,i)=>L[i].ht),o=q.filter((_,i)=>!L[i].ht),all=avg(q),g=q.filter(x=>x===1).length/q.length;return[h.length?avg(h):all,o.length?avg(o):all,all*.9+g*.1].map(x=>Math.round(x*100))}
export function rivScore(s,i){const b=btOf(s),r=RIV[i],z=rnd(s.day*733+b.n*97+i*31+s.shop.length*7+s.shop.charCodeAt(0)),sk=r.sk+Math.min(BT.upMax,(b.w[i]||0)*BT.up);return r.b.map(x=>Math.max(40,Math.min(98,Math.round(sk+x+(z()-.5)*8))))}
const sum=a=>a.reduce((x,y)=>x+y,0);
// 결과만 셈. 비기면 우리가 이김
export function judge(s,i,Q){const me=myScore(dish(s),Q),ri=rivScore(s,i),ok=sum(me)>=sum(ri),t=target(s),r=v=>Math.round(v/100)*100,rib=s.rib||0,b=btOf(s);let f=b.f,up=0;const ad=ok?BT.fame[i]:0;f+=ad;if(rib<BT.ribMax&&f>=BT.rib){f-=BT.rib;up=1}
  return{me,ri,ok,won:ok?Math.max(BT.min[0],r(t*(BT.win[0]+BT.win[1]*i))):Math.max(BT.min[1],r(t*BT.join)),ad,f,f0:b.f,up,rib:rib+up}}
// 가게 주인 폰에서 한 번만 셈. 끝까지 한 대결만 횟수에 들어감
export function battleCmd(s,o){const i=o.r|0;if(s.phase!=='prep'||leftOf(s)<=0||i<0||i>openTo(s)||!Array.isArray(o.q)||o.q.length!==stepsOf(dish(s)).length)return null;const z=judge(s,i,o.q),b=btOf(s),w=[...b.w];while(w.length<RIV.length)w.push(0);if(z.ok)w[i]++;s.money+=z.won;if(z.up)s.rib=z.rib;const s0=starN(s),f=dish(s),it=f==='fish'?'fish:bean':f,p0=priceIt(s,it);s.bt={d:s.day,n:b.n+1,w,f:z.f,k:z.ok?z.me.indexOf(Math.max(...z.me)):(s.bt||{}).k|0};if(starN(s)>s0)z.st={n:starN(s),p0,p1:priceIt(s,it),t:nameOf(s,it,f==='fish'?'붕어빵':MENU[f].n)};return z}

// ── 화면
const stars=n=>`<span class="s3">${[0,1,2].map(i=>`<svg viewBox="0 0 24 24" class="${i<n?'on':''}"><path d="M12 2l3 6.6 7.2.8-5.4 4.8 1.5 7.1L12 17.7l-6.3 3.6 1.5-7.1L1.8 9.4 9 8.600z"/></svg>`).join('')}</span>`;
const CSS=`
.s3 svg{width:20px;height:20px;vertical-align:-4px;margin-right:2px;fill:#d9c9a8;stroke:#a98f63;stroke-width:1.5;stroke-linejoin:round}.s3 svg.on{fill:#ffc22e;stroke:#c77a00}.rb.sr .s3 svg{width:30px;height:30px}.rb.sr .s3 svg.on{fill:#ff6a2b;stroke:#8a2a08}.rb.sr .s3 svg{fill:#fff3cf}
@media (orientation:landscape) and (max-height:480px){.btr .qq{display:none}.btr .ln3{margin:0!important;padding:1px 0!important}.btr .rb.sr{padding:3px 10px 5px}.btr .rb.sr br:first-of-type{display:none}.btr .rb.sr .s3 svg{width:20px;height:20px}}
body.btl>*:not(#cv):not(#ui):not(#toast){visibility:hidden!important}
.btv{position:fixed;inset:0;pointer-events:none;font-family:Jua;color:#fff6e2;user-select:none;-webkit-user-select:none}
.btv .bt_vs{position:absolute;left:0;right:0;top:calc(max(8px,env(safe-area-inset-top)));display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:center;padding:0 max(10px,env(safe-area-inset-right)) 0 max(10px,env(safe-area-inset-left))}
.btv .bt_sd{background:#20140fe0;border-radius:12px;padding:5px 11px 8px;min-width:0;box-shadow:0 4px 0 #0007;border-bottom:4px solid #ff8a3c}.btv .bt_sd.r{border-color:#5aa9ff;text-align:right}.btv .bt_sd b{display:block;font:400 clamp(16px,2vw,26px) 'Bagel Fat One',Jua;white-space:nowrap}
.btv .bt_dt{display:flex;gap:3px;margin-top:4px}.btv .r .bt_dt{justify-content:flex-end}.btv .bt_dt i{flex:0 1 clamp(13px,1.5vw,20px);aspect-ratio:1;border-radius:50%;background:#5a4a42;box-shadow:inset 0 0 0 2px #0005}.btv .bt_dt .g{background:#ffd02e}.btv .bt_dt .o{background:#7ccf6b}.btv .bt_dt .l{background:#d9a27a}
.btv .bt_vv{font:400 clamp(20px,2.6vw,36px) 'Bagel Fat One',Jua;color:#ffd76a;text-shadow:0 3px 0 #20140f}
.btv .bt_line{position:absolute;background:#ffd02e;box-shadow:0 0 0 3px #20140f}
.btv .bt_ctl{position:absolute;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:8px}
.btv .bt_say{font:400 clamp(21px,2.5vw,36px) 'Bagel Fat One',Jua;background:#20140fe0;border-radius:13px;padding:5px 18px 9px;white-space:nowrap}.btv .bt_say small{font:400 .62em Jua;color:#ffd76a;margin-right:8px}
.btv .bt_gz{position:relative;width:min(92%,560px);height:clamp(30px,4.6vw,46px);border-radius:13px;background:linear-gradient(90deg,#f3dcae,#f0b04c 55%,#a34a1c);box-shadow:inset 0 0 0 3px #20140f,0 5px 0 #20140f;overflow:hidden}.btv .bt_gz.c{background:linear-gradient(90deg,#d9ecf0,#a8d4c8 55%,#5a9a98)}
.btv .bt_gz u{position:absolute;top:3px;bottom:3px;background:#ffe14d;box-shadow:0 0 0 3px #20140f,0 0 16px #ffe14d;border-radius:4px}.btv .bt_gz i{position:absolute;top:-2px;bottom:-2px;width:9px;margin-left:-4px;background:#fff;box-shadow:0 0 0 3px #e0301f;border-radius:5px}
.btv .bt_hit{pointer-events:auto;touch-action:none;cursor:pointer;position:relative;width:min(92%,560px);min-height:clamp(64px,10vh,104px);border-radius:20px;display:flex;align-items:center;justify-content:center;gap:12px;font:400 clamp(25px,3.1vw,42px) 'Bagel Fat One',Jua;background:#ef5a2c;box-shadow:inset 0 4px 0 #ff9a6c,inset 0 -8px 0 #b8371a,0 6px 0 #5a1a0a;color:#fff6e2}.btv .bt_hit.p2{background:#3b82d0;box-shadow:inset 0 4px 0 #86bcf5,inset 0 -8px 0 #235a9a,0 6px 0 #12315a}.btv .bt_hit.dn{transform:translateY(4px)}.btv .bt_hit.dim{filter:saturate(.35) brightness(.72)}.btv .bt_hit.now{animation:btnow .42s infinite alternate}@keyframes btnow{to{transform:scale(1.035);filter:brightness(1.16)}}
.btv .bt_hit .pg{width:1.05em;height:1.05em;background:#fff6e2;border-radius:50%;padding:4px;box-sizing:border-box}.btv .bt_hit em{font:400 .6em Jua;background:#0004;border-radius:8px;padding:3px 9px 5px}
.btv .bt_qt{pointer-events:auto;cursor:pointer;position:absolute;left:max(10px,env(safe-area-inset-left));top:calc(max(8px,env(safe-area-inset-top)) + clamp(66px,7.4vw,94px));background:#20140fd0;border-radius:11px;padding:8px 13px 10px;font-size:15px;min-height:40px;box-sizing:border-box}.btv .bt_qt.s{background:#a8321c}
.btv .bt_pop{position:absolute;transform:translate(-50%,-50%);font:400 clamp(26px,3.4vw,50px) 'Bagel Fat One',Jua;color:#fff3c9;text-shadow:0 3px 0 #20140f,0 0 5px #20140f,0 0 9px #20140f;white-space:nowrap;animation:btpop 1.15s cubic-bezier(.2,1.5,.4,1) both}.btv .bt_pop.g{color:#ffe14d;font-size:clamp(32px,4.2vw,62px)}@keyframes btpop{0%{opacity:0;scale:.5}22%{opacity:1;scale:1}75%{opacity:1;translate:0 -12px}100%{opacity:0;translate:0 -34px}}
.btv .bt_bub{position:absolute;transform:translate(-50%,-100%);background:#fffdf6;color:#20140f;border:2px solid #20140f;border-radius:13px;padding:5px 11px 7px;font-size:clamp(14px,1.5vw,20px);max-width:min(44vw,250px);width:max-content;word-break:keep-all;text-align:center;line-height:1.2}
.btv .bt_tot{position:absolute;left:50%;transform:translateX(-50%);bottom:max(16px,env(safe-area-inset-bottom));display:flex;gap:14px;align-items:center;background:#20140fe8;border-radius:18px;padding:8px 20px 12px;box-shadow:0 5px 0 #0008;white-space:nowrap}.btv .bt_tot span{font-size:clamp(15px,1.7vw,24px);text-align:center}.btv .bt_tot b{display:block;font:400 clamp(36px,5.2vw,76px)/1 'Bagel Fat One',Jua;color:#ff9a4c;min-width:2.1em}.btv .bt_tot .r b{color:#7cbcff}
.btv .bt_cn{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#15122a8c;gap:4px;text-align:center}.btv .bt_cn b{font:400 clamp(110px,16vw,230px)/1 'Bagel Fat One',Jua;color:#fff3c9;text-shadow:0 0 34px #ffae3b,0 7px 0 #0007}.btv .bt_cn b.zg{animation:btcn .7s cubic-bezier(.15,1.5,.4,1) both}@keyframes btcn{0%{transform:scale(1.9);opacity:0}40%{transform:scale(1);opacity:1}100%{transform:scale(.94);opacity:.85}}.btv .bt_cn small{font:400 clamp(21px,2.6vw,38px) 'Bagel Fat One',Jua;color:#ffd76a}.btv .bt_cn span{font-size:clamp(17px,1.9vw,27px);background:#0009;border-radius:11px;padding:6px 15px 8px;word-break:keep-all;max-width:88vw}
.btv .bt_big2{position:absolute;left:50%;top:63%;translate:-50% -50%;font:400 clamp(44px,7vw,104px) 'Bagel Fat One',Jua;color:#ffe14d;text-shadow:0 5px 0 #20140f,0 0 30px #ff9a3c;white-space:nowrap;animation:btcn .7s cubic-bezier(.15,1.5,.4,1) both}@media(orientation:portrait){.btv .bt_big2{font-size:min(11.5vw,90px);top:8%}}
#ui .btk{width:min(740px,95vw);font-family:Jua}.btk .rl{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}.btk .rl button{position:relative;background:#fffdf4;color:#20140f;border-radius:11px;padding:5px 4px 9px;display:grid;justify-items:center;gap:1px;font:400 14px Jua;line-height:1.15;box-shadow:0 5px 0 #c9ae83;word-break:keep-all;align-content:start}.btk .rl img{width:min(100%,92px);aspect-ratio:1;object-fit:contain}.btk .rl b{font:400 17px 'Bagel Fat One',Jua}.btk .rl .on{background:#ffd76a;box-shadow:0 5px 0 #b98a1c,0 0 0 3px #e0301f}.btk .rl .lk{filter:brightness(.62) saturate(.2)}.btk .rl .lk img{filter:brightness(0) opacity(.55)}.btk .rl em{font-style:normal;color:#c8301c;font-size:13.5px}
.btk .inf{margin-top:12px;display:flex;gap:12px;align-items:center;padding:10px 14px 12px!important;color:#3a2320;font-size:16px;line-height:1.35;word-break:keep-all}.btk .inf img{width:66px;height:58px;object-fit:contain;flex:none}.btk .inf b{font:400 19px 'Bagel Fat One',Jua}.btk .inf p{margin:0}.btk .row{margin-top:12px}
.btk .fm{display:flex;gap:4px;align-items:center;flex-wrap:wrap}.btk .fm i{flex:none;width:13px;height:13px;border-radius:50%;background:#e2cfa9;box-shadow:inset 0 0 0 2px #0002}.btk .fm i.on{background:#f08a1c}.btk .fm i.nw{animation:btfm .5s cubic-bezier(.2,1.8,.4,1) both;animation-delay:calc(1s + var(--d)*.3s)}@keyframes btfm{0%{scale:.1}}
.btr .paper{display:grid;gap:7px;color:#3a2320;font-size:18px}.btr .ln3{display:flex;justify-content:space-between;align-items:center;gap:10px}.btr .ln3 b{font:400 25px 'Bagel Fat One',Jua;color:#c8301c}.btr .ln3 .fm{justify-content:flex-end}.btr .qq{font-size:17px;text-align:center;border-bottom:2px dashed #d9c39b;padding-bottom:8px;word-break:keep-all}.btr .rb{background:#ffd02e;border-radius:9px;padding:6px 10px 8px;text-align:center}
@media(max-width:600px){.btk .rl{grid-template-columns:repeat(6,1fr)}.btk .rl button{grid-column:span 2}.btk .rl button:nth-child(4),.btk .rl button:nth-child(5){grid-column:span 3}.btk .rl img{width:72px}}
@media(max-height:470px){#ui .btk{padding:8px 12px!important}.btk h2{padding-bottom:5px!important;font-size:21px!important}.btk .rl img{width:60px}.btk .rl span{display:none}.btk .inf{margin-top:9px;padding:5px 12px 7px!important;font-size:15px}.btk .inf img{width:50px;height:42px}.btk .row{margin-top:9px}.btv .bt_hit{min-height:58px}.btv .bt_ctl{gap:6px}}
`;
const FX={pour:'#f6e3b0',sauce:'#d8331c',beer:'#f5b93b'};
export function makeBattle(c){const{el,ui,on:bind,AU,won,toast}=c;{const e=document.createElement('style');e.textContent=CSS;document.head.append(e)}
  let on=0,ph='',S=null,C=null,C2=null,box=null,tm=0,pt=0,us=null,rv=null,jd=[],conf=null,sel=0,res=null,tw=0,was=[1,1],key={},puffs=[],kn=null,jT=0,IC={},shot=null,bubT=0,stale=0;
  const W=()=>c.W(),st=()=>c.st(),$b=q=>box.querySelector(q);
  // ── 무대
  const cv=(w,h,f,e)=>{const q=e||document.createElement('canvas');if(!e){q.width=w;q.height=h}f(q.getContext('2d'),w,h);const t=new T.CanvasTexture(q);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
  function build(){S=new T.Scene;S.environment=W().S.environment;S.environmentIntensity=.42;S.background=new T.Color('#191634');C=new T.PerspectiveCamera(28,1,.3,60);C2=new T.PerspectiveCamera(28,1,.2,40);
    S.add(new T.HemisphereLight('#ffe9cc','#6a5058',1.3));const sun=new T.DirectionalLight('#ffe6c4',1.75);sun.position.set(2.5,8,6);sun.target.position.set(0,0,-1);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20});sun.shadow.normalBias=.03;sun.shadow.bias=-.0005;sun.shadow.radius=4;S.add(sun,sun.target);
    for(const[x,k]of[[-1.3,'#ffb060'],[1.3,'#8fb8ff']]){const p=new T.PointLight(k,7,6,1.6);p.position.set(x,2.5,.8);S.add(p)}
    const m=new Mk,g=new Mk;
    // 마룻바닥과 무대 단
    for(let i=0;i<34;i++){const z=-1.5+i*.3;let x=-4.6+(i%3)*.9-1.2;while(x<4.6){m.box((i+Math.round(x*2))%2?'#b9803f':'#a8703a',2.58,.08,.288,x+1.3,-.04,z,{r:.008,kd:1});x+=2.6}}
    m.box('#7a2f2a',9.4,.72,2.9,0,.32,-3.1,{r:.03,kd:0}).box('#f2c14e',9.4,.06,.07,0,.68,-1.66,{r:.02,kd:0});for(let i=0;i<23;i++)g.sph(i%2?'#ffe2a0':'#ffb86a',.045,-4.4+i*.4,.5,-1.63,{seg:10,seg2:8});
    // 막과 기둥
    for(let i=0;i<30;i++)m.cap(i%2?'#8e2a30':'#a8363a',.18,8.4,-4.5+i*.31,4.6,-4.25+(i%2)*.06,{kd:5});for(let i=0;i<12;i++)m.sph('#c8453f',.45,-4.4+i*.8,3.72,-4.0,{s:[1,.6,.4],seg:16,kd:5});m.box('#f2c14e',9.4,.10,.12,0,3.9,-3.9,{r:.02,kd:0});
    for(const o of[-1,1]){m.box('#5e3318',.2,3.5,.2,o*2.15,1.75,-1.75,{r:.03,kd:3}).box('#35305a',.5,.5,.06,o*2.15,1.1,-1.62,{r:.04,kd:0});for(let i=0;i<5;i++)g.sph('#ffd98a',.05,o*2.15,1.5+i*.4,-1.62,{seg:10,seg2:8})}
    // 등
    for(const o of[-1,1])for(let i=0;i<3;i++){const x=o*(1.5+i*.75),y=3.28-i*.14;m.cyl('#2b2023',.008,.008,.5,x,y+.42,-2.6,{seg:6});g.sph(i%2?'#ffcf6a':'#ff8a5a',.2,x,y,-2.6,{s:[1,.86,1],seg:20,seg2:14});m.cyl('#3a2320',.09,.09,.05,x,y+.17,-2.6).cyl('#3a2320',.09,.09,.05,x,y-.17,-2.6)}
    // 심사위원 탁자
    m.box('#fff6e2',3.7,.62,.62,0,1.0,-2.45,{r:.03,kd:5}).box('#d9493a',3.78,.07,.72,0,1.33,-2.45,{r:.02,kd:1});
    // 우리 쪽과 상대 쪽 깔개
    m.box('#e8743a',1.75,.016,1.9,-.98,.008,-.28,{r:.006,kd:5}).box('#3f7fc8',1.75,.016,1.9,.98,.008,-.28,{r:.006,kd:5});
    for(const x of[-.98,.98])m.box('#b9803f',1.5,.2,.62,x,.10,-.84,{r:.03,kd:1}).box('#8f5328',1.5,.05,.02,x,.16,-.525,{r:.005,kd:1});
    S.add(m.mesh(),g.mesh(GLOW));
    JUD.forEach((j,i)=>{const p=new T.Mesh(new T.PlaneGeometry(.80,.34),new T.MeshBasicMaterial({transparent:true,map:cv(320,136,(q,w,h)=>{q.fillStyle='#20140f';q.beginPath();q.roundRect(2,2,w-4,h-4,30);q.fill();q.fillStyle='#ffd02e';q.beginPath();q.roundRect(11,11,w-22,h-22,22);q.fill();q.font="76px 'Bagel Fat One',Jua";q.textAlign='center';q.textBaseline='middle';q.fillStyle='#20140f';q.fillText(j.k,w/2,h/2+4)})}));p.position.set((i-1)*1.18,2.93,-3.1);p.scale.setScalar(.78);S.add(p);tags.push(p)});
    const sg=new T.Mesh(new T.PlaneGeometry(2.3,.66),new T.MeshBasicMaterial({transparent:true,map:cv(920,264,(q,w,h)=>{q.fillStyle='#20140f';q.beginPath();q.roundRect(4,4,w-8,h-8,54);q.fill();q.fillStyle='#e0301f';q.beginPath();q.roundRect(18,18,w-36,h-36,42);q.fill();q.strokeStyle='#ffd76a';q.lineWidth=9;q.beginPath();q.roundRect(32,32,w-64,h-64,32);q.stroke();q.font="150px 'Bagel Fat One',Jua";q.textAlign='center';q.textBaseline='middle';q.fillStyle='#6d1f0d';q.fillText('요리대결',w/2,h/2+13);q.fillStyle='#fff3c9';q.fillText('요리대결',w/2,h/2+4)})}));sg.position.set(0,3.36,-3.62);S.add(sg);
    for(let i=0;i<26;i++){const p=new T.Sprite(new T.SpriteMaterial({map:W().pt,transparent:true,depthWrite:false,opacity:0}));p.visible=false;S.add(p);puffs.push({p,t:9,l:1,v:new T.Vector3})}
    conf=new T.InstancedMesh(new T.PlaneGeometry(.07,.11),new T.MeshBasicMaterial({side:T.DoubleSide}),90);conf.visible=false;conf.frustumCulled=false;const K=['#ffd02e','#ef5a2c','#5aa9ff','#7ccf6b','#ff8ab0','#fff6e2'];for(let i=0;i<90;i++)conf.setColorAt(i,new T.Color(K[i%6]));S.add(conf);
    // 심사위원 셋. 손에 점수판 두 개(왼쪽 우리, 오른쪽 상대)
    jd=JUD.map((j,i)=>{const x=(i-1)*1.18,ch=new M.Chef(j.look);ch.root.scale.setScalar(1.1);ch.root.position.set(x,.68,-3.0);S.add(ch.root);const pd=[0,1].map(o=>{const q=document.createElement('canvas');q.width=200;q.height=180;const t=new T.CanvasTexture(q);t.colorSpace=T.SRGBColorSpace;const G=new T.Group,f=new T.Mesh(new T.PlaneGeometry(.50,.45),new T.MeshBasicMaterial({map:t,transparent:true}));f.position.set(0,.34,.04);G.add(f,new Mk().cap('#8f5328',.022,.34,0,.06,0,{kd:3}).mesh());G.position.set(x+(o?.275:-.275),1.18,-3.12);S.add(G);return{G,q,t,v:-1,up:0}});return{j,ch,x,pd}});
    kn=new Mk().box('#dfe5ec',.03,.15,.34,0,.10,.06,{r:.006,kd:4}).box('#7a4a2a',.045,.06,.20,0,.12,-.20,{r:.02,kd:3}).mesh();kn.visible=false;S.add(kn)}
  function paint(p,v,o,k){if(p.v===v)return;p.v=v;const g=p.q.getContext('2d');g.clearRect(0,0,200,180);g.fillStyle='#20140f';g.beginPath();g.roundRect(2,2,196,176,30);g.fill();g.fillStyle=o?'#3b82d0':'#ef5a2c';g.beginPath();g.roundRect(9,9,182,162,24);g.fill();g.fillStyle='#fff6e2';g.beginPath();g.roundRect(17,56,166,107,17);g.fill();g.textAlign='center';g.textBaseline='middle';g.font="34px 'Bagel Fat One',Jua";g.fillText(o?'상대':'우리',100,35);g.fillStyle='#20140f';g.font="88px 'Bagel Fat One',Jua";g.fillText(v===-1?'':v,100,113);p.t.needsUpdate=true}
  const puff=(x,y,z,o={})=>{const q=puffs.find(q=>q.t>=q.l);if(!q)return;q.t=0;q.l=o.l||1;q.o=o.op||.5;q.s=o.sz||.22;q.p.material.color.set(o.c||'#ffffff');q.p.position.set(x+(Math.random()-.5)*(o.w||.3),y,z+(Math.random()-.5)*(o.w||.3));q.v.set((Math.random()-.5)*.3,o.v||.5,0);q.p.visible=true};
  // ── 요리 자리 하나
  const SC=1.08;
  function side(x,looks,riv){const k=dish(st()),G=M.stationMesh(k==='fish'?'mold':k),u=G.userData;G.position.set(x,0,.06);S.add(G);const ch=looks.map((l,i)=>{const q=new M.Chef(l);q.root.scale.setScalar(SC);q.root.position.set(x+(looks.length>1?(i?.36:-.36):0),.2,-.80);W().foot(q.root);S.add(q.root);return q});
    const kt=M.bl('kettle');kt.scale.setScalar(.8);kt.visible=false;S.add(kt);const sm=new T.MeshBasicMaterial({color:'#f6e3b0'}),stm=new T.Mesh(new T.CylinderGeometry(.020,.028,1,10),sm);stm.visible=false;S.add(stm);
    const dg=new Mk().cyl('#fbeabc',.34,.35,.035,0,0,0,{seg:36,kd:7}).tor('#f3dca6',.335,.028,0,.008,0,{rx:1.57,seg:36,kd:7}).mesh(),sb=[['#d8331c','#fff6e2'],['#fffaf0','#e8a08a']].map(q=>new Mk().cyl(q[0],.085,.085,.24,0,.16,0,{seg:22}).cyl(q[0],.03,.085,.06,0,.01,0,{seg:22}).cyl(q[1],.014,.03,.08,0,-.06,0,{seg:14}).cyl(q[1],.088,.088,.09,0,.16,0,{seg:22}).mesh());dg.visible=sb[0].visible=sb[1].visible=false;S.add(dg,...sb);const D={dg,sb,x,k,G,u,ch,riv,L:stepsOf(k),i:0,md:'aim',t:0,Q:[],kt,stm,sm,ky:'',ck:null,cur:0};if(k!=='fish')D.b=MENU[k].b;view(D);return D}
  function drop(D){if(!D)return;S.remove(D.G,D.dg,...D.sb,D.kt,D.stm,...D.ch.map(q=>q.root))}
  const inst=(D,q)=>{D.u.food.clear();if(q)D.u.food.add(q)};
  // 지금 단계와 얼마나 됐는지에 맞춰 음식 모습을 바꿈
  function view(D){const P=D.L[D.i],dn=D.md==='done'||D.md==='gap'&&P.end,ac=D.md==='act'||D.md==='gap',v=Math.min(1,D.t/BT.act);
    if(D.k==='fish'){const s=dn?'done':ac&&v>(P.q==='fill'?.86:.45)?P.to:P.q;if(D.ky!==s){D.ky=s;const f=M.moldFood(s==='b'?'flip2':s,'bean',2,2);inst(D,f)}D.ms=s;return}
    if(dn||(P.q==='d'&&ac)){if(D.ky!=='d'){D.ky='d';D.ck=null;inst(D,M.ownFood(D.k,'d',MENU[D.k].y,TWO[D.k].L))}return}
    const aim=!ac,sQ=aim&&P.ht?P.ht:P.q==='d'?P.ht:P.q,rp=ac?Math.min(P.n,Math.max(1,Math.ceil(v*P.n*1.12))):0,p=aim&&P.ht?Math.min(1,D.t/BT.sweep/zoneOf(D.i,D.riv?1:0)*.9):1,L=TWO[D.k].L;
    if(sQ==='e'&&!rp){if(D.ky!=='e'){D.ky='e';D.ck=null;inst(D,M.ownFood(D.k,'e',0,L))}return}
    if(!hasCook(D.k)){if(D.ky!==sQ){D.ky=sQ;inst(D,M.ownFood(D.k,sQ,0,L))}return}
    if(D.ky!=='ck'){D.ky='ck';D.ck=new T.Group;inst(D,D.ck)}
    // 누르는 단계가 끝나면 다음 단계 모습으로(반죽이 얇아지고, 말리고)
    const ob=onBoard(D.k,sQ,rp),tb=onTable(D.k,L,sQ,rp),A=M.AREA[ob?'board':D.b];D.by=tb?.60:A[2]+(D.b==='fry'?-.02:0);D.bz=tb?0:A[3];if(D.b==='oven')D.G.children[0].visible=!tb;cookSync(D.ck,D.k,L,sQ,p,rp,0)}
  const SND={pour:['pour',.6],sauce:['i_sauce',.8],plop:['el_pop',.5],put:['put',.9],fry:['tss',.9],fryc:['frydrop',.9],stick:['c_poke',.9],leek:['i_veg',.8],rice:['i_pow',.8],sprk:['i_salt',.8],press:['c_chop',.9],cut:['c_pcut',.9],pinch:['c_roll',.8],turn:['c_roll',.9],roll:['c_roll',.8],dough:['i_dough',.9],stir:['scrape',.6],brush:['c_cream',.7],peel:['c_oven',.9],ign:['ignite',.9],pack:['boxin',.9],toss:['toss',.9],flip:['flip',.9],out:['take',1],flp:['flip',.9],tos:['toss',.9],flm:['flame',.9],shk:['shake',.9],chp:['c_chop',.9],lat:['c_milk',.9],dip:['c_roll',.8]};
  const KS={pour:1,put:1,flip:1,take:1,fill:1,drop:1};
  const snd=(D,mo)=>{const a=SND[mo]||SND.put,v=a[1]*(D.riv?.25:1);KS[a[0]]?AU.k(a[0],v):AU.p(a[0],v)};
  function go(D,u){const P=D.L[D.i],z=zoneOf(D.i,D.riv?1:0),q=grade(u,z);D.Q.push(q);D.md='act';D.t=0;D.sn=0;D.q=q;D.hp=0;dots(D);if(!D.riv){const g=q===1;pop(g?'딱 좋아요':u<z?(q>.8?'조금 일러요':'일러도 괜찮아요'):(q>.8?'조금 늦었어요':'늦어도 괜찮아요'),g);AU.p(g?'el_spark1':'ding',g?.7:.35,g?1+D.i*.06:.8);if(g)for(let i=0;i<9;i++)puff(D.x,.85,.1,{c:'#ffe08a',sz:.16,op:1,w:.8,v:.9});buzz(g?.6:.25,g?120:50)}}
  const buzz=(a,ms)=>{const P=c.pads();for(const i of[0,1])if(P.has(i)&&(!i||tw))P.rumble(i,a,ms);if(!P.has(0))try{navigator.vibrate&&navigator.vibrate(ms>100?24:10)}catch(e){}};
  function step(D,dt){const P=D.L[D.i],who=D.ch.length>1?D.i%2:0;D.t+=dt;
    if(D.md==='aim'){if(D.riv){if(D.pl==null)D.pl=plan(D);if(D.t>=D.pl*BT.sweep)go(D,D.pl)}else if(D.t>=BT.sweep)go(D,2);
      if(P.ht&&Math.random()<dt*5)puff(D.x,.85,.06,{sz:.22,op:.28,v:.6})}
    else if(D.md==='act'){if(!D.sn){D.sn=1;snd(D,P.mo)}const n=Math.min(P.n,3),b=Math.floor(D.t/BT.act*n);if(n>1&&b>D.hp&&b<n){D.hp=b;snd(D,P.mo)}if(D.t>=BT.act){view(D);D.md='gap';D.t=BT.act}}
    else if(D.md==='gap'){if(D.t>=BT.act+(P.end&&D.i<D.L.length-1?BT.end:BT.gap)){D.i++;D.t=0;D.pl=null;if(D.i>=D.L.length){D.i=D.L.length-1;D.md='done';if(!D.riv)AU.p('ding',.9,1.2)}else D.md='aim'}}
    view(D);move(D,dt);const ac=D.md==='act';D.ch.forEach((q,i)=>{const mine=i===who;q.anim(dt,0,false,D.md==='done'?(D.riv?0:4):ac&&mine?(['stir','lat','dip','roll','flm'].includes(P.mo)?2:['pour','sauce','brush'].includes(P.mo)?3:1):mine?7:0);q.setMood(D.md==='done'||D.md==='gap'&&D.q===1?'happy':'')})}
  const plan=D=>{const z=zoneOf(D.i,1),e=(1-RIV[sel].sk/100)*.9;return Math.max(.2,Math.min(.97,z+(Math.random()<.5?-1:1)*(Math.random()*e)))};
  // 누른 뒤 저절로 움직이는 모습: 붓기, 뒤집기, 흔들기, 썰기
  function move(D,dt){const P=D.L[D.i],ac=D.md==='act',v=ac?Math.min(1,D.t/BT.act):0,mo=P.mo,sn=Math.sin(v*PI),ps=['pour','sauce','beer'].includes(mo)||D.k==='fish'&&mo==='plop',isP=ac&&ps&&mo!=='plop';
    if(D.k==='fish'){const u=D.u,s=D.ms,ck=s==='a'||s==='b',lid=ck&&!(ac&&mo!=='flip'&&v<.86);u.lid.rotation.x+=((lid?0:-1.75)-u.lid.rotation.x)*(1-Math.pow(.0008,dt));const o=Math.min(1,Math.max(0,-u.lid.rotation.x/1.75));u.lid.scale.z=1-o*.62;u.lid.scale.y=1-o*.3;u.fire.visible=true;const q=ac&&mo==='flip'?sn:0;u.lid.position.y=.53+q*.35;u.lid.rotation.z=q*.35;u.food.position.y=ac&&mo==='out'?sn*.3:D.md==='done'?.05:0;u.food.visible=u.lid.rotation.x<-.35||q>.2}
    else if(D.ck&&D.ky==='ck'){cookAnim(D.ck,dt,false,[.25,.62,.18]);const g=D.ck;g.position.set(0,D.by,D.bz);g.rotation.set(0,0,0);g.scale.set(1,1,1);if(ac){if(mo==='turn'&&/말기/.test(P.t)){g.scale.set(1,1+v*.9,1-v*.62);g.position.y+=sn*.06;g.position.z+=v*.06}else if(['flip','flp','tos','turn','shk','toss'].includes(mo)){const sk=mo==='shk'||mo==='toss';for(const e of g.children){if(/^(tb|pan|pot|pt$|pn|ir|bw)/.test(e.userData.k))continue;if(sk){e.position.y+=Math.abs(Math.sin(v*PI*3))*.14;e.rotation.z=Math.sin(v*PI*6)*.10}else{e.position.y+=sn*.30;if(mo==='turn')e.rotation.y=2*PI*v;else e.rotation.x=-2*PI*(v*v*(3-2*v))}}}else if(['flm','roll','dip','lat','stir','brush'].includes(mo)){g.rotation.y=mo==='flm'?0:Math.sin(v*PI*2)*.35;g.position.x=Math.sin(v*PI*4)*.05;if(mo==='flm'){g.position.y+=Math.abs(Math.sin(v*PI*2))*.12;g.rotation.x=-Math.sin(v*PI*2)*.22;if(Math.random()<dt*20)puff(D.x,.85,.1,{c:'#ff9a3c',sz:.28,op:.8,v:1.1,l:.5})}}else if(['press','pinch','dough'].includes(mo)){const b=Math.abs(Math.sin(v*PI*Math.min(3,P.n+1)))*.14;g.scale.set(1+b*.5,1-b,1+b*.5)}}}
    else if(D.ky==='d'){const o=D.u.food;o.position.y=D.md==='done'?0:sn*.2}
    if(!D.riv){kn.visible=ac&&(mo==='chp'||mo==='cut'||mo==='press'&&/썰|자르/.test(P.t));if(kn.visible)kn.position.set(D.x-.26+v*.52,.60+(D.b==='board'?0:.03)+Math.abs(Math.sin(v*PI*5))*.17,.08)}
    D.dg.visible=D.k==='pizza'&&(mo==='dough'?ac&&v>.15||D.md==='gap':mo==='tos');if(D.dg.visible){const k=mo==='dough'?.32+.25*Math.min(1,v):.57+(D.md==='gap'?1:v)*.43;D.dg.scale.set(k,mo==='dough'?2.6-v:1.6-.6*v,k);D.dg.position.set(D.x,.645+(mo==='tos'?sn*.42:0),.06);D.dg.rotation.set(mo==='tos'?Math.sin(v*PI*2)*.16:0,v*PI*6,0)}
    D.kt.visible=D.stm.visible=D.sb[0].visible=D.sb[1].visible=false;if(isP){const e=Math.min(1,v/.22)*Math.min(1,(1-v)/.18),a=v*PI*2;const bt=mo==='sauce'?D.sb[/크림/.test(P.t)?1:0]:null,ho=bt||D.kt;ho.visible=true;if(bt){bt.position.set(D.x+.02+Math.cos(a)*.1,.94+.16*(1-e),.08+Math.sin(a)*.08);bt.rotation.set(0,0,Math.sin(a*2)*.12)}const px=D.x+.34+Math.cos(a)*.05,pz=.08+Math.sin(a)*.05;D.kt.position.set(px,.92+.1*(1-e),pz);D.kt.rotation.set(0,PI,0);D.kt.rotation.z=-e*.75;const f=v>.18&&v<.86,sx=bt?.1:.05;D.stm.visible=f;if(f){D.sm.color.set(/육수/.test(P.t)?'#e8cf9a':/물/.test(P.t)?'#cfe6ee':/우유|크림/.test(P.t)?'#fffaf0':FX[mo]||FX.pour);D.stm.scale.y=bt?.22:.36;D.stm.position.set(D.x+.02+Math.cos(a)*sx,bt?.74:.76,bt?.08+Math.sin(a)*.08:pz);if(Math.random()<dt*10)puff(D.x,.66,pz,{sz:.12,op:.35,w:.2})}}
    if(ac&&D.k==='fish'&&mo==='plop'&&!D.pf&&v>.2){D.pf=1;for(let i=0;i<5;i++)puff(D.x,.66,.1,{c:'#7a3040',sz:.12,op:.9})}if(!ac)D.pf=0;
    if(ac&&['fry','fryc','flp','flip'].includes(mo)&&Math.random()<dt*14)puff(D.x,.78,.08,{sz:.26,op:.4,v:.9})}
  // ── 화면 글자
  const dots=D=>{const e=$b(D.riv?'.r .bt_dt':'.bt_sd .bt_dt');e&&[...e.children].forEach((q,i)=>{const v=D.Q[i];q.className=v==null?'':v===1?'g':v>.8?'o':'l'})};
  const pop=(t,g)=>{box.querySelectorAll('.bt_pop').forEach(q=>q.remove());const n=el(`<div class="bt_pop ${g?'g':''}">${t}</div>`),r=view2();n.style.left=r.x+r.w/2+'px';n.style.top=r.y+r.h*(r.p?.16:.2)+'px';box.append(n);setTimeout(()=>n.remove(),1150)};
  const say=(x,y,z,t,ms=2300)=>{box.querySelectorAll('.bt_bub').forEach(q=>q.remove());const n=el(`<div class="bt_bub">${t}</div>`);n._p=new T.Vector3(x,y,z);box.append(n);setTimeout(()=>n.remove(),ms)};
  // 세로 화면: 위 무대, 아래 우리 불판. 가로 화면: 왼쪽 무대, 오른쪽 우리 불판
  const por=()=>W().w<W().h,view1=()=>por()?{x:0,y:0,w:W().w,h:Math.round(W().h*.47),p:1}:{x:0,y:0,w:Math.round(W().w*.55),h:W().h},view2=()=>{const a=view1();return por()?{x:0,y:a.h,w:a.w,h:W().h-a.h,p:1}:{x:a.w,y:0,w:W().w-a.w,h:a.h}};
  function lay(){const a=view1(),b=view2(),l=$b('.bt_line'),q=$b('.bt_ctl');if(!l)return;$b('.bt_vs').style.right=por()?0:b.w+'px';Object.assign(l.style,por()?{left:0,right:0,top:a.h-2+'px',height:'4px',width:'auto',bottom:'auto'}:{top:0,bottom:0,left:a.w-2+'px',width:'4px',height:'auto',right:'auto'});Object.assign(q.style,{left:b.x+'px',width:b.w+'px',bottom:`max(${por()?22:12}px,env(safe-area-inset-bottom))`})}
  const look2=()=>c.looks(),p2=()=>tw&&us.i%2===1,nameUs=()=>tw?'우리 팀':'우리 가게';
  function hud(){const n=us.L.length,D='<i></i>'.repeat(n);box.innerHTML=`<i class="mid" hidden></i><div class="bt_line"></div><div class="bt_vs"><div class="bt_sd"><b>${nameUs()}</b><div class="bt_dt">${D}</div></div><div class="bt_vv">대</div><div class="bt_sd r"><b>${RIV[sel].n}</b><div class="bt_dt">${D}</div></div></div><div class="bt_qt" role="button">그만하기</div><div class="bt_ctl"><div class="bt_say"></div><div class="bt_gz"><u></u><i></i></div><div class="bt_hit" role="button"><span></span></div></div>`;lay();
    const h=$b('.bt_hit');h.addEventListener('pointerdown',e=>{e.preventDefault();h.classList.add('dn');press(-1)});for(const v of['pointerup','pointercancel','pointerleave'])h.addEventListener(v,()=>h.classList.remove('dn'));$b('.bt_qt').addEventListener('click',quit)}
  let qn=0;function quit(){if(!box||ph!=='cook'&&ph!=='cnt')return;const b=$b('.bt_qt');if(!b)return;if(!qn){qn=1;b.textContent='한 번 더 누르면 그만';b.classList.add('s');AU.p('ui',.6);setTimeout(()=>{qn=0;const b=box&&$b('.bt_qt');if(b){b.textContent='그만하기';b.classList.remove('s')}},2200);return}qn=0;AU.p('ui',.6);pick()}
  // who: -1 화면 단추, 0 1P, 1 2P. 둘이면 차례인 사람만
  function press(who){AU.init();if(ph!=='cook'||us.md!=='aim'||us.t<.25)return;if(tw&&who>=0&&who!==us.i%2){toast(`지금은 ${us.i%2+1}P 차례예요`);return}go(us,Math.min(1,us.t/BT.sweep))}
  function draw2(){const P=us.L[us.i],aim=us.md==='aim',z=zoneOf(us.i,0),u=aim?Math.min(1,us.t/BT.sweep):us.gu||0;if(aim)us.gu=u;const k=us.i+us.md+p2();if(us.hk!==k){us.hk=k;const h=$b('.bt_hit'),pd=c.pads(),w=p2()?1:0;$b('.bt_say').innerHTML=us.md==='done'?'다 됐어요':us.md==='gap'&&P.end?'한 접시 완성!':`<small>${['첫','둘째','셋째'][P.r]||''} 접시</small>${P.t}`;h.classList.toggle('p2',!!w);h.classList.toggle('dim',!aim);h.firstChild.innerHTML=us.md==='done'?'상대를 기다려요':`${tw?`<em>${w+1}P</em> `:''}${pd.active()&&pd.has(w)?pd.glyph(w,'grab')+' ':c.kbd()?`<b class="pk">${w?'엔터':'스페이스'}</b> `:''}${aim?'지금 누르기':P.t}`;const g=$b('.bt_gz');g.classList.toggle('c',!P.ht);const e=$b('.bt_gz u');e.style.left=(z-BT.gold)*100+'%';e.style.width=BT.gold*200+'%'}
    $b('.bt_gz i').style.left=u*100+'%';$b('.bt_hit').classList.toggle('now',aim&&Math.abs(u-z)<=BT.gold)}
  // ── 차례
  function pick(){ph='pick';const s=st();if(!s)return close();if(us){drop(us);drop(rv);us=rv=null}conf.visible=false;tw=c.two()?1:0;shot='wide';const k=dish(s),b=btOf(s),lf=leftOf(s),mx=openTo(s);sel=Math.min(sel,mx);if(stale){sel=mx;stale=0}
    for(const d of jd)for(const[i,p]of d.pd.entries()){p.up=0;paint(p,-1,i)}
    const n=el(`<div class="mid board btk"><h2>요리대결</h2><div class="rl">${RIV.map((r,i)=>`<button data-r="${i}" class="${i>mx?'lk':''} ${i===sel?'on':''}"><img alt="" src="${face(i)}"><b>${i>mx?'???':r.n}</b><span>${i>mx?'앞 사람을 이기면':r.t}</span><em>${i>mx?'':b.w[i]?b.w[i]+'번 이김':'새 상대'}</em></button>`).join('')}</div><div class="paper inf"></div><div class="row"><button class="btn g" id="go">${lf?'대결하기':'내일 또 해요'}</button><button class="btn w" id="n">가게로</button></div></div>`),d=el('<div class="dimbg" style="background:#0005"></div>');
    const inf=()=>{const r=RIV[sel],z=judge(s,sel,stepsOf(k).map(()=>1));n.querySelector('.inf').innerHTML=`<img alt="" src="${c.IC()[k]||c.IC()[k==='fish'?'fish:bean':k]||''}"><div><p><b>${nameOf(s,k,k==='fish'?'붕어빵':MENU[k].n)}</b> 대결 · 오늘 ${lf}번 남음</p><p class="sr">${stars(starN(s))} ${starN(s)<3?`${leftTo(s)}번 더 이기면 별 하나, 값 ${Math.round(STAR.up[starN(s)+1]*100-100)}% 더`:`최고의 맛, 값 ${Math.round(STAR.up[3]*100-100)}% 더`}</p><p>${r.n}: ${r.hi}</p><p>이기면 ${won(z.won)}원, 명성 +${BT.fame[sel]}</p>${fame(s.rib||0,b.f,0)}</div>`;n.querySelectorAll('.rl button').forEach((q,i)=>q.classList.toggle('on',i===sel));foe()};
    box.replaceChildren();ui([box,d,n]);inf();n.querySelector('#go').disabled=!lf;bind(n,'.rl button',q=>{const i=+q.dataset.r;if(i>mx)return toast('앞 사람을 먼저 이기면 만나요');sel=i;inf()});bind(n,'#go',()=>{if(leftOf(st()))start()});bind(n,'#n',close)}
  let fo=null,foI=-1;function foe(){if(foI===sel&&fo)return;if(fo)S.remove(fo.root);foI=sel;fo=new M.Chef(RIV[sel].look);fo.root.scale.setScalar(SC);fo.root.position.set(.98,.2,-.74);W().foot(fo.root);S.add(fo.root)}
  const fame=(r,f,ad)=>r>=BT.ribMax&&!ad?`<div class="fm">리본 ${BT.ribMax}개 · 명성 ${f}</div>`:`<div class="fm">리본 ${r}개 · 명성 ${Array.from({length:BT.rib},(_,i)=>`<i class="${i<f?'on':''} ${i<f&&i>=f-ad?'nw':''}" style="--d:${i-f+ad}"></i>`).join('')}</div>`;
  const face=i=>IC[i]||(IC[i]=(()=>{const q=new M.Chef(RIV[i].look);q.anim(.01,0,0,0);return W().icon(q.root,172,{from:[.45,1.15,2.5],at:[0,.76,0]})})());
  function start(){const L=look2();if(fo){S.remove(fo.root);fo=null;foI=-1}tw=c.two()&&L.length>1?1:0;us=side(-.98,tw?L.slice(0,2):L.slice(0,1),0);rv=side(.98,[RIV[sel].look],1);ph='cnt';pt=0;res=null;shot='cook';ui(box);hud();draw2();const e=el(`<div class="bt_cn"><small>${RIV[sel].n}</small><b></b><span>${tw?'한 단계씩 번갈아, 노란 칸에서 한 번':'흰 막대가 노란 칸에 올 때 한 번 눌러요'}</span></div>`);box.append(e);was=[1,1];AU.p('bell',.7)}
  function toJudge(){ph='judge';pt=0;jT=-1;shot='jud';const s=st();res=judge(s,sel,us.Q);box.innerHTML=`<i class="mid" hidden></i><div class="bt_tot"><span>${nameUs()}<b>0</b></span><span class="bt_vv">대</span><span class="r">${RIV[sel].n}<b>0</b></span></div>`;AU.p('bell',.6)}
  const BEAT=2.5,ROLL=.95;
  function jud(dt){const t=pt-1.3;let a=0,b=0;jd.forEach((d,j)=>{const q=t-j*BEAT;[0,1].forEach(o=>{const p=d.pd[o],v=(o?res.ri:res.me)[j],u=Math.max(0,Math.min(1,(q-o*1.05)/ROLL)),e=1-Math.pow(1-u,3),n=Math.round(v*e);if(q-o*1.05>-.2)p.up=1;if(u>0){paint(p,n,o);if(u<1&&n!==p.ln&&pt-(jd.tk||0)>.07){jd.tk=pt;p.ln=n;AU.p('ui',.35,.9+u*.5)}if(u>=1&&!p.dn){p.dn=1;AU.p('ding',.6,o?.9:1.15)}}else p.dn=0;if(o)b+=u>0?n:0;else a+=u>0?n:0});});
    const e=box.querySelectorAll('.bt_tot b');if(e[0]){e[0].textContent=a;e[1].textContent=b}
    if(t>BEAT*3+.2&&ph==='judge'){ph='end';pt=0;const ok=res.ok,s=st();shot=ok?'win':'jud';const z=s&&c.cmd({k:'cookbt',r:sel,q:us.Q.map(x=>Math.round(x*1000)/1000)});if(z)res={...res,...z};stale=ok&&s?!btOf(s).w[sel+1]:0;box.append(el(`<div class="bt_big2">${ok?'우리가 이겼다!':'좋은 대결이었어요'}</div>`));if(ok){AU.p('el_win3',.8);AU.p('el_spark1',.6,1.2,.2);conf.visible=true;cf=Array.from({length:90},()=>[(Math.random()-.5)*5,2.6+Math.random()*2.4,-1.4+Math.random()*2.4,Math.random()*6,1+Math.random()*.8]);buzz(.8,260)}else AU.p('ding',.8,.9);say(ok?.98:0,ok?1.85:1.95,ok?-.74:-2.6,ok?RIV[sel].lose:RIV[sel].win,2600)}}
  let cf=[],tags=[];
  function result(){ph='res';const s=st();if(!s)return close();const z=res,lf=leftOf(s),n=el(`<div class="mid board btk btr" style="width:min(440px,94vw)"><h2>${z.ok?'요리대결 승리':'다음엔 이길 수 있어요'}</h2><div class="paper"><div class="qq">${RIV[sel].n}<br>${z.ok?RIV[sel].lose:RIV[sel].win}</div><div class="ln3"><span>${z.me.reduce((a,b)=>a+b)} 대 ${z.ri.reduce((a,b)=>a+b)}</span><span>오늘 ${lf}번 남음</span></div><div class="ln3"><span>${z.ok?'상금':'참가 상금'}</span><b>+<span class="w">0</span>원</b></div>${z.ok?`<div class="ln3"><span>명성 +${z.ad}</span></div>`:''}${fame(z.up?z.rib-1:z.rib,z.up?BT.rib:z.f,z.up?BT.rib-z.f0:z.ad)}${z.st?`<div class="rb sr">${stars(z.st.n)}<br>이제 '${z.st.t}'<br>${won(z.st.p0)}원에서 ${won(z.st.p1)}원</div>`:z.ok&&leftTo(s)?`<div class="ln3"><span>별까지 ${leftTo(s)}번</span></div>`:''}${z.up?`<div class="rb">골목 리본을 하나 받았어요! 손님이 더 와요</div>`:''}</div><div class="row">${lf?'<button class="btn y" id="ag">한 판 더</button>':''}<button class="btn g" id="n">가게로</button></div></div>`);ui([box,n]);box.replaceChildren();c.roll(n.querySelector('.w'),z.won,250,900);setTimeout(()=>n.isConnected&&AU.k('cash',.8),1150);if(z.up)setTimeout(()=>n.isConnected&&AU.p('el_lvup1',.7),1900);bind(n,'#ag',pick);bind(n,'#n',close)}
  function open(){const s=st();if(on||!s||s.phase!=='prep')return;on=1;tm=0;sel=openTo(s);box=el('<div class="btv"></div>');document.body.classList.add('btl');c.hold(1);puffs=[];tags=[];build();pick();frame_(0)}
  function close(){if(!on)return;on=0;ph='';document.body.classList.remove('btl');S=null;us=rv=fo=null;foI=-1;jd=[];const b=box;box=null;if(b&&b.isConnected)ui();c.hold(0)}
  // ── 카메라: 정한 점들이 다 들어오게 물러남
  const aimCam=(K,r,at,pitch,pts,pad=.95,sh=0)=>{K.aspect=r.w/r.h;K.updateProjectionMatrix();const d=new T.Vector3(0,Math.sin(pitch),Math.cos(pitch)),a=new T.Vector3(...at);let lo=.8,hi=30;for(let i=0;i<18;i++){const m=(lo+hi)/2;K.position.copy(a).addScaledVector(d,m);K.lookAt(a);K.updateMatrixWorld();let bad=0;for(const p of pts){const q=new T.Vector3(...p).project(K);if(Math.abs(q.x)>pad||q.y>pad||q.y<-pad)bad=1}if(bad)lo=m;else hi=m}K.position.copy(a).addScaledVector(d,hi);K.lookAt(a);if(sh)K.setViewOffset(r.w,r.h,0,sh*r.h,r.w,r.h);else K.clearViewOffset();K.updateMatrixWorld()};
  const PT={cook:[[-1.85,.2,.5],[1.85,.2,.5],[-1.6,2.25,-2.6],[1.6,2.25,-2.6]],wide:[[-1.9,.1,.6],[1.9,.1,.6],[-1.7,3.3,-3.4],[1.7,3.3,-3.4]],jud:[[-1.78,.9,-2.3],[1.78,.9,-2.3],[-1.7,3.1,-3.1],[1.7,3.1,-3.1]],win:[[-1.75,.1,.5],[1.75,.1,.5],[-1.7,3.1,-3.1],[1.7,3.1,-3.1]]};
  function frame_(dt){const R=W().R,w=W().w,h=W().h,split=ph==='cook'||ph==='cnt',r=split?view1():{x:0,y:0,w,h};
    const q=shot==='jud'?[[0,1.95,-2.8],.05]:shot==='wide'?[[0,1.45,-1.5],.2]:shot==='win'?[[0,1.05,-1.2],.24]:[[0,1.02,-.9],.36];aimCam(C,r,q[0],q[1],PT[shot],.97,split?-.05:0);
    const ex=R.toneMappingExposure,sc=R.shadowMap.autoUpdate,ac=R.autoClear;R.toneMappingExposure=1;R.shadowMap.autoUpdate=true;R.setScissorTest(true);const go=(v,K)=>{R.setViewport(v.x,h-v.y-v.h,v.w,v.h);R.setScissor(v.x,h-v.y-v.h,v.w,v.h);R.render(S,K)};go(r,C);
    if(split){const v=view2();aimCam(C2,v,[-.98,.60,.02],.82,[[-1.52,.5,.3],[-.44,.5,.3],[-1.45,.5,-.35],[-.5,.5,-.35],[-.98,1.0,-.1]],.94,v.p?.235:.195);R.shadowMap.autoUpdate=false;go(v,C2)}
    R.setScissorTest(false);R.setViewport(0,0,w,h);R.toneMappingExposure=ex;R.shadowMap.autoUpdate=sc;R.autoClear=ac;
    box&&box.querySelectorAll('.bt_bub').forEach(b=>{const p=b._p.clone().project(C);b.style.left=Math.max(70,Math.min(r.w-70,r.x+(p.x+1)/2*r.w))+'px';b.style.top=Math.max(54,r.y+(1-p.y)/2*r.h)+'px'})}
  function tick(dt){const s=st();if(!box||!box.isConnected||!s||s.demo||s.phase!=='prep'){close();return}c.bg(dt);if(!on||!box.isConnected)return;tm+=dt;pt+=dt;
    // 패드: 누르는 순간만. 둘이면 1P 2P 따로
    const P=c.pads();for(const i of[0,1]){const b=P.has(i)&&P.P[i].b||[],g=b[P.map[i].grab]?1:0,x=b[P.map[i].act]?1:0;if(g&&!was[i]&&(!i||tw))press(i);if(x&&!was[i+2])quit();was[i]=g;was[i+2]=x}
    if(ph==='cnt'){const n=3-Math.floor(pt/BT.cnt),b=$b('.bt_cn b');if(n<=0){$b('.bt_cn').remove();ph='cook';pt=0;us.t=rv.t=0;AU.p('ding',.8,1.1);bubT=2.5;say(.98,1.85,-.80,RIV[sel].hi)}else if(b._n!==n){b._n=n;b.textContent=n;b.classList.remove('zg');void b.offsetWidth;b.classList.add('zg');AU.p('ui',.9,n===1?1.5:1.1)}}
    if(ph==='cook'){step(us,dt);step(rv,dt);draw2();bubT-=dt;if(bubT<0&&rv.md!=='done'){bubT=8;if(tm>4)say(.98,1.85,-.80,RIV[sel].on[Math.floor(pt/8)%2])}if(us.md==='done'&&rv.md==='done'){rv.dl=(rv.dl||0)+dt;if(rv.dl>1)toJudge()}}
    else if(ph==='cnt')for(const D of[us,rv]){move(D,dt);D.ch.forEach(q=>q.anim(dt,0,false,0))}
    else if(us)for(const D of[us,rv])D.ch.forEach(q=>{const w=(ph==='end'||ph==='res')&&res.ok===!D.riv;q.anim(dt,0,false,w?4:0);q.setMood(w?'happy':'');q.root.position.y=w?.2+Math.abs(Math.sin(tm*7))*.12:.2});
    if(ph==='judge')jud(dt);if(ph==='end'&&pt>2.8)result();if(!on)return;if(fo)fo.anim(dt,0,false,0);
    for(const p of tags)p.visible=shot==='jud'||shot==='win';jd.forEach((d,i)=>{const up=d.pd[0].up||d.pd[1].up;d.ch.anim(dt,0,false,up?4:0);d.ch.setMood(up?'happy':'');d.ch.root.position.y=.68+(up?Math.abs(Math.sin(tm*5+i))*.02:0);d.pd.forEach((p,o)=>{const k=1-Math.pow(.002,dt);p.y=(p.y??0)+((p.up?1:0)-(p.y??0))*k;p.G.visible=p.y>.03;p.G.position.y=1.45+p.y*.72;p.G.rotation.z=Math.sin(tm*2+i+o*2)*.03+(o?-.05:.05)})});
    for(const q of puffs)if(q.t<q.l){q.t+=dt;const u=Math.min(1,q.t/q.l);q.p.position.addScaledVector(q.v,dt);q.p.scale.setScalar(q.s*(.6+u));q.p.material.opacity=q.o*(1-u);if(u>=1)q.p.visible=false}
    if(conf.visible){const m=new T.Object3D;cf.forEach((a,i)=>{a[1]-=dt*a[4];if(a[1]<.02)a[1]=ph==='end'?4.6:.02;m.position.set(a[0]+Math.sin(tm*2+a[3])*.15,a[1],a[2]);m.rotation.set(a[1]>.03?tm*3+a[3]:-PI/2,a[3],0);m.updateMatrix();conf.setMatrixAt(i,m.matrix)});conf.instanceMatrix.needsUpdate=true}
    if(por()!==lay.p||W().w!==lay.w){lay.p=por();lay.w=W().w;if(box)lay()}
    if(us)for(const D of[us,rv])for(const q of D.ch)q.root.visible=shot!=='jud'||por();
    frame_(dt)}
  addEventListener('keydown',e=>{if(!on||e.target.tagName==='INPUT')return;const K=e.code;if(ph==='cook'||ph==='cnt'||ph==='judge'||ph==='end'){e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;if(K==='Space'||K==='KeyJ')press(tw?0:-1);else if(K==='Enter'||K==='KeyL')press(tw?1:-1);else if(K==='Escape')quit()}else if(K==='Escape'){e.stopImmediatePropagation();close()}},true);
  return{get on(){return on},get ph(){return ph},get us(){return us},get rv(){return rv},get res(){return res},open,close,tick,press,cmd:battleCmd}}
