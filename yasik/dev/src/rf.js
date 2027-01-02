// 진짜 같은 음식(tools/real → a/rf.bin, a/rf.webp): 조각마다 움직임 표시(mv: 가운데 x,z, 종류 1 국물 2 조각 3 면 4 고명, 식은 음식은 음수)
import * as T from 'three';
import RF from './rf.json';
let buf=null;export const rfTex={value:null},rfT={value:0};const G={},Q=60000;
export const rfHas=n=>!!(RF[n]&&buf);
let p=null;export const rfLoad=()=>p||(p=Promise.all([fetch('a/rf.bin?'+Object.values(RF).reduce((n,q)=>n+q.v,0)).then(r=>{if(!r.ok)throw Error('rf');return r.arrayBuffer()}),new T.TextureLoader().loadAsync('a/rf.webp?'+Object.values(RF).reduce((n,q)=>n+q.c,0))]).then(([b,t])=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;rfTex.value=t;buf=b}).catch(e=>{p=null;console.warn(e)}));
export function rfGeo(n){if(G[n])return G[n];const d=RF[n],V=d.v,P=new Int16Array(buf,d.p,V*3),N=new Int8Array(buf,d.n,V*3),U=new Uint16Array(buf,d.u,V*2),C=new Int16Array(buf,d.q,V*2),K=new Int8Array(buf,d.k,V),g=new T.BufferGeometry,im=rfTex.value.image,R=im.height/320,F=(k)=>new Float32Array(V*k),a=F(3),b=F(3),u=F(2),m=F(3);
  for(let i=0;i<V;i++){for(let j=0;j<3;j++){a[i*3+j]=P[i*3+j]/Q;b[i*3+j]=N[i*3+j]/127}u[i*2]=(d.t%8+U[i*2]/65535)/8;u[i*2+1]=1-(Math.floor(d.t/8)+U[i*2+1]/65535)/R;m[i*3]=C[i*2]/Q;m[i*3+1]=C[i*2+1]/Q;m[i*3+2]=K[i]}
  const S=(k,x,c)=>g.setAttribute(k,new T.BufferAttribute(x,c));S('position',a,3);S('normal',b,3);S('color',F(3).fill(1),3);S('k',F(1).fill(10),1);S('tu',u,2);S('mv',m,3);g.setIndex(new T.BufferAttribute(new Uint16Array(buf,d.i,d.c),1));g.userData.rf=1;return G[n]=g}
