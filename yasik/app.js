var Xx=Object.defineProperty;var Rg=(n,e)=>{for(var t in e)Xx(n,t,{get:e[t],enumerable:!0})};var Cd={};Rg(Cd,{BAL:()=>ot,CARDS:()=>is,GOODS:()=>Wl,H:()=>ht,PREP:()=>Hl,SHOPS:()=>Vl,SLOTS:()=>ss,W:()=>Vt,addPlayer:()=>Sr,addStation:()=>Kl,aim:()=>_d,baseTiles:()=>Dg,buy:()=>Md,dayCfg:()=>Yl,drop:()=>Di,dropSpot:()=>Fg,emit:()=>vt,floorNear:()=>$l,freeTile:()=>xd,grab:()=>vd,guide:()=>Ad,hint:()=>br,layoutBad:()=>bd,mod:()=>Qn,move:()=>gd,newGame:()=>Xl,nextDay:()=>Ed,pickCard:()=>wd,plateAdd:()=>Ds,removePlayer:()=>ql,saveOf:()=>pd,setReady:()=>Sd,solid:()=>jn,spd:()=>Ng,step:()=>Td,target:()=>Mr});var ot={speed:4.8,radius:.23,dayLen:125,rush:[.45,.8],lives:3,mold:{a:5.5,b:5.5,burn:28},grill:{cook:7,burn:26},oden:{refill:7,max:4},next:15e4,chop:1.5,wash:1.6,scrape:1,jug:4,plates:4,bagMax:4,days:[[15,80,2],[14.5,80,2],[14,78,2],[13.5,78,3],[13,75,3],[12.4,72,3],[11.8,70,3]],solo:{gap:1.75,pat:1.4},price:{"fish:bean":700,"fish:custard":900,oden:1e3,bun:800,patty:1800,lettuce_c:500,tomato_c:600,cheese_c:700},tip:.35,combo:.05,comboMax:8,teamBonus:.2,loveServe:20,loveTime:9,target:[7e3,9e3,11e3,14e3,17e3,2e4,23e3],growth:1.12},Vt=9,ht=7,ss=[1,3,5,7],Vl={bung:{name:"\uBD95\uC5B4\uBE75 \uD3EC\uC7A5\uB9C8\uCC28",menu:["fish:bean"],map:{"0,1":"batter","0,2":"bean","0,3":"counter","0,4":"counter","0,5":"bag","3,3":"mold","4,3":"mold","5,3":"counter","8,5":"bin"}},burger:{name:"\uD584\uBC84\uAC70 \uAC00\uAC8C",menu:["bun","patty","lettuce_c"],map:{"0,1":"bun","0,2":"pattyraw","0,3":"lettuce","0,4":"bin","3,3":"counter","4,3":"counter","5,3":"counter","8,1":"plates","8,2":"grill","8,3":"grill","8,5":"sink","3,6":"board"}}},is={custard:{shop:"bung",t:"\uC288\uD06C\uB9BC \uBD95\uC5B4\uBE75",d:"\uC0C8 \uBA54\uB274 \xB7 \uB2E8\uAC00 \uC0C1\uC2B9",g:"fish:custard",st:"custard",menu:"fish:custard"},oden:{shop:"bung",t:"\uC5B4\uBB35 \uAF2C\uCE58",d:"\uC0C8 \uBA54\uB274 \xB7 \uB0C4\uBE44\uAC00 \uC54C\uC544\uC11C \uB053\uC74C",g:"oden",st:"oden",menu:"oden"},cheese:{shop:"burger",t:"\uCE58\uC988 \uCD94\uAC00",d:"\uC0C8 \uC7AC\uB8CC \xB7 \uB2E8\uAC00 \uC0C1\uC2B9",g:"cheese_c",st:"cheese",menu:"cheese_c"},tomato:{shop:"burger",t:"\uD1A0\uB9C8\uD1A0 \uCD94\uAC00",d:"\uC0C8 \uC7AC\uB8CC \xB7 \uB2E8\uAC00 \uC0C1\uC2B9",g:"tomato_c",st:"tomato",menu:"tomato_c"},fire:{t:"\uC13C \uBD88",d:"\uAD7D\uAE30 20% \uBE68\uB77C\uC9D0",g:"fire",max:2},thick:{t:"\uB450\uAEBC\uC6B4 \uBD88\uD310",d:"\uD0C0\uAE30\uAE4C\uC9C0 12\uCD08 \uB354",g:"pan",max:2},regular:{t:"\uB2E8\uACE8 \uC190\uB2D8",d:"\uCC38\uC744\uC131 15% \uC99D\uAC00",g:"heart",max:2},rumor:{t:"\uB9DB\uC9D1 \uC18C\uBB38",d:"\uC190\uB2D8 15% \uC99D\uAC00 \xB7 \uB2E8\uAC00 20% \uC99D\uAC00",g:"coin",max:3},shoes:{t:"\uD3B8\uD55C \uC6B4\uB3D9\uD654",d:"\uC774\uB3D9 \uC18D\uB3C4 10% \uC99D\uAC00",g:"shoe",max:2},hands:{t:"\uBE60\uB978 \uC190",d:"\uC370\uAE30\xB7\uC124\uAC70\uC9C0 50% \uBE68\uB77C\uC9D0",g:"knife",max:1,shop:"burger"},jar:{t:"\uD301 \uD56D\uC544\uB9AC",d:"\uD301 40% \uC99D\uAC00",g:"jar",max:2}},Wl={bung:[["mold",15e3],["counter",3e3]],burger:[["grill",9e3],["board",6e3],["counter",2500]]},Hl={lettuce:"lettuce_c",tomato:"tomato_c"},Pg=["bun","patty","lettuce_c","tomato_c","cheese_c"],Gl={batter:"batter",bean:"bean",custard:"custard",bag:"bag",bun:"bun",pattyraw:"pattyraw",lettuce:"lettuce",tomato:"tomato",cheese:"cheese_c"},nn=(n,e)=>n+","+e;function Dg(n){let e={};for(let t=0;t<Vt;t++)e[nn(t,0)]={t:"counter",fix:1},e[nn(t,ht-1)]={t:"counter"};for(let t=1;t<ht-1;t++)e[nn(0,t)]={t:"counter"},e[nn(Vt-1,t)]={t:"counter"};ss.forEach((t,i)=>e[nn(t,0)]={t:"serve",slot:i,fix:1}),[[0,0],[Vt-1,0],[0,ht-1],[Vt-1,ht-1]].forEach(([t,i],s)=>e[nn(t,i)]={t:"deco"+s,fix:1});for(let t in Vl[n].map)e[t]={t:Vl[n].map[t]};return e}function Xl(n,e){let t={shop:n,phase:"prep",day:1,money:0,cards:{},menu:[...Vl[n].menu],tiles:Dg(n),players:{},cust:[],time:0,rev:0,served:0,lost:0,combo:0,bestCombo:0,team:0,love:0,loveT:0,spawnT:2,nid:1,ev:[],evn:0,pick:null,ready:{},best:0,seed:Math.random()*1e9|0};if(e)if(e=JSON.parse(JSON.stringify(e)),e.w!=="9c"){let i=Object.values(e.tiles||{}).map(r=>r.t);delete e.tiles,Object.assign(t,e);let s=r=>Object.values(t.tiles).filter(o=>o.t===r).length;for(let r of new Set(i)){if(r==="counter"||r==="serve"||r.startsWith("deco"))continue;let o=i.filter(a=>a===r).length;for(;s(r)<o&&Kl(t,r););}}else Object.assign(t,e);return Ho(t),t}var pd=n=>{let e={};for(let t in n.tiles){let i=n.tiles[t];e[t]={t:i.t},i.fix&&(e[t].fix=1),i.slot!=null&&(e[t].slot=i.slot)}return{w:"9c",shop:n.shop,day:n.day,money:n.money,cards:n.cards,menu:n.menu,tiles:e,best:n.best,pick:n.phase==="pick"?n.pick:null}};function Ni(n){n.seed=n.seed+1831565813|0;let e=Math.imul(n.seed^n.seed>>>15,1|n.seed);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}function Ho(n){n.cust=[],n.floor=[],n.time=0,n.rev=0,n.tips=0,n.served=0,n.lost=0,n.combo=0,n.bestCombo=0,n.team=0,n.love=0,n.loveT=0,n.spawnT=2,n.ready={},n.dirtyQ=[],n.rush=0,n.stat={burnt:0,wrong:0,noplate:0};for(let e in n.tiles){let t=n.tiles[e];t.i=null,t.p=0,t.t==="mold"&&(t.st="empty",t.n=0,t.f=null),t.t==="plates"&&(t.n=ot.plates),t.t==="sink"&&(t.n=0),t.t==="oden"&&(t.n=ot.oden.max)}for(let e in n.players)n.players[e].hold=null,n.players[e].lift=null}function vt(n,e,t){n.ev.push({n:++n.evn,k:e,...t}),n.ev.length>24&&n.ev.shift()}function Sr(n,e,t,i){n.players[e]={x:e==="h"?3.5:5.5,y:2.5,dx:0,dy:1,mv:0,hold:null,lift:null,act:0,busy:0,look:t,name:i}}function ql(n,e){let t=n.players[e];t&&(t.hold&&t.hold.k==="plate"&&md(n),t.lift&&$x(n,t.lift),delete n.players[e],delete n.ready[e])}function md(n){for(let e in n.tiles)if(n.tiles[e].t==="sink"){n.tiles[e].n++;return}}var Qn=(n,e)=>n.cards[e]||0,Ng=n=>ot.speed*(1+.1*Qn(n,"shoes"));function Yl(n){let e=Math.min(n.day,7)-1,t=Math.max(0,n.day-7),[i,s,r]=ot.days[e];return i*=Math.pow(.96,t)*Math.pow(.87,Qn(n,"rumor")),s*=Math.pow(.98,t)*(1+.15*Qn(n,"regular")),n.shop==="burger"&&(i*=1.35,s*=1.3),Object.keys(n.players).length<2&&(i*=ot.solo.gap,s*=ot.solo.pat),{gap:Math.max(4.5,i),pat:Math.max(28,s),size:r}}function Mr(n){let e=Math.min(n.day,7)-1,t=ot.target[e]*Math.pow(ot.growth,Math.max(0,n.day-7));return n.shop==="burger"&&(t*=2.3),Object.keys(n.players).length<2&&(t*=.6),Math.round(t/500)*500}function jn(n,e,t){return e<0||t<0||e>=Vt||t>=ht||!!n.tiles[nn(e,t)]}function gd(n,e,t,i,s){let r=Math.hypot(t,i);if(e.mv=r>.12?Math.min(1,r):0,!e.mv)return;let o=Ng(n)*Math.min(1,r*1.15)*s,a=t/r,l=i/r;e.dx=a,e.dy=l;let c=ot.radius,h=(f,m)=>jn(n,Math.floor(f-c),Math.floor(m-c))||jn(n,Math.floor(f+c),Math.floor(m-c))||jn(n,Math.floor(f-c),Math.floor(m+c))||jn(n,Math.floor(f+c),Math.floor(m+c)),u=e.x+a*o,d=e.y+l*o;if(!h(u,e.y))e.x=u;else if(Math.abs(a)>.7&&Math.abs(l)<.5){let f=Math.floor(e.y)+.5,m=Math.sign(f-e.y)*Math.min(o*.7,Math.abs(f-e.y));!h(e.x,e.y+m)&&!jn(n,Math.floor(e.x+Math.sign(a)*.8),Math.floor(e.y))&&(e.y+=m)}if(!h(e.x,d))e.y=d;else if(Math.abs(l)>.7&&Math.abs(a)<.5){let f=Math.floor(e.x)+.5,m=Math.sign(f-e.x)*Math.min(o*.7,Math.abs(f-e.x));!h(e.x+m,e.y)&&!jn(n,Math.floor(e.x),Math.floor(e.y+Math.sign(l)*.8))&&(e.x+=m)}}function _d(n,e,t,i){let s=null,r=-9,o=Math.floor(e.x),a=Math.floor(e.y);for(let l=a-1;l<=a+1;l++)for(let c=o-1;c<=o+1;c++){if(c<0||l<0||c>=Vt||l>=ht)continue;let h=nn(c,l),u=!!n.tiles[h];if((t?u:!u)||u&&n.tiles[h].t.startsWith("deco")||t&&c===o&&l===a)continue;let d=c+.5-e.x,f=l+.5-e.y,m=Math.hypot(d,f);if(m>(t?1.7:1.42))continue;let _=(d*e.dx+f*e.dy)/m;if(_<(t?.2:-.15))continue;let g=_*1.1-m+(!t&&i&&n.phase==="open"&&br(n,i,h).g?.9:0);g>r&&(r=g,s=h)}return s}var tn=(n,e)=>(n.by=n.by||{},n.by[e]=1,n),yd=(n,e)=>{n.by={...n.by||{},...e.by||{}}};function Lg(n,e){let t=n.players[e];for(let i in n.players){if(i===e)continue;let s=n.players[i],r=s.x-t.x,o=s.y-t.y,a=Math.hypot(r,o);if(a<1.15&&(r*t.dx+o*t.dy)/(a||1)>.55)return i}return null}function Ds(n,e){return!Pg.includes(e.k)||n.c.includes(e.k)?!1:(n.c.push(e.k),yd(n,e),!0)}function zl(n,e,t){return n.c.length>=ot.bagMax?!1:(n.c.push(e),t&&yd(n,t),!0)}var Og=(n,e)=>n.length===e.length&&[...n].sort().join()===[...e].sort().join();function Fg(n,e,t=1.75){let i=null,s=9;for(let r in n.tiles){let o=n.tiles[r];if(o.t!=="counter"||o.i)continue;let[a,l]=r.split(",").map(Number),c=a+.5-e.x,h=l+.5-e.y,u=Math.hypot(c,h);if(u>t)continue;let d=u-.35*(c*e.dx+h*e.dy)/u;d<s&&(s=d,i=r)}return i}function Di(n,e){let t=n.players[e],i=t&&t.hold;if(!i||n.phase!=="open")return;let s=Fg(n,t);if(t.hold=null,s){n.tiles[s].i=i;let[r,o]=s.split(",").map(Number);return vt(n,"put",{x:r+.5,y:o+.5,id:e})}if(i.k==="batter"||i.k==="bean"||i.k==="custard")return vt(n,"put",{x:t.x,y:t.y,id:e});n.floor=n.floor||[],n.floor.push({x:+(t.x+t.dx*.35).toFixed(2),y:+(t.y+t.dy*.35).toFixed(2),i}),n.floor.length>12&&n.floor.shift().i.k==="plate"&&md(n),vt(n,"put",{x:t.x,y:t.y,id:e})}function $l(n,e){let t=-1,i=.95;return(n.floor||[]).forEach((s,r)=>{let o=Math.hypot(s.x-e.x-e.dx*.25,s.y-e.y-e.dy*.25);o<i&&(i=o,t=r)}),t}function vd(n,e,t){let i=n.players[e];if(!i)return;if(n.phase==="prep")return Yx(n,e,t);if(n.phase!=="open")return;let s=i.hold,r=Lg(n,e);if(r&&s&&!n.players[r].hold&&!t){n.players[r].hold=tn(s,e),i.hold=null,vt(n,"give",{x:i.x,y:i.y,id:e});return}let o=s?-1:$l(n,i);if(o>=0&&(!t||!n.tiles[t]||!br(n,e,t).g))return i.hold=tn(n.floor.splice(o,1)[0].i,e),vt(n,"take",{x:i.x,y:i.y,id:e});if(s&&t&&n.tiles[t]&&!br(n,e,t).g&&n.tiles[t].t!=="serve")return Di(n,e);let a=n.tiles[t];if(!a&&s&&!(r&&!n.players[r].hold))return Di(n,e);if(!a){r&&s&&!n.players[r].hold&&(n.players[r].hold=tn(s,e),i.hold=null,vt(n,"give",{x:i.x,y:i.y,id:e}));return}let[l,c]=t.split(",").map(Number),h=(f,m)=>vt(n,f,{x:l+.5,y:c+.5,id:e,...m}),u=f=>{i.hold=tn(f,e),h("take")},d=f=>h("bad",{m:f});if(a.i&&!s&&(a.t==="counter"||a.t==="board"))return i.hold=tn(a.i,e),a.i=null,a.p=0,h("take");if(Gl[a.t]){let f=Gl[a.t];if(f==="batter"||f==="bean"||f==="custard")return s?s.k===f?(i.hold=null,h("put")):Di(n,e):u({k:f});if(f==="bag"){if(!s)return i.hold=tn({k:f,c:[]},e),h("bag");if(s.k==="bag"&&!s.c.length)return i.hold=null,h("put");if(s.k==="fish"){let m={k:"bag",c:["fish:"+s.f]};return yd(m,s),i.hold=tn(m,e),h("put")}return Di(n,e)}return s?s.k===f?(i.hold=null,h("put")):s.k==="plate"&&Ds(s,tn({k:f},e))?h("put"):Di(n,e):u({k:f})}switch(a.t){case"counter":{if(!s)return;if(!a.i)return a.i=s,i.hold=null,h("put");let f=a.i;return s.k==="plate"&&Ds(s,f)?(a.i=null,h("put")):f.k==="plate"&&Ds(f,tn(s,e))?(i.hold=null,h("put")):s.k==="bag"&&f.k==="fish"&&zl(s,"fish:"+f.f,f)?(a.i=null,h("put")):f.k==="bag"&&s.k==="fish"&&zl(f,"fish:"+s.f,tn(s,e))?(i.hold=null,h("put")):s.k==="plate"&&f.k==="plate"&&!f.c.length&&s.c.length===0?d("\uC790\uB9AC\uAC00 \uCC38"):(a.i=s,i.hold=tn(f,e),h("take"))}case"board":return s?a.i?s.k==="plate"&&Ds(s,tn(a.i,e))?(a.i=null,a.p=0,h("put")):d("\uB3C4\uB9C8\uAC00 \uCC38"):Hl[s.k]?(a.i=s,a.p=0,i.hold=null,h("put")):d("\uC370 \uC218 \uC5C6\uB294 \uC7AC\uB8CC"):void 0;case"bin":{if(!s)return;if(s.k==="plate"){if(!s.c.length)return d("\uBE48 \uC811\uC2DC");s.c=[]}else i.hold=null;return h("bin")}case"plates":{if(s){if(s.k==="plate"&&!s.c.length)return i.hold=null,a.n++,h("put");if(a.n>0&&Pg.includes(s.k)){let f={k:"plate",c:[]};return Ds(f,tn(s,e)),a.n--,i.hold=f,h("put")}return Di(n,e)}return a.n<1?(n.stat.noplate++,d("\uC811\uC2DC \uC5C6\uC74C \xB7 \uC124\uAC70\uC9C0 \uD544\uC694")):(a.n--,u({k:"plate",c:[]}))}case"sink":return d(a.n?"\uC791\uC5C5 \uBC84\uD2BC\uC73C\uB85C \uC124\uAC70\uC9C0":"\uC124\uAC70\uC9C0\uD560 \uC811\uC2DC \uC5C6\uC74C");case"grill":{let f=a.i;return f?s?s.k==="plate"&&f.k==="patty"&&Ds(s,tn(f,e))?(a.i=null,a.p=0,h("take")):d("\uBD88\uD310\uC774 \uCC38"):f.k==="pattyraw"?d("\uC544\uC9C1 \uC775\uB294 \uC911"):(i.hold=tn(f,e),a.i=null,a.p=0,h("take")):s?s.k!=="pattyraw"?d("\uD328\uD2F0\uB9CC \uAD6C\uC6B8 \uC218 \uC788\uC74C"):(a.i=tn(s,e),a.p=0,i.hold=null,h("sizzle")):void 0}case"oden":return a.n<1?d("\uB053\uB294 \uC911"):s?s.k==="bag"&&zl(s,"oden",tn({},e))?(a.n--,h("broth")):d("\uBD09\uD22C\uC5D0 \uB2F4\uAE30"):(i.hold=tn({k:"bag",c:["oden"]},e),a.n--,h("broth"));case"mold":{if(a.st==="empty")return s?s.k!=="batter"?d("\uBC18\uC8FD \uBA3C\uC800"):(a.st="batter",a.by={[e]:1},h("pour")):d("\uBC18\uC8FD \uD544\uC694");if(a.st==="batter")return!s||s.k!=="bean"&&s.k!=="custard"?d("\uC18D \uC7AC\uB8CC \uD544\uC694"):(a.st="fill",a.f=s.k,a.p=0,a.by[e]=1,h("plop"));if(a.st==="fill")return!s||s.k!=="batter"?d("\uBC18\uC8FD\uC73C\uB85C \uB36E\uAE30"):(a.st="a",a.p=0,a.by[e]=1,h("cover"));if(a.st==="done"){let f={k:"fish",f:a.f,by:{...a.by,[e]:1}};if(!s)i.hold=f;else if(s.k==="bag"){if(!zl(s,"fish:"+a.f,f))return d("\uBD09\uD22C\uAC00 \uAF49 \uCC38")}else return d("\uBD09\uD22C\uB098 \uBE48\uC190 \uD544\uC694");return--a.n<=0&&(a.st="empty",a.f=null,a.p=0),h("drop")}return a.st==="flip"?(a.st="b",a.p=0,a.by[e]=1,h("flip")):a.st==="burnt"?(a.st="empty",a.p=0,a.f=null,h("scraped")):d("\uAD7D\uB294 \uC911")}case"serve":{let f=n.cust.find(_=>_.slot===a.slot&&_.st==="wait");if(!s)return;if(!f)return d("\uC190\uB2D8 \uC5C6\uC74C");let m=s.k==="bag"||s.k==="plate"?s.c:s.k==="fish"?["fish:"+s.f]:[s.k];return Og(m,f.o)?qx(n,e,f,s,h):(n.stat.wrong++,d("\uC8FC\uBB38\uACFC \uB2E4\uB984"))}}}function qx(n,e,t,i,s){let r=n.players[e];r.hold=null;let o=t.p/t.pm,a=t.o.reduce((h,u)=>h+ot.price[u],0)*(1+.2*Qn(n,"rumor"));n.combo++,n.bestCombo=Math.max(n.bestCombo,n.combo),a*=1+ot.combo*Math.min(ot.comboMax,n.combo-1);let l=Object.keys(n.players).length>1&&Object.keys(i.by||{}).filter(h=>n.players[h]).length>1,c=o>.35?a*ot.tip*o*(1+.4*Qn(n,"jar")):0;l&&(c+=a*ot.teamBonus,n.team++,n.loveT||(n.love=Math.min(100,n.love+ot.loveServe))),a=Math.round(a/100)*100,c=Math.round(c/100)*100,n.rev+=a+c,n.tips+=c,n.served++,t.st="happy",t.t=0,i.k==="plate"&&n.dirtyQ.push(5),s("serve",{v:a+c,tip:c,team:l,combo:n.combo}),n.love>=100&&(n.love=0,n.loveT=ot.loveTime,vt(n,"love",{}))}function Yx(n,e,t){let i=n.players[e];if(i.lift){if(!t||n.tiles[t]){t=null;let a=2.6;for(let l=1;l<ht;l++)for(let c=0;c<Vt;c++){let h=Math.hypot(c+.5-i.x,l+.5-i.y);!n.tiles[nn(c,l)]&&h<a&&h>.6&&!Object.values(n.players).some(u=>u!==i&&Math.floor(u.x)===c&&Math.floor(u.y)===l)&&(a=h,t=nn(c,l))}}if(!t)return vt(n,"bad",{x:i.x,y:i.y,id:e,m:"\uBE48 \uCE78\uC5D0 \uB193\uAE30"});let[r,o]=t.split(",").map(Number);for(let a in n.players){let l=n.players[a];if(Math.floor(l.x)===r&&Math.floor(l.y)===o&&a!==e)return vt(n,"bad",{x:i.x,y:i.y,id:e,m:"\uC0C1\uB300\uAC00 \uC11C \uC788\uB294 \uCE78"})}for(let a in n.players){let l=n.players[a],c=ot.radius+.01;if(l.x>r-c&&l.x<r+1+c&&l.y>o-c&&l.y<o+1+c){let h=[[r-c-l.x,0],[r+1+c-l.x,0],[0,o-c-l.y],[0,o+1+c-l.y]].filter(([u,d])=>!jn(n,Math.floor(l.x+u),Math.floor(l.y+d))).sort((u,d)=>Math.hypot(...u)-Math.hypot(...d))[0];h&&(l.x+=h[0],l.y+=h[1])}}return n.tiles[t]=i.lift,i.lift=null,n.ready={},vt(n,"place",{x:i.x,y:i.y,id:e})}let s=n.tiles[t];if(s){if(s.fix)return vt(n,"bad",{x:i.x,y:i.y,id:e,m:"\uCC3D\uAD6C\uB294 \uBABB \uC62E\uAE40"});i.lift=s,delete n.tiles[t],n.ready={},vt(n,"lift",{x:i.x,y:i.y,id:e})}}function xd(n){for(let e of[3,4,2,5,1])for(let t of[6,2,5,4,3,7,1]){let i=nn(t,e);if(n.tiles[i]||Object.values(n.players).some(r=>Math.abs(r.x-t-.5)<.85&&Math.abs(r.y-e-.5)<.85))continue;n.tiles[i]={t:"counter"};let s=!bd(n);if(delete n.tiles[i],s)return i}return null}function $x(n,e){let t=xd(n);if(t)return n.tiles[t]=e,t;for(let i=1;i<ht;i++)for(let s=0;s<Vt;s++)if(!n.tiles[nn(s,i)])return n.tiles[nn(s,i)]=e,nn(s,i)}function Kl(n,e){let t=null;if(e!=="counter"){for(let i of["0,3","8,2","8,3","2,6","6,6","4,6","8,4","3,6","5,6","0,4","8,1","1,6","7,6"])if(n.tiles[i]&&n.tiles[i].t==="counter"){t=i;break}}return t||(t=xd(n)),t?(n.tiles[t]={t:e,i:null,p:0,n:0},e==="mold"&&(n.tiles[t].st="empty"),e==="oden"&&(n.tiles[t].n=ot.oden.max),t):null}function bd(n){let e={},t=[];for(let i in n.players){let s=n.players[i],r=nn(Math.floor(s.x),Math.floor(s.y));e[r]=1,t.push(r);break}for(t.length||(t.push("3,2"),e["3,2"]=1);t.length;){let[i,s]=t.pop().split(",").map(Number);for(let[r,o]of[[1,0],[-1,0],[0,1],[0,-1]]){let a=nn(i+r,s+o);i+r<0||s+o<0||i+r>=Vt||s+o>=ht||e[a]||n.tiles[a]||(e[a]=1,t.push(a))}}for(let i in n.players){let s=n.players[i];if(!e[nn(Math.floor(s.x),Math.floor(s.y))])return"\uB458\uC774 \uC11C\uB85C \uB9C9\uD600 \uC788\uC74C"}for(let i in n.tiles){if(n.tiles[i].t==="counter"||n.tiles[i].fix)continue;let[s,r]=i.split(",").map(Number);if(![[1,0],[-1,0],[0,1],[0,-1]].some(([o,a])=>e[nn(s+o,r+a)]))return"\uC190\uC774 \uC548 \uB2FF\uB294 \uAE30\uAD6C\uAC00 \uC788\uC74C"}return null}function Sd(n,e){if(n.phase!=="prep")return;if(Object.values(n.players).some(i=>i.lift))return vt(n,"msg",{m:"\uB4E0 \uAE30\uAD6C\uB97C \uBA3C\uC800 \uB0B4\uB824\uB193\uAE30"});let t=bd(n);if(t)return vt(n,"msg",{m:t});n.ready[e]=!n.ready[e],Object.keys(n.players).every(i=>n.ready[i])&&(Ho(n),n.phase="open",vt(n,"open",{}))}function Md(n,e){if(n.phase!=="prep")return;let t=Wl[n.shop].find(s=>s[0]===e);if(!t)return;if(n.money<t[1])return vt(n,"msg",{m:"\uAC00\uAC8C \uB3C8\uC774 \uBAA8\uC790\uB78C"});let i=Kl(n,e);if(!i)return vt(n,"msg",{m:"\uB193\uC744 \uC790\uB9AC\uAC00 \uC5C6\uC74C"});n.money-=t[1],n.ready={},vt(n,"buy",{at:i})}function wd(n,e){if(n.phase!=="pick"||!n.pick||!n.pick.includes(e))return;n.cards[e]=Qn(n,e)+1;let t=is[e];t.menu&&n.menu.push(t.menu),t.st&&Kl(n,t.st),n.pick=null,n.phase="prep",Ho(n),vt(n,"card",{c:e})}function Ed(n){n.phase==="result"&&(n.ok?(n.day++,n.phase="pick",n.pick||Kx(n)):(n.phase="prep",Ho(n)))}function Kx(n){let e=Object.keys(is).filter(r=>{let o=is[r];return(!o.shop||o.shop===n.shop)&&Qn(n,r)<(o.max||1)}),t=e.filter(r=>is[r].menu),i=e.filter(r=>!is[r].menu),s=[];for(t.length&&s.push(t[Math.floor(Ni(n)*t.length)]);s.length<3&&i.length;)s.push(i.splice(Math.floor(Ni(n)*i.length),1)[0]);for(;s.length<3;){let r=t.find(o=>!s.includes(o));if(!r)break;s.push(r)}n.pick=s,s.length||(n.phase="prep",Ho(n))}function Zx(n,e){let t=1+Math.floor(Ni(n)*e.size);if(n.shop==="bung"){let r=[];for(let o=0;o<t;o++)r.push(n.menu[Math.floor(Ni(n)*n.menu.length)]);return r}let i=n.menu.filter(r=>r!=="bun"&&r!=="patty"),s=["bun","patty"];for(let r of i)Ni(n)<(n.day<4?.45:.55)&&s.push(r);return s}function Td(n,e){for(let l in n.players){let c=n.players[l];if(c.busy=0,!c.act||n.phase!=="open")continue;let h=n.tiles[c.tk];if(!h)continue;let[u,d]=c.tk.split(",").map(Number),f=(_,g)=>vt(n,_,{x:u+.5,y:d+.5,id:l,...g}),m=1+.5*Qn(n,"hands");if(h.t==="board"&&h.i&&Hl[h.i.k]&&!c.hold)c.busy=1,h.p+=e*m/ot.chop,h.p>=1&&(h.i={k:Hl[h.i.k],by:{...h.i.by||{},[l]:1}},h.p=0,f("chopped"));else if(h.t==="sink"&&h.n>0&&!c.hold){if(c.busy=2,h.p+=e*m/ot.wash,h.p>=1){h.p=0,h.n--;for(let _ in n.tiles)if(n.tiles[_].t==="plates"){n.tiles[_].n++;break}f("washed")}}else h.t==="mold"&&h.st==="flip"?(h.st="b",h.p=0,h.by[l]=1,f("flip")):h.t==="mold"&&h.st==="burnt"&&(c.busy=3,h.p+=e/ot.scrape,h.p>=1&&(h.st="empty",h.p=0,h.f=null,f("scraped")))}if(n.phase!=="open")return;let t=Yl(n),i=1+.2*Qn(n,"fire"),s=12*Qn(n,"thick"),r=n.loveT>0;r&&(n.loveT=Math.max(0,n.loveT-e));for(let l in n.tiles){let c=n.tiles[l],[h,u]=l.split(",").map(Number),d=f=>vt(n,f,{x:h+.5,y:u+.5});if(c.t==="mold"){let f=ot.mold;if(c.st==="a")c.p+=e*i/f.a,c.p>=1&&(c.st="flip",c.p=0,d("ding"));else if(c.st==="b")c.p+=e*i/f.b,c.p>=1&&(c.st="done",c.n=2,c.p=0,d("done"));else if((c.st==="flip"||c.st==="done")&&!r){let m=c.p;c.p+=e/(f.burn+s),m<.72&&c.p>=.72&&d("warn"),c.p>=1&&(n.stat.burnt+=c.st==="done"?c.n:2,c.st="burnt",c.n=0,c.p=0,d("burnt"))}}if(c.t==="grill"&&c.i){let f=ot.grill;if(c.i.k==="pattyraw")c.p+=e*i/f.cook,c.p>=1&&(c.i.k="patty",c.p=0,d("done"));else if(c.i.k==="patty"&&!r){let m=c.p;c.p+=e/(f.burn+s),m<.72&&c.p>=.72&&d("warn"),c.p>=1&&(n.stat.burnt++,c.i={k:"pattyburnt"},c.p=0,d("burnt"))}}c.t==="oden"&&c.n<ot.oden.max&&(c.p+=e*i/ot.oden.refill,c.p>=1&&(c.p=0,c.n++,d("ding")))}n.dirtyQ=n.dirtyQ.map(l=>l-e).filter(l=>l<=0?(md(n),!1):!0),n.time+=e;let o=()=>{let l=new Set(n.cust.filter(c=>c.st!=="happy"&&c.st!=="angry").map(c=>c.slot));return ss.map((c,h)=>h).filter(c=>!l.has(c))},a=l=>{let c=Zx(n,t),h=t.pat+(n.shop==="bung"?(c.length-1)*6:(c.length-2)*5);n.cust.push({id:n.nid++,slot:l,o:c,p:h,pm:h,st:"come",t:0,v:Math.floor(Ni(n)*1e6)})};if(n.day>=3&&n.rush<4){let l=ot.rush[n.rush>>1]*ot.dayLen;if(!(n.rush&1)&&n.time>l-5)n.rush++,vt(n,"rush",{});else if(n.rush&1&&n.time>l){n.rush++;for(let c=0;c<2;c++){let h=o();h.length&&a(h[Math.floor(Ni(n)*h.length)])}n.spawnT=Math.max(n.spawnT,0)+t.gap}}if(n.time<ot.dayLen){if(n.spawnT-=e,n.spawnT<=0){let l=o();l.length?(a(l[Math.floor(Ni(n)*l.length)]),n.spawnT=t.gap*(.75+Ni(n)*.5)):n.spawnT=1}!n.cust.some(l=>l.st==="wait"||l.st==="come")&&n.spawnT>2.5&&(n.spawnT=2.5)}for(let l of n.cust)if(l.t+=e,l.st==="come"&&l.t>1.1)l.st="wait",vt(n,"cust",{slot:l.slot});else if(l.st==="wait"&&!r){let c=l.p;l.p-=e,c/l.pm>=.25&&l.p/l.pm<.25&&vt(n,"hurry",{slot:l.slot}),l.p<=0&&(l.st="angry",l.t=0,n.lost++,n.combo=0,vt(n,"lost",{slot:l.slot}))}n.cust=n.cust.filter(l=>!((l.st==="happy"||l.st==="angry")&&l.t>2)),(n.lost>=ot.lives||n.time>=ot.dayLen&&!n.cust.some(l=>l.st==="wait"||l.st==="come"))&&Jx(n)}function Jx(n){let e=Mr(n);n.tg=e,n.ok=n.lost<ot.lives,n.stars=n.ok?1+(n.rev>=e?1:0)+(n.rev>=e*1.35&&n.lost===0?1:0):0,n.money+=n.rev,n.best=Math.max(n.best||0,n.rev),n.coin=Math.round((n.rev*.1+n.stars*300)/100)*100,n.newBest=n.rev>=n.best,n.phase="result";for(let t in n.players)n.players[t].hold=null;vt(n,n.ok?"win":"lose",{})}function br(n,e,t){let i=n.players[e];if(!i)return{};if(n.phase==="prep")return{g:i.lift?"\uB193\uAE30":t&&n.tiles[t]&&!n.tiles[t].fix?"\uB4E4\uAE30":""};if(n.phase!=="open")return{};let s=i.hold,r=n.tiles[t],o=Lg(n,e);if(s&&o&&!n.players[o].hold&&(!r||!t))return{g:"\uAC74\uB124\uAE30"};if(!r)return{};if(Gl[r.t]){let a=Gl[r.t];return{g:s?s.k===a?"\uB193\uAE30":s.k==="fish"&&a==="bag"?"\uB2F4\uAE30":"":"\uC7A1\uAE30"}}switch(r.t){case"counter":return{g:s?r.i?s.k==="bag"&&r.i.k==="fish"||s.k==="fish"&&r.i.k==="bag"?"\uB2F4\uAE30":"\uBC14\uAFB8\uAE30":"\uB193\uAE30":r.i?"\uC7A1\uAE30":""};case"bin":return{g:s?"\uBC84\uB9AC\uAE30":""};case"oden":return{g:r.n&&(!s||s.k==="bag")?"\uB2F4\uAE30":""};case"serve":{let a=s&&n.cust.find(l=>l.slot===r.slot&&l.st==="wait");return{g:a&&Og(s.c||[s.k==="fish"?"fish:"+s.f:s.k],a.o)?"\uC8FC\uAE30":""}}case"mold":return r.st==="empty"?{g:s&&s.k==="batter"?"\uBD93\uAE30":""}:r.st==="batter"?{g:s&&(s.k==="bean"||s.k==="custard")?"\uC18D \uB123\uAE30":""}:r.st==="fill"?{g:s&&s.k==="batter"?"\uBC18\uC8FD \uB36E\uAE30":""}:r.st==="flip"?{g:"\uB4A4\uC9D1\uAE30",a:1}:r.st==="burnt"?{g:"\uAE01\uC5B4\uB0B4\uAE30",a:1}:r.st==="done"?{g:s?s.k==="bag"?"\uB2F4\uAE30":"":"\uAEBC\uB0B4\uAE30"}:{}}return{}}var Ig={"fish:bean":"\uD325","fish:custard":"\uC288\uD06C\uB9BC",oden:"\uC5B4\uBB35"};function Ad(n,e){let t=n.players[e];if(!t||n.phase!=="open"||n.shop!=="bung")return null;let i=t.hold,s=E=>{let[C,S]=E.split(",").map(Number);return Math.hypot(C+.5-t.x,S+.5-t.y)},r=E=>Object.keys(n.tiles).filter(C=>n.tiles[C].t===E),o=E=>E.sort((C,S)=>s(C)-s(S))[0],a=E=>r("mold").filter(C=>n.tiles[C].st===E),l=n.cust.filter(E=>E.st==="wait").sort((E,C)=>E.p-C.p),c=(E,C)=>{let S=[...E];for(let v of C||[]){let I=S.indexOf(v);if(I<0)return null;S.splice(I,1)}return S},h=(E,C)=>E?{k:E,t:C}:null;if(a("flip").length)return h(o(a("flip")),"\uB4A4\uC9D1\uAE30");if(a("burnt").length&&!i)return h(o(a("burnt")),"\uAE01\uC5B4\uB0B4\uAE30");let u=E=>a("done").filter(C=>"fish:"+n.tiles[C].f===E),d=()=>{let E=r("oden")[0];return E&&n.tiles[E].n?E:null},f=E=>E==="oden"?!!d():u(E).length>0,m=E=>E==="oden"||r("mold").some(C=>{let S=n.tiles[C];return"fish:"+S.f===E&&(S.st==="b"||S.st==="a"&&S.p>.5)}),_=r("counter"),g=_.filter(E=>n.tiles[E].i&&n.tiles[E].i.k==="bag"),p=_.filter(E=>!n.tiles[E].i&&!E.endsWith(",0")),x=E=>h(r("serve").find(C=>n.tiles[C].slot===E.slot),"\uC190\uB2D8\uC5D0\uAC8C \uC8FC\uAE30");if(i&&i.k==="fish"){let E="fish:"+i.f,C=l.find(S=>S.o.length===1&&S.o[0]===E);return C?x(C):l.some(S=>S.o.includes(E))?h(o(r("bag")),"\uBD09\uD22C\uC5D0 \uB2F4\uAE30"):h(o(r("bin")),"\uC548 \uC4F0\uB294 \uBD95\uC5B4\uBE75 \uBC84\uB9AC\uAE30")}if(i&&i.k==="bag"){let E=null;for(let C of l){let S=c(C.o,i.c);if(S){if(!S.length)return x(C);E=E||[C,S];for(let v of S)if(f(v))return v==="oden"?h(d(),"\uC5B4\uBB35 \uB2F4\uAE30"):h(o(u(v)),Ig[v]+" \uBD95\uC5B4\uBE75 \uB2F4\uAE30")}}return E&&E[1].some(m)?null:i.c.length?!E&&l.length?h(o(r("bin")),"\uC8FC\uBB38\uC5D0 \uC5C6\uB294 \uC74C\uC2DD \uBC84\uB9AC\uAE30"):h(o(p),"\uBD09\uD22C \uC7A0\uAE50 \uB0B4\uB824\uB193\uAE30"):h(o(r("bag")),"\uBD09\uD22C \uB3CC\uB824\uB193\uAE30")}let b=[...g.flatMap(E=>n.tiles[E].i.c),...Object.values(n.players).flatMap(E=>E.hold&&E.hold.k==="bag"?E.hold.c:[])],y=l.flatMap(E=>E.o);for(let E of b){let C=y.indexOf(E);C>=0&&y.splice(C,1)}let R=E=>y.filter(C=>C===E).length-r("mold").filter(C=>"fish:"+n.tiles[C].f===E&&n.tiles[C].st!=="burnt").reduce((C,S)=>C+(n.tiles[S].st==="done"?n.tiles[S].n:2),0),T=()=>n.menu.filter(E=>E.startsWith("fish")).map(E=>[E,R(E)]).sort((E,C)=>C[1]-E[1])[0][0].slice(5);if(i&&i.k==="batter")return a("fill").length?h(o(a("fill")),"\uBC18\uC8FD\uC73C\uB85C \uB36E\uAE30"):a("empty").length?h(o(a("empty")),"\uD2C0\uC5D0 \uBC18\uC8FD \uBD93\uAE30"):h(o(r("batter")),"\uC8FC\uC804\uC790 \uB3CC\uB824\uB193\uAE30");if(i&&(i.k==="bean"||i.k==="custard"))return a("batter").length?h(o(a("batter")),"\uC18D \uB123\uAE30"):h(o(r(i.k)),"\uC81C\uC790\uB9AC\uC5D0 \uB3CC\uB824\uB193\uAE30");if(!i){let E=o(g.filter(C=>l.some(S=>{let v=c(S.o,n.tiles[C].i.c);return v&&(!v.length||v.some(f))})));if(E)return h(E,"\uBD09\uD22C \uB2E4\uC2DC \uC7A1\uAE30");if(y.some(f)&&!Object.keys(n.players).some(C=>C!==e&&n.players[C].hold&&n.players[C].hold.k==="bag"))return h(o(r("bag")),"\uBD09\uD22C \uC7A1\uAE30");if(a("fill").length)return h(o(r("batter")),"\uBC18\uC8FD \uC8FC\uC804\uC790 \uC7A1\uAE30");if(a("batter").length){let C=T();return h(o(r(C)),Ig["fish:"+C]+" \uC7A1\uAE30")}if(a("empty").length)return h(o(r("batter")),"\uBC18\uC8FD \uC8FC\uC804\uC790 \uC7A1\uAE30");if(n.menu.some(C=>C.startsWith("fish")&&R(C)>0)){let C=a("done").filter(S=>!y.includes("fish:"+n.tiles[S].f));if(C.length)return h(o(C),"\uC548 \uC4F0\uB294 \uBD95\uC5B4\uBE75 \uAEBC\uB0B4\uAE30")}}return null}var m_=0,vf=1,g_=2;var xf=1,eh=2,bi=3,si=0,on=1,Si=2,Xi=0,Bs=1,La=2,bf=3,Sf=4,__=5,ds=100,y_=101,v_=102,x_=103,b_=104,S_=200,M_=201,w_=202,E_=203,Ec=204,Tc=205,T_=206,A_=207,C_=208,R_=209,I_=210,P_=211,D_=212,N_=213,L_=214,th=0,nh=1,ih=2,zs=3,sh=4,rh=5,oh=6,ah=7,lh=0,O_=1,F_=2,qi=0,U_=1,k_=2,B_=3,z_=4,V_=5,H_=6,ch=7;var Mf=300,Ys=301,$s=302,hh=303,uh=304,Oa=306,Hi=1e3,us=1001,Ac=1002,En=1003,G_=1004;var Fa=1005;var Ln=1006,dh=1007;var xs=1008;var ci=1009,wf=1010,Ef=1011,ao=1012,fh=1013,bs=1014,hi=1015,lo=1016,ph=1017,mh=1018,co=1020,Tf=35902,Af=35899,Cf=1021,Rf=1022,Yn=1023,Gr=1026,ho=1027,gh=1028,_h=1029,If=1030,yh=1031;var vh=1033,Ua=33776,ka=33777,Ba=33778,za=33779,xh=35840,bh=35841,Sh=35842,Mh=35843,wh=36196,Eh=37492,Th=37496,Ah=37808,Ch=37809,Rh=37810,Ih=37811,Ph=37812,Dh=37813,Nh=37814,Lh=37815,Oh=37816,Fh=37817,Uh=37818,kh=37819,Bh=37820,zh=37821,Vh=36492,Hh=36494,Gh=36495,Wh=36283,Xh=36284,qh=36285,Yh=36286;var na=2300,Cc=2301,Mc=2302,rf=2400,of=2401,af=2402;var W_=3200,X_=3201;var $h=0,q_=1,Yi="",Yt="srgb",Vs="srgb-linear",ia="linear",St="srgb";var Us=7680;var lf=519,Y_=512,$_=513,K_=514,Pf=515,Z_=516,J_=517,j_=518,Q_=519,Rc=35044;var Df="300 es",ii=2e3,sa=2001;var Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Rd=Math.PI/180,ra=180/Math.PI;function zi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function jx(n,e){return(n%e+e)%e}function Id(n,e,t){return(1-t)*n+t*e}function _i(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function wt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ce=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ri=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==m){let g=1-a,p=l*d+c*f+h*m+u*_,x=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let R=Math.sqrt(b),T=Math.atan2(R,p*x);g=Math.sin(g*T)/R,a=Math.sin(a*T)/R}let y=a*x;if(l=l*g+d*y,c=c*g+f*y,h=h*g+m*y,u=u*g+_*y,g===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-a*f,e[t+2]=c*m+h*f+a*d-l*u,e[t+3]=h*m-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ug.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ug.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Pd.copy(this).projectOnVector(e),this.sub(Pd)}reflect(e){return this.sub(Pd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pd=new P,Ug=new ri,Je=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],_=s[0],g=s[3],p=s[6],x=s[1],b=s[4],y=s[7],R=s[2],T=s[5],E=s[8];return r[0]=o*_+a*x+l*R,r[3]=o*g+a*b+l*T,r[6]=o*p+a*y+l*E,r[1]=c*_+h*x+u*R,r[4]=c*g+h*b+u*T,r[7]=c*p+h*y+u*E,r[2]=d*_+f*x+m*R,r[5]=d*g+f*b+m*T,r[8]=d*p+f*y+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=t*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Dd.makeScale(e,t)),this}rotate(e){return this.premultiply(Dd.makeRotation(-e)),this}translate(e,t){return this.premultiply(Dd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dd=new Je;function Nf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Wr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function e0(){let n=Wr("canvas");return n.style.display="block",n}var kg={};function Xr(n){n in kg||(kg[n]=!0,console.warn(n))}function t0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Bg=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zg=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qx(){let n={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===St&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(s.r=Hr(s.r),s.g=Hr(s.g),s.b=Hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Xr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Xr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vs]:{primaries:e,whitePoint:i,transfer:ia,toXYZ:Bg,fromXYZ:zg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:i,transfer:St,toXYZ:Bg,fromXYZ:zg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),n}var dt=Qx();function Vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var wr,Ic=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{wr===void 0&&(wr=Wr("canvas")),wr.width=e.width,wr.height=e.height;let s=wr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=wr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Vi(t[i]/255)*255):t[i]=Vi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},eb=0,qr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:eb++}),this.uuid=zi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nd(s[o].image)):r.push(Nd(s[o]))}else r=Nd(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Nd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ic.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tb=0,Ld=new P,un=class n extends Gi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=us,s=us,r=Ln,o=xs,a=Yn,l=ci,c=n.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tb++}),this.uuid=zi(),this.name="",this.source=new qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ld).x}get height(){return this.source.getSize(Ld).y}get depth(){return this.source.getSize(Ld).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hi:e.x=e.x-Math.floor(e.x);break;case us:e.x=e.x<0?0:1;break;case Ac:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hi:e.y=e.y-Math.floor(e.y);break;case us:e.y=e.y<0?0:1;break;case Ac:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Mf;un.DEFAULT_ANISOTROPY=1;var bt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(f+1)/2,R=(p+1)/2,T=(h+d)/4,E=(u+_)/4,C=(m+g)/4;return b>y&&b>R?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=T/i,r=E/i):y>R?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=C/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=E/r,s=C/r),this.set(i,s,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-_)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pc=class extends Gi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new un(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new qr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends Pc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},oa=class extends un{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dc=class extends un{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zl.copy(i.boundingBox)),Zl.applyMatrix4(e.matrixWorld),this.union(Zl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Go),Jl.subVectors(this.max,Go),Er.subVectors(e.a,Go),Tr.subVectors(e.b,Go),Ar.subVectors(e.c,Go),rs.subVectors(Tr,Er),os.subVectors(Ar,Tr),Ns.subVectors(Er,Ar);let t=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Ns.z,Ns.y,rs.z,0,-rs.x,os.z,0,-os.x,Ns.z,0,-Ns.x,-rs.y,rs.x,0,-os.y,os.x,0,-Ns.y,Ns.x,0];return!Od(t,Er,Tr,Ar,Jl)||(t=[1,0,0,0,1,0,0,0,1],!Od(t,Er,Tr,Ar,Jl))?!1:(jl.crossVectors(rs,os),t=[jl.x,jl.y,jl.z],Od(t,Er,Tr,Ar,Jl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Li=[new P,new P,new P,new P,new P,new P,new P,new P],ei=new P,Zl=new Xn,Er=new P,Tr=new P,Ar=new P,rs=new P,os=new P,Ns=new P,Go=new P,Jl=new P,jl=new P,Ls=new P;function Od(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ls.fromArray(n,r);let a=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),l=e.dot(Ls),c=t.dot(Ls),h=i.dot(Ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var nb=new Xn,Wo=new P,Fd=new P,Wi=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):nb.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wo.subVectors(e,this.center);let t=Wo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Wo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wo.copy(e.center).add(Fd)),this.expandByPoint(Wo.copy(e.center).sub(Fd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Oi=new P,Ud=new P,Ql=new P,as=new P,kd=new P,ec=new P,Bd=new P,Yr=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ud.copy(e).add(t).multiplyScalar(.5),Ql.copy(t).sub(e).normalize(),as.copy(this.origin).sub(Ud);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ql),a=as.dot(this.direction),l=-as.dot(Ql),c=as.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ud).addScaledVector(Ql,d),f}intersectSphere(e,t){Oi.subVectors(e.center,this.origin);let i=Oi.dot(this.direction),s=Oi.dot(Oi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,i,s,r){kd.subVectors(t,e),ec.subVectors(i,e),Bd.crossVectors(kd,ec);let o=this.direction.dot(Bd),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;as.subVectors(this.origin,e);let l=a*this.direction.dot(ec.crossVectors(as,ec));if(l<0)return null;let c=a*this.direction.dot(kd.cross(as));if(c<0||l+c>o)return null;let h=-a*as.dot(Bd);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,d,f,m,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,f,m,_,g)}set(e,t,i,s,r,o,a,l,c,h,u,d,f,m,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Cr.setFromMatrixColumn(e,0).length(),r=1/Cr.setFromMatrixColumn(e,1).length(),o=1/Cr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,_=c*u;t[0]=d+_*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,_=a*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ib,e,sb)}lookAt(e,t,i){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),ls.crossVectors(i,Dn),ls.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),ls.crossVectors(i,Dn)),ls.normalize(),tc.crossVectors(Dn,ls),s[0]=ls.x,s[4]=tc.x,s[8]=Dn.x,s[1]=ls.y,s[5]=tc.y,s[9]=Dn.y,s[2]=ls.z,s[6]=tc.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],_=i[6],g=i[10],p=i[14],x=i[3],b=i[7],y=i[11],R=i[15],T=s[0],E=s[4],C=s[8],S=s[12],v=s[1],I=s[5],L=s[9],k=s[13],W=s[2],X=s[6],q=s[10],ne=s[14],G=s[3],fe=s[7],ve=s[11],Ee=s[15];return r[0]=o*T+a*v+l*W+c*G,r[4]=o*E+a*I+l*X+c*fe,r[8]=o*C+a*L+l*q+c*ve,r[12]=o*S+a*k+l*ne+c*Ee,r[1]=h*T+u*v+d*W+f*G,r[5]=h*E+u*I+d*X+f*fe,r[9]=h*C+u*L+d*q+f*ve,r[13]=h*S+u*k+d*ne+f*Ee,r[2]=m*T+_*v+g*W+p*G,r[6]=m*E+_*I+g*X+p*fe,r[10]=m*C+_*L+g*q+p*ve,r[14]=m*S+_*k+g*ne+p*Ee,r[3]=x*T+b*v+y*W+R*G,r[7]=x*E+b*I+y*X+R*fe,r[11]=x*C+b*L+y*q+R*ve,r[15]=x*S+b*k+y*ne+R*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+_*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+g*(+t*c*u-t*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-t*l*u+t*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],x=u*g*c-_*d*c+_*l*f-a*g*f-u*l*p+a*d*p,b=m*d*c-h*g*c-m*l*f+o*g*f+h*l*p-o*d*p,y=h*_*c-m*u*c+m*a*f-o*_*f-h*a*p+o*u*p,R=m*u*l-h*_*l-m*a*d+o*_*d+h*a*g-o*u*g,T=t*x+i*b+s*y+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return e[0]=x*E,e[1]=(_*d*r-u*g*r-_*s*f+i*g*f+u*s*p-i*d*p)*E,e[2]=(a*g*r-_*l*r+_*s*c-i*g*c-a*s*p+i*l*p)*E,e[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*E,e[4]=b*E,e[5]=(h*g*r-m*d*r+m*s*f-t*g*f-h*s*p+t*d*p)*E,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*E,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*E,e[8]=y*E,e[9]=(m*u*r-h*_*r-m*i*f+t*_*f+h*i*p-t*u*p)*E,e[10]=(o*_*r-m*a*r+m*i*c-t*_*c-o*i*p+t*a*p)*E,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*f-t*a*f)*E,e[12]=R*E,e[13]=(h*_*s-m*u*s+m*i*d-t*_*d-h*i*g+t*u*g)*E,e[14]=(m*a*s-o*_*s-m*i*l+t*_*l+o*i*g-t*a*g)*E,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*d+t*a*d)*E,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,_=o*h,g=o*u,p=a*u,x=l*c,b=l*h,y=l*u,R=i.x,T=i.y,E=i.z;return s[0]=(1-(_+p))*R,s[1]=(f+y)*R,s[2]=(m-b)*R,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(d+p))*T,s[6]=(g+x)*T,s[7]=0,s[8]=(m+b)*E,s[9]=(g-x)*E,s[10]=(1-(d+_))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Cr.set(s[0],s[1],s[2]).length(),o=Cr.set(s[4],s[5],s[6]).length(),a=Cr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ti.copy(this);let c=1/r,h=1/o,u=1/a;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,t.setFromRotationMatrix(ti),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ii,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===ii)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===sa)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ii,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===ii)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===sa)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Cr=new P,ti=new ft,ib=new P(0,0,0),sb=new P(1,1,1),ls=new P,tc=new P,Dn=new P,Vg=new ft,Hg=new ri,yn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Vg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hg.setFromEuler(this),this.setFromQuaternion(Hg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rb=0,Gg=new P,Rr=new ri,Fi=new ft,nc=new P,Xo=new P,ob=new P,ab=new ri,Wg=new P(1,0,0),Xg=new P(0,1,0),qg=new P(0,0,1),Yg={type:"added"},lb={type:"removed"},Ir={type:"childadded",child:null},zd={type:"childremoved",child:null},Ht=class n extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rb++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new P,t=new yn,i=new ri,s=new P(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new Je}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.premultiply(Rr),this}rotateX(e){return this.rotateOnAxis(Wg,e)}rotateY(e){return this.rotateOnAxis(Xg,e)}rotateZ(e){return this.rotateOnAxis(qg,e)}translateOnAxis(e,t){return Gg.copy(e).applyQuaternion(this.quaternion),this.position.add(Gg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wg,e)}translateY(e){return this.translateOnAxis(Xg,e)}translateZ(e){return this.translateOnAxis(qg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?nc.copy(e):nc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Xo,nc,this.up):Fi.lookAt(nc,Xo,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),Rr.setFromRotationMatrix(Fi),this.quaternion.premultiply(Rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yg),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lb),zd.child=e,this.dispatchEvent(zd),zd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yg),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,e,ob),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,ab,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ht.DEFAULT_UP=new P(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=new P,Ui=new P,Vd=new P,ki=new P,Pr=new P,Dr=new P,$g=new P,Hd=new P,Gd=new P,Wd=new P,Xd=new bt,qd=new bt,Yd=new bt,Bi=class n{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ni.subVectors(e,t),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ni.subVectors(s,t),Ui.subVectors(i,t),Vd.subVectors(e,t);let o=ni.dot(ni),a=ni.dot(Ui),l=ni.dot(Vd),c=Ui.dot(Ui),h=Ui.dot(Vd),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(o,ki.y),l.addScaledVector(a,ki.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Xd.setScalar(0),qd.setScalar(0),Yd.setScalar(0),Xd.fromBufferAttribute(e,t),qd.fromBufferAttribute(e,i),Yd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Xd,r.x),o.addScaledVector(qd,r.y),o.addScaledVector(Yd,r.z),o}static isFrontFacing(e,t,i,s){return ni.subVectors(i,t),Ui.subVectors(e,t),ni.cross(Ui).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),ni.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Pr.subVectors(s,i),Dr.subVectors(r,i),Hd.subVectors(e,i);let l=Pr.dot(Hd),c=Dr.dot(Hd);if(l<=0&&c<=0)return t.copy(i);Gd.subVectors(e,s);let h=Pr.dot(Gd),u=Dr.dot(Gd);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Pr,o);Wd.subVectors(e,r);let f=Pr.dot(Wd),m=Dr.dot(Wd);if(m>=0&&f<=m)return t.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Dr,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return $g.subVectors(r,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector($g,a);let p=1/(g+_+d);return o=_*p,a=d*p,t.copy(i).addScaledVector(Pr,o).addScaledVector(Dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},n0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},ic={h:0,s:0,l:0};function $d(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=dt.workingColorSpace){if(e=jx(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=$d(o,r,e+1/3),this.g=$d(o,r,e),this.b=$d(o,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Yt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let i=n0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return dt.workingToColorSpace(hn.copy(this),e),Math.round(at(hn.r*255,0,255))*65536+Math.round(at(hn.g*255,0,255))*256+Math.round(at(hn.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(hn.copy(this),t);let i=hn.r,s=hn.g,r=hn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Yt){dt.workingToColorSpace(hn.copy(this),e);let t=hn.r,i=hn.g,s=hn.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+t,cs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(cs),e.getHSL(ic);let i=Id(cs.h,ic.h,t),s=Id(cs.s,ic.s,t),r=Id(cs.l,ic.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Ye;Ye.NAMES=n0;var cb=0,oi=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cb++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=Bs,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ec,this.blendDst=Tc,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(i.blending=this.blending),this.side!==si&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ec&&(i.blendSrc=this.blendSrc),this.blendDst!==Tc&&(i.blendDst=this.blendDst),this.blendEquation!==ds&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qn=class extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var qt=new P,sc=new ce,hb=0,Dt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Rc,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)sc.fromBufferAttribute(this,t),sc.applyMatrix3(e),this.setXY(t,sc.x,sc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=_i(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=wt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_i(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_i(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_i(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_i(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rc&&(e.usage=this.usage),e}};var aa=class extends Dt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var la=class extends Dt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var xt=class extends Dt{constructor(e,t,i){super(new Float32Array(e),t,i)}},ub=0,Hn=new ft,Kd=new Ht,Nr=new P,Nn=new Xn,qo=new Xn,sn=new P,Bt=class n extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ub++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nf(e)?la:aa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,i){return Hn.makeTranslation(e,t,i),this.applyMatrix4(Hn),this}scale(e,t,i){return Hn.makeScale(e,t,i),this.applyMatrix4(Hn),this}lookAt(e){return Kd.lookAt(e),Kd.updateMatrix(),this.applyMatrix4(Kd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];qo.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Nn.min,qo.min),Nn.expandByPoint(sn),sn.addVectors(Nn.max,qo.max),Nn.expandByPoint(sn)):(Nn.expandByPoint(qo.min),Nn.expandByPoint(qo.max))}Nn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)sn.fromBufferAttribute(a,c),l&&(Nr.fromBufferAttribute(e,c),sn.add(Nr)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new P,l[C]=new P;let c=new P,h=new P,u=new P,d=new ce,f=new ce,m=new ce,_=new P,g=new P;function p(C,S,v){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,v),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,v),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let I=1/(f.x*m.y-m.x*f.y);isFinite(I)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(I),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(I),a[C].add(_),a[S].add(_),a[v].add(_),l[C].add(g),l[S].add(g),l[v].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,S=x.length;C<S;++C){let v=x[C],I=v.start,L=v.count;for(let k=I,W=I+L;k<W;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let b=new P,y=new P,R=new P,T=new P;function E(C){R.fromBufferAttribute(s,C),T.copy(R);let S=a[C];b.copy(S),b.sub(R.multiplyScalar(R.dot(S))).normalize(),y.crossVectors(T,S);let I=y.dot(l[C])<0?-1:1;o.setXYZW(C,b.x,b.y,b.z,I)}for(let C=0,S=x.length;C<S;++C){let v=x[C],I=v.start,L=v.count;for(let k=I,W=I+L;k<W;k+=3)E(e.getX(k+0)),E(e.getX(k+1)),E(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new Dt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kg=new ft,Os=new Yr,rc=new Wi,Zg=new P,oc=new P,ac=new P,lc=new P,Zd=new P,cc=new P,Jg=new P,hc=new P,ct=class extends Ht{constructor(e=new Bt,t=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){cc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Zd.fromBufferAttribute(u,e),o?cc.addScaledVector(Zd,h):cc.addScaledVector(Zd.sub(t),h))}t.add(cc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rc.copy(i.boundingSphere),rc.applyMatrix4(r),Os.copy(e.ray).recast(e.near),!(rc.containsPoint(Os.origin)===!1&&(Os.intersectSphere(rc,Zg)===null||Os.origin.distanceToSquared(Zg)>(e.far-e.near)**2))&&(Kg.copy(r).invert(),Os.copy(e.ray).applyMatrix4(Kg),!(i.boundingBox!==null&&Os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],x=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,R=b;y<R;y+=3){let T=a.getX(y),E=a.getX(y+1),C=a.getX(y+2);s=uc(this,p,e,i,c,h,u,T,E,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let x=a.getX(g),b=a.getX(g+1),y=a.getX(g+2);s=uc(this,o,e,i,c,h,u,x,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],x=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,R=b;y<R;y+=3){let T=y,E=y+1,C=y+2;s=uc(this,p,e,i,c,h,u,T,E,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let x=g,b=g+1,y=g+2;s=uc(this,o,e,i,c,h,u,x,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function db(n,e,t,i,s,r,o,a){let l;if(e.side===on?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===si,a),l===null)return null;hc.copy(a),hc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(hc);return c<t.near||c>t.far?null:{distance:c,point:hc.clone(),object:n}}function uc(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,oc),n.getVertexPosition(l,ac),n.getVertexPosition(c,lc);let h=db(n,e,t,i,oc,ac,lc,Jg);if(h){let u=new P;Bi.getBarycoord(Jg,oc,ac,lc,u),s&&(h.uv=Bi.getInterpolatedAttribute(s,a,l,c,u,new ce)),r&&(h.uv1=Bi.getInterpolatedAttribute(r,a,l,c,u,new ce)),o&&(h.normal=Bi.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new P,materialIndex:0};Bi.getNormal(oc,ac,lc,d.normal),h.face=d,h.barycoord=u}return h}var yi=class n extends Bt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(u,2));function m(_,g,p,x,b,y,R,T,E,C,S){let v=y/E,I=R/C,L=y/2,k=R/2,W=T/2,X=E+1,q=C+1,ne=0,G=0,fe=new P;for(let ve=0;ve<q;ve++){let Ee=ve*I-k;for(let Ge=0;Ge<X;Ge++){let rt=Ge*v-L;fe[_]=rt*x,fe[g]=Ee*b,fe[p]=W,c.push(fe.x,fe.y,fe.z),fe[_]=0,fe[g]=0,fe[p]=T>0?1:-1,h.push(fe.x,fe.y,fe.z),u.push(Ge/E),u.push(1-ve/C),ne+=1}}for(let ve=0;ve<C;ve++)for(let Ee=0;Ee<E;Ee++){let Ge=d+Ee+X*ve,rt=d+Ee+X*(ve+1),K=d+(Ee+1)+X*(ve+1),de=d+(Ee+1)+X*ve;l.push(Ge,rt,de),l.push(rt,K,de),G+=6}a.addGroup(f,G,S),f+=G,d+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ks(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function dn(n){let e={};for(let t=0;t<n.length;t++){let i=Ks(n[t]);for(let s in i)e[s]=i[s]}return e}function fb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Lf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var i0={clone:Ks,merge:dn},pb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pb,this.fragmentShader=mb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ks(e.uniforms),this.uniformsGroups=fb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ca=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hs=new P,jg=new ce,Qg=new ce,Jt=class extends ca{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ra*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ra*2*Math.atan(Math.tan(Rd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,jg,Qg),t.subVectors(Qg,jg)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rd*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Lr=-90,Or=1,Nc=class extends Ht{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(Lr,Or,e,t);s.layers=this.layers,this.add(s);let r=new Jt(Lr,Or,e,t);r.layers=this.layers,this.add(r);let o=new Jt(Lr,Or,e,t);o.layers=this.layers,this.add(o);let a=new Jt(Lr,Or,e,t);a.layers=this.layers,this.add(a);let l=new Jt(Lr,Or,e,t);l.layers=this.layers,this.add(l);let c=new Jt(Lr,Or,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ha=class extends un{constructor(e=[],t=Ys,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Lc=class extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ha(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yi(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:Ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:Xi});r.uniforms.tEquirect.value=t;let o=new ct(s,r),a=t.minFilter;return t.minFilter===xs&&(t.minFilter=Ln),new Nc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},At=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},gb={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gb)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new At;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var ua=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},fs=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},da=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Rc,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_n=new P,Zr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=_i(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=wt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=_i(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=_i(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=_i(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=_i(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Jr=class extends oi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fr,Yo=new P,Ur=new P,kr=new P,Br=new ce,$o=new ce,s0=new ft,dc=new P,Ko=new P,fc=new P,e_=new ce,Jd=new ce,t_=new ce,fa=class extends Ht{constructor(e=new Jr){if(super(),this.isSprite=!0,this.type="Sprite",Fr===void 0){Fr=new Bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new da(t,5);Fr.setIndex([0,1,2,0,2,3]),Fr.setAttribute("position",new Zr(i,3,0,!1)),Fr.setAttribute("uv",new Zr(i,2,3,!1))}this.geometry=Fr,this.material=e,this.center=new ce(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ur.setFromMatrixScale(this.matrixWorld),s0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),kr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ur.multiplyScalar(-kr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;pc(dc.set(-.5,-.5,0),kr,o,Ur,s,r),pc(Ko.set(.5,-.5,0),kr,o,Ur,s,r),pc(fc.set(.5,.5,0),kr,o,Ur,s,r),e_.set(0,0),Jd.set(1,0),t_.set(1,1);let a=e.ray.intersectTriangle(dc,Ko,fc,!1,Yo);if(a===null&&(pc(Ko.set(-.5,.5,0),kr,o,Ur,s,r),Jd.set(0,1),a=e.ray.intersectTriangle(dc,fc,Ko,!1,Yo),a===null))return;let l=e.ray.origin.distanceTo(Yo);l<e.near||l>e.far||t.push({distance:l,point:Yo.clone(),uv:Bi.getInterpolation(Yo,dc,Ko,fc,e_,Jd,t_,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function pc(n,e,t,i,s,r){Br.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?($o.x=r*Br.x-s*Br.y,$o.y=s*Br.x+r*Br.y):$o.copy(Br),n.copy(e),n.x+=$o.x,n.y+=$o.y,n.applyMatrix4(s0)}var Oc=class extends un{constructor(e=null,t=1,i=1,s,r,o,a,l,c=En,h=En,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jr=class extends Dt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zr=new ft,n_=new ft,mc=[],i_=new Xn,_b=new ft,Zo=new ct,Jo=new Wi,pa=class extends ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,_b)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zr),i_.copy(e.boundingBox).applyMatrix4(zr),this.boundingBox.union(i_)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zr),Jo.copy(e.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(Jo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Zo.geometry=this.geometry,Zo.material=this.material,Zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(i),e.ray.intersectsSphere(Jo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zr),n_.multiplyMatrices(i,zr),Zo.matrixWorld=n_,Zo.raycast(e,mc);for(let o=0,a=mc.length;o<a;o++){let l=mc[o];l.instanceId=r,l.object=this,t.push(l)}mc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Oc(new Float32Array(s*this.count),s,this.count,gh,hi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},jd=new P,yb=new P,vb=new Je,Gn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=jd.subVectors(i,t).cross(yb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(jd),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||vb.getNormalMatrix(e),s=this.coplanarPoint(jd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fs=new Wi,xb=new ce(.5,.5),gc=new P,Qr=class{constructor(e=new Gn,t=new Gn,i=new Gn,s=new Gn,r=new Gn,o=new Gn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ii,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],x=r[12],b=r[13],y=r[14],R=r[15];if(s[0].setComponents(c-o,f-h,p-m,R-x).normalize(),s[1].setComponents(c+o,f+h,p+m,R+x).normalize(),s[2].setComponents(c+a,f+u,p+_,R+b).normalize(),s[3].setComponents(c-a,f-u,p-_,R-b).normalize(),i)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,f-d,p-g,R-y).normalize();else if(s[4].setComponents(c-l,f-d,p-g,R-y).normalize(),t===ii)s[5].setComponents(c+l,f+d,p+g,R+y).normalize();else if(t===sa)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){Fs.center.set(0,0,0);let t=xb.distanceTo(e.center);return Fs.radius=.7071067811865476+t,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(gc.x=s.normal.x>0?e.max.x:e.min.x,gc.y=s.normal.y>0?e.max.y:e.min.y,gc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(gc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Hs=class extends oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},s_=new ft,cf=new Yr,_c=new Wi,yc=new P,eo=class extends Ht{constructor(e=new Bt,t=new Hs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_c.copy(i.boundingSphere),_c.applyMatrix4(s),_c.radius+=r,e.ray.intersectsSphere(_c)===!1)return;s_.copy(s).invert(),cf.copy(e.ray).applyMatrix4(s_);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,_=f;m<_;m++){let g=c.getX(m);yc.fromBufferAttribute(u,g),r_(yc,g,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,_=f;m<_;m++)yc.fromBufferAttribute(u,m),r_(yc,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function r_(n,e,t,i,s,r,o){let a=cf.distanceSqToPoint(n);if(a<t){let l=new P;cf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ps=class extends un{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ma=class extends un{constructor(e,t,i=bs,s,r,o,a=En,l=En,c,h=Gr,u=1){if(h!==Gr&&h!==ho)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ga=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_a=class n extends Bt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,m=i*2+r,_=s+1,g=new P,p=new P;for(let x=0;x<=m;x++){let b=0,y=0,R=0,T=0;if(x<=i){let S=x/i,v=S*Math.PI/2;y=-h-e*Math.cos(v),R=e*Math.sin(v),T=-e*Math.cos(v),b=S*u}else if(x<=i+r){let S=(x-i)/r;y=-h+S*t,R=e,T=0,b=u+S*d}else{let S=(x-i-r)/i,v=S*Math.PI/2;y=h+e*Math.sin(v),R=e*Math.cos(v),T=e*Math.sin(v),b=u+d+S*u}let E=Math.max(0,Math.min(1,b/f)),C=0;x===0?C=.5/s:x===m&&(C=-.5/s);for(let S=0;S<=s;S++){let v=S/s,I=v*Math.PI*2,L=Math.sin(I),k=Math.cos(I);p.x=-R*k,p.y=y,p.z=R*L,a.push(p.x,p.y,p.z),g.set(-R*k,T,R*L),g.normalize(),l.push(g.x,g.y,g.z),c.push(v+C,E)}if(x>0){let S=(x-1)*_;for(let v=0;v<s;v++){let I=S+v,L=S+v+1,k=x*_+v,W=x*_+v+1;o.push(I,L,k),o.push(L,W,k)}}}this.setIndex(o),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var ms=class n extends Bt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,_=[],g=i/2,p=0;x(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(f,2));function x(){let y=new P,R=new P,T=0,E=(t-e)/i;for(let C=0;C<=r;C++){let S=[],v=C/r,I=v*(t-e)+e;for(let L=0;L<=s;L++){let k=L/s,W=k*l+a,X=Math.sin(W),q=Math.cos(W);R.x=I*X,R.y=-v*i+g,R.z=I*q,u.push(R.x,R.y,R.z),y.set(X,E,q).normalize(),d.push(y.x,y.y,y.z),f.push(k,1-v),S.push(m++)}_.push(S)}for(let C=0;C<s;C++)for(let S=0;S<r;S++){let v=_[S][C],I=_[S+1][C],L=_[S+1][C+1],k=_[S][C+1];(e>0||S!==0)&&(h.push(v,I,k),T+=3),(t>0||S!==r-1)&&(h.push(I,L,k),T+=3)}c.addGroup(p,T,0),p+=T}function b(y){let R=m,T=new ce,E=new P,C=0,S=y===!0?e:t,v=y===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,g*v,0),d.push(0,v,0),f.push(.5,.5),m++;let I=m;for(let L=0;L<=s;L++){let W=L/s*l+a,X=Math.cos(W),q=Math.sin(W);E.x=S*q,E.y=g*v,E.z=S*X,u.push(E.x,E.y,E.z),d.push(0,v,0),T.x=X*.5+.5,T.y=q*.5*v+.5,f.push(T.x,T.y),m++}for(let L=0;L<s;L++){let k=R+L,W=I+L;y===!0?h.push(W,W+1,k):h.push(W+1,W,k),C+=3}c.addGroup(p,C,y===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vi=class n extends ms{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ce:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new P,s=[],r=[],o=[],a=new P,l=new ft;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(at(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(at(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},to=class extends On{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ce){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fc=class extends to{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Of(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var vc=new P,Qd=new Of,ef=new Of,tf=new Of,Uc=class extends On{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new P){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(vc.subVectors(s[0],s[1]).add(s[0]),c=vc);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(vc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Qd.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,_,g),ef.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,_,g),tf.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Qd.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ef.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),tf.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Qd.calc(l),ef.calc(l),tf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function o_(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function bb(n,e){let t=1-n;return t*t*e}function Sb(n,e){return 2*(1-n)*n*e}function Mb(n,e){return n*n*e}function ea(n,e,t,i){return bb(n,e)+Sb(n,t)+Mb(n,i)}function wb(n,e){let t=1-n;return t*t*t*e}function Eb(n,e){let t=1-n;return 3*t*t*n*e}function Tb(n,e){return 3*(1-n)*n*n*e}function Ab(n,e){return n*n*n*e}function ta(n,e,t,i,s){return wb(n,e)+Eb(n,t)+Tb(n,i)+Ab(n,s)}var ya=class extends On{constructor(e=new ce,t=new ce,i=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ce){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ta(e,s.x,r.x,o.x,a.x),ta(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kc=class extends On{constructor(e=new P,t=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ta(e,s.x,r.x,o.x,a.x),ta(e,s.y,r.y,o.y,a.y),ta(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},va=class extends On{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bc=class extends On{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends On{constructor(e=new ce,t=new ce,i=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ce){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ea(e,s.x,r.x,o.x),ea(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zc=class extends On{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ea(e,s.x,r.x,o.x),ea(e,s.y,r.y,o.y),ea(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(o_(a,l.x,c.x,h.x,u.x),o_(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},hf=Object.freeze({__proto__:null,ArcCurve:Fc,CatmullRomCurve3:Uc,CubicBezierCurve:ya,CubicBezierCurve3:kc,EllipseCurve:to,LineCurve:va,LineCurve3:Bc,QuadraticBezierCurve:xa,QuadraticBezierCurve3:zc,SplineCurve:ba}),Vc=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hf[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new hf[s.type]().fromJSON(s))}return this}},Sa=class extends Vc{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new va(this.currentPoint.clone(),new ce(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new xa(this.currentPoint.clone(),new ce(e,t),new ce(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new ya(this.currentPoint.clone(),new ce(e,t),new ce(i,s),new ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ba(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new to(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},no=class extends Sa{constructor(e){super(e),this.uuid=zi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Sa().fromJSON(s))}return this}};function Cb(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=r0(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Nb(n,e,r,t)),n.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=n[d],m=n[d+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ma(r,o,t,a,l,c,0),o}function r0(n,e,t,i,s){let r;if(s===Wb(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=a_(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=a_(o/i|0,n[o],n[o+1],r);return r&&io(r,r.next)&&(Ea(r),r=r.next),r}function Gs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(io(t,t.next)||kt(t.prev,t,t.next)===0)){if(Ea(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ma(n,e,t,i,s,r,o){if(!n)return;!o&&r&&kb(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Ib(n,i,s,r):Rb(n)){e.push(l.i,n.i,c.i),Ea(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Pb(Gs(n),e),Ma(n,e,t,i,s,r,2)):o===2&&Db(n,e,t,i,s,r):Ma(Gs(n),e,t,i,s,r,1);break}}}function Rb(n){let e=n.prev,t=n,i=n.next;if(kt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Qo(s,a,r,l,o,c,m.x,m.y)&&kt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ib(n,e,t,i){let s=n.prev,r=n,o=n.next;if(kt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),m=Math.min(h,u,d),_=Math.max(a,l,c),g=Math.max(h,u,d),p=uf(f,m,e,t,i),x=uf(_,g,e,t,i),b=n.prevZ,y=n.nextZ;for(;b&&b.z>=p&&y&&y.z<=x;){if(b.x>=f&&b.x<=_&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&Qo(a,h,l,u,c,d,b.x,b.y)&&kt(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Qo(a,h,l,u,c,d,y.x,y.y)&&kt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=_&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&Qo(a,h,l,u,c,d,b.x,b.y)&&kt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Qo(a,h,l,u,c,d,y.x,y.y)&&kt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Pb(n,e){let t=n;do{let i=t.prev,s=t.next.next;!io(i,s)&&a0(i,t,t.next,s)&&wa(i,s)&&wa(s,i)&&(e.push(i.i,t.i,s.i),Ea(t),Ea(t.next),t=n=s),t=t.next}while(t!==n);return Gs(t)}function Db(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Vb(o,a)){let l=l0(o,a);o=Gs(o,o.next),l=Gs(l,l.next),Ma(o,e,t,i,s,r,0),Ma(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Nb(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=r0(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(zb(c))}s.sort(Lb);for(let r=0;r<s.length;r++)t=Ob(s[r],t);return t}function Lb(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Ob(n,e){let t=Fb(n,e);if(!t)return e;let i=l0(t,n);return Gs(i,i.next),Gs(t,t.next)}function Fb(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(io(n,t))return t;do{if(io(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&o0(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);wa(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Ub(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Ub(n,e){return kt(n.prev,n,e.prev)<0&&kt(e.next,n,n.next)<0}function kb(n,e,t,i){let s=n;do s.z===0&&(s.z=uf(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Bb(s)}function Bb(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function uf(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function zb(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function o0(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Qo(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&o0(n,e,t,i,s,r,o,a)}function Vb(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Hb(n,e)&&(wa(n,e)&&wa(e,n)&&Gb(n,e)&&(kt(n.prev,n,e.prev)||kt(n,e.prev,e))||io(n,e)&&kt(n.prev,n,n.next)>0&&kt(e.prev,e,e.next)>0)}function kt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function io(n,e){return n.x===e.x&&n.y===e.y}function a0(n,e,t,i){let s=bc(kt(n,e,t)),r=bc(kt(n,e,i)),o=bc(kt(t,i,n)),a=bc(kt(t,i,e));return!!(s!==r&&o!==a||s===0&&xc(n,t,e)||r===0&&xc(n,i,e)||o===0&&xc(t,n,i)||a===0&&xc(t,e,i))}function xc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function bc(n){return n>0?1:n<0?-1:0}function Hb(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&a0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function wa(n,e){return kt(n.prev,n,n.next)<0?kt(n,e,n.next)>=0&&kt(n,n.prev,e)>=0:kt(n,e,n.prev)<0||kt(n,n.next,e)<0}function Gb(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function l0(n,e){let t=df(n.i,n.x,n.y),i=df(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function a_(n,e,t,i){let s=df(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ea(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function df(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wb(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ff=class{static triangulate(e,t,i=2){return Cb(e,t,i)}},ks=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];l_(e),c_(i,e);let o=e.length;t.forEach(l_);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,c_(i,t[l]);let a=ff.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function l_(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function c_(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ta=class n extends Bt{constructor(e=new no([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new xt(s,3)),this.setAttribute("uv",new xt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Xb,b,y=!1,R,T,E,C;p&&(b=p.getSpacedPoints(h),y=!0,d=!1,R=p.computeFrenetFrames(h,!1),T=new P,E=new P,C=new P),d||(g=0,f=0,m=0,_=0);let S=a.extractPoints(c),v=S.shape,I=S.holes;if(!ks.isClockWise(v)){v=v.reverse();for(let te=0,j=I.length;te<j;te++){let J=I[te];ks.isClockWise(J)&&(I[te]=J.reverse())}}function k(te){let J=10000000000000001e-36,Z=te[0];for(let pe=1;pe<=te.length;pe++){let ie=pe%te.length,me=te[ie],Ke=me.x-Z.x,qe=me.y-Z.y,A=Ke*Ke+qe*qe,M=Math.max(Math.abs(me.x),Math.abs(me.y),Math.abs(Z.x),Math.abs(Z.y)),U=J*M*M;if(A<=U){te.splice(ie,1),pe--;continue}Z=me}}k(v),I.forEach(k);let W=I.length,X=v;for(let te=0;te<W;te++){let j=I[te];v=v.concat(j)}function q(te,j,J){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(j,J)}let ne=v.length;function G(te,j,J){let Z,pe,ie,me=te.x-j.x,Ke=te.y-j.y,qe=J.x-te.x,A=J.y-te.y,M=me*me+Ke*Ke,U=me*A-Ke*qe;if(Math.abs(U)>Number.EPSILON){let Y=Math.sqrt(M),ee=Math.sqrt(qe*qe+A*A),$=j.x-Ke/Y,Le=j.y+me/Y,ue=J.x-A/ee,Pe=J.y+qe/ee,De=((ue-$)*A-(Pe-Le)*qe)/(me*A-Ke*qe);Z=$+me*De-te.x,pe=Le+Ke*De-te.y;let se=Z*Z+pe*pe;if(se<=2)return new ce(Z,pe);ie=Math.sqrt(se/2)}else{let Y=!1;me>Number.EPSILON?qe>Number.EPSILON&&(Y=!0):me<-Number.EPSILON?qe<-Number.EPSILON&&(Y=!0):Math.sign(Ke)===Math.sign(A)&&(Y=!0),Y?(Z=-Ke,pe=me,ie=Math.sqrt(M)):(Z=me,pe=Ke,ie=Math.sqrt(M/2))}return new ce(Z/ie,pe/ie)}let fe=[];for(let te=0,j=X.length,J=j-1,Z=te+1;te<j;te++,J++,Z++)J===j&&(J=0),Z===j&&(Z=0),fe[te]=G(X[te],X[J],X[Z]);let ve=[],Ee,Ge=fe.concat();for(let te=0,j=W;te<j;te++){let J=I[te];Ee=[];for(let Z=0,pe=J.length,ie=pe-1,me=Z+1;Z<pe;Z++,ie++,me++)ie===pe&&(ie=0),me===pe&&(me=0),Ee[Z]=G(J[Z],J[ie],J[me]);ve.push(Ee),Ge=Ge.concat(Ee)}let rt;if(g===0)rt=ks.triangulateShape(X,I);else{let te=[],j=[];for(let J=0;J<g;J++){let Z=J/g,pe=f*Math.cos(Z*Math.PI/2),ie=m*Math.sin(Z*Math.PI/2)+_;for(let me=0,Ke=X.length;me<Ke;me++){let qe=q(X[me],fe[me],ie);Me(qe.x,qe.y,-pe),Z===0&&te.push(qe)}for(let me=0,Ke=W;me<Ke;me++){let qe=I[me];Ee=ve[me];let A=[];for(let M=0,U=qe.length;M<U;M++){let Y=q(qe[M],Ee[M],ie);Me(Y.x,Y.y,-pe),Z===0&&A.push(Y)}Z===0&&j.push(A)}}rt=ks.triangulateShape(te,j)}let K=rt.length,de=m+_;for(let te=0;te<ne;te++){let j=d?q(v[te],Ge[te],de):v[te];y?(E.copy(R.normals[0]).multiplyScalar(j.x),T.copy(R.binormals[0]).multiplyScalar(j.y),C.copy(b[0]).add(E).add(T),Me(C.x,C.y,C.z)):Me(j.x,j.y,0)}for(let te=1;te<=h;te++)for(let j=0;j<ne;j++){let J=d?q(v[j],Ge[j],de):v[j];y?(E.copy(R.normals[te]).multiplyScalar(J.x),T.copy(R.binormals[te]).multiplyScalar(J.y),C.copy(b[te]).add(E).add(T),Me(C.x,C.y,C.z)):Me(J.x,J.y,u/h*te)}for(let te=g-1;te>=0;te--){let j=te/g,J=f*Math.cos(j*Math.PI/2),Z=m*Math.sin(j*Math.PI/2)+_;for(let pe=0,ie=X.length;pe<ie;pe++){let me=q(X[pe],fe[pe],Z);Me(me.x,me.y,u+J)}for(let pe=0,ie=I.length;pe<ie;pe++){let me=I[pe];Ee=ve[pe];for(let Ke=0,qe=me.length;Ke<qe;Ke++){let A=q(me[Ke],Ee[Ke],Z);y?Me(A.x,A.y+b[h-1].y,b[h-1].x+J):Me(A.x,A.y,u+J)}}}B(),z();function B(){let te=s.length/3;if(d){let j=0,J=ne*j;for(let Z=0;Z<K;Z++){let pe=rt[Z];we(pe[2]+J,pe[1]+J,pe[0]+J)}j=h+g*2,J=ne*j;for(let Z=0;Z<K;Z++){let pe=rt[Z];we(pe[0]+J,pe[1]+J,pe[2]+J)}}else{for(let j=0;j<K;j++){let J=rt[j];we(J[2],J[1],J[0])}for(let j=0;j<K;j++){let J=rt[j];we(J[0]+ne*h,J[1]+ne*h,J[2]+ne*h)}}i.addGroup(te,s.length/3-te,0)}function z(){let te=s.length/3,j=0;he(X,j),j+=X.length;for(let J=0,Z=I.length;J<Z;J++){let pe=I[J];he(pe,j),j+=pe.length}i.addGroup(te,s.length/3-te,1)}function he(te,j){let J=te.length;for(;--J>=0;){let Z=J,pe=J-1;pe<0&&(pe=te.length-1);for(let ie=0,me=h+g*2;ie<me;ie++){let Ke=ne*ie,qe=ne*(ie+1),A=j+Z+Ke,M=j+pe+Ke,U=j+pe+qe,Y=j+Z+qe;nt(A,M,U,Y)}}}function Me(te,j,J){l.push(te),l.push(j),l.push(J)}function we(te,j,J){It(te),It(j),It(J);let Z=s.length/3,pe=x.generateTopUV(i,s,Z-3,Z-2,Z-1);D(pe[0]),D(pe[1]),D(pe[2])}function nt(te,j,J,Z){It(te),It(j),It(Z),It(j),It(J),It(Z);let pe=s.length/3,ie=x.generateSideWallUV(i,s,pe-6,pe-3,pe-2,pe-1);D(ie[0]),D(ie[1]),D(ie[3]),D(ie[1]),D(ie[2]),D(ie[3])}function It(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function D(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return qb(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new hf[s.type]().fromJSON(s)),new n(i,e.options)}},Xb={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ce(r,o),new ce(a,l),new ce(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],_=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ce(o,1-l),new ce(c,1-u),new ce(d,1-m),new ce(_,1-p)]:[new ce(a,1-l),new ce(h,1-u),new ce(f,1-m),new ce(g,1-p)]}};function qb(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var li=class n extends Bt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let x=p*d-o;for(let b=0;b<c;b++){let y=b*u-r;m.push(y,-x,0),_.push(0,0,1),g.push(b/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){let b=x+c*p,y=x+c*(p+1),R=x+1+c*(p+1),T=x+1+c*p;f.push(b,y,T),f.push(y,R,T)}this.setIndex(f),this.setAttribute("position",new xt(m,3)),this.setAttribute("normal",new xt(_,3)),this.setAttribute("uv",new xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Aa=class n extends Bt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new P,m=new ce;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let p=r+g/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<s;_++){let g=_*(i+1);for(let p=0;p<i;p++){let x=p+g,b=x,y=x+i+1,R=x+i+2,T=x+1;a.push(b,y,T),a.push(y,R,T)}}this.setIndex(a),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var xi=class n extends Bt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,d=new P,f=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){let x=[],b=p/i,y=0;p===0&&o===0?y=.5/t:p===i&&l===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){let T=R/t;u.x=-e*Math.cos(s+T*r)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(s+T*r)*Math.sin(o+b*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(T+y,1-b),x.push(c++)}h.push(x)}for(let p=0;p<i;p++)for(let x=0;x<t;x++){let b=h[p][x+1],y=h[p][x],R=h[p+1][x],T=h[p+1][x+1];(p!==0||o>0)&&f.push(b,y,T),(p!==i-1||l<Math.PI)&&f.push(y,R,T)}this.setIndex(f),this.setAttribute("position",new xt(m,3)),this.setAttribute("normal",new xt(_,3)),this.setAttribute("uv",new xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var so=class n extends Bt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new P,u=new P,d=new P;for(let f=0;f<=i;f++)for(let m=0;m<=s;m++){let _=m/s*r,g=f/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){let _=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,x=(s+1)*f+m;o.push(_,g,x),o.push(g,p,x)}this.setIndex(o),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Fn=class extends oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$h,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ca=class extends oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$h,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hc=class extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=W_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Gc=class extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Sc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Yb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ws=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wc=class extends Ws{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rf,endingEnd:rf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case of:r=e,a=2*t-i;break;case af:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case of:o=e,l=2*i-t;break;case af:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(s-t),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,x=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,b=(-1-f)*g+(1.5+f)*_+.5*m,y=f*g-f*_;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+x*o[c+R]+b*o[l+R]+y*o[u+R];return r}},Xc=class extends Ws{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},qc=class extends Ws{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Un=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sc(t,this.TimeBufferType),this.values=Sc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Sc(e.times,Array),values:Sc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case na:t=this.InterpolantFactoryMethodDiscrete;break;case Cc:t=this.InterpolantFactoryMethodLinear;break;case Mc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return Cc;case this.InterpolantFactoryMethodSmooth:return Mc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Yb(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Mc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let _=t[u+m];if(_!==t[d+m]||_!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Cc;var gs=class extends Un{constructor(e,t,i){super(e,t,i)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=na;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Yc=class extends Un{constructor(e,t,i,s){super(e,t,i,s)}};Yc.prototype.ValueTypeName="color";var $c=class extends Un{constructor(e,t,i,s){super(e,t,i,s)}};$c.prototype.ValueTypeName="number";var Kc=class extends Ws{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)ri.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ra=class extends Un{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Kc(this.times,this.values,this.getValueSize(),e)}};Ra.prototype.ValueTypeName="quaternion";Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Un{constructor(e,t,i){super(e,t,i)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=na;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends Un{constructor(e,t,i,s){super(e,t,i,s)}};Zc.prototype.ValueTypeName="vector";var wc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Jc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},c0=new Jc,ro=class{constructor(e){this.manager=e!==void 0?e:c0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ro.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vr=new WeakMap,jc=class extends ro{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=wc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Vr.get(o);u===void 0&&(u=[],Vr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Wr("img");function l(){h(),t&&t(this);let u=Vr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Vr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),wc.remove(`image:${e}`);let d=Vr.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}Vr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),wc.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ys=class extends ro{constructor(e){super(e)}load(e,t,i,s){let r=new un,o=new jc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Xs=class extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},oo=class extends Xs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},nf=new ft,h_=new P,u_=new P,Ia=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qr,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;h_.setFromMatrixPosition(e.matrixWorld),t.position.copy(h_),u_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(u_),t.updateMatrixWorld(),nf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(nf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pf=class extends Ia{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=ra*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Pa=class extends Xs{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new pf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},d_=new ft,jo=new P,sf=new P,mf=class extends Ia{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new bt(2,1,1,1),new bt(0,1,1,1),new bt(3,1,1,1),new bt(1,1,1,1),new bt(3,0,1,1),new bt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),jo.setFromMatrixPosition(e.matrixWorld),i.position.copy(jo),sf.copy(i.position),sf.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(sf),i.updateMatrixWorld(),s.makeTranslation(-jo.x,-jo.y,-jo.z),d_.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(d_,i.coordinateSystem,i.reversedDepth)}},vs=class extends Xs{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new mf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Da=class extends ca{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gf=class extends Ia{constructor(){super(new Da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qs=class extends Xs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new gf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Qc=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ff="\\[\\]\\.:\\/",$b=new RegExp("["+Ff+"]","g"),Uf="[^"+Ff+"]",Kb="[^"+Ff.replace("\\.","")+"]",Zb=/((?:WC+[\/:])*)/.source.replace("WC",Uf),Jb=/(WCOD+)?/.source.replace("WCOD",Kb),jb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uf),Qb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uf),eS=new RegExp("^"+Zb+Jb+jb+Qb+"$"),tS=["material","materials","bones","map"],_f=class{constructor(e,t,i){let s=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($b,"")}static parseTrackName(e){let t=eS.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);tS.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=_f;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hR=new Float32Array(1);var f_=new ft,Na=class{constructor(e,t,i=0,s=1/0){this.ray=new Yr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new $r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return f_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(f_),this}intersectObject(e,t=!0,i=[]){return yf(e,this,i,t),i.sort(p_),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)yf(e[s],this,i,t);return i.sort(p_),i}};function p_(n,e){return n.distance-e.distance}function yf(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)yf(r[o],e,t,!0)}}function kf(n,e,t,i){let s=nS(i);switch(t){case Cf:return n*e;case gh:return n*e/s.components*s.byteLength;case _h:return n*e/s.components*s.byteLength;case If:return n*e*2/s.components*s.byteLength;case yh:return n*e*2/s.components*s.byteLength;case Rf:return n*e*3/s.components*s.byteLength;case Yn:return n*e*4/s.components*s.byteLength;case vh:return n*e*4/s.components*s.byteLength;case Ua:case ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ba:case za:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bh:case Mh:return Math.max(n,16)*Math.max(e,8)/4;case xh:case Sh:return Math.max(n,8)*Math.max(e,8)/2;case wh:case Eh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Th:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ah:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ch:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Rh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ph:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Dh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Lh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Oh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Uh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case kh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Bh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case zh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Vh:case Hh:case Gh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Wh:case Xh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case qh:case Yh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nS(n){switch(n){case ci:case wf:return{byteLength:1,components:1};case ao:case Ef:case lo:return{byteLength:2,components:1};case ph:case mh:return{byteLength:2,components:4};case bs:case fh:case hi:return{byteLength:4,components:1};case Tf:case Af:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function N0(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function aS(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let _=u[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var lS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cS=`#ifdef USE_ALPHAHASH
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
#endif`,hS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pS=`#ifdef USE_AOMAP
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
#endif`,mS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gS=`#ifdef USE_BATCHING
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
#endif`,_S=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bS=`#ifdef USE_IRIDESCENCE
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
#endif`,SS=`#ifdef USE_BUMPMAP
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
#endif`,MS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ES=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,TS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,AS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,CS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,RS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,IS=`#if defined( USE_COLOR_ALPHA )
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
#endif`,PS=`#define PI 3.141592653589793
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
} // validated`,DS=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,NS=`vec3 transformedNormal = objectNormal;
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
#endif`,LS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,OS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,FS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,US=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kS="gl_FragColor = linearToOutputTexel( gl_FragColor );",BS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zS=`#ifdef USE_ENVMAP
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
#endif`,VS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,HS=`#ifdef USE_ENVMAP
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
#endif`,GS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,WS=`#ifdef USE_ENVMAP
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
#endif`,XS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,YS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$S=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,KS=`#ifdef USE_GRADIENTMAP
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
}`,ZS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,JS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,QS=`uniform bool receiveShadow;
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
#endif`,eM=`#ifdef USE_ENVMAP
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
#endif`,tM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rM=`PhysicalMaterial material;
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
#endif`,oM=`struct PhysicalMaterial {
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
}`,aM=`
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
#endif`,lM=`#if defined( RE_IndirectDiffuse )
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
#endif`,cM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_M=`#if defined( USE_POINTS_UV )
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
#endif`,yM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,SM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,MM=`#ifdef USE_MORPHTARGETS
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
#endif`,wM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,EM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,TM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,AM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,CM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,IM=`#ifdef USE_NORMALMAP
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
#endif`,PM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,DM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,NM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,LM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,OM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,FM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,UM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,BM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,VM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,HM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,GM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,WM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,XM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qM=`float getShadowMask() {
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
}`,YM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$M=`#ifdef USE_SKINNING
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
#endif`,KM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ZM=`#ifdef USE_SKINNING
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
#endif`,JM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,QM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#ifdef USE_TRANSMISSION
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,a1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l1=`uniform sampler2D t2D;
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`#include <common>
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
}`,p1=`#if DEPTH_PACKING == 3200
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
}`,m1=`#define DISTANCE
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
}`,g1=`#define DISTANCE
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v1=`uniform float scale;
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
}`,x1=`uniform vec3 diffuse;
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
}`,b1=`#include <common>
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
}`,S1=`uniform vec3 diffuse;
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
}`,M1=`#define LAMBERT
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
}`,w1=`#define LAMBERT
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
}`,E1=`#define MATCAP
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
}`,T1=`#define MATCAP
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
}`,A1=`#define NORMAL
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
}`,C1=`#define NORMAL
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
}`,R1=`#define PHONG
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
}`,I1=`#define PHONG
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
}`,P1=`#define STANDARD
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
}`,D1=`#define STANDARD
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
}`,N1=`#define TOON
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
}`,L1=`#define TOON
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
}`,O1=`uniform float size;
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
}`,F1=`uniform vec3 diffuse;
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
}`,U1=`#include <common>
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
}`,k1=`uniform vec3 color;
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
}`,B1=`uniform float rotation;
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
}`,z1=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:lS,alphahash_pars_fragment:cS,alphamap_fragment:hS,alphamap_pars_fragment:uS,alphatest_fragment:dS,alphatest_pars_fragment:fS,aomap_fragment:pS,aomap_pars_fragment:mS,batching_pars_vertex:gS,batching_vertex:_S,begin_vertex:yS,beginnormal_vertex:vS,bsdfs:xS,iridescence_fragment:bS,bumpmap_pars_fragment:SS,clipping_planes_fragment:MS,clipping_planes_pars_fragment:wS,clipping_planes_pars_vertex:ES,clipping_planes_vertex:TS,color_fragment:AS,color_pars_fragment:CS,color_pars_vertex:RS,color_vertex:IS,common:PS,cube_uv_reflection_fragment:DS,defaultnormal_vertex:NS,displacementmap_pars_vertex:LS,displacementmap_vertex:OS,emissivemap_fragment:FS,emissivemap_pars_fragment:US,colorspace_fragment:kS,colorspace_pars_fragment:BS,envmap_fragment:zS,envmap_common_pars_fragment:VS,envmap_pars_fragment:HS,envmap_pars_vertex:GS,envmap_physical_pars_fragment:eM,envmap_vertex:WS,fog_vertex:XS,fog_pars_vertex:qS,fog_fragment:YS,fog_pars_fragment:$S,gradientmap_pars_fragment:KS,lightmap_pars_fragment:ZS,lights_lambert_fragment:JS,lights_lambert_pars_fragment:jS,lights_pars_begin:QS,lights_toon_fragment:tM,lights_toon_pars_fragment:nM,lights_phong_fragment:iM,lights_phong_pars_fragment:sM,lights_physical_fragment:rM,lights_physical_pars_fragment:oM,lights_fragment_begin:aM,lights_fragment_maps:lM,lights_fragment_end:cM,logdepthbuf_fragment:hM,logdepthbuf_pars_fragment:uM,logdepthbuf_pars_vertex:dM,logdepthbuf_vertex:fM,map_fragment:pM,map_pars_fragment:mM,map_particle_fragment:gM,map_particle_pars_fragment:_M,metalnessmap_fragment:yM,metalnessmap_pars_fragment:vM,morphinstance_vertex:xM,morphcolor_vertex:bM,morphnormal_vertex:SM,morphtarget_pars_vertex:MM,morphtarget_vertex:wM,normal_fragment_begin:EM,normal_fragment_maps:TM,normal_pars_fragment:AM,normal_pars_vertex:CM,normal_vertex:RM,normalmap_pars_fragment:IM,clearcoat_normal_fragment_begin:PM,clearcoat_normal_fragment_maps:DM,clearcoat_pars_fragment:NM,iridescence_pars_fragment:LM,opaque_fragment:OM,packing:FM,premultiplied_alpha_fragment:UM,project_vertex:kM,dithering_fragment:BM,dithering_pars_fragment:zM,roughnessmap_fragment:VM,roughnessmap_pars_fragment:HM,shadowmap_pars_fragment:GM,shadowmap_pars_vertex:WM,shadowmap_vertex:XM,shadowmask_pars_fragment:qM,skinbase_vertex:YM,skinning_pars_vertex:$M,skinning_vertex:KM,skinnormal_vertex:ZM,specularmap_fragment:JM,specularmap_pars_fragment:jM,tonemapping_fragment:QM,tonemapping_pars_fragment:e1,transmission_fragment:t1,transmission_pars_fragment:n1,uv_pars_fragment:i1,uv_pars_vertex:s1,uv_vertex:r1,worldpos_vertex:o1,background_vert:a1,background_frag:l1,backgroundCube_vert:c1,backgroundCube_frag:h1,cube_vert:u1,cube_frag:d1,depth_vert:f1,depth_frag:p1,distanceRGBA_vert:m1,distanceRGBA_frag:g1,equirect_vert:_1,equirect_frag:y1,linedashed_vert:v1,linedashed_frag:x1,meshbasic_vert:b1,meshbasic_frag:S1,meshlambert_vert:M1,meshlambert_frag:w1,meshmatcap_vert:E1,meshmatcap_frag:T1,meshnormal_vert:A1,meshnormal_frag:C1,meshphong_vert:R1,meshphong_frag:I1,meshphysical_vert:P1,meshphysical_frag:D1,meshtoon_vert:N1,meshtoon_frag:L1,points_vert:O1,points_frag:F1,shadow_vert:U1,shadow_frag:k1,sprite_vert:B1,sprite_frag:z1},_e={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Mi={basic:{uniforms:dn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:dn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ye(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:dn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:dn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:dn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Ye(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:dn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:dn([_e.points,_e.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:dn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:dn([_e.common,_e.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:dn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:dn([_e.sprite,_e.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:dn([_e.common,_e.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:dn([_e.lights,_e.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Mi.physical={uniforms:dn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Kh={r:0,b:0,g:0},Zs=new yn,V1=new ft;function H1(n,e,t,i,s,r,o){let a=new Ye(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function _(b){let y=!1,R=m(b);R===null?p(a,l):R&&R.isColor&&(p(R,1),y=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(b,y){let R=m(y);R&&(R.isCubeTexture||R.mapping===Oa)?(h===void 0&&(h=new ct(new yi(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:Ks(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Zs.copy(y.backgroundRotation),Zs.x*=-1,Zs.y*=-1,Zs.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Zs.y*=-1,Zs.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(V1.makeRotationFromEuler(Zs)),h.material.toneMapped=dt.getTransfer(R.colorSpace)!==St,(u!==R||d!==R.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,f=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new ct(new li(2,2),new ai({name:"BackgroundMaterial",uniforms:Ks(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=dt.getTransfer(R.colorSpace)!==St,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=R,d=R.version,f=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,y){b.getRGB(Kh,Lf(n)),i.buffers.color.setClear(Kh.r,Kh.g,Kh.b,y,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:_,addToRenderList:g,dispose:x}}function G1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(v,I,L,k,W){let X=!1,q=u(k,L,I);r!==q&&(r=q,c(r.object)),X=f(v,k,L,W),X&&m(v,k,L,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(v,I,L,k),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function u(v,I,L){let k=L.wireframe===!0,W=i[v.id];W===void 0&&(W={},i[v.id]=W);let X=W[I.id];X===void 0&&(X={},W[I.id]=X);let q=X[k];return q===void 0&&(q=d(l()),X[k]=q),q}function d(v){let I=[],L=[],k=[];for(let W=0;W<t;W++)I[W]=0,L[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:k,object:v,attributes:{},index:null}}function f(v,I,L,k){let W=r.attributes,X=I.attributes,q=0,ne=L.getAttributes();for(let G in ne)if(ne[G].location>=0){let ve=W[G],Ee=X[G];if(Ee===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(Ee=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(Ee=v.instanceColor)),ve===void 0||ve.attribute!==Ee||Ee&&ve.data!==Ee.data)return!0;q++}return r.attributesNum!==q||r.index!==k}function m(v,I,L,k){let W={},X=I.attributes,q=0,ne=L.getAttributes();for(let G in ne)if(ne[G].location>=0){let ve=X[G];ve===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(ve=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(ve=v.instanceColor));let Ee={};Ee.attribute=ve,ve&&ve.data&&(Ee.data=ve.data),W[G]=Ee,q++}r.attributes=W,r.attributesNum=q,r.index=k}function _(){let v=r.newAttributes;for(let I=0,L=v.length;I<L;I++)v[I]=0}function g(v){p(v,0)}function p(v,I){let L=r.newAttributes,k=r.enabledAttributes,W=r.attributeDivisors;L[v]=1,k[v]===0&&(n.enableVertexAttribArray(v),k[v]=1),W[v]!==I&&(n.vertexAttribDivisor(v,I),W[v]=I)}function x(){let v=r.newAttributes,I=r.enabledAttributes;for(let L=0,k=I.length;L<k;L++)I[L]!==v[L]&&(n.disableVertexAttribArray(L),I[L]=0)}function b(v,I,L,k,W,X,q){q===!0?n.vertexAttribIPointer(v,I,L,W,X):n.vertexAttribPointer(v,I,L,k,W,X)}function y(v,I,L,k){_();let W=k.attributes,X=L.getAttributes(),q=I.defaultAttributeValues;for(let ne in X){let G=X[ne];if(G.location>=0){let fe=W[ne];if(fe===void 0&&(ne==="instanceMatrix"&&v.instanceMatrix&&(fe=v.instanceMatrix),ne==="instanceColor"&&v.instanceColor&&(fe=v.instanceColor)),fe!==void 0){let ve=fe.normalized,Ee=fe.itemSize,Ge=e.get(fe);if(Ge===void 0)continue;let rt=Ge.buffer,K=Ge.type,de=Ge.bytesPerElement,B=K===n.INT||K===n.UNSIGNED_INT||fe.gpuType===fh;if(fe.isInterleavedBufferAttribute){let z=fe.data,he=z.stride,Me=fe.offset;if(z.isInstancedInterleavedBuffer){for(let we=0;we<G.locationSize;we++)p(G.location+we,z.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let we=0;we<G.locationSize;we++)g(G.location+we);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let we=0;we<G.locationSize;we++)b(G.location+we,Ee/G.locationSize,K,ve,he*de,(Me+Ee/G.locationSize*we)*de,B)}else{if(fe.isInstancedBufferAttribute){for(let z=0;z<G.locationSize;z++)p(G.location+z,fe.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let z=0;z<G.locationSize;z++)g(G.location+z);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let z=0;z<G.locationSize;z++)b(G.location+z,Ee/G.locationSize,K,ve,Ee*de,Ee/G.locationSize*z*de,B)}}else if(q!==void 0){let ve=q[ne];if(ve!==void 0)switch(ve.length){case 2:n.vertexAttrib2fv(G.location,ve);break;case 3:n.vertexAttrib3fv(G.location,ve);break;case 4:n.vertexAttrib4fv(G.location,ve);break;default:n.vertexAttrib1fv(G.location,ve)}}}}x()}function R(){C();for(let v in i){let I=i[v];for(let L in I){let k=I[L];for(let W in k)h(k[W].object),delete k[W];delete I[L]}delete i[v]}}function T(v){if(i[v.id]===void 0)return;let I=i[v.id];for(let L in I){let k=I[L];for(let W in k)h(k[W].object),delete k[W];delete I[L]}delete i[v.id]}function E(v){for(let I in i){let L=i[I];if(L[v.id]===void 0)continue;let k=L[v.id];for(let W in k)h(k[W].object),delete k[W];delete L[v.id]}}function C(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function W1(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function X1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Yn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===lo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ci&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==hi&&!C)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:R,maxSamples:T}}function q1(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Gn,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let x=r?0:i,b=x*4,y=p.clippingState||null;l.value=y,y=h(m,d,b,f);for(let R=0;R!==b;++R)y[R]=t[R];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=f+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,y=f;b!==_;++b,y+=4)o.copy(u[b]).applyMatrix4(x,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Y1(n){let e=new WeakMap;function t(o,a){return a===hh?o.mapping=Ys:a===uh&&(o.mapping=$s),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===hh||a===uh)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Lc(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var fo=4,h0=[.125,.215,.35,.446,.526,.582],Qs=20,Bf=new Da,u0=new Ye,zf=null,Vf=0,Hf=0,Gf=!1,js=(1+Math.sqrt(5))/2,uo=1/js,d0=[new P(-js,uo,0),new P(js,uo,0),new P(-uo,0,js),new P(uo,0,js),new P(0,js,-uo),new P(0,js,uo),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],$1=new P,mo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=$1}=r;zf=this._renderer.getRenderTarget(),Vf=this._renderer.getActiveCubeFace(),Hf=this._renderer.getActiveMipmapLevel(),Gf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=m0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=p0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zf,Vf,Hf),this._renderer.xr.enabled=Gf,e.scissorTest=!1,Zh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ys||e.mapping===$s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zf=this._renderer.getRenderTarget(),Vf=this._renderer.getActiveCubeFace(),Hf=this._renderer.getActiveMipmapLevel(),Gf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:lo,format:Yn,colorSpace:Vs,depthBuffer:!1},s=f0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=f0(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=K1(r)),this._blurMaterial=Z1(r,e,t)}return s}_compileMaterial(e){let t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,Bf)}_sceneToCubeUV(e,t,i,s,r){let l=new Jt(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(u0),u.toneMapping=qi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new qn({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),g=new ct(new yi,_),p=!1,x=e.background;x?x.isColor&&(_.color.copy(x),e.background=null,p=!0):(_.color.copy(u0),p=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let R=this._cubeSize;Zh(s,y*R,b>2?R:0,R,R),u.setRenderTarget(s),p&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=x}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ys||e.mapping===$s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=m0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=p0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ct(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Zh(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Bf)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=d0[(s-r-1)%d0.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ct(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Qs-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Qs;g>Qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Qs}`);let p=[],x=0;for(let E=0;E<Qs;++E){let C=E/_,S=Math.exp(-C*C/2);p.push(S),E===0?x+=S:E<g&&(x+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/x;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=m,d.mipInt.value=b-i;let y=this._sizeLods[s],R=3*y*(s>b-fo?s-b+fo:0),T=4*(this._cubeSize-y);Zh(t,R,T,3*y,2*y),l.setRenderTarget(t),l.render(u,Bf)}};function K1(n){let e=[],t=[],i=[],s=n,r=n-fo+1+h0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-fo?l=h0[o-n+fo-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,x=new Float32Array(_*m*f),b=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let T=0;T<f;T++){let E=T%3*2/3-1,C=T>2?0:-1,S=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];x.set(S,_*m*T),b.set(d,g*m*T);let v=[T,T,T,T,T,T];y.set(v,p*m*T)}let R=new Bt;R.setAttribute("position",new Dt(x,_)),R.setAttribute("uv",new Dt(b,g)),R.setAttribute("faceIndex",new Dt(y,p)),e.push(R),s>fo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function f0(n,e,t){let i=new Wn(n,e,t);return i.texture.mapping=Oa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zh(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Z1(n,e,t){let i=new Float32Array(Qs),s=new P(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:Qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qf(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function p0(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qf(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function m0(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Qf(){return`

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
	`}function J1(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===hh||l===uh,h=l===Ys||l===$s;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new mo(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new mo(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function j1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Xr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Q1(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,m=u.attributes.position,_=0;if(f!==null){let x=f.array;_=f.version;for(let b=0,y=x.length;b<y;b+=3){let R=x[b+0],T=x[b+1],E=x[b+2];d.push(R,T,T,E,E,R)}}else if(m!==void 0){let x=m.array;_=m.version;for(let b=0,y=x.length/3-1;b<y;b+=3){let R=b+0,T=b+1,E=b+2;d.push(R,T,T,E,E,R)}}else return;let g=new(Nf(d)?la:aa)(d,1);g.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ew(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function c(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,d*o,m),t.update(f,i,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,i,1)}function u(d,f,m,_){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,m);let p=0;for(let x=0;x<m;x++)p+=f[x]*_[x];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function tw(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function nw(n,e,t){let i=new WeakMap,s=new bt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let S=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),_===!0&&(b=3);let y=a.attributes.position.count*b,R=1;y>e.maxTextureSize&&(R=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*R*4*u),E=new oa(T,y,R,u);E.type=hi,E.needsUpdate=!0;let C=b*4;for(let v=0;v<u;v++){let I=g[v],L=p[v],k=x[v],W=y*R*4*v;for(let X=0;X<I.count;X++){let q=X*C;f===!0&&(s.fromBufferAttribute(I,X),T[W+q+0]=s.x,T[W+q+1]=s.y,T[W+q+2]=s.z,T[W+q+3]=0),m===!0&&(s.fromBufferAttribute(L,X),T[W+q+4]=s.x,T[W+q+5]=s.y,T[W+q+6]=s.z,T[W+q+7]=0),_===!0&&(s.fromBufferAttribute(k,X),T[W+q+8]=s.x,T[W+q+9]=s.y,T[W+q+10]=s.z,T[W+q+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new ce(y,R)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function iw(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var L0=new un,g0=new ma(1,1),O0=new oa,F0=new Dc,U0=new ha,_0=[],y0=[],v0=new Float32Array(16),x0=new Float32Array(9),b0=new Float32Array(4);function go(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=_0[s];if(r===void 0&&(r=new Float32Array(s),_0[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Qh(n,e){let t=y0[e];t===void 0&&(t=new Int32Array(e),y0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function sw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function rw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function ow(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function aw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function lw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,i))return;b0.set(i),n.uniformMatrix2fv(this.addr,!1,b0),Qt(t,i)}}function cw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,i))return;x0.set(i),n.uniformMatrix3fv(this.addr,!1,x0),Qt(t,i)}}function hw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,i))return;v0.set(i),n.uniformMatrix4fv(this.addr,!1,v0),Qt(t,i)}}function uw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function dw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function fw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function pw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function mw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function gw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function _w(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function yw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function vw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(g0.compareFunction=Pf,r=g0):r=L0,t.setTexture2D(e||r,s)}function xw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||F0,s)}function bw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||U0,s)}function Sw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||O0,s)}function Mw(n){switch(n){case 5126:return sw;case 35664:return rw;case 35665:return ow;case 35666:return aw;case 35674:return lw;case 35675:return cw;case 35676:return hw;case 5124:case 35670:return uw;case 35667:case 35671:return dw;case 35668:case 35672:return fw;case 35669:case 35673:return pw;case 5125:return mw;case 36294:return gw;case 36295:return _w;case 36296:return yw;case 35678:case 36198:case 36298:case 36306:case 35682:return vw;case 35679:case 36299:case 36307:return xw;case 35680:case 36300:case 36308:case 36293:return bw;case 36289:case 36303:case 36311:case 36292:return Sw}}function ww(n,e){n.uniform1fv(this.addr,e)}function Ew(n,e){let t=go(e,this.size,2);n.uniform2fv(this.addr,t)}function Tw(n,e){let t=go(e,this.size,3);n.uniform3fv(this.addr,t)}function Aw(n,e){let t=go(e,this.size,4);n.uniform4fv(this.addr,t)}function Cw(n,e){let t=go(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Rw(n,e){let t=go(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Iw(n,e){let t=go(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Pw(n,e){n.uniform1iv(this.addr,e)}function Dw(n,e){n.uniform2iv(this.addr,e)}function Nw(n,e){n.uniform3iv(this.addr,e)}function Lw(n,e){n.uniform4iv(this.addr,e)}function Ow(n,e){n.uniform1uiv(this.addr,e)}function Fw(n,e){n.uniform2uiv(this.addr,e)}function Uw(n,e){n.uniform3uiv(this.addr,e)}function kw(n,e){n.uniform4uiv(this.addr,e)}function Bw(n,e,t){let i=this.cache,s=e.length,r=Qh(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||L0,r[o])}function zw(n,e,t){let i=this.cache,s=e.length,r=Qh(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||F0,r[o])}function Vw(n,e,t){let i=this.cache,s=e.length,r=Qh(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||U0,r[o])}function Hw(n,e,t){let i=this.cache,s=e.length,r=Qh(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||O0,r[o])}function Gw(n){switch(n){case 5126:return ww;case 35664:return Ew;case 35665:return Tw;case 35666:return Aw;case 35674:return Cw;case 35675:return Rw;case 35676:return Iw;case 5124:case 35670:return Pw;case 35667:case 35671:return Dw;case 35668:case 35672:return Nw;case 35669:case 35673:return Lw;case 5125:return Ow;case 36294:return Fw;case 36295:return Uw;case 36296:return kw;case 35678:case 36198:case 36298:case 36306:case 35682:return Bw;case 35679:case 36299:case 36307:return zw;case 35680:case 36300:case 36308:case 36293:return Vw;case 36289:case 36303:case 36311:case 36292:return Hw}}var Xf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Mw(t.type)}},qf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gw(t.type)}},Yf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Wf=/(\w+)(\])?(\[|\.)?/g;function S0(n,e){n.seq.push(e),n.map[e.id]=e}function Ww(n,e,t){let i=n.name,s=i.length;for(Wf.lastIndex=0;;){let r=Wf.exec(i),o=Wf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){S0(t,c===void 0?new Xf(a,n,e):new qf(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Yf(a),S0(t,u)),t=u}}}var po=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Ww(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function M0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Xw=37297,qw=0;function Yw(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var w0=new Je;function $w(n){dt._getMatrix(w0,dt.workingColorSpace,n);let e=`mat3( ${w0.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case ia:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function E0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Yw(n.getShaderSource(e),a)}else return r}function Kw(n,e){let t=$w(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Zw(n,e){let t;switch(e){case U_:t="Linear";break;case k_:t="Reinhard";break;case B_:t="Cineon";break;case z_:t="ACESFilmic";break;case H_:t="AgX";break;case ch:t="Neutral";break;case V_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jh=new P;function Jw(){dt.getLuminanceCoefficients(Jh);let n=Jh.x.toFixed(4),e=Jh.y.toFixed(4),t=Jh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function Qw(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function eE(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Va(n){return n!==""}function T0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function A0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var tE=/^[ \t]*#include +<([\w\d./]+)>/gm;function $f(n){return n.replace(tE,iE)}var nE=new Map;function iE(n,e){let t=je[e];if(t===void 0){let i=nE.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return $f(t)}var sE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function C0(n){return n.replace(sE,rE)}function rE(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function R0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function oE(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===xf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===eh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function aE(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ys:case $s:e="ENVMAP_TYPE_CUBE";break;case Oa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function lE(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===$s&&(e="ENVMAP_MODE_REFRACTION"),e}function cE(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case lh:e="ENVMAP_BLENDING_MULTIPLY";break;case O_:e="ENVMAP_BLENDING_MIX";break;case F_:e="ENVMAP_BLENDING_ADD";break}return e}function hE(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function uE(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=oE(t),c=aE(t),h=lE(t),u=cE(t),d=hE(t),f=jw(t),m=Qw(r),_=s.createProgram(),g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Va).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Va).join(`
`),p.length>0&&(p+=`
`)):(g=[R0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),p=[R0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?je.tonemapping_pars_fragment:"",t.toneMapping!==qi?Zw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Kw("linearToOutputTexel",t.outputColorSpace),Jw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Va).join(`
`)),o=$f(o),o=T0(o,t),o=A0(o,t),a=$f(a),a=T0(a,t),a=A0(a,t),o=C0(o),a=C0(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Df?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=x+g+o,y=x+p+a,R=M0(s,s.VERTEX_SHADER,b),T=M0(s,s.FRAGMENT_SHADER,y);s.attachShader(_,R),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(I){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(R)||"",W=s.getShaderInfoLog(T)||"",X=L.trim(),q=k.trim(),ne=W.trim(),G=!0,fe=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,R,T);else{let ve=E0(s,R,"vertex"),Ee=E0(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+ve+`
`+Ee)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(q===""||ne==="")&&(fe=!1);fe&&(I.diagnostics={runnable:G,programLog:X,vertexShader:{log:q,prefix:g},fragmentShader:{log:ne,prefix:p}})}s.deleteShader(R),s.deleteShader(T),C=new po(s,_),S=eE(s,_)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,Xw)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qw++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=T,this}var dE=0,Kf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Zf(e),t.set(e,i)),i}},Zf=class{constructor(e){this.id=dE++,this.code=e,this.usedTimes=0}};function fE(n,e,t,i,s,r,o){let a=new $r,l=new Kf,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,v,I,L,k){let W=L.fog,X=k.geometry,q=S.isMeshStandardMaterial?L.environment:null,ne=(S.isMeshStandardMaterial?t:e).get(S.envMap||q),G=ne&&ne.mapping===Oa?ne.image.height:null,fe=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let ve=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ee=ve!==void 0?ve.length:0,Ge=0;X.morphAttributes.position!==void 0&&(Ge=1),X.morphAttributes.normal!==void 0&&(Ge=2),X.morphAttributes.color!==void 0&&(Ge=3);let rt,K,de,B;if(fe){let yt=Mi[fe];rt=yt.vertexShader,K=yt.fragmentShader}else rt=S.vertexShader,K=S.fragmentShader,l.update(S),de=l.getVertexShaderID(S),B=l.getFragmentShaderID(S);let z=n.getRenderTarget(),he=n.state.buffers.depth.getReversed(),Me=k.isInstancedMesh===!0,we=k.isBatchedMesh===!0,nt=!!S.map,It=!!S.matcap,D=!!ne,te=!!S.aoMap,j=!!S.lightMap,J=!!S.bumpMap,Z=!!S.normalMap,pe=!!S.displacementMap,ie=!!S.emissiveMap,me=!!S.metalnessMap,Ke=!!S.roughnessMap,qe=S.anisotropy>0,A=S.clearcoat>0,M=S.dispersion>0,U=S.iridescence>0,Y=S.sheen>0,ee=S.transmission>0,$=qe&&!!S.anisotropyMap,Le=A&&!!S.clearcoatMap,ue=A&&!!S.clearcoatNormalMap,Pe=A&&!!S.clearcoatRoughnessMap,De=U&&!!S.iridescenceMap,se=U&&!!S.iridescenceThicknessMap,Se=Y&&!!S.sheenColorMap,Ve=Y&&!!S.sheenRoughnessMap,Fe=!!S.specularMap,xe=!!S.specularColorMap,Qe=!!S.specularIntensityMap,N=ee&&!!S.transmissionMap,le=ee&&!!S.thicknessMap,ge=!!S.gradientMap,Re=!!S.alphaMap,re=S.alphaTest>0,Q=!!S.alphaHash,Ne=!!S.extensions,Ze=qi;S.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ze=n.toneMapping);let Pt={shaderID:fe,shaderType:S.type,shaderName:S.name,vertexShader:rt,fragmentShader:K,defines:S.defines,customVertexShaderID:de,customFragmentShaderID:B,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:we,batchingColor:we&&k._colorsTexture!==null,instancing:Me,instancingColor:Me&&k.instanceColor!==null,instancingMorph:Me&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:z===null?n.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Vs,alphaToCoverage:!!S.alphaToCoverage,map:nt,matcap:It,envMap:D,envMapMode:D&&ne.mapping,envMapCubeUVHeight:G,aoMap:te,lightMap:j,bumpMap:J,normalMap:Z,displacementMap:d&&pe,emissiveMap:ie,normalMapObjectSpace:Z&&S.normalMapType===q_,normalMapTangentSpace:Z&&S.normalMapType===$h,metalnessMap:me,roughnessMap:Ke,anisotropy:qe,anisotropyMap:$,clearcoat:A,clearcoatMap:Le,clearcoatNormalMap:ue,clearcoatRoughnessMap:Pe,dispersion:M,iridescence:U,iridescenceMap:De,iridescenceThicknessMap:se,sheen:Y,sheenColorMap:Se,sheenRoughnessMap:Ve,specularMap:Fe,specularColorMap:xe,specularIntensityMap:Qe,transmission:ee,transmissionMap:N,thicknessMap:le,gradientMap:ge,opaque:S.transparent===!1&&S.blending===Bs&&S.alphaToCoverage===!1,alphaMap:Re,alphaTest:re,alphaHash:Q,combine:S.combine,mapUv:nt&&_(S.map.channel),aoMapUv:te&&_(S.aoMap.channel),lightMapUv:j&&_(S.lightMap.channel),bumpMapUv:J&&_(S.bumpMap.channel),normalMapUv:Z&&_(S.normalMap.channel),displacementMapUv:pe&&_(S.displacementMap.channel),emissiveMapUv:ie&&_(S.emissiveMap.channel),metalnessMapUv:me&&_(S.metalnessMap.channel),roughnessMapUv:Ke&&_(S.roughnessMap.channel),anisotropyMapUv:$&&_(S.anisotropyMap.channel),clearcoatMapUv:Le&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ue&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:se&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&_(S.sheenRoughnessMap.channel),specularMapUv:Fe&&_(S.specularMap.channel),specularColorMapUv:xe&&_(S.specularColorMap.channel),specularIntensityMapUv:Qe&&_(S.specularIntensityMap.channel),transmissionMapUv:N&&_(S.transmissionMap.channel),thicknessMapUv:le&&_(S.thicknessMap.channel),alphaMapUv:Re&&_(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Z||qe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!X.attributes.uv&&(nt||Re),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:he,skinning:k.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Ge,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ze,decodeVideoTexture:nt&&S.map.isVideoTexture===!0&&dt.getTransfer(S.map.colorSpace)===St,decodeVideoTextureEmissive:ie&&S.emissiveMap.isVideoTexture===!0&&dt.getTransfer(S.emissiveMap.colorSpace)===St,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Si,flipSided:S.side===on,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ne&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&S.extensions.multiDraw===!0||we)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function p(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)v.push(I),v.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(x(v,S),b(v,S),v.push(n.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function x(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function b(S,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let v=m[S.type],I;if(v){let L=Mi[v];I=i0.clone(L.uniforms)}else I=S.uniforms;return I}function R(S,v){let I;for(let L=0,k=h.length;L<k;L++){let W=h[L];if(W.cacheKey===v){I=W,++I.usedTimes;break}}return I===void 0&&(I=new uE(n,v,S,r),h.push(I)),I}function T(S){if(--S.usedTimes===0){let v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:C}}function pE(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function mE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function I0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function P0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,f,m,_,g){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),e++,p}function a(u,d,f,m,_,g){let p=o(u,d,f,m,_,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,m,_,g){let p=o(u,d,f,m,_,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||mE),i.length>1&&i.sort(d||I0),s.length>1&&s.sort(d||I0)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function gE(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new P0,n.set(i,[o])):s>=r.length?(o=new P0,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function _E(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Ye};break;case"SpotLight":t={position:new P,direction:new P,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function yE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var vE=0;function xE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function bE(n){let e=new _E,t=yE(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let s=new P,r=new ft,o=new ft;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,x=0,b=0,y=0,R=0,T=0,E=0;c.sort(xE);for(let S=0,v=c.length;S<v;S++){let I=c[S],L=I.color,k=I.intensity,W=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=L.r*k,u+=L.g*k,d+=L.b*k;else if(I.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(I.sh.coefficients[q],k);E++}else if(I.isDirectionalLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ne=I.shadow,G=t.get(I);G.shadowIntensity=ne.intensity,G.shadowBias=ne.bias,G.shadowNormalBias=ne.normalBias,G.shadowRadius=ne.radius,G.shadowMapSize=ne.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=X,i.directionalShadowMatrix[f]=I.shadow.matrix,x++}i.directional[f]=q,f++}else if(I.isSpotLight){let q=e.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(L).multiplyScalar(k),q.distance=W,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,i.spot[_]=q;let ne=I.shadow;if(I.map&&(i.spotLightMap[R]=I.map,R++,ne.updateMatrices(I),I.castShadow&&T++),i.spotLightMatrix[_]=ne.matrix,I.castShadow){let G=t.get(I);G.shadowIntensity=ne.intensity,G.shadowBias=ne.bias,G.shadowNormalBias=ne.normalBias,G.shadowRadius=ne.radius,G.shadowMapSize=ne.mapSize,i.spotShadow[_]=G,i.spotShadowMap[_]=X,y++}_++}else if(I.isRectAreaLight){let q=e.get(I);q.color.copy(L).multiplyScalar(k),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),i.rectArea[g]=q,g++}else if(I.isPointLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let ne=I.shadow,G=t.get(I);G.shadowIntensity=ne.intensity,G.shadowBias=ne.bias,G.shadowNormalBias=ne.normalBias,G.shadowRadius=ne.radius,G.shadowMapSize=ne.mapSize,G.shadowCameraNear=ne.camera.near,G.shadowCameraFar=ne.camera.far,i.pointShadow[m]=G,i.pointShadowMap[m]=X,i.pointShadowMatrix[m]=I.shadow.matrix,b++}i.point[m]=q,m++}else if(I.isHemisphereLight){let q=e.get(I);q.skyColor.copy(I.color).multiplyScalar(k),q.groundColor.copy(I.groundColor).multiplyScalar(k),i.hemi[p]=q,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==f||C.pointLength!==m||C.spotLength!==_||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==x||C.numPointShadows!==b||C.numSpotShadows!==y||C.numSpotMaps!==R||C.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+R-T,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=E,C.directionalLength=f,C.pointLength=m,C.spotLength=_,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=x,C.numPointShadows=b,C.numSpotShadows=y,C.numSpotMaps=R,C.numLightProbes=E,i.version=vE++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0,g=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let b=c[p];if(b.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(b.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let y=i.hemi[_];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function D0(n){let e=new bE(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function SE(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new D0(n),e.set(s,[a])):r>=o.length?(a=new D0(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var ME=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wE=`uniform sampler2D shadow_pass;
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
}`;function EE(n,e,t){let i=new Qr,s=new ce,r=new ce,o=new bt,a=new Hc({depthPacking:X_}),l=new Gc,c={},h=t.maxTextureSize,u={[si]:on,[on]:si,[Si]:Si},d=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:ME,fragmentShader:wE}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Bt;m.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ct(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xf;let p=this.type;this.render=function(T,E,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let S=n.getRenderTarget(),v=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Xi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let k=p!==bi&&this.type===bi,W=p===bi&&this.type!==bi;for(let X=0,q=T.length;X<q;X++){let ne=T[X],G=ne.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let fe=G.getFrameExtents();if(s.multiply(fe),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/fe.x),s.x=r.x*fe.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/fe.y),s.y=r.y*fe.y,G.mapSize.y=r.y)),G.map===null||k===!0||W===!0){let Ee=this.type!==bi?{minFilter:En,magFilter:En}:{};G.map!==null&&G.map.dispose(),G.map=new Wn(s.x,s.y,Ee),G.map.texture.name=ne.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let ve=G.getViewportCount();for(let Ee=0;Ee<ve;Ee++){let Ge=G.getViewport(Ee);o.set(r.x*Ge.x,r.y*Ge.y,r.x*Ge.z,r.y*Ge.w),L.viewport(o),G.updateMatrices(ne,Ee),i=G.getFrustum(),y(E,C,G.camera,ne,this.type)}G.isPointLightShadow!==!0&&this.type===bi&&x(G,C),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(S,v,I)};function x(T,E){let C=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Wn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(E,null,C,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(E,null,C,f,_,null)}function b(T,E,C,S){let v=null,I=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)v=I;else if(v=C.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let L=v.uuid,k=E.uuid,W=c[L];W===void 0&&(W={},c[L]=W);let X=W[k];X===void 0&&(X=v.clone(),W[k]=X,E.addEventListener("dispose",R)),v=X}if(v.visible=E.visible,v.wireframe=E.wireframe,S===bi?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:u[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,C.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let L=n.properties.get(v);L.light=C}return v}function y(T,E,C,S,v){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===bi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let k=e.update(T),W=T.material;if(Array.isArray(W)){let X=k.groups;for(let q=0,ne=X.length;q<ne;q++){let G=X[q],fe=W[G.materialIndex];if(fe&&fe.visible){let ve=b(T,fe,S,v);T.onBeforeShadow(n,T,E,C,k,ve,G),n.renderBufferDirect(C,null,k,ve,T,G),T.onAfterShadow(n,T,E,C,k,ve,G)}}}else if(W.visible){let X=b(T,W,S,v);T.onBeforeShadow(n,T,E,C,k,X,null),n.renderBufferDirect(C,null,k,X,T,null),T.onAfterShadow(n,T,E,C,k,X,null)}}let L=T.children;for(let k=0,W=L.length;k<W;k++)y(L[k],E,C,S,v)}function R(T){T.target.removeEventListener("dispose",R);for(let C in c){let S=c[C],v=T.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var TE={[th]:nh,[ih]:oh,[sh]:ah,[zs]:rh,[nh]:th,[oh]:ih,[ah]:sh,[rh]:zs};function AE(n,e){function t(){let N=!1,le=new bt,ge=null,Re=new bt(0,0,0,0);return{setMask:function(re){ge!==re&&!N&&(n.colorMask(re,re,re,re),ge=re)},setLocked:function(re){N=re},setClear:function(re,Q,Ne,Ze,Pt){Pt===!0&&(re*=Ze,Q*=Ze,Ne*=Ze),le.set(re,Q,Ne,Ze),Re.equals(le)===!1&&(n.clearColor(re,Q,Ne,Ze),Re.copy(le))},reset:function(){N=!1,ge=null,Re.set(-1,0,0,0)}}}function i(){let N=!1,le=!1,ge=null,Re=null,re=null;return{setReversed:function(Q){if(le!==Q){let Ne=e.get("EXT_clip_control");Q?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),le=Q;let Ze=re;re=null,this.setClear(Ze)}},getReversed:function(){return le},setTest:function(Q){Q?z(n.DEPTH_TEST):he(n.DEPTH_TEST)},setMask:function(Q){ge!==Q&&!N&&(n.depthMask(Q),ge=Q)},setFunc:function(Q){if(le&&(Q=TE[Q]),Re!==Q){switch(Q){case th:n.depthFunc(n.NEVER);break;case nh:n.depthFunc(n.ALWAYS);break;case ih:n.depthFunc(n.LESS);break;case zs:n.depthFunc(n.LEQUAL);break;case sh:n.depthFunc(n.EQUAL);break;case rh:n.depthFunc(n.GEQUAL);break;case oh:n.depthFunc(n.GREATER);break;case ah:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Re=Q}},setLocked:function(Q){N=Q},setClear:function(Q){re!==Q&&(le&&(Q=1-Q),n.clearDepth(Q),re=Q)},reset:function(){N=!1,ge=null,Re=null,re=null,le=!1}}}function s(){let N=!1,le=null,ge=null,Re=null,re=null,Q=null,Ne=null,Ze=null,Pt=null;return{setTest:function(yt){N||(yt?z(n.STENCIL_TEST):he(n.STENCIL_TEST))},setMask:function(yt){le!==yt&&!N&&(n.stencilMask(yt),le=yt)},setFunc:function(yt,Pi,gi){(ge!==yt||Re!==Pi||re!==gi)&&(n.stencilFunc(yt,Pi,gi),ge=yt,Re=Pi,re=gi)},setOp:function(yt,Pi,gi){(Q!==yt||Ne!==Pi||Ze!==gi)&&(n.stencilOp(yt,Pi,gi),Q=yt,Ne=Pi,Ze=gi)},setLocked:function(yt){N=yt},setClear:function(yt){Pt!==yt&&(n.clearStencil(yt),Pt=yt)},reset:function(){N=!1,le=null,ge=null,Re=null,re=null,Q=null,Ne=null,Ze=null,Pt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,x=null,b=null,y=null,R=null,T=null,E=new Ye(0,0,0),C=0,S=!1,v=null,I=null,L=null,k=null,W=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ne=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(G)[1]),q=ne>=1):G.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),q=ne>=2);let fe=null,ve={},Ee=n.getParameter(n.SCISSOR_BOX),Ge=n.getParameter(n.VIEWPORT),rt=new bt().fromArray(Ee),K=new bt().fromArray(Ge);function de(N,le,ge,Re){let re=new Uint8Array(4),Q=n.createTexture();n.bindTexture(N,Q),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<ge;Ne++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,Re,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(le+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return Q}let B={};B[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),B[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),B[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(n.DEPTH_TEST),o.setFunc(zs),J(!1),Z(vf),z(n.CULL_FACE),te(Xi);function z(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function he(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Me(N,le){return u[N]!==le?(n.bindFramebuffer(N,le),u[N]=le,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=le),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=le),!0):!1}function we(N,le){let ge=f,Re=!1;if(N){ge=d.get(le),ge===void 0&&(ge=[],d.set(le,ge));let re=N.textures;if(ge.length!==re.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Ne=re.length;Q<Ne;Q++)ge[Q]=n.COLOR_ATTACHMENT0+Q;ge.length=re.length,Re=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,Re=!0);Re&&n.drawBuffers(ge)}function nt(N){return m!==N?(n.useProgram(N),m=N,!0):!1}let It={[ds]:n.FUNC_ADD,[y_]:n.FUNC_SUBTRACT,[v_]:n.FUNC_REVERSE_SUBTRACT};It[x_]=n.MIN,It[b_]=n.MAX;let D={[S_]:n.ZERO,[M_]:n.ONE,[w_]:n.SRC_COLOR,[Ec]:n.SRC_ALPHA,[I_]:n.SRC_ALPHA_SATURATE,[C_]:n.DST_COLOR,[T_]:n.DST_ALPHA,[E_]:n.ONE_MINUS_SRC_COLOR,[Tc]:n.ONE_MINUS_SRC_ALPHA,[R_]:n.ONE_MINUS_DST_COLOR,[A_]:n.ONE_MINUS_DST_ALPHA,[P_]:n.CONSTANT_COLOR,[D_]:n.ONE_MINUS_CONSTANT_COLOR,[N_]:n.CONSTANT_ALPHA,[L_]:n.ONE_MINUS_CONSTANT_ALPHA};function te(N,le,ge,Re,re,Q,Ne,Ze,Pt,yt){if(N===Xi){_===!0&&(he(n.BLEND),_=!1);return}if(_===!1&&(z(n.BLEND),_=!0),N!==__){if(N!==g||yt!==S){if((p!==ds||y!==ds)&&(n.blendEquation(n.FUNC_ADD),p=ds,y=ds),yt)switch(N){case Bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case La:n.blendFunc(n.ONE,n.ONE);break;case bf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case La:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case bf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}x=null,b=null,R=null,T=null,E.set(0,0,0),C=0,g=N,S=yt}return}re=re||le,Q=Q||ge,Ne=Ne||Re,(le!==p||re!==y)&&(n.blendEquationSeparate(It[le],It[re]),p=le,y=re),(ge!==x||Re!==b||Q!==R||Ne!==T)&&(n.blendFuncSeparate(D[ge],D[Re],D[Q],D[Ne]),x=ge,b=Re,R=Q,T=Ne),(Ze.equals(E)===!1||Pt!==C)&&(n.blendColor(Ze.r,Ze.g,Ze.b,Pt),E.copy(Ze),C=Pt),g=N,S=!1}function j(N,le){N.side===Si?he(n.CULL_FACE):z(n.CULL_FACE);let ge=N.side===on;le&&(ge=!ge),J(ge),N.blending===Bs&&N.transparent===!1?te(Xi):te(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Re=N.stencilWrite;a.setTest(Re),Re&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ie(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?z(n.SAMPLE_ALPHA_TO_COVERAGE):he(n.SAMPLE_ALPHA_TO_COVERAGE)}function J(N){v!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),v=N)}function Z(N){N!==m_?(z(n.CULL_FACE),N!==I&&(N===vf?n.cullFace(n.BACK):N===g_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):he(n.CULL_FACE),I=N}function pe(N){N!==L&&(q&&n.lineWidth(N),L=N)}function ie(N,le,ge){N?(z(n.POLYGON_OFFSET_FILL),(k!==le||W!==ge)&&(n.polygonOffset(le,ge),k=le,W=ge)):he(n.POLYGON_OFFSET_FILL)}function me(N){N?z(n.SCISSOR_TEST):he(n.SCISSOR_TEST)}function Ke(N){N===void 0&&(N=n.TEXTURE0+X-1),fe!==N&&(n.activeTexture(N),fe=N)}function qe(N,le,ge){ge===void 0&&(fe===null?ge=n.TEXTURE0+X-1:ge=fe);let Re=ve[ge];Re===void 0&&(Re={type:void 0,texture:void 0},ve[ge]=Re),(Re.type!==N||Re.texture!==le)&&(fe!==ge&&(n.activeTexture(ge),fe=ge),n.bindTexture(N,le||B[N]),Re.type=N,Re.texture=le)}function A(){let N=ve[fe];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function U(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Le(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ue(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pe(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function De(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function se(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Se(N){rt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),rt.copy(N))}function Ve(N){K.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),K.copy(N))}function Fe(N,le){let ge=c.get(le);ge===void 0&&(ge=new WeakMap,c.set(le,ge));let Re=ge.get(N);Re===void 0&&(Re=n.getUniformBlockIndex(le,N.name),ge.set(N,Re))}function xe(N,le){let Re=c.get(le).get(N);l.get(le)!==Re&&(n.uniformBlockBinding(le,Re,N.__bindingPointIndex),l.set(le,Re))}function Qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},fe=null,ve={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,x=null,b=null,y=null,R=null,T=null,E=new Ye(0,0,0),C=0,S=!1,v=null,I=null,L=null,k=null,W=null,rt.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:z,disable:he,bindFramebuffer:Me,drawBuffers:we,useProgram:nt,setBlending:te,setMaterial:j,setFlipSided:J,setCullFace:Z,setLineWidth:pe,setPolygonOffset:ie,setScissorTest:me,activeTexture:Ke,bindTexture:qe,unbindTexture:A,compressedTexImage2D:M,compressedTexImage3D:U,texImage2D:De,texImage3D:se,updateUBOMapping:Fe,uniformBlockBinding:xe,texStorage2D:ue,texStorage3D:Pe,texSubImage2D:Y,texSubImage3D:ee,compressedTexSubImage2D:$,compressedTexSubImage3D:Le,scissor:Se,viewport:Ve,reset:Qe}}function CE(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,M){return f?new OffscreenCanvas(A,M):Wr("canvas")}function _(A,M,U){let Y=1,ee=qe(A);if((ee.width>U||ee.height>U)&&(Y=U/Math.max(ee.width,ee.height)),Y<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let $=Math.floor(Y*ee.width),Le=Math.floor(Y*ee.height);u===void 0&&(u=m($,Le));let ue=M?m($,Le):u;return ue.width=$,ue.height=Le,ue.getContext("2d").drawImage(A,0,0,$,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+$+"x"+Le+")."),ue}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function x(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(A,M,U,Y,ee=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let $=M;if(M===n.RED&&(U===n.FLOAT&&($=n.R32F),U===n.HALF_FLOAT&&($=n.R16F),U===n.UNSIGNED_BYTE&&($=n.R8)),M===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&($=n.R8UI),U===n.UNSIGNED_SHORT&&($=n.R16UI),U===n.UNSIGNED_INT&&($=n.R32UI),U===n.BYTE&&($=n.R8I),U===n.SHORT&&($=n.R16I),U===n.INT&&($=n.R32I)),M===n.RG&&(U===n.FLOAT&&($=n.RG32F),U===n.HALF_FLOAT&&($=n.RG16F),U===n.UNSIGNED_BYTE&&($=n.RG8)),M===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&($=n.RG8UI),U===n.UNSIGNED_SHORT&&($=n.RG16UI),U===n.UNSIGNED_INT&&($=n.RG32UI),U===n.BYTE&&($=n.RG8I),U===n.SHORT&&($=n.RG16I),U===n.INT&&($=n.RG32I)),M===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&($=n.RGB8UI),U===n.UNSIGNED_SHORT&&($=n.RGB16UI),U===n.UNSIGNED_INT&&($=n.RGB32UI),U===n.BYTE&&($=n.RGB8I),U===n.SHORT&&($=n.RGB16I),U===n.INT&&($=n.RGB32I)),M===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&($=n.RGBA8UI),U===n.UNSIGNED_SHORT&&($=n.RGBA16UI),U===n.UNSIGNED_INT&&($=n.RGBA32UI),U===n.BYTE&&($=n.RGBA8I),U===n.SHORT&&($=n.RGBA16I),U===n.INT&&($=n.RGBA32I)),M===n.RGB&&(U===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),U===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),M===n.RGBA){let Le=ee?ia:dt.getTransfer(Y);U===n.FLOAT&&($=n.RGBA32F),U===n.HALF_FLOAT&&($=n.RGBA16F),U===n.UNSIGNED_BYTE&&($=Le===St?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function y(A,M){let U;return A?M===null||M===bs||M===co?U=n.DEPTH24_STENCIL8:M===hi?U=n.DEPTH32F_STENCIL8:M===ao&&(U=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===bs||M===co?U=n.DEPTH_COMPONENT24:M===hi?U=n.DEPTH_COMPONENT32F:M===ao&&(U=n.DEPTH_COMPONENT16),U}function R(A,M){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==En&&A.minFilter!==Ln?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function T(A){let M=A.target;M.removeEventListener("dispose",T),C(M),M.isVideoTexture&&h.delete(M)}function E(A){let M=A.target;M.removeEventListener("dispose",E),v(M)}function C(A){let M=i.get(A);if(M.__webglInit===void 0)return;let U=A.source,Y=d.get(U);if(Y){let ee=Y[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&S(A),Object.keys(Y).length===0&&d.delete(U)}i.remove(A)}function S(A){let M=i.get(A);n.deleteTexture(M.__webglTexture);let U=A.source,Y=d.get(U);delete Y[M.__cacheKey],o.memory.textures--}function v(A){let M=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(M.__webglFramebuffer[Y]))for(let ee=0;ee<M.__webglFramebuffer[Y].length;ee++)n.deleteFramebuffer(M.__webglFramebuffer[Y][ee]);else n.deleteFramebuffer(M.__webglFramebuffer[Y]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Y])}else{if(Array.isArray(M.__webglFramebuffer))for(let Y=0;Y<M.__webglFramebuffer.length;Y++)n.deleteFramebuffer(M.__webglFramebuffer[Y]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Y=0;Y<M.__webglColorRenderbuffer.length;Y++)M.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Y]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let U=A.textures;for(let Y=0,ee=U.length;Y<ee;Y++){let $=i.get(U[Y]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(U[Y])}i.remove(A)}let I=0;function L(){I=0}function k(){let A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function W(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function X(A,M){let U=i.get(A);if(A.isVideoTexture&&me(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&U.__version!==A.version){let Y=A.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(U,A,M);return}}else A.isExternalTexture&&(U.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+M)}function q(A,M){let U=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&U.__version!==A.version){B(U,A,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+M)}function ne(A,M){let U=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&U.__version!==A.version){B(U,A,M);return}t.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+M)}function G(A,M){let U=i.get(A);if(A.version>0&&U.__version!==A.version){z(U,A,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+M)}let fe={[Hi]:n.REPEAT,[us]:n.CLAMP_TO_EDGE,[Ac]:n.MIRRORED_REPEAT},ve={[En]:n.NEAREST,[G_]:n.NEAREST_MIPMAP_NEAREST,[Fa]:n.NEAREST_MIPMAP_LINEAR,[Ln]:n.LINEAR,[dh]:n.LINEAR_MIPMAP_NEAREST,[xs]:n.LINEAR_MIPMAP_LINEAR},Ee={[Y_]:n.NEVER,[Q_]:n.ALWAYS,[$_]:n.LESS,[Pf]:n.LEQUAL,[K_]:n.EQUAL,[j_]:n.GEQUAL,[Z_]:n.GREATER,[J_]:n.NOTEQUAL};function Ge(A,M){if(M.type===hi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Ln||M.magFilter===dh||M.magFilter===Fa||M.magFilter===xs||M.minFilter===Ln||M.minFilter===dh||M.minFilter===Fa||M.minFilter===xs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,fe[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,fe[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,fe[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,ve[M.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,ve[M.minFilter]),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ee[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===En||M.minFilter!==Fa&&M.minFilter!==xs||M.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function rt(A,M){let U=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",T));let Y=M.source,ee=d.get(Y);ee===void 0&&(ee={},d.set(Y,ee));let $=W(M);if($!==A.__cacheKey){ee[$]===void 0&&(ee[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,U=!0),ee[$].usedTimes++;let Le=ee[A.__cacheKey];Le!==void 0&&(ee[A.__cacheKey].usedTimes--,Le.usedTimes===0&&S(M)),A.__cacheKey=$,A.__webglTexture=ee[$].texture}return U}function K(A,M,U){return Math.floor(Math.floor(A/U)/M)}function de(A,M,U,Y){let $=A.updateRanges;if($.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,U,Y,M.data);else{$.sort((se,Se)=>se.start-Se.start);let Le=0;for(let se=1;se<$.length;se++){let Se=$[Le],Ve=$[se],Fe=Se.start+Se.count,xe=K(Ve.start,M.width,4),Qe=K(Se.start,M.width,4);Ve.start<=Fe+1&&xe===Qe&&K(Ve.start+Ve.count-1,M.width,4)===xe?Se.count=Math.max(Se.count,Ve.start+Ve.count-Se.start):(++Le,$[Le]=Ve)}$.length=Le+1;let ue=n.getParameter(n.UNPACK_ROW_LENGTH),Pe=n.getParameter(n.UNPACK_SKIP_PIXELS),De=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let se=0,Se=$.length;se<Se;se++){let Ve=$[se],Fe=Math.floor(Ve.start/4),xe=Math.ceil(Ve.count/4),Qe=Fe%M.width,N=Math.floor(Fe/M.width),le=xe,ge=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Qe),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),t.texSubImage2D(n.TEXTURE_2D,0,Qe,N,le,ge,U,Y,M.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ue),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Pe),n.pixelStorei(n.UNPACK_SKIP_ROWS,De)}}function B(A,M,U){let Y=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=n.TEXTURE_3D);let ee=rt(A,M),$=M.source;t.bindTexture(Y,A.__webglTexture,n.TEXTURE0+U);let Le=i.get($);if($.version!==Le.__version||ee===!0){t.activeTexture(n.TEXTURE0+U);let ue=dt.getPrimaries(dt.workingColorSpace),Pe=M.colorSpace===Yi?null:dt.getPrimaries(M.colorSpace),De=M.colorSpace===Yi||ue===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let se=_(M.image,!1,s.maxTextureSize);se=Ke(M,se);let Se=r.convert(M.format,M.colorSpace),Ve=r.convert(M.type),Fe=b(M.internalFormat,Se,Ve,M.colorSpace,M.isVideoTexture);Ge(Y,M);let xe,Qe=M.mipmaps,N=M.isVideoTexture!==!0,le=Le.__version===void 0||ee===!0,ge=$.dataReady,Re=R(M,se);if(M.isDepthTexture)Fe=y(M.format===ho,M.type),le&&(N?t.texStorage2D(n.TEXTURE_2D,1,Fe,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,Fe,se.width,se.height,0,Se,Ve,null));else if(M.isDataTexture)if(Qe.length>0){N&&le&&t.texStorage2D(n.TEXTURE_2D,Re,Fe,Qe[0].width,Qe[0].height);for(let re=0,Q=Qe.length;re<Q;re++)xe=Qe[re],N?ge&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,xe.width,xe.height,Se,Ve,xe.data):t.texImage2D(n.TEXTURE_2D,re,Fe,xe.width,xe.height,0,Se,Ve,xe.data);M.generateMipmaps=!1}else N?(le&&t.texStorage2D(n.TEXTURE_2D,Re,Fe,se.width,se.height),ge&&de(M,se,Se,Ve)):t.texImage2D(n.TEXTURE_2D,0,Fe,se.width,se.height,0,Se,Ve,se.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){N&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Fe,Qe[0].width,Qe[0].height,se.depth);for(let re=0,Q=Qe.length;re<Q;re++)if(xe=Qe[re],M.format!==Yn)if(Se!==null)if(N){if(ge)if(M.layerUpdates.size>0){let Ne=kf(xe.width,xe.height,M.format,M.type);for(let Ze of M.layerUpdates){let Pt=xe.data.subarray(Ze*Ne/xe.data.BYTES_PER_ELEMENT,(Ze+1)*Ne/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,Ze,xe.width,xe.height,1,Se,Pt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,xe.width,xe.height,se.depth,Se,xe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,Fe,xe.width,xe.height,se.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,xe.width,xe.height,se.depth,Se,Ve,xe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,Fe,xe.width,xe.height,se.depth,0,Se,Ve,xe.data)}else{N&&le&&t.texStorage2D(n.TEXTURE_2D,Re,Fe,Qe[0].width,Qe[0].height);for(let re=0,Q=Qe.length;re<Q;re++)xe=Qe[re],M.format!==Yn?Se!==null?N?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,xe.width,xe.height,Se,xe.data):t.compressedTexImage2D(n.TEXTURE_2D,re,Fe,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ge&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,xe.width,xe.height,Se,Ve,xe.data):t.texImage2D(n.TEXTURE_2D,re,Fe,xe.width,xe.height,0,Se,Ve,xe.data)}else if(M.isDataArrayTexture)if(N){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Fe,se.width,se.height,se.depth),ge)if(M.layerUpdates.size>0){let re=kf(se.width,se.height,M.format,M.type);for(let Q of M.layerUpdates){let Ne=se.data.subarray(Q*re/se.data.BYTES_PER_ELEMENT,(Q+1)*re/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,se.width,se.height,1,Se,Ve,Ne)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Se,Ve,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Fe,se.width,se.height,se.depth,0,Se,Ve,se.data);else if(M.isData3DTexture)N?(le&&t.texStorage3D(n.TEXTURE_3D,Re,Fe,se.width,se.height,se.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Se,Ve,se.data)):t.texImage3D(n.TEXTURE_3D,0,Fe,se.width,se.height,se.depth,0,Se,Ve,se.data);else if(M.isFramebufferTexture){if(le)if(N)t.texStorage2D(n.TEXTURE_2D,Re,Fe,se.width,se.height);else{let re=se.width,Q=se.height;for(let Ne=0;Ne<Re;Ne++)t.texImage2D(n.TEXTURE_2D,Ne,Fe,re,Q,0,Se,Ve,null),re>>=1,Q>>=1}}else if(Qe.length>0){if(N&&le){let re=qe(Qe[0]);t.texStorage2D(n.TEXTURE_2D,Re,Fe,re.width,re.height)}for(let re=0,Q=Qe.length;re<Q;re++)xe=Qe[re],N?ge&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,Se,Ve,xe):t.texImage2D(n.TEXTURE_2D,re,Fe,Se,Ve,xe);M.generateMipmaps=!1}else if(N){if(le){let re=qe(se);t.texStorage2D(n.TEXTURE_2D,Re,Fe,re.width,re.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,Ve,se)}else t.texImage2D(n.TEXTURE_2D,0,Fe,Se,Ve,se);g(M)&&p(Y),Le.__version=$.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function z(A,M,U){if(M.image.length!==6)return;let Y=rt(A,M),ee=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+U);let $=i.get(ee);if(ee.version!==$.__version||Y===!0){t.activeTexture(n.TEXTURE0+U);let Le=dt.getPrimaries(dt.workingColorSpace),ue=M.colorSpace===Yi?null:dt.getPrimaries(M.colorSpace),Pe=M.colorSpace===Yi||Le===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let De=M.isCompressedTexture||M.image[0].isCompressedTexture,se=M.image[0]&&M.image[0].isDataTexture,Se=[];for(let Q=0;Q<6;Q++)!De&&!se?Se[Q]=_(M.image[Q],!0,s.maxCubemapSize):Se[Q]=se?M.image[Q].image:M.image[Q],Se[Q]=Ke(M,Se[Q]);let Ve=Se[0],Fe=r.convert(M.format,M.colorSpace),xe=r.convert(M.type),Qe=b(M.internalFormat,Fe,xe,M.colorSpace),N=M.isVideoTexture!==!0,le=$.__version===void 0||Y===!0,ge=ee.dataReady,Re=R(M,Ve);Ge(n.TEXTURE_CUBE_MAP,M);let re;if(De){N&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,Qe,Ve.width,Ve.height);for(let Q=0;Q<6;Q++){re=Se[Q].mipmaps;for(let Ne=0;Ne<re.length;Ne++){let Ze=re[Ne];M.format!==Yn?Fe!==null?N?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ne,0,0,Ze.width,Ze.height,Fe,Ze.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ne,Qe,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ne,0,0,Ze.width,Ze.height,Fe,xe,Ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ne,Qe,Ze.width,Ze.height,0,Fe,xe,Ze.data)}}}else{if(re=M.mipmaps,N&&le){re.length>0&&Re++;let Q=qe(Se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,Qe,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(se){N?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Se[Q].width,Se[Q].height,Fe,xe,Se[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Qe,Se[Q].width,Se[Q].height,0,Fe,xe,Se[Q].data);for(let Ne=0;Ne<re.length;Ne++){let Pt=re[Ne].image[Q].image;N?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ne+1,0,0,Pt.width,Pt.height,Fe,xe,Pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ne+1,Qe,Pt.width,Pt.height,0,Fe,xe,Pt.data)}}else{N?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Fe,xe,Se[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Qe,Fe,xe,Se[Q]);for(let Ne=0;Ne<re.length;Ne++){let Ze=re[Ne];N?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ne+1,0,0,Fe,xe,Ze.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ne+1,Qe,Fe,xe,Ze.image[Q])}}}g(M)&&p(n.TEXTURE_CUBE_MAP),$.__version=ee.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function he(A,M,U,Y,ee,$){let Le=r.convert(U.format,U.colorSpace),ue=r.convert(U.type),Pe=b(U.internalFormat,Le,ue,U.colorSpace),De=i.get(M),se=i.get(U);if(se.__renderTarget=M,!De.__hasExternalTextures){let Se=Math.max(1,M.width>>$),Ve=Math.max(1,M.height>>$);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,$,Pe,Se,Ve,M.depth,0,Le,ue,null):t.texImage2D(ee,$,Pe,Se,Ve,0,Le,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),ie(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,ee,se.__webglTexture,0,pe(M)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,ee,se.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Me(A,M,U){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer){let Y=M.depthTexture,ee=Y&&Y.isDepthTexture?Y.type:null,$=y(M.stencilBuffer,ee),Le=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=pe(M);ie(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,$,M.width,M.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,$,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,$,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Le,n.RENDERBUFFER,A)}else{let Y=M.textures;for(let ee=0;ee<Y.length;ee++){let $=Y[ee],Le=r.convert($.format,$.colorSpace),ue=r.convert($.type),Pe=b($.internalFormat,Le,ue,$.colorSpace),De=pe(M);U&&ie(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,De,Pe,M.width,M.height):ie(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De,Pe,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function we(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(M.depthTexture);Y.__renderTarget=M,(!Y.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X(M.depthTexture,0);let ee=Y.__webglTexture,$=pe(M);if(M.depthTexture.format===Gr)ie(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0);else if(M.depthTexture.format===ho)ie(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function nt(A){let M=i.get(A),U=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let Y=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){let ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",ee)};Y.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=Y}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");let Y=A.texture.mipmaps;Y&&Y.length>0?we(M.__webglFramebuffer[0],A):we(M.__webglFramebuffer,A)}else if(U){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=n.createRenderbuffer(),Me(M.__webglDepthbuffer[Y],A,!1);else{let ee=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,$)}}else{let Y=A.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Me(M.__webglDepthbuffer,A,!1);else{let ee=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,$)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function It(A,M,U){let Y=i.get(A);M!==void 0&&he(Y.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&nt(A)}function D(A){let M=A.texture,U=i.get(A),Y=i.get(M);A.addEventListener("dispose",E);let ee=A.textures,$=A.isWebGLCubeRenderTarget===!0,Le=ee.length>1;if(Le||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=M.version,o.memory.textures++),$){U.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0){U.__webglFramebuffer[ue]=[];for(let Pe=0;Pe<M.mipmaps.length;Pe++)U.__webglFramebuffer[ue][Pe]=n.createFramebuffer()}else U.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){U.__webglFramebuffer=[];for(let ue=0;ue<M.mipmaps.length;ue++)U.__webglFramebuffer[ue]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(Le)for(let ue=0,Pe=ee.length;ue<Pe;ue++){let De=i.get(ee[ue]);De.__webglTexture===void 0&&(De.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&ie(A)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ue=0;ue<ee.length;ue++){let Pe=ee[ue];U.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[ue]);let De=r.convert(Pe.format,Pe.colorSpace),se=r.convert(Pe.type),Se=b(Pe.internalFormat,De,se,Pe.colorSpace,A.isXRRenderTarget===!0),Ve=pe(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,Se,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,U.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),Me(U.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Ge(n.TEXTURE_CUBE_MAP,M);for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0)for(let Pe=0;Pe<M.mipmaps.length;Pe++)he(U.__webglFramebuffer[ue][Pe],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe);else he(U.__webglFramebuffer[ue],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);g(M)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let ue=0,Pe=ee.length;ue<Pe;ue++){let De=ee[ue],se=i.get(De),Se=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Se=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Se,se.__webglTexture),Ge(Se,De),he(U.__webglFramebuffer,A,De,n.COLOR_ATTACHMENT0+ue,Se,0),g(De)&&p(Se)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ue=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,Y.__webglTexture),Ge(ue,M),M.mipmaps&&M.mipmaps.length>0)for(let Pe=0;Pe<M.mipmaps.length;Pe++)he(U.__webglFramebuffer[Pe],A,M,n.COLOR_ATTACHMENT0,ue,Pe);else he(U.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,ue,0);g(M)&&p(ue),t.unbindTexture()}A.depthBuffer&&nt(A)}function te(A){let M=A.textures;for(let U=0,Y=M.length;U<Y;U++){let ee=M[U];if(g(ee)){let $=x(A),Le=i.get(ee).__webglTexture;t.bindTexture($,Le),p($),t.unbindTexture()}}}let j=[],J=[];function Z(A){if(A.samples>0){if(ie(A)===!1){let M=A.textures,U=A.width,Y=A.height,ee=n.COLOR_BUFFER_BIT,$=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=i.get(A),ue=M.length>1;if(ue)for(let De=0;De<M.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);let Pe=A.texture.mipmaps;Pe&&Pe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let De=0;De<M.length;De++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Le.__webglColorRenderbuffer[De]);let se=i.get(M[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,U,Y,0,0,U,Y,ee,n.NEAREST),l===!0&&(j.length=0,J.length=0,j.push(n.COLOR_ATTACHMENT0+De),A.depthBuffer&&A.resolveDepthBuffer===!1&&(j.push($),J.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,J)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,j))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let De=0;De<M.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,Le.__webglColorRenderbuffer[De]);let se=i.get(M[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let M=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function pe(A){return Math.min(s.maxSamples,A.samples)}function ie(A){let M=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function me(A){let M=o.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Ke(A,M){let U=A.colorSpace,Y=A.format,ee=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||U!==Vs&&U!==Yi&&(dt.getTransfer(U)===St?(Y!==Yn||ee!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),M}function qe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=L,this.setTexture2D=X,this.setTexture2DArray=q,this.setTexture3D=ne,this.setTextureCube=G,this.rebindTextures=It,this.setupRenderTarget=D,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=he,this.useMultisampledRTT=ie}function RE(n,e){function t(i,s=Yi){let r,o=dt.getTransfer(s);if(i===ci)return n.UNSIGNED_BYTE;if(i===ph)return n.UNSIGNED_SHORT_4_4_4_4;if(i===mh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Tf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Af)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===wf)return n.BYTE;if(i===Ef)return n.SHORT;if(i===ao)return n.UNSIGNED_SHORT;if(i===fh)return n.INT;if(i===bs)return n.UNSIGNED_INT;if(i===hi)return n.FLOAT;if(i===lo)return n.HALF_FLOAT;if(i===Cf)return n.ALPHA;if(i===Rf)return n.RGB;if(i===Yn)return n.RGBA;if(i===Gr)return n.DEPTH_COMPONENT;if(i===ho)return n.DEPTH_STENCIL;if(i===gh)return n.RED;if(i===_h)return n.RED_INTEGER;if(i===If)return n.RG;if(i===yh)return n.RG_INTEGER;if(i===vh)return n.RGBA_INTEGER;if(i===Ua||i===ka||i===Ba||i===za)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xh||i===bh||i===Sh||i===Mh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wh||i===Eh||i===Th)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wh||i===Eh)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Th)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ah||i===Ch||i===Rh||i===Ih||i===Ph||i===Dh||i===Nh||i===Lh||i===Oh||i===Fh||i===Uh||i===kh||i===Bh||i===zh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ah)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ch)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ih)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ph)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Uh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vh||i===Hh||i===Gh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Vh)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wh||i===Xh||i===qh||i===Yh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===co?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var IE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PE=`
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

}`,Jf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ga(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ai({vertexShader:IE,fragmentShader:PE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new li(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jf=class extends Gi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,_=typeof XRWebGLBinding<"u",g=new Jf,p={},x=t.getContextAttributes(),b=null,y=null,R=[],T=[],E=new ce,C=null,S=new Jt;S.viewport=new bt;let v=new Jt;v.viewport=new bt;let I=[S,v],L=new Qc,k=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let z=R[B];return z===void 0&&(z=new Kr,R[B]=z),z.getTargetRaySpace()},this.getControllerGrip=function(B){let z=R[B];return z===void 0&&(z=new Kr,R[B]=z),z.getGripSpace()},this.getHand=function(B){let z=R[B];return z===void 0&&(z=new Kr,R[B]=z),z.getHandSpace()};function X(B){let z=T.indexOf(B.inputSource);if(z===-1)return;let he=R[z];he!==void 0&&(he.update(B.inputSource,B.frame,c||o),he.dispatchEvent({type:B.type,data:B.inputSource}))}function q(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ne);for(let B=0;B<R.length;B++){let z=T[B];z!==null&&(T[B]=null,R[B].disconnect(z))}k=null,W=null,g.reset();for(let B in p)delete p[B];e.setRenderTarget(b),f=null,d=null,u=null,s=null,y=null,de.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ne),x.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,Me=null,we=null;x.depth&&(we=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=x.stencil?ho:Gr,Me=x.stencil?co:bs);let nt={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(nt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Wn(d.textureWidth,d.textureHeight,{format:Yn,type:ci,depthTexture:new ma(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let he={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Wn(f.framebufferWidth,f.framebufferHeight,{format:Yn,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),de.setContext(s),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ne(B){for(let z=0;z<B.removed.length;z++){let he=B.removed[z],Me=T.indexOf(he);Me>=0&&(T[Me]=null,R[Me].disconnect(he))}for(let z=0;z<B.added.length;z++){let he=B.added[z],Me=T.indexOf(he);if(Me===-1){for(let nt=0;nt<R.length;nt++)if(nt>=T.length){T.push(he),Me=nt;break}else if(T[nt]===null){T[nt]=he,Me=nt;break}if(Me===-1)break}let we=R[Me];we&&we.connect(he)}}let G=new P,fe=new P;function ve(B,z,he){G.setFromMatrixPosition(z.matrixWorld),fe.setFromMatrixPosition(he.matrixWorld);let Me=G.distanceTo(fe),we=z.projectionMatrix.elements,nt=he.projectionMatrix.elements,It=we[14]/(we[10]-1),D=we[14]/(we[10]+1),te=(we[9]+1)/we[5],j=(we[9]-1)/we[5],J=(we[8]-1)/we[0],Z=(nt[8]+1)/nt[0],pe=It*J,ie=It*Z,me=Me/(-J+Z),Ke=me*-J;if(z.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Ke),B.translateZ(me),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),we[10]===-1)B.projectionMatrix.copy(z.projectionMatrix),B.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let qe=It+me,A=D+me,M=pe-Ke,U=ie+(Me-Ke),Y=te*D/A*qe,ee=j*D/A*qe;B.projectionMatrix.makePerspective(M,U,Y,ee,qe,A),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function Ee(B,z){z===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(z.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let z=B.near,he=B.far;g.texture!==null&&(g.depthNear>0&&(z=g.depthNear),g.depthFar>0&&(he=g.depthFar)),L.near=v.near=S.near=z,L.far=v.far=S.far=he,(k!==L.near||W!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),k=L.near,W=L.far),L.layers.mask=B.layers.mask|6,S.layers.mask=L.layers.mask&3,v.layers.mask=L.layers.mask&5;let Me=B.parent,we=L.cameras;Ee(L,Me);for(let nt=0;nt<we.length;nt++)Ee(we[nt],Me);we.length===2?ve(L,S,v):L.projectionMatrix.copy(S.projectionMatrix),Ge(B,L,Me)};function Ge(B,z,he){he===null?B.matrix.copy(z.matrixWorld):(B.matrix.copy(he.matrixWorld),B.matrix.invert(),B.matrix.multiply(z.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(z.projectionMatrix),B.projectionMatrixInverse.copy(z.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=ra*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(B){l=B,d!==null&&(d.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(B){return p[B]};let rt=null;function K(B,z){if(h=z.getViewerPose(c||o),m=z,h!==null){let he=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Me=!1;he.length!==L.cameras.length&&(L.cameras.length=0,Me=!0);for(let D=0;D<he.length;D++){let te=he[D],j=null;if(f!==null)j=f.getViewport(te);else{let Z=u.getViewSubImage(d,te);j=Z.viewport,D===0&&(e.setRenderTargetTextures(y,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(y))}let J=I[D];J===void 0&&(J=new Jt,J.layers.enable(D),J.viewport=new bt,I[D]=J),J.matrix.fromArray(te.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(te.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(j.x,j.y,j.width,j.height),D===0&&(L.matrix.copy(J.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Me===!0&&L.cameras.push(J)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let D=u.getDepthInformation(he[0]);D&&D.isValid&&D.texture&&g.init(D,s.renderState)}if(we&&we.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let D=0;D<he.length;D++){let te=he[D].camera;if(te){let j=p[te];j||(j=new ga,p[te]=j);let J=u.getCameraImage(te);j.sourceTexture=J}}}}for(let he=0;he<R.length;he++){let Me=T[he],we=R[he];Me!==null&&we!==void 0&&we.update(Me,z,c||o)}rt&&rt(B,z),z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:z}),m=null}let de=new N0;de.setAnimationLoop(K),this.setAnimationLoop=function(B){rt=B},this.dispose=function(){}}},Js=new yn,DE=new ft;function NE(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Lf(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,x,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===on&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===on&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=e.get(p),b=x.envMap,y=x.envMapRotation;b&&(g.envMap.value=b,Js.copy(y),Js.x*=-1,Js.y*=-1,Js.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),g.envMapRotation.value.setFromMatrix4(DE.makeRotationFromEuler(Js)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function LE(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,b){let y=b.program;i.uniformBlockBinding(x,y)}function c(x,b){let y=s[x.id];y===void 0&&(m(x),y=h(x),s[x.id]=y,x.addEventListener("dispose",g));let R=b.program;i.updateUBOMapping(x,R);let T=e.render.frame;r[x.id]!==T&&(d(x),r[x.id]=T)}function h(x){let b=u();x.__bindingPointIndex=b;let y=n.createBuffer(),R=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,R,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let b=s[x.id],y=x.uniforms,R=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,E=y.length;T<E;T++){let C=Array.isArray(y[T])?y[T]:[y[T]];for(let S=0,v=C.length;S<v;S++){let I=C[S];if(f(I,T,S,R)===!0){let L=I.__offset,k=Array.isArray(I.value)?I.value:[I.value],W=0;for(let X=0;X<k.length;X++){let q=k[X],ne=_(q);typeof q=="number"||typeof q=="boolean"?(I.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,L+W,I.__data)):q.isMatrix3?(I.__data[0]=q.elements[0],I.__data[1]=q.elements[1],I.__data[2]=q.elements[2],I.__data[3]=0,I.__data[4]=q.elements[3],I.__data[5]=q.elements[4],I.__data[6]=q.elements[5],I.__data[7]=0,I.__data[8]=q.elements[6],I.__data[9]=q.elements[7],I.__data[10]=q.elements[8],I.__data[11]=0):(q.toArray(I.__data,W),W+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(x,b,y,R){let T=x.value,E=b+"_"+y;if(R[E]===void 0)return typeof T=="number"||typeof T=="boolean"?R[E]=T:R[E]=T.clone(),!0;{let C=R[E];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return R[E]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function m(x){let b=x.uniforms,y=0,R=16;for(let E=0,C=b.length;E<C;E++){let S=Array.isArray(b[E])?b[E]:[b[E]];for(let v=0,I=S.length;v<I;v++){let L=S[v],k=Array.isArray(L.value)?L.value:[L.value];for(let W=0,X=k.length;W<X;W++){let q=k[W],ne=_(q),G=y%R,fe=G%ne.boundary,ve=G+fe;y+=fe,ve!==0&&R-ve<ne.storage&&(y+=R-ve),L.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=ne.storage}}}let T=y%R;return T>0&&(y+=R-T),x.__size=y,x.__cache={},this}function _(x){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function g(x){let b=x.target;b.removeEventListener("dispose",g);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var jh=class{constructor(e={}){let{canvas:t=e0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,x=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,R=!1;this._outputColorSpace=Yt;let T=0,E=0,C=null,S=-1,v=null,I=new bt,L=new bt,k=null,W=new Ye(0),X=0,q=t.width,ne=t.height,G=1,fe=null,ve=null,Ee=new bt(0,0,q,ne),Ge=new bt(0,0,q,ne),rt=!1,K=new Qr,de=!1,B=!1,z=new ft,he=new P,Me=new bt,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function It(){return C===null?G:1}let D=i;function te(w,O){return t.getContext(w,O)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",re,!1),D===null){let O="webgl2";if(D=te(O,w),D===null)throw te(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let j,J,Z,pe,ie,me,Ke,qe,A,M,U,Y,ee,$,Le,ue,Pe,De,se,Se,Ve,Fe,xe,Qe;function N(){j=new j1(D),j.init(),Fe=new RE(D,j),J=new X1(D,j,e,Fe),Z=new AE(D,j),J.reversedDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),pe=new tw(D),ie=new pE,me=new CE(D,j,Z,ie,J,Fe,pe),Ke=new Y1(y),qe=new J1(y),A=new aS(D),xe=new G1(D,A),M=new Q1(D,A,pe,xe),U=new iw(D,M,A,pe),se=new nw(D,J,me),ue=new q1(ie),Y=new fE(y,Ke,qe,j,J,xe,ue),ee=new NE(y,ie),$=new gE,Le=new SE(j),De=new H1(y,Ke,qe,Z,U,f,l),Pe=new EE(y,U,J),Qe=new LE(D,pe,J,Z),Se=new W1(D,j,pe),Ve=new ew(D,j,pe),pe.programs=Y.programs,y.capabilities=J,y.extensions=j,y.properties=ie,y.renderLists=$,y.shadowMap=Pe,y.state=Z,y.info=pe}N();let le=new jf(y,D);this.xr=le,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=j.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=j.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(q,ne,!1))},this.getSize=function(w){return w.set(q,ne)},this.setSize=function(w,O,V=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,ne=O,t.width=Math.floor(w*G),t.height=Math.floor(O*G),V===!0&&(t.style.width=w+"px",t.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(q*G,ne*G).floor()},this.setDrawingBufferSize=function(w,O,V){q=w,ne=O,G=V,t.width=Math.floor(w*V),t.height=Math.floor(O*V),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(Ee)},this.setViewport=function(w,O,V,H){w.isVector4?Ee.set(w.x,w.y,w.z,w.w):Ee.set(w,O,V,H),Z.viewport(I.copy(Ee).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(Ge)},this.setScissor=function(w,O,V,H){w.isVector4?Ge.set(w.x,w.y,w.z,w.w):Ge.set(w,O,V,H),Z.scissor(L.copy(Ge).multiplyScalar(G).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(w){Z.setScissorTest(rt=w)},this.setOpaqueSort=function(w){fe=w},this.setTransparentSort=function(w){ve=w},this.getClearColor=function(w){return w.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,V=!0){let H=0;if(w){let F=!1;if(C!==null){let oe=C.texture.format;F=oe===vh||oe===yh||oe===_h}if(F){let oe=C.texture.type,be=oe===ci||oe===bs||oe===ao||oe===co||oe===ph||oe===mh,Ie=De.getClearColor(),Te=De.getClearAlpha(),ze=Ie.r,We=Ie.g,Ue=Ie.b;be?(m[0]=ze,m[1]=We,m[2]=Ue,m[3]=Te,D.clearBufferuiv(D.COLOR,0,m)):(_[0]=ze,_[1]=We,_[2]=Ue,_[3]=Te,D.clearBufferiv(D.COLOR,0,_))}else H|=D.COLOR_BUFFER_BIT}O&&(H|=D.DEPTH_BUFFER_BIT),V&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",re,!1),De.dispose(),$.dispose(),Le.dispose(),ie.dispose(),Ke.dispose(),qe.dispose(),U.dispose(),xe.dispose(),Qe.dispose(),Y.dispose(),le.dispose(),le.removeEventListener("sessionstart",gi),le.removeEventListener("sessionend",Mg),Is.stop()};function ge(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let w=pe.autoReset,O=Pe.enabled,V=Pe.autoUpdate,H=Pe.needsUpdate,F=Pe.type;N(),pe.autoReset=w,Pe.enabled=O,Pe.autoUpdate=V,Pe.needsUpdate=H,Pe.type=F}function re(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Q(w){let O=w.target;O.removeEventListener("dispose",Q),Ne(O)}function Ne(w){Ze(w),ie.remove(w)}function Ze(w){let O=ie.get(w).programs;O!==void 0&&(O.forEach(function(V){Y.releaseProgram(V)}),w.isShaderMaterial&&Y.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,V,H,F,oe){O===null&&(O=we);let be=F.isMesh&&F.matrixWorld.determinant()<0,Ie=Bx(w,O,V,H,F);Z.setMaterial(H,be);let Te=V.index,ze=1;if(H.wireframe===!0){if(Te=M.getWireframeAttribute(V),Te===void 0)return;ze=2}let We=V.drawRange,Ue=V.attributes.position,lt=We.start*ze,Mt=(We.start+We.count)*ze;oe!==null&&(lt=Math.max(lt,oe.start*ze),Mt=Math.min(Mt,(oe.start+oe.count)*ze)),Te!==null?(lt=Math.max(lt,0),Mt=Math.min(Mt,Te.count)):Ue!=null&&(lt=Math.max(lt,0),Mt=Math.min(Mt,Ue.count));let zt=Mt-lt;if(zt<0||zt===1/0)return;xe.setup(F,H,Ie,V,Te);let Nt,Tt=Se;if(Te!==null&&(Nt=A.get(Te),Tt=Ve,Tt.setIndex(Nt)),F.isMesh)H.wireframe===!0?(Z.setLineWidth(H.wireframeLinewidth*It()),Tt.setMode(D.LINES)):Tt.setMode(D.TRIANGLES);else if(F.isLine){let Be=H.linewidth;Be===void 0&&(Be=1),Z.setLineWidth(Be*It()),F.isLineSegments?Tt.setMode(D.LINES):F.isLineLoop?Tt.setMode(D.LINE_LOOP):Tt.setMode(D.LINE_STRIP)}else F.isPoints?Tt.setMode(D.POINTS):F.isSprite&&Tt.setMode(D.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Xr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))Tt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Be=F._multiDrawStarts,Ft=F._multiDrawCounts,pt=F._multiDrawCount,In=Te?A.get(Te).bytesPerElement:1,xr=ie.get(H).currentProgram.getUniforms();for(let Pn=0;Pn<pt;Pn++)xr.setValue(D,"_gl_DrawID",Pn),Tt.render(Be[Pn]/In,Ft[Pn])}else if(F.isInstancedMesh)Tt.renderInstances(lt,zt,F.count);else if(V.isInstancedBufferGeometry){let Be=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ft=Math.min(V.instanceCount,Be);Tt.renderInstances(lt,zt,Ft)}else Tt.render(lt,zt)};function Pt(w,O,V){w.transparent===!0&&w.side===Si&&w.forceSinglePass===!1?(w.side=on,w.needsUpdate=!0,Bl(w,O,V),w.side=si,w.needsUpdate=!0,Bl(w,O,V),w.side=Si):Bl(w,O,V)}this.compile=function(w,O,V=null){V===null&&(V=w),p=Le.get(V),p.init(O),b.push(p),V.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),w!==V&&w.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let H=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let oe=F.material;if(oe)if(Array.isArray(oe))for(let be=0;be<oe.length;be++){let Ie=oe[be];Pt(Ie,V,F),H.add(Ie)}else Pt(oe,V,F),H.add(oe)}),p=b.pop(),H},this.compileAsync=function(w,O,V=null){let H=this.compile(w,O,V);return new Promise(F=>{function oe(){if(H.forEach(function(be){ie.get(be).currentProgram.isReady()&&H.delete(be)}),H.size===0){F(w);return}setTimeout(oe,10)}j.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let yt=null;function Pi(w){yt&&yt(w)}function gi(){Is.stop()}function Mg(){Is.start()}let Is=new N0;Is.setAnimationLoop(Pi),typeof self<"u"&&Is.setContext(self),this.setAnimationLoop=function(w){yt=w,le.setAnimationLoop(w),w===null?Is.stop():Is.start()},le.addEventListener("sessionstart",gi),le.addEventListener("sessionend",Mg),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(O),O=le.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,O,C),p=Le.get(w,b.length),p.init(O),b.push(p),z.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),K.setFromProjectionMatrix(z,ii,O.reversedDepth),B=this.localClippingEnabled,de=ue.init(this.clippingPlanes,B),g=$.get(w,x.length),g.init(),x.push(g),le.enabled===!0&&le.isPresenting===!0){let oe=y.xr.getDepthSensingMesh();oe!==null&&dd(oe,O,-1/0,y.sortObjects)}dd(w,O,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(fe,ve),nt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,nt&&De.addToRenderList(g,w),this.info.render.frame++,de===!0&&ue.beginShadows();let V=p.state.shadowsArray;Pe.render(V,w,O),de===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=g.opaque,F=g.transmissive;if(p.setupLights(),O.isArrayCamera){let oe=O.cameras;if(F.length>0)for(let be=0,Ie=oe.length;be<Ie;be++){let Te=oe[be];Eg(H,F,w,Te)}nt&&De.render(w);for(let be=0,Ie=oe.length;be<Ie;be++){let Te=oe[be];wg(g,w,Te,Te.viewport)}}else F.length>0&&Eg(H,F,w,O),nt&&De.render(w),wg(g,w,O);C!==null&&E===0&&(me.updateMultisampleRenderTarget(C),me.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(y,w,O),xe.resetDefaultState(),S=-1,v=null,b.pop(),b.length>0?(p=b[b.length-1],de===!0&&ue.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function dd(w,O,V,H){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||K.intersectsSprite(w)){H&&Me.setFromMatrixPosition(w.matrixWorld).applyMatrix4(z);let be=U.update(w),Ie=w.material;Ie.visible&&g.push(w,be,Ie,V,Me.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||K.intersectsObject(w))){let be=U.update(w),Ie=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Me.copy(w.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Me.copy(be.boundingSphere.center)),Me.applyMatrix4(w.matrixWorld).applyMatrix4(z)),Array.isArray(Ie)){let Te=be.groups;for(let ze=0,We=Te.length;ze<We;ze++){let Ue=Te[ze],lt=Ie[Ue.materialIndex];lt&&lt.visible&&g.push(w,be,lt,V,Me.z,Ue)}}else Ie.visible&&g.push(w,be,Ie,V,Me.z,null)}}let oe=w.children;for(let be=0,Ie=oe.length;be<Ie;be++)dd(oe[be],O,V,H)}function wg(w,O,V,H){let F=w.opaque,oe=w.transmissive,be=w.transparent;p.setupLightsView(V),de===!0&&ue.setGlobalState(y.clippingPlanes,V),H&&Z.viewport(I.copy(H)),F.length>0&&kl(F,O,V),oe.length>0&&kl(oe,O,V),be.length>0&&kl(be,O,V),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Eg(w,O,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Wn(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?lo:ci,minFilter:xs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let oe=p.state.transmissionRenderTarget[H.id],be=H.viewport||I;oe.setSize(be.z*y.transmissionResolutionScale,be.w*y.transmissionResolutionScale);let Ie=y.getRenderTarget(),Te=y.getActiveCubeFace(),ze=y.getActiveMipmapLevel();y.setRenderTarget(oe),y.getClearColor(W),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),nt&&De.render(V);let We=y.toneMapping;y.toneMapping=qi;let Ue=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),de===!0&&ue.setGlobalState(y.clippingPlanes,H),kl(w,V,H),me.updateMultisampleRenderTarget(oe),me.updateRenderTargetMipmap(oe),j.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let Mt=0,zt=O.length;Mt<zt;Mt++){let Nt=O[Mt],Tt=Nt.object,Be=Nt.geometry,Ft=Nt.material,pt=Nt.group;if(Ft.side===Si&&Tt.layers.test(H.layers)){let In=Ft.side;Ft.side=on,Ft.needsUpdate=!0,Tg(Tt,V,H,Be,Ft,pt),Ft.side=In,Ft.needsUpdate=!0,lt=!0}}lt===!0&&(me.updateMultisampleRenderTarget(oe),me.updateRenderTargetMipmap(oe))}y.setRenderTarget(Ie,Te,ze),y.setClearColor(W,X),Ue!==void 0&&(H.viewport=Ue),y.toneMapping=We}function kl(w,O,V){let H=O.isScene===!0?O.overrideMaterial:null;for(let F=0,oe=w.length;F<oe;F++){let be=w[F],Ie=be.object,Te=be.geometry,ze=be.group,We=be.material;We.allowOverride===!0&&H!==null&&(We=H),Ie.layers.test(V.layers)&&Tg(Ie,O,V,Te,We,ze)}}function Tg(w,O,V,H,F,oe){w.onBeforeRender(y,O,V,H,F,oe),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(y,O,V,H,w,oe),F.transparent===!0&&F.side===Si&&F.forceSinglePass===!1?(F.side=on,F.needsUpdate=!0,y.renderBufferDirect(V,O,H,F,w,oe),F.side=si,F.needsUpdate=!0,y.renderBufferDirect(V,O,H,F,w,oe),F.side=Si):y.renderBufferDirect(V,O,H,F,w,oe),w.onAfterRender(y,O,V,H,F,oe)}function Bl(w,O,V){O.isScene!==!0&&(O=we);let H=ie.get(w),F=p.state.lights,oe=p.state.shadowsArray,be=F.state.version,Ie=Y.getParameters(w,F.state,oe,O,V),Te=Y.getProgramCacheKey(Ie),ze=H.programs;H.environment=w.isMeshStandardMaterial?O.environment:null,H.fog=O.fog,H.envMap=(w.isMeshStandardMaterial?qe:Ke).get(w.envMap||H.environment),H.envMapRotation=H.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,ze===void 0&&(w.addEventListener("dispose",Q),ze=new Map,H.programs=ze);let We=ze.get(Te);if(We!==void 0){if(H.currentProgram===We&&H.lightsStateVersion===be)return Cg(w,Ie),We}else Ie.uniforms=Y.getUniforms(w),w.onBeforeCompile(Ie,y),We=Y.acquireProgram(Ie,Te),ze.set(Te,We),H.uniforms=Ie.uniforms;let Ue=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ue.clippingPlanes=ue.uniform),Cg(w,Ie),H.needsLights=Vx(w),H.lightsStateVersion=be,H.needsLights&&(Ue.ambientLightColor.value=F.state.ambient,Ue.lightProbe.value=F.state.probe,Ue.directionalLights.value=F.state.directional,Ue.directionalLightShadows.value=F.state.directionalShadow,Ue.spotLights.value=F.state.spot,Ue.spotLightShadows.value=F.state.spotShadow,Ue.rectAreaLights.value=F.state.rectArea,Ue.ltc_1.value=F.state.rectAreaLTC1,Ue.ltc_2.value=F.state.rectAreaLTC2,Ue.pointLights.value=F.state.point,Ue.pointLightShadows.value=F.state.pointShadow,Ue.hemisphereLights.value=F.state.hemi,Ue.directionalShadowMap.value=F.state.directionalShadowMap,Ue.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ue.spotShadowMap.value=F.state.spotShadowMap,Ue.spotLightMatrix.value=F.state.spotLightMatrix,Ue.spotLightMap.value=F.state.spotLightMap,Ue.pointShadowMap.value=F.state.pointShadowMap,Ue.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=We,H.uniformsList=null,We}function Ag(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=po.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Cg(w,O){let V=ie.get(w);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.batchingColor=O.batchingColor,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.instancingMorph=O.instancingMorph,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}function Bx(w,O,V,H,F){O.isScene!==!0&&(O=we),me.resetTextureUnits();let oe=O.fog,be=H.isMeshStandardMaterial?O.environment:null,Ie=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Vs,Te=(H.isMeshStandardMaterial?qe:Ke).get(H.envMap||be),ze=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,We=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ue=!!V.morphAttributes.position,lt=!!V.morphAttributes.normal,Mt=!!V.morphAttributes.color,zt=qi;H.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(zt=y.toneMapping);let Nt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Tt=Nt!==void 0?Nt.length:0,Be=ie.get(H),Ft=p.state.lights;if(de===!0&&(B===!0||w!==v)){let gn=w===v&&H.id===S;ue.setState(H,w,gn)}let pt=!1;H.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Ft.state.version||Be.outputColorSpace!==Ie||F.isBatchedMesh&&Be.batching===!1||!F.isBatchedMesh&&Be.batching===!0||F.isBatchedMesh&&Be.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Be.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Be.instancing===!1||!F.isInstancedMesh&&Be.instancing===!0||F.isSkinnedMesh&&Be.skinning===!1||!F.isSkinnedMesh&&Be.skinning===!0||F.isInstancedMesh&&Be.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Be.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Be.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Be.instancingMorph===!1&&F.morphTexture!==null||Be.envMap!==Te||H.fog===!0&&Be.fog!==oe||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ue.numPlanes||Be.numIntersection!==ue.numIntersection)||Be.vertexAlphas!==ze||Be.vertexTangents!==We||Be.morphTargets!==Ue||Be.morphNormals!==lt||Be.morphColors!==Mt||Be.toneMapping!==zt||Be.morphTargetsCount!==Tt)&&(pt=!0):(pt=!0,Be.__version=H.version);let In=Be.currentProgram;pt===!0&&(In=Bl(H,O,F));let xr=!1,Pn=!1,Vo=!1,Ut=In.getUniforms(),zn=Be.uniforms;if(Z.useProgram(In.program)&&(xr=!0,Pn=!0,Vo=!0),H.id!==S&&(S=H.id,Pn=!0),xr||v!==w){Z.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ut.setValue(D,"projectionMatrix",w.projectionMatrix),Ut.setValue(D,"viewMatrix",w.matrixWorldInverse);let wn=Ut.map.cameraPosition;wn!==void 0&&wn.setValue(D,he.setFromMatrixPosition(w.matrixWorld)),J.logarithmicDepthBuffer&&Ut.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Ut.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,Pn=!0,Vo=!0)}if(F.isSkinnedMesh){Ut.setOptional(D,F,"bindMatrix"),Ut.setOptional(D,F,"bindMatrixInverse");let gn=F.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Ut.setValue(D,"boneTexture",gn.boneTexture,me))}F.isBatchedMesh&&(Ut.setOptional(D,F,"batchingTexture"),Ut.setValue(D,"batchingTexture",F._matricesTexture,me),Ut.setOptional(D,F,"batchingIdTexture"),Ut.setValue(D,"batchingIdTexture",F._indirectTexture,me),Ut.setOptional(D,F,"batchingColorTexture"),F._colorsTexture!==null&&Ut.setValue(D,"batchingColorTexture",F._colorsTexture,me));let Vn=V.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&se.update(F,V,In),(Pn||Be.receiveShadow!==F.receiveShadow)&&(Be.receiveShadow=F.receiveShadow,Ut.setValue(D,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(zn.envMap.value=Te,zn.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&O.environment!==null&&(zn.envMapIntensity.value=O.environmentIntensity),Pn&&(Ut.setValue(D,"toneMappingExposure",y.toneMappingExposure),Be.needsLights&&zx(zn,Vo),oe&&H.fog===!0&&ee.refreshFogUniforms(zn,oe),ee.refreshMaterialUniforms(zn,H,G,ne,p.state.transmissionRenderTarget[w.id]),po.upload(D,Ag(Be),zn,me)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(po.upload(D,Ag(Be),zn,me),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Ut.setValue(D,"center",F.center),Ut.setValue(D,"modelViewMatrix",F.modelViewMatrix),Ut.setValue(D,"normalMatrix",F.normalMatrix),Ut.setValue(D,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let gn=H.uniformsGroups;for(let wn=0,fd=gn.length;wn<fd;wn++){let Ps=gn[wn];Qe.update(Ps,In),Qe.bind(Ps,In)}}return In}function zx(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Vx(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,O,V){let H=ie.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),ie.get(w.texture).__webglTexture=O,ie.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:V,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let V=ie.get(w);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0};let Hx=D.createFramebuffer();this.setRenderTarget=function(w,O=0,V=0){C=w,T=O,E=V;let H=!0,F=null,oe=!1,be=!1;if(w){let Te=ie.get(w);if(Te.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(D.FRAMEBUFFER,null),H=!1;else if(Te.__webglFramebuffer===void 0)me.setupRenderTarget(w);else if(Te.__hasExternalTextures)me.rebindTextures(w,ie.get(w.texture).__webglTexture,ie.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ue=w.depthTexture;if(Te.__boundDepthTexture!==Ue){if(Ue!==null&&ie.has(Ue)&&(w.width!==Ue.image.width||w.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(w)}}let ze=w.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(be=!0);let We=ie.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(We[O])?F=We[O][V]:F=We[O],oe=!0):w.samples>0&&me.useMultisampledRTT(w)===!1?F=ie.get(w).__webglMultisampledFramebuffer:Array.isArray(We)?F=We[V]:F=We,I.copy(w.viewport),L.copy(w.scissor),k=w.scissorTest}else I.copy(Ee).multiplyScalar(G).floor(),L.copy(Ge).multiplyScalar(G).floor(),k=rt;if(V!==0&&(F=Hx),Z.bindFramebuffer(D.FRAMEBUFFER,F)&&H&&Z.drawBuffers(w,F),Z.viewport(I),Z.scissor(L),Z.setScissorTest(k),oe){let Te=ie.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te.__webglTexture,V)}else if(be){let Te=O;for(let ze=0;ze<w.textures.length;ze++){let We=ie.get(w.textures[ze]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ze,We.__webglTexture,V,Te)}}else if(w!==null&&V!==0){let Te=ie.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Te.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(w,O,V,H,F,oe,be,Ie=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=ie.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&be!==void 0&&(Te=Te[be]),Te){Z.bindFramebuffer(D.FRAMEBUFFER,Te);try{let ze=w.textures[Ie],We=ze.format,Ue=ze.type;if(!J.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-H&&V>=0&&V<=w.height-F&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ie),D.readPixels(O,V,H,F,Fe.convert(We),Fe.convert(Ue),oe))}finally{let ze=C!==null?ie.get(C).__webglFramebuffer:null;Z.bindFramebuffer(D.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(w,O,V,H,F,oe,be,Ie=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=ie.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&be!==void 0&&(Te=Te[be]),Te)if(O>=0&&O<=w.width-H&&V>=0&&V<=w.height-F){Z.bindFramebuffer(D.FRAMEBUFFER,Te);let ze=w.textures[Ie],We=ze.format,Ue=ze.type;if(!J.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,lt),D.bufferData(D.PIXEL_PACK_BUFFER,oe.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ie),D.readPixels(O,V,H,F,Fe.convert(We),Fe.convert(Ue),0);let Mt=C!==null?ie.get(C).__webglFramebuffer:null;Z.bindFramebuffer(D.FRAMEBUFFER,Mt);let zt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await t0(D,zt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,lt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,oe),D.deleteBuffer(lt),D.deleteSync(zt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,V=0){let H=Math.pow(2,-V),F=Math.floor(w.image.width*H),oe=Math.floor(w.image.height*H),be=O!==null?O.x:0,Ie=O!==null?O.y:0;me.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,be,Ie,F,oe),Z.unbindTexture()};let Gx=D.createFramebuffer(),Wx=D.createFramebuffer();this.copyTextureToTexture=function(w,O,V=null,H=null,F=0,oe=null){oe===null&&(F!==0?(Xr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=F,F=0):oe=0);let be,Ie,Te,ze,We,Ue,lt,Mt,zt,Nt=w.isCompressedTexture?w.mipmaps[oe]:w.image;if(V!==null)be=V.max.x-V.min.x,Ie=V.max.y-V.min.y,Te=V.isBox3?V.max.z-V.min.z:1,ze=V.min.x,We=V.min.y,Ue=V.isBox3?V.min.z:0;else{let Vn=Math.pow(2,-F);be=Math.floor(Nt.width*Vn),Ie=Math.floor(Nt.height*Vn),w.isDataArrayTexture?Te=Nt.depth:w.isData3DTexture?Te=Math.floor(Nt.depth*Vn):Te=1,ze=0,We=0,Ue=0}H!==null?(lt=H.x,Mt=H.y,zt=H.z):(lt=0,Mt=0,zt=0);let Tt=Fe.convert(O.format),Be=Fe.convert(O.type),Ft;O.isData3DTexture?(me.setTexture3D(O,0),Ft=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(me.setTexture2DArray(O,0),Ft=D.TEXTURE_2D_ARRAY):(me.setTexture2D(O,0),Ft=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);let pt=D.getParameter(D.UNPACK_ROW_LENGTH),In=D.getParameter(D.UNPACK_IMAGE_HEIGHT),xr=D.getParameter(D.UNPACK_SKIP_PIXELS),Pn=D.getParameter(D.UNPACK_SKIP_ROWS),Vo=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Nt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Nt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ze),D.pixelStorei(D.UNPACK_SKIP_ROWS,We),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ue);let Ut=w.isDataArrayTexture||w.isData3DTexture,zn=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let Vn=ie.get(w),gn=ie.get(O),wn=ie.get(Vn.__renderTarget),fd=ie.get(gn.__renderTarget);Z.bindFramebuffer(D.READ_FRAMEBUFFER,wn.__webglFramebuffer),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,fd.__webglFramebuffer);for(let Ps=0;Ps<Te;Ps++)Ut&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ie.get(w).__webglTexture,F,Ue+Ps),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ie.get(O).__webglTexture,oe,zt+Ps)),D.blitFramebuffer(ze,We,be,Ie,lt,Mt,be,Ie,D.DEPTH_BUFFER_BIT,D.NEAREST);Z.bindFramebuffer(D.READ_FRAMEBUFFER,null),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(F!==0||w.isRenderTargetTexture||ie.has(w)){let Vn=ie.get(w),gn=ie.get(O);Z.bindFramebuffer(D.READ_FRAMEBUFFER,Gx),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,Wx);for(let wn=0;wn<Te;wn++)Ut?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Vn.__webglTexture,F,Ue+wn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Vn.__webglTexture,F),zn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,gn.__webglTexture,oe,zt+wn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,gn.__webglTexture,oe),F!==0?D.blitFramebuffer(ze,We,be,Ie,lt,Mt,be,Ie,D.COLOR_BUFFER_BIT,D.NEAREST):zn?D.copyTexSubImage3D(Ft,oe,lt,Mt,zt+wn,ze,We,be,Ie):D.copyTexSubImage2D(Ft,oe,lt,Mt,ze,We,be,Ie);Z.bindFramebuffer(D.READ_FRAMEBUFFER,null),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else zn?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Ft,oe,lt,Mt,zt,be,Ie,Te,Tt,Be,Nt.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Ft,oe,lt,Mt,zt,be,Ie,Te,Tt,Nt.data):D.texSubImage3D(Ft,oe,lt,Mt,zt,be,Ie,Te,Tt,Be,Nt):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,oe,lt,Mt,be,Ie,Tt,Be,Nt.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,oe,lt,Mt,Nt.width,Nt.height,Tt,Nt.data):D.texSubImage2D(D.TEXTURE_2D,oe,lt,Mt,be,Ie,Tt,Be,Nt);D.pixelStorei(D.UNPACK_ROW_LENGTH,pt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,In),D.pixelStorei(D.UNPACK_SKIP_PIXELS,xr),D.pixelStorei(D.UNPACK_SKIP_ROWS,Pn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Vo),oe===0&&O.generateMipmaps&&D.generateMipmap(Ft),Z.unbindTexture()},this.initRenderTarget=function(w){ie.get(w).__webglFramebuffer===void 0&&me.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?me.setTextureCube(w,0):w.isData3DTexture?me.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?me.setTexture2DArray(w,0):me.setTexture2D(w,0),Z.unbindTexture()},this.resetState=function(){T=0,E=0,C=null,Z.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var eu=class extends fs{constructor(){super();let e=new yi;e.deleteAttribute("uv");let t=new Fn({side:on}),i=new Fn,s=new vs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ct(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new pa(e,i,6),a=new Ht;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new ct(e,_o(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ct(e,_o(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ct(e,_o(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ct(e,_o(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new ct(e,_o(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ct(e,_o(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function _o(n){return new Ca({color:0,emissive:16777215,emissiveIntensity:n})}var dp={};Rg(dp,{CLOTHC:()=>wi,Chef:()=>Ti,EXTRA:()=>hp,FACE:()=>cp,GLOW:()=>$i,HAIR:()=>ru,HAIRC:()=>$a,HAT:()=>lp,Mk:()=>et,OUTFIT:()=>ap,SKIN:()=>Ya,TOP:()=>op,VM:()=>er,defLook:()=>xo,fishMk:()=>kn,iconModel:()=>Ki,itemMesh:()=>qa,kit:()=>vo,loadKit:()=>rp,moldFood:()=>su,patchMat:()=>iu,randLook:()=>up,shared:()=>Ei,stationMesh:()=>yo});function z0(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Bt,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=B0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let m=B0(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function B0(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Dt(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let _=h.getComponent(d,m);a.setComponent(d+u,m,_)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Ha=new P;function $n(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ha.copy(e),Ha[i]=0,Ha.normalize();let c=.5*o/(o+a),h=1-Ha.angleTo(n)/l;return Math.sign(Ha[t])===1?h*c:a/(o+a)+c+c*(1-h)}var tu=class n extends yi{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new P,c=new P,h=new P(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,_=new P,g=.5/o;for(let p=0,x=0;p<u.length;p+=3,x+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:_.set(1,0,0),f[x+0]=$n(_,c,"z","y",r,i),f[x+1]=1-$n(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[x+0]=1-$n(_,c,"z","y",r,i),f[x+1]=1-$n(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[x+0]=1-$n(_,c,"x","z",r,e),f[x+1]=$n(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),f[x+0]=1-$n(_,c,"x","z",r,e),f[x+1]=1-$n(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),f[x+0]=1-$n(_,c,"x","y",r,e),f[x+1]=1-$n(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[x+0]=$n(_,c,"x","y",r,e),f[x+1]=1-$n(_,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var V0={pot_large:{t:"r",v:451,p:0,n:5412,u:6768,i:10376,c:1164},pot_A:{t:"r",v:346,p:12704,n:16856,u:17896,i:20664,c:972},chair_stool:{t:"r",v:262,p:22608,n:25752,u:26540,i:28636,c:816},crate:{t:"r",v:256,p:30268,n:33340,u:34108,i:36156,c:396},crate_lid:{t:"r",v:360,p:36948,n:41268,u:42348,i:45228,c:492},jar_A_medium:{t:"r",v:190,p:46212,n:48492,u:49064,i:50584,c:564},jar_B_medium:{t:"r",v:190,p:51712,n:53992,u:54564,i:56084,c:564},jar_C_medium:{t:"r",v:190,p:57212,n:59492,u:60064,i:61584,c:564},papertowel:{t:"r",v:224,p:62712,n:65400,u:66072,i:67864,c:684},menu:{t:"r",v:150,p:69232,n:71032,u:71484,i:72684,c:324},bowl:{t:"r",v:210,p:73332,n:75852,u:76484,i:78164,c:768},bowl_small:{t:"r",v:226,p:79700,n:82412,u:83092,i:84900,c:768},ketchup:{t:"r",v:170,p:86436,n:88476,u:88988,i:90348,c:504},mustard:{t:"r",v:170,p:91356,n:93396,u:93908,i:95268,c:504},cuttingboard:{t:"r",v:62,p:96276,n:97020,u:97208,i:97704,c:114},crate_onions:{t:"r",v:1586,p:97932,n:116964,u:121724,i:134412,c:4956},crate_potatoes:{t:"r",v:736,p:144324,n:153156,u:155364,i:161252,c:3204},lid_large:{t:"r",v:183,p:167660,n:169856,u:170408,i:171872,c:600},building_A_withoutBase:{t:"c",v:819,p:173072,n:182900,u:185360,i:191912,c:1305},building_B_withoutBase:{t:"c",v:1104,p:194524,n:207772,u:211084,i:219916,c:1758},building_C_withoutBase:{t:"c",v:1236,p:223432,n:238264,u:241972,i:251860,c:1998},building_D_withoutBase:{t:"c",v:1581,p:255856,n:274828,u:279572,i:292220,c:2544},building_E_withoutBase:{t:"c",v:1762,p:297308,n:318452,u:323740,i:337836,c:2850},building_F_withoutBase:{t:"c",v:2019,p:343536,n:367764,u:373824,i:389976,c:3291},streetlight:{t:"c",v:190,p:396560,n:398840,u:399412,i:400932,c:528},bench:{t:"c",v:80,p:401988,n:402948,u:403188,i:403828,c:132},trash_A:{t:"c",v:16,p:404092,n:404284,u:404332,i:404460,c:54},trash_B:{t:"c",v:16,p:404568,n:404760,u:404808,i:404936,c:54},dumpster:{t:"c",v:232,p:405044,n:407828,u:408524,i:410380,c:378},firehydrant:{t:"c",v:218,p:411136,n:413752,u:414408,i:416152,c:540},box_A:{t:"c",v:64,p:417232,n:418e3,u:418192,i:418704,c:96},box_B:{t:"c",v:38,p:418896,n:419352,u:419468,i:419772,c:60},car_hatchback:{t:"c",v:1504,p:419892,n:437940,u:442452,i:454484,c:3582},car_taxi:{t:"c",v:1653,p:461648,n:481484,u:486444,i:499668,c:3768},bush:{t:"c",v:82,p:507204,n:508188,u:508436,i:509092,c:216}};var er=new Fn({vertexColors:!0,roughness:.8,metalness:0}),Wa={tM:{value:null}},iu=n=>(n.onBeforeCompile=e=>{e.uniforms.tM=Wa.tM,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float k;varying float vK;varying vec3 vOP;varying vec3 vON;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK=k;vOP=position;vON=normal;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tM;varying float vK;varying vec3 vOP;varying vec3 vON;float gD;
float tri(int c,float sc){vec3 a=pow(abs(vON),vec3(4.));a/=a.x+a.y+a.z;vec3 X=texture2D(tM,vOP.zy*sc).rgb,Y=texture2D(tM,vOP.xz*sc).rgb,Z=texture2D(tM,vOP.xy*sc).rgb;vec3 q=X*a.x+Y*a.y+Z*a.z;return c==0?q.r:q.b;}`).replace("#include <color_fragment>",`#include <color_fragment>
 float kd=floor(vK+.5);if(kd>.5&&kd<3.5){vec3 p=vOP;vec3 a=abs(vON);float g=kd<1.5?p.x:kd<2.5?p.z:p.y;float c=kd<1.5?(a.y>.5?p.z:p.y):kd<2.5?(a.y>.5?p.x:p.y):p.x+p.z;gD=texture2D(tM,vec2(g*.38+c*.05,c*.95)).g;diffuseColor.rgb*=.46+1.0*gD;}
 else if(kd>4.5&&kd<5.5){gD=tri(1,.9);diffuseColor.rgb*=.84+.32*gD;}else if(kd<.5||kd>6.5){gD=tri(0,1.3);diffuseColor.rgb*=.95+.10*gD;}else{gD=tri(0,2.2);diffuseColor.rgb*=.8+.4*gD;}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=kd<.5?.78:kd<3.5?.62+.2*(1.-gD):kd<4.5?.3+.18*gD:kd<5.5?.92:kd<6.5?.42+.25*gD:.34+.12*gD;").replace("#include <metalnessmap_fragment>","float metalnessFactor=kd>3.5&&kd<4.5?.75:kd>5.5&&kd<6.5?.45:0.;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 {float hh=gD*(kd<.5?.0012:kd<3.5?.012:kd<4.5?.001:kd<5.5?.005:.004);vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 gr=sign(dt)*(dFdx(hh)*r1+dFdy(hh)*r2);normal=normalize(abs(dt)*normal-gr);}`)},n);iu(er);var X0={},Ka=(n,e)=>e.split(" ").forEach(t=>X0["#"+t]=n);Ka(1,"b9733c c47f45 8f5328 7c4521 c98b4a d9a35e e2a45f a8744b b27d52 a06d45 8a4b2a 6b3d22 4a2b1a 7d4d2c 88552f 744526 6e4426 a5713f 8f5f36 9c6a42");Ka(4,"c3c9d2 9aa3b0 aeb5c0 e8ebef d9dde2 c9ced6 d5d9e2 f2f4f6 8d96a3 8f98a8");Ka(5,"ef5a2c c73f1b fff3df e8472f f0912d f5c93b 6fb552 2f9c8c 3b82d0 6a5bd0 d95c96 f4f1ea 3a3d4d 4a5070 f4ead6 e9dcc0");Ka(6,"2b2f38 1d2027 363b46 454a55 3b404c");Ka(7,"d98b3a a8601f efb04a cf8327 5a2430 6e2f3c 7d3a48 f7c948 ffdc6b ffe693 f3dfae c98a3d fbeec9 f0d9a4");var $i=new qn({vertexColors:!0}),ip={},Xa=null,ep={};async function rp(n){Wa.tM.value=await new ys().loadAsync(n+"mat.png"),Wa.tM.value.wrapS=Wa.tM.value.wrapT=Hi,Wa.tM.value.anisotropy=4;let[e,t,i]=await Promise.all([fetch(n+"kit.bin").then(s=>s.arrayBuffer()),...["r","c"].map(s=>new ys().loadAsync(n+"tex_"+s+".png"))]);Xa=e;for(let[s,r]of[["r",t],["c",i]])r.flipY=!1,r.colorSpace=Yt,r.magFilter=r.minFilter=Ln,r.generateMipmaps=!1,ip[s]=new Fn({map:r,roughness:.72});ip.c.color.set("#b9b6cf")}function vo(n,e=.5){let t=V0[n];if(!ep[n]){let s=new Bt;s.setAttribute("position",new Dt(new Float32Array(Xa,t.p,t.v*3),3)),s.setAttribute("normal",new Dt(new Int8Array(Xa,t.n,t.v*3),3,!0)),s.setAttribute("uv",new Dt(new Float32Array(Xa,t.u,t.v*2),2)),s.setIndex(new Dt(new Uint16Array(Xa,t.i,t.c),1)),ep[n]=s}let i=new ct(ep[n],ip[t.t]);return i.scale.setScalar(e),i.castShadow=i.receiveShadow=!0,i}var et=class{constructor(){this.g=[],this.m=new ft}add(e,t,i=0,s=0,r=0,o={}){let a=e.index?e.toNonIndexed():e.clone();for(let m of Object.keys(a.attributes))m!=="position"&&m!=="normal"&&a.deleteAttribute(m);let l=new yn(o.rx||0,o.ry||0,o.rz||0),c=o.s?Array.isArray(o.s)?o.s:[o.s,o.s,o.s]:[1,1,1];a.applyMatrix4(new ft().compose(new P(i,s,r),new ri().setFromEuler(l),new P(...c)));let h=new Ye(t),u=a.attributes.position.count,d=new Float32Array(u*3);for(let m=0;m<u;m++)d[m*3]=h.r,d[m*3+1]=h.g,d[m*3+2]=h.b;a.setAttribute("color",new Dt(d,3));let f=o.kd??X0[t]??0;if(f===1){a.computeBoundingBox();let m=a.boundingBox.getSize(new P);f=m.x>=m.z&&m.x>=m.y?1:m.z>=m.y?2:3}return a.setAttribute("k",new Dt(new Float32Array(u).fill(f),1)),this.g.push(a),this}box(e,t,i,s,r,o,a,l={}){let c=Math.min(l.r??.03,t/2.01,i/2.01,s/2.01);return this.add(new tu(t,i,s,2,c),e,r,o,a,l)}cyl(e,t,i,s,r,o,a,l={}){return this.add(new ms(t,i,s,l.seg||18),e,r,o,a,l)}sph(e,t,i,s,r,o={}){return this.add(new xi(t,o.seg||16,o.seg2||12),e,i,s,r,o)}cap(e,t,i,s,r,o,a={}){return this.add(new _a(t,i,5,12),e,s,r,o,a)}tor(e,t,i,s,r,o,a={}){return this.add(new so(t,i,8,a.seg||22,a.arc||Math.PI*2),e,s,r,o,a)}geo(){return z0(this.g)}mesh(e=er){let t=new ct(this.geo(),e);return t.castShadow=t.receiveShadow=e===er,t}},tp={};function Ei(n,e){tp[n]||(tp[n]=e().geo());let t=new ct(tp[n],er);return t.castShadow=!0,t.receiveShadow=!0,t}function FE(){let n=new no;return n.moveTo(-.2,0),n.bezierCurveTo(-.2,.1,-.1,.135,0,.125),n.bezierCurveTo(.02,.17,.08,.165,.09,.115),n.bezierCurveTo(.13,.09,.15,.06,.165,.045),n.bezierCurveTo(.2,.11,.27,.13,.285,.1),n.bezierCurveTo(.27,.05,.25,.02,.25,0),n.bezierCurveTo(.25,-.02,.27,-.05,.285,-.1),n.bezierCurveTo(.27,-.13,.2,-.11,.165,-.045),n.bezierCurveTo(.12,-.1,.02,-.135,-.05,-.125),n.bezierCurveTo(-.14,-.115,-.2,-.08,-.2,0),n}function kn(n,e=0,t=0,i=0,s={}){let r=s.raw,o=s.burnt,a=o?"#3a2a22":r?"#f3dfae":s.f==="custard"?"#efb04a":"#d98b3a",l=o?"#241a16":r?"#e2c78c":s.f==="custard"?"#cf8327":"#a8601f",c=s.k||1,h=s.ry||0,u=s.tilt||0,d=new et;d.add(new Ta(FE(),{depth:.045,bevelEnabled:!0,bevelThickness:.035,bevelSize:.03,bevelSegments:4,curveSegments:14}),a,0,0,-.022),d.sph(l,.021,-.125,.03,.062,{s:[1,1,.6]}),d.tor(l,.07,.009,-.1,0,.058,{arc:1.9,rz:-.95});for(let[m,_]of[[0,.02],[.045,.09],[-.045,.09],[0,.14]])d.tor(l,.036,.0085,_-.03,m,.058,{arc:2.2,rz:-1.1,seg:10});for(let m of[-.05,0,.05])d.box(l,.05,.009,.012,.225,m,.055,{rz:m*3,r:.004});d.box(l,.03,.008,.012,-.195,-.02,.045,{r:.003,rz:.3});let f=d.geo();return f.applyMatrix4(new ft().makeRotationFromEuler(new yn(-Math.PI/2+u,0,h,"YXZ"))),f.scale(c,c,c),f.translate(e,t,i),n.g.push(f),n}var UE=n=>n.slice(5);function qa(n){let e=n.k+(n.c?"|"+[...n.c].sort().join():"")+(n.f||"");return Ei("it_"+e,()=>{let t=new et;switch(n.k){case"batter":t.cyl("#d9dde2",.13,.15,.2,0,.1,0).cyl("#f2f4f6",.135,.135,.02,0,.205,0).cyl("#f3dfae",.115,.115,.012,0,.217,0).cyl("#d9dde2",.022,.035,.17,.18,.15,0,{rz:-.75}).tor("#8a4b2a",.085,.018,-.15,.12,0,{arc:4.2,rz:1.05});break;case"bean":t.cyl("#c9ced6",.15,.1,.1,0,.05,0).sph("#5a2430",.13,0,.09,0,{s:[1,.5,1]}).sph("#6e2f3c",.05,.05,.14,.02).sph("#6e2f3c",.045,-.04,.145,-.03).cap("#c98b4a",.016,.2,.1,.2,0,{rz:-.6});break;case"custard":t.cyl("#c9ced6",.15,.1,.1,0,.05,0).sph("#ffdc6b",.13,0,.09,0,{s:[1,.55,1]}).sph("#ffe693",.05,.02,.16,0).cap("#c98b4a",.016,.2,.1,.2,0,{rz:-.6});break;case"fish":kn(t,0,.06,0,{f:n.f});break;case"bag":{t.box("#f4ead6",.3,.24,.16,0,.24/2,0,{r:.02}).box("#e8472f",.3+.004,.05,.164,0,.1,0,{r:.008}).box("#cdb890",.3-.03,.01,.13,0,.24,0,{r:.003}),n.c.forEach((r,o)=>{let a=(o-(n.c.length-1)/2)*.075;r==="oden"?t.cap("#d9a35e",.009,.3,a,.24+.1,.02,{rz:-a}).box("#f0d9a4",.055,.05,.035,a,.24+.05,.02,{r:.016}).box("#f0d9a4",.06,.05,.035,a,.24+.11,.02,{r:.016}):kn(t,a,.24+.04,o%2*.03-.02,{f:UE(r),k:.72,tilt:1.45,ry:-1.57-a})});break}default:t.box("#888",.2,.2,.2,0,.1,0)}return t})}var kE="#c3c9d2",BE="#9aa3b0",H0="#8f5f36",zE="#8f5328",sp="#ef5a2c",VE="#c73f1b";function nu(n,e=kE,t=sp){n.box(t,.96,.4,.96,0,.22,0,{r:.04}),n.box(VE,.97,.04,.97,0,.05,0,{r:.015}),n.box(e,1,.07,1,0,.455,0,{r:.022})}var op=.49;function yo(n){let e=new At,t=Ei("st_"+n,()=>{let i=new et;if(n==="counter"||n.startsWith("deco")){i.box(zE,.94,.4,.94,0,.22,0,{r:.03});for(let s=0;s<4;s++)i.box(s%2?H0:"#9c6a42",.245,.07,1,-.375+s*.25,.455,0,{r:.018});for(let s of[-.3,0,.3])i.box("#7c4521",.02,.32,.95,s,.23,0,{r:.005});if(n==="deco0"){i.box("#6b3d22",.34,.05,.34,.05,.515,0,{r:.02}).box("#6b3d22",.38,.06,.38,.05,.94,0,{r:.025}).tor("#2b2f38",.09,.014,.05,1.03,0);for(let s of[-1,1])for(let r of[-1,1])i.box("#6b3d22",.035,.4,.035,.05+s*.14,.73,r*.14,{r:.01})}if(n==="deco1"){i.cyl("#c98b4a",.36,.27,.16,0,.57,.02,{seg:22}).tor("#a8744b",.355,.03,0,.65,.02,{rx:1.57}).cyl("#f4ead6",.33,.33,.02,0,.645,.02,{seg:22});for(let s=0;s<7;s++)kn(i,Math.cos(s*2.4)*.15*(s>4?.4:1),.7+(s>4?.09:0)+s*.004,.02+Math.sin(s*2.4)*.13*(s>4?.4:1),{f:s%3?"bean":"custard",ry:s*1.3,k:.9})}if(n==="deco2")for(let[s,r,o,a]of[[-.2,-.16,.42,"#e9dcc0"],[.14,-.2,.36,"#f4ead6"],[-.02,.14,.32,"#e9dcc0"]])i.cap(a,.15,o-.2,s,.49+o/2,r,{s:[1.15,1,1]}).tor("#a8744b",.075,.02,s,.49+o-.03,r,{rx:1.57}).cap(a,.05,.04,s,.5+o+.03,r);if(n==="deco3"){i.cyl("#c3c9d2",.2,.2,.34,-.12,.66,-.12,{seg:22}).cyl("#9aa3b0",.21,.21,.04,-.12,.84,-.12,{seg:22}).sph("#2b2f38",.035,-.12,.88,-.12);for(let s=0;s<5;s++)i.cyl(s%2?"#fff3df":"#e8472f",.085,.07,.07,.22,.53+s*.045,.1,{seg:16});i.cyl("#fff3df",.085,.07,.13,.02,.555,.26,{seg:16}).cyl("#c98a3d",.075,.075,.01,.02,.618,.26,{seg:16})}}else if(n==="serve"){i.box(sp,.98,.42,.96,0,.22,0,{r:.03});for(let s=0;s<4;s++)i.box(s%2?"#fff3df":sp,.246,.3,.02,-.375+s*.25,.24,.485,{r:.004});i.box("#b27d52",1.02,.08,1.04,0,.46,0,{r:.025}).box("#f4ead6",.8,.02,1.05,0,.502,0,{r:.008}).box("#f5b93b",.52,.014,.52,0,.51,0,{r:.004}).box("#fff3df",.46,.016,.46,0,.511,0,{r:.004})}else if(n==="batter")nu(i),i.cyl("#e8ebef",.36,.33,.26,0,.6,0).cyl("#aeb5c0",.37,.37,.03,0,.73,0).cyl("#f3dfae",.33,.33,.02,0,.745,0).cap("#aeb5c0",.018,.34,.16,.86,-.05,{rz:-.5}).cyl("#fbeec9",.09,.09,.012,-.08,.758,.08);else if(n==="bean"||n==="custard"){let s=n==="bean"?["#5a2430","#6e2f3c","#7d3a48"]:["#f7c948","#ffdc6b","#ffe693"];nu(i),i.cyl("#e8ebef",.38,.3,.2,0,.57,0).cyl("#aeb5c0",.39,.39,.025,0,.67,0).sph(s[0],.35,0,.66,0,{s:[1,.42,1]});for(let r=0;r<11;r++)i.sph(s[1+r%2],.06+r%3*.012,Math.cos(r*2.4)*.055*r**.6,.8-.012*r,Math.sin(r*2.4)*.055*r**.6,{seg:9,seg2:7});i.cap("#c98b4a",.022,.34,.2,.86,.04,{rz:-.6})}else if(n==="bag"){nu(i,H0),i.box("#8f5328",.7,.06,.5,0,.52,0,{r:.02});for(let s=0;s<6;s++)i.box(s%2?"#f4ead6":"#e9dcc0",.4,.035,.3,s%2*.02-.01,.565+s*.034,s%3*.012,{r:.008,ry:(s%3-1)*.05});i.box("#e8472f",.402,.036,.08,0,.737,.02,{r:.008})}else if(n==="mold"){i.box("#454a55",.96,.36,.96,0,.2,0,{r:.04}).box(BE,1,.05,1,0,.4,0,{r:.02}).box("#3d8ad6",.12,.12,.03,.28,.22,.48,{r:.02}).cyl("#e8472f",.045,.045,.05,-.05,.22,.49,{rx:1.57}).cyl("#e8472f",.045,.045,.05,-.25,.22,.49,{rx:1.57}).box("#2b2f38",.94,.1,.78,0,.475,.02,{r:.03});for(let s of[-.22,.22])i.cap("#8a4b2a",.038,.2,s,.485,.55,{rx:1.45}).cyl("#c3c9d2",.045,.045,.05,s,.488,.43,{rx:1.5})}else if(n==="oden"){nu(i),i.box("#8d96a3",.84,.24,.74,0,.6,0,{r:.04}).box("#c3c9d2",.88,.04,.78,0,.72,0,{r:.015}).box("#c98a3d",.76,.02,.66,0,.735,0,{r:.01}).box("#c3c9d2",.03,.05,.66,0,.735,0,{r:.01});for(let[s,r]of[[-.2,.1],[.22,-.12],[.15,.2]])i.cyl("#f5efd9",.085,.085,.05,s,.75,r).cyl("#e7ddb8",.05,.05,.052,s,.751,r)}else n==="bin"&&i.cyl("#4e9a63",.36,.3,.52,0,.28,0,{seg:20}).cyl("#3d7f50",.39,.39,.07,0,.56,0,{seg:20}).cyl("#23392b",.3,.3,.02,0,.595,0).box("#fff3df",.26,.2,.02,0,.32,.335,{rx:-.11,r:.01}).tor("#4e9a63",.05,.014,0,.32,.348);return i});if(e.add(t),n==="deco0"){let i=new et().box("#ffd890",.2,.34,.2,.05,.73,0,{r:.05}).mesh($i);e.add(i)}if(n==="mold"){e.userData.cav=Ei("moldcav",()=>{let r=new et;r.box("#1d2027",.9,.03,.74,0,.51,.02,{r:.012});for(let o of[-.16,.2])r.box("#363b46",.72,.012,.31,0,.526,o,{r:.05});return r}),e.add(e.userData.cav);let i=new At;i.position.set(0,.53,-.36),i.add(Ei("moldlid",()=>{let r=new et;return r.box("#2b2f38",.92,.07,.74,0,.04,.37,{r:.03}).box("#3b404c",.8,.02,.6,0,.08,.37,{r:.02}),kn(r,0,.09,.2,{burnt:1,k:1.15}),kn(r,0,.09,.54,{burnt:1,k:1.15}),r.cap("#8a4b2a",.03,.14,0,.05,.8,{rx:1.57}),r})),i.rotation.x=-1.75,e.add(i),e.userData.lid=i;let s=new et;for(let r=0;r<7;r++)s.cyl(r%2?"#6fc6ff":"#ffb14a",0,.035,.1,-.3+r*.1,.38,.44,{seg:7});e.userData.fire=s.mesh($i),e.userData.fire.visible=!1,e.add(e.userData.fire),e.userData.food=new At,e.add(e.userData.food)}if(n==="oden"){e.userData.sk=[];for(let i=0;i<4;i++){let s=Ei("skewer",()=>{let r=new et;r.cap("#d9a35e",.011,.42,0,.1,0);for(let o=0;o<3;o++)r.box("#f0d9a4",.09,.055,.05,o%2*.014-.007,.02+o*.06,0,{r:.022});return r});s.position.set(-.28+i*.18,.75,-.02+i%2*.1),s.rotation.set(-.35,0,.12*(i-1.5)),e.add(s),e.userData.sk.push(s)}}return e}function su(n,e){return n==="empty"?null:Ei("mf_"+n+e,()=>{let t=new et;for(let i of[-.16,.2])n==="flip2"?kn(t,0,.55,i,{f:e,k:1.12}):n==="batter"||n==="fill"||n==="a"?(kn(t,0,.53,i,{raw:1,k:n==="a"?1.12:.98}),n==="fill"&&t.sph(e==="bean"?"#5a2430":"#ffd257",.07,-.01,.57,i,{s:[1.4,.5,.8]})):kn(t,0,.55,i,{f:e,k:1.12,burnt:n==="burnt"});return t})}var Ya=["#ffdfc4","#f7c9a0","#e8ac7c","#c4865a","#8d5a3a"],$a=["#2b2023","#5b3524","#8e5a33","#c98d4b","#e7c06a","#c2485a","#e88aa8","#7a6ad8","#4f8fc9","#e9e6e0"],wi=["#e8472f","#f0912d","#f5c93b","#6fb552","#2f9c8c","#3b82d0","#6a5bd0","#d95c96","#f4f1ea","#3a3d4d"],ru=[["short","\uC9E7\uC740 \uBA38\uB9AC",0],["dandy","\uB304\uB514\uCEF7",0],["bob","\uB2E8\uBC1C",0],["long","\uAE34 \uC0DD\uBA38\uB9AC",0],["pony","\uD3EC\uB2C8\uD14C\uC77C",0],["bun","\uB2F9\uACE0 \uBA38\uB9AC",600],["twin","\uC591\uAC08\uB798",600],["perm","\uBF40\uAE00 \uD30C\uB9C8",900]],ap=[["sweat","\uB9E8\uD22C\uB9E8",0],["padding","\uD328\uB529",0],["overall","\uBA5C\uBE75\uBC14\uC9C0",500],["dobok","\uB3C4\uBCF5",800],["stripe","\uC904\uBB34\uB2AC \uD2F0",500],["hanbok","\uC0DD\uD65C\uD55C\uBCF5",1500]],lp=[["none","\uC5C6\uC74C",0],["band","\uBA38\uB9BF\uC218\uAC74",0],["beanie","\uBC29\uC6B8 \uD138\uBAA8\uC790",400],["cap","\uCEA1 \uBAA8\uC790",400],["muffs","\uADC0\uB9C8\uAC1C",600],["chef","\uC694\uB9AC\uC0AC \uBAA8\uC790",900],["rabbit","\uD1A0\uB07C \uBA38\uB9AC\uB760",1200],["fish","\uBD95\uC5B4\uBE75 \uBAA8\uC790",2500]],cp=[["smile","\uC0DD\uAE0B",0],["round","\uB3D9\uAE00",0],["wink","\uC719\uD06C",300],["sleepy","\uB098\uB978",300],["proud","\uB2F9\uB2F9",500]],hp=[["none","\uC5C6\uC74C",0],["glass","\uB3D9\uADF8\uB780 \uC548\uACBD",400],["sun","\uC120\uAE00\uB77C\uC2A4",800],["scarf","\uBAA9\uB3C4\uB9AC",600],["mask","\uB9C8\uC2A4\uD06C",300]],xo=n=>n?{skin:0,hair:"bob",hc:1,out:"sweat",oc:7,ap:8,hat:"none",tc:0,face:"smile",ex:"none"}:{skin:1,hair:"dandy",hc:0,out:"sweat",oc:5,ap:0,hat:"band",tc:0,face:"smile",ex:"none"},np={};function G0(n,e,t){let i=n+e+t;if(np[i])return np[i];let s=document.createElement("canvas");s.width=s.height=256;let r=s.getContext("2d");r.lineCap="round",r.lineJoin="round";let o=82,a=174,l=126,c="#33211d",h=(_,g)=>{if(r.fillStyle=r.strokeStyle=c,r.lineWidth=9,e==="happy"||g==="arc"){r.beginPath(),r.arc(_,l+8,17,Math.PI*1.12,Math.PI*1.88),r.stroke();return}let p=n==="round"?25:n==="sleepy"?13:21;r.beginPath(),r.ellipse(_,l,n==="round"?18:15,p,0,0,7),r.fill(),r.fillStyle="#fff",r.beginPath(),r.arc(_+5,l-p*.42,n==="sleepy"?4:6.5,0,7),r.fill(),r.globalAlpha=.8,r.beginPath(),r.arc(_-5,l+p*.4,3,0,7),r.fill(),r.globalAlpha=1,n==="sleepy"&&(r.strokeStyle=c,r.lineWidth=8,r.beginPath(),r.moveTo(_-20,l-9),r.lineTo(_+20,l-9),r.stroke())};h(o),h(a,n==="wink"?"arc":0),r.strokeStyle="rgba(70,40,30,.75)",r.lineWidth=7;let u=e==="angry"?[10,-6]:e==="sad"?[-8,5]:n==="proud"?[7,-3]:[0,0],d=l-40;r.beginPath(),r.moveTo(o-16,d-u[0]*.4+(u[1]<0?-4:4)),r.quadraticCurveTo(o,d-8,o+16,d+u[0]),r.moveTo(a+16,d-u[0]*.4+(u[1]<0?-4:4)),r.quadraticCurveTo(a,d-8,a-16,d+u[0]),r.stroke(),r.fillStyle="rgba(255,110,100,.42)";for(let _ of[o-22,a+22])r.beginPath(),r.ellipse(_,l+34,19,12,0,0,7),r.fill();r.strokeStyle="#8a3a33",r.lineWidth=7,r.beginPath();let f=l+42;e==="angry"?(r.moveTo(114,f+10),r.quadraticCurveTo(128,f-4,142,f+10),r.stroke()):e==="sad"?(r.moveTo(116,f+8),r.quadraticCurveTo(128,f,140,f+8),r.stroke()):e==="happy"?(r.fillStyle="#8a3a33",r.moveTo(106,f-4),r.quadraticCurveTo(128,f+36,150,f-4),r.closePath(),r.fill(),r.fillStyle="#ff8f86",r.beginPath(),r.ellipse(128,f+12,10,5,0,0,7),r.fill()):n==="proud"?(r.moveTo(114,f),r.quadraticCurveTo(134,f+12,146,f-6),r.stroke()):(r.moveTo(114,f),r.quadraticCurveTo(128,f+14,142,f),r.stroke());let m=new ps(s);return m.colorSpace=Yt,m.anisotropy=4,np[i]=new Fn({map:m,roughness:.8,transparent:!0,depthWrite:!1})}var Ga=.3,W0=[1.08,1,1],Ti=class{constructor(e){this.root=new At,this.mood="",this.t=Math.random()*9,this.phase=0,this.set(e)}set(e){this.look=e;let t=JSON.stringify(e);if(t===this.key)return;this.key=t,this.root.clear();let i=Ya[e.skin]||Ya[0],s=$a[e.hc]||$a[0],r=wi[e.oc]||wi[0],o=e.ap<0?null:wi[e.ap],a=wi[e.tc]||wi[0],l=v=>"#"+new Ye(v).multiplyScalar(.72).getHexString(),c=this.body=new At,h=new et,u="#fbf8f2",d=r,f="#4a5070";if(e.out==="padding")h.sph(r,.235,0,.27,0,{s:[1,.62,.9]}).sph(r,.235,0,.37,0,{s:[.98,.55,.88]}).sph(r,.21,0,.46,0,{s:[1,.5,.9]}).tor(l(r),.13,.04,0,.52,0,{rx:1.57});else if(e.out==="dobok")d=u,f=u,h.cap(u,.19,.14,0,.36,0,{s:[1.04,1,.9]}).cyl(u,.2,.24,.12,0,.23,0).box("#26262c",.05,.26,.02,-.05,.42,.165,{rz:-.5,rx:-.12,r:.008}).box("#26262c",.05,.26,.02,.05,.42,.165,{rz:.5,rx:-.12,r:.008}).tor(r,.198,.026,0,.3,0,{rx:1.57,s:[1.04,.93,1]}).box(r,.045,.13,.025,.035,.235,.215,{rz:.25,r:.01}).box(r,.045,.12,.025,-.035,.235,.215,{rz:-.25,r:.01});else if(e.out==="hanbok")f=l(r),h.cap(r,.19,.12,0,.37,0,{s:[1.05,1,.9]}).cyl(r,.2,.25,.1,0,.25,0).box(u,.045,.24,.02,-.045,.44,.163,{rz:-.55,rx:-.12,r:.008}).box(u,.045,.24,.02,.045,.44,.165,{rz:.55,rx:-.12,r:.008}).box("#e8472f",.03,.17,.02,.05,.3,.195,{rz:.2,r:.008}).box("#e8472f",.03,.13,.02,0,.31,.197,{rz:-.3,r:.008});else if(e.out==="overall")f=r,d=u,h.cap(u,.19,.14,0,.37,0,{s:[1.03,1,.9]}).cyl(r,.203,.215,.16,0,.26,0,{s:[1.03,1,.92]}).box(r,.2,.14,.03,0,.38,.168,{r:.02}).box(r,.035,.2,.02,-.1,.47,.13,{rx:-.5,r:.008}).box(r,.035,.2,.02,.1,.47,.13,{rx:-.5,r:.008}).sph("#f5c93b",.018,-.08,.43,.188).sph("#f5c93b",.018,.08,.43,.188);else if(h.cap(e.out==="stripe"?u:r,.19,.14,0,.36,0,{s:[1.04,1,.9]}),e.out==="stripe"){d=u;for(let v of[.27,.35,.43])h.cyl(r,.1925,.1925,.035,0,v,0,{s:[1.045,1,.905],seg:24})}else h.tor(l(r),.176,.022,0,.23,0,{rx:1.57,s:[1.06,.95,1]});if(o){let v=e.out==="padding"?.04:0,I=["dobok","hanbok","overall"].includes(e.out)?.03:0,L=(k,W,X,q,ne,G)=>h.add(new ms(W,X,q,18,1,!0,-G,G*2),k,0,ne,0,{s:[1.06,1,.96]});L(o,.2+v,.212+v+I,.19,.295,.85),L(o,.176+v,.2+v,.13,.45,.5),L(l(o),.209+v+I*.6,.214+v+I,.07,.285,.3),h.tor(l(o),.201+v,.01,0,.388,0,{rx:1.57,s:[1.06,.97,1]})}let m=h.mesh();c.add(m),this.legs=[-1,1].map(v=>{let I=new At;return I.position.set(v*.085,.2,0),I.add(new et().cap(f,.07,.06,0,-.07,0).sph(e.out==="dobok"?i:"#5b3a2c",.078,0,-.155,.025,{s:[.95,.6,1.3]}).mesh()),this.root.add(I),I}),this.arms=[-1,1].map(v=>{let I=new At;I.position.set(v*.185,.46,0);let L=new et,k=e.out==="padding"?.074:.056;return L.cap(d,k,.1,0,-.08,0),e.out==="padding"&&L.sph(d,.08,0,-.05,0,{s:[1,.7,1]}).sph(d,.078,0,-.13,0,{s:[1,.7,1]}),e.out==="stripe"&&L.cyl(r,.058,.058,.03,0,-.06,0).cyl(r,.058,.058,.03,0,-.12,0),L.sph(i,.056,0,-.2,0),I.add(L.mesh()),I.userData.s=v,c.add(I),I});let _=this.head=new At;_.position.y=.76;let g=new et;g.sph(i,Ga,0,0,0,{s:W0,seg:28,seg2:22}).sph(i,.055,-Ga*1.06,-.03,0,{s:[.6,1,.9]}).sph(i,.055,Ga*1.06,-.03,0,{s:[.6,1,.9]});let p=e.hat,x=["beanie","cap","chef"].includes(p),b=Ga+.018,y=v=>Math.min(v,.2-T),R=(v,I)=>new xi(b*I,28,16,0,Math.PI*2,0,Math.PI*v);g.add(R(.56,1.03),s,0,0,-.012,{rx:-.52,s:[1.08,1,1.03]});let T=p==="beanie"?.075:p==="cap"?.05:p==="band"?.03:0,E=(v,I,L)=>p==="cap"?0:v.forEach((k,W)=>{I=y(I);let X=Math.sqrt(Math.max(0,.105-k*k*.9-I*I*.2));g.sph(s,.085,k,I,X*.92-.012,{s:[L[0],L[1],.5],rz:-k*1.6,rx:-.35,seg:12})}),C=(v,I,L=.9)=>g.sph(s,.29,0,v,-.075,{s:[1.09,I,L],seg:22});switch(e.hair){case"short":E([-.17,-.06,.06,.17],.19,[1.05,.85]),C(-.03,.86),x||g.sph(s,.05,.02,.33,-.02,{s:[.7,1.2,.7],rz:-.4});break;case"dandy":E([-.2,-.11,0,.1],.17,[1.15,1]),g.sph(s,.08,.19,.19,.17,{s:[1,.8,.6],rz:-.8}),C(-.03,.84);break;case"bob":E([-.17,-.057,.057,.17],.165,[1.1,1.15]),C(-.1,1,.98);for(let v of[-1,1])g.sph(s,.12,v*.27,-.1,.04,{s:[.62,1.5,1.15]});break;case"long":E([-.17,-.06,.06,.17],.175,[1.1,1.05]),C(-.08,.95),g.box(s,.5,.5,.16,0,-.22,-.21,{r:.075,rx:.06});for(let v of[-1,1])g.cap(s,.06,.24,v*.275,-.14,.05);break;case"pony":E([-.17,-.06,.06,.17],.185,[1.05,.95]),C(-.03,.88),g.sph("#e8472f",.055,0,.13,-.33).sph(s,.13,0,.02,-.43,{s:[.85,1.5,.85],rx:.35}).sph(s,.08,0,-.16,-.45,{s:[.8,1.4,.8]});break;case"bun":E([-.17,-.06,.06,.17],.185,[1.05,.95]),C(-.03,.88),x?g.sph(s,.1,0,-.05,-.36):g.sph(s,.135,0,.37,-.06).tor("#e8472f",.085,.025,0,.28,-.05,{rx:1.4});break;case"twin":E([-.17,-.06,.06,.17],.175,[1.05,1.05]),C(-.03,.88);for(let v of[-1,1])g.sph("#f5c93b",.045,v*.31,.03,-.06).sph(s,.1,v*.39,-.06,-.06,{s:[.85,1.4,.85],rz:v*.3}).sph(s,.065,v*.43,-.2,-.05,{s:[.8,1.4,.8]});break;case"perm":for(let v=0;v<30;v++){let I=v*2.4,L=.12+v/30*1.6,k=Math.cos(L)*.29,W=Math.sin(L)*.29,X=Math.sin(I)*W;X>.12&&k<.17||x&&k>.12||g.sph(s,.1,Math.cos(I)*W*1.05,k+.03,X-.02,{seg:10,seg2:8})}break}if(p==="band"&&g.add(new xi(b*1.075,26,14,0,Math.PI*2,0,Math.PI*.4),a,0,.012,-.01,{rx:-.3,s:[1.08,1,1.03]}).sph(a,.05,-.05,.02,-.37,{s:[1.2,.7,.6],rz:.5}).sph(a,.05,.06,-0,-.37,{s:[1.2,.7,.6],rz:-.7}),p==="beanie"&&g.add(new xi(b*1.12,26,14,0,Math.PI*2,0,Math.PI*.46),a,0,.03,-.01,{rx:-.22,s:[1.08,1.06,1.03]}).tor("#fff3df",.325,.05,0,.095,-.035,{rx:1.36,s:[1.07,1.02,1.15]}).sph("#fff3df",.085,0,.41,-.09),p==="cap"&&g.add(new xi(b*1.1,26,14,0,Math.PI*2,0,Math.PI*.45),a,0,.03,-.01,{rx:-.2,s:[1.08,1,1.03]}).cyl(l(a),.2,.2,.03,0,.135,.29,{s:[1.05,1,.95],rx:.18,seg:24}).sph(l(a),.028,0,.385,-.08),p==="chef"&&g.cyl("#fbf8f2",.275,.26,.15,0,.27,-.05,{rx:-.15,seg:26}).sph("#fbf8f2",.17,-.13,.43,-.06).sph("#fbf8f2",.17,.13,.43,-.06).sph("#fbf8f2",.18,0,.47,.02).sph("#fbf8f2",.17,0,.44,-.18).tor(a,.273,.022,0,.225,-.043,{rx:1.42}),p==="muffs"&&g.tor("#3a3d4d",.345,.02,0,.02,0,{arc:Math.PI}).sph(a,.1,-.345,-.03,0,{s:[.65,1,1]}).sph(a,.1,.345,-.03,0,{s:[.65,1,1]}),p==="rabbit"){g.tor(a,.335,.018,0,.03,-.02,{arc:Math.PI});for(let v of[-1,1])g.cap("#fbf8f2",.055,.2,v*.13,.49,-.03,{rz:-v*.18}).cap("#ffb3c0",.03,.17,v*.13,.49,.006,{rz:-v*.18})}p==="fish"&&kn(g,.02,.4,-.02,{f:"bean",k:1.35,tilt:.12,ry:0}),_.add(g.mesh());let S=new xi(Ga*1.012,24,18,Math.PI/2-.82,1.64,Math.PI/2-.72,1.5);if(this.fm=new ct(S,G0(e.face,"",e.skin)),this.fm.scale.set(...W0),_.add(this.fm),e.ex==="glass"||e.ex==="sun"){let v=new et;for(let I of[-1,1])v.tor("#3a2a2a",.068,.011,I*.108,.012,.292,{ry:I*.33,seg:26}),e.ex==="sun"&&v.cyl("#23232b",.067,.067,.012,I*.108,.012,.288,{rx:1.57,rz:-I*.33});v.cap("#3a2a2a",.009,.04,0,.02,.31,{rz:1.57}),_.add(v.mesh())}e.ex==="mask"&&_.add(new et().sph("#fbf8f2",.16,0,-.13,.19,{s:[1.1,.72,.75]}).mesh()),e.ex==="scarf"&&c.add(new et().tor(a,.155,.058,0,.52,.01,{rx:1.5}).box(a,.09,.2,.05,.1,.42,.19,{r:.025,rz:.12}).mesh()),_.scale.setScalar(1.05),c.scale.set(1.08,1,1.1),c.add(_),this.hold=new At,this.hold.position.set(0,.29,.35),c.add(this.hold),this.root.add(c),this.mood="x",this.setMood("")}setMood(e){e!==this.mood&&(this.mood=e,this.fm.material=G0(this.look.face,e,this.look.skin))}anim(e,t,i,s){this.t+=e,this.phase+=e*t*13;let r=Math.sin(this.phase),o=Math.cos(this.phase),a=1-Math.pow(5e-4,e);this.mvS=(this.mvS||0)+(t-(this.mvS||0))*a;let l=this.mvS;this.legs[0].rotation.x=r*.85*l,this.legs[1].rotation.x=-r*.85*l,this.body.position.y=Math.abs(o)*.045*l+Math.sin(this.t*2.2)*.006,this.body.rotation.set(.1*l+(s===1||s===3?.12:0),0,r*.05*l),this.head.rotation.set(-.06*l+Math.sin(this.t*2.2+.6)*.015,Math.sin(this.t*.7)*.06*(1-l),-r*.03*l),this.arms.forEach((c,h)=>{let u=c.userData.s,d=(h?r:-r)*.8*l+.05,f=u*.28,m=0;i&&(d=-1.25,f=u*-.12),s===1&&(d=h?-1.1-Math.abs(Math.sin(this.t*14))*.7:-1.15,f=u*-.15),s===2&&(d=-1.15+Math.sin(this.t*11+(h?0:3))*.25,f=u*(-.1+Math.cos(this.t*11)*.2)),s===3&&(d=-1.2+Math.sin(this.t*16)*.25,f=u*-.15),s===4&&(d=-2.8+Math.sin(this.t*12+h)*.2,f=u*.35),c.rotation.x+=(d-c.rotation.x)*a,c.rotation.z+=(f-c.rotation.z)*a}),this.hold.rotation.z=-this.body.rotation.z*.5}};function up(n){let e=n>>>0,t=s=>(e=Math.imul(e,1664525)+1013904223>>>0,Math.floor(e/4294967296*s)),i=s=>s[t(s.length)][0];return{skin:t(4),hair:i(ru),hc:t(6),out:["sweat","padding","stripe","sweat","padding","dobok","overall"][t(7)],oc:t(10),ap:-1,hat:["none","none","none","beanie","cap","muffs","none"][t(7)],tc:t(8),face:["smile","round","smile","sleepy","proud"][t(5)],ex:["none","none","none","glass","scarf","scarf","none"][t(7)]}}function Ki(n){if(n.startsWith("fish:"))return qa({k:"fish",f:n.slice(5)});if(["bag","batter","bean","custard"].includes(n))return qa({k:n,c:n==="bag"?["fish:bean","fish:bean"]:void 0});if(n==="mold"){let e=yo("mold");return e.userData.food.add(su("done","bean")),e}return n==="counter"?yo("counter"):Ei("ic_"+n,()=>{let e=new et;switch(n){case"oden":e.cap("#d9a35e",.014,.5,0,.05,0,{rz:-.5});for(let t=0;t<3;t++)e.box("#f0d9a4",.15,.085,.07,(t-1)*.055+.03,.02+(t-1)*.1+.04,0,{r:.035,rz:-.5});break;case"coin":for(let[t,i,s]of[[0,0,0],[.02,.05,.01],[-.01,.1,0]])e.cyl("#f5b93b",.17,.17,.04,t,i,s,{seg:26}).cyl("#ffd970",.12,.12,.044,t,i,s,{seg:26});break;case"heart":e.sph("#ff5a6e",.12,-.08,.08,0,{s:[1,1,.7]}).sph("#ff5a6e",.12,.08,.08,0,{s:[1,1,.7]}).add(new vi(.185,.26,20),"#ff5a6e",0,-.09,0,{rx:Math.PI,s:[1,1,.55]});break;case"shoe":e.sph("#fbf8f2",.13,.07,0,0,{s:[1.5,.75,.85]}).cap("#ef5a2c",.09,.08,-.07,.09,0).box("#3a3d4d",.42,.05,.21,.04,-.09,0,{r:.025}).box("#ef5a2c",.03,.12,.23,.05,.03,0,{rz:-.5,r:.01});break;case"fire":e.add(new vi(.17,.4,16),"#ff7a2c",0,.08,0).sph("#ff7a2c",.17,0,-.1,0).add(new vi(.1,.26,16),"#ffd34d",0,0,.09).sph("#ffd34d",.1,0,-.12,.09).add(new vi(.08,.22,12),"#ff7a2c",.13,.03,0,{rz:-.35});break;case"pan":e.box("#2b2f38",.5,.08,.4,0,0,0,{r:.03}).box("#454a55",.42,.02,.32,0,.045,0,{r:.01}).cap("#8a4b2a",.03,.2,.36,.02,0,{rz:1.57});break;case"jar":e.cyl("#d8ecf2",.15,.15,.28,0,0,0).cyl("#ef5a2c",.16,.16,.07,0,.17,0);for(let t=0;t<5;t++)e.cyl("#f5b93b",.07,.07,.025,Math.cos(t*2)*.06,-.1+t*.03,.1,{rx:.5+t*.4});break;case"tang":e.cap("#d9a35e",.014,.62,0,0,0,{rz:-.5}),["#e8362a","#7fbf4d","#ff8a2c","#e8362a"].forEach((t,i)=>{let s=(i-1.4)*.13;e.sph(t,.078,s*.48,s*.88,0).sph("#fff",.02,s*.48-.03,s*.88+.035,.06)});break;case"cafe":e.cyl("#fff3df",.17,.125,.34,0,0,0,{seg:26}).cyl("#8f5328",.176,.15,.13,0,-.01,0,{seg:26}).cyl("#5b3524",.18,.18,.04,0,.19,0,{seg:26}).cyl("#5b3524",.15,.16,.04,0,.225,0,{seg:26});break;case"burger":e.cyl("#e0a04a",.2,.18,.07,0,-.1,0,{seg:26}).cyl("#7a4326",.21,.21,.06,0,-.035,0,{seg:26}).box("#ffd257",.36,.02,.36,0,0,0,{r:.008,ry:.4}).cyl("#6fb552",.225,.225,.03,0,.025,0,{seg:14}).cyl("#e8472f",.19,.19,.03,0,.055,0,{seg:26}).sph("#e0a04a",.205,0,.07,0,{s:[1,.68,1],seg:26});for(let t=0;t<9;t++){let i=t*2.4,s=.03+t*.013;e.sph("#fff3df",.014,Math.cos(i)*s,.205-s*s*2.2,Math.sin(i)*s,{seg:6,seg2:5,s:[1,.6,1.5]})}break;case"pizza":e.add(new ms(.42,.42,.045,16,1,!1,-.42,.84),"#ffd257",0,.02,-.2).add(new so(.42,.04,8,16,.84),"#d98b3a",0,.03,-.2,{rx:1.57,rz:0,ry:0,s:1});for(let[t,i]of[[-.05,.05],[.07,.12],[0,-.06]])e.cyl("#d9402a",.045,.045,.03,t,.045,i);break;default:e.box("#888",.2,.2,.2,0,0,0)}return e})}var vn=n=>n-Vt/2,ui=n=>n-ht/2,ou=(n,e,t)=>{let i=(e-n)%(Math.PI*2);return i>Math.PI&&(i-=Math.PI*2),i<-Math.PI&&(i+=Math.PI*2),n+i*t};function fp(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new ps(i);return s.colorSpace=Yt,s.anisotropy=4,s}var HE=()=>fp(64,64,n=>{let e=n.createRadialGradient(32,32,1,32,32,31);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,64,64)}),au=class{constructor(e){let t=(navigator.hardwareConcurrency||8)<=4;this.R=new jh({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.R.setPixelRatio(Math.min(devicePixelRatio||1,t?1.4:1.8)),this.R.shadowMap.enabled=!0,this.R.shadowMap.type=eh;let i=this.S=new fs;i.background=new Ye("#141a38"),i.fog=new ua("#141a38",22,42),this.C=new Jt(30,1,.5,80),this.cp=new P(0,8,12),this.cl=new P,this.view="title",this.R.toneMapping=ch,this.R.toneMappingExposure=1;{let l=new mo(this.R);i.environment=l.fromScene(new eu,.04).texture,i.environmentIntensity=.32}i.add(new oo("#a9c0ee","#6a4f40",.8));let s=new qs("#a9bcf5",.6);s.position.set(-6,9,-3),i.add(s);let r=this.sun=new Pa("#ffcf98",235,28,.74,.85,2);r.position.set(1.8,9.4,2.4),r.target.position.set(0,0,-.5),r.castShadow=!0,r.shadow.mapSize.set(t?1024:2048,t?1024:2048),r.shadow.camera.near=3,r.shadow.camera.far=16,r.shadow.normalBias=.03,r.shadow.bias=-4e-4,r.shadow.radius=5,i.add(r,r.target);{let l=new vs("#ffa850",30,9,1.8);l.position.set(0,2.1,-ht/2-.7),i.add(l)}{let l=new vs("#ffae5c",10,6,1.8);l.position.set(-.5,2,ht/2+1.6),i.add(l)}this.fill=new qs("#ffe6cc",0),this.fill.position.set(1.5,2.2,6),i.add(this.fill),this.env(),this.tiles=new Map,this.people=new Map,this.cust=new Map,this.puffs=[],this.tm=0,this.hl=new ct(new et().box("#ffd43b",1.1,.05,.06,0,0,.53,{r:.02}).box("#ffd43b",1.1,.05,.06,0,0,-.53,{r:.02}).box("#ffd43b",.06,.05,1.1,.53,0,0,{r:.02}).box("#ffd43b",.06,.05,1.1,-.53,0,0,{r:.02}).geo(),$i),this.hl.visible=!1,i.add(this.hl),this.arrow=new ct(new et().add(new vi(.2,.3,4),"#ffd43b",0,0,0,{rx:Math.PI,ry:.785}).box("#ffd43b",.14,.22,.14,0,.24,0,{r:.02}).geo(),$i),this.arrow.visible=!1,i.add(this.arrow);let o=fp(64,64,l=>{let c=l.createRadialGradient(32,32,2,32,32,31);c.addColorStop(0,"rgba(255,255,255,.95)"),c.addColorStop(.5,"rgba(255,255,255,.4)"),c.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=c,l.fillRect(0,0,64,64)});this.pt=o;for(let l=0;l<46;l++){let c=new fa(new Jr({map:o,transparent:!0,depthWrite:!1,opacity:0}));c.visible=!1,i.add(c),this.puffs.push({m:c,t:9,l:1,v:new P})}this.hearts=[];let a=Ki("heart").geometry;for(let l=0;l<14;l++){let c=new ct(a,er);c.visible=!1,i.add(c),this.hearts.push({m:c,t:9,l:1,v:new P})}}env(){let e=this.S,t=new ys,i=t.load("a/stone.jpg"),s=t.load("a/stone_n.jpg");for(let K of[i,s])K.wrapS=K.wrapT=Hi,K.repeat.set(68/4.6,68/4.6),K.anisotropy=8;i.colorSpace=Yt;let r=t.load("a/mat.png");r.wrapS=r.wrapT=Hi;let o=new Fn({map:i,normalMap:s,normalScale:new ce(1.1,1.1),roughness:1});o.onBeforeCompile=K=>{K.uniforms.tS={value:r},K.vertexShader=K.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xz;`),K.fragmentShader=K.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tS;varying vec2 vW;float sn;`).replace("#include <color_fragment>",`#include <color_fragment>
 {vec2 q=max(abs(vW)-vec2(${(Vt/2+.35).toFixed(2)},${(ht/2+.35).toFixed(2)}),0.);float ds=length(q);float n=texture2D(tS,vW*.05).r*.86+texture2D(tS,vW*.16+.3).r*.14;float st=texture2D(normalMap,vNormalMapUv).b;
 float path=smoothstep(1.2,2.6,abs(vW.y+4.9));sn=smoothstep(.0,.075,n-.645+.10*smoothstep(1.5,8.,ds)*path+.11*exp(-ds*2.6)-.12*(1.-path));sn*=.9+.1*st;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.86,.96)*(.84+.3*n),sn);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(texture2D(normalMap,vNormalMapUv).b,.9,sn);").replace("#include <normal_fragment_maps>",je.normal_fragment_maps.replaceAll("mapN.xy *= normalScale;","mapN.z=sqrt(max(.01,1.-dot(mapN.xy,mapN.xy)));mapN.xy*=normalScale*(1.-.85*sn);"))};let a=new ct(new li(68,68),o);a.rotation.x=-Math.PI/2,a.position.y=-.01,a.receiveShadow=!0,e.add(a);let l=new et;for(let K=0;K<18;K++)l.box(["#7d4d2c","#88552f","#744526"][K%3],Vt+.3,.05,ht/17.4-.03,0,.005,-ht/2+.17+K*(ht/17.4),{r:.02});let c=l.mesh();c.castShadow=!1,e.add(c);let h=new et;for(let[K,de,B]of[[-7.6,1.6,1],[7.7,2.1,1.1],[-7.8,-5,1.1],[7.4,-5.2,1],[-5.4,5.6,.9],[4.9,6.2,1.2],[1.2,8.4,1],[-2.6,-8.7,1],[2.4,-9.4,1]])for(let z=0;z<7;z++)h.sph("#eef3ff",(.4+z*37%5*.07)*B,K+Math.cos(z*2.1+K)*.62*B,-.06,de+Math.sin(z*1.7+de)*.46*B,{s:[1.35,.36,1.05],seg:22,seg2:14});let u=h.mesh();u.castShadow=!1,e.add(u);let d=["building_A_withoutBase","building_C_withoutBase","building_E_withoutBase","building_B_withoutBase","building_D_withoutBase","building_F_withoutBase"];d.concat(d).forEach((K,de)=>{let B=vo(K,2.1);B.position.set(-17+de*3.6,0,-11.5-de%2*.7),B.castShadow=!1,e.add(B),(this.front=this.front||[]).push(B)}),d.slice(0,6).forEach((K,de)=>{let B=de<3?-1:1,z=vo(K,2);z.position.set(B*11.5,0,-6+de%3*4.4),z.rotation.y=-B*Math.PI/2,z.castShadow=!1,e.add(z)}),d.concat(d).forEach((K,de)=>{let B=vo(K,2.1);B.position.set(-18+de*3.4,0,13.2+de%2),B.rotation.y=Math.PI,B.castShadow=!1,e.add(B),this.back=this.back||[],this.back.push(B)});let f=(K,de,B,z,he=0)=>{let Me=vo(K,z);return Me.position.set(de+Math.sign(de)*1.3,0,B),Me.rotation.y=he,e.add(Me),Me};f("streetlight",-6.3,-5.4,2.6,1.57),f("streetlight",6.3,-5.4,2.6,-1.57),f("bench",-7.6,-3.2,1.9,1.2),f("trash_A",6.3,-3.9,1.8),f("box_A",6,3.3,1.8,.4),f("box_B",6.9,2.7,1.8,-.3),f("firehydrant",-6.5,-2.2,2),f("car_hatchback",-8.6,-7.7,2.2,1.57),f("car_taxi",5.7,-8,2.2,-1.57),f("crate_onions",-5.9,1.3,.42,.2),f("crate",-5.95,2.4,.42,-.1),f("crate_potatoes",-5.95,2.35,.42).position.y=.34,f("pot_large",5.9,1,.5,.7);for(let[K,de]of[[-6.2,.1],[6.1,-.2],[-2.4,5],[-1.2,5.4]]){let B=Ei("pstool",()=>{let z=new et;z.box("#e23d2e",.5,.06,.5,0,.42,0,{r:.03}).box("#c22d20",.44,.05,.44,0,.36,0,{r:.02});for(let he of[-1,1])for(let Me of[-1,1])z.box("#e23d2e",.09,.4,.09,he*.19,.2,Me*.19,{r:.02,rx:Me*-.1,rz:he*.1});return z});B.position.set(K+Math.sign(K)*1.3,0,de),B.rotation.y=K,e.add(B)}let m=new et().cyl("#8f98a8",.24,.24,.6,0,.34,0).sph("#8f98a8",.24,0,.62,0,{s:[1,.5,1]}).cyl("#e8472f",.08,.08,.12,0,.8,0).mesh();m.position.set(6.7,0,2),e.add(m);let _=this.stall=new At;e.add(_);let g=new et,p=Vt/2+.3,x=-ht/2-.18,b=ht/2+.2;for(let K of[-p,p]){g.cyl("#6e4426",.06,.075,2.6,K,1.3,x,{seg:10}),g.cyl("#6e4426",.06,.07,1.5,K,.75,b,{seg:10}),g.cyl("#6e4426",.045,.045,ht+.5,K,1.42,0,{rx:Math.PI/2,seg:10});for(let de of[x,b])g.tor("#d9a35e",.075,.018,K,1.42,de,{rx:1.57})}g.cyl("#6e4426",.045,.045,2*p+.2,0,2.55,x,{rz:Math.PI/2,seg:10}),_.add(g.mesh());let y=(K,de)=>{let B=new li(ht+.36,1.4,72,10),z=B.attributes.position;for(let he=0;he<z.count;he++){let Me=z.getX(he),we=(.7-z.getY(he))/1.4,nt=Math.sin(Me*1.05+.4)**2*.12;z.setXYZ(he,Me,z.getY(he)-nt*(1-we)*.6,(1-we)*.5*(de?-1:1)+Math.sin(Me*9)*.035*(.3+we)+Math.sin(Me*3.3+1)*.05*we+we*we*.16*(de?-1:1))}return B.computeVertexNormals(),B},R=new et;for(let K of[-p,p]){let de=K<0?-1:1;R.add(y(de,0),"#ef5a2c",K+de*.02,.72,0,{ry:de*Math.PI/2}),R.add(y(de,1),"#e8472f",K-de*0,.72,0,{ry:-de*Math.PI/2});for(let[B,z]of[[-2.3,1.1],[-.4,.6],[1.5,1.3]])R.sph("#eef3ff",.1,K+de*.5,1.42,B,{s:[1.1,.55,z*5],seg:14,seg2:10})}_.add(R.mesh());let T=fp(1536,192,(K,de,B)=>{K.fillStyle="#e9502a",K.fillRect(0,0,de,B);for(let z=0;z<24;z+=2)K.fillStyle="#fff3df",K.fillRect(z*64,B-46,64,46);K.fillStyle="#fff3df",K.font="104px Jua",K.textAlign="center",K.textBaseline="middle",[["\uC5B4\uBB35",250],["\uBD95\uC5B4\uBE75",768],["\uAD6D\uBB3C \uACF5\uC9DC",1286]].forEach(([z,he])=>K.fillText(z,he,78))});this.bt=T;let E=new ct(new li(2*p+.1,1.15),new qn({map:T,side:si}));E.rotation.y=Math.PI,E.position.set(0,2.2,x-.08);let C=this.roof=new At,S=new et;for(let K=0;K<14;K++){let de=(2*p+.5)/14,B=-p-.25+de*(K+.5),z=K%2?"#fff3df":"#ef5a2c";S.box(z,de+.005,.07,3.65,B,3.2,-1.68,{rx:-.3,r:.02}),S.box(z,de+.005,.07,3.65,B,3.2,1.72,{rx:.3,r:.02})}{let K=S.mesh();K.scale.z=ht/6,C.add(K,E)}let v=new et;for(let K of[-p,p])v.cyl("#6e4426",.06,.06,2.7,K,1.3,b);C.add(v.mesh()),_.add(C);let I=new et,L=new et;for(let K=0;K<=12;K++){let de=K/12,B=-p+de*2*p,z=2.42-Math.sin(de*Math.PI*3)**2*.16;I.cyl("#2b2540",.015,.02,.09,B,z-.02,x),L.sph("#ffe08a",.072,B,z-.12,x,{seg:12})}this.bulbs=L.mesh($i),_.add(I.mesh(),this.bulbs);{let K=[];for(let z=0;z<=12;z++){let he=z/12;K.push(-p+he*2*p,2.42-Math.sin(he*Math.PI*3)**2*.16-.12,x)}for(let z of[-p,p])for(let he=0;he<7;he++){let Me=1.36-Math.sin(he/6*Math.PI)**2*.12,we=x+.3+he*(ht-.2)/6;K.push(z+Math.sign(z)*.38,Me,we)}let de=new et;for(let z=39;z<K.length;z+=3)de.sph("#ffe08a",.05,K[z],K[z+1],K[z+2],{seg:10});_.add(de.mesh($i));let B=new Bt;B.setAttribute("position",new xt(K,3)),this.halo=new eo(B,new Hs({map:HE(),color:"#ff9c3a",size:1.5,transparent:!0,opacity:.6,blending:La,depthWrite:!1})),_.add(this.halo)}this.deco=[];let k=new At,W=new et,X=new et;for(let K of[-p,p])for(let de=0;de<9;de++){let B=de/8;X.sph(["#ff7b6b","#ffd34d","#7be08c","#76b8ff"][de%4],.06,K,1.12-Math.sin(B*Math.PI*2)**2*.08,x+.2+B*(ht-.1),{seg:10})}k.add(X.mesh($i));let q=new At;for(let K of[-p-.02,p+.02]){let de=new et().sph("#e8362a",.24,0,0,0,{s:[1,1.12,1]}).cyl("#3a2a2a",.1,.1,.06,0,.27,0).cyl("#3a2a2a",.1,.1,.06,0,-.27,0).cyl("#f5b93b",.02,.02,.16,0,-.36,0).mesh(iu(new Fn({vertexColors:!0,emissive:"#c23a14",emissiveIntensity:1.3})));de.position.set(K,2.05,x-.28),q.add(de)}let ne=new At,G=new et;G.box("#4a2b1a",2.2,.95,.12,0,0,0,{r:.08}).box("#6b3d22",2.05,.8,.14,0,0,0,{r:.05}),kn(G,-.05,0,-.1,{f:"bean",k:3.1,tilt:Math.PI/2}),kn(G,.05,0,.1,{f:"bean",k:3.1,tilt:Math.PI/2});let fe=G.mesh();fe.position.set(-p-1.6,2.35,x-.3);let ve=new et().cyl("#d5d9e2",.06,.06,2.1,0,0,0).mesh();ve.position.set(-p-1.6,.95,x-.3),ne.add(fe,ve);for(let K of[k,q,ne])K.visible=!1,e.add(K),this.deco.push(K);let Ee=240,Ge=new Float32Array(Ee*3);for(let K=0;K<Ee;K++)Ge[K*3]=(Math.random()-.5)*26,Ge[K*3+1]=Math.random()*9,Ge[K*3+2]=(Math.random()-.5)*24;let rt=new Bt;rt.setAttribute("position",new Dt(Ge,3)),this.snow=new eo(rt,new Hs({color:"#fff",size:.075,transparent:!0,opacity:.8,depthWrite:!1})),e.add(this.snow)}redrawSign(){let e=this.bt.image,t=e.getContext("2d");t.fillStyle="#e9502a",t.fillRect(0,0,1536,146),t.fillStyle="#fff3df",t.font="104px Jua",t.textAlign="center",t.textBaseline="middle",[["\uC5B4\uBB35",250],["\uBD95\uC5B4\uBE75",768],["\uAD6D\uBB3C \uACF5\uC9DC",1286]].forEach(([i,s])=>t.fillText(i,s,78)),this.bt.needsUpdate=!0}resize(){let e=innerWidth,t=innerHeight;this.w=e,this.h=t,this.R.setSize(e,t,!1),this.C.aspect=e/t,this.C.updateProjectionMatrix(),this.fit()}fit(){let e=this.w<this.h*.8,t=(e?3.75:Vt/2)+.38,i=-ht/2-.6,s=ht/2+.2,r=this.C,o=this.w>this.h*1.15,a=o?.78:.74,l=new P(0,Math.sin(a),Math.cos(a)),c=[[-t,0,i],[t,0,i],[-t,0,s],[t,0,s],[-t+.4,1.5,i-.1],[t-.4,1.5,i-.1]].map(y=>new P(...y)),h=o?74:Math.max(96,this.h*.13),u=o?6:Math.min(250,this.h*.29),f=this.w-6*2,m=this.h-h-u,_=5,g=60,p;r.clearViewOffset();for(let y=0;y<26;y++){let R=(_+g)/2;r.position.copy(l).multiplyScalar(R),r.lookAt(0,0,0),r.updateMatrixWorld(),r.updateProjectionMatrix();let T=9,E=-9,C=9,S=-9;for(let L of c){let k=L.clone().project(r);T=Math.min(T,k.x),E=Math.max(E,k.x),C=Math.min(C,k.y),S=Math.max(S,k.y)}let v=(E-T)/2*this.w,I=(S-C)/2*this.h;p=[C,S],v>f||I>m?_=R:g=R}this.kd=g,this.panMax=Math.max(0,Vt/2-t+.75),this.ps=o?1.2:1.32,this.kdir=l;let x=(1-(p[0]+p[1])/2)/2*this.h,b=h+m/2;this.koff=x-b,this.view==="play"&&(this.S.fog.near=this.kd+7,this.S.fog.far=this.kd+24)}target(){let e=this.view,t=this.w<this.h;if(e==="play"){let s=Math.max(-this.panMax,Math.min(this.panMax,(this.fx||0)*.85));return[this.kdir.clone().multiplyScalar(this.kd).setX(s),new P(s,0,0),this.koff]}if(e==="dress")return t?[new P(0,1.25,5.4),new P(0,.62,0).add(new P(0,0,0)),this.h*.19]:[new P(0,1.25,4.2),new P(0,.6,0),0,this.w*.27];let i=Math.sin(this.tm*.12)*.6;return t?[new P(3.4+i,2.7,-19),new P(0,1.5,-1.5),this.h*.02]:[new P(3+i,2.3,-13.5),new P(0,1.5,-2),this.h*.1,this.w*.12]}setView(e,t){this.view=e,this.fill.intensity=e==="dress"?1.5:.25,this.fill.visible=e==="dress",this.roof.visible=e==="title",this.back.forEach(i=>i.visible=e!=="play"),this.front.forEach(i=>i.visible=e!=="title"),this.S.fog.near=e==="play"?this.kd+7:24,this.S.fog.far=e==="play"?this.kd+24:46,this.stall.visible=e!=="dress",t&&(this.snap=1),this.snap=1}perf(e){if(document.hidden||e>.6||(this.pA=(this.pA||0)+e,this.pN=(this.pN||0)+1,this.pA<1.6||this.pN<8))return;let t=this.pA/this.pN;if(this.pA=this.pN=0,t<.027)return;let i=this.R.getPixelRatio(),s=this.w*this.h*i*i,r=(devicePixelRatio||1)>=1.5?1.25:.6,o=this.sun.shadow;this.lv=(this.lv||0)+1,this.lv===1?(o.mapSize.set(1024,1024),o.map&&(o.map.dispose(),o.map=null),this.S.traverse(a=>{a.isPointLight&&a.position.z>0&&(a.visible=!1)}),s>15e5&&this.R.setPixelRatio(Math.max(r,Math.sqrt(15e5/(this.w*this.h))))):i>r+.02?this.R.setPixelRatio(Math.max(r,i*(t>.05?.7:.85))):this.lv<12&&!this.lite&&(this.lite=1,this.sun.castShadow=!1,this.S.traverse(a=>{a.isPointLight&&(a.visible=!1)})),this.R.setSize(this.w,this.h,!1)}tileMesh(e,t){let i=this.tiles.get(e);if(i&&i.t===t.t)return i;i&&this.S.remove(i.g);let s=yo(t.t),[r,o]=e.split(",").map(Number);return s.position.set(vn(r+.5),0,ui(o+.5)),this.S.add(s),i={t:t.t,g:s,it:new At,pop:0},i.it.position.y=op,s.add(i.it),this.tiles.set(e,i),i}shade(e){let t=Object.keys(e.tiles).sort().join();if(t===this.shK)return;this.shK=t;let i=32,s=(Vt+2)*i,r=(ht+2)*i;if(!this.shC){this.shC=document.createElement("canvas"),this.shC.width=s,this.shC.height=r,this.shT=new ps(this.shC);let a=new ct(new li(Vt+2,ht+2),new qn({map:this.shT,transparent:!0,depthWrite:!1,color:"#120608"}));a.rotation.x=-Math.PI/2,a.position.y=.036,this.S.add(a),this.shM=a}let o=this.shC.getContext("2d");o.clearRect(0,0,s,r),o.shadowColor="rgba(0,0,0,.95)",o.shadowBlur=i*.55,o.shadowOffsetX=5e3,o.fillStyle="#000";for(let a in e.tiles){let[l,c]=a.split(",").map(Number);o.fillRect((l+1)*i-5e3,(c+1)*i,i,i)}this.shT.needsUpdate=!0}setItem(e,t){let i=t?JSON.stringify([t.k,t.c,t.f]):"";return e.userData.k===i?!1:(e.userData.k=i,e.clear(),t&&e.add(qa(t)),!0)}puff(e,t,i,s={}){let r=this.puffs.find(o=>o.t>=o.l);r&&(r.t=0,r.l=s.l||1.3,r.sz=s.sz||.35,r.op=s.op||.4,r.m.material.color.set(s.c||"#ffffff"),r.m.position.set(e+(Math.random()-.5)*.25,t,i+(Math.random()-.5)*.2),r.v.set((Math.random()-.5)*.25,s.v||.55,0),r.m.visible=!0)}foot(e){let t=new ct(this.ftG||(this.ftG=new li(.95,.72)),this.ftM||(this.ftM=new qn({map:this.pt,color:"#0a0408",transparent:!0,opacity:.55,depthWrite:!1})));t.rotation.x=-Math.PI/2,t.position.y=.012,e.add(t),e.userData.ft=t}heart(e,t){for(let i=0;i<4;i++){let s=this.hearts.find(r=>r.t>=r.l);if(!s)return;s.t=-i*.09,s.l=1.2,s.m.position.set(e+(Math.random()-.5)*.6,1.1,t),s.v.set((Math.random()-.5)*.5,.9,0)}}sync(e,t,i,s,r,o){this.tm+=s;let a=[3,5,7];this.deco.forEach((x,b)=>x.visible=this.view!=="dress"&&!!e&&e.day>=a[b]);let l=this.view!=="dress";if(e&&this.shade(e),this.shM&&(this.shM.visible=l),e){for(let[x,b]of this.tiles)e.tiles[x]||(this.S.remove(b.g),this.tiles.delete(x));for(let x in e.tiles){let b=e.tiles[x],y=this.tileMesh(x,b);if(y.g.visible=l,this.setItem(y.it,b.i),b.t==="mold"){let T=y.g.userData,E=b.st==="a"||b.st==="b",C=b.st+(b.f||"")+(b.st==="done"?b.n:"");if(T.key!==C){T.key=C,T.food.clear();let S=su(b.st==="flip"?"a":b.st==="b"?"flip2":b.st,b.f);S&&T.food.add(S)}T.lid.rotation.x+=((E||b.st==="flip"?0:-1.75)-T.lid.rotation.x)*(1-Math.pow(2e-4,s));{let S=Math.min(1,Math.max(0,-T.lid.rotation.x/1.75));T.lid.scale.z=1-S*.62,T.lid.scale.y=1-S*.3}if(T.fire.visible=E||b.st==="flip"||b.st==="done",T.fire.scale.y=1+Math.sin(this.tm*23)*.08,T.st!==b.st&&(b.st==="b"&&T.st==="flip"&&(T.fl=1),T.st=b.st),T.fl>0){T.fl=Math.max(0,T.fl-s*2.6);let S=T.fl;y.g.children.forEach(v=>{v===T.lid||v===T.cav||T.food}),T.lid.position.y=.53+Math.sin(S*Math.PI)*.35,T.lid.rotation.z=Math.sin(S*Math.PI)*.35}else T.lid.position.y=.53,T.lid.rotation.z=0;if(e.phase==="open"){let S=(b.st==="flip"||b.st==="done")&&b.p>.55;Math.random()<s*(S?9:E?2.6:b.st==="done"?2:b.st==="burnt"?7:0)&&this.puff(y.g.position.x,.7,y.g.position.z,S||b.st==="burnt"?{c:"#4a4350",op:.55,sz:.42}:{op:.3})}}b.t==="oden"&&(y.g.userData.sk.forEach((T,E)=>T.visible=E<b.n),Math.random()<s*2.4&&this.puff(y.g.position.x,.85,y.g.position.z,{op:.28})),y.pop=Math.max(0,y.pop-s*4);let R=1+Math.sin(y.pop*Math.PI)*.09;y.g.scale.set(R,2-R,R)}}if(i&&(this.fx=vn(i.x)),e&&l){for(let x in e.players){let b=e.players[x],y=this.people.get(x);y||(y={ch:new Ti(b.look),x:b.x,y:b.y,r:0,h:new At,lift:null},y.ch.hold.add(y.h),this.people.set(x,y),this.S.add(y.ch.root));let R=JSON.stringify(b.look);y.lk!==R&&(y.ch.set(b.look),y.ch.hold.add(y.h),y.lk=R);let T=x===t&&i?i:b,E=x===t?1:1-Math.pow(2e-5,s),C=y.x,S=y.y;Math.hypot(T.x-y.x,T.y-y.y)>2.5&&(y.x=T.x,y.y=T.y),y.x+=(T.x-y.x)*E,y.y+=(T.y-y.y)*E,y.r=ou(y.r,Math.atan2(T.dx,T.dy),1-Math.pow(1e-5,s)),y.ch.root.children.includes(y.ch.root.userData.ft)||this.foot(y.ch.root),y.ch.root.scale.setScalar(this.view==="play"?this.ps:1),y.ch.root.visible=!0,y.ch.root.position.set(vn(y.x),.03,ui(y.y)),y.ch.root.rotation.y=y.r;let v=x===t?T.mv:Math.min(1,Math.hypot(y.x-C,y.y-S)/Math.max(s,.001)/2.6);this.setItem(y.h,b.hold),!!b.lift!=!!y.lift&&(y.lift&&(y.ch.root.remove(y.lift),y.lift=null),b.lift&&(y.lift=yo(b.lift.t),y.lift.scale.setScalar(.72),y.lift.position.set(0,1.12,.12),y.ch.root.add(y.lift)));let I=e.phase==="result"&&e.ok;y.ch.setMood(I||e.loveT>0?"happy":e.phase==="result"&&!e.ok?"sad":""),y.ch.anim(s,v,!!b.hold,b.lift||I?4:b.busy||0)}for(let[x,b]of this.people)e.players[x]||(this.S.remove(b.ch.root),this.people.delete(x));for(let x of e.cust){let b=this.cust.get(x.id),y=vn(ss[x.slot]+.5);b||(b={ch:new Ti(up(x.v)),h:new At,side:x.v%2?1:-1},b.ch.hold.add(b.h),this.cust.set(x.id,b),this.S.add(b.ch.root)),b.seen=this.tm;let R=b.ch.root,T=-ht/2-.62,E=0;if(x.st==="come"){let C=Math.min(1,x.t/1.1),S=1-(1-C)*(1-C);R.position.set(y+b.side*(1-S)*2.2,0,T-(1-S)*3.4),R.rotation.y=ou(b.r??0,C<.85?Math.atan2(-b.side*2.2,3.4):0,1),E=C<.9?1:0}else if(x.st==="wait"){R.position.set(y,0,T),R.rotation.y=ou(R.rotation.y,0,.2);let C=x.p/x.pm;b.ch.setMood(C<.3?"angry":C<.6?"":"happy"),C<.25&&(R.position.x=y+Math.sin(this.tm*26)*.012)}else{let C=x.t;x.st==="happy"?(this.setItem(b.h,{k:"bag",c:x.o}),b.ch.setMood("happy")):b.ch.setMood("angry");let S=x.st==="happy"?.55:.2;if(C>S){let v=(C-S)*2.4;R.position.set(y-b.side*v*.9,0,T-v*1.3),R.rotation.y=ou(R.rotation.y,Math.atan2(-b.side*.9,-1.3),.2),E=1}else x.st==="happy"&&(R.position.y=Math.abs(Math.sin(C*14))*.12)}R.userData.ft||this.foot(R),R.scale.setScalar(this.view==="play"?this.ps:1),R.visible=!0,b.ch.anim(s,E,x.st==="happy",0)}for(let[x,b]of this.cust)b.seen!==this.tm&&(this.S.remove(b.ch.root),this.cust.delete(x))}else{for(let x of this.people.values())x.ch.root.visible=!1;for(let x of this.cust.values())x.ch.root.visible=!1}let c=(x,b,y)=>{let[R,T]=b.split(",").map(Number);x.position.set(vn(R+.5),y,ui(T+.5))};if(this.hl.visible=!!r&&l,r){c(this.hl,r,e.tiles[r]?.51:.08);let x=1+Math.sin(this.tm*7)*.018;this.hl.scale.set(x,1,x)}this.arrow.visible=!!o&&l&&o!==r,o&&(c(this.arrow,o,e.tiles[o]?.t==="serve"?.85:1.35+Math.sin(this.tm*6)*.1),this.arrow.rotation.y=this.tm*2);for(let x of this.puffs)if(x.t<x.l){x.t+=s;let b=x.t/x.l;x.m.position.addScaledVector(x.v,s),x.m.scale.setScalar(x.sz*(.5+b*1.1)),x.m.material.opacity=x.op*Math.sin(Math.min(1,b)*Math.PI),b>=1&&(x.m.visible=!1)}for(let x of this.hearts)if(x.t<x.l){x.t+=s;let b=Math.max(0,x.t/x.l);x.m.visible=x.t>0&&b<1,x.m.position.addScaledVector(x.v,x.t>0?s:0),x.m.scale.setScalar(Math.sin(Math.min(1,b*1.05)*Math.PI)*.8),x.m.rotation.y=Math.sin(b*9)*.4}let h=this.snow.geometry.attributes.position,u=h.array;for(let x=0;x<u.length;x+=3)u[x+1]-=s*.75,u[x]+=Math.sin(this.tm+x)*s*.18,u[x+1]<0&&(u[x+1]=9);h.needsUpdate=!0,this.mk&&(this.mkT-=s,this.mk.visible=this.mkT>0,this.mk.scale.setScalar(1.5-this.mkT),this.mk.material.opacity=Math.max(0,this.mkT*2)),this.fl=this.fl||[];let d=e&&l&&e.floor||[];for(;this.fl.length<d.length;){let x=new At;this.S.add(x),this.fl.push(x)}this.fl.forEach((x,b)=>{let y=d[b];x.visible=!!y,y&&(this.setItem(x,y.i),x.position.set(vn(y.x),.04,ui(y.y)))});let[f,m,_=0,g=0]=this.target(),p=this.snap?1:1-Math.pow(this.view==="play"?.03:.01,s);this.snap=0,this.cp.lerp(f,p),this.cl.lerp(m,p),this.C.position.copy(this.cp),this.C.lookAt(this.cl),this.C.setViewOffset(this.w,this.h,g,_,this.w,this.h),this.R.render(this.S,this.C)}pick(e,t,i){let s=new Na;s.setFromCamera(new ce(e/this.w*2-1,1-t/this.h*2),this.C);let r=a=>{let l=new P;return s.ray.intersectPlane(new Gn(new P(0,1,0),-a),l),[l.x+Vt/2,l.z+ht/2]},o=r(.5);return i.tiles[Math.floor(o[0])+","+Math.floor(o[1])]?o:r(0)}mark(e,t){this.mk||(this.mk=new ct(new Aa(.26,.36,28),new qn({color:"#ffe9a8",transparent:!0,depthTest:!1})),this.mk.rotation.x=-Math.PI/2,this.S.add(this.mk)),this.mk.position.set(vn(e+.5),.55,ui(t+.5)),this.mkT=.45}screen(e,t,i){let s=new P(e,t,i).project(this.C);return[(s.x+1)/2*this.w,(1-s.y)/2*this.h]}tileXY(e,t){let[i,s]=e.split(",").map(Number);return this.screen(vn(i+.5),t,ui(s+.5))}icon(e,t=112,i={}){if(!this.iS){this.iS=new fs,this.iS.add(new oo("#fff6e8","#9b86a8",2.6));let _=new qs("#fff",2.2);_.position.set(2,4,3),this.iS.add(_),this.iC=new Jt(24,1,.1,30)}let s=new Wn(t*2,t*2,{samples:4,colorSpace:Yt});this.iS.add(e);let r=new Xn().setFromObject(e),o=r.getCenter(new P),a=r.getSize(new P).length()/2;if(i.at)this.iC.position.set(...i.from),this.iC.lookAt(...i.at);else{let _=new P(...i.dir||[.35,.95,1]).normalize().multiplyScalar(a/Math.sin(.21)*.86);this.iC.position.copy(o).add(_),this.iC.lookAt(o)}let l=this.R,c=l.getClearAlpha(),h=l.shadowMap.enabled;l.setClearColor(0,0),l.setRenderTarget(s),l.clear(),l.render(this.iS,this.iC);let u=t*2,d=new Uint8Array(u*u*4);l.readRenderTargetPixels(s,0,0,u,u,d),l.setRenderTarget(null),this.iS.remove(e),s.dispose();let f=document.createElement("canvas");f.width=f.height=u;let m=new ImageData(u,u);for(let _=0;_<u;_++)m.data.set(d.subarray((u-1-_)*u*4,(u-_)*u*4),_*u*4);for(let _=0;_<m.data.length;_+=4){let g=m.data[_+3]/255;for(let p=0;p<3;p++)m.data[_+p]=g?Math.min(255,Math.round(m.data[_+p]/g)):0}return f.getContext("2d").putImageData(m,0,0),f.toDataURL()}};var q0=()=>{};var mp={NODE_CLIENT:!1,NODE_ADMIN:!1,SDK_VERSION:"${JSCORE_VERSION}"};var ae=function(n,e){if(!n)throw nr(e)},nr=function(n){return new Error("Firebase Database ("+mp.SDK_VERSION+") INTERNAL ASSERT FAILED: "+n)};var K0=function(n){let e=[],t=0;for(let i=0;i<n.length;i++){let s=n.charCodeAt(i);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&i+1<n.length&&(n.charCodeAt(i+1)&64512)===56320?(s=65536+((s&1023)<<10)+(n.charCodeAt(++i)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},GE=function(n){let e=[],t=0,i=0;for(;t<n.length;){let s=n[t++];if(s<128)e[i++]=String.fromCharCode(s);else if(s>191&&s<224){let r=n[t++];e[i++]=String.fromCharCode((s&31)<<6|r&63)}else if(s>239&&s<365){let r=n[t++],o=n[t++],a=n[t++],l=((s&7)<<18|(r&63)<<12|(o&63)<<6|a&63)-65536;e[i++]=String.fromCharCode(55296+(l>>10)),e[i++]=String.fromCharCode(56320+(l&1023))}else{let r=n[t++],o=n[t++];e[i++]=String.fromCharCode((s&15)<<12|(r&63)<<6|o&63)}}return e.join("")},hu={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,i=[];for(let s=0;s<n.length;s+=3){let r=n[s],o=s+1<n.length,a=o?n[s+1]:0,l=s+2<n.length,c=l?n[s+2]:0,h=r>>2,u=(r&3)<<4|a>>4,d=(a&15)<<2|c>>6,f=c&63;l||(f=64,o||(d=64)),i.push(t[h],t[u],t[d],t[f])}return i.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(K0(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):GE(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,i=[];for(let s=0;s<n.length;){let r=t[n.charAt(s++)],a=s<n.length?t[n.charAt(s)]:0;++s;let c=s<n.length?t[n.charAt(s)]:64;++s;let u=s<n.length?t[n.charAt(s)]:64;if(++s,r==null||a==null||c==null||u==null)throw new gp;let d=r<<2|a>>4;if(i.push(d),c!==64){let f=a<<4&240|c>>2;if(i.push(f),u!==64){let m=c<<6&192|u;i.push(m)}}}return i},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},gp=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},_p=function(n){let e=K0(n);return hu.encodeByteArray(e,!0)},Za=function(n){return _p(n).replace(/\./g,"")},lu=function(n){try{return hu.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function Z0(n){return J0(void 0,n)}function J0(n,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:let t=e;return new Date(t.getTime());case Object:n===void 0&&(n={});break;case Array:n=[];break;default:return e}for(let t in e)!e.hasOwnProperty(t)||!WE(t)||(n[t]=J0(n[t],e[t]));return n}function WE(n){return n!=="__proto__"}function XE(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var qE=()=>XE().__FIREBASE_DEFAULTS__,YE=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},$E=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,KE=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,Y0=new Set;function pp(n){Y0.has(n)||(Y0.add(n),console.warn(`[@firebase/util] ${n}`))}function ZE(n){if(typeof n!="string")return!1;let e=KE.exec(n);if(!e)return!1;let t=Number(e[1]);return t>=1&&t<=65535}function JE(n){if(!n||typeof n!="object"||Array.isArray(n))return;let e=n;if("forceEnvironment"in e&&(pp("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){let t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!$E.test(t))pp(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(let i of Object.keys(e.emulatorHosts)){let s=e.emulatorHosts[i];ZE(s)||(pp(`Ignoring \`emulatorHosts.${i}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(s)}' is not a loopback host, so '${i}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[i])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}var jE=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&lu(n[1]);return e?JE(JSON.parse(e)):void 0},j0=()=>{try{return q0()||qE()||YE()||jE()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},QE=n=>j0()?.emulatorHosts?.[n],Q0=n=>{let e=QE(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let i=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),i]:[e.substring(0,t),i]},yp=()=>j0()?.config;var Tn=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,i)=>{t?this.reject(t):this.resolve(i),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,i))}}};function ey(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},i=e||"demo-project",s=n.iat||0,r=n.sub||n.user_id;if(!r)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let o={iss:`https://securetoken.google.com/${i}`,aud:i,iat:s,exp:s+3600,auth_time:s,sub:r,user_id:r,firebase:{sign_in_provider:"custom",identities:{}},...n};return[Za(JSON.stringify(t)),Za(JSON.stringify(o)),""].join(".")}function eT(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function vp(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(eT())}function ty(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Ai(){return mp.NODE_CLIENT===!0||mp.NODE_ADMIN===!0}function ny(){try{return typeof indexedDB=="object"}catch{return!1}}function iy(){return new Promise((n,e)=>{try{let t=!0,i="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(i);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(i),n(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{e(s.error?.message||"")}}catch(t){e(t)}})}var tT="FirebaseError",tr=class n extends Error{constructor(e,t,i){super(t),this.code=e,this.customData=i,this.name=tT,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Ja.prototype.create)}},Ja=class{constructor(e,t,i){this.service=e,this.serviceName=t,this.errors=i}create(e,...t){let i=t[0]||{},s=`${this.service}/${e}`,r=this.errors[e],o=r?nT(r,i):"Error",a=`${this.serviceName}: ${o} (${s}).`;return new tr(s,a,i)}};function nT(n,e){try{let t=0,i="";for(;t<n.length;){let s=n.indexOf("{$",t);if(s===-1){i+=n.substring(t);break}let r=n.indexOf("}",s+2);if(r===-1){i+=n.substring(t);break}let o=n.substring(s+2,r),a=e[o];i+=n.substring(t,s)+(a!=null?String(a):`<${o}?>`),t=r+1}return i}catch{return n}}function bo(n){return JSON.parse(n)}function $t(n){return JSON.stringify(n)}var sy=function(n){let e={},t={},i={},s="";try{let r=n.split(".");e=bo(lu(r[0])||""),t=bo(lu(r[1])||""),s=r[2],i=t.d||{},delete t.d}catch{}return{header:e,claims:t,data:i,signature:s}};var ry=function(n){let e=sy(n),t=e.claims;return!!t&&typeof t=="object"&&t.hasOwnProperty("iat")},oy=function(n){let e=sy(n).claims;return typeof e=="object"&&e.admin===!0};function Kn(n,e){return Object.prototype.hasOwnProperty.call(n,e)}function Ss(n,e){if(Object.prototype.hasOwnProperty.call(n,e))return n[e]}function uu(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function ja(n,e,t){let i={};for(let s in n)Object.prototype.hasOwnProperty.call(n,s)&&(i[s]=e.call(t,n[s],s,n));return i}function So(n,e){if(n===e)return!0;let t=Object.keys(n),i=Object.keys(e);for(let s of t){if(!i.includes(s))return!1;let r=n[s],o=e[s];if($0(r)&&$0(o)){if(!So(r,o))return!1}else if(r!==o)return!1}for(let s of i)if(!t.includes(s))return!1;return!0}function $0(n){return n!==null&&typeof n=="object"}function ay(n){let e=[];for(let[t,i]of Object.entries(n))Array.isArray(i)?i.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(i));return e.length?"&"+e.join("&"):""}var cu=class{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=512/8,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,t){t||(t=0);let i=this.W_;if(typeof e=="string")for(let u=0;u<16;u++)i[u]=e.charCodeAt(t)<<24|e.charCodeAt(t+1)<<16|e.charCodeAt(t+2)<<8|e.charCodeAt(t+3),t+=4;else for(let u=0;u<16;u++)i[u]=e[t]<<24|e[t+1]<<16|e[t+2]<<8|e[t+3],t+=4;for(let u=16;u<80;u++){let d=i[u-3]^i[u-8]^i[u-14]^i[u-16];i[u]=(d<<1|d>>>31)&4294967295}let s=this.chain_[0],r=this.chain_[1],o=this.chain_[2],a=this.chain_[3],l=this.chain_[4],c,h;for(let u=0;u<80;u++){u<40?u<20?(c=a^r&(o^a),h=1518500249):(c=r^o^a,h=1859775393):u<60?(c=r&o|a&(r|o),h=2400959708):(c=r^o^a,h=3395469782);let d=(s<<5|s>>>27)+c+l+h+i[u]&4294967295;l=a,a=o,o=(r<<30|r>>>2)&4294967295,r=s,s=d}this.chain_[0]=this.chain_[0]+s&4294967295,this.chain_[1]=this.chain_[1]+r&4294967295,this.chain_[2]=this.chain_[2]+o&4294967295,this.chain_[3]=this.chain_[3]+a&4294967295,this.chain_[4]=this.chain_[4]+l&4294967295}update(e,t){if(e==null)return;t===void 0&&(t=e.length);let i=t-this.blockSize,s=0,r=this.buf_,o=this.inbuf_;for(;s<t;){if(o===0)for(;s<=i;)this.compress_(e,s),s+=this.blockSize;if(typeof e=="string"){for(;s<t;)if(r[o]=e.charCodeAt(s),++o,++s,o===this.blockSize){this.compress_(r),o=0;break}}else for(;s<t;)if(r[o]=e[s],++o,++s,o===this.blockSize){this.compress_(r),o=0;break}}this.inbuf_=o,this.total_+=t}digest(){let e=[],t=this.total_*8;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let s=this.blockSize-1;s>=56;s--)this.buf_[s]=t&255,t/=256;this.compress_(this.buf_);let i=0;for(let s=0;s<5;s++)for(let r=24;r>=0;r-=8)e[i]=this.chain_[s]>>r&255,++i;return e}};function ir(n,e){return`${n} failed: ${e} argument `}var ly=function(n){let e=[],t=0;for(let i=0;i<n.length;i++){let s=n.charCodeAt(i);if(s>=55296&&s<=56319){let r=s-55296;i++,ae(i<n.length,"Surrogate pair missing trail surrogate.");let o=n.charCodeAt(i)-56320;s=65536+(r<<10)+o}s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):s<65536?(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},Qa=function(n){let e=0;for(let t=0;t<n.length;t++){let i=n.charCodeAt(t);i<128?e++:i<2048?e+=2:i>=55296&&i<=56319?(e+=4,t++):e+=3}return e};var g3=14400*1e3;function Ci(n){return n&&n._delegate?n._delegate:n}function xp(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function cy(n){return(await fetch(n,{credentials:"include"})).ok}var Zi=class{constructor(e,t,i){this.name=e,this.instanceFactory=t,this.type=i,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var sr="[DEFAULT]";var du=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let i=new Tn;if(this.instancesDeferred.set(t,i),this.isInitialized(t)||this.shouldAutoInitialize())try{let s=this.getOrInitializeService({instanceIdentifier:t});s&&i.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),i=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(sT(e))try{this.getOrInitializeService({instanceIdentifier:sr})}catch{}for(let[t,i]of this.instancesDeferred.entries()){let s=this.normalizeInstanceIdentifier(t);try{let r=this.getOrInitializeService({instanceIdentifier:s});i.resolve(r)}catch{}}}}clearInstance(e=sr){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=sr){return this.instances.has(e)}getOptions(e=sr){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,i=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(i))throw Error(`${this.name}(${i}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let s=this.getOrInitializeService({instanceIdentifier:i,options:t});for(let[r,o]of this.instancesDeferred.entries()){let a=this.normalizeInstanceIdentifier(r);i===a&&o.resolve(s)}return s}onInit(e,t){let i=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(i)??new Set;s.add(e),this.onInitCallbacks.set(i,s);let r=this.instances.get(i);return r&&e(r,i),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let i=this.onInitCallbacks.get(t);if(i)for(let s of i)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let i=this.instances.get(e);if(!i&&this.component&&(i=this.component.instanceFactory(this.container,{instanceIdentifier:iT(e),options:t}),this.instances.set(e,i),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(i,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,i)}catch{}return i||null}normalizeInstanceIdentifier(e=sr){return this.component?this.component.multipleInstances?e:sr:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function iT(n){return n===sr?void 0:n}function sT(n){return n.instantiationMode==="EAGER"}var el=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new du(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var hy;(function(n){n.LAZY="LAZY",n.EAGER="EAGER",n.EXPLICIT="EXPLICIT"})(hy||(hy={}));var uy;(function(n){n.PUBLIC="PUBLIC",n.PRIVATE="PRIVATE",n.VERSION="VERSION"})(uy||(uy={}));var rT=[],Ct;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(Ct||(Ct={}));var oT={debug:Ct.DEBUG,verbose:Ct.VERBOSE,info:Ct.INFO,warn:Ct.WARN,error:Ct.ERROR,silent:Ct.SILENT},aT=Ct.INFO,lT={[Ct.DEBUG]:"log",[Ct.VERBOSE]:"log",[Ct.INFO]:"info",[Ct.WARN]:"warn",[Ct.ERROR]:"error"},cT=(n,e,...t)=>{if(e<n.logLevel)return;let i=new Date().toISOString(),s=lT[e];if(s)console[s](`[${i}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},Mo=class{constructor(e){this.name=e,this._logLevel=aT,this._logHandler=cT,this._userLogHandler=null,rT.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Ct))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?oT[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Ct.DEBUG,...e),this._logHandler(this,Ct.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Ct.VERBOSE,...e),this._logHandler(this,Ct.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Ct.INFO,...e),this._logHandler(this,Ct.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Ct.WARN,...e),this._logHandler(this,Ct.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Ct.ERROR,...e),this._logHandler(this,Ct.ERROR,...e)}};var hT=(n,e)=>e.some(t=>n instanceof t),dy,fy;function uT(){return dy||(dy=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function dT(){return fy||(fy=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var py=new WeakMap,Sp=new WeakMap,my=new WeakMap,bp=new WeakMap,wp=new WeakMap;function fT(n){let e=new Promise((t,i)=>{let s=()=>{n.removeEventListener("success",r),n.removeEventListener("error",o)},r=()=>{t(Ri(n.result)),s()},o=()=>{i(n.error),s()};n.addEventListener("success",r),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&py.set(t,n)}).catch(()=>{}),wp.set(e,n),e}function pT(n){if(Sp.has(n))return;let e=new Promise((t,i)=>{let s=()=>{n.removeEventListener("complete",r),n.removeEventListener("error",o),n.removeEventListener("abort",o)},r=()=>{t(),s()},o=()=>{i(n.error||new DOMException("AbortError","AbortError")),s()};n.addEventListener("complete",r),n.addEventListener("error",o),n.addEventListener("abort",o)});Sp.set(n,e)}var Mp={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Sp.get(n);if(e==="objectStoreNames")return n.objectStoreNames||my.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Ri(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function gy(n){Mp=n(Mp)}function mT(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let i=n.call(fu(this),e,...t);return my.set(i,e.sort?e.sort():[e]),Ri(i)}:dT().includes(n)?function(...e){return n.apply(fu(this),e),Ri(py.get(this))}:function(...e){return Ri(n.apply(fu(this),e))}}function gT(n){return typeof n=="function"?mT(n):(n instanceof IDBTransaction&&pT(n),hT(n,uT())?new Proxy(n,Mp):n)}function Ri(n){if(n instanceof IDBRequest)return fT(n);if(bp.has(n))return bp.get(n);let e=gT(n);return e!==n&&(bp.set(n,e),wp.set(e,n)),e}var fu=n=>wp.get(n);function yy(n,e,{blocked:t,upgrade:i,blocking:s,terminated:r}={}){let o=indexedDB.open(n,e),a=Ri(o);return i&&o.addEventListener("upgradeneeded",l=>{i(Ri(o.result),l.oldVersion,l.newVersion,Ri(o.transaction),l)}),t&&o.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),a.then(l=>{r&&l.addEventListener("close",()=>r()),s&&l.addEventListener("versionchange",c=>s(c.oldVersion,c.newVersion,c))}).catch(()=>{}),a}var _T=["get","getKey","getAll","getAllKeys","count"],yT=["put","add","delete","clear"],Ep=new Map;function _y(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Ep.get(e))return Ep.get(e);let t=e.replace(/FromIndex$/,""),i=e!==t,s=yT.includes(t);if(!(t in(i?IDBIndex:IDBObjectStore).prototype)||!(s||_T.includes(t)))return;let r=async function(o,...a){let l=this.transaction(o,s?"readwrite":"readonly"),c=l.store;return i&&(c=c.index(a.shift())),(await Promise.all([c[t](...a),s&&l.done]))[0]};return Ep.set(e,r),r}gy(n=>({...n,get:(e,t,i)=>_y(e,t)||n.get(e,t,i),has:(e,t)=>!!_y(e,t)||n.has(e,t)}));var Ap=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(vT(t)){let i=t.getImmediate();return`${i.library}/${i.version}`}else return null}).filter(t=>t).join(" ")}};function vT(n){return n.getComponent()?.type==="VERSION"}var Cp="@firebase/app",vy="0.16.8";var ji=new Mo("@firebase/app"),xT="@firebase/app-compat",bT="@firebase/analytics-compat",ST="@firebase/analytics",MT="@firebase/app-check-compat",wT="@firebase/app-check",ET="@firebase/auth",TT="@firebase/auth-compat",AT="@firebase/crashlytics",CT="@firebase/database",RT="@firebase/data-connect",IT="@firebase/database-compat",PT="@firebase/functions",DT="@firebase/functions-compat",NT="@firebase/installations",LT="@firebase/installations-compat",OT="@firebase/messaging",FT="@firebase/messaging-compat",UT="@firebase/performance",kT="@firebase/performance-compat",BT="@firebase/remote-config",zT="@firebase/remote-config-compat",VT="@firebase/storage",HT="@firebase/storage-compat",GT="@firebase/firestore",WT="@firebase/ai",XT="@firebase/firestore-compat",qT="firebase",YT="13.5.0";var Rp="[DEFAULT]",$T={[Cp]:"fire-core",[xT]:"fire-core-compat",[ST]:"fire-analytics",[bT]:"fire-analytics-compat",[wT]:"fire-app-check",[MT]:"fire-app-check-compat",[ET]:"fire-auth",[TT]:"fire-auth-compat",[AT]:"fire-cls",[CT]:"fire-rtdb",[RT]:"fire-data-connect",[IT]:"fire-rtdb-compat",[PT]:"fire-fn",[DT]:"fire-fn-compat",[NT]:"fire-iid",[LT]:"fire-iid-compat",[OT]:"fire-fcm",[FT]:"fire-fcm-compat",[UT]:"fire-perf",[kT]:"fire-perf-compat",[BT]:"fire-rc",[zT]:"fire-rc-compat",[VT]:"fire-gcs",[HT]:"fire-gcs-compat",[GT]:"fire-fst",[XT]:"fire-fst-compat",[WT]:"fire-vertex","fire-js":"fire-js",[qT]:"fire-js-all"};var pu=new Map,KT=new Map,Ip=new Map;function xy(n,e){try{n.container.addComponent(e)}catch(t){ji.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function tl(n){let e=n.name;if(Ip.has(e))return ji.debug(`There were multiple attempts to register component ${e}.`),!1;Ip.set(e,n);for(let t of pu.values())xy(t,n);for(let t of KT.values())xy(t,n);return!0}function wy(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Ey(n){return n==null?!1:n.settings!==void 0}var ZT={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Ji=new Ja("app","Firebase",ZT);var Pp=class{constructor(e,t,i){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=i,this.container.addComponent(new Zi("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Ji.create("app-deleted",{appName:this._name})}};var Ty=YT;function Lp(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let i={name:Rp,automaticDataCollectionEnabled:!0,...e},s=i.name;if(typeof s!="string"||!s)throw Ji.create("bad-app-name",{appName:String(s)});if(t||(t=yp()),!t)throw Ji.create("no-options");let r=pu.get(s);if(r)if(So(t,r.options)){if(So(i,r.config))return r;throw Ji.create("duplicate-app",{appName:s,mismatchedParam:"config",oldValue:JSON.stringify(r.config),newValue:JSON.stringify(i)})}else throw Ji.create("duplicate-app",{appName:s,mismatchedParam:"options",oldValue:JSON.stringify(r.options),newValue:JSON.stringify(t)});let o=new el(s);for(let l of Ip.values())o.addComponent(l);let a=new Pp(t,i,o);return pu.set(s,a),a}function Ay(n=Rp){let e=pu.get(n);if(!e&&n===Rp&&yp())return Lp();if(!e)throw Ji.create("no-app",{appName:n});return e}function Ms(n,e,t){let i=$T[n]??n;t&&(i+=`-${t}`);let s=i.match(/\s|\//),r=e.match(/\s|\//);if(s||r){let o=[`Unable to register library "${i}" with version "${e}":`];s&&o.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&r&&o.push("and"),r&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),ji.warn(o.join(" "));return}tl(new Zi(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}var JT="firebase-heartbeat-database",jT=1,nl="firebase-heartbeat-store",Tp=null;function Cy(){return Tp||(Tp=yy(JT,jT,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(nl)}catch(t){console.warn(t)}}}}).catch(n=>{throw Ji.create("idb-open",{originalErrorMessage:n.message})})),Tp}async function QT(n){try{let t=(await Cy()).transaction(nl),i=await t.objectStore(nl).get(Ry(n));return await t.done,i}catch(e){if(e instanceof tr)ji.warn(e.message);else{let t=Ji.create("idb-get",{originalErrorMessage:e?.message});ji.warn(t.message)}}}async function by(n,e){try{let i=(await Cy()).transaction(nl,"readwrite");await i.objectStore(nl).put(e,Ry(n)),await i.done}catch(t){if(t instanceof tr)ji.warn(t.message);else{let i=Ji.create("idb-set",{originalErrorMessage:t?.message});ji.warn(i.message)}}}function Ry(n){return`${n.name}!${n.options.appId}`}var eA=1024,tA=30,Dp=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Np(t),this._heartbeatsCachePromise=this._storage.read().then(i=>(this._heartbeatsCache=i,i))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Sy();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(s=>s.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:t}),this._heartbeatsCache.heartbeats.length>tA){let s=iA(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){ji.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=Sy(),{heartbeatsToSend:t,unsentEntries:i}=nA(this._heartbeatsCache.heartbeats),s=Za(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(e){return ji.warn(e),""}}};function Sy(){return new Date().toISOString().substring(0,10)}function nA(n,e=eA){let t=[],i=n.slice();for(let s of n){let r=t.find(o=>o.agent===s.agent);if(r){if(r.dates.push(s.date),My(t)>e){r.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),My(t)>e){t.pop();break}i=i.slice(1)}return{heartbeatsToSend:t,unsentEntries:i}}var Np=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return ny()?iy().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await QT(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let i=await this.read();return by(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let i=await this.read();return by(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}};function My(n){return Za(JSON.stringify({version:2,heartbeats:n})).length}function iA(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let i=1;i<n.length;i++)n[i].date<t&&(t=n[i].date,e=i);return e}function sA(n){tl(new Zi("platform-logger",e=>new Ap(e),"PRIVATE")),tl(new Zi("heartbeat",e=>new Dp(e),"PRIVATE")),Ms(Cp,vy,n),Ms(Cp,vy,"esm2020"),Ms("fire-js","")}sA("");var rA="firebase",oA="13.5.1";Ms(rA,oA,"app");var Iy="@firebase/database",Py="1.1.8";var km="";function aA(n){km=n}var Hp=class{constructor(e){this.domStorage_=e,this.prefix_="firebase:"}set(e,t){t==null?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),$t(t))}get(e){let t=this.domStorage_.getItem(this.prefixedName_(e));return t==null?null:bo(t)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e))}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}};var Gp=class{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(e,t){t==null?delete this.cache_[e]:this.cache_[e]=t}get(e){return Kn(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e]}};var uv=function(n){try{if(typeof window<"u"&&typeof window[n]<"u"){let e=window[n];return e.setItem("firebase:sentinel","cache"),e.removeItem("firebase:sentinel"),new Hp(e)}}catch{}return new Gp},or=uv("localStorage"),Wp=uv("sessionStorage");var To=new Mo("@firebase/database"),dv=(function(){let n=1;return function(){return n++}})(),fv=function(n){let e=ly(n),t=new cu;t.update(e);let i=t.digest();return hu.encodeByteArray(i)},yl=function(...n){let e="";for(let t=0;t<n.length;t++){let i=n[t];Array.isArray(i)||i&&typeof i=="object"&&typeof i.length=="number"?e+=yl.apply(null,i):typeof i=="object"?e+=$t(i):e+=i,e+=" "}return e},lr=null,Dy=!0,lA=function(n,e){ae(!e||n===!0||n===!1,"Can't turn on custom loggers persistently."),n===!0?(To.logLevel=Ct.VERBOSE,lr=To.log.bind(To),e&&Wp.set("logging_enabled",!0)):typeof n=="function"?lr=n:(lr=null,Wp.remove("logging_enabled"))},an=function(...n){if(Dy===!0&&(Dy=!1,lr===null&&Wp.get("logging_enabled")===!0&&lA(!0)),lr){let e=yl.apply(null,n);lr(e)}},vl=function(n){return function(...e){an(n,...e)}},Xp=function(...n){let e="FIREBASE INTERNAL ERROR: "+yl(...n);To.error(e)},es=function(...n){let e=`FIREBASE FATAL ERROR: ${yl(...n)}`;throw To.error(e),new Error(e)},An=function(...n){let e="FIREBASE WARNING: "+yl(...n);To.warn(e)},cA=function(){typeof window<"u"&&window.location&&window.location.protocol&&window.location.protocol.indexOf("https:")!==-1&&An("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().")},Gu=function(n){return typeof n=="number"&&(n!==n||n===Number.POSITIVE_INFINITY||n===Number.NEGATIVE_INFINITY)},hA=function(n){if(Ai()||document.readyState==="complete")n();else{let e=!1,t=function(){if(!document.body){setTimeout(t,Math.floor(10));return}e||(e=!0,n())};document.addEventListener?(document.addEventListener("DOMContentLoaded",t,!1),window.addEventListener("load",t,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",()=>{document.readyState==="complete"&&t()}),window.attachEvent("onload",t))}},Co="[MIN_NAME]",cr="[MAX_NAME]",dr=function(n,e){if(n===e)return 0;if(n===Co||e===cr)return-1;if(e===Co||n===cr)return 1;{let t=Ny(n),i=Ny(e);return t!==null?i!==null?t-i===0?n.length-e.length:t-i:-1:i!==null?1:n<e?-1:1}},uA=function(n,e){return n===e?0:n<e?-1:1},il=function(n,e){if(e&&n in e)return e[n];throw new Error("Missing required key ("+n+") in object: "+$t(e))},Bm=function(n){if(typeof n!="object"||n===null)return $t(n);let e=[];for(let i in n)e.push(i);e.sort();let t="{";for(let i=0;i<e.length;i++)i!==0&&(t+=","),t+=$t(e[i]),t+=":",t+=Bm(n[e[i]]);return t+="}",t},pv=function(n,e){let t=n.length;if(t<=e)return[n];let i=[];for(let s=0;s<t;s+=e)s+e>t?i.push(n.substring(s,t)):i.push(n.substring(s,s+e));return i};function fn(n,e){for(let t in n)n.hasOwnProperty(t)&&e(t,n[t])}var mv=function(n){ae(!Gu(n),"Invalid JSON number");let e=11,t=52,i=(1<<e-1)-1,s,r,o,a,l;n===0?(r=0,o=0,s=1/n===-1/0?1:0):(s=n<0,n=Math.abs(n),n>=Math.pow(2,1-i)?(a=Math.min(Math.floor(Math.log(n)/Math.LN2),i),r=a+i,o=Math.round(n*Math.pow(2,t-a)-Math.pow(2,t))):(r=0,o=Math.round(n/Math.pow(2,1-i-t))));let c=[];for(l=t;l;l-=1)c.push(o%2?1:0),o=Math.floor(o/2);for(l=e;l;l-=1)c.push(r%2?1:0),r=Math.floor(r/2);c.push(s?1:0),c.reverse();let h=c.join(""),u="";for(l=0;l<64;l+=8){let d=parseInt(h.substr(l,8),2).toString(16);d.length===1&&(d="0"+d),u=u+d}return u.toLowerCase()},dA=function(){return!!(typeof window=="object"&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href))},fA=function(){return typeof Windows=="object"&&typeof Windows.UI=="object"},pA=new RegExp("^-?(0*)\\d{1,10}$"),mA=-2147483648,gA=2147483647,Ny=function(n){if(pA.test(n)){let e=Number(n);if(e>=mA&&e<=gA)return e}return null},Uo=function(n){try{n()}catch(e){setTimeout(()=>{let t=e.stack||"";throw An("Exception was thrown by user callback.",t),e},Math.floor(0))}},_A=function(){return(typeof window=="object"&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0},al=function(n,e){let t=setTimeout(n,e);return typeof t=="number"&&typeof Deno<"u"&&Deno.unrefTimer?Deno.unrefTimer(t):typeof t=="object"&&t.unref&&t.unref(),t};var qp=class{constructor(e,t){this.appCheckProvider=t,this.appName=e.name,Ey(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.appCheck=t?.getImmediate({optional:!0}),this.appCheck||t?.get().then(i=>this.appCheck=i)}getToken(e){if(this.serverAppAppCheckToken){if(e)throw new Error("Attempted reuse of `FirebaseServerApp.appCheckToken` after previous usage failed.");return Promise.resolve({token:this.serverAppAppCheckToken})}return this.appCheck?this.appCheck.getToken(e):new Promise((t,i)=>{setTimeout(()=>{this.appCheck?this.getToken(e).then(t,i):t(null)},0)})}addTokenChangeListener(e){this.appCheckProvider?.get().then(t=>t.addTokenListener(e))}notifyForInvalidToken(){An(`Provided AppCheck credentials for the app named "${this.appName}" are invalid. This usually indicates your app was not initialized correctly.`)}};var Yp=class{constructor(e,t,i){this.appName_=e,this.firebaseOptions_=t,this.authProvider_=i,this.auth_=null,this.auth_=i.getImmediate({optional:!0}),this.auth_||i.onInit(s=>this.auth_=s)}getToken(e){return this.auth_?this.auth_.getToken(e).catch(t=>t&&t.code==="auth/token-not-initialized"?(an("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(t)):new Promise((t,i)=>{setTimeout(()=>{this.auth_?this.getToken(e).then(t,i):t(null)},0)})}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then(t=>t.addAuthTokenListener(e))}removeTokenChangeListener(e){this.authProvider_.get().then(t=>t.removeAuthTokenListener(e))}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?e+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?e+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':e+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',An(e)}},Es=class{constructor(e){this.accessToken=e}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken)}removeTokenChangeListener(e){}notifyForInvalidToken(){}};Es.OWNER="owner";var gu="5",gv="v",_v="s",yv="r",vv="f",xv=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,bv="ls",Sv="p",$p="ac",Mv="websocket",wv="long_polling";var _u=class{constructor(e,t,i,s,r=!1,o="",a=!1,l=!1,c=null){this.secure=t,this.namespace=i,this.webSocketOnly=s,this.nodeAdmin=r,this.persistenceKey=o,this.includeNamespaceInQueryParams=a,this.isUsingEmulator=l,this.emulatorOptions=c,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=or.get("host:"+e)||this._host}isCacheableHost(){return this.internalHost.substr(0,2)==="s-"}isCustomHost(){return this._domain!=="firebaseio.com"&&this._domain!=="firebaseio-demo.com"}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&or.set("host:"+this._host,this.internalHost))}toString(){let e=this.toURLString();return this.persistenceKey&&(e+="<"+this.persistenceKey+">"),e}toURLString(){let e=this.secure?"https://":"http://",t=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return`${e}${this.host}/${t}`}};function yA(n){return n.host!==n.internalHost||n.isCustomHost()||n.includeNamespaceInQueryParams}function Ev(n,e,t){ae(typeof e=="string","typeof type must == string"),ae(typeof t=="object","typeof params must == object");let i;if(e===Mv)i=(n.secure?"wss://":"ws://")+n.internalHost+"/.ws?";else if(e===wv)i=(n.secure?"https://":"http://")+n.internalHost+"/.lp?";else throw new Error("Unknown connection type: "+e);yA(n)&&(t.ns=n.namespace);let s=[];return fn(t,(r,o)=>{s.push(r+"="+o)}),i+s.join("&")}var Kp=class{constructor(){this.counters_={}}incrementCounter(e,t=1){Kn(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=t}get(){return Z0(this.counters_)}};var Op={},Fp={};function zm(n){let e=n.toString();return Op[e]||(Op[e]=new Kp),Op[e]}function vA(n,e){let t=n.toString();return Fp[t]||(Fp[t]=e()),Fp[t]}var Zp=class{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(e,t){this.closeAfterResponse=e,this.onClose=t,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(e,t){for(this.pendingResponses[e]=t;this.pendingResponses[this.currentResponseNum];){let i=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let s=0;s<i.length;++s)i[s]&&Uo(()=>{this.onMessage_(i[s])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}};var Ly="start",xA="close",bA="pLPCommand",SA="pRTLPCB",Tv="id",Av="pw",Cv="ser",MA="cb",wA="seg",EA="ts",TA="d",AA="dframe",Rv=1870,Iv=30,CA=Rv-Iv,RA=25e3,IA=3e4,Jp=class n{constructor(e,t,i,s,r,o,a){this.connId=e,this.repoInfo=t,this.applicationId=i,this.appCheckToken=s,this.authToken=r,this.transportSessionId=o,this.lastSessionId=a,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=vl(e),this.stats_=zm(t),this.urlFn=l=>(this.appCheckToken&&(l[$p]=this.appCheckToken),Ev(t,wv,l))}open(e,t){this.curSegmentNum=0,this.onDisconnect_=t,this.myPacketOrderer=new Zp(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor(IA)),hA(()=>{if(this.isClosed_)return;this.scriptTagHolder=new jp((...r)=>{let[o,a,l,c,h]=r;if(this.incrementIncomingBytes_(r),!!this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,o===Ly)this.id=a,this.password=l;else if(o===xA)a?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(a,()=>{this.onClosed_()})):this.onClosed_();else throw new Error("Unrecognized command received: "+o)},(...r)=>{let[o,a]=r;this.incrementIncomingBytes_(r),this.myPacketOrderer.handleResponse(o,a)},()=>{this.onClosed_()},this.urlFn);let i={};i[Ly]="t",i[Cv]=Math.floor(Math.random()*1e8),this.scriptTagHolder.uniqueCallbackIdentifier&&(i[MA]=this.scriptTagHolder.uniqueCallbackIdentifier),i[gv]=gu,this.transportSessionId&&(i[_v]=this.transportSessionId),this.lastSessionId&&(i[bv]=this.lastSessionId),this.applicationId&&(i[Sv]=this.applicationId),this.appCheckToken&&(i[$p]=this.appCheckToken),typeof location<"u"&&location.hostname&&xv.test(location.hostname)&&(i[yv]=vv);let s=this.urlFn(i);this.log_("Connecting via long-poll to "+s),this.scriptTagHolder.addTag(s,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){n.forceAllow_=!0}static forceDisallow(){n.forceDisallow_=!0}static isAvailable(){return Ai()?!1:n.forceAllow_?!0:!n.forceDisallow_&&typeof document<"u"&&document.createElement!=null&&!dA()&&!fA()}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_())}send(e){let t=$t(e);this.bytesSent+=t.length,this.stats_.incrementCounter("bytes_sent",t.length);let i=_p(t),s=pv(i,CA);for(let r=0;r<s.length;r++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,s.length,s[r]),this.curSegmentNum++}addDisconnectPingFrame(e,t){if(Ai())return;this.myDisconnFrame=document.createElement("iframe");let i={};i[AA]="t",i[Tv]=e,i[Av]=t,this.myDisconnFrame.src=this.urlFn(i),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(e){let t=$t(e).length;this.bytesReceived+=t,this.stats_.incrementCounter("bytes_received",t)}},jp=class n{constructor(e,t,i,s){if(this.onDisconnect=i,this.urlFn=s,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(Math.random()*1e8),this.sendNewPolls=!0,Ai())this.commandCB=e,this.onMessageCB=t;else{this.uniqueCallbackIdentifier=dv(),window[bA+this.uniqueCallbackIdentifier]=e,window[SA+this.uniqueCallbackIdentifier]=t,this.myIFrame=n.createIFrame_();let r="";this.myIFrame.src&&this.myIFrame.src.substr(0,11)==="javascript:"&&(r='<script>document.domain="'+document.domain+'";<\/script>');let o="<html><body>"+r+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(o),this.myIFrame.doc.close()}catch(a){an("frame writing exception"),a.stack&&an(a.stack),an(a)}}}static createIFrame_(){let e=document.createElement("iframe");if(e.style.display="none",document.body){document.body.appendChild(e);try{e.contentWindow.document||an("No IE domain setting required")}catch{let i=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+i+"';document.close();})())"}}else throw"Document body has not initialized. Wait to initialize Firebase until after the document is ready.";return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout(()=>{this.myIFrame!==null&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));let e=this.onDisconnect;e&&(this.onDisconnect=null,e())}startLongPoll(e,t){for(this.myID=e,this.myPW=t,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;let e={};e[Tv]=this.myID,e[Av]=this.myPW,e[Cv]=this.currentSerial;let t=this.urlFn(e),i="",s=0;for(;this.pendingSegs.length>0&&this.pendingSegs[0].d.length+Iv+i.length<=Rv;){let o=this.pendingSegs.shift();i=i+"&"+wA+s+"="+o.seg+"&"+EA+s+"="+o.ts+"&"+TA+s+"="+o.d,s++}return t=t+i,this.addLongPollTag_(t,this.currentSerial),!0}else return!1}enqueueSegment(e,t,i){this.pendingSegs.push({seg:e,ts:t,d:i}),this.alive&&this.newRequest_()}addLongPollTag_(e,t){this.outstandingRequests.add(t);let i=()=>{this.outstandingRequests.delete(t),this.newRequest_()},s=setTimeout(i,Math.floor(RA)),r=()=>{clearTimeout(s),i()};this.addTag(e,r)}addTag(e,t){Ai()?this.doNodeLongPoll(e,t):setTimeout(()=>{try{if(!this.sendNewPolls)return;let i=this.myIFrame.doc.createElement("script");i.type="text/javascript",i.async=!0,i.src=e,i.onload=i.onreadystatechange=function(){let s=i.readyState;(!s||s==="loaded"||s==="complete")&&(i.onload=i.onreadystatechange=null,i.parentNode&&i.parentNode.removeChild(i),t())},i.onerror=()=>{an("Long-poll script failed to load: "+e),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(i)}catch{}},Math.floor(1))}};var PA=16384,DA=45e3,yu=null;typeof MozWebSocket<"u"?yu=MozWebSocket:typeof WebSocket<"u"&&(yu=WebSocket);var Qi=class n{constructor(e,t,i,s,r,o,a){this.connId=e,this.applicationId=i,this.appCheckToken=s,this.authToken=r,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=vl(this.connId),this.stats_=zm(t),this.connURL=n.connectionURL_(t,o,a,s,i),this.nodeAdmin=t.nodeAdmin}static connectionURL_(e,t,i,s,r){let o={};return o[gv]=gu,!Ai()&&typeof location<"u"&&location.hostname&&xv.test(location.hostname)&&(o[yv]=vv),t&&(o[_v]=t),i&&(o[bv]=i),s&&(o[$p]=s),r&&(o[Sv]=r),Ev(e,Mv,o)}open(e,t){this.onDisconnect=t,this.onMessage=e,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,or.set("previous_websocket_failure",!0);try{let i;if(Ai()){let s=this.nodeAdmin?"AdminNode":"Node";i={headers:{"User-Agent":`Firebase/${gu}/${km}/${process.platform}/${s}`,"X-Firebase-GMPID":this.applicationId||""}},this.authToken&&(i.headers.Authorization=`Bearer ${this.authToken}`),this.appCheckToken&&(i.headers["X-Firebase-AppCheck"]=this.appCheckToken);let r=process.env,o=this.connURL.indexOf("wss://")===0?r.HTTPS_PROXY||r.https_proxy:r.HTTP_PROXY||r.http_proxy;o&&(i.proxy={origin:o})}this.mySock=new yu(this.connURL,[],i)}catch(i){this.log_("Error instantiating WebSocket.");let s=i.message||i.data;s&&this.log_(s),this.onClosed_();return}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_()},this.mySock.onmessage=i=>{this.handleIncomingFrame(i)},this.mySock.onerror=i=>{this.log_("WebSocket error.  Closing connection.");let s=i.message||i.data;s&&this.log_(s),this.onClosed_()}}start(){}static forceDisallow(){n.forceDisallow_=!0}static isAvailable(){let e=!1;if(typeof navigator<"u"&&navigator.userAgent){let t=/Android ([0-9]{0,}\.[0-9]{0,})/,i=navigator.userAgent.match(t);i&&i.length>1&&parseFloat(i[1])<4.4&&(e=!0)}return!e&&yu!==null&&!n.forceDisallow_}static previouslyFailed(){return or.isInMemoryStorage||or.get("previous_websocket_failure")===!0}markConnectionHealthy(){or.remove("previous_websocket_failure")}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){let t=this.frames.join("");this.frames=null;let i=bo(t);this.onMessage(i)}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[]}extractFrameCount_(e){if(ae(this.frames===null,"We already have a frame buffer"),e.length<=6){let t=Number(e);if(!isNaN(t))return this.handleNewFrameCount_(t),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(this.mySock===null)return;let t=e.data;if(this.bytesReceived+=t.length,this.stats_.incrementCounter("bytes_received",t.length),this.resetKeepAlive(),this.frames!==null)this.appendFrame_(t);else{let i=this.extractFrameCount_(t);i!==null&&this.appendFrame_(i)}}send(e){this.resetKeepAlive();let t=$t(e);this.bytesSent+=t.length,this.stats_.incrementCounter("bytes_sent",t.length);let i=pv(t,PA);i.length>1&&this.sendString_(String(i.length));for(let s=0;s<i.length;s++)this.sendString_(i[s])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive()},Math.floor(DA))}sendString_(e){try{this.mySock.send(e)}catch(t){this.log_("Exception thrown from WebSocket.send():",t.message||t.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0)}}};Qi.responsesRequiredToBeHealthy=2;Qi.healthyTimeout=3e4;var vu=class n{static get ALL_TRANSPORTS(){return[Jp,Qi]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}constructor(e){this.initTransports_(e)}initTransports_(e){let t=Qi&&Qi.isAvailable(),i=t&&!Qi.previouslyFailed();if(e.webSocketOnly&&(t||An("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),i=!0),i)this.transports_=[Qi];else{let s=this.transports_=[];for(let r of n.ALL_TRANSPORTS)r&&r.isAvailable()&&s.push(r);n.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}};vu.globalTransportInitialized_=!1;var NA=6e4,LA=5e3,OA=10*1024,FA=100*1024,Up="t",Oy="d",UA="s",Fy="r",kA="e",Uy="o",ky="a",By="n",zy="p",BA="h",Qp=class{constructor(e,t,i,s,r,o,a,l,c,h){this.id=e,this.repoInfo_=t,this.applicationId_=i,this.appCheckToken_=s,this.authToken_=r,this.onMessage_=o,this.onReady_=a,this.onDisconnect_=l,this.onKill_=c,this.lastSessionId=h,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=vl("c:"+this.id+":"),this.transportManager_=new vu(t),this.log_("Connection created"),this.start_()}start_(){let e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;let t=this.connReceiver_(this.conn_),i=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(t,i)},Math.floor(0));let s=e.healthyTimeout||0;s>0&&(this.healthyTimeout_=al(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>FA?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>OA?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()))},Math.floor(s)))}nextTransportId_(){return"c:"+this.id+":"+this.connectionCount++}disconnReceiver_(e){return t=>{e===this.conn_?this.onConnectionLost_(t):e===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection")}}connReceiver_(e){return t=>{this.state_!==2&&(e===this.rx_?this.onPrimaryMessageReceived_(t):e===this.secondaryConn_?this.onSecondaryMessageReceived_(t):this.log_("message on old connection"))}}sendRequest(e){let t={t:"d",d:e};this.sendData_(t)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(e){if(Up in e){let t=e[Up];t===ky?this.upgradeIfSecondaryHealthy_():t===Fy?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),(this.tx_===this.secondaryConn_||this.rx_===this.secondaryConn_)&&this.close()):t===Uy&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(e){let t=il("t",e),i=il("d",e);if(t==="c")this.onSecondaryControl_(i);else if(t==="d")this.pendingDataMessages.push(i);else throw new Error("Unknown protocol layer: "+t)}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:zy,d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:ky,d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:By,d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(e){let t=il("t",e),i=il("d",e);t==="c"?this.onControl_(i):t==="d"&&this.onDataMessage_(i)}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(e){let t=il(Up,e);if(Oy in e){let i=e[Oy];if(t===BA){let s={...i};this.repoInfo_.isUsingEmulator&&(s.h=this.repoInfo_.host),this.onHandshake_(s)}else if(t===By){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let s=0;s<this.pendingDataMessages.length;++s)this.onDataMessage_(this.pendingDataMessages[s]);this.pendingDataMessages=[],this.tryCleanupConnection()}else t===UA?this.onConnectionShutdown_(i):t===Fy?this.onReset_(i):t===kA?Xp("Server Error: "+i):t===Uy?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):Xp("Unknown control packet command: "+t)}}onHandshake_(e){let t=e.ts,i=e.v,s=e.h;this.sessionId=e.s,this.repoInfo_.host=s,this.state_===0&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,t),gu!==i&&An("Protocol version mismatch detected"),this.tryStartUpgrade_())}tryStartUpgrade_(){let e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e)}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;let t=this.connReceiver_(this.secondaryConn_),i=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(t,i),al(()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close())},Math.floor(NA))}onReset_(e){this.log_("Reset packet received.  New host: "+e),this.repoInfo_.host=e,this.state_===1?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(e,t){this.log_("Realtime connection established."),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(t,this.sessionId),this.onReady_=null),this.primaryResponsesRequired_===0?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):al(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor(LA))}sendPingOnPrimaryIfNecessary_(){!this.isHealthy_&&this.state_===1&&(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:zy,d:{}}}))}onSecondaryConnectionLost_(){let e=this.secondaryConn_;this.secondaryConn_=null,(this.tx_===e||this.rx_===e)&&this.close()}onConnectionLost_(e){this.conn_=null,!e&&this.state_===0?(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&(or.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)):this.state_===1&&this.log_("Realtime connection lost."),this.close()}onConnectionShutdown_(e){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(e){if(this.state_!==1)throw"Connection is not connected";this.tx_.send(e)}close(){this.state_!==2&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}};var xu=class{put(e,t,i,s){}merge(e,t,i,s){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,t,i){}onDisconnectMerge(e,t,i){}onDisconnectCancel(e,t){}reportStats(e){}};var bu=class{constructor(e){this.allowedEvents_=e,this.listeners_={},ae(Array.isArray(e)&&e.length>0,"Requires a non-empty array")}trigger(e,...t){if(Array.isArray(this.listeners_[e])){let i=[...this.listeners_[e]];for(let s=0;s<i.length;s++)i[s].callback.apply(i[s].context,t)}}on(e,t,i){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:t,context:i});let s=this.getInitialEvent(e);s&&t.apply(i,s)}off(e,t,i){this.validateEventType_(e);let s=this.listeners_[e]||[];for(let r=0;r<s.length;r++)if(s[r].callback===t&&(!i||i===s[r].context)){s.splice(r,1);return}}validateEventType_(e){ae(this.allowedEvents_.find(t=>t===e),"Unknown event: "+e)}};var Su=class n extends bu{static getInstance(){return new n}constructor(){super(["online"]),this.online_=!0,typeof window<"u"&&typeof window.addEventListener<"u"&&!vp()&&(window.addEventListener("online",()=>{this.online_||(this.online_=!0,this.trigger("online",!0))},!1),window.addEventListener("offline",()=>{this.online_&&(this.online_=!1,this.trigger("online",!1))},!1))}getInitialEvent(e){return ae(e==="online","Unknown event type: "+e),[this.online_]}currentlyOnline(){return this.online_}};var Vy=32,Hy=768,gt=class{constructor(e,t){if(t===void 0){this.pieces_=e.split("/");let i=0;for(let s=0;s<this.pieces_.length;s++)this.pieces_[s].length>0&&(this.pieces_[i]=this.pieces_[s],i++);this.pieces_.length=i,this.pieceNum_=0}else this.pieces_=e,this.pieceNum_=t}toString(){let e="";for(let t=this.pieceNum_;t<this.pieces_.length;t++)this.pieces_[t]!==""&&(e+="/"+this.pieces_[t]);return e||"/"}};function mt(){return new gt("")}function tt(n){return n.pieceNum_>=n.pieces_.length?null:n.pieces_[n.pieceNum_]}function Cs(n){return n.pieces_.length-n.pieceNum_}function Rt(n){let e=n.pieceNum_;return e<n.pieces_.length&&e++,new gt(n.pieces_,e)}function Vm(n){return n.pieceNum_<n.pieces_.length?n.pieces_[n.pieces_.length-1]:null}function zA(n){let e="";for(let t=n.pieceNum_;t<n.pieces_.length;t++)n.pieces_[t]!==""&&(e+="/"+encodeURIComponent(String(n.pieces_[t])));return e||"/"}function ul(n,e=0){return n.pieces_.slice(n.pieceNum_+e)}function Pv(n){if(n.pieceNum_>=n.pieces_.length)return null;let e=[];for(let t=n.pieceNum_;t<n.pieces_.length-1;t++)e.push(n.pieces_[t]);return new gt(e,0)}function Wt(n,e){let t=[];for(let i=n.pieceNum_;i<n.pieces_.length;i++)t.push(n.pieces_[i]);if(e instanceof gt)for(let i=e.pieceNum_;i<e.pieces_.length;i++)t.push(e.pieces_[i]);else{let i=e.split("/");for(let s=0;s<i.length;s++)i[s].length>0&&t.push(i[s])}return new gt(t,0)}function it(n){return n.pieceNum_>=n.pieces_.length}function bn(n,e){let t=tt(n),i=tt(e);if(t===null)return e;if(t===i)return bn(Rt(n),Rt(e));throw new Error("INTERNAL ERROR: innerPath ("+e+") is not within outerPath ("+n+")")}function VA(n,e){let t=ul(n,0),i=ul(e,0);for(let s=0;s<t.length&&s<i.length;s++){let r=dr(t[s],i[s]);if(r!==0)return r}return t.length===i.length?0:t.length<i.length?-1:1}function Hm(n,e){if(Cs(n)!==Cs(e))return!1;for(let t=n.pieceNum_,i=e.pieceNum_;t<=n.pieces_.length;t++,i++)if(n.pieces_[t]!==e.pieces_[i])return!1;return!0}function Zn(n,e){let t=n.pieceNum_,i=e.pieceNum_;if(Cs(n)>Cs(e))return!1;for(;t<n.pieces_.length;){if(n.pieces_[t]!==e.pieces_[i])return!1;++t,++i}return!0}var em=class{constructor(e,t){this.errorPrefix_=t,this.parts_=ul(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let i=0;i<this.parts_.length;i++)this.byteLength_+=Qa(this.parts_[i]);Dv(this)}};function HA(n,e){n.parts_.length>0&&(n.byteLength_+=1),n.parts_.push(e),n.byteLength_+=Qa(e),Dv(n)}function GA(n){let e=n.parts_.pop();n.byteLength_-=Qa(e),n.parts_.length>0&&(n.byteLength_-=1)}function Dv(n){if(n.byteLength_>Hy)throw new Error(n.errorPrefix_+"has a key path longer than "+Hy+" bytes ("+n.byteLength_+").");if(n.parts_.length>Vy)throw new Error(n.errorPrefix_+"path specified exceeds the maximum depth that can be written ("+Vy+") or object contains a cycle "+rr(n))}function rr(n){return n.parts_.length===0?"":"in property '"+n.parts_.join(".")+"'"}var tm=class n extends bu{static getInstance(){return new n}constructor(){super(["visible"]);let e,t;typeof document<"u"&&typeof document.addEventListener<"u"&&(typeof document.hidden<"u"?(t="visibilitychange",e="hidden"):typeof document.mozHidden<"u"?(t="mozvisibilitychange",e="mozHidden"):typeof document.msHidden<"u"?(t="msvisibilitychange",e="msHidden"):typeof document.webkitHidden<"u"&&(t="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,t&&document.addEventListener(t,()=>{let i=!document[e];i!==this.visible_&&(this.visible_=i,this.trigger("visible",i))},!1)}getInitialEvent(e){return ae(e==="visible","Unknown event type: "+e),[this.visible_]}};var sl=1e3,WA=300*1e3,Gy=30*1e3,XA=1.3,qA=3e4,YA="server_kill",Wy=3,hr=class n extends xu{constructor(e,t,i,s,r,o,a,l){if(super(),this.repoInfo_=e,this.applicationId_=t,this.onDataUpdate_=i,this.onConnectStatus_=s,this.onServerInfoUpdate_=r,this.authTokenProvider_=o,this.appCheckTokenProvider_=a,this.authOverride_=l,this.id=n.nextPersistentConnectionId_++,this.log_=vl("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=sl,this.maxReconnectDelay_=WA,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,l&&!Ai())throw new Error("Auth override specified in options, but not supported on non Node.js platforms");tm.getInstance().on("visible",this.onVisible_,this),e.host.indexOf("fblocal")===-1&&Su.getInstance().on("online",this.onOnline_,this)}sendRequest(e,t,i){let s=++this.requestNumber_,r={r:s,a:e,b:t};this.log_($t(r)),ae(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(r),i&&(this.requestCBHash_[s]=i)}get(e){this.initConnection_();let t=new Tn,s={action:"g",request:{p:e._path.toString(),q:e._queryObject},onComplete:o=>{let a=o.d;o.s==="ok"?t.resolve(a):t.reject(a)}};this.outstandingGets_.push(s),this.outstandingGetCount_++;let r=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(r),t.promise}listen(e,t,i,s){this.initConnection_();let r=e._queryIdentifier,o=e._path.toString();this.log_("Listen called for "+o+" "+r),this.listens.has(o)||this.listens.set(o,new Map),ae(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"listen() called for non-default but complete query"),ae(!this.listens.get(o).has(r),"listen() called twice for same path/queryId.");let a={onComplete:s,hashFn:t,query:e,tag:i};this.listens.get(o).set(r,a),this.connected_&&this.sendListen_(a)}sendGet_(e){let t=this.outstandingGets_[e];this.sendRequest("g",t.request,i=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,this.outstandingGetCount_===0&&(this.outstandingGets_=[]),t.onComplete&&t.onComplete(i)})}sendListen_(e){let t=e.query,i=t._path.toString(),s=t._queryIdentifier;this.log_("Listen on "+i+" for "+s);let r={p:i},o="q";e.tag&&(r.q=t._queryObject,r.t=e.tag),r.h=e.hashFn(),this.sendRequest(o,r,a=>{let l=a.d,c=a.s;n.warnOnListenWarnings_(l,t),(this.listens.get(i)&&this.listens.get(i).get(s))===e&&(this.log_("listen response",a),c!=="ok"&&this.removeListen_(i,s),e.onComplete&&e.onComplete(c,l))})}static warnOnListenWarnings_(e,t){if(e&&typeof e=="object"&&Kn(e,"w")){let i=Ss(e,"w");if(Array.isArray(i)&&~i.indexOf("no_index")){let s='".indexOn": "'+t._queryParams.getIndex().toString()+'"',r=t._path.toString();An(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${s} at ${r} to your security rules for better performance.`)}}}refreshAuthToken(e){this.authToken_=e,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(e)}reduceReconnectDelayIfAdminCredential_(e){(e&&e.length===40||oy(e))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=Gy)}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){let e=this.authToken_,t=ry(e)?"auth":"gauth",i={cred:e};this.authOverride_===null?i.noauth=!0:typeof this.authOverride_=="object"&&(i.authvar=this.authOverride_),this.sendRequest(t,i,s=>{let r=s.s,o=s.d||"error";this.authToken_===e&&(r==="ok"?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(r,o))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},e=>{let t=e.s,i=e.d||"error";t==="ok"?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(t,i)})}unlisten(e,t){let i=e._path.toString(),s=e._queryIdentifier;this.log_("Unlisten called for "+i+" "+s),ae(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"unlisten() called for non-default but complete query"),this.removeListen_(i,s)&&this.connected_&&this.sendUnlisten_(i,s,e._queryObject,t)}sendUnlisten_(e,t,i,s){this.log_("Unlisten on "+e+" for "+t);let r={p:e},o="n";s&&(r.q=i,r.t=s),this.sendRequest(o,r)}onDisconnectPut(e,t,i){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",e,t,i):this.onDisconnectRequestQueue_.push({pathString:e,action:"o",data:t,onComplete:i})}onDisconnectMerge(e,t,i){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",e,t,i):this.onDisconnectRequestQueue_.push({pathString:e,action:"om",data:t,onComplete:i})}onDisconnectCancel(e,t){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",e,null,t):this.onDisconnectRequestQueue_.push({pathString:e,action:"oc",data:null,onComplete:t})}sendOnDisconnect_(e,t,i,s){let r={p:t,d:i};this.log_("onDisconnect "+e,r),this.sendRequest(e,r,o=>{s&&setTimeout(()=>{s(o.s,o.d)},Math.floor(0))})}put(e,t,i,s){this.putInternal("p",e,t,i,s)}merge(e,t,i,s){this.putInternal("m",e,t,i,s)}putInternal(e,t,i,s,r){this.initConnection_();let o={p:t,d:i};r!==void 0&&(o.h=r),this.outstandingPuts_.push({action:e,request:o,onComplete:s}),this.outstandingPutCount_++;let a=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(a):this.log_("Buffering put: "+t)}sendPut_(e){let t=this.outstandingPuts_[e].action,i=this.outstandingPuts_[e].request,s=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(t,i,r=>{this.log_(t+" response",r),delete this.outstandingPuts_[e],this.outstandingPutCount_--,this.outstandingPutCount_===0&&(this.outstandingPuts_=[]),s&&s(r.s,r.d)})}reportStats(e){if(this.connected_){let t={c:e};this.log_("reportStats",t),this.sendRequest("s",t,i=>{if(i.s!=="ok"){let r=i.d;this.log_("reportStats","Error sending stats: "+r)}})}}onDataMessage_(e){if("r"in e){this.log_("from server: "+$t(e));let t=e.r,i=this.requestCBHash_[t];i&&(delete this.requestCBHash_[t],i(e.b))}else{if("error"in e)throw"A server-side error has occurred: "+e.error;"a"in e&&this.onDataPush_(e.a,e.b)}}onDataPush_(e,t){this.log_("handleServerMessage",e,t),e==="d"?this.onDataUpdate_(t.p,t.d,!1,t.t):e==="m"?this.onDataUpdate_(t.p,t.d,!0,t.t):e==="c"?this.onListenRevoked_(t.p,t.q):e==="ac"?this.onAuthRevoked_(t.s,t.d):e==="apc"?this.onAppCheckRevoked_(t.s,t.d):e==="sd"?this.onSecurityDebugPacket_(t):Xp("Unrecognized action received from server: "+$t(e)+`
Are you using the latest client?`)}onReady_(e,t){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=new Date().getTime(),this.handleTimestamp_(e),this.lastSessionId=t,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(e){ae(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(e))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=sl,this.realtime_||this.scheduleConnect_(0)),this.visible_=e}onOnline_(e){e?(this.log_("Browser went online."),this.reconnectDelay_=sl,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){this.visible_?this.lastConnectionEstablishedTime_&&(new Date().getTime()-this.lastConnectionEstablishedTime_>qA&&(this.reconnectDelay_=sl),this.lastConnectionEstablishedTime_=null):(this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=new Date().getTime());let e=Math.max(0,new Date().getTime()-this.lastConnectionAttemptTime_),t=Math.max(0,this.reconnectDelay_-e);t=Math.random()*t,this.log_("Trying to reconnect in "+t+"ms"),this.scheduleConnect_(t),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,this.reconnectDelay_*XA)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=new Date().getTime(),this.lastConnectionEstablishedTime_=null;let e=this.onDataMessage_.bind(this),t=this.onReady_.bind(this),i=this.onRealtimeDisconnect_.bind(this),s=this.id+":"+n.nextConnectionId_++,r=this.lastSessionId,o=!1,a=null,l=function(){a?a.close():(o=!0,i())},c=function(u){ae(a,"sendRequest call when we're not connected not allowed."),a.sendRequest(u)};this.realtime_={close:l,sendRequest:c};let h=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{let[u,d]=await Promise.all([this.authTokenProvider_.getToken(h),this.appCheckTokenProvider_.getToken(h)]);o?an("getToken() completed but was canceled"):(an("getToken() completed. Creating connection."),this.authToken_=u&&u.accessToken,this.appCheckToken_=d&&d.token,a=new Qp(s,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,t,i,f=>{An(f+" ("+this.repoInfo_.toString()+")"),this.interrupt(YA)},r))}catch(u){this.log_("Failed to get token: "+u),o||(this.repoInfo_.nodeAdmin&&An(u),l())}}}interrupt(e){an("Interrupting connection for reason: "+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(e){an("Resuming connection for reason: "+e),delete this.interruptReasons_[e],uu(this.interruptReasons_)&&(this.reconnectDelay_=sl,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(e){let t=e-new Date().getTime();this.onServerInfoUpdate_({serverTimeOffset:t})}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){let t=this.outstandingPuts_[e];t&&"h"in t.request&&t.queued&&(t.onComplete&&t.onComplete("disconnect"),delete this.outstandingPuts_[e],this.outstandingPutCount_--)}this.outstandingPutCount_===0&&(this.outstandingPuts_=[])}onListenRevoked_(e,t){let i;t?i=t.map(r=>Bm(r)).join("$"):i="default";let s=this.removeListen_(e,i);s&&s.onComplete&&s.onComplete("permission_denied")}removeListen_(e,t){let i=new gt(e).toString(),s;if(this.listens.has(i)){let r=this.listens.get(i);s=r.get(t),r.delete(t),r.size===0&&this.listens.delete(i)}else s=void 0;return s}onAuthRevoked_(e,t){an("Auth token revoked: "+e+"/"+t),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),(e==="invalid_token"||e==="permission_denied")&&(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=Wy&&(this.reconnectDelay_=Gy,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(e,t){an("App check token revoked: "+e+"/"+t),this.appCheckToken_=null,this.forceTokenRefresh_=!0,(e==="invalid_token"||e==="permission_denied")&&(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=Wy&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):"msg"in e&&console.log("FIREBASE: "+e.msg.replace(`
`,`
FIREBASE: `))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(let e of this.listens.values())for(let t of e.values())this.sendListen_(t);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){let e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete)}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e)}sendConnectStats_(){let e={},t="js";Ai()&&(this.repoInfo_.nodeAdmin?t="admin_node":t="node"),e["sdk."+t+"."+km.replace(/\./g,"-")]=1,vp()?e["framework.cordova"]=1:ty()&&(e["framework.reactnative"]=1),this.reportStats(e)}shouldReconnect_(){let e=Su.getInstance().currentlyOnline();return uu(this.interruptReasons_)&&e}};hr.nextPersistentConnectionId_=0;hr.nextConnectionId_=0;var st=class n{constructor(e,t){this.name=e,this.node=t}static Wrap(e,t){return new n(e,t)}};var Ro=class{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,t){let i=new st(Co,e),s=new st(Co,t);return this.compare(i,s)!==0}minPost(){return st.MIN}};var mu,Mu=class extends Ro{static get __EMPTY_NODE(){return mu}static set __EMPTY_NODE(e){mu=e}compare(e,t){return dr(e.name,t.name)}isDefinedOn(e){throw nr("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(e,t){return!1}minPost(){return st.MIN}maxPost(){return new st(cr,mu)}makePost(e,t){return ae(typeof e=="string","KeyIndex indexValue must always be a string."),new st(e,mu)}toString(){return".key"}},Ao=new Mu;var Eo=class{constructor(e,t,i,s,r=null){this.isReverse_=s,this.resultGenerator_=r,this.nodeStack_=[];let o=1;for(;!e.isEmpty();)if(e=e,o=t?i(e.key,t):1,s&&(o*=-1),o<0)this.isReverse_?e=e.left:e=e.right;else if(o===0){this.nodeStack_.push(e);break}else this.nodeStack_.push(e),this.isReverse_?e=e.right:e=e.left}getNext(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_.pop(),t;if(this.resultGenerator_?t=this.resultGenerator_(e.key,e.value):t={key:e.key,value:e.value},this.isReverse_)for(e=e.left;!e.isEmpty();)this.nodeStack_.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack_.push(e),e=e.left;return t}hasNext(){return this.nodeStack_.length>0}peek(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}},xn=class n{constructor(e,t,i,s,r){this.key=e,this.value=t,this.color=i??n.RED,this.left=s??Jn.EMPTY_NODE,this.right=r??Jn.EMPTY_NODE}copy(e,t,i,s,r){return new n(e??this.key,t??this.value,i??this.color,s??this.left,r??this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,i){let s=this,r=i(e,s.key);return r<0?s=s.copy(null,null,null,s.left.insert(e,t,i),null):r===0?s=s.copy(null,t,null,null,null):s=s.copy(null,null,null,null,s.right.insert(e,t,i)),s.fixUp_()}removeMin_(){if(this.left.isEmpty())return Jn.EMPTY_NODE;let e=this;return!e.left.isRed_()&&!e.left.left.isRed_()&&(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,t){let i,s;if(i=this,t(e,i.key)<0)!i.left.isEmpty()&&!i.left.isRed_()&&!i.left.left.isRed_()&&(i=i.moveRedLeft_()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed_()&&(i=i.rotateRight_()),!i.right.isEmpty()&&!i.right.isRed_()&&!i.right.left.isRed_()&&(i=i.moveRedRight_()),t(e,i.key)===0){if(i.right.isEmpty())return Jn.EMPTY_NODE;s=i.right.min_(),i=i.copy(s.key,s.value,null,null,i.right.removeMin_())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth_(){let e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");let e=this.left.check_();if(e!==this.right.check_())throw new Error("Black depths differ");return e+(this.isRed_()?0:1)}};xn.RED=!0;xn.BLACK=!1;var nm=class{copy(e,t,i,s,r){return this}insert(e,t,i){return new xn(e,t,null)}remove(e,t){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}},Jn=class n{constructor(e,t=n.EMPTY_NODE){this.comparator_=e,this.root_=t}insert(e,t){return new n(this.comparator_,this.root_.insert(e,t,this.comparator_).copy(null,null,xn.BLACK,null,null))}remove(e){return new n(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,xn.BLACK,null,null))}get(e){let t,i=this.root_;for(;!i.isEmpty();){if(t=this.comparator_(e,i.key),t===0)return i.value;t<0?i=i.left:t>0&&(i=i.right)}return null}getPredecessorKey(e){let t,i=this.root_,s=null;for(;!i.isEmpty();)if(t=this.comparator_(e,i.key),t===0){if(i.left.isEmpty())return s?s.key:null;for(i=i.left;!i.right.isEmpty();)i=i.right;return i.key}else t<0?i=i.left:t>0&&(s=i,i=i.right);throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new Eo(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,t){return new Eo(this.root_,e,this.comparator_,!1,t)}getReverseIteratorFrom(e,t){return new Eo(this.root_,e,this.comparator_,!0,t)}getReverseIterator(e){return new Eo(this.root_,null,this.comparator_,!0,e)}};Jn.EMPTY_NODE=new nm;function $A(n,e){return dr(n.name,e.name)}function Gm(n,e){return dr(n,e)}var im;function KA(n){im=n}var Nv=function(n){return typeof n=="number"?"number:"+mv(n):"string:"+n},Lv=function(n){if(n.isLeafNode()){let e=n.val();ae(typeof e=="string"||typeof e=="number"||typeof e=="object"&&Kn(e,".sv"),"Priority must be a string or number.")}else ae(n===im||n.isEmpty(),"priority of unexpected type.");ae(n===im||n.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};var Xy,ts=class n{static set __childrenNodeConstructor(e){Xy=e}static get __childrenNodeConstructor(){return Xy}constructor(e,t=n.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=t,this.lazyHash_=null,ae(this.value_!==void 0&&this.value_!==null,"LeafNode shouldn't be created with null/undefined value."),Lv(this.priorityNode_)}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(e){return new n(this.value_,e)}getImmediateChild(e){return e===".priority"?this.priorityNode_:n.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return it(e)?this:tt(e)===".priority"?this.priorityNode_:n.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(e,t){return null}updateImmediateChild(e,t){return e===".priority"?this.updatePriority(t):t.isEmpty()&&e!==".priority"?this:n.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,t).updatePriority(this.priorityNode_)}updateChild(e,t){let i=tt(e);return i===null?t:t.isEmpty()&&i!==".priority"?this:(ae(i!==".priority"||Cs(e)===1,".priority must be the last token in a path"),this.updateImmediateChild(i,n.__childrenNodeConstructor.EMPTY_NODE.updateChild(Rt(e),t)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(e,t){return!1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(this.lazyHash_===null){let e="";this.priorityNode_.isEmpty()||(e+="priority:"+Nv(this.priorityNode_.val())+":");let t=typeof this.value_;e+=t+":",t==="number"?e+=mv(this.value_):e+=this.value_,this.lazyHash_=fv(e)}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===n.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof n.__childrenNodeConstructor?-1:(ae(e.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(e))}compareToLeafNode_(e){let t=typeof e.value_,i=typeof this.value_,s=n.VALUE_TYPE_ORDER.indexOf(t),r=n.VALUE_TYPE_ORDER.indexOf(i);return ae(s>=0,"Unknown leaf type: "+t),ae(r>=0,"Unknown leaf type: "+i),s===r?i==="object"?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:r-s}withIndex(){return this}isIndexed(){return!0}equals(e){if(e===this)return!0;if(e.isLeafNode()){let t=e;return this.value_===t.value_&&this.priorityNode_.equals(t.priorityNode_)}else return!1}};ts.VALUE_TYPE_ORDER=["object","boolean","number","string"];var Ov,Fv;function ZA(n){Ov=n}function JA(n){Fv=n}var sm=class extends Ro{compare(e,t){let i=e.node.getPriority(),s=t.node.getPriority(),r=i.compareTo(s);return r===0?dr(e.name,t.name):r}isDefinedOn(e){return!e.getPriority().isEmpty()}indexedValueChanged(e,t){return!e.getPriority().equals(t.getPriority())}minPost(){return st.MIN}maxPost(){return new st(cr,new ts("[PRIORITY-POST]",Fv))}makePost(e,t){let i=Ov(e);return new st(t,new ts("[PRIORITY-POST]",i))}toString(){return".priority"}},Ot=new sm;var jA=Math.log(2),rm=class{constructor(e){let t=r=>parseInt(Math.log(r)/jA,10),i=r=>parseInt(Array(r+1).join("1"),2);this.count=t(e+1),this.current_=this.count-1;let s=i(this.count);this.bits_=e+1&s}nextBitIsOne(){let e=!(this.bits_&1<<this.current_);return this.current_--,e}},wu=function(n,e,t,i){n.sort(e);let s=function(l,c){let h=c-l,u,d;if(h===0)return null;if(h===1)return u=n[l],d=t?t(u):u,new xn(d,u.node,xn.BLACK,null,null);{let f=parseInt(h/2,10)+l,m=s(l,f),_=s(f+1,c);return u=n[f],d=t?t(u):u,new xn(d,u.node,xn.BLACK,m,_)}},r=function(l){let c=null,h=null,u=n.length,d=function(m,_){let g=u-m,p=u;u-=m;let x=s(g+1,p),b=n[g],y=t?t(b):b;f(new xn(y,b.node,_,null,x))},f=function(m){c?(c.left=m,c=m):(h=m,c=m)};for(let m=0;m<l.count;++m){let _=l.nextBitIsOne(),g=Math.pow(2,l.count-(m+1));_?d(g,xn.BLACK):(d(g,xn.BLACK),d(g,xn.RED))}return h},o=new rm(n.length),a=r(o);return new Jn(i||e,a)};var kp,wo={},Io=class n{static get Default(){return ae(wo&&Ot,"ChildrenNode.ts has not been loaded"),kp=kp||new n({".priority":wo},{".priority":Ot}),kp}constructor(e,t){this.indexes_=e,this.indexSet_=t}get(e){let t=Ss(this.indexes_,e);if(!t)throw new Error("No index defined for "+e);return t instanceof Jn?t:null}hasIndex(e){return Kn(this.indexSet_,e.toString())}addIndex(e,t){ae(e!==Ao,"KeyIndex always exists and isn't meant to be added to the IndexMap.");let i=[],s=!1,r=t.getIterator(st.Wrap),o=r.getNext();for(;o;)s=s||e.isDefinedOn(o.node),i.push(o),o=r.getNext();let a;s?a=wu(i,e.getCompare()):a=wo;let l=e.toString(),c={...this.indexSet_};c[l]=e;let h={...this.indexes_};return h[l]=a,new n(h,c)}addToIndexes(e,t){let i=ja(this.indexes_,(s,r)=>{let o=Ss(this.indexSet_,r);if(ae(o,"Missing index implementation for "+r),s===wo)if(o.isDefinedOn(e.node)){let a=[],l=t.getIterator(st.Wrap),c=l.getNext();for(;c;)c.name!==e.name&&a.push(c),c=l.getNext();return a.push(e),wu(a,o.getCompare())}else return wo;else{let a=t.get(e.name),l=s;return a&&(l=l.remove(new st(e.name,a))),l.insert(e,e.node)}});return new n(i,this.indexSet_)}removeFromIndexes(e,t){let i=ja(this.indexes_,s=>{if(s===wo)return s;{let r=t.get(e.name);return r?s.remove(new st(e.name,r)):s}});return new n(i,this.indexSet_)}};var rl,Xe=class n{static get EMPTY_NODE(){return rl||(rl=new n(new Jn(Gm),null,Io.Default))}constructor(e,t,i){this.children_=e,this.priorityNode_=t,this.indexMap_=i,this.lazyHash_=null,this.priorityNode_&&Lv(this.priorityNode_),this.children_.isEmpty()&&ae(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority")}isLeafNode(){return!1}getPriority(){return this.priorityNode_||rl}updatePriority(e){return this.children_.isEmpty()?this:new n(this.children_,e,this.indexMap_)}getImmediateChild(e){if(e===".priority")return this.getPriority();{let t=this.children_.get(e);return t===null?rl:t}}getChild(e){let t=tt(e);return t===null?this:this.getImmediateChild(t).getChild(Rt(e))}hasChild(e){return this.children_.get(e)!==null}updateImmediateChild(e,t){if(ae(t,"We should always be passing snapshot nodes"),e===".priority")return this.updatePriority(t);{let i=new st(e,t),s,r;t.isEmpty()?(s=this.children_.remove(e),r=this.indexMap_.removeFromIndexes(i,this.children_)):(s=this.children_.insert(e,t),r=this.indexMap_.addToIndexes(i,this.children_));let o=s.isEmpty()?rl:this.priorityNode_;return new n(s,o,r)}}updateChild(e,t){let i=tt(e);if(i===null)return t;{ae(tt(e)!==".priority"||Cs(e)===1,".priority must be the last token in a path");let s=this.getImmediateChild(i).updateChild(Rt(e),t);return this.updateImmediateChild(i,s)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;let t={},i=0,s=0,r=!0;if(this.forEachChild(Ot,(o,a)=>{t[o]=a.val(e),i++,r&&n.INTEGER_REGEXP_.test(o)?s=Math.max(s,Number(o)):r=!1}),!e&&r&&s<2*i){let o=[];for(let a in t)o[a]=t[a];return o}else return e&&!this.getPriority().isEmpty()&&(t[".priority"]=this.getPriority().val()),t}hash(){if(this.lazyHash_===null){let e="";this.getPriority().isEmpty()||(e+="priority:"+Nv(this.getPriority().val())+":"),this.forEachChild(Ot,(t,i)=>{let s=i.hash();s!==""&&(e+=":"+t+":"+s)}),this.lazyHash_=e===""?"":fv(e)}return this.lazyHash_}getPredecessorChildName(e,t,i){let s=this.resolveIndex_(i);if(s){let r=s.getPredecessorKey(new st(e,t));return r?r.name:null}else return this.children_.getPredecessorKey(e)}getFirstChildName(e){let t=this.resolveIndex_(e);if(t){let i=t.minKey();return i&&i.name}else return this.children_.minKey()}getFirstChild(e){let t=this.getFirstChildName(e);return t?new st(t,this.children_.get(t)):null}getLastChildName(e){let t=this.resolveIndex_(e);if(t){let i=t.maxKey();return i&&i.name}else return this.children_.maxKey()}getLastChild(e){let t=this.getLastChildName(e);return t?new st(t,this.children_.get(t)):null}forEachChild(e,t){let i=this.resolveIndex_(e);return i?i.inorderTraversal(s=>t(s.name,s.node)):this.children_.inorderTraversal(t)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,t){let i=this.resolveIndex_(t);if(i)return i.getIteratorFrom(e,s=>s);{let s=this.children_.getIteratorFrom(e.name,st.Wrap),r=s.peek();for(;r!=null&&t.compare(r,e)<0;)s.getNext(),r=s.peek();return s}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,t){let i=this.resolveIndex_(t);if(i)return i.getReverseIteratorFrom(e,s=>s);{let s=this.children_.getReverseIteratorFrom(e.name,st.Wrap),r=s.peek();for(;r!=null&&t.compare(r,e)>0;)s.getNext(),r=s.peek();return s}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===xl?-1:0}withIndex(e){if(e===Ao||this.indexMap_.hasIndex(e))return this;{let t=this.indexMap_.addIndex(e,this.children_);return new n(this.children_,this.priorityNode_,t)}}isIndexed(e){return e===Ao||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return!0;if(e.isLeafNode())return!1;{let t=e;if(this.getPriority().equals(t.getPriority()))if(this.children_.count()===t.children_.count()){let i=this.getIterator(Ot),s=t.getIterator(Ot),r=i.getNext(),o=s.getNext();for(;r&&o;){if(r.name!==o.name||!r.node.equals(o.node))return!1;r=i.getNext(),o=s.getNext()}return r===null&&o===null}else return!1;else return!1}}resolveIndex_(e){return e===Ao?null:this.indexMap_.get(e.toString())}};Xe.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;var om=class extends Xe{constructor(){super(new Jn(Gm),Xe.EMPTY_NODE,Io.Default)}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return Xe.EMPTY_NODE}isEmpty(){return!1}},xl=new om;Object.defineProperties(st,{MIN:{value:new st(Co,Xe.EMPTY_NODE)},MAX:{value:new st(cr,xl)}});Mu.__EMPTY_NODE=Xe.EMPTY_NODE;ts.__childrenNodeConstructor=Xe;KA(xl);JA(xl);var QA=!0;function Gt(n,e=null){if(n===null)return Xe.EMPTY_NODE;if(typeof n=="object"&&".priority"in n&&(e=n[".priority"]),ae(e===null||typeof e=="string"||typeof e=="number"||typeof e=="object"&&".sv"in e,"Invalid priority type found: "+typeof e),typeof n=="object"&&".value"in n&&n[".value"]!==null&&(n=n[".value"]),typeof n!="object"||".sv"in n){let t=n;return new ts(t,Gt(e))}if(!(n instanceof Array)&&QA){let t=[],i=!1;if(fn(n,(o,a)=>{if(o.substring(0,1)!=="."){let l=Gt(a);l.isEmpty()||(i=i||!l.getPriority().isEmpty(),t.push(new st(o,l)))}}),t.length===0)return Xe.EMPTY_NODE;let r=wu(t,$A,o=>o.name,Gm);if(i){let o=wu(t,Ot.getCompare());return new Xe(r,Gt(e),new Io({".priority":o},{".priority":Ot}))}else return new Xe(r,Gt(e),Io.Default)}else{let t=Xe.EMPTY_NODE;return fn(n,(i,s)=>{if(Kn(n,i)&&i.substring(0,1)!=="."){let r=Gt(s);(r.isLeafNode()||!r.isEmpty())&&(t=t.updateImmediateChild(i,r))}}),t.updatePriority(Gt(e))}}ZA(Gt);var am=class extends Ro{constructor(e){super(),this.indexPath_=e,ae(!it(e)&&tt(e)!==".priority","Can't create PathIndex with empty path or .priority key")}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return!e.getChild(this.indexPath_).isEmpty()}compare(e,t){let i=this.extractChild(e.node),s=this.extractChild(t.node),r=i.compareTo(s);return r===0?dr(e.name,t.name):r}makePost(e,t){let i=Gt(e),s=Xe.EMPTY_NODE.updateChild(this.indexPath_,i);return new st(t,s)}maxPost(){let e=Xe.EMPTY_NODE.updateChild(this.indexPath_,xl);return new st(cr,e)}toString(){return ul(this.indexPath_,0).join("/")}};var lm=class extends Ro{compare(e,t){let i=e.node.compareTo(t.node);return i===0?dr(e.name,t.name):i}isDefinedOn(e){return!0}indexedValueChanged(e,t){return!e.equals(t)}minPost(){return st.MIN}maxPost(){return st.MAX}makePost(e,t){let i=Gt(e);return new st(t,i)}toString(){return".value"}},eC=new lm;function Uv(n){return{type:"value",snapshotNode:n}}function Po(n,e){return{type:"child_added",snapshotNode:e,childName:n}}function dl(n,e){return{type:"child_removed",snapshotNode:e,childName:n}}function fl(n,e,t){return{type:"child_changed",snapshotNode:e,childName:n,oldSnap:t}}function tC(n,e){return{type:"child_moved",snapshotNode:e,childName:n}}var pl=class{constructor(e){this.index_=e}updateChild(e,t,i,s,r,o){ae(e.isIndexed(this.index_),"A node must be indexed if only a child is updated");let a=e.getImmediateChild(t);return a.getChild(s).equals(i.getChild(s))&&a.isEmpty()===i.isEmpty()||(o!=null&&(i.isEmpty()?e.hasChild(t)?o.trackChildChange(dl(t,a)):ae(e.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):a.isEmpty()?o.trackChildChange(Po(t,i)):o.trackChildChange(fl(t,i,a))),e.isLeafNode()&&i.isEmpty())?e:e.updateImmediateChild(t,i).withIndex(this.index_)}updateFullNode(e,t,i){return i!=null&&(e.isLeafNode()||e.forEachChild(Ot,(s,r)=>{t.hasChild(s)||i.trackChildChange(dl(s,r))}),t.isLeafNode()||t.forEachChild(Ot,(s,r)=>{if(e.hasChild(s)){let o=e.getImmediateChild(s);o.equals(r)||i.trackChildChange(fl(s,r,o))}else i.trackChildChange(Po(s,r))})),t.withIndex(this.index_)}updatePriority(e,t){return e.isEmpty()?Xe.EMPTY_NODE:e.updatePriority(t)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}};var Eu=class n{constructor(e){this.indexedFilter_=new pl(e.getIndex()),this.index_=e.getIndex(),this.startPost_=n.getStartPost_(e),this.endPost_=n.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){let t=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,i=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return t&&i}updateChild(e,t,i,s,r,o){return this.matches(new st(t,i))||(i=Xe.EMPTY_NODE),this.indexedFilter_.updateChild(e,t,i,s,r,o)}updateFullNode(e,t,i){t.isLeafNode()&&(t=Xe.EMPTY_NODE);let s=t.withIndex(this.index_);s=s.updatePriority(Xe.EMPTY_NODE);let r=this;return t.forEachChild(Ot,(o,a)=>{r.matches(new st(o,a))||(s=s.updateImmediateChild(o,Xe.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(e,s,i)}updatePriority(e,t){return e}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){let t=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),t)}else return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){let t=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),t)}else return e.getIndex().maxPost()}};var cm=class{constructor(e){this.withinDirectionalStart=t=>this.reverse_?this.withinEndPost(t):this.withinStartPost(t),this.withinDirectionalEnd=t=>this.reverse_?this.withinStartPost(t):this.withinEndPost(t),this.withinStartPost=t=>{let i=this.index_.compare(this.rangedFilter_.getStartPost(),t);return this.startIsInclusive_?i<=0:i<0},this.withinEndPost=t=>{let i=this.index_.compare(t,this.rangedFilter_.getEndPost());return this.endIsInclusive_?i<=0:i<0},this.rangedFilter_=new Eu(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}updateChild(e,t,i,s,r,o){return this.rangedFilter_.matches(new st(t,i))||(i=Xe.EMPTY_NODE),e.getImmediateChild(t).equals(i)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,t,i,s,r,o):this.fullLimitUpdateChild_(e,t,i,r,o)}updateFullNode(e,t,i){let s;if(t.isLeafNode()||t.isEmpty())s=Xe.EMPTY_NODE.withIndex(this.index_);else if(this.limit_*2<t.numChildren()&&t.isIndexed(this.index_)){s=Xe.EMPTY_NODE.withIndex(this.index_);let r;this.reverse_?r=t.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):r=t.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let o=0;for(;r.hasNext()&&o<this.limit_;){let a=r.getNext();if(this.withinDirectionalStart(a))if(this.withinDirectionalEnd(a))s=s.updateImmediateChild(a.name,a.node),o++;else break;else continue}}else{s=t.withIndex(this.index_),s=s.updatePriority(Xe.EMPTY_NODE);let r;this.reverse_?r=s.getReverseIterator(this.index_):r=s.getIterator(this.index_);let o=0;for(;r.hasNext();){let a=r.getNext();o<this.limit_&&this.withinDirectionalStart(a)&&this.withinDirectionalEnd(a)?o++:s=s.updateImmediateChild(a.name,Xe.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,s,i)}updatePriority(e,t){return e}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,t,i,s,r){let o;if(this.reverse_){let u=this.index_.getCompare();o=(d,f)=>u(f,d)}else o=this.index_.getCompare();let a=e;ae(a.numChildren()===this.limit_,"");let l=new st(t,i),c=this.reverse_?a.getFirstChild(this.index_):a.getLastChild(this.index_),h=this.rangedFilter_.matches(l);if(a.hasChild(t)){let u=a.getImmediateChild(t),d=s.getChildAfterChild(this.index_,c,this.reverse_);for(;d!=null&&(d.name===t||a.hasChild(d.name));)d=s.getChildAfterChild(this.index_,d,this.reverse_);let f=d==null?1:o(d,l);if(h&&!i.isEmpty()&&f>=0)return r?.trackChildChange(fl(t,i,u)),a.updateImmediateChild(t,i);{r?.trackChildChange(dl(t,u));let _=a.updateImmediateChild(t,Xe.EMPTY_NODE);return d!=null&&this.rangedFilter_.matches(d)?(r?.trackChildChange(Po(d.name,d.node)),_.updateImmediateChild(d.name,d.node)):_}}else return i.isEmpty()?e:h&&o(c,l)>=0?(r!=null&&(r.trackChildChange(dl(c.name,c.node)),r.trackChildChange(Po(t,i))),a.updateImmediateChild(t,i).updateImmediateChild(c.name,Xe.EMPTY_NODE)):e}};var hm=class n{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=Ot}hasStart(){return this.startSet_}isViewFromLeft(){return this.viewFrom_===""?this.startSet_:this.viewFrom_==="l"}getIndexStartValue(){return ae(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return ae(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:Co}hasEnd(){return this.endSet_}getIndexEndValue(){return ae(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return ae(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:cr}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&this.viewFrom_!==""}getLimit(){return ae(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===Ot}copy(){let e=new n;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}};function nC(n){return n.loadsAllData()?new pl(n.getIndex()):n.hasLimit()?new cm(n):new Eu(n)}function qy(n){let e={};if(n.isDefault())return e;let t;if(n.index_===Ot?t="$priority":n.index_===eC?t="$value":n.index_===Ao?t="$key":(ae(n.index_ instanceof am,"Unrecognized index type!"),t=n.index_.toString()),e.orderBy=$t(t),n.startSet_){let i=n.startAfterSet_?"startAfter":"startAt";e[i]=$t(n.indexStartValue_),n.startNameSet_&&(e[i]+=","+$t(n.indexStartName_))}if(n.endSet_){let i=n.endBeforeSet_?"endBefore":"endAt";e[i]=$t(n.indexEndValue_),n.endNameSet_&&(e[i]+=","+$t(n.indexEndName_))}return n.limitSet_&&(n.isViewFromLeft()?e.limitToFirst=n.limit_:e.limitToLast=n.limit_),e}function Yy(n){let e={};if(n.startSet_&&(e.sp=n.indexStartValue_,n.startNameSet_&&(e.sn=n.indexStartName_),e.sin=!n.startAfterSet_),n.endSet_&&(e.ep=n.indexEndValue_,n.endNameSet_&&(e.en=n.indexEndName_),e.ein=!n.endBeforeSet_),n.limitSet_){e.l=n.limit_;let t=n.viewFrom_;t===""&&(n.isViewFromLeft()?t="l":t="r"),e.vf=t}return n.index_!==Ot&&(e.i=n.index_.toString()),e}var um=class n extends xu{reportStats(e){throw new Error("Method not implemented.")}static getListenId_(e,t){return t!==void 0?"tag$"+t:(ae(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}constructor(e,t,i,s){super(),this.repoInfo_=e,this.onDataUpdate_=t,this.authTokenProvider_=i,this.appCheckTokenProvider_=s,this.log_=vl("p:rest:"),this.listens_={}}listen(e,t,i,s){let r=e._path.toString();this.log_("Listen called for "+r+" "+e._queryIdentifier);let o=n.getListenId_(e,i),a={};this.listens_[o]=a;let l=qy(e._queryParams);this.restRequest_(r+".json",l,(c,h)=>{let u=h;if(c===404&&(u=null,c=null),c===null&&this.onDataUpdate_(r,u,!1,i),Ss(this.listens_,o)===a){let d;c?c===401?d="permission_denied":d="rest_error:"+c:d="ok",s(d,null)}})}unlisten(e,t){let i=n.getListenId_(e,t);delete this.listens_[i]}get(e){let t=qy(e._queryParams),i=e._path.toString(),s=new Tn;return this.restRequest_(i+".json",t,(r,o)=>{let a=o;r===404&&(a=null,r=null),r===null?(this.onDataUpdate_(i,a,!1,null),s.resolve(a)):s.reject(new Error(a))}),s.promise}refreshAuthToken(e){}restRequest_(e,t={},i){return t.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([s,r])=>{s&&s.accessToken&&(t.auth=s.accessToken),r&&r.token&&(t.ac=r.token);let o=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+ay(t);this.log_("Sending REST request for "+o);let a=new XMLHttpRequest;a.onreadystatechange=()=>{if(i&&a.readyState===4){this.log_("REST Response for "+o+" received. status:",a.status,"response:",a.responseText);let l=null;if(a.status>=200&&a.status<300){try{l=bo(a.responseText)}catch{An("Failed to parse JSON response for "+o+": "+a.responseText)}i(null,l)}else a.status!==401&&a.status!==404&&An("Got unsuccessful REST response for "+o+" Status: "+a.status),i(a.status);i=null}},a.open("GET",o,!0),a.send()})}};var dm=class{constructor(){this.rootNode_=Xe.EMPTY_NODE}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,t){this.rootNode_=this.rootNode_.updateChild(e,t)}};function Tu(){return{value:null,children:new Map}}function ko(n,e,t){if(it(e))n.value=t,n.children.clear();else if(n.value!==null)n.value=n.value.updateChild(e,t);else{let i=tt(e);n.children.has(i)||n.children.set(i,Tu());let s=n.children.get(i);e=Rt(e),ko(s,e,t)}}function fm(n,e){if(it(e))return n.value=null,n.children.clear(),!0;if(n.value!==null){if(n.value.isLeafNode())return!1;{let t=n.value;return n.value=null,t.forEachChild(Ot,(i,s)=>{ko(n,new gt(i),s)}),fm(n,e)}}else if(n.children.size>0){let t=tt(e);return e=Rt(e),n.children.has(t)&&fm(n.children.get(t),e)&&n.children.delete(t),n.children.size===0}else return!0}function pm(n,e,t){n.value!==null?t(e,n.value):iC(n,(i,s)=>{let r=new gt(e.toString()+"/"+i);pm(s,r,t)})}function iC(n,e){n.children.forEach((t,i)=>{e(i,t)})}var mm=class{constructor(e){this.collection_=e,this.last_=null}get(){let e=this.collection_.get(),t={...e};return this.last_&&fn(this.last_,(i,s)=>{t[i]=t[i]-s}),this.last_=e,t}};var $y=10*1e3,sC=30*1e3,rC=300*1e3,gm=class{constructor(e,t){this.server_=t,this.statsToReport_={},this.statsListener_=new mm(e);let i=$y+(sC-$y)*Math.random();al(this.reportStats_.bind(this),Math.floor(i))}reportStats_(){let e=this.statsListener_.get(),t={},i=!1;fn(e,(s,r)=>{r>0&&Kn(this.statsToReport_,s)&&(t[s]=r,i=!0)}),i&&this.server_.reportStats(t),al(this.reportStats_.bind(this),Math.floor(Math.random()*2*rC))}};var di;(function(n){n[n.OVERWRITE=0]="OVERWRITE",n[n.MERGE=1]="MERGE",n[n.ACK_USER_WRITE=2]="ACK_USER_WRITE",n[n.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"})(di||(di={}));function kv(){return{fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}function Wm(){return{fromUser:!1,fromServer:!0,queryId:null,tagged:!1}}function Xm(n){return{fromUser:!1,fromServer:!0,queryId:n,tagged:!0}}var _m=class n{constructor(e,t,i){this.path=e,this.affectedTree=t,this.revert=i,this.type=di.ACK_USER_WRITE,this.source=kv()}operationForChild(e){if(it(this.path)){if(this.affectedTree.value!=null)return ae(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{let t=this.affectedTree.subtree(new gt(e));return new n(mt(),t,this.revert)}}else return ae(tt(this.path)===e,"operationForChild called for unrelated child."),new n(Rt(this.path),this.affectedTree,this.revert)}};var Au=class n{constructor(e,t){this.source=e,this.path=t,this.type=di.LISTEN_COMPLETE}operationForChild(e){return it(this.path)?new n(this.source,mt()):new n(this.source,Rt(this.path))}};var Do=class n{constructor(e,t,i){this.source=e,this.path=t,this.snap=i,this.type=di.OVERWRITE}operationForChild(e){return it(this.path)?new n(this.source,mt(),this.snap.getImmediateChild(e)):new n(this.source,Rt(this.path),this.snap)}};var Cu=class n{constructor(e,t,i){this.source=e,this.path=t,this.children=i,this.type=di.MERGE}operationForChild(e){if(it(this.path)){let t=this.children.subtree(new gt(e));return t.isEmpty()?null:t.value?new Do(this.source,mt(),t.value):new n(this.source,mt(),t)}else return ae(tt(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new n(this.source,Rt(this.path),this.children)}toString(){return"Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}};var Ii=class{constructor(e,t,i){this.node_=e,this.fullyInitialized_=t,this.filtered_=i}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(it(e))return this.isFullyInitialized()&&!this.filtered_;let t=tt(e);return this.isCompleteForChild(t)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}};var ym=class{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex()}};function oC(n,e,t,i){let s=[],r=[];return e.forEach(o=>{o.type==="child_changed"&&n.index_.indexedValueChanged(o.oldSnap,o.snapshotNode)&&r.push(tC(o.childName,o.snapshotNode))}),ol(n,s,"child_removed",e,i,t),ol(n,s,"child_added",e,i,t),ol(n,s,"child_moved",r,i,t),ol(n,s,"child_changed",e,i,t),ol(n,s,"value",e,i,t),s}function ol(n,e,t,i,s,r){let o=i.filter(a=>a.type===t);o.sort((a,l)=>lC(n,a,l)),o.forEach(a=>{let l=aC(n,a,r);s.forEach(c=>{c.respondsTo(a.type)&&e.push(c.createEvent(l,n.query_))})})}function aC(n,e,t){return e.type==="value"||e.type==="child_removed"||(e.prevName=t.getPredecessorChildName(e.childName,e.snapshotNode,n.index_)),e}function lC(n,e,t){if(e.childName==null||t.childName==null)throw nr("Should only compare child_ events.");let i=new st(e.childName,e.snapshotNode),s=new st(t.childName,t.snapshotNode);return n.index_.compare(i,s)}function Wu(n,e){return{eventCache:n,serverCache:e}}function ll(n,e,t,i){return Wu(new Ii(e,t,i),n.serverCache)}function Bv(n,e,t,i){return Wu(n.eventCache,new Ii(e,t,i))}function Ru(n){return n.eventCache.isFullyInitialized()?n.eventCache.getNode():null}function ur(n){return n.serverCache.isFullyInitialized()?n.serverCache.getNode():null}var Bp,cC=()=>(Bp||(Bp=new Jn(uA)),Bp),Cn=class n{static fromObject(e){let t=new n(null);return fn(e,(i,s)=>{t=t.set(new gt(i),s)}),t}constructor(e,t=cC()){this.value=e,this.children=t}isEmpty(){return this.value===null&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,t){if(this.value!=null&&t(this.value))return{path:mt(),value:this.value};if(it(e))return null;{let i=tt(e),s=this.children.get(i);if(s!==null){let r=s.findRootMostMatchingPathAndValue(Rt(e),t);return r!=null?{path:Wt(new gt(i),r.path),value:r.value}:null}else return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,()=>!0)}subtree(e){if(it(e))return this;{let t=tt(e),i=this.children.get(t);return i!==null?i.subtree(Rt(e)):new n(null)}}set(e,t){if(it(e))return new n(t,this.children);{let i=tt(e),r=(this.children.get(i)||new n(null)).set(Rt(e),t),o=this.children.insert(i,r);return new n(this.value,o)}}remove(e){if(it(e))return this.children.isEmpty()?new n(null):new n(null,this.children);{let t=tt(e),i=this.children.get(t);if(i){let s=i.remove(Rt(e)),r;return s.isEmpty()?r=this.children.remove(t):r=this.children.insert(t,s),this.value===null&&r.isEmpty()?new n(null):new n(this.value,r)}else return this}}get(e){if(it(e))return this.value;{let t=tt(e),i=this.children.get(t);return i?i.get(Rt(e)):null}}setTree(e,t){if(it(e))return t;{let i=tt(e),r=(this.children.get(i)||new n(null)).setTree(Rt(e),t),o;return r.isEmpty()?o=this.children.remove(i):o=this.children.insert(i,r),new n(this.value,o)}}fold(e){return this.fold_(mt(),e)}fold_(e,t){let i={};return this.children.inorderTraversal((s,r)=>{i[s]=r.fold_(Wt(e,s),t)}),t(e,this.value,i)}findOnPath(e,t){return this.findOnPath_(e,mt(),t)}findOnPath_(e,t,i){let s=this.value?i(t,this.value):!1;if(s)return s;if(it(e))return null;{let r=tt(e),o=this.children.get(r);return o?o.findOnPath_(Rt(e),Wt(t,r),i):null}}foreachOnPath(e,t){return this.foreachOnPath_(e,mt(),t)}foreachOnPath_(e,t,i){if(it(e))return this;{this.value&&i(t,this.value);let s=tt(e),r=this.children.get(s);return r?r.foreachOnPath_(Rt(e),Wt(t,s),i):new n(null)}}foreach(e){this.foreach_(mt(),e)}foreach_(e,t){this.children.inorderTraversal((i,s)=>{s.foreach_(Wt(e,i),t)}),this.value&&t(e,this.value)}foreachChild(e){this.children.inorderTraversal((t,i)=>{i.value&&e(t,i.value)})}};var fi=class n{constructor(e){this.writeTree_=e}static empty(){return new n(new Cn(null))}};function cl(n,e,t){if(it(e))return new fi(new Cn(t));{let i=n.writeTree_.findRootMostValueAndPath(e);if(i!=null){let s=i.path,r=i.value,o=bn(s,e);return r=r.updateChild(o,t),new fi(n.writeTree_.set(s,r))}else{let s=new Cn(t),r=n.writeTree_.setTree(e,s);return new fi(r)}}}function Ky(n,e,t){let i=n;return fn(t,(s,r)=>{i=cl(i,Wt(e,s),r)}),i}function Zy(n,e){if(it(e))return fi.empty();{let t=n.writeTree_.setTree(e,new Cn(null));return new fi(t)}}function vm(n,e){return fr(n,e)!=null}function fr(n,e){let t=n.writeTree_.findRootMostValueAndPath(e);return t!=null?n.writeTree_.get(t.path).getChild(bn(t.path,e)):null}function Jy(n){let e=[],t=n.writeTree_.value;return t!=null?t.isLeafNode()||t.forEachChild(Ot,(i,s)=>{e.push(new st(i,s))}):n.writeTree_.children.inorderTraversal((i,s)=>{s.value!=null&&e.push(new st(i,s.value))}),e}function Ts(n,e){if(it(e))return n;{let t=fr(n,e);return t!=null?new fi(new Cn(t)):new fi(n.writeTree_.subtree(e))}}function xm(n){return n.writeTree_.isEmpty()}function No(n,e){return zv(mt(),n.writeTree_,e)}function zv(n,e,t){if(e.value!=null)return t.updateChild(n,e.value);{let i=null;return e.children.inorderTraversal((s,r)=>{s===".priority"?(ae(r.value!==null,"Priority writes must always be leaf nodes"),i=r.value):t=zv(Wt(n,s),r,t)}),!t.getChild(n).isEmpty()&&i!==null&&(t=t.updateChild(Wt(n,".priority"),i)),t}}function Xu(n,e){return Wv(e,n)}function hC(n,e,t,i,s){ae(i>n.lastWriteId,"Stacking an older write on top of newer ones"),s===void 0&&(s=!0),n.allWrites.push({path:e,snap:t,writeId:i,visible:s}),s&&(n.visibleWrites=cl(n.visibleWrites,e,t)),n.lastWriteId=i}function uC(n,e){for(let t=0;t<n.allWrites.length;t++){let i=n.allWrites[t];if(i.writeId===e)return i}return null}function dC(n,e){let t=n.allWrites.findIndex(a=>a.writeId===e);ae(t>=0,"removeWrite called with nonexistent writeId.");let i=n.allWrites[t];n.allWrites.splice(t,1);let s=i.visible,r=!1,o=n.allWrites.length-1;for(;s&&o>=0;){let a=n.allWrites[o];a.visible&&(o>=t&&fC(a,i.path)?s=!1:Zn(i.path,a.path)&&(r=!0)),o--}if(s){if(r)return pC(n),!0;if(i.snap)n.visibleWrites=Zy(n.visibleWrites,i.path);else{let a=i.children;fn(a,l=>{n.visibleWrites=Zy(n.visibleWrites,Wt(i.path,l))})}return!0}else return!1}function fC(n,e){if(n.snap)return Zn(n.path,e);for(let t in n.children)if(n.children.hasOwnProperty(t)&&Zn(Wt(n.path,t),e))return!0;return!1}function pC(n){n.visibleWrites=Vv(n.allWrites,mC,mt()),n.allWrites.length>0?n.lastWriteId=n.allWrites[n.allWrites.length-1].writeId:n.lastWriteId=-1}function mC(n){return n.visible}function Vv(n,e,t){let i=fi.empty();for(let s=0;s<n.length;++s){let r=n[s];if(e(r)){let o=r.path,a;if(r.snap)Zn(t,o)?(a=bn(t,o),i=cl(i,a,r.snap)):Zn(o,t)&&(a=bn(o,t),i=cl(i,mt(),r.snap.getChild(a)));else if(r.children){if(Zn(t,o))a=bn(t,o),i=Ky(i,a,r.children);else if(Zn(o,t))if(a=bn(o,t),it(a))i=Ky(i,mt(),r.children);else{let l=Ss(r.children,tt(a));if(l){let c=l.getChild(Rt(a));i=cl(i,mt(),c)}}}else throw nr("WriteRecord should have .snap or .children")}}return i}function Hv(n,e,t,i,s){if(!i&&!s){let r=fr(n.visibleWrites,e);if(r!=null)return r;{let o=Ts(n.visibleWrites,e);if(xm(o))return t;if(t==null&&!vm(o,mt()))return null;{let a=t||Xe.EMPTY_NODE;return No(o,a)}}}else{let r=Ts(n.visibleWrites,e);if(!s&&xm(r))return t;if(!s&&t==null&&!vm(r,mt()))return null;{let o=function(c){return(c.visible||s)&&(!i||!~i.indexOf(c.writeId))&&(Zn(c.path,e)||Zn(e,c.path))},a=Vv(n.allWrites,o,e),l=t||Xe.EMPTY_NODE;return No(a,l)}}}function gC(n,e,t){let i=Xe.EMPTY_NODE,s=fr(n.visibleWrites,e);if(s)return s.isLeafNode()||s.forEachChild(Ot,(r,o)=>{i=i.updateImmediateChild(r,o)}),i;if(t){let r=Ts(n.visibleWrites,e);return t.forEachChild(Ot,(o,a)=>{let l=No(Ts(r,new gt(o)),a);i=i.updateImmediateChild(o,l)}),Jy(r).forEach(o=>{i=i.updateImmediateChild(o.name,o.node)}),i}else{let r=Ts(n.visibleWrites,e);return Jy(r).forEach(o=>{i=i.updateImmediateChild(o.name,o.node)}),i}}function _C(n,e,t,i,s){ae(i||s,"Either existingEventSnap or existingServerSnap must exist");let r=Wt(e,t);if(vm(n.visibleWrites,r))return null;{let o=Ts(n.visibleWrites,r);return xm(o)?s.getChild(t):No(o,s.getChild(t))}}function yC(n,e,t,i){let s=Wt(e,t),r=fr(n.visibleWrites,s);if(r!=null)return r;if(i.isCompleteForChild(t)){let o=Ts(n.visibleWrites,s);return No(o,i.getNode().getImmediateChild(t))}else return null}function vC(n,e){return fr(n.visibleWrites,e)}function xC(n,e,t,i,s,r,o){let a,l=Ts(n.visibleWrites,e),c=fr(l,mt());if(c!=null)a=c;else if(t!=null)a=No(l,t);else return[];if(a=a.withIndex(o),!a.isEmpty()&&!a.isLeafNode()){let h=[],u=o.getCompare(),d=r?a.getReverseIteratorFrom(i,o):a.getIteratorFrom(i,o),f=d.getNext();for(;f&&h.length<s;)u(f,i)!==0&&h.push(f),f=d.getNext();return h}else return[]}function bC(){return{visibleWrites:fi.empty(),allWrites:[],lastWriteId:-1}}function Iu(n,e,t,i){return Hv(n.writeTree,n.treePath,e,t,i)}function qm(n,e){return gC(n.writeTree,n.treePath,e)}function jy(n,e,t,i){return _C(n.writeTree,n.treePath,e,t,i)}function Pu(n,e){return vC(n.writeTree,Wt(n.treePath,e))}function SC(n,e,t,i,s,r){return xC(n.writeTree,n.treePath,e,t,i,s,r)}function Ym(n,e,t){return yC(n.writeTree,n.treePath,e,t)}function Gv(n,e){return Wv(Wt(n.treePath,e),n.writeTree)}function Wv(n,e){return{treePath:n,writeTree:e}}var bm=class{constructor(){this.changeMap=new Map}trackChildChange(e){let t=e.type,i=e.childName;ae(t==="child_added"||t==="child_changed"||t==="child_removed","Only child changes supported for tracking"),ae(i!==".priority","Only non-priority child changes can be tracked.");let s=this.changeMap.get(i);if(s){let r=s.type;if(t==="child_added"&&r==="child_removed")this.changeMap.set(i,fl(i,e.snapshotNode,s.snapshotNode));else if(t==="child_removed"&&r==="child_added")this.changeMap.delete(i);else if(t==="child_removed"&&r==="child_changed")this.changeMap.set(i,dl(i,s.oldSnap));else if(t==="child_changed"&&r==="child_added")this.changeMap.set(i,Po(i,e.snapshotNode));else if(t==="child_changed"&&r==="child_changed")this.changeMap.set(i,fl(i,e.snapshotNode,s.oldSnap));else throw nr("Illegal combination of changes: "+e+" occurred after "+s)}else this.changeMap.set(i,e)}getChanges(){return Array.from(this.changeMap.values())}};var Sm=class{getCompleteChild(e){return null}getChildAfterChild(e,t,i){return null}},Xv=new Sm,ml=class{constructor(e,t,i=null){this.writes_=e,this.viewCache_=t,this.optCompleteServerCache_=i}getCompleteChild(e){let t=this.viewCache_.eventCache;if(t.isCompleteForChild(e))return t.getNode().getImmediateChild(e);{let i=this.optCompleteServerCache_!=null?new Ii(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return Ym(this.writes_,e,i)}}getChildAfterChild(e,t,i){let s=this.optCompleteServerCache_!=null?this.optCompleteServerCache_:ur(this.viewCache_),r=SC(this.writes_,s,t,1,i,e);return r.length===0?null:r[0]}};function MC(n){return{filter:n}}function wC(n,e){ae(e.eventCache.getNode().isIndexed(n.filter.getIndex()),"Event snap not indexed"),ae(e.serverCache.getNode().isIndexed(n.filter.getIndex()),"Server snap not indexed")}function EC(n,e,t,i,s){let r=new bm,o,a;if(t.type===di.OVERWRITE){let c=t;c.source.fromUser?o=Mm(n,e,c.path,c.snap,i,s,r):(ae(c.source.fromServer,"Unknown source."),a=c.source.tagged||e.serverCache.isFiltered()&&!it(c.path),o=Du(n,e,c.path,c.snap,i,s,a,r))}else if(t.type===di.MERGE){let c=t;c.source.fromUser?o=AC(n,e,c.path,c.children,i,s,r):(ae(c.source.fromServer,"Unknown source."),a=c.source.tagged||e.serverCache.isFiltered(),o=wm(n,e,c.path,c.children,i,s,a,r))}else if(t.type===di.ACK_USER_WRITE){let c=t;c.revert?o=IC(n,e,c.path,i,s,r):o=CC(n,e,c.path,c.affectedTree,i,s,r)}else if(t.type===di.LISTEN_COMPLETE)o=RC(n,e,t.path,i,r);else throw nr("Unknown operation type: "+t.type);let l=r.getChanges();return TC(e,o,l),{viewCache:o,changes:l}}function TC(n,e,t){let i=e.eventCache;if(i.isFullyInitialized()){let s=i.getNode().isLeafNode()||i.getNode().isEmpty(),r=Ru(n);(t.length>0||!n.eventCache.isFullyInitialized()||s&&!i.getNode().equals(r)||!i.getNode().getPriority().equals(r.getPriority()))&&t.push(Uv(Ru(e)))}}function qv(n,e,t,i,s,r){let o=e.eventCache;if(Pu(i,t)!=null)return e;{let a,l;if(it(t))if(ae(e.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),e.serverCache.isFiltered()){let c=ur(e),h=c instanceof Xe?c:Xe.EMPTY_NODE,u=qm(i,h);a=n.filter.updateFullNode(e.eventCache.getNode(),u,r)}else{let c=Iu(i,ur(e));a=n.filter.updateFullNode(e.eventCache.getNode(),c,r)}else{let c=tt(t);if(c===".priority"){ae(Cs(t)===1,"Can't have a priority with additional path components");let h=o.getNode();l=e.serverCache.getNode();let u=jy(i,t,h,l);u!=null?a=n.filter.updatePriority(h,u):a=o.getNode()}else{let h=Rt(t),u;if(o.isCompleteForChild(c)){l=e.serverCache.getNode();let d=jy(i,t,o.getNode(),l);d!=null?u=o.getNode().getImmediateChild(c).updateChild(h,d):u=o.getNode().getImmediateChild(c)}else u=Ym(i,c,e.serverCache);u!=null?a=n.filter.updateChild(o.getNode(),c,u,h,s,r):a=o.getNode()}}return ll(e,a,o.isFullyInitialized()||it(t),n.filter.filtersNodes())}}function Du(n,e,t,i,s,r,o,a){let l=e.serverCache,c,h=o?n.filter:n.filter.getIndexedFilter();if(it(t))c=h.updateFullNode(l.getNode(),i,null);else if(h.filtersNodes()&&!l.isFiltered()){let f=l.getNode().updateChild(t,i);c=h.updateFullNode(l.getNode(),f,null)}else{let f=tt(t);if(!l.isCompleteForPath(t)&&Cs(t)>1)return e;let m=Rt(t),g=l.getNode().getImmediateChild(f).updateChild(m,i);f===".priority"?c=h.updatePriority(l.getNode(),g):c=h.updateChild(l.getNode(),f,g,m,Xv,null)}let u=Bv(e,c,l.isFullyInitialized()||it(t),h.filtersNodes()),d=new ml(s,u,r);return qv(n,u,t,s,d,a)}function Mm(n,e,t,i,s,r,o){let a=e.eventCache,l,c,h=new ml(s,e,r);if(it(t))c=n.filter.updateFullNode(e.eventCache.getNode(),i,o),l=ll(e,c,!0,n.filter.filtersNodes());else{let u=tt(t);if(u===".priority")c=n.filter.updatePriority(e.eventCache.getNode(),i),l=ll(e,c,a.isFullyInitialized(),a.isFiltered());else{let d=Rt(t),f=a.getNode().getImmediateChild(u),m;if(it(d))m=i;else{let _=h.getCompleteChild(u);_!=null?Vm(d)===".priority"&&_.getChild(Pv(d)).isEmpty()?m=_:m=_.updateChild(d,i):m=Xe.EMPTY_NODE}if(f.equals(m))l=e;else{let _=n.filter.updateChild(a.getNode(),u,m,d,h,o);l=ll(e,_,a.isFullyInitialized(),n.filter.filtersNodes())}}}return l}function Qy(n,e){return n.eventCache.isCompleteForChild(e)}function AC(n,e,t,i,s,r,o){let a=e;return i.foreach((l,c)=>{let h=Wt(t,l);Qy(e,tt(h))&&(a=Mm(n,a,h,c,s,r,o))}),i.foreach((l,c)=>{let h=Wt(t,l);Qy(e,tt(h))||(a=Mm(n,a,h,c,s,r,o))}),a}function ev(n,e,t){return t.foreach((i,s)=>{e=e.updateChild(i,s)}),e}function wm(n,e,t,i,s,r,o,a){if(e.serverCache.getNode().isEmpty()&&!e.serverCache.isFullyInitialized())return e;let l=e,c;it(t)?c=i:c=new Cn(null).setTree(t,i);let h=e.serverCache.getNode();return c.children.inorderTraversal((u,d)=>{if(h.hasChild(u)){let f=e.serverCache.getNode().getImmediateChild(u),m=ev(n,f,d);l=Du(n,l,new gt(u),m,s,r,o,a)}}),c.children.inorderTraversal((u,d)=>{let f=!e.serverCache.isCompleteForChild(u)&&d.value===null;if(!h.hasChild(u)&&!f){let m=e.serverCache.getNode().getImmediateChild(u),_=ev(n,m,d);l=Du(n,l,new gt(u),_,s,r,o,a)}}),l}function CC(n,e,t,i,s,r,o){if(Pu(s,t)!=null)return e;let a=e.serverCache.isFiltered(),l=e.serverCache;if(i.value!=null){if(it(t)&&l.isFullyInitialized()||l.isCompleteForPath(t))return Du(n,e,t,l.getNode().getChild(t),s,r,a,o);if(it(t)){let c=new Cn(null);return l.getNode().forEachChild(Ao,(h,u)=>{c=c.set(new gt(h),u)}),wm(n,e,t,c,s,r,a,o)}else return e}else{let c=new Cn(null);return i.foreach((h,u)=>{let d=Wt(t,h);l.isCompleteForPath(d)&&(c=c.set(h,l.getNode().getChild(d)))}),wm(n,e,t,c,s,r,a,o)}}function RC(n,e,t,i,s){let r=e.serverCache,o=Bv(e,r.getNode(),r.isFullyInitialized()||it(t),r.isFiltered());return qv(n,o,t,i,Xv,s)}function IC(n,e,t,i,s,r){let o;if(Pu(i,t)!=null)return e;{let a=new ml(i,e,s),l=e.eventCache.getNode(),c;if(it(t)||tt(t)===".priority"){let h;if(e.serverCache.isFullyInitialized())h=Iu(i,ur(e));else{let u=e.serverCache.getNode();ae(u instanceof Xe,"serverChildren would be complete if leaf node"),h=qm(i,u)}h=h,c=n.filter.updateFullNode(l,h,r)}else{let h=tt(t),u=Ym(i,h,e.serverCache);u==null&&e.serverCache.isCompleteForChild(h)&&(u=l.getImmediateChild(h)),u!=null?c=n.filter.updateChild(l,h,u,Rt(t),a,r):e.eventCache.getNode().hasChild(h)?c=n.filter.updateChild(l,h,Xe.EMPTY_NODE,Rt(t),a,r):c=l,c.isEmpty()&&e.serverCache.isFullyInitialized()&&(o=Iu(i,ur(e)),o.isLeafNode()&&(c=n.filter.updateFullNode(c,o,r)))}return o=e.serverCache.isFullyInitialized()||Pu(i,mt())!=null,ll(e,c,o,n.filter.filtersNodes())}}var Em=class{constructor(e,t){this.query_=e,this.eventRegistrations_=[];let i=this.query_._queryParams,s=new pl(i.getIndex()),r=nC(i);this.processor_=MC(r);let o=t.serverCache,a=t.eventCache,l=s.updateFullNode(Xe.EMPTY_NODE,o.getNode(),null),c=r.updateFullNode(Xe.EMPTY_NODE,a.getNode(),null),h=new Ii(l,o.isFullyInitialized(),s.filtersNodes()),u=new Ii(c,a.isFullyInitialized(),r.filtersNodes());this.viewCache_=Wu(u,h),this.eventGenerator_=new ym(this.query_)}get query(){return this.query_}};function PC(n){return n.viewCache_.serverCache.getNode()}function DC(n){return Ru(n.viewCache_)}function NC(n,e){let t=ur(n.viewCache_);return t&&(n.query._queryParams.loadsAllData()||!it(e)&&!t.getImmediateChild(tt(e)).isEmpty())?t.getChild(e):null}function tv(n){return n.eventRegistrations_.length===0}function LC(n,e){n.eventRegistrations_.push(e)}function nv(n,e,t){let i=[];if(t){ae(e==null,"A cancel should cancel all event registrations.");let s=n.query._path;n.eventRegistrations_.forEach(r=>{let o=r.createCancelEvent(t,s);o&&i.push(o)})}if(e){let s=[];for(let r=0;r<n.eventRegistrations_.length;++r){let o=n.eventRegistrations_[r];if(!o.matches(e))s.push(o);else if(e.hasAnyCallback()){s=s.concat(n.eventRegistrations_.slice(r+1));break}}n.eventRegistrations_=s}else n.eventRegistrations_=[];return i}function iv(n,e,t,i){e.type===di.MERGE&&e.source.queryId!==null&&(ae(ur(n.viewCache_),"We should always have a full cache before handling merges"),ae(Ru(n.viewCache_),"Missing event cache, even though we have a server cache"));let s=n.viewCache_,r=EC(n.processor_,s,e,t,i);return wC(n.processor_,r.viewCache),ae(r.viewCache.serverCache.isFullyInitialized()||!s.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),n.viewCache_=r.viewCache,Yv(n,r.changes,r.viewCache.eventCache.getNode(),null)}function OC(n,e){let t=n.viewCache_.eventCache,i=[];return t.getNode().isLeafNode()||t.getNode().forEachChild(Ot,(r,o)=>{i.push(Po(r,o))}),t.isFullyInitialized()&&i.push(Uv(t.getNode())),Yv(n,i,t.getNode(),e)}function Yv(n,e,t,i){let s=i?[i]:n.eventRegistrations_;return oC(n.eventGenerator_,e,t,s)}var Nu,Lu=class{constructor(){this.views=new Map}};function FC(n){ae(!Nu,"__referenceConstructor has already been defined"),Nu=n}function UC(){return ae(Nu,"Reference.ts has not been loaded"),Nu}function kC(n){return n.views.size===0}function $m(n,e,t,i){let s=e.source.queryId;if(s!==null){let r=n.views.get(s);return ae(r!=null,"SyncTree gave us an op for an invalid query."),iv(r,e,t,i)}else{let r=[];for(let o of n.views.values())r=r.concat(iv(o,e,t,i));return r}}function $v(n,e,t,i,s){let r=e._queryIdentifier,o=n.views.get(r);if(!o){let a=Iu(t,s?i:null),l=!1;a?l=!0:i instanceof Xe?(a=qm(t,i),l=!1):(a=Xe.EMPTY_NODE,l=!1);let c=Wu(new Ii(a,l,!1),new Ii(i,s,!1));return new Em(e,c)}return o}function BC(n,e,t,i,s,r){let o=$v(n,e,i,s,r);return n.views.has(e._queryIdentifier)||n.views.set(e._queryIdentifier,o),LC(o,t),OC(o,t)}function zC(n,e,t,i){let s=e._queryIdentifier,r=[],o=[],a=Rs(n);if(s==="default")for(let[l,c]of n.views.entries())o=o.concat(nv(c,t,i)),tv(c)&&(n.views.delete(l),c.query._queryParams.loadsAllData()||r.push(c.query));else{let l=n.views.get(s);l&&(o=o.concat(nv(l,t,i)),tv(l)&&(n.views.delete(s),l.query._queryParams.loadsAllData()||r.push(l.query)))}return a&&!Rs(n)&&r.push(new(UC())(e._repo,e._path)),{removed:r,events:o}}function Kv(n){let e=[];for(let t of n.views.values())t.query._queryParams.loadsAllData()||e.push(t);return e}function As(n,e){let t=null;for(let i of n.views.values())t=t||NC(i,e);return t}function Zv(n,e){if(e._queryParams.loadsAllData())return qu(n);{let i=e._queryIdentifier;return n.views.get(i)}}function Jv(n,e){return Zv(n,e)!=null}function Rs(n){return qu(n)!=null}function qu(n){for(let e of n.views.values())if(e.query._queryParams.loadsAllData())return e;return null}var Ou;function VC(n){ae(!Ou,"__referenceConstructor has already been defined"),Ou=n}function HC(){return ae(Ou,"Reference.ts has not been loaded"),Ou}var GC=1,Fu=class{constructor(e){this.listenProvider_=e,this.syncPointTree_=new Cn(null),this.pendingWriteTree_=bC(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map}};function Km(n,e,t,i,s){return hC(n.pendingWriteTree_,e,t,i,s),s?Sl(n,new Do(kv(),e,t)):[]}function ar(n,e,t=!1){let i=uC(n.pendingWriteTree_,e);if(dC(n.pendingWriteTree_,e)){let r=new Cn(null);return i.snap!=null?r=r.set(mt(),!0):fn(i.children,o=>{r=r.set(new gt(o),!0)}),Sl(n,new _m(i.path,r,t))}else return[]}function bl(n,e,t){return Sl(n,new Do(Wm(),e,t))}function WC(n,e,t){let i=Cn.fromObject(t);return Sl(n,new Cu(Wm(),e,i))}function XC(n,e){return Sl(n,new Au(Wm(),e))}function qC(n,e,t){let i=Zm(n,t);if(i){let s=Jm(i),r=s.path,o=s.queryId,a=bn(r,e),l=new Au(Xm(o),a);return jm(n,r,l)}else return[]}function Uu(n,e,t,i,s=!1){let r=e._path,o=n.syncPointTree_.get(r),a=[];if(o&&(e._queryIdentifier==="default"||Jv(o,e))){let l=zC(o,e,t,i);kC(o)&&(n.syncPointTree_=n.syncPointTree_.remove(r));let c=l.removed;if(a=l.events,!s){let h=c.findIndex(d=>d._queryParams.loadsAllData())!==-1,u=n.syncPointTree_.findOnPath(r,(d,f)=>Rs(f));if(h&&!u){let d=n.syncPointTree_.subtree(r);if(!d.isEmpty()){let f=KC(d);for(let m=0;m<f.length;++m){let _=f[m],g=_.query,p=tx(n,_);n.listenProvider_.startListening(hl(g),gl(n,g),p.hashFn,p.onComplete)}}}!u&&c.length>0&&!i&&(h?n.listenProvider_.stopListening(hl(e),null):c.forEach(d=>{let f=n.queryToTagMap.get($u(d));n.listenProvider_.stopListening(hl(d),f)}))}ZC(n,c)}return a}function jv(n,e,t,i){let s=Zm(n,i);if(s!=null){let r=Jm(s),o=r.path,a=r.queryId,l=bn(o,e),c=new Do(Xm(a),l,t);return jm(n,o,c)}else return[]}function YC(n,e,t,i){let s=Zm(n,i);if(s){let r=Jm(s),o=r.path,a=r.queryId,l=bn(o,e),c=Cn.fromObject(t),h=new Cu(Xm(a),l,c);return jm(n,o,h)}else return[]}function Tm(n,e,t,i=!1){let s=e._path,r=null,o=!1;n.syncPointTree_.foreachOnPath(s,(d,f)=>{let m=bn(d,s);r=r||As(f,m),o=o||Rs(f)});let a=n.syncPointTree_.get(s);a?(o=o||Rs(a),r=r||As(a,mt())):(a=new Lu,n.syncPointTree_=n.syncPointTree_.set(s,a));let l;r!=null?l=!0:(l=!1,r=Xe.EMPTY_NODE,n.syncPointTree_.subtree(s).foreachChild((f,m)=>{let _=As(m,mt());_&&(r=r.updateImmediateChild(f,_))}));let c=Jv(a,e);if(!c&&!e._queryParams.loadsAllData()){let d=$u(e);ae(!n.queryToTagMap.has(d),"View does not exist, but we have a tag");let f=JC();n.queryToTagMap.set(d,f),n.tagToQueryMap.set(f,d)}let h=Xu(n.pendingWriteTree_,s),u=BC(a,e,t,h,r,l);if(!c&&!o&&!i){let d=Zv(a,e);u=u.concat(jC(n,e,d))}return u}function Yu(n,e,t){let s=n.pendingWriteTree_,r=n.syncPointTree_.findOnPath(e,(o,a)=>{let l=bn(o,e),c=As(a,l);if(c)return c});return Hv(s,e,r,t,!0)}function $C(n,e){let t=e._path,i=null;n.syncPointTree_.foreachOnPath(t,(c,h)=>{let u=bn(c,t);i=i||As(h,u)});let s=n.syncPointTree_.get(t);s?i=i||As(s,mt()):(s=new Lu,n.syncPointTree_=n.syncPointTree_.set(t,s));let r=i!=null,o=r?new Ii(i,!0,!1):null,a=Xu(n.pendingWriteTree_,e._path),l=$v(s,e,a,r?o.getNode():Xe.EMPTY_NODE,r);return DC(l)}function Sl(n,e){return Qv(e,n.syncPointTree_,null,Xu(n.pendingWriteTree_,mt()))}function Qv(n,e,t,i){if(it(n.path))return ex(n,e,t,i);{let s=e.get(mt());t==null&&s!=null&&(t=As(s,mt()));let r=[],o=tt(n.path),a=n.operationForChild(o),l=e.children.get(o);if(l&&a){let c=t?t.getImmediateChild(o):null,h=Gv(i,o);r=r.concat(Qv(a,l,c,h))}return s&&(r=r.concat($m(s,n,i,t))),r}}function ex(n,e,t,i){let s=e.get(mt());t==null&&s!=null&&(t=As(s,mt()));let r=[];return e.children.inorderTraversal((o,a)=>{let l=t?t.getImmediateChild(o):null,c=Gv(i,o),h=n.operationForChild(o);h&&(r=r.concat(ex(h,a,l,c)))}),s&&(r=r.concat($m(s,n,i,t))),r}function tx(n,e){let t=e.query,i=gl(n,t);return{hashFn:()=>(PC(e)||Xe.EMPTY_NODE).hash(),onComplete:s=>{if(s==="ok")return i?qC(n,t._path,i):XC(n,t._path);{let r=QC(s,t);return Uu(n,t,null,r)}}}}function gl(n,e){let t=$u(e);return n.queryToTagMap.get(t)}function $u(n){return n._path.toString()+"$"+n._queryIdentifier}function Zm(n,e){return n.tagToQueryMap.get(e)}function Jm(n){let e=n.indexOf("$");return ae(e!==-1&&e<n.length-1,"Bad queryKey."),{queryId:n.substr(e+1),path:new gt(n.substr(0,e))}}function jm(n,e,t){let i=n.syncPointTree_.get(e);ae(i,"Missing sync point for query tag that we're tracking");let s=Xu(n.pendingWriteTree_,e);return $m(i,t,s,null)}function KC(n){return n.fold((e,t,i)=>{if(t&&Rs(t))return[qu(t)];{let s=[];return t&&(s=Kv(t)),fn(i,(r,o)=>{s=s.concat(o)}),s}})}function hl(n){return n._queryParams.loadsAllData()&&!n._queryParams.isDefault()?new(HC())(n._repo,n._path):n}function ZC(n,e){for(let t=0;t<e.length;++t){let i=e[t];if(!i._queryParams.loadsAllData()){let s=$u(i),r=n.queryToTagMap.get(s);n.queryToTagMap.delete(s),n.tagToQueryMap.delete(r)}}}function JC(){return GC++}function jC(n,e,t){let i=e._path,s=gl(n,e),r=tx(n,t),o=n.listenProvider_.startListening(hl(e),s,r.hashFn,r.onComplete),a=n.syncPointTree_.subtree(i);if(s)ae(!Rs(a.value),"If we're adding a query, it shouldn't be shadowed");else{let l=a.fold((c,h,u)=>{if(!it(c)&&h&&Rs(h))return[qu(h).query];{let d=[];return h&&(d=d.concat(Kv(h).map(f=>f.query))),fn(u,(f,m)=>{d=d.concat(m)}),d}});for(let c=0;c<l.length;++c){let h=l[c];n.listenProvider_.stopListening(hl(h),gl(n,h))}}return o}function QC(n,e){let t="Unknown Error";n==="too_big"?t="The data requested exceeds the maximum size that can be accessed with a single request.":n==="permission_denied"?t="Client doesn't have permission to access the desired data.":n==="unavailable"&&(t="The service is unavailable");let i=new Error(n+" at "+e._path.toString()+": "+t);return i.code=n.toUpperCase(),i}var Am=class n{constructor(e){this.node_=e}getImmediateChild(e){let t=this.node_.getImmediateChild(e);return new n(t)}node(){return this.node_}},Cm=class n{constructor(e,t){this.syncTree_=e,this.path_=t}getImmediateChild(e){let t=Wt(this.path_,e);return new n(this.syncTree_,t)}node(){return Yu(this.syncTree_,this.path_)}},e2=function(n){return n=n||{},n.timestamp=n.timestamp||new Date().getTime(),n},sv=function(n,e,t){if(!n||typeof n!="object")return n;if(ae(".sv"in n,"Unexpected leaf node or priority contents"),typeof n[".sv"]=="string")return t2(n[".sv"],e,t);if(typeof n[".sv"]=="object")return n2(n[".sv"],e);ae(!1,"Unexpected server value: "+JSON.stringify(n,null,2))},t2=function(n,e,t){if(n==="timestamp")return t.timestamp;ae(!1,"Unexpected server value: "+n)},n2=function(n,e,t){n.hasOwnProperty("increment")||ae(!1,"Unexpected server value: "+JSON.stringify(n,null,2));let i=n.increment;typeof i!="number"&&ae(!1,"Unexpected increment value: "+i);let s=e.node();if(ae(s!==null&&typeof s<"u","Expected ChildrenNode.EMPTY_NODE for nulls"),!s.isLeafNode())return i;let o=s.getValue();return typeof o!="number"?i:o+i},i2=function(n,e,t,i){return eg(e,new Cm(t,n),i)},Qm=function(n,e,t){return eg(n,new Am(e),t)};function eg(n,e,t){let i=n.getPriority().val(),s=sv(i,e.getImmediateChild(".priority"),t),r;if(n.isLeafNode()){let o=n,a=sv(o.getValue(),e,t);return a!==o.getValue()||s!==o.getPriority().val()?new ts(a,Gt(s)):n}else{let o=n;return r=o,s!==o.getPriority().val()&&(r=r.updatePriority(new ts(s))),o.forEachChild(Ot,(a,l)=>{let c=eg(l,e.getImmediateChild(a),t);c!==l&&(r=r.updateImmediateChild(a,c))}),r}}var _l=class{constructor(e="",t=null,i={children:{},childCount:0}){this.name=e,this.parent=t,this.node=i}};function Ku(n,e){let t=e instanceof gt?e:new gt(e),i=n,s=tt(t);for(;s!==null;){let r=Ss(i.node.children,s)||{children:{},childCount:0};i=new _l(s,i,r),t=Rt(t),s=tt(t)}return i}function pr(n){return n.node.value}function tg(n,e){n.node.value=e,Rm(n)}function nx(n){return n.node.childCount>0}function s2(n){return pr(n)===void 0&&!nx(n)}function Zu(n,e){fn(n.node.children,(t,i)=>{e(new _l(t,n,i))})}function ix(n,e,t,i){t&&e(n),Zu(n,s=>{ix(s,e,!0)})}function r2(n,e,t){let i=n.parent;for(;i!==null;){if(e(i))return!0;i=i.parent}return!1}function Ml(n){return new gt(n.parent===null?n.name:Ml(n.parent)+"/"+n.name)}function Rm(n){n.parent!==null&&o2(n.parent,n.name,n)}function o2(n,e,t){let i=s2(t),s=Kn(n.node.children,e);i&&s?(delete n.node.children[e],n.node.childCount--,Rm(n)):!i&&!s&&(n.node.children[e]=t.node,n.node.childCount++,Rm(n))}var a2=/[\[\].#$\/\u0000-\u001F\u007F]/,l2=/[\[\].#$\u0000-\u001F\u007F]/,zp=10*1024*1024,ng=function(n){return typeof n=="string"&&n.length!==0&&!a2.test(n)},sx=function(n){return typeof n=="string"&&n.length!==0&&!l2.test(n)},c2=function(n){return n&&(n=n.replace(/^\/*\.info(\/|$)/,"/")),sx(n)},ig=function(n){return n===null||typeof n=="string"||typeof n=="number"&&!Gu(n)||n&&typeof n=="object"&&Kn(n,".sv")},ku=function(n,e,t,i){i&&e===void 0||wl(ir(n,"value"),e,t)},wl=function(n,e,t){let i=t instanceof gt?new em(t,n):t;if(e===void 0)throw new Error(n+"contains undefined "+rr(i));if(typeof e=="function")throw new Error(n+"contains a function "+rr(i)+" with contents = "+e.toString());if(Gu(e))throw new Error(n+"contains "+e.toString()+" "+rr(i));if(typeof e=="string"&&e.length>zp/3&&Qa(e)>zp)throw new Error(n+"contains a string greater than "+zp+" utf8 bytes "+rr(i)+" ('"+e.substring(0,50)+"...')");if(e&&typeof e=="object"){let s=!1,r=!1;if(fn(e,(o,a)=>{if(o===".value")s=!0;else if(o!==".priority"&&o!==".sv"&&(r=!0,!ng(o)))throw new Error(n+" contains an invalid key ("+o+") "+rr(i)+`.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);HA(i,o),wl(n,a,i),GA(i)}),s&&r)throw new Error(n+' contains ".value" child '+rr(i)+" in addition to actual children.")}},h2=function(n,e){let t,i;for(t=0;t<e.length;t++){i=e[t];let r=ul(i);for(let o=0;o<r.length;o++)if(!(r[o]===".priority"&&o===r.length-1)){if(!ng(r[o]))throw new Error(n+"contains an invalid key ("+r[o]+") in path "+i.toString()+`. Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`)}}e.sort(VA);let s=null;for(t=0;t<e.length;t++){if(i=e[t],s!==null&&Zn(s,i))throw new Error(n+"contains a path "+s.toString()+" that is ancestor of another path "+i.toString());s=i}},u2=function(n,e,t,i){let s=ir(n,"values");if(!(e&&typeof e=="object")||Array.isArray(e))throw new Error(s+" must be an object containing the children to replace.");let r=[];fn(e,(o,a)=>{let l=new gt(o);if(wl(s,a,Wt(t,l)),Vm(l)===".priority"&&!ig(a))throw new Error(s+"contains an invalid value for '"+l.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");r.push(l)}),h2(s,r)},d2=function(n,e,t){if(Gu(e))throw new Error(ir(n,"priority")+"is "+e.toString()+", but must be a valid Firebase priority (a string, finite number, server value, or null).");if(!ig(e))throw new Error(ir(n,"priority")+"must be a valid Firebase priority (a string, finite number, server value, or null).")};var rx=function(n,e,t,i){if(!(i&&t===void 0)&&!sx(t))throw new Error(ir(n,e)+'was an invalid path = "'+t+`". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`)},f2=function(n,e,t,i){t&&(t=t.replace(/^\/*\.info(\/|$)/,"/")),rx(n,e,t,i)},ws=function(n,e){if(tt(e)===".info")throw new Error(n+" failed = Can't modify data under /.info/")},p2=function(n,e){let t=e.path.toString();if(typeof e.repoInfo.host!="string"||e.repoInfo.host.length===0||!ng(e.repoInfo.namespace)&&e.repoInfo.host.split(":")[0]!=="localhost"||t.length!==0&&!c2(t))throw new Error(ir(n,"url")+`must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`)};var Im=class{constructor(){this.eventLists_=[],this.recursionDepth_=0}};function sg(n,e){let t=null;for(let i=0;i<e.length;i++){let s=e[i],r=s.getPath();t!==null&&!Hm(r,t.path)&&(n.eventLists_.push(t),t=null),t===null&&(t={events:[],path:r}),t.events.push(s)}t&&n.eventLists_.push(t)}function ox(n,e,t){sg(n,t),ax(n,i=>Hm(i,e))}function pi(n,e,t){sg(n,t),ax(n,i=>Zn(i,e)||Zn(e,i))}function ax(n,e){n.recursionDepth_++;let t=!0;for(let i=0;i<n.eventLists_.length;i++){let s=n.eventLists_[i];if(s){let r=s.path;e(r)?(m2(n.eventLists_[i]),n.eventLists_[i]=null):t=!1}}t&&(n.eventLists_=[]),n.recursionDepth_--}function m2(n){for(let e=0;e<n.events.length;e++){let t=n.events[e];if(t!==null){n.events[e]=null;let i=t.getEventRunner();lr&&an("event: "+t.toString()),Uo(i)}}}var g2="repo_interrupt",_2=25,Pm=class{constructor(e,t,i,s){this.repoInfo_=e,this.forceRestClient_=t,this.authTokenProvider_=i,this.appCheckProvider_=s,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new Im,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=Tu(),this.transactionQueueTree_=new _l,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}};function y2(n,e,t){if(n.stats_=zm(n.repoInfo_),n.forceRestClient_||_A())n.server_=new um(n.repoInfo_,(i,s,r,o)=>{rv(n,i,s,r,o)},n.authTokenProvider_,n.appCheckProvider_),setTimeout(()=>ov(n,!0),0);else{if(typeof t<"u"&&t!==null){if(typeof t!="object")throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{$t(t)}catch(i){throw new Error("Invalid authOverride provided: "+i)}}n.persistentConnection_=new hr(n.repoInfo_,e,(i,s,r,o)=>{rv(n,i,s,r,o)},i=>{ov(n,i)},i=>{v2(n,i)},n.authTokenProvider_,n.appCheckProvider_,t),n.server_=n.persistentConnection_}n.authTokenProvider_.addTokenChangeListener(i=>{n.server_.refreshAuthToken(i)}),n.appCheckProvider_.addTokenChangeListener(i=>{n.server_.refreshAppCheckToken(i.token)}),n.statsReporter_=vA(n.repoInfo_,()=>new gm(n.stats_,n.server_)),n.infoData_=new dm,n.infoSyncTree_=new Fu({startListening:(i,s,r,o)=>{let a=[],l=n.infoData_.getNode(i._path);return l.isEmpty()||(a=bl(n.infoSyncTree_,i._path,l),setTimeout(()=>{o("ok")},0)),a},stopListening:()=>{}}),rg(n,"connected",!1),n.serverSyncTree_=new Fu({startListening:(i,s,r,o)=>(n.server_.listen(i,r,s,(a,l)=>{let c=o(a,l);pi(n.eventQueue_,i._path,c)}),[]),stopListening:(i,s)=>{n.server_.unlisten(i,s)}})}function lx(n){let t=n.infoData_.getNode(new gt(".info/serverTimeOffset")).val()||0;return new Date().getTime()+t}function Ju(n){return e2({timestamp:lx(n)})}function rv(n,e,t,i,s){n.dataUpdateCount++;let r=new gt(e);t=n.interceptServerDataCallback_?n.interceptServerDataCallback_(e,t):t;let o=[];if(s)if(i){let l=ja(t,c=>Gt(c));o=YC(n.serverSyncTree_,r,l,s)}else{let l=Gt(t);o=jv(n.serverSyncTree_,r,l,s)}else if(i){let l=ja(t,c=>Gt(c));o=WC(n.serverSyncTree_,r,l)}else{let l=Gt(t);o=bl(n.serverSyncTree_,r,l)}let a=r;o.length>0&&(a=Qu(n,r)),pi(n.eventQueue_,a,o)}function ov(n,e){rg(n,"connected",e),e===!1&&S2(n)}function v2(n,e){fn(e,(t,i)=>{rg(n,t,i)})}function rg(n,e,t){let i=new gt("/.info/"+e),s=Gt(t);n.infoData_.updateSnapshot(i,s);let r=bl(n.infoSyncTree_,i,s);pi(n.eventQueue_,i,r)}function og(n){return n.nextWriteId_++}function x2(n,e,t){let i=$C(n.serverSyncTree_,e);return i!=null?Promise.resolve(i):n.server_.get(e).then(s=>{let r=Gt(s).withIndex(e._queryParams.getIndex());Tm(n.serverSyncTree_,e,t,!0);let o;if(e._queryParams.loadsAllData())o=bl(n.serverSyncTree_,e._path,r);else{let a=gl(n.serverSyncTree_,e);o=jv(n.serverSyncTree_,e._path,r,a)}return pi(n.eventQueue_,e._path,o),Uu(n.serverSyncTree_,e,t,null,!0),r},s=>(El(n,"get for query "+$t(e)+" failed: "+s),Promise.reject(new Error(s))))}function b2(n,e,t,i,s){El(n,"set",{path:e.toString(),value:t,priority:i});let r=Ju(n),o=Gt(t,i),a=Yu(n.serverSyncTree_,e),l=Qm(o,a,r),c=og(n),h=Km(n.serverSyncTree_,e,l,c,!0);sg(n.eventQueue_,h),n.server_.put(e.toString(),o.val(!0),(d,f)=>{let m=d==="ok";m||An("set at "+e+" failed: "+d);let _=ar(n.serverSyncTree_,c,!m);pi(n.eventQueue_,e,_),Lo(n,s,d,f)});let u=dx(n,e);Qu(n,u),pi(n.eventQueue_,u,[])}function S2(n){El(n,"onDisconnectEvents");let e=Ju(n),t=Tu();pm(n.onDisconnect_,mt(),(s,r)=>{let o=i2(s,r,n.serverSyncTree_,e);ko(t,s,o)});let i=[];pm(t,mt(),(s,r)=>{i=i.concat(bl(n.serverSyncTree_,s,r));let o=dx(n,s);Qu(n,o)}),n.onDisconnect_=Tu(),pi(n.eventQueue_,mt(),i)}function M2(n,e,t){n.server_.onDisconnectCancel(e.toString(),(i,s)=>{i==="ok"&&fm(n.onDisconnect_,e),Lo(n,t,i,s)})}function av(n,e,t,i){let s=Gt(t);n.server_.onDisconnectPut(e.toString(),s.val(!0),(r,o)=>{r==="ok"&&ko(n.onDisconnect_,e,s),Lo(n,i,r,o)})}function w2(n,e,t,i,s){let r=Gt(t,i);n.server_.onDisconnectPut(e.toString(),r.val(!0),(o,a)=>{o==="ok"&&ko(n.onDisconnect_,e,r),Lo(n,s,o,a)})}function E2(n,e,t,i){if(uu(t)){an("onDisconnect().update() called with empty data.  Don't do anything."),Lo(n,i,"ok",void 0);return}n.server_.onDisconnectMerge(e.toString(),t,(s,r)=>{s==="ok"&&fn(t,(o,a)=>{let l=Gt(a);ko(n.onDisconnect_,Wt(e,o),l)}),Lo(n,i,s,r)})}function T2(n,e,t){let i;tt(e._path)===".info"?i=Tm(n.infoSyncTree_,e,t):i=Tm(n.serverSyncTree_,e,t),ox(n.eventQueue_,e._path,i)}function lv(n,e,t){let i;tt(e._path)===".info"?i=Uu(n.infoSyncTree_,e,t):i=Uu(n.serverSyncTree_,e,t),ox(n.eventQueue_,e._path,i)}function A2(n){n.persistentConnection_&&n.persistentConnection_.interrupt(g2)}function El(n,...e){let t="";n.persistentConnection_&&(t=n.persistentConnection_.id+":"),an(t,...e)}function Lo(n,e,t,i){e&&Uo(()=>{if(t==="ok")e(null);else{let s=(t||"error").toUpperCase(),r=s;i&&(r+=": "+i);let o=new Error(r);o.code=s,e(o)}})}function C2(n,e,t,i,s,r){El(n,"transaction on "+e);let o={path:e,update:t,onComplete:i,status:null,order:dv(),applyLocally:r,retryCount:0,unwatcher:s,abortReason:null,currentWriteId:null,currentInputSnapshot:null,currentOutputSnapshotRaw:null,currentOutputSnapshotResolved:null},a=ag(n,e,void 0);o.currentInputSnapshot=a;let l=o.update(a.val());if(l===void 0)o.unwatcher(),o.currentOutputSnapshotRaw=null,o.currentOutputSnapshotResolved=null,o.onComplete&&o.onComplete(null,!1,o.currentInputSnapshot);else{wl("transaction failed: Data returned ",l,o.path),o.status=0;let c=Ku(n.transactionQueueTree_,e),h=pr(c)||[];h.push(o),tg(c,h);let u;typeof l=="object"&&l!==null&&Kn(l,".priority")?(u=Ss(l,".priority"),ae(ig(u),"Invalid priority returned by transaction. Priority must be a valid string, finite number, server value, or null.")):u=(Yu(n.serverSyncTree_,e)||Xe.EMPTY_NODE).getPriority().val();let d=Ju(n),f=Gt(l,u),m=Qm(f,a,d);o.currentOutputSnapshotRaw=f,o.currentOutputSnapshotResolved=m,o.currentWriteId=og(n);let _=Km(n.serverSyncTree_,e,m,o.currentWriteId,o.applyLocally);pi(n.eventQueue_,e,_),ju(n,n.transactionQueueTree_)}}function ag(n,e,t){return Yu(n.serverSyncTree_,e,t)||Xe.EMPTY_NODE}function ju(n,e=n.transactionQueueTree_){if(e||ed(n,e),pr(e)){let t=hx(n,e);ae(t.length>0,"Sending zero length transaction queue"),t.every(s=>s.status===0)&&R2(n,Ml(e),t)}else nx(e)&&Zu(e,t=>{ju(n,t)})}function R2(n,e,t){let i=t.map(c=>c.currentWriteId),s=ag(n,e,i),r=s,o=s.hash();for(let c=0;c<t.length;c++){let h=t[c];ae(h.status===0,"tryToSendTransactionQueue_: items in queue should all be run."),h.status=1,h.retryCount++;let u=bn(e,h.path);r=r.updateChild(u,h.currentOutputSnapshotRaw)}let a=r.val(!0),l=e;n.server_.put(l.toString(),a,c=>{El(n,"transaction put response",{path:l.toString(),status:c});let h=[];if(c==="ok"){let u=[];for(let d=0;d<t.length;d++)t[d].status=2,h=h.concat(ar(n.serverSyncTree_,t[d].currentWriteId)),t[d].onComplete&&u.push(()=>t[d].onComplete(null,!0,t[d].currentOutputSnapshotResolved)),t[d].unwatcher();ed(n,Ku(n.transactionQueueTree_,e)),ju(n,n.transactionQueueTree_),pi(n.eventQueue_,e,h);for(let d=0;d<u.length;d++)Uo(u[d])}else{if(c==="datastale")for(let u=0;u<t.length;u++)t[u].status===3?t[u].status=4:t[u].status=0;else{An("transaction at "+l.toString()+" failed: "+c);for(let u=0;u<t.length;u++)t[u].status=4,t[u].abortReason=c}Qu(n,e)}},o)}function Qu(n,e){let t=cx(n,e),i=Ml(t),s=hx(n,t);return I2(n,s,i),i}function I2(n,e,t){if(e.length===0)return;let i=[],s=[],o=e.filter(a=>a.status===0).map(a=>a.currentWriteId);for(let a=0;a<e.length;a++){let l=e[a],c=bn(t,l.path),h=!1,u;if(ae(c!==null,"rerunTransactionsUnderNode_: relativePath should not be null."),l.status===4)h=!0,u=l.abortReason,s=s.concat(ar(n.serverSyncTree_,l.currentWriteId,!0));else if(l.status===0)if(l.retryCount>=_2)h=!0,u="maxretry",s=s.concat(ar(n.serverSyncTree_,l.currentWriteId,!0));else{let d=ag(n,l.path,o);l.currentInputSnapshot=d;let f=e[a].update(d.val());if(f!==void 0){wl("transaction failed: Data returned ",f,l.path);let m=Gt(f);typeof f=="object"&&f!=null&&Kn(f,".priority")||(m=m.updatePriority(d.getPriority()));let g=l.currentWriteId,p=Ju(n),x=Qm(m,d,p);l.currentOutputSnapshotRaw=m,l.currentOutputSnapshotResolved=x,l.currentWriteId=og(n),o.splice(o.indexOf(g),1),s=s.concat(Km(n.serverSyncTree_,l.path,x,l.currentWriteId,l.applyLocally)),s=s.concat(ar(n.serverSyncTree_,g,!0))}else h=!0,u="nodata",s=s.concat(ar(n.serverSyncTree_,l.currentWriteId,!0))}pi(n.eventQueue_,t,s),s=[],h&&(e[a].status=2,(function(d){setTimeout(d,Math.floor(0))})(e[a].unwatcher),e[a].onComplete&&(u==="nodata"?i.push(()=>e[a].onComplete(null,!1,e[a].currentInputSnapshot)):i.push(()=>e[a].onComplete(new Error(u),!1,null))))}ed(n,n.transactionQueueTree_);for(let a=0;a<i.length;a++)Uo(i[a]);ju(n,n.transactionQueueTree_)}function cx(n,e){let t,i=n.transactionQueueTree_;for(t=tt(e);t!==null&&pr(i)===void 0;)i=Ku(i,t),e=Rt(e),t=tt(e);return i}function hx(n,e){let t=[];return ux(n,e,t),t.sort((i,s)=>i.order-s.order),t}function ux(n,e,t){let i=pr(e);if(i)for(let s=0;s<i.length;s++)t.push(i[s]);Zu(e,s=>{ux(n,s,t)})}function ed(n,e){let t=pr(e);if(t){let i=0;for(let s=0;s<t.length;s++)t[s].status!==2&&(t[i]=t[s],i++);t.length=i,tg(e,t.length>0?t:void 0)}Zu(e,i=>{ed(n,i)})}function dx(n,e){let t=Ml(cx(n,e)),i=Ku(n.transactionQueueTree_,e);return r2(i,s=>{Vp(n,s)}),Vp(n,i),ix(i,s=>{Vp(n,s)}),t}function Vp(n,e){let t=pr(e);if(t){let i=[],s=[],r=-1;for(let o=0;o<t.length;o++)t[o].status===3?(ae(r===o-1,"All SENT_NEEDS_ABORT items should be at beginning of queue."),r=o):t[o].status===1?(ae(r===o-1,"All SENT items should be at beginning of queue."),r=o,t[o].status=3,t[o].abortReason="set"):(ae(t[o].status===0,"Unexpected transaction status in abort"),t[o].unwatcher(),s=s.concat(ar(n.serverSyncTree_,t[o].currentWriteId,!0)),t[o].onComplete&&i.push(t[o].onComplete.bind(null,new Error("set"),!1,null)));r===-1?tg(e,void 0):t.length=r+1,pi(n.eventQueue_,Ml(e),s);for(let o=0;o<i.length;o++)Uo(i[o])}}function P2(n){let e="",t=n.split("/");for(let i=0;i<t.length;i++)if(t[i].length>0){let s=t[i];try{s=decodeURIComponent(s.replace(/\+/g," "))}catch{}e+="/"+s}return e}function D2(n){let e={};n.charAt(0)==="?"&&(n=n.substring(1));for(let t of n.split("&")){if(t.length===0)continue;let i=t.split("=");i.length===2?e[decodeURIComponent(i[0])]=decodeURIComponent(i[1]):An(`Invalid query segment '${t}' in query '${n}'`)}return e}var cv=function(n,e){let t=N2(n),i=t.namespace;t.domain==="firebase.com"&&es(t.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),(!i||i==="undefined")&&t.domain!=="localhost"&&es("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),t.secure||cA();let s=t.scheme==="ws"||t.scheme==="wss";return{repoInfo:new _u(t.host,t.secure,i,s,e,"",i!==t.subdomain),path:new gt(t.pathString)}},N2=function(n){let e="",t="",i="",s="",r="",o=!0,a="https",l=443;if(typeof n=="string"){let c=n.indexOf("//");c>=0&&(a=n.substring(0,c-1),n=n.substring(c+2));let h=n.indexOf("/");h===-1&&(h=n.length);let u=n.indexOf("?");u===-1&&(u=n.length),e=n.substring(0,Math.min(h,u)),h<u&&(s=P2(n.substring(h,u)));let d=D2(n.substring(Math.min(n.length,u)));c=e.indexOf(":"),c>=0?(o=a==="https"||a==="wss",l=parseInt(e.substring(c+1),10)):c=e.length;let f=e.slice(0,c);if(f.toLowerCase()==="localhost")t="localhost";else if(f.split(".").length<=2)t=f;else{let m=e.indexOf(".");i=e.substring(0,m).toLowerCase(),t=e.substring(m+1),r=i}"ns"in d&&(r=d.ns)}return{host:e,port:l,domain:t,subdomain:i,secure:o,scheme:a,pathString:s,namespace:r}};var hv="-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz",L2=(function(){let n=0,e=[];return function(t){let i=t===n;n=t;let s,r=new Array(8);for(s=7;s>=0;s--)r[s]=hv.charAt(t%64),t=Math.floor(t/64);ae(t===0,"Cannot push at time == 0");let o=r.join("");if(i){for(s=11;s>=0&&e[s]===63;s--)e[s]=0;e[s]++}else for(s=0;s<12;s++)e[s]=Math.floor(Math.random()*64);for(s=0;s<12;s++)o+=hv.charAt(e[s]);return ae(o.length===20,"nextPushId: Length should be 20."),o}})();var Bu=class{constructor(e,t,i,s){this.eventType=e,this.eventRegistration=t,this.snapshot=i,this.prevName=s}getPath(){let e=this.snapshot.ref;return this.eventType==="value"?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+$t(this.snapshot.exportVal())}},zu=class{constructor(e,t,i){this.eventRegistration=e,this.error=t,this.path=i}getPath(){return this.path}getEventType(){return"cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}};var Vu=class{constructor(e,t){this.snapshotCallback=e,this.cancelCallback=t}onValue(e,t){this.snapshotCallback.call(null,e,t)}onCancel(e){return ae(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,e)}get hasCancelCallback(){return!!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||this.snapshotCallback.userCallback!==void 0&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}};var Dm=class{constructor(e,t){this._repo=e,this._path=t}cancel(){let e=new Tn;return M2(this._repo,this._path,e.wrapCallback(()=>{})),e.promise}remove(){ws("OnDisconnect.remove",this._path);let e=new Tn;return av(this._repo,this._path,null,e.wrapCallback(()=>{})),e.promise}set(e){ws("OnDisconnect.set",this._path),ku("OnDisconnect.set",e,this._path,!1);let t=new Tn;return av(this._repo,this._path,e,t.wrapCallback(()=>{})),t.promise}setWithPriority(e,t){ws("OnDisconnect.setWithPriority",this._path),ku("OnDisconnect.setWithPriority",e,this._path,!1),d2("OnDisconnect.setWithPriority",t);let i=new Tn;return w2(this._repo,this._path,e,t,i.wrapCallback(()=>{})),i.promise}update(e){ws("OnDisconnect.update",this._path),u2("OnDisconnect.update",e,this._path);let t=new Tn;return E2(this._repo,this._path,e,t.wrapCallback(()=>{})),t.promise}};var Nm=class n{constructor(e,t,i,s){this._repo=e,this._path=t,this._queryParams=i,this._orderByCalled=s}get key(){return it(this._path)?null:Vm(this._path)}get ref(){return new mi(this._repo,this._path)}get _queryIdentifier(){let e=Yy(this._queryParams),t=Bm(e);return t==="{}"?"default":t}get _queryObject(){return Yy(this._queryParams)}isEqual(e){if(e=Ci(e),!(e instanceof n))return!1;let t=this._repo===e._repo,i=Hm(this._path,e._path),s=this._queryIdentifier===e._queryIdentifier;return t&&i&&s}toJSON(){return this.toString()}toString(){return this._repo.toString()+zA(this._path)}};var mi=class n extends Nm{constructor(e,t){super(e,t,new hm,!1)}get parent(){let e=Pv(this._path);return e===null?null:new n(this._repo,e)}get root(){let e=this;for(;e.parent!==null;)e=e.parent;return e}},Oo=class n{constructor(e,t,i){this._node=e,this.ref=t,this._index=i}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(e){let t=new gt(e),i=Fo(this.ref,e);return new n(this._node.getChild(t),i,Ot)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(e){return this._node.isLeafNode()?!1:!!this._node.forEachChild(this._index,(i,s)=>e(new n(s,Fo(this.ref,i),Ot)))}hasChild(e){let t=new gt(e);return!this._node.getChild(t).isEmpty()}hasChildren(){return this._node.isLeafNode()?!1:!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}};function mr(n,e){return n=Ci(n),n._checkNotDeleted("ref"),e!==void 0?Fo(n._root,e):n._root}function Fo(n,e){return n=Ci(n),tt(n._path)===null?f2("child","path",e,!1):rx("child","path",e,!1),new mi(n._repo,Wt(n._path,e))}function lg(n){return n=Ci(n),new Dm(n._repo,n._path)}function fx(n,e){n=Ci(n),ws("push",n._path),ku("push",e,n._path,!0);let t=lx(n._repo),i=L2(t),s=Fo(n,i),r=Fo(n,i),o;return e!=null?o=gr(r,e).then(()=>r):o=Promise.resolve(r),s.then=o.then.bind(o),s.catch=o.then.bind(o,void 0),s}function Tl(n){return ws("remove",n._path),gr(n,null)}function gr(n,e){n=Ci(n),ws("set",n._path),ku("set",e,n._path,!1);let t=new Tn;return b2(n._repo,n._path,e,null,t.wrapCallback(()=>{})),t.promise}function cg(n){n=Ci(n);let e=new Vu(()=>{}),t=new Hu(e);return x2(n._repo,n,t).then(i=>new Oo(i,new mi(n._repo,n._path),n._queryParams.getIndex()))}var Hu=class n{constructor(e){this.callbackContext=e}respondsTo(e){return e==="value"}createEvent(e,t){let i=t._queryParams.getIndex();return new Bu("value",this,new Oo(e.snapshotNode,new mi(t._repo,t._path),i))}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,t){return this.callbackContext.hasCancelCallback?new zu(this,e,t):null}matches(e){return e instanceof n?!e.callbackContext||!this.callbackContext?!0:e.callbackContext.matches(this.callbackContext):!1}hasAnyCallback(){return this.callbackContext!==null}},Lm=class n{constructor(e,t){this.eventType=e,this.callbackContext=t}respondsTo(e){let t=e==="children_added"?"child_added":e;return t=t==="children_removed"?"child_removed":t,this.eventType===t}createCancelEvent(e,t){return this.callbackContext.hasCancelCallback?new zu(this,e,t):null}createEvent(e,t){ae(e.childName!=null,"Child events should have a childName.");let i=Fo(new mi(t._repo,t._path),e.childName),s=t._queryParams.getIndex();return new Bu(e.type,this,new Oo(e.snapshotNode,i,s),e.prevName)}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,e.prevName)}matches(e){return e instanceof n?this.eventType===e.eventType&&(!this.callbackContext||!e.callbackContext||this.callbackContext.matches(e.callbackContext)):!1}hasAnyCallback(){return!!this.callbackContext}};function px(n,e,t,i,s){let r;if(typeof i=="object"&&(r=void 0,s=i),typeof i=="function"&&(r=i),s&&s.onlyOnce){let l=t,c=(h,u)=>{lv(n._repo,n,a),l(h,u)};c.userCallback=t.userCallback,c.context=t.context,t=c}let o=new Vu(t,r||void 0),a=e==="value"?new Hu(o):new Lm(e,o);return T2(n._repo,n,a),()=>lv(n._repo,n,a)}function Al(n,e,t,i){return px(n,"value",e,t,i)}function mx(n,e,t,i){return px(n,"child_added",e,t,i)}FC(mi);VC(mi);var O2="FIREBASE_DATABASE_EMULATOR_HOST",Om={},F2=!1;function U2(n,e,t,i){let s=e.lastIndexOf(":"),r=e.substring(0,s),o=xp(r);n.repoInfo_=new _u(e,o,n.repoInfo_.namespace,n.repoInfo_.webSocketOnly,n.repoInfo_.nodeAdmin,n.repoInfo_.persistenceKey,n.repoInfo_.includeNamespaceInQueryParams,!0,t),i&&(n.authTokenProvider_=i)}function k2(n,e,t,i,s){let r=i||n.options.databaseURL;r===void 0&&(n.options.projectId||es("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),an("Using default host for project ",n.options.projectId),r=`${n.options.projectId}-default-rtdb.firebaseio.com`);let o=cv(r,s),a=o.repoInfo,l,c;typeof process<"u"&&process.env&&(c=process.env[O2]),c?(l=!0,r=`http://${c}?ns=${a.namespace}`,o=cv(r,s),a=o.repoInfo):l=!o.repoInfo.secure;let h=s&&l?new Es(Es.OWNER):new Yp(n.name,n.options,e);p2("Invalid Firebase Database URL",o),it(o.path)||es("Database URL must point to the root of a Firebase Database (not including a child path).");let u=z2(a,n,h,new qp(n,t));return new Fm(u,n)}function B2(n,e){let t=Om[e];(!t||t[n.key]!==n)&&es(`Database ${e}(${n.repoInfo_}) has already been deleted.`),A2(n),delete t[n.key]}function z2(n,e,t,i){let s=Om[e.name];s||(s={},Om[e.name]=s);let r=s[n.toURLString()];return r&&es("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call."),r=new Pm(n,F2,t,i),s[n.toURLString()]=r,r}var Fm=class{constructor(e,t){this._repoInternal=e,this.app=t,this.type="database",this._instanceStarted=!1}get _repo(){return this._instanceStarted||(y2(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new mi(this._repo,mt())),this._rootInternal}_delete(){return this._rootInternal!==null&&(B2(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){this._rootInternal===null&&es("Cannot call "+e+" on a deleted database.")}};function gx(n=Ay(),e){let t=wy(n,"database").getImmediate({identifier:e});if(!t._instanceStarted){let i=Q0("database");i&&V2(t,...i)}return t}function V2(n,e,t,i={}){n=Ci(n),n._checkNotDeleted("useEmulator");let s=`${e}:${t}`,r=n._repoInternal;if(n._instanceStarted){if(s===n._repoInternal.repoInfo_.host&&So(i,r.repoInfo_.emulatorOptions))return;es("connectDatabaseEmulator() cannot initialize or alter the emulator configuration after the database instance has started.")}let o;if(r.repoInfo_.nodeAdmin)i.mockUserToken&&es('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),o=new Es(Es.OWNER);else if(i.mockUserToken){let a=typeof i.mockUserToken=="string"?i.mockUserToken:ey(i.mockUserToken,n.app.options.projectId);o=new Es(a)}xp(e)&&cy(e),U2(r,s,i,o)}function H2(n){aA(Ty),tl(new Zi("database",(e,{instanceIdentifier:t})=>{let i=e.getProvider("app").getImmediate(),s=e.getProvider("auth-internal"),r=e.getProvider("app-check-internal");return k2(i,s,r,t)},"PUBLIC").setMultipleInstances(!0)),Ms(Iy,Py,n),Ms(Iy,Py,"esm2020")}var G2={".sv":"timestamp"};function _x(){return G2}var Um=class{constructor(e,t){this.committed=e,this.snapshot=t}toJSON(){return{committed:this.committed,snapshot:this.snapshot.toJSON()}}};function hg(n,e,t){if(n=Ci(n),ws("Reference.transaction",n._path),n.key===".length"||n.key===".keys")throw"Reference.transaction failed: "+n.key+" is a read-only object.";let i=t?.applyLocally??!0,s=new Tn,r=(a,l,c)=>{let h=null;a?s.reject(a):(h=new Oo(c,new mi(n._repo,n._path),Ot),s.resolve(new Um(l,h)))},o=Al(n,()=>{});return C2(n._repo,n._path,e,r,o,i),s.promise}hr.prototype.simpleListen=function(n,e){this.sendRequest("q",{p:n},e)};hr.prototype.echo=function(n,e){this.sendRequest("echo",{d:n},e)};H2();var yx={apiKey:"AIzaSyBhQaR8YuG4CovQgFBaPKd2nZSO7ZjP0PY",authDomain:"taekwondo-wordgame.firebaseapp.com",databaseURL:"https://taekwondo-wordgame-default-rtdb.asia-southeast1.firebasedatabase.app",projectId:"taekwondo-wordgame",storageBucket:"taekwondo-wordgame.firebasestorage.app",messagingSenderId:"376591184218",appId:"1:376591184218:web:d4a4ee50773e787e300363"};var Bo=class{constructor(){this.id=Math.random().toString(36).slice(2,10),this.off=0,this.subs=[]}init(){this.db||(this.db=gx(Lp(yx,"yasik")),Al(mr(this.db,".info/serverTimeOffset"),e=>this.off=e.val()||0),Al(mr(this.db,".info/connected"),e=>{this.on=!!e.val(),this.onConn&&this.onConn(this.on)}))}p(e){return mr(this.db,"yasik/shops/"+this.code+(e?"/"+e:""))}now(){return Date.now()+this.off}async exists(e){return this.init(),(await cg(mr(this.db,"yasik/shops/"+e+"/made"))).exists()}async create(){this.init();for(let e=0;e<30;e++){let t=String(1e3+Math.floor(Math.random()*9e3));if((await hg(mr(this.db,"yasik/shops/"+t+"/made"),s=>s?void 0:Date.now())).committed)return t}throw Error("full")}async enter(e){this.init(),this.code=e;let t=this.id,i=this.now(),s=async r=>{let o=await hg(this.p(r),a=>a&&a.id!==t&&i-(a.at||0)<14e3?void 0:{id:t,at:i});return o.committed&&o.snapshot.val()?.id===t};for(let r of["host","guest"])if(await s(r))return this.role=r,await lg(this.p(r)).remove(),this.beat=setInterval(()=>gr(this.p(r),{id:t,at:_x()}).catch(()=>{}),4e3),r;return null}async load(){return(await cg(this.p("save"))).val()}picks(e){gr(mr(this.db,"yasik/sfxpick/"+this.id),e).catch(()=>{})}save(e){return gr(this.p("save"),JSON.stringify(e)).catch(()=>{})}send(e,t){gr(this.p(e),t).catch(()=>{})}cmd(e){fx(this.p("cmd"),JSON.stringify(e))}watch(e,t){this.subs.push(Al(this.p(e),i=>t(i.val())))}cmds(e){Tl(this.p("cmd")),this.subs.push(mx(this.p("cmd"),t=>{let i=t.val();Tl(t.ref);try{e(JSON.parse(i))}catch(s){console.warn(s)}}))}async leave(){if(clearInterval(this.beat),this.subs.forEach(e=>e()),this.subs=[],this.role){let e=this.role;this.role=null,await lg(this.p(e)).cancel().catch(()=>{}),await Tl(this.p(e)).catch(()=>{}),e==="guest"&&await Tl(this.p("in")).catch(()=>{})}}};var He=n=>document.querySelector(n),Kt=n=>{let e=document.createElement("template");return e.innerHTML=n.trim(),e.content.firstChild},zo=n=>String(n).replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),mn=n=>Math.round(n).toLocaleString("ko-KR"),Zt={g(n,e){try{let t=localStorage.getItem("yasik_"+n);return t==null?e:JSON.parse(t)}catch{return e}},s(n,e){try{localStorage.setItem("yasik_"+n,JSON.stringify(e))}catch{}}},$e={look:Zt.g("look",null),coin:Zt.g("coin",1500),own:Zt.g("own",{}),name:Zt.g("name",""),code:Zt.g("code",""),mute:Zt.g("mute",0)},ye,Ce=null,_t="h",Rn="title",ke=null,pn=null,Oe=null,Xt={};var Ex=0,sd=0,yg="",yr=!0,ug=0,rd=0,vx="",X2=null,Cl=new URLSearchParams(location.search).get("r"),vg={pour:"\uBC18\uC8FD \uBD93\uAE30",fill:"\uC18D \uB123\uAE30",flip:"\uB4A4\uC9D1\uAE30",sizzle:"\uAD7D\uB294 \uC18C\uB9AC",bag:"\uBD09\uD22C \uC7A1\uAE30",drop:"\uBD95\uC5B4\uBE75 \uB2F4\uAE30",cash:"\uB3C8 \uBC1B\uAE30",take:"\uC9D1\uAE30",put:"\uB193\uAE30",broth:"\uC5B4\uBB35 \uAC74\uC9C0\uAE30"},Dl=Zt.g("sfx",{}),nd=n=>Dl[n]||1,Ae={b:{},init(){if(this.c)return;let n=window.AudioContext||window.webkitAudioContext;if(n){this.c=new n,this.g=this.c.createGain(),this.g.gain.value=$e.mute&1?0:1,this.g.connect(this.c.destination);for(let e in vg)for(let t=1;t<=3;t++)this.load(e+"_"+t);for(let e of["tss","scrape","bin","ding","warn","bell","bad","step_1","step_2","step_3","ui","el_pop","el_spark1","el_lvup1","el_win3","el_lose2"])this.load(e);this.bgm(this.want||"town")}},load(n){fetch("s/"+n+".mp3").then(e=>e.arrayBuffer()).then(e=>this.c.decodeAudioData(e)).then(e=>{this.b[n]=e,n==="sizzle_"+nd("sizzle")&&this.setSiz()}).catch(()=>{})},setSiz(){let n="sizzle_"+nd("sizzle");this.b[n]&&(this.siz&&(this.siz.gain.value=0,this.siz.disconnect()),this.siz=this.loop(n))},k(n,e=1,t=1,i=0){this.p(n+"_"+nd(n),e,t,i)},loop(n){let e=this.c.createBufferSource(),t=this.c.createGain();return e.buffer=this.b[n],e.loop=!0,t.gain.value=0,e.connect(t),t.connect(this.g),e.start(),t},p(n,e=1,t=1,i=0){if(!this.c||!this.b[n])return;let s=this.c.createBufferSource(),r=this.c.createGain();s.buffer=this.b[n],s.playbackRate.value=t,r.gain.value=e,s.connect(r),r.connect(this.g),s.start(this.c.currentTime+i)},bgm(n){this.want=n,this.c&&this.cur!==n&&(this.cur=n,this.m&&this.m.pause(),this.m=new Audio("s/"+n+".mp3"),this.m.loop=!0,this.m.volume=.22,$e.mute&2||this.m.play().catch(()=>{this.cur=""}))},mute(n){$e.mute=n,Zt.s("mute",n),this.g&&(this.g.gain.value=n&1?0:1),this.m&&(n&2?this.m.pause():this.m.play().catch(()=>{}))}};addEventListener("pointerdown",()=>{Ae.init(),Ae.c&&Ae.c.state==="suspended"&&Ae.c.resume()},!0);document.addEventListener("visibilitychange",()=>{Ae.m&&(document.hidden?Ae.m.pause():!($e.mute&2)&&Ae.m.play().catch(()=>{})),Ae.c&&(document.hidden?Ae.c.suspend():Ae.c.resume())});var Fl=()=>Ae.p("ui",.8),xx,Mn=n=>{let e=He("#toast");e.textContent=n,e.classList.add("on"),clearTimeout(xx),xx=setTimeout(()=>e.classList.remove("on"),1500)},id=(n,e)=>{let t=He("#banner");t.innerHTML=zo(n)+(e?`<small>${zo(e)}</small>`:""),t.classList.remove("on"),t.offsetWidth,t.classList.add("on")},en=n=>{let e=He("#ui");return e.replaceChildren(...n?[].concat(n):[]),e},Et=(n,e,t)=>n.querySelectorAll(e).forEach(i=>i.addEventListener("click",s=>{Fl(),t(i,s)})),q2=(n,e="")=>`<span class="ic ${e}"><img alt="" src="${Xt[n]||""}">${n==="fish:bean"?"<u>\uD325</u>":n==="fish:custard"?'<u class="c">\uC288</u>':""}</span>`;function vr(){Rn="title",hd(),ye.setView("title"),Ae.bgm("town");let n=$e.name||"\uC0AC\uC7A5\uB2D8";Tx();let e=Kt(`<div class="title"><div class="logo"><b>\uC57C\uC2DD\uACE8\uBAA9</b><span>\uB458\uC774\uC11C \uC5EC\uB294 \uBD95\uC5B4\uBE75 \uD3EC\uC7A5\uB9C8\uCC28</span></div><div class="m">
   ${$e.code?`<button class="btn" id="co">\uC6B0\uB9AC \uAC00\uAC8C \uB4E4\uC5B4\uAC00\uAE30 (${zo($e.code)})</button><div class="rw"><button class="btn w" id="jn">\uB2E4\uB978 \uBC88\uD638</button><button class="btn w" id="so">\uD63C\uC790 \uD558\uAE30</button></div>`:'<button class="btn" id="mk">\uB458\uC774 \uD558\uAE30</button><div class="rw"><button class="btn w" id="jn">\uBC88\uD638\uB85C \uB4E4\uC5B4\uAC00\uAE30</button><button class="btn w" id="so">\uD63C\uC790 \uD558\uAE30</button></div>'}
   <button class="btn y" id="dr">\uB0B4 \uCE90\uB9AD\uD130 \uAFB8\uBBF8\uAE30</button></div></div>`);en(e),Et(e,"#mk",Y2),Et(e,"#co",()=>cd($e.code)),Et(e,"#jn",$2),Et(e,"#so",()=>K2()),Et(e,"#dr",()=>Ox(vr))}function Tx(){let n=Xl("bung",null);Sr(n,"h",$e.look||xo(0),""),Sr(n,"g",X2||xo($e.look&&$e.look.hair==="bob"?0:1),""),n.players.h.x=4,n.players.h.y=1.45,n.players.g.x=5.05,n.players.g.y=1.45;for(let e of Object.values(n.players))e.dy=-1;n.players.h.hold={k:"bag",c:["fish:bean","fish:bean"]},n.demo=1,n.cust=[{id:1,slot:0,o:["fish:bean"],p:9,pm:10,st:"wait",t:0,v:7},{id:2,slot:3,o:["fish:bean"],p:9,pm:10,st:"wait",t:0,v:31}],n.phase="demo",Ce=n,_t="h",Oe=null}async function Y2(){try{Mn("\uAC00\uAC8C \uC790\uB9AC \uC54C\uC544\uBCF4\uB294 \uC911"),ke=new Bo;let n=await ke.create();$e.code=n,Zt.s("code",n),await cd(n)}catch(n){console.warn(n),Mn("\uC11C\uBC84\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694"),ke=null}}function $2(){let n="",e=Kt(`<div class="mid board"><h2>\uAC00\uAC8C \uBC88\uD638 4\uC790\uB9AC</h2><div class="paper"><div class="code">----</div><div class="keys">${[1,2,3,4,5,6,7,8,9,"\uC9C0\uC6B0\uAE30",0,"\uC785\uC7A5"].map(t=>`<button class="btn ${t==="\uC785\uC7A5"?"":"w"} s" data-k="${t}">${t}</button>`).join("")}</div></div><div class="row"><button class="btn w s" id="bk">\uB4A4\uB85C</button></div></div>`);en(e),Et(e,"[data-k]",async t=>{let i=t.dataset.k;if(i==="\uC9C0\uC6B0\uAE30")n=n.slice(0,-1);else if(i==="\uC785\uC7A5"){if(n.length<4)return Mn("\uBC88\uD638 4\uC790\uB9AC\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694");let s=new Bo;try{if(!await s.exists(n))return Mn("\uC5C6\uB294 \uAC00\uAC8C \uBC88\uD638\uC608\uC694")}catch{return Mn("\uC11C\uBC84\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694")}return $e.code=n,Zt.s("code",n),cd(n)}else n.length<4&&(n+=i);e.querySelector(".code").textContent=n.padEnd(4,"-")}),Et(e,"#bk",vr)}var Ax=()=>({money:0,open:["bung"],shops:{}});async function cd(n){try{ke=ke||new Bo;let e=await ke.enter(n);if(!e)return Mn("\uC774\uBBF8 \uB450 \uBA85\uC774 \uB4E4\uC5B4\uC640 \uC788\uC5B4\uC694"),ke=null,vr();if(e==="host"){let t=await ke.load();pn=t?JSON.parse(t):Ax(),Z2(n)}else j2(n)}catch(e){console.warn(e),Mn("\uC11C\uBC84\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694"),ke=null,vr()}}function K2(){ke=null,pn=Zt.g("solo",null)||Ax(),bg()}var xg=[["bung","\uBD95\uC5B4\uBE75 \uD3EC\uC7A5\uB9C8\uCC28","mold",0],["tang","\uD0D5\uD6C4\uB8E8","tang",15e4],["cafe","\uCE74\uD398","cafe",4e5],["burger","\uD584\uBC84\uAC70","burger",8e5],["pizza","\uD53C\uC790","pizza",15e5]];function bg(){Rn="map",ye.setView("title"),Tx();let n=pn.money,e=Kt(`<div class="mid board"><h2>\uC57C\uC2DD\uACE8\uBAA9 \uAC00\uAC8C</h2><div class="shops">${xg.map(([t,i,s,r],o)=>{let a=pn.open.includes(t),l=!a&&pn.open.includes(xg[o-1][0]),c=pn.shops[t];return`<button class="shop ${a?"":"lk"}" data-s="${a?t:""}"><img alt="" src="${Xt[s]}"><span><b>${i}</b><small>${a?c?c.day+"\uC77C\uC9F8 \uC601\uC5C5 \uC911":"\uC0C8\uB85C \uBB38 \uC5F4\uAE30":mn(r)+"\uC6D0 \uBAA8\uC73C\uBA74 \uAC1C\uC5C5"}</small>${l?`<span class="svb" style="display:block"><i style="width:${Math.min(100,n/r*100)}%"></i></span>`:""}</span><em>${a?"\uC601\uC5C5":"\uC900\uBE44 \uC911"}</em></button>`}).join("")}</div>
    <p class="dim2" style="color:var(--cr2);margin-top:11px">\uAC00\uC9C4 \uB3C8 ${mn(n)}\uC6D0</p><div class="row"><button class="btn w s" id="bk">\uB4A4\uB85C</button></div></div>`);en(e),Et(e,".shop",t=>t.dataset.s?Cx(t.dataset.s):Mn("\uB2E4\uC74C\uC5D0 \uC5F4\uB9B4 \uAC00\uAC8C\uC608\uC694. \uB3C8\uC740 \uACC4\uC18D \uC313\uC5EC\uC694")),Et(e,"#bk",async()=>{ke&&(await ke.leave(),ke=null),vr()})}function Cx(n){let e=pn.shops[n],t=Xl(n,e?{...e,money:pn.money}:null);t.money=pn.money,Ce=t,_t="h",Sr(t,"h",$e.look,$e.name||"\uC0AC\uC7A5\uB2D8"),e&&e.pick&&(t.phase="pick",t.pick=e.pick),Q2()}function Z2(n){_t="h",Cx(pn.shops&&pn.last||"bung"),ke.watch("hello",e=>{if(e&&Ce&&!Ce.demo){let t=JSON.parse(e);t.id!==dg&&(dg=t.id,Ce.players.g&&ql(Ce,"g")),!Ce.players.g?(Sr(Ce,"g",t.look,t.name),J2("g"),id(t.name+" \uB3C4\uCC29","\uAC19\uC774 \uC7A5\uC0AC \uC2DC\uC791"),Ae.p("bell",1),Ce.ready={},rn=""):(Ce.players.g.look=t.look,Ce.players.g.name=t.name)}}),ke.watch("guest",e=>{!e&&Ce&&Ce.players.g?(clearTimeout(Nl),Nl=setTimeout(()=>{Ce&&Ce.players.g&&(ql(Ce,"g"),dg=null,Mn("\uC0C1\uB300\uAC00 \uB098\uAC14\uC5B4\uC694"),rn="")},3500)):clearTimeout(Nl)}),ke.watch("in",e=>{let t=Ce&&Ce.players.g;if(!t||!e)return;let i=e.split("|");t.x=+i[0],t.y=+i[1],t.dx=+i[2],t.dy=+i[3],t.mv=+i[4],t.act=+i[5],t.tk=i[6]||null}),ke.cmds(e=>Sg(e,"g")),ke.send("hello",null)}var dg=null,Nl,rn="";function J2(n){let e=Ce.players[n];for(let[t,i]of[[5.5,2.5],[4.5,1.5],[2.5,2.5],[6.5,2.5],[4.5,4.5],[2.5,4.5]])if(!jn(Ce,Math.floor(t),Math.floor(i))){e.x=t,e.y=i;return}}function j2(n){_t="g",Ce=null,Rn="wait",rd=performance.now(),ye.setView("play"),en(Kt('<div class="mid board"><h2>\uAC00\uAC8C\uB85C \uAC00\uB294 \uC911</h2></div>'));let e=()=>ke&&ke.send("hello",JSON.stringify({id:ke.id,look:$e.look,name:$e.name||"\uC5EC\uBCF4",t:Date.now()%1e6}));e(),ke.hello=e,ke.watch("st",t=>{if(!t)return;let i;try{i=JSON.parse(t)}catch{return}rd=performance.now();let s=!Ce;if(Ce=i,!i.players.g){Ce=s?null:i,performance.now()-(ke.hT||0)>1200&&(ke.hT=performance.now(),e());return}(s||!Oe)&&(Oe={...i.players.g},sd=i.evn,Rn="play",Rx())}),ke.watch("host",t=>{clearTimeout(Nl),t||(Nl=setTimeout(async()=>{if(!ke||ke.role!=="guest")return;Mn("\uC0C1\uB300\uAC00 \uB098\uAC00\uC11C \uAC00\uAC8C\uB97C \uC774\uC5B4\uBC1B\uC544\uC694");let i=ke.code;await ke.leave(),ke=null,hd(),cd(i)},5e3))})}function Q2(){Oe=Ce.players[_t],Rn="play",sd=Ce.evn,Rx()}function Rx(){ye.setView("play"),He("#tools").hidden=!1,He("#pad").hidden=!1,rn="",yg=Ce.phase,en()}function hd(){He("#hud").hidden=He("#tools").hidden=He("#pad").hidden=He("#coach").hidden=!0,Ce&&!Ce.demo&&_t==="h"&&ud(),Ce=null,Oe=null,He("#ov").replaceChildren(),Ul.clear(),Ae.siz&&(Ae.siz.gain.value=0)}async function eR(){let n=ke,e=!n;hd(),n&&(ke=null,await n.leave()),e?bg():vr()}function ud(){!Ce||Ce.demo||_t!=="h"||(pn.money=Ce.money,pn.last=Ce.shop,pn.shops[Ce.shop]=pd(Ce),ke?ke.save(pn):Zt.s("solo",pn))}function Sg(n,e){if(!Ce||Ce.demo)return;let t=Ce.players[e];if(!t)return;let i=Ce.phase;switch(n.k){case"grab":n.x!=null&&e!==_t&&(t.x=n.x,t.y=n.y,t.dx=n.dx,t.dy=n.dy),vd(Ce,e,n.tk);break;case"drop":e!==_t&&n.x!=null&&(t.x=n.x,t.y=n.y,t.dx=n.dx,t.dy=n.dy),Di(Ce,e);break;case"ready":Sd(Ce,e);break;case"buy":Md(Ce,n.t);break;case"pick":wd(Ce,n.c);break;case"next":Ed(Ce);break;case"emo":vt(Ce,"emo",{x:t.x,y:t.y,id:e});break}(i!==Ce.phase||n.k==="buy"||n.k==="grab"&&i==="prep")&&ud(),od=1}var ns=n=>{_t==="h"?Sg(n,"h"):ke&&ke.cmd(n)},od=0,ln={},ut={x:0,y:0,id:null,cx:0,cy:0},Ll=0,ad=0,Sn=null,Rl=0,Il=0,fg=0;addEventListener("keydown",n=>{n.target.tagName!=="INPUT"&&(ln[n.code]||((n.code==="Space"||n.code==="KeyJ")&&(Ll=1),["KeyE","KeyK","ShiftLeft","ShiftRight"].includes(n.code)&&(tR(),Ce&&Ce.shop==="bung"&&(ad=1))),ln[n.code]=1,(n.code.startsWith("Arrow")||n.code==="Space")&&n.preventDefault())});addEventListener("keyup",n=>{ln[n.code]=0});addEventListener("blur",()=>{for(let n in ln)ln[n]=0;Nx(),Ex=0});var Ix=0,tR=()=>{Ix=performance.now()+280},ld=He("#pad"),Ol=He("#stick"),Px=Ol.firstElementChild;ld.addEventListener("pointerdown",n=>{if(!(n.target.closest("button")||ut.id!=null)){ut.id=n.pointerId,ut.cx=ut.sx=n.clientX,ut.cy=ut.sy=n.clientY,ut.t=performance.now(),ut.mv=0;try{ld.setPointerCapture(n.pointerId)}catch{}Ol.style.left=n.clientX-62+"px",Ol.style.top=n.clientY-62+"px",Ol.style.bottom="auto",Dx(n)}});function Dx(n){if(ut.mv=Math.max(ut.mv||0,Math.hypot(n.clientX-ut.sx,n.clientY-ut.sy)),ut.mv<9)return;Sn=null;let e=n.clientX-ut.cx,t=n.clientY-ut.cy,i=Math.hypot(e,t),s=46;i>s&&(e*=s/i,t*=s/i,ut.cx+=(n.clientX-ut.cx-e)*.25,ut.cy+=(n.clientY-ut.cy-t)*.25),ut.x=e/s,ut.y=t/s,Px.style.transform=`translate(${e}px,${t}px)`}ld.addEventListener("pointermove",n=>{n.pointerId===ut.id&&Dx(n)});function Nx(){ut.id=null,ut.x=ut.y=0,Px.style.transform="",Ol.style.cssText=""}for(let n of["pointerup","pointercancel"])ld.addEventListener(n,e=>{if(e.pointerId===ut.id){let t=n==="pointerup"&&(ut.mv||0)<9&&performance.now()-ut.t<350;Nx(),t&&iR(e.clientX,e.clientY)}});function nR(n,e,t,i,s){let r=[Math.floor(e.x),Math.floor(e.y)],o=[r],a={[r]:null},l=null;for(;o.length;){let h=o.shift();if(s?Math.abs(h[0]-t)+Math.abs(h[1]-i)===1:h[0]===t&&h[1]===i){l=h;break}for(let[u,d]of[[1,0],[-1,0],[0,1],[0,-1]]){let f=[h[0]+u,h[1]+d];f in a||jn(n,f[0],f[1])||(a[f]=h,o.push(f))}}if(!l)return null;let c=[l];for(;a[c[0]];)c.unshift(a[c[0]]);return c.slice(1).map(h=>[h[0]+.5,h[1]+.5])}function iR(n,e){let t=Ce;if(!t||t.demo||!Oe||!["open","prep"].includes(t.phase)||["out","help"].includes(rn))return;let[i,s]=ye.pick(n,e,t),r=Math.floor(i),o=Math.floor(s);if(r<0||o<0||r>=Vt||o>=ht)return;let a=r+","+o,l=!!t.tiles[a],c=t.phase==="prep"&&t.players[_t]?.lift,h=(t.floor||[]).find(d=>Math.hypot(d.x-i,d.y-s)<.6),u=nR(t,Oe,r,o,l||!!c);u&&(Sn={p:u,k:l||c?a:null,fl:!!h,t:0},ye.mark(r,o),Ae.p("ui",.35))}var Lx=(n,e,t)=>{n.addEventListener("pointerdown",i=>{i.preventDefault(),n.classList.add("dn"),e(),navigator.vibrate&&navigator.vibrate(8)});for(let i of["pointerup","pointercancel","pointerleave"])n.addEventListener(i,()=>{n.classList.remove("dn"),t&&t()})};Lx(He("#bGrab"),()=>Ll=1);Lx(He("#bAct"),()=>ad=1);He("#bLove").addEventListener("click",()=>{let n=performance.now();n<(ut.lv||0)||(ut.lv=n+900,ns({k:"emo"}))});He("#bSnd").addEventListener("click",()=>{Fl();let n=Kt(`<div class="mid board"><h2>\uC18C\uB9AC</h2><div class="row" style="margin:0 0 10px"><button class="btn s" data-m="2"></button><button class="btn s" data-m="1"></button></div><div class="paper sfx">${Object.keys(vg).map(t=>`<div><span>${vg[t]}</span>${[1,2,3].map(i=>`<button data-k="${t}" data-i="${i}">${i}</button>`).join("")}</div>`).join("")}</div><div class="row"><button class="btn s" id="n">\uB2EB\uAE30</button></div></div>`);en(n),rn="help";let e=()=>{n.querySelectorAll("[data-m]").forEach(t=>{let i=!($e.mute&+t.dataset.m);t.textContent=(t.dataset.m==="2"?"\uBC30\uACBD\uC74C\uC545 ":"\uD6A8\uACFC\uC74C ")+(i?"\uCF1C\uC9D0":"\uAEBC\uC9D0"),t.classList.toggle("w",!i)}),n.querySelectorAll("[data-k]").forEach(t=>t.classList.toggle("on",nd(t.dataset.k)==t.dataset.i))};e(),n.querySelectorAll("[data-m]").forEach(t=>t.onclick=()=>{Ae.mute($e.mute^+t.dataset.m),Fl(),e()}),n.querySelectorAll("[data-k]").forEach(t=>t.onclick=()=>{let i=t.dataset.k;Dl[i]=+t.dataset.i,Zt.s("sfx",Dl),i==="sizzle"?(Ae.setSiz(),Ae.p("sizzle_"+Dl[i],1)):Ae.k(i,1),e(),ke&&ke.db&&ke.picks(Dl)}),Et(n,"#n",()=>{en(),rn=""})});He("#bOut").addEventListener("click",()=>{Fl();let n=Kt('<div class="mid board"><h2>\uC7A5\uC0AC\uB97C \uBA48\uCD9C\uAE4C\uC694</h2><div class="paper dim2">\uADF8\uB0A0 \uC7A5\uC0AC\uB294 \uCC98\uC74C\uBD80\uD130 \uB2E4\uC2DC \uD574\uC694.<br>\uB3C8\uACFC \uBC30\uCE58\uB294 \uADF8\uB300\uB85C \uB0A8\uC544\uC694.</div><div class="row"><button class="btn" id="y">\uB098\uAC00\uAE30</button><button class="btn w" id="n">\uACC4\uC18D \uD558\uAE30</button></div></div>');en(n),rn="out",Et(n,"#y",eR),Et(n,"#n",()=>{en(),rn=""})});He("#bHelp").addEventListener("click",()=>{Fl();let e=Kt(`<div class="mid board"><h2>\uBD95\uC5B4\uBE75 \uAD7D\uB294 \uC21C\uC11C</h2><div class="paper help">${[["batter","\uBC18\uC8FD \uC8FC\uC804\uC790\uB97C \uB4E4\uACE0 \uBE48 \uD2C0\uC5D0 \uBD93\uAE30"],["bean","\uD325\uC774\uB098 \uC288\uD06C\uB9BC\uC744 \uB123\uAE30"],["batter","\uBC18\uC8FD\uC744 \uD55C \uBC88 \uB354 \uBD80\uC5B4 \uB36E\uAE30"],["mold","\uB2E4 \uC775\uC73C\uBA74 \uB20C\uB7EC\uC11C \uB4A4\uC9D1\uAE30"],["bag","\uBD09\uD22C\uB97C \uB4E4\uACE0 \uC8FC\uBB38\uD55C \uB9CC\uD07C \uB2F4\uAE30"],["coin","\uC190\uB2D8 \uC55E\uC5D0\uC11C \uC8FC\uAE30 \uBC84\uD2BC"],["heart","\uC0C1\uB300 \uC55E\uC5D0\uC11C \uBB3C\uAC74\uC744 \uAC74\uB124\uBA74 \uB458\uC774 \uBC88 \uD301"]].map(t=>`<div><img alt="" src="${Xt[t[0]]}"><span>${t[1]}</span></div>`).join("")}</div><div class="row"><button class="btn y s" id="co">\uD654\uC0B4\uD45C \uB3C4\uC6B0\uBBF8 ${yr?"\uB044\uAE30":"\uCF1C\uAE30"}</button><button class="btn s" id="n">\uB2EB\uAE30</button></div></div>`);en(e),rn="help",Et(e,"#co",t=>{yr=!yr,t.textContent="\uD654\uC0B4\uD45C \uB3C4\uC6B0\uBBF8 "+(yr?"\uB044\uAE30":"\uCF1C\uAE30")}),Et(e,"#n",()=>{en(),rn=""})});var Ul=new Map;function pg(n,e,t,i,s){let r=Ul.get(n);return r||(r=e(),Ul.set(n,r),He("#ov").append(r)),r.style.transform=`translate(${t.toFixed(1)}px,${i.toFixed(1)}px)`,s.add(n),r}var Bn=(n,e,t,i)=>{n["_"+e]!==t&&(n["_"+e]=t,i(t))},_r=0,bx=n=>{let e=new Map;return[...n].sort().forEach(t=>e.set(t,(e.get(t)||0)+1)),[...e]};function sR(n){let e=new Set,t=Ce,i=ye.w>900?46:ye.w<430?36:40;if(t&&!t.demo&&Rn==="play"){let r=t.players[_t]?.hold;for(let o of t.cust){if(o.st!=="wait")continue;let a=vn(ss[o.slot]+.5),[l,c]=ye.screen(a,1.32,-ht/2-.62),h=o.p/o.pm,u=pg("o"+o.id,()=>Kt(`<div class="ord"><div style="--is:${i}px"><span class="r">${bx(o.o).map(([f,m])=>`<span class="g">${q2(f)}<b>${m>1?"\xD7"+m:""}</b></span>`).join("")}</span><span class="pt"><i></i></span></div></div>`),Math.max(46,Math.min(ye.w-46,l)),Math.max(i+22,c),e);u.querySelector(".pt i").style.transform=`scaleX(${Math.max(0,h)})`,Bn(u,"f",h<.25?"low":h<.55?"mid":"",f=>u.className="ord "+f);let d=r&&r.k==="bag"?[...r.c].sort().join():"";Bn(u,"g",d,()=>{let f=d?d.split(","):[];bx(o.o).forEach(([m,_],g)=>{u.querySelectorAll(".g")[g].classList.toggle("got",f.filter(p=>p===m).length>=_)})})}if(t.phase==="open")for(let o in t.tiles){let a=t.tiles[o];if(a.t!=="mold")continue;let l=null,c="",h=0,u="",d="",f=a.f==="bean"?"\uD325":a.f?"\uC288":"";if(a.st==="a"||a.st==="b"?(l=a.p,c="#5fae57",u=f):a.st==="flip"?(d="\uB4A4\uC9D1\uAE30",h=a.p>.55):a.st==="done"?(l=1-a.p,c=a.p>.55?"#e33d2b":"#f5b93b",h=a.p>.55,u=f):a.st==="burnt"?a.p>0?(l=a.p,c="#f5b93b"):d="\uD0D4\uC5B4\uC694":a.st==="fill"&&(d="\uBC18\uC8FD \uB36E\uAE30"),l==null&&!d)continue;let[m,_]=o.split(",").map(Number),[g,p]=d?ye.tileXY(o,.95):ye.screen(vn(m+.5),.42,ui(_+1)),x=pg("r"+o+(d?"L":""),()=>Kt(`<div class="ring ${d?"lab":""}"><div><b></b><span></span></div></div>`),g,p,e);if(d)Bn(x,"t",d,b=>x.querySelector("span").textContent=b);else{let b=x.firstChild;b.style.setProperty("--p",(l*100).toFixed(1)),Bn(x,"c",c,y=>b.style.setProperty("--c",y)),Bn(x,"t",u,y=>x.querySelector("b").textContent=y)}x.classList.toggle("hot",!!h)}if(Object.keys(t.players).length>1)for(let o in t.players){let a=ye.people.get(o);if(!a)continue;let[l,c]=ye.screen(vn(a.x),1.42,ui(a.y)),h=pg("n"+o,()=>Kt('<div class="nm"><span></span></div>'),l,c,e);Bn(h,"t",t.players[o].name,u=>h.firstChild.textContent=u)}}for(let[r,o]of Ul)e.has(r)||(o.remove(),Ul.delete(r));let s=Rn==="play"&&t&&t.phase==="open";if(He("#hud").hidden=!s,s){Bn(td,"d",t.day,l=>He("#dayN").textContent=l+"\uC77C\uC9F8"),He("#clock i").style.width=Math.min(100,t.time/ot.dayLen*100)+"%",_r+=(t.rev-_r)*(1-Math.pow(.002,n)),Math.abs(t.rev-_r)<6&&(_r=t.rev),He("#rev").textContent=mn(_r);let r=t.tg0||(t.tg0=Mr(t)),o=Mr(t);He("#goal i").style.width=Math.min(100,_r/o*100)+"%",Bn(td,"t",o,l=>He("#goalT").textContent="\uBAA9\uD45C "+mn(l)),Bn(td,"l",t.lost,l=>He("#lives").innerHTML=[0,1,2].map(c=>`<img alt="" src="${Xt.fish}" class="${c>=3-l?"x":""}">`).join("")),Bn(td,"c",t.combo,l=>He("#combo").textContent=l>1?l+" \uCF64\uBCF4":"");let a=Object.keys(t.players).length>1;He("#love").hidden=!a,He("#love i").style.width=(t.loveT>0?t.loveT/ot.loveTime*100:t.love)+"%",He("#love").classList.toggle("max",t.loveT>0)}}var td={},Sx=(n,e,t,i="")=>{let s=Kt(`<div class="fly ${i}">${t}</div>`);s.style.left=n+"px",s.style.top=e+"px",He("#ov").append(s),setTimeout(()=>s.remove(),1300)};function rR(){if(!(!Ce||!Ce.ev))for(let n of Ce.ev){if(n.n<=sd)continue;sd=n.n;let e=!n.id||n.id===_t,t=e?1:.55,i=n.x!=null?vn(n.x):0,s=n.y!=null?ui(n.y):0,r=n.x!=null?Math.floor(n.x)+","+Math.floor(n.y):null,o=()=>{let a=ye.tiles.get(r);a&&(a.pop=1)};switch(n.k){case"take":Ae.k("take",t),o();break;case"put":Ae.k("put",t),o();break;case"give":Ae.k("take",1),Ae.p("el_pop",.5,1,.05),ye.heart(i,s);break;case"bag":Ae.k("bag",t),o();break;case"drop":Ae.k("drop",t,.96+Math.random()*.08),o();break;case"broth":Ae.k("broth",t),o();break;case"pour":Ae.k("pour",t),o();for(let a=0;a<3;a++)ye.puff(i,.7,s,{op:.4});break;case"plop":Ae.k("fill",t),o();break;case"cover":Ae.k("pour",t,1.06),Ae.k("flip",.45*t,1.1,.75),o();for(let a=0;a<4;a++)ye.puff(i,.7,s,{op:.45});break;case"flip":Ae.k("flip",t),o();for(let a=0;a<5;a++)ye.puff(i,.8,s,{op:.5,v:.9});break;case"ding":case"done":Ae.p("ding",.8,n.k==="done"?1.12:1);for(let a=0;a<4;a++)ye.puff(i,.8,s,{op:.5});break;case"warn":Ae.p("warn",.9);break;case"burnt":Ae.p("tss",.9,.75);for(let a=0;a<8;a++)ye.puff(i,.8,s,{c:"#3a3440",op:.7,sz:.5});break;case"scraped":Ae.p("scrape",t);break;case"bin":Ae.p("bin",t);break;case"bad":e&&(Ae.p("bad",.7),n.m&&Mn(n.m));break;case"msg":Mn(n.m),Ae.p("bad",.7);break;case"serve":{Ae.k("cash",1,1+Math.min(5,n.combo-1)*.03);let[a,l]=ye.screen(i,1.2,s);Sx(a,l,"+"+mn(n.v)+(n.team?"<small>\uB458\uC774 \uB9CC\uB4E0 \uD301</small>":n.tip?"<small>\uD301 "+mn(n.tip)+"</small>":""),n.team?"y":""),n.team&&ye.heart(i,s-.5),o(),e&&navigator.vibrate&&navigator.vibrate(20);break}case"cust":Ae.p("bell",.8);break;case"hurry":Ae.p("warn",.8,1.15);break;case"lost":Ae.p("el_lose2",.5);{let[a,l]=ye.screen(vn(ss[n.slot]+.5),1.3,-ht/2-.6);Sx(a,l,"\uC190\uB2D8\uC774 \uB5A0\uB0A8")}break;case"rush":id("\uC190\uB2D8 \uBAB0\uB824\uC640\uC694","\uB458\uC774 \uD55C\uAEBC\uBC88\uC5D0"),Ae.p("bell",1),Ae.p("bell",1,1,.35);break;case"love":id("\uCC30\uB5A1 \uD638\uD761","\uC7A0\uAE50 \uB3D9\uC548 \uC548 \uD0C0\uACE0 \uC190\uB2D8\uB3C4 \uAE30\uB2E4\uB824\uC694"),Ae.p("el_lvup1",.8);for(let a of Object.values(Ce.players))ye.heart(vn(a.x),ui(a.y));break;case"emo":ye.heart(i,s),Ae.p("el_spark1",.6);break;case"open":id(Ce.day+"\uC77C\uC9F8 \uC7A5\uC0AC","\uBAA9\uD45C "+mn(Mr(Ce))+"\uC6D0"),Ae.p("el_lvup1",.6),_r=0;break;case"card":Ae.p("el_spark1",.8);break;case"buy":Ae.k("cash"),n.at&&setTimeout(()=>{let a=ye.tiles.get(n.at);a&&(a.pop=1.5)},60);break;case"lift":Ae.k("take",1,.85);break;case"place":Ae.k("put",1.2,.8);break;case"win":Ae.p("el_win3",.75);break;case"lose":Ae.p("el_lose2",.8);break}}}function oR(){if(!Ce||Ce.demo||Rn!=="play"||["out","help"].includes(rn))return;let n=Ce,e=n.phase==="prep"?["prep",n.day,n.money,JSON.stringify(n.ready),Object.keys(n.players).length].join():n.phase==="pick"?"pick"+n.day+n.pick:n.phase==="result"?"res"+n.day+n.rev:"open";if(e===rn)return;let t=rn;if(rn=e,Ae.bgm("town"),n.phase!==yg&&(n.phase==="result"&&n.coin&&($e.coin+=n.coin,Zt.s("coin",$e.coin)),yg=n.phase),He("#pad").hidden=n.phase==="pick"||n.phase==="result",n.phase==="open")return yr=yr&&n.day<=2,en();if(n.phase==="prep"){let i=Object.keys(n.players).length>1,s=Yl(n),r=xg[1],o=Kt(`<div class="ptop paper"><b>${n.day}\uC77C\uC9F8 \uC900\uBE44</b><br><span>\uC624\uB298 \uC190\uB2D8 \uC57D ${Math.round(ot.dayLen/s.gap)+1}\uBA85 \xB7 \uD55C \uBC88\uC5D0 ${s.size}\uAC1C\uAE4C\uC9C0${n.day>=3?" \xB7 \uBAB0\uB824\uC624\uB294 \uB54C 2\uBC88":""}</span><br><span>\uAC00\uC9C4 \uB3C8 ${mn(n.money)}\uC6D0 \xB7 \uD0D5\uD6C4\uB8E8 \uAC1C\uC5C5\uAE4C\uC9C0 ${mn(Math.max(0,r[3]-n.money))}\uC6D0</span></div>`),a=Kt(`<div class="goods L">${Wl[n.shop].map(([h,u])=>`<button class="gd ${n.money<u?"no":""}" data-t="${h}"><img alt="" src="${Xt[h]}">${h==="mold"?"\uBD95\uC5B4\uBE75 \uD2C0":"\uC870\uB9AC\uB300"}<br><em>${mn(u)}</em></button>`).join("")}</div>`),l=Kt(`<div class="goods"><button class="gd" id="dr"><img alt="" src="${Xt.me}">\uAFB8\uBBF8\uAE30</button>${ke&&!i?`<button class="gd" id="iv"><img alt="" src="${Xt.heart}">\uCD08\uB300\uD558\uAE30</button>`:""}${ke?"":`<button class="gd" id="mp"><img alt="" src="${Xt.fish}">\uAC00\uAC8C \uBAA9\uB85D</button>`}</div>`),c=Kt(`<div class="rdy"><small>${i?n.ready.h||n.ready.g?n.ready[_t]?"\uC0C1\uB300\uB97C \uAE30\uB2E4\uB9AC\uB294 \uC911":"\uC0C1\uB300\uB294 \uC900\uBE44\uB410\uC5B4\uC694":"\uB458 \uB2E4 \uB204\uB974\uBA74 \uC2DC\uC791":ke?"\uAC00\uAC8C \uBC88\uD638 "+zo(ke.code):""}</small><button class="btn ${n.ready[_t]?"on2 w":"g"}">${n.ready[_t]?"\uC900\uBE44 \uCDE8\uC18C":"\uC7A5\uC0AC \uC2DC\uC791"}</button></div>`);en([o,a,l,c]),Et(a,".gd",h=>ns({k:"buy",t:h.dataset.t})),Et(l,"#dr",()=>Ox(()=>{ye.setView("play"),He("#pad").hidden=He("#tools").hidden=!1,Rn="play",rn="",en();let h=Ce&&Ce.players[_t];h&&(h.look=$e.look,h.name=$e.name||h.name),ke&&_t==="g"&&ke.hello(),od=1})),Et(l,"#iv",lR),Et(l,"#mp",()=>{hd(),bg()}),Et(c,".btn",()=>ns({k:"ready"}));return}if(n.phase==="pick"){let i=Kt(`<div class="mid board"><h2>\uAC00\uAC8C\uC5D0 \uB354\uD560 \uAC83 \uD558\uB098</h2><div class="cards">${n.pick.map(s=>{let r=is[s];return`<button class="card" data-c="${s}"><img alt="" src="${Xt[r.g]}"><b>${r.t}</b><small>${r.d}</small></button>`}).join("")}</div></div>`);en(i),Ae.k("bag",.8),Et(i,".card",s=>ns({k:"pick",c:s.dataset.c}));return}if(n.phase==="result"){let i=n.stat||{},s=i.burnt>=4?`\uBD95\uC5B4\uBE75 ${i.burnt}\uAC1C\uB97C \uD0DC\uC6E0\uC5B4\uC694. \uD55C \uBA85\uC740 \uBD88\uD310 \uC55E\uC744 \uB9E1\uC544 \uBCF4\uC138\uC694`:n.lost>=2?"\uC190\uB2D8\uC744 \uAE30\uB2E4\uB9AC\uAC8C \uD588\uC5B4\uC694. \uBBF8\uB9AC \uAD6C\uC6CC \uB450\uBA74 \uBE68\uB77C\uC694":i.wrong>=3?"\uC8FC\uBB38\uACFC \uB2E4\uB978 \uBD09\uD22C\uAC00 \uB9CE\uC558\uC5B4\uC694. \uC8FC\uBB38\uD45C\uB97C \uBA3C\uC800 \uBCF4\uC138\uC694":n.team<2&&Object.keys(n.players).length>1?"\uC11C\uB85C \uAC74\uB124\uC8FC\uBA74 \uD301\uC774 \uB298\uC5B4\uC694":n.stars>=3?"\uBE48\uD2C8\uC5C6\uB294 \uD558\uB8E8\uC600\uC5B4\uC694":"\uD2C0\uC774 \uC26C\uC9C0 \uC54A\uAC8C \uACC4\uC18D \uCC44\uC6CC \uBCF4\uC138\uC694",r=[["\uBC1B\uC740 \uC190\uB2D8",n.served,"\uBA85"],["\uC74C\uC2DD\uAC12",n.rev-n.tips,"\uC6D0"],["\uD301",n.tips,"\uC6D0"],...Object.keys(n.players).length>1?[["\uB458\uC774 \uB9CC\uB4E0 \uC8FC\uBB38",n.team,"\uBC88"]]:[],["\uCD5C\uACE0 \uCF64\uBCF4",n.bestCombo,"\uBC88"]],o=Kt(`<div class="mid"><div class="paper rcp"><h3>${n.ok?n.day+"\uC77C\uC9F8 \uC7A5\uC0AC \uB05D":"\uC624\uB298\uC740 \uC5EC\uAE30\uAE4C\uC9C0"}</h3>${r.map(l=>`<div class="ln"><span>${l[0]}</span><span><span data-n="${l[1]}">0</span>${l[2]}</span></div>`).join("")}<div class="ln t"><span>\uC624\uB298 \uBC88 \uB3C8</span><span><span data-n="${n.rev}">0</span>\uC6D0</span></div><div class="stars">${[1,2,3].map(()=>`<img alt="" src="${Xt.fish}">`).join("")}</div><div class="tipbox">${s}</div><div class="ln" style="justify-content:center;gap:6px;font-size:17px;margin-top:5px">\uAFB8\uBBF8\uAE30 \uCF54\uC778 +${mn(n.coin)}</div></div><div class="row"><button class="btn ${n.ok?"g":""}" id="nx">${n.ok?"\uB2E4\uC74C \uB0A0":"\uB2E4\uC2DC \uB3C4\uC804"}</button></div></div>`);en(o);let a=[...o.querySelectorAll("[data-n]")];a.forEach((l,c)=>aR(l,+l.dataset.n,260+c*240,c===a.length-1?900:420)),setTimeout(()=>[...o.querySelectorAll(".stars img")].forEach((l,c)=>{c<n.stars&&setTimeout(()=>{l.classList.add("on"),Ae.p("ding",1,1+c*.12)},c*330)}),260+a.length*240+800),Et(o,"#nx",()=>ns({k:"next"}))}}function aR(n,e,t,i){let s=performance.now()+t,r=0,o=a=>{let l=Math.max(0,Math.min(1,(a-s)/i)),c=1-Math.pow(1-l,3);n.textContent=mn(e*c),l>0&&l<1&&a-r>65&&(r=a,Ae.p("ui",.3,1+l*.3)),l<1&&n.isConnected&&requestAnimationFrame(o)};requestAnimationFrame(o)}async function lR(){let n=location.origin+location.pathname+"?r="+ke.code,e=Kt(`<div class="mid board"><h2>\uAC19\uC774 \uD560 \uC0AC\uB78C \uCD08\uB300</h2><div class="paper"><div class="dim2">\uAC00\uAC8C \uBC88\uD638</div><div class="code">${zo(ke.code)}</div><div class="dim2">\uB9C1\uD06C\uB97C \uBCF4\uB0B4\uBA74 \uB204\uB974\uC790\uB9C8\uC790 \uB4E4\uC5B4\uC640\uC694</div></div><div class="row"><button class="btn" id="sh">\uB9C1\uD06C \uBCF4\uB0B4\uAE30</button><button class="btn w" id="n">\uB2EB\uAE30</button></div></div>`);en(e),rn="help",Et(e,"#n",()=>{en(),rn=""}),Et(e,"#sh",async()=>{try{navigator.share?await navigator.share({title:"\uC57C\uC2DD\uACE8\uBAA9",text:"\uBD95\uC5B4\uBE75 \uD3EC\uC7A5\uB9C8\uCC28 \uAC19\uC774 \uD558\uC790",url:n}):(await navigator.clipboard.writeText(n),Mn("\uB9C1\uD06C\uB97C \uBCF5\uC0AC\uD588\uC5B4\uC694"))}catch{}})}var Pl=[["\uBA38\uB9AC","hair",ru,"hc","\uBA38\uB9AC\uC0C9",$a],["\uC637","out",ap,"oc","\uC637 \uC0C9",wi],["\uBAA8\uC790","hat",lp,"tc","\uBAA8\uC790 \uC0C9",wi],["\uC5BC\uAD74","face",cp,"skin","\uD53C\uBD80\uC0C9",Ya],["\uC18C\uD488","ex",hp,"ap","\uC55E\uCE58\uB9C8",wi]],mg={};function Ox(n){Rn="dress",He("#hud").hidden=He("#pad").hidden=He("#tools").hidden=He("#coach").hidden=!0,ye.setView("dress");let e=0,t={...$e.look};ye.mir||(ye.mir=new Ti(t),ye.S.add(ye.mir.root),ye.mirPl=new et().cyl("#8f5328",.6,.66,.12,0,.02,0,{seg:40}).cyl("#ef5a2c",.6,.6,.04,0,.08,0,{seg:40}).cyl("#fff3df",.5,.5,.046,0,.08,0,{seg:40}).mesh(),ye.S.add(ye.mirPl)),ye.mir.root.visible=ye.mirPl.visible=!0,ye.mir.set(t),ye.mir.root.position.y=.03;let i=Kt(`<div class="dtop"><div><button class="btn w s" id="ok">\uB2E4 \uB410\uC5B4\uC694</button><br><input class="nmi" maxlength="6" placeholder="\uC774\uB984" value="${zo($e.name)}" aria-label="\uC774\uB984"></div><div class="coin"><img alt="" src="${Xt.coin}"><span></span></div></div>`),s=Kt('<div class="dress board"></div>');en([i,s]);let r=()=>Pl.reduce((l,c)=>{let h=c[2].find(u=>u[0]===t[c[1]]);return l+(h[2]&&!$e.own[c[1]+h[0]]?h[2]:0)},0),o=()=>{let[l,c,h,u,d,f]=Pl[e];i.querySelector(".coin span").textContent=mn($e.coin);let m=r();s.innerHTML=`<div class="tabs">${Pl.map((_,g)=>`<button class="${g===e?"on":""}" data-i="${g}">${_[0]}</button>`).join("")}</div><div class="grid">${h.map(_=>{let g=c+_[0];if(!mg[g]){let p=new Ti({...xo(c==="hair"?1:0),hat:"none",ap:c==="ex"?-1:8,...c==="hair"?{hc:2}:{},[c]:_[0]});p.anim(.01,0,0,0),mg[g]=c==="out"?ye.icon(p.root,80,{from:[.5,1.05,2.6],at:[0,.42,0]}):ye.icon(p.root,84,{from:[.6,1.25,c==="hair"||c==="hat"?2.95:2.6],at:[0,c==="hat"?.95:.84,0]})}return`<button class="it ${t[c]===_[0]?"on":""}" data-v="${_[0]}"><img alt="" src="${mg[g]}">${_[1]}${_[2]&&!$e.own[c+_[0]]?`<em>${mn(_[2])}</em>`:""}</button>`}).join("")}</div><div class="sw"><span>${d}</span>${u==="ap"?`<button class="nn ${t.ap<0?"on":""}" data-c="-1" aria-label="\uC55E\uCE58\uB9C8 \uC5C6\uC74C"></button>`:""}${f.map((_,g)=>`<button style="background:${_}" class="${t[u]===g?"on":""}" data-c="${g}" aria-label="${d} ${g+1}"></button>`).join("")}</div>${m?`<button class="btn y" id="by">${mn(m)} \uCF54\uC778\uC73C\uB85C \uC0AC\uAE30</button>`:""}`,Et(s,"[data-i]",_=>{e=+_.dataset.i,o()}),Et(s,".it",_=>{let g=s.querySelector(".grid").scrollTop;t[c]=_.dataset.v,ye.mir.set(t),ye.mir.setMood("happy"),ye.mjump=.5,Ae.p("el_pop",.6),a(),o(),s.querySelector(".grid").scrollTop=g}),Et(s,"[data-c]",_=>{t[u]=+_.dataset.c,ye.mir.set(t),a(),o()}),Et(s,"#by",()=>{let _=r();if($e.coin<_)return Mn("\uCF54\uC778\uC774 "+mn(_-$e.coin)+" \uBAA8\uC790\uB77C\uC694. \uC7A5\uC0AC\uD558\uBA74 \uC313\uC5EC\uC694");$e.coin-=_;for(let g of Pl){let p=g[2].find(x=>x[0]===t[g[1]]);p[2]&&($e.own[g[1]+p[0]]=1)}Zt.s("coin",$e.coin),Zt.s("own",$e.own),Ae.k("cash"),Ae.p("el_spark1",.7,1,.15),a(),o()})},a=()=>{let l={...$e.look};for(let c of Pl){let h=c[2].find(u=>u[0]===t[c[1]]);(!h[2]||$e.own[c[1]+h[0]])&&(l[c[1]]=t[c[1]]),l[c[3]]=t[c[3]]}$e.look=l,Zt.s("look",l)};o(),Et(i,"#ok",()=>{$e.name=i.querySelector("input").value.trim().slice(0,6),Zt.s("name",$e.name),a(),Xt.me=Fx(),ye.mir.root.visible=ye.mirPl.visible=!1,n()})}var Fx=()=>{let n=new Ti($e.look);return n.anim(.01,0,0,0),ye.icon(n.root,72,{from:[.6,1.3,2.9],at:[0,.82,0]})},Mx=0,gg=0,_g=0,wx="";function Ux(n){requestAnimationFrame(Ux);let e=(n-Mx)/1e3||.016,t=Math.min(.1,e);Mx=n,ye.perf(e),kx(t)}function kx(n){let e=Ce,t=Rn==="play"&&e&&!e.demo,i=null,s=null;if(t&&Oe){let r=(e.phase==="open"||e.phase==="prep")&&!["out","help"].includes(rn),a=(ut.mv>=9||ut.id==null?ut.x:0)+(ln.ArrowRight||ln.KeyD?1:0)-(ln.ArrowLeft||ln.KeyA?1:0),l=ut.y+(ln.ArrowDown||ln.KeyS?1:0)-(ln.ArrowUp||ln.KeyW?1:0),c=Math.hypot(a,l);if(c>1&&(a/=c,l/=c),c>.15&&(Sn=null),_t==="h"&&e.players.h!==Oe&&(Oe=e.players.h),Sn&&r){Sn.t+=n;let E=Sn.p[0];if(E){let C=E[0]-Oe.x,S=E[1]-Oe.y,v=Math.hypot(C,S);if(v<.1)Sn.p.shift();else{let I=Math.min(1,v*5);a=C/v*I,l=S/v*I}}if(Sn.p.length)Sn.t>4&&(Sn=null);else{if(Sn.k){let[C,S]=Sn.k.split(",").map(Number),v=C+.5-Oe.x,I=S+.5-Oe.y,L=Math.hypot(v,I);Oe.dx=v/L,Oe.dy=I/L,ns({k:"grab",tk:Sn.k,x:+Oe.x.toFixed(3),y:+Oe.y.toFixed(3),dx:+Oe.dx.toFixed(2),dy:+Oe.dy.toFixed(2)})}else Sn.fl&&ns({k:"grab",tk:null,x:+Oe.x.toFixed(3),y:+Oe.y.toFixed(3),dx:+Oe.dx.toFixed(2),dy:+Oe.dy.toFixed(2)});Sn=null,a=l=0}}{let E=1-Math.pow(1e-9,n);Rl+=(a-Rl)*E,Il+=(l-Il)*E,!a&&!l&&Math.hypot(Rl,Il)<.2&&(Rl=Il=0),a=Rl,l=Il}let h=Oe.x,u=Oe.y;r?gd(e,Oe,a,l,n):Oe.mv=0,fg+=Math.hypot(Oe.x-h,Oe.y-u),fg>.72&&(fg=0,Ae.p("step_"+(1+Math.floor(Math.random()*3)),.55,.95+Math.random()*.1));let d=e.phase==="prep"&&e.players[_t]?.lift;i=r?_d({...e,players:{...e.players,[_t]:{...e.players[_t],x:Oe.x,y:Oe.y,dx:Oe.dx,dy:Oe.dy}}},Oe,!!d,_t):null,i&&e.phase==="prep"&&!d&&e.tiles[i]?.fix&&(i=null);let f=Ex||ln.KeyE||ln.KeyK||ln.ShiftLeft||ln.ShiftRight||performance.now()<Ix?1:0;Oe.act=f,Oe.tk=i,Ll&&(Ll=0,r&&ns({k:"grab",tk:i,x:+Oe.x.toFixed(3),y:+Oe.y.toFixed(3),dx:+Oe.dx.toFixed(2),dy:+Oe.dy.toFixed(2)})),ad&&(ad=0,r&&(e.phase==="prep"?d&&(Ll=1):ns({k:"drop",x:+Oe.x.toFixed(3),y:+Oe.y.toFixed(3),dx:+Oe.dx.toFixed(2),dy:+Oe.dy.toFixed(2)})));let m=e.players[_t],_={...e,players:{...e.players,[_t]:{...m,x:Oe.x,y:Oe.y,dx:Oe.dx,dy:Oe.dy}}},g=br(_,_t,i),p=m&&(m.hold||m.lift),x=He("#bGrab"),b=He("#bAct"),y=g.g||(p?"\uB193\uAE30":e.phase==="open"&&$l(e,Oe)>=0?"\uC90D\uAE30":"");Bn(x,"t",y||(e.phase==="prep"?"\uB4E4\uAE30":"\uC7A1\uAE30"),E=>x.firstChild.textContent=E),x.classList.toggle("dim",!y),x.classList.toggle("go",!!g.a),Bn(b,"t","\uB193\uAE30",E=>b.firstChild.textContent=E),b.hidden=!(p&&e.phase==="open"&&y!=="\uB193\uAE30"),He("#bLove").hidden=Object.keys(e.players).length<2,yr&&e.phase==="open"&&(s=Ad({...e,players:{...e.players,[_t]:{...m,x:Oe.x,y:Oe.y}}},_t));let R=He("#coach");if(R.hidden=!s,s&&Bn(R,"t",s.t,E=>R.textContent=E),_t==="h"){for(gg+=n;gg>=1/30;){gg-=1/30;let E=e.phase;Td(e,1/30),E!==e.phase&&ud()}if(ke&&(ug+=n,ug>.1||od)){ug=0,od=0;let E=JSON.stringify(e,(C,S)=>typeof S=="number"&&!Number.isInteger(S)?Math.round(S*1e3)/1e3:C==="tg0"||C==="seed"?void 0:S);E!==vx&&(vx=E,ke.send("st",E))}}else if(ke){if(_g+=n,_g>.075){_g=0;let E=[Oe.x.toFixed(2),Oe.y.toFixed(2),Oe.dx.toFixed(2),Oe.dy.toFixed(2),Oe.mv.toFixed(1),f,i||""].join("|");E!==wx&&(wx=E,ke.send("in",E))}performance.now()-rd>9e3&&e.phase==="open"&&(rd=performance.now(),Mn("\uC0C1\uB300 \uD654\uBA74\uC774 \uAEBC\uC838 \uC788\uC5B4\uC694"))}let T=Object.values(e.tiles).filter(E=>E.t==="mold"&&["a","b","flip","done"].includes(E.st)).length;Ae.siz&&(Ae.siz.gain.value+=((e.phase==="open"?Math.min(.8,T*.4):0)-Ae.siz.gain.value)*.08)}(Rn==="play"||e&&e.demo)&&rR(),Rn==="dress"&&ye.mir&&(ye.mirT=(ye.mirT||0)+n,ye.mjump=Math.max(0,(ye.mjump||0)-n),ye.mir.root.position.y=.1+Math.abs(Math.sin(ye.mjump*Math.PI*2))*.14,ye.mir.root.rotation.y=Math.sin(ye.mirT*.7)*.45,ye.mir.anim(n,0,0,ye.mjump>0?4:0),ye.mjump||ye.mir.setMood("")),ye.sync(e,t?_t:null,t?Oe:null,n,i,s?.k),sR(n),t&&oR()}(async()=>{try{await Promise.all([rp("a/"),document.fonts.load("40px Jua")]),$e.look||($e.look=xo(Cl?1:0),Zt.s("look",$e.look)),ye=new au(He("#cv")),ye.redrawSign(),ye.resize(),addEventListener("resize",()=>ye.resize());for(let n of["fish:bean","fish:custard","oden","bag","batter","bean","custard","mold","counter","coin","heart","shoe","fire","pan","jar"])Xt[n]=ye.icon(Ki(n),n==="mold"?100:84,n.startsWith("fish")?{dir:[.1,1.6,1]}:{});Xt.fish=Xt["fish:bean"],Xt.tang=ye.icon(Ki("tang")),Xt.cafe=ye.icon(Ki("cafe")),Xt.burger=ye.icon(Ki("burger")),Xt.pizza=ye.icon(Ki("pizza")),Xt.me=Fx(),He("#bLove").innerHTML=`<img alt="\uD558\uD2B8 \uBCF4\uB0B4\uAE30" src="${Xt.heart}">`,He("#bSnd").textContent="\uC18C\uB9AC",Cl&&/^\d{4}$/.test(Cl)&&($e.code=Cl,Zt.s("code",Cl)),vr(),requestAnimationFrame(Ux),He("#load").style.opacity=0,setTimeout(()=>He("#load").remove(),450),window.__g={get st(){return Ce},get pos(){return Oe},S:Cd,W:ye,M:dp,tick:kx,run:Sg,me:$e,get net(){return ke},get mode(){return Rn}}}catch(n){console.error(n),He("#load p").textContent="\uD654\uBA74\uC744 \uC5EC\uB294 \uB370 \uC2E4\uD328\uD588\uC5B4\uC694. \uC0C8\uB85C\uACE0\uCE68\uD574 \uC8FC\uC138\uC694"}})();addEventListener("pagehide",()=>{_t==="h"&&ud()});document.addEventListener("contextmenu",n=>n.preventDefault());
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
