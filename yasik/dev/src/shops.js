import * as RE_ from './room_real.js';
// 붕어빵 다음 가게들. 음식마다 진짜 만드는 순서(S), 가게마다 메뉴와 그 가게만의 규칙
// S: e,p,q 손질 → a 저절로 익음(초) → m 손동작[글자,소리,횟수] → b 저절로 → f 마무리 → c 저절로 → d 완성. 없는 단계는 건너뜀. z: 손님이 쓰는 시간(방)
// n 이름, s 짧은 이름, p 기본값, y 한 번에 나오는 개수, b 기구 모양(board 작업대, grill 불판, fry 튀김솥, oven 화덕, drink 음료 기계, bed 방)
export const MENU={
  hotdog:{n:'핫도그',s:'핫도그',p:2800,y:2,b:'grill',S:{e:['빵 올리기','put'],p:['소시지 굽기','fry'],a:3,m:['굴리기','roll',2],b:2,f:['소스 뿌리기','sauce']}},
  fries:{n:'감자튀김',s:'감튀',p:2200,y:3,b:'fry',S:{e:['감자 썰기','press'],p:['기름에 넣기','fry'],a:3,m:['흔들기','roll',2],b:2,f:['소금 뿌리기','sprk']}},
  tornado:{n:'회오리감자',s:'회오리',p:2800,y:2,b:'fry',S:{e:['감자 꽂기','stick'],p:['돌려 깎기','turn'],q:['기름에 넣기','fry'],a:3,m:['굴리기','roll',2],b:2,f:['가루 뿌리기','sprk']}},
  shrimp:{n:'새우튀김',s:'새우',p:3200,y:2,b:'fry',S:{e:['튀김옷 입히기','dough'],p:['기름에 넣기','fry'],a:3.5,f:['뒤집기','turn'],c:2.5}},
  tang:{n:'딸기 탕후루',s:'딸기',p:2800,y:2,b:'board',S:{e:['딸기 꽂기','stick'],p:['시럽 묻히기','sauce'],m:['돌리기','roll',3],b:2.5}},
  tang_grape:{n:'포도 탕후루',s:'포도',p:3000,y:2,b:'board',S:{e:['포도 꽂기','stick'],p:['시럽 묻히기','sauce'],m:['돌리기','roll',3],b:2.5}},
  bingsu:{n:'팥빙수',s:'빙수',p:3800,y:1,b:'drink',S:{e:['얼음 넣기','rice'],m:['얼음 갈기','stir',3],f:['팥 올리기','plop']}},
  softcone:{n:'소프트콘',s:'콘',p:2200,y:2,b:'drink',S:{e:['콘 꺼내기','put'],m:['빙글 짜기','stir',3]}},
  americano:{n:'아메리카노',s:'커피',p:2500,y:2,b:'drink',S:{e:['원두 담기','sugar'],p:['샷 내리기','press'],a:2.5,f:['얼음물 붓기','pour']}},
  cafe:{n:'라테',s:'라테',p:3200,y:1,b:'drink',S:{e:['샷 내리기','press'],a:2,m:['우유 거품','stir',3],f:['라테 그리기','pour']}},
  strawlatte:{n:'딸기 라테',s:'딸라',p:3400,y:2,b:'drink',S:{e:['딸기청 넣기','plop'],p:['우유 붓기','pour'],m:['섞기','stir',3]}},
  bubbletea:{n:'버블티',s:'버블',p:3400,y:2,b:'drink',S:{e:['펄 넣기','rice'],p:['밀크티 붓기','pour'],m:['흔들기','roll',3]}},
  waffle:{n:'와플',s:'와플',p:3800,y:1,b:'grill',S:{e:['반죽 붓기','pour'],a:3.5,f:['크림과 딸기','plop']}},
  cake:{n:'딸기 케이크',s:'케이크',p:4200,y:3,b:'board',S:{e:['시트 놓기','put'],p:['크림 바르기','sauce'],q:['시트 덮기','put'],m:['크림 펴기','stir',3],f:['딸기 올리기','plop']}},
  croissant:{n:'크루아상',s:'크루아상',p:2800,y:3,b:'oven',S:{e:['반죽 접기','pinch'],p:['돌돌 말기','turn'],q:['오븐에 넣기','put'],a:4.5}},
  donut:{n:'도넛',s:'도넛',p:2400,y:3,b:'fry',S:{e:['반죽 찍기','press'],p:['기름에 넣기','fry'],a:2.5,f:['딸기 초코 묻히기','sauce']}},
  burger:{n:'햄버거',s:'버거',p:4200,y:1,b:'grill',S:{e:['아래 빵 놓기','put'],p:['양상추 깔기','leek'],q:['패티 굽기','fry'],a:3,m:['꾹 누르기','press',2],b:2,f:['빵 덮기','put']}},
  chicken:{n:'치킨',s:'치킨',p:4800,y:1,b:'fry',S:{e:['튀김옷 입히기','dough'],p:['기름에 넣기','fry'],a:3.5,m:['흔들기','roll',2],b:2.5,f:['양념 묻히기','sauce']}},
  cola:{n:'콜라',s:'콜라',p:1400,y:3,b:'drink',S:{e:['얼음 넣기','rice'],p:['콜라 따르기','pour']}},
  pizza:{n:'피자',s:'피자',p:4600,y:3,b:'oven',S:{e:['도우 펴기','dough'],p:['소스 바르기','sauce'],q:['치즈와 토핑','sprk'],a:4,m:['피자 돌리기','roll',2],b:2.5,f:['자르기','press']}},
  pasta:{n:'파스타',s:'파스타',p:5000,y:2,b:'grill',S:{e:['면 삶기','rice'],a:3,m:['볶기','stir',3],b:1.5,f:['미트볼 올리기','plop']}},
  steak:{n:'스테이크',s:'스테이크',p:8200,y:1,b:'grill',S:{e:['고기 올리기','fry'],a:3,m:['버터 끼얹기','stir',3],b:2.5,f:['접시에 담기','put']}},
  omurice:{n:'오므라이스',s:'오므',p:5200,y:1,b:'grill',S:{e:['밥 볶기','rice'],a:2.5,m:['달걀 말기','roll',2],b:1.5,f:['케첩 뿌리기','sauce']}},
  bibimbap:{n:'비빔밥',s:'비빔밥',p:3600,y:3,b:'board',S:{e:['밥 담기','rice'],p:['나물 올리기','leek'],q:['고추장 넣기','sauce'],f:['달걀 올리기','plop']}},
  sushi:{n:'초밥',s:'초밥',p:3800,y:4,b:'board',S:{e:['밥 쥐기','pinch'],p:['생선 올리기','plop'],m:['간장 바르기','brush',2]}},
  gimbap:{n:'김밥',s:'김밥',p:2600,y:4,b:'board',S:{e:['김과 밥 깔기','rice'],p:['속 놓기','stick'],m:['돌돌 말기','roll',3],f:['썰기','press']}},
  mandu:{n:'찐만두',s:'만두',p:2600,y:4,b:'steam',S:{e:['만두 빚기','pinch'],p:['찜기에 넣기','put'],a:4.5}},
  jeon:{n:'해물파전',s:'파전',p:3000,y:3,b:'grill',S:{e:['반죽 붓기','pour'],p:['파와 해물','leek'],a:3,m:['꾹 누르기','press',2],f:['뒤집기','turn'],c:2.5}},
  ramen:{n:'라면',s:'라면',p:3200,y:1,b:'grill',S:{e:['물 붓기','pour'],p:['면 넣기','rice'],a:3,m:['젓기','stir',2],f:['달걀 넣기','plop']}},
  sundae:{n:'순대',s:'순대',p:2800,y:4,b:'steam',S:{e:['순대 찌기','put'],a:4,f:['썰기','press']}},
  towel:{n:'새 수건',s:'수건',p:2600,y:3,b:'wash',S:{e:['빨래 넣기','put'],a:3.5,m:['수건 접기','press',3]}},
  room:{n:'방 열쇠',s:'방',p:22000,y:1,b:'bed',z:14,S:{e:['이불 걷기','turn'],p:['새 시트 깔기','put'],q:['베개 놓기','plop'],m:['바닥 닦기','brush',3],f:['수건 걸기','put']}},
  suite:{n:'스위트룸 열쇠',s:'스위트',p:30000,y:1,b:'bed',z:16,S:{e:['이불 걷기','turn'],p:['비단 시트 깔기','put'],q:['베개 네 개','plop'],m:['바닥 닦기','brush',3],f:['꽃 장식','leek']}},
};
// 가게마다 다른 손맛: [박자 수, 한 바퀴 초]. 표시가 딱 맞을 때 누르면 황금 음식. 꾹 누르고만 있어도 완성됨
// 불 쓰는 음식은 손맛을 기다리다 너무 오래 두면 탐(붕어빵 타는 시간의 몇 배)
export const BURN={b:{grill:1,fry:1,oven:1},k:1};
export const PLAYS={shk:[3,1.0],dip:[3,1.15],lat:[3,1.15],stk:[4,1.2],tos:[3,1.25],flm:[3,1.15],chp:[4,.9],fld:[3,1.2],flp:[2,1.25]};
const setM=(k,S,o)=>{Object.assign(MENU[k],o?{o}:{});MENU[k].S={...MENU[k].S,...S};for(const q in MENU[k].S)if(MENU[k].S[q]==null)delete MENU[k].S[q]},G=(n,t)=>[n,t,PLAYS[t][0]];
setM('hotdog',{m:G('톡톡 튕기기','shk')});setM('fries',{m:G('탈탈 털기','shk')});setM('tornado',{m:G('탈탈 털기','shk')});setM('shrimp',{c:null,m:G('탈탈 털기','shk'),f:['접시에 담기','put']});setM('chicken',{m:G('탈탈 털기','shk')});
setM('tang',{m:G('돌리며 굳히기','dip')});setM('tang_grape',{m:G('돌리며 굳히기','dip')});setM('bingsu',{m:G('소복 쌓기','lat')});setM('softcone',{m:G('빙글 짜기','lat')});
setM('cafe',{m:G('우유 붓기','lat')});setM('strawlatte',{p:['얼음 넣기','rice'],m:G('우유 붓기','lat')});setM('bubbletea',{p:['얼음 넣기','rice'],m:G('밀크티 붓기','lat')});
setM('burger',{e:['패티 올리기','fry',2],p:null,q:['햄버거 쌓기','put',9],b:2,m:G('패티 뒤집기','flp'),f:['빵 덮기','press']},'eambqf');MENU.burger.y=2;
setM('pizza',{e:['반죽 꺼내기','dough'],m:G('던져 돌리기','tos'),b:null,r:['화덕에 밀어 넣기','peel'],f:['자르기','cut']},'empqraf');setM('jeon',{f:null,c:null,b:2,m:G('던져 뒤집기','tos')});
setM('steak',{e:['불 켜기','ign'],p:['고기 올리기','fry'],m:G('집게로 뒤집기','flp'),f:['버터 올리기','put',2]});setM('pasta',{m:G('불꽃 볶기','flm')});setM('omurice',{m:G('팬 돌려 말기','flm')});
setM('sushi',{e:['생선 올리기','put'],p:null,m:G('탁탁 썰기','chp'),f:['밥에 얹기','pinch']});setM('gimbap',{p:['돌돌 말기','turn'],m:G('탁탁 썰기','chp'),f:null});setM('sundae',{f:null,m:G('탁탁 썰기','chp')});
setM('room',{p:['새 이불 올리기','put'],q:['바닥 닦기','brush'],m:G('이불 팡','fld'),f:['베개와 수건 놓기','plop']});setM('suite',{p:['비단 이불 올리기','put'],q:['바닥 닦기','brush'],m:G('이불 팡','fld'),f:['베개와 꽃 놓기','leek']});setM('towel',{m:G('수건 팡','fld'),f:['수건 개기','put']});
setM('gimbap',{e:['김 올리기','put'],p:['밥 펴기','rice'],q:['속 재료 놓기','stick'],r:['돌돌 말기','turn']},'epqrm');setM('sushi',{e:['생선 놓기','put'],q:['밥 쥐기','pinch'],f:['생선 얹기','plop']},'emqf');setM('mandu',{e:['만두피 놓기','put'],p:['속 넣기','plop'],q:['만두 빚기','pinch'],r:['찜기 닫기','put']},'epqra');
setM('ramen',{q:['스프 넣기','sprk']});setM('pasta',{e:['면 삶기','rice'],p:['소스 붓기','sauce']},'eapmbf');setM('omurice',{p:['달걀 붓기','pour']},'eapmbf');setM('waffle',{p:['뚜껑 덮기','press']});setM('tang',{p:['끓인 설탕물 입히기','sauce']});setM('tang_grape',{p:['끓인 설탕물 입히기','sauce']});setM('hotdog',{e:['빵 벌리기','put']});setM('croissant',{e:['반죽 자르기','press']});
// 분식: 간, 순대꼬치, 돈까스, 곰돌이 돈까스
MENU.liver={n:'간',s:'간',p:2400,y:4,b:'steam',S:{e:['간 찌기','put',2],a:3.5,m:G('탁탁 썰기','chp'),f:['소금 곁들이기','sprk']}};
MENU.sundae_s={n:'순대꼬치',s:'순대꼬치',p:3000,y:3,b:'grill',S:{e:['순대 꽂기','stick',3],a:2.5,m:G('톡톡 굴리기','shk'),f:['양념 바르기','brush',3]}};
MENU.donkas={n:'돈까스',s:'돈까스',p:5400,y:2,b:'fry',S:{e:['빵가루 묻히기','press',2],p:['기름에 넣기','fry'],a:3.5,m:G('탈탈 털기','shk'),f:['소스 붓기','sauce',2]}};
MENU.bearkas={n:'곰돌이 돈까스',s:'곰돌이',p:3200,y:3,b:'fry',S:{e:['꼬치에 꽂기','stick',3],p:['기름에 넣기','fry'],a:3,m:G('탈탈 털기','shk'),f:['케첩 바르기','brush',3]}};
MENU.ramen.y=2;MENU.ramen_cheese={...MENU.ramen,n:'치즈라면',s:'치즈라면',p:3800,S:{...MENU.ramen.S,f:['달걀 넣기','plop',2]}};
// 술집: 병 술은 냉장고에서. 이름과 라벨은 우리가 지은 것
export const ALCO={dk_s1:['달토끼','#bfe3f2','tok'],dk_s2:['다람이','#3fae62','dar'],dk_s3:['첫눈이','#2f9a58','pen'],dk_s4:['매화냥','#8fcf9a','cat'],dk_b1:['보리곰','#b5651d','bear'],dk_b2:['초록거북','#1f8a4a','tur'],dk_b3:['고래팡','#e8f1ee','wha']};
for(const k in ALCO)MENU[k]={n:ALCO[k][0],s:ALCO[k][0],p:k[3]==='s'?2400:2600,y:1,b:'frz',S:{e:['꺼내기','put']}};
export const isAlc=x=>!!ALCO[x]||x==='beer';
MENU.samg={n:'냉동삼겹살',s:'냉삼',p:6200,y:2,b:'grill',S:{e:['냉삼 올리기','fry',4],a:2.4,m:['한 점씩 뒤집기','flp',4],b:1.8,f:['가위로 자르기','press',4]}};
MENU.cheolu={n:'철판우동',s:'철판우동',p:5200,y:2,b:'grill',S:{e:['면 올리기','rice'],p:['채소 올리기','leek'],q:['소스 뿌리기','sauce'],a:2.2,m:G('불꽃 볶기','flm'),f:['가쓰오부시 올리기','sprk']}};
MENU.karaage={n:'가라아게',s:'가라아게',p:5400,y:2,b:'fry',S:{e:['닭 반죽 묻히기','dough',3],p:['기름에 넣기','fry'],a:3.2,m:G('탈탈 털기','shk'),f:['레몬 올리기','plop']}};
MENU.gopch={n:'곱창전골',s:'전골',p:8200,y:2,b:'grill',S:{e:['육수 붓기','pour'],p:['곱창 넣기','plop',2],q:['채소와 두부 넣기','leek',2],a:3.6,m:['보글보글 젓기','stir',3],f:['들깨 뿌리기','sprk']}};
MENU.pinesh={n:'파인애플 샤베트',s:'샤베트',p:4200,y:2,b:'drink',S:{e:['파인애플 자르기','press',2],p:['얼음 넣기','rice'],m:['곱게 갈기','stir',3],f:['껍질 그릇에 담기','plop']}};
MENU.cheesest={n:'치즈스틱',s:'치즈스틱',p:3400,y:3,b:'fry',S:{e:['빵가루 묻히기','press',3],p:['기름에 넣기','fry'],a:2.6,m:G('탈탈 털기','shk')}};
MENU.tomsl={n:'토마토 슬라이스',s:'토마토',p:3600,y:2,b:'board',S:{e:['토마토 올리기','put'],m:G('탁탁 썰기','chp'),f:['설탕 뿌리기','sugar']}};
MENU.ramenjp={n:'라멘',s:'라멘',p:6800,y:2,b:'grill',S:{e:['진한 육수 붓기','pour'],p:['면 넣기','rice'],a:3,m:['젓가락으로 풀기','stir',2],f:['차슈, 달걀, 김 올리기','plop',3]}};
// 분식집
MENU.tbk={n:'떡볶이',s:'떡볶이',p:3000,y:3,b:'grill',S:{e:['육수 붓기','pour'],p:['떡 넣기','plop',3],q:['고추장 풀기','sauce'],a:3,m:['국자로 젓기','stir',3],f:['어묵과 대파 올리기','leek',2]}};
MENU.gimari={n:'김말이튀김',s:'김말이',p:2600,y:3,b:'fry',S:{e:['당면을 김에 말기','turn',3],p:['기름에 넣기','fry'],a:2.6,m:G('탈탈 털기','shk')}};
export const SETM=['tbk','gimari','sundae']; // 떡튀순
// 김밥 3종
for(const[k,n,s,p,q]of[['gimbap_cheese','치즈김밥','치즈',3200,'속 재료 놓기'],['gimbap_tuna','참치김밥','참치',3600,'속 재료 놓기'],['gimbap_mayo','참치마요김밥','마요',3900,'속 재료 놓기']])MENU[k]={...MENU.gimbap,n,s,p,S:{...MENU.gimbap.S,q:[q,'stick',4]}};
// 냉장고에서 꺼내는 음료(기구 없음)와 생맥주 기계
MENU.dk_cola={n:'콜라',s:'콜라',p:1500,y:1,b:'frz',S:{e:['꺼내기','put']}};MENU.dk_cider={n:'사이다',s:'사이다',p:1500,y:1,b:'frz',S:{e:['꺼내기','put']}};
MENU.beer={n:'생맥주',s:'맥주',p:2600,y:2,b:'beer',S:{e:['잔 놓기','put',2],p:['맥주 따르기','beer',3],f:['거품 올리기','foam',2]},o:'epf'};
// 김밥 속: 통마다 이름이 있고, 아무 순서로나 하나씩 올림
export const GIM={gimbap:['단무지','당근','시금치','우엉','계란 지단','햄'],gimbap_cheese:['단무지','당근','시금치','우엉','계란 지단','치즈'],gimbap_tuna:['깻잎','단무지','당근','시금치','우엉','계란 지단','참치'],gimbap_mayo:['깻잎','단무지','당근','시금치','우엉','계란 지단','참치','마요네즈']};
for(const k in GIM)MENU[k].S={...MENU[k].S,q:['속 재료 놓기','stick',GIM[k].length]};
export const isDk=k=>!!k&&k.startsWith('dk_');
// 치킨집: 초벌, 기름 털기, 재벌, (버무리기), 박스 포장. 치킨무·소스·콜라는 냉장고에서. 소스는 후라이드가 있을 때만
export const CHK={ck_fri:['fri','치킨무 넣기,소스 넣기'],ck_yang:['yang','치킨무 넣기'],ck_soy:['soy','치킨무 넣기'],ck_half:['half','치킨무 넣기,소스 넣기']};
for(const[k,n,s,p,r]of[['ck_fri','후라이드','후라이드',5200,0],['ck_yang','양념치킨','양념',5600,'양념 붓기'],['ck_soy','간장치킨','간장',5600,'간장 양념 붓기'],['ck_half','반반치킨','반반',5900,'반만 양념 붓기']]){MENU[k]={n,s,p,y:2,b:'fry',S:{e:['닭 반죽하기','dough',3],q:['기름에 넣기','fryc',3],a:4,m:G('채반 들어 털기','shk'),b:3.5,...(r?{r:[r,'toss',2]}:{}),f:['박스에 담기','pack',CHK[k][1].split(',').length+1]},o:'eqambrf'}}
// 하나씩 직접: 단계마다 누르는 횟수(한 번에 재료 하나)
for(const[k,o]of Object.entries({tang:{e:4},tang_grape:{e:4},sushi:{e:2,q:4,f:4},mandu:{q:4},sundae:{e:3},bibimbap:{p:4,f:3},jeon:{p:3},pizza:{q:4,f:2},croissant:{e:3,p:3},hotdog:{e:2,p:2,f:2},fries:{e:3},tornado:{e:2},shrimp:{e:3},chicken:{e:3},donut:{e:3},steak:{p:4},pasta:{f:3},waffle:{f:3},cake:{f:3},bingsu:{f:3},cola:{e:3},strawlatte:{e:2,p:2},bubbletea:{e:2,p:2},softcone:{e:2}}))for(const q in o)MENU[k].S[q]=[MENU[k].S[q][0],MENU[k].S[q][1],o[q]];
// 지금 박자: v 는 0~1 로 올라갔다 내려오고 1 근처가 딱 맞는 때
export function beatOf(z,t){const c=PLAYS[z][1],n=Math.floor(t/c),f=t/c-n;return{f,n,v:.5-.5*Math.cos(f*Math.PI*2),ok:Math.abs(f-.5)<.17}}
// 가게: open 여는 값, pm 음식값 배수, menu 전부, st 처음 메뉴, cn 담는 것, tg 목표 배수, kind 그 가게만의 규칙
export const SHOPDEF={
  truck:{name:'푸드트럭',ic:'hotdog',open:50000,pm:1,tg:3.5,cn:'봉투',kind:'truck',menu:['hotdog','fries','tornado','shrimp'],st:['hotdog','fries'],d:'날마다 장소 고르기',sg:['푸드트럭','오늘은 어디로 갈까','따끈따끈']},
  snack:{name:'분식집',ic:'tbk',kind:'bar',open:600000,pm:1.25,tg:4.6,cn:'쟁반',menu:['tbk','gimari','sundae','sundae_s','liver','gimbap','gimbap_cheese','gimbap_tuna','gimbap_mayo','ramen','ramen_cheese','donkas','bearkas','mandu','dk_cola','dk_cider'],st:['tbk','gimbap','ramen'],dk:['dk_cola','dk_cider'],d:'떡튀순과 학교 끝난 아이들',sg:['학교 앞 분식','떡튀순 됩니다','김밥 라면 돈까스']},
  tang:{name:'탕후루',ic:'tang',open:1100000,pm:1.25,tg:4.3,cn:'봉투',menu:['tang','tang_grape','softcone','bingsu'],st:['tang','tang_grape'],d:'시럽 묻혀 굳히기',sg:['탕후루','바삭 달콤','새콤 과일']},
  cafe:{name:'카페',ic:'cafe',kind:'bar',open:2000000,pm:1.5,tg:4,cn:'쟁반',menu:['americano','cafe','strawlatte','bubbletea','waffle','croissant','donut'],st:['americano','waffle'],d:'음료와 디저트',sg:['골목 카페','오늘도 한 잔','갓 구운 와플']},
  burger:{name:'패스트푸드',ic:'burger',kind:'fast',gap:.74,call:{at:7,gap:[11,18],max:3,list:4},open:2500000,pm:1.8,tg:6,cn:'쟁반',menu:['burger','fries','cheesest','chicken','cola'],st:['burger','cola'],d:'키오스크와 넓은 홀',sg:['정도버거','주문은 키오스크','바로 튀긴 감자']},
  chick:{name:'치킨집',ic:'ck_half',kind:'bar',gap:.95,call:{at:4,gap:[8,14],max:3,list:5},open:4000000,pm:1.9,tg:6.5,cn:'봉투',menu:['ck_fri','ck_yang','ck_soy','ck_half','dk_cola','dk_cider','beer','fries'],st:['ck_fri','ck_yang'],dk:['dk_cola','dk_cider'],d:'두 번 튀겨 배달 많은 가게',sg:['정도통닭','두 번 튀긴 통닭','배달됩니다']},
  pub:{name:'술집',ic:'karaage',kind:'table',open:4500000,pm:1.9,tg:7.5,cn:'쟁반',menu:['samg','cheolu','chicken','karaage','gopch','pinesh','cheesest','tomsl','ramenjp','beer',...Object.keys(ALCO),'dk_cola'],st:['samg','karaage'],dk:[...Object.keys(ALCO),'dk_cola'],d:'안주와 술, 회식과 골든벨',sg:['달밤 포차','오늘도 한잔','안주 맛집']},
  pizza:{name:'피자',ic:'pizza',kind:'oven',open:5000000,pm:2.1,tg:6.5,cn:'쟁반',menu:['pizza','pasta','chicken','cola'],st:['pizza','cola'],d:'화덕에 굽기',sg:['화덕 피자','치즈가 쭉','도우부터 직접']},
  rest:{name:'레스토랑',ic:'steak',open:8000000,pm:2.6,tg:10,cn:'쟁반',kind:'table',menu:['steak','pasta','omurice','cake','cafe'],st:['steak','pasta'],d:'테이블 손님 모시기',sg:['레스토랑','셰프의 요리','어서 오세요']},
  buffet:{name:'뷔페',ic:'sushi',open:10000000,pm:1.1,tg:13,cn:'쟁반',kind:'buffet',menu:['sushi','bibimbap','jeon','mandu','steak','pasta','karaage','shrimp','cheolu','gopch','pinesh','cake'],st:['sushi','bibimbap','mandu'],d:'한 사람 상차림 5,000원, 음식 칸 채우기',sg:['한마당 뷔페','마음껏 드세요','갓 만든 음식']},
  motel:{name:'모텔',ic:'room',open:20000000,pm:2,tg:12,cn:'바구니',kind:'room',rooms:3,menu:['room','towel','ramen','cola'],st:['room','cola'],d:'이불 빨고 방 꾸며 열쇠 주기',sg:['골목 모텔','푹 쉬다 가세요','따뜻한 방']},
  hotel:{name:'호텔',ic:'suite',open:43000000,pm:3,tg:20,cn:'바구니',kind:'room',rooms:3,menu:['suite','towel','steak','cake','cafe'],st:['suite','cafe'],d:'이불 빨래, 스위트룸, 룸서비스',sg:['그랜드 호텔','별 다섯 개','룸서비스']},
};
// 푸드트럭 장소: 그곳 손님이 좋아하는 음식은 더 자주 나오고 더 비싸게 팔림
export const LOCS=[
  {n:'학교 앞',ic:'tornado',love:'tornado',gap:.92,d:'회오리감자를 좋아함'},
  {n:'회사 앞',ic:'hotdog',love:'hotdog',gap:1,d:'핫도그를 좋아함'},
  {n:'강변 공원',ic:'shrimp',love:'shrimp',gap:1,d:'새우튀김을 좋아함'},
  {n:'축제 마당',ic:'fries',love:'fries',gap:.75,fest:1,d:'감자튀김, 손님이 많음'}];
