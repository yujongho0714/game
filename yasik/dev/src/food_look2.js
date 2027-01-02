// 남은 음식 겉모습: 마실 것의 투명함과 얼음, 초밥과 고기의 물기, 치즈와 버터의 은은한 빛, 빵 껍질 결. 색과 모양은 그대로 두고 빛만 얹음
// food_look.js(첫째 묶음) 위에 얹는 것. 켜고 끄기는 food_look.js 의 flOn(느린 폰에서 꺼짐, ?shine=0)을 그대로 따름
// 점마다 적힌 재질 번호 k 를 10+10*갈래+옛 번호 로 적음. 꺼지면 옛 번호만 읽으니 옛 모습과 같음
import * as T from 'three';
export const CUP=1,GLASS=2,ICE=3,CRUST=4,WET=5,WAX=6,GRAIN=7,FRUIT=8,RICE=9,CLEAR=10; // CLEAR: 빈 유리의 바깥벽. 빛줄기와 가장자리만 남기고 비워서 속이 정말로 들여다보임
export const kOf=(t,b=7)=>10+10*t+b;
// 숫자는 여기만: [결 깊이, 결 촘촘함, 등불 비침, 번진 빛, 가장자리 빛]
const PT={4:[.0060,6.5,.05,.10,.10],5:[.0006,55,.26,.07,.10],6:[.0004,60,.10,.10,.10],7:[.0060,9,0,.05,.05],8:[.0004,80,.34,.14,.20],9:[.0004,80,.12,.08,.22]};
export const F2={near:.0045,far:.011,drop:66,crust:.0058,sauce:.0050,rest:.0024}; // near~far: 화면 한 점이 이보다 크면 잔결을 뺌. drop: 컵 물방울 촘촘함
const f=x=>{const s=String(x);return /[.e]/.test(s)?s:s+'.'};
const tab=()=>Object.entries(PT).map(([k,a])=>`if(abs(kF-${f(+k)})<.5){fA=vec4(${a.slice(0,4).map(f)});fE=${f(a[4])};}`).join('');
const P=()=>[
['varying vec3 vON;float gD;',`varying vec3 vON;float kF,fQ,fE,gS,gC;vec2 gW;vec4 fA,fD;vec3 nS;float gD,fT;float flS(vec3 p){return sin(p.x+1.7*sin(p.z*.61+p.y*.4))*sin(p.z*1.13+1.3*sin(p.x*.47+p.y*.7)+p.y*.8);}`],
['float kd=floor(vK+.5);',`float kd=floor(vK+.5);kF=fQ=fE=gS=gC=0.;fT=0.;gW=vec2(0.);fA=fD=vec4(0.);if(kd>19.5){kF=floor(kd/10.)-1.;kd-=kF*10.+10.;if(uFL<.5)kF=0.;}
 if(kF>.5){vec3 w=fwidth(vOP);fQ=1.-smoothstep(${f(F2.near)},${f(F2.far)},length(w));${tab()}}`],
['gD=dot(q,vec3(.34,.5,.16));diffuseColor.rgb*=q*1.06;}',`gD=dot(q,vec3(.34,.5,.16));diffuseColor.rgb*=q*1.06;if(uFL>.5){vec2 tx=dFdx(vT),ty=dFdy(vT);float v=1.-smoothstep(4.,7.,max(length(tx),length(ty))*2048.),rg=q.g/max(q.r,.02),rb=q.b/max(q.r,.02);
  gC=smoothstep(.10,.22,rg)*(1.-smoothstep(.62,.80,rg))*(1.-smoothstep(.30,.50,rb));gS=(1.-smoothstep(.12,.26,rg))*smoothstep(.10,.28,q.r);float s=sqrt(gD);
  if(v>0.){gW=clamp(vec2(sqrt(dot(texture2D(tA,vT+tx,.6).rgb,vec3(.34,.5,.16))),sqrt(dot(texture2D(tA,vT+ty,.6).rgb,vec3(.34,.5,.16))))-sqrt(dot(texture2D(tA,vT,.6).rgb,vec3(.34,.5,.16))),-.16,.16)*v*mix(mix(${f(F2.rest)},${f(F2.crust)},gC),${f(F2.sauce)},gS);}}}`],
// 잔결과 물결: 면 기울기에 더함
['dh.y*r2);normal=normalize(abs(dt)*normal-gr);',`dh.y*r2);if(kd>7.5&&kd<9.5&&uFL>.5)gr=sign(dt)*(gW.x*r1+gW.y*r2);
  nS=normal;if(kF>9.5){float x=nS.x;if(abs(x)<.84&&abs(x+.50)>.042&&abs(x+.34)>.016&&abs(x-.68)>.022)discard;kF=2.;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.),.75);}if(kF>.5){float h=0.;if(kF<3.5||kF>4.5&&kF<6.5||kF>7.5)gr*=.12;if(fA.x>0.){if(fQ>0.)h=(kF<4.5||kF>6.5&&kF<7.5?tri(0,fA.y):flS(vOP*fA.y))*fA.x*fQ;}
   else if(kF<1.5){vec3 no=cross(dFdx(vOP),dFdy(vOP));fT=step(.6,abs(no.y)/max(length(no),1e-9));if(fT>.5){normal=normalize(mix(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz,.9));r1=cross(sy,normal);r2=cross(normal,sx);dt=dot(sx,r1);gr=vec3(0.);vec2 G=flG(vOP.xz*1.6)*.022-vOP.xz*5.*min(1.,.07/max(length(vOP.xz),.01));h=0.;vec2 p=vOP.xz;gr+=sign(dt)*(dot(G,dFdx(p))*r1+dot(G,dFdy(p))*r2);}
    else if(fQ>0.){vec2 a=vec2(atan(vON.z,vON.x)*.065,vOP.y)*${f(F2.drop/30)};fD=flD(a)*fQ;h=fD.x*.0007;}}
   else if(kF>2.5&&kF<3.5){if(fQ>0.)h=flS(vOP*70.)*.0005*fQ;}
   gr+=sign(dt)*(dFdx(h)*r1+dFdy(h)*r2);}
  normal=normalize(abs(dt)*normal-gr);`],
['#include <opaque_fragment>',`if(uFL>.5&&(kF>.5||kd>7.5&&kd<9.5)){vec3 vv=normalize(vViewPosition),rv=reflect(-vv,normal),rw=(vec4(rv,0.)*viewMatrix).xyz,W=vec3(1.,.94,.84),c=diffuseColor.rgb;
 float nv=clamp(dot(vv,normal),0.,1.),e=1.-nv,fr=e*e*e,a1=max(dot(rw,vec3(-.391,.869,.304)),0.),a2=max(dot(rw,vec3(.473,.788,-.394)),0.);
 if(kF<.5)outgoingLight+=W*(gS*(.30*pow(a1,44.)+.18*pow(a2,26.))+gC*(.12*pow(a1,22.)+.05*pow(a2,14.))+(1.-min(1.,gS+gC))*(.13*pow(a1,34.)+.05*pow(a2,20.)));
 else if(fA.x>0.){float l=0.;if(fA.z>.02){vec2 p=rw.xz/max(rw.y,.12);l=rw.y>0.?flB(p,vec2(-.50,-.86),vec2(.20,.045),.22)+flB(p,vec2(-.50,-1.06),vec2(.20,.045),.22)+.7*flB(p,vec2(.30,-1.62),vec2(.26,.05),.26):0.;}
  outgoingLight+=W*(fA.z*(l*.45+.55*pow(a1,60.))+fA.w*(pow(a1,14.)+.5*pow(a2,10.)))+mix(c,W,.35)*fE*fr;}
 else if(kF<1.5&&fT>.5){vec2 p=rw.xz/max(rw.y,.12);float l=flB(p,vec2(-.50,-.86),vec2(.20,.045),.04)+flB(p,vec2(-.50,-1.06),vec2(.20,.045),.04)+.8*flB(p,vec2(.30,-1.62),vec2(.26,.05),.05);outgoingLight+=W*(l*.42+.10*pow(a1,18.))+vec3(.95,.84,.74)*fr*.14;}
 else if(kF<2.5){float x=nS.x,k=kF<1.5?1.:.6,s=.30*(1.-smoothstep(.05,.10,abs(x+.50)))+.20*(1.-smoothstep(.015,.05,abs(x+.30)))+.17*(1.-smoothstep(.02,.07,abs(x-.68)));
  float ed=smoothstep(.62,.93,abs(x));outgoingLight*=1.-.22*ed*k;outgoingLight+=c*k*.40*(1.-ed)*smoothstep(-.1,.8,x);outgoingLight+=W*s*k*(1.-.6*abs(vON.y))+vec3(.9,.95,1.)*fr*.16+W*(.35*pow(a1,50.));
  if(fD.x+fD.y>0.)outgoingLight=outgoingLight*(1.+.18*fD.x)+W*(fD.x*.10+fD.y*.03+fD.x*.50*smoothstep(.15,.60,dot(fD.zw,vec2(-.5,.6))));}
 else{float q=tri(0,7.);outgoingLight+=vec3(.80,.92,1.)*(fr*.40+.14*smoothstep(.50,.58,q)*(1.-smoothstep(.58,.66,q))*nv)+W*(.60*pow(a1,40.)+.30*pow(a2,24.));outgoingLight*=mix(1.,.80+.30*nv,.7);}}
#include <opaque_fragment>`]];
// patchMat 이 글자를 다 바꾸고 food_look.js 까지 끝난 뒤에 부름
export function look2(sh){let g=sh.fragmentShader;if(!g.includes('uniform float uFL,uFT;')||!g.includes('float flB('))return 0;
  const L=P();for(const[a]of L)if(g.split(a).length!==2){console.warn('음식 윤기 2 못 끼움',a);
    // 번호 읽기만은 꼭 바꿈(안 그러면 갈래 번호를 못 읽어 색이 틀림)
    sh.fragmentShader=g.replace(L[1][0],'float kd=floor(vK+.5);if(kd>19.5)kd=mod(kd,10.);');return 0}
  for(const[a,b]of L)g=g.replace(a,()=>b);sh.fragmentShader=g;return 1}

