// 가게 안 손님 가볍게: 멀리서 작게 보이는 모형이라 점을 모아 줄인다. 뼈대(몸·머리·팔다리)는 그대로라 동작은 같음. 2027-01-02 점검 방
import * as T from 'three';
export const SL={on:1,cell:.026,head:.022,min:200}; // cell: 몸 점을 묶는 크기(m), head: 얼굴 둘레, min: 점이 이보다 적으면 그대로
const v=new T.Vector3;
export function slimGeo(g,c){const p=g.attributes.position,q=g.attributes.normal,l=g.attributes.color,k=g.attributes.k,ix=g.index,n=ix?ix.count:p.count;if(p.count<SL.min)return g;
  const H=new Map,P=[],N=[],C=[],K=[],W=[],I=[],t=[0,0,0];
  for(let i=0;i<n;i++){const j=ix?ix.getX(i):i;v.fromBufferAttribute(p,j);const r=l.getX(j),e=l.getY(j),b=l.getZ(j),nx=q.getX(j),ny=q.getY(j),nz=q.getZ(j);
    const key=Math.round(v.x/c)+','+Math.round(v.y/c)+','+Math.round(v.z/c)+','+Math.round(r*40)+','+Math.round(e*40)+','+Math.round(b*40);let o=H.get(key);
    if(o===undefined){o=W.length;H.set(key,o);P.push(0,0,0);N.push(0,0,0);C.push(r,e,b);K.push(k?k.getX(j):0);W.push(0)}
    P[o*3]+=v.x;P[o*3+1]+=v.y;P[o*3+2]+=v.z;N[o*3]+=nx;N[o*3+1]+=ny;N[o*3+2]+=nz;W[o]++;t[i%3]=o;if(i%3===2&&t[0]!==t[1]&&t[1]!==t[2]&&t[0]!==t[2])I.push(t[0],t[1],t[2])}
  const V=W.length,N8=new Int8Array(V*3),C8=new Uint8Array(V*3);for(let i=0;i<V;i++){const s=Math.hypot(N[i*3],N[i*3+1],N[i*3+2])||1;for(let j=0;j<3;j++){P[i*3+j]/=W[i];N8[i*3+j]=N[i*3+j]/s*127;C8[i*3+j]=Math.round(Math.min(1,Math.max(0,C[i*3+j]))*255)}}
  const o=new T.BufferGeometry;o.setAttribute('position',new T.Float32BufferAttribute(P,3));o.setAttribute('normal',new T.BufferAttribute(N8,3,true));o.setAttribute('color',new T.BufferAttribute(C8,3,true));if(k)o.setAttribute('k',new T.BufferAttribute(new Uint8Array(K),1));o.setIndex(I);return o}
export const bytes=g=>{let n=g.index?g.index.array.byteLength:0;for(const a of Object.values(g.attributes))n+=a.array.byteLength;return n};
export function slim(ch){if(!SL.on||!ch.root)return ch;const ft=ch.root.userData.ft,was=new Map;ch.root.traverse(o=>{if(!o.isMesh||o===ch.fm||o===ft||!o.geometry.attributes.color||!o.geometry.attributes.normal)return;let g=was.get(o.geometry);if(!g){let h=0;for(let q=o;q;q=q.parent)if(q===ch.head)h=1;g=slimGeo(o.geometry,h?SL.head:SL.cell);was.set(o.geometry,g)}o.geometry=g});return ch}
