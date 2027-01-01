// 제미나이로 그린 음식 그림을 입체에 입힘. 그림 한 장(a/food.webp)과 자리·윤곽·높낮이(fa.json)
import * as T from 'three';
import {Mk,ownGeo,blGeo,foamTex} from './models.js';
import FA from './fa.json';
const S=2048,PI=Math.PI,rn=i=>{const x=Math.sin(i*91.7+3.3)*43758.5453;return x-Math.floor(x)};
const uv=(n,u,v)=>{const[x,y,w,h]=FA[n].r;return[(x+u*w)/S,1-(y+v*h)/S]};
const HB={};const hb=n=>HB[n]||(HB[n]=Uint8Array.from(atob(FA[n].h),c=>c.charCodeAt(0)));
// P 점, U 그림 자리, I 세모 → 한 조각
function push(m,P,U,I,o={}){const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();const q=g.toNonIndexed(),n=I.length,t=new Float32Array(n*2);for(let i=0;i<n;i++){t[i*2]=U[I[i]*2];t[i*2+1]=U[I[i]*2+1]}return pushG(m,q,t,o)}
function pushG(m,q,t,o){const n=q.attributes.position.count,c=new T.Color(o.c||'#ffffff'),C=new Float32Array(n*3);for(let i=0;i<n;i++){C[i*3]=c.r;C[i*3+1]=c.g;C[i*3+2]=c.b}q.setAttribute('color',new T.BufferAttribute(C,3));q.setAttribute('k',new T.BufferAttribute(new Float32Array(n).fill(o.mt?9:8),1));q.setAttribute('tu',new T.BufferAttribute(t,2));
  q.applyMatrix4(new T.Matrix4().compose(new T.Vector3(o.x||0,o.y||0,o.z||0),new T.Quaternion().setFromEuler(new T.Euler(o.rx||0,o.ry||0,o.rz||0,'YXZ')),new T.Vector3(o.s||1,o.s||1,o.s||1)));m.g.push(q);return m}
// 윤곽대로 볼록하게. w 가로, h 두께, p 클수록 납작한 윗면
export function piece(m,n,o={}){const d=FA[n],w=o.w||.3,D=o.d||w/d.w,h=o.h||.08,p=o.p||2.4,N=d.o.length-1,J=12,P=[],U=[],I=[];
  for(let i=0;i<=N;i++){const[a,b]=d.o[i],c=(a+b)/2,r=(b-a)/2,xn=i/N*2-1,e=Math.pow(Math.max(0,1-Math.pow(Math.abs(xn),o.e||5)),1/2.2);for(let j=0;j<=J;j++){const t=-Math.cos(j/J*PI),v=c+t*r,y=h*e*Math.pow(Math.max(0,1-Math.pow(Math.abs(t),p)),1/p)+(o.bend?o.bend*(1-xn*xn):0);P.push(xn*w/2,y,(v-.5)*D);U.push(...uv(n,.5+xn*.492,.5+(v-.5)*.984))}}
  for(let i=0;i<N;i++)for(let j=0;j<J;j++){const a=i*(J+1)+j,b=a+J+1;I.push(a,a+1,b,b,a+1,b+1)}
  if(o.two){const q=P.length/3;for(let i=0;i<q;i++){P.push(P[i*3],-P[i*3+1]*.9,P[i*3+2]);U.push(U[i*2],U[i*2+1])}for(let i=0,L=I.length;i<L;i+=3)I.push(I[i]+q,I[i+2]+q,I[i+1]+q)}
  return push(m,P,U,I,o)}
// 그릇째 둥근 요리. prof(t) 반지름 0~1 자리의 높이, amp 그림 높낮이
export function disc(m,n,o={}){const R=22,C=64,H=hb(n),r=o.r||.3,f=o.f||(()=>0),am=o.a??.03,lim=o.l||.84,uk=o.k||1,P=[],U=[],I=[];
  for(let i=0;i<=R;i++)for(let j=0;j<=C;j++){const t=i/R,a=j/C*PI*2,hh=H[Math.round(i*uk)*C+j%C]/255;P.push(Math.cos(a)*t*r,f(t)+(t<lim?am*hh*Math.min(1,(lim-t)*9):0),Math.sin(a)*t*r);U.push(...uv(n,.5+Math.cos(a)*t*uk*.488,.5+Math.sin(a)*t*uk*.488))}
  for(let i=0;i<R;i++)for(let j=0;j<C;j++){const a=i*(C+1)+j,b=a+C+1;I.push(a,a+1,b,b,a+1,b+1)}return push(m,P,U,I,o)}
