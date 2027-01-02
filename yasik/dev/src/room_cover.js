// 첫 화면(방1): 비 오는 밤거리를 둘이 우산 쓰고 걷다가, LED 간판이 파바박 켜짐. 작은 도트 화면에 그려서 크게 늘림
// 가게 그림 a/st_wall.webp(위 꺼짐, 아래 켜짐), 제목 네온 a/st_logo.webp 는 cov/street.py 로 구움
import * as T from 'three';
// 숫자는 여기만: 걷는 빠르기(칸/초), 저절로 간판이 켜지는 때(초), 비 줄기 수, 글자 사이(초)
export const CV={walk:21,auto:6.6,rain:150,gap:.14,
  dark:.9,fade:3.2,menu:2.7,               // 깜깜한 시간, 밝아지는 시간, 간판이 켜지고 메뉴가 뜨기까지(초)
  vr:[.34,.20],vs:[.50,.13],vo:.8};         // 소리 크기: 비[오프닝, 메뉴], 발소리[오프닝, 메뉴], 시작 소리
const PW=88,NS=10,PER=PW*NS,WH=177,SX=[138,419,701,981,1261].map(x=>x/1400*440);
const COL=['255,120,40','255,70,110','255,170,60','255,90,60','70,220,190','255,80,170','255,140,50','120,230,120','255,110,50','90,170,255'];
const rn=i=>{const x=Math.sin(i*91.7+3.1)*43758.5453;return x-Math.floor(x)},cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),md=(a,b)=>((a%b)+b)%b;
const cvs=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},img=u=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=u});
// c: {W,M,AU,looks,rumble,music,menu,snd}
export function makeCover(c){const{W,M}=c,o={on:0,ph:()=>ph};let ph='',t=0,pt=0,lt=-9,lit=0,wx=40,E=null,g=null,VW=0,VH=0,GY=0,wall,logo,glo,pop=[0,0,0,0],far,mid,walkS=[],key='',dots=null,acc=0,bul=0,flash=0,sp=[],gOff=0,dk=0,fx=1,woke=0,ft=-1,sN=0,RA=null;
  const sh=Array.from({length:NS},()=>({v:0,g:0,f:0}));
  const el=()=>{if(E)return;E=cvs(8,8);E.id='stv';E.style.cssText='position:fixed;inset:0;width:100%;height:100%;image-rendering:pixelated;z-index:0;display:none;background:#0b0820';document.querySelector('#cv').after(E);g=E.getContext('2d')};
  const size=(w=innerWidth,h=innerHeight)=>{const p=w<h;VH=p?Math.round(cl(h/w*216,300,480)):300;VW=Math.round(VH*w/h);if(E.width!==VW||E.height!==VH){E.width=VW;E.height=VH}g.imageSmoothingEnabled=false};
  const low=()=>innerWidth>innerHeight&&innerHeight<=520,port=()=>innerWidth<innerHeight;
  // 땅 높이: 메뉴가 뜨면 두 사람이 메뉴 위에 보이게 올림
  const gy0=()=>VH-(port()?VH*.27:60),gy1=()=>port()?VH*.455:low()?VH-138:gy0();
  // 먼 도시: 깜깜한 건물과 창문, 흐르는 LED 글자판
  function city(w,h,s,c1,c2,n){const k=cvs(w,h),q=k.getContext('2d');let x=0,i=s;while(x<w){const bw=22+Math.floor(rn(i)*34),bh=Math.floor(h*(.35+.62*rn(i+50)));q.fillStyle=c1;q.fillRect(x,h-bh,bw,bh);q.fillStyle=c2;q.fillRect(x,h-bh,bw,1);q.fillRect(x+bw-1,h-bh,1,bh);if(rn(i+9)>.55){q.fillRect(x+6,h-bh-7,9,7);q.fillRect(x+5,h-bh-8,11,1)}else if(rn(i+9)>.3)q.fillRect(x+bw/2|0,h-bh-12,1,12);
      for(let b=h-bh+6;b<h-4;b+=7)for(let a=x+4;a<x+bw-5;a+=6)if(rn(a*3.1+b*7.7+s)<n){q.fillStyle=['#c98a3c','#8a6fd0','#4f8f9a','#d8657f'][Math.floor(rn(a+b*3)*4)];q.globalAlpha=.35+.5*rn(a*b);q.fillRect(a,b,3,4);q.globalAlpha=1}if(n>.12&&rn(i+21)>.45){const C=['#ff5aa0','#49d6c0','#ffae4a','#7aa2ff'][Math.floor(rn(i+33)*4)],y0=h-bh+12+Math.floor(rn(i+5)*14),hh=26+Math.floor(rn(i+6)*22),x0=x+4+Math.floor(rn(i+8)*(bw-16));q.fillStyle='#0c0822';q.fillRect(x0,y0,9,hh);q.strokeStyle=C;q.globalAlpha=.8;q.strokeRect(x0+.5,y0+.5,8,hh-1);q.fillStyle=C;for(let b=y0+3;b<y0+hh-5;b+=7){q.fillRect(x0+3,b,3,1);q.fillRect(x0+3,b+2,1,3);q.fillRect(x0+5,b+2+(rn(b+i)*2|0),1,2)}q.globalAlpha=1}x+=bw+(rn(i+77)>.6?4:0);i++}return k}
  // 두 사람: 진짜 캐릭터를 걷는 장면 여덟 장으로 찍어 도트로
  function folk(){const L=c.looks(),k=JSON.stringify(L);if(k===key)return;key=k;const S=new T.Scene,Z=92,Q=4,C=new T.OrthographicCamera(-1.02,1.02,1.02,-1.02,.1,20);C.position.set(0,.84,8);C.lookAt(0,.84,0);S.add(new T.HemisphereLight('#b9b2ff','#4a3560',1.25));const a=new T.DirectionalLight('#ffb46a',3.2);a.position.set(-2.5,3,-3);S.add(a);const b=new T.DirectionalLight('#ffd9b0',1.15);b.position.set(2.5,1.6,4);S.add(b);const r=new T.DirectionalLight('#ff5fae',1.6);r.position.set(4,1.5,-2);S.add(r);
    const P=L.map((l,i)=>{const q=new M.Chef(l);q.root.position.set(i?.30:-.24,0,i?-.16:.16);q.root.rotation.y=Math.PI/2-.62;S.add(q.root);for(let j=0;j<30;j++)q.anim(.05,1,0,0);return q});
    const U=new T.Group,um=(h,c,s=.8)=>new T.Mesh(h,new T.MeshStandardMaterial({color:c,roughness:s,side:T.DoubleSide,flatShading:true})),dome=new T.SphereGeometry(.92,10,5,0,Math.PI*2,0,Math.PI*.36),D=um(dome,'#e0392f',.55);D.scale.y=.72;D.position.y=.98;U.add(D);const D2=um(new T.SphereGeometry(.925,10,1,0,Math.PI*2,Math.PI*.33,Math.PI*.035),'#ffd27a');D2.scale.y=.72;D2.position.y=.98;U.add(D2);const pl=um(new T.CylinderGeometry(.018,.018,1.25,6),'#e8e2f4');pl.position.y=1.0;U.add(pl);const tp=um(new T.SphereGeometry(.045,8,6),'#ffd27a');tp.position.y=1.66;U.add(tp);U.position.set(.02,.06,.18);U.rotation.z=-.07;S.add(U);
    const R=W.R,rt=new T.WebGLRenderTarget(Z*Q,Z*Q),buf=new Uint8Array(Z*Z*Q*Q*4),oc=new T.Color,oa=R.getClearAlpha();R.getClearColor(oc);const tm=R.toneMapping;R.toneMapping=T.NoToneMapping;walkS=[];
    for(let f=0;f<8;f++){P.forEach((q,i)=>{q.phase=(f/8+(i?.5:0))*Math.PI*2;q.anim(0,1,0,0);const s=Math.sin(q.phase);q.legs[0].rotation.x=s*.72;q.legs[1].rotation.x=-s*.72;q.head.rotation.set(0,i?-.10:.10,0);q.arms.forEach((m,j)=>{m.rotation.x=(j?s:-s)*.5});if(!i){q.arms[1].rotation.set(-1.45,0,-.25)}});U.position.y=.06+Math.abs(Math.cos(f/8*Math.PI*2))*.03;
      R.setRenderTarget(rt);R.setClearColor(0,0);R.clear();R.render(S,C);R.readRenderTargetPixels(rt,0,0,Z*Q,Z*Q,buf);const k=cvs(Z,Z),q=k.getContext('2d'),d=q.createImageData(Z,Z);
      for(let y=0;y<Z;y++)for(let x=0;x<Z;x++){let A=0,r=0,G=0,B=0;for(let j=0;j<Q;j++)for(let i=0;i<Q;i++){const n=((Z*Q-1-(y*Q+j))*Z*Q+x*Q+i)*4,al=buf[n+3]/255;A+=al;r+=buf[n]*al;G+=buf[n+1]*al;B+=buf[n+2]*al}const n=(y*Z+x)*4;if(A>Q*Q*.45){const s=v=>{v=v/A/255;v=v<=.0031308?v*12.92:1.055*Math.pow(v,1/2.4)-.055;return Math.round(cl(v)*17)/17*255};d.data[n]=s(r);d.data[n+1]=s(G);d.data[n+2]=s(B);d.data[n+3]=255}}
      // 어두운 테두리
      const s0=new Uint8ClampedArray(d.data),at=(x,y)=>x>=0&&y>=0&&x<Z&&y<Z&&s0[(y*Z+x)*4+3];for(let y=0;y<Z;y++)for(let x=0;x<Z;x++)if(!at(x,y)&&(at(x-1,y)||at(x+1,y)||at(x,y-1)||at(x,y+1))){const n=(y*Z+x)*4;d.data[n]=20;d.data[n+1]=10;d.data[n+2]=34;d.data[n+3]=255}q.putImageData(d,0,0);walkS.push(k)}
    R.setRenderTarget(null);R.setClearColor(oc,oa);R.toneMapping=tm;rt.dispose();S.traverse(m=>{if(m.isMesh&&U.children.includes(m)){m.geometry.dispose();m.material.dispose()}})}
  let ready=null;o.load=()=>ready||(ready=(async()=>{el();[wall,logo]=await Promise.all([img('a/st_wall.webp'),img('a/st_logo.webp')]);far=city(900,300,3,'#15123a','#221d52',.10);mid=city(1000,210,40,'#1a1440','#3a2f78',.16);
    // 글자마다 번짐 그림
    const lw=logo.width,lh=logo.height,ct=[0,325,562,814,1210].map(x=>Math.round(x/1210*lw));glo=[0,1,2,3].map(i=>{const w=ct[i+1]-ct[i],a=cvs(w+48,lh+48),s=cvs(Math.ceil((w+48)/9),Math.ceil((lh+48)/9));const b=cvs(w+48,lh+48);b.getContext('2d').drawImage(logo,ct[i],0,w,lh,24,24,w,lh);const q=s.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(b,0,0,s.width,s.height);const p=a.getContext('2d');p.imageSmoothingQuality='high';p.drawImage(s,0,0,a.width,a.height);return{x:ct[i],w,a}})})());
  const shopAt=i=>({x:Math.floor(i/5)*440+SX[i%5]});
  const go=p=>{ph=p;pt=0;document.body.classList.toggle('alrun',p==='run')};
  const snap=()=>{sh.forEach(s=>{s.g=1;s.f=.12+.25*Math.random()});};
  const snd=(k,...a)=>{if(ok())try{c.snd()[k](...a)}catch(e){}};
  const spark=(x,y,n,cs)=>{for(let i=0;i<n;i++)sp.push({x,y,vx:(Math.random()-.5)*90,vy:-20-Math.random()*70,l:.35+Math.random()*.4,c:cs[i%cs.length]})};
  // 소리: 파일은 미리 받아 두고, 소리를 낼 수 있게 되면(기기가 처음 한 번 누르기 전에는 막음) 바로 비부터
  const AUD=['rain','opening','wstep_1','wstep_2','wstep_3','wstep_4'],raw={},ok=()=>{const A=c.AU;return A.c&&A.c.state==='running'};
  const grabS=()=>AUD.forEach(n=>{raw[n]||(raw[n]=fetch('s/'+n+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).catch(()=>{raw[n]=null}))});
  const dec=()=>{const A=c.AU;if(!A.c||dec.c===A.c)return;dec.c=A.c;AUD.forEach(n=>raw[n]&&raw[n].then(b=>b&&A.c.decodeAudioData(b)).then(b=>{if(b)A.b[n]=b}).catch(()=>{}))};
  function hear(){const A=c.AU;dec();if(!ok()||!A.b.rain)return;const now=A.c.currentTime;if(!RA){const q=A.c.createBufferSource(),v=A.c.createGain();q.buffer=A.b.rain;q.loop=true;q.loopStart=.5;q.loopEnd=q.buffer.duration-.5;v.gain.value=0;q.connect(v);v.connect(A.g);q.start(0,.5+Math.random()*6);RA={q,v,t:-1}}const t=ph==='on'?CV.vr[1]:CV.vr[0];if(RA.t!==t){RA.v.gain.cancelScheduledValues(now);RA.v.gain.setTargetAtTime(t,now,RA.t<0?.9:1.2);RA.t=t}}
  const hush=()=>{const a=RA;RA=null;if(a){const n=c.AU.c.currentTime;a.v.gain.cancelScheduledValues(n);a.v.gain.setTargetAtTime(0,n,.25);setTimeout(()=>{try{a.q.stop()}catch(e){}},1500)}};
  const foot=()=>{const f=Math.floor(t*9)%8;if(f===ft)return;ft=f;if((f!==2&&f!==6)||t<.5||!ok())return;sN=(sN+1+Math.floor(Math.random()*3))%4;const v=ph==='on'?CV.vs[1]:CV.vs[0],n=i=>'wstep_'+(i%4+1);c.AU.p(n(sN),v*(.85+Math.random()*.3),.94+Math.random()*.12);c.AU.p(n(sN+2),v*.5,1.1+Math.random()*.1,.07)};
  // 간판 켜기: 둘레 전구가 좌르륵, 글자가 파, 바, 박, 팍
  const fire=()=>{if(lt>=0)return;lt=0};const bell=()=>{if(ok())c.AU.p('opening',CV.vo)};
  o.title=async first=>{o.on=1;document.body.classList.add('alley');grabS();if(first)try{c.AU.init()}catch(e){}await o.load();if(!o.on)return;size();folk();E.style.display='block';if(first){ph='wait';t=0;lt=-9;lit=0;pop=[0,0,0,0];bul=0;sh.forEach(s=>s.v=s.g=0);gOff=0;dk=1;fx=0;woke=0}else if(ph!=='on'){lt=99;lit=1;pop=[1,1,1,1];bul=1;sh.forEach(s=>s.g=1);go('on');gOff=1}draw(0)};
  o.off=()=>{o.on=0;hush();if(E)E.style.display='none';document.body.classList.remove('alley','alrun')};
  // 소리가 막혀 있었으면 처음 누른 것은 소리만 켬. 그다음부터는 건너뛰기
  o.press=()=>{if(ph==='wait'&&!woke&&!ok()){woke=1;return 1}if(ph==='wait'){fx=1;if(lt<.9)lt=Math.max(lt,0);go('run');snap();snd('clack',1,1);if(lt>=.9){flash=1;snd('zap',1.3);snd('boom');c.rumble(.6,90)}return 1}if(ph==='run'&&pt>.3){pt=9;lt=Math.max(lt,1.3);return 1}return ph==='run'?1:0};
  const px=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x|0,y|0,w,h)};
  function logoBox(){const k=Math.min(1,(VW-26)/(logo.width+22)),w=logo.width*k,h=logo.height*k;return{k,w,h,x:(VW-w)/2|0,y:port()?VH*.085|0:low()?9:16}}
  function draw(dt){const night=lit,cam=wx-VW*.5,Y=Math.round(GY=gy0()+(gy1()-gy0())*gOff);g.globalAlpha=1;g.globalCompositeOperation='source-over';
    const sk=g.createLinearGradient(0,0,0,Y);sk.addColorStop(0,'#070518');sk.addColorStop(.55,'#120d33');sk.addColorStop(1,'#2a1850');g.fillStyle=sk;g.fillRect(0,0,VW,VH);
    // 구름
    for(let i=0;i<7;i++){const x=md(i*137-cam*.05+t*2,VW+220)-110,y=12+i*17%70;g.globalAlpha=.10;px(x,y,90,3,'#6a5ab0');px(x+14,y-3,54,3,'#6a5ab0');px(x+22,y+3,40,2,'#6a5ab0')}g.globalAlpha=1;
    const tile=(im,s,y)=>{let x=-Math.round(md(cam*s,im.width));for(;x<VW;x+=im.width)g.drawImage(im,x,y)};const ta=port()?0:96;tile(far,.14,Y-372+ta);tile(mid,.34,Y-292+(ta*.6|0));
    {const gr=g.createLinearGradient(0,Y-215,0,Y-90);gr.addColorStop(0,'rgba(120,50,130,0)');gr.addColorStop(1,`rgba(190,70,120,${.16+.14*night})`);g.fillStyle=gr;g.fillRect(0,Y-215,VW,130)}
    // 가게 줄
    const i0=Math.floor(cam/PW)-1,i1=Math.ceil((cam+VW)/PW)+1,vis=[];for(let n=i0;n<=i1;n++){const i=md(n,NS),s=sh[i],x=Math.round(n*PW-cam);g.drawImage(wall,i*PW,0,PW,WH,x,Y-WH,PW,WH);const v=cl(s.v);if(v>.01){g.globalAlpha=v;g.drawImage(wall,i*PW,WH,PW,WH,x,Y-WH,PW,WH);g.globalAlpha=1;vis.push([i,x+shopAt(i).x-i*PW,v])}}
    g.globalCompositeOperation='lighter';for(const[i,x,v]of vis){const a=(y,r,q)=>{const z=g.createRadialGradient(x,y,2,x,y,r);z.addColorStop(0,`rgba(${COL[i]},${q*v})`);z.addColorStop(1,`rgba(${COL[i]},0)`);g.fillStyle=z;g.fillRect(x-r,y-r,r*2,r*2)};a(Y-WH*.417,46,.34);a(Y-24,50,.24)}g.globalCompositeOperation='source-over';
    // 전깃줄과 전봇대
    g.strokeStyle='#0c0820';g.lineWidth=1;for(let n=Math.floor(cam/264)-1;n<=Math.ceil((cam+VW)/264);n++){const x=Math.round(n*264-cam);px(x-2,Y-158,4,158+8,'#120c28');px(x-1,Y-158,1,166,'#3b3070');px(x-13,Y-150,27,2,'#120c28');px(x-9,Y-139,19,2,'#120c28');px(x+3,Y-132,7,12,'#1c1540');for(const[a,b]of[[-149,15],[-145,21],[-138,18]]){g.beginPath();for(let q=0;q<=264;q+=6){const u=q/264;g.lineTo(x+q,Math.round(Y+a+b*4*u*(1-u))+.5)}g.stroke()}}
    // 인도와 길
    px(0,Y,VW,16,'#2b2350');for(let n=Math.floor(cam/18)-1;n<(cam+VW)/18+1;n++){const x=Math.round(n*18-cam);px(x,Y,1,8,'#1d1740');px(x+9,Y+8,1,8,'#1d1740')}px(0,Y+8,VW,1,'#1d1740');px(0,Y,VW,1,'#4a3f86');px(0,Y+15,VW,2,'#56499a');px(0,Y+17,VW,2,'#150f30');
    g.globalCompositeOperation='lighter';for(const[i,x,v]of vis){const z=g.createRadialGradient(x,Y+2,1,x,Y+2,44);z.addColorStop(0,`rgba(${COL[i]},${.50*v})`);z.addColorStop(1,`rgba(${COL[i]},0)`);g.fillStyle=z;g.fillRect(x-44,Y,88,16)}g.globalCompositeOperation='source-over';
    // 두 사람(발 밑 그늘)
    const X=Math.round(wx-cam),f=walkS[Math.floor(t*(CV.walk/21)*9)%8];g.globalAlpha=.45;px(X-25,Y+12,50,3,'#08051a');g.globalAlpha=1;if(f)g.drawImage(f,X-46,Y+14-84);
    // 제목 LED 간판
    const B=logoBox();if(lt>-1){const a=cl(lt/.12),q=11;g.globalAlpha=a*.90;px(B.x-q,B.y-q,B.w+q*2,B.h+q*2,'#0b0718');g.globalAlpha=a;px(B.x-q,B.y-q,B.w+q*2,1,'#5b4ea6');px(B.x-q,B.y+B.h+q,B.w+q*2,1,'#2b2358');px(B.x-q,B.y-q,1,B.h+q*2,'#5b4ea6');px(B.x+B.w+q,B.y-q,1,B.h+q*2,'#2b2358');for(const x of[B.x+10,B.x+B.w-12]){px(x,0,2,B.y-q,'#1c1540')}
      // 둘레 전구
      const P=[],s=7;for(let x=0;x<=B.w+2*q-8;x+=s)P.push([B.x-q+4+x,B.y-q+3]);for(let y=s;y<B.h+2*q-8;y+=s)P.push([B.x+B.w+q-5,B.y-q+3+y]);for(let x=B.w+2*q-8;x>=0;x-=s)P.push([B.x-q+4+x,B.y+B.h+q-5]);for(let y=B.h+2*q-8-s;y>=s;y-=s)P.push([B.x-q+4,B.y-q+3+y]);const n=Math.floor(bul*P.length),ch=Math.floor(t*9);P.forEach(([x,y],i)=>{const on=i<n,h=(i+ch)%3===0,hot=i>n-5&&bul<1;px(x,y,2,2,!on?'#2a2150':hot?'#ffffff':h?'#fff3c4':'#ff9a3c');if(on){g.globalCompositeOperation='lighter';g.globalAlpha=a*(h||hot?.42:.16);px(x-1,y-1,4,4,'#ff8a30');px(x-2,y,6,2,'#ff8a30');g.globalAlpha=a;g.globalCompositeOperation='source-over'}});
      g.globalCompositeOperation='lighter';g.imageSmoothingEnabled=B.k!==1;glo.forEach((L,i)=>{const p=pop[i],x=B.x+L.x*B.k,y=B.y;g.globalAlpha=a*(.07+.93*cl(p));g.drawImage(logo,L.x,0,L.w,logo.height,x,y,L.w*B.k,B.h);if(p>.05){g.globalAlpha=cl(p*.40);g.drawImage(L.a,x-24*B.k,y-24*B.k,L.a.width*B.k,L.a.height*B.k);if(p>1){g.globalAlpha=cl((p-1)*.9);g.drawImage(logo,L.x,0,L.w,logo.height,x,y,L.w*B.k,B.h)}}});g.imageSmoothingEnabled=false;g.globalCompositeOperation='source-over';g.globalAlpha=1}
    // 젖은 길: 위 그림을 뒤집어 물결치게
    const R0=Y+19,RH=VH-R0;for(let d=0;d<RH;d++){const s=Y+15-Math.floor(d*1.45);if(s<1)break;const w=Math.round(Math.sin(d*.55+t*2.3)*(.6+d*.035)+Math.sin(d*.17-t*1.1)*1.2);g.drawImage(E,0,s,VW,1,w,R0+d,VW,1)}
    {const q=g.createLinearGradient(0,R0,0,VH);q.addColorStop(0,'rgba(13,8,34,.34)');q.addColorStop(.55,'rgba(10,6,28,.62)');q.addColorStop(1,'rgba(7,4,20,.90)');g.fillStyle=q;g.fillRect(0,R0,VW,RH)}
    for(let n=Math.floor(cam/26)-1;n<(cam+VW)/26+1;n++)for(let k=0;k<4;k++){const r=rn(n*7+k*31),y=R0+3+Math.floor(r*(RH-4)),x=Math.round(n*26+rn(n+k*9)*26-cam);g.globalAlpha=.55;px(x,y,8+r*26,1,'#0b0722');g.globalAlpha=.16;px(x+6,y+1,6+r*18,1,'#a79cff')}g.globalAlpha=1;
    if(pop[3]>.1){g.globalCompositeOperation='lighter';const q=VW/2,z=g.createRadialGradient(q,VH,4,q,VH,Math.max(90,B.w*.62));z.addColorStop(0,`rgba(255,90,90,${.20*cl(pop[3])})`);z.addColorStop(1,'rgba(255,80,90,0)');g.fillStyle=z;g.fillRect(0,R0,VW,RH);g.globalCompositeOperation='source-over'}
    // 비, 물 튀김
    for(let i=0;i<CV.rain;i++){const z=.5+rn(i)*.9,l=4+z*7,sy=(190+rn(i+7)*120)*z,y=md(rn(i+3)*VH+t*sy,VH+20)-12,x=md(rn(i+11)*VW*1.3-y*.16-wx*z*.5,VW+20)-10;if(Math.abs(x-X)<25&&y>Y-62&&y<Y+14)continue;g.globalAlpha=.10+.20*(z-.5);g.strokeStyle='#c9ccff';g.beginPath();g.moveTo(x,y);g.lineTo(x-l*.16,y+l);g.stroke()}
    for(let i=0;i<26;i++){const u=md(t*1.9+rn(i),1),n=Math.floor(t*1.9+rn(i)),x=rn(i*13+n*7)*VW,y=Y+3+rn(i*5+n*3)*(VH-Y-6),r=1+u*4;g.globalAlpha=.40*(1-u);px(x-r,y,r*.8,1,'#d9d6ff');px(x+r*.2,y,r*.8,1,'#d9d6ff');if(u<.3)px(x,y-2,1,2,'#ffffff')}
    for(let i=0;i<7;i++){const u=md(t*3+i*.37,1);g.globalAlpha=.7*(1-u);px(X-36+i*12+(i-3)*u*2,Y-58+Math.abs(i-3)*3-u*4,1,1,'#ffffff')}g.globalAlpha=1;
    for(const s of sp){g.globalAlpha=cl(s.l*3);px(s.x,s.y,s.l>.3?2:1,s.l>.3?2:1,s.c)}g.globalAlpha=1;
    if(flash>.01){g.globalCompositeOperation='lighter';g.globalAlpha=flash*.42;px(0,0,VW,VH,'#ff9a70');g.globalAlpha=1;g.globalCompositeOperation='source-over'}
    // 아래 위 어둡게
    {const q=g.createLinearGradient(0,0,VW,0);q.addColorStop(0,'rgba(5,3,16,.55)');q.addColorStop(.18,'rgba(5,3,16,0)');q.addColorStop(.82,'rgba(5,3,16,0)');q.addColorStop(1,'rgba(5,3,16,.55)');g.fillStyle=q;g.fillRect(0,0,VW,VH)}
    if(dk>.004){g.globalAlpha=cl(dk);px(0,0,VW,VH,'#000');g.globalAlpha=1}}
  function step(dt){t+=dt;pt+=dt;wx+=dt*CV.walk;hear();foot();{const u=cl((t-CV.dark)/CV.fade),k=1-u*u*(3-2*u);dk=fx||ph!=='wait'?dk*Math.pow(.002,dt):Math.min(dk,k)}
    // 지나가는 가게부터 하나씩 켜짐
    for(let i=0;i<NS;i++){const s=sh[i],x=md(shopAt(i).x-wx+PER/2,PER)-PER/2;if(ph==='wait'&&!lit){if(x<46&&x>-VW*.6&&!s.g){s.g=1;s.f=.34}if(x<-VW*.62||x>VW*.62)s.g=0}if(s.f>0){s.f-=dt;s.v=(Math.sin(s.f*95)>-.15?1:.12)*s.g}else s.v+=(s.g-s.v)*Math.min(1,dt*9)}
    if(ph==='wait'&&t>CV.auto)fire();
    if(lt>=0&&lt<90){const a=lt;lt+=dt;bul=cl(lt/.55);const B=logoBox();if(a===0){snd('clack',1.2,.8);bell()}for(let i=0;i<4;i++){const T0=.55+i*CV.gap;if(a<T0&&lt>=T0){pop[i]=1.9;spark(B.x+(glo[i].x+glo[i].w/2)*B.k,B.y+B.h*.6,9,['#ffffff','#ffd27a','#ff6a6a']);snd('zap',1+i*.14);c.rumble(.4,50);flash=Math.max(flash,.25)}}if(a<1.25&&lt>=1.25){flash=1;pop=pop.map(()=>2);snd('boom');c.rumble(.8,140);sh.forEach(s=>{if(!s.g||ph!=='wait')s.g=1});lit=1}}
    for(let i=0;i<4;i++){const T0=.55+i*CV.gap;if(pop[i]>0){const age=lt-T0;if(age<.34&&lt<90)pop[i]=Math.sin(age*120+i)>-.25?1.7:.15;else pop[i]+=((1+.06*Math.sin(t*3+i))*(rn(Math.floor(t*12)+i*9)>.992?.45:1)-pop[i])*Math.min(1,dt*8)}}
    flash*=Math.pow(.004,dt);for(const s of sp){s.l-=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=190*dt}sp=sp.filter(s=>s.l>0);
    if(ph==='run'&&(pt>=9||pt>.35&&lt>1.75)){lt=Math.max(lt,2);pop=pop.map(()=>1);bul=1;go('on');c.music();c.menu()}
    if(ph==='wait'&&lt>CV.menu&&lt<90){go('on');c.music();c.menu()}
    if(ph==='on')gOff+=(1-gOff)*Math.min(1,dt*4)}
  o.tick=dt=>{if(!E||!wall)return;acc+=dt;if(acc<1/32)return;const d=Math.min(.08,acc);acc=0;size();step(d);draw(d)};
  // 사진 찍기(켤 때 먼저 보이는 그림과 앱 그림을 만들 때만 씀)
  o.still=async(w,h,f={})=>{await o.load();folk();const a=innerWidth;VH=f.vh||(w<h?Math.round(cl(h/w*216,300,480)):300);VW=Math.round(VH*w/h);E.width=VW;E.height=VH;g.imageSmoothingEnabled=false;t=f.t||1;wx=f.wx||40;lt=f.lt??-9;lit=f.lit||0;pop=Array(4).fill(f.pop||0);bul=f.bul||0;flash=0;sp=[];sh.forEach((s,i)=>s.v=f.lit?1:0);gOff=0;draw(0);return E.toDataURL('image/png')};
  return o}
