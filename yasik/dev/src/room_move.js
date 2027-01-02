// 홀과 가게 앞 물건 옮기기·치우기(방1). 가게 칸 밖에 있는 테이블, 화분, 소파, 주문 기계, 가로등…
// 저장에는 바뀐 것만: s.hp = {이름:[칸x,칸y,방향]} 또는 0(치움). 이름은 만든 순서라 가게를 넓혀도 같은 물건
import {W,H} from './sim.js';
const PI=Math.PI;
export const HN={table:'테이블',pot:'화분',rug:'깔개',sofa:'소파',tea:'찻상',cart:'짐수레',cooler:'음료 냉장고',boxes:'상자 더미',water:'물통',kiosk:'주문 기계',stool:'의자',bench:'긴 의자',streetlight:'가로등',car_taxi:'택시',car_hatchback:'자동차',trash_A:'쓰레기봉투',trash_B:'쓰레기봉투',dumpster:'큰 쓰레기통',firehydrant:'소화전',box_A:'상자',box_B:'상자',bush:'덤불',crate:'나무 상자',crate_onions:'양파 상자',crate_potatoes:'감자 상자'};
export class Hall{constructor(w){this.w=w;this.L=[];this.n={};this.k='';this.seat0=null}
  // 만든 자리 그대로 등록. c0: 이 테이블에 딸린 의자가 seats 몇 번째부터인지
  add(t,o,c0){const n=this.n[t]=(this.n[t]||0)+1,q={i:t+n,t,o,x:o.position.x,z:o.position.z,r:o.rotation.y,y:o.position.y};if(c0!=null)q.s=this.w.seats.slice(c0);this.L.push(q)}
  // 물건을 놓을 수 있는 칸(가게 안쪽은 빼고)
  box(){const g=this.w.mg||[0,0,0],sp=this.w.shop||'bung';if(sp==='burger')return[0,0,W-1,H+3];if(this.w.room)return[-Math.floor(g[1]+.1),-Math.max(1,Math.floor(g[0]+.1)),W-1+Math.floor(g[2]+.1),H-1];return[-3,-3,W+2,H+1]}
  out(x,y){const b=this.box();return x>=b[0]&&y>=b[1]&&x<=b[2]&&y<=b[3]&&!(x>=0&&y>=0&&x<W&&y<H)}
  any(){const b=this.box();return this.L.some(q=>this.out(Math.floor(q.x+W/2),Math.floor(q.z+H/2)))&&b}
  at(hp,x,y){let b=null,d=.95;for(const q of this.L){const p=this.pos(q,hp);if(!p)continue;const e=Math.hypot(p[0]+W/2-x-.5,p[1]+H/2-y-.5)+(q.t==='rug'?.3:0);if(e<d){d=e;b=q}}return b}
  def(q){return[q.x+W/2-.5,q.z+H/2-.5]}
  pos(q,hp){const v=hp&&hp[q.i];if(v===0)return null;if(!v)return[q.x,q.z,0];const[x,y,r]=v;if(x>-.6&&y>-.6&&x<W-.4&&y<H-.4)return[q.x,q.z,r||0];return[x+.5-W/2,y+.5-H/2,r||0]}
  // 저장된 자리로 맞추고, 집게가 든 것은 집게를 따라감. 의자는 테이블을 따라감
  sync(s,cr,dt){const held={};for(const c of cr||[])if(c&&c.h)held[c.h]=c;const hp=s.hp||{},k=JSON.stringify(hp)+this.L.length+W+H,ch=k!==this.k;this.k=k;
    for(const q of this.L){const h=held[q.i];if(h){q.o.visible=true;q.o.position.set(h.x+.5-W/2,q.y+.38,h.y+.5-H/2);q.hd=1;continue}if(!ch&&!q.hd)continue;q.hd=0;const p=this.pos(q,hp);q.o.userData.gone=!p;q.o.visible=!!p&&!(s.dz&&s.dz.np&&(q.t==='pot'));if(!p)continue;q.o.position.set(p[0],q.y,p[1]);q.o.rotation.y=q.r-p[2]*PI/2}
    if(ch&&this.L.some(q=>q.s)){const S=this.w.seats;S.length=0;for(const q of this.L){if(!q.s)continue;const p=this.pos(q,hp);if(!p)continue;const a=-p[2]*PI/2,c=Math.cos(a),n=Math.sin(a),R=(x,z)=>{const u=x-q.x,v=z-q.z;return[p[0]+u*c+v*n,p[1]-u*n+v*c]},sd=p[0]<-W/2?'w':p[0]>W/2?'e':'n';for(const e of q.s)S.push([...R(e[0],e[1]),e[2]+a,...R(e[3],e[4]),sd])}}}}
