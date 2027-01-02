// 요리대결에서 이긴 대표 음식에 붙는 별: 이름 앞에 꾸미는 말이 붙고 더 비싸게 팔림. 숫자와 말은 이 표에만
// 따로 저장하는 것은 없고 요리대결 기록 s.bt 의 이긴 횟수(w)와 잘한 것(k: 0 맛 1 모양 2 정성)에서 셈
export const STAR={need:[2,5,10],       // 모두 몇 번 이기면 별 1, 2, 3개
  up:[1,1.15,1.3,1.5],                  // 별마다 값
  word:['감칠맛 나는','먹음직스러운','정성 가득한'],grade:['','','소문난 ','전설의 ']};
// 가게마다 대표 음식
export const SIG={bung:'fish',truck:'hotdog',snack:'gimbap',tang:'tang',cafe:'waffle',burger:'burger',chick:'ck_yang',pub:'samg',pizza:'pizza',rest:'steak',buffet:'bibimbap',motel:'ramen',hotel:'cake'};
export const isSig=(s,x)=>{const d=SIG[s.shop]||'fish';return d==='fish'?/^fish(:|$)/.test(x):x===d};
export const wins=s=>(((s&&s.bt)||{}).w||[]).reduce((a,b)=>a+(+b||0),0);
export const starN=s=>{const w=wins(s);return STAR.need.filter(n=>w>=n).length};
export const starOf=(s,x)=>isSig(s,x)?starN(s):0;
export const leftTo=s=>{const n=starN(s);return n<3?STAR.need[n]-wins(s):0};
export const upPrice=(s,x,v,n=starOf(s,x))=>n?Math.round(v*STAR.up[n]/100)*100:v;
export const adj=s=>{const n=starN(s);return n?STAR.grade[n]+(STAR.word[((s.bt||{}).k)|0]||STAR.word[0])+' ':''};
export const nameOf=(s,x,n)=>starOf(s,x)?adj(s)+n:n;
