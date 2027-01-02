// 옷 기본 모양: 어깨는 좁고 밑단은 평평, 바지가 이어지고, 장식은 크고 적게. 천 그물 무늬 없음(kd 0)
import * as T from 'three';
import {V,tube as t0,mixc,PI} from './avh.js';
import {limb} from './avp.js';
const S={kd:0},tb=(R,o={})=>t0(R[0][0]>R[R.length-1][0]?R.slice().reverse():R,{seg:24,sub:3,...o});
const dk=(c,t=.16)=>mixc(c,'#1a1020',t),lt=(c,t=.12)=>mixc(c,'#ffffff',t);
export const PAD={},LONG=[];
export const CUT=['varsity','dress','chefcoat'];
const BODY=[[.20,.188,.166],[.25,.194,.172],[.33,.184,.164],[.40,.162,.148],[.455,.124,.118],[.50,.085,.085]];
const grow=(R,d,y0=0)=>R.map(([y,a,b,z])=>[y+y0,a+d,b+d,z||0]);
// 띠: 도톰하게 말린 밑단, 허리
const band=(b,c,y,h,rx,rz,o={})=>b.add(tb([[y-h/2,rx-.012,rz-.012],[y-h/2+.004,rx+.004,rz+.004],[y,rx+.011,rz+.011],[y+h/2-.004,rx+.004,rz+.004],[y+h/2,rx-.012,rz-.012]],{sub:1,...o}),c,0,0,0,S);
const hip=(b,c)=>b.add(new T.SphereGeometry(1,18,10),c,0,.205,0,{kd:0,s:[.172,.085,.150]});
// 옷 가장자리를 따라가는 도톰한 선
const edge=(b,c,R,a,r)=>{const cv=new T.CatmullRomCurve3(R.map(([y,x,z])=>V(Math.sin(a)*x,y,Math.cos(a)*z)));b.add(new T.TubeGeometry(cv,10,r,5),c,0,0,0,S)};
export function cut(b,k,oc,tc,sk){
  if(k==='sweat'){hip(b,'#4a5578');b.add(tb(BODY),oc,0,0,0,S);band(b,dk(oc),.205,.045,.184,.162);band(b,dk(oc),.462,.030,.118,.112);return{pant:'#4a5578',sleeve:oc,cuff:dk(oc),shoe:'#f6f1e6',sole:'#d9cfbd'}}
  if(k==='varsity'){const W='#fffaf0',p='#46506e';hip(b,p);b.add(tb(grow(BODY,-.006)),W,0,0,0,S);
    const J=grow(BODY.slice(0,5),.012,.008),A=.36;b.add(tb(J,{a0:A,a1:PI*2-A}),oc,0,0,0,S);for(const a of[A,PI*2-A])edge(b,dk(oc),J,a,.011);
    band(b,W,.212,.050,.201,.179,{a0:A,a1:PI*2-A});band(b,oc,.212,.016,.2045,.1825,{a0:A,a1:PI*2-A});band(b,W,.463,.034,.130,.124,{a0:.5,a1:PI*2-.5});
    return{pant:p,sleeve:W,cuff:oc,shoe:'#fffaf0',sole:oc,roll:lt(p,.45)}}
  if(k==='dress'){b.add(tb(BODY.slice(2).map((q,i)=>i?q:[.31,.168,.150])),oc,0,0,0,S);
    b.add(tb([[.335,.160,.143,0,0],[.30,.182,.165,0,.01],[.22,.238,.220,0,.035],[.125,.285,.267,0,.055],[.112,.282,.264,0,.055],[.120,.25,.235,0,.05]],{seg:64,pl:8}),oc,0,0,0,S);
    b.add(tb([[.150,.278,.260,0,.055],[.128,.290,.272,0,.056],[.106,.290,.272,0,.056],[.106,.26,.245,0,.05]],{seg:64,pl:8,sub:1}),'#fffaf0',0,0,0,S);
    band(b,tc,.335,.034,.160,.143);for(const s of[-1,1])b.sph(tc,.042,s*.046,.338,-.165,{kd:0,s:[1.25,.85,.5],rz:s*.25});
    for(const s of[-1,1])b.sph('#fffaf0',.072,s*.060,.452,.078,{kd:0,s:[1.05,.34,.78],rx:.62,rz:-s*.22});
    return{pant:sk,sleeve:oc,cuff:'#fffaf0',shoe:tc,sole:dk(tc,.3),sock:'#fffaf0',puff:1}}
  const W='#fffcf5',p='#3a3f52',B=dk(oc,.05);hip(b,p);b.add(tb(grow(BODY,.004)),W,0,0,0,S);
  {const J=grow(BODY.slice(1,5),.009);b.add(tb(J,{a0:-.55,a1:.62,seg:14}),W,0,0,0,S)}
  for(const s of[-1,1])for(const y of[.350,.405])b.sph(oc,.0165,s*.060,y,y<.38?.167:.153,{kd:0,s:[1,1,.55],rx:-.25});
  band(b,tc,.452,.040,.124,.118);for(const s of[-1,1])b.sph(tc,.030,s*.020,.420,.158,{kd:0,s:[.55,1.15,.4],rz:s*.45});
  const A=[[.315,.196,.176],[.25,.212,.192],[.17,.222,.202],[.100,.226,.206]];b.add(tb(A,{a0:-1.25,a1:1.25}),B,0,0,0,S);for(const a of[-1.25,1.25])edge(b,dk(B),A,a,.007);
  band(b,dk(B),.312,.032,.190,.170);for(const s of[-1,1])b.sph(dk(B),.036,s*.038,.312,-.190,{kd:0,s:[1.25,.8,.5],rz:s*.25});
  return{pant:p,sleeve:W,cuff:dk(W,.07),shoe:'#3b3438',sole:'#26222a',roll:0,half:1}}
