// 화면 모양에 맞춰 스스로 자리를 잡음: 접는 폰, 길쭉한 폰, 태블릿, 티비, 화면 나누기
const Q=q=>document.querySelector(q),im=(e,o)=>{for(const k in o)o[k]==null?e.style.removeProperty(k):e.style.setProperty(k,o[k],'important')};
const box=e=>{if(!e||e.hidden)return null;const c=getComputedStyle(e);if(c.visibility==='hidden'||c.display==='none')return null;const r=e.getBoundingClientRect();return r.width>2?r:null};
// n개를 w×h 안에 가장 크게 넣는 줄 수
function grid(n,w,h,g,min,max,ar=.96){let b=null;for(let c=1;c<=n;c++){const r=Math.ceil(n/c),bh=Math.min((h-g*(r-1))/r,(w-g*(c-1))/c/ar,max);if(!b||bh>b.h*1.12)b={c,r,h:bh};if(b.h>=max*.8)break}b.h=Math.max(min,Math.floor(b.h));b.w=Math.floor(b.h*ar);return b}
function put(g,G,pos,gap){g.classList.add('ft');im(g,{'grid-template-columns':`repeat(${G.c},${G.w}px)`,gap:gap+'px','justify-content':'start','pointer-events':'none',left:'auto',right:'auto',top:'auto',bottom:'auto',...pos});for(const b of g.children){im(b,{width:G.w+'px',height:G.h+'px',padding:'2px 2px 4px',display:'flex','flex-direction':'column','align-items':'center','justify-content':'center','pointer-events':'auto','min-width':'0','min-height':'0',margin:'0','font-size':Math.max(10.5,Math.min(20,G.h*.172)).toFixed(1)+'px','line-height':'1.08',overflow:'visible','word-break':'keep-all'});const i=b.querySelector('img');if(i)im(i,{height:Math.round(G.h*.54)+'px',width:Math.round(G.w*.7)+'px',margin:'0',flex:'none'})}}
function prep(){const rd=Q('#ui>.rdy');if(!rd)return;const W=innerWidth,H=innerHeight,L=Q('#ui>.goods.L'),R=Q('#ui>.goods:not(.L)'),top=Q('#ui>.ptop');if(!L||!R||!top)return;
  const cs=getComputedStyle(document.documentElement),sa=k=>parseFloat(cs.getPropertyValue('--sa'+k))||0,sl=Math.max(8,sa('l')),sr=Math.max(8,sa('r')),st=Math.max(8,sa('t')),sb=Math.max(8,sa('b'));
  const sk=box(Q('#stick')),gb=box(Q('#bGrab')),lg=box(Q('#leg .lg')),tl=box(Q('#tools')),land=W>=H,floor=lg?Math.min(H-sb,lg.top-16):H-sb,g=6;
  const padT=Math.min(sk?sk.top:floor,gb?gb.top:floor),mid0=sk?sk.right+8:sl,mid1=gb?gb.left-8:W-sr,nL=L.children.length,nR=R.children.length,sell=nL===1;
  for(const b of rd.querySelectorAll('.btn'))im(b,{margin:'0','white-space':'nowrap','font-size':W<400?'15px':H<380?'17px':null,'padding-inline':W<400?'10px':null});top.classList.remove('tiny','off');
  if(land){const t0=st,t1=tl?tl.bottom+8:st,mx=Math.max(78,Math.min(132,H*.118)),wd=W*.2;
    const gL=sell?{c:1,r:1,h:mx,w:mx}:grid(nL,wd,(sk?sk.top-8:floor)-t0,g,44,mx),gR=grid(nR,wd,(gb?gb.top-8:floor)-t1,g,44,mx);
    put(L,gL,{left:sl+'px',top:t0+'px'},g);put(R,gR,{right:sr+'px',top:t1+'px'},g);
    im(rd,{left:'50%',bottom:H-floor+'px',width:'max-content','max-width':Math.max(150,mid1-mid0)+'px','flex-direction':'row','flex-wrap':'wrap','justify-content':'center',gap:'6px 12px',transform:'translateX(-50%)'});
    const c=(mid0+mid1)/2;if(sk||gb)im(rd,{left:c+'px'});
    const l=sl+gL.c*(gL.w+g)+4,r=(tl?tl.left:W-sr-gR.c*(gR.w+g))-8;im(top,{top:st+'px',left:Math.max(l,Math.min(r,W/2))+'px','max-width':Math.max(170,r-l)+'px'});const p=top.getBoundingClientRect();let x=W/2;if(x+p.width/2>r)x=r-p.width/2;if(x-p.width/2<l)x=l+p.width/2;im(top,{left:x+'px',transform:'translateX(-50%)'})}
  else{const all=nL+nR,flat=H<W*1.35&&!sell,w=W-sl-sr;im(rd,{left:'50%',transform:'translateX(-50%)','max-width':W-16+'px',width:'max-content','flex-direction':'row','flex-wrap':'nowrap','justify-content':'center',gap:'10px',bottom:H-padT+10+'px'});
    let y=rd.getBoundingClientRect().height+H-padT+18;
    if(flat){const h=Math.min(78,(w-g*(all-1))/all/.96),G=n=>({c:n,r:1,h:Math.floor(h),w:Math.floor(h*.96)});put(L,G(nL),{left:sl+'px',bottom:y+'px'},g);put(R,G(nR),{right:sr+'px',bottom:y+'px'},g)}
    else{const mx=Math.min(96,Math.max(70,W*.13)),G=n=>{const h=Math.min(mx,(w-g*(n-1))/n/.96);return{c:n,r:1,h:Math.floor(h),w:Math.floor(h*.96)}},a=G(nR),b=G(nL),cx=q=>Math.round((W-q.c*q.w-g*(q.c-1))/2)+'px';put(R,a,{left:cx(a),bottom:y+'px'},g);y+=a.h+g+2;put(L,b,{left:cx(b),bottom:y+'px'},g)}
    im(top,{top:(tl?tl.bottom+8:st)+'px',left:'50%',width:'max-content',transform:'translateX(-50%)','max-width':W-20+'px'});const lim=L.getBoundingClientRect().top-4;top.classList.remove('tiny','off');if(top.getBoundingClientRect().bottom>lim)top.classList.add('tiny');if(top.getBoundingClientRect().bottom>lim)top.classList.add('off')}}