// ── 모형마다 어느 덩어리가 무엇인지 적기. r,g,b 는 0~1 화면 색, k 옛 번호, b 덩어리 크기 {x0,x1,y0,y1,z0,z1,n}
const sat=(r,g,b)=>{const M=Math.max(r,g,b);return M?(M-Math.min(r,g,b))/M:0};
const all=t=>()=>t,ice1=(r,g,b,k,B)=>k===7&&B.n===56?ICE:0;
const drink=(r,g,b,k,B)=>k!==7?0:B.n===56?ICE:sat(r,g,b)<.14&&B.y1-B.y0<.03?GLASS:B.n===12?WET:B.n===162?FRUIT:CUP;
const mugR=(r,g,b,k)=>k!==7?0:sat(r,g,b)>.45?CUP:r>b+.02&&sat(r,g,b)<.1?0:GLASS;
const sushi=(r,g,b,k,B)=>sat(r,g,b)<.13?RICE:k===7&&Math.max(r,g,b)<.28&&sat(r,g,b)<.5?WAX:k===7?WET:0;
const K7=t=>(r,g,b,k)=>k===7?t:0;
const RULE={americano:drink,strawlatte:drink,bubbletea:drink,cola:(r,g,b,k,B)=>k!==7?0:B.n===56?ICE:CUP,
 dk_cola:(r,g,b,k,B)=>k!==7?0:B.x0<0?CUP:WAX,dk_cider:(r,g,b,k,B)=>k!==7?0:B.x0<0?CUP:WAX,pk_ck:K7(WAX),
 beer:mugR,br_0:mugR,br_1:mugR,br_2:mugR,br_3:mugR,br_4:mugR,br_5:mugR,
 cafe:(r,g,b,k,B)=>k===7&&sat(r,g,b)>.4?CUP:0,
 gyeranppang:(r,g,b,k)=>k===7?(g>r&&g>b*1.3?0:WET):sat(r,g,b)>.4?CRUST:0,gungoguma:(r,g,b,k)=>k===7?WAX:GRAIN,
 ig_egg:all(WAX),ig_fruit:K7(FRUIT),ig_cheese:K7(WAX),ig_sauce:K7(WAX),ig_herb:(r,g,b,k)=>k===7&&sat(r,g,b)>.4?WAX:0,
 ig_rnood:all(WAX),ig_cone:all(CRUST),ig_bean:K7(WET),
 ig_sc:all(WAX),pk_sc:all(WAX),
 ig_patty:all(WET),bk_p0:all(WET),bk_p1:0,bk_sa:all(WET),bk_ch:all(WAX),bk_bt:0,st_bu:all(WAX),
 st_m0:K7(WET),st_a0:K7(WAX),st_a1:K7(WAX),st_t0:K7(FRUIT),st_t1:K7(FRUIT),
 hd_s0:all(WET),hd_k:all(WET),hd_m:all(WET),om_e:all(WAX),om_k:all(WET),
 su_egg:all(WAX),su_negg:(r,g,b,k,B)=>sushi(r,g,b,k,B)===WET?WAX:sushi(r,g,b,k,B),
 burger:(r,g,b,k)=>k!==7?0:sat(r,g,b)<.3?RICE:g>r*.72?WAX:WET};