export function cutLeg(m,q,sk,s,only){if(!only){
  const P=q.wide?[[.045,.084,.092],[-.04,.092,.096],[-.105,.096,.100],[-.140,.090,.096],[-.146,.070,.076]]:q.sock?[[.03,.055,.055],[-.06,.052,.052],[-.14,.050,.052]]:[[.045,.080,.088],[-.03,.082,.086],[-.10,.078,.082],[-.135,.078,.083],[-.139,.068,.072]];
  m.add(tb(P,{seg:16,sub:2}),q.pant,s*-.006,0,0,S);
  if(q.sock)m.add(tb([[-.085,.0545,.0545],[-.092,.060,.060],[-.102,.057,.057],[-.16,.055,.057]],{seg:16,sub:2}),q.sock,s*-.006,0,0,S);
  if(q.roll)band({add:(g,c,x,y,z,o)=>m.add(g,c,s*-.006,0,0,o)},q.roll,-.118,.034,.078,.083);
  if(q.side)m.cap(q.side,.006,.12,s*.076,-.045,0,{kd:0});
  }if(q.nf)return;if(q.bare){m.sph(q.shoe,.066,0,-.166,.024,{kd:0,s:[.95,.46,1.28],seg:20});return}
  m.sph(q.shoe,.074,0,-.153,.022,{kd:0,s:[.95,.60,1.28],seg:14,seg2:9}).add(tb([[-.196,.060,.084,.024],[-.194,.071,.096,.024],[-.180,.073,.098,.024],[-.174,.066,.090,.024]],{seg:18,sub:1}),q.sole,0,0,0,S)}
export function cutArm(m,q,sk,s){const L=(y0,y1,r0,r1,c)=>m.add(limb(V(0,y0,0),V(s*.004,(y0+y1)/2,0),V(s*.006,y1,.006),r0,(r0+r1)/2,r1,9),c,0,0,0,S);
  if(q.puff){L(-.03,-.165,.040,.038,sk);m.sph(q.sleeve,.070,0,-.022,0,{kd:0,s:[1,.95,1],seg:22}).add(tb([[-.088,.045,.045],[-.084,.053,.053],[-.072,.055,.055],[-.064,.046,.046]],{seg:14,sub:1}),q.cuff,s*.003,0,0,S);return}
  if(q.half){L(-.05,-.165,.040,.038,sk);L(.0,-.085,.056,.056,q.sleeve);m.add(tb([[-.118,.052,.052],[-.114,.062,.062],[-.092,.063,.063],[-.086,.052,.052]],{seg:14,sub:1}),q.cuff,s*.004,0,.003,S);return}
  if(q.puffy){m.add(tb([[.045,.02,.02],[.030,.055,.055],[.0,.070,.070],[-.035,.066,.066],[-.045,.058,.058],[-.055,.064,.064],[-.090,.068,.068],[-.120,.062,.062],[-.130,.053,.053],[-.145,.058,.058],[-.165,.046,.046]],{seg:14,sub:1}),q.sleeve,s*.003,0,0,S).add(tb([[-.178,.040,.040],[-.174,.048,.048],[-.160,.048,.048],[-.156,.040,.040]],{seg:14,sub:1}),q.cuff,s*.006,0,.004,S);return}
  L(.0,-.130,.057,.053,q.sleeve);if(q.side)m.cap(q.side,.006,.13,s*.056,-.065,0,{kd:0});m.add(tb([[-.176,.040,.040],[-.172,.050,.050],[-.150,.052,.052],[-.143,.046,.046]],{seg:14,sub:1}),q.cuff,s*.006,0,.005,S)}
