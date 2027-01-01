// 그림(앞·옆·뒤)을 구워 입힌 고퀄 캐릭터
import * as T from 'three';
import J from './ch3.json';
const PI=Math.PI;
export function ch3Parts(tex){const gr=new Uint8Array([176,214,246,255]),gm=new T.DataTexture(gr,4,1,T.RedFormat);gm.needsUpdate=true;
  const mk=a=>new T.MeshToonMaterial({map:tex,gradientMap:gm,alphaTest:a?.5:0,side:a?T.DoubleSide:T.FrontSide}),M0=mk(0),M1=mk(1),OM=new T.MeshBasicMaterial({color:'#2a1a1c',side:T.BackSide});OM.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normal*.0048;')};
  const G={};for(const k in J){if(!J[k].p)continue;const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(J[k].p,3));g.setAttribute('uv',new T.Float32BufferAttribute(J[k].u,2));g.setIndex(J[k].i);g.computeVertexNormals();
    // 이은 자리 결 맞춤
    const p=g.attributes.position,n=g.attributes.normal,H={};for(let i=0;i<p.count;i++){const q=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*3000)).join();(H[q]=H[q]||[]).push(i)}for(const q in H){const L=H[q];if(L.length<2)continue;let x=0,y=0,z=0;for(const i of L){x+=n.getX(i);y+=n.getY(i);z+=n.getZ(i)}const l=Math.hypot(x,y,z)||1;for(const i of L)n.setXYZ(i,x/l,y/l,z/l)}
    if(/^hair[FBS]/.test(k)){for(let i=0;i<n.count;i++)n.setXYZ(i,0,.35,k==='hairB'?-.94:.94)}G[k]=g}
  return{G,J,M0,mesh(k,ol=1){const a=J[k].a,g=new T.Group,m=new T.Mesh(G[k],a?M1:M0);m.castShadow=true;m.receiveShadow=!a;g.add(m);if(ol&&!a)g.add(new T.Mesh(G[k],OM));return g}}}
export function ch3(tex,o={}){const Q=ch3Parts(tex),R=new T.Group,B=new T.Group,H=new T.Group;R.add(B);B.add(Q.mesh('torso'),H);const ny=.727;H.position.y=ny;const hm=(k,ol)=>{const m=Q.mesh(k,ol);m.position.y=-ny;H.add(m);return m};hm('head');
  const eg=new T.SphereGeometry(1,22,16);{const p=eg.attributes.position,u=eg.attributes.uv,[a,b,w,h]=J.earuv;for(let i=0;i<p.count;i++)u.setXY(i,a+w*(.5-p.getZ(i)*.47),b-h*(.5-p.getY(i)*.47))}const ear=new T.Group;ear.add(new T.Mesh(eg,Q.M0));{const o=new T.Mesh(eg,new T.MeshBasicMaterial({color:'#4a2a22',side:T.BackSide}));o.scale.set(1.18,1.07,1.10);ear.add(o)}for(const s of[-1,1]){const e=ear.clone();e.scale.set(.020,.054,.034);e.position.set(s*.212,.866-ny,-.030);e.rotation.set(0,s*.45,s*-.10);H.add(e)}
  if(!o.bald)for(const k of['hair','hairF','hairB','hairS'])hm(k);
  const A=['armL','armR'].map((k,i)=>{const g=new T.Group;g.add(Q.mesh(k));g.position.set(J.ax[i],J.ay,0);g.rotation.z=(i?1:-1)*(o.arm??.22);B.add(g);return g}),L=['legL','legR'].map((k,i)=>{const g=new T.Group;g.add(Q.mesh(k));g.position.set(J.lx[i],J.ly,0);R.add(g);return g});return{root:R,body:B,head:H,arms:A,legs:L}}