for(const n of['su_ri','su_sal','su_nsal','su_tun','su_ntun','su_shr','su_nshr','su_blk','su_blt'])RULE[n]=sushi;
// 얼음에 비칠 마실 것 색, 안쪽 면이 비어 바닥이 보이던 것, 뒤집힌 면
const TINT={americano:'#3a1a0e',strawlatte:'#f08fa6',cola:'#3a160c'},INNER={ig_cone:()=>1,br_0:(r,g,b,k,B)=>1};
export function tag(n,g){const R=RULE[n];if(!R&&!INNER[n])return g;
  try{const Pp=g.attributes.position.array,N=g.attributes.normal.array,C=g.attributes.color.array,K=g.attributes.k.array,I=g.index.array,V=K.length,p=new Uint32Array(V);for(let i=0;i<V;i++)p[i]=i;
  const fd=x=>{while(p[x]!==x){p[x]=p[p[x]];x=p[x]}return x};for(let i=0;i<I.length;i+=3){const a=fd(I[i]),b=fd(I[i+1]);p[b]=a;const c=fd(I[i+2]);p[c]=a}
  const M=new Map;for(let i=0;i<V;i++){const r=fd(i);let o=M.get(r);if(!o)M.set(r,o={v:[],c:[0,0,0],m:[0,0,0],x0:9,x1:-9,y0:9,y1:-9,z0:9,z1:-9,n:0});o.v.push(i);o.n++;const x=Pp[i*3],y=Pp[i*3+1],z=Pp[i*3+2];o.x0=Math.min(o.x0,x);o.x1=Math.max(o.x1,x);o.y0=Math.min(o.y0,y);o.y1=Math.max(o.y1,y);o.z0=Math.min(o.z0,z);o.z1=Math.max(o.z1,z);for(let j=0;j<3;j++){o.c[j]+=C[i*3+j];o.m[j]+=N[i*3+j]}}
  const s=x=>Math.pow(Math.max(0,x),1/2.2),flip=new Set;let pn=0;const ti=TINT[n]&&new T.Color(TINT[n]);
  for(const[r,o]of M){const q=o.c.map(x=>s(x/o.n)),k=K[o.v[0]],m=o.m.map(x=>x/o.n);
    const t=R?R(...q,k,o):0;
    // 뒤집힌 면 바로 세우기: 콜라 윗면, 초밥 재료 옆면, 햄버거 상추 윗장
    if(n==='cola'&&k===7&&o.n===31&&m[1]<0&&(o.v.forEach(i=>{Pp[i*3+1]+=.004}),1)||n.startsWith('su_')&&k===7&&o.n>60&&Math.abs(m[0])>.6&&m[0]*(o.x0+o.x1)<0||n==='burger'&&k===0&&q[1]>q[0]*1.15)flip.add(r);
    // 초밥 옆면은 뒤집힌 채 그늘을 구워서 까맸음: 밝기를 되살림
    if(n.startsWith('su_')&&k===7&&o.n>60&&Math.abs(m[0])>.6)for(const i of o.v)for(let j=0;j<3;j++)C[i*3+j]=Math.min(1,C[i*3+j]*2.4);
    // 타피오카: 비스듬한 한 줄 띠로 붙어 있던 것을 컵 바닥 쪽에 고루 흩어 놓고, 컵 벽에 비치듯 납작하게
    if(n==='bubbletea'&&o.n===12){const a0=Math.atan2((o.z0+o.z1)/2,(o.x0+o.x1)/2),y0=(o.y0+o.y1)/2,h=pn++,a1=h*2.39996,dy=.0105+.0335*Math.pow(h*.7549%1,1.35)-y0,ca=Math.cos(a1-a0),sa=Math.sin(a1-a0),turn=(A,i)=>{const x=A[i*3],z=A[i*3+2];A[i*3]=x*ca-z*sa;A[i*3+2]=x*sa+z*ca};
      for(const i of o.v){turn(Pp,i);turn(N,i);const y=Pp[i*3+1]+=dy,x=Pp[i*3],z=Pp[i*3+2],d=Math.hypot(x,z),w=.0466+.1027*y,u=w+.0006+Math.max(0,d-.0480)*.16;Pp[i*3]*=u/d;Pp[i*3+2]*=u/d}}
    if(t===ICE)for(const i of o.v){const u=Math.min(1,Math.max(0,(Pp[i*3+1]-o.y0)/(o.y1-o.y0))),a=C[i*3]*.33+C[i*3+1]*.5+C[i*3+2]*.17,c=[.80,.90,.97],w=ti?.88-.50*u:.22;for(let j=0;j<3;j++)C[i*3+j]=(c[j]*(1-w)+(ti?[ti.r,ti.g,ti.b][j]:.6)*w)*Math.min(1,.45+a)}
    if(t)for(const i of o.v)K[i]=kOf(t,k)}
  if(flip.size){for(let i=0;i<I.length;i+=3)if(flip.has(fd(I[i]))){const a=I[i+1];I[i+1]=I[i+2];I[i+2]=a}for(let i=0;i<V;i++)if(flip.has(fd(i)))for(let j=0;j<3;j++)N[i*3+j]*=-1}
  if(INNER[n]){g=inner(g);if(n==='br_0'){const a=g.attributes.k.array,c=g.attributes.color.array;for(let i=0;i<V;i++)if(a[i]===kOf(GLASS)&&Math.abs(c[i*3]-.665)<.02&&Math.abs(N[i*3+1])<.1)a[i]=kOf(CLEAR)}}}catch(e){console.warn('음식 갈래',n,e)}return g}
// 안쪽 면 만들기: 같은 면을 뒤집어 한 겹 더
function inner(g){const V=g.attributes.position.count,I=[...g.index.array],L=I.length;for(let i=0;i<L;i+=3)I.push(I[i]+V,I[i+2]+V,I[i+1]+V);const h=new T.BufferGeometry;for(const[k,a]of Object.entries(g.attributes)){const b=new Float32Array(a.array.length*2);b.set(a.array);b.set(k==='normal'?a.array.map(x=>-x):k==='color'?a.array.map(x=>x*.72):a.array,a.array.length);h.setAttribute(k,new T.BufferAttribute(b,a.itemSize))}h.setIndex(I);Object.assign(h.userData,g.userData);return h}