// ── 지금 있는 옷 14벌과 앞치마
const rad=(y,k)=>{const R=BODY;for(let i=0;i<R.length-1;i++)if(y<=R[i+1][0]){const t=Math.max(0,(y-R[i][0])/(R[i+1][0]-R[i][0]));return R[i][k]+(R[i+1][k]-R[i][k])*t}return R[R.length-1][k]};
const ring=(b,c,y0,y1,d)=>{const P=[[y0,rad(y0,1),rad(y0,2)]];for(let i=0;i<=3;i++){const y=y0+(y1-y0)*i/3;P.push([y,rad(y,1)+d,rad(y,2)+d])}P.push([y1,rad(y1,1),rad(y1,2)]);b.add(tb(P,{sub:2}),c,0,0,0,S)};
// 앞이 벌어진 정도(a)를 높이마다 다르게: 정장 깃, 코트, 저고리
function wrap(b,c,R,f,g=()=>PI*2,ec,er=.009,em=0){const n=24,K=(R.length-1)*3,P=[],I=[],at=t=>{const i=Math.min(R.length-2,Math.floor(t)),u=t-i,q=u*u*(3-2*u)*.35+u*.65;return[0,1,2].map(k=>R[i][k]+(R[i+1][k]-R[i][k])*q)},E=[[],[]];for(let i=0;i<=K;i++){const[y,x,z]=at(i/3),a0=f(y),a1=g(y)-f(y)*(g.same?0:1);for(let j=0;j<=n;j++){const a=a0+(a1-a0)*j/n;P.push(Math.sin(a)*x,y,Math.cos(a)*z)}if(y>=em){E[0].push(V(Math.sin(a0)*x,y,Math.cos(a0)*z));E[1].push(V(Math.sin(a1)*x,y,Math.cos(a1)*z))}}
  for(let i=0;i<K;i++)for(let j=0;j<n;j++){const a=i*(n+1)+j,d=a+n+1;I.push(a,a+1,d,d,a+1,d+1)}const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setIndex(I);G.computeVertexNormals();b.add(G,c,0,0,0,S);if(ec)for(const e of E)b.add(new T.TubeGeometry(new T.CatmullRomCurve3(e),12,er,5),ec,0,0,0,S);return E}
