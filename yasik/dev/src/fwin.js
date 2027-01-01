// 손맛 창: 가게에서 요리하다가 내 손으로 직접 하는 장면이 크게 열림. 자리 0 = 나(1P), 1 = 2P
import {FEEL,makeFx,photo,CNT,SPD,cntEl,cntStep} from './tryui.js';
// 같은 놀이를 너무 자주 하지 않게, 한 번 하면 쉬는 시간(초)
const REST=[28,0,0,10,10,14,10,16,12,8,14,8];
export function makeWin(c){const{AU,el,LS,look}=c,Q=[null,null],G=[[],[]],last=[{},{}];let now=0;
  // HOLD: 장사 중 손맛은 보류(2027-01-02 종호 님). 다시 켜려면 false로
  const HOLD=!new URLSearchParams(location.search).has('feel');const lvl=()=>{if(HOLD)return 0;const v=LS.g('feelv',null);return v!=null?v:LS.g('feel',2)===0?0:3};const o={get(i){return Q[i]},on:i=>!!Q[i],ready:(i,g)=>g>=0&&o.lv()!==0&&(o.lv()===3||now-(last[i][g]??-999)>=(o.lv()===2?REST[g]:REST[g]*3+20)),lv:lvl,setLv(v){LS.s('feelv',v)},
    open(i,g,tk,who,done){if(Q[i])return false;const pads=c.pads;const T=G[i][g]||(G[i][g]=new FEEL[g][0](c.W.S.environment,look(i),look(1-i)));if(T.two!=null)T.two=0;T.shop=1;T.start();T.cs=0;T.ev.length=0;
      const e=el(`<div class="fwin f${i}"><div class="fv"></div><div class="fs"><b></b></div><div class="fk">${pads.has(i)?pads.glyph(i,'grab'):i?'':'<i>잡기</i>'}<span></span></div><em class="fx2">${pads.has(i)?pads.glyph(i,'act')+' 그냥 하기':'그냥 하기'}</em></div>`);document.querySelector('#ui').after(e);
      const q=Q[i]={T,g,tk,who,done,e,v:e.firstChild,f:makeFx({AU,pads,who:()=>[i]}),cd:CNT*3,t:0,dn:0,was:'',snap:null,end:0,bub:[]};q.ce=e.firstChild.appendChild(cntEl(el,g));e.querySelector('.fx2').addEventListener('click',()=>o.skip(i));return true},
    // 그냥 하기: 창을 닫고 예전처럼 한 번에
    skip(i){const q=Q[i];if(!q)return;last[i][q.g]=now;q.f.stop();q.e.remove();Q[i]=null;q.done(null,q)},
    drop(i){const q=Q[i];if(!q)return;q.f.stop();q.e.remove();Q[i]=null},
    tick(dt,held){now+=dt;for(const i of[0,1]){const q=Q[i];if(!q)continue;const T=q.T;if(q.cd>0){q.cd-=dt;cntStep(q.ce,Math.max(.01,q.cd),AU);if(q.cd<=0){q.ce.remove();AU.p('ding',.8,1.1);T.start();T.cs=0;T.ev.length=0}else{const r=q.v.getBoundingClientRect();T.tick(1e-5,r.width/r.height);T.ev.length=0;q.rel=held[i]?0:1;continue}}q.t+=dt;
      // 창을 연 누름은 잠깐 뒤부터 셈. 계속 누르고 있으면 그대로 이어짐
      const h=held[i]&&(q.t>.45||q.rel)?1:0;if(!held[i])q.rel=1;if(!q.end){if(h&&!q.dn)T.down(0);if(!h&&q.dn)T.up(0);if(h&&q.dn&&T.ph==='idle'){q.id=(q.id||0)+dt;if(q.id>.2){q.id=0;T.down(0)}}}q.dn=h;
      const r=q.v.getBoundingClientRect();T.tick(dt*SPD,r.width/r.height);
      for(const e of T.ev){if(e.k==='say'){const n=el(`<div class="tfl ${e.g?'g':''}">${e.t}</div>`);n.style.left='50%';q.v.append(n);setTimeout(()=>n.remove(),1000)}else{if(e.k==='book'&&!q.end){q.end=1e-4;q.key=e.key;q.gold=T.gold?1:0;const D=FEEL[q.g][3],B=LS.g(FEEL[q.g][4],{});q.nw=!B[e.key];q.nm=D[e.key][0];q.snap=e.key;q.f.stop();if(q.nw)AU.p('el_lvup1',.6)}q.f.ev(e)}}T.ev.length=0;q.f.tick(T,dt);
      const s=T.st,b=q.e.querySelector('.fs'),k=s.p+s.say+s.btn+(q.end?1:0);if(k!==q.was){q.was=k;b.className='fs '+(q.end?'done':s.p);b.firstChild.textContent=q.end?q.nm:s.say;q.e.querySelector('.fk span').textContent=q.end?'':s.btn||'';q.e.classList.toggle('nw',!!q.end&&q.nw);q.e.classList.toggle('dn',!!q.end)}
      {const L=T.bub||[];while(q.bub.length>L.length)q.bub.pop().remove();L.forEach((z,j)=>{const n=q.bub[j]||(q.bub[j]=q.v.appendChild(el('<div class="tbub"></div>')));if(n._t!==z.t)n.textContent=n._t=z.t;n.style.left=z.x*100+'%';n.style.top=z.y*100+'%'})}
      if(q.end){q.end+=dt;if(q.end>1.5){last[i][q.g]=now;q.f.stop();q.e.remove();Q[i]=null;q.done({w:q.key,g:q.gold},q)}}}},
    rects:()=>Q.filter(Boolean).map(q=>q.e.getBoundingClientRect()),
    label:i=>Q[i]?Q[i].T.st.btn||'':'',
    draw(){const W=c.W,pads=c.pads;if(!Q[0]&&!Q[1])return;const R=W.R;for(const q of Q){if(!q)continue;const r=q.v.getBoundingClientRect();if(r.width<8)continue;const ex=R.toneMappingExposure,sc=R.shadowMap.autoUpdate,y=W.h-r.bottom;R.toneMappingExposure=1;R.shadowMap.autoUpdate=true;R.setScissorTest(true);R.setScissor(r.left,y,r.width,r.height);R.setViewport(r.left,y,r.width,r.height);R.clear();R.render(q.T.S,q.T.C);
        if(q.snap&&q.end>.9){const p=R.domElement.width/W.w;try{photo(q.T,q.g,R,LS,q.snap,{x:r.left*p,y:r.top*p,w:r.width*p,h:r.height*p})}catch(e){}q.snap=null}
        R.setScissorTest(false);R.setViewport(0,0,W.w,W.h);R.toneMappingExposure=ex;R.shadowMap.autoUpdate=sc}}};
  return o}