export const LOVE=1.3;
// 가게마다 다른 뼈대. sp 손님 자리[x,y,손님이 서는 쪽 dx,dy], wall(x,y) 테두리: c 조리대 w 벽, st 기구 놓을 자리(앞에서부터), bag·bin·pc 자리, bed 방 자리, solid 못 들어가는 칸, mid 가운데 조리대
export function planOf(sh,W,H,n){const R=(a,b,st=1)=>{const l=[];for(let i=a;i<=b;i+=st)l.push(i);return l},c=W>>1,mid=l=>l.sort((a,b)=>Math.abs(a[0]-c)-Math.abs(b[0]-c)),bot=mid(R(1,W-2).map(x=>[x,H-1]));
  if(sh==='cafe'){const top=[[3,0],[W-4,0],...(n>5?[[c,0]]:[])],k=Math.ceil((n-top.length)/2),sp=top.map(q=>[...q,0,-1]);for(let i=0;i<k;i++)for(const x of[0,W-1])if(sp.length<n)sp.push([x,2+i*2,x?1:-1,0]);return{sp,wall:()=>'c',st:bot,bag:[[1,0],[W-2,0]],bin:[0,H-2],pc:[W-1,H-2],mid:[[c-1,3],[c+1,3]]}}
  if(sh==='chick'||sh==='snack'){const sp=[];for(let i=0;i<n;i++)sp.push([c+(i%2?1:-1)*2*((i+1)>>1),0,0,-1]);sp.sort((a,b)=>a[0]-b[0]);return{sp,wall:()=>'c',st:bot,bag:[[0,1],[W-1,1]],bin:[0,H-2],pc:[W-1,3],mid:[[c,4]]}}
  if(sh==='pizza'){const k=Math.min(3,Math.ceil(n/2)),sp=[];for(let i=0;i<k;i++)sp.push([0,2+i*2,-1,0]);for(let i=0;sp.length<n;i++)sp.push([3+i*2,0,0,-1]);return{sp,wall:x=>x===W-1?'w':'c',st:bot,bag:[[0,1],[1,0]],bin:[W-1,H-2],pc:[W-1,4],solid:[[W-3,1],[W-2,1],[W-3,2],[W-2,2]],mid:[[4,4]]}}
  if(sh==='buffet')return{sp:null,wall:(x,y)=>y===0||y===H-1?'c':'w',st:bot,bag:[[0,2],[W-1,2]],bin:[0,4],pc:[W-1,4],mid:[]};
  if(sh==='rest'||sh==='pub')return{sp:null,wall:(x,y)=>y===H-1?'c':'w',st:bot,bag:[[1,H-1],[W-2,H-1]],bin:[0,H-2],pc:[W-1,H-2],mid:[]};
  if(sh==='hotel'){const sp=[],x0=c-(n-1);for(let i=0;i<n;i++)sp.push([x0+i*2,0,0,-1]);const bed=R(1,W-2,2).map(x=>[x,H-1]);return{sp,wall:(x,y)=>y===H-1?'w':y===0&&(x<x0-1||x>x0+2*n-1)?'w':'c',st:[...R(2,H-3).map(y=>[W-1,y]),...R(6,H-3).map(y=>[0,y])],bed,bag:[[0,1],[W-1,1]],bin:[0,H-2],pc:[0,2],lau:[[0,3],[0,4],[0,5]],mid:[]}}
  if(sh==='motel'){const ys=R(1,H-3,2).slice(0,n),sp=ys.map(y=>[0,y,-1,0]),bed=R(2,W-2,2).map(x=>[x,H-1]);return{sp,wall:(x,y)=>y===H-1||x===W-1?'w':'c',st:R(3,W-3).map(x=>[x,0]),bed,bag:[[1,0],[W-2,0]],bin:[0,H-2],pc:[W-1,2],lau:[[W-1,3],[W-1,4],[W-1,5]],mid:[]}}
  if(sh==='truck')return{sp:null,wall:(x,y)=>y===0||y===H-1?'c':'w',st:bot,bag:[[0,1],[W-1,1]],bin:[0,3],pc:[W-1,3],mid:[]};
  if(sh==='tang')return{sp:null,wall:(x,y)=>'c',st:bot,bag:[[0,1],[W-1,1]],bin:[0,H-2],pc:[W-1,3],mid:[[c,4]]};
  return null}
