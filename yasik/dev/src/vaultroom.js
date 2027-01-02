import * as WN_ from './room_won.js';
// 대형 창고 금고: 둥근 철문 앞 → 빗장·핸들·문 → 선반이 줄지어 있는 창고 안
import * as T from 'three';
import {bl,stationMesh,loadVault,itemMesh} from './models.js';
const CY=2.02,HX=-1.86,HZ=.24,ez=x=>x<0?0:x>1?1:x*x*(3-2*x),sg=(t,a,b)=>ez((t-a)/(b-a)),lp=(a,b,t)=>a+(b-a)*t;
export const TL={open:4.0,skip:3.9,shut:1.55};
const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
// 선반 자리: 뒤쪽 세 칸을 아래층부터 채우고, 다음에 양옆
const SLOT=[];for(const l of[1,0,2])for(const x of[-.6,.6,-1.95,1.95,-3.15,3.15])SLOT.push([x,l,-10.9,0]);for(const l of[1,0,2])for(const z of[-5.4,-6.6,-7.95,-9.15].reverse())for(const s of[-1,1])SLOT.push([s*4.72,l,z,s]);
const LY=[.25,1.49,2.73];
export class VaultRoom{
  constructor(W){this.W=W;this.ready=0;this.items=new Map;this.shown=0;this.want=0;this.gs=0;this.gw=0;this.sel=null;this.yaw=0;this.vy=0;this.mode='door';this.t=0;this.ang=0;this.sh=0;this.pad=[0,0];this.tm=0}
  async load(){if(this.ready)return;await loadVault();this.build();this.setMoney(0,1);try{await Promise.race([this.W.R.compileAsync(this.S,this.C),new Promise(r=>setTimeout(r,6000))])}catch(e){}this.ready=1}
  build(){const s=this.S=new T.Scene,W=this.W;s.background=new T.Color('#0d141a');s.fog=new T.Fog('#0d141a',11,24);s.environment=W.S.environment;s.environmentIntensity=.55;this.C=new T.PerspectiveCamera(42,1,.1,40);
    s.add(new T.HemisphereLight('#c3d6e6','#4a3d33',.55));
    const add=(n,x=0,y=0,z=0,p=s)=>{const m=bl(n);m.position.set(x,y,z);p.add(m);return m};
    const wall=this.wall=add('vt_wall');add('vt_frame',0,CY,0);this.room=add('vt_room',0,0,-.8);
    // 문 덩어리
    const d=this.door=new T.Group;d.position.set(HX,CY,HZ);s.add(d);const q=this.dq=new T.Group;q.position.set(-HX,0,-HZ);d.add(q);add('vt_door',0,0,0,q);add('vt_hinge',0,0,0,q);this.wheel=add('vt_wheel',0,0,.18,q);
    this.pins=[];for(let i=0;i<12;i++){const g=new T.Group;g.rotation.z=(i+.5)*Math.PI/6-Math.PI/2;const b=add('vt_bolt',0,1.33,.30,g);q.add(g);this.pins.push(b)}
    // 경고등
    this.lm=[];for(const x of[-2.28,2.28]){add('vt_lamp',x,3.72,.03);const m=new T.Mesh(new T.CapsuleGeometry(.055,.16,6,16),new T.MeshBasicMaterial({color:'#ff3b26',toneMapped:false}));m.position.set(x,3.72,.15);s.add(m);this.lm.push(m)}
    this.rl=new T.PointLight('#ff3b26',7,3.2,1.7);this.rl.position.set(-2.1,3.55,.9);s.add(this.rl);
    // 간판과 바닥
    this.sign=new T.Mesh(new T.PlaneGeometry(3.3,.56),new T.MeshStandardMaterial({roughness:.45,metalness:.3}));this.sign.position.set(0,4.42,.20);s.add(this.sign);this.setNo('');
    const fl=new T.Mesh(new T.PlaneGeometry(14,26),new T.MeshStandardMaterial({color:'#6d747b',roughness:.85}));fl.rotation.x=-Math.PI/2;fl.position.set(0,0,13);fl.receiveShadow=true;s.add(fl);
    const st=new T.Mesh(new T.PlaneGeometry(4.6,.42),new T.MeshStandardMaterial({roughness:.9,map:canvas(1024,96,(g,w,h)=>{g.fillStyle='#22262b';g.fillRect(0,0,w,h);g.fillStyle='#f2c230';for(let x=-h;x<w;x+=92){g.beginPath();g.moveTo(x,h);g.lineTo(x+h,0);g.lineTo(x+h+46,0);g.lineTo(x+46,h);g.fill()}})}));st.rotation.x=-Math.PI/2;st.position.set(0,.004,.75);st.receiveShadow=true;s.add(st);
    // 앞쪽 조명
    const k=this.key=new T.SpotLight('#fff0dc',190,16,.62,.7,2);k.position.set(2.6,6.0,6.2);k.target.position.set(-.1,1.95,0);k.castShadow=true;k.shadow.mapSize.set(1024,1024);k.shadow.camera.near=3;k.shadow.camera.far=13;k.shadow.normalBias=.03;k.shadow.bias=-.0004;k.shadow.radius=4;s.add(k,k.target);
    this.nf=s.children.length;
    // 창고 안: 선반, 돈 받침, 지게차, 천장 등
    for(const x of[-2.55,0,2.55])add('vt_rack',x,0,-10.9);for(const[x,r]of[[-4.72,1],[4.72,-1]])for(const z of[-8.55,-6.0]){const m=add('vt_rack',x,0,z);m.rotation.y=r*Math.PI/2}
    add('vt_pallet',-1.05,0,-8.5).rotation.y=.05;add('vt_pallet',1.05,0,-8.6).rotation.y=-.07;const lf=add('vt_lift',2.95,0,-5.0);lf.rotation.y=-2.3;
    const c0=WN_.bundle(bl('vt_cash')),g0=bl('vt_gold');this.cash=new T.InstancedMesh(c0.geometry,c0.material,400);this.gold=new T.InstancedMesh(g0.geometry,g0.material,72);for(const m of[this.cash,this.gold]){m.castShadow=m.receiveShadow=true;m.count=0;m.frustumCulled=false;s.add(m)}
    this.cash.position.set(-1.05,.163,-8.5);this.cash.rotation.y=.05;this.gold.position.set(1.05,.163,-8.6);this.gold.rotation.y=-.07;
    this.jit=Array.from({length:400},(_,i)=>{const a=Math.sin(i*91.7)*43758.5,b=Math.sin(i*37.3)*24634.6;return[a-Math.floor(a)-.5,b-Math.floor(b)-.5]});
    this.lamps=[];for(let i=0;i<4;i++){const z=-2.6-i*2.75,m=new T.Mesh(new T.BoxGeometry(2.3,.07,.34),new T.MeshBasicMaterial({color:'#fff3da',toneMapped:false}));m.position.set(0,4.12,z);const h=new T.Mesh(new T.BoxGeometry(2.5,.12,.5),new T.MeshStandardMaterial({color:'#39444d',roughness:.6}));h.position.set(0,4.20,z);s.add(m,h);this.lamps.push(m)}
    this.li=new T.PointLight('#ffe6bd',0,13,1.5);this.li.position.set(0,3.6,-6.9);s.add(this.li);
    const w=this.ws=new T.SpotLight('#ffe9c4',0,15,1.02,.6,1.8);w.position.set(.4,4.05,-5.6);w.target.position.set(0,.6,-8.6);w.castShadow=true;w.shadow.mapSize.set(1024,1024);w.shadow.camera.near=.5;w.shadow.camera.far=11;w.shadow.normalBias=.03;w.shadow.bias=-.0005;w.shadow.radius=4;s.add(w,w.target);
    k.shadow.autoUpdate=w.shadow.autoUpdate=false;const lights=s.children.filter(o=>o.isLight||o===k.target||o===w.target);this.front=s.children.slice(0,this.nf).filter(o=>!lights.includes(o)&&o!==this.room);this.back=[this.room,...s.children.slice(this.nf).filter(o=>!lights.includes(o)&&o!==this.ring)];if(W.lite)k.castShadow=w.castShadow=false;
    // 떠다니는 먼지
    const n=90,p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=(Math.random()-.5)*7;p[i*3+1]=Math.random()*3.8;p[i*3+2]=-1.5-Math.random()*9}const pg=new T.BufferGeometry;pg.setAttribute('position',new T.BufferAttribute(p,3));this.dust=new T.Points(pg,new T.PointsMaterial({color:'#ffe9c4',size:.02,transparent:true,opacity:.45,depthWrite:false}));s.add(this.dust);
    this.ring=new T.Mesh(new T.RingGeometry(.52,.60,48),new T.MeshBasicMaterial({color:'#ffd43b',toneMapped:false,transparent:true,opacity:.95}));this.ring.rotation.x=-Math.PI/2;this.ring.visible=false;s.add(this.ring);this.tags={}}
  setNo(no){if(this.no===no||!this.sign)return;this.no=no;const t=canvas(1320,224,(g,w,h)=>{const l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,'#e9c566');l.addColorStop(.5,'#cfa03c');l.addColorStop(1,'#a87a26');g.fillStyle=l;g.fillRect(0,0,w,h);g.strokeStyle='#5d420f';g.lineWidth=9;rr(g,16,16,w-32,h-32,16);g.stroke();g.fillStyle='#5d420f';for(const x of[46,w-46])for(const y of[46,h-46]){g.beginPath();g.arc(x,y,9,0,7);g.fill()}g.textAlign='center';g.textBaseline='middle';g.fillStyle='#38270a';g.font='104px Jua,sans-serif';g.fillText('대형 창고 금고',no?w*.37:w/2,h/2+6);if(no){g.fillStyle='#38270a';rr(g,w*.66,48,w*.29,h-96,14);g.fill();g.fillStyle='#ffd978';g.font='82px Jua,sans-serif';g.fillText(no.slice(0,3)+' '+no.slice(3),w*.805,h/2+5)}});const m=this.sign.material;if(m.map)m.map.dispose();m.map=t;m.needsUpdate=true}
  tag(name){return this.tags[name]=this.tags[name]||canvas(300,74,(g,w,h)=>{g.fillStyle='#fff6df';rr(g,2,2,w-4,h-4,10);g.fill();g.strokeStyle='#8f5328';g.lineWidth=5;g.stroke();g.fillStyle='#3a2320';g.textAlign='center';g.textBaseline='middle';let f=42;do{g.font=f+'px Jua,sans-serif';f-=2}while(g.measureText(name).width>w-24);g.fillText(name,w/2,h/2+3)})}
  // ── 넣고 빼기
  setItems(it,name,first){for(const[k,o]of this.items)if(!it[k]&&!o.out)o.out=.001;const used=new Set([...this.items.values()].filter(o=>!o.out).map(o=>o.slot));let d=0;
    for(const k of Object.keys(it).sort()){if(this.items.has(k))continue;let i=0;while(used.has(i))i++;if(i>=SLOT.length)break;used.add(i);const a=it[k],m=stationMesh(a.t);if(a.t==='robo'){const r=bl('robot');r.position.set(0,0,.02);m.add(r)}const g=new T.Group,b=new T.Box3().setFromObject(m),z=b.getSize(new T.Vector3),sc=Math.min(.96,1.04/z.y,1.02/z.x,.98/z.z);m.scale.setScalar(sc);g.add(m);const[x,l,zz,s]=SLOT[i];g.position.set(x,LY[l],zz);g.rotation.y=s?-s*Math.PI/2:0;
      const tg=new T.Mesh(new T.PlaneGeometry(.80,.197),new T.MeshBasicMaterial({map:this.tag(name(a)),transparent:true,color:'#e9e2d4'}));tg.position.set(0,-.10,.505);g.add(tg);this.S.add(g);this.items.set(k,{g,m,slot:i,y:LY[l],t:first?1:-(d++)*.06,k,a})}}
  setMoney(m,snap){this.gw=Math.min(72,Math.floor(m/1e6));this.want=Math.min(400,Math.ceil((m%1e6)/2500)||(0));if(m>=1e6&&!this.want)this.want=0;if(snap){this.shown=this.want+8;this.gs=this.gw+4}}
  stack(M,shown,per,cols,dx,dz,dy,cap){const n=Math.min(cap,Math.max(0,Math.ceil(shown))),o=this.o3=this.o3||new T.Object3D;const lay=cols[0]*cols[1];for(let i=0;i<n;i++){const l=Math.floor(i/lay),r=i%lay,c=r%cols[0],z=Math.floor(r/cols[0]),j=this.jit[i],f=Math.max(0,Math.min(1,(i-shown+per)/per));o.position.set((c-(cols[0]-1)/2)*dx+j[0]*.012,l*dy+f*f*1.5,(z-(cols[1]-1)/2)*dz+j[1]*.010);o.rotation.set(f*.5*j[0],j[0]*.07+f*j[1]*2,0);o.updateMatrix();M.setMatrixAt(i,o.matrix)}M.count=n;M.instanceMatrix.needsUpdate=true}
  // 둘이 할 때는 연 사람 쪽 반에만 그림
  box(){const W=this.W,q=this.hf;return q==null?{x:0,w:W.w,h:W.h}:{x:q?W.w/2:0,w:W.w/2,h:W.h}}
  pick(x,y){if(this.mode!=='in')return null;const r=new T.Raycaster,W=this.box();x-=W.x;r.setFromCamera(new T.Vector2(x/W.w*2-1,1-y/W.h*2),this.C);let b=null,bd=1e9;const bx=new T.Box3;for(const o of this.items.values()){if(o.out)continue;bx.setFromObject(o.m).expandByScalar(.06);const h=r.ray.intersectBox(bx,new T.Vector3);if(h){const d=h.distanceTo(r.ray.origin);if(d<bd){bd=d;b=o.k}}}return b}
  at(k){const o=this.items.get(k);if(!o)return null;const v=new T.Vector3(0,.0,.5);o.g.localToWorld(v);v.project(this.C);const q=this.box();return[q.x+(v.x+1)/2*q.w,(1-v.y)/2*q.h]}
  busy(){const a=!!this.sel||this.shown<this.want+8||this.gs<this.gw+4||[...this.items.values()].some(o=>o.out||o.t<1||Math.abs(o.m.position.y)>.002);this.wb=a?4:Math.max(0,(this.wb||0)-1);return this.wb>0}
  turn(dx){this.vy=dx;this.yaw+=dx}
  begin(){const R=this.W.R;this.pr=R.getPixelRatio();if(this.vr&&this.hf==null)R.setPixelRatio(this.vr);this.fa=this.fn=0;this.mode='door';this.wb=4;this.kf=3;this.t=0;this.sel=null;this.yaw=this.vy=0;this.ang=0;this.red=1;this.first=1;for(const o of this.items.values())this.S.remove(o.g);this.items.clear();this.shown=this.gs=0;this.dw=null}
  end(){this.W.R.setPixelRatio(this.pr)}
  // 느린 기기에서는 금고 화면만 해상도를 낮춤
  perf(dt){if(document.hidden||dt>.7||this.hf!=null)return;this.fa+=dt;if(++this.fn<6||this.fa<.5)return;const f=this.fa/this.fn;this.fa=this.fn=0;if(f<.034)return;const R=this.W.R,r=R.getPixelRatio(),lo=(devicePixelRatio||1)>=1.5?.9:.5;if(r>lo+.02)R.setPixelRatio(this.vr=Math.max(lo,r*(f>.06?.7:.84)));else if(this.key.castShadow&&f>.06)this.key.castShadow=this.ws.castShadow=false}
  open(){this.mode='open';this.t=0}
  shut(){this.mode='shut';this.t=0;this.sel=null}
  shake(){this.sh=.4;this.bl=.9}
  update(dt){this.tm+=dt;const m=this.mode,W=this.W;let cam=0,op=0,wh=0,pin=0,lit=0;
    if(m==='open'){this.t+=dt;const t=this.t;wh=sg(t,.12,1.5);pin=sg(t,1.5,1.72);op=sg(t,1.72,3.15);cam=sg(t,2.45,4.0);lit=t;if(t>=TL.open)this.mode='in'}
    if(this.mode==='in'){wh=pin=op=cam=1;lit=9}
    if(m==='shut'){this.t+=dt;const t=this.t;cam=1-sg(t,0,.8);op=1-ez(Math.pow(Math.max(0,Math.min(1,(t-.35)/.65)),1.6));pin=1-sg(t,1.0,1.15);wh=1-sg(t,1.0,1.5);lit=op*9;if(t>1&&!this.bm){this.bm=1;this.sh=.3;this.onShut&&this.onShut()}if(t<=.1)this.bm=0}
    this.door.rotation.y=-op*1.98;this.wheel.rotation.z=-wh*7.4;this.pins.forEach(p=>p.position.y=1.33-pin*.33);
    if(m==='open'&&this.t>1.5&&this.t-dt<=1.5)this.sh=.16;
    // 불빛: 잠김 빨강, 열림 초록, 틀리면 깜빡
    const gr=m==='open'||this.mode==='in';this.bl=Math.max(0,(this.bl||0)-dt);const c=gr?'#4fe37c':'#ff3b26',i=this.bl>0?(Math.sin(this.tm*32)>0?1:.12):gr?1:.72+.28*Math.sin(this.tm*2.2);for(const l of this.lm)l.material.color.set(c).multiplyScalar(i);this.rl.color.set(c);this.rl.intensity=4.5*i;
    this.lamps.forEach((l,k)=>{const on=lit>1.9+k*.28,f=on&&lit<2.05+k*.28?(Math.sin(this.tm*70)>0?1:.25):on?1:.03;l.material.color.set('#fff3da').multiplyScalar(f)});const L=k=>lit>1.9+k*.28?1:0;this.li.intensity=18*L(0)+18*L(2);this.ws.intensity=62*L(1);
    // 기구
    for(const[k,o]of this.items){if(o.out){o.out+=dt*3.2;const f=Math.min(1,o.out);o.g.position.y=o.y+f*.35;o.g.scale.setScalar(1-f*f);if(f>=1){this.S.remove(o.g);this.items.delete(k)}continue}if(o.t<1){o.t=Math.min(1,o.t+dt*2.1);const f=Math.max(0,o.t);const b=f<.5?1.15*(1-(f/.5)**2):f<.78?.12*Math.sin((f-.5)/.28*Math.PI):0;o.g.position.y=o.y+b;o.g.visible=f>0;if(f>=.5&&!o.hit){o.hit=1;this.onLand&&this.mode==='in'&&this.onLand()}}else o.g.position.y=o.y;const s=k===this.sel;o.m.position.y+=((s?.10+.03*Math.sin(this.tm*4):0)-o.m.position.y)*Math.min(1,dt*10);o.m.rotation.y=s?o.m.rotation.y+dt*1.1:o.m.rotation.y*Math.max(0,1-dt*8);if(s){this.ring.position.set(o.g.position.x,o.y+.03,o.g.position.z)}}
    this.ring.visible=!!this.sel&&this.items.has(this.sel);
    const mv=(a,b,r)=>a<b?Math.min(b,a+r*dt):Math.max(b,a-r*dt);const nw=Math.max(60,Math.abs(this.want+8-this.shown)*2.2),gw=16;if(this.mode==='in'||m==='open'){this.shown=mv(this.shown,this.want+8,nw);this.gs=mv(this.gs,this.gw+4,gw)}
    const sk=Math.round(this.shown*20)+','+Math.round(this.gs*20)+','+this.want+','+this.gw;if(sk!==this.dw){this.dw=sk;this.stack(this.cash,Math.min(this.shown,this.want+8),8,[6,8],.280,.133,.0826,this.want>=this.shown?400:Math.max(this.want,Math.ceil(this.shown)));if(this.shown>=this.want+8)this.cash.count=Math.min(this.cash.count,this.want);this.stack(this.gold,this.gs,4,[4,6],.38,.175,.106,72);if(this.gs>=this.gw+4)this.gold.count=Math.min(this.gold.count,this.gw)}
    // 카메라: 문 앞에서는 번호판을 뺀 자리에 문이 꽉 차게, 안에서는 좌우로 둘러보기
    const bx=this.box(),w=bx.w,h=bx.h,por=this.hf==null&&w<h,C=this.C;C.aspect=w/h;const fw=(w-(por?0:this.pad[0]))/h,fh=(h-(por?this.pad[1]:0))/h,ta=Math.tan(21*Math.PI/180),need=por?2.12:2.5,dist=Math.max(need/(ta*fh),2.3/(ta*fw));const fov1=por?70:47;
    if(this.vy&&!this.drag){this.yaw+=this.vy;this.vy*=Math.max(0,1-dt*5);if(Math.abs(this.vy)<.0004)this.vy=0}const lim=por?.8:.55;this.yaw=Math.max(-lim,Math.min(lim,this.yaw));
    const cz=por?-1.5:-2.35;C.fov=lp(42,fov1,cam);const idle=Math.sin(this.tm*.6)*.03;C.position.set(lp(idle+(por?0:.25),0,cam),lp(por?2.35:2.25,cam<1?lp(CY+.1,2.25,cam):2.25,cam),lp(dist,cz,cam));const la=new T.Vector3(lp(0,Math.sin(this.yaw)*8,cam),lp(por?2.30:2.24,por?1.75:.95,cam),lp(0,cz-Math.cos(this.yaw)*8,cam));C.lookAt(la);
    this.sh=Math.max(0,this.sh-dt);if(this.sh>0){const q=this.sh*.12;C.position.x+=Math.sin(this.tm*83)*q;C.position.y+=Math.sin(this.tm*97)*q*.7}
    const px=por?0:this.pad[0],py=por?this.pad[1]:0,dk=this.deck||0;C.setViewOffset(w,h,lp(px/2,0,cam),lp(py/2,dk/2,cam),w,h);C.updateProjectionMatrix();this.dust.rotation.y=Math.sin(this.tm*.05)*.05;this.dust.position.y=Math.sin(this.tm*.2)*.08}
  // 안 보이는 쪽은 그리지 않고, 그림자는 움직일 때만 다시 그림
  render(){const m=this.mode,i=m==='in',cl=m==='door'||m==='open'&&this.t<1.7;for(const o of this.front)o.visible=!i;for(const o of this.back)o.visible=!cl;for(const o of this.items.values())if(cl)o.g.visible=false;else if(o.t>=0)o.g.visible=true;
    if(cl)this.wb=5;this.key.shadow.needsUpdate=m==='door'?this.kf-->0:!i;this.ws.shadow.needsUpdate=!cl&&m!=='shut'&&this.busy();const G=this.W.R,q=this.box();if(this.hf==null)return G.render(this.S,this.C);G.setScissorTest(true);G.setScissor(q.x,0,q.w,q.h);G.setViewport(q.x,0,q.w,q.h);G.render(this.S,this.C);G.setScissorTest(false);G.setViewport(0,0,this.W.w,this.W.h)}
}
