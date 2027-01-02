// 음식 겉모습: 튀김 결, 양념 윤기, 번들거리는 국물. 모양과 색은 그대로 두고 빛만 얹음
// 그릇, 국물, 건더기, 면, 고명은 색이 아니라 모형에 적힌 종류(mv.z 0~4)로 가림. 그래서 냄비와 접시는 안 건드림
// 느린 기계에서는 저절로 꺼짐. 주소에 ?shine=0 을 붙이면 끈 모습을 볼 수 있음. 숫자는 이 표에만
export const FL={crust:.0125,sauce:.0060,rest:.0022, // 결 깊이: 튀김과 빵, 빨간 양념, 나머지
  wave:.058,lens:.95,oil:1,                         // 국물 물결 기울기, 가장자리로 갈수록 도는 빛, 기름방울(0 이면 없음)
  far:4,                                            // 그림 점이 화면 한 점에 이보다 많이 몰리면(멀고 작으면) 서서히 빼서 셈도 아낌
  slow:27,look:1600,turn:2};                         // 한 장이 평균 이 ms 보다 느린 채로(게임이 화질을 낮추는 기준과 같음), look ms 씩 재서 turn 번 이어지면 끔
export const flOn={value:1};
const f=x=>{const s=String(x);return /[.e]/.test(s)?s:s+'.'};
const HEAD=`
uniform float uFL,uFT;varying float vMK;float fK,fC,fS,fR,fV;vec2 fB;vec3 fO;
float flH(vec2 u,float k){vec3 q=k>10.5?texture2D(tB,u,.6).rgb:texture2D(tR,u,.6).rgb;return sqrt(dot(q,vec3(.34,.5,.16)));}
vec2 flG(vec2 p){float t=uFT,a=p.x*29.+sin(p.y*17.+t*.7)*1.5+t*1.1,b=p.y*33.-t*1.3+sin(p.x*21.+1.)*1.6,c=(p.x*.8+p.y)*67.+sin(p.x*41.)*1.2+t*2.1;return vec2(cos(a)+.16*cos(c),.9*cos(b)+.2*cos(c)-.4*cos(a)*cos(p.y*17.));}
vec4 flD(vec2 p){vec2 g=p*30.,c=floor(g);vec3 r=fract(sin(vec3(dot(c,vec2(12.9,78.2)),dot(c,vec2(39.3,11.1)),dot(c,vec2(73.1,52.2))))*43758.5);vec2 o=g-c-.5-(r.xy-.5)*.5;float R=.09+.17*r.z*r.z,d=length(o)/R,w=fwidth(g.x+g.y)/R+.06,on=step(.45,r.x);return vec4(on*(1.-smoothstep(1.-w,1.,d)),on*smoothstep(.45,.95,d)*(1.-smoothstep(.95,.95+w,d)),o/R);}
float flB(vec2 p,vec2 c,vec2 h,float s){vec2 d=abs(p-c)-h;return (1.-smoothstep(-s,s,d.x))*(1.-smoothstep(-s,s,d.y));}
`;
// 천장 등 세 개와 창 하나
const LAMP=`float l=flB(p,vec2(-.50,-.86),vec2(.20,.045),.035)+flB(p,vec2(-.50,-1.06),vec2(.20,.045),.035)+.8*flB(p,vec2(.30,-1.62),vec2(.26,.05),.05)+.6*flB(p,vec2(.34,-.62),vec2(.05,.16),.04);`;
// 국물과 음식에 비치는 가게 불빛(그림 없이 셈으로)
const GLOW=`if(kd>9.5&&fV>0.){vec3 vv=normalize(vViewPosition),rv=reflect(-vv,normal),rw=(vec4(rv,0.)*viewMatrix).xyz;
 if(fR>0.){vec2 p=rw.xz/max(rw.y,.12);float fr=pow(1.-clamp(dot(vv,normal),0.,1.),4.);
  ${LAMP}
  outgoingLight+=fR*(vec3(1.,.90,.74)*(l*.74)+vec3(.95,.80,.66)*smoothstep(-.1,.9,rw.y)*fr*.30);outgoingLight+=fO*fR;}
 else if(fK>.5){float a1=max(dot(rw,vec3(-.391,.869,.304)),0.),a2=max(dot(rw,vec3(.473,.788,-.394)),0.);
  outgoingLight+=fV*vec3(1.,.94,.84)*(fS*(.34*pow(a1,46.)+.20*pow(a2,26.))+fC*(.13*pow(a1,22.)+.05*pow(a2,14.))+(1.-min(1.,fS+fC))*.10*pow(a1,40.));}}
#include <opaque_fragment>`;
const V=[['varying vec3 vON;','varying vec3 vON;varying float vMK;'],['vON=normal;','vON=normal;vMK=abs(mv.z);']];
const P=()=>[
['varying vec3 vON;float gD;','varying vec3 vON;float gD;'+HEAD],
['gD=dot(q,vec3(.34,.5,.16));diffuseColor.rgb*=q;}else if(kd>7.5)',`gD=dot(q,vec3(.34,.5,.16));diffuseColor.rgb*=q;
 vec2 tx=dFdx(vT),ty=dFdy(vT);fV=uFL>.5?1.-smoothstep(${f(FL.far)},${f(FL.far*1.7)},max(length(tx),length(ty))*2560.):0.;
 if(fV>0.){fK=floor(vMK+.5);float rg=q.g/max(q.r,.02),rb=q.b/max(q.r,.02);
  if(fK>1.5){fC=smoothstep(.10,.22,rg)*(1.-smoothstep(.62,.80,rg))*(1.-smoothstep(.30,.50,rb));fS=(1.-smoothstep(.12,.26,rg))*smoothstep(.10,.28,q.r);
   float h0=flH(vT,kd);fB=clamp(vec2(flH(vT+tx,kd),flH(vT+ty,kd))-h0,-.16,.16)*fV*mix(mix(${f(FL.rest)},${f(FL.crust)},fC),${f(FL.sauce)},fS);gD=h0;}
  else if(fK>.5){fR=fV*(1.-smoothstep(.71,.75,rg))*smoothstep(.30,.50,1.-rb)*smoothstep(.04,.12,q.r)*smoothstep(.93,.985,vON.y);}}}else if(kd>7.5)`],
['kd>9.5?.38:','kd>9.5?(fR>0.?mix(.38,.20,fR):fK>1.5?mix(mix(.36,.32+.30*smoothstep(.40,.85,gD),fC),.20,fS):.38):'],
['vec3 gr=sign(dt)*(dFdx(hh)*r1+dFdy(hh)*r2);',`vec2 dh=vec2(dFdx(hh),dFdy(hh));if(kd>9.5&&fV>0.){dh=fB;
  if(fR>0.){normal=normalize(mix(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz,.8*fR));r1=cross(sy,normal);r2=cross(normal,sx);dt=dot(sx,r1);vec2 p=vOP.xz;vec4 d=flD(p+vec2(sin(uFT*.31+p.y*9.),cos(uFT*.27+p.x*8.))*.006);vec2 G=flG(p)*uFW-p*uFN*min(1.,.24/max(length(p),.01))-d.zw*d.x*.30*uFO;dh=vec2(dot(G,dFdx(p)),dot(G,dFdy(p)))*fR;
   fO=diffuseColor.rgb*(d.x*.07+d.y*.24)*uFO;}}
  vec3 gr=sign(dt)*(dh.x*r1+dh.y*r2);`],
['#include <opaque_fragment>',GLOW]];
// 조리대 떡볶이 판처럼 따로 만든 국물 재질: 물결과 가게 불빛을 같은 셈으로 얹음
export const flT={value:0};
export const soupLook=m=>{m.onBeforeCompile=sh=>{const g=sh.fragmentShader,v=sh.vertexShader,H=HEAD.slice(HEAD.indexOf('vec2 flG('),HEAD.indexOf('vec4 flD('))+HEAD.slice(HEAD.indexOf('float flB(')),one=(t,a)=>t.split(a).length===2;
  if(!one(g,'#include <common>')||!one(g,'#include <opaque_fragment>')||!one(v,'#include <common>')||!one(v,'#include <begin_vertex>'))return;sh.uniforms.uFL=flOn;sh.uniforms.uFT=flT;
  sh.vertexShader=v.replace('#include <common>','#include <common>\nvarying vec2 vSP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvSP=position.xz;');
  sh.fragmentShader=g.replace('#include <common>','#include <common>\nuniform float uFL,uFT;varying vec2 vSP;\n'+H).replace('#include <opaque_fragment>',`if(uFL>.5){vec2 G=flG(vSP)*${f(FL.wave*1.25)}-vSP*${f(FL.lens)}*min(1.,.24/max(length(vSP),.01));
 vec3 N=normalize(mix(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz,.7)+(viewMatrix*vec4(-G.x,0.,-G.y,0.)).xyz),vv=normalize(vViewPosition),rw=(vec4(reflect(-vv,N),0.)*viewMatrix).xyz;vec2 p=rw.xz/max(rw.y,.12);float fr=pow(1.-clamp(dot(vv,N),0.,1.),4.);${LAMP}
 outgoingLight+=vec3(1.,.90,.74)*(l*.62)+vec3(.95,.80,.66)*smoothstep(-.1,.9,rw.y)*fr*.30;}\n#include <opaque_fragment>`)};m.customProgramCacheKey=()=>'soupLook';return m};
