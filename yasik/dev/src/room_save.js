// 저장 안전장치(방1): 수정번호, 거래번호, 읽기 실패 구분, 백업 3개
// 규칙은 모두 순수 함수. 서버 거래(runTransaction) 안에서 몇 번 다시 돌아도 결과가 같음
// 가게 저장에 더해진 값(없으면 옛 저장으로 보고 지금처럼 이어 감)
//  rv 서버 수정번호 · tg '쓴 사람|sn' 이 저장의 이름표 · tx 정산 장부{거래번호:[돈,시각,서버에 들어간 돈]} · bi 백업 자리
//  (폰 복사본에만) bs 이 복사본이 이어받은 서버 저장의 이름표
export const KEEP={ring:3,ringMs:5*60e3,tx:120,wait:12000,retry:5000,leave:4000};
const rid=()=>Math.random().toString(36).slice(2,8);
export const okA=x=>!!(x&&Array.isArray(x.open)&&x.shops&&typeof x.shops==='object'&&typeof x.money==='number'&&isFinite(x.money));
// 저장 글자 읽기: {n:1} 아예 없음, {x:1} 있는데 못 읽음(깨짐), {a} 읽음
export function read(raw){if(raw==null||raw==='')return{n:1};let a;try{a=typeof raw==='string'?JSON.parse(raw):raw}catch(e){return{x:1}}if(a==null)return{n:1};return okA(a)?{a}:{x:1}}
// 이름표: 옛 버전이 이어 쓴 저장은 sn 이 어긋나서 저절로 옛 꼴 이름표가 됨
export const tagOf=a=>!a?'':a.tg&&String(a.tg).endsWith('|'+(a.sn||0))?a.tg:'o|'+(a.sn||0)+'|'+(a.sat||0);
const fresh=a=>!!(a.tg&&tagOf(a)===a.tg),wid=a=>fresh(a)?a.tg.slice(0,a.tg.lastIndexOf('|')):null;
// 서버에 써도 되나: 1 쓰기, 2 이미 더 나중 내 저장이 있음, 0 다른 기기가 먼저 씀
export function judge(cur,q){const r=read(cur);if(!r.a)return 1;if(tagOf(r.a)===q.base)return 1;if(wid(r.a)===q.wid)return(r.a.sn||0)<=q.sn?1:2;return 0}
// 폰 복사본 L 이 서버 저장 S 에서 이어진 것인가
export const child=(L,S)=>L.bs===tagOf(S)||!!wid(S)&&wid(S)===wid(L)&&(S.sn||0)<=(L.sn||0);
// 둘 중 어느 것으로 열까: {a, lost: 갈라져서 밀려난 폰 복사본}
export function choose(S,L){if(!S)return{a:L};if(!L)return{a:S};if(tagOf(S)===tagOf(L))return{a:S};
  if(L.bs!=null)return child(L,S)?{a:L}:{a:S,lost:L};
  const nw=(L.sn||0)>(S.sn||0)&&(!fresh(S)||(L.sat||0)>(S.sat||0));return nw?{a:L}:{a:S}}
