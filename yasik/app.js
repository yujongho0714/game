var Ax=Object.defineProperty;var fg=(n,e)=>{for(var t in e)Ax(n,t,{get:e[t],enumerable:!0})};var hd={};fg(hd,{BAL:()=>st,CARDS:()=>Zn,GOODS:()=>Il,H:()=>Dt,PREP:()=>Cl,SHOPS:()=>Al,SLOTS:()=>Qi,W:()=>Qt,addPlayer:()=>pr,addStation:()=>Ol,aim:()=>Qu,baseTiles:()=>gg,buy:()=>rd,dayCfg:()=>Nl,drop:()=>Pi,dropSpot:()=>xg,emit:()=>gt,floorNear:()=>Ll,freeTile:()=>nd,grab:()=>td,guide:()=>cd,hint:()=>fr,layoutBad:()=>id,mod:()=>Kn,move:()=>ju,newGame:()=>Pl,nextDay:()=>ad,pickCard:()=>od,plateAdd:()=>Es,removePlayer:()=>Dl,saveOf:()=>Zu,setReady:()=>sd,solid:()=>Jn,spd:()=>_g,step:()=>ld,target:()=>mr});var st={speed:4.3,radius:.23,dayLen:125,rush:[.45,.8],lives:3,mold:{a:5.5,b:5.5,burn:28},grill:{cook:7,burn:26},oden:{refill:7,max:4},next:15e4,chop:1.5,wash:1.6,scrape:1,jug:4,plates:4,bagMax:4,days:[[15,80,2],[14.5,80,2],[14,78,2],[13.5,78,3],[13,75,3],[12.4,72,3],[11.8,70,3]],solo:{gap:1.55,pat:1.25},price:{"fish:bean":700,"fish:custard":900,oden:1e3,bun:800,patty:1800,lettuce_c:500,tomato_c:600,cheese_c:700},tip:.35,combo:.05,comboMax:8,teamBonus:.2,loveServe:20,loveTime:9,target:[7e3,9e3,11e3,14e3,17e3,2e4,23e3],growth:1.12},Qt=7,Dt=6,Qi=[1,3,5],Al={bung:{name:"\uBD95\uC5B4\uBE75 \uD3EC\uC7A5\uB9C8\uCC28",menu:["fish:bean"],map:{"0,1":"batter","0,2":"bean","0,3":"counter","0,4":"bag","2,3":"mold","3,3":"mold","4,3":"counter","6,1":"counter","6,2":"counter","6,3":"counter","6,4":"bin"}},burger:{name:"\uD584\uBC84\uAC70 \uAC00\uAC8C",menu:["bun","patty","lettuce_c"],map:{"0,1":"bun","0,2":"pattyraw","0,3":"lettuce","0,4":"bin","2,3":"counter","3,3":"counter","4,3":"counter","6,1":"plates","6,2":"grill","6,3":"grill","6,4":"sink","2,5":"board","4,5":"counter"}}},Zn={custard:{shop:"bung",t:"\uC288\uD06C\uB9BC \uBD95\uC5B4\uBE75",d:"\uC0C8 \uBA54\uB274 \xB7 \uB2E8\uAC00 \uC0C1\uC2B9",g:"fish:custard",st:"custard",menu:"fish:custard"},oden:{shop:"bung",t:"\uC5B4\uBB35 \uAF2C\uCE58",d:"\uC0C8 \uBA54\uB274 \xB7 \uB0C4\uBE44\uAC00 \uC54C\uC544\uC11C \uB053\uC74C",g:"oden",st:"oden",menu:"oden"},cheese:{shop:"burger",t:"\uCE58\uC988 \uCD94\uAC00",d:"\uC0C8 \uC7AC\uB8CC \xB7 \uB2E8\uAC00 \uC0C1\uC2B9",g:"cheese_c",st:"cheese",menu:"cheese_c"},tomato:{shop:"burger",t:"\uD1A0\uB9C8\uD1A0 \uCD94\uAC00",d:"\uC0C8 \uC7AC\uB8CC \xB7 \uB2E8\uAC00 \uC0C1\uC2B9",g:"tomato_c",st:"tomato",menu:"tomato_c"},fire:{t:"\uC13C \uBD88",d:"\uAD7D\uAE30 20% \uBE68\uB77C\uC9D0",g:"fire",max:2},thick:{t:"\uB450\uAEBC\uC6B4 \uBD88\uD310",d:"\uD0C0\uAE30\uAE4C\uC9C0 12\uCD08 \uB354",g:"pan",max:2},regular:{t:"\uB2E8\uACE8 \uC190\uB2D8",d:"\uCC38\uC744\uC131 15% \uC99D\uAC00",g:"heart",max:2},rumor:{t:"\uB9DB\uC9D1 \uC18C\uBB38",d:"\uC190\uB2D8 15% \uC99D\uAC00 \xB7 \uB2E8\uAC00 20% \uC99D\uAC00",g:"coin",max:3},shoes:{t:"\uD3B8\uD55C \uC6B4\uB3D9\uD654",d:"\uC774\uB3D9 \uC18D\uB3C4 10% \uC99D\uAC00",g:"shoe",max:2},hands:{t:"\uBE60\uB978 \uC190",d:"\uC370\uAE30\xB7\uC124\uAC70\uC9C0 50% \uBE68\uB77C\uC9D0",g:"knife",max:1,shop:"burger"},jar:{t:"\uD301 \uD56D\uC544\uB9AC",d:"\uD301 40% \uC99D\uAC00",g:"jar",max:2}},Il={bung:[["mold",15e3],["counter",3e3]],burger:[["grill",9e3],["board",6e3],["counter",2500]]},Cl={lettuce:"lettuce_c",tomato:"tomato_c"},mg=["bun","patty","lettuce_c","tomato_c","cheese_c"],Rl={batter:"batter",bean:"bean",custard:"custard",bag:"bag",bun:"bun",pattyraw:"pattyraw",lettuce:"lettuce",tomato:"tomato",cheese:"cheese_c"},rn=(n,e)=>n+","+e;function gg(n){let e={};for(let t=0;t<Qt;t++)e[rn(t,0)]={t:"counter",fix:1},e[rn(t,Dt-1)]={t:"counter"};for(let t=1;t<Dt-1;t++)e[rn(0,t)]={t:"counter"},e[rn(Qt-1,t)]={t:"counter"};Qi.forEach((t,i)=>e[rn(t,0)]={t:"serve",slot:i,fix:1});for(let t in Al[n].map)e[t]={t:Al[n].map[t]};return e}function Pl(n,e){let t={shop:n,phase:"prep",day:1,money:0,cards:{},menu:[...Al[n].menu],tiles:gg(n),players:{},cust:[],time:0,rev:0,served:0,lost:0,combo:0,bestCombo:0,team:0,love:0,loveT:0,spawnT:2,nid:1,ev:[],evn:0,pick:null,ready:{},best:0,seed:Math.random()*1e9|0};if(e)if(e=JSON.parse(JSON.stringify(e)),e.w!==Qt){delete e.tiles;let i=e.cards||{};Object.assign(t,e);for(let s in i)Zn[s]&&Zn[s].st&&Ol(t,Zn[s].st)}else Object.assign(t,e);return Oo(t),t}var Zu=n=>{let e={};for(let t in n.tiles){let i=n.tiles[t];e[t]={t:i.t},i.fix&&(e[t].fix=1),i.slot!=null&&(e[t].slot=i.slot)}return{w:Qt,shop:n.shop,day:n.day,money:n.money,cards:n.cards,menu:n.menu,tiles:e,best:n.best,pick:n.phase==="pick"?n.pick:null}};function Di(n){n.seed=n.seed+1831565813|0;let e=Math.imul(n.seed^n.seed>>>15,1|n.seed);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}function Oo(n){n.cust=[],n.floor=[],n.time=0,n.rev=0,n.tips=0,n.served=0,n.lost=0,n.combo=0,n.bestCombo=0,n.team=0,n.love=0,n.loveT=0,n.spawnT=2,n.ready={},n.dirtyQ=[],n.rush=0,n.stat={burnt:0,wrong:0,noplate:0};for(let e in n.tiles){let t=n.tiles[e];t.i=null,t.p=0,t.t==="mold"&&(t.st="empty",t.n=0,t.f=null),t.t==="plates"&&(t.n=st.plates),t.t==="sink"&&(t.n=0),t.t==="oden"&&(t.n=st.oden.max)}for(let e in n.players)n.players[e].hold=null,n.players[e].lift=null}function gt(n,e,t){n.ev.push({n:++n.evn,k:e,...t}),n.ev.length>24&&n.ev.shift()}function pr(n,e,t,i){n.players[e]={x:e==="h"?2.5:4.5,y:2.5,dx:0,dy:1,mv:0,hold:null,lift:null,act:0,busy:0,look:t,name:i}}function Dl(n,e){let t=n.players[e];t&&(t.hold&&t.hold.k==="plate"&&Ku(n),t.lift&&Ix(n,t.lift),delete n.players[e],delete n.ready[e])}function Ku(n){for(let e in n.tiles)if(n.tiles[e].t==="sink"){n.tiles[e].n++;return}}var Kn=(n,e)=>n.cards[e]||0,_g=n=>st.speed*(1+.1*Kn(n,"shoes"));function Nl(n){let e=Math.min(n.day,7)-1,t=Math.max(0,n.day-7),[i,s,r]=st.days[e];return i*=Math.pow(.96,t)*Math.pow(.87,Kn(n,"rumor")),s*=Math.pow(.98,t)*(1+.15*Kn(n,"regular")),n.shop==="burger"&&(i*=1.35,s*=1.3),Object.keys(n.players).length<2&&(i*=st.solo.gap,s*=st.solo.pat),{gap:Math.max(4.5,i),pat:Math.max(28,s),size:r}}function mr(n){let e=Math.min(n.day,7)-1,t=st.target[e]*Math.pow(st.growth,Math.max(0,n.day-7));return n.shop==="burger"&&(t*=2.3),Object.keys(n.players).length<2&&(t*=.6),Math.round(t/500)*500}function Jn(n,e,t){return e<0||t<0||e>=Qt||t>=Dt||!!n.tiles[rn(e,t)]}function ju(n,e,t,i,s){let r=Math.hypot(t,i);if(e.mv=r>.12?Math.min(1,r):0,!e.mv)return;let o=_g(n)*Math.min(1,r*1.15)*s,a=t/r,l=i/r;e.dx=a,e.dy=l;let c=st.radius,h=(f,m)=>Jn(n,Math.floor(f-c),Math.floor(m-c))||Jn(n,Math.floor(f+c),Math.floor(m-c))||Jn(n,Math.floor(f-c),Math.floor(m+c))||Jn(n,Math.floor(f+c),Math.floor(m+c)),u=e.x+a*o,d=e.y+l*o;if(!h(u,e.y))e.x=u;else if(Math.abs(a)>.7&&Math.abs(l)<.5){let f=Math.floor(e.y)+.5,m=Math.sign(f-e.y)*Math.min(o*.7,Math.abs(f-e.y));!h(e.x,e.y+m)&&!Jn(n,Math.floor(e.x+Math.sign(a)*.8),Math.floor(e.y))&&(e.y+=m)}if(!h(e.x,d))e.y=d;else if(Math.abs(l)>.7&&Math.abs(a)<.5){let f=Math.floor(e.x)+.5,m=Math.sign(f-e.x)*Math.min(o*.7,Math.abs(f-e.x));!h(e.x+m,e.y)&&!Jn(n,Math.floor(e.x),Math.floor(e.y+Math.sign(l)*.8))&&(e.x+=m)}}function Qu(n,e,t,i){let s=null,r=-9,o=Math.floor(e.x),a=Math.floor(e.y);for(let l=a-1;l<=a+1;l++)for(let c=o-1;c<=o+1;c++){if(c<0||l<0||c>=Qt||l>=Dt)continue;let h=rn(c,l),u=!!n.tiles[h];if((t?u:!u)||t&&c===o&&l===a)continue;let d=c+.5-e.x,f=l+.5-e.y,m=Math.hypot(d,f);if(m>(t?1.7:1.42))continue;let _=(d*e.dx+f*e.dy)/m;if(_<(t?.2:-.15))continue;let g=_*1.1-m+(!t&&i&&n.phase==="open"&&fr(n,i,h).g?.9:0);g>r&&(r=g,s=h)}return s}var jt=(n,e)=>(n.by=n.by||{},n.by[e]=1,n),ed=(n,e)=>{n.by={...n.by||{},...e.by||{}}};function yg(n,e){let t=n.players[e];for(let i in n.players){if(i===e)continue;let s=n.players[i],r=s.x-t.x,o=s.y-t.y,a=Math.hypot(r,o);if(a<1.15&&(r*t.dx+o*t.dy)/(a||1)>.55)return i}return null}function Es(n,e){return!mg.includes(e.k)||n.c.includes(e.k)?!1:(n.c.push(e.k),ed(n,e),!0)}function Tl(n,e,t){return n.c.length>=st.bagMax?!1:(n.c.push(e),t&&ed(n,t),!0)}var vg=(n,e)=>n.length===e.length&&[...n].sort().join()===[...e].sort().join();function xg(n,e,t=1.75){let i=null,s=9;for(let r in n.tiles){let o=n.tiles[r];if(o.t!=="counter"||o.i)continue;let[a,l]=r.split(",").map(Number),c=a+.5-e.x,h=l+.5-e.y,u=Math.hypot(c,h);if(u>t)continue;let d=u-.35*(c*e.dx+h*e.dy)/u;d<s&&(s=d,i=r)}return i}function Pi(n,e){let t=n.players[e],i=t&&t.hold;if(!i||n.phase!=="open")return;let s=xg(n,t);if(t.hold=null,s){n.tiles[s].i=i;let[r,o]=s.split(",").map(Number);return gt(n,"put",{x:r+.5,y:o+.5,id:e})}if(i.k==="batter"||i.k==="bean"||i.k==="custard")return gt(n,"put",{x:t.x,y:t.y,id:e});n.floor=n.floor||[],n.floor.push({x:+(t.x+t.dx*.35).toFixed(2),y:+(t.y+t.dy*.35).toFixed(2),i}),n.floor.length>12&&n.floor.shift().i.k==="plate"&&Ku(n),gt(n,"put",{x:t.x,y:t.y,id:e})}function Ll(n,e){let t=-1,i=.95;return(n.floor||[]).forEach((s,r)=>{let o=Math.hypot(s.x-e.x-e.dx*.25,s.y-e.y-e.dy*.25);o<i&&(i=o,t=r)}),t}function td(n,e,t){let i=n.players[e];if(!i)return;if(n.phase==="prep")return Rx(n,e,t);if(n.phase!=="open")return;let s=i.hold,r=yg(n,e);if(r&&s&&!n.players[r].hold&&!t){n.players[r].hold=jt(s,e),i.hold=null,gt(n,"give",{x:i.x,y:i.y,id:e});return}let o=s?-1:Ll(n,i);if(o>=0&&(!t||!n.tiles[t]||!fr(n,e,t).g))return i.hold=jt(n.floor.splice(o,1)[0].i,e),gt(n,"take",{x:i.x,y:i.y,id:e});if(s&&t&&n.tiles[t]&&!fr(n,e,t).g&&n.tiles[t].t!=="serve")return Pi(n,e);let a=n.tiles[t];if(!a&&s&&!(r&&!n.players[r].hold))return Pi(n,e);if(!a){r&&s&&!n.players[r].hold&&(n.players[r].hold=jt(s,e),i.hold=null,gt(n,"give",{x:i.x,y:i.y,id:e}));return}let[l,c]=t.split(",").map(Number),h=(f,m)=>gt(n,f,{x:l+.5,y:c+.5,id:e,...m}),u=f=>{i.hold=jt(f,e),h("take")},d=f=>h("bad",{m:f});if(a.i&&!s&&(a.t==="counter"||a.t==="board"))return i.hold=jt(a.i,e),a.i=null,a.p=0,h("take");if(Rl[a.t]){let f=Rl[a.t];if(f==="batter"||f==="bean"||f==="custard")return s?s.k===f?(i.hold=null,h("put")):Pi(n,e):u({k:f});if(f==="bag"){if(!s)return i.hold=jt({k:f,c:[]},e),h("bag");if(s.k==="bag"&&!s.c.length)return i.hold=null,h("put");if(s.k==="fish"){let m={k:"bag",c:["fish:"+s.f]};return ed(m,s),i.hold=jt(m,e),h("put")}return Pi(n,e)}return s?s.k===f?(i.hold=null,h("put")):s.k==="plate"&&Es(s,jt({k:f},e))?h("put"):Pi(n,e):u({k:f})}switch(a.t){case"counter":{if(!s)return;if(!a.i)return a.i=s,i.hold=null,h("put");let f=a.i;return s.k==="plate"&&Es(s,f)?(a.i=null,h("put")):f.k==="plate"&&Es(f,jt(s,e))?(i.hold=null,h("put")):s.k==="bag"&&f.k==="fish"&&Tl(s,"fish:"+f.f,f)?(a.i=null,h("put")):f.k==="bag"&&s.k==="fish"&&Tl(f,"fish:"+s.f,jt(s,e))?(i.hold=null,h("put")):s.k==="plate"&&f.k==="plate"&&!f.c.length&&s.c.length===0?d("\uC790\uB9AC\uAC00 \uCC38"):(a.i=s,i.hold=jt(f,e),h("take"))}case"board":return s?a.i?s.k==="plate"&&Es(s,jt(a.i,e))?(a.i=null,a.p=0,h("put")):d("\uB3C4\uB9C8\uAC00 \uCC38"):Cl[s.k]?(a.i=s,a.p=0,i.hold=null,h("put")):d("\uC370 \uC218 \uC5C6\uB294 \uC7AC\uB8CC"):void 0;case"bin":{if(!s)return;if(s.k==="plate"){if(!s.c.length)return d("\uBE48 \uC811\uC2DC");s.c=[]}else i.hold=null;return h("bin")}case"plates":{if(s){if(s.k==="plate"&&!s.c.length)return i.hold=null,a.n++,h("put");if(a.n>0&&mg.includes(s.k)){let f={k:"plate",c:[]};return Es(f,jt(s,e)),a.n--,i.hold=f,h("put")}return Pi(n,e)}return a.n<1?(n.stat.noplate++,d("\uC811\uC2DC \uC5C6\uC74C \xB7 \uC124\uAC70\uC9C0 \uD544\uC694")):(a.n--,u({k:"plate",c:[]}))}case"sink":return d(a.n?"\uC791\uC5C5 \uBC84\uD2BC\uC73C\uB85C \uC124\uAC70\uC9C0":"\uC124\uAC70\uC9C0\uD560 \uC811\uC2DC \uC5C6\uC74C");case"grill":{let f=a.i;return f?s?s.k==="plate"&&f.k==="patty"&&Es(s,jt(f,e))?(a.i=null,a.p=0,h("take")):d("\uBD88\uD310\uC774 \uCC38"):f.k==="pattyraw"?d("\uC544\uC9C1 \uC775\uB294 \uC911"):(i.hold=jt(f,e),a.i=null,a.p=0,h("take")):s?s.k!=="pattyraw"?d("\uD328\uD2F0\uB9CC \uAD6C\uC6B8 \uC218 \uC788\uC74C"):(a.i=jt(s,e),a.p=0,i.hold=null,h("sizzle")):void 0}case"oden":return a.n<1?d("\uB053\uB294 \uC911"):s?s.k==="bag"&&Tl(s,"oden",jt({},e))?(a.n--,h("broth")):d("\uBD09\uD22C\uC5D0 \uB2F4\uAE30"):(i.hold=jt({k:"bag",c:["oden"]},e),a.n--,h("broth"));case"mold":{if(a.st==="empty")return s?s.k!=="batter"?d("\uBC18\uC8FD \uBA3C\uC800"):(a.st="batter",a.by={[e]:1},h("pour")):d("\uBC18\uC8FD \uD544\uC694");if(a.st==="batter")return!s||s.k!=="bean"&&s.k!=="custard"?d("\uC18D \uC7AC\uB8CC \uD544\uC694"):(a.st="fill",a.f=s.k,a.p=0,a.by[e]=1,h("plop"));if(a.st==="fill")return!s||s.k!=="batter"?d("\uBC18\uC8FD\uC73C\uB85C \uB36E\uAE30"):(a.st="a",a.p=0,a.by[e]=1,h("cover"));if(a.st==="done"){let f={k:"fish",f:a.f,by:{...a.by,[e]:1}};if(!s)i.hold=f;else if(s.k==="bag"){if(!Tl(s,"fish:"+a.f,f))return d("\uBD09\uD22C\uAC00 \uAF49 \uCC38")}else return d("\uBD09\uD22C\uB098 \uBE48\uC190 \uD544\uC694");return--a.n<=0&&(a.st="empty",a.f=null,a.p=0),h("drop")}return a.st==="flip"?(a.st="b",a.p=0,a.by[e]=1,h("flip")):a.st==="burnt"?(a.st="empty",a.p=0,a.f=null,h("scraped")):d("\uAD7D\uB294 \uC911")}case"serve":{let f=n.cust.find(_=>_.slot===a.slot&&_.st==="wait");if(!s)return;if(!f)return d("\uC190\uB2D8 \uC5C6\uC74C");let m=s.k==="bag"||s.k==="plate"?s.c:s.k==="fish"?["fish:"+s.f]:[s.k];return vg(m,f.o)?Cx(n,e,f,s,h):(n.stat.wrong++,d("\uC8FC\uBB38\uACFC \uB2E4\uB984"))}}}function Cx(n,e,t,i,s){let r=n.players[e];r.hold=null;let o=t.p/t.pm,a=t.o.reduce((h,u)=>h+st.price[u],0)*(1+.2*Kn(n,"rumor"));n.combo++,n.bestCombo=Math.max(n.bestCombo,n.combo),a*=1+st.combo*Math.min(st.comboMax,n.combo-1);let l=Object.keys(n.players).length>1&&Object.keys(i.by||{}).filter(h=>n.players[h]).length>1,c=o>.35?a*st.tip*o*(1+.4*Kn(n,"jar")):0;l&&(c+=a*st.teamBonus,n.team++,n.loveT||(n.love=Math.min(100,n.love+st.loveServe))),a=Math.round(a/100)*100,c=Math.round(c/100)*100,n.rev+=a+c,n.tips+=c,n.served++,t.st="happy",t.t=0,i.k==="plate"&&n.dirtyQ.push(5),s("serve",{v:a+c,tip:c,team:l,combo:n.combo}),n.love>=100&&(n.love=0,n.loveT=st.loveTime,gt(n,"love",{}))}function Rx(n,e,t){let i=n.players[e];if(i.lift){if(!t||n.tiles[t]){t=null;let a=2.6;for(let l=1;l<Dt;l++)for(let c=0;c<Qt;c++){let h=Math.hypot(c+.5-i.x,l+.5-i.y);!n.tiles[rn(c,l)]&&h<a&&h>.6&&!Object.values(n.players).some(u=>u!==i&&Math.floor(u.x)===c&&Math.floor(u.y)===l)&&(a=h,t=rn(c,l))}}if(!t)return gt(n,"bad",{x:i.x,y:i.y,id:e,m:"\uBE48 \uCE78\uC5D0 \uB193\uAE30"});let[r,o]=t.split(",").map(Number);for(let a in n.players){let l=n.players[a];if(Math.floor(l.x)===r&&Math.floor(l.y)===o&&a!==e)return gt(n,"bad",{x:i.x,y:i.y,id:e,m:"\uC0C1\uB300\uAC00 \uC11C \uC788\uB294 \uCE78"})}for(let a in n.players){let l=n.players[a],c=st.radius+.01;if(l.x>r-c&&l.x<r+1+c&&l.y>o-c&&l.y<o+1+c){let h=[[r-c-l.x,0],[r+1+c-l.x,0],[0,o-c-l.y],[0,o+1+c-l.y]].filter(([u,d])=>!Jn(n,Math.floor(l.x+u),Math.floor(l.y+d))).sort((u,d)=>Math.hypot(...u)-Math.hypot(...d))[0];h&&(l.x+=h[0],l.y+=h[1])}}return n.tiles[t]=i.lift,i.lift=null,n.ready={},gt(n,"place",{x:i.x,y:i.y,id:e})}let s=n.tiles[t];if(s){if(s.fix)return gt(n,"bad",{x:i.x,y:i.y,id:e,m:"\uCC3D\uAD6C\uB294 \uBABB \uC62E\uAE40"});i.lift=s,delete n.tiles[t],n.ready={},gt(n,"lift",{x:i.x,y:i.y,id:e})}}function nd(n){for(let e of[2,3,4,1])for(let t of[3,4,2,5,1]){let i=rn(t,e);if(n.tiles[i]||Object.values(n.players).some(r=>Math.abs(r.x-t-.5)<.85&&Math.abs(r.y-e-.5)<.85))continue;n.tiles[i]={t:"counter"};let s=!id(n);if(delete n.tiles[i],s)return i}return null}function Ix(n,e){let t=nd(n);if(t)return n.tiles[t]=e,t;for(let i=1;i<Dt;i++)for(let s=0;s<Qt;s++)if(!n.tiles[rn(s,i)])return n.tiles[rn(s,i)]=e,rn(s,i)}function Ol(n,e){let t=null;if(e!=="counter"){for(let i of["6,2","6,3","2,5","4,5","3,5","5,5","1,5","6,1","0,3"])if(n.tiles[i]&&n.tiles[i].t==="counter"){t=i;break}}return t||(t=nd(n)),t?(n.tiles[t]={t:e,i:null,p:0,n:0},e==="mold"&&(n.tiles[t].st="empty"),e==="oden"&&(n.tiles[t].n=st.oden.max),t):null}function id(n){let e={},t=[];for(let i in n.players){let s=n.players[i],r=rn(Math.floor(s.x),Math.floor(s.y));e[r]=1,t.push(r);break}for(t.length||(t.push("3,2"),e["3,2"]=1);t.length;){let[i,s]=t.pop().split(",").map(Number);for(let[r,o]of[[1,0],[-1,0],[0,1],[0,-1]]){let a=rn(i+r,s+o);i+r<0||s+o<0||i+r>=Qt||s+o>=Dt||e[a]||n.tiles[a]||(e[a]=1,t.push(a))}}for(let i in n.players){let s=n.players[i];if(!e[rn(Math.floor(s.x),Math.floor(s.y))])return"\uB458\uC774 \uC11C\uB85C \uB9C9\uD600 \uC788\uC74C"}for(let i in n.tiles){if(n.tiles[i].t==="counter")continue;let[s,r]=i.split(",").map(Number);if(![[1,0],[-1,0],[0,1],[0,-1]].some(([o,a])=>e[rn(s+o,r+a)]))return"\uC190\uC774 \uC548 \uB2FF\uB294 \uAE30\uAD6C\uAC00 \uC788\uC74C"}return null}function sd(n,e){if(n.phase!=="prep")return;if(Object.values(n.players).some(i=>i.lift))return gt(n,"msg",{m:"\uB4E0 \uAE30\uAD6C\uB97C \uBA3C\uC800 \uB0B4\uB824\uB193\uAE30"});let t=id(n);if(t)return gt(n,"msg",{m:t});n.ready[e]=!n.ready[e],Object.keys(n.players).every(i=>n.ready[i])&&(Oo(n),n.phase="open",gt(n,"open",{}))}function rd(n,e){if(n.phase!=="prep")return;let t=Il[n.shop].find(s=>s[0]===e);if(!t)return;if(n.money<t[1])return gt(n,"msg",{m:"\uAC00\uAC8C \uB3C8\uC774 \uBAA8\uC790\uB78C"});let i=Ol(n,e);if(!i)return gt(n,"msg",{m:"\uB193\uC744 \uC790\uB9AC\uAC00 \uC5C6\uC74C"});n.money-=t[1],n.ready={},gt(n,"buy",{at:i})}function od(n,e){if(n.phase!=="pick"||!n.pick||!n.pick.includes(e))return;n.cards[e]=Kn(n,e)+1;let t=Zn[e];t.menu&&n.menu.push(t.menu),t.st&&Ol(n,t.st),n.pick=null,n.phase="prep",Oo(n),gt(n,"card",{c:e})}function ad(n){n.phase==="result"&&(n.ok?(n.day++,n.phase="pick",n.pick||Px(n)):(n.phase="prep",Oo(n)))}function Px(n){let e=Object.keys(Zn).filter(r=>{let o=Zn[r];return(!o.shop||o.shop===n.shop)&&Kn(n,r)<(o.max||1)}),t=e.filter(r=>Zn[r].menu),i=e.filter(r=>!Zn[r].menu),s=[];for(t.length&&s.push(t[Math.floor(Di(n)*t.length)]);s.length<3&&i.length;)s.push(i.splice(Math.floor(Di(n)*i.length),1)[0]);for(;s.length<3;){let r=t.find(o=>!s.includes(o));if(!r)break;s.push(r)}n.pick=s,s.length||(n.phase="prep",Oo(n))}function Dx(n,e){let t=1+Math.floor(Di(n)*e.size);if(n.shop==="bung"){let r=[];for(let o=0;o<t;o++)r.push(n.menu[Math.floor(Di(n)*n.menu.length)]);return r}let i=n.menu.filter(r=>r!=="bun"&&r!=="patty"),s=["bun","patty"];for(let r of i)Di(n)<(n.day<4?.45:.55)&&s.push(r);return s}function ld(n,e){for(let l in n.players){let c=n.players[l];if(c.busy=0,!c.act||n.phase!=="open")continue;let h=n.tiles[c.tk];if(!h)continue;let[u,d]=c.tk.split(",").map(Number),f=(_,g)=>gt(n,_,{x:u+.5,y:d+.5,id:l,...g}),m=1+.5*Kn(n,"hands");if(h.t==="board"&&h.i&&Cl[h.i.k]&&!c.hold)c.busy=1,h.p+=e*m/st.chop,h.p>=1&&(h.i={k:Cl[h.i.k],by:{...h.i.by||{},[l]:1}},h.p=0,f("chopped"));else if(h.t==="sink"&&h.n>0&&!c.hold){if(c.busy=2,h.p+=e*m/st.wash,h.p>=1){h.p=0,h.n--;for(let _ in n.tiles)if(n.tiles[_].t==="plates"){n.tiles[_].n++;break}f("washed")}}else h.t==="mold"&&h.st==="flip"?(h.st="b",h.p=0,h.by[l]=1,f("flip")):h.t==="mold"&&h.st==="burnt"&&(c.busy=3,h.p+=e/st.scrape,h.p>=1&&(h.st="empty",h.p=0,h.f=null,f("scraped")))}if(n.phase!=="open")return;let t=Nl(n),i=1+.2*Kn(n,"fire"),s=12*Kn(n,"thick"),r=n.loveT>0;r&&(n.loveT=Math.max(0,n.loveT-e));for(let l in n.tiles){let c=n.tiles[l],[h,u]=l.split(",").map(Number),d=f=>gt(n,f,{x:h+.5,y:u+.5});if(c.t==="mold"){let f=st.mold;if(c.st==="a")c.p+=e*i/f.a,c.p>=1&&(c.st="flip",c.p=0,d("ding"));else if(c.st==="b")c.p+=e*i/f.b,c.p>=1&&(c.st="done",c.n=2,c.p=0,d("done"));else if((c.st==="flip"||c.st==="done")&&!r){let m=c.p;c.p+=e/(f.burn+s),m<.72&&c.p>=.72&&d("warn"),c.p>=1&&(n.stat.burnt+=c.st==="done"?c.n:2,c.st="burnt",c.n=0,c.p=0,d("burnt"))}}if(c.t==="grill"&&c.i){let f=st.grill;if(c.i.k==="pattyraw")c.p+=e*i/f.cook,c.p>=1&&(c.i.k="patty",c.p=0,d("done"));else if(c.i.k==="patty"&&!r){let m=c.p;c.p+=e/(f.burn+s),m<.72&&c.p>=.72&&d("warn"),c.p>=1&&(n.stat.burnt++,c.i={k:"pattyburnt"},c.p=0,d("burnt"))}}c.t==="oden"&&c.n<st.oden.max&&(c.p+=e*i/st.oden.refill,c.p>=1&&(c.p=0,c.n++,d("ding")))}n.dirtyQ=n.dirtyQ.map(l=>l-e).filter(l=>l<=0?(Ku(n),!1):!0),n.time+=e;let o=()=>{let l=new Set(n.cust.filter(c=>c.st!=="happy"&&c.st!=="angry").map(c=>c.slot));return Qi.map((c,h)=>h).filter(c=>!l.has(c))},a=l=>{let c=Dx(n,t),h=t.pat+(n.shop==="bung"?(c.length-1)*6:(c.length-2)*5);n.cust.push({id:n.nid++,slot:l,o:c,p:h,pm:h,st:"come",t:0,v:Math.floor(Di(n)*1e6)})};if(n.day>=3&&n.rush<4){let l=st.rush[n.rush>>1]*st.dayLen;if(!(n.rush&1)&&n.time>l-5)n.rush++,gt(n,"rush",{});else if(n.rush&1&&n.time>l){n.rush++;for(let c=0;c<2;c++){let h=o();h.length&&a(h[Math.floor(Di(n)*h.length)])}n.spawnT=Math.max(n.spawnT,0)+t.gap}}if(n.time<st.dayLen){if(n.spawnT-=e,n.spawnT<=0){let l=o();l.length?(a(l[Math.floor(Di(n)*l.length)]),n.spawnT=t.gap*(.75+Di(n)*.5)):n.spawnT=1}!n.cust.some(l=>l.st==="wait"||l.st==="come")&&n.spawnT>2.5&&(n.spawnT=2.5)}for(let l of n.cust)if(l.t+=e,l.st==="come"&&l.t>1.1)l.st="wait",gt(n,"cust",{slot:l.slot});else if(l.st==="wait"&&!r){let c=l.p;l.p-=e,c/l.pm>=.25&&l.p/l.pm<.25&&gt(n,"hurry",{slot:l.slot}),l.p<=0&&(l.st="angry",l.t=0,n.lost++,n.combo=0,gt(n,"lost",{slot:l.slot}))}n.cust=n.cust.filter(l=>!((l.st==="happy"||l.st==="angry")&&l.t>2)),(n.lost>=st.lives||n.time>=st.dayLen&&!n.cust.some(l=>l.st==="wait"||l.st==="come"))&&Nx(n)}function Nx(n){let e=mr(n);n.tg=e,n.ok=n.lost<st.lives,n.stars=n.ok?1+(n.rev>=e?1:0)+(n.rev>=e*1.35&&n.lost===0?1:0):0,n.money+=n.rev,n.best=Math.max(n.best||0,n.rev),n.coin=Math.round((n.rev*.1+n.stars*300)/100)*100,n.newBest=n.rev>=n.best,n.phase="result";for(let t in n.players)n.players[t].hold=null;gt(n,n.ok?"win":"lose",{})}function fr(n,e,t){let i=n.players[e];if(!i)return{};if(n.phase==="prep")return{g:i.lift?"\uB193\uAE30":t&&n.tiles[t]&&!n.tiles[t].fix?"\uB4E4\uAE30":""};if(n.phase!=="open")return{};let s=i.hold,r=n.tiles[t],o=yg(n,e);if(s&&o&&!n.players[o].hold&&(!r||!t))return{g:"\uAC74\uB124\uAE30"};if(!r)return{};if(Rl[r.t]){let a=Rl[r.t];return{g:s?s.k===a?"\uB193\uAE30":s.k==="fish"&&a==="bag"?"\uB2F4\uAE30":"":"\uC7A1\uAE30"}}switch(r.t){case"counter":return{g:s?r.i?s.k==="bag"&&r.i.k==="fish"||s.k==="fish"&&r.i.k==="bag"?"\uB2F4\uAE30":"\uBC14\uAFB8\uAE30":"\uB193\uAE30":r.i?"\uC7A1\uAE30":""};case"bin":return{g:s?"\uBC84\uB9AC\uAE30":""};case"oden":return{g:r.n&&(!s||s.k==="bag")?"\uB2F4\uAE30":""};case"serve":{let a=s&&n.cust.find(l=>l.slot===r.slot&&l.st==="wait");return{g:a&&vg(s.c||[s.k==="fish"?"fish:"+s.f:s.k],a.o)?"\uC8FC\uAE30":""}}case"mold":return r.st==="empty"?{g:s&&s.k==="batter"?"\uBD93\uAE30":""}:r.st==="batter"?{g:s&&(s.k==="bean"||s.k==="custard")?"\uC18D \uB123\uAE30":""}:r.st==="fill"?{g:s&&s.k==="batter"?"\uBC18\uC8FD \uB36E\uAE30":""}:r.st==="flip"?{g:"\uB4A4\uC9D1\uAE30",a:1}:r.st==="burnt"?{g:"\uAE01\uC5B4\uB0B4\uAE30",a:1}:r.st==="done"?{g:s?s.k==="bag"?"\uB2F4\uAE30":"":"\uAEBC\uB0B4\uAE30"}:{}}return{}}var pg={"fish:bean":"\uD325","fish:custard":"\uC288\uD06C\uB9BC",oden:"\uC5B4\uBB35"};function cd(n,e){let t=n.players[e];if(!t||n.phase!=="open"||n.shop!=="bung")return null;let i=t.hold,s=E=>{let[C,S]=E.split(",").map(Number);return Math.hypot(C+.5-t.x,S+.5-t.y)},r=E=>Object.keys(n.tiles).filter(C=>n.tiles[C].t===E),o=E=>E.sort((C,S)=>s(C)-s(S))[0],a=E=>r("mold").filter(C=>n.tiles[C].st===E),l=n.cust.filter(E=>E.st==="wait").sort((E,C)=>E.p-C.p),c=(E,C)=>{let S=[...E];for(let v of C||[]){let I=S.indexOf(v);if(I<0)return null;S.splice(I,1)}return S},h=(E,C)=>E?{k:E,t:C}:null;if(a("flip").length)return h(o(a("flip")),"\uB4A4\uC9D1\uAE30");if(a("burnt").length&&!i)return h(o(a("burnt")),"\uAE01\uC5B4\uB0B4\uAE30");let u=E=>a("done").filter(C=>"fish:"+n.tiles[C].f===E),d=()=>{let E=r("oden")[0];return E&&n.tiles[E].n?E:null},f=E=>E==="oden"?!!d():u(E).length>0,m=E=>E==="oden"||r("mold").some(C=>{let S=n.tiles[C];return"fish:"+S.f===E&&(S.st==="b"||S.st==="a"&&S.p>.5)}),_=r("counter"),g=_.filter(E=>n.tiles[E].i&&n.tiles[E].i.k==="bag"),p=_.filter(E=>!n.tiles[E].i&&!E.endsWith(",0")),b=E=>h(r("serve").find(C=>n.tiles[C].slot===E.slot),"\uC190\uB2D8\uC5D0\uAC8C \uC8FC\uAE30");if(i&&i.k==="fish"){let E="fish:"+i.f,C=l.find(S=>S.o.length===1&&S.o[0]===E);return C?b(C):l.some(S=>S.o.includes(E))?h(o(r("bag")),"\uBD09\uD22C\uC5D0 \uB2F4\uAE30"):h(o(r("bin")),"\uC548 \uC4F0\uB294 \uBD95\uC5B4\uBE75 \uBC84\uB9AC\uAE30")}if(i&&i.k==="bag"){let E=null;for(let C of l){let S=c(C.o,i.c);if(S){if(!S.length)return b(C);E=E||[C,S];for(let v of S)if(f(v))return v==="oden"?h(d(),"\uC5B4\uBB35 \uB2F4\uAE30"):h(o(u(v)),pg[v]+" \uBD95\uC5B4\uBE75 \uB2F4\uAE30")}}return E&&E[1].some(m)?null:i.c.length?!E&&l.length?h(o(r("bin")),"\uC8FC\uBB38\uC5D0 \uC5C6\uB294 \uC74C\uC2DD \uBC84\uB9AC\uAE30"):h(o(p),"\uBD09\uD22C \uC7A0\uAE50 \uB0B4\uB824\uB193\uAE30"):h(o(r("bag")),"\uBD09\uD22C \uB3CC\uB824\uB193\uAE30")}let x=[...g.flatMap(E=>n.tiles[E].i.c),...Object.values(n.players).flatMap(E=>E.hold&&E.hold.k==="bag"?E.hold.c:[])],y=l.flatMap(E=>E.o);for(let E of x){let C=y.indexOf(E);C>=0&&y.splice(C,1)}let R=E=>y.filter(C=>C===E).length-r("mold").filter(C=>"fish:"+n.tiles[C].f===E&&n.tiles[C].st!=="burnt").reduce((C,S)=>C+(n.tiles[S].st==="done"?n.tiles[S].n:2),0),T=()=>n.menu.filter(E=>E.startsWith("fish")).map(E=>[E,R(E)]).sort((E,C)=>C[1]-E[1])[0][0].slice(5);if(i&&i.k==="batter")return a("fill").length?h(o(a("fill")),"\uBC18\uC8FD\uC73C\uB85C \uB36E\uAE30"):a("empty").length?h(o(a("empty")),"\uD2C0\uC5D0 \uBC18\uC8FD \uBD93\uAE30"):h(o(r("batter")),"\uC8FC\uC804\uC790 \uB3CC\uB824\uB193\uAE30");if(i&&(i.k==="bean"||i.k==="custard"))return a("batter").length?h(o(a("batter")),"\uC18D \uB123\uAE30"):h(o(r(i.k)),"\uC81C\uC790\uB9AC\uC5D0 \uB3CC\uB824\uB193\uAE30");if(!i){let E=o(g.filter(C=>l.some(S=>{let v=c(S.o,n.tiles[C].i.c);return v&&(!v.length||v.some(f))})));if(E)return h(E,"\uBD09\uD22C \uB2E4\uC2DC \uC7A1\uAE30");if(y.some(f)&&!Object.keys(n.players).some(C=>C!==e&&n.players[C].hold&&n.players[C].hold.k==="bag"))return h(o(r("bag")),"\uBD09\uD22C \uC7A1\uAE30");if(a("fill").length)return h(o(r("batter")),"\uBC18\uC8FD \uC8FC\uC804\uC790 \uC7A1\uAE30");if(a("batter").length){let C=T();return h(o(r(C)),pg["fish:"+C]+" \uC7A1\uAE30")}if(a("empty").length)return h(o(r("batter")),"\uBC18\uC8FD \uC8FC\uC804\uC790 \uC7A1\uAE30");if(n.menu.some(C=>C.startsWith("fish")&&R(C)>0)){let C=a("done").filter(S=>!y.includes("fish:"+n.tiles[S].f));if(C.length)return h(o(C),"\uC548 \uC4F0\uB294 \uBD95\uC5B4\uBE75 \uAEBC\uB0B4\uAE30")}}return null}var Kg=0,Qd=1,jg=2;var ef=1,zc=2,vi=3,ni=0,_n=1,xi=2,Hi=0,Ds=1,tf=2,nf=3,sf=4,Qg=5,as=100,e_=101,t_=102,n_=103,i_=104,s_=200,r_=201,o_=202,a_=203,hc=204,uc=205,l_=206,c_=207,h_=208,u_=209,d_=210,f_=211,p_=212,m_=213,g_=214,Vc=0,Hc=1,Gc=2,Ns=3,Wc=4,Xc=5,qc=6,Yc=7,$c=0,__=1,y_=2,Gi=0,v_=1,x_=2,b_=3,S_=4,M_=5,w_=6,E_=7;var rf=300,Bs=301,zs=302,Jc=303,Zc=304,Ma=306,Lr=1e3,os=1001,dc=1002,Vn=1003,T_=1004;var wa=1005;var Nn=1006,Kc=1007;var fs=1008;var ri=1009,of=1010,af=1011,to=1012,jc=1013,ps=1014,bi=1015,no=1016,Qc=1017,eh=1018,io=1020,lf=35902,cf=35899,hf=1021,uf=1022,Gn=1023,Or=1026,so=1027,df=1028,th=1029,ff=1030,nh=1031;var ih=1033,Ea=33776,Ta=33777,Aa=33778,Ca=33779,sh=35840,rh=35841,oh=35842,ah=35843,lh=36196,ch=37492,hh=37496,uh=37808,dh=37809,fh=37810,ph=37811,mh=37812,gh=37813,_h=37814,yh=37815,vh=37816,xh=37817,bh=37818,Sh=37819,Mh=37820,wh=37821,Eh=36492,Th=36494,Ah=36495,Ch=36283,Rh=36284,Ih=36285,Ph=36286;var Yo=2300,fc=2301,lc=2302,zd=2400,Vd=2401,Hd=2402;var A_=3200,C_=3201;var pf=0,R_=1,Wi="",$t="srgb",Ls="srgb-linear",$o="linear",vt="srgb";var Is=7680;var Gd=519,I_=512,P_=513,D_=514,mf=515,N_=516,L_=517,O_=518,F_=519,pc=35044;var gf="300 es",ti=2e3,Jo=2001;var Vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ud=Math.PI/180,mc=180/Math.PI;function Bi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function Lx(n,e){return(n%e+e)%e}function dd(n,e,t){return(1-t)*n+t*e}function di(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function bt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ue=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ii=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==m){let g=1-a,p=l*d+c*f+h*m+u*_,b=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let R=Math.sqrt(x),T=Math.atan2(R,p*b);g=Math.sin(g*T)/R,a=Math.sin(a*T)/R}let y=a*b;if(l=l*g+d*y,c=c*g+f*y,h=h*g+m*y,u=u*g+_*y,g===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-a*f,e[t+2]=c*m+h*f+a*d-l*u,e[t+3]=h*m-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fd.copy(this).projectOnVector(e),this.sub(fd)}reflect(e){return this.sub(fd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fd=new P,bg=new ii,Ze=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],_=s[0],g=s[3],p=s[6],b=s[1],x=s[4],y=s[7],R=s[2],T=s[5],E=s[8];return r[0]=o*_+a*b+l*R,r[3]=o*g+a*x+l*T,r[6]=o*p+a*y+l*E,r[1]=c*_+h*b+u*R,r[4]=c*g+h*x+u*T,r[7]=c*p+h*y+u*E,r[2]=d*_+f*b+m*R,r[5]=d*g+f*x+m*T,r[8]=d*p+f*y+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=t*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(pd.makeScale(e,t)),this}rotate(e){return this.premultiply(pd.makeRotation(-e)),this}translate(e,t){return this.premultiply(pd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pd=new Ze;function _f(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Fr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function U_(){let n=Fr("canvas");return n.style.display="block",n}var Sg={};function Ur(n){n in Sg||(Sg[n]=!0,console.warn(n))}function k_(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Mg=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wg=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ox(){let n={enabled:!0,workingColorSpace:Ls,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?$o:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ur("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ur("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ls]:{primaries:e,whitePoint:i,transfer:$o,toXYZ:Mg,fromXYZ:wg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:Mg,fromXYZ:wg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),n}var ht=Ox();function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gr,gc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{gr===void 0&&(gr=Fr("canvas")),gr.width=e.width,gr.height=e.height;let s=gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=gr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(zi(t[i]/255)*255):t[i]=zi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fx=0,kr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=Bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(md(s[o].image)):r.push(md(s[o]))}else r=md(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function md(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ux=0,gd=new P,gn=class n extends Vi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=os,s=os,r=Nn,o=fs,a=Gn,l=ri,c=n.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=Bi(),this.name="",this.source=new kr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gd).x}get height(){return this.source.getSize(gd).y}get depth(){return this.source.getSize(gd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lr:e.x=e.x-Math.floor(e.x);break;case os:e.x=e.x<0?0:1;break;case dc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lr:e.y=e.y-Math.floor(e.y);break;case os:e.y=e.y<0?0:1;break;case dc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=rf;gn.DEFAULT_ANISOTROPY=1;var yt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,y=(f+1)/2,R=(p+1)/2,T=(h+d)/4,E=(u+_)/4,C=(m+g)/4;return x>y&&x>R?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=T/i,r=E/i):y>R?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=C/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=E/r,s=C/r),this.set(i,s,r,t),this}let b=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_c=class extends Vi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new gn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new kr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends _c{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Zo=class extends gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yc=class extends gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fi=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fl.copy(i.boundingBox)),Fl.applyMatrix4(e.matrixWorld),this.union(Fl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fo),Ul.subVectors(this.max,Fo),_r.subVectors(e.a,Fo),yr.subVectors(e.b,Fo),vr.subVectors(e.c,Fo),es.subVectors(yr,_r),ts.subVectors(vr,yr),Ts.subVectors(_r,vr);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-Ts.z,Ts.y,es.z,0,-es.x,ts.z,0,-ts.x,Ts.z,0,-Ts.x,-es.y,es.x,0,-ts.y,ts.x,0,-Ts.y,Ts.x,0];return!_d(t,_r,yr,vr,Ul)||(t=[1,0,0,0,1,0,0,0,1],!_d(t,_r,yr,vr,Ul))?!1:(kl.crossVectors(es,ts),t=[kl.x,kl.y,kl.z],_d(t,_r,yr,vr,Ul))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ni=[new P,new P,new P,new P,new P,new P,new P,new P],jn=new P,Fl=new fi,_r=new P,yr=new P,vr=new P,es=new P,ts=new P,Ts=new P,Fo=new P,Ul=new P,kl=new P,As=new P;function _d(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){As.fromArray(n,r);let a=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),l=e.dot(As),c=t.dot(As),h=i.dot(As);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var kx=new fi,Uo=new P,yd=new P,Os=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):kx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Uo.subVectors(e,this.center);let t=Uo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Uo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Uo.copy(e.center).add(yd)),this.expandByPoint(Uo.copy(e.center).sub(yd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Li=new P,vd=new P,Bl=new P,ns=new P,xd=new P,zl=new P,bd=new P,Br=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){vd.copy(e).add(t).multiplyScalar(.5),Bl.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(vd);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Bl),a=ns.dot(this.direction),l=-ns.dot(Bl),c=ns.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vd).addScaledVector(Bl,d),f}intersectSphere(e,t){Li.subVectors(e.center,this.origin);let i=Li.dot(this.direction),s=Li.dot(Li)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,i,s,r){xd.subVectors(t,e),zl.subVectors(i,e),bd.crossVectors(xd,zl);let o=this.direction.dot(bd),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ns.subVectors(this.origin,e);let l=a*this.direction.dot(zl.crossVectors(ns,zl));if(l<0)return null;let c=a*this.direction.dot(xd.cross(ns));if(c<0||l+c>o)return null;let h=-a*ns.dot(bd);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,d,f,m,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,f,m,_,g)}set(e,t,i,s,r,o,a,l,c,h,u,d,f,m,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/xr.setFromMatrixColumn(e,0).length(),r=1/xr.setFromMatrixColumn(e,1).length(),o=1/xr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,_=c*u;t[0]=d+_*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,_=a*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bx,e,zx)}lookAt(e,t,i){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),is.crossVectors(i,Pn),is.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),is.crossVectors(i,Pn)),is.normalize(),Vl.crossVectors(Pn,is),s[0]=is.x,s[4]=Vl.x,s[8]=Pn.x,s[1]=is.y,s[5]=Vl.y,s[9]=Pn.y,s[2]=is.z,s[6]=Vl.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],_=i[6],g=i[10],p=i[14],b=i[3],x=i[7],y=i[11],R=i[15],T=s[0],E=s[4],C=s[8],S=s[12],v=s[1],I=s[5],L=s[9],k=s[13],H=s[2],W=s[6],X=s[10],te=s[14],G=s[3],B=s[7],K=s[11],j=s[15];return r[0]=o*T+a*v+l*H+c*G,r[4]=o*E+a*I+l*W+c*B,r[8]=o*C+a*L+l*X+c*K,r[12]=o*S+a*k+l*te+c*j,r[1]=h*T+u*v+d*H+f*G,r[5]=h*E+u*I+d*W+f*B,r[9]=h*C+u*L+d*X+f*K,r[13]=h*S+u*k+d*te+f*j,r[2]=m*T+_*v+g*H+p*G,r[6]=m*E+_*I+g*W+p*B,r[10]=m*C+_*L+g*X+p*K,r[14]=m*S+_*k+g*te+p*j,r[3]=b*T+x*v+y*H+R*G,r[7]=b*E+x*I+y*W+R*B,r[11]=b*C+x*L+y*X+R*K,r[15]=b*S+x*k+y*te+R*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+_*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+g*(+t*c*u-t*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-t*l*u+t*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],b=u*g*c-_*d*c+_*l*f-a*g*f-u*l*p+a*d*p,x=m*d*c-h*g*c-m*l*f+o*g*f+h*l*p-o*d*p,y=h*_*c-m*u*c+m*a*f-o*_*f-h*a*p+o*u*p,R=m*u*l-h*_*l-m*a*d+o*_*d+h*a*g-o*u*g,T=t*b+i*x+s*y+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return e[0]=b*E,e[1]=(_*d*r-u*g*r-_*s*f+i*g*f+u*s*p-i*d*p)*E,e[2]=(a*g*r-_*l*r+_*s*c-i*g*c-a*s*p+i*l*p)*E,e[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*E,e[4]=x*E,e[5]=(h*g*r-m*d*r+m*s*f-t*g*f-h*s*p+t*d*p)*E,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*E,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*E,e[8]=y*E,e[9]=(m*u*r-h*_*r-m*i*f+t*_*f+h*i*p-t*u*p)*E,e[10]=(o*_*r-m*a*r+m*i*c-t*_*c-o*i*p+t*a*p)*E,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*f-t*a*f)*E,e[12]=R*E,e[13]=(h*_*s-m*u*s+m*i*d-t*_*d-h*i*g+t*u*g)*E,e[14]=(m*a*s-o*_*s-m*i*l+t*_*l+o*i*g-t*a*g)*E,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*d+t*a*d)*E,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,_=o*h,g=o*u,p=a*u,b=l*c,x=l*h,y=l*u,R=i.x,T=i.y,E=i.z;return s[0]=(1-(_+p))*R,s[1]=(f+y)*R,s[2]=(m-x)*R,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(d+p))*T,s[6]=(g+b)*T,s[7]=0,s[8]=(m+x)*E,s[9]=(g-b)*E,s[10]=(1-(d+_))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=xr.set(s[0],s[1],s[2]).length(),o=xr.set(s[4],s[5],s[6]).length(),a=xr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Qn.copy(this);let c=1/r,h=1/o,u=1/a;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,t.setFromRotationMatrix(Qn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ti,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===ti)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Jo)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ti,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===ti)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Jo)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},xr=new P,Qn=new _t,Bx=new P(0,0,0),zx=new P(1,1,1),is=new P,Vl=new P,Pn=new P,Eg=new _t,Tg=new ii,Mn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Eg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Eg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tg.setFromEuler(this),this.setFromQuaternion(Tg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vx=0,Ag=new P,br=new ii,Oi=new _t,Hl=new P,ko=new P,Hx=new P,Gx=new ii,Cg=new P(1,0,0),Rg=new P(0,1,0),Ig=new P(0,0,1),Pg={type:"added"},Wx={type:"removed"},Sr={type:"childadded",child:null},Sd={type:"childremoved",child:null},nn=class n extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new P,t=new Mn,i=new ii,s=new P(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new Ze}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(Cg,e)}rotateY(e){return this.rotateOnAxis(Rg,e)}rotateZ(e){return this.rotateOnAxis(Ig,e)}translateOnAxis(e,t){return Ag.copy(e).applyQuaternion(this.quaternion),this.position.add(Ag.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cg,e)}translateY(e){return this.translateOnAxis(Rg,e)}translateZ(e){return this.translateOnAxis(Ig,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Hl.copy(e):Hl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(ko,Hl,this.up):Oi.lookAt(Hl,ko,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),br.setFromRotationMatrix(Oi),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pg),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wx),Sd.child=e,this.dispatchEvent(Sd),Sd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pg),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,e,Hx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,Gx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};nn.DEFAULT_UP=new P(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new P,Fi=new P,Md=new P,Ui=new P,Mr=new P,wr=new P,Dg=new P,wd=new P,Ed=new P,Td=new P,Ad=new yt,Cd=new yt,Rd=new yt,ki=class n{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ei.subVectors(e,t),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ei.subVectors(s,t),Fi.subVectors(i,t),Md.subVectors(e,t);let o=ei.dot(ei),a=ei.dot(Fi),l=ei.dot(Md),c=Fi.dot(Fi),h=Fi.dot(Md),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(o,Ui.y),l.addScaledVector(a,Ui.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Ad.setScalar(0),Cd.setScalar(0),Rd.setScalar(0),Ad.fromBufferAttribute(e,t),Cd.fromBufferAttribute(e,i),Rd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ad,r.x),o.addScaledVector(Cd,r.y),o.addScaledVector(Rd,r.z),o}static isFrontFacing(e,t,i,s){return ei.subVectors(i,t),Fi.subVectors(e,t),ei.cross(Fi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ei.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Mr.subVectors(s,i),wr.subVectors(r,i),wd.subVectors(e,i);let l=Mr.dot(wd),c=wr.dot(wd);if(l<=0&&c<=0)return t.copy(i);Ed.subVectors(e,s);let h=Mr.dot(Ed),u=wr.dot(Ed);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Mr,o);Td.subVectors(e,r);let f=Mr.dot(Td),m=wr.dot(Td);if(m>=0&&f<=m)return t.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(wr,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Dg.subVectors(r,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(Dg,a);let p=1/(g+_+d);return o=_*p,a=d*p,t.copy(i).addScaledVector(Mr,o).addScaledVector(wr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},B_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},Gl={h:0,s:0,l:0};function Id(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ht.workingColorSpace){if(e=Lx(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Id(o,r,e+1/3),this.g=Id(o,r,e),this.b=Id(o,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=$t){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let i=B_[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=Nr(e.r),this.g=Nr(e.g),this.b=Nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return ht.workingToColorSpace(cn.copy(this),e),Math.round(rt(cn.r*255,0,255))*65536+Math.round(rt(cn.g*255,0,255))*256+Math.round(rt(cn.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(cn.copy(this),t);let i=cn.r,s=cn.g,r=cn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=$t){ht.workingToColorSpace(cn.copy(this),e);let t=cn.r,i=cn.g,s=cn.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(Gl);let i=dd(ss.h,Gl.h,t),s=dd(ss.s,Gl.s,t),r=dd(ss.l,Gl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Je;Je.NAMES=B_;var Xx=0,pi=class extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=Ds,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=uc,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Is,this.stencilZFail=Is,this.stencilZPass=Is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(i.blending=this.blending),this.side!==ni&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==hc&&(i.blendSrc=this.blendSrc),this.blendDst!==uc&&(i.blendDst=this.blendDst),this.blendEquation!==as&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Is&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Is&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Is&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},mi=class extends pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wt=new P,Wl=new ue,qx=0,Nt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=pc,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Wl.fromBufferAttribute(this,t),Wl.applyMatrix3(e),this.setXY(t,Wl.x,Wl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=di(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=bt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=di(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=di(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=di(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),s=bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),s=bt(s,this.array),r=bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pc&&(e.usage=this.usage),e}};var Ko=class extends Nt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var jo=class extends Nt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var St=class extends Nt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Yx=0,Bn=new _t,Pd=new nn,Er=new P,Dn=new fi,Bo=new fi,en=new P,zt=class n extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_f(e)?jo:Ko)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,i){return Bn.makeTranslation(e,t,i),this.applyMatrix4(Bn),this}scale(e,t,i){return Bn.makeScale(e,t,i),this.applyMatrix4(Bn),this}lookAt(e){return Pd.lookAt(e),Pd.updateMatrix(),this.applyMatrix4(Pd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new St(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Os);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Bo.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Dn.min,Bo.min),Dn.expandByPoint(en),en.addVectors(Dn.max,Bo.max),Dn.expandByPoint(en)):(Dn.expandByPoint(Bo.min),Dn.expandByPoint(Bo.max))}Dn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)en.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(en));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)en.fromBufferAttribute(a,c),l&&(Er.fromBufferAttribute(e,c),en.add(Er)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new P,l[C]=new P;let c=new P,h=new P,u=new P,d=new ue,f=new ue,m=new ue,_=new P,g=new P;function p(C,S,v){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,v),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,v),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let I=1/(f.x*m.y-m.x*f.y);isFinite(I)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(I),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(I),a[C].add(_),a[S].add(_),a[v].add(_),l[C].add(g),l[S].add(g),l[v].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,S=b.length;C<S;++C){let v=b[C],I=v.start,L=v.count;for(let k=I,H=I+L;k<H;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let x=new P,y=new P,R=new P,T=new P;function E(C){R.fromBufferAttribute(s,C),T.copy(R);let S=a[C];x.copy(S),x.sub(R.multiplyScalar(R.dot(S))).normalize(),y.crossVectors(T,S);let I=y.dot(l[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,I)}for(let C=0,S=b.length;C<S;++C){let v=b[C],I=v.start,L=v.count;for(let k=I,H=I+L;k<H;k+=3)E(e.getX(k+0)),E(e.getX(k+1)),E(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new Nt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ng=new _t,Cs=new Br,Xl=new Os,Lg=new P,ql=new P,Yl=new P,$l=new P,Dd=new P,Jl=new P,Og=new P,Zl=new P,Lt=class extends nn{constructor(e=new zt,t=new mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Jl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Dd.fromBufferAttribute(u,e),o?Jl.addScaledVector(Dd,h):Jl.addScaledVector(Dd.sub(t),h))}t.add(Jl)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xl.copy(i.boundingSphere),Xl.applyMatrix4(r),Cs.copy(e.ray).recast(e.near),!(Xl.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(Xl,Lg)===null||Cs.origin.distanceToSquared(Lg)>(e.far-e.near)**2))&&(Ng.copy(r).invert(),Cs.copy(e.ray).applyMatrix4(Ng),!(i.boundingBox!==null&&Cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=b,R=x;y<R;y+=3){let T=a.getX(y),E=a.getX(y+1),C=a.getX(y+2);s=Kl(this,p,e,i,c,h,u,T,E,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let b=a.getX(g),x=a.getX(g+1),y=a.getX(g+2);s=Kl(this,o,e,i,c,h,u,b,x,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=b,R=x;y<R;y+=3){let T=y,E=y+1,C=y+2;s=Kl(this,p,e,i,c,h,u,T,E,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let b=g,x=g+1,y=g+2;s=Kl(this,o,e,i,c,h,u,b,x,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function $x(n,e,t,i,s,r,o,a){let l;if(e.side===_n?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ni,a),l===null)return null;Zl.copy(a),Zl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Zl);return c<t.near||c>t.far?null:{distance:c,point:Zl.clone(),object:n}}function Kl(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,ql),n.getVertexPosition(l,Yl),n.getVertexPosition(c,$l);let h=$x(n,e,t,i,ql,Yl,$l,Og);if(h){let u=new P;ki.getBarycoord(Og,ql,Yl,$l,u),s&&(h.uv=ki.getInterpolatedAttribute(s,a,l,c,u,new ue)),r&&(h.uv1=ki.getInterpolatedAttribute(r,a,l,c,u,new ue)),o&&(h.normal=ki.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new P,materialIndex:0};ki.getNormal(ql,Yl,$l,d.normal),h.face=d,h.barycoord=u}return h}var ls=class n extends zt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(u,2));function m(_,g,p,b,x,y,R,T,E,C,S){let v=y/E,I=R/C,L=y/2,k=R/2,H=T/2,W=E+1,X=C+1,te=0,G=0,B=new P;for(let K=0;K<X;K++){let j=K*I-k;for(let be=0;be<W;be++){let qe=be*v-L;B[_]=qe*b,B[g]=j*x,B[p]=H,c.push(B.x,B.y,B.z),B[_]=0,B[g]=0,B[p]=T>0?1:-1,h.push(B.x,B.y,B.z),u.push(be/E),u.push(1-K/C),te+=1}}for(let K=0;K<C;K++)for(let j=0;j<E;j++){let be=d+j+W*K,qe=d+j+W*(K+1),it=d+(j+1)+W*(K+1),ct=d+(j+1)+W*K;l.push(be,qe,ct),l.push(qe,it,ct),G+=6}a.addGroup(f,G,S),f+=G,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Vs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function hn(n){let e={};for(let t=0;t<n.length;t++){let i=Vs(n[t]);for(let s in i)e[s]=i[s]}return e}function Jx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function yf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var z_={clone:Vs,merge:hn},Zx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zx,this.fragmentShader=Kx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=Jx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Qo=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rs=new P,Fg=new ue,Ug=new ue,tn=class extends Qo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ud*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mc*2*Math.atan(Math.tan(ud*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,Fg,Ug),t.subVectors(Ug,Fg)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ud*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tr=-90,Ar=1,vc=class extends nn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(Tr,Ar,e,t);s.layers=this.layers,this.add(s);let r=new tn(Tr,Ar,e,t);r.layers=this.layers,this.add(r);let o=new tn(Tr,Ar,e,t);o.layers=this.layers,this.add(o);let a=new tn(Tr,Ar,e,t);a.layers=this.layers,this.add(a);let l=new tn(Tr,Ar,e,t);l.layers=this.layers,this.add(l);let c=new tn(Tr,Ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Jo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ea=class extends gn{constructor(e=[],t=Bs,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xc=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ea(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ls(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:Vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:Hi});r.uniforms.tEquirect.value=t;let o=new Lt(s,r),a=t.minFilter;return t.minFilter===fs&&(t.minFilter=Nn),new vc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Et=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},jx={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Et;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var ta=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Je(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Hr=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},na=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pc,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new P,Gr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=di(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=bt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=di(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),s=bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),s=bt(s,this.array),r=bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Wr=class extends pi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cr,zo=new P,Rr=new P,Ir=new P,Pr=new ue,Vo=new ue,V_=new _t,jl=new P,Ho=new P,Ql=new P,kg=new ue,Nd=new ue,Bg=new ue,ia=class extends nn{constructor(e=new Wr){if(super(),this.isSprite=!0,this.type="Sprite",Cr===void 0){Cr=new zt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new na(t,5);Cr.setIndex([0,1,2,0,2,3]),Cr.setAttribute("position",new Gr(i,3,0,!1)),Cr.setAttribute("uv",new Gr(i,2,3,!1))}this.geometry=Cr,this.material=e,this.center=new ue(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rr.setFromMatrixScale(this.matrixWorld),V_.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ir.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rr.multiplyScalar(-Ir.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ec(jl.set(-.5,-.5,0),Ir,o,Rr,s,r),ec(Ho.set(.5,-.5,0),Ir,o,Rr,s,r),ec(Ql.set(.5,.5,0),Ir,o,Rr,s,r),kg.set(0,0),Nd.set(1,0),Bg.set(1,1);let a=e.ray.intersectTriangle(jl,Ho,Ql,!1,zo);if(a===null&&(ec(Ho.set(-.5,.5,0),Ir,o,Rr,s,r),Nd.set(0,1),a=e.ray.intersectTriangle(jl,Ql,Ho,!1,zo),a===null))return;let l=e.ray.origin.distanceTo(zo);l<e.near||l>e.far||t.push({distance:l,point:zo.clone(),uv:ki.getInterpolation(zo,jl,Ho,Ql,kg,Nd,Bg,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ec(n,e,t,i,s,r){Pr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Vo.x=r*Pr.x-s*Pr.y,Vo.y=s*Pr.x+r*Pr.y):Vo.copy(Pr),n.copy(e),n.x+=Vo.x,n.y+=Vo.y,n.applyMatrix4(V_)}var Ld=new P,Qx=new P,eb=new Ze,zn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ld.subVectors(i,t).cross(Qx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ld),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||eb.getNormalMatrix(e),s=this.coplanarPoint(Ld).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Rs=new Os,tb=new ue(.5,.5),tc=new P,Xr=class{constructor(e=new zn,t=new zn,i=new zn,s=new zn,r=new zn,o=new zn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ti,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],b=r[12],x=r[13],y=r[14],R=r[15];if(s[0].setComponents(c-o,f-h,p-m,R-b).normalize(),s[1].setComponents(c+o,f+h,p+m,R+b).normalize(),s[2].setComponents(c+a,f+u,p+_,R+x).normalize(),s[3].setComponents(c-a,f-u,p-_,R-x).normalize(),i)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,f-d,p-g,R-y).normalize();else if(s[4].setComponents(c-l,f-d,p-g,R-y).normalize(),t===ti)s[5].setComponents(c+l,f+d,p+g,R+y).normalize();else if(t===Jo)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){Rs.center.set(0,0,0);let t=tb.distanceTo(e.center);return Rs.radius=.7071067811865476+t,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(tc.x=s.normal.x>0?e.max.x:e.min.x,tc.y=s.normal.y>0?e.max.y:e.min.y,tc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var qr=class extends pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zg=new _t,Wd=new Br,nc=new Os,ic=new P,sa=class extends nn{constructor(e=new zt,t=new qr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),nc.copy(i.boundingSphere),nc.applyMatrix4(s),nc.radius+=r,e.ray.intersectsSphere(nc)===!1)return;zg.copy(s).invert(),Wd.copy(e.ray).applyMatrix4(zg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,_=f;m<_;m++){let g=c.getX(m);ic.fromBufferAttribute(u,g),Vg(ic,g,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,_=f;m<_;m++)ic.fromBufferAttribute(u,m),Vg(ic,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Vg(n,e,t,i,s,r,o){let a=Wd.distanceSqToPoint(n);if(a<t){let l=new P;Wd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Fs=class extends gn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ra=class extends gn{constructor(e,t,i=ps,s,r,o,a=Vn,l=Vn,c,h=Or,u=1){if(h!==Or&&h!==so)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new kr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},oa=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},aa=class n extends zt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,m=i*2+r,_=s+1,g=new P,p=new P;for(let b=0;b<=m;b++){let x=0,y=0,R=0,T=0;if(b<=i){let S=b/i,v=S*Math.PI/2;y=-h-e*Math.cos(v),R=e*Math.sin(v),T=-e*Math.cos(v),x=S*u}else if(b<=i+r){let S=(b-i)/r;y=-h+S*t,R=e,T=0,x=u+S*d}else{let S=(b-i-r)/i,v=S*Math.PI/2;y=h+e*Math.sin(v),R=e*Math.cos(v),T=e*Math.sin(v),x=u+d+S*u}let E=Math.max(0,Math.min(1,x/f)),C=0;b===0?C=.5/s:b===m&&(C=-.5/s);for(let S=0;S<=s;S++){let v=S/s,I=v*Math.PI*2,L=Math.sin(I),k=Math.cos(I);p.x=-R*k,p.y=y,p.z=R*L,a.push(p.x,p.y,p.z),g.set(-R*k,T,R*L),g.normalize(),l.push(g.x,g.y,g.z),c.push(v+C,E)}if(b>0){let S=(b-1)*_;for(let v=0;v<s;v++){let I=S+v,L=S+v+1,k=b*_+v,H=b*_+v+1;o.push(I,L,k),o.push(L,H,k)}}}this.setIndex(o),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var cs=class n extends zt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,_=[],g=i/2,p=0;b(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(d,3)),this.setAttribute("uv",new St(f,2));function b(){let y=new P,R=new P,T=0,E=(t-e)/i;for(let C=0;C<=r;C++){let S=[],v=C/r,I=v*(t-e)+e;for(let L=0;L<=s;L++){let k=L/s,H=k*l+a,W=Math.sin(H),X=Math.cos(H);R.x=I*W,R.y=-v*i+g,R.z=I*X,u.push(R.x,R.y,R.z),y.set(W,E,X).normalize(),d.push(y.x,y.y,y.z),f.push(k,1-v),S.push(m++)}_.push(S)}for(let C=0;C<s;C++)for(let S=0;S<r;S++){let v=_[S][C],I=_[S+1][C],L=_[S+1][C+1],k=_[S][C+1];(e>0||S!==0)&&(h.push(v,I,k),T+=3),(t>0||S!==r-1)&&(h.push(I,L,k),T+=3)}c.addGroup(p,T,0),p+=T}function x(y){let R=m,T=new ue,E=new P,C=0,S=y===!0?e:t,v=y===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,g*v,0),d.push(0,v,0),f.push(.5,.5),m++;let I=m;for(let L=0;L<=s;L++){let H=L/s*l+a,W=Math.cos(H),X=Math.sin(H);E.x=S*X,E.y=g*v,E.z=S*W,u.push(E.x,E.y,E.z),d.push(0,v,0),T.x=W*.5+.5,T.y=X*.5*v+.5,f.push(T.x,T.y),m++}for(let L=0;L<s;L++){let k=R+L,H=I+L;y===!0?h.push(H,H+1,k):h.push(H+1,H,k),C+=3}c.addGroup(p,C,y===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gi=class n extends cs{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ue:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new P,s=[],r=[],o=[],a=new P,l=new _t;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(rt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(rt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Yr=class extends Ln{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ue){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bc=class extends Yr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function vf(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var sc=new P,Od=new vf,Fd=new vf,Ud=new vf,Sc=class extends Ln{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new P){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(sc.subVectors(s[0],s[1]).add(s[0]),c=sc);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(sc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=sc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Od.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,_,g),Fd.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,_,g),Ud.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Od.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Fd.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ud.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Od.calc(l),Fd.calc(l),Ud.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Hg(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function nb(n,e){let t=1-n;return t*t*e}function ib(n,e){return 2*(1-n)*n*e}function sb(n,e){return n*n*e}function Xo(n,e,t,i){return nb(n,e)+ib(n,t)+sb(n,i)}function rb(n,e){let t=1-n;return t*t*t*e}function ob(n,e){let t=1-n;return 3*t*t*n*e}function ab(n,e){return 3*(1-n)*n*n*e}function lb(n,e){return n*n*n*e}function qo(n,e,t,i,s){return rb(n,e)+ob(n,t)+ab(n,i)+lb(n,s)}var la=class extends Ln{constructor(e=new ue,t=new ue,i=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ue){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(qo(e,s.x,r.x,o.x,a.x),qo(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mc=class extends Ln{constructor(e=new P,t=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(qo(e,s.x,r.x,o.x,a.x),qo(e,s.y,r.y,o.y,a.y),qo(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ca=class extends Ln{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wc=class extends Ln{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends Ln{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Xo(e,s.x,r.x,o.x),Xo(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ec=class extends Ln{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Xo(e,s.x,r.x,o.x),Xo(e,s.y,r.y,o.y),Xo(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Hg(a,l.x,c.x,h.x,u.x),Hg(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},Xd=Object.freeze({__proto__:null,ArcCurve:bc,CatmullRomCurve3:Sc,CubicBezierCurve:la,CubicBezierCurve3:Mc,EllipseCurve:Yr,LineCurve:ca,LineCurve3:wc,QuadraticBezierCurve:ha,QuadraticBezierCurve3:Ec,SplineCurve:ua}),Tc=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xd[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Xd[s.type]().fromJSON(s))}return this}},da=class extends Tc{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ca(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ha(this.currentPoint.clone(),new ue(e,t),new ue(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new la(this.currentPoint.clone(),new ue(e,t),new ue(i,s),new ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ua(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Yr(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},$r=class extends da{constructor(e){super(e),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new da().fromJSON(s))}return this}};function cb(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=H_(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=pb(n,e,r,t)),n.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=n[d],m=n[d+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return fa(r,o,t,a,l,c,0),o}function H_(n,e,t,i,s){let r;if(s===Eb(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Gg(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Gg(o/i|0,n[o],n[o+1],r);return r&&Jr(r,r.next)&&(ma(r),r=r.next),r}function Us(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Jr(t,t.next)||kt(t.prev,t,t.next)===0)){if(ma(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function fa(n,e,t,i,s,r,o){if(!n)return;!o&&r&&vb(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?ub(n,i,s,r):hb(n)){e.push(l.i,n.i,c.i),ma(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=db(Us(n),e),fa(n,e,t,i,s,r,2)):o===2&&fb(n,e,t,i,s,r):fa(Us(n),e,t,i,s,r,1);break}}}function hb(n){let e=n.prev,t=n,i=n.next;if(kt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Wo(s,a,r,l,o,c,m.x,m.y)&&kt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ub(n,e,t,i){let s=n.prev,r=n,o=n.next;if(kt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),m=Math.min(h,u,d),_=Math.max(a,l,c),g=Math.max(h,u,d),p=qd(f,m,e,t,i),b=qd(_,g,e,t,i),x=n.prevZ,y=n.nextZ;for(;x&&x.z>=p&&y&&y.z<=b;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Wo(a,h,l,u,c,d,x.x,x.y)&&kt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Wo(a,h,l,u,c,d,y.x,y.y)&&kt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Wo(a,h,l,u,c,d,x.x,x.y)&&kt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=b;){if(y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Wo(a,h,l,u,c,d,y.x,y.y)&&kt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function db(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Jr(i,s)&&W_(i,t,t.next,s)&&pa(i,s)&&pa(s,i)&&(e.push(i.i,t.i,s.i),ma(t),ma(t.next),t=n=s),t=t.next}while(t!==n);return Us(t)}function fb(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Sb(o,a)){let l=X_(o,a);o=Us(o,o.next),l=Us(l,l.next),fa(o,e,t,i,s,r,0),fa(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function pb(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=H_(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(bb(c))}s.sort(mb);for(let r=0;r<s.length;r++)t=gb(s[r],t);return t}function mb(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function gb(n,e){let t=_b(n,e);if(!t)return e;let i=X_(t,n);return Us(i,i.next),Us(t,t.next)}function _b(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Jr(n,t))return t;do{if(Jr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&G_(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);pa(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&yb(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function yb(n,e){return kt(n.prev,n,e.prev)<0&&kt(e.next,n,n.next)<0}function vb(n,e,t,i){let s=n;do s.z===0&&(s.z=qd(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,xb(s)}function xb(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function qd(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function bb(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function G_(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Wo(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&G_(n,e,t,i,s,r,o,a)}function Sb(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Mb(n,e)&&(pa(n,e)&&pa(e,n)&&wb(n,e)&&(kt(n.prev,n,e.prev)||kt(n,e.prev,e))||Jr(n,e)&&kt(n.prev,n,n.next)>0&&kt(e.prev,e,e.next)>0)}function kt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Jr(n,e){return n.x===e.x&&n.y===e.y}function W_(n,e,t,i){let s=oc(kt(n,e,t)),r=oc(kt(n,e,i)),o=oc(kt(t,i,n)),a=oc(kt(t,i,e));return!!(s!==r&&o!==a||s===0&&rc(n,t,e)||r===0&&rc(n,i,e)||o===0&&rc(t,n,i)||a===0&&rc(t,e,i))}function rc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function oc(n){return n>0?1:n<0?-1:0}function Mb(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&W_(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function pa(n,e){return kt(n.prev,n,n.next)<0?kt(n,e,n.next)>=0&&kt(n,n.prev,e)>=0:kt(n,e,n.prev)<0||kt(n,n.next,e)<0}function wb(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function X_(n,e){let t=Yd(n.i,n.x,n.y),i=Yd(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Gg(n,e,t,i){let s=Yd(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ma(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Yd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Eb(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var $d=class{static triangulate(e,t,i=2){return cb(e,t,i)}},Ps=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Wg(e),Xg(i,e);let o=e.length;t.forEach(Wg);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Xg(i,t[l]);let a=$d.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Wg(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Xg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ga=class n extends zt{constructor(e=new $r([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new St(s,3)),this.setAttribute("uv",new St(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Tb,x,y=!1,R,T,E,C;p&&(x=p.getSpacedPoints(h),y=!0,d=!1,R=p.computeFrenetFrames(h,!1),T=new P,E=new P,C=new P),d||(g=0,f=0,m=0,_=0);let S=a.extractPoints(c),v=S.shape,I=S.holes;if(!Ps.isClockWise(v)){v=v.reverse();for(let ie=0,Q=I.length;ie<Q;ie++){let Z=I[ie];Ps.isClockWise(Z)&&(I[ie]=Z.reverse())}}function k(ie){let Z=10000000000000001e-36,J=ie[0];for(let fe=1;fe<=ie.length;fe++){let re=fe%ie.length,pe=ie[re],Ye=pe.x-J.x,We=pe.y-J.y,A=Ye*Ye+We*We,M=Math.max(Math.abs(pe.x),Math.abs(pe.y),Math.abs(J.x),Math.abs(J.y)),U=Z*M*M;if(A<=U){ie.splice(re,1),fe--;continue}J=pe}}k(v),I.forEach(k);let H=I.length,W=v;for(let ie=0;ie<H;ie++){let Q=I[ie];v=v.concat(Q)}function X(ie,Q,Z){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(Q,Z)}let te=v.length;function G(ie,Q,Z){let J,fe,re,pe=ie.x-Q.x,Ye=ie.y-Q.y,We=Z.x-ie.x,A=Z.y-ie.y,M=pe*pe+Ye*Ye,U=pe*A-Ye*We;if(Math.abs(U)>Number.EPSILON){let q=Math.sqrt(M),ne=Math.sqrt(We*We+A*A),Y=Q.x-Ye/q,De=Q.y+pe/q,de=Z.x-A/ne,Re=Z.y+We/ne,Ie=((de-Y)*A-(Re-De)*We)/(pe*A-Ye*We);J=Y+pe*Ie-ie.x,fe=De+Ye*Ie-ie.y;let oe=J*J+fe*fe;if(oe<=2)return new ue(J,fe);re=Math.sqrt(oe/2)}else{let q=!1;pe>Number.EPSILON?We>Number.EPSILON&&(q=!0):pe<-Number.EPSILON?We<-Number.EPSILON&&(q=!0):Math.sign(Ye)===Math.sign(A)&&(q=!0),q?(J=-Ye,fe=pe,re=Math.sqrt(M)):(J=pe,fe=Ye,re=Math.sqrt(M/2))}return new ue(J/re,fe/re)}let B=[];for(let ie=0,Q=W.length,Z=Q-1,J=ie+1;ie<Q;ie++,Z++,J++)Z===Q&&(Z=0),J===Q&&(J=0),B[ie]=G(W[ie],W[Z],W[J]);let K=[],j,be=B.concat();for(let ie=0,Q=H;ie<Q;ie++){let Z=I[ie];j=[];for(let J=0,fe=Z.length,re=fe-1,pe=J+1;J<fe;J++,re++,pe++)re===fe&&(re=0),pe===fe&&(pe=0),j[J]=G(Z[J],Z[re],Z[pe]);K.push(j),be=be.concat(j)}let qe;if(g===0)qe=Ps.triangulateShape(W,I);else{let ie=[],Q=[];for(let Z=0;Z<g;Z++){let J=Z/g,fe=f*Math.cos(J*Math.PI/2),re=m*Math.sin(J*Math.PI/2)+_;for(let pe=0,Ye=W.length;pe<Ye;pe++){let We=X(W[pe],B[pe],re);Oe(We.x,We.y,-fe),J===0&&ie.push(We)}for(let pe=0,Ye=H;pe<Ye;pe++){let We=I[pe];j=K[pe];let A=[];for(let M=0,U=We.length;M<U;M++){let q=X(We[M],j[M],re);Oe(q.x,q.y,-fe),J===0&&A.push(q)}J===0&&Q.push(A)}}qe=Ps.triangulateShape(ie,Q)}let it=qe.length,ct=m+_;for(let ie=0;ie<te;ie++){let Q=d?X(v[ie],be[ie],ct):v[ie];y?(E.copy(R.normals[0]).multiplyScalar(Q.x),T.copy(R.binormals[0]).multiplyScalar(Q.y),C.copy(x[0]).add(E).add(T),Oe(C.x,C.y,C.z)):Oe(Q.x,Q.y,0)}for(let ie=1;ie<=h;ie++)for(let Q=0;Q<te;Q++){let Z=d?X(v[Q],be[Q],ct):v[Q];y?(E.copy(R.normals[ie]).multiplyScalar(Z.x),T.copy(R.binormals[ie]).multiplyScalar(Z.y),C.copy(x[ie]).add(E).add(T),Oe(C.x,C.y,C.z)):Oe(Z.x,Z.y,u/h*ie)}for(let ie=g-1;ie>=0;ie--){let Q=ie/g,Z=f*Math.cos(Q*Math.PI/2),J=m*Math.sin(Q*Math.PI/2)+_;for(let fe=0,re=W.length;fe<re;fe++){let pe=X(W[fe],B[fe],J);Oe(pe.x,pe.y,u+Z)}for(let fe=0,re=I.length;fe<re;fe++){let pe=I[fe];j=K[fe];for(let Ye=0,We=pe.length;Ye<We;Ye++){let A=X(pe[Ye],j[Ye],J);y?Oe(A.x,A.y+x[h-1].y,x[h-1].x+Z):Oe(A.x,A.y,u+Z)}}}$(),se();function $(){let ie=s.length/3;if(d){let Q=0,Z=te*Q;for(let J=0;J<it;J++){let fe=qe[J];Ce(fe[2]+Z,fe[1]+Z,fe[0]+Z)}Q=h+g*2,Z=te*Q;for(let J=0;J<it;J++){let fe=qe[J];Ce(fe[0]+Z,fe[1]+Z,fe[2]+Z)}}else{for(let Q=0;Q<it;Q++){let Z=qe[Q];Ce(Z[2],Z[1],Z[0])}for(let Q=0;Q<it;Q++){let Z=qe[Q];Ce(Z[0]+te*h,Z[1]+te*h,Z[2]+te*h)}}i.addGroup(ie,s.length/3-ie,0)}function se(){let ie=s.length/3,Q=0;Ee(W,Q),Q+=W.length;for(let Z=0,J=I.length;Z<J;Z++){let fe=I[Z];Ee(fe,Q),Q+=fe.length}i.addGroup(ie,s.length/3-ie,1)}function Ee(ie,Q){let Z=ie.length;for(;--Z>=0;){let J=Z,fe=Z-1;fe<0&&(fe=ie.length-1);for(let re=0,pe=h+g*2;re<pe;re++){let Ye=te*re,We=te*(re+1),A=Q+J+Ye,M=Q+fe+Ye,U=Q+fe+We,q=Q+J+We;ot(A,M,U,q)}}}function Oe(ie,Q,Z){l.push(ie),l.push(Q),l.push(Z)}function Ce(ie,Q,Z){Ct(ie),Ct(Q),Ct(Z);let J=s.length/3,fe=b.generateTopUV(i,s,J-3,J-2,J-1);D(fe[0]),D(fe[1]),D(fe[2])}function ot(ie,Q,Z,J){Ct(ie),Ct(Q),Ct(J),Ct(Q),Ct(Z),Ct(J);let fe=s.length/3,re=b.generateSideWallUV(i,s,fe-6,fe-3,fe-2,fe-1);D(re[0]),D(re[1]),D(re[3]),D(re[1]),D(re[2]),D(re[3])}function Ct(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function D(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Ab(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Xd[s.type]().fromJSON(s)),new n(i,e.options)}},Tb={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ue(r,o),new ue(a,l),new ue(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],_=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ue(o,1-l),new ue(c,1-u),new ue(d,1-m),new ue(_,1-p)]:[new ue(a,1-l),new ue(h,1-u),new ue(f,1-m),new ue(g,1-p)]}};function Ab(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var hs=class n extends zt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let b=p*d-o;for(let x=0;x<c;x++){let y=x*u-r;m.push(y,-b,0),_.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let x=b+c*p,y=b+c*(p+1),R=b+1+c*(p+1),T=b+1+c*p;f.push(x,y,T),f.push(y,R,T)}this.setIndex(f),this.setAttribute("position",new St(m,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},_a=class n extends zt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new P,m=new ue;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let p=r+g/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<s;_++){let g=_*(i+1);for(let p=0;p<i;p++){let b=p+g,x=b,y=b+i+1,R=b+i+2,T=b+1;a.push(x,y,T),a.push(y,R,T)}}this.setIndex(a),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var _i=class n extends zt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,d=new P,f=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){let b=[],x=p/i,y=0;p===0&&o===0?y=.5/t:p===i&&l===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){let T=R/t;u.x=-e*Math.cos(s+T*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(s+T*r)*Math.sin(o+x*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(T+y,1-x),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){let x=h[p][b+1],y=h[p][b],R=h[p+1][b],T=h[p+1][b+1];(p!==0||o>0)&&f.push(x,y,T),(p!==i-1||l<Math.PI)&&f.push(y,R,T)}this.setIndex(f),this.setAttribute("position",new St(m,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Zr=class n extends zt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new P,u=new P,d=new P;for(let f=0;f<=i;f++)for(let m=0;m<=s;m++){let _=m/s*r,g=f/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){let _=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,b=(s+1)*f+m;o.push(_,g,b),o.push(g,p,b)}this.setIndex(o),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var yi=class extends pi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pf,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ac=class extends pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=A_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cc=class extends pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ac(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Cb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ks=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rc=class extends ks{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zd,endingEnd:zd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vd:r=e,a=2*t-i;break;case Hd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Vd:o=e,l=2*i-t;break;case Hd:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(s-t),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,b=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,x=(-1-f)*g+(1.5+f)*_+.5*m,y=f*g-f*_;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+b*o[c+R]+x*o[l+R]+y*o[u+R];return r}},Ic=class extends ks{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Pc=class extends ks{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},On=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ac(t,this.TimeBufferType),this.values=ac(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ac(e.times,Array),values:ac(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Yo:t=this.InterpolantFactoryMethodDiscrete;break;case fc:t=this.InterpolantFactoryMethodLinear;break;case lc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return fc;case this.InterpolantFactoryMethodSmooth:return lc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Cb(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===lc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let _=t[u+m];if(_!==t[d+m]||_!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=fc;var us=class extends On{constructor(e,t,i){super(e,t,i)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Yo;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Dc=class extends On{constructor(e,t,i,s){super(e,t,i,s)}};Dc.prototype.ValueTypeName="color";var Nc=class extends On{constructor(e,t,i,s){super(e,t,i,s)}};Nc.prototype.ValueTypeName="number";var Lc=class extends ks{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)ii.slerpFlat(r,0,o,c-a,o,c,l);return r}},ya=class extends On{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Lc(this.times,this.values,this.getValueSize(),e)}};ya.prototype.ValueTypeName="quaternion";ya.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends On{constructor(e,t,i){super(e,t,i)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Yo;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Oc=class extends On{constructor(e,t,i,s){super(e,t,i,s)}};Oc.prototype.ValueTypeName="vector";var cc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Fc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},q_=new Fc,Kr=class{constructor(e){this.manager=e!==void 0?e:q_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dr=new WeakMap,Uc=class extends Kr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=cc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Dr.get(o);u===void 0&&(u=[],Dr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Fr("img");function l(){h(),t&&t(this);let u=Dr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Dr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),cc.remove(`image:${e}`);let d=Dr.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}Dr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),cc.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var va=class extends Kr{constructor(e){super(e)}load(e,t,i,s){let r=new gn,o=new Uc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},jr=class extends nn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Qr=class extends jr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},kd=new _t,qg=new P,Yg=new P,kc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xr,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;qg.setFromMatrixPosition(e.matrixWorld),t.position.copy(qg),Yg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yg),t.updateMatrixWorld(),kd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kd,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(kd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var $g=new _t,Go=new P,Bd=new P,Jd=class extends kc{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ue(4,2),this._viewportCount=6,this._viewports=[new yt(2,1,1,1),new yt(0,1,1,1),new yt(3,1,1,1),new yt(1,1,1,1),new yt(3,0,1,1),new yt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Go.setFromMatrixPosition(e.matrixWorld),i.position.copy(Go),Bd.copy(i.position),Bd.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Bd),i.updateMatrixWorld(),s.makeTranslation(-Go.x,-Go.y,-Go.z),$g.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix($g,i.coordinateSystem,i.reversedDepth)}},xa=class extends jr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Jd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ba=class extends Qo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zd=class extends kc{constructor(){super(new ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},eo=class extends jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Zd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Bc=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var xf="\\[\\]\\.:\\/",Rb=new RegExp("["+xf+"]","g"),bf="[^"+xf+"]",Ib="[^"+xf.replace("\\.","")+"]",Pb=/((?:WC+[\/:])*)/.source.replace("WC",bf),Db=/(WCOD+)?/.source.replace("WCOD",Ib),Nb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bf),Lb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bf),Ob=new RegExp("^"+Pb+Db+Nb+Lb+"$"),Fb=["material","materials","bones","map"],Kd=class{constructor(e,t,i){let s=i||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Pt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rb,"")}static parseTrackName(e){let t=Ob.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Fb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=Kd;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var XR=new Float32Array(1);var Jg=new _t,Sa=class{constructor(e,t,i=0,s=1/0){this.ray=new Br(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Jg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jg),this}intersectObject(e,t=!0,i=[]){return jd(e,this,i,t),i.sort(Zg),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)jd(e[s],this,i,t);return i.sort(Zg),i}};function Zg(n,e){return n.distance-e.distance}function jd(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)jd(r[o],e,t,!0)}}function Sf(n,e,t,i){let s=Ub(i);switch(t){case hf:return n*e;case df:return n*e/s.components*s.byteLength;case th:return n*e/s.components*s.byteLength;case ff:return n*e*2/s.components*s.byteLength;case nh:return n*e*2/s.components*s.byteLength;case uf:return n*e*3/s.components*s.byteLength;case Gn:return n*e*4/s.components*s.byteLength;case ih:return n*e*4/s.components*s.byteLength;case Ea:case Ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Aa:case Ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rh:case ah:return Math.max(n,16)*Math.max(e,8)/4;case sh:case oh:return Math.max(n,8)*Math.max(e,8)/2;case lh:case ch:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case fh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ph:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case mh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case gh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case _h:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case vh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case xh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case bh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Mh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case wh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Eh:case Th:case Ah:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ch:case Rh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ih:case Ph:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ub(n){switch(n){case ri:case of:return{byteLength:1,components:1};case to:case af:case no:return{byteLength:2,components:1};case Qc:case eh:return{byteLength:2,components:4};case ps:case jc:case bi:return{byteLength:4,components:1};case lf:case cf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function g0(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Gb(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let _=u[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Wb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xb=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,qb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$b=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Kb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Qb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nS=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iS=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,sS=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,rS=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,oS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,aS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,uS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dS=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,fS=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,pS=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,mS=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,gS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_S=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xS="gl_FragColor = linearToOutputTexel( gl_FragColor );",bS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,SS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,MS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wS=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ES=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,TS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,AS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,CS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,RS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,IS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,PS=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,DS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,NS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,LS=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,OS=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,FS=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,US=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kS=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,BS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zS=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,VS=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,HS=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,GS=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,WS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,XS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,YS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$S=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,JS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ZS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,KS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,QS=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rM=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,oM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,lM=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,cM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dM=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,fM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_M=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,vM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,SM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,MM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,EM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,TM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,AM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,CM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,RM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,IM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,PM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,DM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,NM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,LM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,OM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,FM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,UM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,kM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,BM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,zM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,VM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,HM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,GM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,WM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$M=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ZM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,KM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,jM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,QM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ew=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tw=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,nw=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,iw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,sw=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rw=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ow=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aw=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,lw=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cw=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,hw=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,uw=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dw=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fw=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,pw=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mw=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gw=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_w=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,yw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vw=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xw=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,bw=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,je={alphahash_fragment:Wb,alphahash_pars_fragment:Xb,alphamap_fragment:qb,alphamap_pars_fragment:Yb,alphatest_fragment:$b,alphatest_pars_fragment:Jb,aomap_fragment:Zb,aomap_pars_fragment:Kb,batching_pars_vertex:jb,batching_vertex:Qb,begin_vertex:eS,beginnormal_vertex:tS,bsdfs:nS,iridescence_fragment:iS,bumpmap_pars_fragment:sS,clipping_planes_fragment:rS,clipping_planes_pars_fragment:oS,clipping_planes_pars_vertex:aS,clipping_planes_vertex:lS,color_fragment:cS,color_pars_fragment:hS,color_pars_vertex:uS,color_vertex:dS,common:fS,cube_uv_reflection_fragment:pS,defaultnormal_vertex:mS,displacementmap_pars_vertex:gS,displacementmap_vertex:_S,emissivemap_fragment:yS,emissivemap_pars_fragment:vS,colorspace_fragment:xS,colorspace_pars_fragment:bS,envmap_fragment:SS,envmap_common_pars_fragment:MS,envmap_pars_fragment:wS,envmap_pars_vertex:ES,envmap_physical_pars_fragment:FS,envmap_vertex:TS,fog_vertex:AS,fog_pars_vertex:CS,fog_fragment:RS,fog_pars_fragment:IS,gradientmap_pars_fragment:PS,lightmap_pars_fragment:DS,lights_lambert_fragment:NS,lights_lambert_pars_fragment:LS,lights_pars_begin:OS,lights_toon_fragment:US,lights_toon_pars_fragment:kS,lights_phong_fragment:BS,lights_phong_pars_fragment:zS,lights_physical_fragment:VS,lights_physical_pars_fragment:HS,lights_fragment_begin:GS,lights_fragment_maps:WS,lights_fragment_end:XS,logdepthbuf_fragment:qS,logdepthbuf_pars_fragment:YS,logdepthbuf_pars_vertex:$S,logdepthbuf_vertex:JS,map_fragment:ZS,map_pars_fragment:KS,map_particle_fragment:jS,map_particle_pars_fragment:QS,metalnessmap_fragment:eM,metalnessmap_pars_fragment:tM,morphinstance_vertex:nM,morphcolor_vertex:iM,morphnormal_vertex:sM,morphtarget_pars_vertex:rM,morphtarget_vertex:oM,normal_fragment_begin:aM,normal_fragment_maps:lM,normal_pars_fragment:cM,normal_pars_vertex:hM,normal_vertex:uM,normalmap_pars_fragment:dM,clearcoat_normal_fragment_begin:fM,clearcoat_normal_fragment_maps:pM,clearcoat_pars_fragment:mM,iridescence_pars_fragment:gM,opaque_fragment:_M,packing:yM,premultiplied_alpha_fragment:vM,project_vertex:xM,dithering_fragment:bM,dithering_pars_fragment:SM,roughnessmap_fragment:MM,roughnessmap_pars_fragment:wM,shadowmap_pars_fragment:EM,shadowmap_pars_vertex:TM,shadowmap_vertex:AM,shadowmask_pars_fragment:CM,skinbase_vertex:RM,skinning_pars_vertex:IM,skinning_vertex:PM,skinnormal_vertex:DM,specularmap_fragment:NM,specularmap_pars_fragment:LM,tonemapping_fragment:OM,tonemapping_pars_fragment:FM,transmission_fragment:UM,transmission_pars_fragment:kM,uv_pars_fragment:BM,uv_pars_vertex:zM,uv_vertex:VM,worldpos_vertex:HM,background_vert:GM,background_frag:WM,backgroundCube_vert:XM,backgroundCube_frag:qM,cube_vert:YM,cube_frag:$M,depth_vert:JM,depth_frag:ZM,distanceRGBA_vert:KM,distanceRGBA_frag:jM,equirect_vert:QM,equirect_frag:ew,linedashed_vert:tw,linedashed_frag:nw,meshbasic_vert:iw,meshbasic_frag:sw,meshlambert_vert:rw,meshlambert_frag:ow,meshmatcap_vert:aw,meshmatcap_frag:lw,meshnormal_vert:cw,meshnormal_frag:hw,meshphong_vert:uw,meshphong_frag:dw,meshphysical_vert:fw,meshphysical_frag:pw,meshtoon_vert:mw,meshtoon_frag:gw,points_vert:_w,points_frag:yw,shadow_vert:vw,shadow_frag:xw,sprite_vert:bw,sprite_frag:Sw},ge={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Si={basic:{uniforms:hn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:hn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Je(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:hn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:hn([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:hn([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Je(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:hn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:hn([ge.points,ge.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:hn([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:hn([ge.common,ge.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:hn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:hn([ge.sprite,ge.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:hn([ge.common,ge.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:hn([ge.lights,ge.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Si.physical={uniforms:hn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Dh={r:0,b:0,g:0},Hs=new Mn,Mw=new _t;function ww(n,e,t,i,s,r,o){let a=new Je(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y)),y}function _(x){let y=!1,R=m(x);R===null?p(a,l):R&&R.isColor&&(p(R,1),y=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,y){let R=m(y);R&&(R.isCubeTexture||R.mapping===Ma)?(h===void 0&&(h=new Lt(new ls(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:Vs(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Hs.copy(y.backgroundRotation),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Mw.makeRotationFromEuler(Hs)),h.material.toneMapped=ht.getTransfer(R.colorSpace)!==vt,(u!==R||d!==R.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,f=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Lt(new hs(2,2),new si({name:"BackgroundMaterial",uniforms:Vs(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ht.getTransfer(R.colorSpace)!==vt,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=R,d=R.version,f=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,y){x.getRGB(Dh,yf(n)),i.buffers.color.setClear(Dh.r,Dh.g,Dh.b,y,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:_,addToRenderList:g,dispose:b}}function Ew(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(v,I,L,k,H){let W=!1,X=u(k,L,I);r!==X&&(r=X,c(r.object)),W=f(v,k,L,H),W&&m(v,k,L,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(v,I,L,k),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function u(v,I,L){let k=L.wireframe===!0,H=i[v.id];H===void 0&&(H={},i[v.id]=H);let W=H[I.id];W===void 0&&(W={},H[I.id]=W);let X=W[k];return X===void 0&&(X=d(l()),W[k]=X),X}function d(v){let I=[],L=[],k=[];for(let H=0;H<t;H++)I[H]=0,L[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:k,object:v,attributes:{},index:null}}function f(v,I,L,k){let H=r.attributes,W=I.attributes,X=0,te=L.getAttributes();for(let G in te)if(te[G].location>=0){let K=H[G],j=W[G];if(j===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(j=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(j=v.instanceColor)),K===void 0||K.attribute!==j||j&&K.data!==j.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function m(v,I,L,k){let H={},W=I.attributes,X=0,te=L.getAttributes();for(let G in te)if(te[G].location>=0){let K=W[G];K===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(K=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(K=v.instanceColor));let j={};j.attribute=K,K&&K.data&&(j.data=K.data),H[G]=j,X++}r.attributes=H,r.attributesNum=X,r.index=k}function _(){let v=r.newAttributes;for(let I=0,L=v.length;I<L;I++)v[I]=0}function g(v){p(v,0)}function p(v,I){let L=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;L[v]=1,k[v]===0&&(n.enableVertexAttribArray(v),k[v]=1),H[v]!==I&&(n.vertexAttribDivisor(v,I),H[v]=I)}function b(){let v=r.newAttributes,I=r.enabledAttributes;for(let L=0,k=I.length;L<k;L++)I[L]!==v[L]&&(n.disableVertexAttribArray(L),I[L]=0)}function x(v,I,L,k,H,W,X){X===!0?n.vertexAttribIPointer(v,I,L,H,W):n.vertexAttribPointer(v,I,L,k,H,W)}function y(v,I,L,k){_();let H=k.attributes,W=L.getAttributes(),X=I.defaultAttributeValues;for(let te in W){let G=W[te];if(G.location>=0){let B=H[te];if(B===void 0&&(te==="instanceMatrix"&&v.instanceMatrix&&(B=v.instanceMatrix),te==="instanceColor"&&v.instanceColor&&(B=v.instanceColor)),B!==void 0){let K=B.normalized,j=B.itemSize,be=e.get(B);if(be===void 0)continue;let qe=be.buffer,it=be.type,ct=be.bytesPerElement,$=it===n.INT||it===n.UNSIGNED_INT||B.gpuType===jc;if(B.isInterleavedBufferAttribute){let se=B.data,Ee=se.stride,Oe=B.offset;if(se.isInstancedInterleavedBuffer){for(let Ce=0;Ce<G.locationSize;Ce++)p(G.location+Ce,se.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ce=0;Ce<G.locationSize;Ce++)g(G.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,qe);for(let Ce=0;Ce<G.locationSize;Ce++)x(G.location+Ce,j/G.locationSize,it,K,Ee*ct,(Oe+j/G.locationSize*Ce)*ct,$)}else{if(B.isInstancedBufferAttribute){for(let se=0;se<G.locationSize;se++)p(G.location+se,B.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let se=0;se<G.locationSize;se++)g(G.location+se);n.bindBuffer(n.ARRAY_BUFFER,qe);for(let se=0;se<G.locationSize;se++)x(G.location+se,j/G.locationSize,it,K,j*ct,j/G.locationSize*se*ct,$)}}else if(X!==void 0){let K=X[te];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(G.location,K);break;case 3:n.vertexAttrib3fv(G.location,K);break;case 4:n.vertexAttrib4fv(G.location,K);break;default:n.vertexAttrib1fv(G.location,K)}}}}b()}function R(){C();for(let v in i){let I=i[v];for(let L in I){let k=I[L];for(let H in k)h(k[H].object),delete k[H];delete I[L]}delete i[v]}}function T(v){if(i[v.id]===void 0)return;let I=i[v.id];for(let L in I){let k=I[L];for(let H in k)h(k[H].object),delete k[H];delete I[L]}delete i[v.id]}function E(v){for(let I in i){let L=i[I];if(L[v.id]===void 0)continue;let k=L[v.id];for(let H in k)h(k[H].object),delete k[H];delete L[v.id]}}function C(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:g,disableUnusedAttributes:b}}function Tw(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Aw(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Gn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===no&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ri&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==bi&&!C)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:R,maxSamples:T}}function Cw(n){let e=this,t=null,i=0,s=!1,r=!1,o=new zn,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let b=r?0:i,x=b*4,y=p.clippingState||null;l.value=y,y=h(m,d,x,f);for(let R=0;R!==x;++R)y[R]=t[R];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=f+_*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,y=f;x!==_;++x,y+=4)o.copy(u[x]).applyMatrix4(b,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Rw(n){let e=new WeakMap;function t(o,a){return a===Jc?o.mapping=Bs:a===Zc&&(o.mapping=zs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Jc||a===Zc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new xc(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var oo=4,Y_=[.125,.215,.35,.446,.526,.582],Xs=20,Mf=new ba,$_=new Je,wf=null,Ef=0,Tf=0,Af=!1,Ws=(1+Math.sqrt(5))/2,ro=1/Ws,J_=[new P(-Ws,ro,0),new P(Ws,ro,0),new P(-ro,0,Ws),new P(ro,0,Ws),new P(0,Ws,-ro),new P(0,Ws,ro),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Iw=new P,Oh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Iw}=r;wf=this._renderer.getRenderTarget(),Ef=this._renderer.getActiveCubeFace(),Tf=this._renderer.getActiveMipmapLevel(),Af=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=j_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=K_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wf,Ef,Tf),this._renderer.xr.enabled=Af,e.scissorTest=!1,Nh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bs||e.mapping===zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wf=this._renderer.getRenderTarget(),Ef=this._renderer.getActiveCubeFace(),Tf=this._renderer.getActiveMipmapLevel(),Af=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:no,format:Gn,colorSpace:Ls,depthBuffer:!1},s=Z_(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Z_(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Pw(r)),this._blurMaterial=Dw(r,e,t)}return s}_compileMaterial(e){let t=new Lt(this._lodPlanes[0],e);this._renderer.compile(t,Mf)}_sceneToCubeUV(e,t,i,s,r){let l=new tn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor($_),u.toneMapping=Gi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new mi({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),g=new Lt(new ls,_),p=!1,b=e.background;b?b.isColor&&(_.color.copy(b),e.background=null,p=!0):(_.color.copy($_),p=!0);for(let x=0;x<6;x++){let y=x%3;y===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):y===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));let R=this._cubeSize;Nh(s,y*R,x>2?R:0,R,R),u.setRenderTarget(s),p&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=b}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Bs||e.mapping===zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=j_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=K_());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Nh(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Mf)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=J_[(s-r-1)%J_.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Lt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Xs-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Xs;g>Xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Xs}`);let p=[],b=0;for(let E=0;E<Xs;++E){let C=E/_,S=Math.exp(-C*C/2);p.push(S),E===0?b+=S:E<g&&(b+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/b;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=m,d.mipInt.value=x-i;let y=this._sizeLods[s],R=3*y*(s>x-oo?s-x+oo:0),T=4*(this._cubeSize-y);Nh(t,R,T,3*y,2*y),l.setRenderTarget(t),l.render(u,Mf)}};function Pw(n){let e=[],t=[],i=[],s=n,r=n-oo+1+Y_.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-oo?l=Y_[o-n+oo-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,b=new Float32Array(_*m*f),x=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let T=0;T<f;T++){let E=T%3*2/3-1,C=T>2?0:-1,S=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];b.set(S,_*m*T),x.set(d,g*m*T);let v=[T,T,T,T,T,T];y.set(v,p*m*T)}let R=new zt;R.setAttribute("position",new Nt(b,_)),R.setAttribute("uv",new Nt(x,g)),R.setAttribute("faceIndex",new Nt(y,p)),e.push(R),s>oo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Z_(n,e,t){let i=new Hn(n,e,t);return i.texture.mapping=Ma,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Nh(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Dw(n,e,t){let i=new Float32Array(Xs),s=new P(0,1,0);return new si({name:"SphericalGaussianBlur",defines:{n:Xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function K_(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function j_(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Uf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Nw(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Jc||l===Zc,h=l===Bs||l===zs;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Oh(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Oh(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Lw(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ur("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ow(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,m=u.attributes.position,_=0;if(f!==null){let b=f.array;_=f.version;for(let x=0,y=b.length;x<y;x+=3){let R=b[x+0],T=b[x+1],E=b[x+2];d.push(R,T,T,E,E,R)}}else if(m!==void 0){let b=m.array;_=m.version;for(let x=0,y=b.length/3-1;x<y;x+=3){let R=x+0,T=x+1,E=x+2;d.push(R,T,T,E,E,R)}}else return;let g=new(_f(d)?jo:Ko)(d,1);g.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Fw(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function c(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,d*o,m),t.update(f,i,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,i,1)}function u(d,f,m,_){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,m);let p=0;for(let b=0;b<m;b++)p+=f[b]*_[b];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Uw(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function kw(n,e,t){let i=new WeakMap,s=new yt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let S=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],x=0;f===!0&&(x=1),m===!0&&(x=2),_===!0&&(x=3);let y=a.attributes.position.count*x,R=1;y>e.maxTextureSize&&(R=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*R*4*u),E=new Zo(T,y,R,u);E.type=bi,E.needsUpdate=!0;let C=x*4;for(let v=0;v<u;v++){let I=g[v],L=p[v],k=b[v],H=y*R*4*v;for(let W=0;W<I.count;W++){let X=W*C;f===!0&&(s.fromBufferAttribute(I,W),T[H+X+0]=s.x,T[H+X+1]=s.y,T[H+X+2]=s.z,T[H+X+3]=0),m===!0&&(s.fromBufferAttribute(L,W),T[H+X+4]=s.x,T[H+X+5]=s.y,T[H+X+6]=s.z,T[H+X+7]=0),_===!0&&(s.fromBufferAttribute(k,W),T[H+X+8]=s.x,T[H+X+9]=s.y,T[H+X+10]=s.z,T[H+X+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new ue(y,R)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Bw(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var _0=new gn,Q_=new ra(1,1),y0=new Zo,v0=new yc,x0=new ea,e0=[],t0=[],n0=new Float32Array(16),i0=new Float32Array(9),s0=new Float32Array(4);function lo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=e0[s];if(r===void 0&&(r=new Float32Array(s),e0[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Uh(n,e){let t=t0[e];t===void 0&&(t=new Int32Array(e),t0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function zw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Vw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2fv(this.addr,e),Zt(t,e)}}function Hw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;n.uniform3fv(this.addr,e),Zt(t,e)}}function Gw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4fv(this.addr,e),Zt(t,e)}}function Ww(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Jt(t,i))return;s0.set(i),n.uniformMatrix2fv(this.addr,!1,s0),Zt(t,i)}}function Xw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Jt(t,i))return;i0.set(i),n.uniformMatrix3fv(this.addr,!1,i0),Zt(t,i)}}function qw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Jt(t,i))return;n0.set(i),n.uniformMatrix4fv(this.addr,!1,n0),Zt(t,i)}}function Yw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function $w(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2iv(this.addr,e),Zt(t,e)}}function Jw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3iv(this.addr,e),Zt(t,e)}}function Zw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4iv(this.addr,e),Zt(t,e)}}function Kw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function jw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2uiv(this.addr,e),Zt(t,e)}}function Qw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3uiv(this.addr,e),Zt(t,e)}}function e1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4uiv(this.addr,e),Zt(t,e)}}function t1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Q_.compareFunction=mf,r=Q_):r=_0,t.setTexture2D(e||r,s)}function n1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||v0,s)}function i1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||x0,s)}function s1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||y0,s)}function r1(n){switch(n){case 5126:return zw;case 35664:return Vw;case 35665:return Hw;case 35666:return Gw;case 35674:return Ww;case 35675:return Xw;case 35676:return qw;case 5124:case 35670:return Yw;case 35667:case 35671:return $w;case 35668:case 35672:return Jw;case 35669:case 35673:return Zw;case 5125:return Kw;case 36294:return jw;case 36295:return Qw;case 36296:return e1;case 35678:case 36198:case 36298:case 36306:case 35682:return t1;case 35679:case 36299:case 36307:return n1;case 35680:case 36300:case 36308:case 36293:return i1;case 36289:case 36303:case 36311:case 36292:return s1}}function o1(n,e){n.uniform1fv(this.addr,e)}function a1(n,e){let t=lo(e,this.size,2);n.uniform2fv(this.addr,t)}function l1(n,e){let t=lo(e,this.size,3);n.uniform3fv(this.addr,t)}function c1(n,e){let t=lo(e,this.size,4);n.uniform4fv(this.addr,t)}function h1(n,e){let t=lo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function u1(n,e){let t=lo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function d1(n,e){let t=lo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function f1(n,e){n.uniform1iv(this.addr,e)}function p1(n,e){n.uniform2iv(this.addr,e)}function m1(n,e){n.uniform3iv(this.addr,e)}function g1(n,e){n.uniform4iv(this.addr,e)}function _1(n,e){n.uniform1uiv(this.addr,e)}function y1(n,e){n.uniform2uiv(this.addr,e)}function v1(n,e){n.uniform3uiv(this.addr,e)}function x1(n,e){n.uniform4uiv(this.addr,e)}function b1(n,e,t){let i=this.cache,s=e.length,r=Uh(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||_0,r[o])}function S1(n,e,t){let i=this.cache,s=e.length,r=Uh(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||v0,r[o])}function M1(n,e,t){let i=this.cache,s=e.length,r=Uh(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||x0,r[o])}function w1(n,e,t){let i=this.cache,s=e.length,r=Uh(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||y0,r[o])}function E1(n){switch(n){case 5126:return o1;case 35664:return a1;case 35665:return l1;case 35666:return c1;case 35674:return h1;case 35675:return u1;case 35676:return d1;case 5124:case 35670:return f1;case 35667:case 35671:return p1;case 35668:case 35672:return m1;case 35669:case 35673:return g1;case 5125:return _1;case 36294:return y1;case 36295:return v1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return b1;case 35679:case 36299:case 36307:return S1;case 35680:case 36300:case 36308:case 36293:return M1;case 36289:case 36303:case 36311:case 36292:return w1}}var Rf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=r1(t.type)}},If=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=E1(t.type)}},Pf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Cf=/(\w+)(\])?(\[|\.)?/g;function r0(n,e){n.seq.push(e),n.map[e.id]=e}function T1(n,e,t){let i=n.name,s=i.length;for(Cf.lastIndex=0;;){let r=Cf.exec(i),o=Cf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){r0(t,c===void 0?new Rf(a,n,e):new If(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Pf(a),r0(t,u)),t=u}}}var ao=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);T1(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function o0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var A1=37297,C1=0;function R1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var a0=new Ze;function I1(n){ht._getMatrix(a0,ht.workingColorSpace,n);let e=`mat3( ${a0.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case $o:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function l0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+R1(n.getShaderSource(e),a)}else return r}function P1(n,e){let t=I1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function D1(n,e){let t;switch(e){case v_:t="Linear";break;case x_:t="Reinhard";break;case b_:t="Cineon";break;case S_:t="ACESFilmic";break;case w_:t="AgX";break;case E_:t="Neutral";break;case M_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Lh=new P;function N1(){ht.getLuminanceCoefficients(Lh);let n=Lh.x.toFixed(4),e=Lh.y.toFixed(4),t=Lh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function O1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function F1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ra(n){return n!==""}function c0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function h0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var U1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Df(n){return n.replace(U1,B1)}var k1=new Map;function B1(n,e){let t=je[e];if(t===void 0){let i=k1.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Df(t)}var z1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function u0(n){return n.replace(z1,V1)}function V1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function d0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function H1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ef?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===zc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===vi&&(e="SHADOWMAP_TYPE_VSM"),e}function G1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Bs:case zs:e="ENVMAP_TYPE_CUBE";break;case Ma:e="ENVMAP_TYPE_CUBE_UV";break}return e}function W1(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===zs&&(e="ENVMAP_MODE_REFRACTION"),e}function X1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case $c:e="ENVMAP_BLENDING_MULTIPLY";break;case __:e="ENVMAP_BLENDING_MIX";break;case y_:e="ENVMAP_BLENDING_ADD";break}return e}function q1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Y1(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=H1(t),c=G1(t),h=W1(t),u=X1(t),d=q1(t),f=L1(t),m=O1(r),_=s.createProgram(),g,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ra).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ra).join(`
`),p.length>0&&(p+=`
`)):(g=[d0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),p=[d0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?je.tonemapping_pars_fragment:"",t.toneMapping!==Gi?D1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,P1("linearToOutputTexel",t.outputColorSpace),N1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ra).join(`
`)),o=Df(o),o=c0(o,t),o=h0(o,t),a=Df(a),a=c0(a,t),a=h0(a,t),o=u0(o),a=u0(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=b+g+o,y=b+p+a,R=o0(s,s.VERTEX_SHADER,x),T=o0(s,s.FRAGMENT_SHADER,y);s.attachShader(_,R),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(I){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(R)||"",H=s.getShaderInfoLog(T)||"",W=L.trim(),X=k.trim(),te=H.trim(),G=!0,B=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,R,T);else{let K=l0(s,R,"vertex"),j=l0(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+K+`
`+j)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(X===""||te==="")&&(B=!1);B&&(I.diagnostics={runnable:G,programLog:W,vertexShader:{log:X,prefix:g},fragmentShader:{log:te,prefix:p}})}s.deleteShader(R),s.deleteShader(T),C=new ao(s,_),S=F1(s,_)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,A1)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=C1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=T,this}var $1=0,Nf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Lf(e),t.set(e,i)),i}},Lf=class{constructor(e){this.id=$1++,this.code=e,this.usedTimes=0}};function J1(n,e,t,i,s,r,o){let a=new zr,l=new Nf,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,v,I,L,k){let H=L.fog,W=k.geometry,X=S.isMeshStandardMaterial?L.environment:null,te=(S.isMeshStandardMaterial?t:e).get(S.envMap||X),G=te&&te.mapping===Ma?te.image.height:null,B=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let K=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,j=K!==void 0?K.length:0,be=0;W.morphAttributes.position!==void 0&&(be=1),W.morphAttributes.normal!==void 0&&(be=2),W.morphAttributes.color!==void 0&&(be=3);let qe,it,ct,$;if(B){let mt=Si[B];qe=mt.vertexShader,it=mt.fragmentShader}else qe=S.vertexShader,it=S.fragmentShader,l.update(S),ct=l.getVertexShaderID(S),$=l.getFragmentShaderID(S);let se=n.getRenderTarget(),Ee=n.state.buffers.depth.getReversed(),Oe=k.isInstancedMesh===!0,Ce=k.isBatchedMesh===!0,ot=!!S.map,Ct=!!S.matcap,D=!!te,ie=!!S.aoMap,Q=!!S.lightMap,Z=!!S.bumpMap,J=!!S.normalMap,fe=!!S.displacementMap,re=!!S.emissiveMap,pe=!!S.metalnessMap,Ye=!!S.roughnessMap,We=S.anisotropy>0,A=S.clearcoat>0,M=S.dispersion>0,U=S.iridescence>0,q=S.sheen>0,ne=S.transmission>0,Y=We&&!!S.anisotropyMap,De=A&&!!S.clearcoatMap,de=A&&!!S.clearcoatNormalMap,Re=A&&!!S.clearcoatRoughnessMap,Ie=U&&!!S.iridescenceMap,oe=U&&!!S.iridescenceThicknessMap,xe=q&&!!S.sheenColorMap,ze=q&&!!S.sheenRoughnessMap,Le=!!S.specularMap,_e=!!S.specularColorMap,Ke=!!S.specularIntensityMap,N=ne&&!!S.transmissionMap,he=ne&&!!S.thicknessMap,me=!!S.gradientMap,Te=!!S.alphaMap,ae=S.alphaTest>0,ee=!!S.alphaHash,Pe=!!S.extensions,$e=Gi;S.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&($e=n.toneMapping);let Rt={shaderID:B,shaderType:S.type,shaderName:S.name,vertexShader:qe,fragmentShader:it,defines:S.defines,customVertexShaderID:ct,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ce,batchingColor:Ce&&k._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&k.instanceColor!==null,instancingMorph:Oe&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Ls,alphaToCoverage:!!S.alphaToCoverage,map:ot,matcap:Ct,envMap:D,envMapMode:D&&te.mapping,envMapCubeUVHeight:G,aoMap:ie,lightMap:Q,bumpMap:Z,normalMap:J,displacementMap:d&&fe,emissiveMap:re,normalMapObjectSpace:J&&S.normalMapType===R_,normalMapTangentSpace:J&&S.normalMapType===pf,metalnessMap:pe,roughnessMap:Ye,anisotropy:We,anisotropyMap:Y,clearcoat:A,clearcoatMap:De,clearcoatNormalMap:de,clearcoatRoughnessMap:Re,dispersion:M,iridescence:U,iridescenceMap:Ie,iridescenceThicknessMap:oe,sheen:q,sheenColorMap:xe,sheenRoughnessMap:ze,specularMap:Le,specularColorMap:_e,specularIntensityMap:Ke,transmission:ne,transmissionMap:N,thicknessMap:he,gradientMap:me,opaque:S.transparent===!1&&S.blending===Ds&&S.alphaToCoverage===!1,alphaMap:Te,alphaTest:ae,alphaHash:ee,combine:S.combine,mapUv:ot&&_(S.map.channel),aoMapUv:ie&&_(S.aoMap.channel),lightMapUv:Q&&_(S.lightMap.channel),bumpMapUv:Z&&_(S.bumpMap.channel),normalMapUv:J&&_(S.normalMap.channel),displacementMapUv:fe&&_(S.displacementMap.channel),emissiveMapUv:re&&_(S.emissiveMap.channel),metalnessMapUv:pe&&_(S.metalnessMap.channel),roughnessMapUv:Ye&&_(S.roughnessMap.channel),anisotropyMapUv:Y&&_(S.anisotropyMap.channel),clearcoatMapUv:De&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:de&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:ze&&_(S.sheenRoughnessMap.channel),specularMapUv:Le&&_(S.specularMap.channel),specularColorMapUv:_e&&_(S.specularColorMap.channel),specularIntensityMapUv:Ke&&_(S.specularIntensityMap.channel),transmissionMapUv:N&&_(S.transmissionMap.channel),thicknessMapUv:he&&_(S.thicknessMap.channel),alphaMapUv:Te&&_(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(J||We),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!W.attributes.uv&&(ot||Te),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ee,skinning:k.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:be,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:$e,decodeVideoTexture:ot&&S.map.isVideoTexture===!0&&ht.getTransfer(S.map.colorSpace)===vt,decodeVideoTextureEmissive:re&&S.emissiveMap.isVideoTexture===!0&&ht.getTransfer(S.emissiveMap.colorSpace)===vt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===xi,flipSided:S.side===_n,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Pe&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&S.extensions.multiDraw===!0||Ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function p(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)v.push(I),v.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(b(v,S),x(v,S),v.push(n.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function b(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function x(S,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let v=m[S.type],I;if(v){let L=Si[v];I=z_.clone(L.uniforms)}else I=S.uniforms;return I}function R(S,v){let I;for(let L=0,k=h.length;L<k;L++){let H=h[L];if(H.cacheKey===v){I=H,++I.usedTimes;break}}return I===void 0&&(I=new Y1(n,v,S,r),h.push(I)),I}function T(S){if(--S.usedTimes===0){let v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:C}}function Z1(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function K1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function f0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function p0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,f,m,_,g){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),e++,p}function a(u,d,f,m,_,g){let p=o(u,d,f,m,_,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,m,_,g){let p=o(u,d,f,m,_,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||K1),i.length>1&&i.sort(d||f0),s.length>1&&s.sort(d||f0)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function j1(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new p0,n.set(i,[o])):s>=r.length?(o=new p0,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Q1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Je};break;case"SpotLight":t={position:new P,direction:new P,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function eE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var tE=0;function nE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function iE(n){let e=new Q1,t=eE(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let s=new P,r=new _t,o=new _t;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,b=0,x=0,y=0,R=0,T=0,E=0;c.sort(nE);for(let S=0,v=c.length;S<v;S++){let I=c[S],L=I.color,k=I.intensity,H=I.distance,W=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=L.r*k,u+=L.g*k,d+=L.b*k;else if(I.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(I.sh.coefficients[X],k);E++}else if(I.isDirectionalLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let te=I.shadow,G=t.get(I);G.shadowIntensity=te.intensity,G.shadowBias=te.bias,G.shadowNormalBias=te.normalBias,G.shadowRadius=te.radius,G.shadowMapSize=te.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=W,i.directionalShadowMatrix[f]=I.shadow.matrix,b++}i.directional[f]=X,f++}else if(I.isSpotLight){let X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(L).multiplyScalar(k),X.distance=H,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[_]=X;let te=I.shadow;if(I.map&&(i.spotLightMap[R]=I.map,R++,te.updateMatrices(I),I.castShadow&&T++),i.spotLightMatrix[_]=te.matrix,I.castShadow){let G=t.get(I);G.shadowIntensity=te.intensity,G.shadowBias=te.bias,G.shadowNormalBias=te.normalBias,G.shadowRadius=te.radius,G.shadowMapSize=te.mapSize,i.spotShadow[_]=G,i.spotShadowMap[_]=W,y++}_++}else if(I.isRectAreaLight){let X=e.get(I);X.color.copy(L).multiplyScalar(k),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),i.rectArea[g]=X,g++}else if(I.isPointLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let te=I.shadow,G=t.get(I);G.shadowIntensity=te.intensity,G.shadowBias=te.bias,G.shadowNormalBias=te.normalBias,G.shadowRadius=te.radius,G.shadowMapSize=te.mapSize,G.shadowCameraNear=te.camera.near,G.shadowCameraFar=te.camera.far,i.pointShadow[m]=G,i.pointShadowMap[m]=W,i.pointShadowMatrix[m]=I.shadow.matrix,x++}i.point[m]=X,m++}else if(I.isHemisphereLight){let X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(k),X.groundColor.copy(I.groundColor).multiplyScalar(k),i.hemi[p]=X,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==f||C.pointLength!==m||C.spotLength!==_||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==b||C.numPointShadows!==x||C.numSpotShadows!==y||C.numSpotMaps!==R||C.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+R-T,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=E,C.directionalLength=f,C.pointLength=m,C.spotLength=_,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=b,C.numPointShadows=x,C.numSpotShadows=y,C.numSpotMaps=R,C.numLightProbes=E,i.version=tE++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0,g=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let x=c[p];if(x.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(x.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(x.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){let y=i.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function m0(n){let e=new iE(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function sE(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new m0(n),e.set(s,[a])):r>=o.length?(a=new m0(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var rE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function aE(n,e,t){let i=new Xr,s=new ue,r=new ue,o=new yt,a=new Ac({depthPacking:C_}),l=new Cc,c={},h=t.maxTextureSize,u={[ni]:_n,[_n]:ni,[xi]:xi},d=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:rE,fragmentShader:oE}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new zt;m.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Lt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ef;let p=this.type;this.render=function(T,E,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let S=n.getRenderTarget(),v=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Hi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let k=p!==vi&&this.type===vi,H=p===vi&&this.type!==vi;for(let W=0,X=T.length;W<X;W++){let te=T[W],G=te.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let B=G.getFrameExtents();if(s.multiply(B),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,G.mapSize.y=r.y)),G.map===null||k===!0||H===!0){let j=this.type!==vi?{minFilter:Vn,magFilter:Vn}:{};G.map!==null&&G.map.dispose(),G.map=new Hn(s.x,s.y,j),G.map.texture.name=te.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let K=G.getViewportCount();for(let j=0;j<K;j++){let be=G.getViewport(j);o.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),L.viewport(o),G.updateMatrices(te,j),i=G.getFrustum(),y(E,C,G.camera,te,this.type)}G.isPointLightShadow!==!0&&this.type===vi&&b(G,C),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(S,v,I)};function b(T,E){let C=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Hn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(E,null,C,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(E,null,C,f,_,null)}function x(T,E,C,S){let v=null,I=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)v=I;else if(v=C.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let L=v.uuid,k=E.uuid,H=c[L];H===void 0&&(H={},c[L]=H);let W=H[k];W===void 0&&(W=v.clone(),H[k]=W,E.addEventListener("dispose",R)),v=W}if(v.visible=E.visible,v.wireframe=E.wireframe,S===vi?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:u[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,C.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let L=n.properties.get(v);L.light=C}return v}function y(T,E,C,S,v){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===vi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let k=e.update(T),H=T.material;if(Array.isArray(H)){let W=k.groups;for(let X=0,te=W.length;X<te;X++){let G=W[X],B=H[G.materialIndex];if(B&&B.visible){let K=x(T,B,S,v);T.onBeforeShadow(n,T,E,C,k,K,G),n.renderBufferDirect(C,null,k,K,T,G),T.onAfterShadow(n,T,E,C,k,K,G)}}}else if(H.visible){let W=x(T,H,S,v);T.onBeforeShadow(n,T,E,C,k,W,null),n.renderBufferDirect(C,null,k,W,T,null),T.onAfterShadow(n,T,E,C,k,W,null)}}let L=T.children;for(let k=0,H=L.length;k<H;k++)y(L[k],E,C,S,v)}function R(T){T.target.removeEventListener("dispose",R);for(let C in c){let S=c[C],v=T.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var lE={[Vc]:Hc,[Gc]:qc,[Wc]:Yc,[Ns]:Xc,[Hc]:Vc,[qc]:Gc,[Yc]:Wc,[Xc]:Ns};function cE(n,e){function t(){let N=!1,he=new yt,me=null,Te=new yt(0,0,0,0);return{setMask:function(ae){me!==ae&&!N&&(n.colorMask(ae,ae,ae,ae),me=ae)},setLocked:function(ae){N=ae},setClear:function(ae,ee,Pe,$e,Rt){Rt===!0&&(ae*=$e,ee*=$e,Pe*=$e),he.set(ae,ee,Pe,$e),Te.equals(he)===!1&&(n.clearColor(ae,ee,Pe,$e),Te.copy(he))},reset:function(){N=!1,me=null,Te.set(-1,0,0,0)}}}function i(){let N=!1,he=!1,me=null,Te=null,ae=null;return{setReversed:function(ee){if(he!==ee){let Pe=e.get("EXT_clip_control");ee?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),he=ee;let $e=ae;ae=null,this.setClear($e)}},getReversed:function(){return he},setTest:function(ee){ee?se(n.DEPTH_TEST):Ee(n.DEPTH_TEST)},setMask:function(ee){me!==ee&&!N&&(n.depthMask(ee),me=ee)},setFunc:function(ee){if(he&&(ee=lE[ee]),Te!==ee){switch(ee){case Vc:n.depthFunc(n.NEVER);break;case Hc:n.depthFunc(n.ALWAYS);break;case Gc:n.depthFunc(n.LESS);break;case Ns:n.depthFunc(n.LEQUAL);break;case Wc:n.depthFunc(n.EQUAL);break;case Xc:n.depthFunc(n.GEQUAL);break;case qc:n.depthFunc(n.GREATER);break;case Yc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Te=ee}},setLocked:function(ee){N=ee},setClear:function(ee){ae!==ee&&(he&&(ee=1-ee),n.clearDepth(ee),ae=ee)},reset:function(){N=!1,me=null,Te=null,ae=null,he=!1}}}function s(){let N=!1,he=null,me=null,Te=null,ae=null,ee=null,Pe=null,$e=null,Rt=null;return{setTest:function(mt){N||(mt?se(n.STENCIL_TEST):Ee(n.STENCIL_TEST))},setMask:function(mt){he!==mt&&!N&&(n.stencilMask(mt),he=mt)},setFunc:function(mt,Ii,ui){(me!==mt||Te!==Ii||ae!==ui)&&(n.stencilFunc(mt,Ii,ui),me=mt,Te=Ii,ae=ui)},setOp:function(mt,Ii,ui){(ee!==mt||Pe!==Ii||$e!==ui)&&(n.stencilOp(mt,Ii,ui),ee=mt,Pe=Ii,$e=ui)},setLocked:function(mt){N=mt},setClear:function(mt){Rt!==mt&&(n.clearStencil(mt),Rt=mt)},reset:function(){N=!1,he=null,me=null,Te=null,ae=null,ee=null,Pe=null,$e=null,Rt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,b=null,x=null,y=null,R=null,T=null,E=new Je(0,0,0),C=0,S=!1,v=null,I=null,L=null,k=null,H=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,te=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(G)[1]),X=te>=1):G.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),X=te>=2);let B=null,K={},j=n.getParameter(n.SCISSOR_BOX),be=n.getParameter(n.VIEWPORT),qe=new yt().fromArray(j),it=new yt().fromArray(be);function ct(N,he,me,Te){let ae=new Uint8Array(4),ee=n.createTexture();n.bindTexture(N,ee),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<me;Pe++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,Te,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(he+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return ee}let $={};$[n.TEXTURE_2D]=ct(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(n.DEPTH_TEST),o.setFunc(Ns),Z(!1),J(Qd),se(n.CULL_FACE),ie(Hi);function se(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Ee(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Oe(N,he){return u[N]!==he?(n.bindFramebuffer(N,he),u[N]=he,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=he),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=he),!0):!1}function Ce(N,he){let me=f,Te=!1;if(N){me=d.get(he),me===void 0&&(me=[],d.set(he,me));let ae=N.textures;if(me.length!==ae.length||me[0]!==n.COLOR_ATTACHMENT0){for(let ee=0,Pe=ae.length;ee<Pe;ee++)me[ee]=n.COLOR_ATTACHMENT0+ee;me.length=ae.length,Te=!0}}else me[0]!==n.BACK&&(me[0]=n.BACK,Te=!0);Te&&n.drawBuffers(me)}function ot(N){return m!==N?(n.useProgram(N),m=N,!0):!1}let Ct={[as]:n.FUNC_ADD,[e_]:n.FUNC_SUBTRACT,[t_]:n.FUNC_REVERSE_SUBTRACT};Ct[n_]=n.MIN,Ct[i_]=n.MAX;let D={[s_]:n.ZERO,[r_]:n.ONE,[o_]:n.SRC_COLOR,[hc]:n.SRC_ALPHA,[d_]:n.SRC_ALPHA_SATURATE,[h_]:n.DST_COLOR,[l_]:n.DST_ALPHA,[a_]:n.ONE_MINUS_SRC_COLOR,[uc]:n.ONE_MINUS_SRC_ALPHA,[u_]:n.ONE_MINUS_DST_COLOR,[c_]:n.ONE_MINUS_DST_ALPHA,[f_]:n.CONSTANT_COLOR,[p_]:n.ONE_MINUS_CONSTANT_COLOR,[m_]:n.CONSTANT_ALPHA,[g_]:n.ONE_MINUS_CONSTANT_ALPHA};function ie(N,he,me,Te,ae,ee,Pe,$e,Rt,mt){if(N===Hi){_===!0&&(Ee(n.BLEND),_=!1);return}if(_===!1&&(se(n.BLEND),_=!0),N!==Qg){if(N!==g||mt!==S){if((p!==as||y!==as)&&(n.blendEquation(n.FUNC_ADD),p=as,y=as),mt)switch(N){case Ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case tf:n.blendFunc(n.ONE,n.ONE);break;case nf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case tf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case nf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,x=null,R=null,T=null,E.set(0,0,0),C=0,g=N,S=mt}return}ae=ae||he,ee=ee||me,Pe=Pe||Te,(he!==p||ae!==y)&&(n.blendEquationSeparate(Ct[he],Ct[ae]),p=he,y=ae),(me!==b||Te!==x||ee!==R||Pe!==T)&&(n.blendFuncSeparate(D[me],D[Te],D[ee],D[Pe]),b=me,x=Te,R=ee,T=Pe),($e.equals(E)===!1||Rt!==C)&&(n.blendColor($e.r,$e.g,$e.b,Rt),E.copy($e),C=Rt),g=N,S=!1}function Q(N,he){N.side===xi?Ee(n.CULL_FACE):se(n.CULL_FACE);let me=N.side===_n;he&&(me=!me),Z(me),N.blending===Ds&&N.transparent===!1?ie(Hi):ie(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Te=N.stencilWrite;a.setTest(Te),Te&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),re(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):Ee(n.SAMPLE_ALPHA_TO_COVERAGE)}function Z(N){v!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),v=N)}function J(N){N!==Kg?(se(n.CULL_FACE),N!==I&&(N===Qd?n.cullFace(n.BACK):N===jg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ee(n.CULL_FACE),I=N}function fe(N){N!==L&&(X&&n.lineWidth(N),L=N)}function re(N,he,me){N?(se(n.POLYGON_OFFSET_FILL),(k!==he||H!==me)&&(n.polygonOffset(he,me),k=he,H=me)):Ee(n.POLYGON_OFFSET_FILL)}function pe(N){N?se(n.SCISSOR_TEST):Ee(n.SCISSOR_TEST)}function Ye(N){N===void 0&&(N=n.TEXTURE0+W-1),B!==N&&(n.activeTexture(N),B=N)}function We(N,he,me){me===void 0&&(B===null?me=n.TEXTURE0+W-1:me=B);let Te=K[me];Te===void 0&&(Te={type:void 0,texture:void 0},K[me]=Te),(Te.type!==N||Te.texture!==he)&&(B!==me&&(n.activeTexture(me),B=me),n.bindTexture(N,he||$[N]),Te.type=N,Te.texture=he)}function A(){let N=K[B];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function U(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function de(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ie(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function oe(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xe(N){qe.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),qe.copy(N))}function ze(N){it.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),it.copy(N))}function Le(N,he){let me=c.get(he);me===void 0&&(me=new WeakMap,c.set(he,me));let Te=me.get(N);Te===void 0&&(Te=n.getUniformBlockIndex(he,N.name),me.set(N,Te))}function _e(N,he){let Te=c.get(he).get(N);l.get(he)!==Te&&(n.uniformBlockBinding(he,Te,N.__bindingPointIndex),l.set(he,Te))}function Ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},B=null,K={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,b=null,x=null,y=null,R=null,T=null,E=new Je(0,0,0),C=0,S=!1,v=null,I=null,L=null,k=null,H=null,qe.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:Ee,bindFramebuffer:Oe,drawBuffers:Ce,useProgram:ot,setBlending:ie,setMaterial:Q,setFlipSided:Z,setCullFace:J,setLineWidth:fe,setPolygonOffset:re,setScissorTest:pe,activeTexture:Ye,bindTexture:We,unbindTexture:A,compressedTexImage2D:M,compressedTexImage3D:U,texImage2D:Ie,texImage3D:oe,updateUBOMapping:Le,uniformBlockBinding:_e,texStorage2D:de,texStorage3D:Re,texSubImage2D:q,texSubImage3D:ne,compressedTexSubImage2D:Y,compressedTexSubImage3D:De,scissor:xe,viewport:ze,reset:Ke}}function hE(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,M){return f?new OffscreenCanvas(A,M):Fr("canvas")}function _(A,M,U){let q=1,ne=We(A);if((ne.width>U||ne.height>U)&&(q=U/Math.max(ne.width,ne.height)),q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Y=Math.floor(q*ne.width),De=Math.floor(q*ne.height);u===void 0&&(u=m(Y,De));let de=M?m(Y,De):u;return de.width=Y,de.height=De,de.getContext("2d").drawImage(A,0,0,Y,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Y+"x"+De+")."),de}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(A,M,U,q,ne=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=M;if(M===n.RED&&(U===n.FLOAT&&(Y=n.R32F),U===n.HALF_FLOAT&&(Y=n.R16F),U===n.UNSIGNED_BYTE&&(Y=n.R8)),M===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(Y=n.R8UI),U===n.UNSIGNED_SHORT&&(Y=n.R16UI),U===n.UNSIGNED_INT&&(Y=n.R32UI),U===n.BYTE&&(Y=n.R8I),U===n.SHORT&&(Y=n.R16I),U===n.INT&&(Y=n.R32I)),M===n.RG&&(U===n.FLOAT&&(Y=n.RG32F),U===n.HALF_FLOAT&&(Y=n.RG16F),U===n.UNSIGNED_BYTE&&(Y=n.RG8)),M===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(Y=n.RG8UI),U===n.UNSIGNED_SHORT&&(Y=n.RG16UI),U===n.UNSIGNED_INT&&(Y=n.RG32UI),U===n.BYTE&&(Y=n.RG8I),U===n.SHORT&&(Y=n.RG16I),U===n.INT&&(Y=n.RG32I)),M===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),U===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),U===n.UNSIGNED_INT&&(Y=n.RGB32UI),U===n.BYTE&&(Y=n.RGB8I),U===n.SHORT&&(Y=n.RGB16I),U===n.INT&&(Y=n.RGB32I)),M===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),U===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),U===n.UNSIGNED_INT&&(Y=n.RGBA32UI),U===n.BYTE&&(Y=n.RGBA8I),U===n.SHORT&&(Y=n.RGBA16I),U===n.INT&&(Y=n.RGBA32I)),M===n.RGB&&(U===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),U===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),M===n.RGBA){let De=ne?$o:ht.getTransfer(q);U===n.FLOAT&&(Y=n.RGBA32F),U===n.HALF_FLOAT&&(Y=n.RGBA16F),U===n.UNSIGNED_BYTE&&(Y=De===vt?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function y(A,M){let U;return A?M===null||M===ps||M===io?U=n.DEPTH24_STENCIL8:M===bi?U=n.DEPTH32F_STENCIL8:M===to&&(U=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ps||M===io?U=n.DEPTH_COMPONENT24:M===bi?U=n.DEPTH_COMPONENT32F:M===to&&(U=n.DEPTH_COMPONENT16),U}function R(A,M){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==Vn&&A.minFilter!==Nn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function T(A){let M=A.target;M.removeEventListener("dispose",T),C(M),M.isVideoTexture&&h.delete(M)}function E(A){let M=A.target;M.removeEventListener("dispose",E),v(M)}function C(A){let M=i.get(A);if(M.__webglInit===void 0)return;let U=A.source,q=d.get(U);if(q){let ne=q[M.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&S(A),Object.keys(q).length===0&&d.delete(U)}i.remove(A)}function S(A){let M=i.get(A);n.deleteTexture(M.__webglTexture);let U=A.source,q=d.get(U);delete q[M.__cacheKey],o.memory.textures--}function v(A){let M=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(M.__webglFramebuffer[q]))for(let ne=0;ne<M.__webglFramebuffer[q].length;ne++)n.deleteFramebuffer(M.__webglFramebuffer[q][ne]);else n.deleteFramebuffer(M.__webglFramebuffer[q]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[q])}else{if(Array.isArray(M.__webglFramebuffer))for(let q=0;q<M.__webglFramebuffer.length;q++)n.deleteFramebuffer(M.__webglFramebuffer[q]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let q=0;q<M.__webglColorRenderbuffer.length;q++)M.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[q]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let U=A.textures;for(let q=0,ne=U.length;q<ne;q++){let Y=i.get(U[q]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(U[q])}i.remove(A)}let I=0;function L(){I=0}function k(){let A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function H(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function W(A,M){let U=i.get(A);if(A.isVideoTexture&&pe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&U.__version!==A.version){let q=A.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(U,A,M);return}}else A.isExternalTexture&&(U.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+M)}function X(A,M){let U=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&U.__version!==A.version){$(U,A,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+M)}function te(A,M){let U=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&U.__version!==A.version){$(U,A,M);return}t.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+M)}function G(A,M){let U=i.get(A);if(A.version>0&&U.__version!==A.version){se(U,A,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+M)}let B={[Lr]:n.REPEAT,[os]:n.CLAMP_TO_EDGE,[dc]:n.MIRRORED_REPEAT},K={[Vn]:n.NEAREST,[T_]:n.NEAREST_MIPMAP_NEAREST,[wa]:n.NEAREST_MIPMAP_LINEAR,[Nn]:n.LINEAR,[Kc]:n.LINEAR_MIPMAP_NEAREST,[fs]:n.LINEAR_MIPMAP_LINEAR},j={[I_]:n.NEVER,[F_]:n.ALWAYS,[P_]:n.LESS,[mf]:n.LEQUAL,[D_]:n.EQUAL,[O_]:n.GEQUAL,[N_]:n.GREATER,[L_]:n.NOTEQUAL};function be(A,M){if(M.type===bi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Nn||M.magFilter===Kc||M.magFilter===wa||M.magFilter===fs||M.minFilter===Nn||M.minFilter===Kc||M.minFilter===wa||M.minFilter===fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,B[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,B[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,B[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,K[M.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,K[M.minFilter]),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,j[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Vn||M.minFilter!==wa&&M.minFilter!==fs||M.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function qe(A,M){let U=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",T));let q=M.source,ne=d.get(q);ne===void 0&&(ne={},d.set(q,ne));let Y=H(M);if(Y!==A.__cacheKey){ne[Y]===void 0&&(ne[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,U=!0),ne[Y].usedTimes++;let De=ne[A.__cacheKey];De!==void 0&&(ne[A.__cacheKey].usedTimes--,De.usedTimes===0&&S(M)),A.__cacheKey=Y,A.__webglTexture=ne[Y].texture}return U}function it(A,M,U){return Math.floor(Math.floor(A/U)/M)}function ct(A,M,U,q){let Y=A.updateRanges;if(Y.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,U,q,M.data);else{Y.sort((oe,xe)=>oe.start-xe.start);let De=0;for(let oe=1;oe<Y.length;oe++){let xe=Y[De],ze=Y[oe],Le=xe.start+xe.count,_e=it(ze.start,M.width,4),Ke=it(xe.start,M.width,4);ze.start<=Le+1&&_e===Ke&&it(ze.start+ze.count-1,M.width,4)===_e?xe.count=Math.max(xe.count,ze.start+ze.count-xe.start):(++De,Y[De]=ze)}Y.length=De+1;let de=n.getParameter(n.UNPACK_ROW_LENGTH),Re=n.getParameter(n.UNPACK_SKIP_PIXELS),Ie=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let oe=0,xe=Y.length;oe<xe;oe++){let ze=Y[oe],Le=Math.floor(ze.start/4),_e=Math.ceil(ze.count/4),Ke=Le%M.width,N=Math.floor(Le/M.width),he=_e,me=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ke),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),t.texSubImage2D(n.TEXTURE_2D,0,Ke,N,he,me,U,q,M.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,de),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Re),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ie)}}function $(A,M,U){let q=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(q=n.TEXTURE_3D);let ne=qe(A,M),Y=M.source;t.bindTexture(q,A.__webglTexture,n.TEXTURE0+U);let De=i.get(Y);if(Y.version!==De.__version||ne===!0){t.activeTexture(n.TEXTURE0+U);let de=ht.getPrimaries(ht.workingColorSpace),Re=M.colorSpace===Wi?null:ht.getPrimaries(M.colorSpace),Ie=M.colorSpace===Wi||de===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let oe=_(M.image,!1,s.maxTextureSize);oe=Ye(M,oe);let xe=r.convert(M.format,M.colorSpace),ze=r.convert(M.type),Le=x(M.internalFormat,xe,ze,M.colorSpace,M.isVideoTexture);be(q,M);let _e,Ke=M.mipmaps,N=M.isVideoTexture!==!0,he=De.__version===void 0||ne===!0,me=Y.dataReady,Te=R(M,oe);if(M.isDepthTexture)Le=y(M.format===so,M.type),he&&(N?t.texStorage2D(n.TEXTURE_2D,1,Le,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,Le,oe.width,oe.height,0,xe,ze,null));else if(M.isDataTexture)if(Ke.length>0){N&&he&&t.texStorage2D(n.TEXTURE_2D,Te,Le,Ke[0].width,Ke[0].height);for(let ae=0,ee=Ke.length;ae<ee;ae++)_e=Ke[ae],N?me&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,_e.width,_e.height,xe,ze,_e.data):t.texImage2D(n.TEXTURE_2D,ae,Le,_e.width,_e.height,0,xe,ze,_e.data);M.generateMipmaps=!1}else N?(he&&t.texStorage2D(n.TEXTURE_2D,Te,Le,oe.width,oe.height),me&&ct(M,oe,xe,ze)):t.texImage2D(n.TEXTURE_2D,0,Le,oe.width,oe.height,0,xe,ze,oe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){N&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,Le,Ke[0].width,Ke[0].height,oe.depth);for(let ae=0,ee=Ke.length;ae<ee;ae++)if(_e=Ke[ae],M.format!==Gn)if(xe!==null)if(N){if(me)if(M.layerUpdates.size>0){let Pe=Sf(_e.width,_e.height,M.format,M.type);for(let $e of M.layerUpdates){let Rt=_e.data.subarray($e*Pe/_e.data.BYTES_PER_ELEMENT,($e+1)*Pe/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,$e,_e.width,_e.height,1,xe,Rt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,_e.width,_e.height,oe.depth,xe,_e.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,Le,_e.width,_e.height,oe.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,_e.width,_e.height,oe.depth,xe,ze,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,Le,_e.width,_e.height,oe.depth,0,xe,ze,_e.data)}else{N&&he&&t.texStorage2D(n.TEXTURE_2D,Te,Le,Ke[0].width,Ke[0].height);for(let ae=0,ee=Ke.length;ae<ee;ae++)_e=Ke[ae],M.format!==Gn?xe!==null?N?me&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,_e.width,_e.height,xe,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,Le,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?me&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,_e.width,_e.height,xe,ze,_e.data):t.texImage2D(n.TEXTURE_2D,ae,Le,_e.width,_e.height,0,xe,ze,_e.data)}else if(M.isDataArrayTexture)if(N){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,Le,oe.width,oe.height,oe.depth),me)if(M.layerUpdates.size>0){let ae=Sf(oe.width,oe.height,M.format,M.type);for(let ee of M.layerUpdates){let Pe=oe.data.subarray(ee*ae/oe.data.BYTES_PER_ELEMENT,(ee+1)*ae/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,oe.width,oe.height,1,xe,ze,Pe)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,xe,ze,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Le,oe.width,oe.height,oe.depth,0,xe,ze,oe.data);else if(M.isData3DTexture)N?(he&&t.texStorage3D(n.TEXTURE_3D,Te,Le,oe.width,oe.height,oe.depth),me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,xe,ze,oe.data)):t.texImage3D(n.TEXTURE_3D,0,Le,oe.width,oe.height,oe.depth,0,xe,ze,oe.data);else if(M.isFramebufferTexture){if(he)if(N)t.texStorage2D(n.TEXTURE_2D,Te,Le,oe.width,oe.height);else{let ae=oe.width,ee=oe.height;for(let Pe=0;Pe<Te;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,Le,ae,ee,0,xe,ze,null),ae>>=1,ee>>=1}}else if(Ke.length>0){if(N&&he){let ae=We(Ke[0]);t.texStorage2D(n.TEXTURE_2D,Te,Le,ae.width,ae.height)}for(let ae=0,ee=Ke.length;ae<ee;ae++)_e=Ke[ae],N?me&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,xe,ze,_e):t.texImage2D(n.TEXTURE_2D,ae,Le,xe,ze,_e);M.generateMipmaps=!1}else if(N){if(he){let ae=We(oe);t.texStorage2D(n.TEXTURE_2D,Te,Le,ae.width,ae.height)}me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,ze,oe)}else t.texImage2D(n.TEXTURE_2D,0,Le,xe,ze,oe);g(M)&&p(q),De.__version=Y.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function se(A,M,U){if(M.image.length!==6)return;let q=qe(A,M),ne=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+U);let Y=i.get(ne);if(ne.version!==Y.__version||q===!0){t.activeTexture(n.TEXTURE0+U);let De=ht.getPrimaries(ht.workingColorSpace),de=M.colorSpace===Wi?null:ht.getPrimaries(M.colorSpace),Re=M.colorSpace===Wi||De===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Ie=M.isCompressedTexture||M.image[0].isCompressedTexture,oe=M.image[0]&&M.image[0].isDataTexture,xe=[];for(let ee=0;ee<6;ee++)!Ie&&!oe?xe[ee]=_(M.image[ee],!0,s.maxCubemapSize):xe[ee]=oe?M.image[ee].image:M.image[ee],xe[ee]=Ye(M,xe[ee]);let ze=xe[0],Le=r.convert(M.format,M.colorSpace),_e=r.convert(M.type),Ke=x(M.internalFormat,Le,_e,M.colorSpace),N=M.isVideoTexture!==!0,he=Y.__version===void 0||q===!0,me=ne.dataReady,Te=R(M,ze);be(n.TEXTURE_CUBE_MAP,M);let ae;if(Ie){N&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Ke,ze.width,ze.height);for(let ee=0;ee<6;ee++){ae=xe[ee].mipmaps;for(let Pe=0;Pe<ae.length;Pe++){let $e=ae[Pe];M.format!==Gn?Le!==null?N?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe,0,0,$e.width,$e.height,Le,$e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe,Ke,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe,0,0,$e.width,$e.height,Le,_e,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe,Ke,$e.width,$e.height,0,Le,_e,$e.data)}}}else{if(ae=M.mipmaps,N&&he){ae.length>0&&Te++;let ee=We(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Ke,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(oe){N?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,xe[ee].width,xe[ee].height,Le,_e,xe[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ke,xe[ee].width,xe[ee].height,0,Le,_e,xe[ee].data);for(let Pe=0;Pe<ae.length;Pe++){let Rt=ae[Pe].image[ee].image;N?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe+1,0,0,Rt.width,Rt.height,Le,_e,Rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe+1,Ke,Rt.width,Rt.height,0,Le,_e,Rt.data)}}else{N?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Le,_e,xe[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ke,Le,_e,xe[ee]);for(let Pe=0;Pe<ae.length;Pe++){let $e=ae[Pe];N?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe+1,0,0,Le,_e,$e.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe+1,Ke,Le,_e,$e.image[ee])}}}g(M)&&p(n.TEXTURE_CUBE_MAP),Y.__version=ne.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Ee(A,M,U,q,ne,Y){let De=r.convert(U.format,U.colorSpace),de=r.convert(U.type),Re=x(U.internalFormat,De,de,U.colorSpace),Ie=i.get(M),oe=i.get(U);if(oe.__renderTarget=M,!Ie.__hasExternalTextures){let xe=Math.max(1,M.width>>Y),ze=Math.max(1,M.height>>Y);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,Y,Re,xe,ze,M.depth,0,De,de,null):t.texImage2D(ne,Y,Re,xe,ze,0,De,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),re(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,ne,oe.__webglTexture,0,fe(M)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,ne,oe.__webglTexture,Y),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(A,M,U){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer){let q=M.depthTexture,ne=q&&q.isDepthTexture?q.type:null,Y=y(M.stencilBuffer,ne),De=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=fe(M);re(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,Y,M.width,M.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,Y,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Y,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,A)}else{let q=M.textures;for(let ne=0;ne<q.length;ne++){let Y=q[ne],De=r.convert(Y.format,Y.colorSpace),de=r.convert(Y.type),Re=x(Y.internalFormat,De,de,Y.colorSpace),Ie=fe(M);U&&re(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,Re,M.width,M.height):re(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie,Re,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Re,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(M.depthTexture);q.__renderTarget=M,(!q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),W(M.depthTexture,0);let ne=q.__webglTexture,Y=fe(M);if(M.depthTexture.format===Or)re(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(M.depthTexture.format===so)re(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function ot(A){let M=i.get(A),U=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let q=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),q){let ne=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,q.removeEventListener("dispose",ne)};q.addEventListener("dispose",ne),M.__depthDisposeCallback=ne}M.__boundDepthTexture=q}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");let q=A.texture.mipmaps;q&&q.length>0?Ce(M.__webglFramebuffer[0],A):Ce(M.__webglFramebuffer,A)}else if(U){M.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[q]),M.__webglDepthbuffer[q]===void 0)M.__webglDepthbuffer[q]=n.createRenderbuffer(),Oe(M.__webglDepthbuffer[q],A,!1);else{let ne=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,Y)}}else{let q=A.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Oe(M.__webglDepthbuffer,A,!1);else{let ne=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,Y)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ct(A,M,U){let q=i.get(A);M!==void 0&&Ee(q.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&ot(A)}function D(A){let M=A.texture,U=i.get(A),q=i.get(M);A.addEventListener("dispose",E);let ne=A.textures,Y=A.isWebGLCubeRenderTarget===!0,De=ne.length>1;if(De||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=M.version,o.memory.textures++),Y){U.__webglFramebuffer=[];for(let de=0;de<6;de++)if(M.mipmaps&&M.mipmaps.length>0){U.__webglFramebuffer[de]=[];for(let Re=0;Re<M.mipmaps.length;Re++)U.__webglFramebuffer[de][Re]=n.createFramebuffer()}else U.__webglFramebuffer[de]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){U.__webglFramebuffer=[];for(let de=0;de<M.mipmaps.length;de++)U.__webglFramebuffer[de]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(De)for(let de=0,Re=ne.length;de<Re;de++){let Ie=i.get(ne[de]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&re(A)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let de=0;de<ne.length;de++){let Re=ne[de];U.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[de]);let Ie=r.convert(Re.format,Re.colorSpace),oe=r.convert(Re.type),xe=x(Re.internalFormat,Ie,oe,Re.colorSpace,A.isXRRenderTarget===!0),ze=fe(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,xe,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,U.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),Oe(U.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),be(n.TEXTURE_CUBE_MAP,M);for(let de=0;de<6;de++)if(M.mipmaps&&M.mipmaps.length>0)for(let Re=0;Re<M.mipmaps.length;Re++)Ee(U.__webglFramebuffer[de][Re],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Re);else Ee(U.__webglFramebuffer[de],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);g(M)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let de=0,Re=ne.length;de<Re;de++){let Ie=ne[de],oe=i.get(Ie),xe=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(xe=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,oe.__webglTexture),be(xe,Ie),Ee(U.__webglFramebuffer,A,Ie,n.COLOR_ATTACHMENT0+de,xe,0),g(Ie)&&p(xe)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(de=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,q.__webglTexture),be(de,M),M.mipmaps&&M.mipmaps.length>0)for(let Re=0;Re<M.mipmaps.length;Re++)Ee(U.__webglFramebuffer[Re],A,M,n.COLOR_ATTACHMENT0,de,Re);else Ee(U.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,de,0);g(M)&&p(de),t.unbindTexture()}A.depthBuffer&&ot(A)}function ie(A){let M=A.textures;for(let U=0,q=M.length;U<q;U++){let ne=M[U];if(g(ne)){let Y=b(A),De=i.get(ne).__webglTexture;t.bindTexture(Y,De),p(Y),t.unbindTexture()}}}let Q=[],Z=[];function J(A){if(A.samples>0){if(re(A)===!1){let M=A.textures,U=A.width,q=A.height,ne=n.COLOR_BUFFER_BIT,Y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(A),de=M.length>1;if(de)for(let Ie=0;Ie<M.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let Re=A.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ie=0;Ie<M.length;Ie++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[Ie]);let oe=i.get(M[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,U,q,0,0,U,q,ne,n.NEAREST),l===!0&&(Q.length=0,Z.length=0,Q.push(n.COLOR_ATTACHMENT0+Ie),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Q.push(Y),Z.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let Ie=0;Ie<M.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,De.__webglColorRenderbuffer[Ie]);let oe=i.get(M[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let M=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function fe(A){return Math.min(s.maxSamples,A.samples)}function re(A){let M=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function pe(A){let M=o.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Ye(A,M){let U=A.colorSpace,q=A.format,ne=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||U!==Ls&&U!==Wi&&(ht.getTransfer(U)===vt?(q!==Gn||ne!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),M}function We(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=L,this.setTexture2D=W,this.setTexture2DArray=X,this.setTexture3D=te,this.setTextureCube=G,this.rebindTextures=Ct,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=re}function uE(n,e){function t(i,s=Wi){let r,o=ht.getTransfer(s);if(i===ri)return n.UNSIGNED_BYTE;if(i===Qc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===eh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===of)return n.BYTE;if(i===af)return n.SHORT;if(i===to)return n.UNSIGNED_SHORT;if(i===jc)return n.INT;if(i===ps)return n.UNSIGNED_INT;if(i===bi)return n.FLOAT;if(i===no)return n.HALF_FLOAT;if(i===hf)return n.ALPHA;if(i===uf)return n.RGB;if(i===Gn)return n.RGBA;if(i===Or)return n.DEPTH_COMPONENT;if(i===so)return n.DEPTH_STENCIL;if(i===df)return n.RED;if(i===th)return n.RED_INTEGER;if(i===ff)return n.RG;if(i===nh)return n.RG_INTEGER;if(i===ih)return n.RGBA_INTEGER;if(i===Ea||i===Ta||i===Aa||i===Ca)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sh||i===rh||i===oh||i===ah)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===sh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ah)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===lh||i===ch||i===hh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===lh||i===ch)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===hh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===uh||i===dh||i===fh||i===ph||i===mh||i===gh||i===_h||i===yh||i===vh||i===xh||i===bh||i===Sh||i===Mh||i===wh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===uh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ph)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_h)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Eh||i===Th||i===Ah)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Eh)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ch||i===Rh||i===Ih||i===Ph)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ch)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ih)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===io?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var dE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fE=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Of=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new oa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new si({vertexShader:dE,fragmentShader:fE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new hs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ff=class extends Vi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,_=typeof XRWebGLBinding<"u",g=new Of,p={},b=t.getContextAttributes(),x=null,y=null,R=[],T=[],E=new ue,C=null,S=new tn;S.viewport=new yt;let v=new tn;v.viewport=new yt;let I=[S,v],L=new Bc,k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let se=R[$];return se===void 0&&(se=new Vr,R[$]=se),se.getTargetRaySpace()},this.getControllerGrip=function($){let se=R[$];return se===void 0&&(se=new Vr,R[$]=se),se.getGripSpace()},this.getHand=function($){let se=R[$];return se===void 0&&(se=new Vr,R[$]=se),se.getHandSpace()};function W($){let se=T.indexOf($.inputSource);if(se===-1)return;let Ee=R[se];Ee!==void 0&&(Ee.update($.inputSource,$.frame,c||o),Ee.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",te);for(let $=0;$<R.length;$++){let se=T[$];se!==null&&(T[$]=null,R[$].disconnect(se))}k=null,H=null,g.reset();for(let $ in p)delete p[$];e.setRenderTarget(x),f=null,d=null,u=null,s=null,y=null,ct.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",X),s.addEventListener("inputsourceschange",te),b.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Oe=null,Ce=null;b.depth&&(Ce=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=b.stencil?so:Or,Oe=b.stencil?io:ps);let ot={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ot),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Hn(d.textureWidth,d.textureHeight,{format:Gn,type:ri,depthTexture:new ra(d.textureWidth,d.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Ee={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Hn(f.framebufferWidth,f.framebufferHeight,{format:Gn,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function te($){for(let se=0;se<$.removed.length;se++){let Ee=$.removed[se],Oe=T.indexOf(Ee);Oe>=0&&(T[Oe]=null,R[Oe].disconnect(Ee))}for(let se=0;se<$.added.length;se++){let Ee=$.added[se],Oe=T.indexOf(Ee);if(Oe===-1){for(let ot=0;ot<R.length;ot++)if(ot>=T.length){T.push(Ee),Oe=ot;break}else if(T[ot]===null){T[ot]=Ee,Oe=ot;break}if(Oe===-1)break}let Ce=R[Oe];Ce&&Ce.connect(Ee)}}let G=new P,B=new P;function K($,se,Ee){G.setFromMatrixPosition(se.matrixWorld),B.setFromMatrixPosition(Ee.matrixWorld);let Oe=G.distanceTo(B),Ce=se.projectionMatrix.elements,ot=Ee.projectionMatrix.elements,Ct=Ce[14]/(Ce[10]-1),D=Ce[14]/(Ce[10]+1),ie=(Ce[9]+1)/Ce[5],Q=(Ce[9]-1)/Ce[5],Z=(Ce[8]-1)/Ce[0],J=(ot[8]+1)/ot[0],fe=Ct*Z,re=Ct*J,pe=Oe/(-Z+J),Ye=pe*-Z;if(se.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ye),$.translateZ(pe),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ce[10]===-1)$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let We=Ct+pe,A=D+pe,M=fe-Ye,U=re+(Oe-Ye),q=ie*D/A*We,ne=Q*D/A*We;$.projectionMatrix.makePerspective(M,U,q,ne,We,A),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function j($,se){se===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(se.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let se=$.near,Ee=$.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(Ee=g.depthFar)),L.near=v.near=S.near=se,L.far=v.far=S.far=Ee,(k!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),k=L.near,H=L.far),L.layers.mask=$.layers.mask|6,S.layers.mask=L.layers.mask&3,v.layers.mask=L.layers.mask&5;let Oe=$.parent,Ce=L.cameras;j(L,Oe);for(let ot=0;ot<Ce.length;ot++)j(Ce[ot],Oe);Ce.length===2?K(L,S,v):L.projectionMatrix.copy(S.projectionMatrix),be($,L,Oe)};function be($,se,Ee){Ee===null?$.matrix.copy(se.matrixWorld):($.matrix.copy(Ee.matrixWorld),$.matrix.invert(),$.matrix.multiply(se.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=mc*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function($){return p[$]};let qe=null;function it($,se){if(h=se.getViewerPose(c||o),m=se,h!==null){let Ee=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Oe=!1;Ee.length!==L.cameras.length&&(L.cameras.length=0,Oe=!0);for(let D=0;D<Ee.length;D++){let ie=Ee[D],Q=null;if(f!==null)Q=f.getViewport(ie);else{let J=u.getViewSubImage(d,ie);Q=J.viewport,D===0&&(e.setRenderTargetTextures(y,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(y))}let Z=I[D];Z===void 0&&(Z=new tn,Z.layers.enable(D),Z.viewport=new yt,I[D]=Z),Z.matrix.fromArray(ie.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(ie.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Q.x,Q.y,Q.width,Q.height),D===0&&(L.matrix.copy(Z.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Oe===!0&&L.cameras.push(Z)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let D=u.getDepthInformation(Ee[0]);D&&D.isValid&&D.texture&&g.init(D,s.renderState)}if(Ce&&Ce.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let D=0;D<Ee.length;D++){let ie=Ee[D].camera;if(ie){let Q=p[ie];Q||(Q=new oa,p[ie]=Q);let Z=u.getCameraImage(ie);Q.sourceTexture=Z}}}}for(let Ee=0;Ee<R.length;Ee++){let Oe=T[Ee],Ce=R[Ee];Oe!==null&&Ce!==void 0&&Ce.update(Oe,se,c||o)}qe&&qe($,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),m=null}let ct=new g0;ct.setAnimationLoop(it),this.setAnimationLoop=function($){qe=$},this.dispose=function(){}}},Gs=new Mn,pE=new _t;function mE(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,yf(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,b,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===_n&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===_n&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=e.get(p),x=b.envMap,y=b.envMapRotation;x&&(g.envMap.value=x,Gs.copy(y),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),g.envMapRotation.value.setFromMatrix4(pE.makeRotationFromEuler(Gs)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_n&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function gE(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,x){let y=x.program;i.uniformBlockBinding(b,y)}function c(b,x){let y=s[b.id];y===void 0&&(m(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",g));let R=x.program;i.updateUBOMapping(b,R);let T=e.render.frame;r[b.id]!==T&&(d(b),r[b.id]=T)}function h(b){let x=u();b.__bindingPointIndex=x;let y=n.createBuffer(),R=b.__size,T=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,R,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,y),y}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let x=s[b.id],y=b.uniforms,R=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let T=0,E=y.length;T<E;T++){let C=Array.isArray(y[T])?y[T]:[y[T]];for(let S=0,v=C.length;S<v;S++){let I=C[S];if(f(I,T,S,R)===!0){let L=I.__offset,k=Array.isArray(I.value)?I.value:[I.value],H=0;for(let W=0;W<k.length;W++){let X=k[W],te=_(X);typeof X=="number"||typeof X=="boolean"?(I.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,L+H,I.__data)):X.isMatrix3?(I.__data[0]=X.elements[0],I.__data[1]=X.elements[1],I.__data[2]=X.elements[2],I.__data[3]=0,I.__data[4]=X.elements[3],I.__data[5]=X.elements[4],I.__data[6]=X.elements[5],I.__data[7]=0,I.__data[8]=X.elements[6],I.__data[9]=X.elements[7],I.__data[10]=X.elements[8],I.__data[11]=0):(X.toArray(I.__data,H),H+=te.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,x,y,R){let T=b.value,E=x+"_"+y;if(R[E]===void 0)return typeof T=="number"||typeof T=="boolean"?R[E]=T:R[E]=T.clone(),!0;{let C=R[E];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return R[E]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function m(b){let x=b.uniforms,y=0,R=16;for(let E=0,C=x.length;E<C;E++){let S=Array.isArray(x[E])?x[E]:[x[E]];for(let v=0,I=S.length;v<I;v++){let L=S[v],k=Array.isArray(L.value)?L.value:[L.value];for(let H=0,W=k.length;H<W;H++){let X=k[H],te=_(X),G=y%R,B=G%te.boundary,K=G+B;y+=B,K!==0&&R-K<te.storage&&(y+=R-K),L.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=te.storage}}}let T=y%R;return T>0&&(y+=R-T),b.__size=y,b.__cache={},this}function _(b){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function g(b){let x=b.target;x.removeEventListener("dispose",g);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Fh=class{constructor(e={}){let{canvas:t=U_(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,R=!1;this._outputColorSpace=$t;let T=0,E=0,C=null,S=-1,v=null,I=new yt,L=new yt,k=null,H=new Je(0),W=0,X=t.width,te=t.height,G=1,B=null,K=null,j=new yt(0,0,X,te),be=new yt(0,0,X,te),qe=!1,it=new Xr,ct=!1,$=!1,se=new _t,Ee=new P,Oe=new yt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function Ct(){return C===null?G:1}let D=i;function ie(w,O){return t.getContext(w,O)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",ae,!1),D===null){let O="webgl2";if(D=ie(O,w),D===null)throw ie(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Q,Z,J,fe,re,pe,Ye,We,A,M,U,q,ne,Y,De,de,Re,Ie,oe,xe,ze,Le,_e,Ke;function N(){Q=new Lw(D),Q.init(),Le=new uE(D,Q),Z=new Aw(D,Q,e,Le),J=new cE(D,Q),Z.reversedDepthBuffer&&d&&J.buffers.depth.setReversed(!0),fe=new Uw(D),re=new Z1,pe=new hE(D,Q,J,re,Z,Le,fe),Ye=new Rw(y),We=new Nw(y),A=new Gb(D),_e=new Ew(D,A),M=new Ow(D,A,fe,_e),U=new Bw(D,M,A,fe),oe=new kw(D,Z,pe),de=new Cw(re),q=new J1(y,Ye,We,Q,Z,_e,de),ne=new mE(y,re),Y=new j1,De=new sE(Q),Ie=new ww(y,Ye,We,J,U,f,l),Re=new aE(y,U,Z),Ke=new gE(D,fe,Z,J),xe=new Tw(D,Q,fe),ze=new Fw(D,Q,fe),fe.programs=q.programs,y.capabilities=Z,y.extensions=Q,y.properties=re,y.renderLists=Y,y.shadowMap=Re,y.state=J,y.info=fe}N();let he=new Ff(y,D);this.xr=he,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=Q.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Q.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(X,te,!1))},this.getSize=function(w){return w.set(X,te)},this.setSize=function(w,O,z=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,te=O,t.width=Math.floor(w*G),t.height=Math.floor(O*G),z===!0&&(t.style.width=w+"px",t.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(X*G,te*G).floor()},this.setDrawingBufferSize=function(w,O,z){X=w,te=O,G=z,t.width=Math.floor(w*z),t.height=Math.floor(O*z),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(j)},this.setViewport=function(w,O,z,V){w.isVector4?j.set(w.x,w.y,w.z,w.w):j.set(w,O,z,V),J.viewport(I.copy(j).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(be)},this.setScissor=function(w,O,z,V){w.isVector4?be.set(w.x,w.y,w.z,w.w):be.set(w,O,z,V),J.scissor(L.copy(be).multiplyScalar(G).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(w){J.setScissorTest(qe=w)},this.setOpaqueSort=function(w){B=w},this.setTransparentSort=function(w){K=w},this.getClearColor=function(w){return w.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,z=!0){let V=0;if(w){let F=!1;if(C!==null){let le=C.texture.format;F=le===ih||le===nh||le===th}if(F){let le=C.texture.type,ve=le===ri||le===ps||le===to||le===io||le===Qc||le===eh,Ae=Ie.getClearColor(),Se=Ie.getClearAlpha(),Be=Ae.r,He=Ae.g,Fe=Ae.b;ve?(m[0]=Be,m[1]=He,m[2]=Fe,m[3]=Se,D.clearBufferuiv(D.COLOR,0,m)):(_[0]=Be,_[1]=He,_[2]=Fe,_[3]=Se,D.clearBufferiv(D.COLOR,0,_))}else V|=D.COLOR_BUFFER_BIT}O&&(V|=D.DEPTH_BUFFER_BIT),z&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Ie.dispose(),Y.dispose(),De.dispose(),re.dispose(),Ye.dispose(),We.dispose(),U.dispose(),_e.dispose(),Ke.dispose(),q.dispose(),he.dispose(),he.removeEventListener("sessionstart",ui),he.removeEventListener("sessionend",ag),Ms.stop()};function me(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let w=fe.autoReset,O=Re.enabled,z=Re.autoUpdate,V=Re.needsUpdate,F=Re.type;N(),fe.autoReset=w,Re.enabled=O,Re.autoUpdate=z,Re.needsUpdate=V,Re.type=F}function ae(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ee(w){let O=w.target;O.removeEventListener("dispose",ee),Pe(O)}function Pe(w){$e(w),re.remove(w)}function $e(w){let O=re.get(w).programs;O!==void 0&&(O.forEach(function(z){q.releaseProgram(z)}),w.isShaderMaterial&&q.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,z,V,F,le){O===null&&(O=Ce);let ve=F.isMesh&&F.matrixWorld.determinant()<0,Ae=bx(w,O,z,V,F);J.setMaterial(V,ve);let Se=z.index,Be=1;if(V.wireframe===!0){if(Se=M.getWireframeAttribute(z),Se===void 0)return;Be=2}let He=z.drawRange,Fe=z.attributes.position,at=He.start*Be,xt=(He.start+He.count)*Be;le!==null&&(at=Math.max(at,le.start*Be),xt=Math.min(xt,(le.start+le.count)*Be)),Se!==null?(at=Math.max(at,0),xt=Math.min(xt,Se.count)):Fe!=null&&(at=Math.max(at,0),xt=Math.min(xt,Fe.count));let Bt=xt-at;if(Bt<0||Bt===1/0)return;_e.setup(F,V,Ae,z,Se);let It,wt=xe;if(Se!==null&&(It=A.get(Se),wt=ze,wt.setIndex(It)),F.isMesh)V.wireframe===!0?(J.setLineWidth(V.wireframeLinewidth*Ct()),wt.setMode(D.LINES)):wt.setMode(D.TRIANGLES);else if(F.isLine){let ke=V.linewidth;ke===void 0&&(ke=1),J.setLineWidth(ke*Ct()),F.isLineSegments?wt.setMode(D.LINES):F.isLineLoop?wt.setMode(D.LINE_LOOP):wt.setMode(D.LINE_STRIP)}else F.isPoints?wt.setMode(D.POINTS):F.isSprite&&wt.setMode(D.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Ur("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))wt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let ke=F._multiDrawStarts,Ft=F._multiDrawCounts,ut=F._multiDrawCount,Rn=Se?A.get(Se).bytesPerElement:1,dr=re.get(V).currentProgram.getUniforms();for(let In=0;In<ut;In++)dr.setValue(D,"_gl_DrawID",In),wt.render(ke[In]/Rn,Ft[In])}else if(F.isInstancedMesh)wt.renderInstances(at,Bt,F.count);else if(z.isInstancedBufferGeometry){let ke=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Ft=Math.min(z.instanceCount,ke);wt.renderInstances(at,Bt,Ft)}else wt.render(at,Bt)};function Rt(w,O,z){w.transparent===!0&&w.side===xi&&w.forceSinglePass===!1?(w.side=_n,w.needsUpdate=!0,El(w,O,z),w.side=ni,w.needsUpdate=!0,El(w,O,z),w.side=xi):El(w,O,z)}this.compile=function(w,O,z=null){z===null&&(z=w),p=De.get(z),p.init(O),x.push(p),z.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),w!==z&&w.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let V=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let le=F.material;if(le)if(Array.isArray(le))for(let ve=0;ve<le.length;ve++){let Ae=le[ve];Rt(Ae,z,F),V.add(Ae)}else Rt(le,z,F),V.add(le)}),p=x.pop(),V},this.compileAsync=function(w,O,z=null){let V=this.compile(w,O,z);return new Promise(F=>{function le(){if(V.forEach(function(ve){re.get(ve).currentProgram.isReady()&&V.delete(ve)}),V.size===0){F(w);return}setTimeout(le,10)}Q.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let mt=null;function Ii(w){mt&&mt(w)}function ui(){Ms.stop()}function ag(){Ms.start()}let Ms=new g0;Ms.setAnimationLoop(Ii),typeof self<"u"&&Ms.setContext(self),this.setAnimationLoop=function(w){mt=w,he.setAnimationLoop(w),w===null?Ms.stop():Ms.start()},he.addEventListener("sessionstart",ui),he.addEventListener("sessionend",ag),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(O),O=he.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,O,C),p=De.get(w,x.length),p.init(O),x.push(p),se.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),it.setFromProjectionMatrix(se,ti,O.reversedDepth),$=this.localClippingEnabled,ct=de.init(this.clippingPlanes,$),g=Y.get(w,b.length),g.init(),b.push(g),he.enabled===!0&&he.isPresenting===!0){let le=y.xr.getDepthSensingMesh();le!==null&&$u(le,O,-1/0,y.sortObjects)}$u(w,O,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(B,K),ot=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,ot&&Ie.addToRenderList(g,w),this.info.render.frame++,ct===!0&&de.beginShadows();let z=p.state.shadowsArray;Re.render(z,w,O),ct===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=g.opaque,F=g.transmissive;if(p.setupLights(),O.isArrayCamera){let le=O.cameras;if(F.length>0)for(let ve=0,Ae=le.length;ve<Ae;ve++){let Se=le[ve];cg(V,F,w,Se)}ot&&Ie.render(w);for(let ve=0,Ae=le.length;ve<Ae;ve++){let Se=le[ve];lg(g,w,Se,Se.viewport)}}else F.length>0&&cg(V,F,w,O),ot&&Ie.render(w),lg(g,w,O);C!==null&&E===0&&(pe.updateMultisampleRenderTarget(C),pe.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(y,w,O),_e.resetDefaultState(),S=-1,v=null,x.pop(),x.length>0?(p=x[x.length-1],ct===!0&&de.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function $u(w,O,z,V){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||it.intersectsSprite(w)){V&&Oe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(se);let ve=U.update(w),Ae=w.material;Ae.visible&&g.push(w,ve,Ae,z,Oe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||it.intersectsObject(w))){let ve=U.update(w),Ae=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Oe.copy(w.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Oe.copy(ve.boundingSphere.center)),Oe.applyMatrix4(w.matrixWorld).applyMatrix4(se)),Array.isArray(Ae)){let Se=ve.groups;for(let Be=0,He=Se.length;Be<He;Be++){let Fe=Se[Be],at=Ae[Fe.materialIndex];at&&at.visible&&g.push(w,ve,at,z,Oe.z,Fe)}}else Ae.visible&&g.push(w,ve,Ae,z,Oe.z,null)}}let le=w.children;for(let ve=0,Ae=le.length;ve<Ae;ve++)$u(le[ve],O,z,V)}function lg(w,O,z,V){let F=w.opaque,le=w.transmissive,ve=w.transparent;p.setupLightsView(z),ct===!0&&de.setGlobalState(y.clippingPlanes,z),V&&J.viewport(I.copy(V)),F.length>0&&wl(F,O,z),le.length>0&&wl(le,O,z),ve.length>0&&wl(ve,O,z),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function cg(w,O,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new Hn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?no:ri,minFilter:fs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let le=p.state.transmissionRenderTarget[V.id],ve=V.viewport||I;le.setSize(ve.z*y.transmissionResolutionScale,ve.w*y.transmissionResolutionScale);let Ae=y.getRenderTarget(),Se=y.getActiveCubeFace(),Be=y.getActiveMipmapLevel();y.setRenderTarget(le),y.getClearColor(H),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),ot&&Ie.render(z);let He=y.toneMapping;y.toneMapping=Gi;let Fe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),ct===!0&&de.setGlobalState(y.clippingPlanes,V),wl(w,z,V),pe.updateMultisampleRenderTarget(le),pe.updateRenderTargetMipmap(le),Q.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let xt=0,Bt=O.length;xt<Bt;xt++){let It=O[xt],wt=It.object,ke=It.geometry,Ft=It.material,ut=It.group;if(Ft.side===xi&&wt.layers.test(V.layers)){let Rn=Ft.side;Ft.side=_n,Ft.needsUpdate=!0,hg(wt,z,V,ke,Ft,ut),Ft.side=Rn,Ft.needsUpdate=!0,at=!0}}at===!0&&(pe.updateMultisampleRenderTarget(le),pe.updateRenderTargetMipmap(le))}y.setRenderTarget(Ae,Se,Be),y.setClearColor(H,W),Fe!==void 0&&(V.viewport=Fe),y.toneMapping=He}function wl(w,O,z){let V=O.isScene===!0?O.overrideMaterial:null;for(let F=0,le=w.length;F<le;F++){let ve=w[F],Ae=ve.object,Se=ve.geometry,Be=ve.group,He=ve.material;He.allowOverride===!0&&V!==null&&(He=V),Ae.layers.test(z.layers)&&hg(Ae,O,z,Se,He,Be)}}function hg(w,O,z,V,F,le){w.onBeforeRender(y,O,z,V,F,le),w.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(y,O,z,V,w,le),F.transparent===!0&&F.side===xi&&F.forceSinglePass===!1?(F.side=_n,F.needsUpdate=!0,y.renderBufferDirect(z,O,V,F,w,le),F.side=ni,F.needsUpdate=!0,y.renderBufferDirect(z,O,V,F,w,le),F.side=xi):y.renderBufferDirect(z,O,V,F,w,le),w.onAfterRender(y,O,z,V,F,le)}function El(w,O,z){O.isScene!==!0&&(O=Ce);let V=re.get(w),F=p.state.lights,le=p.state.shadowsArray,ve=F.state.version,Ae=q.getParameters(w,F.state,le,O,z),Se=q.getProgramCacheKey(Ae),Be=V.programs;V.environment=w.isMeshStandardMaterial?O.environment:null,V.fog=O.fog,V.envMap=(w.isMeshStandardMaterial?We:Ye).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Be===void 0&&(w.addEventListener("dispose",ee),Be=new Map,V.programs=Be);let He=Be.get(Se);if(He!==void 0){if(V.currentProgram===He&&V.lightsStateVersion===ve)return dg(w,Ae),He}else Ae.uniforms=q.getUniforms(w),w.onBeforeCompile(Ae,y),He=q.acquireProgram(Ae,Se),Be.set(Se,He),V.uniforms=Ae.uniforms;let Fe=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Fe.clippingPlanes=de.uniform),dg(w,Ae),V.needsLights=Mx(w),V.lightsStateVersion=ve,V.needsLights&&(Fe.ambientLightColor.value=F.state.ambient,Fe.lightProbe.value=F.state.probe,Fe.directionalLights.value=F.state.directional,Fe.directionalLightShadows.value=F.state.directionalShadow,Fe.spotLights.value=F.state.spot,Fe.spotLightShadows.value=F.state.spotShadow,Fe.rectAreaLights.value=F.state.rectArea,Fe.ltc_1.value=F.state.rectAreaLTC1,Fe.ltc_2.value=F.state.rectAreaLTC2,Fe.pointLights.value=F.state.point,Fe.pointLightShadows.value=F.state.pointShadow,Fe.hemisphereLights.value=F.state.hemi,Fe.directionalShadowMap.value=F.state.directionalShadowMap,Fe.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Fe.spotShadowMap.value=F.state.spotShadowMap,Fe.spotLightMatrix.value=F.state.spotLightMatrix,Fe.spotLightMap.value=F.state.spotLightMap,Fe.pointShadowMap.value=F.state.pointShadowMap,Fe.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=He,V.uniformsList=null,He}function ug(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=ao.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function dg(w,O){let z=re.get(w);z.outputColorSpace=O.outputColorSpace,z.batching=O.batching,z.batchingColor=O.batchingColor,z.instancing=O.instancing,z.instancingColor=O.instancingColor,z.instancingMorph=O.instancingMorph,z.skinning=O.skinning,z.morphTargets=O.morphTargets,z.morphNormals=O.morphNormals,z.morphColors=O.morphColors,z.morphTargetsCount=O.morphTargetsCount,z.numClippingPlanes=O.numClippingPlanes,z.numIntersection=O.numClipIntersection,z.vertexAlphas=O.vertexAlphas,z.vertexTangents=O.vertexTangents,z.toneMapping=O.toneMapping}function bx(w,O,z,V,F){O.isScene!==!0&&(O=Ce),pe.resetTextureUnits();let le=O.fog,ve=V.isMeshStandardMaterial?O.environment:null,Ae=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ls,Se=(V.isMeshStandardMaterial?We:Ye).get(V.envMap||ve),Be=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,He=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Fe=!!z.morphAttributes.position,at=!!z.morphAttributes.normal,xt=!!z.morphAttributes.color,Bt=Gi;V.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Bt=y.toneMapping);let It=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,wt=It!==void 0?It.length:0,ke=re.get(V),Ft=p.state.lights;if(ct===!0&&($===!0||w!==v)){let pn=w===v&&V.id===S;de.setState(V,w,pn)}let ut=!1;V.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Ft.state.version||ke.outputColorSpace!==Ae||F.isBatchedMesh&&ke.batching===!1||!F.isBatchedMesh&&ke.batching===!0||F.isBatchedMesh&&ke.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&ke.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&ke.instancing===!1||!F.isInstancedMesh&&ke.instancing===!0||F.isSkinnedMesh&&ke.skinning===!1||!F.isSkinnedMesh&&ke.skinning===!0||F.isInstancedMesh&&ke.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&ke.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&ke.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&ke.instancingMorph===!1&&F.morphTexture!==null||ke.envMap!==Se||V.fog===!0&&ke.fog!==le||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==de.numPlanes||ke.numIntersection!==de.numIntersection)||ke.vertexAlphas!==Be||ke.vertexTangents!==He||ke.morphTargets!==Fe||ke.morphNormals!==at||ke.morphColors!==xt||ke.toneMapping!==Bt||ke.morphTargetsCount!==wt)&&(ut=!0):(ut=!0,ke.__version=V.version);let Rn=ke.currentProgram;ut===!0&&(Rn=El(V,O,F));let dr=!1,In=!1,Lo=!1,Ut=Rn.getUniforms(),Un=ke.uniforms;if(J.useProgram(Rn.program)&&(dr=!0,In=!0,Lo=!0),V.id!==S&&(S=V.id,In=!0),dr||v!==w){J.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ut.setValue(D,"projectionMatrix",w.projectionMatrix),Ut.setValue(D,"viewMatrix",w.matrixWorldInverse);let Sn=Ut.map.cameraPosition;Sn!==void 0&&Sn.setValue(D,Ee.setFromMatrixPosition(w.matrixWorld)),Z.logarithmicDepthBuffer&&Ut.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Ut.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,In=!0,Lo=!0)}if(F.isSkinnedMesh){Ut.setOptional(D,F,"bindMatrix"),Ut.setOptional(D,F,"bindMatrixInverse");let pn=F.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Ut.setValue(D,"boneTexture",pn.boneTexture,pe))}F.isBatchedMesh&&(Ut.setOptional(D,F,"batchingTexture"),Ut.setValue(D,"batchingTexture",F._matricesTexture,pe),Ut.setOptional(D,F,"batchingIdTexture"),Ut.setValue(D,"batchingIdTexture",F._indirectTexture,pe),Ut.setOptional(D,F,"batchingColorTexture"),F._colorsTexture!==null&&Ut.setValue(D,"batchingColorTexture",F._colorsTexture,pe));let kn=z.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&oe.update(F,z,Rn),(In||ke.receiveShadow!==F.receiveShadow)&&(ke.receiveShadow=F.receiveShadow,Ut.setValue(D,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Un.envMap.value=Se,Un.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&O.environment!==null&&(Un.envMapIntensity.value=O.environmentIntensity),In&&(Ut.setValue(D,"toneMappingExposure",y.toneMappingExposure),ke.needsLights&&Sx(Un,Lo),le&&V.fog===!0&&ne.refreshFogUniforms(Un,le),ne.refreshMaterialUniforms(Un,V,G,te,p.state.transmissionRenderTarget[w.id]),ao.upload(D,ug(ke),Un,pe)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ao.upload(D,ug(ke),Un,pe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Ut.setValue(D,"center",F.center),Ut.setValue(D,"modelViewMatrix",F.modelViewMatrix),Ut.setValue(D,"normalMatrix",F.normalMatrix),Ut.setValue(D,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let pn=V.uniformsGroups;for(let Sn=0,Ju=pn.length;Sn<Ju;Sn++){let ws=pn[Sn];Ke.update(ws,Rn),Ke.bind(ws,Rn)}}return Rn}function Sx(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Mx(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,O,z){let V=re.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),re.get(w.texture).__webglTexture=O,re.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let z=re.get(w);z.__webglFramebuffer=O,z.__useDefaultFramebuffer=O===void 0};let wx=D.createFramebuffer();this.setRenderTarget=function(w,O=0,z=0){C=w,T=O,E=z;let V=!0,F=null,le=!1,ve=!1;if(w){let Se=re.get(w);if(Se.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(D.FRAMEBUFFER,null),V=!1;else if(Se.__webglFramebuffer===void 0)pe.setupRenderTarget(w);else if(Se.__hasExternalTextures)pe.rebindTextures(w,re.get(w.texture).__webglTexture,re.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Fe=w.depthTexture;if(Se.__boundDepthTexture!==Fe){if(Fe!==null&&re.has(Fe)&&(w.width!==Fe.image.width||w.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(w)}}let Be=w.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(ve=!0);let He=re.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(He[O])?F=He[O][z]:F=He[O],le=!0):w.samples>0&&pe.useMultisampledRTT(w)===!1?F=re.get(w).__webglMultisampledFramebuffer:Array.isArray(He)?F=He[z]:F=He,I.copy(w.viewport),L.copy(w.scissor),k=w.scissorTest}else I.copy(j).multiplyScalar(G).floor(),L.copy(be).multiplyScalar(G).floor(),k=qe;if(z!==0&&(F=wx),J.bindFramebuffer(D.FRAMEBUFFER,F)&&V&&J.drawBuffers(w,F),J.viewport(I),J.scissor(L),J.setScissorTest(k),le){let Se=re.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,Se.__webglTexture,z)}else if(ve){let Se=O;for(let Be=0;Be<w.textures.length;Be++){let He=re.get(w.textures[Be]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Be,He.__webglTexture,z,Se)}}else if(w!==null&&z!==0){let Se=re.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Se.__webglTexture,z)}S=-1},this.readRenderTargetPixels=function(w,O,z,V,F,le,ve,Ae=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se){J.bindFramebuffer(D.FRAMEBUFFER,Se);try{let Be=w.textures[Ae],He=Be.format,Fe=Be.type;if(!Z.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-V&&z>=0&&z<=w.height-F&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ae),D.readPixels(O,z,V,F,Le.convert(He),Le.convert(Fe),le))}finally{let Be=C!==null?re.get(C).__webglFramebuffer:null;J.bindFramebuffer(D.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(w,O,z,V,F,le,ve,Ae=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se)if(O>=0&&O<=w.width-V&&z>=0&&z<=w.height-F){J.bindFramebuffer(D.FRAMEBUFFER,Se);let Be=w.textures[Ae],He=Be.format,Fe=Be.type;if(!Z.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,at),D.bufferData(D.PIXEL_PACK_BUFFER,le.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ae),D.readPixels(O,z,V,F,Le.convert(He),Le.convert(Fe),0);let xt=C!==null?re.get(C).__webglFramebuffer:null;J.bindFramebuffer(D.FRAMEBUFFER,xt);let Bt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await k_(D,Bt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,at),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,le),D.deleteBuffer(at),D.deleteSync(Bt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,z=0){let V=Math.pow(2,-z),F=Math.floor(w.image.width*V),le=Math.floor(w.image.height*V),ve=O!==null?O.x:0,Ae=O!==null?O.y:0;pe.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,z,0,0,ve,Ae,F,le),J.unbindTexture()};let Ex=D.createFramebuffer(),Tx=D.createFramebuffer();this.copyTextureToTexture=function(w,O,z=null,V=null,F=0,le=null){le===null&&(F!==0?(Ur("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=F,F=0):le=0);let ve,Ae,Se,Be,He,Fe,at,xt,Bt,It=w.isCompressedTexture?w.mipmaps[le]:w.image;if(z!==null)ve=z.max.x-z.min.x,Ae=z.max.y-z.min.y,Se=z.isBox3?z.max.z-z.min.z:1,Be=z.min.x,He=z.min.y,Fe=z.isBox3?z.min.z:0;else{let kn=Math.pow(2,-F);ve=Math.floor(It.width*kn),Ae=Math.floor(It.height*kn),w.isDataArrayTexture?Se=It.depth:w.isData3DTexture?Se=Math.floor(It.depth*kn):Se=1,Be=0,He=0,Fe=0}V!==null?(at=V.x,xt=V.y,Bt=V.z):(at=0,xt=0,Bt=0);let wt=Le.convert(O.format),ke=Le.convert(O.type),Ft;O.isData3DTexture?(pe.setTexture3D(O,0),Ft=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(pe.setTexture2DArray(O,0),Ft=D.TEXTURE_2D_ARRAY):(pe.setTexture2D(O,0),Ft=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);let ut=D.getParameter(D.UNPACK_ROW_LENGTH),Rn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),dr=D.getParameter(D.UNPACK_SKIP_PIXELS),In=D.getParameter(D.UNPACK_SKIP_ROWS),Lo=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,It.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,It.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Be),D.pixelStorei(D.UNPACK_SKIP_ROWS,He),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Fe);let Ut=w.isDataArrayTexture||w.isData3DTexture,Un=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let kn=re.get(w),pn=re.get(O),Sn=re.get(kn.__renderTarget),Ju=re.get(pn.__renderTarget);J.bindFramebuffer(D.READ_FRAMEBUFFER,Sn.__webglFramebuffer),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ju.__webglFramebuffer);for(let ws=0;ws<Se;ws++)Ut&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,re.get(w).__webglTexture,F,Fe+ws),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,re.get(O).__webglTexture,le,Bt+ws)),D.blitFramebuffer(Be,He,ve,Ae,at,xt,ve,Ae,D.DEPTH_BUFFER_BIT,D.NEAREST);J.bindFramebuffer(D.READ_FRAMEBUFFER,null),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(F!==0||w.isRenderTargetTexture||re.has(w)){let kn=re.get(w),pn=re.get(O);J.bindFramebuffer(D.READ_FRAMEBUFFER,Ex),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,Tx);for(let Sn=0;Sn<Se;Sn++)Ut?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,kn.__webglTexture,F,Fe+Sn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,kn.__webglTexture,F),Un?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,pn.__webglTexture,le,Bt+Sn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,pn.__webglTexture,le),F!==0?D.blitFramebuffer(Be,He,ve,Ae,at,xt,ve,Ae,D.COLOR_BUFFER_BIT,D.NEAREST):Un?D.copyTexSubImage3D(Ft,le,at,xt,Bt+Sn,Be,He,ve,Ae):D.copyTexSubImage2D(Ft,le,at,xt,Be,He,ve,Ae);J.bindFramebuffer(D.READ_FRAMEBUFFER,null),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Un?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Ft,le,at,xt,Bt,ve,Ae,Se,wt,ke,It.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Ft,le,at,xt,Bt,ve,Ae,Se,wt,It.data):D.texSubImage3D(Ft,le,at,xt,Bt,ve,Ae,Se,wt,ke,It):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,le,at,xt,ve,Ae,wt,ke,It.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,le,at,xt,It.width,It.height,wt,It.data):D.texSubImage2D(D.TEXTURE_2D,le,at,xt,ve,Ae,wt,ke,It);D.pixelStorei(D.UNPACK_ROW_LENGTH,ut),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Rn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,dr),D.pixelStorei(D.UNPACK_SKIP_ROWS,In),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Lo),le===0&&O.generateMipmaps&&D.generateMipmap(Ft),J.unbindTexture()},this.initRenderTarget=function(w){re.get(w).__webglFramebuffer===void 0&&pe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?pe.setTextureCube(w,0):w.isData3DTexture?pe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?pe.setTexture2DArray(w,0):pe.setTexture2D(w,0),J.unbindTexture()},this.resetState=function(){T=0,E=0,C=null,J.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var Zf={};fg(Zf,{CLOTHC:()=>Mi,Chef:()=>Ei,EXTRA:()=>$f,FACE:()=>Yf,GLOW:()=>qs,HAIR:()=>Vh,HAIRC:()=>Oa,HAT:()=>qf,Mk:()=>Qe,OUTFIT:()=>Xf,SKIN:()=>La,TOP:()=>Wf,VM:()=>co,defLook:()=>fo,fishMk:()=>Xn,iconModel:()=>Xi,itemMesh:()=>Na,kit:()=>uo,loadKit:()=>Gf,moldFood:()=>zh,randLook:()=>Jf,shared:()=>wi,stationMesh:()=>ho});function M0(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new zt,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=S0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let m=S0(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function S0(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Nt(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let _=h.getComponent(d,m);a.setComponent(d+u,m,_)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Ia=new P;function Wn(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ia.copy(e),Ia[i]=0,Ia.normalize();let c=.5*o/(o+a),h=1-Ia.angleTo(n)/l;return Math.sign(Ia[t])===1?h*c:a/(o+a)+c+c*(1-h)}var kh=class n extends ls{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new P,c=new P,h=new P(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,_=new P,g=.5/o;for(let p=0,b=0;p<u.length;p+=3,b+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:_.set(1,0,0),f[b+0]=Wn(_,c,"z","y",r,i),f[b+1]=1-Wn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[b+0]=1-Wn(_,c,"z","y",r,i),f[b+1]=1-Wn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[b+0]=1-Wn(_,c,"x","z",r,e),f[b+1]=Wn(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),f[b+0]=1-Wn(_,c,"x","z",r,e),f[b+1]=1-Wn(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),f[b+0]=1-Wn(_,c,"x","y",r,e),f[b+1]=1-Wn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[b+0]=Wn(_,c,"x","y",r,e),f[b+1]=1-Wn(_,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var w0={pot_large:{t:"r",v:451,p:0,n:5412,u:6768,i:10376,c:1164},pot_A:{t:"r",v:346,p:12704,n:16856,u:17896,i:20664,c:972},chair_stool:{t:"r",v:262,p:22608,n:25752,u:26540,i:28636,c:816},crate:{t:"r",v:256,p:30268,n:33340,u:34108,i:36156,c:396},crate_lid:{t:"r",v:360,p:36948,n:41268,u:42348,i:45228,c:492},jar_A_medium:{t:"r",v:190,p:46212,n:48492,u:49064,i:50584,c:564},jar_B_medium:{t:"r",v:190,p:51712,n:53992,u:54564,i:56084,c:564},jar_C_medium:{t:"r",v:190,p:57212,n:59492,u:60064,i:61584,c:564},papertowel:{t:"r",v:224,p:62712,n:65400,u:66072,i:67864,c:684},menu:{t:"r",v:150,p:69232,n:71032,u:71484,i:72684,c:324},bowl:{t:"r",v:210,p:73332,n:75852,u:76484,i:78164,c:768},bowl_small:{t:"r",v:226,p:79700,n:82412,u:83092,i:84900,c:768},ketchup:{t:"r",v:170,p:86436,n:88476,u:88988,i:90348,c:504},mustard:{t:"r",v:170,p:91356,n:93396,u:93908,i:95268,c:504},cuttingboard:{t:"r",v:62,p:96276,n:97020,u:97208,i:97704,c:114},crate_onions:{t:"r",v:1586,p:97932,n:116964,u:121724,i:134412,c:4956},crate_potatoes:{t:"r",v:736,p:144324,n:153156,u:155364,i:161252,c:3204},lid_large:{t:"r",v:183,p:167660,n:169856,u:170408,i:171872,c:600},building_A_withoutBase:{t:"c",v:819,p:173072,n:182900,u:185360,i:191912,c:1305},building_B_withoutBase:{t:"c",v:1104,p:194524,n:207772,u:211084,i:219916,c:1758},building_C_withoutBase:{t:"c",v:1236,p:223432,n:238264,u:241972,i:251860,c:1998},building_D_withoutBase:{t:"c",v:1581,p:255856,n:274828,u:279572,i:292220,c:2544},building_E_withoutBase:{t:"c",v:1762,p:297308,n:318452,u:323740,i:337836,c:2850},building_F_withoutBase:{t:"c",v:2019,p:343536,n:367764,u:373824,i:389976,c:3291},streetlight:{t:"c",v:190,p:396560,n:398840,u:399412,i:400932,c:528},bench:{t:"c",v:80,p:401988,n:402948,u:403188,i:403828,c:132},trash_A:{t:"c",v:16,p:404092,n:404284,u:404332,i:404460,c:54},trash_B:{t:"c",v:16,p:404568,n:404760,u:404808,i:404936,c:54},dumpster:{t:"c",v:232,p:405044,n:407828,u:408524,i:410380,c:378},firehydrant:{t:"c",v:218,p:411136,n:413752,u:414408,i:416152,c:540},box_A:{t:"c",v:64,p:417232,n:418e3,u:418192,i:418704,c:96},box_B:{t:"c",v:38,p:418896,n:419352,u:419468,i:419772,c:60},car_hatchback:{t:"c",v:1504,p:419892,n:437940,u:442452,i:454484,c:3582},car_taxi:{t:"c",v:1653,p:461648,n:481484,u:486444,i:499668,c:3768},bush:{t:"c",v:82,p:507204,n:508188,u:508436,i:509092,c:216}};var co=new yi({vertexColors:!0}),qs=new mi({vertexColors:!0}),Vf={},Da=null,kf={};async function Gf(n){let[e,t,i]=await Promise.all([fetch(n+"kit.bin").then(s=>s.arrayBuffer()),...["r","c"].map(s=>new va().loadAsync(n+"tex_"+s+".png"))]);Da=e;for(let[s,r]of[["r",t],["c",i]])r.flipY=!1,r.colorSpace=$t,r.magFilter=r.minFilter=Nn,r.generateMipmaps=!1,Vf[s]=new yi({map:r});Vf.c.color.set("#8b8fb8")}function uo(n,e=.5){let t=w0[n];if(!kf[n]){let s=new zt;s.setAttribute("position",new Nt(new Float32Array(Da,t.p,t.v*3),3)),s.setAttribute("normal",new Nt(new Int8Array(Da,t.n,t.v*3),3,!0)),s.setAttribute("uv",new Nt(new Float32Array(Da,t.u,t.v*2),2)),s.setIndex(new Nt(new Uint16Array(Da,t.i,t.c),1)),kf[n]=s}let i=new Lt(kf[n],Vf[t.t]);return i.scale.setScalar(e),i.castShadow=i.receiveShadow=!0,i}var Qe=class{constructor(){this.g=[],this.m=new _t}add(e,t,i=0,s=0,r=0,o={}){let a=e.index?e.toNonIndexed():e.clone();for(let f of Object.keys(a.attributes))f!=="position"&&f!=="normal"&&a.deleteAttribute(f);let l=new Mn(o.rx||0,o.ry||0,o.rz||0),c=o.s?Array.isArray(o.s)?o.s:[o.s,o.s,o.s]:[1,1,1];a.applyMatrix4(new _t().compose(new P(i,s,r),new ii().setFromEuler(l),new P(...c)));let h=new Je(t),u=a.attributes.position.count,d=new Float32Array(u*3);for(let f=0;f<u;f++)d[f*3]=h.r,d[f*3+1]=h.g,d[f*3+2]=h.b;return a.setAttribute("color",new Nt(d,3)),this.g.push(a),this}box(e,t,i,s,r,o,a,l={}){let c=Math.min(l.r??.03,t/2.01,i/2.01,s/2.01);return this.add(new kh(t,i,s,2,c),e,r,o,a,l)}cyl(e,t,i,s,r,o,a,l={}){return this.add(new cs(t,i,s,l.seg||18),e,r,o,a,l)}sph(e,t,i,s,r,o={}){return this.add(new _i(t,o.seg||16,o.seg2||12),e,i,s,r,o)}cap(e,t,i,s,r,o,a={}){return this.add(new aa(t,i,5,12),e,s,r,o,a)}tor(e,t,i,s,r,o,a={}){return this.add(new Zr(t,i,8,a.seg||22,a.arc||Math.PI*2),e,s,r,o,a)}geo(){return M0(this.g)}mesh(e=co){let t=new Lt(this.geo(),e);return t.castShadow=t.receiveShadow=e===co,t}},Bf={};function wi(n,e){Bf[n]||(Bf[n]=e().geo());let t=new Lt(Bf[n],co);return t.castShadow=!0,t.receiveShadow=!0,t}function yE(){let n=new $r;return n.moveTo(-.2,0),n.bezierCurveTo(-.2,.1,-.1,.135,0,.125),n.bezierCurveTo(.02,.17,.08,.165,.09,.115),n.bezierCurveTo(.13,.09,.15,.06,.165,.045),n.bezierCurveTo(.2,.11,.27,.13,.285,.1),n.bezierCurveTo(.27,.05,.25,.02,.25,0),n.bezierCurveTo(.25,-.02,.27,-.05,.285,-.1),n.bezierCurveTo(.27,-.13,.2,-.11,.165,-.045),n.bezierCurveTo(.12,-.1,.02,-.135,-.05,-.125),n.bezierCurveTo(-.14,-.115,-.2,-.08,-.2,0),n}function Xn(n,e=0,t=0,i=0,s={}){let r=s.raw,o=s.burnt,a=o?"#3a2a22":r?"#f3dfae":s.f==="custard"?"#efb04a":"#d98b3a",l=o?"#241a16":r?"#e2c78c":s.f==="custard"?"#cf8327":"#a8601f",c=s.k||1,h=s.ry||0,u=s.tilt||0,d=new Qe;d.add(new ga(yE(),{depth:.045,bevelEnabled:!0,bevelThickness:.035,bevelSize:.03,bevelSegments:4,curveSegments:14}),a,0,0,-.022),d.sph(l,.021,-.125,.03,.062,{s:[1,1,.6]}),d.tor(l,.07,.009,-.1,0,.058,{arc:1.9,rz:-.95});for(let[m,_]of[[0,.02],[.045,.09],[-.045,.09],[0,.14]])d.tor(l,.036,.0085,_-.03,m,.058,{arc:2.2,rz:-1.1,seg:10});for(let m of[-.05,0,.05])d.box(l,.05,.009,.012,.225,m,.055,{rz:m*3,r:.004});d.box(l,.03,.008,.012,-.195,-.02,.045,{r:.003,rz:.3});let f=d.geo();return f.applyMatrix4(new _t().makeRotationFromEuler(new Mn(-Math.PI/2+u,0,h,"YXZ"))),f.scale(c,c,c),f.translate(e,t,i),n.g.push(f),n}var vE=n=>n.slice(5);function Na(n){let e=n.k+(n.c?"|"+[...n.c].sort().join():"")+(n.f||"");return wi("it_"+e,()=>{let t=new Qe;switch(n.k){case"batter":t.cyl("#d9dde2",.13,.15,.2,0,.1,0).cyl("#f2f4f6",.135,.135,.02,0,.205,0).cyl("#f3dfae",.115,.115,.012,0,.217,0).cyl("#d9dde2",.022,.035,.17,.18,.15,0,{rz:-.75}).tor("#8a4b2a",.085,.018,-.15,.12,0,{arc:4.2,rz:1.05});break;case"bean":t.cyl("#c9ced6",.15,.1,.1,0,.05,0).sph("#5a2430",.13,0,.09,0,{s:[1,.5,1]}).sph("#6e2f3c",.05,.05,.14,.02).sph("#6e2f3c",.045,-.04,.145,-.03).cap("#c98b4a",.016,.2,.1,.2,0,{rz:-.6});break;case"custard":t.cyl("#c9ced6",.15,.1,.1,0,.05,0).sph("#ffdc6b",.13,0,.09,0,{s:[1,.55,1]}).sph("#ffe693",.05,.02,.16,0).cap("#c98b4a",.016,.2,.1,.2,0,{rz:-.6});break;case"fish":Xn(t,0,.06,0,{f:n.f});break;case"bag":{t.box("#f4ead6",.3,.24,.16,0,.24/2,0,{r:.02}).box("#e8472f",.3+.004,.05,.164,0,.1,0,{r:.008}).box("#cdb890",.3-.03,.01,.13,0,.24,0,{r:.003}),n.c.forEach((r,o)=>{let a=(o-(n.c.length-1)/2)*.075;r==="oden"?t.cap("#d9a35e",.009,.3,a,.24+.1,.02,{rz:-a}).box("#f0d9a4",.055,.05,.035,a,.24+.05,.02,{r:.016}).box("#f0d9a4",.06,.05,.035,a,.24+.11,.02,{r:.016}):Xn(t,a,.24+.04,o%2*.03-.02,{f:vE(r),k:.72,tilt:1.45,ry:-1.57-a})});break}default:t.box("#888",.2,.2,.2,0,.1,0)}return t})}var xE="#c3c9d2",bE="#9aa3b0",E0="#b9733c",SE="#8f5328",Hf="#ef5a2c",ME="#c73f1b";function Bh(n,e=xE,t=Hf){n.box(t,.96,.4,.96,0,.22,0,{r:.04}),n.box(ME,.97,.04,.97,0,.05,0,{r:.015}),n.box(e,1,.07,1,0,.455,0,{r:.022})}var Wf=.49;function ho(n){let e=new Et,t=wi("st_"+n,()=>{let i=new Qe;if(n==="counter"){i.box(SE,.94,.4,.94,0,.22,0,{r:.03});for(let s=0;s<4;s++)i.box(s%2?E0:"#c47f45",.245,.07,1,-.375+s*.25,.455,0,{r:.018});for(let s of[-.3,0,.3])i.box("#7c4521",.02,.32,.95,s,.23,0,{r:.005})}else if(n==="serve"){i.box(Hf,.98,.42,.96,0,.22,0,{r:.03});for(let s=0;s<4;s++)i.box(s%2?"#fff3df":Hf,.246,.3,.02,-.375+s*.25,.24,.485,{r:.004});i.box("#e2a45f",1.02,.08,1.04,0,.46,0,{r:.025}).box("#fff3df",.5,.012,.34,0,.505,.18,{r:.004}).box("#f0b429",.44,.014,.28,0,.506,.18,{r:.004}).box("#fff3df",.38,.016,.22,0,.507,.18,{r:.004})}else if(n==="batter")Bh(i),i.cyl("#e8ebef",.36,.33,.26,0,.6,0).cyl("#aeb5c0",.37,.37,.03,0,.73,0).cyl("#f3dfae",.33,.33,.02,0,.745,0).cap("#aeb5c0",.018,.34,.16,.86,-.05,{rz:-.5}).cyl("#fbeec9",.09,.09,.012,-.08,.758,.08);else if(n==="bean"||n==="custard"){let s=n==="bean"?["#5a2430","#6e2f3c","#7d3a48"]:["#f7c948","#ffdc6b","#ffe693"];Bh(i),i.cyl("#e8ebef",.38,.3,.2,0,.57,0).cyl("#aeb5c0",.39,.39,.025,0,.67,0).sph(s[0],.35,0,.66,0,{s:[1,.42,1]});for(let r=0;r<11;r++)i.sph(s[1+r%2],.06+r%3*.012,Math.cos(r*2.4)*.055*r**.6,.8-.012*r,Math.sin(r*2.4)*.055*r**.6,{seg:9,seg2:7});i.cap("#c98b4a",.022,.34,.2,.86,.04,{rz:-.6})}else if(n==="bag"){Bh(i,E0),i.box("#8f5328",.7,.06,.5,0,.52,0,{r:.02});for(let s=0;s<6;s++)i.box(s%2?"#f4ead6":"#e9dcc0",.4,.035,.3,s%2*.02-.01,.565+s*.034,s%3*.012,{r:.008,ry:(s%3-1)*.05});i.box("#e8472f",.402,.036,.08,0,.737,.02,{r:.008})}else if(n==="mold")i.box("#454a55",.96,.36,.96,0,.2,0,{r:.04}).box(bE,1,.05,1,0,.4,0,{r:.02}).box("#3d8ad6",.12,.12,.03,.28,.22,.48,{r:.02}).cyl("#e8472f",.045,.045,.05,-.05,.22,.49,{rx:1.57}).cyl("#e8472f",.045,.045,.05,-.25,.22,.49,{rx:1.57}).box("#2b2f38",.94,.08,.78,0,.47,.02,{r:.03});else if(n==="oden"){Bh(i),i.box("#8d96a3",.84,.24,.74,0,.6,0,{r:.04}).box("#c3c9d2",.88,.04,.78,0,.72,0,{r:.015}).box("#c98a3d",.76,.02,.66,0,.735,0,{r:.01}).box("#c3c9d2",.03,.05,.66,0,.735,0,{r:.01});for(let[s,r]of[[-.2,.1],[.22,-.12],[.15,.2]])i.cyl("#f5efd9",.085,.085,.05,s,.75,r).cyl("#e7ddb8",.05,.05,.052,s,.751,r)}else n==="bin"&&i.cyl("#4e9a63",.36,.3,.52,0,.28,0,{seg:20}).cyl("#3d7f50",.39,.39,.07,0,.56,0,{seg:20}).cyl("#23392b",.3,.3,.02,0,.595,0).box("#fff3df",.26,.2,.02,0,.32,.335,{rx:-.11,r:.01}).tor("#4e9a63",.05,.014,0,.32,.348);return i});if(e.add(t),n==="mold"){e.userData.cav=wi("moldcav",()=>{let r=new Qe;r.box("#1d2027",.9,.03,.74,0,.51,.02,{r:.012});for(let o of[-.16,.2])r.box("#363b46",.72,.012,.31,0,.526,o,{r:.05});return r}),e.add(e.userData.cav);let i=new Et;i.position.set(0,.53,-.36),i.add(wi("moldlid",()=>{let r=new Qe;return r.box("#2b2f38",.92,.07,.74,0,.04,.37,{r:.03}).box("#3b404c",.8,.02,.6,0,.08,.37,{r:.02}),Xn(r,0,.09,.2,{burnt:1,k:1.15}),Xn(r,0,.09,.54,{burnt:1,k:1.15}),r.cap("#8a4b2a",.03,.14,0,.05,.8,{rx:1.57}),r})),i.rotation.x=-1.75,e.add(i),e.userData.lid=i;let s=new Qe;for(let r=0;r<7;r++)s.cyl(r%2?"#6fc6ff":"#ffb14a",0,.035,.1,-.3+r*.1,.38,.44,{seg:7});e.userData.fire=s.mesh(qs),e.userData.fire.visible=!1,e.add(e.userData.fire),e.userData.food=new Et,e.add(e.userData.food)}if(n==="oden"){e.userData.sk=[];for(let i=0;i<4;i++){let s=wi("skewer",()=>{let r=new Qe;r.cap("#d9a35e",.011,.42,0,.1,0);for(let o=0;o<3;o++)r.box("#f0d9a4",.09,.055,.05,o%2*.014-.007,.02+o*.06,0,{r:.022});return r});s.position.set(-.28+i*.18,.75,-.02+i%2*.1),s.rotation.set(-.35,0,.12*(i-1.5)),e.add(s),e.userData.sk.push(s)}}return e}function zh(n,e){return n==="empty"?null:wi("mf_"+n+e,()=>{let t=new Qe;for(let i of[-.16,.2])n==="flip2"?Xn(t,0,.55,i,{f:e,k:1.12}):n==="batter"||n==="fill"||n==="a"?(Xn(t,0,.53,i,{raw:1,k:n==="a"?1.12:.98}),n==="fill"&&t.sph(e==="bean"?"#5a2430":"#ffd257",.07,-.01,.57,i,{s:[1.4,.5,.8]})):Xn(t,0,.55,i,{f:e,k:1.12,burnt:n==="burnt"});return t})}var La=["#ffdfc4","#f7c9a0","#e8ac7c","#c4865a","#8d5a3a"],Oa=["#2b2023","#5b3524","#8e5a33","#c98d4b","#e7c06a","#c2485a","#e88aa8","#7a6ad8","#4f8fc9","#e9e6e0"],Mi=["#e8472f","#f0912d","#f5c93b","#6fb552","#2f9c8c","#3b82d0","#6a5bd0","#d95c96","#f4f1ea","#3a3d4d"],Vh=[["short","\uC9E7\uC740 \uBA38\uB9AC",0],["dandy","\uB304\uB514\uCEF7",0],["bob","\uB2E8\uBC1C",0],["long","\uAE34 \uC0DD\uBA38\uB9AC",0],["pony","\uD3EC\uB2C8\uD14C\uC77C",0],["bun","\uB2F9\uACE0 \uBA38\uB9AC",600],["twin","\uC591\uAC08\uB798",600],["perm","\uBF40\uAE00 \uD30C\uB9C8",900]],Xf=[["sweat","\uB9E8\uD22C\uB9E8",0],["padding","\uD328\uB529",0],["overall","\uBA5C\uBE75\uBC14\uC9C0",500],["dobok","\uB3C4\uBCF5",800],["stripe","\uC904\uBB34\uB2AC \uD2F0",500],["hanbok","\uC0DD\uD65C\uD55C\uBCF5",1500]],qf=[["none","\uC5C6\uC74C",0],["band","\uBA38\uB9BF\uC218\uAC74",0],["beanie","\uBC29\uC6B8 \uD138\uBAA8\uC790",400],["cap","\uCEA1 \uBAA8\uC790",400],["muffs","\uADC0\uB9C8\uAC1C",600],["chef","\uC694\uB9AC\uC0AC \uBAA8\uC790",900],["rabbit","\uD1A0\uB07C \uBA38\uB9AC\uB760",1200],["fish","\uBD95\uC5B4\uBE75 \uBAA8\uC790",2500]],Yf=[["smile","\uC0DD\uAE0B",0],["round","\uB3D9\uAE00",0],["wink","\uC719\uD06C",300],["sleepy","\uB098\uB978",300],["proud","\uB2F9\uB2F9",500]],$f=[["none","\uC5C6\uC74C",0],["glass","\uB3D9\uADF8\uB780 \uC548\uACBD",400],["sun","\uC120\uAE00\uB77C\uC2A4",800],["scarf","\uBAA9\uB3C4\uB9AC",600],["mask","\uB9C8\uC2A4\uD06C",300]],fo=n=>n?{skin:0,hair:"bob",hc:1,out:"sweat",oc:7,ap:8,hat:"none",tc:0,face:"smile",ex:"none"}:{skin:1,hair:"dandy",hc:0,out:"sweat",oc:5,ap:0,hat:"band",tc:0,face:"smile",ex:"none"},zf={};function T0(n,e,t){let i=n+e+t;if(zf[i])return zf[i];let s=document.createElement("canvas");s.width=s.height=256;let r=s.getContext("2d");r.lineCap="round",r.lineJoin="round";let o=82,a=174,l=126,c="#33211d",h=(_,g)=>{if(r.fillStyle=r.strokeStyle=c,r.lineWidth=9,e==="happy"||g==="arc"){r.beginPath(),r.arc(_,l+8,17,Math.PI*1.12,Math.PI*1.88),r.stroke();return}let p=n==="round"?25:n==="sleepy"?13:21;r.beginPath(),r.ellipse(_,l,n==="round"?18:15,p,0,0,7),r.fill(),r.fillStyle="#fff",r.beginPath(),r.arc(_+5,l-p*.42,n==="sleepy"?4:6.5,0,7),r.fill(),r.globalAlpha=.8,r.beginPath(),r.arc(_-5,l+p*.4,3,0,7),r.fill(),r.globalAlpha=1,n==="sleepy"&&(r.strokeStyle=c,r.lineWidth=8,r.beginPath(),r.moveTo(_-20,l-9),r.lineTo(_+20,l-9),r.stroke())};h(o),h(a,n==="wink"?"arc":0),r.strokeStyle="rgba(70,40,30,.75)",r.lineWidth=7;let u=e==="angry"?[10,-6]:e==="sad"?[-8,5]:n==="proud"?[7,-3]:[0,0],d=l-40;r.beginPath(),r.moveTo(o-16,d-u[0]*.4+(u[1]<0?-4:4)),r.quadraticCurveTo(o,d-8,o+16,d+u[0]),r.moveTo(a+16,d-u[0]*.4+(u[1]<0?-4:4)),r.quadraticCurveTo(a,d-8,a-16,d+u[0]),r.stroke(),r.fillStyle="rgba(255,110,100,.42)";for(let _ of[o-22,a+22])r.beginPath(),r.ellipse(_,l+34,19,12,0,0,7),r.fill();r.strokeStyle="#8a3a33",r.lineWidth=7,r.beginPath();let f=l+42;e==="angry"?(r.moveTo(114,f+10),r.quadraticCurveTo(128,f-4,142,f+10),r.stroke()):e==="sad"?(r.moveTo(116,f+8),r.quadraticCurveTo(128,f,140,f+8),r.stroke()):e==="happy"?(r.fillStyle="#8a3a33",r.moveTo(106,f-4),r.quadraticCurveTo(128,f+36,150,f-4),r.closePath(),r.fill(),r.fillStyle="#ff8f86",r.beginPath(),r.ellipse(128,f+12,10,5,0,0,7),r.fill()):n==="proud"?(r.moveTo(114,f),r.quadraticCurveTo(134,f+12,146,f-6),r.stroke()):(r.moveTo(114,f),r.quadraticCurveTo(128,f+14,142,f),r.stroke());let m=new Fs(s);return m.colorSpace=$t,m.anisotropy=4,zf[i]=new yi({map:m,transparent:!0,depthWrite:!1})}var Pa=.3,A0=[1.08,1,1],Ei=class{constructor(e){this.root=new Et,this.mood="",this.t=Math.random()*9,this.phase=0,this.set(e)}set(e){this.look=e;let t=JSON.stringify(e);if(t===this.key)return;this.key=t,this.root.clear();let i=La[e.skin]||La[0],s=Oa[e.hc]||Oa[0],r=Mi[e.oc]||Mi[0],o=e.ap<0?null:Mi[e.ap],a=Mi[e.tc]||Mi[0],l=v=>"#"+new Je(v).multiplyScalar(.72).getHexString(),c=this.body=new Et,h=new Qe,u="#fbf8f2",d=r,f="#4a5070";if(e.out==="padding")h.sph(r,.235,0,.27,0,{s:[1,.62,.9]}).sph(r,.235,0,.37,0,{s:[.98,.55,.88]}).sph(r,.21,0,.46,0,{s:[1,.5,.9]}).tor(l(r),.13,.04,0,.52,0,{rx:1.57});else if(e.out==="dobok")d=u,f=u,h.cap(u,.19,.14,0,.36,0,{s:[1.04,1,.9]}).cyl(u,.2,.24,.12,0,.23,0).box("#26262c",.05,.26,.02,-.05,.42,.165,{rz:-.5,rx:-.12,r:.008}).box("#26262c",.05,.26,.02,.05,.42,.165,{rz:.5,rx:-.12,r:.008}).tor(r,.198,.026,0,.3,0,{rx:1.57,s:[1.04,.93,1]}).box(r,.045,.13,.025,.035,.235,.215,{rz:.25,r:.01}).box(r,.045,.12,.025,-.035,.235,.215,{rz:-.25,r:.01});else if(e.out==="hanbok")f=l(r),h.cap(r,.19,.12,0,.37,0,{s:[1.05,1,.9]}).cyl(r,.2,.25,.1,0,.25,0).box(u,.045,.24,.02,-.045,.44,.163,{rz:-.55,rx:-.12,r:.008}).box(u,.045,.24,.02,.045,.44,.165,{rz:.55,rx:-.12,r:.008}).box("#e8472f",.03,.17,.02,.05,.3,.195,{rz:.2,r:.008}).box("#e8472f",.03,.13,.02,0,.31,.197,{rz:-.3,r:.008});else if(e.out==="overall")f=r,d=u,h.cap(u,.19,.14,0,.37,0,{s:[1.03,1,.9]}).cyl(r,.203,.215,.16,0,.26,0,{s:[1.03,1,.92]}).box(r,.2,.14,.03,0,.38,.168,{r:.02}).box(r,.035,.2,.02,-.1,.47,.13,{rx:-.5,r:.008}).box(r,.035,.2,.02,.1,.47,.13,{rx:-.5,r:.008}).sph("#f5c93b",.018,-.08,.43,.188).sph("#f5c93b",.018,.08,.43,.188);else if(h.cap(e.out==="stripe"?u:r,.19,.14,0,.36,0,{s:[1.04,1,.9]}),e.out==="stripe"){d=u;for(let v of[.27,.35,.43])h.cyl(r,.1925,.1925,.035,0,v,0,{s:[1.045,1,.905],seg:24})}else h.tor(l(r),.176,.022,0,.23,0,{rx:1.57,s:[1.06,.95,1]});if(o){let v=e.out==="padding"?.04:0,I=["dobok","hanbok","overall"].includes(e.out)?.03:0,L=(k,H,W,X,te,G)=>h.add(new cs(H,W,X,18,1,!0,-G,G*2),k,0,te,0,{s:[1.06,1,.96]});L(o,.2+v,.212+v+I,.19,.295,.85),L(o,.176+v,.2+v,.13,.45,.5),L(l(o),.209+v+I*.6,.214+v+I,.07,.285,.3),h.tor(l(o),.201+v,.01,0,.388,0,{rx:1.57,s:[1.06,.97,1]})}let m=h.mesh();c.add(m),this.legs=[-1,1].map(v=>{let I=new Et;return I.position.set(v*.085,.2,0),I.add(new Qe().cap(f,.07,.06,0,-.07,0).sph(e.out==="dobok"?i:"#5b3a2c",.078,0,-.155,.025,{s:[.95,.6,1.3]}).mesh()),this.root.add(I),I}),this.arms=[-1,1].map(v=>{let I=new Et;I.position.set(v*.185,.46,0);let L=new Qe,k=e.out==="padding"?.074:.056;return L.cap(d,k,.1,0,-.08,0),e.out==="padding"&&L.sph(d,.08,0,-.05,0,{s:[1,.7,1]}).sph(d,.078,0,-.13,0,{s:[1,.7,1]}),e.out==="stripe"&&L.cyl(r,.058,.058,.03,0,-.06,0).cyl(r,.058,.058,.03,0,-.12,0),L.sph(i,.056,0,-.2,0),I.add(L.mesh()),I.userData.s=v,c.add(I),I});let _=this.head=new Et;_.position.y=.76;let g=new Qe;g.sph(i,Pa,0,0,0,{s:A0,seg:28,seg2:22}).sph(i,.055,-Pa*1.06,-.03,0,{s:[.6,1,.9]}).sph(i,.055,Pa*1.06,-.03,0,{s:[.6,1,.9]});let p=e.hat,b=["beanie","cap","chef"].includes(p),x=Pa+.018,y=v=>Math.min(v,.2-T),R=(v,I)=>new _i(x*I,28,16,0,Math.PI*2,0,Math.PI*v);g.add(R(.56,1.03),s,0,0,-.012,{rx:-.52,s:[1.08,1,1.03]});let T=p==="beanie"?.075:p==="cap"?.05:p==="band"?.03:0,E=(v,I,L)=>p==="cap"?0:v.forEach((k,H)=>{I=y(I);let W=Math.sqrt(Math.max(0,.105-k*k*.9-I*I*.2));g.sph(s,.085,k,I,W*.92-.012,{s:[L[0],L[1],.5],rz:-k*1.6,rx:-.35,seg:12})}),C=(v,I,L=.9)=>g.sph(s,.29,0,v,-.075,{s:[1.09,I,L],seg:22});switch(e.hair){case"short":E([-.17,-.06,.06,.17],.19,[1.05,.85]),C(-.03,.86),b||g.sph(s,.05,.02,.33,-.02,{s:[.7,1.2,.7],rz:-.4});break;case"dandy":E([-.2,-.11,0,.1],.17,[1.15,1]),g.sph(s,.08,.19,.19,.17,{s:[1,.8,.6],rz:-.8}),C(-.03,.84);break;case"bob":E([-.17,-.057,.057,.17],.165,[1.1,1.15]),C(-.1,1,.98);for(let v of[-1,1])g.sph(s,.12,v*.27,-.1,.04,{s:[.62,1.5,1.15]});break;case"long":E([-.17,-.06,.06,.17],.175,[1.1,1.05]),C(-.08,.95),g.box(s,.5,.5,.16,0,-.22,-.21,{r:.075,rx:.06});for(let v of[-1,1])g.cap(s,.06,.24,v*.275,-.14,.05);break;case"pony":E([-.17,-.06,.06,.17],.185,[1.05,.95]),C(-.03,.88),g.sph("#e8472f",.055,0,.13,-.33).sph(s,.13,0,.02,-.43,{s:[.85,1.5,.85],rx:.35}).sph(s,.08,0,-.16,-.45,{s:[.8,1.4,.8]});break;case"bun":E([-.17,-.06,.06,.17],.185,[1.05,.95]),C(-.03,.88),b?g.sph(s,.1,0,-.05,-.36):g.sph(s,.135,0,.37,-.06).tor("#e8472f",.085,.025,0,.28,-.05,{rx:1.4});break;case"twin":E([-.17,-.06,.06,.17],.175,[1.05,1.05]),C(-.03,.88);for(let v of[-1,1])g.sph("#f5c93b",.045,v*.31,.03,-.06).sph(s,.1,v*.39,-.06,-.06,{s:[.85,1.4,.85],rz:v*.3}).sph(s,.065,v*.43,-.2,-.05,{s:[.8,1.4,.8]});break;case"perm":for(let v=0;v<30;v++){let I=v*2.4,L=.12+v/30*1.6,k=Math.cos(L)*.29,H=Math.sin(L)*.29,W=Math.sin(I)*H;W>.12&&k<.17||b&&k>.12||g.sph(s,.1,Math.cos(I)*H*1.05,k+.03,W-.02,{seg:10,seg2:8})}break}if(p==="band"&&g.add(new _i(x*1.075,26,14,0,Math.PI*2,0,Math.PI*.4),a,0,.012,-.01,{rx:-.3,s:[1.08,1,1.03]}).sph(a,.05,-.05,.02,-.37,{s:[1.2,.7,.6],rz:.5}).sph(a,.05,.06,-0,-.37,{s:[1.2,.7,.6],rz:-.7}),p==="beanie"&&g.add(new _i(x*1.12,26,14,0,Math.PI*2,0,Math.PI*.46),a,0,.03,-.01,{rx:-.22,s:[1.08,1.06,1.03]}).tor("#fff3df",.325,.05,0,.095,-.035,{rx:1.36,s:[1.07,1.02,1.15]}).sph("#fff3df",.085,0,.41,-.09),p==="cap"&&g.add(new _i(x*1.1,26,14,0,Math.PI*2,0,Math.PI*.45),a,0,.03,-.01,{rx:-.2,s:[1.08,1,1.03]}).cyl(l(a),.2,.2,.03,0,.135,.29,{s:[1.05,1,.95],rx:.18,seg:24}).sph(l(a),.028,0,.385,-.08),p==="chef"&&g.cyl("#fbf8f2",.275,.26,.15,0,.27,-.05,{rx:-.15,seg:26}).sph("#fbf8f2",.17,-.13,.43,-.06).sph("#fbf8f2",.17,.13,.43,-.06).sph("#fbf8f2",.18,0,.47,.02).sph("#fbf8f2",.17,0,.44,-.18).tor(a,.273,.022,0,.225,-.043,{rx:1.42}),p==="muffs"&&g.tor("#3a3d4d",.345,.02,0,.02,0,{arc:Math.PI}).sph(a,.1,-.345,-.03,0,{s:[.65,1,1]}).sph(a,.1,.345,-.03,0,{s:[.65,1,1]}),p==="rabbit"){g.tor(a,.335,.018,0,.03,-.02,{arc:Math.PI});for(let v of[-1,1])g.cap("#fbf8f2",.055,.2,v*.13,.49,-.03,{rz:-v*.18}).cap("#ffb3c0",.03,.17,v*.13,.49,.006,{rz:-v*.18})}p==="fish"&&Xn(g,.02,.4,-.02,{f:"bean",k:1.35,tilt:.12,ry:0}),_.add(g.mesh());let S=new _i(Pa*1.012,24,18,Math.PI/2-.82,1.64,Math.PI/2-.72,1.5);if(this.fm=new Lt(S,T0(e.face,"",e.skin)),this.fm.scale.set(...A0),_.add(this.fm),e.ex==="glass"||e.ex==="sun"){let v=new Qe;for(let I of[-1,1])v.tor("#3a2a2a",.068,.011,I*.108,.012,.292,{ry:I*.33,seg:26}),e.ex==="sun"&&v.cyl("#23232b",.067,.067,.012,I*.108,.012,.288,{rx:1.57,rz:-I*.33});v.cap("#3a2a2a",.009,.04,0,.02,.31,{rz:1.57}),_.add(v.mesh())}e.ex==="mask"&&_.add(new Qe().sph("#fbf8f2",.16,0,-.13,.19,{s:[1.1,.72,.75]}).mesh()),e.ex==="scarf"&&c.add(new Qe().tor(a,.155,.058,0,.52,.01,{rx:1.5}).box(a,.09,.2,.05,.1,.42,.19,{r:.025,rz:.12}).mesh()),c.add(_),this.hold=new Et,this.hold.position.set(0,.29,.35),c.add(this.hold),this.root.add(c),this.mood="x",this.setMood("")}setMood(e){e!==this.mood&&(this.mood=e,this.fm.material=T0(this.look.face,e,this.look.skin))}anim(e,t,i,s){this.t+=e,this.phase+=e*t*13;let r=Math.sin(this.phase),o=Math.cos(this.phase),a=1-Math.pow(5e-4,e);this.mvS=(this.mvS||0)+(t-(this.mvS||0))*a;let l=this.mvS;this.legs[0].rotation.x=r*.85*l,this.legs[1].rotation.x=-r*.85*l,this.body.position.y=Math.abs(o)*.045*l+Math.sin(this.t*2.2)*.006,this.body.rotation.set(.1*l+(s===1||s===3?.12:0),0,r*.05*l),this.head.rotation.set(-.06*l+Math.sin(this.t*2.2+.6)*.015,Math.sin(this.t*.7)*.06*(1-l),-r*.03*l),this.arms.forEach((c,h)=>{let u=c.userData.s,d=(h?r:-r)*.8*l+.05,f=u*.28,m=0;i&&(d=-1.25,f=u*-.12),s===1&&(d=h?-1.1-Math.abs(Math.sin(this.t*14))*.7:-1.15,f=u*-.15),s===2&&(d=-1.15+Math.sin(this.t*11+(h?0:3))*.25,f=u*(-.1+Math.cos(this.t*11)*.2)),s===3&&(d=-1.2+Math.sin(this.t*16)*.25,f=u*-.15),s===4&&(d=-2.8+Math.sin(this.t*12+h)*.2,f=u*.35),c.rotation.x+=(d-c.rotation.x)*a,c.rotation.z+=(f-c.rotation.z)*a}),this.hold.rotation.z=-this.body.rotation.z*.5}};function Jf(n){let e=n>>>0,t=s=>(e=Math.imul(e,1664525)+1013904223>>>0,Math.floor(e/4294967296*s)),i=s=>s[t(s.length)][0];return{skin:t(4),hair:i(Vh),hc:t(6),out:["sweat","padding","stripe","sweat","padding","dobok","overall"][t(7)],oc:t(10),ap:-1,hat:["none","none","none","beanie","cap","muffs","none"][t(7)],tc:t(8),face:["smile","round","smile","sleepy","proud"][t(5)],ex:["none","none","none","glass","scarf","scarf","none"][t(7)]}}function Xi(n){if(n.startsWith("fish:"))return Na({k:"fish",f:n.slice(5)});if(["bag","batter","bean","custard"].includes(n))return Na({k:n,c:n==="bag"?["fish:bean","fish:bean"]:void 0});if(n==="mold"){let e=ho("mold");return e.userData.food.add(zh("done","bean")),e}return n==="counter"?ho("counter"):wi("ic_"+n,()=>{let e=new Qe;switch(n){case"oden":e.cap("#d9a35e",.014,.5,0,.05,0,{rz:-.5});for(let t=0;t<3;t++)e.box("#f0d9a4",.15,.085,.07,(t-1)*.055+.03,.02+(t-1)*.1+.04,0,{r:.035,rz:-.5});break;case"coin":for(let[t,i,s]of[[0,0,0],[.02,.05,.01],[-.01,.1,0]])e.cyl("#f5b93b",.17,.17,.04,t,i,s,{seg:26}).cyl("#ffd970",.12,.12,.044,t,i,s,{seg:26});break;case"heart":e.sph("#ff5a6e",.12,-.08,.08,0,{s:[1,1,.7]}).sph("#ff5a6e",.12,.08,.08,0,{s:[1,1,.7]}).add(new gi(.185,.26,20),"#ff5a6e",0,-.09,0,{rx:Math.PI,s:[1,1,.55]});break;case"shoe":e.sph("#fbf8f2",.13,.07,0,0,{s:[1.5,.75,.85]}).cap("#ef5a2c",.09,.08,-.07,.09,0).box("#3a3d4d",.42,.05,.21,.04,-.09,0,{r:.025}).box("#ef5a2c",.03,.12,.23,.05,.03,0,{rz:-.5,r:.01});break;case"fire":e.add(new gi(.17,.4,16),"#ff7a2c",0,.08,0).sph("#ff7a2c",.17,0,-.1,0).add(new gi(.1,.26,16),"#ffd34d",0,0,.09).sph("#ffd34d",.1,0,-.12,.09).add(new gi(.08,.22,12),"#ff7a2c",.13,.03,0,{rz:-.35});break;case"pan":e.box("#2b2f38",.5,.08,.4,0,0,0,{r:.03}).box("#454a55",.42,.02,.32,0,.045,0,{r:.01}).cap("#8a4b2a",.03,.2,.36,.02,0,{rz:1.57});break;case"jar":e.cyl("#d8ecf2",.15,.15,.28,0,0,0).cyl("#ef5a2c",.16,.16,.07,0,.17,0);for(let t=0;t<5;t++)e.cyl("#f5b93b",.07,.07,.025,Math.cos(t*2)*.06,-.1+t*.03,.1,{rx:.5+t*.4});break;case"tang":e.cap("#d9a35e",.014,.62,0,0,0,{rz:-.5}),["#e8362a","#7fbf4d","#ff8a2c","#e8362a"].forEach((t,i)=>{let s=(i-1.4)*.13;e.sph(t,.078,s*.48,s*.88,0).sph("#fff",.02,s*.48-.03,s*.88+.035,.06)});break;case"cafe":e.cyl("#fff3df",.17,.125,.34,0,0,0,{seg:26}).cyl("#8f5328",.176,.15,.13,0,-.01,0,{seg:26}).cyl("#5b3524",.18,.18,.04,0,.19,0,{seg:26}).cyl("#5b3524",.15,.16,.04,0,.225,0,{seg:26});break;case"burger":e.cyl("#e0a04a",.2,.18,.07,0,-.1,0,{seg:26}).cyl("#7a4326",.21,.21,.06,0,-.035,0,{seg:26}).box("#ffd257",.36,.02,.36,0,0,0,{r:.008,ry:.4}).cyl("#6fb552",.225,.225,.03,0,.025,0,{seg:14}).cyl("#e8472f",.19,.19,.03,0,.055,0,{seg:26}).sph("#e0a04a",.205,0,.07,0,{s:[1,.68,1],seg:26});for(let t=0;t<9;t++){let i=t*2.4,s=.03+t*.013;e.sph("#fff3df",.014,Math.cos(i)*s,.205-s*s*2.2,Math.sin(i)*s,{seg:6,seg2:5,s:[1,.6,1.5]})}break;case"pizza":e.add(new cs(.42,.42,.045,16,1,!1,-.42,.84),"#ffd257",0,.02,-.2).add(new Zr(.42,.04,8,16,.84),"#d98b3a",0,.03,-.2,{rx:1.57,rz:0,ry:0,s:1});for(let[t,i]of[[-.05,.05],[.07,.12],[0,-.06]])e.cyl("#d9402a",.045,.045,.03,t,.045,i);break;default:e.box("#888",.2,.2,.2,0,0,0)}return e})}var wn=n=>n-Qt/2,oi=n=>n-Dt/2,Hh=(n,e,t)=>{let i=(e-n)%(Math.PI*2);return i>Math.PI&&(i-=Math.PI*2),i<-Math.PI&&(i+=Math.PI*2),n+i*t};function Kf(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new Fs(i);return s.colorSpace=$t,s.anisotropy=4,s}var Gh=class{constructor(e){let t=(navigator.hardwareConcurrency||8)<=4;this.R=new Fh({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.R.setPixelRatio(Math.min(devicePixelRatio||1,t?1.5:2)),this.R.shadowMap.enabled=!0,this.R.shadowMap.type=zc;let i=this.S=new Hr;i.background=new Je("#1d1b3a"),i.fog=new ta("#1d1b3a",22,42),this.C=new tn(30,1,.5,80),this.cp=new P(0,8,12),this.cl=new P,this.view="title",i.add(new Qr("#ffe9cf","#454080",1.75));let s=this.sun=new eo("#ffdca8",2.1);s.position.set(3,9,4.5),s.castShadow=!0,s.shadow.mapSize.set(1536,1536),Object.assign(s.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:24}),s.shadow.normalBias=.035,s.shadow.bias=-6e-4,i.add(s);for(let[a,l]of[[-2.4,-1.4],[2.4,-1.4]]){let c=new xa("#ffb45a",9,7,1.7);c.position.set(a,2,l),i.add(c)}this.env(),this.tiles=new Map,this.people=new Map,this.cust=new Map,this.puffs=[],this.tm=0,this.hl=new Lt(new Qe().box("#ffd43b",1.1,.05,.06,0,0,.53,{r:.02}).box("#ffd43b",1.1,.05,.06,0,0,-.53,{r:.02}).box("#ffd43b",.06,.05,1.1,.53,0,0,{r:.02}).box("#ffd43b",.06,.05,1.1,-.53,0,0,{r:.02}).geo(),qs),this.hl.visible=!1,i.add(this.hl),this.arrow=new Lt(new Qe().add(new gi(.2,.3,4),"#ffd43b",0,0,0,{rx:Math.PI,ry:.785}).box("#ffd43b",.14,.22,.14,0,.24,0,{r:.02}).geo(),qs),this.arrow.visible=!1,i.add(this.arrow);let r=Kf(64,64,a=>{let l=a.createRadialGradient(32,32,2,32,32,31);l.addColorStop(0,"rgba(255,255,255,.95)"),l.addColorStop(.5,"rgba(255,255,255,.4)"),l.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=l,a.fillRect(0,0,64,64)});this.pt=r;for(let a=0;a<46;a++){let l=new ia(new Wr({map:r,transparent:!0,depthWrite:!1,opacity:0}));l.visible=!1,i.add(l),this.puffs.push({m:l,t:9,l:1,v:new P})}this.hearts=[];let o=Xi("heart").geometry;for(let a=0;a<14;a++){let l=new Lt(o,co);l.visible=!1,i.add(l),this.hearts.push({m:l,t:9,l:1,v:new P})}}env(){let e=this.S,t=Kf(512,512,(B,K)=>{B.fillStyle="#59577a",B.fillRect(0,0,K,K);for(let j=0;j<8;j++)for(let be=-1;be<4;be++){let qe=(be*7+j*13)%5;B.fillStyle=["#676489","#625f84","#6c698e","#5f5c80","#696690"][Math.abs(qe)],B.beginPath(),B.roundRect(be*128+j%2*64+3,j*64+3,122,58,7),B.fill()}});t.wrapS=t.wrapT=Lr,t.repeat.set(17,17);let i=new Lt(new hs(68,68),new yi({map:t}));i.rotation.x=-Math.PI/2,i.position.y=-.01,i.receiveShadow=!0,e.add(i);let s=new Qe;for(let B=0;B<18;B++)s.box(["#a8744b","#b27d52","#a06d45"][B%3],Qt+.3,.05,.31,0,.005,-Dt/2+.17+B*(Dt/17.4),{r:.02});let r=s.mesh();r.castShadow=!1,e.add(r);let o=new Qe;for(let[B,K]of[[-7.4,1.2],[7.6,1.9],[-8.2,-4.6],[8.1,-3.9],[-6.8,5.2],[6.6,5.4],[1.8,6.3],[-2.6,-8.7],[2.4,-9.2]])for(let j=0;j<5;j++)o.sph(j%2?"#c9d2f2":"#dbe2fb",.42+j%3*.13,B+Math.cos(j*2.1+B)*.5,-.03,K+Math.sin(j*1.7+K)*.38,{s:[1.2,.42,.9],seg:14});let a=o.mesh();a.castShadow=!1,e.add(a);let l=["building_A_withoutBase","building_C_withoutBase","building_E_withoutBase","building_B_withoutBase","building_D_withoutBase","building_F_withoutBase"];l.concat(l).forEach((B,K)=>{let j=uo(B,2.1);j.position.set(-17+K*3.6,0,-11.5-K%2*.7),j.castShadow=!1,e.add(j),(this.front=this.front||[]).push(j)}),l.slice(0,6).forEach((B,K)=>{let j=K<3?-1:1,be=uo(B,2);be.position.set(j*11.5,0,-6+K%3*4.4),be.rotation.y=-j*Math.PI/2,be.castShadow=!1,e.add(be)}),l.concat(l).forEach((B,K)=>{let j=uo(B,2.1);j.position.set(-18+K*3.4,0,13.2+K%2),j.rotation.y=Math.PI,j.castShadow=!1,e.add(j),this.back=this.back||[],this.back.push(j)});let c=(B,K,j,be,qe=0)=>{let it=uo(B,be);return it.position.set(K,0,j),it.rotation.y=qe,e.add(it),it};c("streetlight",-6.3,-5.4,2.6,1.57),c("streetlight",6.3,-5.4,2.6,-1.57),c("bench",-7.6,-3.2,1.9,1.2),c("trash_A",6.3,-3.9,1.8),c("box_A",6,3.3,1.8,.4),c("box_B",6.9,2.7,1.8,-.3),c("firehydrant",-6.5,-2.2,2),c("car_hatchback",-8.6,-7.7,2.2,1.57),c("car_taxi",5.7,-8,2.2,-1.57),c("crate_onions",-5.9,1.3,.42,.2),c("crate",-5.95,2.4,.42,-.1),c("crate_potatoes",-5.95,2.35,.42).position.y=.34,c("pot_large",5.9,1,.5,.7);for(let[B,K]of[[-6.2,.1],[6.1,-.2],[-3.3,4.2],[-2.2,4.5]]){let j=wi("pstool",()=>{let be=new Qe;be.box("#e23d2e",.5,.06,.5,0,.42,0,{r:.03}).box("#c22d20",.44,.05,.44,0,.36,0,{r:.02});for(let qe of[-1,1])for(let it of[-1,1])be.box("#e23d2e",.09,.4,.09,qe*.19,.2,it*.19,{r:.02,rx:it*-.1,rz:qe*.1});return be});j.position.set(B,0,K),j.rotation.y=B,e.add(j)}let h=new Qe().cyl("#8f98a8",.24,.24,.6,0,.34,0).sph("#8f98a8",.24,0,.62,0,{s:[1,.5,1]}).cyl("#e8472f",.08,.08,.12,0,.8,0).mesh();h.position.set(5.5,0,2),e.add(h);let u=this.stall=new Et;e.add(u);let d=new Qe,f=Qt/2+.28,m=-Dt/2-.18,_=Dt/2+.2;for(let B of[-f,f])d.cyl("#d5d9e2",.05,.05,2.6,B,1.3,m),d.cyl("#d5d9e2",.05,.05,.95,B,.47,_),d.cyl("#d5d9e2",.045,.045,Dt+.3,B,.95,0,{rx:Math.PI/2});d.cyl("#d5d9e2",.045,.045,2*f,0,2.55,m,{rz:Math.PI/2}),u.add(d.mesh());let g=new Qe;for(let B of[-f,f])for(let K=0;K<8;K++)g.box(K%2?"#fff3df":"#ef5a2c",.05,.8,Dt/8+.03,B,.5,-Dt/2+Dt/16+K*Dt/8,{r:.02});u.add(g.mesh());let p=Kf(1536,192,(B,K,j)=>{B.fillStyle="#e9502a",B.fillRect(0,0,K,j);for(let be=0;be<24;be+=2)B.fillStyle="#fff3df",B.fillRect(be*64,j-46,64,46);B.fillStyle="#fff3df",B.font="104px Jua",B.textAlign="center",B.textBaseline="middle",[["\uC5B4\uBB35",250],["\uBD95\uC5B4\uBE75",768],["\uAD6D\uBB3C \uACF5\uC9DC",1286]].forEach(([be,qe])=>B.fillText(be,qe,78))});this.bt=p;let b=new Lt(new hs(2*f+.1,1.15),new mi({map:p,side:ni}));b.rotation.y=Math.PI,b.position.set(0,2.2,m-.08);let x=this.roof=new Et,y=new Qe;for(let B=0;B<14;B++){let K=(2*f+.5)/14,j=-f-.25+K*(B+.5),be=B%2?"#fff3df":"#ef5a2c";y.box(be,K+.005,.07,3.65,j,3.2,-1.68,{rx:-.3,r:.02}),y.box(be,K+.005,.07,3.65,j,3.2,1.72,{rx:.3,r:.02})}x.add(y.mesh(),b);let R=new Qe;for(let B of[-f,f])R.cyl("#d5d9e2",.05,.05,2.7,B,1.3,_);x.add(R.mesh()),u.add(x);let T=new Qe,E=new Qe;for(let B=0;B<=12;B++){let K=B/12,j=-f+K*2*f,be=2.42-Math.sin(K*Math.PI*3)**2*.16;T.cyl("#2b2540",.015,.02,.09,j,be-.02,m),E.sph("#ffe08a",.072,j,be-.12,m,{seg:12})}this.bulbs=E.mesh(qs),u.add(T.mesh(),this.bulbs),this.deco=[];let C=new Et,S=new Qe,v=new Qe;for(let B of[-f,f])for(let K=0;K<9;K++){let j=K/8;v.sph(["#ff7b6b","#ffd34d","#7be08c","#76b8ff"][K%4],.06,B,1.12-Math.sin(j*Math.PI*2)**2*.08,m+.2+j*(Dt-.1),{seg:10})}C.add(v.mesh(qs));let I=new Et;for(let B of[-f-.02,f+.02]){let K=new Qe().sph("#e8362a",.24,0,0,0,{s:[1,1.12,1]}).cyl("#3a2a2a",.1,.1,.06,0,.27,0).cyl("#3a2a2a",.1,.1,.06,0,-.27,0).cyl("#f5b93b",.02,.02,.16,0,-.36,0).mesh(new yi({vertexColors:!0,emissive:"#a82a12"}));K.position.set(B,2.05,m-.28),I.add(K)}let L=new Et,k=new Qe;k.box("#4a2b1a",2.2,.95,.12,0,0,0,{r:.08}).box("#6b3d22",2.05,.8,.14,0,0,0,{r:.05}),Xn(k,-.05,0,-.1,{f:"bean",k:3.1,tilt:Math.PI/2}),Xn(k,.05,0,.1,{f:"bean",k:3.1,tilt:Math.PI/2});let H=k.mesh();H.position.set(-f-1.6,2.35,m-.3);let W=new Qe().cyl("#d5d9e2",.06,.06,2.1,0,0,0).mesh();W.position.set(-f-1.6,.95,m-.3),L.add(H,W);for(let B of[C,I,L])B.visible=!1,e.add(B),this.deco.push(B);let X=240,te=new Float32Array(X*3);for(let B=0;B<X;B++)te[B*3]=(Math.random()-.5)*26,te[B*3+1]=Math.random()*9,te[B*3+2]=(Math.random()-.5)*24;let G=new zt;G.setAttribute("position",new Nt(te,3)),this.snow=new sa(G,new qr({color:"#fff",size:.075,transparent:!0,opacity:.8,depthWrite:!1})),e.add(this.snow)}redrawSign(){let e=this.bt.image,t=e.getContext("2d");t.fillStyle="#e9502a",t.fillRect(0,0,1536,146),t.fillStyle="#fff3df",t.font="104px Jua",t.textAlign="center",t.textBaseline="middle",[["\uC5B4\uBB35",250],["\uBD95\uC5B4\uBE75",768],["\uAD6D\uBB3C \uACF5\uC9DC",1286]].forEach(([i,s])=>t.fillText(i,s,78)),this.bt.needsUpdate=!0}resize(){let e=innerWidth,t=innerHeight;this.w=e,this.h=t,this.R.setSize(e,t,!1),this.C.aspect=e/t,this.C.updateProjectionMatrix(),this.fit()}fit(){let e=Qt/2+.38,t=this.C,i=this.w>this.h*1.15,s=i?.9:.98,r=new P(0,Math.sin(s),Math.cos(s)),o=[[-e,0,-3.6],[e,0,-3.6],[-e,0,3.2],[e,0,3.2],[-e+.4,1.5,-3.7],[e-.4,1.5,-3.7]].map(p=>new P(...p)),a=i?74:Math.max(96,this.h*.13),l=i?6:Math.min(250,this.h*.29),h=this.w-6*2,u=this.h-a-l,d=5,f=60,m;t.clearViewOffset();for(let p=0;p<26;p++){let b=(d+f)/2;t.position.copy(r).multiplyScalar(b),t.lookAt(0,0,0),t.updateMatrixWorld(),t.updateProjectionMatrix();let x=9,y=-9,R=9,T=-9;for(let S of o){let v=S.clone().project(t);x=Math.min(x,v.x),y=Math.max(y,v.x),R=Math.min(R,v.y),T=Math.max(T,v.y)}let E=(y-x)/2*this.w,C=(T-R)/2*this.h;m=[R,T],E>h||C>u?d=b:f=b}this.kd=f,this.ps=i?1.1:1.24,this.kdir=r;let _=(1-(m[0]+m[1])/2)/2*this.h,g=a+u/2;this.koff=_-g,this.view==="play"&&(this.S.fog.near=this.kd+7,this.S.fog.far=this.kd+24)}target(){let e=this.view,t=this.w<this.h;if(e==="play")return[this.kdir.clone().multiplyScalar(this.kd),new P(0,0,0),this.koff];if(e==="dress")return t?[new P(0,1.25,5.4),new P(0,.62,0).add(new P(0,0,0)),this.h*.19]:[new P(0,1.25,4.2),new P(0,.6,0),0,this.w*.27];let i=Math.sin(this.tm*.12)*.6;return t?[new P(3.4+i,2.7,-19),new P(0,1.5,-1.5),this.h*.02]:[new P(3+i,2.3,-13.5),new P(0,1.5,-2),this.h*.1,this.w*.12]}setView(e,t){this.view=e,this.roof.visible=e==="title",this.back.forEach(i=>i.visible=e!=="play"),this.front.forEach(i=>i.visible=e!=="title"),this.S.fog.near=e==="play"?this.kd+7:24,this.S.fog.far=e==="play"?this.kd+24:46,this.stall.visible=e!=="dress",t&&(this.snap=1),this.snap=1}tileMesh(e,t){let i=this.tiles.get(e);if(i&&i.t===t.t)return i;i&&this.S.remove(i.g);let s=ho(t.t),[r,o]=e.split(",").map(Number);return s.position.set(wn(r+.5),0,oi(o+.5)),this.S.add(s),i={t:t.t,g:s,it:new Et,pop:0},i.it.position.y=Wf,s.add(i.it),this.tiles.set(e,i),i}setItem(e,t){let i=t?JSON.stringify([t.k,t.c,t.f]):"";return e.userData.k===i?!1:(e.userData.k=i,e.clear(),t&&e.add(Na(t)),!0)}puff(e,t,i,s={}){let r=this.puffs.find(o=>o.t>=o.l);r&&(r.t=0,r.l=s.l||1.3,r.sz=s.sz||.35,r.op=s.op||.4,r.m.material.color.set(s.c||"#ffffff"),r.m.position.set(e+(Math.random()-.5)*.25,t,i+(Math.random()-.5)*.2),r.v.set((Math.random()-.5)*.25,s.v||.55,0),r.m.visible=!0)}heart(e,t){for(let i=0;i<4;i++){let s=this.hearts.find(r=>r.t>=r.l);if(!s)return;s.t=-i*.09,s.l=1.2,s.m.position.set(e+(Math.random()-.5)*.6,1.1,t),s.v.set((Math.random()-.5)*.5,.9,0)}}sync(e,t,i,s,r,o){this.tm+=s;let a=[3,5,7];this.deco.forEach((b,x)=>b.visible=this.view!=="dress"&&!!e&&e.day>=a[x]);let l=this.view!=="dress";if(e){for(let[b,x]of this.tiles)e.tiles[b]||(this.S.remove(x.g),this.tiles.delete(b));for(let b in e.tiles){let x=e.tiles[b],y=this.tileMesh(b,x);if(y.g.visible=l,this.setItem(y.it,x.i),x.t==="mold"){let T=y.g.userData,E=x.st==="a"||x.st==="b",C=x.st+(x.f||"")+(x.st==="done"?x.n:"");if(T.key!==C){T.key=C,T.food.clear();let S=zh(x.st==="flip"?"a":x.st==="b"?"flip2":x.st,x.f);S&&T.food.add(S)}T.lid.rotation.x+=((E||x.st==="flip"?0:-1.75)-T.lid.rotation.x)*(1-Math.pow(2e-4,s));{let S=Math.min(1,Math.max(0,-T.lid.rotation.x/1.75));T.lid.scale.z=1-S*.62,T.lid.scale.y=1-S*.3}if(T.fire.visible=E||x.st==="flip"||x.st==="done",T.fire.scale.y=1+Math.sin(this.tm*23)*.08,T.st!==x.st&&(x.st==="b"&&T.st==="flip"&&(T.fl=1),T.st=x.st),T.fl>0){T.fl=Math.max(0,T.fl-s*2.6);let S=T.fl;y.g.children.forEach(v=>{v===T.lid||v===T.cav||T.food}),T.lid.position.y=.53+Math.sin(S*Math.PI)*.35,T.lid.rotation.z=Math.sin(S*Math.PI)*.35}else T.lid.position.y=.53,T.lid.rotation.z=0;if(e.phase==="open"){let S=(x.st==="flip"||x.st==="done")&&x.p>.55;Math.random()<s*(S?9:E?2.6:x.st==="done"?2:x.st==="burnt"?7:0)&&this.puff(y.g.position.x,.7,y.g.position.z,S||x.st==="burnt"?{c:"#4a4350",op:.55,sz:.42}:{op:.3})}}x.t==="oden"&&(y.g.userData.sk.forEach((T,E)=>T.visible=E<x.n),Math.random()<s*2.4&&this.puff(y.g.position.x,.85,y.g.position.z,{op:.28})),y.pop=Math.max(0,y.pop-s*4);let R=1+Math.sin(y.pop*Math.PI)*.09;y.g.scale.set(R,2-R,R)}}if(e&&l){for(let b in e.players){let x=e.players[b],y=this.people.get(b);y||(y={ch:new Ei(x.look),x:x.x,y:x.y,r:0,h:new Et,lift:null},y.ch.hold.add(y.h),this.people.set(b,y),this.S.add(y.ch.root));let R=JSON.stringify(x.look);y.lk!==R&&(y.ch.set(x.look),y.ch.hold.add(y.h),y.lk=R);let T=b===t&&i?i:x,E=b===t?1:1-Math.pow(2e-5,s),C=y.x,S=y.y;Math.hypot(T.x-y.x,T.y-y.y)>2.5&&(y.x=T.x,y.y=T.y),y.x+=(T.x-y.x)*E,y.y+=(T.y-y.y)*E,y.r=Hh(y.r,Math.atan2(T.dx,T.dy),1-Math.pow(1e-5,s)),y.ch.root.scale.setScalar(this.view==="play"?this.ps:1),y.ch.root.visible=!0,y.ch.root.position.set(wn(y.x),.03,oi(y.y)),y.ch.root.rotation.y=y.r;let v=b===t?T.mv:Math.min(1,Math.hypot(y.x-C,y.y-S)/Math.max(s,.001)/2.6);this.setItem(y.h,x.hold),!!x.lift!=!!y.lift&&(y.lift&&(y.ch.root.remove(y.lift),y.lift=null),x.lift&&(y.lift=ho(x.lift.t),y.lift.scale.setScalar(.72),y.lift.position.set(0,1.12,.12),y.ch.root.add(y.lift)));let I=e.phase==="result"&&e.ok;y.ch.setMood(I||e.loveT>0?"happy":e.phase==="result"&&!e.ok?"sad":""),y.ch.anim(s,v,!!x.hold,x.lift||I?4:x.busy||0)}for(let[b,x]of this.people)e.players[b]||(this.S.remove(x.ch.root),this.people.delete(b));for(let b of e.cust){let x=this.cust.get(b.id),y=wn(Qi[b.slot]+.5);x||(x={ch:new Ei(Jf(b.v)),h:new Et,side:b.v%2?1:-1},x.ch.hold.add(x.h),this.cust.set(b.id,x),this.S.add(x.ch.root)),x.seen=this.tm;let R=x.ch.root,T=-Dt/2-.62,E=0;if(b.st==="come"){let C=Math.min(1,b.t/1.1),S=1-(1-C)*(1-C);R.position.set(y+x.side*(1-S)*2.2,0,T-(1-S)*3.4),R.rotation.y=Hh(x.r??0,C<.85?Math.atan2(-x.side*2.2,3.4):0,1),E=C<.9?1:0}else if(b.st==="wait"){R.position.set(y,0,T),R.rotation.y=Hh(R.rotation.y,0,.2);let C=b.p/b.pm;x.ch.setMood(C<.3?"angry":C<.6?"":"happy"),C<.25&&(R.position.x=y+Math.sin(this.tm*26)*.012)}else{let C=b.t;b.st==="happy"?(this.setItem(x.h,{k:"bag",c:b.o}),x.ch.setMood("happy")):x.ch.setMood("angry");let S=b.st==="happy"?.55:.2;if(C>S){let v=(C-S)*2.4;R.position.set(y-x.side*v*.9,0,T-v*1.3),R.rotation.y=Hh(R.rotation.y,Math.atan2(-x.side*.9,-1.3),.2),E=1}else b.st==="happy"&&(R.position.y=Math.abs(Math.sin(C*14))*.12)}R.scale.setScalar(this.view==="play"?this.ps:1),R.visible=!0,x.ch.anim(s,E,b.st==="happy",0)}for(let[b,x]of this.cust)x.seen!==this.tm&&(this.S.remove(x.ch.root),this.cust.delete(b))}else{for(let b of this.people.values())b.ch.root.visible=!1;for(let b of this.cust.values())b.ch.root.visible=!1}let c=(b,x,y)=>{let[R,T]=x.split(",").map(Number);b.position.set(wn(R+.5),y,oi(T+.5))};if(this.hl.visible=!!r&&l,r){c(this.hl,r,e.tiles[r]?.51:.08);let b=1+Math.sin(this.tm*7)*.018;this.hl.scale.set(b,1,b)}this.arrow.visible=!!o&&l&&o!==r,o&&(c(this.arrow,o,1.35+Math.sin(this.tm*6)*.1),this.arrow.rotation.y=this.tm*2);for(let b of this.puffs)if(b.t<b.l){b.t+=s;let x=b.t/b.l;b.m.position.addScaledVector(b.v,s),b.m.scale.setScalar(b.sz*(.5+x*1.1)),b.m.material.opacity=b.op*Math.sin(Math.min(1,x)*Math.PI),x>=1&&(b.m.visible=!1)}for(let b of this.hearts)if(b.t<b.l){b.t+=s;let x=Math.max(0,b.t/b.l);b.m.visible=b.t>0&&x<1,b.m.position.addScaledVector(b.v,b.t>0?s:0),b.m.scale.setScalar(Math.sin(Math.min(1,x*1.05)*Math.PI)*.8),b.m.rotation.y=Math.sin(x*9)*.4}let h=this.snow.geometry.attributes.position,u=h.array;for(let b=0;b<u.length;b+=3)u[b+1]-=s*.75,u[b]+=Math.sin(this.tm+b)*s*.18,u[b+1]<0&&(u[b+1]=9);h.needsUpdate=!0,this.mk&&(this.mkT-=s,this.mk.visible=this.mkT>0,this.mk.scale.setScalar(1.5-this.mkT),this.mk.material.opacity=Math.max(0,this.mkT*2)),this.fl=this.fl||[];let d=e&&l&&e.floor||[];for(;this.fl.length<d.length;){let b=new Et;this.S.add(b),this.fl.push(b)}this.fl.forEach((b,x)=>{let y=d[x];b.visible=!!y,y&&(this.setItem(b,y.i),b.position.set(wn(y.x),.04,oi(y.y)))});let[f,m,_=0,g=0]=this.target(),p=this.snap?1:1-Math.pow(.01,s);this.snap=0,this.cp.lerp(f,p),this.cl.lerp(m,p),this.C.position.copy(this.cp),this.C.lookAt(this.cl),this.C.setViewOffset(this.w,this.h,g,_,this.w,this.h),this.R.render(this.S,this.C)}pick(e,t,i){let s=new Sa;s.setFromCamera(new ue(e/this.w*2-1,1-t/this.h*2),this.C);let r=a=>{let l=new P;return s.ray.intersectPlane(new zn(new P(0,1,0),-a),l),[l.x+Qt/2,l.z+Dt/2]},o=r(.5);return i.tiles[Math.floor(o[0])+","+Math.floor(o[1])]?o:r(0)}mark(e,t){this.mk||(this.mk=new Lt(new _a(.26,.36,28),new mi({color:"#ffe9a8",transparent:!0,depthTest:!1})),this.mk.rotation.x=-Math.PI/2,this.S.add(this.mk)),this.mk.position.set(wn(e+.5),.55,oi(t+.5)),this.mkT=.45}screen(e,t,i){let s=new P(e,t,i).project(this.C);return[(s.x+1)/2*this.w,(1-s.y)/2*this.h]}tileXY(e,t){let[i,s]=e.split(",").map(Number);return this.screen(wn(i+.5),t,oi(s+.5))}icon(e,t=112,i={}){if(!this.iS){this.iS=new Hr,this.iS.add(new Qr("#fff6e8","#9b86a8",2.6));let _=new eo("#fff",2.2);_.position.set(2,4,3),this.iS.add(_),this.iC=new tn(24,1,.1,30)}let s=new Hn(t*2,t*2,{samples:4,colorSpace:$t});this.iS.add(e);let r=new fi().setFromObject(e),o=r.getCenter(new P),a=r.getSize(new P).length()/2;if(i.at)this.iC.position.set(...i.from),this.iC.lookAt(...i.at);else{let _=new P(...i.dir||[.35,.95,1]).normalize().multiplyScalar(a/Math.sin(.21)*.86);this.iC.position.copy(o).add(_),this.iC.lookAt(o)}let l=this.R,c=l.getClearAlpha(),h=l.shadowMap.enabled;l.setClearColor(0,0),l.setRenderTarget(s),l.clear(),l.render(this.iS,this.iC);let u=t*2,d=new Uint8Array(u*u*4);l.readRenderTargetPixels(s,0,0,u,u,d),l.setRenderTarget(null),this.iS.remove(e),s.dispose();let f=document.createElement("canvas");f.width=f.height=u;let m=new ImageData(u,u);for(let _=0;_<u;_++)m.data.set(d.subarray((u-1-_)*u*4,(u-_)*u*4),_*u*4);for(let _=0;_<m.data.length;_+=4){let g=m.data[_+3]/255;for(let p=0;p<3;p++)m.data[_+p]=g?Math.min(255,Math.round(m.data[_+p]/g)):0}return f.getContext("2d").putImageData(m,0,0),f.toDataURL()}};var C0=()=>{};var Qf={NODE_CLIENT:!1,NODE_ADMIN:!1,SDK_VERSION:"${JSCORE_VERSION}"};var ce=function(n,e){if(!n)throw $s(e)},$s=function(n){return new Error("Firebase Database ("+Qf.SDK_VERSION+") INTERNAL ASSERT FAILED: "+n)};var P0=function(n){let e=[],t=0;for(let i=0;i<n.length;i++){let s=n.charCodeAt(i);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&i+1<n.length&&(n.charCodeAt(i+1)&64512)===56320?(s=65536+((s&1023)<<10)+(n.charCodeAt(++i)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},wE=function(n){let e=[],t=0,i=0;for(;t<n.length;){let s=n[t++];if(s<128)e[i++]=String.fromCharCode(s);else if(s>191&&s<224){let r=n[t++];e[i++]=String.fromCharCode((s&31)<<6|r&63)}else if(s>239&&s<365){let r=n[t++],o=n[t++],a=n[t++],l=((s&7)<<18|(r&63)<<12|(o&63)<<6|a&63)-65536;e[i++]=String.fromCharCode(55296+(l>>10)),e[i++]=String.fromCharCode(56320+(l&1023))}else{let r=n[t++],o=n[t++];e[i++]=String.fromCharCode((s&15)<<12|(r&63)<<6|o&63)}}return e.join("")},qh={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,i=[];for(let s=0;s<n.length;s+=3){let r=n[s],o=s+1<n.length,a=o?n[s+1]:0,l=s+2<n.length,c=l?n[s+2]:0,h=r>>2,u=(r&3)<<4|a>>4,d=(a&15)<<2|c>>6,f=c&63;l||(f=64,o||(d=64)),i.push(t[h],t[u],t[d],t[f])}return i.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(P0(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):wE(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,i=[];for(let s=0;s<n.length;){let r=t[n.charAt(s++)],a=s<n.length?t[n.charAt(s)]:0;++s;let c=s<n.length?t[n.charAt(s)]:64;++s;let u=s<n.length?t[n.charAt(s)]:64;if(++s,r==null||a==null||c==null||u==null)throw new ep;let d=r<<2|a>>4;if(i.push(d),c!==64){let f=a<<4&240|c>>2;if(i.push(f),u!==64){let m=c<<6&192|u;i.push(m)}}}return i},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},ep=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},tp=function(n){let e=P0(n);return qh.encodeByteArray(e,!0)},Fa=function(n){return tp(n).replace(/\./g,"")},Wh=function(n){try{return qh.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function D0(n){return N0(void 0,n)}function N0(n,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:let t=e;return new Date(t.getTime());case Object:n===void 0&&(n={});break;case Array:n=[];break;default:return e}for(let t in e)!e.hasOwnProperty(t)||!EE(t)||(n[t]=N0(n[t],e[t]));return n}function EE(n){return n!=="__proto__"}function TE(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var AE=()=>TE().__FIREBASE_DEFAULTS__,CE=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},RE=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,IE=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,R0=new Set;function jf(n){R0.has(n)||(R0.add(n),console.warn(`[@firebase/util] ${n}`))}function PE(n){if(typeof n!="string")return!1;let e=IE.exec(n);if(!e)return!1;let t=Number(e[1]);return t>=1&&t<=65535}function DE(n){if(!n||typeof n!="object"||Array.isArray(n))return;let e=n;if("forceEnvironment"in e&&(jf("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){let t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!RE.test(t))jf(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(let i of Object.keys(e.emulatorHosts)){let s=e.emulatorHosts[i];PE(s)||(jf(`Ignoring \`emulatorHosts.${i}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(s)}' is not a loopback host, so '${i}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[i])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}var NE=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&Wh(n[1]);return e?DE(JSON.parse(e)):void 0},L0=()=>{try{return C0()||AE()||CE()||NE()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},LE=n=>L0()?.emulatorHosts?.[n],O0=n=>{let e=LE(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let i=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),i]:[e.substring(0,t),i]},np=()=>L0()?.config;var En=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,i)=>{t?this.reject(t):this.resolve(i),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,i))}}};function F0(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},i=e||"demo-project",s=n.iat||0,r=n.sub||n.user_id;if(!r)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let o={iss:`https://securetoken.google.com/${i}`,aud:i,iat:s,exp:s+3600,auth_time:s,sub:r,user_id:r,firebase:{sign_in_provider:"custom",identities:{}},...n};return[Fa(JSON.stringify(t)),Fa(JSON.stringify(o)),""].join(".")}function OE(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function ip(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(OE())}function U0(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Ti(){return Qf.NODE_CLIENT===!0||Qf.NODE_ADMIN===!0}function k0(){try{return typeof indexedDB=="object"}catch{return!1}}function B0(){return new Promise((n,e)=>{try{let t=!0,i="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(i);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(i),n(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{e(s.error?.message||"")}}catch(t){e(t)}})}var FE="FirebaseError",Ys=class n extends Error{constructor(e,t,i){super(t),this.code=e,this.customData=i,this.name=FE,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Ua.prototype.create)}},Ua=class{constructor(e,t,i){this.service=e,this.serviceName=t,this.errors=i}create(e,...t){let i=t[0]||{},s=`${this.service}/${e}`,r=this.errors[e],o=r?UE(r,i):"Error",a=`${this.serviceName}: ${o} (${s}).`;return new Ys(s,a,i)}};function UE(n,e){try{let t=0,i="";for(;t<n.length;){let s=n.indexOf("{$",t);if(s===-1){i+=n.substring(t);break}let r=n.indexOf("}",s+2);if(r===-1){i+=n.substring(t);break}let o=n.substring(s+2,r),a=e[o];i+=n.substring(t,s)+(a!=null?String(a):`<${o}?>`),t=r+1}return i}catch{return n}}function po(n){return JSON.parse(n)}function Xt(n){return JSON.stringify(n)}var z0=function(n){let e={},t={},i={},s="";try{let r=n.split(".");e=po(Wh(r[0])||""),t=po(Wh(r[1])||""),s=r[2],i=t.d||{},delete t.d}catch{}return{header:e,claims:t,data:i,signature:s}};var V0=function(n){let e=z0(n),t=e.claims;return!!t&&typeof t=="object"&&t.hasOwnProperty("iat")},H0=function(n){let e=z0(n).claims;return typeof e=="object"&&e.admin===!0};function qn(n,e){return Object.prototype.hasOwnProperty.call(n,e)}function ms(n,e){if(Object.prototype.hasOwnProperty.call(n,e))return n[e]}function Yh(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function ka(n,e,t){let i={};for(let s in n)Object.prototype.hasOwnProperty.call(n,s)&&(i[s]=e.call(t,n[s],s,n));return i}function mo(n,e){if(n===e)return!0;let t=Object.keys(n),i=Object.keys(e);for(let s of t){if(!i.includes(s))return!1;let r=n[s],o=e[s];if(I0(r)&&I0(o)){if(!mo(r,o))return!1}else if(r!==o)return!1}for(let s of i)if(!t.includes(s))return!1;return!0}function I0(n){return n!==null&&typeof n=="object"}function G0(n){let e=[];for(let[t,i]of Object.entries(n))Array.isArray(i)?i.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(i));return e.length?"&"+e.join("&"):""}var Xh=class{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=512/8,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,t){t||(t=0);let i=this.W_;if(typeof e=="string")for(let u=0;u<16;u++)i[u]=e.charCodeAt(t)<<24|e.charCodeAt(t+1)<<16|e.charCodeAt(t+2)<<8|e.charCodeAt(t+3),t+=4;else for(let u=0;u<16;u++)i[u]=e[t]<<24|e[t+1]<<16|e[t+2]<<8|e[t+3],t+=4;for(let u=16;u<80;u++){let d=i[u-3]^i[u-8]^i[u-14]^i[u-16];i[u]=(d<<1|d>>>31)&4294967295}let s=this.chain_[0],r=this.chain_[1],o=this.chain_[2],a=this.chain_[3],l=this.chain_[4],c,h;for(let u=0;u<80;u++){u<40?u<20?(c=a^r&(o^a),h=1518500249):(c=r^o^a,h=1859775393):u<60?(c=r&o|a&(r|o),h=2400959708):(c=r^o^a,h=3395469782);let d=(s<<5|s>>>27)+c+l+h+i[u]&4294967295;l=a,a=o,o=(r<<30|r>>>2)&4294967295,r=s,s=d}this.chain_[0]=this.chain_[0]+s&4294967295,this.chain_[1]=this.chain_[1]+r&4294967295,this.chain_[2]=this.chain_[2]+o&4294967295,this.chain_[3]=this.chain_[3]+a&4294967295,this.chain_[4]=this.chain_[4]+l&4294967295}update(e,t){if(e==null)return;t===void 0&&(t=e.length);let i=t-this.blockSize,s=0,r=this.buf_,o=this.inbuf_;for(;s<t;){if(o===0)for(;s<=i;)this.compress_(e,s),s+=this.blockSize;if(typeof e=="string"){for(;s<t;)if(r[o]=e.charCodeAt(s),++o,++s,o===this.blockSize){this.compress_(r),o=0;break}}else for(;s<t;)if(r[o]=e[s],++o,++s,o===this.blockSize){this.compress_(r),o=0;break}}this.inbuf_=o,this.total_+=t}digest(){let e=[],t=this.total_*8;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let s=this.blockSize-1;s>=56;s--)this.buf_[s]=t&255,t/=256;this.compress_(this.buf_);let i=0;for(let s=0;s<5;s++)for(let r=24;r>=0;r-=8)e[i]=this.chain_[s]>>r&255,++i;return e}};function Js(n,e){return`${n} failed: ${e} argument `}var W0=function(n){let e=[],t=0;for(let i=0;i<n.length;i++){let s=n.charCodeAt(i);if(s>=55296&&s<=56319){let r=s-55296;i++,ce(i<n.length,"Surrogate pair missing trail surrogate.");let o=n.charCodeAt(i)-56320;s=65536+(r<<10)+o}s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):s<65536?(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},Ba=function(n){let e=0;for(let t=0;t<n.length;t++){let i=n.charCodeAt(t);i<128?e++:i<2048?e+=2:i>=55296&&i<=56319?(e+=4,t++):e+=3}return e};var jP=14400*1e3;function Ai(n){return n&&n._delegate?n._delegate:n}function sp(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function X0(n){return(await fetch(n,{credentials:"include"})).ok}var qi=class{constructor(e,t,i){this.name=e,this.instanceFactory=t,this.type=i,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var Zs="[DEFAULT]";var $h=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let i=new En;if(this.instancesDeferred.set(t,i),this.isInitialized(t)||this.shouldAutoInitialize())try{let s=this.getOrInitializeService({instanceIdentifier:t});s&&i.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),i=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(BE(e))try{this.getOrInitializeService({instanceIdentifier:Zs})}catch{}for(let[t,i]of this.instancesDeferred.entries()){let s=this.normalizeInstanceIdentifier(t);try{let r=this.getOrInitializeService({instanceIdentifier:s});i.resolve(r)}catch{}}}}clearInstance(e=Zs){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Zs){return this.instances.has(e)}getOptions(e=Zs){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,i=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(i))throw Error(`${this.name}(${i}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let s=this.getOrInitializeService({instanceIdentifier:i,options:t});for(let[r,o]of this.instancesDeferred.entries()){let a=this.normalizeInstanceIdentifier(r);i===a&&o.resolve(s)}return s}onInit(e,t){let i=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(i)??new Set;s.add(e),this.onInitCallbacks.set(i,s);let r=this.instances.get(i);return r&&e(r,i),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let i=this.onInitCallbacks.get(t);if(i)for(let s of i)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let i=this.instances.get(e);if(!i&&this.component&&(i=this.component.instanceFactory(this.container,{instanceIdentifier:kE(e),options:t}),this.instances.set(e,i),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(i,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,i)}catch{}return i||null}normalizeInstanceIdentifier(e=Zs){return this.component?this.component.multipleInstances?e:Zs:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function kE(n){return n===Zs?void 0:n}function BE(n){return n.instantiationMode==="EAGER"}var za=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new $h(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var q0;(function(n){n.LAZY="LAZY",n.EAGER="EAGER",n.EXPLICIT="EXPLICIT"})(q0||(q0={}));var Y0;(function(n){n.PUBLIC="PUBLIC",n.PRIVATE="PRIVATE",n.VERSION="VERSION"})(Y0||(Y0={}));var zE=[],Tt;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(Tt||(Tt={}));var VE={debug:Tt.DEBUG,verbose:Tt.VERBOSE,info:Tt.INFO,warn:Tt.WARN,error:Tt.ERROR,silent:Tt.SILENT},HE=Tt.INFO,GE={[Tt.DEBUG]:"log",[Tt.VERBOSE]:"log",[Tt.INFO]:"info",[Tt.WARN]:"warn",[Tt.ERROR]:"error"},WE=(n,e,...t)=>{if(e<n.logLevel)return;let i=new Date().toISOString(),s=GE[e];if(s)console[s](`[${i}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},go=class{constructor(e){this.name=e,this._logLevel=HE,this._logHandler=WE,this._userLogHandler=null,zE.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Tt))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?VE[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Tt.DEBUG,...e),this._logHandler(this,Tt.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Tt.VERBOSE,...e),this._logHandler(this,Tt.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Tt.INFO,...e),this._logHandler(this,Tt.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Tt.WARN,...e),this._logHandler(this,Tt.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Tt.ERROR,...e),this._logHandler(this,Tt.ERROR,...e)}};var XE=(n,e)=>e.some(t=>n instanceof t),$0,J0;function qE(){return $0||($0=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function YE(){return J0||(J0=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Z0=new WeakMap,op=new WeakMap,K0=new WeakMap,rp=new WeakMap,lp=new WeakMap;function $E(n){let e=new Promise((t,i)=>{let s=()=>{n.removeEventListener("success",r),n.removeEventListener("error",o)},r=()=>{t(Ci(n.result)),s()},o=()=>{i(n.error),s()};n.addEventListener("success",r),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&Z0.set(t,n)}).catch(()=>{}),lp.set(e,n),e}function JE(n){if(op.has(n))return;let e=new Promise((t,i)=>{let s=()=>{n.removeEventListener("complete",r),n.removeEventListener("error",o),n.removeEventListener("abort",o)},r=()=>{t(),s()},o=()=>{i(n.error||new DOMException("AbortError","AbortError")),s()};n.addEventListener("complete",r),n.addEventListener("error",o),n.addEventListener("abort",o)});op.set(n,e)}var ap={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return op.get(n);if(e==="objectStoreNames")return n.objectStoreNames||K0.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Ci(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function j0(n){ap=n(ap)}function ZE(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let i=n.call(Jh(this),e,...t);return K0.set(i,e.sort?e.sort():[e]),Ci(i)}:YE().includes(n)?function(...e){return n.apply(Jh(this),e),Ci(Z0.get(this))}:function(...e){return Ci(n.apply(Jh(this),e))}}function KE(n){return typeof n=="function"?ZE(n):(n instanceof IDBTransaction&&JE(n),XE(n,qE())?new Proxy(n,ap):n)}function Ci(n){if(n instanceof IDBRequest)return $E(n);if(rp.has(n))return rp.get(n);let e=KE(n);return e!==n&&(rp.set(n,e),lp.set(e,n)),e}var Jh=n=>lp.get(n);function ey(n,e,{blocked:t,upgrade:i,blocking:s,terminated:r}={}){let o=indexedDB.open(n,e),a=Ci(o);return i&&o.addEventListener("upgradeneeded",l=>{i(Ci(o.result),l.oldVersion,l.newVersion,Ci(o.transaction),l)}),t&&o.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),a.then(l=>{r&&l.addEventListener("close",()=>r()),s&&l.addEventListener("versionchange",c=>s(c.oldVersion,c.newVersion,c))}).catch(()=>{}),a}var jE=["get","getKey","getAll","getAllKeys","count"],QE=["put","add","delete","clear"],cp=new Map;function Q0(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(cp.get(e))return cp.get(e);let t=e.replace(/FromIndex$/,""),i=e!==t,s=QE.includes(t);if(!(t in(i?IDBIndex:IDBObjectStore).prototype)||!(s||jE.includes(t)))return;let r=async function(o,...a){let l=this.transaction(o,s?"readwrite":"readonly"),c=l.store;return i&&(c=c.index(a.shift())),(await Promise.all([c[t](...a),s&&l.done]))[0]};return cp.set(e,r),r}j0(n=>({...n,get:(e,t,i)=>Q0(e,t)||n.get(e,t,i),has:(e,t)=>!!Q0(e,t)||n.has(e,t)}));var up=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(eT(t)){let i=t.getImmediate();return`${i.library}/${i.version}`}else return null}).filter(t=>t).join(" ")}};function eT(n){return n.getComponent()?.type==="VERSION"}var dp="@firebase/app",ty="0.16.8";var $i=new go("@firebase/app"),tT="@firebase/app-compat",nT="@firebase/analytics-compat",iT="@firebase/analytics",sT="@firebase/app-check-compat",rT="@firebase/app-check",oT="@firebase/auth",aT="@firebase/auth-compat",lT="@firebase/crashlytics",cT="@firebase/database",hT="@firebase/data-connect",uT="@firebase/database-compat",dT="@firebase/functions",fT="@firebase/functions-compat",pT="@firebase/installations",mT="@firebase/installations-compat",gT="@firebase/messaging",_T="@firebase/messaging-compat",yT="@firebase/performance",vT="@firebase/performance-compat",xT="@firebase/remote-config",bT="@firebase/remote-config-compat",ST="@firebase/storage",MT="@firebase/storage-compat",wT="@firebase/firestore",ET="@firebase/ai",TT="@firebase/firestore-compat",AT="firebase",CT="13.5.0";var fp="[DEFAULT]",RT={[dp]:"fire-core",[tT]:"fire-core-compat",[iT]:"fire-analytics",[nT]:"fire-analytics-compat",[rT]:"fire-app-check",[sT]:"fire-app-check-compat",[oT]:"fire-auth",[aT]:"fire-auth-compat",[lT]:"fire-cls",[cT]:"fire-rtdb",[hT]:"fire-data-connect",[uT]:"fire-rtdb-compat",[dT]:"fire-fn",[fT]:"fire-fn-compat",[pT]:"fire-iid",[mT]:"fire-iid-compat",[gT]:"fire-fcm",[_T]:"fire-fcm-compat",[yT]:"fire-perf",[vT]:"fire-perf-compat",[xT]:"fire-rc",[bT]:"fire-rc-compat",[ST]:"fire-gcs",[MT]:"fire-gcs-compat",[wT]:"fire-fst",[TT]:"fire-fst-compat",[ET]:"fire-vertex","fire-js":"fire-js",[AT]:"fire-js-all"};var Zh=new Map,IT=new Map,pp=new Map;function ny(n,e){try{n.container.addComponent(e)}catch(t){$i.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Va(n){let e=n.name;if(pp.has(e))return $i.debug(`There were multiple attempts to register component ${e}.`),!1;pp.set(e,n);for(let t of Zh.values())ny(t,n);for(let t of IT.values())ny(t,n);return!0}function oy(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function ay(n){return n==null?!1:n.settings!==void 0}var PT={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Yi=new Ua("app","Firebase",PT);var mp=class{constructor(e,t,i){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=i,this.container.addComponent(new qi("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Yi.create("app-deleted",{appName:this._name})}};var ly=CT;function yp(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let i={name:fp,automaticDataCollectionEnabled:!0,...e},s=i.name;if(typeof s!="string"||!s)throw Yi.create("bad-app-name",{appName:String(s)});if(t||(t=np()),!t)throw Yi.create("no-options");let r=Zh.get(s);if(r)if(mo(t,r.options)){if(mo(i,r.config))return r;throw Yi.create("duplicate-app",{appName:s,mismatchedParam:"config",oldValue:JSON.stringify(r.config),newValue:JSON.stringify(i)})}else throw Yi.create("duplicate-app",{appName:s,mismatchedParam:"options",oldValue:JSON.stringify(r.options),newValue:JSON.stringify(t)});let o=new za(s);for(let l of pp.values())o.addComponent(l);let a=new mp(t,i,o);return Zh.set(s,a),a}function cy(n=fp){let e=Zh.get(n);if(!e&&n===fp&&np())return yp();if(!e)throw Yi.create("no-app",{appName:n});return e}function gs(n,e,t){let i=RT[n]??n;t&&(i+=`-${t}`);let s=i.match(/\s|\//),r=e.match(/\s|\//);if(s||r){let o=[`Unable to register library "${i}" with version "${e}":`];s&&o.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&r&&o.push("and"),r&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),$i.warn(o.join(" "));return}Va(new qi(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}var DT="firebase-heartbeat-database",NT=1,Ha="firebase-heartbeat-store",hp=null;function hy(){return hp||(hp=ey(DT,NT,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Ha)}catch(t){console.warn(t)}}}}).catch(n=>{throw Yi.create("idb-open",{originalErrorMessage:n.message})})),hp}async function LT(n){try{let t=(await hy()).transaction(Ha),i=await t.objectStore(Ha).get(uy(n));return await t.done,i}catch(e){if(e instanceof Ys)$i.warn(e.message);else{let t=Yi.create("idb-get",{originalErrorMessage:e?.message});$i.warn(t.message)}}}async function iy(n,e){try{let i=(await hy()).transaction(Ha,"readwrite");await i.objectStore(Ha).put(e,uy(n)),await i.done}catch(t){if(t instanceof Ys)$i.warn(t.message);else{let i=Yi.create("idb-set",{originalErrorMessage:t?.message});$i.warn(i.message)}}}function uy(n){return`${n.name}!${n.options.appId}`}var OT=1024,FT=30,gp=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new _p(t),this._heartbeatsCachePromise=this._storage.read().then(i=>(this._heartbeatsCache=i,i))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=sy();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(s=>s.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:t}),this._heartbeatsCache.heartbeats.length>FT){let s=kT(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){$i.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=sy(),{heartbeatsToSend:t,unsentEntries:i}=UT(this._heartbeatsCache.heartbeats),s=Fa(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(e){return $i.warn(e),""}}};function sy(){return new Date().toISOString().substring(0,10)}function UT(n,e=OT){let t=[],i=n.slice();for(let s of n){let r=t.find(o=>o.agent===s.agent);if(r){if(r.dates.push(s.date),ry(t)>e){r.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),ry(t)>e){t.pop();break}i=i.slice(1)}return{heartbeatsToSend:t,unsentEntries:i}}var _p=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return k0()?B0().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await LT(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let i=await this.read();return iy(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let i=await this.read();return iy(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}};function ry(n){return Fa(JSON.stringify({version:2,heartbeats:n})).length}function kT(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let i=1;i<n.length;i++)n[i].date<t&&(t=n[i].date,e=i);return e}function BT(n){Va(new qi("platform-logger",e=>new up(e),"PRIVATE")),Va(new qi("heartbeat",e=>new gp(e),"PRIVATE")),gs(dp,ty,n),gs(dp,ty,"esm2020"),gs("fire-js","")}BT("");var zT="firebase",VT="13.5.1";gs(zT,VT,"app");var dy="@firebase/database",fy="1.1.8";var Sm="";function HT(n){Sm=n}var Tp=class{constructor(e){this.domStorage_=e,this.prefix_="firebase:"}set(e,t){t==null?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),Xt(t))}get(e){let t=this.domStorage_.getItem(this.prefixedName_(e));return t==null?null:po(t)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e))}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}};var Ap=class{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(e,t){t==null?delete this.cache_[e]:this.cache_[e]=t}get(e){return qn(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e]}};var Yy=function(n){try{if(typeof window<"u"&&typeof window[n]<"u"){let e=window[n];return e.setItem("firebase:sentinel","cache"),e.removeItem("firebase:sentinel"),new Tp(e)}}catch{}return new Ap},js=Yy("localStorage"),Cp=Yy("sessionStorage");var vo=new go("@firebase/database"),$y=(function(){let n=1;return function(){return n++}})(),Jy=function(n){let e=W0(n),t=new Xh;t.update(e);let i=t.digest();return qh.encodeByteArray(i)},sl=function(...n){let e="";for(let t=0;t<n.length;t++){let i=n[t];Array.isArray(i)||i&&typeof i=="object"&&typeof i.length=="number"?e+=sl.apply(null,i):typeof i=="object"?e+=Xt(i):e+=i,e+=" "}return e},er=null,py=!0,GT=function(n,e){ce(!e||n===!0||n===!1,"Can't turn on custom loggers persistently."),n===!0?(vo.logLevel=Tt.VERBOSE,er=vo.log.bind(vo),e&&Cp.set("logging_enabled",!0)):typeof n=="function"?er=n:(er=null,Cp.remove("logging_enabled"))},on=function(...n){if(py===!0&&(py=!1,er===null&&Cp.get("logging_enabled")===!0&&GT(!0)),er){let e=sl.apply(null,n);er(e)}},rl=function(n){return function(...e){on(n,...e)}},Rp=function(...n){let e="FIREBASE INTERNAL ERROR: "+sl(...n);vo.error(e)},Zi=function(...n){let e=`FIREBASE FATAL ERROR: ${sl(...n)}`;throw vo.error(e),new Error(e)},Tn=function(...n){let e="FIREBASE WARNING: "+sl(...n);vo.warn(e)},WT=function(){typeof window<"u"&&window.location&&window.location.protocol&&window.location.protocol.indexOf("https:")!==-1&&Tn("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().")},Eu=function(n){return typeof n=="number"&&(n!==n||n===Number.POSITIVE_INFINITY||n===Number.NEGATIVE_INFINITY)},XT=function(n){if(Ti()||document.readyState==="complete")n();else{let e=!1,t=function(){if(!document.body){setTimeout(t,Math.floor(10));return}e||(e=!0,n())};document.addEventListener?(document.addEventListener("DOMContentLoaded",t,!1),window.addEventListener("load",t,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",()=>{document.readyState==="complete"&&t()}),window.attachEvent("onload",t))}},bo="[MIN_NAME]",tr="[MAX_NAME]",sr=function(n,e){if(n===e)return 0;if(n===bo||e===tr)return-1;if(e===bo||n===tr)return 1;{let t=my(n),i=my(e);return t!==null?i!==null?t-i===0?n.length-e.length:t-i:-1:i!==null?1:n<e?-1:1}},qT=function(n,e){return n===e?0:n<e?-1:1},Ga=function(n,e){if(e&&n in e)return e[n];throw new Error("Missing required key ("+n+") in object: "+Xt(e))},Mm=function(n){if(typeof n!="object"||n===null)return Xt(n);let e=[];for(let i in n)e.push(i);e.sort();let t="{";for(let i=0;i<e.length;i++)i!==0&&(t+=","),t+=Xt(e[i]),t+=":",t+=Mm(n[e[i]]);return t+="}",t},Zy=function(n,e){let t=n.length;if(t<=e)return[n];let i=[];for(let s=0;s<t;s+=e)s+e>t?i.push(n.substring(s,t)):i.push(n.substring(s,s+e));return i};function un(n,e){for(let t in n)n.hasOwnProperty(t)&&e(t,n[t])}var Ky=function(n){ce(!Eu(n),"Invalid JSON number");let e=11,t=52,i=(1<<e-1)-1,s,r,o,a,l;n===0?(r=0,o=0,s=1/n===-1/0?1:0):(s=n<0,n=Math.abs(n),n>=Math.pow(2,1-i)?(a=Math.min(Math.floor(Math.log(n)/Math.LN2),i),r=a+i,o=Math.round(n*Math.pow(2,t-a)-Math.pow(2,t))):(r=0,o=Math.round(n/Math.pow(2,1-i-t))));let c=[];for(l=t;l;l-=1)c.push(o%2?1:0),o=Math.floor(o/2);for(l=e;l;l-=1)c.push(r%2?1:0),r=Math.floor(r/2);c.push(s?1:0),c.reverse();let h=c.join(""),u="";for(l=0;l<64;l+=8){let d=parseInt(h.substr(l,8),2).toString(16);d.length===1&&(d="0"+d),u=u+d}return u.toLowerCase()},YT=function(){return!!(typeof window=="object"&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href))},$T=function(){return typeof Windows=="object"&&typeof Windows.UI=="object"},JT=new RegExp("^-?(0*)\\d{1,10}$"),ZT=-2147483648,KT=2147483647,my=function(n){if(JT.test(n)){let e=Number(n);if(e>=ZT&&e<=KT)return e}return null},Io=function(n){try{n()}catch(e){setTimeout(()=>{let t=e.stack||"";throw Tn("Exception was thrown by user callback.",t),e},Math.floor(0))}},jT=function(){return(typeof window=="object"&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0},Ya=function(n,e){let t=setTimeout(n,e);return typeof t=="number"&&typeof Deno<"u"&&Deno.unrefTimer?Deno.unrefTimer(t):typeof t=="object"&&t.unref&&t.unref(),t};var Ip=class{constructor(e,t){this.appCheckProvider=t,this.appName=e.name,ay(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.appCheck=t?.getImmediate({optional:!0}),this.appCheck||t?.get().then(i=>this.appCheck=i)}getToken(e){if(this.serverAppAppCheckToken){if(e)throw new Error("Attempted reuse of `FirebaseServerApp.appCheckToken` after previous usage failed.");return Promise.resolve({token:this.serverAppAppCheckToken})}return this.appCheck?this.appCheck.getToken(e):new Promise((t,i)=>{setTimeout(()=>{this.appCheck?this.getToken(e).then(t,i):t(null)},0)})}addTokenChangeListener(e){this.appCheckProvider?.get().then(t=>t.addTokenListener(e))}notifyForInvalidToken(){Tn(`Provided AppCheck credentials for the app named "${this.appName}" are invalid. This usually indicates your app was not initialized correctly.`)}};var Pp=class{constructor(e,t,i){this.appName_=e,this.firebaseOptions_=t,this.authProvider_=i,this.auth_=null,this.auth_=i.getImmediate({optional:!0}),this.auth_||i.onInit(s=>this.auth_=s)}getToken(e){return this.auth_?this.auth_.getToken(e).catch(t=>t&&t.code==="auth/token-not-initialized"?(on("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(t)):new Promise((t,i)=>{setTimeout(()=>{this.auth_?this.getToken(e).then(t,i):t(null)},0)})}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then(t=>t.addAuthTokenListener(e))}removeTokenChangeListener(e){this.authProvider_.get().then(t=>t.removeAuthTokenListener(e))}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?e+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?e+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':e+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',Tn(e)}},ys=class{constructor(e){this.accessToken=e}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken)}removeTokenChangeListener(e){}notifyForInvalidToken(){}};ys.OWNER="owner";var jh="5",jy="v",Qy="s",ev="r",tv="f",nv=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,iv="ls",sv="p",Dp="ac",rv="websocket",ov="long_polling";var Qh=class{constructor(e,t,i,s,r=!1,o="",a=!1,l=!1,c=null){this.secure=t,this.namespace=i,this.webSocketOnly=s,this.nodeAdmin=r,this.persistenceKey=o,this.includeNamespaceInQueryParams=a,this.isUsingEmulator=l,this.emulatorOptions=c,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=js.get("host:"+e)||this._host}isCacheableHost(){return this.internalHost.substr(0,2)==="s-"}isCustomHost(){return this._domain!=="firebaseio.com"&&this._domain!=="firebaseio-demo.com"}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&js.set("host:"+this._host,this.internalHost))}toString(){let e=this.toURLString();return this.persistenceKey&&(e+="<"+this.persistenceKey+">"),e}toURLString(){let e=this.secure?"https://":"http://",t=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return`${e}${this.host}/${t}`}};function QT(n){return n.host!==n.internalHost||n.isCustomHost()||n.includeNamespaceInQueryParams}function av(n,e,t){ce(typeof e=="string","typeof type must == string"),ce(typeof t=="object","typeof params must == object");let i;if(e===rv)i=(n.secure?"wss://":"ws://")+n.internalHost+"/.ws?";else if(e===ov)i=(n.secure?"https://":"http://")+n.internalHost+"/.lp?";else throw new Error("Unknown connection type: "+e);QT(n)&&(t.ns=n.namespace);let s=[];return un(t,(r,o)=>{s.push(r+"="+o)}),i+s.join("&")}var Np=class{constructor(){this.counters_={}}incrementCounter(e,t=1){qn(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=t}get(){return D0(this.counters_)}};var vp={},xp={};function wm(n){let e=n.toString();return vp[e]||(vp[e]=new Np),vp[e]}function eA(n,e){let t=n.toString();return xp[t]||(xp[t]=e()),xp[t]}var Lp=class{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(e,t){this.closeAfterResponse=e,this.onClose=t,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(e,t){for(this.pendingResponses[e]=t;this.pendingResponses[this.currentResponseNum];){let i=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let s=0;s<i.length;++s)i[s]&&Io(()=>{this.onMessage_(i[s])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}};var gy="start",tA="close",nA="pLPCommand",iA="pRTLPCB",lv="id",cv="pw",hv="ser",sA="cb",rA="seg",oA="ts",aA="d",lA="dframe",uv=1870,dv=30,cA=uv-dv,hA=25e3,uA=3e4,Op=class n{constructor(e,t,i,s,r,o,a){this.connId=e,this.repoInfo=t,this.applicationId=i,this.appCheckToken=s,this.authToken=r,this.transportSessionId=o,this.lastSessionId=a,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=rl(e),this.stats_=wm(t),this.urlFn=l=>(this.appCheckToken&&(l[Dp]=this.appCheckToken),av(t,ov,l))}open(e,t){this.curSegmentNum=0,this.onDisconnect_=t,this.myPacketOrderer=new Lp(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor(uA)),XT(()=>{if(this.isClosed_)return;this.scriptTagHolder=new Fp((...r)=>{let[o,a,l,c,h]=r;if(this.incrementIncomingBytes_(r),!!this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,o===gy)this.id=a,this.password=l;else if(o===tA)a?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(a,()=>{this.onClosed_()})):this.onClosed_();else throw new Error("Unrecognized command received: "+o)},(...r)=>{let[o,a]=r;this.incrementIncomingBytes_(r),this.myPacketOrderer.handleResponse(o,a)},()=>{this.onClosed_()},this.urlFn);let i={};i[gy]="t",i[hv]=Math.floor(Math.random()*1e8),this.scriptTagHolder.uniqueCallbackIdentifier&&(i[sA]=this.scriptTagHolder.uniqueCallbackIdentifier),i[jy]=jh,this.transportSessionId&&(i[Qy]=this.transportSessionId),this.lastSessionId&&(i[iv]=this.lastSessionId),this.applicationId&&(i[sv]=this.applicationId),this.appCheckToken&&(i[Dp]=this.appCheckToken),typeof location<"u"&&location.hostname&&nv.test(location.hostname)&&(i[ev]=tv);let s=this.urlFn(i);this.log_("Connecting via long-poll to "+s),this.scriptTagHolder.addTag(s,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){n.forceAllow_=!0}static forceDisallow(){n.forceDisallow_=!0}static isAvailable(){return Ti()?!1:n.forceAllow_?!0:!n.forceDisallow_&&typeof document<"u"&&document.createElement!=null&&!YT()&&!$T()}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_())}send(e){let t=Xt(e);this.bytesSent+=t.length,this.stats_.incrementCounter("bytes_sent",t.length);let i=tp(t),s=Zy(i,cA);for(let r=0;r<s.length;r++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,s.length,s[r]),this.curSegmentNum++}addDisconnectPingFrame(e,t){if(Ti())return;this.myDisconnFrame=document.createElement("iframe");let i={};i[lA]="t",i[lv]=e,i[cv]=t,this.myDisconnFrame.src=this.urlFn(i),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(e){let t=Xt(e).length;this.bytesReceived+=t,this.stats_.incrementCounter("bytes_received",t)}},Fp=class n{constructor(e,t,i,s){if(this.onDisconnect=i,this.urlFn=s,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(Math.random()*1e8),this.sendNewPolls=!0,Ti())this.commandCB=e,this.onMessageCB=t;else{this.uniqueCallbackIdentifier=$y(),window[nA+this.uniqueCallbackIdentifier]=e,window[iA+this.uniqueCallbackIdentifier]=t,this.myIFrame=n.createIFrame_();let r="";this.myIFrame.src&&this.myIFrame.src.substr(0,11)==="javascript:"&&(r='<script>document.domain="'+document.domain+'";<\/script>');let o="<html><body>"+r+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(o),this.myIFrame.doc.close()}catch(a){on("frame writing exception"),a.stack&&on(a.stack),on(a)}}}static createIFrame_(){let e=document.createElement("iframe");if(e.style.display="none",document.body){document.body.appendChild(e);try{e.contentWindow.document||on("No IE domain setting required")}catch{let i=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+i+"';document.close();})())"}}else throw"Document body has not initialized. Wait to initialize Firebase until after the document is ready.";return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout(()=>{this.myIFrame!==null&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));let e=this.onDisconnect;e&&(this.onDisconnect=null,e())}startLongPoll(e,t){for(this.myID=e,this.myPW=t,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;let e={};e[lv]=this.myID,e[cv]=this.myPW,e[hv]=this.currentSerial;let t=this.urlFn(e),i="",s=0;for(;this.pendingSegs.length>0&&this.pendingSegs[0].d.length+dv+i.length<=uv;){let o=this.pendingSegs.shift();i=i+"&"+rA+s+"="+o.seg+"&"+oA+s+"="+o.ts+"&"+aA+s+"="+o.d,s++}return t=t+i,this.addLongPollTag_(t,this.currentSerial),!0}else return!1}enqueueSegment(e,t,i){this.pendingSegs.push({seg:e,ts:t,d:i}),this.alive&&this.newRequest_()}addLongPollTag_(e,t){this.outstandingRequests.add(t);let i=()=>{this.outstandingRequests.delete(t),this.newRequest_()},s=setTimeout(i,Math.floor(hA)),r=()=>{clearTimeout(s),i()};this.addTag(e,r)}addTag(e,t){Ti()?this.doNodeLongPoll(e,t):setTimeout(()=>{try{if(!this.sendNewPolls)return;let i=this.myIFrame.doc.createElement("script");i.type="text/javascript",i.async=!0,i.src=e,i.onload=i.onreadystatechange=function(){let s=i.readyState;(!s||s==="loaded"||s==="complete")&&(i.onload=i.onreadystatechange=null,i.parentNode&&i.parentNode.removeChild(i),t())},i.onerror=()=>{on("Long-poll script failed to load: "+e),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(i)}catch{}},Math.floor(1))}};var dA=16384,fA=45e3,eu=null;typeof MozWebSocket<"u"?eu=MozWebSocket:typeof WebSocket<"u"&&(eu=WebSocket);var Ji=class n{constructor(e,t,i,s,r,o,a){this.connId=e,this.applicationId=i,this.appCheckToken=s,this.authToken=r,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=rl(this.connId),this.stats_=wm(t),this.connURL=n.connectionURL_(t,o,a,s,i),this.nodeAdmin=t.nodeAdmin}static connectionURL_(e,t,i,s,r){let o={};return o[jy]=jh,!Ti()&&typeof location<"u"&&location.hostname&&nv.test(location.hostname)&&(o[ev]=tv),t&&(o[Qy]=t),i&&(o[iv]=i),s&&(o[Dp]=s),r&&(o[sv]=r),av(e,rv,o)}open(e,t){this.onDisconnect=t,this.onMessage=e,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,js.set("previous_websocket_failure",!0);try{let i;if(Ti()){let s=this.nodeAdmin?"AdminNode":"Node";i={headers:{"User-Agent":`Firebase/${jh}/${Sm}/${process.platform}/${s}`,"X-Firebase-GMPID":this.applicationId||""}},this.authToken&&(i.headers.Authorization=`Bearer ${this.authToken}`),this.appCheckToken&&(i.headers["X-Firebase-AppCheck"]=this.appCheckToken);let r=process.env,o=this.connURL.indexOf("wss://")===0?r.HTTPS_PROXY||r.https_proxy:r.HTTP_PROXY||r.http_proxy;o&&(i.proxy={origin:o})}this.mySock=new eu(this.connURL,[],i)}catch(i){this.log_("Error instantiating WebSocket.");let s=i.message||i.data;s&&this.log_(s),this.onClosed_();return}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_()},this.mySock.onmessage=i=>{this.handleIncomingFrame(i)},this.mySock.onerror=i=>{this.log_("WebSocket error.  Closing connection.");let s=i.message||i.data;s&&this.log_(s),this.onClosed_()}}start(){}static forceDisallow(){n.forceDisallow_=!0}static isAvailable(){let e=!1;if(typeof navigator<"u"&&navigator.userAgent){let t=/Android ([0-9]{0,}\.[0-9]{0,})/,i=navigator.userAgent.match(t);i&&i.length>1&&parseFloat(i[1])<4.4&&(e=!0)}return!e&&eu!==null&&!n.forceDisallow_}static previouslyFailed(){return js.isInMemoryStorage||js.get("previous_websocket_failure")===!0}markConnectionHealthy(){js.remove("previous_websocket_failure")}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){let t=this.frames.join("");this.frames=null;let i=po(t);this.onMessage(i)}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[]}extractFrameCount_(e){if(ce(this.frames===null,"We already have a frame buffer"),e.length<=6){let t=Number(e);if(!isNaN(t))return this.handleNewFrameCount_(t),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(this.mySock===null)return;let t=e.data;if(this.bytesReceived+=t.length,this.stats_.incrementCounter("bytes_received",t.length),this.resetKeepAlive(),this.frames!==null)this.appendFrame_(t);else{let i=this.extractFrameCount_(t);i!==null&&this.appendFrame_(i)}}send(e){this.resetKeepAlive();let t=Xt(e);this.bytesSent+=t.length,this.stats_.incrementCounter("bytes_sent",t.length);let i=Zy(t,dA);i.length>1&&this.sendString_(String(i.length));for(let s=0;s<i.length;s++)this.sendString_(i[s])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive()},Math.floor(fA))}sendString_(e){try{this.mySock.send(e)}catch(t){this.log_("Exception thrown from WebSocket.send():",t.message||t.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0)}}};Ji.responsesRequiredToBeHealthy=2;Ji.healthyTimeout=3e4;var tu=class n{static get ALL_TRANSPORTS(){return[Op,Ji]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}constructor(e){this.initTransports_(e)}initTransports_(e){let t=Ji&&Ji.isAvailable(),i=t&&!Ji.previouslyFailed();if(e.webSocketOnly&&(t||Tn("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),i=!0),i)this.transports_=[Ji];else{let s=this.transports_=[];for(let r of n.ALL_TRANSPORTS)r&&r.isAvailable()&&s.push(r);n.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}};tu.globalTransportInitialized_=!1;var pA=6e4,mA=5e3,gA=10*1024,_A=100*1024,bp="t",_y="d",yA="s",yy="r",vA="e",vy="o",xy="a",by="n",Sy="p",xA="h",Up=class{constructor(e,t,i,s,r,o,a,l,c,h){this.id=e,this.repoInfo_=t,this.applicationId_=i,this.appCheckToken_=s,this.authToken_=r,this.onMessage_=o,this.onReady_=a,this.onDisconnect_=l,this.onKill_=c,this.lastSessionId=h,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=rl("c:"+this.id+":"),this.transportManager_=new tu(t),this.log_("Connection created"),this.start_()}start_(){let e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;let t=this.connReceiver_(this.conn_),i=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(t,i)},Math.floor(0));let s=e.healthyTimeout||0;s>0&&(this.healthyTimeout_=Ya(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>_A?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>gA?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()))},Math.floor(s)))}nextTransportId_(){return"c:"+this.id+":"+this.connectionCount++}disconnReceiver_(e){return t=>{e===this.conn_?this.onConnectionLost_(t):e===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection")}}connReceiver_(e){return t=>{this.state_!==2&&(e===this.rx_?this.onPrimaryMessageReceived_(t):e===this.secondaryConn_?this.onSecondaryMessageReceived_(t):this.log_("message on old connection"))}}sendRequest(e){let t={t:"d",d:e};this.sendData_(t)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(e){if(bp in e){let t=e[bp];t===xy?this.upgradeIfSecondaryHealthy_():t===yy?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),(this.tx_===this.secondaryConn_||this.rx_===this.secondaryConn_)&&this.close()):t===vy&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(e){let t=Ga("t",e),i=Ga("d",e);if(t==="c")this.onSecondaryControl_(i);else if(t==="d")this.pendingDataMessages.push(i);else throw new Error("Unknown protocol layer: "+t)}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:Sy,d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:xy,d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:by,d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(e){let t=Ga("t",e),i=Ga("d",e);t==="c"?this.onControl_(i):t==="d"&&this.onDataMessage_(i)}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(e){let t=Ga(bp,e);if(_y in e){let i=e[_y];if(t===xA){let s={...i};this.repoInfo_.isUsingEmulator&&(s.h=this.repoInfo_.host),this.onHandshake_(s)}else if(t===by){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let s=0;s<this.pendingDataMessages.length;++s)this.onDataMessage_(this.pendingDataMessages[s]);this.pendingDataMessages=[],this.tryCleanupConnection()}else t===yA?this.onConnectionShutdown_(i):t===yy?this.onReset_(i):t===vA?Rp("Server Error: "+i):t===vy?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):Rp("Unknown control packet command: "+t)}}onHandshake_(e){let t=e.ts,i=e.v,s=e.h;this.sessionId=e.s,this.repoInfo_.host=s,this.state_===0&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,t),jh!==i&&Tn("Protocol version mismatch detected"),this.tryStartUpgrade_())}tryStartUpgrade_(){let e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e)}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;let t=this.connReceiver_(this.secondaryConn_),i=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(t,i),Ya(()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close())},Math.floor(pA))}onReset_(e){this.log_("Reset packet received.  New host: "+e),this.repoInfo_.host=e,this.state_===1?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(e,t){this.log_("Realtime connection established."),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(t,this.sessionId),this.onReady_=null),this.primaryResponsesRequired_===0?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):Ya(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor(mA))}sendPingOnPrimaryIfNecessary_(){!this.isHealthy_&&this.state_===1&&(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:Sy,d:{}}}))}onSecondaryConnectionLost_(){let e=this.secondaryConn_;this.secondaryConn_=null,(this.tx_===e||this.rx_===e)&&this.close()}onConnectionLost_(e){this.conn_=null,!e&&this.state_===0?(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&(js.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)):this.state_===1&&this.log_("Realtime connection lost."),this.close()}onConnectionShutdown_(e){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(e){if(this.state_!==1)throw"Connection is not connected";this.tx_.send(e)}close(){this.state_!==2&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}};var nu=class{put(e,t,i,s){}merge(e,t,i,s){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,t,i){}onDisconnectMerge(e,t,i){}onDisconnectCancel(e,t){}reportStats(e){}};var iu=class{constructor(e){this.allowedEvents_=e,this.listeners_={},ce(Array.isArray(e)&&e.length>0,"Requires a non-empty array")}trigger(e,...t){if(Array.isArray(this.listeners_[e])){let i=[...this.listeners_[e]];for(let s=0;s<i.length;s++)i[s].callback.apply(i[s].context,t)}}on(e,t,i){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:t,context:i});let s=this.getInitialEvent(e);s&&t.apply(i,s)}off(e,t,i){this.validateEventType_(e);let s=this.listeners_[e]||[];for(let r=0;r<s.length;r++)if(s[r].callback===t&&(!i||i===s[r].context)){s.splice(r,1);return}}validateEventType_(e){ce(this.allowedEvents_.find(t=>t===e),"Unknown event: "+e)}};var su=class n extends iu{static getInstance(){return new n}constructor(){super(["online"]),this.online_=!0,typeof window<"u"&&typeof window.addEventListener<"u"&&!ip()&&(window.addEventListener("online",()=>{this.online_||(this.online_=!0,this.trigger("online",!0))},!1),window.addEventListener("offline",()=>{this.online_&&(this.online_=!1,this.trigger("online",!1))},!1))}getInitialEvent(e){return ce(e==="online","Unknown event type: "+e),[this.online_]}currentlyOnline(){return this.online_}};var My=32,wy=768,ft=class{constructor(e,t){if(t===void 0){this.pieces_=e.split("/");let i=0;for(let s=0;s<this.pieces_.length;s++)this.pieces_[s].length>0&&(this.pieces_[i]=this.pieces_[s],i++);this.pieces_.length=i,this.pieceNum_=0}else this.pieces_=e,this.pieceNum_=t}toString(){let e="";for(let t=this.pieceNum_;t<this.pieces_.length;t++)this.pieces_[t]!==""&&(e+="/"+this.pieces_[t]);return e||"/"}};function dt(){return new ft("")}function et(n){return n.pieceNum_>=n.pieces_.length?null:n.pieces_[n.pieceNum_]}function bs(n){return n.pieces_.length-n.pieceNum_}function At(n){let e=n.pieceNum_;return e<n.pieces_.length&&e++,new ft(n.pieces_,e)}function Em(n){return n.pieceNum_<n.pieces_.length?n.pieces_[n.pieces_.length-1]:null}function bA(n){let e="";for(let t=n.pieceNum_;t<n.pieces_.length;t++)n.pieces_[t]!==""&&(e+="/"+encodeURIComponent(String(n.pieces_[t])));return e||"/"}function Ka(n,e=0){return n.pieces_.slice(n.pieceNum_+e)}function fv(n){if(n.pieceNum_>=n.pieces_.length)return null;let e=[];for(let t=n.pieceNum_;t<n.pieces_.length-1;t++)e.push(n.pieces_[t]);return new ft(e,0)}function Ht(n,e){let t=[];for(let i=n.pieceNum_;i<n.pieces_.length;i++)t.push(n.pieces_[i]);if(e instanceof ft)for(let i=e.pieceNum_;i<e.pieces_.length;i++)t.push(e.pieces_[i]);else{let i=e.split("/");for(let s=0;s<i.length;s++)i[s].length>0&&t.push(i[s])}return new ft(t,0)}function tt(n){return n.pieceNum_>=n.pieces_.length}function vn(n,e){let t=et(n),i=et(e);if(t===null)return e;if(t===i)return vn(At(n),At(e));throw new Error("INTERNAL ERROR: innerPath ("+e+") is not within outerPath ("+n+")")}function SA(n,e){let t=Ka(n,0),i=Ka(e,0);for(let s=0;s<t.length&&s<i.length;s++){let r=sr(t[s],i[s]);if(r!==0)return r}return t.length===i.length?0:t.length<i.length?-1:1}function Tm(n,e){if(bs(n)!==bs(e))return!1;for(let t=n.pieceNum_,i=e.pieceNum_;t<=n.pieces_.length;t++,i++)if(n.pieces_[t]!==e.pieces_[i])return!1;return!0}function Yn(n,e){let t=n.pieceNum_,i=e.pieceNum_;if(bs(n)>bs(e))return!1;for(;t<n.pieces_.length;){if(n.pieces_[t]!==e.pieces_[i])return!1;++t,++i}return!0}var kp=class{constructor(e,t){this.errorPrefix_=t,this.parts_=Ka(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let i=0;i<this.parts_.length;i++)this.byteLength_+=Ba(this.parts_[i]);pv(this)}};function MA(n,e){n.parts_.length>0&&(n.byteLength_+=1),n.parts_.push(e),n.byteLength_+=Ba(e),pv(n)}function wA(n){let e=n.parts_.pop();n.byteLength_-=Ba(e),n.parts_.length>0&&(n.byteLength_-=1)}function pv(n){if(n.byteLength_>wy)throw new Error(n.errorPrefix_+"has a key path longer than "+wy+" bytes ("+n.byteLength_+").");if(n.parts_.length>My)throw new Error(n.errorPrefix_+"path specified exceeds the maximum depth that can be written ("+My+") or object contains a cycle "+Ks(n))}function Ks(n){return n.parts_.length===0?"":"in property '"+n.parts_.join(".")+"'"}var Bp=class n extends iu{static getInstance(){return new n}constructor(){super(["visible"]);let e,t;typeof document<"u"&&typeof document.addEventListener<"u"&&(typeof document.hidden<"u"?(t="visibilitychange",e="hidden"):typeof document.mozHidden<"u"?(t="mozvisibilitychange",e="mozHidden"):typeof document.msHidden<"u"?(t="msvisibilitychange",e="msHidden"):typeof document.webkitHidden<"u"&&(t="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,t&&document.addEventListener(t,()=>{let i=!document[e];i!==this.visible_&&(this.visible_=i,this.trigger("visible",i))},!1)}getInitialEvent(e){return ce(e==="visible","Unknown event type: "+e),[this.visible_]}};var Wa=1e3,EA=300*1e3,Ey=30*1e3,TA=1.3,AA=3e4,CA="server_kill",Ty=3,nr=class n extends nu{constructor(e,t,i,s,r,o,a,l){if(super(),this.repoInfo_=e,this.applicationId_=t,this.onDataUpdate_=i,this.onConnectStatus_=s,this.onServerInfoUpdate_=r,this.authTokenProvider_=o,this.appCheckTokenProvider_=a,this.authOverride_=l,this.id=n.nextPersistentConnectionId_++,this.log_=rl("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=Wa,this.maxReconnectDelay_=EA,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,l&&!Ti())throw new Error("Auth override specified in options, but not supported on non Node.js platforms");Bp.getInstance().on("visible",this.onVisible_,this),e.host.indexOf("fblocal")===-1&&su.getInstance().on("online",this.onOnline_,this)}sendRequest(e,t,i){let s=++this.requestNumber_,r={r:s,a:e,b:t};this.log_(Xt(r)),ce(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(r),i&&(this.requestCBHash_[s]=i)}get(e){this.initConnection_();let t=new En,s={action:"g",request:{p:e._path.toString(),q:e._queryObject},onComplete:o=>{let a=o.d;o.s==="ok"?t.resolve(a):t.reject(a)}};this.outstandingGets_.push(s),this.outstandingGetCount_++;let r=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(r),t.promise}listen(e,t,i,s){this.initConnection_();let r=e._queryIdentifier,o=e._path.toString();this.log_("Listen called for "+o+" "+r),this.listens.has(o)||this.listens.set(o,new Map),ce(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"listen() called for non-default but complete query"),ce(!this.listens.get(o).has(r),"listen() called twice for same path/queryId.");let a={onComplete:s,hashFn:t,query:e,tag:i};this.listens.get(o).set(r,a),this.connected_&&this.sendListen_(a)}sendGet_(e){let t=this.outstandingGets_[e];this.sendRequest("g",t.request,i=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,this.outstandingGetCount_===0&&(this.outstandingGets_=[]),t.onComplete&&t.onComplete(i)})}sendListen_(e){let t=e.query,i=t._path.toString(),s=t._queryIdentifier;this.log_("Listen on "+i+" for "+s);let r={p:i},o="q";e.tag&&(r.q=t._queryObject,r.t=e.tag),r.h=e.hashFn(),this.sendRequest(o,r,a=>{let l=a.d,c=a.s;n.warnOnListenWarnings_(l,t),(this.listens.get(i)&&this.listens.get(i).get(s))===e&&(this.log_("listen response",a),c!=="ok"&&this.removeListen_(i,s),e.onComplete&&e.onComplete(c,l))})}static warnOnListenWarnings_(e,t){if(e&&typeof e=="object"&&qn(e,"w")){let i=ms(e,"w");if(Array.isArray(i)&&~i.indexOf("no_index")){let s='".indexOn": "'+t._queryParams.getIndex().toString()+'"',r=t._path.toString();Tn(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${s} at ${r} to your security rules for better performance.`)}}}refreshAuthToken(e){this.authToken_=e,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(e)}reduceReconnectDelayIfAdminCredential_(e){(e&&e.length===40||H0(e))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=Ey)}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){let e=this.authToken_,t=V0(e)?"auth":"gauth",i={cred:e};this.authOverride_===null?i.noauth=!0:typeof this.authOverride_=="object"&&(i.authvar=this.authOverride_),this.sendRequest(t,i,s=>{let r=s.s,o=s.d||"error";this.authToken_===e&&(r==="ok"?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(r,o))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},e=>{let t=e.s,i=e.d||"error";t==="ok"?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(t,i)})}unlisten(e,t){let i=e._path.toString(),s=e._queryIdentifier;this.log_("Unlisten called for "+i+" "+s),ce(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"unlisten() called for non-default but complete query"),this.removeListen_(i,s)&&this.connected_&&this.sendUnlisten_(i,s,e._queryObject,t)}sendUnlisten_(e,t,i,s){this.log_("Unlisten on "+e+" for "+t);let r={p:e},o="n";s&&(r.q=i,r.t=s),this.sendRequest(o,r)}onDisconnectPut(e,t,i){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",e,t,i):this.onDisconnectRequestQueue_.push({pathString:e,action:"o",data:t,onComplete:i})}onDisconnectMerge(e,t,i){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",e,t,i):this.onDisconnectRequestQueue_.push({pathString:e,action:"om",data:t,onComplete:i})}onDisconnectCancel(e,t){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",e,null,t):this.onDisconnectRequestQueue_.push({pathString:e,action:"oc",data:null,onComplete:t})}sendOnDisconnect_(e,t,i,s){let r={p:t,d:i};this.log_("onDisconnect "+e,r),this.sendRequest(e,r,o=>{s&&setTimeout(()=>{s(o.s,o.d)},Math.floor(0))})}put(e,t,i,s){this.putInternal("p",e,t,i,s)}merge(e,t,i,s){this.putInternal("m",e,t,i,s)}putInternal(e,t,i,s,r){this.initConnection_();let o={p:t,d:i};r!==void 0&&(o.h=r),this.outstandingPuts_.push({action:e,request:o,onComplete:s}),this.outstandingPutCount_++;let a=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(a):this.log_("Buffering put: "+t)}sendPut_(e){let t=this.outstandingPuts_[e].action,i=this.outstandingPuts_[e].request,s=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(t,i,r=>{this.log_(t+" response",r),delete this.outstandingPuts_[e],this.outstandingPutCount_--,this.outstandingPutCount_===0&&(this.outstandingPuts_=[]),s&&s(r.s,r.d)})}reportStats(e){if(this.connected_){let t={c:e};this.log_("reportStats",t),this.sendRequest("s",t,i=>{if(i.s!=="ok"){let r=i.d;this.log_("reportStats","Error sending stats: "+r)}})}}onDataMessage_(e){if("r"in e){this.log_("from server: "+Xt(e));let t=e.r,i=this.requestCBHash_[t];i&&(delete this.requestCBHash_[t],i(e.b))}else{if("error"in e)throw"A server-side error has occurred: "+e.error;"a"in e&&this.onDataPush_(e.a,e.b)}}onDataPush_(e,t){this.log_("handleServerMessage",e,t),e==="d"?this.onDataUpdate_(t.p,t.d,!1,t.t):e==="m"?this.onDataUpdate_(t.p,t.d,!0,t.t):e==="c"?this.onListenRevoked_(t.p,t.q):e==="ac"?this.onAuthRevoked_(t.s,t.d):e==="apc"?this.onAppCheckRevoked_(t.s,t.d):e==="sd"?this.onSecurityDebugPacket_(t):Rp("Unrecognized action received from server: "+Xt(e)+`
Are you using the latest client?`)}onReady_(e,t){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=new Date().getTime(),this.handleTimestamp_(e),this.lastSessionId=t,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(e){ce(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(e))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=Wa,this.realtime_||this.scheduleConnect_(0)),this.visible_=e}onOnline_(e){e?(this.log_("Browser went online."),this.reconnectDelay_=Wa,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){this.visible_?this.lastConnectionEstablishedTime_&&(new Date().getTime()-this.lastConnectionEstablishedTime_>AA&&(this.reconnectDelay_=Wa),this.lastConnectionEstablishedTime_=null):(this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=new Date().getTime());let e=Math.max(0,new Date().getTime()-this.lastConnectionAttemptTime_),t=Math.max(0,this.reconnectDelay_-e);t=Math.random()*t,this.log_("Trying to reconnect in "+t+"ms"),this.scheduleConnect_(t),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,this.reconnectDelay_*TA)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=new Date().getTime(),this.lastConnectionEstablishedTime_=null;let e=this.onDataMessage_.bind(this),t=this.onReady_.bind(this),i=this.onRealtimeDisconnect_.bind(this),s=this.id+":"+n.nextConnectionId_++,r=this.lastSessionId,o=!1,a=null,l=function(){a?a.close():(o=!0,i())},c=function(u){ce(a,"sendRequest call when we're not connected not allowed."),a.sendRequest(u)};this.realtime_={close:l,sendRequest:c};let h=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{let[u,d]=await Promise.all([this.authTokenProvider_.getToken(h),this.appCheckTokenProvider_.getToken(h)]);o?on("getToken() completed but was canceled"):(on("getToken() completed. Creating connection."),this.authToken_=u&&u.accessToken,this.appCheckToken_=d&&d.token,a=new Up(s,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,t,i,f=>{Tn(f+" ("+this.repoInfo_.toString()+")"),this.interrupt(CA)},r))}catch(u){this.log_("Failed to get token: "+u),o||(this.repoInfo_.nodeAdmin&&Tn(u),l())}}}interrupt(e){on("Interrupting connection for reason: "+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(e){on("Resuming connection for reason: "+e),delete this.interruptReasons_[e],Yh(this.interruptReasons_)&&(this.reconnectDelay_=Wa,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(e){let t=e-new Date().getTime();this.onServerInfoUpdate_({serverTimeOffset:t})}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){let t=this.outstandingPuts_[e];t&&"h"in t.request&&t.queued&&(t.onComplete&&t.onComplete("disconnect"),delete this.outstandingPuts_[e],this.outstandingPutCount_--)}this.outstandingPutCount_===0&&(this.outstandingPuts_=[])}onListenRevoked_(e,t){let i;t?i=t.map(r=>Mm(r)).join("$"):i="default";let s=this.removeListen_(e,i);s&&s.onComplete&&s.onComplete("permission_denied")}removeListen_(e,t){let i=new ft(e).toString(),s;if(this.listens.has(i)){let r=this.listens.get(i);s=r.get(t),r.delete(t),r.size===0&&this.listens.delete(i)}else s=void 0;return s}onAuthRevoked_(e,t){on("Auth token revoked: "+e+"/"+t),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),(e==="invalid_token"||e==="permission_denied")&&(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=Ty&&(this.reconnectDelay_=Ey,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(e,t){on("App check token revoked: "+e+"/"+t),this.appCheckToken_=null,this.forceTokenRefresh_=!0,(e==="invalid_token"||e==="permission_denied")&&(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=Ty&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):"msg"in e&&console.log("FIREBASE: "+e.msg.replace(`
`,`
FIREBASE: `))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(let e of this.listens.values())for(let t of e.values())this.sendListen_(t);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){let e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete)}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e)}sendConnectStats_(){let e={},t="js";Ti()&&(this.repoInfo_.nodeAdmin?t="admin_node":t="node"),e["sdk."+t+"."+Sm.replace(/\./g,"-")]=1,ip()?e["framework.cordova"]=1:U0()&&(e["framework.reactnative"]=1),this.reportStats(e)}shouldReconnect_(){let e=su.getInstance().currentlyOnline();return Yh(this.interruptReasons_)&&e}};nr.nextPersistentConnectionId_=0;nr.nextConnectionId_=0;var nt=class n{constructor(e,t){this.name=e,this.node=t}static Wrap(e,t){return new n(e,t)}};var So=class{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,t){let i=new nt(bo,e),s=new nt(bo,t);return this.compare(i,s)!==0}minPost(){return nt.MIN}};var Kh,ru=class extends So{static get __EMPTY_NODE(){return Kh}static set __EMPTY_NODE(e){Kh=e}compare(e,t){return sr(e.name,t.name)}isDefinedOn(e){throw $s("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(e,t){return!1}minPost(){return nt.MIN}maxPost(){return new nt(tr,Kh)}makePost(e,t){return ce(typeof e=="string","KeyIndex indexValue must always be a string."),new nt(e,Kh)}toString(){return".key"}},xo=new ru;var yo=class{constructor(e,t,i,s,r=null){this.isReverse_=s,this.resultGenerator_=r,this.nodeStack_=[];let o=1;for(;!e.isEmpty();)if(e=e,o=t?i(e.key,t):1,s&&(o*=-1),o<0)this.isReverse_?e=e.left:e=e.right;else if(o===0){this.nodeStack_.push(e);break}else this.nodeStack_.push(e),this.isReverse_?e=e.right:e=e.left}getNext(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_.pop(),t;if(this.resultGenerator_?t=this.resultGenerator_(e.key,e.value):t={key:e.key,value:e.value},this.isReverse_)for(e=e.left;!e.isEmpty();)this.nodeStack_.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack_.push(e),e=e.left;return t}hasNext(){return this.nodeStack_.length>0}peek(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}},yn=class n{constructor(e,t,i,s,r){this.key=e,this.value=t,this.color=i??n.RED,this.left=s??$n.EMPTY_NODE,this.right=r??$n.EMPTY_NODE}copy(e,t,i,s,r){return new n(e??this.key,t??this.value,i??this.color,s??this.left,r??this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,i){let s=this,r=i(e,s.key);return r<0?s=s.copy(null,null,null,s.left.insert(e,t,i),null):r===0?s=s.copy(null,t,null,null,null):s=s.copy(null,null,null,null,s.right.insert(e,t,i)),s.fixUp_()}removeMin_(){if(this.left.isEmpty())return $n.EMPTY_NODE;let e=this;return!e.left.isRed_()&&!e.left.left.isRed_()&&(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,t){let i,s;if(i=this,t(e,i.key)<0)!i.left.isEmpty()&&!i.left.isRed_()&&!i.left.left.isRed_()&&(i=i.moveRedLeft_()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed_()&&(i=i.rotateRight_()),!i.right.isEmpty()&&!i.right.isRed_()&&!i.right.left.isRed_()&&(i=i.moveRedRight_()),t(e,i.key)===0){if(i.right.isEmpty())return $n.EMPTY_NODE;s=i.right.min_(),i=i.copy(s.key,s.value,null,null,i.right.removeMin_())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth_(){let e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");let e=this.left.check_();if(e!==this.right.check_())throw new Error("Black depths differ");return e+(this.isRed_()?0:1)}};yn.RED=!0;yn.BLACK=!1;var zp=class{copy(e,t,i,s,r){return this}insert(e,t,i){return new yn(e,t,null)}remove(e,t){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}},$n=class n{constructor(e,t=n.EMPTY_NODE){this.comparator_=e,this.root_=t}insert(e,t){return new n(this.comparator_,this.root_.insert(e,t,this.comparator_).copy(null,null,yn.BLACK,null,null))}remove(e){return new n(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,yn.BLACK,null,null))}get(e){let t,i=this.root_;for(;!i.isEmpty();){if(t=this.comparator_(e,i.key),t===0)return i.value;t<0?i=i.left:t>0&&(i=i.right)}return null}getPredecessorKey(e){let t,i=this.root_,s=null;for(;!i.isEmpty();)if(t=this.comparator_(e,i.key),t===0){if(i.left.isEmpty())return s?s.key:null;for(i=i.left;!i.right.isEmpty();)i=i.right;return i.key}else t<0?i=i.left:t>0&&(s=i,i=i.right);throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new yo(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,t){return new yo(this.root_,e,this.comparator_,!1,t)}getReverseIteratorFrom(e,t){return new yo(this.root_,e,this.comparator_,!0,t)}getReverseIterator(e){return new yo(this.root_,null,this.comparator_,!0,e)}};$n.EMPTY_NODE=new zp;function RA(n,e){return sr(n.name,e.name)}function Am(n,e){return sr(n,e)}var Vp;function IA(n){Vp=n}var mv=function(n){return typeof n=="number"?"number:"+Ky(n):"string:"+n},gv=function(n){if(n.isLeafNode()){let e=n.val();ce(typeof e=="string"||typeof e=="number"||typeof e=="object"&&qn(e,".sv"),"Priority must be a string or number.")}else ce(n===Vp||n.isEmpty(),"priority of unexpected type.");ce(n===Vp||n.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};var Ay,Ki=class n{static set __childrenNodeConstructor(e){Ay=e}static get __childrenNodeConstructor(){return Ay}constructor(e,t=n.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=t,this.lazyHash_=null,ce(this.value_!==void 0&&this.value_!==null,"LeafNode shouldn't be created with null/undefined value."),gv(this.priorityNode_)}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(e){return new n(this.value_,e)}getImmediateChild(e){return e===".priority"?this.priorityNode_:n.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return tt(e)?this:et(e)===".priority"?this.priorityNode_:n.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(e,t){return null}updateImmediateChild(e,t){return e===".priority"?this.updatePriority(t):t.isEmpty()&&e!==".priority"?this:n.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,t).updatePriority(this.priorityNode_)}updateChild(e,t){let i=et(e);return i===null?t:t.isEmpty()&&i!==".priority"?this:(ce(i!==".priority"||bs(e)===1,".priority must be the last token in a path"),this.updateImmediateChild(i,n.__childrenNodeConstructor.EMPTY_NODE.updateChild(At(e),t)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(e,t){return!1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(this.lazyHash_===null){let e="";this.priorityNode_.isEmpty()||(e+="priority:"+mv(this.priorityNode_.val())+":");let t=typeof this.value_;e+=t+":",t==="number"?e+=Ky(this.value_):e+=this.value_,this.lazyHash_=Jy(e)}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===n.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof n.__childrenNodeConstructor?-1:(ce(e.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(e))}compareToLeafNode_(e){let t=typeof e.value_,i=typeof this.value_,s=n.VALUE_TYPE_ORDER.indexOf(t),r=n.VALUE_TYPE_ORDER.indexOf(i);return ce(s>=0,"Unknown leaf type: "+t),ce(r>=0,"Unknown leaf type: "+i),s===r?i==="object"?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:r-s}withIndex(){return this}isIndexed(){return!0}equals(e){if(e===this)return!0;if(e.isLeafNode()){let t=e;return this.value_===t.value_&&this.priorityNode_.equals(t.priorityNode_)}else return!1}};Ki.VALUE_TYPE_ORDER=["object","boolean","number","string"];var _v,yv;function PA(n){_v=n}function DA(n){yv=n}var Hp=class extends So{compare(e,t){let i=e.node.getPriority(),s=t.node.getPriority(),r=i.compareTo(s);return r===0?sr(e.name,t.name):r}isDefinedOn(e){return!e.getPriority().isEmpty()}indexedValueChanged(e,t){return!e.getPriority().equals(t.getPriority())}minPost(){return nt.MIN}maxPost(){return new nt(tr,new Ki("[PRIORITY-POST]",yv))}makePost(e,t){let i=_v(e);return new nt(t,new Ki("[PRIORITY-POST]",i))}toString(){return".priority"}},Ot=new Hp;var NA=Math.log(2),Gp=class{constructor(e){let t=r=>parseInt(Math.log(r)/NA,10),i=r=>parseInt(Array(r+1).join("1"),2);this.count=t(e+1),this.current_=this.count-1;let s=i(this.count);this.bits_=e+1&s}nextBitIsOne(){let e=!(this.bits_&1<<this.current_);return this.current_--,e}},ou=function(n,e,t,i){n.sort(e);let s=function(l,c){let h=c-l,u,d;if(h===0)return null;if(h===1)return u=n[l],d=t?t(u):u,new yn(d,u.node,yn.BLACK,null,null);{let f=parseInt(h/2,10)+l,m=s(l,f),_=s(f+1,c);return u=n[f],d=t?t(u):u,new yn(d,u.node,yn.BLACK,m,_)}},r=function(l){let c=null,h=null,u=n.length,d=function(m,_){let g=u-m,p=u;u-=m;let b=s(g+1,p),x=n[g],y=t?t(x):x;f(new yn(y,x.node,_,null,b))},f=function(m){c?(c.left=m,c=m):(h=m,c=m)};for(let m=0;m<l.count;++m){let _=l.nextBitIsOne(),g=Math.pow(2,l.count-(m+1));_?d(g,yn.BLACK):(d(g,yn.BLACK),d(g,yn.RED))}return h},o=new Gp(n.length),a=r(o);return new $n(i||e,a)};var Sp,_o={},Mo=class n{static get Default(){return ce(_o&&Ot,"ChildrenNode.ts has not been loaded"),Sp=Sp||new n({".priority":_o},{".priority":Ot}),Sp}constructor(e,t){this.indexes_=e,this.indexSet_=t}get(e){let t=ms(this.indexes_,e);if(!t)throw new Error("No index defined for "+e);return t instanceof $n?t:null}hasIndex(e){return qn(this.indexSet_,e.toString())}addIndex(e,t){ce(e!==xo,"KeyIndex always exists and isn't meant to be added to the IndexMap.");let i=[],s=!1,r=t.getIterator(nt.Wrap),o=r.getNext();for(;o;)s=s||e.isDefinedOn(o.node),i.push(o),o=r.getNext();let a;s?a=ou(i,e.getCompare()):a=_o;let l=e.toString(),c={...this.indexSet_};c[l]=e;let h={...this.indexes_};return h[l]=a,new n(h,c)}addToIndexes(e,t){let i=ka(this.indexes_,(s,r)=>{let o=ms(this.indexSet_,r);if(ce(o,"Missing index implementation for "+r),s===_o)if(o.isDefinedOn(e.node)){let a=[],l=t.getIterator(nt.Wrap),c=l.getNext();for(;c;)c.name!==e.name&&a.push(c),c=l.getNext();return a.push(e),ou(a,o.getCompare())}else return _o;else{let a=t.get(e.name),l=s;return a&&(l=l.remove(new nt(e.name,a))),l.insert(e,e.node)}});return new n(i,this.indexSet_)}removeFromIndexes(e,t){let i=ka(this.indexes_,s=>{if(s===_o)return s;{let r=t.get(e.name);return r?s.remove(new nt(e.name,r)):s}});return new n(i,this.indexSet_)}};var Xa,Ge=class n{static get EMPTY_NODE(){return Xa||(Xa=new n(new $n(Am),null,Mo.Default))}constructor(e,t,i){this.children_=e,this.priorityNode_=t,this.indexMap_=i,this.lazyHash_=null,this.priorityNode_&&gv(this.priorityNode_),this.children_.isEmpty()&&ce(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority")}isLeafNode(){return!1}getPriority(){return this.priorityNode_||Xa}updatePriority(e){return this.children_.isEmpty()?this:new n(this.children_,e,this.indexMap_)}getImmediateChild(e){if(e===".priority")return this.getPriority();{let t=this.children_.get(e);return t===null?Xa:t}}getChild(e){let t=et(e);return t===null?this:this.getImmediateChild(t).getChild(At(e))}hasChild(e){return this.children_.get(e)!==null}updateImmediateChild(e,t){if(ce(t,"We should always be passing snapshot nodes"),e===".priority")return this.updatePriority(t);{let i=new nt(e,t),s,r;t.isEmpty()?(s=this.children_.remove(e),r=this.indexMap_.removeFromIndexes(i,this.children_)):(s=this.children_.insert(e,t),r=this.indexMap_.addToIndexes(i,this.children_));let o=s.isEmpty()?Xa:this.priorityNode_;return new n(s,o,r)}}updateChild(e,t){let i=et(e);if(i===null)return t;{ce(et(e)!==".priority"||bs(e)===1,".priority must be the last token in a path");let s=this.getImmediateChild(i).updateChild(At(e),t);return this.updateImmediateChild(i,s)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;let t={},i=0,s=0,r=!0;if(this.forEachChild(Ot,(o,a)=>{t[o]=a.val(e),i++,r&&n.INTEGER_REGEXP_.test(o)?s=Math.max(s,Number(o)):r=!1}),!e&&r&&s<2*i){let o=[];for(let a in t)o[a]=t[a];return o}else return e&&!this.getPriority().isEmpty()&&(t[".priority"]=this.getPriority().val()),t}hash(){if(this.lazyHash_===null){let e="";this.getPriority().isEmpty()||(e+="priority:"+mv(this.getPriority().val())+":"),this.forEachChild(Ot,(t,i)=>{let s=i.hash();s!==""&&(e+=":"+t+":"+s)}),this.lazyHash_=e===""?"":Jy(e)}return this.lazyHash_}getPredecessorChildName(e,t,i){let s=this.resolveIndex_(i);if(s){let r=s.getPredecessorKey(new nt(e,t));return r?r.name:null}else return this.children_.getPredecessorKey(e)}getFirstChildName(e){let t=this.resolveIndex_(e);if(t){let i=t.minKey();return i&&i.name}else return this.children_.minKey()}getFirstChild(e){let t=this.getFirstChildName(e);return t?new nt(t,this.children_.get(t)):null}getLastChildName(e){let t=this.resolveIndex_(e);if(t){let i=t.maxKey();return i&&i.name}else return this.children_.maxKey()}getLastChild(e){let t=this.getLastChildName(e);return t?new nt(t,this.children_.get(t)):null}forEachChild(e,t){let i=this.resolveIndex_(e);return i?i.inorderTraversal(s=>t(s.name,s.node)):this.children_.inorderTraversal(t)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,t){let i=this.resolveIndex_(t);if(i)return i.getIteratorFrom(e,s=>s);{let s=this.children_.getIteratorFrom(e.name,nt.Wrap),r=s.peek();for(;r!=null&&t.compare(r,e)<0;)s.getNext(),r=s.peek();return s}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,t){let i=this.resolveIndex_(t);if(i)return i.getReverseIteratorFrom(e,s=>s);{let s=this.children_.getReverseIteratorFrom(e.name,nt.Wrap),r=s.peek();for(;r!=null&&t.compare(r,e)>0;)s.getNext(),r=s.peek();return s}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===ol?-1:0}withIndex(e){if(e===xo||this.indexMap_.hasIndex(e))return this;{let t=this.indexMap_.addIndex(e,this.children_);return new n(this.children_,this.priorityNode_,t)}}isIndexed(e){return e===xo||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return!0;if(e.isLeafNode())return!1;{let t=e;if(this.getPriority().equals(t.getPriority()))if(this.children_.count()===t.children_.count()){let i=this.getIterator(Ot),s=t.getIterator(Ot),r=i.getNext(),o=s.getNext();for(;r&&o;){if(r.name!==o.name||!r.node.equals(o.node))return!1;r=i.getNext(),o=s.getNext()}return r===null&&o===null}else return!1;else return!1}}resolveIndex_(e){return e===xo?null:this.indexMap_.get(e.toString())}};Ge.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;var Wp=class extends Ge{constructor(){super(new $n(Am),Ge.EMPTY_NODE,Mo.Default)}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return Ge.EMPTY_NODE}isEmpty(){return!1}},ol=new Wp;Object.defineProperties(nt,{MIN:{value:new nt(bo,Ge.EMPTY_NODE)},MAX:{value:new nt(tr,ol)}});ru.__EMPTY_NODE=Ge.EMPTY_NODE;Ki.__childrenNodeConstructor=Ge;IA(ol);DA(ol);var LA=!0;function Vt(n,e=null){if(n===null)return Ge.EMPTY_NODE;if(typeof n=="object"&&".priority"in n&&(e=n[".priority"]),ce(e===null||typeof e=="string"||typeof e=="number"||typeof e=="object"&&".sv"in e,"Invalid priority type found: "+typeof e),typeof n=="object"&&".value"in n&&n[".value"]!==null&&(n=n[".value"]),typeof n!="object"||".sv"in n){let t=n;return new Ki(t,Vt(e))}if(!(n instanceof Array)&&LA){let t=[],i=!1;if(un(n,(o,a)=>{if(o.substring(0,1)!=="."){let l=Vt(a);l.isEmpty()||(i=i||!l.getPriority().isEmpty(),t.push(new nt(o,l)))}}),t.length===0)return Ge.EMPTY_NODE;let r=ou(t,RA,o=>o.name,Am);if(i){let o=ou(t,Ot.getCompare());return new Ge(r,Vt(e),new Mo({".priority":o},{".priority":Ot}))}else return new Ge(r,Vt(e),Mo.Default)}else{let t=Ge.EMPTY_NODE;return un(n,(i,s)=>{if(qn(n,i)&&i.substring(0,1)!=="."){let r=Vt(s);(r.isLeafNode()||!r.isEmpty())&&(t=t.updateImmediateChild(i,r))}}),t.updatePriority(Vt(e))}}PA(Vt);var Xp=class extends So{constructor(e){super(),this.indexPath_=e,ce(!tt(e)&&et(e)!==".priority","Can't create PathIndex with empty path or .priority key")}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return!e.getChild(this.indexPath_).isEmpty()}compare(e,t){let i=this.extractChild(e.node),s=this.extractChild(t.node),r=i.compareTo(s);return r===0?sr(e.name,t.name):r}makePost(e,t){let i=Vt(e),s=Ge.EMPTY_NODE.updateChild(this.indexPath_,i);return new nt(t,s)}maxPost(){let e=Ge.EMPTY_NODE.updateChild(this.indexPath_,ol);return new nt(tr,e)}toString(){return Ka(this.indexPath_,0).join("/")}};var qp=class extends So{compare(e,t){let i=e.node.compareTo(t.node);return i===0?sr(e.name,t.name):i}isDefinedOn(e){return!0}indexedValueChanged(e,t){return!e.equals(t)}minPost(){return nt.MIN}maxPost(){return nt.MAX}makePost(e,t){let i=Vt(e);return new nt(t,i)}toString(){return".value"}},OA=new qp;function vv(n){return{type:"value",snapshotNode:n}}function wo(n,e){return{type:"child_added",snapshotNode:e,childName:n}}function ja(n,e){return{type:"child_removed",snapshotNode:e,childName:n}}function Qa(n,e,t){return{type:"child_changed",snapshotNode:e,childName:n,oldSnap:t}}function FA(n,e){return{type:"child_moved",snapshotNode:e,childName:n}}var el=class{constructor(e){this.index_=e}updateChild(e,t,i,s,r,o){ce(e.isIndexed(this.index_),"A node must be indexed if only a child is updated");let a=e.getImmediateChild(t);return a.getChild(s).equals(i.getChild(s))&&a.isEmpty()===i.isEmpty()||(o!=null&&(i.isEmpty()?e.hasChild(t)?o.trackChildChange(ja(t,a)):ce(e.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):a.isEmpty()?o.trackChildChange(wo(t,i)):o.trackChildChange(Qa(t,i,a))),e.isLeafNode()&&i.isEmpty())?e:e.updateImmediateChild(t,i).withIndex(this.index_)}updateFullNode(e,t,i){return i!=null&&(e.isLeafNode()||e.forEachChild(Ot,(s,r)=>{t.hasChild(s)||i.trackChildChange(ja(s,r))}),t.isLeafNode()||t.forEachChild(Ot,(s,r)=>{if(e.hasChild(s)){let o=e.getImmediateChild(s);o.equals(r)||i.trackChildChange(Qa(s,r,o))}else i.trackChildChange(wo(s,r))})),t.withIndex(this.index_)}updatePriority(e,t){return e.isEmpty()?Ge.EMPTY_NODE:e.updatePriority(t)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}};var au=class n{constructor(e){this.indexedFilter_=new el(e.getIndex()),this.index_=e.getIndex(),this.startPost_=n.getStartPost_(e),this.endPost_=n.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){let t=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,i=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return t&&i}updateChild(e,t,i,s,r,o){return this.matches(new nt(t,i))||(i=Ge.EMPTY_NODE),this.indexedFilter_.updateChild(e,t,i,s,r,o)}updateFullNode(e,t,i){t.isLeafNode()&&(t=Ge.EMPTY_NODE);let s=t.withIndex(this.index_);s=s.updatePriority(Ge.EMPTY_NODE);let r=this;return t.forEachChild(Ot,(o,a)=>{r.matches(new nt(o,a))||(s=s.updateImmediateChild(o,Ge.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(e,s,i)}updatePriority(e,t){return e}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){let t=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),t)}else return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){let t=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),t)}else return e.getIndex().maxPost()}};var Yp=class{constructor(e){this.withinDirectionalStart=t=>this.reverse_?this.withinEndPost(t):this.withinStartPost(t),this.withinDirectionalEnd=t=>this.reverse_?this.withinStartPost(t):this.withinEndPost(t),this.withinStartPost=t=>{let i=this.index_.compare(this.rangedFilter_.getStartPost(),t);return this.startIsInclusive_?i<=0:i<0},this.withinEndPost=t=>{let i=this.index_.compare(t,this.rangedFilter_.getEndPost());return this.endIsInclusive_?i<=0:i<0},this.rangedFilter_=new au(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}updateChild(e,t,i,s,r,o){return this.rangedFilter_.matches(new nt(t,i))||(i=Ge.EMPTY_NODE),e.getImmediateChild(t).equals(i)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,t,i,s,r,o):this.fullLimitUpdateChild_(e,t,i,r,o)}updateFullNode(e,t,i){let s;if(t.isLeafNode()||t.isEmpty())s=Ge.EMPTY_NODE.withIndex(this.index_);else if(this.limit_*2<t.numChildren()&&t.isIndexed(this.index_)){s=Ge.EMPTY_NODE.withIndex(this.index_);let r;this.reverse_?r=t.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):r=t.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let o=0;for(;r.hasNext()&&o<this.limit_;){let a=r.getNext();if(this.withinDirectionalStart(a))if(this.withinDirectionalEnd(a))s=s.updateImmediateChild(a.name,a.node),o++;else break;else continue}}else{s=t.withIndex(this.index_),s=s.updatePriority(Ge.EMPTY_NODE);let r;this.reverse_?r=s.getReverseIterator(this.index_):r=s.getIterator(this.index_);let o=0;for(;r.hasNext();){let a=r.getNext();o<this.limit_&&this.withinDirectionalStart(a)&&this.withinDirectionalEnd(a)?o++:s=s.updateImmediateChild(a.name,Ge.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,s,i)}updatePriority(e,t){return e}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,t,i,s,r){let o;if(this.reverse_){let u=this.index_.getCompare();o=(d,f)=>u(f,d)}else o=this.index_.getCompare();let a=e;ce(a.numChildren()===this.limit_,"");let l=new nt(t,i),c=this.reverse_?a.getFirstChild(this.index_):a.getLastChild(this.index_),h=this.rangedFilter_.matches(l);if(a.hasChild(t)){let u=a.getImmediateChild(t),d=s.getChildAfterChild(this.index_,c,this.reverse_);for(;d!=null&&(d.name===t||a.hasChild(d.name));)d=s.getChildAfterChild(this.index_,d,this.reverse_);let f=d==null?1:o(d,l);if(h&&!i.isEmpty()&&f>=0)return r?.trackChildChange(Qa(t,i,u)),a.updateImmediateChild(t,i);{r?.trackChildChange(ja(t,u));let _=a.updateImmediateChild(t,Ge.EMPTY_NODE);return d!=null&&this.rangedFilter_.matches(d)?(r?.trackChildChange(wo(d.name,d.node)),_.updateImmediateChild(d.name,d.node)):_}}else return i.isEmpty()?e:h&&o(c,l)>=0?(r!=null&&(r.trackChildChange(ja(c.name,c.node)),r.trackChildChange(wo(t,i))),a.updateImmediateChild(t,i).updateImmediateChild(c.name,Ge.EMPTY_NODE)):e}};var $p=class n{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=Ot}hasStart(){return this.startSet_}isViewFromLeft(){return this.viewFrom_===""?this.startSet_:this.viewFrom_==="l"}getIndexStartValue(){return ce(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return ce(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:bo}hasEnd(){return this.endSet_}getIndexEndValue(){return ce(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return ce(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:tr}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&this.viewFrom_!==""}getLimit(){return ce(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===Ot}copy(){let e=new n;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}};function UA(n){return n.loadsAllData()?new el(n.getIndex()):n.hasLimit()?new Yp(n):new au(n)}function Cy(n){let e={};if(n.isDefault())return e;let t;if(n.index_===Ot?t="$priority":n.index_===OA?t="$value":n.index_===xo?t="$key":(ce(n.index_ instanceof Xp,"Unrecognized index type!"),t=n.index_.toString()),e.orderBy=Xt(t),n.startSet_){let i=n.startAfterSet_?"startAfter":"startAt";e[i]=Xt(n.indexStartValue_),n.startNameSet_&&(e[i]+=","+Xt(n.indexStartName_))}if(n.endSet_){let i=n.endBeforeSet_?"endBefore":"endAt";e[i]=Xt(n.indexEndValue_),n.endNameSet_&&(e[i]+=","+Xt(n.indexEndName_))}return n.limitSet_&&(n.isViewFromLeft()?e.limitToFirst=n.limit_:e.limitToLast=n.limit_),e}function Ry(n){let e={};if(n.startSet_&&(e.sp=n.indexStartValue_,n.startNameSet_&&(e.sn=n.indexStartName_),e.sin=!n.startAfterSet_),n.endSet_&&(e.ep=n.indexEndValue_,n.endNameSet_&&(e.en=n.indexEndName_),e.ein=!n.endBeforeSet_),n.limitSet_){e.l=n.limit_;let t=n.viewFrom_;t===""&&(n.isViewFromLeft()?t="l":t="r"),e.vf=t}return n.index_!==Ot&&(e.i=n.index_.toString()),e}var Jp=class n extends nu{reportStats(e){throw new Error("Method not implemented.")}static getListenId_(e,t){return t!==void 0?"tag$"+t:(ce(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}constructor(e,t,i,s){super(),this.repoInfo_=e,this.onDataUpdate_=t,this.authTokenProvider_=i,this.appCheckTokenProvider_=s,this.log_=rl("p:rest:"),this.listens_={}}listen(e,t,i,s){let r=e._path.toString();this.log_("Listen called for "+r+" "+e._queryIdentifier);let o=n.getListenId_(e,i),a={};this.listens_[o]=a;let l=Cy(e._queryParams);this.restRequest_(r+".json",l,(c,h)=>{let u=h;if(c===404&&(u=null,c=null),c===null&&this.onDataUpdate_(r,u,!1,i),ms(this.listens_,o)===a){let d;c?c===401?d="permission_denied":d="rest_error:"+c:d="ok",s(d,null)}})}unlisten(e,t){let i=n.getListenId_(e,t);delete this.listens_[i]}get(e){let t=Cy(e._queryParams),i=e._path.toString(),s=new En;return this.restRequest_(i+".json",t,(r,o)=>{let a=o;r===404&&(a=null,r=null),r===null?(this.onDataUpdate_(i,a,!1,null),s.resolve(a)):s.reject(new Error(a))}),s.promise}refreshAuthToken(e){}restRequest_(e,t={},i){return t.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([s,r])=>{s&&s.accessToken&&(t.auth=s.accessToken),r&&r.token&&(t.ac=r.token);let o=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+G0(t);this.log_("Sending REST request for "+o);let a=new XMLHttpRequest;a.onreadystatechange=()=>{if(i&&a.readyState===4){this.log_("REST Response for "+o+" received. status:",a.status,"response:",a.responseText);let l=null;if(a.status>=200&&a.status<300){try{l=po(a.responseText)}catch{Tn("Failed to parse JSON response for "+o+": "+a.responseText)}i(null,l)}else a.status!==401&&a.status!==404&&Tn("Got unsuccessful REST response for "+o+" Status: "+a.status),i(a.status);i=null}},a.open("GET",o,!0),a.send()})}};var Zp=class{constructor(){this.rootNode_=Ge.EMPTY_NODE}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,t){this.rootNode_=this.rootNode_.updateChild(e,t)}};function lu(){return{value:null,children:new Map}}function Po(n,e,t){if(tt(e))n.value=t,n.children.clear();else if(n.value!==null)n.value=n.value.updateChild(e,t);else{let i=et(e);n.children.has(i)||n.children.set(i,lu());let s=n.children.get(i);e=At(e),Po(s,e,t)}}function Kp(n,e){if(tt(e))return n.value=null,n.children.clear(),!0;if(n.value!==null){if(n.value.isLeafNode())return!1;{let t=n.value;return n.value=null,t.forEachChild(Ot,(i,s)=>{Po(n,new ft(i),s)}),Kp(n,e)}}else if(n.children.size>0){let t=et(e);return e=At(e),n.children.has(t)&&Kp(n.children.get(t),e)&&n.children.delete(t),n.children.size===0}else return!0}function jp(n,e,t){n.value!==null?t(e,n.value):kA(n,(i,s)=>{let r=new ft(e.toString()+"/"+i);jp(s,r,t)})}function kA(n,e){n.children.forEach((t,i)=>{e(i,t)})}var Qp=class{constructor(e){this.collection_=e,this.last_=null}get(){let e=this.collection_.get(),t={...e};return this.last_&&un(this.last_,(i,s)=>{t[i]=t[i]-s}),this.last_=e,t}};var Iy=10*1e3,BA=30*1e3,zA=300*1e3,em=class{constructor(e,t){this.server_=t,this.statsToReport_={},this.statsListener_=new Qp(e);let i=Iy+(BA-Iy)*Math.random();Ya(this.reportStats_.bind(this),Math.floor(i))}reportStats_(){let e=this.statsListener_.get(),t={},i=!1;un(e,(s,r)=>{r>0&&qn(this.statsToReport_,s)&&(t[s]=r,i=!0)}),i&&this.server_.reportStats(t),Ya(this.reportStats_.bind(this),Math.floor(Math.random()*2*zA))}};var ai;(function(n){n[n.OVERWRITE=0]="OVERWRITE",n[n.MERGE=1]="MERGE",n[n.ACK_USER_WRITE=2]="ACK_USER_WRITE",n[n.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"})(ai||(ai={}));function xv(){return{fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}function Cm(){return{fromUser:!1,fromServer:!0,queryId:null,tagged:!1}}function Rm(n){return{fromUser:!1,fromServer:!0,queryId:n,tagged:!0}}var tm=class n{constructor(e,t,i){this.path=e,this.affectedTree=t,this.revert=i,this.type=ai.ACK_USER_WRITE,this.source=xv()}operationForChild(e){if(tt(this.path)){if(this.affectedTree.value!=null)return ce(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{let t=this.affectedTree.subtree(new ft(e));return new n(dt(),t,this.revert)}}else return ce(et(this.path)===e,"operationForChild called for unrelated child."),new n(At(this.path),this.affectedTree,this.revert)}};var cu=class n{constructor(e,t){this.source=e,this.path=t,this.type=ai.LISTEN_COMPLETE}operationForChild(e){return tt(this.path)?new n(this.source,dt()):new n(this.source,At(this.path))}};var Eo=class n{constructor(e,t,i){this.source=e,this.path=t,this.snap=i,this.type=ai.OVERWRITE}operationForChild(e){return tt(this.path)?new n(this.source,dt(),this.snap.getImmediateChild(e)):new n(this.source,At(this.path),this.snap)}};var hu=class n{constructor(e,t,i){this.source=e,this.path=t,this.children=i,this.type=ai.MERGE}operationForChild(e){if(tt(this.path)){let t=this.children.subtree(new ft(e));return t.isEmpty()?null:t.value?new Eo(this.source,dt(),t.value):new n(this.source,dt(),t)}else return ce(et(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new n(this.source,At(this.path),this.children)}toString(){return"Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}};var Ri=class{constructor(e,t,i){this.node_=e,this.fullyInitialized_=t,this.filtered_=i}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(tt(e))return this.isFullyInitialized()&&!this.filtered_;let t=et(e);return this.isCompleteForChild(t)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}};var nm=class{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex()}};function VA(n,e,t,i){let s=[],r=[];return e.forEach(o=>{o.type==="child_changed"&&n.index_.indexedValueChanged(o.oldSnap,o.snapshotNode)&&r.push(FA(o.childName,o.snapshotNode))}),qa(n,s,"child_removed",e,i,t),qa(n,s,"child_added",e,i,t),qa(n,s,"child_moved",r,i,t),qa(n,s,"child_changed",e,i,t),qa(n,s,"value",e,i,t),s}function qa(n,e,t,i,s,r){let o=i.filter(a=>a.type===t);o.sort((a,l)=>GA(n,a,l)),o.forEach(a=>{let l=HA(n,a,r);s.forEach(c=>{c.respondsTo(a.type)&&e.push(c.createEvent(l,n.query_))})})}function HA(n,e,t){return e.type==="value"||e.type==="child_removed"||(e.prevName=t.getPredecessorChildName(e.childName,e.snapshotNode,n.index_)),e}function GA(n,e,t){if(e.childName==null||t.childName==null)throw $s("Should only compare child_ events.");let i=new nt(e.childName,e.snapshotNode),s=new nt(t.childName,t.snapshotNode);return n.index_.compare(i,s)}function Tu(n,e){return{eventCache:n,serverCache:e}}function $a(n,e,t,i){return Tu(new Ri(e,t,i),n.serverCache)}function bv(n,e,t,i){return Tu(n.eventCache,new Ri(e,t,i))}function uu(n){return n.eventCache.isFullyInitialized()?n.eventCache.getNode():null}function ir(n){return n.serverCache.isFullyInitialized()?n.serverCache.getNode():null}var Mp,WA=()=>(Mp||(Mp=new $n(qT)),Mp),An=class n{static fromObject(e){let t=new n(null);return un(e,(i,s)=>{t=t.set(new ft(i),s)}),t}constructor(e,t=WA()){this.value=e,this.children=t}isEmpty(){return this.value===null&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,t){if(this.value!=null&&t(this.value))return{path:dt(),value:this.value};if(tt(e))return null;{let i=et(e),s=this.children.get(i);if(s!==null){let r=s.findRootMostMatchingPathAndValue(At(e),t);return r!=null?{path:Ht(new ft(i),r.path),value:r.value}:null}else return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,()=>!0)}subtree(e){if(tt(e))return this;{let t=et(e),i=this.children.get(t);return i!==null?i.subtree(At(e)):new n(null)}}set(e,t){if(tt(e))return new n(t,this.children);{let i=et(e),r=(this.children.get(i)||new n(null)).set(At(e),t),o=this.children.insert(i,r);return new n(this.value,o)}}remove(e){if(tt(e))return this.children.isEmpty()?new n(null):new n(null,this.children);{let t=et(e),i=this.children.get(t);if(i){let s=i.remove(At(e)),r;return s.isEmpty()?r=this.children.remove(t):r=this.children.insert(t,s),this.value===null&&r.isEmpty()?new n(null):new n(this.value,r)}else return this}}get(e){if(tt(e))return this.value;{let t=et(e),i=this.children.get(t);return i?i.get(At(e)):null}}setTree(e,t){if(tt(e))return t;{let i=et(e),r=(this.children.get(i)||new n(null)).setTree(At(e),t),o;return r.isEmpty()?o=this.children.remove(i):o=this.children.insert(i,r),new n(this.value,o)}}fold(e){return this.fold_(dt(),e)}fold_(e,t){let i={};return this.children.inorderTraversal((s,r)=>{i[s]=r.fold_(Ht(e,s),t)}),t(e,this.value,i)}findOnPath(e,t){return this.findOnPath_(e,dt(),t)}findOnPath_(e,t,i){let s=this.value?i(t,this.value):!1;if(s)return s;if(tt(e))return null;{let r=et(e),o=this.children.get(r);return o?o.findOnPath_(At(e),Ht(t,r),i):null}}foreachOnPath(e,t){return this.foreachOnPath_(e,dt(),t)}foreachOnPath_(e,t,i){if(tt(e))return this;{this.value&&i(t,this.value);let s=et(e),r=this.children.get(s);return r?r.foreachOnPath_(At(e),Ht(t,s),i):new n(null)}}foreach(e){this.foreach_(dt(),e)}foreach_(e,t){this.children.inorderTraversal((i,s)=>{s.foreach_(Ht(e,i),t)}),this.value&&t(e,this.value)}foreachChild(e){this.children.inorderTraversal((t,i)=>{i.value&&e(t,i.value)})}};var li=class n{constructor(e){this.writeTree_=e}static empty(){return new n(new An(null))}};function Ja(n,e,t){if(tt(e))return new li(new An(t));{let i=n.writeTree_.findRootMostValueAndPath(e);if(i!=null){let s=i.path,r=i.value,o=vn(s,e);return r=r.updateChild(o,t),new li(n.writeTree_.set(s,r))}else{let s=new An(t),r=n.writeTree_.setTree(e,s);return new li(r)}}}function Py(n,e,t){let i=n;return un(t,(s,r)=>{i=Ja(i,Ht(e,s),r)}),i}function Dy(n,e){if(tt(e))return li.empty();{let t=n.writeTree_.setTree(e,new An(null));return new li(t)}}function im(n,e){return rr(n,e)!=null}function rr(n,e){let t=n.writeTree_.findRootMostValueAndPath(e);return t!=null?n.writeTree_.get(t.path).getChild(vn(t.path,e)):null}function Ny(n){let e=[],t=n.writeTree_.value;return t!=null?t.isLeafNode()||t.forEachChild(Ot,(i,s)=>{e.push(new nt(i,s))}):n.writeTree_.children.inorderTraversal((i,s)=>{s.value!=null&&e.push(new nt(i,s.value))}),e}function vs(n,e){if(tt(e))return n;{let t=rr(n,e);return t!=null?new li(new An(t)):new li(n.writeTree_.subtree(e))}}function sm(n){return n.writeTree_.isEmpty()}function To(n,e){return Sv(dt(),n.writeTree_,e)}function Sv(n,e,t){if(e.value!=null)return t.updateChild(n,e.value);{let i=null;return e.children.inorderTraversal((s,r)=>{s===".priority"?(ce(r.value!==null,"Priority writes must always be leaf nodes"),i=r.value):t=Sv(Ht(n,s),r,t)}),!t.getChild(n).isEmpty()&&i!==null&&(t=t.updateChild(Ht(n,".priority"),i)),t}}function Au(n,e){return Tv(e,n)}function XA(n,e,t,i,s){ce(i>n.lastWriteId,"Stacking an older write on top of newer ones"),s===void 0&&(s=!0),n.allWrites.push({path:e,snap:t,writeId:i,visible:s}),s&&(n.visibleWrites=Ja(n.visibleWrites,e,t)),n.lastWriteId=i}function qA(n,e){for(let t=0;t<n.allWrites.length;t++){let i=n.allWrites[t];if(i.writeId===e)return i}return null}function YA(n,e){let t=n.allWrites.findIndex(a=>a.writeId===e);ce(t>=0,"removeWrite called with nonexistent writeId.");let i=n.allWrites[t];n.allWrites.splice(t,1);let s=i.visible,r=!1,o=n.allWrites.length-1;for(;s&&o>=0;){let a=n.allWrites[o];a.visible&&(o>=t&&$A(a,i.path)?s=!1:Yn(i.path,a.path)&&(r=!0)),o--}if(s){if(r)return JA(n),!0;if(i.snap)n.visibleWrites=Dy(n.visibleWrites,i.path);else{let a=i.children;un(a,l=>{n.visibleWrites=Dy(n.visibleWrites,Ht(i.path,l))})}return!0}else return!1}function $A(n,e){if(n.snap)return Yn(n.path,e);for(let t in n.children)if(n.children.hasOwnProperty(t)&&Yn(Ht(n.path,t),e))return!0;return!1}function JA(n){n.visibleWrites=Mv(n.allWrites,ZA,dt()),n.allWrites.length>0?n.lastWriteId=n.allWrites[n.allWrites.length-1].writeId:n.lastWriteId=-1}function ZA(n){return n.visible}function Mv(n,e,t){let i=li.empty();for(let s=0;s<n.length;++s){let r=n[s];if(e(r)){let o=r.path,a;if(r.snap)Yn(t,o)?(a=vn(t,o),i=Ja(i,a,r.snap)):Yn(o,t)&&(a=vn(o,t),i=Ja(i,dt(),r.snap.getChild(a)));else if(r.children){if(Yn(t,o))a=vn(t,o),i=Py(i,a,r.children);else if(Yn(o,t))if(a=vn(o,t),tt(a))i=Py(i,dt(),r.children);else{let l=ms(r.children,et(a));if(l){let c=l.getChild(At(a));i=Ja(i,dt(),c)}}}else throw $s("WriteRecord should have .snap or .children")}}return i}function wv(n,e,t,i,s){if(!i&&!s){let r=rr(n.visibleWrites,e);if(r!=null)return r;{let o=vs(n.visibleWrites,e);if(sm(o))return t;if(t==null&&!im(o,dt()))return null;{let a=t||Ge.EMPTY_NODE;return To(o,a)}}}else{let r=vs(n.visibleWrites,e);if(!s&&sm(r))return t;if(!s&&t==null&&!im(r,dt()))return null;{let o=function(c){return(c.visible||s)&&(!i||!~i.indexOf(c.writeId))&&(Yn(c.path,e)||Yn(e,c.path))},a=Mv(n.allWrites,o,e),l=t||Ge.EMPTY_NODE;return To(a,l)}}}function KA(n,e,t){let i=Ge.EMPTY_NODE,s=rr(n.visibleWrites,e);if(s)return s.isLeafNode()||s.forEachChild(Ot,(r,o)=>{i=i.updateImmediateChild(r,o)}),i;if(t){let r=vs(n.visibleWrites,e);return t.forEachChild(Ot,(o,a)=>{let l=To(vs(r,new ft(o)),a);i=i.updateImmediateChild(o,l)}),Ny(r).forEach(o=>{i=i.updateImmediateChild(o.name,o.node)}),i}else{let r=vs(n.visibleWrites,e);return Ny(r).forEach(o=>{i=i.updateImmediateChild(o.name,o.node)}),i}}function jA(n,e,t,i,s){ce(i||s,"Either existingEventSnap or existingServerSnap must exist");let r=Ht(e,t);if(im(n.visibleWrites,r))return null;{let o=vs(n.visibleWrites,r);return sm(o)?s.getChild(t):To(o,s.getChild(t))}}function QA(n,e,t,i){let s=Ht(e,t),r=rr(n.visibleWrites,s);if(r!=null)return r;if(i.isCompleteForChild(t)){let o=vs(n.visibleWrites,s);return To(o,i.getNode().getImmediateChild(t))}else return null}function eC(n,e){return rr(n.visibleWrites,e)}function tC(n,e,t,i,s,r,o){let a,l=vs(n.visibleWrites,e),c=rr(l,dt());if(c!=null)a=c;else if(t!=null)a=To(l,t);else return[];if(a=a.withIndex(o),!a.isEmpty()&&!a.isLeafNode()){let h=[],u=o.getCompare(),d=r?a.getReverseIteratorFrom(i,o):a.getIteratorFrom(i,o),f=d.getNext();for(;f&&h.length<s;)u(f,i)!==0&&h.push(f),f=d.getNext();return h}else return[]}function nC(){return{visibleWrites:li.empty(),allWrites:[],lastWriteId:-1}}function du(n,e,t,i){return wv(n.writeTree,n.treePath,e,t,i)}function Im(n,e){return KA(n.writeTree,n.treePath,e)}function Ly(n,e,t,i){return jA(n.writeTree,n.treePath,e,t,i)}function fu(n,e){return eC(n.writeTree,Ht(n.treePath,e))}function iC(n,e,t,i,s,r){return tC(n.writeTree,n.treePath,e,t,i,s,r)}function Pm(n,e,t){return QA(n.writeTree,n.treePath,e,t)}function Ev(n,e){return Tv(Ht(n.treePath,e),n.writeTree)}function Tv(n,e){return{treePath:n,writeTree:e}}var rm=class{constructor(){this.changeMap=new Map}trackChildChange(e){let t=e.type,i=e.childName;ce(t==="child_added"||t==="child_changed"||t==="child_removed","Only child changes supported for tracking"),ce(i!==".priority","Only non-priority child changes can be tracked.");let s=this.changeMap.get(i);if(s){let r=s.type;if(t==="child_added"&&r==="child_removed")this.changeMap.set(i,Qa(i,e.snapshotNode,s.snapshotNode));else if(t==="child_removed"&&r==="child_added")this.changeMap.delete(i);else if(t==="child_removed"&&r==="child_changed")this.changeMap.set(i,ja(i,s.oldSnap));else if(t==="child_changed"&&r==="child_added")this.changeMap.set(i,wo(i,e.snapshotNode));else if(t==="child_changed"&&r==="child_changed")this.changeMap.set(i,Qa(i,e.snapshotNode,s.oldSnap));else throw $s("Illegal combination of changes: "+e+" occurred after "+s)}else this.changeMap.set(i,e)}getChanges(){return Array.from(this.changeMap.values())}};var om=class{getCompleteChild(e){return null}getChildAfterChild(e,t,i){return null}},Av=new om,tl=class{constructor(e,t,i=null){this.writes_=e,this.viewCache_=t,this.optCompleteServerCache_=i}getCompleteChild(e){let t=this.viewCache_.eventCache;if(t.isCompleteForChild(e))return t.getNode().getImmediateChild(e);{let i=this.optCompleteServerCache_!=null?new Ri(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return Pm(this.writes_,e,i)}}getChildAfterChild(e,t,i){let s=this.optCompleteServerCache_!=null?this.optCompleteServerCache_:ir(this.viewCache_),r=iC(this.writes_,s,t,1,i,e);return r.length===0?null:r[0]}};function sC(n){return{filter:n}}function rC(n,e){ce(e.eventCache.getNode().isIndexed(n.filter.getIndex()),"Event snap not indexed"),ce(e.serverCache.getNode().isIndexed(n.filter.getIndex()),"Server snap not indexed")}function oC(n,e,t,i,s){let r=new rm,o,a;if(t.type===ai.OVERWRITE){let c=t;c.source.fromUser?o=am(n,e,c.path,c.snap,i,s,r):(ce(c.source.fromServer,"Unknown source."),a=c.source.tagged||e.serverCache.isFiltered()&&!tt(c.path),o=pu(n,e,c.path,c.snap,i,s,a,r))}else if(t.type===ai.MERGE){let c=t;c.source.fromUser?o=lC(n,e,c.path,c.children,i,s,r):(ce(c.source.fromServer,"Unknown source."),a=c.source.tagged||e.serverCache.isFiltered(),o=lm(n,e,c.path,c.children,i,s,a,r))}else if(t.type===ai.ACK_USER_WRITE){let c=t;c.revert?o=uC(n,e,c.path,i,s,r):o=cC(n,e,c.path,c.affectedTree,i,s,r)}else if(t.type===ai.LISTEN_COMPLETE)o=hC(n,e,t.path,i,r);else throw $s("Unknown operation type: "+t.type);let l=r.getChanges();return aC(e,o,l),{viewCache:o,changes:l}}function aC(n,e,t){let i=e.eventCache;if(i.isFullyInitialized()){let s=i.getNode().isLeafNode()||i.getNode().isEmpty(),r=uu(n);(t.length>0||!n.eventCache.isFullyInitialized()||s&&!i.getNode().equals(r)||!i.getNode().getPriority().equals(r.getPriority()))&&t.push(vv(uu(e)))}}function Cv(n,e,t,i,s,r){let o=e.eventCache;if(fu(i,t)!=null)return e;{let a,l;if(tt(t))if(ce(e.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),e.serverCache.isFiltered()){let c=ir(e),h=c instanceof Ge?c:Ge.EMPTY_NODE,u=Im(i,h);a=n.filter.updateFullNode(e.eventCache.getNode(),u,r)}else{let c=du(i,ir(e));a=n.filter.updateFullNode(e.eventCache.getNode(),c,r)}else{let c=et(t);if(c===".priority"){ce(bs(t)===1,"Can't have a priority with additional path components");let h=o.getNode();l=e.serverCache.getNode();let u=Ly(i,t,h,l);u!=null?a=n.filter.updatePriority(h,u):a=o.getNode()}else{let h=At(t),u;if(o.isCompleteForChild(c)){l=e.serverCache.getNode();let d=Ly(i,t,o.getNode(),l);d!=null?u=o.getNode().getImmediateChild(c).updateChild(h,d):u=o.getNode().getImmediateChild(c)}else u=Pm(i,c,e.serverCache);u!=null?a=n.filter.updateChild(o.getNode(),c,u,h,s,r):a=o.getNode()}}return $a(e,a,o.isFullyInitialized()||tt(t),n.filter.filtersNodes())}}function pu(n,e,t,i,s,r,o,a){let l=e.serverCache,c,h=o?n.filter:n.filter.getIndexedFilter();if(tt(t))c=h.updateFullNode(l.getNode(),i,null);else if(h.filtersNodes()&&!l.isFiltered()){let f=l.getNode().updateChild(t,i);c=h.updateFullNode(l.getNode(),f,null)}else{let f=et(t);if(!l.isCompleteForPath(t)&&bs(t)>1)return e;let m=At(t),g=l.getNode().getImmediateChild(f).updateChild(m,i);f===".priority"?c=h.updatePriority(l.getNode(),g):c=h.updateChild(l.getNode(),f,g,m,Av,null)}let u=bv(e,c,l.isFullyInitialized()||tt(t),h.filtersNodes()),d=new tl(s,u,r);return Cv(n,u,t,s,d,a)}function am(n,e,t,i,s,r,o){let a=e.eventCache,l,c,h=new tl(s,e,r);if(tt(t))c=n.filter.updateFullNode(e.eventCache.getNode(),i,o),l=$a(e,c,!0,n.filter.filtersNodes());else{let u=et(t);if(u===".priority")c=n.filter.updatePriority(e.eventCache.getNode(),i),l=$a(e,c,a.isFullyInitialized(),a.isFiltered());else{let d=At(t),f=a.getNode().getImmediateChild(u),m;if(tt(d))m=i;else{let _=h.getCompleteChild(u);_!=null?Em(d)===".priority"&&_.getChild(fv(d)).isEmpty()?m=_:m=_.updateChild(d,i):m=Ge.EMPTY_NODE}if(f.equals(m))l=e;else{let _=n.filter.updateChild(a.getNode(),u,m,d,h,o);l=$a(e,_,a.isFullyInitialized(),n.filter.filtersNodes())}}}return l}function Oy(n,e){return n.eventCache.isCompleteForChild(e)}function lC(n,e,t,i,s,r,o){let a=e;return i.foreach((l,c)=>{let h=Ht(t,l);Oy(e,et(h))&&(a=am(n,a,h,c,s,r,o))}),i.foreach((l,c)=>{let h=Ht(t,l);Oy(e,et(h))||(a=am(n,a,h,c,s,r,o))}),a}function Fy(n,e,t){return t.foreach((i,s)=>{e=e.updateChild(i,s)}),e}function lm(n,e,t,i,s,r,o,a){if(e.serverCache.getNode().isEmpty()&&!e.serverCache.isFullyInitialized())return e;let l=e,c;tt(t)?c=i:c=new An(null).setTree(t,i);let h=e.serverCache.getNode();return c.children.inorderTraversal((u,d)=>{if(h.hasChild(u)){let f=e.serverCache.getNode().getImmediateChild(u),m=Fy(n,f,d);l=pu(n,l,new ft(u),m,s,r,o,a)}}),c.children.inorderTraversal((u,d)=>{let f=!e.serverCache.isCompleteForChild(u)&&d.value===null;if(!h.hasChild(u)&&!f){let m=e.serverCache.getNode().getImmediateChild(u),_=Fy(n,m,d);l=pu(n,l,new ft(u),_,s,r,o,a)}}),l}function cC(n,e,t,i,s,r,o){if(fu(s,t)!=null)return e;let a=e.serverCache.isFiltered(),l=e.serverCache;if(i.value!=null){if(tt(t)&&l.isFullyInitialized()||l.isCompleteForPath(t))return pu(n,e,t,l.getNode().getChild(t),s,r,a,o);if(tt(t)){let c=new An(null);return l.getNode().forEachChild(xo,(h,u)=>{c=c.set(new ft(h),u)}),lm(n,e,t,c,s,r,a,o)}else return e}else{let c=new An(null);return i.foreach((h,u)=>{let d=Ht(t,h);l.isCompleteForPath(d)&&(c=c.set(h,l.getNode().getChild(d)))}),lm(n,e,t,c,s,r,a,o)}}function hC(n,e,t,i,s){let r=e.serverCache,o=bv(e,r.getNode(),r.isFullyInitialized()||tt(t),r.isFiltered());return Cv(n,o,t,i,Av,s)}function uC(n,e,t,i,s,r){let o;if(fu(i,t)!=null)return e;{let a=new tl(i,e,s),l=e.eventCache.getNode(),c;if(tt(t)||et(t)===".priority"){let h;if(e.serverCache.isFullyInitialized())h=du(i,ir(e));else{let u=e.serverCache.getNode();ce(u instanceof Ge,"serverChildren would be complete if leaf node"),h=Im(i,u)}h=h,c=n.filter.updateFullNode(l,h,r)}else{let h=et(t),u=Pm(i,h,e.serverCache);u==null&&e.serverCache.isCompleteForChild(h)&&(u=l.getImmediateChild(h)),u!=null?c=n.filter.updateChild(l,h,u,At(t),a,r):e.eventCache.getNode().hasChild(h)?c=n.filter.updateChild(l,h,Ge.EMPTY_NODE,At(t),a,r):c=l,c.isEmpty()&&e.serverCache.isFullyInitialized()&&(o=du(i,ir(e)),o.isLeafNode()&&(c=n.filter.updateFullNode(c,o,r)))}return o=e.serverCache.isFullyInitialized()||fu(i,dt())!=null,$a(e,c,o,n.filter.filtersNodes())}}var cm=class{constructor(e,t){this.query_=e,this.eventRegistrations_=[];let i=this.query_._queryParams,s=new el(i.getIndex()),r=UA(i);this.processor_=sC(r);let o=t.serverCache,a=t.eventCache,l=s.updateFullNode(Ge.EMPTY_NODE,o.getNode(),null),c=r.updateFullNode(Ge.EMPTY_NODE,a.getNode(),null),h=new Ri(l,o.isFullyInitialized(),s.filtersNodes()),u=new Ri(c,a.isFullyInitialized(),r.filtersNodes());this.viewCache_=Tu(u,h),this.eventGenerator_=new nm(this.query_)}get query(){return this.query_}};function dC(n){return n.viewCache_.serverCache.getNode()}function fC(n){return uu(n.viewCache_)}function pC(n,e){let t=ir(n.viewCache_);return t&&(n.query._queryParams.loadsAllData()||!tt(e)&&!t.getImmediateChild(et(e)).isEmpty())?t.getChild(e):null}function Uy(n){return n.eventRegistrations_.length===0}function mC(n,e){n.eventRegistrations_.push(e)}function ky(n,e,t){let i=[];if(t){ce(e==null,"A cancel should cancel all event registrations.");let s=n.query._path;n.eventRegistrations_.forEach(r=>{let o=r.createCancelEvent(t,s);o&&i.push(o)})}if(e){let s=[];for(let r=0;r<n.eventRegistrations_.length;++r){let o=n.eventRegistrations_[r];if(!o.matches(e))s.push(o);else if(e.hasAnyCallback()){s=s.concat(n.eventRegistrations_.slice(r+1));break}}n.eventRegistrations_=s}else n.eventRegistrations_=[];return i}function By(n,e,t,i){e.type===ai.MERGE&&e.source.queryId!==null&&(ce(ir(n.viewCache_),"We should always have a full cache before handling merges"),ce(uu(n.viewCache_),"Missing event cache, even though we have a server cache"));let s=n.viewCache_,r=oC(n.processor_,s,e,t,i);return rC(n.processor_,r.viewCache),ce(r.viewCache.serverCache.isFullyInitialized()||!s.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),n.viewCache_=r.viewCache,Rv(n,r.changes,r.viewCache.eventCache.getNode(),null)}function gC(n,e){let t=n.viewCache_.eventCache,i=[];return t.getNode().isLeafNode()||t.getNode().forEachChild(Ot,(r,o)=>{i.push(wo(r,o))}),t.isFullyInitialized()&&i.push(vv(t.getNode())),Rv(n,i,t.getNode(),e)}function Rv(n,e,t,i){let s=i?[i]:n.eventRegistrations_;return VA(n.eventGenerator_,e,t,s)}var mu,gu=class{constructor(){this.views=new Map}};function _C(n){ce(!mu,"__referenceConstructor has already been defined"),mu=n}function yC(){return ce(mu,"Reference.ts has not been loaded"),mu}function vC(n){return n.views.size===0}function Dm(n,e,t,i){let s=e.source.queryId;if(s!==null){let r=n.views.get(s);return ce(r!=null,"SyncTree gave us an op for an invalid query."),By(r,e,t,i)}else{let r=[];for(let o of n.views.values())r=r.concat(By(o,e,t,i));return r}}function Iv(n,e,t,i,s){let r=e._queryIdentifier,o=n.views.get(r);if(!o){let a=du(t,s?i:null),l=!1;a?l=!0:i instanceof Ge?(a=Im(t,i),l=!1):(a=Ge.EMPTY_NODE,l=!1);let c=Tu(new Ri(a,l,!1),new Ri(i,s,!1));return new cm(e,c)}return o}function xC(n,e,t,i,s,r){let o=Iv(n,e,i,s,r);return n.views.has(e._queryIdentifier)||n.views.set(e._queryIdentifier,o),mC(o,t),gC(o,t)}function bC(n,e,t,i){let s=e._queryIdentifier,r=[],o=[],a=Ss(n);if(s==="default")for(let[l,c]of n.views.entries())o=o.concat(ky(c,t,i)),Uy(c)&&(n.views.delete(l),c.query._queryParams.loadsAllData()||r.push(c.query));else{let l=n.views.get(s);l&&(o=o.concat(ky(l,t,i)),Uy(l)&&(n.views.delete(s),l.query._queryParams.loadsAllData()||r.push(l.query)))}return a&&!Ss(n)&&r.push(new(yC())(e._repo,e._path)),{removed:r,events:o}}function Pv(n){let e=[];for(let t of n.views.values())t.query._queryParams.loadsAllData()||e.push(t);return e}function xs(n,e){let t=null;for(let i of n.views.values())t=t||pC(i,e);return t}function Dv(n,e){if(e._queryParams.loadsAllData())return Cu(n);{let i=e._queryIdentifier;return n.views.get(i)}}function Nv(n,e){return Dv(n,e)!=null}function Ss(n){return Cu(n)!=null}function Cu(n){for(let e of n.views.values())if(e.query._queryParams.loadsAllData())return e;return null}var _u;function SC(n){ce(!_u,"__referenceConstructor has already been defined"),_u=n}function MC(){return ce(_u,"Reference.ts has not been loaded"),_u}var wC=1,yu=class{constructor(e){this.listenProvider_=e,this.syncPointTree_=new An(null),this.pendingWriteTree_=nC(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map}};function Nm(n,e,t,i,s){return XA(n.pendingWriteTree_,e,t,i,s),s?ll(n,new Eo(xv(),e,t)):[]}function Qs(n,e,t=!1){let i=qA(n.pendingWriteTree_,e);if(YA(n.pendingWriteTree_,e)){let r=new An(null);return i.snap!=null?r=r.set(dt(),!0):un(i.children,o=>{r=r.set(new ft(o),!0)}),ll(n,new tm(i.path,r,t))}else return[]}function al(n,e,t){return ll(n,new Eo(Cm(),e,t))}function EC(n,e,t){let i=An.fromObject(t);return ll(n,new hu(Cm(),e,i))}function TC(n,e){return ll(n,new cu(Cm(),e))}function AC(n,e,t){let i=Lm(n,t);if(i){let s=Om(i),r=s.path,o=s.queryId,a=vn(r,e),l=new cu(Rm(o),a);return Fm(n,r,l)}else return[]}function vu(n,e,t,i,s=!1){let r=e._path,o=n.syncPointTree_.get(r),a=[];if(o&&(e._queryIdentifier==="default"||Nv(o,e))){let l=bC(o,e,t,i);vC(o)&&(n.syncPointTree_=n.syncPointTree_.remove(r));let c=l.removed;if(a=l.events,!s){let h=c.findIndex(d=>d._queryParams.loadsAllData())!==-1,u=n.syncPointTree_.findOnPath(r,(d,f)=>Ss(f));if(h&&!u){let d=n.syncPointTree_.subtree(r);if(!d.isEmpty()){let f=IC(d);for(let m=0;m<f.length;++m){let _=f[m],g=_.query,p=Uv(n,_);n.listenProvider_.startListening(Za(g),nl(n,g),p.hashFn,p.onComplete)}}}!u&&c.length>0&&!i&&(h?n.listenProvider_.stopListening(Za(e),null):c.forEach(d=>{let f=n.queryToTagMap.get(Iu(d));n.listenProvider_.stopListening(Za(d),f)}))}PC(n,c)}return a}function Lv(n,e,t,i){let s=Lm(n,i);if(s!=null){let r=Om(s),o=r.path,a=r.queryId,l=vn(o,e),c=new Eo(Rm(a),l,t);return Fm(n,o,c)}else return[]}function CC(n,e,t,i){let s=Lm(n,i);if(s){let r=Om(s),o=r.path,a=r.queryId,l=vn(o,e),c=An.fromObject(t),h=new hu(Rm(a),l,c);return Fm(n,o,h)}else return[]}function hm(n,e,t,i=!1){let s=e._path,r=null,o=!1;n.syncPointTree_.foreachOnPath(s,(d,f)=>{let m=vn(d,s);r=r||xs(f,m),o=o||Ss(f)});let a=n.syncPointTree_.get(s);a?(o=o||Ss(a),r=r||xs(a,dt())):(a=new gu,n.syncPointTree_=n.syncPointTree_.set(s,a));let l;r!=null?l=!0:(l=!1,r=Ge.EMPTY_NODE,n.syncPointTree_.subtree(s).foreachChild((f,m)=>{let _=xs(m,dt());_&&(r=r.updateImmediateChild(f,_))}));let c=Nv(a,e);if(!c&&!e._queryParams.loadsAllData()){let d=Iu(e);ce(!n.queryToTagMap.has(d),"View does not exist, but we have a tag");let f=DC();n.queryToTagMap.set(d,f),n.tagToQueryMap.set(f,d)}let h=Au(n.pendingWriteTree_,s),u=xC(a,e,t,h,r,l);if(!c&&!o&&!i){let d=Dv(a,e);u=u.concat(NC(n,e,d))}return u}function Ru(n,e,t){let s=n.pendingWriteTree_,r=n.syncPointTree_.findOnPath(e,(o,a)=>{let l=vn(o,e),c=xs(a,l);if(c)return c});return wv(s,e,r,t,!0)}function RC(n,e){let t=e._path,i=null;n.syncPointTree_.foreachOnPath(t,(c,h)=>{let u=vn(c,t);i=i||xs(h,u)});let s=n.syncPointTree_.get(t);s?i=i||xs(s,dt()):(s=new gu,n.syncPointTree_=n.syncPointTree_.set(t,s));let r=i!=null,o=r?new Ri(i,!0,!1):null,a=Au(n.pendingWriteTree_,e._path),l=Iv(s,e,a,r?o.getNode():Ge.EMPTY_NODE,r);return fC(l)}function ll(n,e){return Ov(e,n.syncPointTree_,null,Au(n.pendingWriteTree_,dt()))}function Ov(n,e,t,i){if(tt(n.path))return Fv(n,e,t,i);{let s=e.get(dt());t==null&&s!=null&&(t=xs(s,dt()));let r=[],o=et(n.path),a=n.operationForChild(o),l=e.children.get(o);if(l&&a){let c=t?t.getImmediateChild(o):null,h=Ev(i,o);r=r.concat(Ov(a,l,c,h))}return s&&(r=r.concat(Dm(s,n,i,t))),r}}function Fv(n,e,t,i){let s=e.get(dt());t==null&&s!=null&&(t=xs(s,dt()));let r=[];return e.children.inorderTraversal((o,a)=>{let l=t?t.getImmediateChild(o):null,c=Ev(i,o),h=n.operationForChild(o);h&&(r=r.concat(Fv(h,a,l,c)))}),s&&(r=r.concat(Dm(s,n,i,t))),r}function Uv(n,e){let t=e.query,i=nl(n,t);return{hashFn:()=>(dC(e)||Ge.EMPTY_NODE).hash(),onComplete:s=>{if(s==="ok")return i?AC(n,t._path,i):TC(n,t._path);{let r=LC(s,t);return vu(n,t,null,r)}}}}function nl(n,e){let t=Iu(e);return n.queryToTagMap.get(t)}function Iu(n){return n._path.toString()+"$"+n._queryIdentifier}function Lm(n,e){return n.tagToQueryMap.get(e)}function Om(n){let e=n.indexOf("$");return ce(e!==-1&&e<n.length-1,"Bad queryKey."),{queryId:n.substr(e+1),path:new ft(n.substr(0,e))}}function Fm(n,e,t){let i=n.syncPointTree_.get(e);ce(i,"Missing sync point for query tag that we're tracking");let s=Au(n.pendingWriteTree_,e);return Dm(i,t,s,null)}function IC(n){return n.fold((e,t,i)=>{if(t&&Ss(t))return[Cu(t)];{let s=[];return t&&(s=Pv(t)),un(i,(r,o)=>{s=s.concat(o)}),s}})}function Za(n){return n._queryParams.loadsAllData()&&!n._queryParams.isDefault()?new(MC())(n._repo,n._path):n}function PC(n,e){for(let t=0;t<e.length;++t){let i=e[t];if(!i._queryParams.loadsAllData()){let s=Iu(i),r=n.queryToTagMap.get(s);n.queryToTagMap.delete(s),n.tagToQueryMap.delete(r)}}}function DC(){return wC++}function NC(n,e,t){let i=e._path,s=nl(n,e),r=Uv(n,t),o=n.listenProvider_.startListening(Za(e),s,r.hashFn,r.onComplete),a=n.syncPointTree_.subtree(i);if(s)ce(!Ss(a.value),"If we're adding a query, it shouldn't be shadowed");else{let l=a.fold((c,h,u)=>{if(!tt(c)&&h&&Ss(h))return[Cu(h).query];{let d=[];return h&&(d=d.concat(Pv(h).map(f=>f.query))),un(u,(f,m)=>{d=d.concat(m)}),d}});for(let c=0;c<l.length;++c){let h=l[c];n.listenProvider_.stopListening(Za(h),nl(n,h))}}return o}function LC(n,e){let t="Unknown Error";n==="too_big"?t="The data requested exceeds the maximum size that can be accessed with a single request.":n==="permission_denied"?t="Client doesn't have permission to access the desired data.":n==="unavailable"&&(t="The service is unavailable");let i=new Error(n+" at "+e._path.toString()+": "+t);return i.code=n.toUpperCase(),i}var um=class n{constructor(e){this.node_=e}getImmediateChild(e){let t=this.node_.getImmediateChild(e);return new n(t)}node(){return this.node_}},dm=class n{constructor(e,t){this.syncTree_=e,this.path_=t}getImmediateChild(e){let t=Ht(this.path_,e);return new n(this.syncTree_,t)}node(){return Ru(this.syncTree_,this.path_)}},OC=function(n){return n=n||{},n.timestamp=n.timestamp||new Date().getTime(),n},zy=function(n,e,t){if(!n||typeof n!="object")return n;if(ce(".sv"in n,"Unexpected leaf node or priority contents"),typeof n[".sv"]=="string")return FC(n[".sv"],e,t);if(typeof n[".sv"]=="object")return UC(n[".sv"],e);ce(!1,"Unexpected server value: "+JSON.stringify(n,null,2))},FC=function(n,e,t){if(n==="timestamp")return t.timestamp;ce(!1,"Unexpected server value: "+n)},UC=function(n,e,t){n.hasOwnProperty("increment")||ce(!1,"Unexpected server value: "+JSON.stringify(n,null,2));let i=n.increment;typeof i!="number"&&ce(!1,"Unexpected increment value: "+i);let s=e.node();if(ce(s!==null&&typeof s<"u","Expected ChildrenNode.EMPTY_NODE for nulls"),!s.isLeafNode())return i;let o=s.getValue();return typeof o!="number"?i:o+i},kC=function(n,e,t,i){return km(e,new dm(t,n),i)},Um=function(n,e,t){return km(n,new um(e),t)};function km(n,e,t){let i=n.getPriority().val(),s=zy(i,e.getImmediateChild(".priority"),t),r;if(n.isLeafNode()){let o=n,a=zy(o.getValue(),e,t);return a!==o.getValue()||s!==o.getPriority().val()?new Ki(a,Vt(s)):n}else{let o=n;return r=o,s!==o.getPriority().val()&&(r=r.updatePriority(new Ki(s))),o.forEachChild(Ot,(a,l)=>{let c=km(l,e.getImmediateChild(a),t);c!==l&&(r=r.updateImmediateChild(a,c))}),r}}var il=class{constructor(e="",t=null,i={children:{},childCount:0}){this.name=e,this.parent=t,this.node=i}};function Pu(n,e){let t=e instanceof ft?e:new ft(e),i=n,s=et(t);for(;s!==null;){let r=ms(i.node.children,s)||{children:{},childCount:0};i=new il(s,i,r),t=At(t),s=et(t)}return i}function or(n){return n.node.value}function Bm(n,e){n.node.value=e,fm(n)}function kv(n){return n.node.childCount>0}function BC(n){return or(n)===void 0&&!kv(n)}function Du(n,e){un(n.node.children,(t,i)=>{e(new il(t,n,i))})}function Bv(n,e,t,i){t&&e(n),Du(n,s=>{Bv(s,e,!0)})}function zC(n,e,t){let i=n.parent;for(;i!==null;){if(e(i))return!0;i=i.parent}return!1}function cl(n){return new ft(n.parent===null?n.name:cl(n.parent)+"/"+n.name)}function fm(n){n.parent!==null&&VC(n.parent,n.name,n)}function VC(n,e,t){let i=BC(t),s=qn(n.node.children,e);i&&s?(delete n.node.children[e],n.node.childCount--,fm(n)):!i&&!s&&(n.node.children[e]=t.node,n.node.childCount++,fm(n))}var HC=/[\[\].#$\/\u0000-\u001F\u007F]/,GC=/[\[\].#$\u0000-\u001F\u007F]/,wp=10*1024*1024,zm=function(n){return typeof n=="string"&&n.length!==0&&!HC.test(n)},zv=function(n){return typeof n=="string"&&n.length!==0&&!GC.test(n)},WC=function(n){return n&&(n=n.replace(/^\/*\.info(\/|$)/,"/")),zv(n)},Vm=function(n){return n===null||typeof n=="string"||typeof n=="number"&&!Eu(n)||n&&typeof n=="object"&&qn(n,".sv")},xu=function(n,e,t,i){i&&e===void 0||hl(Js(n,"value"),e,t)},hl=function(n,e,t){let i=t instanceof ft?new kp(t,n):t;if(e===void 0)throw new Error(n+"contains undefined "+Ks(i));if(typeof e=="function")throw new Error(n+"contains a function "+Ks(i)+" with contents = "+e.toString());if(Eu(e))throw new Error(n+"contains "+e.toString()+" "+Ks(i));if(typeof e=="string"&&e.length>wp/3&&Ba(e)>wp)throw new Error(n+"contains a string greater than "+wp+" utf8 bytes "+Ks(i)+" ('"+e.substring(0,50)+"...')");if(e&&typeof e=="object"){let s=!1,r=!1;if(un(e,(o,a)=>{if(o===".value")s=!0;else if(o!==".priority"&&o!==".sv"&&(r=!0,!zm(o)))throw new Error(n+" contains an invalid key ("+o+") "+Ks(i)+`.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);MA(i,o),hl(n,a,i),wA(i)}),s&&r)throw new Error(n+' contains ".value" child '+Ks(i)+" in addition to actual children.")}},XC=function(n,e){let t,i;for(t=0;t<e.length;t++){i=e[t];let r=Ka(i);for(let o=0;o<r.length;o++)if(!(r[o]===".priority"&&o===r.length-1)){if(!zm(r[o]))throw new Error(n+"contains an invalid key ("+r[o]+") in path "+i.toString()+`. Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`)}}e.sort(SA);let s=null;for(t=0;t<e.length;t++){if(i=e[t],s!==null&&Yn(s,i))throw new Error(n+"contains a path "+s.toString()+" that is ancestor of another path "+i.toString());s=i}},qC=function(n,e,t,i){let s=Js(n,"values");if(!(e&&typeof e=="object")||Array.isArray(e))throw new Error(s+" must be an object containing the children to replace.");let r=[];un(e,(o,a)=>{let l=new ft(o);if(hl(s,a,Ht(t,l)),Em(l)===".priority"&&!Vm(a))throw new Error(s+"contains an invalid value for '"+l.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");r.push(l)}),XC(s,r)},YC=function(n,e,t){if(Eu(e))throw new Error(Js(n,"priority")+"is "+e.toString()+", but must be a valid Firebase priority (a string, finite number, server value, or null).");if(!Vm(e))throw new Error(Js(n,"priority")+"must be a valid Firebase priority (a string, finite number, server value, or null).")};var Vv=function(n,e,t,i){if(!(i&&t===void 0)&&!zv(t))throw new Error(Js(n,e)+'was an invalid path = "'+t+`". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`)},$C=function(n,e,t,i){t&&(t=t.replace(/^\/*\.info(\/|$)/,"/")),Vv(n,e,t,i)},_s=function(n,e){if(et(e)===".info")throw new Error(n+" failed = Can't modify data under /.info/")},JC=function(n,e){let t=e.path.toString();if(typeof e.repoInfo.host!="string"||e.repoInfo.host.length===0||!zm(e.repoInfo.namespace)&&e.repoInfo.host.split(":")[0]!=="localhost"||t.length!==0&&!WC(t))throw new Error(Js(n,"url")+`must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`)};var pm=class{constructor(){this.eventLists_=[],this.recursionDepth_=0}};function Hm(n,e){let t=null;for(let i=0;i<e.length;i++){let s=e[i],r=s.getPath();t!==null&&!Tm(r,t.path)&&(n.eventLists_.push(t),t=null),t===null&&(t={events:[],path:r}),t.events.push(s)}t&&n.eventLists_.push(t)}function Hv(n,e,t){Hm(n,t),Gv(n,i=>Tm(i,e))}function ci(n,e,t){Hm(n,t),Gv(n,i=>Yn(i,e)||Yn(e,i))}function Gv(n,e){n.recursionDepth_++;let t=!0;for(let i=0;i<n.eventLists_.length;i++){let s=n.eventLists_[i];if(s){let r=s.path;e(r)?(ZC(n.eventLists_[i]),n.eventLists_[i]=null):t=!1}}t&&(n.eventLists_=[]),n.recursionDepth_--}function ZC(n){for(let e=0;e<n.events.length;e++){let t=n.events[e];if(t!==null){n.events[e]=null;let i=t.getEventRunner();er&&on("event: "+t.toString()),Io(i)}}}var KC="repo_interrupt",jC=25,mm=class{constructor(e,t,i,s){this.repoInfo_=e,this.forceRestClient_=t,this.authTokenProvider_=i,this.appCheckProvider_=s,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new pm,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=lu(),this.transactionQueueTree_=new il,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}};function QC(n,e,t){if(n.stats_=wm(n.repoInfo_),n.forceRestClient_||jT())n.server_=new Jp(n.repoInfo_,(i,s,r,o)=>{Vy(n,i,s,r,o)},n.authTokenProvider_,n.appCheckProvider_),setTimeout(()=>Hy(n,!0),0);else{if(typeof t<"u"&&t!==null){if(typeof t!="object")throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{Xt(t)}catch(i){throw new Error("Invalid authOverride provided: "+i)}}n.persistentConnection_=new nr(n.repoInfo_,e,(i,s,r,o)=>{Vy(n,i,s,r,o)},i=>{Hy(n,i)},i=>{eR(n,i)},n.authTokenProvider_,n.appCheckProvider_,t),n.server_=n.persistentConnection_}n.authTokenProvider_.addTokenChangeListener(i=>{n.server_.refreshAuthToken(i)}),n.appCheckProvider_.addTokenChangeListener(i=>{n.server_.refreshAppCheckToken(i.token)}),n.statsReporter_=eA(n.repoInfo_,()=>new em(n.stats_,n.server_)),n.infoData_=new Zp,n.infoSyncTree_=new yu({startListening:(i,s,r,o)=>{let a=[],l=n.infoData_.getNode(i._path);return l.isEmpty()||(a=al(n.infoSyncTree_,i._path,l),setTimeout(()=>{o("ok")},0)),a},stopListening:()=>{}}),Gm(n,"connected",!1),n.serverSyncTree_=new yu({startListening:(i,s,r,o)=>(n.server_.listen(i,r,s,(a,l)=>{let c=o(a,l);ci(n.eventQueue_,i._path,c)}),[]),stopListening:(i,s)=>{n.server_.unlisten(i,s)}})}function Wv(n){let t=n.infoData_.getNode(new ft(".info/serverTimeOffset")).val()||0;return new Date().getTime()+t}function Nu(n){return OC({timestamp:Wv(n)})}function Vy(n,e,t,i,s){n.dataUpdateCount++;let r=new ft(e);t=n.interceptServerDataCallback_?n.interceptServerDataCallback_(e,t):t;let o=[];if(s)if(i){let l=ka(t,c=>Vt(c));o=CC(n.serverSyncTree_,r,l,s)}else{let l=Vt(t);o=Lv(n.serverSyncTree_,r,l,s)}else if(i){let l=ka(t,c=>Vt(c));o=EC(n.serverSyncTree_,r,l)}else{let l=Vt(t);o=al(n.serverSyncTree_,r,l)}let a=r;o.length>0&&(a=Ou(n,r)),ci(n.eventQueue_,a,o)}function Hy(n,e){Gm(n,"connected",e),e===!1&&iR(n)}function eR(n,e){un(e,(t,i)=>{Gm(n,t,i)})}function Gm(n,e,t){let i=new ft("/.info/"+e),s=Vt(t);n.infoData_.updateSnapshot(i,s);let r=al(n.infoSyncTree_,i,s);ci(n.eventQueue_,i,r)}function Wm(n){return n.nextWriteId_++}function tR(n,e,t){let i=RC(n.serverSyncTree_,e);return i!=null?Promise.resolve(i):n.server_.get(e).then(s=>{let r=Vt(s).withIndex(e._queryParams.getIndex());hm(n.serverSyncTree_,e,t,!0);let o;if(e._queryParams.loadsAllData())o=al(n.serverSyncTree_,e._path,r);else{let a=nl(n.serverSyncTree_,e);o=Lv(n.serverSyncTree_,e._path,r,a)}return ci(n.eventQueue_,e._path,o),vu(n.serverSyncTree_,e,t,null,!0),r},s=>(ul(n,"get for query "+Xt(e)+" failed: "+s),Promise.reject(new Error(s))))}function nR(n,e,t,i,s){ul(n,"set",{path:e.toString(),value:t,priority:i});let r=Nu(n),o=Vt(t,i),a=Ru(n.serverSyncTree_,e),l=Um(o,a,r),c=Wm(n),h=Nm(n.serverSyncTree_,e,l,c,!0);Hm(n.eventQueue_,h),n.server_.put(e.toString(),o.val(!0),(d,f)=>{let m=d==="ok";m||Tn("set at "+e+" failed: "+d);let _=Qs(n.serverSyncTree_,c,!m);ci(n.eventQueue_,e,_),Ao(n,s,d,f)});let u=$v(n,e);Ou(n,u),ci(n.eventQueue_,u,[])}function iR(n){ul(n,"onDisconnectEvents");let e=Nu(n),t=lu();jp(n.onDisconnect_,dt(),(s,r)=>{let o=kC(s,r,n.serverSyncTree_,e);Po(t,s,o)});let i=[];jp(t,dt(),(s,r)=>{i=i.concat(al(n.serverSyncTree_,s,r));let o=$v(n,s);Ou(n,o)}),n.onDisconnect_=lu(),ci(n.eventQueue_,dt(),i)}function sR(n,e,t){n.server_.onDisconnectCancel(e.toString(),(i,s)=>{i==="ok"&&Kp(n.onDisconnect_,e),Ao(n,t,i,s)})}function Gy(n,e,t,i){let s=Vt(t);n.server_.onDisconnectPut(e.toString(),s.val(!0),(r,o)=>{r==="ok"&&Po(n.onDisconnect_,e,s),Ao(n,i,r,o)})}function rR(n,e,t,i,s){let r=Vt(t,i);n.server_.onDisconnectPut(e.toString(),r.val(!0),(o,a)=>{o==="ok"&&Po(n.onDisconnect_,e,r),Ao(n,s,o,a)})}function oR(n,e,t,i){if(Yh(t)){on("onDisconnect().update() called with empty data.  Don't do anything."),Ao(n,i,"ok",void 0);return}n.server_.onDisconnectMerge(e.toString(),t,(s,r)=>{s==="ok"&&un(t,(o,a)=>{let l=Vt(a);Po(n.onDisconnect_,Ht(e,o),l)}),Ao(n,i,s,r)})}function aR(n,e,t){let i;et(e._path)===".info"?i=hm(n.infoSyncTree_,e,t):i=hm(n.serverSyncTree_,e,t),Hv(n.eventQueue_,e._path,i)}function Wy(n,e,t){let i;et(e._path)===".info"?i=vu(n.infoSyncTree_,e,t):i=vu(n.serverSyncTree_,e,t),Hv(n.eventQueue_,e._path,i)}function lR(n){n.persistentConnection_&&n.persistentConnection_.interrupt(KC)}function ul(n,...e){let t="";n.persistentConnection_&&(t=n.persistentConnection_.id+":"),on(t,...e)}function Ao(n,e,t,i){e&&Io(()=>{if(t==="ok")e(null);else{let s=(t||"error").toUpperCase(),r=s;i&&(r+=": "+i);let o=new Error(r);o.code=s,e(o)}})}function cR(n,e,t,i,s,r){ul(n,"transaction on "+e);let o={path:e,update:t,onComplete:i,status:null,order:$y(),applyLocally:r,retryCount:0,unwatcher:s,abortReason:null,currentWriteId:null,currentInputSnapshot:null,currentOutputSnapshotRaw:null,currentOutputSnapshotResolved:null},a=Xm(n,e,void 0);o.currentInputSnapshot=a;let l=o.update(a.val());if(l===void 0)o.unwatcher(),o.currentOutputSnapshotRaw=null,o.currentOutputSnapshotResolved=null,o.onComplete&&o.onComplete(null,!1,o.currentInputSnapshot);else{hl("transaction failed: Data returned ",l,o.path),o.status=0;let c=Pu(n.transactionQueueTree_,e),h=or(c)||[];h.push(o),Bm(c,h);let u;typeof l=="object"&&l!==null&&qn(l,".priority")?(u=ms(l,".priority"),ce(Vm(u),"Invalid priority returned by transaction. Priority must be a valid string, finite number, server value, or null.")):u=(Ru(n.serverSyncTree_,e)||Ge.EMPTY_NODE).getPriority().val();let d=Nu(n),f=Vt(l,u),m=Um(f,a,d);o.currentOutputSnapshotRaw=f,o.currentOutputSnapshotResolved=m,o.currentWriteId=Wm(n);let _=Nm(n.serverSyncTree_,e,m,o.currentWriteId,o.applyLocally);ci(n.eventQueue_,e,_),Lu(n,n.transactionQueueTree_)}}function Xm(n,e,t){return Ru(n.serverSyncTree_,e,t)||Ge.EMPTY_NODE}function Lu(n,e=n.transactionQueueTree_){if(e||Fu(n,e),or(e)){let t=qv(n,e);ce(t.length>0,"Sending zero length transaction queue"),t.every(s=>s.status===0)&&hR(n,cl(e),t)}else kv(e)&&Du(e,t=>{Lu(n,t)})}function hR(n,e,t){let i=t.map(c=>c.currentWriteId),s=Xm(n,e,i),r=s,o=s.hash();for(let c=0;c<t.length;c++){let h=t[c];ce(h.status===0,"tryToSendTransactionQueue_: items in queue should all be run."),h.status=1,h.retryCount++;let u=vn(e,h.path);r=r.updateChild(u,h.currentOutputSnapshotRaw)}let a=r.val(!0),l=e;n.server_.put(l.toString(),a,c=>{ul(n,"transaction put response",{path:l.toString(),status:c});let h=[];if(c==="ok"){let u=[];for(let d=0;d<t.length;d++)t[d].status=2,h=h.concat(Qs(n.serverSyncTree_,t[d].currentWriteId)),t[d].onComplete&&u.push(()=>t[d].onComplete(null,!0,t[d].currentOutputSnapshotResolved)),t[d].unwatcher();Fu(n,Pu(n.transactionQueueTree_,e)),Lu(n,n.transactionQueueTree_),ci(n.eventQueue_,e,h);for(let d=0;d<u.length;d++)Io(u[d])}else{if(c==="datastale")for(let u=0;u<t.length;u++)t[u].status===3?t[u].status=4:t[u].status=0;else{Tn("transaction at "+l.toString()+" failed: "+c);for(let u=0;u<t.length;u++)t[u].status=4,t[u].abortReason=c}Ou(n,e)}},o)}function Ou(n,e){let t=Xv(n,e),i=cl(t),s=qv(n,t);return uR(n,s,i),i}function uR(n,e,t){if(e.length===0)return;let i=[],s=[],o=e.filter(a=>a.status===0).map(a=>a.currentWriteId);for(let a=0;a<e.length;a++){let l=e[a],c=vn(t,l.path),h=!1,u;if(ce(c!==null,"rerunTransactionsUnderNode_: relativePath should not be null."),l.status===4)h=!0,u=l.abortReason,s=s.concat(Qs(n.serverSyncTree_,l.currentWriteId,!0));else if(l.status===0)if(l.retryCount>=jC)h=!0,u="maxretry",s=s.concat(Qs(n.serverSyncTree_,l.currentWriteId,!0));else{let d=Xm(n,l.path,o);l.currentInputSnapshot=d;let f=e[a].update(d.val());if(f!==void 0){hl("transaction failed: Data returned ",f,l.path);let m=Vt(f);typeof f=="object"&&f!=null&&qn(f,".priority")||(m=m.updatePriority(d.getPriority()));let g=l.currentWriteId,p=Nu(n),b=Um(m,d,p);l.currentOutputSnapshotRaw=m,l.currentOutputSnapshotResolved=b,l.currentWriteId=Wm(n),o.splice(o.indexOf(g),1),s=s.concat(Nm(n.serverSyncTree_,l.path,b,l.currentWriteId,l.applyLocally)),s=s.concat(Qs(n.serverSyncTree_,g,!0))}else h=!0,u="nodata",s=s.concat(Qs(n.serverSyncTree_,l.currentWriteId,!0))}ci(n.eventQueue_,t,s),s=[],h&&(e[a].status=2,(function(d){setTimeout(d,Math.floor(0))})(e[a].unwatcher),e[a].onComplete&&(u==="nodata"?i.push(()=>e[a].onComplete(null,!1,e[a].currentInputSnapshot)):i.push(()=>e[a].onComplete(new Error(u),!1,null))))}Fu(n,n.transactionQueueTree_);for(let a=0;a<i.length;a++)Io(i[a]);Lu(n,n.transactionQueueTree_)}function Xv(n,e){let t,i=n.transactionQueueTree_;for(t=et(e);t!==null&&or(i)===void 0;)i=Pu(i,t),e=At(e),t=et(e);return i}function qv(n,e){let t=[];return Yv(n,e,t),t.sort((i,s)=>i.order-s.order),t}function Yv(n,e,t){let i=or(e);if(i)for(let s=0;s<i.length;s++)t.push(i[s]);Du(e,s=>{Yv(n,s,t)})}function Fu(n,e){let t=or(e);if(t){let i=0;for(let s=0;s<t.length;s++)t[s].status!==2&&(t[i]=t[s],i++);t.length=i,Bm(e,t.length>0?t:void 0)}Du(e,i=>{Fu(n,i)})}function $v(n,e){let t=cl(Xv(n,e)),i=Pu(n.transactionQueueTree_,e);return zC(i,s=>{Ep(n,s)}),Ep(n,i),Bv(i,s=>{Ep(n,s)}),t}function Ep(n,e){let t=or(e);if(t){let i=[],s=[],r=-1;for(let o=0;o<t.length;o++)t[o].status===3?(ce(r===o-1,"All SENT_NEEDS_ABORT items should be at beginning of queue."),r=o):t[o].status===1?(ce(r===o-1,"All SENT items should be at beginning of queue."),r=o,t[o].status=3,t[o].abortReason="set"):(ce(t[o].status===0,"Unexpected transaction status in abort"),t[o].unwatcher(),s=s.concat(Qs(n.serverSyncTree_,t[o].currentWriteId,!0)),t[o].onComplete&&i.push(t[o].onComplete.bind(null,new Error("set"),!1,null)));r===-1?Bm(e,void 0):t.length=r+1,ci(n.eventQueue_,cl(e),s);for(let o=0;o<i.length;o++)Io(i[o])}}function dR(n){let e="",t=n.split("/");for(let i=0;i<t.length;i++)if(t[i].length>0){let s=t[i];try{s=decodeURIComponent(s.replace(/\+/g," "))}catch{}e+="/"+s}return e}function fR(n){let e={};n.charAt(0)==="?"&&(n=n.substring(1));for(let t of n.split("&")){if(t.length===0)continue;let i=t.split("=");i.length===2?e[decodeURIComponent(i[0])]=decodeURIComponent(i[1]):Tn(`Invalid query segment '${t}' in query '${n}'`)}return e}var Xy=function(n,e){let t=pR(n),i=t.namespace;t.domain==="firebase.com"&&Zi(t.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),(!i||i==="undefined")&&t.domain!=="localhost"&&Zi("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),t.secure||WT();let s=t.scheme==="ws"||t.scheme==="wss";return{repoInfo:new Qh(t.host,t.secure,i,s,e,"",i!==t.subdomain),path:new ft(t.pathString)}},pR=function(n){let e="",t="",i="",s="",r="",o=!0,a="https",l=443;if(typeof n=="string"){let c=n.indexOf("//");c>=0&&(a=n.substring(0,c-1),n=n.substring(c+2));let h=n.indexOf("/");h===-1&&(h=n.length);let u=n.indexOf("?");u===-1&&(u=n.length),e=n.substring(0,Math.min(h,u)),h<u&&(s=dR(n.substring(h,u)));let d=fR(n.substring(Math.min(n.length,u)));c=e.indexOf(":"),c>=0?(o=a==="https"||a==="wss",l=parseInt(e.substring(c+1),10)):c=e.length;let f=e.slice(0,c);if(f.toLowerCase()==="localhost")t="localhost";else if(f.split(".").length<=2)t=f;else{let m=e.indexOf(".");i=e.substring(0,m).toLowerCase(),t=e.substring(m+1),r=i}"ns"in d&&(r=d.ns)}return{host:e,port:l,domain:t,subdomain:i,secure:o,scheme:a,pathString:s,namespace:r}};var qy="-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz",mR=(function(){let n=0,e=[];return function(t){let i=t===n;n=t;let s,r=new Array(8);for(s=7;s>=0;s--)r[s]=qy.charAt(t%64),t=Math.floor(t/64);ce(t===0,"Cannot push at time == 0");let o=r.join("");if(i){for(s=11;s>=0&&e[s]===63;s--)e[s]=0;e[s]++}else for(s=0;s<12;s++)e[s]=Math.floor(Math.random()*64);for(s=0;s<12;s++)o+=qy.charAt(e[s]);return ce(o.length===20,"nextPushId: Length should be 20."),o}})();var bu=class{constructor(e,t,i,s){this.eventType=e,this.eventRegistration=t,this.snapshot=i,this.prevName=s}getPath(){let e=this.snapshot.ref;return this.eventType==="value"?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+Xt(this.snapshot.exportVal())}},Su=class{constructor(e,t,i){this.eventRegistration=e,this.error=t,this.path=i}getPath(){return this.path}getEventType(){return"cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}};var Mu=class{constructor(e,t){this.snapshotCallback=e,this.cancelCallback=t}onValue(e,t){this.snapshotCallback.call(null,e,t)}onCancel(e){return ce(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,e)}get hasCancelCallback(){return!!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||this.snapshotCallback.userCallback!==void 0&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}};var gm=class{constructor(e,t){this._repo=e,this._path=t}cancel(){let e=new En;return sR(this._repo,this._path,e.wrapCallback(()=>{})),e.promise}remove(){_s("OnDisconnect.remove",this._path);let e=new En;return Gy(this._repo,this._path,null,e.wrapCallback(()=>{})),e.promise}set(e){_s("OnDisconnect.set",this._path),xu("OnDisconnect.set",e,this._path,!1);let t=new En;return Gy(this._repo,this._path,e,t.wrapCallback(()=>{})),t.promise}setWithPriority(e,t){_s("OnDisconnect.setWithPriority",this._path),xu("OnDisconnect.setWithPriority",e,this._path,!1),YC("OnDisconnect.setWithPriority",t);let i=new En;return rR(this._repo,this._path,e,t,i.wrapCallback(()=>{})),i.promise}update(e){_s("OnDisconnect.update",this._path),qC("OnDisconnect.update",e,this._path);let t=new En;return oR(this._repo,this._path,e,t.wrapCallback(()=>{})),t.promise}};var _m=class n{constructor(e,t,i,s){this._repo=e,this._path=t,this._queryParams=i,this._orderByCalled=s}get key(){return tt(this._path)?null:Em(this._path)}get ref(){return new hi(this._repo,this._path)}get _queryIdentifier(){let e=Ry(this._queryParams),t=Mm(e);return t==="{}"?"default":t}get _queryObject(){return Ry(this._queryParams)}isEqual(e){if(e=Ai(e),!(e instanceof n))return!1;let t=this._repo===e._repo,i=Tm(this._path,e._path),s=this._queryIdentifier===e._queryIdentifier;return t&&i&&s}toJSON(){return this.toString()}toString(){return this._repo.toString()+bA(this._path)}};var hi=class n extends _m{constructor(e,t){super(e,t,new $p,!1)}get parent(){let e=fv(this._path);return e===null?null:new n(this._repo,e)}get root(){let e=this;for(;e.parent!==null;)e=e.parent;return e}},Co=class n{constructor(e,t,i){this._node=e,this.ref=t,this._index=i}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(e){let t=new ft(e),i=Ro(this.ref,e);return new n(this._node.getChild(t),i,Ot)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(e){return this._node.isLeafNode()?!1:!!this._node.forEachChild(this._index,(i,s)=>e(new n(s,Ro(this.ref,i),Ot)))}hasChild(e){let t=new ft(e);return!this._node.getChild(t).isEmpty()}hasChildren(){return this._node.isLeafNode()?!1:!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}};function ar(n,e){return n=Ai(n),n._checkNotDeleted("ref"),e!==void 0?Ro(n._root,e):n._root}function Ro(n,e){return n=Ai(n),et(n._path)===null?$C("child","path",e,!1):Vv("child","path",e,!1),new hi(n._repo,Ht(n._path,e))}function qm(n){return n=Ai(n),new gm(n._repo,n._path)}function Jv(n,e){n=Ai(n),_s("push",n._path),xu("push",e,n._path,!0);let t=Wv(n._repo),i=mR(t),s=Ro(n,i),r=Ro(n,i),o;return e!=null?o=lr(r,e).then(()=>r):o=Promise.resolve(r),s.then=o.then.bind(o),s.catch=o.then.bind(o,void 0),s}function dl(n){return _s("remove",n._path),lr(n,null)}function lr(n,e){n=Ai(n),_s("set",n._path),xu("set",e,n._path,!1);let t=new En;return nR(n._repo,n._path,e,null,t.wrapCallback(()=>{})),t.promise}function Ym(n){n=Ai(n);let e=new Mu(()=>{}),t=new wu(e);return tR(n._repo,n,t).then(i=>new Co(i,new hi(n._repo,n._path),n._queryParams.getIndex()))}var wu=class n{constructor(e){this.callbackContext=e}respondsTo(e){return e==="value"}createEvent(e,t){let i=t._queryParams.getIndex();return new bu("value",this,new Co(e.snapshotNode,new hi(t._repo,t._path),i))}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,t){return this.callbackContext.hasCancelCallback?new Su(this,e,t):null}matches(e){return e instanceof n?!e.callbackContext||!this.callbackContext?!0:e.callbackContext.matches(this.callbackContext):!1}hasAnyCallback(){return this.callbackContext!==null}},ym=class n{constructor(e,t){this.eventType=e,this.callbackContext=t}respondsTo(e){let t=e==="children_added"?"child_added":e;return t=t==="children_removed"?"child_removed":t,this.eventType===t}createCancelEvent(e,t){return this.callbackContext.hasCancelCallback?new Su(this,e,t):null}createEvent(e,t){ce(e.childName!=null,"Child events should have a childName.");let i=Ro(new hi(t._repo,t._path),e.childName),s=t._queryParams.getIndex();return new bu(e.type,this,new Co(e.snapshotNode,i,s),e.prevName)}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,e.prevName)}matches(e){return e instanceof n?this.eventType===e.eventType&&(!this.callbackContext||!e.callbackContext||this.callbackContext.matches(e.callbackContext)):!1}hasAnyCallback(){return!!this.callbackContext}};function Zv(n,e,t,i,s){let r;if(typeof i=="object"&&(r=void 0,s=i),typeof i=="function"&&(r=i),s&&s.onlyOnce){let l=t,c=(h,u)=>{Wy(n._repo,n,a),l(h,u)};c.userCallback=t.userCallback,c.context=t.context,t=c}let o=new Mu(t,r||void 0),a=e==="value"?new wu(o):new ym(e,o);return aR(n._repo,n,a),()=>Wy(n._repo,n,a)}function fl(n,e,t,i){return Zv(n,"value",e,t,i)}function Kv(n,e,t,i){return Zv(n,"child_added",e,t,i)}_C(hi);SC(hi);var gR="FIREBASE_DATABASE_EMULATOR_HOST",vm={},_R=!1;function yR(n,e,t,i){let s=e.lastIndexOf(":"),r=e.substring(0,s),o=sp(r);n.repoInfo_=new Qh(e,o,n.repoInfo_.namespace,n.repoInfo_.webSocketOnly,n.repoInfo_.nodeAdmin,n.repoInfo_.persistenceKey,n.repoInfo_.includeNamespaceInQueryParams,!0,t),i&&(n.authTokenProvider_=i)}function vR(n,e,t,i,s){let r=i||n.options.databaseURL;r===void 0&&(n.options.projectId||Zi("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),on("Using default host for project ",n.options.projectId),r=`${n.options.projectId}-default-rtdb.firebaseio.com`);let o=Xy(r,s),a=o.repoInfo,l,c;typeof process<"u"&&process.env&&(c=process.env[gR]),c?(l=!0,r=`http://${c}?ns=${a.namespace}`,o=Xy(r,s),a=o.repoInfo):l=!o.repoInfo.secure;let h=s&&l?new ys(ys.OWNER):new Pp(n.name,n.options,e);JC("Invalid Firebase Database URL",o),tt(o.path)||Zi("Database URL must point to the root of a Firebase Database (not including a child path).");let u=bR(a,n,h,new Ip(n,t));return new xm(u,n)}function xR(n,e){let t=vm[e];(!t||t[n.key]!==n)&&Zi(`Database ${e}(${n.repoInfo_}) has already been deleted.`),lR(n),delete t[n.key]}function bR(n,e,t,i){let s=vm[e.name];s||(s={},vm[e.name]=s);let r=s[n.toURLString()];return r&&Zi("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call."),r=new mm(n,_R,t,i),s[n.toURLString()]=r,r}var xm=class{constructor(e,t){this._repoInternal=e,this.app=t,this.type="database",this._instanceStarted=!1}get _repo(){return this._instanceStarted||(QC(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new hi(this._repo,dt())),this._rootInternal}_delete(){return this._rootInternal!==null&&(xR(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){this._rootInternal===null&&Zi("Cannot call "+e+" on a deleted database.")}};function jv(n=cy(),e){let t=oy(n,"database").getImmediate({identifier:e});if(!t._instanceStarted){let i=O0("database");i&&SR(t,...i)}return t}function SR(n,e,t,i={}){n=Ai(n),n._checkNotDeleted("useEmulator");let s=`${e}:${t}`,r=n._repoInternal;if(n._instanceStarted){if(s===n._repoInternal.repoInfo_.host&&mo(i,r.repoInfo_.emulatorOptions))return;Zi("connectDatabaseEmulator() cannot initialize or alter the emulator configuration after the database instance has started.")}let o;if(r.repoInfo_.nodeAdmin)i.mockUserToken&&Zi('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),o=new ys(ys.OWNER);else if(i.mockUserToken){let a=typeof i.mockUserToken=="string"?i.mockUserToken:F0(i.mockUserToken,n.app.options.projectId);o=new ys(a)}sp(e)&&X0(e),yR(r,s,i,o)}function MR(n){HT(ly),Va(new qi("database",(e,{instanceIdentifier:t})=>{let i=e.getProvider("app").getImmediate(),s=e.getProvider("auth-internal"),r=e.getProvider("app-check-internal");return vR(i,s,r,t)},"PUBLIC").setMultipleInstances(!0)),gs(dy,fy,n),gs(dy,fy,"esm2020")}var wR={".sv":"timestamp"};function Qv(){return wR}var bm=class{constructor(e,t){this.committed=e,this.snapshot=t}toJSON(){return{committed:this.committed,snapshot:this.snapshot.toJSON()}}};function $m(n,e,t){if(n=Ai(n),_s("Reference.transaction",n._path),n.key===".length"||n.key===".keys")throw"Reference.transaction failed: "+n.key+" is a read-only object.";let i=t?.applyLocally??!0,s=new En,r=(a,l,c)=>{let h=null;a?s.reject(a):(h=new Co(c,new hi(n._repo,n._path),Ot),s.resolve(new bm(l,h)))},o=fl(n,()=>{});return cR(n._repo,n._path,e,r,o,i),s.promise}nr.prototype.simpleListen=function(n,e){this.sendRequest("q",{p:n},e)};nr.prototype.echo=function(n,e){this.sendRequest("echo",{d:n},e)};MR();var ex={apiKey:"AIzaSyBhQaR8YuG4CovQgFBaPKd2nZSO7ZjP0PY",authDomain:"taekwondo-wordgame.firebaseapp.com",databaseURL:"https://taekwondo-wordgame-default-rtdb.asia-southeast1.firebasedatabase.app",projectId:"taekwondo-wordgame",storageBucket:"taekwondo-wordgame.firebasestorage.app",messagingSenderId:"376591184218",appId:"1:376591184218:web:d4a4ee50773e787e300363"};var Do=class{constructor(){this.id=Math.random().toString(36).slice(2,10),this.off=0,this.subs=[]}init(){this.db||(this.db=jv(yp(ex,"yasik")),fl(ar(this.db,".info/serverTimeOffset"),e=>this.off=e.val()||0),fl(ar(this.db,".info/connected"),e=>{this.on=!!e.val(),this.onConn&&this.onConn(this.on)}))}p(e){return ar(this.db,"yasik/shops/"+this.code+(e?"/"+e:""))}now(){return Date.now()+this.off}async exists(e){return this.init(),(await Ym(ar(this.db,"yasik/shops/"+e+"/made"))).exists()}async create(){this.init();for(let e=0;e<30;e++){let t=String(1e3+Math.floor(Math.random()*9e3));if((await $m(ar(this.db,"yasik/shops/"+t+"/made"),s=>s?void 0:Date.now())).committed)return t}throw Error("full")}async enter(e){this.init(),this.code=e;let t=this.id,i=this.now(),s=async r=>{let o=await $m(this.p(r),a=>a&&a.id!==t&&i-(a.at||0)<14e3?void 0:{id:t,at:i});return o.committed&&o.snapshot.val()?.id===t};for(let r of["host","guest"])if(await s(r))return this.role=r,await qm(this.p(r)).remove(),this.beat=setInterval(()=>lr(this.p(r),{id:t,at:Qv()}).catch(()=>{}),4e3),r;return null}async load(){return(await Ym(this.p("save"))).val()}picks(e){lr(ar(this.db,"yasik/sfxpick/"+this.id),e).catch(()=>{})}save(e){return lr(this.p("save"),JSON.stringify(e)).catch(()=>{})}send(e,t){lr(this.p(e),t).catch(()=>{})}cmd(e){Jv(this.p("cmd"),JSON.stringify(e))}watch(e,t){this.subs.push(fl(this.p(e),i=>t(i.val())))}cmds(e){dl(this.p("cmd")),this.subs.push(Kv(this.p("cmd"),t=>{let i=t.val();dl(t.ref);try{e(JSON.parse(i))}catch(s){console.warn(s)}}))}async leave(){if(clearInterval(this.beat),this.subs.forEach(e=>e()),this.subs=[],this.role){let e=this.role;this.role=null,await qm(this.p(e)).cancel().catch(()=>{}),await dl(this.p(e)).catch(()=>{}),e==="guest"&&await dl(this.p("in")).catch(()=>{})}}};var Ve=n=>document.querySelector(n),qt=n=>{let e=document.createElement("template");return e.innerHTML=n.trim(),e.content.firstChild},No=n=>String(n).replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),fn=n=>Math.round(n).toLocaleString("ko-KR"),Yt={g(n,e){try{let t=localStorage.getItem("yasik_"+n);return t==null?e:JSON.parse(t)}catch{return e}},s(n,e){try{localStorage.setItem("yasik_"+n,JSON.stringify(e))}catch{}}},Xe={look:Yt.g("look",null),coin:Yt.g("coin",1500),own:Yt.g("own",{}),name:Yt.g("name",""),code:Yt.g("code",""),mute:Yt.g("mute",0)},ye,we=null,pt="h",Cn="title",Ue=null,dn=null,Ne=null,Gt={};var ax=0,zu=0,ng="",hr=!0,Jm=0,Vu=0,tx="",TR=null,pl=new URLSearchParams(location.search).get("r"),ig={pour:"\uBC18\uC8FD \uBD93\uAE30",fill:"\uC18D \uB123\uAE30",flip:"\uB4A4\uC9D1\uAE30",sizzle:"\uAD7D\uB294 \uC18C\uB9AC",bag:"\uBD09\uD22C \uC7A1\uAE30",drop:"\uBD95\uC5B4\uBE75 \uB2F4\uAE30",cash:"\uB3C8 \uBC1B\uAE30",take:"\uC9D1\uAE30",put:"\uB193\uAE30",broth:"\uC5B4\uBB35 \uAC74\uC9C0\uAE30"},yl=Yt.g("sfx",{}),ku=n=>yl[n]||1,Me={b:{},init(){if(this.c)return;let n=window.AudioContext||window.webkitAudioContext;if(n){this.c=new n,this.g=this.c.createGain(),this.g.gain.value=Xe.mute&1?0:1,this.g.connect(this.c.destination);for(let e in ig)for(let t=1;t<=3;t++)this.load(e+"_"+t);for(let e of["tss","scrape","bin","ding","warn","bell","bad","step_1","step_2","step_3","ui","el_pop","el_spark1","el_lvup1","el_win3","el_lose2"])this.load(e);this.bgm(this.want||"town")}},load(n){fetch("s/"+n+".mp3").then(e=>e.arrayBuffer()).then(e=>this.c.decodeAudioData(e)).then(e=>{this.b[n]=e,n==="sizzle_"+ku("sizzle")&&this.setSiz()}).catch(()=>{})},setSiz(){let n="sizzle_"+ku("sizzle");this.b[n]&&(this.siz&&(this.siz.gain.value=0,this.siz.disconnect()),this.siz=this.loop(n))},k(n,e=1,t=1,i=0){this.p(n+"_"+ku(n),e,t,i)},loop(n){let e=this.c.createBufferSource(),t=this.c.createGain();return e.buffer=this.b[n],e.loop=!0,t.gain.value=0,e.connect(t),t.connect(this.g),e.start(),t},p(n,e=1,t=1,i=0){if(!this.c||!this.b[n])return;let s=this.c.createBufferSource(),r=this.c.createGain();s.buffer=this.b[n],s.playbackRate.value=t,r.gain.value=e,s.connect(r),r.connect(this.g),s.start(this.c.currentTime+i)},bgm(n){this.want=n,this.c&&this.cur!==n&&(this.cur=n,this.m&&this.m.pause(),this.m=new Audio("s/"+n+".mp3"),this.m.loop=!0,this.m.volume=.22,Xe.mute&2||this.m.play().catch(()=>{this.cur=""}))},mute(n){Xe.mute=n,Yt.s("mute",n),this.g&&(this.g.gain.value=n&1?0:1),this.m&&(n&2?this.m.pause():this.m.play().catch(()=>{}))}};addEventListener("pointerdown",()=>{Me.init(),Me.c&&Me.c.state==="suspended"&&Me.c.resume()},!0);document.addEventListener("visibilitychange",()=>{Me.m&&(document.hidden?Me.m.pause():!(Xe.mute&2)&&Me.m.play().catch(()=>{})),Me.c&&(document.hidden?Me.c.suspend():Me.c.resume())});var Sl=()=>Me.p("ui",.8),nx,bn=n=>{let e=Ve("#toast");e.textContent=n,e.classList.add("on"),clearTimeout(nx),nx=setTimeout(()=>e.classList.remove("on"),1500)},Bu=(n,e)=>{let t=Ve("#banner");t.innerHTML=No(n)+(e?`<small>${No(e)}</small>`:""),t.classList.remove("on"),t.offsetWidth,t.classList.add("on")},Kt=n=>{let e=Ve("#ui");return e.replaceChildren(...n?[].concat(n):[]),e},Mt=(n,e,t)=>n.querySelectorAll(e).forEach(i=>i.addEventListener("click",s=>{Sl(),t(i,s)})),AR=(n,e="")=>`<span class="ic ${e}"><img alt="" src="${Gt[n]||""}">${n==="fish:bean"?"<u>\uD325</u>":n==="fish:custard"?'<u class="c">\uC288</u>':""}</span>`;function ur(){Cn="title",qu(),ye.setView("title"),Me.bgm("town");let n=Xe.name||"\uC0AC\uC7A5\uB2D8";lx();let e=qt(`<div class="title"><div class="logo"><b>\uC57C\uC2DD\uACE8\uBAA9</b><span>\uB458\uC774\uC11C \uC5EC\uB294 \uBD95\uC5B4\uBE75 \uD3EC\uC7A5\uB9C8\uCC28</span></div><div class="m">
   ${Xe.code?`<button class="btn" id="co">\uC6B0\uB9AC \uAC00\uAC8C \uB4E4\uC5B4\uAC00\uAE30 (${No(Xe.code)})</button><div class="rw"><button class="btn w" id="jn">\uB2E4\uB978 \uBC88\uD638</button><button class="btn w" id="so">\uD63C\uC790 \uD558\uAE30</button></div>`:'<button class="btn" id="mk">\uB458\uC774 \uD558\uAE30</button><div class="rw"><button class="btn w" id="jn">\uBC88\uD638\uB85C \uB4E4\uC5B4\uAC00\uAE30</button><button class="btn w" id="so">\uD63C\uC790 \uD558\uAE30</button></div>'}
   <button class="btn y" id="dr">\uB0B4 \uCE90\uB9AD\uD130 \uAFB8\uBBF8\uAE30</button></div></div>`);Kt(e),Mt(e,"#mk",CR),Mt(e,"#co",()=>Xu(Xe.code)),Mt(e,"#jn",RR),Mt(e,"#so",()=>IR()),Mt(e,"#dr",()=>_x(ur))}function lx(){let n=Pl("bung",null);pr(n,"h",Xe.look||fo(0),""),pr(n,"g",TR||fo(Xe.look&&Xe.look.hair==="bob"?0:1),""),n.players.h.x=3,n.players.h.y=1.45,n.players.g.x=4.05,n.players.g.y=1.45;for(let e of Object.values(n.players))e.dy=-1;n.players.h.hold={k:"bag",c:["fish:bean","fish:bean"]},n.demo=1,n.cust=[{id:1,slot:0,o:["fish:bean"],p:9,pm:10,st:"wait",t:0,v:7},{id:2,slot:2,o:["fish:bean"],p:9,pm:10,st:"wait",t:0,v:31}],n.phase="demo",we=n,pt="h",Ne=null}async function CR(){try{bn("\uAC00\uAC8C \uC790\uB9AC \uC54C\uC544\uBCF4\uB294 \uC911"),Ue=new Do;let n=await Ue.create();Xe.code=n,Yt.s("code",n),await Xu(n)}catch(n){console.warn(n),bn("\uC11C\uBC84\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694"),Ue=null}}function RR(){let n="",e=qt(`<div class="mid board"><h2>\uAC00\uAC8C \uBC88\uD638 4\uC790\uB9AC</h2><div class="paper"><div class="code">----</div><div class="keys">${[1,2,3,4,5,6,7,8,9,"\uC9C0\uC6B0\uAE30",0,"\uC785\uC7A5"].map(t=>`<button class="btn ${t==="\uC785\uC7A5"?"":"w"} s" data-k="${t}">${t}</button>`).join("")}</div></div><div class="row"><button class="btn w s" id="bk">\uB4A4\uB85C</button></div></div>`);Kt(e),Mt(e,"[data-k]",async t=>{let i=t.dataset.k;if(i==="\uC9C0\uC6B0\uAE30")n=n.slice(0,-1);else if(i==="\uC785\uC7A5"){if(n.length<4)return bn("\uBC88\uD638 4\uC790\uB9AC\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694");let s=new Do;try{if(!await s.exists(n))return bn("\uC5C6\uB294 \uAC00\uAC8C \uBC88\uD638\uC608\uC694")}catch{return bn("\uC11C\uBC84\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694")}return Xe.code=n,Yt.s("code",n),Xu(n)}else n.length<4&&(n+=i);e.querySelector(".code").textContent=n.padEnd(4,"-")}),Mt(e,"#bk",ur)}var cx=()=>({money:0,open:["bung"],shops:{}});async function Xu(n){try{Ue=Ue||new Do;let e=await Ue.enter(n);if(!e)return bn("\uC774\uBBF8 \uB450 \uBA85\uC774 \uB4E4\uC5B4\uC640 \uC788\uC5B4\uC694"),Ue=null,ur();if(e==="host"){let t=await Ue.load();dn=t?JSON.parse(t):cx(),PR(n)}else NR(n)}catch(e){console.warn(e),bn("\uC11C\uBC84\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694"),Ue=null,ur()}}function IR(){Ue=null,dn=Yt.g("solo",null)||cx(),rg()}var sg=[["bung","\uBD95\uC5B4\uBE75 \uD3EC\uC7A5\uB9C8\uCC28","mold",0],["tang","\uD0D5\uD6C4\uB8E8","tang",15e4],["cafe","\uCE74\uD398","cafe",4e5],["burger","\uD584\uBC84\uAC70","burger",8e5],["pizza","\uD53C\uC790","pizza",15e5]];function rg(){Cn="map",ye.setView("title"),lx();let n=dn.money,e=qt(`<div class="mid board"><h2>\uC57C\uC2DD\uACE8\uBAA9 \uAC00\uAC8C</h2><div class="shops">${sg.map(([t,i,s,r],o)=>{let a=dn.open.includes(t),l=!a&&dn.open.includes(sg[o-1][0]),c=dn.shops[t];return`<button class="shop ${a?"":"lk"}" data-s="${a?t:""}"><img alt="" src="${Gt[s]}"><span><b>${i}</b><small>${a?c?c.day+"\uC77C\uC9F8 \uC601\uC5C5 \uC911":"\uC0C8\uB85C \uBB38 \uC5F4\uAE30":fn(r)+"\uC6D0 \uBAA8\uC73C\uBA74 \uAC1C\uC5C5"}</small>${l?`<span class="svb" style="display:block"><i style="width:${Math.min(100,n/r*100)}%"></i></span>`:""}</span><em>${a?"\uC601\uC5C5":"\uC900\uBE44 \uC911"}</em></button>`}).join("")}</div>
    <p class="dim2" style="color:var(--cr2);margin-top:11px">\uAC00\uC9C4 \uB3C8 ${fn(n)}\uC6D0</p><div class="row"><button class="btn w s" id="bk">\uB4A4\uB85C</button></div></div>`);Kt(e),Mt(e,".shop",t=>t.dataset.s?hx(t.dataset.s):bn("\uB2E4\uC74C\uC5D0 \uC5F4\uB9B4 \uAC00\uAC8C\uC608\uC694. \uB3C8\uC740 \uACC4\uC18D \uC313\uC5EC\uC694")),Mt(e,"#bk",async()=>{Ue&&(await Ue.leave(),Ue=null),ur()})}function hx(n){let e=dn.shops[n],t=Pl(n,e?{...e,money:dn.money}:null);t.money=dn.money,we=t,pt="h",pr(t,"h",Xe.look,Xe.name||"\uC0AC\uC7A5\uB2D8"),e&&e.pick&&(t.phase="pick",t.pick=e.pick),LR()}function PR(n){pt="h",hx(dn.shops&&dn.last||"bung"),Ue.watch("hello",e=>{if(e&&we&&!we.demo){let t=JSON.parse(e);t.id!==Zm&&(Zm=t.id,we.players.g&&Dl(we,"g")),!we.players.g?(pr(we,"g",t.look,t.name),DR("g"),Bu(t.name+" \uB3C4\uCC29","\uAC19\uC774 \uC7A5\uC0AC \uC2DC\uC791"),Me.p("bell",1),we.ready={},sn=""):(we.players.g.look=t.look,we.players.g.name=t.name)}}),Ue.watch("guest",e=>{!e&&we&&we.players.g?(clearTimeout(vl),vl=setTimeout(()=>{we&&we.players.g&&(Dl(we,"g"),Zm=null,bn("\uC0C1\uB300\uAC00 \uB098\uAC14\uC5B4\uC694"),sn="")},3500)):clearTimeout(vl)}),Ue.watch("in",e=>{let t=we&&we.players.g;if(!t||!e)return;let i=e.split("|");t.x=+i[0],t.y=+i[1],t.dx=+i[2],t.dy=+i[3],t.mv=+i[4],t.act=+i[5],t.tk=i[6]||null}),Ue.cmds(e=>og(e,"g")),Ue.send("hello",null)}var Zm=null,vl,sn="";function DR(n){let e=we.players[n];for(let[t,i]of[[4.5,2.5],[3.5,1.5],[1.5,2.5],[5.5,2.5],[3.5,4.5],[1.5,4.5]])if(!Jn(we,Math.floor(t),Math.floor(i))){e.x=t,e.y=i;return}}function NR(n){pt="g",we=null,Cn="wait",Vu=performance.now(),ye.setView("play"),Kt(qt('<div class="mid board"><h2>\uAC00\uAC8C\uB85C \uAC00\uB294 \uC911</h2></div>'));let e=()=>Ue&&Ue.send("hello",JSON.stringify({id:Ue.id,look:Xe.look,name:Xe.name||"\uC5EC\uBCF4",t:Date.now()%1e6}));e(),Ue.hello=e,Ue.watch("st",t=>{if(!t)return;let i;try{i=JSON.parse(t)}catch{return}Vu=performance.now();let s=!we;if(we=i,!i.players.g){we=s?null:i,performance.now()-(Ue.hT||0)>1200&&(Ue.hT=performance.now(),e());return}(s||!Ne)&&(Ne={...i.players.g},zu=i.evn,Cn="play",ux())}),Ue.watch("host",t=>{clearTimeout(vl),t||(vl=setTimeout(async()=>{if(!Ue||Ue.role!=="guest")return;bn("\uC0C1\uB300\uAC00 \uB098\uAC00\uC11C \uAC00\uAC8C\uB97C \uC774\uC5B4\uBC1B\uC544\uC694");let i=Ue.code;await Ue.leave(),Ue=null,qu(),Xu(i)},5e3))})}function LR(){Ne=we.players[pt],Cn="play",zu=we.evn,ux()}function ux(){ye.setView("play"),Ve("#tools").hidden=!1,Ve("#pad").hidden=!1,sn="",ng=we.phase,Kt()}function qu(){Ve("#hud").hidden=Ve("#tools").hidden=Ve("#pad").hidden=Ve("#coach").hidden=!0,we&&!we.demo&&pt==="h"&&Yu(),we=null,Ne=null,Ve("#ov").replaceChildren(),Ml.clear(),Me.siz&&(Me.siz.gain.value=0)}async function OR(){let n=Ue,e=!n;qu(),n&&(Ue=null,await n.leave()),e?rg():ur()}function Yu(){!we||we.demo||pt!=="h"||(dn.money=we.money,dn.last=we.shop,dn.shops[we.shop]=Zu(we),Ue?Ue.save(dn):Yt.s("solo",dn))}function og(n,e){if(!we||we.demo)return;let t=we.players[e];if(!t)return;let i=we.phase;switch(n.k){case"grab":n.x!=null&&e!==pt&&(t.x=n.x,t.y=n.y,t.dx=n.dx,t.dy=n.dy),td(we,e,n.tk);break;case"drop":e!==pt&&n.x!=null&&(t.x=n.x,t.y=n.y,t.dx=n.dx,t.dy=n.dy),Pi(we,e);break;case"ready":sd(we,e);break;case"buy":rd(we,n.t);break;case"pick":od(we,n.c);break;case"next":ad(we);break;case"emo":gt(we,"emo",{x:t.x,y:t.y,id:e});break}(i!==we.phase||n.k==="buy"||n.k==="grab"&&i==="prep")&&Yu(),Hu=1}var ji=n=>{pt==="h"?og(n,"h"):Ue&&Ue.cmd(n)},Hu=0,an={},lt={x:0,y:0,id:null,cx:0,cy:0},xl=0,Gu=0,xn=null,ml=0,gl=0,Km=0;addEventListener("keydown",n=>{n.target.tagName!=="INPUT"&&(an[n.code]||((n.code==="Space"||n.code==="KeyJ")&&(xl=1),["KeyE","KeyK","ShiftLeft","ShiftRight"].includes(n.code)&&(FR(),we&&we.shop==="bung"&&(Gu=1))),an[n.code]=1,(n.code.startsWith("Arrow")||n.code==="Space")&&n.preventDefault())});addEventListener("keyup",n=>{an[n.code]=0});addEventListener("blur",()=>{for(let n in an)an[n]=0;mx(),ax=0});var dx=0,FR=()=>{dx=performance.now()+280},Wu=Ve("#pad"),bl=Ve("#stick"),fx=bl.firstElementChild;Wu.addEventListener("pointerdown",n=>{if(!(n.target.closest("button")||lt.id!=null)){lt.id=n.pointerId,lt.cx=lt.sx=n.clientX,lt.cy=lt.sy=n.clientY,lt.t=performance.now(),lt.mv=0;try{Wu.setPointerCapture(n.pointerId)}catch{}bl.style.left=n.clientX-62+"px",bl.style.top=n.clientY-62+"px",bl.style.bottom="auto",px(n)}});function px(n){if(lt.mv=Math.max(lt.mv||0,Math.hypot(n.clientX-lt.sx,n.clientY-lt.sy)),lt.mv<9)return;xn=null;let e=n.clientX-lt.cx,t=n.clientY-lt.cy,i=Math.hypot(e,t),s=46;i>s&&(e*=s/i,t*=s/i,lt.cx+=(n.clientX-lt.cx-e)*.25,lt.cy+=(n.clientY-lt.cy-t)*.25),lt.x=e/s,lt.y=t/s,fx.style.transform=`translate(${e}px,${t}px)`}Wu.addEventListener("pointermove",n=>{n.pointerId===lt.id&&px(n)});function mx(){lt.id=null,lt.x=lt.y=0,fx.style.transform="",bl.style.cssText=""}for(let n of["pointerup","pointercancel"])Wu.addEventListener(n,e=>{if(e.pointerId===lt.id){let t=n==="pointerup"&&(lt.mv||0)<9&&performance.now()-lt.t<350;mx(),t&&kR(e.clientX,e.clientY)}});function UR(n,e,t,i,s){let r=[Math.floor(e.x),Math.floor(e.y)],o=[r],a={[r]:null},l=null;for(;o.length;){let h=o.shift();if(s?Math.abs(h[0]-t)+Math.abs(h[1]-i)===1:h[0]===t&&h[1]===i){l=h;break}for(let[u,d]of[[1,0],[-1,0],[0,1],[0,-1]]){let f=[h[0]+u,h[1]+d];f in a||Jn(n,f[0],f[1])||(a[f]=h,o.push(f))}}if(!l)return null;let c=[l];for(;a[c[0]];)c.unshift(a[c[0]]);return c.slice(1).map(h=>[h[0]+.5,h[1]+.5])}function kR(n,e){let t=we;if(!t||t.demo||!Ne||!["open","prep"].includes(t.phase)||["out","help"].includes(sn))return;let[i,s]=ye.pick(n,e,t),r=Math.floor(i),o=Math.floor(s);if(r<0||o<0||r>=Qt||o>=Dt)return;let a=r+","+o,l=!!t.tiles[a],c=t.phase==="prep"&&t.players[pt]?.lift,h=(t.floor||[]).find(d=>Math.hypot(d.x-i,d.y-s)<.6),u=UR(t,Ne,r,o,l||!!c);u&&(xn={p:u,k:l||c?a:null,fl:!!h,t:0},ye.mark(r,o),Me.p("ui",.35))}var gx=(n,e,t)=>{n.addEventListener("pointerdown",i=>{i.preventDefault(),n.classList.add("dn"),e(),navigator.vibrate&&navigator.vibrate(8)});for(let i of["pointerup","pointercancel","pointerleave"])n.addEventListener(i,()=>{n.classList.remove("dn"),t&&t()})};gx(Ve("#bGrab"),()=>xl=1);gx(Ve("#bAct"),()=>Gu=1);Ve("#bLove").addEventListener("click",()=>{let n=performance.now();n<(lt.lv||0)||(lt.lv=n+900,ji({k:"emo"}))});Ve("#bSnd").addEventListener("click",()=>{Sl();let n=qt(`<div class="mid board"><h2>\uC18C\uB9AC</h2><div class="row" style="margin:0 0 10px"><button class="btn s" data-m="2"></button><button class="btn s" data-m="1"></button></div><div class="paper sfx">${Object.keys(ig).map(t=>`<div><span>${ig[t]}</span>${[1,2,3].map(i=>`<button data-k="${t}" data-i="${i}">${i}</button>`).join("")}</div>`).join("")}</div><div class="row"><button class="btn s" id="n">\uB2EB\uAE30</button></div></div>`);Kt(n),sn="help";let e=()=>{n.querySelectorAll("[data-m]").forEach(t=>{let i=!(Xe.mute&+t.dataset.m);t.textContent=(t.dataset.m==="2"?"\uBC30\uACBD\uC74C\uC545 ":"\uD6A8\uACFC\uC74C ")+(i?"\uCF1C\uC9D0":"\uAEBC\uC9D0"),t.classList.toggle("w",!i)}),n.querySelectorAll("[data-k]").forEach(t=>t.classList.toggle("on",ku(t.dataset.k)==t.dataset.i))};e(),n.querySelectorAll("[data-m]").forEach(t=>t.onclick=()=>{Me.mute(Xe.mute^+t.dataset.m),Sl(),e()}),n.querySelectorAll("[data-k]").forEach(t=>t.onclick=()=>{let i=t.dataset.k;yl[i]=+t.dataset.i,Yt.s("sfx",yl),i==="sizzle"?(Me.setSiz(),Me.p("sizzle_"+yl[i],1)):Me.k(i,1),e(),Ue&&Ue.db&&Ue.picks(yl)}),Mt(n,"#n",()=>{Kt(),sn=""})});Ve("#bOut").addEventListener("click",()=>{Sl();let n=qt('<div class="mid board"><h2>\uC7A5\uC0AC\uB97C \uBA48\uCD9C\uAE4C\uC694</h2><div class="paper dim2">\uADF8\uB0A0 \uC7A5\uC0AC\uB294 \uCC98\uC74C\uBD80\uD130 \uB2E4\uC2DC \uD574\uC694.<br>\uB3C8\uACFC \uBC30\uCE58\uB294 \uADF8\uB300\uB85C \uB0A8\uC544\uC694.</div><div class="row"><button class="btn" id="y">\uB098\uAC00\uAE30</button><button class="btn w" id="n">\uACC4\uC18D \uD558\uAE30</button></div></div>');Kt(n),sn="out",Mt(n,"#y",OR),Mt(n,"#n",()=>{Kt(),sn=""})});Ve("#bHelp").addEventListener("click",()=>{Sl();let e=qt(`<div class="mid board"><h2>\uBD95\uC5B4\uBE75 \uAD7D\uB294 \uC21C\uC11C</h2><div class="paper help">${[["batter","\uBC18\uC8FD \uC8FC\uC804\uC790\uB97C \uB4E4\uACE0 \uBE48 \uD2C0\uC5D0 \uBD93\uAE30"],["bean","\uD325\uC774\uB098 \uC288\uD06C\uB9BC\uC744 \uB123\uAE30"],["batter","\uBC18\uC8FD\uC744 \uD55C \uBC88 \uB354 \uBD80\uC5B4 \uB36E\uAE30"],["mold","\uB2E4 \uC775\uC73C\uBA74 \uB20C\uB7EC\uC11C \uB4A4\uC9D1\uAE30"],["bag","\uBD09\uD22C\uB97C \uB4E4\uACE0 \uC8FC\uBB38\uD55C \uB9CC\uD07C \uB2F4\uAE30"],["coin","\uC190\uB2D8 \uC55E\uC5D0\uC11C \uC8FC\uAE30 \uBC84\uD2BC"],["heart","\uC0C1\uB300 \uC55E\uC5D0\uC11C \uBB3C\uAC74\uC744 \uAC74\uB124\uBA74 \uB458\uC774 \uBC88 \uD301"]].map(t=>`<div><img alt="" src="${Gt[t[0]]}"><span>${t[1]}</span></div>`).join("")}</div><div class="row"><button class="btn y s" id="co">\uD654\uC0B4\uD45C \uB3C4\uC6B0\uBBF8 ${hr?"\uB044\uAE30":"\uCF1C\uAE30"}</button><button class="btn s" id="n">\uB2EB\uAE30</button></div></div>`);Kt(e),sn="help",Mt(e,"#co",t=>{hr=!hr,t.textContent="\uD654\uC0B4\uD45C \uB3C4\uC6B0\uBBF8 "+(hr?"\uB044\uAE30":"\uCF1C\uAE30")}),Mt(e,"#n",()=>{Kt(),sn=""})});var Ml=new Map;function jm(n,e,t,i,s){let r=Ml.get(n);return r||(r=e(),Ml.set(n,r),Ve("#ov").append(r)),r.style.transform=`translate(${t.toFixed(1)}px,${i.toFixed(1)}px)`,s.add(n),r}var Fn=(n,e,t,i)=>{n["_"+e]!==t&&(n["_"+e]=t,i(t))},cr=0,ix=n=>{let e=new Map;return[...n].sort().forEach(t=>e.set(t,(e.get(t)||0)+1)),[...e]};function BR(n){let e=new Set,t=we,i=ye.w>900?46:ye.w<430?36:40;if(t&&!t.demo&&Cn==="play"){let r=t.players[pt]?.hold;for(let o of t.cust){if(o.st!=="wait")continue;let a=wn(Qi[o.slot]+.5),[l,c]=ye.screen(a,1.32,-3.62),h=o.p/o.pm,u=jm("o"+o.id,()=>qt(`<div class="ord"><div style="--is:${i}px"><span class="r">${ix(o.o).map(([f,m])=>`<span class="g">${AR(f)}<b>${m>1?"\xD7"+m:""}</b></span>`).join("")}</span><span class="pt"><i></i></span></div></div>`),Math.max(46,Math.min(ye.w-46,l)),Math.max(i+22,c),e);u.querySelector(".pt i").style.transform=`scaleX(${Math.max(0,h)})`,Fn(u,"f",h<.25?"low":h<.55?"mid":"",f=>u.className="ord "+f);let d=r&&r.k==="bag"?[...r.c].sort().join():"";Fn(u,"g",d,()=>{let f=d?d.split(","):[];ix(o.o).forEach(([m,_],g)=>{u.querySelectorAll(".g")[g].classList.toggle("got",f.filter(p=>p===m).length>=_)})})}if(t.phase==="open")for(let o in t.tiles){let a=t.tiles[o];if(a.t!=="mold")continue;let l=null,c="",h=0,u="",d="",f=a.f==="bean"?"\uD325":a.f?"\uC288":"";if(a.st==="a"||a.st==="b"?(l=a.p,c="#5fae57",u=f):a.st==="flip"?(d="\uB4A4\uC9D1\uAE30",h=a.p>.55):a.st==="done"?(l=1-a.p,c=a.p>.55?"#e33d2b":"#f5b93b",h=a.p>.55,u=f):a.st==="burnt"?a.p>0?(l=a.p,c="#f5b93b"):d="\uD0D4\uC5B4\uC694":a.st==="fill"&&(d="\uBC18\uC8FD \uB36E\uAE30"),l==null&&!d)continue;let[m,_]=o.split(",").map(Number),[g,p]=d?ye.tileXY(o,.95):ye.screen(wn(m+.5),.42,oi(_+1)),b=jm("r"+o+(d?"L":""),()=>qt(`<div class="ring ${d?"lab":""}"><div><b></b><span></span></div></div>`),g,p,e);if(d)Fn(b,"t",d,x=>b.querySelector("span").textContent=x);else{let x=b.firstChild;x.style.setProperty("--p",(l*100).toFixed(1)),Fn(b,"c",c,y=>x.style.setProperty("--c",y)),Fn(b,"t",u,y=>b.querySelector("b").textContent=y)}b.classList.toggle("hot",!!h)}if(Object.keys(t.players).length>1)for(let o in t.players){let a=ye.people.get(o);if(!a)continue;let[l,c]=ye.screen(wn(a.x),1.42,oi(a.y)),h=jm("n"+o,()=>qt('<div class="nm"><span></span></div>'),l,c,e);Fn(h,"t",t.players[o].name,u=>h.firstChild.textContent=u)}}for(let[r,o]of Ml)e.has(r)||(o.remove(),Ml.delete(r));let s=Cn==="play"&&t&&t.phase==="open";if(Ve("#hud").hidden=!s,s){Fn(Uu,"d",t.day,l=>Ve("#dayN").textContent=l+"\uC77C\uC9F8"),Ve("#clock i").style.width=Math.min(100,t.time/st.dayLen*100)+"%",cr+=(t.rev-cr)*(1-Math.pow(.002,n)),Math.abs(t.rev-cr)<6&&(cr=t.rev),Ve("#rev").textContent=fn(cr);let r=t.tg0||(t.tg0=mr(t)),o=mr(t);Ve("#goal i").style.width=Math.min(100,cr/o*100)+"%",Fn(Uu,"t",o,l=>Ve("#goalT").textContent="\uBAA9\uD45C "+fn(l)),Fn(Uu,"l",t.lost,l=>Ve("#lives").innerHTML=[0,1,2].map(c=>`<img alt="" src="${Gt.fish}" class="${c>=3-l?"x":""}">`).join("")),Fn(Uu,"c",t.combo,l=>Ve("#combo").textContent=l>1?l+" \uCF64\uBCF4":"");let a=Object.keys(t.players).length>1;Ve("#love").hidden=!a,Ve("#love i").style.width=(t.loveT>0?t.loveT/st.loveTime*100:t.love)+"%",Ve("#love").classList.toggle("max",t.loveT>0)}}var Uu={},sx=(n,e,t,i="")=>{let s=qt(`<div class="fly ${i}">${t}</div>`);s.style.left=n+"px",s.style.top=e+"px",Ve("#ov").append(s),setTimeout(()=>s.remove(),1300)};function zR(){if(!(!we||!we.ev))for(let n of we.ev){if(n.n<=zu)continue;zu=n.n;let e=!n.id||n.id===pt,t=e?1:.55,i=n.x!=null?wn(n.x):0,s=n.y!=null?oi(n.y):0,r=n.x!=null?Math.floor(n.x)+","+Math.floor(n.y):null,o=()=>{let a=ye.tiles.get(r);a&&(a.pop=1)};switch(n.k){case"take":Me.k("take",t),o();break;case"put":Me.k("put",t),o();break;case"give":Me.k("take",1),Me.p("el_pop",.5,1,.05),ye.heart(i,s);break;case"bag":Me.k("bag",t),o();break;case"drop":Me.k("drop",t,.96+Math.random()*.08),o();break;case"broth":Me.k("broth",t),o();break;case"pour":Me.k("pour",t),o();for(let a=0;a<3;a++)ye.puff(i,.7,s,{op:.4});break;case"plop":Me.k("fill",t),o();break;case"cover":Me.k("pour",t,1.06),Me.k("flip",.45*t,1.1,.75),o();for(let a=0;a<4;a++)ye.puff(i,.7,s,{op:.45});break;case"flip":Me.k("flip",t),o();for(let a=0;a<5;a++)ye.puff(i,.8,s,{op:.5,v:.9});break;case"ding":case"done":Me.p("ding",.8,n.k==="done"?1.12:1);for(let a=0;a<4;a++)ye.puff(i,.8,s,{op:.5});break;case"warn":Me.p("warn",.9);break;case"burnt":Me.p("tss",.9,.75);for(let a=0;a<8;a++)ye.puff(i,.8,s,{c:"#3a3440",op:.7,sz:.5});break;case"scraped":Me.p("scrape",t);break;case"bin":Me.p("bin",t);break;case"bad":e&&(Me.p("bad",.7),n.m&&bn(n.m));break;case"msg":bn(n.m),Me.p("bad",.7);break;case"serve":{Me.k("cash",1,1+Math.min(5,n.combo-1)*.03);let[a,l]=ye.screen(i,1.2,s);sx(a,l,"+"+fn(n.v)+(n.team?"<small>\uB458\uC774 \uB9CC\uB4E0 \uD301</small>":n.tip?"<small>\uD301 "+fn(n.tip)+"</small>":""),n.team?"y":""),n.team&&ye.heart(i,s-.5),o(),e&&navigator.vibrate&&navigator.vibrate(20);break}case"cust":Me.p("bell",.8);break;case"hurry":Me.p("warn",.8,1.15);break;case"lost":Me.p("el_lose2",.5);{let[a,l]=ye.screen(wn(Qi[n.slot]+.5),1.3,-3.6);sx(a,l,"\uC190\uB2D8\uC774 \uB5A0\uB0A8")}break;case"rush":Bu("\uC190\uB2D8 \uBAB0\uB824\uC640\uC694","\uB458\uC774 \uD55C\uAEBC\uBC88\uC5D0"),Me.p("bell",1),Me.p("bell",1,1,.35);break;case"love":Bu("\uCC30\uB5A1 \uD638\uD761","\uC7A0\uAE50 \uB3D9\uC548 \uC548 \uD0C0\uACE0 \uC190\uB2D8\uB3C4 \uAE30\uB2E4\uB824\uC694"),Me.p("el_lvup1",.8);for(let a of Object.values(we.players))ye.heart(wn(a.x),oi(a.y));break;case"emo":ye.heart(i,s),Me.p("el_spark1",.6);break;case"open":Bu(we.day+"\uC77C\uC9F8 \uC7A5\uC0AC","\uBAA9\uD45C "+fn(mr(we))+"\uC6D0"),Me.p("el_lvup1",.6),cr=0;break;case"card":Me.p("el_spark1",.8);break;case"buy":Me.k("cash"),n.at&&setTimeout(()=>{let a=ye.tiles.get(n.at);a&&(a.pop=1.5)},60);break;case"lift":Me.k("take",1,.85);break;case"place":Me.k("put",1.2,.8);break;case"win":Me.p("el_win3",.75);break;case"lose":Me.p("el_lose2",.8);break}}}function VR(){if(!we||we.demo||Cn!=="play"||["out","help"].includes(sn))return;let n=we,e=n.phase==="prep"?["prep",n.day,n.money,JSON.stringify(n.ready),Object.keys(n.players).length].join():n.phase==="pick"?"pick"+n.day+n.pick:n.phase==="result"?"res"+n.day+n.rev:"open";if(e===sn)return;let t=sn;if(sn=e,Me.bgm("town"),n.phase!==ng&&(n.phase==="result"&&n.coin&&(Xe.coin+=n.coin,Yt.s("coin",Xe.coin)),ng=n.phase),Ve("#pad").hidden=n.phase==="pick"||n.phase==="result",n.phase==="open")return hr=hr&&n.day<=2,Kt();if(n.phase==="prep"){let i=Object.keys(n.players).length>1,s=Nl(n),r=sg[1],o=qt(`<div class="ptop paper"><b>${n.day}\uC77C\uC9F8 \uC900\uBE44</b><br><span>\uC624\uB298 \uC190\uB2D8 \uC57D ${Math.round(st.dayLen/s.gap)+1}\uBA85 \xB7 \uD55C \uBC88\uC5D0 ${s.size}\uAC1C\uAE4C\uC9C0${n.day>=3?" \xB7 \uBAB0\uB824\uC624\uB294 \uB54C 2\uBC88":""}</span><br><span>\uAC00\uC9C4 \uB3C8 ${fn(n.money)}\uC6D0 \xB7 \uD0D5\uD6C4\uB8E8 \uAC1C\uC5C5\uAE4C\uC9C0 ${fn(Math.max(0,r[3]-n.money))}\uC6D0</span></div>`),a=qt(`<div class="goods L">${Il[n.shop].map(([h,u])=>`<button class="gd ${n.money<u?"no":""}" data-t="${h}"><img alt="" src="${Gt[h]}">${h==="mold"?"\uBD95\uC5B4\uBE75 \uD2C0":"\uC870\uB9AC\uB300"}<br><em>${fn(u)}</em></button>`).join("")}</div>`),l=qt(`<div class="goods"><button class="gd" id="dr"><img alt="" src="${Gt.me}">\uAFB8\uBBF8\uAE30</button>${Ue&&!i?`<button class="gd" id="iv"><img alt="" src="${Gt.heart}">\uCD08\uB300\uD558\uAE30</button>`:""}${Ue?"":`<button class="gd" id="mp"><img alt="" src="${Gt.fish}">\uAC00\uAC8C \uBAA9\uB85D</button>`}</div>`),c=qt(`<div class="rdy"><small>${i?n.ready.h||n.ready.g?n.ready[pt]?"\uC0C1\uB300\uB97C \uAE30\uB2E4\uB9AC\uB294 \uC911":"\uC0C1\uB300\uB294 \uC900\uBE44\uB410\uC5B4\uC694":"\uB458 \uB2E4 \uB204\uB974\uBA74 \uC2DC\uC791":Ue?"\uAC00\uAC8C \uBC88\uD638 "+No(Ue.code):""}</small><button class="btn ${n.ready[pt]?"on2 w":"g"}">${n.ready[pt]?"\uC900\uBE44 \uCDE8\uC18C":"\uC7A5\uC0AC \uC2DC\uC791"}</button></div>`);Kt([o,a,l,c]),Mt(a,".gd",h=>ji({k:"buy",t:h.dataset.t})),Mt(l,"#dr",()=>_x(()=>{ye.setView("play"),Ve("#pad").hidden=Ve("#tools").hidden=!1,Cn="play",sn="",Kt();let h=we&&we.players[pt];h&&(h.look=Xe.look,h.name=Xe.name||h.name),Ue&&pt==="g"&&Ue.hello(),Hu=1})),Mt(l,"#iv",GR),Mt(l,"#mp",()=>{qu(),rg()}),Mt(c,".btn",()=>ji({k:"ready"}));return}if(n.phase==="pick"){let i=qt(`<div class="mid board"><h2>\uAC00\uAC8C\uC5D0 \uB354\uD560 \uAC83 \uD558\uB098</h2><div class="cards">${n.pick.map(s=>{let r=Zn[s];return`<button class="card" data-c="${s}"><img alt="" src="${Gt[r.g]}"><b>${r.t}</b><small>${r.d}</small></button>`}).join("")}</div></div>`);Kt(i),Me.k("bag",.8),Mt(i,".card",s=>ji({k:"pick",c:s.dataset.c}));return}if(n.phase==="result"){let i=n.stat||{},s=i.burnt>=4?`\uBD95\uC5B4\uBE75 ${i.burnt}\uAC1C\uB97C \uD0DC\uC6E0\uC5B4\uC694. \uD55C \uBA85\uC740 \uBD88\uD310 \uC55E\uC744 \uB9E1\uC544 \uBCF4\uC138\uC694`:n.lost>=2?"\uC190\uB2D8\uC744 \uAE30\uB2E4\uB9AC\uAC8C \uD588\uC5B4\uC694. \uBBF8\uB9AC \uAD6C\uC6CC \uB450\uBA74 \uBE68\uB77C\uC694":i.wrong>=3?"\uC8FC\uBB38\uACFC \uB2E4\uB978 \uBD09\uD22C\uAC00 \uB9CE\uC558\uC5B4\uC694. \uC8FC\uBB38\uD45C\uB97C \uBA3C\uC800 \uBCF4\uC138\uC694":n.team<2&&Object.keys(n.players).length>1?"\uC11C\uB85C \uAC74\uB124\uC8FC\uBA74 \uD301\uC774 \uB298\uC5B4\uC694":n.stars>=3?"\uBE48\uD2C8\uC5C6\uB294 \uD558\uB8E8\uC600\uC5B4\uC694":"\uD2C0\uC774 \uC26C\uC9C0 \uC54A\uAC8C \uACC4\uC18D \uCC44\uC6CC \uBCF4\uC138\uC694",r=[["\uBC1B\uC740 \uC190\uB2D8",n.served,"\uBA85"],["\uC74C\uC2DD\uAC12",n.rev-n.tips,"\uC6D0"],["\uD301",n.tips,"\uC6D0"],...Object.keys(n.players).length>1?[["\uB458\uC774 \uB9CC\uB4E0 \uC8FC\uBB38",n.team,"\uBC88"]]:[],["\uCD5C\uACE0 \uCF64\uBCF4",n.bestCombo,"\uBC88"]],o=qt(`<div class="mid"><div class="paper rcp"><h3>${n.ok?n.day+"\uC77C\uC9F8 \uC7A5\uC0AC \uB05D":"\uC624\uB298\uC740 \uC5EC\uAE30\uAE4C\uC9C0"}</h3>${r.map(l=>`<div class="ln"><span>${l[0]}</span><span><span data-n="${l[1]}">0</span>${l[2]}</span></div>`).join("")}<div class="ln t"><span>\uC624\uB298 \uBC88 \uB3C8</span><span><span data-n="${n.rev}">0</span>\uC6D0</span></div><div class="stars">${[1,2,3].map(()=>`<img alt="" src="${Gt.fish}">`).join("")}</div><div class="tipbox">${s}</div><div class="ln" style="justify-content:center;gap:6px;font-size:17px;margin-top:5px">\uAFB8\uBBF8\uAE30 \uCF54\uC778 +${fn(n.coin)}</div></div><div class="row"><button class="btn ${n.ok?"g":""}" id="nx">${n.ok?"\uB2E4\uC74C \uB0A0":"\uB2E4\uC2DC \uB3C4\uC804"}</button></div></div>`);Kt(o);let a=[...o.querySelectorAll("[data-n]")];a.forEach((l,c)=>HR(l,+l.dataset.n,260+c*240,c===a.length-1?900:420)),setTimeout(()=>[...o.querySelectorAll(".stars img")].forEach((l,c)=>{c<n.stars&&setTimeout(()=>{l.classList.add("on"),Me.p("ding",1,1+c*.12)},c*330)}),260+a.length*240+800),Mt(o,"#nx",()=>ji({k:"next"}))}}function HR(n,e,t,i){let s=performance.now()+t,r=0,o=a=>{let l=Math.max(0,Math.min(1,(a-s)/i)),c=1-Math.pow(1-l,3);n.textContent=fn(e*c),l>0&&l<1&&a-r>65&&(r=a,Me.p("ui",.3,1+l*.3)),l<1&&n.isConnected&&requestAnimationFrame(o)};requestAnimationFrame(o)}async function GR(){let n=location.origin+location.pathname+"?r="+Ue.code,e=qt(`<div class="mid board"><h2>\uAC19\uC774 \uD560 \uC0AC\uB78C \uCD08\uB300</h2><div class="paper"><div class="dim2">\uAC00\uAC8C \uBC88\uD638</div><div class="code">${No(Ue.code)}</div><div class="dim2">\uB9C1\uD06C\uB97C \uBCF4\uB0B4\uBA74 \uB204\uB974\uC790\uB9C8\uC790 \uB4E4\uC5B4\uC640\uC694</div></div><div class="row"><button class="btn" id="sh">\uB9C1\uD06C \uBCF4\uB0B4\uAE30</button><button class="btn w" id="n">\uB2EB\uAE30</button></div></div>`);Kt(e),sn="help",Mt(e,"#n",()=>{Kt(),sn=""}),Mt(e,"#sh",async()=>{try{navigator.share?await navigator.share({title:"\uC57C\uC2DD\uACE8\uBAA9",text:"\uBD95\uC5B4\uBE75 \uD3EC\uC7A5\uB9C8\uCC28 \uAC19\uC774 \uD558\uC790",url:n}):(await navigator.clipboard.writeText(n),bn("\uB9C1\uD06C\uB97C \uBCF5\uC0AC\uD588\uC5B4\uC694"))}catch{}})}var _l=[["\uBA38\uB9AC","hair",Vh,"hc","\uBA38\uB9AC\uC0C9",Oa],["\uC637","out",Xf,"oc","\uC637 \uC0C9",Mi],["\uBAA8\uC790","hat",qf,"tc","\uBAA8\uC790 \uC0C9",Mi],["\uC5BC\uAD74","face",Yf,"skin","\uD53C\uBD80\uC0C9",La],["\uC18C\uD488","ex",$f,"ap","\uC55E\uCE58\uB9C8",Mi]],Qm={};function _x(n){Cn="dress",Ve("#hud").hidden=Ve("#pad").hidden=Ve("#tools").hidden=Ve("#coach").hidden=!0,ye.setView("dress");let e=0,t={...Xe.look};ye.mir||(ye.mir=new Ei(t),ye.S.add(ye.mir.root),ye.mirPl=new Qe().cyl("#8f5328",.6,.66,.12,0,.02,0,{seg:40}).cyl("#ef5a2c",.6,.6,.04,0,.08,0,{seg:40}).cyl("#fff3df",.5,.5,.046,0,.08,0,{seg:40}).mesh(),ye.S.add(ye.mirPl)),ye.mir.root.visible=ye.mirPl.visible=!0,ye.mir.set(t),ye.mir.root.position.y=.03;let i=qt(`<div class="dtop"><div><button class="btn w s" id="ok">\uB2E4 \uB410\uC5B4\uC694</button><br><input class="nmi" maxlength="6" placeholder="\uC774\uB984" value="${No(Xe.name)}" aria-label="\uC774\uB984"></div><div class="coin"><img alt="" src="${Gt.coin}"><span></span></div></div>`),s=qt('<div class="dress board"></div>');Kt([i,s]);let r=()=>_l.reduce((l,c)=>{let h=c[2].find(u=>u[0]===t[c[1]]);return l+(h[2]&&!Xe.own[c[1]+h[0]]?h[2]:0)},0),o=()=>{let[l,c,h,u,d,f]=_l[e];i.querySelector(".coin span").textContent=fn(Xe.coin);let m=r();s.innerHTML=`<div class="tabs">${_l.map((_,g)=>`<button class="${g===e?"on":""}" data-i="${g}">${_[0]}</button>`).join("")}</div><div class="grid">${h.map(_=>{let g=c+_[0];if(!Qm[g]){let p=new Ei({...fo(c==="hair"?1:0),hat:"none",ap:c==="ex"?-1:8,...c==="hair"?{hc:2}:{},[c]:_[0]});p.anim(.01,0,0,0),Qm[g]=c==="out"?ye.icon(p.root,80,{from:[.5,1.05,2.6],at:[0,.42,0]}):ye.icon(p.root,84,{from:[.6,1.2,2.35],at:[0,c==="hat"?.94:.84,0]})}return`<button class="it ${t[c]===_[0]?"on":""}" data-v="${_[0]}"><img alt="" src="${Qm[g]}">${_[1]}${_[2]&&!Xe.own[c+_[0]]?`<em>${fn(_[2])}</em>`:""}</button>`}).join("")}</div><div class="sw"><span>${d}</span>${u==="ap"?`<button class="nn ${t.ap<0?"on":""}" data-c="-1" aria-label="\uC55E\uCE58\uB9C8 \uC5C6\uC74C"></button>`:""}${f.map((_,g)=>`<button style="background:${_}" class="${t[u]===g?"on":""}" data-c="${g}" aria-label="${d} ${g+1}"></button>`).join("")}</div>${m?`<button class="btn y" id="by">${fn(m)} \uCF54\uC778\uC73C\uB85C \uC0AC\uAE30</button>`:""}`,Mt(s,"[data-i]",_=>{e=+_.dataset.i,o()}),Mt(s,".it",_=>{let g=s.querySelector(".grid").scrollTop;t[c]=_.dataset.v,ye.mir.set(t),ye.mir.setMood("happy"),ye.mjump=.5,Me.p("el_pop",.6),a(),o(),s.querySelector(".grid").scrollTop=g}),Mt(s,"[data-c]",_=>{t[u]=+_.dataset.c,ye.mir.set(t),a(),o()}),Mt(s,"#by",()=>{let _=r();if(Xe.coin<_)return bn("\uCF54\uC778\uC774 "+fn(_-Xe.coin)+" \uBAA8\uC790\uB77C\uC694. \uC7A5\uC0AC\uD558\uBA74 \uC313\uC5EC\uC694");Xe.coin-=_;for(let g of _l){let p=g[2].find(b=>b[0]===t[g[1]]);p[2]&&(Xe.own[g[1]+p[0]]=1)}Yt.s("coin",Xe.coin),Yt.s("own",Xe.own),Me.k("cash"),Me.p("el_spark1",.7,1,.15),a(),o()})},a=()=>{let l={...Xe.look};for(let c of _l){let h=c[2].find(u=>u[0]===t[c[1]]);(!h[2]||Xe.own[c[1]+h[0]])&&(l[c[1]]=t[c[1]]),l[c[3]]=t[c[3]]}Xe.look=l,Yt.s("look",l)};o(),Mt(i,"#ok",()=>{Xe.name=i.querySelector("input").value.trim().slice(0,6),Yt.s("name",Xe.name),a(),Gt.me=yx(),ye.mir.root.visible=ye.mirPl.visible=!1,n()})}var yx=()=>{let n=new Ei(Xe.look);return n.anim(.01,0,0,0),ye.icon(n.root,72,{from:[.6,1.3,2.9],at:[0,.82,0]})},rx=0,eg=0,tg=0,ox="";function vx(n){requestAnimationFrame(vx);let e=Math.min(.1,(n-rx)/1e3||.016);rx=n,xx(e)}function xx(n){let e=we,t=Cn==="play"&&e&&!e.demo,i=null,s=null;if(t&&Ne){let r=(e.phase==="open"||e.phase==="prep")&&!["out","help"].includes(sn),a=(lt.mv>=9||lt.id==null?lt.x:0)+(an.ArrowRight||an.KeyD?1:0)-(an.ArrowLeft||an.KeyA?1:0),l=lt.y+(an.ArrowDown||an.KeyS?1:0)-(an.ArrowUp||an.KeyW?1:0),c=Math.hypot(a,l);if(c>1&&(a/=c,l/=c),c>.15&&(xn=null),pt==="h"&&e.players.h!==Ne&&(Ne=e.players.h),xn&&r){xn.t+=n;let E=xn.p[0];if(E){let C=E[0]-Ne.x,S=E[1]-Ne.y,v=Math.hypot(C,S);if(v<.1)xn.p.shift();else{let I=Math.min(1,v*5);a=C/v*I,l=S/v*I}}if(xn.p.length)xn.t>4&&(xn=null);else{if(xn.k){let[C,S]=xn.k.split(",").map(Number),v=C+.5-Ne.x,I=S+.5-Ne.y,L=Math.hypot(v,I);Ne.dx=v/L,Ne.dy=I/L,ji({k:"grab",tk:xn.k,x:+Ne.x.toFixed(3),y:+Ne.y.toFixed(3),dx:+Ne.dx.toFixed(2),dy:+Ne.dy.toFixed(2)})}else xn.fl&&ji({k:"grab",tk:null,x:+Ne.x.toFixed(3),y:+Ne.y.toFixed(3),dx:+Ne.dx.toFixed(2),dy:+Ne.dy.toFixed(2)});xn=null,a=l=0}}{let E=1-Math.pow(1e-9,n);ml+=(a-ml)*E,gl+=(l-gl)*E,!a&&!l&&Math.hypot(ml,gl)<.2&&(ml=gl=0),a=ml,l=gl}let h=Ne.x,u=Ne.y;r?ju(e,Ne,a,l,n):Ne.mv=0,Km+=Math.hypot(Ne.x-h,Ne.y-u),Km>.72&&(Km=0,Me.p("step_"+(1+Math.floor(Math.random()*3)),.55,.95+Math.random()*.1));let d=e.phase==="prep"&&e.players[pt]?.lift;i=r?Qu({...e,players:{...e.players,[pt]:{...e.players[pt],x:Ne.x,y:Ne.y,dx:Ne.dx,dy:Ne.dy}}},Ne,!!d,pt):null,i&&e.phase==="prep"&&!d&&e.tiles[i]?.fix&&(i=null);let f=ax||an.KeyE||an.KeyK||an.ShiftLeft||an.ShiftRight||performance.now()<dx?1:0;Ne.act=f,Ne.tk=i,xl&&(xl=0,r&&ji({k:"grab",tk:i,x:+Ne.x.toFixed(3),y:+Ne.y.toFixed(3),dx:+Ne.dx.toFixed(2),dy:+Ne.dy.toFixed(2)})),Gu&&(Gu=0,r&&(e.phase==="prep"?d&&(xl=1):ji({k:"drop",x:+Ne.x.toFixed(3),y:+Ne.y.toFixed(3),dx:+Ne.dx.toFixed(2),dy:+Ne.dy.toFixed(2)})));let m=e.players[pt],_={...e,players:{...e.players,[pt]:{...m,x:Ne.x,y:Ne.y,dx:Ne.dx,dy:Ne.dy}}},g=fr(_,pt,i),p=m&&(m.hold||m.lift),b=Ve("#bGrab"),x=Ve("#bAct"),y=g.g||(p?"\uB193\uAE30":e.phase==="open"&&Ll(e,Ne)>=0?"\uC90D\uAE30":"");Fn(b,"t",y||(e.phase==="prep"?"\uB4E4\uAE30":"\uC7A1\uAE30"),E=>b.firstChild.textContent=E),b.classList.toggle("dim",!y),b.classList.toggle("go",!!g.a),Fn(x,"t","\uB193\uAE30",E=>x.firstChild.textContent=E),x.hidden=!(p&&e.phase==="open"&&y!=="\uB193\uAE30"),Ve("#bLove").hidden=Object.keys(e.players).length<2,hr&&e.phase==="open"&&(s=cd({...e,players:{...e.players,[pt]:{...m,x:Ne.x,y:Ne.y}}},pt));let R=Ve("#coach");if(R.hidden=!s,s&&Fn(R,"t",s.t,E=>R.textContent=E),pt==="h"){for(eg+=n;eg>=1/30;){eg-=1/30;let E=e.phase;ld(e,1/30),E!==e.phase&&Yu()}if(Ue&&(Jm+=n,Jm>.1||Hu)){Jm=0,Hu=0;let E=JSON.stringify(e,(C,S)=>typeof S=="number"&&!Number.isInteger(S)?Math.round(S*1e3)/1e3:C==="tg0"||C==="seed"?void 0:S);E!==tx&&(tx=E,Ue.send("st",E))}}else if(Ue){if(tg+=n,tg>.075){tg=0;let E=[Ne.x.toFixed(2),Ne.y.toFixed(2),Ne.dx.toFixed(2),Ne.dy.toFixed(2),Ne.mv.toFixed(1),f,i||""].join("|");E!==ox&&(ox=E,Ue.send("in",E))}performance.now()-Vu>9e3&&e.phase==="open"&&(Vu=performance.now(),bn("\uC0C1\uB300 \uD654\uBA74\uC774 \uAEBC\uC838 \uC788\uC5B4\uC694"))}let T=Object.values(e.tiles).filter(E=>E.t==="mold"&&["a","b","flip","done"].includes(E.st)).length;Me.siz&&(Me.siz.gain.value+=((e.phase==="open"?Math.min(.8,T*.4):0)-Me.siz.gain.value)*.08)}(Cn==="play"||e&&e.demo)&&zR(),Cn==="dress"&&ye.mir&&(ye.mirT=(ye.mirT||0)+n,ye.mjump=Math.max(0,(ye.mjump||0)-n),ye.mir.root.position.y=.1+Math.abs(Math.sin(ye.mjump*Math.PI*2))*.14,ye.mir.root.rotation.y=Math.sin(ye.mirT*.7)*.45,ye.mir.anim(n,0,0,ye.mjump>0?4:0),ye.mjump||ye.mir.setMood("")),ye.sync(e,t?pt:null,t?Ne:null,n,i,s?.k),BR(n),t&&VR()}(async()=>{try{await Promise.all([Gf("a/"),document.fonts.load("40px Jua")]),Xe.look||(Xe.look=fo(pl?1:0),Yt.s("look",Xe.look)),ye=new Gh(Ve("#cv")),ye.redrawSign(),ye.resize(),addEventListener("resize",()=>ye.resize());for(let n of["fish:bean","fish:custard","oden","bag","batter","bean","custard","mold","counter","coin","heart","shoe","fire","pan","jar"])Gt[n]=ye.icon(Xi(n),n==="mold"?100:84,n.startsWith("fish")?{dir:[.1,1.6,1]}:{});Gt.fish=Gt["fish:bean"],Gt.tang=ye.icon(Xi("tang")),Gt.cafe=ye.icon(Xi("cafe")),Gt.burger=ye.icon(Xi("burger")),Gt.pizza=ye.icon(Xi("pizza")),Gt.me=yx(),Ve("#bLove").innerHTML=`<img alt="\uD558\uD2B8 \uBCF4\uB0B4\uAE30" src="${Gt.heart}">`,Ve("#bSnd").textContent="\uC18C\uB9AC",pl&&/^\d{4}$/.test(pl)&&(Xe.code=pl,Yt.s("code",pl)),ur(),requestAnimationFrame(vx),Ve("#load").style.opacity=0,setTimeout(()=>Ve("#load").remove(),450),window.__g={get st(){return we},get pos(){return Ne},S:hd,W:ye,M:Zf,tick:xx,run:og,me:Xe,get net(){return Ue},get mode(){return Cn}}}catch(n){console.error(n),Ve("#load p").textContent="\uD654\uBA74\uC744 \uC5EC\uB294 \uB370 \uC2E4\uD328\uD588\uC5B4\uC694. \uC0C8\uB85C\uACE0\uCE68\uD574 \uC8FC\uC138\uC694"}})();addEventListener("pagehide",()=>{pt==="h"&&Yu()});document.addEventListener("contextmenu",n=>n.preventDefault());
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/logger/dist/esm/index.esm.js:
@firebase/database/dist/index.esm.js:
@firebase/database/dist/index.esm.js:
@firebase/database/dist/index.esm.js:
@firebase/database/dist/index.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
firebase/app/dist/esm/index.esm.js:
@firebase/database/dist/index.esm.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/component/dist/esm/index.esm.js:
@firebase/app/dist/esm/index.esm.js:
@firebase/app/dist/esm/index.esm.js:
@firebase/app/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2026 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/database/dist/index.esm.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/database/dist/index.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/database/dist/index.esm.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/database/dist/index.esm.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/database/dist/index.esm.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
*/
