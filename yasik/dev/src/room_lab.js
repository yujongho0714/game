// 신메뉴 연구소 규칙(화면 없음). 재료 2~3개 → 가장 닮은 우리 가게 음식을 바탕으로 새 메뉴 한 가지.
// 새 메뉴는 이름표(lab_가게_글자)가 따로 있는 진짜 메뉴. 만드는 순서·기구·모형은 바탕 음식 것을 쓰고 '비법 넣기'(g) 한 단계가 더 있음.
import {MENU,SHOPDEF,NEED,GIM,IG,igName,isDk,nthLike,price as shPrice} from './shops.js';
// ── 숫자는 모두 여기
export const LAB={max:3,         // 가게마다 새 메뉴 몇 가지까지
  name:8,                        // 이름 글자 수
  mul:[0,.8,1,1.2],              // 별 1·2·3개일 때 바탕 음식값의 몇 배
  cap:1.1,                       // 아무리 좋아도 그 가게에서 가장 비싼 음식값의 1.1배까지
  star:[.55,1.1],                // 어울림 점수가 이만큼이면 별 2개, 3개
  pool:6};                       // 재료가 적은 가게도 고를 재료가 6가지는 되게
// 맛: s 짭짤, w 달콤, n 아무 데나
const TASTE={meat:'s',fish:'s',pota:'s',bread:'n',veg:'s',sauce:'s',salt:'n',fruit:'w',syrup:'w',cone:'w',top:'n',bean:'w',milk:'w',ice:'w',dough:'n',sweet:'w',powder:'n',yang:'s',herb:'s',noodle:'s',egg:'n',rice:'s',gim:'s',mandu:'s',
  b_batter:'n',b_bean:'w',b_custard:'w',b_sweet:'w',b_pz:'s',b_oden:'s',b_tteok:'n',b_saus:'s'};
// 환상의 짝
const BEST=new Set('meat+herb,fruit+milk,fruit+syrup,bean+milk,rice+gim,noodle+egg,pota+salt,dough+sauce,fish+gim,bread+meat,egg+rice,dough+sweet,veg+meat,noodle+fish,fruit+ice,cone+fruit,meat+yang,powder+yang,rice+fish,sauce+noodle,top+syrup,top+ice,top+sauce,dough+top,mandu+veg,bean+sweet,sauce+fries,b_batter+b_custard,b_bean+b_tteok,b_pz+b_saus,b_oden+b_tteok,b_sweet+b_custard,b_saus+b_tteok'.split(',').map(x=>x.split('+').sort().join('+')));
const EXTRA=['egg','fruit','veg','sauce','meat','sweet','noodle','salt'];
// 붕어빵 포장마차는 재료를 들고 다니지 않아서 따로: [이름, 그림]
export const BIN={b_batter:['반죽','batter'],b_bean:['팥','bean'],b_custard:['슈크림','custard'],b_sweet:['고구마','sweet'],b_pz:['피자 속','pz'],b_oden:['어묵','oden'],b_tteok:['떡','tteok'],b_saus:['소시지','hb:chili']};
const BBASE={hotteok:['b_batter','b_bean','b_custard','b_sweet'],tteok:['b_tteok','b_oden','b_saus','b_pz']};
const LABS={};let X=null;                 // X: sim.js 의 표들(TWO, BAL, AUN, NM, SIDES, GOODS)
export const labInit=x=>{X=x};
export const isLab=k=>typeof k==='string'&&k.startsWith('lab_'),labInfo=k=>LABS[k]||null,labBase=k=>LABS[k]?LABS[k].b:k;
const kinds=m=>[...new Set(Object.values(NEED[m]||{}).flat().filter(g=>g&&g!=='cold'))];
const bases=sh=>sh==='bung'?Object.keys(BBASE):SHOPDEF[sh].menu.filter(m=>!isLab(m)&&!isDk(m)&&MENU[m]&&!['bed','wash','frz','beer'].includes(MENU[m].b)&&kinds(m).length);
const need=(sh,m)=>sh==='bung'?BBASE[m]:kinds(m);
export const labName=(sh,g)=>BIN[g]?BIN[g][0]:igName(sh,g);
// 이 가게에서 고를 수 있는 재료
export function labPool(sh){if(sh==='bung')return Object.keys(BIN);const L=[];for(const m of bases(sh))for(const g of kinds(m))if(!L.includes(g))L.push(g);for(const g of EXTRA){if(L.length>=LAB.pool)break;if(!L.includes(g))L.push(g)}return L}
const hash=t=>{let a=2166136261;for(const c of t)a=Math.imul(a^c.charCodeAt(0),16777619)>>>0;return a};
const pair=(a,b)=>{const x=TASTE[a]||'n',y=TASTE[b]||'n',v=x==='n'||y==='n'?.7:x===y?.9:.1;return v+(BEST.has([a,b].sort().join('+'))?.8:0)};
// 값: 바탕 음식값 × 별. 그 가게 가장 비싼 음식의 1.1배를 못 넘음
const basePrice=(sh,m)=>sh==='bung'?X.BAL.price[m]:shPrice(sh,m);
export function labPrice(sh,b,star){const top=Math.max(...(sh==='bung'?Object.keys(BBASE):bases(sh)).map(m=>basePrice(sh,m)));return Math.max(500,Math.floor(Math.min(basePrice(sh,b)*(LAB.mul[star]||1),top*LAB.cap)/100+.001)*100)}
// 재료 → 결과. 같은 재료면 늘 같은 결과(고르는 순서는 상관없음)
export function labMix(sh,g){const P=labPool(sh);g=[...new Set(Array.isArray(g)?g:[])].filter(x=>P.includes(x)).sort();if(g.length<2||g.length>3)return null;
  const sc=m=>{const N=need(sh,m),hit=g.filter(x=>N.includes(x)).length;return hit*2-N.filter(x=>!g.includes(x)).length*.4+(hash(m+g.join())%100)/400},B=bases(sh).sort((a,b)=>sc(b)-sc(a)),b=B[0];if(!b)return null;
  let n=0,v=0,best=0;for(let i=0;i<g.length;i++)for(let j=i+1;j<g.length;j++){const q=pair(g[i],g[j]);v+=q;n++;if(q>1.4)best=1}v=v/n;const star=v>=LAB.star[1]?3:v>=LAB.star[0]?2:1;
  const N=need(sh,b);let x=g.filter(q=>!N.includes(q));if(!x.length)x=[g[hash(g.join())%g.length]];
  return{g,b,x:x.slice(0,2),star,best,p:labPrice(sh,b,star)}}