// 기구 위에 뜨는 고르기 창: 화면 밖으로 나가면 안으로 밀고, 너무 크면 줄임
export function clampPop(){for(const e of document.querySelectorAll('.fpk>div')){const W=innerWidth,H=innerHeight,f=e._f||(e._f={x:0,y:0,s:1}),w=e.offsetWidth,h=e.offsetHeight,s=Math.min(1,(W-12)/w,(H-12)/h),r=e.parentElement.getBoundingClientRect(),cx=r.left,by=r.top,X=Math.max(6+w*s/2,Math.min(W-6-w*s/2,cx))-cx,Y=Math.max(6+h*s,Math.min(H-6,by))-by;if(Math.abs(X-f.x)+Math.abs(Y-f.y)>.5||Math.abs(s-f.s)>.004){f.x=X;f.y=Y;f.s=s;e.style.transformOrigin='50% 100%';e.style.transform=`translate(${X.toFixed(1)}px,${Y.toFixed(1)}px) translate(-50%,-100%) scale(${s.toFixed(3)})`}}}
export function fitInit(onSize){const again=()=>{try{prep()}catch(e){console.warn('fit',e)}};new MutationObserver(again).observe(Q('#ui'),{childList:true});
  for(const q of['#leg','#pad','#tools']){const e=Q(q);if(e)new MutationObserver(again).observe(e,{attributes:true,attributeFilter:['hidden','class']})}
  let w=0,h=0;const sz=()=>{if(innerWidth!==w||innerHeight!==h){w=innerWidth;h=innerHeight;onSize&&onSize()}again()};
  // 접는 폰은 펴는 순간 크기가 조금 늦게 바뀌어서 몇 번 더 확인함
  const go=()=>{sz();for(const t of[120,400,900])setTimeout(sz,t)};addEventListener('resize',go);addEventListener('orientationchange',go);addEventListener('fullscreenchange',go);if(window.visualViewport)visualViewport.addEventListener('resize',go);setInterval(sz,1500);go();return again}