// patchMat 이 글자를 다 바꾼 뒤에 부름. 하나라도 안 맞으면 아무것도 안 하고 옛 모습 그대로
export function foodLook(sh,time,q){if(q)gate=q;let v=sh.vertexShader,g=sh.fragmentShader;
  for(const[a,b]of V){if(v.split(a).length!==2)return console.warn('음식 윤기 못 끼움',a),0;v=v.replace(a,()=>b)}
  for(const[a,b]of P()){if(g.split(a).length!==2)return console.warn('음식 윤기 못 끼움',a),0;g=g.replace(a,()=>b)}
  // 건더기가 국물 밑으로 가라앉아 검은 자국만 남던 것: 아래로는 안 가고 위로만 출렁임(글자가 다르면 그냥 둠)
  v=v.replace('transformed.y+=f*(mv.z<1.5?.004:.0085)*','transformed.y+=(mv.z<1.5?f*.004:f*.0045+.0055)*');
  sh.uniforms.uFL=flOn;sh.uniforms.uFT=sh.uniforms.uFT||time||{value:0};
  sh.vertexShader=v;sh.fragmentShader=g.replaceAll('uFW',f(FL.wave)).replaceAll('uFN',f(FL.lens)).replaceAll('uFO',f(FL.oil));return 1}
// 느린 기계에서 저절로 끔. 게임에 스위치(v81 의 fdQ)가 있으면 그것만 따르고, 없으면 게임의 perf 와 같은 식으로 직접 잼
// 숨은 화면과 긴 멈춤은 빼고 잼. 직접 재서 꺼지면 그 판 동안 꺼진 채로 둠(저장 안 함)
let gate=null,off=0,last=0,sum=0,n=0,bad=0;
export function flTick(now){const d=now-last;last=now;flT.value=now/1000%3600;if(off){flOn.value=0;return}if(gate){flOn.value=gate.value;return}
  if(!flOn.value||d<=0||d>600||document.hidden)return;sum+=d;n++;if(sum<FL.look||n<8)return;bad=sum/n>FL.slow?bad+1:0;sum=n=0;if(bad>=FL.turn)flOn.value=0}
if(typeof requestAnimationFrame==='function'&&typeof document!=='undefined'){const q=new URLSearchParams(location.search).get('shine');if(q==='0')off=1;const go=t=>{flTick(t);requestAnimationFrame(go)};requestAnimationFrame(go)}
