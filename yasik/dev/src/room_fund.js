// 골목 꾸미기(큰돈 쓸 곳) 규칙. 화면과 분리한 순수 함수. 숫자와 글은 이 표에만 있음
// 저장 칸은 alley.fund={t 나무, f 분수, s 무대 단계(0~3), e 오늘 축제(0~3), n 축제 연 횟수}. 없으면 지금과 똑같이 돎
// 줄: [이름, 값, 손님 더(%), 팁 더(%), 설명]
export const FD={
  t:{n:'큰 나무 조명',ic:'나무',L:[['꼬마전구 나무',5000000,3,0,'골목 가운데 큰 나무에 불이 켜져요'],['등불 달린 큰 나무',20000000,6,0,'나무가 더 자라고 등불과 둥근 의자가 생겨요'],['벚꽃 불빛 나무',80000000,10,0,'꽃잎이 날리는 아주 큰 나무예요']]},
  f:{n:'골목 분수',ic:'분수',L:[['작은 분수',8000000,0,3,'물줄기가 솟는 돌 분수예요'],['두 층 분수',30000000,0,6,'물이 층층이 떨어져요'],['황금 붕어빵 분수',120000000,0,10,'황금 붕어빵이 무지개 물을 뿜어요']]},
  s:{n:'공연 무대',ic:'무대',L:[['마이크 하나',10000000,3,3,'노래하는 사람이 찾아와요'],['막이 있는 무대',40000000,5,5,'둘이 춤추고 빛줄기가 돌아요'],['골목 큰 공연장',150000000,8,8,'셋이 공연하고 색종이가 날려요']]},
  e:{n:'골목 야시장 축제',ic:'축제',day:1,L:[['등불 잔치',500000,20,5,'오늘 하루 골목에 등불이 가득해요'],['야시장',2000000,35,10,'등불에 먹거리 장터까지 열려요'],['불꽃 축제',10000000,50,15,'밤하늘에 불꽃이 터져요']]}};
export const KEYS=['t','f','s','e'];
export const fund0=()=>({t:0,f:0,s:0,e:0,n:0});
const int=(v,m)=>Math.max(0,Math.min(m,Math.floor(+v||0)));
export const fundOf=a=>{const q=a&&a.fund||{};return{t:int(q.t,3),f:int(q.f,3),s:int(q.s,3),e:int(q.e,3),n:int(q.n,1e6)}};
// 다음에 살 것: 오래 남는 것은 다음 단계, 축제는 고른 크기
export function nextOf(a,k,lv){const q=fundOf(a),L=FD[k].L;const i=FD[k].day?Math.max(1,Math.min(3,lv||1)):q[k]+1;return i>L.length?null:{k,lv:i,n:L[i-1][0],c:L[i-1][1],g:L[i-1][2],p:L[i-1][3],d:L[i-1][4],up:FD[k].day&&q.e?1:0}}
// 살 수 있나: 1 됨, 'max' 다 지음, 'on' 오늘 축제가 이미 있음, 'no' 돈 모자람
export function canBuy(a,k,lv){const z=nextOf(a,k,lv);if(!z)return'max';if(FD[k].day&&fundOf(a).e)return'on';return a.money>=z.c?1:'no'}
export function buyFund(a,k,lv){if(!FD[k]||canBuy(a,k,lv)!==1)return null;const z=nextOf(a,k,lv),q=fundOf(a);a.money-=z.c;q[k]=z.lv;if(FD[k].day)q.n++;a.fund=q;return z}
// 가게에 주는 힘: 손님 배수 fm, 팁 더하기 ft(%)
export function powOf(a){const q=fundOf(a);let g=0,p=0;for(const k of KEYS)if(q[k]){g+=FD[k].L[q[k]-1][2];p+=FD[k].L[q[k]-1][3]}return{fm:1+g/100,ft:p,g,p}}
// 가게를 열 때 적어 줌(저장에는 안 들어감). 산 것이 없으면 아무것도 안 적음
export function fundIn(s,a){const q=fundOf(a),z=powOf(a);if(z.g||z.p){s.fm=z.fm;s.ft=z.ft}if(q.e)s.fe=q.e;else delete s.fe;return s}
// 장사 하루가 끝나면 축제도 끝. 나무, 분수, 무대의 힘은 남음
export function fundEnd(s,a){if(!a||!a.fund||!fundOf(a).e||!s.fe)return 0;a.fund={...fundOf(a),e:0};delete s.fe;const z=powOf(a);if(z.g||z.p){s.fm=z.fm;s.ft=z.ft}else{delete s.fm;delete s.ft}return 1}