// 세탁실: 카트에 싣는 이불 수, 세탁·건조 시간(초), 처음 싣고 시작하는 새 이불
export const LAU={cap:4,wash:7,dry:6,start:3};
export const PLV=2; // 뼈대가 바뀌면 올림: 옛 저장은 기구를 새 자리에 다시 놓음
// 레스토랑 테이블 자리(가게 넓이별)
export const TABLES=[[[2,2],[5,2],[8,2],[3,4],[7,4]],[[2,2],[6,2],[10,2],[4,4],[8,4],[6,6]],[[2,2],[5,2],[9,2],[12,2],[3,4],[7,4],[11,4],[7,7]],[[2,2],[5,2],[8,2],[11,2],[14,2],[4,5],[8,5],[12,5],[6,8],[10,8]]];
for(const k in RE_.NAME)[MENU[k].n,MENU[k].s]=RE_.NAME[k];
export const price=(shop,x)=>(RE_.REAL[shop]||{})[x]||Math.round((MENU[x]?MENU[x].p:0)*(SHOPDEF[shop]?.pm||1)/100)*100;

// 재밌는 일(못 해도 손해 없음): at 처음 나오는 초, gap 사이 초, life 스스로 사라지는 초, pay 상금(음식값 배수는 가게 pm)
export const FUN={at:34,gap:[30,50],spill:{life:40,tap:3,pay:600},cat:{life:16,pay:1500,spd:2.7},fuse:{life:40,tap:3,pay:1200},coin:{life:30,pay:500},sp:.2,buzz:24,granny:1500};
// 배달 콜: at 첫 콜, gap 사이 초, ttl 콜이 기다리는 초, ride 기사가 오는 초, pay 값 배수, max 한 번에 맡는 수
export const CALL={at:12,gap:[20,32],ttl:32,ride:9,pay:1.35,max:2};
export const MEMO=['소스 많이 주세요','벨 누르지 마세요. 아기가 자요','문 앞에 놔 주세요','젓가락 두 개요','빨리 오면 별 다섯 개','강아지가 짖어도 안 물어요','경비실에 맡겨 주세요','뜨겁게 부탁해요','오늘 생일이에요','리뷰 쓸게요'];
// 치킨집 요청. 맨 앞은 치킨무 빼기(맞추면 팁, 못 맞춰도 그대로 받음)
export const MEMO2=['치킨무 빼 주세요','부스러기도 넣어 주세요','바삭하게 튀겨 주세요','닭다리 맨 위에요','야구 보면서 먹을 거예요','맥주는 있어요. 콜라만 주세요'];
export const NOMU={p:.34,tip:1800};
export const TBN=['붙박이 소파석','동그란 테이블','나무 테이블','바 자리','푹신한 소파','가족 식탁','아기 의자','파라솔'];
export const TB0={snack:0,pub:2,burger:0,chick:1,pizza:1,cafe:2,rest:5,buffet:0,motel:4,hotel:4};