// 이미 있는 모형에 질감을 입힘. sel(r,g,b)가 참인 면만, c 는 곱할 색
export function skin(m,geo,n,o={}){let g=geo.index?geo.toNonIndexed():geo.clone();for(const k of Object.keys(g.attributes))if(!['position','normal','color','k','tu'].includes(k))g.deleteAttribute(k);const N=g.attributes.position.count,p=g.attributes.position.array;
  if(!g.attributes.color)g.setAttribute('color',new T.BufferAttribute(new Float32Array(N*3).fill(1),3));if(!g.attributes.k)g.setAttribute('k',new T.BufferAttribute(new Float32Array(N),1));if(!g.attributes.tu)g.setAttribute('tu',new T.BufferAttribute(new Float32Array(N*2),2));
  const c=g.attributes.color.array,k=g.attributes.k.array,t=g.attributes.tu.array,nm=g.attributes.normal.array,tc=new T.Color(o.c||'#ffffff');g.computeBoundingBox();const B0=g.boundingBox;let l=[9,9,9,-9,-9,-9],av=0,ct=0;const ok=[];
  for(let i=0;i<N;i+=3){let r=0,G=0,b=0;for(let j=0;j<3;j++){r+=c[(i+j)*3]/3;G+=c[(i+j)*3+1]/3;b+=c[(i+j)*3+2]/3}const q=!o.sel||o.sel(r,G,b,...[0,1,2].map(j=>((p[i*3+j]+p[i*3+3+j]+p[i*3+6+j])/3-B0.min.getComponent(j))/Math.max(1e-6,B0.max.getComponent(j)-B0.min.getComponent(j))));ok.push(q);if(q){for(let j=0;j<9;j++){l[j%3]=Math.min(l[j%3],p[i*3+j]);l[3+j%3]=Math.max(l[3+j%3],p[i*3+j])}av+=(r+G+b)/3;ct++}}
  av/=ct||1;const ex=(o.ext||Math.max(l[3]-l[0],l[4]-l[1],l[5]-l[2]))||1,mid=[0,1,2].map(j=>(l[j]+l[3+j])/2);
  for(let i=0;i<N;i+=3)if(ok[i/3]){const a=[0,1,2].map(j=>Math.abs(nm[i*3+j]+nm[i*3+3+j]+nm[i*3+6+j])),x=a[1]>=a[0]&&a[1]>=a[2]?[0,2]:a[0]>=a[2]?[2,1]:[0,1];if(o.dome){const cx=mid[0],cz=mid[2],rr=Math.max(l[3]-l[0],l[5]-l[2])/2,hh=l[4]-l[1]||1;for(let j=0;j<3;j++){const q=i+j,X=p[q*3]-cx,Z=p[q*3+2]-cz,e=Math.hypot(X,Z)||1e-6,d=Math.min(1,(e/rr)*.62+(l[4]-p[q*3+1])/hh*.36),[u,v]=uv(n,.5+X/e*d*.47,.5+Z/e*d*.47);t[q*2]=u;t[q*2+1]=v}}
    for(let j=0;j<3;j++){const q=i+j,w=e=>{let u=(p[q*3+e]-mid[e])/ex+.5;return Math.max(.01,Math.min(.99,u))};if(!o.dome){const[u,v]=uv(n,w(x[0]),w(x[1]));t[q*2]=u;t[q*2+1]=v}const s=Math.min(1.35,1+((c[q*3]+c[q*3+1]+c[q*3+2])/3/(av||1)-1)*(o.ao??.35));c[q*3]=tc.r*s;c[q*3+1]=tc.g*s;c[q*3+2]=tc.b*s;k[q]=o.mt?9:8}}
  g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(o.x||0,o.y||0,o.z||0),new T.Quaternion().setFromEuler(new T.Euler(o.rx||0,o.ry||0,o.rz||0)),new T.Vector3(o.s||1,o.s||1,o.s||1)));m.g.push(g);return m}
