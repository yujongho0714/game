// 고장 기록: 오류, 갑자기 꺼짐을 서버 cardz/errlog/날짜 에 남긴다(정도 카드와 같은 곳, 앞에 yasik: 이 붙음). 이름, 가게 번호, 돈은 안 보냄
export const EL={max:8,url:'https://taekwondo-wordgame-default-rtdb.asia-southeast1.firebasedatabase.app/cardz/errlog/'};
let n=0,get=()=>null;const seen=new Set,cut=(v,k)=>String(v==null?'':v).replace(/\d{4,}/g,'#').slice(0,k);
const live=()=>/github\.io$/.test(location.hostname)||!!window.__elTest;
export function errlog(kind,o={}){const m=cut(o.message,200),key=kind+m;if(!live()||n>=EL.max||seen.has(key))return;seen.add(key);n++;let st=null;try{st=get()}catch(e){}
  const d=new Date,day=d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate();
  const b={k:'yasik:'+kind,m,s:cut(o.stack,400),f:o.file?cut(String(o.file).split('/').pop(),40)+':'+(o.line||0):'',st,w:innerWidth,h:innerHeight,ua:navigator.userAgent.slice(0,140),t:Date.now()};
  try{fetch(EL.url+day+'.json',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b),keepalive:true}).catch(()=>{})}catch(e){}}
// state: 오류 난 순간의 모습(가게 종류, 며칠째, 손님 수 같은 숫자만)
export function errStart(state){get=state||get;addEventListener('error',e=>{if(e.message)errlog('error',{message:e.message,stack:e.error&&e.error.stack,file:e.filename,line:e.lineno})});addEventListener('unhandledrejection',e=>{const r=e.reason||{};errlog('reject',{message:r.message||r,stack:r.stack})})}
