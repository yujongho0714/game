// 붕어빵 포장마차 새 음식과 재료(a/rb.bin, a/rb.webp, rb.json). 게임을 켠 뒤 뒤에서 받아 오고, 다 오면 옛 모형과 바꿈. 못 받으면 옛 모형 그대로
import * as T from 'three';
import RB from './rb.json';
export const rbTex={value:null};const G={},Q=30000;let buf=null,p=null;
export const rbHas=n=>!!(RB[n]&&buf);
export const rbLoad=()=>p||(p=Promise.all([fetch('a/rb.bin?'+Object.values(RB).reduce((n,q)=>n+q.v,0)).then(r=>{if(!r.ok)throw Error('rb');return r.arrayBuffer()}),new T.TextureLoader().loadAsync('a/rb.webp?'+Object.values(RB).reduce((n,q)=>n+q.c,0))]).then(([b,t])=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;rbTex.value=t;buf=b;return 1}).catch(e=>{p=null;console.warn(e);return 0}));
export function rbGeo(n){if(G[n])return G[n];const d=RB[n],V=d.v,R=Math.ceil(Object.keys(RB).length/8),P=new Int16Array(buf,d.p,V*3),N=new Int8Array(buf,d.n,V*3),U=new Uint16Array(buf,d.u,V*2),C=new Int16Array(buf,d.q,V*2),K=new Int8Array(buf,d.k,V),g=new T.BufferGeometry,F=k=>new Float32Array(V*k),a=F(3),b=F(3),u=F(2),m=F(3);
  for(let i=0;i<V;i++){for(let j=0;j<3;j++){a[i*3+j]=P[i*3+j]/Q;b[i*3+j]=N[i*3+j]/127}u[i*2]=(d.t%8+U[i*2]/65535)/8;u[i*2+1]=1-(Math.floor(d.t/8)+U[i*2+1]/65535)/R;m[i*3]=C[i*2]/Q;m[i*3+1]=C[i*2+1]/Q;m[i*3+2]=K[i]}
  const S=(k,x,c)=>g.setAttribute(k,new T.BufferAttribute(x,c));S('position',a,3);S('normal',b,3);S('color',F(3).fill(1),3);S('k',F(1).fill(11),1);S('tu',u,2);S('mv',m,3);g.setIndex(new T.BufferAttribute(new Uint16Array(buf,d.i,d.c),1));g.userData.rf=1;return G[n]=g}
// 붕어빵: 맛마다 겉빛이 조금씩 다름
const TINT={bean:[1,1,1],custard:[1.16,1.13,.98],sweet:[.90,.72,1.05],pz:[1.10,.80,.68],burnt:[.11,.13,.18]},TG={};
export function fishGeo(f,raw){if(raw)return rbGeo('fish4r');f=TINT[f]?f:'bean';if(TG[f])return TG[f];const g=rbGeo('fish4').clone(),c=g.attributes.color.array,t=TINT[f];for(let i=0;i<c.length;i+=3){c[i]=t[0];c[i+1]=t[1];c[i+2]=t[2]}return TG[f]=g}
export const oozeGeo=f=>rbGeo('ff_'+(TINT[f]?f:'bean'));
// 속 통과 반죽 통: 옛 내용물 면만 걷어내고 새 내용물을 얹음
const HP={bean:.655,custard:.655,sweet:.655,pz:.655,batter:.690},CUT={};
export function fillTop(t,g,mat){if(!HP[t]||!rbHas('hp_'+t))return g;const m=g.children.find(o=>o.isMesh&&o.geometry.index);if(!m)return g;if(!CUT[t]){const o=m.geometry,P=o.attributes.position.array,I=o.index.array,K=[],lim=t==='batter'?.318:.345,y0=t==='batter'?.668:.60;for(let i=0;i<I.length;i+=3){let y=9,r=0;for(let j=0;j<3;j++){const v=I[i+j]*3;y=Math.min(y,P[v+1]);r=Math.max(r,Math.hypot(P[v],P[v+2]))}if(!(y>y0&&r<lim)&&!(t==='batter'&&y>.74))K.push(I[i],I[i+1],I[i+2])}const q=o.clone();q.setIndex(K);CUT[t]=q}m.geometry=CUT[t];const h=new T.Mesh(rbGeo('hp_'+t),mat);h.castShadow=h.receiveShadow=true;h.position.y=HP[t];g.add(h);return g}
// 살아 있는 느낌: 꼬치는 국물에서 흔들, 반죽은 숨 쉬듯 부풂, 굽는 붕어빵은 들썩
export function alive(e,a,tm,dt,puff){const u=e.g.userData;if(!buf)return;
  if(u.sk&&(a.t==='oden'||a.t==='spicy'))u.sk.forEach((m,i)=>{if(m.r0==null)m.r0=m.rotation.z;m.rotation.z=m.r0+Math.sin(tm*1.7+i*1.9)*.045;m.position.y=.75+Math.sin(tm*2.3+i*2.4)*.012});
  if(a.t==='hotteok'&&'abc'.includes(a.st)&&u.food.children[0]){u.food.children[0].children.forEach((o,i)=>{const s=1+.05*Math.sin(tm*3.1+i*2)+.012*Math.sin(tm*23+i*5);o.scale.y=s;o.scale.x=o.scale.z=1+(1-s)*.25});if(Math.random()<dt*7){const s=Math.random()*6.28,i=Math.random()*3|0;puff([-.27,0,.27][i]+Math.cos(s)*.12,.60,[.13,.20,.13][i]+Math.sin(s)*.12,{op:.9,sz:.03+Math.random()*.03,l:.3,v:.25,c:'#fff0c0'})}}
  if(a.t==='mold'&&(a.st==='a'||a.st==='b')&&u.food.children[0]){const o=u.food.children[0];o.scale.y=1+.03*Math.sin(tm*4)+.008*Math.sin(tm*27)}
  if((a.t==='tteok')&&'amb'.includes(a.st)&&Math.random()<dt*9)puff((Math.random()-.5)*.6,.64,(Math.random()-.5)*.5,{op:.85,sz:.03+Math.random()*.045,l:.34,v:.10,c:['#ff7a3e','#ffb184'][Math.random()*2|0]})}