// 하나씩 올릴 때 지금 올리는 재료 이름(단추에 그대로 나옴)
const NTH={ramen_cheese:{f:'달걀 넣기,치즈 올리기'},bibimbap:{p:'당근 도마에 놓기,당근 채썰기,시금치 올리기,고기 올리기'},jeon:{p:'파 도마에 놓기,파 썰어 올리기,새우 올리기'},fries:{e:'감자 썰기,감자 썰기,감자 썰기'},pizza:{q:'치즈 뿌리기,페퍼로니 올리기,피망 도마에 놓기,피망 썰어 올리기',f:'삽으로 꺼내기,바퀴칼로 자르기'},...Object.fromEntries(Object.entries(CHK).map(([k,v])=>[k,{e:'닭 넣고 반죽,튀김가루 묻히기,탁탁 털기',q:'기름에 퐁당,기름에 퐁당,기름에 퐁당',r:(MENU[k].S.r?MENU[k].S.r[0]:'')+',골고루 버무리기',f:'박스에 담기,'+v[1]}])),steak:{p:'고기 올리기,소금 뿌리기,아스파라 올리기,토마토 올리기',f:'버터 올리기,로즈마리 올리기'},burger:{q:'빵 갈라 놓기,양상추 올리기,토마토 도마에 놓기,토마토 썰어 올리기,양파 도마에 놓기,양파 썰어 올리기,패티 올리기,치즈 올리기,소스 뿌리기'},sushi:{e:'연어 놓기,참치 놓기',f:'연어 얹기,참치 얹기,새우 얹기,계란 얹기'},waffle:{f:'크림 올리기,딸기 올리기,딸기 올리기'},bingsu:{f:'팥 올리기,딸기 올리기,떡 올리기'},hotdog:{f:'케첩 뿌리기,머스터드 뿌리기'},tang_grape:{e:'포도 꽂기,청포도 꽂기,포도 꽂기,청포도 꽂기'},tang:{e:'딸기 꽂기,딸기 꽂기,딸기 꽂기,딸기 꽂기'}};
export const nthLike=(k,b,g)=>{NTH[k]={...(NTH[b]||{}),g}};export const nth=(t,st,n)=>NTH[t]?.[st]?.split(',')[n||0];