const hue=(r,g,b)=>{const M=Math.max(r,g,b),d=M-Math.min(r,g,b);if(d<1e-4)return[0,0,M];const h=M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4;return[h*60,d/M,M]};
const cyl=(m,c,a,b,h,x,y,z,o)=>m.cyl(c,a,b,h,x,y+h/2,z,{kd:7,seg:36,...o});
const lathe=(m,c,P,x=0,y=0,z=0,o={})=>m.add(new T.LatheGeometry(P.map(q=>new T.Vector2(...q)),o.seg||44),c,x,y,z,{kd:o.kd??7,...o});
// 그릇 옆면
const bowlF=(r,H)=>t=>t<.80?H*.66:t<.94?H*(.66+.34*Math.pow((t-.80)/.14,.8)):H*(1-.10*((t-.94)/.06)**2),plateF=r=>t=>t<.72?.020:t<.97?.020+(t-.72)/.25*.034:.054-(t-.97)*.25;
const side=(m,r,H,c,kd)=>lathe(m,c,[[0,0],[r*.52,0],[r*.56,.012],[r*.80,H*.42],[r*.96,H*.84],[r*.999,H*.91]],0,0,0,{kd:kd??7}),
 pls=(m,r,c)=>lathe(m,c,[[0,0],[r*.62,0],[r*.66,.010],[r*.98,.044],[r*.999,.047]]);
const bowlD=(n,r,H,a,c,kd)=>m=>disc(side(m,r,H,c||FA[n].c,kd),n,{r,f:bowlF(r,H),a,l:.80}),plateD=(n,r,a,c)=>m=>disc(pls(m,r,c||'#f2efe8'),n,{r,f:plateF(r),a,l:.86});
const plate=(m,r=.30,x=0,z=0)=>lathe(m,'#ffffff',[[0,.006],[r*.72,.006],[r*.98,.034],[r,.040],[r*.96,.044],[r*.70,.018],[0,.018]],x,0,z).tor('#6fa8d8',r*.90,.006,x,.037,z,{rx:1.57,seg:44,kd:7}),
 iron=(m,r=.33,a=1,b=.8)=>m.cyl('#2b2f38',r,r*.9,.045,0,.022,0,{s:[a,1,b],seg:40,kd:6}).tor('#4b515c',r,.014,0,.046,0,{rx:1.57,s:[a,b,1],seg:44,kd:6});
// ── 김밥: 옆은 김, 위는 그림
export const kimS=(m,n,x,y,z,o={})=>{const r=o.r||.078,h=o.h||.050,a=new Mk;a.cyl('#26382c',r,r,h,0,0,0,{seg:30,kd:7});const q=new Mk;skin(q,a.g[0],'s_gim',{mt:1,ao:0});disc(q,n,{r:r*1.0,y:h/2+.0005,a:.012,l:.97,f:t=>t>.93?-.006*((t-.93)/.07)**2:0});disc(q,n,{r:r,y:-h/2-.0005,a:0,rx:PI,l:.97});
  for(const g of q.g){g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(o.rx||0,o.ry||0,o.rz||0,'YXZ')),new T.Vector3(1,1,1)));m.g.push(g)}return m};
const kimP=n=>m=>{lathe(m,'#e9d2a6',[[0,.004],[.26,.004],[.305,.030],[.312,.036],[.300,.040],[.25,.016],[0,.016]],0,0,0,{kd:1,s:[1.12,1,.86]}).tor('#b98a52',.306,.007,0,.036,0,{rx:1.57,s:[1.12,.86,1],seg:44,kd:1});
  const L=[[-.19,-.085],[-.065,-.095],[.065,-.090],[.19,-.085],[-.13,.055],[0,.050],[.13,.055]];L.forEach(([x,z],i)=>kimS(m,n,x,i<4?.072:.056,z,{rx:i<4?.42:.10,ry:(rn(i)-.5)*.5,r:.074}));return m};
