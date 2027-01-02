// 지금 캐릭터에 얹는 새 머리, 새 옷 (얼굴과 몸은 그대로)
import * as T from 'three';
import {V,mixc,PI} from './avh.js';
// 같은 색 안에서만 밝고 어둡게 (검은 머리가 회색 줄이 안 되게)
const sh=(c,t)=>t>0?'#'+new T.Color(c).multiplyScalar(1+t*3).getHexString():mixc(c,'#160a12',-t);
// 머리 다발: 옆 방향을 못박아 끝이 뒤틀리지 않음
function lock(P,w,th,o={}){const cv=new T.CatmullRomCurve3(P,false,'centripetal'),n=Math.round((o.n||14)*.72),m=8,Q=[],I=[];for(let i=0;i<=n;i++){const t=i/n,p=cv.getPoint(t),tg=cv.getTangent(t),sd=(o.sd||V(1,0,0)).clone();sd.addScaledVector(tg,-sd.dot(tg)).normalize();const up=sd.clone().cross(tg).normalize().multiplyScalar(-1);if(o.flip)up.multiplyScalar(-1);const k=Math.max(i===n?.01:.05,o.prof?o.prof(t):1);for(let j=0;j<m;j++){const a=j/m*PI*2,q=p.clone().addScaledVector(sd,Math.cos(a)*w*k).addScaledVector(up,Math.sin(a)*th*(Math.sin(a)>0?1:.6)*Math.sqrt(k));Q.push(q.x,q.y,q.z)}}
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*m+j,b=i*m+(j+1)%m;I.push(a,b,a+m,b,b+m,a+m)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(Q,3));g.setIndex(I);g.computeVertexNormals();
  // 겉이 안으로 뒤집혔으면 바로잡음
  let v=0;const A=V(0,0),B=V(0,0),C=V(0,0),f=(x,i)=>x.set(Q[i*3],Q[i*3+1],Q[i*3+2]);for(let i=0;i<I.length;i+=3)v+=f(A,I[i]).dot(f(B,I[i+1]).clone().cross(f(C,I[i+2])));if(v<0){for(let i=0;i<I.length;i+=3){const q=I[i+1];I[i+1]=I[i+2];I[i+2]=q}g.setIndex(I);g.computeVertexNormals()}return g}
