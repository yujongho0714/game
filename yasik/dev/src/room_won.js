// 골목 돈: 진짜 돈처럼 생긴 지폐 4가지와 동전 4가지. 그림은 모두 여기서 그림(진짜 지폐의 인물·무늬는 쓰지 않음. '골목은행' 돈)
import * as T from 'three';
// ── 표: 값, 글자, 바탕색 셋(왼쪽·가운데·오른쪽), 진한 잉크, 얼굴 그림, 길이
const NOTE=[
 {v:50000,t:'오만 원',c:['#f3dc8c','#f8ecc0','#e9b64c'],k:'#7a4a10',f:'cat',w:1},
 {v:10000,t:'만 원',c:['#a9d3a0','#e3f0d2','#6fb07c'],k:'#1d5a3a',f:'fish:bean',w:.975},
 {v:5000,t:'오천 원',c:['#f0b694','#fbe6d2','#dd8258'],k:'#8a3316',f:'tteok',w:.95},
 {v:1000,t:'천 원',c:['#a6c4e4','#e2ecf6','#6b93c8'],k:'#234a86',f:'oden',w:.925}];
const COIN=[{v:500,c:['#f4f6f8','#b9c1ca','#7d8792'],r:1,m:'crane'},{v:100,c:['#eef1f4','#b3bbc5','#77818c'],r:.9,m:'fish'},{v:50,c:['#eef1f4','#b0b8c2','#77818c'],r:.82,m:'rice'},{v:10,c:['#f0c3a0','#c98a5c','#8f5a36'],r:.72,m:'cart'}];
export const FLY={max:7,ms:720,gap:55};           // 날아가는 돈: 많아야 몇 장, 몇 밀리초, 사이
const NW=640,NH=290,cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},rn=i=>{const x=Math.sin(i*91.7+3.3)*43758.5453;return x-Math.floor(x)};
const URL_={},CV={};let ready=null;
// 금액을 돈으로 나눔(큰 것부터)
export function split(v,max=99){const o=[];v=Math.max(0,Math.round(v/10)*10);for(const q of[...NOTE,...COIN])while(v>=q.v&&o.length<max){o.push(q.v);v-=q.v}return o}
const load=u=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
// 그림에서 빈 둘레를 뺀 자리
function box(i){const c=cv(i.width,i.height),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);const p=g.getImageData(0,0,c.width,c.height).data;let a=c.width,b=c.height,x1=0,y1=0;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(p[(y*c.width+x)*4+3]>20){if(x<a)a=x;if(x>x1)x1=x;if(y<b)b=y;if(y>y1)y1=y}return x1>a?[a,b,x1-a+1,y1-b+1]:[0,0,c.width,c.height]}
// 그림을 판화처럼: 어두운 곳은 촘촘하고 굵은 빗금
function engrave(img,n,ink){const a=cv(n,n),g=a.getContext('2d',{willReadFrequently:true});const b=box(img),k=n*.96/Math.max(b[2],b[3]);g.drawImage(img,...b,(n-b[2]*k)/2,(n-b[3]*k)/2,b[2]*k,b[3]*k);const d=g.getImageData(0,0,n,n),p=d.data,R=parseInt(ink.slice(1,3),16),G=parseInt(ink.slice(3,5),16),B=parseInt(ink.slice(5,7),16);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=(y*n+x)*4,al=p[i+3]/255;if(al<.05){p[i+3]=0;continue}const L=(p[i]*.35+p[i+1]*.5+p[i+2]*.15)/255,dk=Math.min(1,Math.max(0,1.12-L*1.05)),s1=.5+.5*Math.sin((x+y*.55)*1.25),s2=.5+.5*Math.sin((x*.55-y)*1.25),ln=Math.max(0,Math.min(1,(dk*1.25-s1)*3)),l2=dk>.5?Math.max(0,Math.min(1,(dk*1.2-.35-s2)*3)):0,z=Math.max(ln,l2,dk*.42);p[i]=R;p[i+1]=G;p[i+2]=B;p[i+3]=255*al*z}
  g.putImageData(d,0,0);return a}
