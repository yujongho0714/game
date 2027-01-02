import {furnMat,furnGeo} from './house_look.js';
// 집 가구 모형(집방 D·E 블렌더). 집에 처음 들어갈 때만 a/hm.bin 과 그림을 받음. 그 전에는 room_home.js 의 MD 모형을 씀
// 다시 묶기: node tools/hm/pack_home.mjs <나올 곳> <방 D> <방 E>
import * as T from 'three';
import J from './hm.json';
const SCR={"tv1": {"x": -0.065, "y": 0.8, "z": 0.062, "w": 0.5, "h": 0.38, "r": 0.04}, "tv2": {"x": 0, "y": 0.98, "z": -0.2568, "w": 1.696, "h": 0.956}, "tv3": {"x": 0, "y": 1.25, "z": -0.2748, "w": 1.696, "h": 0.956}, "desk": {"x": -0.12, "y": 1.07, "z": -0.2598, "w": 0.632, "h": 0.372}},WT={"shower": {"glass": [{"at": [-0.45, 1.0, 0], "size": [0.86, 1.72], "ry": 90}, {"at": [0.45, 1.0, 0], "size": [0.86, 1.72], "ry": 90}, {"at": [-0.225, 1.0, 0.45], "size": [0.43, 1.72], "ry": 0}]}, "bath": {"water": {"y": 0.46, "at": [0, 0], "size": [1.56, 0.6], "shape": "oval"}}, "pool1": {"water": {"y": 0.25, "at": [0, 0], "r": 0.7, "shape": "round"}}, "pool": {"water": {"y": 0.24, "at": [0, 0], "size": [2.56, 1.56], "shape": "box"}}, "pool3": {"water": {"y": 0.24, "at": [0.57, 0], "size": [3.56, 2.66], "shape": "box"}}, "aqua": {"water": {"at": [0, 0.97, -0.12], "size": [1.78, 0.74, 0.5], "shape": "cube"}}};
// 색을 바꿀 수 있는 것(D 그림 세 벌)
export const HMC=['fridge','sofa2','bed2','bed1','mat','bunk','sofa1','sink','tv1','chair','dine','curtain'];export const hmScr=SCR;
let buf=null,p=null;const G={},M={},tx=new T.TextureLoader;
export const hmOK=()=>!!buf,hmHas=t=>!!(buf&&J[t]);
const mat=(s,c=0)=>{const k=s+(c?'_c'+c:'');if(M[k])return M[k];const m=M[k]=furnMat(new T.MeshStandardMaterial({roughness:.62,metalness:0,map:c?M[s].map:null}));m.pr=tx.loadAsync('a/hm_'+k+'.webp').then(t=>{t.colorSpace=T.SRGBColorSpace;t.flipY=false;t.anisotropy=8;m.map=t;m.needsUpdate=true});return m};
export const hmLoad=()=>p||(p=Promise.all([fetch('a/hm.bin?'+Object.values(J).reduce((n,q)=>n+q.v,0)).then(r=>{if(!r.ok)throw Error('hm');return r.arrayBuffer()}),...[...new Set(Object.values(J).map(q=>q.s))].map(s=>mat(s).pr)]).then(([b])=>{buf=b;return 1}).catch(e=>{p=null;for(const k in M)delete M[k];console.warn(e);return 0}));
function geo(n){if(G[n])return G[n];const d=J[n],g=new T.BufferGeometry,a=new Float32Array(d.v*3),q=new Int16Array(buf,d.p,d.v*3);for(let i=0;i<a.length;i++)a[i]=q[i]/d.q;
  g.setAttribute('position',new T.BufferAttribute(a,3));g.setAttribute('normal',new T.BufferAttribute(new Int8Array(buf,d.n,d.v*3),3,true));g.setAttribute('uv',new T.BufferAttribute(new Uint16Array(buf,d.u,d.v*2),2,true));g.setIndex(new T.BufferAttribute(new Uint16Array(buf,d.i,d.c),1));return G[n]=furnGeo(g,n)}
export function hmMesh(t,c=0){const m=new T.Mesh(geo(t),mat(J[t].s,HMC.includes(t)?c:0));m.castShadow=m.receiveShadow=true;m.name='hm';if(t==='tv3')m.position.z=.12;return m}
export function hmColor(g,t,c){const m=g.getObjectByName('hm');if(m&&hmHas(t))m.material=mat(J[t].s,HMC.includes(t)?c:0)}
const wm=new T.MeshStandardMaterial({color:'#4cc4e6',transparent:true,opacity:.46,roughness:.08,depthWrite:false}),gm=new T.MeshStandardMaterial({color:'#dff6fb',transparent:true,opacity:.20,roughness:.05,side:T.DoubleSide,depthWrite:false});
export function hmWater(t){const s=WT[t];if(!s)return null;const o=new T.Group,w=s.water;
  if(w&&w.shape!=='cube'){const g=w.shape==='box'?new T.PlaneGeometry(...w.size):new T.CircleGeometry(w.r||.5,36),m=new T.Mesh(g,wm);if(w.shape==='oval')m.scale.set(w.size[0],w.size[1],1);m.rotation.x=-Math.PI/2;m.position.set(w.at[0],w.y,w.at[1]);m.name='water';o.add(m)}
  for(const q of s.glass||[]){const m=new T.Mesh(new T.PlaneGeometry(...q.size),gm);m.position.set(...q.at);m.rotation.y=(q.ry||0)*Math.PI/180;o.add(m)}
  return o.children.length?o:null}
