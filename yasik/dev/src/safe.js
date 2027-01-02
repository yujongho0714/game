import {hush as hush_} from './room_press.js';
import * as WN_ from './room_won.js';
// 금고 화면: 번호판, 여닫이문, 안쪽 선반
import * as V from './vault.js';
import {VaultRoom,TL} from './vaultroom.js';
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const hash=async(no,p)=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('yasik/'+no+'/'+p)))].slice(0,12).map(b=>b.toString(16).padStart(2,'0')).join('');
const fmt=n=>String(n).slice(0,3)+' '+String(n).slice(3);
const ER={none:'없는 금고 번호예요',pin:'비밀번호가 달라요',full:'금고가 꽉 찼어요',gone:'이미 꺼낸 기구예요',empty:'금고에 돈이 없어요'};
export function makeSafe(c){const{el,ui,on,AU,IC,won,toast,LS,me,S,Net}=c;let vn=null;const N=()=>c.net()||(vn=vn||new Net);
  // ── 방 주인 쪽: 가게와 금고 사이를 옮김. 중간에 꺼져도 다음에 열 때 이어서 처리
  const duo=()=>!!(c.net()&&c.net().w);let busy=0;const shopKey=()=>c.net()?c.net().code+(c.net().w?'+d':''):'solo'+(me.pid=me.pid||LS.g('pid',null)||(LS.s('pid',me.pid=uid()),me.pid));
  const mineS=s=>c.st()===s;
  async function flush(s,n,who){const q=s.vp&&s.vp[n];if(!q)return;const r=await N().vtx(q.no,v=>V.vPut(v,q.h,n,q));if(!mineS(s)||!s.vp[n])return;
    if(r.e){if(q.it){if(!S.safeGive(s,who||'h',q.it))return}else s.money+=q.m;delete s.vp[n];S.emit(s,'safe',{id:who,e:r.e})}else{delete s.vp[n];S.emit(s,'safe',{id:who,d:'in',m:q.m||0,t:q.it&&q.it.t})}c.save()}
  function apply(s,n,g,who,no){s.vl=s.vl||[];if(!s.vl.includes(n)){let how='';if(g.it){how=S.safeGive(s,who,g.it);if(!how)return 0}else s.money+=g.m;s.vl.push(n);s.vl=s.vl.slice(-200);S.emit(s,'safe',{id:who,d:'out',m:g.m||0,t:g.it&&g.it.t,l:how==='lift'?1:0});c.save()}N().vtx(no,v=>V.vAck(v,n)).catch(()=>{});return 1}
  // 둘이 동시에 눌러도 하나씩 차례로
  let line=Promise.resolve();const run=(o,who)=>line=line.then(()=>Promise.race([run1(o,who),new Promise(r=>setTimeout(r,9000))]));
  async function run1(o,who){const s=c.st();if(!s||s.phase!=='prep'||!/^\d{6}$/.test(o.no))return;if(duo()&&(o.t||o.i))return;busy++;
    try{const n=uid();s.vp=s.vp||{};s.safe=o.no;if(o.d==='link'){c.save();return}
      if(o.d==='in'){const q={no:o.no,h:o.h};if(o.t){q.it=S.safeTake(s,o.t);if(!q.it)return S.emit(s,'safe',{id:who,e:'keep'})}else{q.m=Math.min(Math.floor(o.m)||0,s.money);if(q.m<=0)return S.emit(s,'safe',{id:who,e:'poor'});s.money-=q.m;s.ready={}}s.vp[n]=q;c.save();await flush(s,n,who)}
      else{if(o.i&&s.players[who]?.lift)return;const r=await N().vtx(o.no,v=>V.vTake(v,o.h,n,shopKey(),o));if(!mineS(s))return;if(r.e)return S.emit(s,'safe',{id:who,e:r.e});if(!apply(s,n,r.got,who,o.no))S.emit(s,'safe',{id:who,e:'wait'})}
    }catch(e){console.warn(e);S.emit(s,'safe',{id:who,e:'net'})}finally{busy--;c.pub()}}
  async function recover(){const s=c.st();if(!s||s.demo||!s.safe&&!Object.keys(s.vp||{}).length)return;try{for(const n of Object.keys(s.vp||{}))await flush(s,n);if(!s.safe||!mineS(s))return;const r=await N().vtx(s.safe,v=>({v}));if(!mineS(s)||!r.v||!r.v.out)return;for(const n in r.v.out)if(r.v.out[n].to===shopKey())apply(s,n,r.v.out[n],'h',s.safe)}catch(e){console.warn(e)}}
  // ── 화면: 3D 금고(vaultroom.js) 위에 번호판과 옮기기 판을 얹음
  let Z=null,bad=0,lock=0,R=null;const Q=q=>document.querySelector(q);
  const isOpen=()=>!!Z;
  async function open(){const s=c.st();if(!s||s.phase!=='prep'||Z)return;c.hold(true);const no=s.safe||me.safe,z=Z={no,buf:'',mode:no?'pin':'pick',amt:10000,wait:0};document.body.classList.add('vault');ui(el('<div class="vt"><div class="vtld">금고로 가는 중</div></div>'));
    try{if(c.id()==='h'&&!busy)recover();R=R||new VaultRoom(c.W());R.onLand=()=>AU.k('put',1,.8);await R.load()}catch(e){console.warn(e);if(Z===z){close();toast('금고를 불러오지 못했어요')}return}
    if(Z!==z)return;R.hf=z.hf=c.half?c.half():null;R.begin();c.W().vault=true;c.W().vhalf=z.hf!=null;document.body.classList.toggle('vaulth',z.hf!=null);document.body.classList.toggle('vaultr',z.hf===1);z.room=1;const v=el('<div class="vt"></div>');ui(v);bindView(v);draw()}
  function close(){if(!Z)return;Z.off&&Z.off();Z=null;document.body.classList.remove('vault','vaulth','vaultr');c.W().vhalf=false;if(c.W().vault){c.W().vault=false;R.end()}ui();c.hold(false)}
  // 창고 안 둘러보기(끌기)와 기구 고르기(톡)
  function bindView(v){let p=null;v.addEventListener('pointerdown',e=>{if(!Z||e.target!==v)return;if(R.mode==='open'){R.t=Math.max(R.t,TL.skip);return}p={x:e.clientX,y:e.clientY,l:e.clientX,m:0};R.vy=0;R.drag=1;try{v.setPointerCapture(e.pointerId)}catch(_){}});
    v.addEventListener('pointermove',e=>{if(!p||R.mode!=='in')return;const d=e.clientX-p.l;p.l=e.clientX;p.m=Math.max(p.m,Math.abs(e.clientX-p.x));R.turn(-d*.0022)});
    const up=e=>{if(!p)return;const t=p;p=null;R.drag=0;if(t.m<9&&R.mode==='in'&&e.type==='pointerup'){const k=R.pick(e.clientX,e.clientY);if(k&&k!==R.sel){AU.p('ui',.9,.9);R.sel=k}else R.sel=null;outBtn()}};v.addEventListener('pointerup',up);v.addEventListener('pointercancel',up)}
  const TT={pin:'비밀번호 4자리',new1:'새 비밀번호 4자리',new2:'한 번 더 누르기',num:'금고 번호 6자리',chg:'바꿀 비밀번호 4자리',chg2:'한 번 더 누르기'};
  const z_hf=()=>Z?Z.hf:null;
  function panel(body,cls=''){const v=Q('.vt');if(!v)return el('<i></i>');v.querySelectorAll('.vtp,.vtx,.vtin').forEach(e=>e.remove());const x=el('<button class="vtx">닫기</button>'),n=el(`<div class="vtp ${cls}"><i class="bt a"></i><i class="bt b"></i><i class="bt c"></i><i class="bt d"></i>${body}</div>`);v.querySelector('.vthk')?.remove();{const h=c.hint?.('누르기');if(h)v.append(el(`<div class="vthk">${h}</div>`))}v.append(n,x);x.onclick=()=>{AU.p('ui',.8);close()};const r=n.getBoundingClientRect(),L=innerWidth>=innerHeight;R.pad=L?[(z_hf()===0?innerWidth/2:innerWidth)-r.left+6,0]:[0,innerHeight-r.top+4];return n}
  function draw(){if(!Z||!Z.room)return;const m=Z.mode;if(m==='open')return inside();R.setNo(m==='pick'||m==='num'?'':Z.no||'');
    if(m==='pick'){const n=panel('<div class="sfpl">대형 창고 금고</div><button class="btn y" id="mk">새 금고 만들기</button><button class="btn w" id="nu">금고 번호로 열기</button>','pck');on(n,'#mk',make);on(n,'#nu',()=>go('num'));return}
    const L=m==='num'?6:4,mine=me.safe&&me.safe!==Z.no;
    const n=panel(`<div class="sfpl">${m==='num'?'번호로 열기':'No. '+fmt(Z.no)}</div><div class="sflcd"><small>${TT[m]}</small><b>${Array.from({length:L},()=>'<i></i>').join('')}</b></div><div class="sfk">${[1,2,3,4,5,6,7,8,9,'지움',0,'취소'].map(k=>`<button data-k="${k}">${k}</button>`).join('')}</div><div class="sfas">${m==='pin'?`${mine?`<button id="my">내 금고</button>`:''}<button id="nu">다른 금고</button>${me.safeOwn===Z.no&&Z.miss?'<button id="fg">다시 정하기</button>':''}`:m==='num'?`<button id="mk">새 금고 만들기</button>`:'<small>진짜 통장 비밀번호는 쓰지 마세요</small>'}</div>`);
    paint();n.querySelectorAll('[data-k]').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();b.classList.add('dn');setTimeout(()=>b.classList.remove('dn'),110);key(b.dataset.k)}));n.querySelectorAll('[data-k]').forEach(b=>b.addEventListener('click',e=>{if(e.detail===0){b.classList.add('dn');setTimeout(()=>b.classList.remove('dn'),110);key(b.dataset.k)}}));
    on(n,'#nu',()=>go('num'));on(n,'#mk',make);on(n,'#my',()=>{Z.no=me.safe;go('pin')});on(n,'#fg',()=>{Z.rst=1;go('new1')})}
  const go=m=>{Z.mode=m;Z.buf='';draw()};
  const paint=()=>{if(!Z)return;const sh=Z.mode==='num';document.querySelectorAll('.sflcd b i').forEach((e,i)=>{e.className=i<Z.buf.length?'on':'';e.textContent=i<Z.buf.length&&sh?Z.buf[i]:''})};
  const lcd=(t,cl)=>{const e=Q('.sflcd');if(e){e.className='sflcd '+(cl||'');e.firstChild.textContent=t}};
  addEventListener('keydown',e=>{if(!Z||!Q('.sfk'))return;const k=/^[0-9]$/.test(e.key)?e.key:e.key==='Backspace'?'지움':e.key==='Escape'?'취소':null;if(k){e.preventDefault();key(k)}});
  function key(k){if(!Z||Z.wait||Z.mode==='open')return;if(k==='취소'){AU.p('ui',.8,.7);if(R.mode==='in'){watch(Z);Z.mode='open';return draw()}if(Z.mode==='pin'||!Z.no)return close();return go('pin')}if(Date.now()<lock){AU.p('bad',.7);return lcd(`${Math.ceil((lock-Date.now())/1000)}초 뒤에 다시`,'er')}
    if(k==='지움'){AU.p('ui',.8,.78);Z.buf=Z.buf.slice(0,-1)}else{const L=Z.mode==='num'?6:4;if(Z.buf.length>=L)return;Z.buf+=k;AU.p('ui',1,.86+(+k)*.018)}lcd(TT[Z.mode]);paint();if(Z.buf.length===(Z.mode==='num'?6:4)){Z.wait=1;setTimeout(enter,170)}}
  const fail=t=>{if(!Z)return;Z.wait=0;Z.buf='';lcd(t,'er');paint();AU.p('bad',.9);R.shake();const d=Q('.vtp');if(d){d.classList.remove('sk');void d.offsetWidth;d.classList.add('sk')}};
  const lim=p=>Promise.race([p,new Promise((_,j)=>setTimeout(()=>j(Error('slow')),9000))]);
  async function enter(){const z=Z,b=z&&z.buf;if(!z)return;try{const m=z.mode;
      if(m==='num'){lcd('찾는 중');const r=await lim(N().vtx(b,v=>({v})));if(Z!==z)return;if(!r.v)return fail(ER.none);z.no=b;z.wait=0;return go('pin')}
      if(m==='pin'){lcd('확인 중');const h=await hash(z.no,b),r=await lim(N().vtx(z.no,v=>V.vChk(v,h)));if(Z!==z)return;if(r.e){if(r.e==='pin'&&me.safeOwn===z.no&&!z.miss){z.miss=1;z.wait=0;go('pin')}if(r.e==='pin'&&++bad>=5){bad=0;lock=Date.now()+30000}return fail(ER[r.e])}bad=0;return unlock(h,r.v)}
      if(m==='new1'||m==='chg'){z.p1=b;z.wait=0;return go(m==='new1'?'new2':'chg2')}
      if(b!==z.p1){z.wait=0;go(m==='new2'?'new1':'chg');return fail('서로 달라요. 처음부터')}
      const h=await hash(z.no,b);if(m==='new2'&&!z.rst){lcd('만드는 중');const r=await lim(N().vtx(z.no,v=>V.vNew(v,h,Date.now())));if(Z!==z)return;if(r.e){z.no=rno();z.wait=0;go('new1');return fail('다시 정해 주세요')}me.safe=me.safeOwn=z.no;LS.s('safe',z.no);LS.s('safeOwn',z.no);return unlock(h,r.v,1)}
      lcd('바꾸는 중');const old=z.h||LS.g('safeH',null),r=await lim(N().vtx(z.no,v=>V.vPin(v,old,h)));if(Z!==z)return;z.rst=0;if(r.e){z.wait=0;go('pin');return fail('바꾸지 못했어요')}toast('비밀번호를 바꿨어요');unlock(h,r.v)
    }catch(e){console.warn(e);if(Z===z)fail('서버에 연결하지 못했어요')}}
  const rno=()=>String(100000+Math.floor(Math.random()*900000));
  async function make(){const z=Z;let no=rno();try{for(let i=0;i<8;i++){const r=await lim(N().vtx(no,v=>({v})));if(!r.v)break;no=rno()}}catch(e){return toast('서버에 연결하지 못했어요')}if(Z!==z)return;z.no=no;z.rst=0;z.h=null;go('new1')}
  function unlock(h,v,fresh){const z=Z;z.h=h;z.v=v;z.fresh=fresh;z.wait=1;me.safe=z.no;LS.s('safe',z.no);if(me.safeOwn===z.no)LS.s('safeH',h);c.cmd({k:'safe',d:'link',no:z.no});
    if(R.mode==='in'){z.mode='open';z.wait=0;watch(z);return draw()}lcd('열림','ok');R.setNo(z.no);R.setItems(v.it||{},a=>nm(a.t+(a.fx?'+':'')),1);R.setMoney(v.m||0,1);AU.p('ding',.5,.9);
    setTimeout(()=>{if(Z!==z)return;AU.p('vopen',1);Q('.vtp')?.classList.add('go');R.open();const n=Q('.vtx');n&&n.remove()},260)}
  const watch=z=>{z.off&&z.off();z.off=N().vwatch(z.no,q=>{if(Z!==z||!q)return;if(q.h!==z.h){close();return toast('비밀번호가 바뀌어서 잠겼어요')}z.v=q;R.setItems(q.it||{},a=>nm(a.t+(a.fx?'+':'')));R.setMoney(q.m||0);if(R.sel&&!(q.it||{})[R.sel])R.sel=null;if(z.mode==='open')draw()})};
  function leave(){if(!Z||R.mode!=='in')return;const z=Z;z.off&&z.off();z.off=null;z.mode='shut';document.querySelectorAll('.vtin,.vtout').forEach(e=>e.remove());R.deck=0;R.onShut=()=>AU.p('vclose',1);R.shut()}
  const nm=k=>{const t=k.replace('+',''),g=S.GOODS.bung.find(g=>g[0]===t);return(g?g[2]:t)+(k.endsWith('+')?' · 뒤집개':'')};
  let tb=0,tk='';const send=o=>{const k=JSON.stringify(o);if(!Z||(k===tk&&performance.now()-tb<(o.i?2500:260)))return;tb=performance.now();tk=k;c.cmd({k:'safe',no:Z.no,h:Z.h,...o})};
  function outBtn(){Q('.vtout')?.remove();if(!Z||!R.sel||Z.mode!=='open')return;if(duo()){R.sel=null;return}const a=(Z.v.it||{})[R.sel];if(!a){R.sel=null;return}const n=el(`<button class="vtout btn g s">${nm(a.t+(a.fx?'+':''))} 꺼내기</button>`);Q('.vt').append(n);n.onclick=()=>{AU.p('ui',.8);if(!S.isGood(c.st(),a.t))return toast('이 가게에서는 못 쓰는 기구예요');if(c.st().players[c.id()]?.lift)return toast('든 기구를 먼저 내려놓기');send({d:'out',i:R.sel})}}
  function inside(){const s=c.st(),z=Z,M=s.money,B=(z.v&&z.v.m)||0,mine=S.safeList(s),n0=Object.keys((z.v&&z.v.it)||{}).length,v=Q('.vt');if(!v)return;const old=Q('.vtin .vtg'),sx=old?old.scrollLeft:0;v.querySelectorAll('.vtin,.vtp,.vtx').forEach(e=>e.remove());
    const A=[[1000,WN_.btn(1000)+'1천'],[10000,WN_.btn(10000)+'1만'],[50000,WN_.btn(50000)+'5만'],[0,'전부']],ks=Object.keys(mine);
    const n=el(`<div class="vtin"><div class="vthd"><span class="sfpl">No. ${fmt(z.no)}</span><em>기구 ${n0}/40</em><i></i><button id="cp">비밀번호 바꾸기</button><button id="lk">문 닫고 나가기</button></div>
      <div class="vtdk"><div class="vtm"><div class="vtc"><small>${duo()?'둘이 가게 돈':'혼자 가게 돈'}</small><b data-r="a">${won(z.ra??M)}</b></div><div class="vtc g"><small>금고 돈</small><b data-r="b">${won(z.rb??B)}</b></div><div class="vta">${A.map(([a,t])=>`<button data-a="${a}" class="${z.amt===a?'on':''}">${t}</button>`).join('')}</div><button class="btn y s" id="pi" ${M<=0?'disabled':''}>금고에 넣기</button><button class="btn g s" id="po" ${B<=0?'disabled':''}>가게로 꺼내기</button></div>
      ${n0&&!duo()?`<div class="vte vto"><h4>금고 안 기구<small>누르면 꺼내기</small></h4><div class="vtg">${Object.entries(z.v.it).map(([i,a])=>`<button class="sfi" data-out="${i}"><img alt="" src="${IC[a.t]||''}"><b>${nm(a.t+(a.fx?'+':''))}</b></button>`).join('')}</div></div>`:''}${duo()?'<div class="vte"><p>둘이 하기에서는 돈만 옮겨요</p></div>':`<div class="vte"><h4>가게 기구<small>누르면 금고 선반으로</small></h4><div class="vtg">${ks.map(k=>`<button class="sfi" data-in="${k}"><img alt="" src="${IC[k.replace('+','')]||''}"><b>${nm(k)}</b>${mine[k]>1?`<u>${mine[k]}</u>`:''}</button>`).join('')||'<p>옮길 기구가 없어요. 틀 하나는 가게에 남겨요</p>'}</div></div>`}</div></div>`);
    v.append(n);{const g=n.querySelector('.vtg');if(g)g.scrollLeft=sx}R.deck=n.querySelector('.vtdk').offsetHeight;roll(n,M,B);outBtn();
    on(n,'#lk',leave);on(n,'#cp',()=>{z.off&&z.off();z.off=null;R.sel=null;Q('.vtout')?.remove();go('chg')});on(n,'[data-a]',x=>{z.amt=+x.dataset.a;draw()});on(n,'#pi',()=>send({d:'in',m:z.amt||1e12}));on(n,'#po',()=>send({d:'out',m:z.amt||1e12}));on(n,'[data-out]',x=>{R.sel=x.dataset.out;outBtn();Q('.vtout')?.click()});on(n,'[data-in]',x=>send({d:'in',t:x.dataset.in}))}
  // 돈 숫자가 굴러가며 바뀜
  function roll(b,M,B){const z=Z;for(const[k,to]of[['ra',M],['rb',B]]){if(z[k]==null)z[k]=to;const fr=z[k];if(fr===to)continue;const t0=performance.now(),e=b.querySelector(`[data-r=${k[1]}]`),f=()=>{if(Z!==z||!e.isConnected)return;const u=Math.min(1,(performance.now()-t0)/480);z[k]=Math.round(fr+(to-fr)*(1-(1-u)**3));e.textContent=won(z[k]);if(u<1)requestAnimationFrame(f)};f()}}
  let key0='';
  function frame(dt){if(!Z)return;const s=c.st();if(!s||s.phase!=='prep')return close();const z=Z;if(!z.room)return;R.perf(dt);R.update(Math.min(.12,dt));if(!(hush_()&&document.querySelector('.sfk')))R.render();
    if(z.wait&&R.mode==='in'&&z.mode!=='open'&&z.h&&!z.off){z.mode='open';z.wait=0;key0='';watch(z);draw()}
    if(z.mode==='shut'&&R.t>=TL.shut)return close();if(z.mode!=='open')return;const k=s.money+JSON.stringify(S.safeList(s));if(k!==key0){key0=k;draw()}
    const o=Q('.vtout');if(o&&R.sel){const p=R.at(R.sel);if(p)o.style.transform=`translate(${Math.max(74,Math.min((Z.hf==null?innerWidth:innerWidth/2)-74,p[0]-(Z.hf===1?innerWidth/2:0)))}px,${Math.max(96,Math.min(innerHeight-R.deck-34,p[1]+30))}px) translate(-50%,-50%)`}}
  function event(e){const mine=e.id===c.id();if(e.e){if(mine){toast({keep:'틀 하나는 가게에 남겨야 해요',poor:'가게에 돈이 없어요',wait:'놓을 자리를 비우면 들어와요',net:'서버에 연결하지 못했어요'}[e.e]||ER[e.e]||'다시 해 주세요');AU.p('bad',.8)}return}
    const what=e.t?nm(e.t):won(e.m)+'원';if(e.m)AU.k('cash');else AU.k('put',1);if(!mine)return toast(e.d==='in'?`상대가 금고에 넣음 · ${what}`:`상대가 꺼냄 · ${what}`);toast(e.d==='in'?`금고에 넣음 · ${what}`:`꺼냄 · ${what}`);if(e.l)close()}
  return{room:()=>R,open,close,isOpen,frame,event,run,recover}}
