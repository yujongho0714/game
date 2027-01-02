// 손님이 젓가락으로 집어 먹기: 위에서부터 한 점씩 집고, 먹을수록 접시가 빔. 어떤 음식이든 조각(parts)만 있으면 됨
import * as T from 'three';
import {parts,bl,VM} from './models.js';
const EAT={n:6,lift:.24,dn:.32,up:.72}; // 몇 번에 나눠 먹나, 드는 높이, 한 번 안에서 내려가고 드는 때
const SP={burger:0,pizza:0,hotdog:0,croissant:0,donut:0,waffle:0,cafe:0,americano:0,bubbletea:0,strawlatte:0,softcone:0,tang:0,tang_grape:0,cola:0,beer:0};
let cg=null,cm;const chop=()=>{if(!cg){cg=new T.CylinderGeometry(.006,.0095,.44,8);cm=new T.MeshStandardMaterial({color:'#b5713a',roughness:.5})}const g=new T.Group;for(const s of[-1,1]){const m=new T.Mesh(cg,cm);m.position.set(s*.015,.22,0);m.rotation.z=-s*.03;m.castShadow=true;g.add(m)}g.rotation.order='YXZ';g.rotation.set(.45,0,-.35);return g};
// 조각을 여섯 입으로 나눔: 접시는 남기고 위에 있는 것부터
const BT={};function bites(n){if(BT[n])return BT[n];const{L}=parts(n),F=L.filter(o=>!o.dish&&!o.liq),tot=F.reduce((a,o)=>a+o.t.length,0),B=[...Array(EAT.n)].map(()=>[]);let c=0;for(const o of F.slice().reverse()){B[Math.min(EAT.n-1,Math.floor(c/tot*EAT.n))].push(o);c+=o.t.length}const base=[];for(const o of L)if(o.dish||o.liq)base.push(...o.t);const idx=[...base],end=[base.length];for(let i=EAT.n-1;i>=0;i--){for(const o of B[i])idx.push(...o.t);end.push(idx.length)}
  const pk=B.map(b=>b.filter(o=>o.x1-o.x0<.2).sort((p,q)=>q.t.length-p.t.length)[0]||null);return BT[n]={idx:new Uint32Array(idx),end,pk,ok:F.length>=EAT.n}}
export function eatOn(G){G.children.forEach((m,i)=>{const n=m.userData.fk;if(!n||SP[n]===0)return;const b=bites(n);if(!b.ok)return;const g0=m.geometry,g=new T.BufferGeometry;for(const k in g0.attributes)g.setAttribute(k,g0.attributes[k]);g.setIndex(new T.BufferAttribute(b.idx,1));m.geometry=g;const c=chop(),pm=new T.Mesh(new T.BufferGeometry,VM);pm.visible=c.visible=false;G.add(c,pm);(G.userData.eat||(G.userData.eat=[])).push({m,b,c,pm,n,at:-1,i})});return G}
// p 0~1: 먹은 만큼. side: 손님이 앉은 쪽(젓가락이 오는 쪽)
export function eatTick(G,p){const E=G.userData.eat;if(!E)return;for(const e of E){const q=Math.max(0,Math.min(.9999,p*1.04-.02-e.i*.03))*EAT.n,i=Math.floor(q),u=q-i,o=e.b.pk[i],lifted=u>EAT.dn;e.m.geometry.setDrawRange(0,e.b.end[EAT.n-i-(lifted?1:0)]);const k=e.m.scale.x,x=e.m.position.x,y=e.m.position.y,z=e.m.position.z;e.c.visible=true;
    if(e.at!==i){e.at=i;if(o){const g=new T.BufferGeometry,g0=e.m.geometry;for(const a in g0.attributes)g.setAttribute(a,g0.attributes[a]);g.setIndex(o.t);e.pm.geometry.dispose();e.pm.geometry=g}}
    const cx=o?(o.x0+o.x1)/2:0,cz=o?(o.z0+o.z1)/2:0,cy=o?o.h:.08,l=lifted?Math.min(1,(u-EAT.dn)/(EAT.up-EAT.dn)):0,s=l*l*(3-2*l),d=u<EAT.dn?1-u/EAT.dn:0,wob=Math.sin(u*40)*.004*s;
    e.pm.visible=!!o&&lifted&&u<.9;e.pm.scale.setScalar(k);e.pm.position.set(x+wob,y+s*EAT.lift,z-s*.10);e.c.position.set(x+cx*k+wob,y+cy*k+s*EAT.lift+d*.22,z+cz*k-s*.10);e.c.scale.setScalar(.8)}}
