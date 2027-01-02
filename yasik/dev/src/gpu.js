// 그래픽 기억장치 청소: 화면에서 사라진 모형과 얼굴 그림을 주기적으로 돌려준다(다시 쓰이면 저절로 다시 올라감)
import * as T from 'three';
const G=new Set,X=new Set,hook=(P,S)=>{const a=P.addEventListener,r=P.removeEventListener;P.addEventListener=function(t,f){if(t==='dispose')S.add(this);return a.call(this,t,f)};P.removeEventListener=function(t,f){if(t==='dispose')S.delete(this);return r.call(this,t,f)}};
hook(T.BufferGeometry.prototype,G);hook(T.CanvasTexture.prototype,X);
let old=new Set,oldX=new Set;
export function sweep(scenes){const L=new Set,M=new Set;for(const s of scenes)if(s)s.traverse(o=>{if(o.geometry)L.add(o.geometry);const m=o.material;if(m)for(const q of Array.isArray(m)?m:[m])for(const k of['map','alphaMap','emissiveMap'])if(q[k])M.add(q[k])});
  const run=(S,live,was)=>{const now=new Set;let n=0;for(const g of[...S]){if(live.has(g))continue;if(was.has(g)){g.dispose();n++}else now.add(g)}return[now,n]};const[a,n]=run(G,L,old),[b,k]=run(X,M,oldX);old=a;oldX=b;return[n,k,G.size,X.size]}
