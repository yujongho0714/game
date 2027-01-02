// 준비 화면 묶음(종호 님이 고른 2번): 왼쪽 네 개를 누르면 옆 서랍이 열림. 오른쪽 위는 나머지 메뉴
const D={mn:'오늘 팔 음식 고르기',btl:'이기면 음식에 별',cds:'모은 카드 보기',lg_:'날마다 번 돈',sf:'돈 넣고 빼기',bk:'맡기고 빌리기',rm4:'점장에게 맡기기',stk:'주식 사고팔기',hm:'빠르기와 난이도',lc:'트럭 세울 곳',sd:'벽, 바닥, 장식',cr:'기구 옮기고 돌리기',dr:'옷과 이름',mp:'다른 가게로',iv:'같이 할 사람 부르기'};
const G=[['cook','요리',['mn','btl','cds']],['run','운영',['lg_','sf','bk','rm4','stk','lc','hm']],['deco','꾸미기',['sd','cr','dr']],['etc','메뉴',['mp','iv']]];
const sv=p=>`<svg viewBox="0 0 32 32" fill="none" stroke="#5a3216" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const SV={bFrt:sv('<path d="M5 13h22v14H5zM4 13l3-8h18l3 8M13 27v-8h6v8"/>'),bHelp:sv('<path d="M11 11a5 5 0 1 1 7 5c-1.600 .8-2 1.800-2 3.500M16 25v.2"/>'),bSnd:sv('<path d="M5 9h12M25 9h2M5 23h2M15 23h12"/><circle cx="21" cy="9" r="3.500"/><circle cx="11" cy="23" r="3.500"/>'),bOut:sv('<path d="M13 5H6v22h7M13 16h14M22 11l5 5-5 5"/>')};
const TL=[['bFrt','가게 앞','줄과 텐트 보기'],['bHelp','도움말','만드는 법'],['bSnd','설정','소리와 조작'],['bOut','저장하고 나가기','골목으로']];
let op=null,root=null;const $=q=>document.querySelector(q);
const show=(g,c)=>{op=op===g?null:g;draw();c&&c()};
function draw(){if(!root||!root.isConnected)return;document.querySelectorAll('#ui [data-pg]').forEach(b=>b.classList.toggle('on',b.dataset.pg===op));const d=$('#ui>.pmd');if(!d)return;d.classList.toggle('op',!!op);d.classList.toggle('r',op==='etc');d.querySelectorAll('.pmg').forEach(g=>g.classList.toggle('op',g.dataset.g===op));dispatchEvent(new Event('prepfit'))}
export const prepClose=()=>{if(op){op=null;draw()}};
addEventListener('pointerdown',e=>{if(op&&e.target.closest&&!e.target.closest('.pmt,.pmd,.pmh'))prepClose()},true);
export function prepMenu({el,IC,top,gd,gr,rd,lift,click}){const ui=$('#ui'),all=q=>[gd,gr,rd].map(n=>n.querySelector('#'+q)).find(Boolean);
  const t=el('<div class="pmt"></div>'),d=el('<div class="pmd"></div>');root=t;if(lift)op=null;
  const face=(b,ds)=>{const i=b.querySelector('img,svg'),kg=b.querySelector('.kg'),mx=b.querySelector('.mx'),n=[...b.childNodes].filter(x=>x.nodeType===3).map(x=>x.textContent).join('').trim();b.replaceChildren();const a=el('<i class="pi"></i>'),c=el(`<span class="pn"><b>${n}</b><small>${ds||''}</small></span>`);if(i)a.append(i);if(mx)c.firstChild.append(' ',mx);b.append(a,c);if(kg)b.append(kg);b.className='pmi'+(b.classList.contains('hd')?' hd':'');b.addEventListener('click',()=>{op=null})};
  if(lift){t.append(...gd.children);rd.querySelector('#cr')?.remove()}else{const s=all('shop');s.className='pmb';t.append(s);
    for(const[g,n,L]of G){const x=el(`<div class="pmg" data-g="${g}"><h4>${n}</h4><div class="pml"></div></div>`),l=x.lastElementChild;
      if(g==='etc')for(const[k,nm,ds]of TL.slice(0,1))l.append(px(k,nm,ds));
      for(const k of L){const b=all(k);if(b){face(b,D[k]);l.append(b)}}
      if(g==='etc')for(const[k,nm,ds]of TL.slice(1))l.append(px(k,nm,ds));
      x.style.setProperty('--n',l.children.length);d.append(x);
      if(g!=='etc'&&l.children.length){const b=el(`<button class="pmb" data-pg="${g}"><img alt="" src="${g==='cook'?(gd.ic||IC.fish):g==='run'?IC.coin||IC.bag:IC.d_pot}">${n}</button>`);b.onclick=()=>show(g,click);t.append(b)}}}
  function px(k,nm,ds){const b=el(`<button class="pmi" data-px="${k}"><i class="pi">${SV[k]}</i><span class="pn"><b>${nm}</b><small>${ds}</small></span></button>`);b.onclick=()=>{op=null;draw();$('#'+k)?.click()};return b}
  const h=el('<button class="pmh" data-pg="etc" aria-label="메뉴"><i></i><i></i><i></i></button>');h.onclick=()=>show('etc',click);
  gd.remove();gr.remove();top.classList.add('pms');rd.classList.add('pmr');ui.append(t,d,h);if(lift)h.remove();draw()}
// 자리 잡기(fit.js 가 부름)
export function prepFit(box,im,sa){const t=$('#ui>.pmt');if(!t)return 0;const top=$('#ui>.ptop'),d=$('#ui>.pmd'),h=$('#ui>.pmh'),rd=$('#ui>.rdy'),W=innerWidth,H=innerHeight,sl=Math.max(10,sa('l')),sr=Math.max(10,sa('r')),st=Math.max(8,sa('t')),sb=Math.max(12,sa('b')),nb=document.body.classList.contains('nob'),sk=nb?null:box($('#stick')),gb=nb?null:box($('#bGrab')),lg=box($('#leg .lg')),land=W>=H,fl=lg?Math.min(H-sb,lg.top-12):H-sb,px=v=>Math.round(v)+'px';
  const u=Math.max(.8,Math.min(2.1,land?Math.min(W/884,H/412):Math.min(W/390,H/760)));$('#ui').style.setProperty('--pu',u.toFixed(3));
  top.classList.remove('tiny','off');im(top,{left:px(sl),top:px(st),right:'auto',transform:'none','max-width':px(land?W*.46:W-sl-sr-54*u-72)});if(h)im(h,{right:px(sr),top:px(st)});
  const n=t.children.length,g=8*u,tb=top.getBoundingClientRect(),one=!!t.querySelector('#sell');
  if(land){const rb=gb&&gb.right>W*.6?H-gb.top+10:H-fl;im(rd,{left:'auto',right:px(sr),bottom:px(rb),transform:'none',width:'max-content','max-width':'none'})
    const a=tb.bottom+g,b=(sk?Math.min(sk.top-8,fl):fl),hh=Math.max(40,Math.min(one?84*u:80*u,(b-a-g*(n-1))/n)),w=76*u;
    im(t,{left:px(sl),top:px(a),width:px(w),right:'auto',bottom:'auto','flex-direction':'column',gap:px(g)});t.classList.toggle('lo',hh<56*u);for(const c of t.children)im(c,{height:px(hh),width:'100%'});
    if(d){const r=d.classList.contains('r'),x0=sl+w+10*u,y=r?st+48*u:a,bt=r?rd.getBoundingClientRect().top-10:fl;im(d,{left:r?'auto':px(x0),right:r?px(sr):'auto',top:px(y),bottom:'auto','max-height':px(bt-y),width:'auto'});for(const q of d.children){const c=q.querySelector('.pml').children.length,ih=(bt-y-47*u-6*u*(c-1))/c,two=ih<36*u;q.classList.toggle('two',two);q.style.setProperty('--ih',px(Math.max(34*u,Math.min(46*u,two?46*u:ih))))}}
}
  else{im(rd,{left:'50%',right:'auto',transform:'translateX(-50%)',bottom:px(H-Math.min(fl,sk?sk.top-10:fl,gb?gb.top-10:fl)),width:'max-content','max-width':px(W-16)});const y=rd.getBoundingClientRect().height+H-Math.min(fl,sk?sk.top-10:fl,gb?gb.top-10:fl)+12,w=Math.min(92*u,(W-sl-sr-g*(n-1))/n);
    t.classList.remove('lo');im(t,{left:'50%',right:'auto',top:'auto',bottom:px(y),width:'max-content',transform:'translateX(-50%)','flex-direction':'row',gap:px(g)});for(const c of t.children)im(c,{height:px(w*.86),width:px(w)});
    if(d){const r=d.classList.contains('r');im(d,r?{left:'auto',right:px(sr),top:px(Math.max(st+48*u,tb.bottom+g)),bottom:'auto',width:'auto','max-height':px(H*.7)}:{left:px(sl),right:px(sr),top:'auto',bottom:px(y+w*.86+12*u),width:'auto','max-height':px(H*.6)});for(const q of d.children){q.classList.toggle('two',!r);q.style.setProperty('--ih',px(50*u))}}}
  return 1}