const puffs=(b,c,y0,y1,n,r,rt=r)=>{const P=[[y0-.012,r-.05,r-.065]];for(let i=0;i<n;i++){const a=y0+(y1-y0)*i/n,h=(y1-y0)/n,q=r+(rt-r)*i/Math.max(1,n-1);P.push([a+.004,q-.014,q-.030],[a+h*.25,q-.001,q-.017],[a+h*.5,q+.004,q-.012],[a+h*.75,q-.001,q-.017],[a+h-.004,q-.014,q-.030])}P.push([y1+.014,rt-.05,rt-.06]);b.add(tb(P,{sub:1,seg:22}),c,0,0,0,S)};
const ball=(b,c,x,y,z,r,s=[1,1,1],o={})=>b.sph(c,r,x,y,z,{kd:0,s,seg:r<.016?7:12,seg2:r<.016?5:8,...o});
const bowB=(b,c,y,z)=>{for(const s of[-1,1])ball(b,c,s*.036,y,z,.034,[1.25,.8,.5],{rz:s*.25})};
CUT.push('sweat','padding','overall','dobok','stripe','longpad','hood','track','kimjang','trench','suit','santa','dino','hanbok');
export function cut2(b,k,oc,tc,sk){const W='#fffaf0',J='#4a5578',D='#353a4c',sn={shoe:'#f6f1e6',sole:'#d9cfbd'},br={shoe:'#6b4634',sole:'#3f2a20'};
  if(k==='sweat')return cut(b,k,oc,tc,sk);
  if(k==='stripe'){hip(b,J);b.add(tb(BODY),W,0,0,0,S);for(const y of[.225,.285,.345,.405])ring(b,oc,y-.014,y+.014,.0035);band(b,W,.462,.026,.118,.112);return{pant:J,sleeve:W,cuff:oc,roll:lt(J,.45),...sn}}
  if(k==='padding'){hip(b,D);puffs(b,oc,.185,.435,3,.222,.180);band(b,dk(oc),.452,.050,.134,.128);b.cap('#f3eee2',.006,.20,0,.315,.206,{kd:0,rx:-.14});return{pant:D,sleeve:oc,cuff:dk(oc),puffy:1,...sn}}
  if(k==='longpad'){hip(b,D);puffs(b,oc,.055,.430,5,.232,.182);b.tor('#d8c3a2',.128,.044,0,.462,-.030,{rx:1.38,kd:5});ball(b,oc,0,.43,-.150,.125,[1.1,.75,.55]);b.cap(dk(oc,.3),.006,.31,0,.245,.217,{kd:0,rx:-.09});return{pant:D,sleeve:oc,cuff:dk(oc),puffy:1,...sn}}
  if(k==='hood'){hip(b,J);b.add(tb(BODY),oc,0,0,0,S);band(b,dk(oc),.205,.045,.184,.162);b.tor(oc,.118,.040,0,.452,-.012,{rx:1.36,kd:0});ball(b,oc,0,.425,-.150,.115,[1.1,.8,.6]);
    b.add(tb([[.235,.196,.174],[.245,.203,.181],[.30,.198,.177],[.312,.186,.165]],{a0:-.62,a1:.62,seg:18}),dk(oc,.10),0,0,0,S);for(const s of[-1,1]){b.cap(W,.0065,.070,s*.040,.395,.158,{kd:0,rx:-.22});ball(b,W,s*.040,.352,.169,.011)}return{pant:J,sleeve:oc,cuff:dk(oc),...sn}}
  if(k==='track'){hip(b,oc);b.add(tb(BODY),oc,0,0,0,S);band(b,W,.205,.030,.186,.164);band(b,oc,.460,.055,.120,.114);edge(b,W,[[.21,.196,.174],[.33,.187,.167],[.40,.165,.151],[.475,.130,.124]],0,.0065);return{pant:oc,sleeve:oc,cuff:W,side:W,...sn}}
  if(k==='kimjang'){const p='#7d5aa0',F=['#ffd23e','#ff9fbd','#fff6e4','#8fd49a'];hip(b,p);b.add(tb(grow(BODY,-.008)),W,0,0,0,S);puffs(b,oc,.20,.430,2,.220,.180);b.tor('#fff3df',.190,.024,0,.198,0,{rx:1.57,s:[1.04,.94,1],kd:5}).tor('#fff3df',.118,.026,0,.455,0,{rx:1.5,kd:5});
    [[-.60,.37],[.62,.35],[-.75,.255],[.55,.245],[1.5,.33],[-1.5,.30],[2.4,.36],[-2.4,.27],[3.1,.33],[2.2,.25]].forEach(([a,y],i)=>{const r=y>.315?.196:.216,x=Math.sin(a)*r,z=Math.cos(a)*(r-.014);for(let j=0;j<5;j++){const q=j*1.2566;ball(b,F[i%4],x+Math.cos(q)*.019*Math.cos(a),y+Math.sin(q)*.019,z-Math.cos(q)*.019*Math.sin(a),.014)}ball(b,i%4===0?'#fff6e4':'#ffc93c',x*1.03,y,z*1.03,.011)});
    b.cap('#fff3df',.011,.19,0,.315,.205,{kd:0,rx:-.12});return{pant:p,sleeve:W,cuff:W,shoe:'#f2a7bd',sole:'#fff6e4'}}
  if(k==='trench'){hip(b,D);b.add(tb(grow(BODY,-.006)),W,0,0,0,S);const R=[[.075,.262,.238],[.18,.232,.210],[.29,.198,.177],[.36,.190,.170],[.42,.160,.148],[.462,.130,.124]];
    wrap(b,oc,R,y=>y>.34?(y-.34)*3.6:.03,undefined,dk(oc),.006);band(b,dk(oc),.300,.036,.190,.169);b.box('#d9b25c',.046,.044,.014,0,.300,.190,{r:.008,kd:0});
    for(const s of[-1,1]){b.box(oc,.060,.105,.016,s*.070,.405,.150,{rz:s*.42,rx:-.28,ry:s*.25,r:.012,kd:0});for(const y of[.245,.345])ball(b,'#4a342a',s*.056,y,y<.3?.203:.176,.011,[1,1,.5])}return{pant:D,sleeve:oc,cuff:dk(oc),...br}}
  if(k==='suit'){hip(b,oc);b.add(tb(grow(BODY,-.006)),W,0,0,0,S);const R=grow([[.185,.196,.174],...BODY.slice(1,5)],.009);wrap(b,oc,R,y=>y>.29?(y-.29)*4.2:.02+(.29-y)*.5,undefined,dk(oc,.28),.0095);
    b.box(tc,.034,.030,.018,0,.432,.132,{r:.008,kd:0}).box(tc,.030,.105,.012,0,.365,.160,{rx:-.24,r:.006,kd:0});ball(b,dk(oc,.4),0,.272,.184,.010,[1,1,.5]);b.box(W,.040,.016,.010,.098,.372,.142,{ry:.55,rx:-.2,r:.003,kd:0});return{pant:oc,sleeve:oc,cuff:W,shoe:'#2c2630',sole:'#1b181e'}}
  if(k==='santa'){hip(b,oc);b.add(tb([[.17,.205,.184],...BODY]),oc,0,0,0,S);b.tor('#fffaf0',.196,.026,0,.178,0,{rx:1.57,s:[1.04,.94,1],kd:5}).tor('#fffaf0',.116,.030,0,.458,0,{rx:1.5,kd:5}).cap('#fffaf0',.016,.20,0,.31,.176,{rx:-.16,kd:5});band(b,'#2c2630',.285,.040,.194,.172);b.box('#ffd23e',.062,.054,.014,0,.285,.190,{r:.010,kd:0}).box('#2c2630',.034,.026,.018,0,.285,.190,{r:.005,kd:0});return{pant:oc,sleeve:oc,cuff:'#fffaf0',shoe:'#2c2630',sole:'#1b181e'}}
  if(k==='dino'){hip(b,oc);b.add(tb(grow(BODY,.008)),oc,0,0,0,S);b.add(tb(grow(BODY.slice(0,5),.013),{a0:-.62,a1:.62,seg:20}),'#fff1c4',0,0,0,S);for(const y of[.25,.30,.35])b.add(tb([[y-.004,rad(y,1)+.013,rad(y,2)+.013],[y,rad(y,1)+.017,rad(y,2)+.017],[y+.004,rad(y,1)+.013,rad(y,2)+.013]],{a0:-.45,a1:.45,seg:14,sub:2}),'#e6cc90',0,0,0,S);
    b.add(new T.ConeGeometry(.088,.26,18),oc,0,.185,-.235,{rx:-1.9,kd:0});for(const[y,z,q]of[[.42,-.150,.036],[.34,-.182,.044],[.26,-.200,.044],[.215,-.290,.034]])b.add(new T.ConeGeometry(q,q*1.9,12),'#ffd23e',0,y,z,{rx:-1.1,s:[.5,1,1],kd:0});return{pant:oc,sleeve:oc,cuff:dk(oc),shoe:oc,sole:'#fff1c4'}}
  if(k==='dobok'){hip(b,W);b.add(tb(grow(BODY,-.006)),sk,0,0,0,S);const R=[[.145,.212,.190],[.22,.204,.182],[.30,.192,.172],[.36,.182,.163],[.42,.160,.148],[.462,.130,.124]];wrap(b,W,R,y=>y>.36?(y-.36)*3.4:.0,undefined,'#2a2a32',.0095,.305);
    band(b,oc,.290,.038,.190,.170);b.box(oc,.040,.034,.022,0,.290,.186,{r:.010,kd:0});for(const s of[-1,1])b.box(oc,.030,.100,.012,s*.030,.232,.200,{rz:s*.32,r:.006,kd:0});return{pant:W,sleeve:W,cuff:W,wide:1,shoe:sk,sole:sk,bare:1}}
  if(k==='hanbok'){const p=dk(oc,.30);hip(b,p);b.add(tb(grow(BODY,-.006)),W,0,0,0,S);const R=[[.215,.208,.186],[.30,.194,.174],[.36,.182,.163],[.42,.160,.148],[.464,.130,.124]];wrap(b,oc,R,y=>y>.33?(y-.33)*2.9:.0,undefined,W,.0125);
    ball(b,tc,.020,.325,.180,.016);b.box(tc,.022,.120,.010,.038,.262,.192,{rz:.16,rx:-.04,r:.005,kd:0}).box(tc,.022,.090,.010,.008,.275,.193,{rz:-.10,rx:-.04,r:.005,kd:0});return{pant:p,sleeve:oc,cuff:W,wide:1,shoe:'#f6f1e6',sole:tc}}
  if(k==='overall'){hip(b,oc);b.add(tb(BODY),W,0,0,0,S);band(b,W,.462,.026,.118,.112);b.add(tb(grow([[.20,.188,.166],[.25,.194,.172],[.318,.186,.165]],.007)),oc,0,0,0,S);const R=[[.30,.188,.167],[.33,.184,.164],[.37,.175,.157],[.405,.160,.147]];b.add(tb(grow(R,.010),{a0:-.62,a1:.62,seg:18}),oc,0,0,0,S);edge(b,dk(oc),[[.404,.168,.155],[.408,.168,.155]],0,.002);
    for(const s of[-1,1]){const cv=new T.CatmullRomCurve3([V(s*.088,.392,.146),V(s*.100,.440,.100),V(s*.098,.462,.030),V(s*.088,.440,-.090),V(s*.060,.360,-.165),V(s*.045,.312,-.178)]);b.add(new T.TubeGeometry(cv,14,.013,5),oc,0,0,0,S);ball(b,'#ffd25a',s*.084,.386,.157,.014,[1,1,.55])}
    b.add(tb(grow([[.335,.183,.163],[.345,.181,.161],[.378,.172,.155]],.014),{a0:-.26,a1:.26,seg:8}),dk(oc,.10),0,0,0,S);return{pant:oc,sleeve:W,cuff:W,half:1,roll:lt(oc,.35),...sn}}
  return cut(b,k,oc,tc,sk)}