export const callOf=s=>({...CALL,list:3,...((SHOPDEF[s.shop]||{}).call||{})}); // 가게마다 배달 콜 빠르기

// ── 재료 들기: 붕어빵처럼 재료통에서 들고 와서 넣음. 통은 닳지 않고, 둘이 같은 것을 들어도 됨
export const IG={meat:'고기',fish:'해물',pota:'감자',bread:'빵',veg:'채소',sauce:'소스',salt:'소금',fruit:'과일',syrup:'시럽',cone:'콘',top:'토핑',bean:'원두',milk:'우유',ice:'얼음',dough:'반죽',sweet:'크림과 과일',powder:'튀김가루',cold:'냉장고',yang:'양념',herb:'버터와 허브',noodle:'면',egg:'달걀',rice:'밥',gim:'김',mandu:'만두 재료'};
// 가게마다 부르는 이름이 다른 것
const IGN={snack:{dough:'떡',egg:'달걀',salt:'라면 스프',noodle:'면과 당면'},pub:{meat:'고기',noodle:'우동면',fruit:'파인애플'},truck:{meat:'소시지',fish:'새우'},chick:{meat:'닭'},burger:{sauce:'치즈와 소스'},cafe:{sweet:'과일과 크림'},buffet:{sweet:'케이크 재료',egg:'달걀',noodle:'면',fruit:'파인애플'},hotel:{sweet:'케이크 재료'}};
export const igName=(shop,g)=>(IGN[shop]&&IGN[shop][g])||IG[g];
const x=(g,n)=>Array(n).fill(g);
// 음식 단계마다 누를 때 들고 있어야 하는 것('' 는 맨손 일)
export const NEED={
  hotdog:{e:x('bread',2),p:x('meat',2),f:x('sauce',2)},fries:{e:x('pota',3),f:['salt']},tornado:{e:x('pota',2),f:['salt']},shrimp:{e:x('fish',3)},
  tang:{e:x('fruit',4),p:['syrup']},tang_grape:{e:x('fruit',4),p:['syrup']},softcone:{e:x('cone',2)},bingsu:{f:x('top',3)},
  americano:{e:['bean'],f:['ice']},cafe:{e:['bean'],m:x('milk',3)},strawlatte:{e:x('sweet',2),p:x('ice',2),m:x('milk',3)},bubbletea:{e:x('sweet',2),p:x('ice',2),m:x('milk',3)},waffle:{e:['dough'],f:x('sweet',3)},croissant:{e:x('dough',3)},donut:{e:x('dough',3),f:['sweet']},
  burger:{e:x('meat',2),q:['bread','veg','veg','','veg','','','sauce','sauce']},chicken:{e:x('meat',3),f:['sauce']},
  ck_fri:{e:['meat','powder',''],f:['','cold','cold']},ck_yang:{e:['meat','powder',''],r:['yang',''],f:['','cold']},ck_soy:{e:['meat','powder',''],r:['yang',''],f:['','cold']},ck_half:{e:['meat','powder',''],r:['yang',''],f:['','cold','cold']},
  pizza:{e:['dough'],p:['sauce'],q:['top','top','top','']},pasta:{e:['noodle'],p:['sauce'],f:x('meat',3)},
  steak:{p:['meat','salt','veg','veg'],f:x('herb',2)},omurice:{e:['rice'],p:['egg'],f:['sauce']},cake:{e:['sweet'],p:['sweet'],q:['sweet'],f:x('sweet',3)},
  sushi:{e:x('fish',2),q:x('rice',4),f:['','','fish','fish']},mandu:{e:['mandu'],p:['mandu']},jeon:{e:['dough'],p:['veg','','fish']},bibimbap:{e:['rice'],p:['veg','','veg','meat'],q:['sauce'],f:x('egg',3)},sundae:{e:x('meat',3)},liver:{e:x('meat',2)},sundae_s:{e:x('meat',3)},donkas:{e:x('meat',2)},bearkas:{e:x('meat',3)},ramen:{p:['noodle'],q:['salt'],f:['egg']},ramen_cheese:{p:['noodle'],q:['salt'],f:['egg','']},samg:{e:x('meat',4)},cheolu:{e:['noodle'],p:['veg']},karaage:{e:x('meat',3)},gopch:{p:x('meat',2),q:x('veg',2)},pinesh:{e:x('fruit',2)},tomsl:{e:['veg']},ramenjp:{p:['noodle'],f:['meat','','']},tbk:{p:x('dough',3),f:['veg','veg']},gimari:{e:['gim','noodle','']}};
for(const k of['gimbap','gimbap_cheese','gimbap_tuna','gimbap_mayo'])NEED[k]={e:['gim'],p:['rice'],q:GIM[k].map(()=>'')};

Object.assign(NTH,{beer:{e:'잔 기울여 대기,잔 하나 더 대기',p:'손잡이 당기기,조금 더 따르기,끝까지 따르기',f:'손잡이 뒤로 밀기,거품 채우기'}});
NEED.beer={};