function note(q,img){const c=cv(NW,NH),g=c.getContext('2d'),W=NW,H=NH,ink=q.k;const bg=g.createLinearGradient(0,0,W,0);bg.addColorStop(0,q.c[0]);bg.addColorStop(.3,q.c[1]);bg.addColorStop(.62,q.c[1]);bg.addColorStop(1,q.c[2]);g.fillStyle=bg;g.fillRect(0,0,W,H);
  // 가는 물결무늬(진짜 지폐처럼 촘촘하게)
  g.strokeStyle=ink;g.lineWidth=.8;for(let j=0;j<34;j++){g.globalAlpha=.13;g.beginPath();for(let x=0;x<=W;x+=6){const y=H*(j/33)+Math.sin(x*.021+j*.45)*13+Math.sin(x*.05-j*.3)*5;x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
  // 가운데 꽃무늬
  for(let r=0;r<3;r++){g.globalAlpha=.2;g.lineWidth=1;g.beginPath();for(let a=0;a<=720;a++){const t=a/720*Math.PI*2,R=(54+r*19)*(1+.26*Math.cos(t*(11+r*2)));const x=W*.43+Math.cos(t)*R*1.15,y=H*.53+Math.sin(t)*R;a?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
  // 숨은 그림 자리
  g.globalAlpha=.55;g.fillStyle='#fffdf3';g.beginPath();g.ellipse(W*.155,H*.55,62,78,0,0,7);g.fill();g.globalAlpha=1;
  if(img){const w=engrave(img,120,ink);g.globalAlpha=.2;g.drawImage(w,W*.155-60,H*.55-60);g.globalAlpha=1;
    g.save();g.beginPath();g.ellipse(W*.795,H*.5,92,112,0,0,7);const z=g.createRadialGradient(W*.795,H*.45,20,W*.795,H*.5,115);z.addColorStop(0,'#fffaf0');z.addColorStop(1,q.c[1]);g.fillStyle=z;g.globalAlpha=.85;g.fill();g.clip();g.globalAlpha=.3;g.strokeStyle=ink;for(let j=0;j<46;j++){g.lineWidth=.8;g.beginPath();g.moveTo(W*.64,H*.1+j*5.2);g.lineTo(W*.95,H*.1+j*5.2);g.stroke()}g.globalAlpha=1;g.drawImage(engrave(img,360,ink),W*.795-90,H*.5-90,180,180);g.restore()}
  g.strokeStyle=ink;g.lineWidth=3;g.globalAlpha=.75;g.beginPath();g.ellipse(W*.795,H*.5,92,112,0,0,7);g.stroke();g.lineWidth=1;g.beginPath();g.ellipse(W*.795,H*.5,98,118,0,0,7);g.stroke();g.globalAlpha=1;
  // 글자
  const F="'Gowun Dodum','Jua',sans-serif";g.fillStyle=ink;g.textBaseline='alphabetic';g.textAlign='left';g.font=`700 58px Georgia,'Times New Roman',serif`;g.fillText(q.v,22,62);g.font=`700 27px ${F}`;g.textAlign='center';g.fillText('골목은행',W*.43,50);g.font=`700 50px 'Jua',${F}`;g.fillText(q.t,W*.43,H*.60);g.font=`15px ${F}`;g.fillText('야식골목에서만 쓰는 돈',W*.43,H*.71);
  g.font=`700 34px Georgia,'Times New Roman',serif`;g.textAlign='right';g.fillText(q.v,W*.64,H-22);
  // 붉은 도장, 번호, 점자, 반짝이 띠
  g.strokeStyle=g.fillStyle='#c0322a';g.lineWidth=2.5;g.strokeRect(W*.335,H-62,38,38);g.font=`700 16px ${F}`;g.textAlign='center';g.fillText('골목',W*.335+19,H-45);g.fillText('총장',W*.335+19,H-28);
  g.fillStyle='#22282f';g.font='700 17px Menlo,Consolas,monospace';g.textAlign='left';g.fillText('YS '+(2700000+q.v*7%99991)+' K',24,H-16);g.save();g.translate(W-13,H-24);g.rotate(-Math.PI/2);g.font='700 13px Menlo,Consolas,monospace';g.fillText('YS '+(2700000+q.v*7%99991)+' K',0,0);g.restore();
  if(q.v>=5000){const h=g.createLinearGradient(0,0,0,H);['#d8dee6','#f6e7b8','#cfe9e2','#e9d3ee','#f4f6f8','#cfdcf0','#d8dee6'].forEach((k,i)=>h.addColorStop(i/6,k));const w=q.v===50000?17:11,x=W*.262;g.globalAlpha=.92;g.fillStyle=h;g.fillRect(x,0,w,H);g.globalAlpha=.5;g.fillStyle='#8b95a1';for(let y=8;y<H;y+=24)g.fillRect(x+w/2-2,y,4,9);g.globalAlpha=1}
  g.strokeStyle=ink;g.globalAlpha=.55;g.lineWidth=2;g.strokeRect(9,9,W-18,H-18);g.globalAlpha=.3;g.lineWidth=1;g.strokeRect(13,13,W-26,H-26);g.globalAlpha=1;
  const s=g.createLinearGradient(0,0,W,H);s.addColorStop(0,'#ffffff40');s.addColorStop(.45,'#ffffff00');s.addColorStop(1,'#00000022');g.fillStyle=s;g.fillRect(0,0,W,H);return c}
function coin(q,n=220){const c=cv(n,n),g=c.getContext('2d'),m=n/2,R=m-4;const disc=(r,a,b)=>{const h=g.createLinearGradient(m-r,m-r,m+r,m+r);h.addColorStop(0,a);h.addColorStop(1,b);g.fillStyle=h;g.beginPath();g.arc(m,m,r,0,7);g.fill()};disc(R,q.c[1],q.c[2]);g.strokeStyle=q.c[2];g.lineWidth=2;for(let i=0;i<90;i++){const a=i/90*Math.PI*2;g.beginPath();g.moveTo(m+Math.cos(a)*(R-5),m+Math.sin(a)*(R-5));g.lineTo(m+Math.cos(a)*R,m+Math.sin(a)*R);g.stroke()}disc(R-6,q.c[0],q.c[1]);disc(R-15,q.c[2],q.c[0]);disc(R-18,q.c[0],q.c[1]);
  const emb=f=>{g.save();g.translate(2.5,2.5);g.globalAlpha=.55;g.fillStyle=g.strokeStyle='#ffffff';f();g.restore();g.fillStyle=g.strokeStyle=q.c[2];f();g.globalAlpha=1};
  emb(()=>{g.font=`700 ${q.v>99?74:88}px Georgia,'Times New Roman',serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(q.v,m,m+4)});emb(()=>{g.font="700 21px 'Gowun Dodum',sans-serif";[...'골목은행'].forEach((t,i)=>{const a=-Math.PI/2+(i-1.5)*.33;g.save();g.translate(m+Math.cos(a)*(R-38),m+Math.sin(a)*(R-38));g.rotate(a+Math.PI/2);g.fillText(t,0,0);g.restore()})});
  emb(()=>{for(let i=-5;i<=5;i++){const a=Math.PI/2+i*.11;g.beginPath();g.ellipse(m+Math.cos(a)*(R-35),m+Math.sin(a)*(R-35),4,9,a+(i<0?.5:-.5),0,7);g.fill()}});
  const s=g.createLinearGradient(0,0,n,n);s.addColorStop(.2,'#ffffff90');s.addColorStop(.42,'#ffffff00');s.addColorStop(.6,'#ffffff30');s.addColorStop(.75,'#ffffff00');g.fillStyle=s;g.beginPath();g.arc(m,m,R-6,0,7);g.fill();return c}
const CSS=`.wn{position:relative;display:inline-block;vertical-align:middle;height:30px}.wn img{position:absolute;bottom:0;border-radius:2px;box-shadow:0 1px 3px #0007}.wn img.c{border-radius:50%}.wnR{display:flex;justify-content:center;margin:7px 0 2px}.wnbt{display:inline-block;height:1.15em;border-radius:2px;vertical-align:-.2em;margin-right:5px;box-shadow:0 1px 2px #0006}.wnF{position:fixed;left:0;top:0;z-index:25;pointer-events:none;will-change:transform}.wnF img{display:block;border-radius:2px;box-shadow:0 2px 5px #0008}.wnF img.c{border-radius:50%}#sales.wnb{animation:wnb .22s}@keyframes wnb{45%{filter:brightness(1.12);scale:1.07}}@media(max-height:480px){.wnR{display:none}}@media(prefers-reduced-motion:reduce){.wnF{display:none}}`;
export const btn=v=>URL_[v]?`<img alt="" class="wnbt" src="${URL_[v]}">`:'';
// 그림 준비. 얼굴은 게임 음식·고양이 모형을 찍어서 판화로 바꿈
export function init(W,M,IC){if(ready)return ready;const t=document.createElement('style');t.textContent=CSS;document.head.append(t);const shot={};for(const q of NOTE)try{shot[q.v]=W.icon(M.iconModel(q.f),200,q.f==='cat'?{dir:[.45,.25,1]}:q.f.startsWith('fish')?{dir:[.1,1.6,1]}:{})}catch(e){}
  for(const q of COIN){CV[q.v]=coin(q);URL_[q.v]=CV[q.v].toDataURL()}IC.coin=URL_[500];
  return ready=Promise.all(NOTE.map(async q=>{CV[q.v]=note(q,shot[q.v]?await load(shot[q.v]):null);URL_[q.v]=CV[q.v].toDataURL('image/jpeg',.9)}))}
const isC=v=>v<1000,nw=(v,h)=>isC(v)?h*(COIN.find(q=>q.v===v)||COIN[0]).r*.9:h*NW/NH*NOTE.find(q=>q.v===v).w;
// 부채처럼 펼친 돈(글자 옆). 큰 돈부터 많아야 n장
export function fan(v,h=30,n=5){const L=split(v,n);if(!L.length||!URL_[L[0]])return'';let x=0,o='';L.forEach((q,i)=>{const w=nw(q,isC(q)?h*.9:h*.86);o+=`<img alt="" class="${isC(q)?'c':''}" src="${URL_[q]}" style="left:${x.toFixed(0)}px;width:${w.toFixed(0)}px;transform:rotate(${isC(q)?0:((i-(L.length-1)/2)*4).toFixed(0)}deg)">`;x+=i<L.length-1?(isC(q)?w*.62:w*.3):w});return`<span class="wn" style="width:${x.toFixed(0)}px;height:${h}px">${o}</span>`}
export const row=v=>{const f=fan(v,46,7);return f?`<div class="wnR">${f}</div>`:''};
// 손님 자리에서 오늘 번 돈 칸으로 지폐와 동전이 날아감
export function rain(x,y,v){const to=document.getElementById('sales');if(!URL_[1000]||!to||document.hidden||!(v>0))return;const r=to.getBoundingClientRect();if(!r.width)return;const L=split(v,FLY.max);if(document.querySelectorAll('.wnF').length>21)return;
  L.forEach((q,i)=>{const c=isC(q),w=nw(q,c?26:27),e=document.createElement('div');e.className='wnF';e.innerHTML=`<img alt="" class="${c?'c':''}" src="${URL_[q]}" style="width:${w.toFixed(0)}px">`;document.body.append(e);const sx=x-w/2+(rn(i+v)-.5)*46,sy=y-14+(rn(i*3+v)-.5)*22,tx=r.left+r.width*.3-w/2,ty=r.top+r.height*.35-12,a=(rn(i+7)-.5)*50,k=(px,py,s,t,o)=>({transform:`translate(${px.toFixed(0)}px,${py.toFixed(0)}px) rotate(${t.toFixed(0)}deg) scale(${s})`,opacity:o});
    const an=e.animate([k(sx,sy+12,.3,a*2,0),{...k(sx+(rn(i+2)-.5)*30,sy-30,1.1,a,1),offset:.28,easing:'cubic-bezier(.5,0,.8,.5)'},k(tx,ty,.42,a*.3,.95)],{duration:FLY.ms,delay:i*FLY.gap,fill:'both',easing:'ease-out'});const end=()=>{if(!e.isConnected)return;e.remove();to.classList.remove('wnb');void to.offsetWidth;to.classList.add('wnb')};an.onfinish=end;an.oncancel=end;setTimeout(end,FLY.ms+i*FLY.gap+600)})}
// fly() 글자에서 금액 읽기: '+5,000' 또는 '손맛 팁 300'
export const amount=h=>{const m=/^\+([\d,]+)/.exec(h)||/손맛 팁 ([\d,]+)/.exec(h);return m?+m[1].replace(/,/g,''):0};
// 금고 속 돈다발: 오만 원 묶음과 종이 띠
export function bundle(old){if(!CV[50000])return old;old.geometry.computeBoundingBox();const b=old.geometry.boundingBox,s=b.getSize(new T.Vector3),c=b.getCenter(new T.Vector3),tx=f=>{const q=cv(512,232),g=q.getContext('2d');f(g,512,232);const t=new T.CanvasTexture(q);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return new T.MeshStandardMaterial({map:t,color:'#a89878',roughness:1,envMapIntensity:.3})};
  const band=(g,x,w,h)=>{g.fillStyle='#f6f1e4';g.fillRect(x,0,w,h);g.fillStyle='#c0322a';g.fillRect(x+5,0,4,h);g.fillRect(x+w-9,0,4,h)},top=tx((g,w,h)=>{g.drawImage(CV[50000],0,0,w,h);band(g,w*.40,w*.2,h);g.fillStyle='#7a4a10';g.font="700 30px Jua,sans-serif";g.textAlign='center';g.fillText('골목',w*.5,h*.45);g.fillText('은행',w*.5,h*.62)}),paper=(bw)=>tx((g,w,h)=>{g.fillStyle='#efe0ad';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=5){g.fillStyle=['#d9bd6e','#fbf1cf','#c9a957'][(y/5)%3];g.fillRect(0,y,w,2)}if(bw)band(g,w*.40,w*.2,h)}),L=paper(1),E=paper(0),g=new T.BoxGeometry(s.x*.97,s.y*.94,s.z*.97);g.translate(c.x,c.y,c.z);
  return s.x>=s.z?{geometry:g,material:[E,E,top,top,L,L]}:{geometry:g,material:[L,L,top,top,E,E]}}
// 바닥에 떨어진 동전(입체)
export function coin3(){const t=new T.CanvasTexture(CV[500]||coin(COIN[0]));t.colorSpace=T.SRGBColorSpace;const f=new T.MeshStandardMaterial({map:t,roughness:.35,metalness:.35}),e=new T.MeshStandardMaterial({color:'#aab3bd',roughness:.4,metalness:.5}),G=new T.Group;const m=new T.Mesh(new T.CylinderGeometry(.17,.17,.035,32),[e,f,f]);m.rotation.x=1.15;m.position.y=.10;m.castShadow=true;G.add(m);return G}