export const cleanName=t=>[...String(t??'').replace(/[<>&"'`\\,@\u0000-\u001f\u200b-\u200f\u2028-\u202e]/g,'').replace(/\s+/g,' ').trim()].slice(0,LAB.name).join('').trim();
// 이름 추천 3개
const ADJ={3:['환상의','황금','소문난'],2:['골목','사장님','오늘의'],1:['요상한','용감한','신기한']};
export function labNames(sh,r,n=0){const s=baseN(sh,r.b).replace(/ /g,''),ig=r.x.map(q=>labName(sh,q).split(/[ 과와]/)[0]),A=ADJ[r.star];return[...new Set([ig[0]+s,A[n%3]+' '+s,A[(n+1)%3]+' '+ig[0]+s,(ig[1]||labName(sh,r.g[0]).split(/[ 과와]/)[0])+s].map(cleanName))].filter(t=>t&&t!==baseN(sh,r.b)).slice(0,3)}
const baseN=(sh,b)=>sh==='bung'?X.SIDES[b].t:MENU[b].s;export const labBaseN=baseN;
// ── 메뉴 표에 올리기: 바탕 음식의 표를 복사하고 g 단계만 끼움
function put(sh,L){const r=labMix(sh,L.g);if(!r)return false;const k=L.k,b=r.b,o=LABS[k];if(o&&o.n===L.n&&o.sig===r.g.join()&&MENU[k])return true;const{TWO,BAL,AUN,NM,GOODS}=X,T=TWO[b],L0=T.L||['e','p','q','a','m','b','f',...(T.nx.c?['c']:[])].filter(q=>Object.keys(T.nx).includes(q)),at=L0.findIndex(q=>q==='a'||q==='m'),ix=at<0?L0.length:at,LL=[...L0.slice(0,ix),'g',...L0.slice(ix)],nx={...T.nx};LL.forEach((q,i)=>nx[q]=LL[i+1]||'d');
  LABS[k]={k,sh,b,n:L.n,x:r.x,g:r.g,star:r.star,p:r.p,gs:nx.g,sig:r.g.join()};
  TWO[k]={st:{...T.st,g:[labName(sh,r.x[0])+' 넣기','plop',...(r.x.length>1?[r.x.length]:[])]},nx,L:LL};BAL.two[k]={...BAL.two[b]};BAL.up['au_'+k]=[...BAL.up['au_'+b]];
  const M=MENU[b]||{y:3,b:'grill'},pm=sh==='bung'?1:SHOPDEF[sh].pm;MENU[k]={...M,n:L.n,s:L.n,p:r.p/pm,S:TWO[k].st};NM[k]=L.n;nthLike(k,b,LABS[k].x.map(q=>labName(sh,q)+' 넣기').join());
  AUN[k]=[L.n+' 자동화',[...AUN[b][1]]];BAL.price[k]=r.p;if(GIM[b])GIM[k]=GIM[b];
  if(NEED[b]){NEED[k]={g:[...r.x]};for(const q in NEED[b])NEED[k][q]=NEED[b][q].map(g=>g==='cold'?'':g)}
  if(sh!=='bung')GOODS[sh]=[...GOODS[sh].filter(g=>g[0]!==k),[k,Math.round(9000*pm/1000)*1000,L.n+' 기구','한 대 더']];return true}
// 지금 가게의 새 메뉴만 메뉴판에 보이게 맞춤. 저장에 없는 것은 기구와 메뉴에서 조용히 뺌
export function labReg(s){const sh=s.shop;if(!X||(sh!=='bung'&&!SHOPDEF[sh]))return;const L=(Array.isArray(s.lab)?s.lab:[]).filter(q=>q&&/^lab_[a-z]+_[a-z0-9]{3,8}$/.test(q.k)&&q.k.startsWith('lab_'+sh+'_')&&(q.n=cleanName(q.n)||'새 메뉴')&&put(sh,q)).slice(0,LAB.max);if(s.lab)s.lab=L;const ok=L.map(q=>q.k);
  if(sh==='bung'){for(const k in X.SIDES)if(isLab(k)&&!ok.includes(k))delete X.SIDES[k];const o={...X.SIDES};for(const k in X.SIDES)delete X.SIDES[k];for(const q of L)X.SIDES[q.k]={t:q.n,d:LABS[q.k].p.toLocaleString('ko-KR')+'원<br>내가 만든 메뉴',st:q.k,menu:[q.k]};for(const k in o)if(!isLab(k))X.SIDES[k]=o[k]}
  else{const D=SHOPDEF[sh],g=[...ok,...D.menu.filter(k=>!isLab(k))];if(g.join()!==D.menu.join())D.menu=g}
  const bad=k=>isLab(k)&&!ok.includes(k);if((s.menu||[]).some(bad)){s.menu=s.menu.filter(k=>!bad(k));if(!s.menu.length)s.menu=[sh==='bung'?'fish:bean':SHOPDEF[sh].st[0]]}for(const k in s.tiles||{})if(bad(s.tiles[k].t))s.tiles[k]={t:'counter'};if(s.mx)s.mx=s.mx.filter(k=>!bad(k))}
// 화면용: 새 메뉴 기구를 바탕 음식 기구로 보이게. 비법을 넣는 때는 다음 단계 모습
export const labView=a=>{const L=a&&LABS[a.t];return L?{...a,t:L.b,...(a.st==='g'?{st:L.gs,p:0,rp:0,...(L.gs==='d'?{n:1}:{})}:{})}:a};
// 메뉴판(포장마차)에 쓸 그림 목록
export const labSI=()=>Object.fromEntries(Object.keys(X.SIDES).filter(isLab).map(k=>[k,[k]]));
// ── 시키는 일: mk 만들기, nm 이름 바꾸기, rm 지우기. side: 메뉴판에 올리고 내리는 함수
export function labRun(s,o,emit,side){if(s.phase!=='prep'||!o)return false;const L=s.lab=Array.isArray(s.lab)?s.lab:[],say=m=>{emit(s,'msg',{m});return false};
  if(o.d==='mk'){if(L.length>=LAB.max)return say('새 메뉴는 '+LAB.max+'가지까지. 하나를 지우면 또 만들 수 있어요');const r=labMix(s.shop,o.g),n=cleanName(o.n);if(!r)return say('재료를 2개나 3개 골라 주세요');if(!n)return say('이름을 지어 주세요');if(L.some(q=>q.n===n)||Object.keys(MENU).some(k=>!isLab(k)&&MENU[k].n===n))return say('이미 있는 이름이에요');
    if(L.some(q=>[...q.g].sort().join()===r.g.join()))return say('벌써 만든 메뉴예요');let i=(hash(n+r.g.join()+s.day)%1679616),k;do k='lab_'+s.shop+'_'+i.toString(36).padStart(4,'0').slice(-4);while(LABS[k]&&++i);
    L.push({k,n,g:r.g});labReg(s);side(s,k,1);emit(s,'lab',{nm:n,star:r.star,on:s.menu.includes(k)?1:0});return true}
  const q=L.find(q=>q.k===o.r);if(!q)return false;
  if(o.d==='nm'){const n=cleanName(o.n);if(!n)return false;if(L.some(z=>z!==q&&z.n===n))return say('이미 있는 이름이에요');q.n=n;labReg(s);s.ready={};return true}
  if(o.d==='rm'){if(s.menu.includes(q.k))side(s,q.k,0);if(s.menu.includes(q.k))return false;const u=(s.up||{})['au_'+q.k]||0;if(u){s.money+=X.BAL.up['au_'+q.k].slice(0,u).reduce((a,b)=>a+b,0);delete s.up['au_'+q.k]}s.lab=L.filter(z=>z!==q);labReg(s);s.ready={};return true}
  return false}
