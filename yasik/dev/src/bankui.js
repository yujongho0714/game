// 골목은행 창: 신용 등급, 대출 신청서에 도장, 통장
import * as B from './bank.js';
export function bankUI(c){const{s,el,won,cmd,on,ui,AU,toast,close,esc,name,vib}=c,g=B.grade(s),b=s.bank||B.B0(),q=B.dayDue(b),ST=c.ST,lim=B.maxLoan(s);
  const amt=[.25,.5,.75,1].map(f=>Math.round(lim*f/1000)*1000),v=amt[ST.i??1],p=Math.round(v/B.TERM/100)*100,i0=Math.round(v*g.r/100)*100;
  // 매일 갚는다고 칠 때 이자 합계(남은 돈에만 붙음)
  let tot=0,l=v;while(l>0){tot+=Math.round(l*g.r/100)*100;l-=p}
  const up=B.nextUp(s),rows=b.log.slice().reverse().map(r=>`<tr><td>${r.d}일째</td><td>${r.t}</td><td class="${r.v>0?'in':''}">${r.v?(r.v>0?'+':'')+won(r.v):''}</td><td>${won(r.b)}</td></tr>`).join('');
  const L=b.left?`<div class="ln2"><span>남은 대출</span><b>${won(b.left)}원</b></div><div class="svb"><i style="width:${Math.round((1-b.left/b.p0)*100)}%"></i></div>
      <div class="ln2 s"><span>지금처럼 벌면</span><b>약 ${B.daysLeft(s,b.left,b.p0,b.r)}일 뒤 완납</b></div><div class="ln2 s"><span>오늘 장사 끝나면</span><b>${won(q.p+q.i)}원</b></div><p>원금 ${won(q.p)}원 + 이자 ${won(q.i)}원. 번 돈의 30%까지만 나가요. 적게 벌면 적게 갚고, 못 낸 이자는 안 쌓여요.</p>
      <div class="rp">${[10000,50000].filter(x=>x<b.left).map(x=>`<button class="btn w s" data-rp="${x}">${won(x)}</button>`).join('')}<button class="btn y s" data-rp="${b.left}">다 갚기</button></div>`
    :`<div class="am">${amt.map((a,j)=>`<button data-am="${j}" class="${v===a?'on':''}">${won(a)}</button>`).join('')}</div>
      <div class="ln2"><span>빌릴 돈</span><b>${won(v)}원</b></div><div class="ln2 s"><span>하루에 갚는 돈</span><b>약 ${won(p+i0)}원</b></div><div class="ln2 s"><span>${B.TERM}일에 다 갚으면 이자</span><b>${won(tot)}원</b></div><div class="ln2 s"><span>지금처럼 벌면</span><b>약 ${B.daysLeft(s,v,v,g.r)}일 뒤 완납</b></div>
      <p>번 돈의 30%까지만 나가요. 적게 벌면 적게 갚고, 못 낸 이자는 안 쌓여요.</p><div class="sig"><span>신청인 <i>${esc(name)}</i></span><em></em></div>`;
  const n=el(`<div class="mid board bank"><div class="sh"><h2>골목은행</h2><span class="mny">${won(s.money)}원</span></div><div class="bk2"><div class="ctr"><h3>${b.left?'대출 내역':'대출 신청서'}</h3>${L}</div>
    <div class="psb"><div class="gr"><span>신용 등급</span><b>${g.n}<small>등급</small></b><div class="gd5">${[5,4,3,2,1].map(k=>`<i class="${k>=g.n?'on':''}"></i>`).join('')}</div><small>지금 한도 ${won(lim)}원 · 하루 이자 ${(g.r*100).toFixed(1)}%${up?`<br>오래 장사하거나, 가게를 넓히거나, 3일 넘게 나눠 갚으면 올라요`:'<br>제일 높은 등급이에요'}</small></div>
    <div class="tb2">${rows?`<table>${rows}</table>`:'<div class="none">아직 거래가 없어요</div>'}</div></div></div>
    <div class="row">${b.left?'':'<button class="btn y" id="go">도장 찍고 빌리기</button>'}<button class="btn w" id="n">닫기</button></div></div>`);
  ui([el('<div class="dimbg"></div>'),n]);
  on(n,'[data-am]',e=>{ST.i=+e.dataset.am;c.redraw()});on(n,'[data-rp]',e=>{if(s.money<1000)return toast('가진 돈이 없어요');cmd({k:'repay',v:+e.dataset.rp});AU.k('cash')});on(n,'#n',close);
  on(n,'#go',e=>{if(ST.b)return;ST.b=1;e.classList.add('on2');const m=n.querySelector('.sig em');m.textContent='승인';m.classList.add('on');setTimeout(()=>{AU.p('vclose',.55,1.7);AU.k('put',1.3,.7);vib(30);n.classList.add('hit')},170);setTimeout(()=>{AU.k('cash',1);AU.p('el_spark1',.7,1,.12);ST.b=0;cmd({k:'loan',v})},950)});
}
