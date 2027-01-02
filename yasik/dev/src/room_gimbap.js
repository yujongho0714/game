// 김밥 재료 직접 집기: 단무지, 당근 같은 속 재료를 가게 안 재료통에서 집어 와 하나씩 올림(순서는 아무렇게나)
// 숫자와 이름은 맨 위 표에만 있음. 통이 하나도 없으면(자리가 모자라거나 재료 들기를 끄면) 옛 창에서 고름
import {GIM,NEED,IG} from './shops.js';
export const GBSET={box:1,on:1,spare:3,more:1,plus:0}; // box 1 이면 9칸 김밥 재료통 하나(눌러서 쟁반에 담고 한 번에 챙김), 0 이면 재료마다 통 하나. on 0 이면 옛 방식, spare 통을 놓고도 남겨 둘 빈 조리대 수, more 속 재료는 이만큼 더 들 수 있음, plus 손으로 집어 만들면 더 나오는 줄 수
export const GBK={'단무지':'gdan','당근':'gcar','시금치':'gspi','우엉':'gbur','계란 지단':'gegg','햄':'gham','치즈':'gche','깻잎':'gper','참치':'gtun','마요네즈':'gmay'};
// 통에서 집는 소리: [소리, 높이, 크기]
export const GBS={gdan:['i_veg',.9,1],gcar:['i_veg',1.1,1],gspi:['i_veg',1.3,.8],gbur:['i_bean',1.1,.7],gegg:['i_egg',1,.8],gham:['i_meat',1.2,.8],gche:['i_dough',1.3,.7],gper:['i_gim',1.1,.8],gtun:['i_tin',1.1,.5],gmay:['i_sauce',1,.9]};
if(GBSET.on){for(const n in GBK)IG[GBK[n]]=n;IG.gset='김밥 재료';for(const k in GIM)NEED[k]={...NEED[k],q:GIM[k].map(n=>GBSET.box?'gset':GBK[n])}}
const KS=new Set(Object.values(GBK)),has=(s,g)=>{for(const k in s.tiles)if(s.tiles[k].t==='ig_'+g)return true;return false};
export const isGb=g=>KS.has(g);
const left=a=>{const ms=a.ms||[...Array(a.rp||0).keys()];return GIM[a.t].map((n,i)=>i).filter(i=>!ms.includes(i))};
// 속 재료를 집어 오는 가게인지(통이 하나라도 있나)
export const gbOn=(s,a)=>!!(GBSET.on&&s.ing&&(GBSET.box?has(s,'gset'):GIM[a.t].some(n=>has(s,GBK[n]))));
// 쟁반에 지금 올릴 것이 있나
export const gbTray=(a,h)=>h&&h.g==='gset'&&a&&GIM[a.t]?left(a).filter(i=>(h.c||[]).includes(GBK[GIM[a.t][i]])):[];
// 지금 필요한 것: 들고 있는 재료가 아직 안 올린 것이면 그것, 아니면 통이 있는 첫 번째. 통 없는 것만 남으면 맨손으로 올림
export function gbNeed(s,a,h){if(!gbOn(s,a))return'';if(GBSET.box)return left(a).length?'gset':'';const L=left(a).map(i=>GBK[GIM[a.t][i]]);if(h&&h.k==='ing'&&L.includes(h.g))return h.g;return L.find(g=>has(s,g))||''}
// 올릴 칸 번호: 들고 있는 재료의 칸. 맨손이면 통이 없는 칸
export function gbWi(s,a,h){const L=left(a);if(GBSET.box&&gbOn(s,a)){const T=gbTray(a,h);if(!T.length)return null;a.ms=a.ms||[...Array(a.rp||0).keys()];a.ms.push(...T.slice(0,-1));a.rp=a.ms.length;return T[T.length-1]}if(h&&h.k==='ing'){const i=L.find(i=>GBK[GIM[a.t][i]]===h.g);if(i!=null)return i}return gbOn(s,a)?L.find(i=>!has(s,GBK[GIM[a.t][i]]))??null:null}
// 통 놓는 차례: 밥, 면 같은 것을 먼저 놓고 속 재료는 남는 조리대에만
export function gbMiss(s,miss){const T=s.tiles,fr_=()=>Object.values(T).filter(a=>a.t==='counter'&&!a.i&&!a.fix).length;for(let n=fr_();n<GBSET.spare;n++)if(!gbGive(s,[]))break;const A=miss.filter(g=>!isGb(g)),B=miss.filter(isGb);if(!B.length)return miss;const fr=fr_();return[...A,...B.slice(0,Math.max(0,fr-A.length-GBSET.spare))]}
// 새 기구 놓을 조리대가 없으면 속 재료통 하나를 비워 줌(그 재료는 맨손으로 올리게 됨)
export function gbGive(s,C){const L=Object.keys(s.tiles).filter(k=>isGb(s.tiles[k].t.slice(3))&&s.tiles[k].t.startsWith('ig_')&&!s.tiles[k].w),k=C.find(c=>L.includes(c))||L[L.length-1];if(!k)return null;s.tiles[k]={t:'counter'};return k}
// 순서표: 올린 것부터 차례로 보여 줌
export function gbOrd(A,a){if(!GIM[a.t]||!a.ms)return A;const Q=A.filter(q=>q.q==='q');if(Q.length!==GIM[a.t].length)return A;const o=[...a.ms,...Q.map((_,i)=>i).filter(i=>!a.ms.includes(i))],i0=A.indexOf(Q[0]);return A.map(q=>q.q==='q'?{...Q[o[A.indexOf(q)-i0]],a:A.indexOf(q)-i0,b:A.indexOf(q)-i0}:q)}

