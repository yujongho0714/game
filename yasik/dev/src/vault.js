// 금고 속 규칙. 서버 거래 안에서 도는 순수 함수라 몇 번 다시 돌아도 결과가 같음(n = 거래 번호)
// 금고: {h:비밀번호 해시, m:돈, it:{id:{t,fx,d}}, ops:{n:시각}, out:{n:{to,m|it}}, at}
export const CAP=40;
const ok=(v,h)=>!v?'none':v.h!==h?'pin':null;
const done=(v,n)=>{v.ops=v.ops||{};v.ops[n]=Date.now();const k=Object.keys(v.ops);if(k.length>300)k.sort((a,b)=>v.ops[a]-v.ops[b]).slice(0,k.length-300).forEach(q=>delete v.ops[q])};
export const vNew=(v,h,at)=>v?{v,e:'used'}:{v:{h,m:0,at}};
export const vChk=(v,h)=>({v,e:ok(v,h)});
export const vPin=(v,h,h2)=>{const e=ok(v,h);if(e)return{v,e};v.h=h2;return{v}};
export function vPut(v,h,n,q){if(v&&v.ops&&v.ops[n])return{v};const e=ok(v,h);if(e)return{v,e};if(q.it){v.it=v.it||{};if(Object.keys(v.it).length>=CAP)return{v,e:'full'};v.it[n]=q.it}else v.m=(v.m||0)+q.m;done(v,n);return{v}}
export function vTake(v,h,n,to,q){if(v&&v.out&&v.out[n])return{v,got:v.out[n]};if(v&&v.ops&&v.ops[n])return{v,e:'dup'};const e=ok(v,h);if(e)return{v,e};let got;if(q.i){const it=v.it&&v.it[q.i];if(!it)return{v,e:'gone'};got={to,it};delete v.it[q.i]}else{const m=Math.min(Math.floor(q.m)||0,v.m||0);if(m<=0)return{v,e:'empty'};got={to,m};v.m-=m}v.out=v.out||{};v.out[n]=got;done(v,n);return{v,got}}
export const vAck=(v,n)=>{if(v&&v.out)delete v.out[n];return{v}};
