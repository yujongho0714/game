window.__big=(S,s,o={})=>{s.money=9e6;s.phase='prep';while((s.lv||0)<3)S.expand(s);if(!s.menu.includes('fish:custard'))s.menu.push('fish:custard');
const set=(k,t,o={})=>s.tiles[k]={t,i:null,p:0,n:0,...(t==='mold'?{st:'empty',fx:1}:{}),...(S.HOT[t]?{c:[]}:{}),...o};
for(const k in s.tiles)if(['mold'].includes(s.tiles[k].t)||(s.tiles[k].t==='counter'&&!/^0,|,0$/.test(k)&&!s.tiles[k].fix))delete s.tiles[k];
for(const X of[2,8]){const A=(x,y,t,q)=>set((X+x)+','+y,t,q);A(1,3,'pourer');A(3,3,'pourer');A(0,4,'filler',{d:o.f0||0});A(1,4,'mold');A(2,4,'picker');A(3,4,'mold');A(4,4,'filler',{d:o.f1||0});A(2,5,'belt',{d:2});A(2,6,'warmer');A(3,6,'packer')}
set('4,7','freezer',{c:['bean','custard','bean','custard']});set('10,7','freezer',{c:['bean','bean']});
set('7,2','robo');set('6,6','robo');set('12,6','robo');s.day=7;s.cards={custard:1,...(o.cards||{})}};
