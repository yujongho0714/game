// 누르면 바로: 숫자판은 손가락이 닿는 순간 눌리고, 창이 떠 있는 동안 뒤의 3D 그림은 쉬엄쉬엄 그려 단추가 늦게 빛나지 않게 함
export const PRESS={bg:.14,   // 숫자판 뒤 그림을 몇 초마다 한 번 그리나
  hush:.18,                   // 누른 뒤 이만큼은 뒤 그림을 안 그림
  glow:110};                  // 눌린 빛이 남는 밀리초
let last=-1e9,acc=0,drawn=0;
addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('button');if(!b||b.disabled)return;last=performance.now();b.classList.add('prs');const off=()=>{setTimeout(()=>b.classList.remove('prs'),PRESS.glow);removeEventListener('pointerup',off);removeEventListener('pointercancel',off)};addEventListener('pointerup',off);addEventListener('pointercancel',off)},{capture:true,passive:true});
// 닿는 순간 실행. 패드·키보드가 부르는 click 도 그대로 됨(손가락의 늦은 click 은 한 번만 세려고 버림)
// late: 창이 닫히는 단추(확인·입장)는 손을 뗄 때. 닫힌 뒤 그 아래 단추가 눌리는 일을 막음
export function down(root,q,f,late=/확인|입장/){root.querySelectorAll(q).forEach(b=>{let t=-1e9;if(!late.test(b.textContent))b.addEventListener('pointerdown',e=>{if(e.button>0)return;t=performance.now();f(b,e)});b.addEventListener('click',e=>{if(performance.now()-t<900){t=-1e9;return}f(b,e)})})}
// 숫자판이 떠 있으면 뒤 그림을 건너뛸지. 건너뛴 시간은 모아서 돌려줌: 0 이면 이번에는 안 그림
export function calm(dt){if(!document.querySelector('#ui .keys')){acc=0;return dt}acc+=dt;const n=performance.now();if(n-last<PRESS.hush*1000||n-drawn<PRESS.bg*1000)return 0;drawn=n;const d=Math.min(.1,acc);acc=0;return d}
// 금고 번호판: 누른 바로 뒤에는 뒤 그림을 잠깐 쉼
export const hush=()=>performance.now()-last<PRESS.hush*1000;