// 끝이 가늘어지는 통통한 머리 다발
const tip=(a=.55,e=.1)=>t=>Math.pow(Math.sin(PI*Math.min(.5,.14+.6*t)),.6)*(t>a?1-(1-e)*Math.pow((t-a)/(1-a),1.5):1);
const L=(h,c,pts,w,th,o={})=>h.add(lock(pts.map(p=>V(...p)),w,th,{n:o.n||14,prof:o.prof||tip(o.a,o.e),sd:o.sd}),c);
export const HAIR3=[['pomp','리젠트',900],['hush','허쉬컷',1200],['ribbon','왕리본 머리',1500]];
export const OUT3=[['varsity','야구 점퍼',1300],['dress','프릴 원피스',1500],['chefcoat','셰프 코트',1600]];
export function hair3(h,k,hc,tc,cover,hat){const flat=!cover&&['band','crown','fish','rabbit','catear','headp','visor','flower'].includes(hat);
  if(k==='pomp'){const d=sh(hc,-.18);
    // 옆은 짧게 넘기고
    h.sph(d,.29,0,-.03,-.075,{s:[1.085,.86,.9],seg:24});
    for(const s of[-1,1])for(let i=0;i<3;i++)L(h,sh(hc,i%2?-.06:-.14),[[s*.285,.155-i*.055,.13],[s*.335,.15-i*.06,.0],[s*.325,.11-i*.07,-.15],[s*.20,.05-i*.07,-.29]],.042,.022,{sd:V(0,1,0)});
    if(cover)return;
    // 왕관, 머릿수건, 머리띠를 쓰면 높이 세우지 않고 옆으로 넘김
    if(flat){[[-.20,-.24,.10],[-.12,-.13,.115],[-.03,.0,.12],[.06,.12,.115],[.14,.22,.09]].forEach(([x,x2,y],i)=>L(h,sh(hc,i%2?0:.06),[[x-.05,.27,.16],[x,.235,.262],[(x+x2)/2,.18,.300],[x2,y,.318-Math.abs(x2)*.30]],.056,.026,{a:.5,sd:V(1,0,-x2*1.3)}));return}
    // 앞은 높이 세워 뒤로. 속은 통통하게 채움
    h.sph(sh(hc,-.05),.245,0,.205,.085,{s:[1.10,.80,1.06],rx:.2,seg:24}).sph(sh(hc,-.03),.13,-.17,.245,.10,{s:[.85,1,1.5]}).sph(sh(hc,-.03),.13,.185,.245,.10,{s:[.85,1,1.5]});
    const X=[-.215,-.135,-.05,.04,.125,.21];X.forEach((x,i)=>{const e=1-Math.pow(Math.abs(x)/.24,2)*.75,y=.27+.155*e;L(h,sh(hc,i%2?.0:.07),[[x*.95,.150,.262],[x*1.15,.235,.335],[x*1.18+.015,y-.02,.285],[x*1.1+.03,y+.015,.12],[x*.95+.02,y-.05,-.08],[x*.7,.17,-.28]],.062,.046,{n:22,a:.66})});
    L(h,sh(hc,.12),[[.07,.17,.285],[.03,.27,.365],[-.05,.38,.325],[-.07,.425,.18]],.030,.026);
    L(h,sh(hc,.05),[[-.10,.19,.285],[-.145,.135,.315],[-.155,.065,.305]],.020,.014)}
  if(k==='hush'){
    h.sph(sh(hc,-.10),.29,0,-.07,-.075,{s:[1.09,.95,.9],seg:24});
    // 뒤와 옆: 층이 지고 끝이 바깥으로 뻗침
    for(const[n,a0,len,out,w,t]of[[9,1.25,.44,.07,.075,-.08],[8,1.15,.22,.07,.074,.04]])for(let i=0;i<n;i++){const a=a0+(PI*2-2*a0)*i/(n-1),s=Math.sin(a),c=Math.cos(a),q=i%2?1:.93;L(h,sh(hc,t+(i%2?.05:0)),[[s*.24,.22,c*.22-.02],[s*(n<9?.338:.325),.06,c*(n<9?.33:.31)-.02],[s*(n<9?.332:.312),-.12,c*(n<9?.33:.30)-.02],[s*(n<9?.322:.27),-.06-len*.62*q,c*(n<9?.33:.26)-.02],[s*((n<9?.305:.28)+out*.5),-.08-len*.9*q,c*(n<9?.35:.27)-.02],[s*(.30+out),-.06-len*q,c*(n<9?.40:.30)-.02]],w,.034,{n:20,a:.55,sd:V(c,0,-s)})}
    // 얼굴 옆 층
    for(const s of[-1,1]){L(h,sh(hc,.05),[cover?[s*.26,.12,.19]:[s*.17,.24,.20],[s*.285,cover?.06:.10,.19],[s*.315,-.06,.15],[s*.285,-.20,.15],[s*.335,-.285,.17]],.050,.030,{n:18,sd:V(.5,0,-s*.85)});L(h,sh(hc,.0),[cover?[s*.30,.10,.11]:[s*.22,.20,.13],[s*.325,cover?.04:.05,.10],[s*.335,-.14,.08],[s*.30,-.30,.09],[s*.37,-.40,.11]],.052,.030,{n:18,sd:V(.3,0,-s*.95)})}
    // 가벼운 앞머리
    if(!cover)for(const[x,x2,y,w,t]of[[-.13,-.225,.060,.044,.0],[-.08,-.135,.085,.046,.08],[-.02,-.05,.070,.044,.02],[.04,.04,.090,.044,.09],[.09,.125,.070,.046,.0],[.14,.22,.055,.044,.07]])L(h,sh(hc,t),[[x*.5,.318,.06],[x*.9,.262,.205],[(x+x2)/2,.19,.305],[x2,y,.318-Math.abs(x2)*.28]],w+.006,.022,{a:.55,sd:V(1,0,-x2*1.3)})}
  if(k==='ribbon'){const d=sh(hc,-.10);
    h.sph(d,.29,0,-.06,-.075,{s:[1.09,.95,.9],seg:24});
    // 큰 웨이브로 말린 긴 머리
    for(let i=0;i<9;i++){const a=1.2+(PI*2-2.4)*i/8,s=Math.sin(a),c=Math.cos(a),P=[[s*.25,.20,c*.22-.02],[s*.335,.03,c*.31-.02]];for(let j=1;j<=5;j++){const w=Math.sin(j*1.9+i)*.030;P.push([s*(.325+.012*j)+w,-.02-j*.098,c*(.30-.004*j)-.03+w*.6])}L(h,sh(hc,i%2?.03:-.06),P,.082,.050,{n:24,a:.74,e:.1,sd:V(c,0,-s)})}
    for(const s of[-1,1])L(h,sh(hc,.06),[[s*.20,.20,.16],[s*.315,.05,.14],[s*.345,-.10,.12],[s*.30,-.21,.14],[s*.355,-.32,.13],[s*.31,-.44,.13]],.055,.042,{n:24,a:.7,sd:V(.4,0,-s*.9)});
    // 둥글게 자른 앞머리
    for(let i=0;i<7;i++){const x=(i-3)*.068;if(!cover)L(h,sh(hc,i%2?.07:.0),[[x*.45,.318,.07],[x*.8,.264,.205],[x*1.05,.19,.308-Math.abs(x)*.16],[x*1.12,.088-Math.abs(x)*.10,.322-Math.abs(x)*.38]],.052,.026,{n:18,sd:V(1,0,-x*1.5),prof:t=>Math.pow(Math.sin(PI*Math.min(.5,.18+.5*t)),.6)*(t>.86?1-.55*(t-.86)/.14:1)})}
    if(!cover&&!['crown','fish','catear','headp'].includes(hat)){const r=tc,r2=sh(tc,-.16);// 왕리본
      for(const s of[-1,1]){h.sph(r,.115,s*.135,.405,-.02,{s:[1.15,.80,.42],rz:s*.38}).sph(r2,.075,s*.115,.400,.018,{s:[1.0,.62,.30],rz:s*.38});L(h,r,[[s*.02,.37,-.06],[s*.09,.31,-.18],[s*.14,.17,-.305],[s*.18,.0,-.372]],.045,.014,{prof:t=>.55+.45*t})}
      h.sph(sh(tc,.12),.048,0,.385,.010,{s:[1,1.1,.8]})}}
}
export {lock,L,sh,tip};