// ── 정산 장부: 같은 거래번호는 한 번만
export function settle(a,id,m,at=0){a.tx=a.tx||{};if(a.tx[id])return 0;a.tx[id]=[m,at,0];a.money=(a.money||0)+m;trim(a);return m}
const trim=a=>{const k=Object.keys(a.tx);if(k.length>KEEP.tx)k.sort((p,q)=>a.tx[p][1]-a.tx[q][1]).slice(0,k.length-KEEP.tx).forEach(i=>delete a.tx[i])};
// 갈라진 복사본에서 아직 서버에 안 들어간 번 돈만 더함. 두 번 불러도 한 번만
export function mergeTx(a,L){let n=0;for(const id in L.tx||{}){const[m,at,c]=L.tx[id],h=a.tx&&a.tx[id]?a.tx[id][0]:0,d=Math.floor(m-Math.max(c||0,h));if(!(d>0))continue;a.tx=a.tx||{};a.tx[id]=[Math.max(c||0,h)+d,at,h];a.money+=d;n+=d}if(n)trim(a);return n}
// 오늘 번 돈을 장부에 적음(돈은 이미 가게 돈에 들어 있음). 하루에 거래번호 하나, 장사 중에는 금액만 커짐
let R={s:null,id:null};
export function mark(a,s,key,at){if(R.s!==s||s.phase==='prep')R={s,id:null};if(s.phase!=='open'&&s.phase!=='result')return;const m=s.phase==='open'?s.rev:s.rev-(s.pay||0)-(s.dfee||0)-(s.mp||0)-(s.rt?s.rt.rent+s.rt.fee-(s.rt.ten||0):0)+(s.ms&&s.ms.ok?s.ms.r:0);if(!R.id)R.id='d:'+key+':'+s.day+':'+rid();a.tx=a.tx||{};const o=a.tx[R.id];a.tx[R.id]=[Math.max(0,Math.round(m)),o?o[1]:at,o?o[2]:0];if(!o)trim(a)}
const tmo=(p,ms)=>Promise.race([p,new Promise((_,j)=>setTimeout(()=>j(Error('slow')),ms))]);
export class BadSave extends Error{}
// c: {LS, raw(k) 폰 저장 글자 그대로, toast, lost(net) 다른 기기에 밀렸을 때}
export function makeSave(c){const{LS,raw,toast}=c,me=rid()+rid();let solo=null;
  const now=n=>n?n.now():Date.now();
  // 폰 안의 복사본들: 마지막 것 → 돌려쓰는 백업 3개
  const locals=bk=>[raw(bk),...Array.from({length:KEEP.ring},(_,i)=>raw('rg_'+bk+'_'+i))].map(x=>read(x).a).filter(Boolean);
  const best=l=>l.filter(Boolean).sort((a,b)=>(b.sat||0)-(a.sat||0)||(b.sn||0)-(a.sn||0))[0]||null;
  const ringPut=(bk,str,net,s)=>{s.ri=((s.ri??-1)+1)%KEEP.ring;s.rt=Date.now();try{localStorage.setItem('yasik_rg_'+bk+'_'+s.ri,str)}catch(e){}if(net&&net.bakSet&&net.role!=='guest')net.bakSet(s.ri,str)};
  const strip=a=>{const{bs,...o}=a;return o};
  // ── 열기. 못 읽으면 BadSave 나 접속 오류를 던짐. 아무것도 없을 때만 새 게임(a:null)
  async function open(net,force){const bk=net.bk,sv=await tmo(net.load(),KEEP.wait),S=read(sv);let L=read(raw(bk)).a||null,a=null,back=0,add=0,base='';
    if(S.a){const q=choose(S.a,L);a=q.a;base=tagOf(S.a);if(q.lost){LS.s('lost_'+bk,q.lost);a=JSON.parse(JSON.stringify(a));add=mergeTx(a,q.lost)}}
    else{let B=[];if(net.baks)try{B=await tmo(net.baks(),KEEP.wait)}catch(e){if(S.x&&!L)throw e}
      if(S.x)LS.s('broken_'+bk,String(sv).slice(0,200000));
      a=L&&(S.n||!B.length)?L:best([L,...B.map(x=>read(x).a),...locals(bk)]);back=a&&(S.x||a!==L)?1:0;
      if(!a&&(S.x||raw(bk)!=null||LS.g('sv_'+bk,0))&&!force)throw new BadSave('save')}
    a=a&&strip(a);net.sv={base,wid:net.id,want:null,busy:null,ri:a&&a.bi,rt:0,err:0};if(a){LS.s('sv_'+bk,1);ringPut(bk,JSON.stringify(a),net,net.sv)}return{a,back,add}}
  // ── 쓰기: 폰에는 바로, 서버에는 거래로 하나씩. 밀려 있으면 마지막 것만
  function put(net,a,day){a.sn=(a.sn||0)+1;a.sat=now(net);if(!net)return putSolo(a,day);const s=net.sv||(net.sv={base:tagOf(null),wid:net.id,want:null,busy:null,rt:0,err:0});a.tg=s.wid+'|'+a.sn;if(s.ri!=null)a.bi=s.ri;LS.s('sv_'+net.bk,1);LS.s(net.bk,{...a,bs:s.base});
    if(!net.stx)return net.save(a);const{rv,...o}=a;s.want={sn:a.sn,tg:a.tg,a,tx:{...a.tx},day,str:JSON.stringify(o)};go(net,s)}
  // 하나씩 보내고, 안 닿았으면 조금 뒤 다시
  const go=(net,s)=>{clearTimeout(s.tm);if(s.busy||!s.want||s.off||net.lost)return;s.busy=pump(net,s).finally(()=>{s.busy=null;if(!s.want||s.off||net.lost)return;if(s.err)s.tm=setTimeout(()=>go(net,s),KEEP.retry);else go(net,s)})};
  async function pump(net,s){while(s.want&&!net.lost&&!s.off){const w=s.want;let why=0,out='';
      try{const r=await net.stx(cur=>{why=0;out='';if(s.off){why=3;return}const j=judge(cur,{base:s.base,wid:s.wid,sn:w.sn});if(j!==1){why=j===2?2:1;return}const q=read(cur).a,rv=Math.max(q&&q.rv||0,w.a.rv||0)+1;return out='{"rv":'+rv+','+w.str.slice(1)});
        if(!r&&why===1){net.lost=1;c.lost(net);return}if(!r&&why===3)return;if(!r&&why!==2)throw Error('tx')}
      catch(e){console.warn('저장',e);if(!s.err++)toast('인터넷이 약해요. 폰에는 저장했어요');return}
      s.err=0;if(s.want===w)s.want=null;s.base=w.tg;if(out){w.a.rv=+out.slice(6,out.indexOf(','));for(const id in w.tx)if(w.a.tx&&w.a.tx[id])w.a.tx[id][2]=w.tx[id][0];if(w.day||Date.now()-s.rt>KEEP.ringMs)ringPut(net.bk,out,net,s)}}}
  // 나가기 전에 서버까지 닿기를 잠깐 기다림
  async function flush(net){const s=net.sv;if(!s)return;clearTimeout(s.tm);try{if(s.busy)await tmo(s.busy,KEEP.leave)}catch(e){}s.off=1}
  // ── 번호 없이 이 폰에서만 하는 가게
  function openSolo(force){const r=read(raw('solo')),b=read(raw('solo_bak'));let a=r.a,back=0;if(r.a&&b.a&&(b.a.sn||0)>(r.a.sn||0)&&!fresh(r.a))a=b.a;if(!a){a=b.a||best(locals('solo'));back=a?1:0}if(r.x)LS.s('broken_solo',String(raw('solo')).slice(0,200000));if(!a&&(r.x||b.x)&&!force)throw new BadSave('solo');solo={base:a?tagOf(a):'',ri:a&&a.bi,rt:0};if(a)ringPut('solo',JSON.stringify(a),null,solo);return{a,back}}
  function putSolo(a,day){solo=solo||{base:'',rt:0};const cur=raw('solo');if(judge(cur,{base:solo.base,wid:me,sn:a.sn})===0){c.lost(null);return}a.tg=me+'|'+a.sn;a.rv=(a.rv||0)+1;const o=read(cur).a;if(o&&o.sat)LS.s('solo_bak',o);LS.s('solo',a);solo.base=a.tg;if(day||Date.now()-solo.rt>KEEP.ringMs)ringPut('solo',JSON.stringify(a),null,solo)}
  const peekSolo=()=>read(raw('solo')).a||read(raw('solo_bak')).a||null;
  return{open,put,flush,openSolo,peekSolo,now,id:me}}