// ── 통 모양(코드로 만듦). m 은 cook.js 의 조각 모으개
const rn=i=>{const x=Math.sin(i*127.1+11.7)*43758.5;return x-Math.floor(x)},P=Math.PI;
const pan=(m,c='#dfe4ea')=>{m.box('#c9d0d8',.80,.018,.62,0,.009,0,{r:.004,kd:4}).box(c,.74,.012,.56,0,.022,0,{r:.004,kd:7});for(const o of[-1,1])m.box('#d5dbe2',.022,.10,.62,o*.395,.05,0,{r:.008,kd:4}).box('#d5dbe2',.80,.10,.022,0,.05,o*.305,{r:.008,kd:4});m.box('#eef2f6',.84,.012,.035,0,.102,.315,{r:.005,kd:4}).box('#eef2f6',.84,.012,.035,0,.102,-.315,{r:.005,kd:4}).box('#eef2f6',.035,.012,.66,.405,.102,0,{r:.005,kd:4}).box('#eef2f6',.035,.012,.66,-.405,.102,0,{r:.005,kd:4});return m};
const sticks=(m,C,w,h,n,lay,o={})=>{for(let l=0;l<lay;l++)for(let i=0;i<n-l;i++)m.box(C[(i*2+l)%C.length],(o.l||.66)-l*.03+rn(i+l*9)*.03,h,w,(rn(i*3+l)-.5)*.03,.036+h/2+l*h*.92,(i-(n-l-1)/2)*(.50/n),{r:Math.min(w,h)*.3,ry:(rn(i+l*7)-.5)*.07,kd:7});return m};
export const GBR={
  // 김 통에는 이제 김만(속 재료는 따로 통이 있음)
  gim:m=>{m.box('#b98350',.80,.034,.62,0,.017,0,{r:.012,kd:1});for(let i=0;i<12;i++)m.box(['#1c3326','#23402f','#182c21'][i%3],.60,.007,.47,(rn(i)-.5)*.05,.040+i*.0078,(rn(i+20)-.5)*.04,{r:.001,ry:(rn(i+40)-.5)*.10,kd:7});for(let i=0;i<40;i++)m.box(i%2?'#33573f':'#2b4a36',.05+rn(i)*.05,.0015,.010,(rn(i+60)-.5)*.50,.1305,(rn(i+90)-.5)*.38,{r:.0005,ry:rn(i+30)*P,kd:7})},
  gdan:m=>{pan(m);sticks(m,['#ffd21f','#ffdc45','#fccb12'],.060,.052,7,2);for(let i=0;i<3;i++)m.box('#ffe261',.60,.050,.058,.01*(i-1),.160,(i-1)*.085,{r:.016,ry:(i-1)*.06,kd:7})},
  gcar:m=>{pan(m);for(let i=0;i<110;i++){const a=rn(i)*P*2,r=Math.sqrt(rn(i+200)),x=Math.cos(a)*r*.29,z=Math.sin(a)*r*.20;m.box(['#f58a22','#ee7a14','#ff9d3a','#e96f0c'][i%4],.19+rn(i+50)*.06,.013,.013,x,.040+(1-r*r)*.115*rn(i+90)+.010,z,{r:.003,ry:rn(i+300)*P,rz:(rn(i+400)-.5)*.5,kd:7})}},
  gspi:m=>{pan(m);for(let b=0;b<3;b++)for(let i=0;i<16;i++){const x=(b-1)*.225+(rn(i+b*31)-.5)*.15,z=-.19+rn(i+b*17)*.32;m.sph(['#2f7a2c','#3f9138','#4ea345','#266625'][(i+b)%4],.062,x,.060+rn(i+b*7)*.075,z,{s:[.75,.30,1.45],ry:(rn(i+b)-.5)*1.1,rz:(rn(i+60)-.5)*.7,seg:9,seg2:6,kd:7});if(i<7)m.cap('#a8cf7a',.011,.15,(b-1)*.225+(i-3)*.020,.075+rn(i)*.03,.20,{rx:P/2,ry:(rn(i+b)-.5)*.3,kd:7})}},
  gbur:m=>{pan(m);for(let i=0;i<46;i++){const l=i/46;m.box(['#6a3d1c','#7d4a24','#8f5a2e','#58310f'][i%4],.58+rn(i)*.08,.019,.019,(rn(i+9)-.5)*.05,.042+rn(i+70)*.07+(1-Math.abs(l-.5)*2)*.030,(l-.5)*.48,{r:.004,ry:(rn(i+33)-.5)*.16,rz:(rn(i+44)-.5)*.05,kd:7})}for(let i=0;i<24;i++)m.sph('#f6e6bd',.008,(rn(i+500)-.5)*.5,.150-Math.abs(rn(i+600)-.5)*.05,(rn(i+600)-.5)*.32,{s:[1.5,.6,1],ry:i,seg:6,seg2:4,kd:7})},
  gegg:m=>{pan(m);sticks(m,['#ffd75e','#ffe07a','#fbcb48'],.084,.040,5,3);for(let i=0;i<5;i++)m.box('#f2b73a',.60,.005,.060,0,.160,(i-2)*.066,{r:.001,ry:.02*(i-2),kd:7})},
  gham:m=>{pan(m);sticks(m,['#f29a94','#ee8b86','#f6aaa2'],.066,.060,6,2);for(let i=0;i<2;i++)m.box('#f5a39c',.58,.058,.064,0,.180,(i-.5)*.088,{r:.012,ry:(i-.5)*.08,kd:7})},
  gche:m=>{m.box('#b98350',.80,.034,.62,0,.017,0,{r:.012,kd:1});for(let i=0;i<9;i++)m.box(i%2?'#ffb927':'#ffc848',.36,.015,.36,-.17+(rn(i)-.5)*.02,.042+i*.0152,(rn(i+5)-.5)*.02,{r:.004,ry:(rn(i+9)-.5)*.10,kd:7});for(let i=0;i<7;i++)m.box(i%2?'#ffb927':'#ffc848',.30,.030,.040,.21,.050+(i>3?.032:0),i>3?(i-5)*.075:(i-1.5)*.085,{r:.006,ry:(rn(i)-.5)*.12,kd:7})},
  gper:m=>{m.box('#b98350',.80,.034,.62,0,.017,0,{r:.012,kd:1});for(let b=0;b<2;b++)for(let i=0;i<8;i++){const x=(b-.5)*.36,y=.040+i*.013,r=(rn(i+b*8)-.5)*.5,c=i%2?'#3c8a3a':'#2f7631';m.cyl(c,.152,.152,.008,x,y,.02,{seg:22,ry:r,rx:(rn(i)-.5)*.10,kd:7});for(let q=0;q<9;q++){const t=-.5+q/8*(P+1);m.box(c,.036,.007,.036,x+Math.cos(t+r)*.147,y,.02-Math.sin(t+r)*.147,{r:.002,ry:t+.78,kd:7})}m.cap('#7fae5a',.007,.09,x+Math.sin(r)*.16,y,.20,{rx:P/2,ry:r,kd:7});if(i===7)for(let q=-2;q<3;q++)m.box('#6fb061',.006,.004,.25-Math.abs(q)*.05,x+q*.042,y+.006,.01,{r:.001,ry:q*.35,kd:7})}},
  gtun:m=>{m.box('#b98350',.80,.034,.62,0,.017,0,{r:.012,kd:1}).cyl('#f7f2e6',.27,.20,.13,-.06,.095,0,{seg:32,kd:7}).cyl('#e8dfcb',.250,.250,.006,-.06,.158,0,{seg:32,kd:7});for(let i=0;i<70;i++){const a=i*2.4,r=Math.sqrt(i/70)*.215;m.sph(['#e3b48f','#d6a079','#eec6a4','#c98f69'][i%4],.034,-.06+Math.cos(a)*r,.165+(1-r/.215)*.055+rn(i)*.012,Math.sin(a)*r,{s:[1.5,.6,.9],ry:rn(i+7)*P,rz:(rn(i+3)-.5)*.6,seg:7,seg2:5,kd:7})}m.cyl('#c9ced6',.095,.095,.085,.285,.077,.14,{seg:24,kd:4}).cyl('#2f6fae',.097,.097,.050,.285,.077,.14,{seg:24,kd:7}).cyl('#e6eaf0',.085,.085,.006,.285,.122,.14,{seg:24,kd:4})},
  gmay:m=>{m.box('#b98350',.66,.034,.50,0,.017,0,{r:.012,kd:1});for(const[x,z]of[[-.15,-.03],[.15,.03]])m.cyl('#fff6da',.105,.112,.24,x,.155,z,{seg:26,kd:7}).sph('#fff6da',.105,x,.275,z,{s:[1,.55,1],seg:22,seg2:10,kd:7}).cyl('#f2c230',.1085,.1135,.090,x,.145,z,{seg:26,kd:7}).cyl('#d8342a',.046,.056,.050,x,.345,z,{seg:18,kd:7}).cyl('#d8342a',.012,.026,.060,x,.395,z,{seg:12,kd:7})}
};