// 앞치마: 몸에 감기는 가슴판, 허리끈, 치마
export function apron3(b,ap,out){const p={padding:.050,longpad:.054,kimjang:.046,trench:.026,santa:.034,dobok:.036,hanbok:.030,dino:.018,overall:.016,varsity:.024,dress:.010,chefcoat:.030,suit:.022,hood:.022,track:.012}[out]||PAD[out]||.008,long=['longpad','trench','dress',...LONG].includes(out);
  const A=long?[[.325,.190,.170],[.25,.225,.208],[.17,.258,.246]]:[[.325,.188,.168],[.26,.200,.180],[.185,.205,.185],[.140,.206,.186]];
  b.add(tb(grow(A,p),{a0:-1.15,a1:1.15}),ap,0,0,0,S);for(const a of[-1.15,1.15])edge(b,dk(ap),grow(A,p),a,.006);
  b.add(tb(grow([[.31,.187,.167],[.36,.178,.160],[.412,.157,.145]],p+.002),{a0:-.58,a1:.58,seg:18}),ap,0,0,0,S);
  for(const s of[-1,1])b.add(new T.TubeGeometry(new T.CatmullRomCurve3([V(s*.088,.408,.128+p),V(s*.100,.448,.060+p*.5),V(s*.075,.475,-.040),V(0,.475,-.090)]),10,.008,5),dk(ap),0,0,0,S);
  band(b,dk(ap),.318,.026,.182+p,.162+p);bowB(b,dk(ap),.318,-.178-p);
  b.add(tb(grow(long?[[.215,.240,.225],[.265,.219,.201]]:[[.190,.205,.185],[.245,.201,.181]],p+.004),{a0:-.36,a1:.36,seg:10}),dk(ap,.12),0,0,0,S)}
export {S,tb,dk,lt,BODY,grow,band,hip,edge,rad,ring,wrap,puffs,ball,bowB};
