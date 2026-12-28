# 야식골목 (붕어빵 포장마차, 부부 2인 협동) — 2026-12-28 v1
- 주소: https://yujongho0714.github.io/game/yasik/ · 초대 링크는 뒤에 ?r=가게번호
- 원본: dev/src (sim.js 규칙·밸런스 BAL, models.js 3D 모형·캐릭터, world.js 화면, net.js 접속, main.js 메뉴·조작). 묶기: dev/tools/build.sh (esbuild, three, firebase 필요)
- 서버: Firebase taekwondo-wordgame 의 yasik/shops/<4자리> 만 씀. 다른 칸은 건드리지 않음
- 순서: 반죽 붓기 → 속 → 반죽 덮기 → 굽기 → 뒤집기 → 굽기 → 봉투 → 손님

## 정한 것 (종호 님)
- 플레이트업 + 오버쿡 느낌, 각자 폰으로 같은 가게. 2~3등신 캐릭터 꾸미기
- 가게 순서: 붕어빵 → 탕후루 → 카페 → 햄버거 → 피자. 붕어빵 돈으로 다음 가게. 연 가게는 언제든 다시 플레이
- 반죽 소리는 질퍽한("뿌직") 소리 금지, 깨끗하게 따르는 소리
- 플레이트업 게임 파일의 그림은 쓰지 않음

## 다음
- 탕후루 가게: 과일 꽂기 → 물기 닦기 → 시럽(저으면 하얗게 굳음, 온도 맞추기) → 담갔다 빼기 → 굳히기
- 햄버거 규칙은 sim.js 에 이미 있음(화면·모형은 아직)

## 에셋 출처
- KayKit Restaurant Bits, City Builder Bits (CC0, Kay Lousberg) · Jua 글꼴 (OFL) · 효과음: npm game-sound-effects · @fastmotion/sfx (CC0 녹음), el_* 종호 님 제작 · 배경음악 attack 저장소 것
