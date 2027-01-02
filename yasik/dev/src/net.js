// 종호 님 서버(taekwondo-wordgame) 의 yasik/ 칸만 씀. 원생·오락실 데이터는 건드리지 않음.
import {initializeApp} from 'firebase/app';
import {getDatabase,ref,set,get,onValue,onDisconnect,remove,push,onChildAdded,runTransaction,serverTimestamp} from 'firebase/database';
import cfg from './fb.json';
export class Net{
  constructor(w){this.w=w?1:0;this.id=Math.random().toString(36).slice(2,10);this.off=0;this.subs=[]}
  init(){if(this.db)return;this.db=getDatabase(initializeApp(cfg,'yasik'));this.tmOK=new Promise(f=>{onValue(ref(this.db,'.info/serverTimeOffset'),s=>{this.off=s.val()||0;if(s.exists())f()});setTimeout(f,3000)});onValue(ref(this.db,'.info/connected'),s=>{this.on=!!s.val();this.onConn&&this.onConn(this.on)})}
  // w: 둘이 하기 세계. 혼자 하기 저장과 자리가 아예 다름
  p(x,w=this.w){return ref(this.db,'yasik/shops/'+this.code+(w?'/duo':'')+(x?'/'+x:''))}
  get bk(){return'bak_'+this.code+(this.w?'_duo':'')}
  now(){return Date.now()+this.off}
  async exists(code){this.init();return(await get(ref(this.db,'yasik/shops/'+code+'/made'))).exists()}
  async create(){this.init();for(let i=0;i<30;i++){const c=String(1000+Math.floor(Math.random()*9000));const r=await runTransaction(ref(this.db,'yasik/shops/'+c+'/made'),v=>v?undefined:this.now());if(r.committed)return c}throw Error('full')}
  // 내가 정한 번호로 만들기. 이미 있으면 false
  async createAs(c){this.init();const r=await runTransaction(ref(this.db,'yasik/shops/'+c+'/made'),v=>v?undefined:this.now());return r.committed}
  // 먼저 온 사람이 host, 둘째가 guest
  async enter(code){this.init();await this.tmOK;this.code=code;const me=this.id,now=this.now();
    const take=async k=>{const r=await runTransaction(this.p(k),v=>v&&v.id!==me&&now-(v.at||0)<14000?undefined:{id:me,at:now});return r.committed&&r.snapshot.val()?.id===me};
    for(const k of['host','guest'])if(await take(k)){this.role=k;await onDisconnect(this.p(k)).remove();this.beat=setInterval(()=>set(this.p(k),{id:me,at:serverTimestamp()}).catch(()=>{}),4000);return k}
    return null}
  async load(w=this.w){return(await get(this.p('save',w))).val()}
  // 저장 안전장치(room_save.js): 거래로 쓰기(값을 계속 받아 두면 한 번에 닿음), 백업 3칸
  async stx(f){if(!this.wm){this.wm=1;this.subs.push(onValue(this.p('save'),()=>{},()=>{}))}const r=await runTransaction(this.p('save'),f,{applyLocally:false});return r.committed}
  bakSet(i,s){set(this.p('bak/'+i),s).catch(()=>{})}
  async baks(){const v=(await get(this.p('bak'))).val();return v?Object.values(v):[]}
  picks(o){set(ref(this.db,'yasik/sfxpick/'+this.id),o).catch(()=>{})}
  save(s){return set(this.p('save'),JSON.stringify(s)).catch(()=>{})}
  send(k,v){set(this.p(k),v).catch(()=>{})}
  cmd(o){push(this.p('cmd'),JSON.stringify(o))}
  watch(k,f){this.subs.push(onValue(this.p(k),s=>f(s.val())))}
  cmds(f){remove(this.p('cmd'));this.subs.push(onChildAdded(this.p('cmd'),s=>{const v=s.val();remove(s.ref);try{f(JSON.parse(v))}catch(e){console.warn(e)}}))}
  vref(no){this.init();return ref(this.db,'yasik/safes/'+no)}
  async vtx(no,f){let r;await runTransaction(this.vref(no),v=>{r=f(v);return r.v});return r}
  vwatch(no,f){return onValue(this.vref(no),s=>f(s.val()))}
  async leave(){if(this.flush)await this.flush();clearInterval(this.beat);this.subs.forEach(f=>f());this.subs=[];this.wm=0;if(this.role){const k=this.role;this.role=null;await onDisconnect(this.p(k)).cancel().catch(()=>{});await remove(this.p(k)).catch(()=>{});if(k==='guest')await remove(this.p('in')).catch(()=>{})}}
}