// ── 등록: 완성된 음식
const D={
 tbk:bowlD('tbk',.32,.105,.040,'#3f9a78'),ramen:bowlD('ramen',.30,.165,.034,'#2c2a2c'),ramen_cheese:m=>piece(bowlD('ramen',.30,.165,.034,'#2c2a2c')(m),'p_chz',{w:.20,h:.012,p:6,e:12,x:.075,y:.128,z:.075,ry:.5}),
 ramenjp:bowlD('ramenjp',.31,.165,.036,'#b93427'),bibimbap:bowlD('bibimbap',.30,.150,.050,'#33322f',6),gopch:bowlD('gopch',.33,.120,.048,'#242428',6),cheolu:bowlD('cheolu',.33,.080,.050,'#26272b',6),
 jeon:m=>disc(pls(m,.33,'#d9b47c'),'jeon',{r:.33,f:plateF(.33),a:.030,l:.90}),pasta:plateD('pasta',.33,.075),donkas:plateD('donkas',.35,.070),sundae:plateD('sundae',.33,.058),karaage:plateD('karaage',.33,.095),tomsl:plateD('tomsl',.33,.034),
 gimbap:kimP('gimbap'),gimbap_cheese:kimP('gimbap_cheese'),gimbap_tuna:kimP('gimbap_tuna'),gimbap_mayo:kimP('gimbap_mayo'),
 pizza:m=>piece(m,'p_pizza',{w:.30,h:.030,p:7,e:12}),
 steak:m=>piece(iron(m,.34,1.1,.84),'p_steak',{w:.46,h:.085,p:3.4,y:.045,z:-.01}),
 omurice:m=>piece(plate(m,.33),'p_omu',{w:.44,h:.135,p:2.1,e:3.4,y:.022}),
 waffle:m=>piece(plate(m,.31),'p_waffle',{w:.44,h:.050,p:8,e:9,y:.022}).sph('#fffaf0',.052,.07,.088,-.06,{s:[1,.62,1],seg:18,kd:7}).sph('#fffdf6',.034,.072,.118,-.058,{s:[1,.7,1],seg:14,kd:7}),
 croissant:m=>piece(m,'p_croi',{w:.36,h:.12,p:2.1,e:4}),
 gimari:m=>{plate(m,.31);[[-.10,-.10],[.09,-.07],[-.08,.05],[.10,.09]].forEach(([x,z],i)=>piece(m,'p_gma',{w:.25,h:.075,p:2,e:6,x,y:.026+(i%2)*.006,z,ry:.45+(rn(i)-.5)*.2}));return m},
 shrimp:m=>piece(m,'p_tem',{w:.36,h:.085,p:2.1,e:5}),
 liver:m=>{plate(m,.30);[[-.11,-.09,.1],[.04,-.11,.3],[.14,-.02,-.4],[-.12,.06,.4],[.02,.05,-.2]].forEach(([x,z,a],i)=>piece(m,'p_liv',{w:.20,h:.030,p:5,e:7,x,y:.022+(i%2)*.016,z,ry:a}));m.sph('#ffe3e0',.038,.14,.036,.13,{s:[1,.5,1],seg:14,kd:7});for(let i=0;i<14;i++)m.sph(i%3?'#ffffff':'#c8402a',.005,.14+Math.cos(i*2.4)*.028,.052,.13+Math.sin(i*2.4)*.028,{seg:5,seg2:4,kd:7});return m},
 hotdog:m=>piece(m,'p_hdg',{w:.36,h:.105,p:2.6,e:7,ry:-.42}),
 chicken:m=>{plate(m,.32);[[-.07,-.10,.15],[.06,.0,-.5],[-.08,.10,.5]].forEach(([x,z,a],i)=>piece(m,'p_dru',{w:.34,h:.115,p:2.1,e:4.5,x,y:.024+(i===1?.045:0),z,ry:a}));return m},
 cake:m=>{plate(m,.27);const a=new Mk,w=.34,h=.17,d=.20,n='p_cake',P=[],U=[],I=[],q=(A,u)=>{const b=P.length/3;for(const v of A)P.push(...v);for(const v of u)U.push(...uv(n,...v));I.push(b,b+1,b+2,b,b+2,b+3)};const x0=-w/2,x1=w/2,y0=.02,y1=.02+h,z1=.10,zt=-.10,u=[[.02,.985],[.93,.985],[.93,.36],[.02,.36]],cr=[[.80,.40],[.86,.40],[.86,.44],[.80,.44]];
  q([[x0,y0,z1],[x1,y0,z1-.02],[x1,y1,z1-.02],[x0,y1,z1]],u);q([[x1,y0,zt+.05],[x0,y0,z1],[x0,y1,z1],[x1,y1,zt+.05]].map(v=>v),u.map(([a,b])=>[.95-a,b]));q([[x1,y0,z1-.02],[x1,y0,zt+.05],[x1,y1,zt+.05],[x1,y1,z1-.02]],cr);q([[x0,y1,z1],[x1,y1,z1-.02],[x1,y1,zt+.05],[x0,y1,z1]],cr);push(m,P,U,I,{x:.0});
  m.sph('#fffaf2',.046,.09,y1+.014,.03,{s:[1.1,.6,1.1],seg:18,kd:7});return piece(m,'p_berry',{w:.085,h:.040,two:1,p:2,e:3,x:.09,y:y1+.062,z:.03,rx:1.2,ry:.3})},
 donut:m=>{const n='p_donut',P=[],U=[],I=[],A=44,B=16,R=.112,r=.062;for(let i=0;i<=A;i++)for(let j=0;j<=B;j++){const a=i/A*PI*2,b=j/B*PI*2,q=R+Math.cos(b)*r;P.push(Math.cos(a)*q,.055+Math.sin(b)*r*.85,Math.sin(a)*q);const k=Math.sin(b)>-.15?q:R+Math.cos(b)*r*1.0;U.push(...uv(n,.5+Math.cos(a)*Math.min(.97,k/(R+r))*.49,.5+Math.sin(a)*Math.min(.97,k/(R+r))*.49))}for(let i=0;i<A;i++)for(let j=0;j<B;j++){const a=i*(B+1)+j,b=a+B+1;I.push(a,a+1,b,b,a+1,b+1)}return push(m,P,U,I)},
 mandu:m=>{lathe(m,'#c9964f',[[0,0],[.295,0],[.305,.02],[.305,.10],[.290,.104],[.285,.05],[0,.046]],0,0,0,{kd:3});for(const y of[.03,.075])m.tor('#8f5f2c',.306,.006,0,y,0,{rx:1.57,seg:44,kd:0});[[-.11,-.12],[.11,-.12],[-.14,.03],[.10,.035],[-.03,.16]].forEach(([x,z],i)=>piece(m,'p_mnd',{w:.215,h:.085,p:2.1,e:4,x,y:.048,z,ry:(rn(i)-.5)*.5}));return m},
 samg:m=>{iron(m,.33,1.1,.86);[[-.02,-.16,.05],[.02,-.06,-.06],[-.03,.05,.04],[.03,.15,-.05]].forEach(([x,z,a])=>piece(m,'p_bac',{w:.44,h:.020,p:6,e:14,x,y:.046,z,ry:a,bend:.012}));return m},
};
const stick=(n,k)=>m=>{m.cyl('#d9a35e',.0085,.0085,.60,0,.05,0,{seg:10,kd:3});for(let i=0;i<4;i++)piece(m,n,{w:k?.098:.112,h:.052,two:1,p:2,e:2.6,y:-.02+i*.094+(k?0:0),rx:PI/2,ry:0,z:0});return m};D.tang=stick('p_berry',0);D.tang_grape=stick('p_grp',1);
const noise=(a,b)=>Math.sin(a*3+b)*.5+Math.sin(a*7.3+b*2.1)*.3+Math.sin(a*13.1+b*3.7)*.2;
export const foamGeo=(R,h,sd=0,drip=0,C=54,N=12)=>{const P=[],U=[],I=[];for(let i=0;i<=N;i++)for(let j=0;j<=C;j++){const a=j/C*PI*2,t=i/N,n=noise(j/C*PI*2*1,sd),edge=t>.80?(t-.80)/.20:0,r=R*(t<.8?t/.8*.97:.97+.05*Math.sin(Math.min(1,edge*1.4)*PI/2))*(1+.012*n),y=t<.8?h*Math.sqrt(1-Math.pow(t/.8,2)*.72)+h*.10*noise(a*2+t*9,sd+t*5):h*.53-edge*(h*.55+drip*Math.max(0,.35+.9*noise(a*1.0,sd+2)))+h*.05*n;P.push(Math.cos(a)*r,y,Math.sin(a)*r);U.push(.5+Math.cos(a)*(t*.5),.5+Math.sin(a)*(t*.5))}for(let i=0;i<N;i++)for(let j=0;j<C;j++){const a=i*(C+1)+j,b=a+C+1;I.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return g};
export const mug=(m,x,z,f,fo,ry=0)=>{const R=.118,H=.30,q=new Mk,rot=new T.Matrix4().makeRotationY(ry).setPosition(x,0,z),N=10;
  lathe(q,'#e3f0f4',[[0,0],[R*1.05,0],[R*1.10,.010],[R*1.08,.040],[0,.040]]);
  if(f>0){const L=8;for(let i=0;i<L;i++){const a=.040+(H*.97-.040)*f*i/L,b=.040+(H*.97-.040)*f*(i+1)/L,c='#'+new T.Color('#ffc43a').lerp(new T.Color('#ee8a0c'),1-i/(L-1)).getHexString();q.add(new T.CylinderGeometry(R*1.0,R*1.0,b-a+.0006,40,1,true),c,0,(a+b)/2,0,{kd:7})}q.cyl('#ffcf52',R*.99,R*.99,.002,0,.040+(H*.97-.040)*f,0,{seg:36,kd:7});
    for(let i=0;i<34;i++){const a=i*2.4,y=.055+rn(i)*(H*.9-.05)*f;q.sph('#ffe9a0',.0042+rn(i+3)*.003,Math.cos(a)*R*1.002,y,Math.sin(a)*R*1.002,{seg:6,seg2:4,kd:7})}}else q.add(new T.CylinderGeometry(R,R,H*.97-.04,40,1,true),'#d5e6ec',0,.04+(H*.97-.04)/2,0,{kd:7});
  for(let i=0;i<N;i++){const a=i/N*PI*2+.3;q.cap(f>0?'#ffe08a':'#f4fbfd',.0055,H*.60,Math.cos(a)*R*1.03,H*.48,Math.sin(a)*R*1.03,{kd:7})}
  q.tor('#f2fafc',R*1.02,.008,0,H,0,{rx:1.57,seg:40,kd:7});q.add(new T.TorusGeometry(.072,.0165,12,26,PI*1.16),'#e6f3f7',R*1.00,H*.50,0,{rz:-PI/2-.25,s:[1,.86,1],kd:7});
  if(fo>0){const y0=.040+(H*.97-.040)*f,h=.030+.075*Math.min(1.1,fo);if(f>=1){const g=foamGeo(R*1.05,h,1.7+x*3,fo>1?.11:.02);skin(q,g,'s_foam',{dome:1,ao:0,y:H-.012,mt:1});for(let i=0;i<(fo>1?15:8);i++){const a=i*2.4,e=R*.78*Math.sqrt((i+.4)/15);q.sph('#fffdf6',.011+.010*rn(i),Math.cos(a)*e,H+h*.80-(e/R)**2*h*.30,Math.sin(a)*e,{s:[1,.55,1],seg:10,seg2:7,kd:7})}}else{const b=new Mk;b.add(new T.CylinderGeometry(R*1.004,R*1.004,h*.7,40,1,false),'#ffffff',0,0,0);skin(q,b.g[0],'s_foam',{ao:0,y:y0+h*.35,mt:1,c:'#fffaf0'})}}
  for(const g of q.g){g.applyMatrix4(rot);m.g.push(g)}return m};
D.beer=m=>mug(mug(m,-.15,-.06,1,1.1,.5),.15,.07,1,1.1,0);
[[0,0],[.35,.15],[.7,.25],[.96,.35],[1,.7],[1,1.1]].forEach(([f,fo],i)=>{D['br_'+i]=m=>mug(m,0,0,f,fo,0)});
export const own=()=>{foamTex.r=FA.s_foam.r;for(const k in D)ownGeo(k,D[k])};
// 냄비·철판 안에 담긴 음식만(그릇 테두리 빼고), 조각을 둥글게 붙인 피자 한 판
export const inner=(m,n,r,y,a=.03,k=.78)=>disc(m,n,{r,y,a,k,l:.99});
export const pie=(m,R,h)=>{const c='#'+new T.Color('#fff4d8').lerp(new T.Color('#ffffff'),h).getHexString();m.cyl('#d9964a',R*.96,R*.94,.016,0,.008,0,{seg:40,kd:7});for(let i=0;i<8;i++){const a=i*PI/4;piece(m,'p_pizza',{w:R*.80,d:R*1.0,h:.040,p:7,e:12,y:.012+(i%2)*.0006,x:-Math.sin(a)*R*.5,z:-Math.cos(a)*R*.5,ry:a,c})}return m};
export {D as FOOD,uv,plate,iron,bowlF};
// 블렌더 모형 몇 가지는 모양은 두고 겉만 바꿈: [이름, [고르기, 질감, 더하기]...]
const brown=(a,b,s,v0,v1)=>(r,g,b_)=>{const[h,S_,V]=hue(r,g,b_);return h>=a&&h<=b&&S_>=s&&V>=v0&&V<=v1};
const bunS=(r,g,b)=>{const[h,S_,V]=hue(r,g,b);return h>=15&&h<=28&&S_>=.42&&V>=.20},pat=brown(0,40,.4,0,.21),fr=brown(10,48,.45,.08,1),box=(a,b,c,d)=>(r,g,b_,x,y,z)=>{const[h,S_]=hue(r,g,b_);return(h<=a||h>=350)&&S_>=.6&&y<.62&&z>.12&&z<.86},fx=(r,g,b,x,y,z)=>fr(r,g,b)&&y<.62&&z>.10&&z<.90;
export const SK={burger:[[pat,'s_patty'],[bunS,'s_bun',{dome:1,mt:0}]],bk_bt:[[bunS,'s_bun',{dome:1,mt:0}]],bk_bb:[[bunS,'s_bun',{dome:1,mt:0}]],bk_p1:[[null,'s_patty',{dome:1,mt:0}]],cheesest:[[brown(15,50,.35,.2,1),'s_panko']],softcone:[[brown(15,45,.45,.1,.9),'s_waf']],tornado:[[brown(20,60,.3,.2,1),'s_fry',{c:'#ffe2a8'}]],fries:[[brown(25,60,.4,.3,1),'s_fry',{c:'#ffd98a'}]],
 ck_fri:[[fx,'s_fried']],ck_yang:[[box(20),'s_yang',{mt:0}]],ck_soy:[[fx,'s_fried',{c:'#b87038',mt:0}]],ck_half:[[box(9),'s_yang',{mt:0}],[fx,'s_fried']],cp_fri:[[fr,'s_fried']],cp_yang:[[brown(0,22,.6,.05,1),'s_yang',{mt:0}]],cp_soy:[[fr,'s_fried',{c:'#b87038',mt:0}]],cp_half:[[brown(0,9,.6,.05,1),'s_yang',{mt:0}],[fr,'s_fried']],
 cw_1:[[fr,'s_fried']],ct_1:[[fr,'s_fried']],cw_2:[[brown(0,22,.6,.05,1),'s_yang',{mt:0}]],ct_2:[[brown(0,22,.6,.05,1),'s_yang',{mt:0}]],cw_3:[[fr,'s_fried',{c:'#b87038',mt:0}]],ct_3:[[fr,'s_fried',{c:'#b87038',mt:0}]],cd_1:[[fr,'s_fried']],hd_b:[[bunS,'s_bun',{dome:1,mt:0}]]};
export function reskin(n,g){const L=SK[n];if(!L)return g;let q=g;for(const[sel,sw,o]of L){const m=new Mk;skin(m,q,sw,{sel,mt:1,...o});q=m.g[0]}const c=q.attributes.position.count;q.setIndex([...Array(c).keys()]);return q}
