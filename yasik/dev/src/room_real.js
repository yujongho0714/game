// 진짜 같은 음식 값(2026년 12월 서울 둘레 값을 보고 정함). 값은 모두 이 표에만
// 근거: 김밥 3,923원(서울 평균, 2026-11), 와퍼 7,400원·빅맥 5,700원, 감자튀김 2,300~2,600원, 탄산 2,000원, 프랜차이즈 치킨 2만 3천 원 안팎(우리는 동네 통닭집이라 더 쌈), 붕어빵 1개 1,000원. 나머지는 이 값들에 맞춘 어림
export const REAL={
 truck:{hotdog:3000,fries:2500,tornado:3500,shrimp:3000},
 snack:{tbk:4500,gimari:3000,sundae:4500,sundae_s:3000,liver:3500,gimbap:3900,gimbap_cheese:4500,gimbap_tuna:4900,gimbap_mayo:5200,ramen:4500,ramen_cheese:5000,donkas:8500,bearkas:4000,mandu:4500,dk_cola:2000,dk_cider:2000},
 tang:{tang:4000,tang_grape:3500,softcone:2500,bingsu:8000},
 cafe:{americano:4000,cafe:5000,strawlatte:6000,bubbletea:5500,waffle:6500,croissant:4500,donut:3000},
 burger:{burger:7400,fries:2500,cheesest:3000,chicken:9500,cola:2000},
 chick:{ck_fri:16900,ck_yang:17900,ck_soy:17900,ck_half:18500,dk_cola:2500,dk_cider:2500,beer:4500,fries:5000},
 pub:{samg:13000,cheolu:12000,chicken:12000,karaage:13000,gopch:22000,pinesh:9000,cheesest:7000,tomsl:7000,ramenjp:9500,beer:4500,dk_s1:5000,dk_s2:5000,dk_s3:5000,dk_s4:5000,dk_b1:5500,dk_b2:5500,dk_b3:5500,dk_cola:2500},
 pizza:{pizza:7500,pasta:12900,chicken:9900,cola:2000},
 rest:{steak:26900,pasta:13900,omurice:12900,cake:7500,cafe:5900},
 motel:{room:50000,towel:3000,ramen:4000,cola:2000},
 hotel:{suite:110000,towel:5000,steak:32000,cake:9800,cafe:8500}};
// 붕어빵 포장마차
export const BUNG={'fish:bean':1000,'fish:custard':1000,'fish:sweet':1200,'fish:pz':1500,oden:1000,spicy:1300,'hb:chili':2200,'hb:cheese':2500,'hb:sotteok':3000,tteok:4000,hotteok:1800};
// 이름이 값과 맞게: 한 마리가 아닌 치킨, 큰 조각 피자
export const NAME={chicken:['치킨 반 마리','치킨'],pizza:['큰 조각 피자','피자']};
// 하루 목표도 값이 바뀐 만큼(전후로 하루를 돌려 보고 정함)
export const GOAL={bung:1.3,truck:1.1,snack:1.1,tang:1.1,cafe:1.1,burger:.9,chick:1.35,pub:1.15,pizza:.95,rest:1.1,motel:1.05,hotel:1.15};
// 같은 것을 평균 몇 개 더 사 가나(비싼 가게가 덜 벌지 않게. 30일 시험으로 정함). 값은 안 건드림
export const MORE={tang:1.8,cafe:.8,burger:1.9,pizza:.75,rest:.15};
// 뷔페는 음식 값에 한 사람 상차림 값이 더 붙음
export const SEATFEE={buffet:5000};
const more=(s,o,rnd)=>{const p=MORE[s.shop];if(!p||!o.length)return o;const n=Math.floor(p)+(rnd(s)<p%1?1:0);if(!n)return o;const f=o.slice().sort((a,b)=>(REAL[s.shop]?.[b]||0)-(REAL[s.shop]?.[a]||0))[0];return[...o,...Array(n).fill(f)]};
export const here={sh:'burger'}; // 벽 사진 메뉴판이 지금 그리는 가게
export const won=v=>v.toLocaleString('ko-KR')+'원';
// 주문: 치킨은 한 사람이 한 마리, 햄버거집과 피자집은 음료만 시키지 않음
export function fix(s,o,rnd){return more(s,fix0(s,o,rnd),rnd)}
function fix0(s,o,rnd){const sh=s.shop;if(sh==='chick'){const ck=m=>m.startsWith('ck_'),M=s.menu.filter(ck);if(!M.length||!o.length)return o;let n=0;const q=o.filter(m=>!ck(m)||!n++);return n?q:[M[Math.floor(rnd(s)*M.length)],...q.slice(0,1)]}
  if(sh==='burger'||sh==='pizza'){const F=s.menu.filter(m=>m!=='cola');if(F.length&&o.length&&o.every(m=>m==='cola'))return[F[Math.floor(rnd(s)*F.length)],...o.slice(1)]}return o}
// sim.js 의 표에 넣기(붕어빵 값, 메뉴판 글)
export function install({BAL,SIDES,CARDS}){Object.assign(BAL.price,BUNG);const P=BUNG,t=(k,a)=>{if(SIDES[k])SIDES[k].d=a+'<br>'+SIDES[k].d.split('<br>').slice(-1)[0]};t('oden',won(P.oden));t('spicy',won(P.spicy));t('tteok',won(P.tteok));t('hotteok',won(P.hotteok));t('sotteok',won(P['hb:sotteok']));if(SIDES.hotbar)SIDES.hotbar.d='고추 '+won(P['hb:chili'])+'<br>치즈 '+won(P['hb:cheese']);for(const k in CARDS)if(P[CARDS[k].menu])CARDS[k].d='새 메뉴 · '+won(P[CARDS[k].menu])}
