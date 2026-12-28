var dx=Object.defineProperty;var eg=(n,e)=>{for(var t in e)dx(n,t,{get:e[t],enumerable:!0})};var ed={};eg(ed,{BAL:()=>je,CARDS:()=>Ji,GOODS:()=>vl,H:()=>Bt,PREP:()=>_l,SHOPS:()=>gl,SLOTS:()=>ng,W:()=>Yn,addPlayer:()=>ar,addStation:()=>Xu,aim:()=>Vu,baseTiles:()=>sg,buy:()=>$u,dayCfg:()=>Sl,emit:()=>Et,freeTile:()=>Wu,grab:()=>Gu,guide:()=>Qu,hint:()=>ju,layoutBad:()=>qu,mod:()=>Cn,move:()=>zu,newGame:()=>xl,nextDay:()=>Zu,pickCard:()=>Ju,plateAdd:()=>bs,removePlayer:()=>bl,saveOf:()=>Bu,setReady:()=>Yu,solid:()=>Ti,spd:()=>og,step:()=>Ku,target:()=>lr});var je={speed:3.5,radius:.29,dayLen:125,rush:[.45,.8],lives:3,mold:{a:6,b:6,burn:9},grill:{cook:7,burn:9},oden:{refill:7,max:4},next:15e4,chop:1.5,wash:1.6,scrape:1,jug:4,plates:4,bagMax:4,days:[[15,80,2],[14.5,80,2],[14,78,2],[13.5,78,3],[13,75,3],[12.4,72,3],[11.8,70,3]],solo:{gap:1.55,pat:1.25},price:{"fish:bean":700,"fish:custard":900,oden:1e3,bun:800,patty:1800,lettuce_c:500,tomato_c:600,cheese_c:700},tip:.35,combo:.05,comboMax:8,teamBonus:.2,loveServe:20,loveTime:9,target:[7e3,9e3,11e3,14e3,17e3,2e4,23e3],growth:1.12},Yn=9,Bt=6,ng=[1,3,5,7],gl={bung:{name:"\uBD95\uC5B4\uBE75 \uD3EC\uC7A5\uB9C8\uCC28",menu:["fish:bean"],map:{"0,1":"batter","0,2":"bean","0,3":"counter","0,4":"bag","3,3":"mold","4,3":"mold","5,3":"counter","8,1":"counter","8,2":"counter","8,3":"counter","8,4":"bin"}},burger:{name:"\uD584\uBC84\uAC70 \uAC00\uAC8C",menu:["bun","patty","lettuce_c"],map:{"0,1":"bun","0,2":"pattyraw","0,3":"lettuce","0,4":"bin","3,3":"counter","4,3":"counter","5,3":"counter","8,1":"plates","8,2":"grill","8,3":"grill","8,4":"sink","2,5":"board","6,5":"counter"}}},Ji={custard:{shop:"bung",t:"\uC288\uD06C\uB9BC \uBD95\uC5B4\uBE75",d:"\uC0C8 \uBA54\uB274 \xB7 \uB2E8\uAC00 \uC0C1\uC2B9",g:"fish:custard",st:"custard",menu:"fish:custard"},oden:{shop:"bung",t:"\uC5B4\uBB35 \uAF2C\uCE58",d:"\uC0C8 \uBA54\uB274 \xB7 \uB0C4\uBE44\uAC00 \uC54C\uC544\uC11C \uB053\uC74C",g:"oden",st:"oden",menu:"oden"},cheese:{shop:"burger",t:"\uCE58\uC988 \uCD94\uAC00",d:"\uC0C8 \uC7AC\uB8CC \xB7 \uB2E8\uAC00 \uC0C1\uC2B9",g:"cheese_c",st:"cheese",menu:"cheese_c"},tomato:{shop:"burger",t:"\uD1A0\uB9C8\uD1A0 \uCD94\uAC00",d:"\uC0C8 \uC7AC\uB8CC \xB7 \uB2E8\uAC00 \uC0C1\uC2B9",g:"tomato_c",st:"tomato",menu:"tomato_c"},fire:{t:"\uC13C \uBD88",d:"\uAD7D\uAE30 20% \uBE68\uB77C\uC9D0",g:"fire",max:2},thick:{t:"\uB450\uAEBC\uC6B4 \uBD88\uD310",d:"\uD0C0\uAE30\uAE4C\uC9C0 5\uCD08 \uB354",g:"pan",max:2},regular:{t:"\uB2E8\uACE8 \uC190\uB2D8",d:"\uCC38\uC744\uC131 15% \uC99D\uAC00",g:"heart",max:2},rumor:{t:"\uB9DB\uC9D1 \uC18C\uBB38",d:"\uC190\uB2D8 15% \uC99D\uAC00 \xB7 \uB2E8\uAC00 20% \uC99D\uAC00",g:"coin",max:3},shoes:{t:"\uD3B8\uD55C \uC6B4\uB3D9\uD654",d:"\uC774\uB3D9 \uC18D\uB3C4 10% \uC99D\uAC00",g:"shoe",max:2},hands:{t:"\uBE60\uB978 \uC190",d:"\uC370\uAE30\xB7\uC124\uAC70\uC9C0 50% \uBE68\uB77C\uC9D0",g:"knife",max:1,shop:"burger"},jug:{t:"\uD070 \uC8FC\uC804\uC790",d:"\uD55C \uBC88\uC5D0 2\uBC88 \uB354 \uBD80\uC74C",g:"batter",max:2,shop:"bung"},jar:{t:"\uD301 \uD56D\uC544\uB9AC",d:"\uD301 40% \uC99D\uAC00",g:"jar",max:2}},vl={bung:[["mold",15e3],["counter",3e3]],burger:[["grill",9e3],["board",6e3],["counter",2500]]},_l={lettuce:"lettuce_c",tomato:"tomato_c"},ig=["bun","patty","lettuce_c","tomato_c","cheese_c"],yl={batter:"batter",bean:"bean",custard:"custard",bag:"bag",bun:"bun",pattyraw:"pattyraw",lettuce:"lettuce",tomato:"tomato",cheese:"cheese_c"},rn=(n,e)=>n+","+e;function sg(n){let e={};for(let t=0;t<Yn;t++)e[rn(t,0)]={t:"counter",fix:1},(n==="burger"||t<2||t>6)&&(e[rn(t,Bt-1)]={t:"counter"});for(let t=1;t<Bt-1;t++)e[rn(0,t)]={t:"counter"},e[rn(Yn-1,t)]={t:"counter"};if(n!=="burger")for(let t=2;t<=6;t++)e[rn(t,Bt-1)]={t:"counter"};ng.forEach((t,i)=>e[rn(t,0)]={t:"serve",slot:i,fix:1});for(let t in gl[n].map)e[t]={t:gl[n].map[t]};return e}function xl(n,e){let t={shop:n,phase:"prep",day:1,money:0,cards:{},menu:[...gl[n].menu],tiles:sg(n),players:{},cust:[],time:0,rev:0,served:0,lost:0,combo:0,bestCombo:0,team:0,love:0,loveT:0,spawnT:2,nid:1,ev:[],evn:0,pick:null,ready:{},best:0,seed:Math.random()*1e9|0};return e&&Object.assign(t,JSON.parse(JSON.stringify(e))),Ro(t),t}var Bu=n=>{let e={};for(let t in n.tiles){let i=n.tiles[t];e[t]={t:i.t},i.fix&&(e[t].fix=1),i.slot!=null&&(e[t].slot=i.slot)}return{shop:n.shop,day:n.day,money:n.money,cards:n.cards,menu:n.menu,tiles:e,best:n.best,pick:n.phase==="pick"?n.pick:null}};function Ai(n){n.seed=n.seed+1831565813|0;let e=Math.imul(n.seed^n.seed>>>15,1|n.seed);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}function Ro(n){n.cust=[],n.time=0,n.rev=0,n.tips=0,n.served=0,n.lost=0,n.combo=0,n.bestCombo=0,n.team=0,n.love=0,n.loveT=0,n.spawnT=2,n.ready={},n.dirtyQ=[],n.rush=0,n.stat={burnt:0,wrong:0,noplate:0};for(let e in n.tiles){let t=n.tiles[e];t.i=null,t.p=0,t.t==="mold"&&(t.st="empty",t.n=0,t.f=null),t.t==="plates"&&(t.n=je.plates),t.t==="sink"&&(t.n=0),t.t==="oden"&&(t.n=je.oden.max)}for(let e in n.players)n.players[e].hold=null,n.players[e].lift=null}function Et(n,e,t){n.ev.push({n:++n.evn,k:e,...t}),n.ev.length>24&&n.ev.shift()}function ar(n,e,t,i){n.players[e]={x:e==="h"?3.5:5.5,y:2.5,dx:0,dy:1,mv:0,hold:null,lift:null,act:0,busy:0,look:t,name:i}}function bl(n,e){let t=n.players[e];t&&(t.hold&&t.hold.k==="plate"&&rg(n),t.lift&&gx(n,t.lift),delete n.players[e],delete n.ready[e])}function rg(n){for(let e in n.tiles)if(n.tiles[e].t==="sink"){n.tiles[e].n++;return}}var Cn=(n,e)=>n.cards[e]||0,og=n=>je.speed*(1+.1*Cn(n,"shoes"));function Sl(n){let e=Math.min(n.day,7)-1,t=Math.max(0,n.day-7),[i,s,r]=je.days[e];return i*=Math.pow(.96,t)*Math.pow(.87,Cn(n,"rumor")),s*=Math.pow(.98,t)*(1+.15*Cn(n,"regular")),n.shop==="burger"&&(i*=1.35,s*=1.3),Object.keys(n.players).length<2&&(i*=je.solo.gap,s*=je.solo.pat),{gap:Math.max(4.5,i),pat:Math.max(28,s),size:r}}function lr(n){let e=Math.min(n.day,7)-1,t=je.target[e]*Math.pow(je.growth,Math.max(0,n.day-7));return n.shop==="burger"&&(t*=2.3),Object.keys(n.players).length<2&&(t*=.6),Math.round(t/500)*500}function Ti(n,e,t){return e<0||t<0||e>=Yn||t>=Bt||!!n.tiles[rn(e,t)]}function zu(n,e,t,i,s){let r=Math.hypot(t,i);if(e.mv=r>.12?Math.min(1,r):0,!e.mv)return;let o=og(n)*Math.min(1,r*1.15)*s,a=t/r,c=i/r;e.dx=a,e.dy=c;let l=je.radius,h=(f,m)=>Ti(n,Math.floor(f-l),Math.floor(m-l))||Ti(n,Math.floor(f+l),Math.floor(m-l))||Ti(n,Math.floor(f-l),Math.floor(m+l))||Ti(n,Math.floor(f+l),Math.floor(m+l)),u=e.x+a*o,d=e.y+c*o;if(!h(u,e.y))e.x=u;else if(Math.abs(a)>.7&&Math.abs(c)<.5){let f=Math.floor(e.y)+.5,m=Math.sign(f-e.y)*Math.min(o*.7,Math.abs(f-e.y));!h(e.x,e.y+m)&&!Ti(n,Math.floor(e.x+Math.sign(a)*.8),Math.floor(e.y))&&(e.y+=m)}if(!h(e.x,d))e.y=d;else if(Math.abs(c)>.7&&Math.abs(a)<.5){let f=Math.floor(e.x)+.5,m=Math.sign(f-e.x)*Math.min(o*.7,Math.abs(f-e.x));!h(e.x+m,e.y)&&!Ti(n,Math.floor(e.x),Math.floor(e.y+Math.sign(c)*.8))&&(e.x+=m)}}function Vu(n,e,t){let i=null,s=-9,r=Math.floor(e.x),o=Math.floor(e.y);for(let a=o-1;a<=o+1;a++)for(let c=r-1;c<=r+1;c++){if(c<0||a<0||c>=Yn||a>=Bt)continue;let l=rn(c,a),h=!!n.tiles[l];if((t?h:!h)||t&&c===r&&a===o)continue;let u=c+.5-e.x,d=a+.5-e.y,f=Math.hypot(u,d);if(f>1.28)continue;let m=(u*e.dx+d*e.dy)/f;if(m<.35)continue;let _=m*1.5-f;_>s&&(s=_,i=l)}return i}var en=(n,e)=>(n.by=n.by||{},n.by[e]=1,n),Hu=(n,e)=>{n.by={...n.by||{},...e.by||{}}};function ag(n,e){let t=n.players[e];for(let i in n.players){if(i===e)continue;let s=n.players[i],r=s.x-t.x,o=s.y-t.y,a=Math.hypot(r,o);if(a<1.15&&(r*t.dx+o*t.dy)/(a||1)>.55)return i}return null}function bs(n,e){return!ig.includes(e.k)||n.c.includes(e.k)?!1:(n.c.push(e.k),Hu(n,e),!0)}function ml(n,e,t){return n.c.length>=je.bagMax?!1:(n.c.push(e),t&&Hu(n,t),!0)}var fx=(n,e)=>n.length===e.length&&[...n].sort().join()===[...e].sort().join();function Gu(n,e,t){let i=n.players[e];if(!i)return;if(n.phase==="prep")return mx(n,e,t);if(n.phase!=="open")return;let s=i.hold,r=ag(n,e);if(r&&s&&!n.players[r].hold&&!t){n.players[r].hold=en(s,e),i.hold=null,Et(n,"give",{x:i.x,y:i.y,id:e});return}let o=n.tiles[t];if(!o){r&&s&&!n.players[r].hold&&(n.players[r].hold=en(s,e),i.hold=null,Et(n,"give",{x:i.x,y:i.y,id:e}));return}let[a,c]=t.split(",").map(Number),l=(d,f)=>Et(n,d,{x:a+.5,y:c+.5,id:e,...f}),h=d=>{i.hold=en(d,e),l("take")},u=d=>l("bad",{m:d});if(o.i&&!s&&(o.t==="counter"||o.t==="board"))return i.hold=en(o.i,e),o.i=null,o.p=0,l("take");if(yl[o.t]){let d=yl[o.t];if(d==="batter"||d==="bean"||d==="custard"){let f=je.jug+2*Cn(n,"jug");return s?s.k===d?s.n<f?(s.n=f,l("take")):(i.hold=null,l("put")):u("\uC190\uC744 \uBE44\uC6B0\uACE0 \uC7A1\uAE30"):h({k:d,n:f})}if(d==="bag"){if(!s)return i.hold=en({k:d,c:[]},e),l("bag");if(s.k==="bag"&&!s.c.length)return i.hold=null,l("put");if(s.k==="fish"){let f={k:"bag",c:["fish:"+s.f]};return Hu(f,s),i.hold=en(f,e),l("put")}return u("\uC190\uC744 \uBE44\uC6B0\uACE0 \uC7A1\uAE30")}return s?s.k===d?(i.hold=null,l("put")):s.k==="plate"&&bs(s,en({k:d},e))?l("put"):u("\uC190\uC744 \uBE44\uC6B0\uACE0 \uC7A1\uAE30"):h({k:d})}switch(o.t){case"counter":{if(!s)return;if(!o.i)return o.i=s,i.hold=null,l("put");let d=o.i;return s.k==="plate"&&bs(s,d)?(o.i=null,l("put")):d.k==="plate"&&bs(d,en(s,e))?(i.hold=null,l("put")):s.k==="bag"&&d.k==="fish"&&ml(s,"fish:"+d.f,d)?(o.i=null,l("put")):d.k==="bag"&&s.k==="fish"&&ml(d,"fish:"+s.f,en(s,e))?(i.hold=null,l("put")):s.k==="plate"&&d.k==="plate"&&!d.c.length&&s.c.length===0?u("\uC790\uB9AC\uAC00 \uCC38"):(o.i=s,i.hold=en(d,e),l("take"))}case"board":return s?o.i?s.k==="plate"&&bs(s,en(o.i,e))?(o.i=null,o.p=0,l("put")):u("\uB3C4\uB9C8\uAC00 \uCC38"):_l[s.k]?(o.i=s,o.p=0,i.hold=null,l("put")):u("\uC370 \uC218 \uC5C6\uB294 \uC7AC\uB8CC"):void 0;case"bin":{if(!s)return;if(s.k==="plate"){if(!s.c.length)return u("\uBE48 \uC811\uC2DC\uB294 \uBABB \uBC84\uB9BC");s.c=[]}else i.hold=null;return l("bin")}case"plates":{if(s){if(s.k==="plate"&&!s.c.length)return i.hold=null,o.n++,l("put");if(o.n>0&&ig.includes(s.k)){let d={k:"plate",c:[]};return bs(d,en(s,e)),o.n--,i.hold=d,l("put")}return u("\uC190\uC744 \uBE44\uC6B0\uACE0 \uC7A1\uAE30")}return o.n<1?(n.stat.noplate++,u("\uC811\uC2DC \uC5C6\uC74C \xB7 \uC124\uAC70\uC9C0 \uD544\uC694")):(o.n--,h({k:"plate",c:[]}))}case"sink":return u(o.n?"\uC791\uC5C5 \uBC84\uD2BC\uC73C\uB85C \uC124\uAC70\uC9C0":"\uC124\uAC70\uC9C0\uD560 \uC811\uC2DC \uC5C6\uC74C");case"grill":{let d=o.i;return d?s?s.k==="plate"&&d.k==="patty"&&bs(s,en(d,e))?(o.i=null,o.p=0,l("take")):u("\uBD88\uD310\uC774 \uCC38"):d.k==="pattyraw"?u("\uC544\uC9C1 \uC775\uB294 \uC911"):(i.hold=en(d,e),o.i=null,o.p=0,l("take")):s?s.k!=="pattyraw"?u("\uD328\uD2F0\uB9CC \uAD6C\uC6B8 \uC218 \uC788\uC74C"):(o.i=en(s,e),o.p=0,i.hold=null,l("sizzle")):void 0}case"oden":return o.n<1?u("\uB053\uB294 \uC911"):s?s.k==="bag"&&ml(s,"oden",en({},e))?(o.n--,l("broth")):u("\uBD09\uD22C\uC5D0 \uB2F4\uAE30"):(i.hold=en({k:"bag",c:["oden"]},e),o.n--,l("broth"));case"mold":{if(o.st==="empty")return s?s.k!=="batter"?u("\uBC18\uC8FD \uBA3C\uC800"):(o.st="batter",o.by={[e]:1},ku(i),l("pour")):u("\uBC18\uC8FD \uD544\uC694");if(o.st==="batter")return!s||s.k!=="bean"&&s.k!=="custard"?u("\uC18D \uC7AC\uB8CC \uD544\uC694"):(o.st="fill",o.f=s.k,o.p=0,o.by[e]=1,ku(i),l("plop"));if(o.st==="fill")return!s||s.k!=="batter"?u("\uBC18\uC8FD\uC73C\uB85C \uB36E\uAE30"):(o.st="a",o.p=0,o.by[e]=1,ku(i),l("cover"));if(o.st==="done"){let d={k:"fish",f:o.f,by:{...o.by,[e]:1}};if(!s)i.hold=d;else if(s.k==="bag"){if(!ml(s,"fish:"+o.f,d))return u("\uBD09\uD22C\uAC00 \uAF49 \uCC38")}else return u("\uBD09\uD22C\uB098 \uBE48\uC190 \uD544\uC694");return--o.n<=0&&(o.st="empty",o.f=null,o.p=0),l("drop")}return o.st==="burnt"?u("\uC791\uC5C5 \uBC84\uD2BC\uC73C\uB85C \uAE01\uC5B4\uB0B4\uAE30"):o.st==="flip"?u("\uC791\uC5C5 \uBC84\uD2BC\uC73C\uB85C \uB4A4\uC9D1\uAE30"):u("\uAD7D\uB294 \uC911")}case"serve":{let d=n.cust.find(m=>m.slot===o.slot&&m.st==="wait");if(!s)return;if(!d)return u("\uC190\uB2D8 \uC5C6\uC74C");let f=s.k==="bag"||s.k==="plate"?s.c:s.k==="fish"?["fish:"+s.f]:[s.k];return fx(f,d.o)?px(n,e,d,s,l):(n.stat.wrong++,u("\uC8FC\uBB38\uACFC \uB2E4\uB984"))}}}function ku(n){--n.hold.n<=0&&(n.hold=null)}function px(n,e,t,i,s){let r=n.players[e];r.hold=null;let o=t.p/t.pm,a=t.o.reduce((h,u)=>h+je.price[u],0)*(1+.2*Cn(n,"rumor"));n.combo++,n.bestCombo=Math.max(n.bestCombo,n.combo),a*=1+je.combo*Math.min(je.comboMax,n.combo-1);let c=Object.keys(n.players).length>1&&Object.keys(i.by||{}).filter(h=>n.players[h]).length>1,l=o>.35?a*je.tip*o*(1+.4*Cn(n,"jar")):0;c&&(l+=a*je.teamBonus,n.team++,n.loveT||(n.love=Math.min(100,n.love+je.loveServe))),a=Math.round(a/100)*100,l=Math.round(l/100)*100,n.rev+=a+l,n.tips+=l,n.served++,t.st="happy",t.t=0,i.k==="plate"&&n.dirtyQ.push(5),s("serve",{v:a+l,tip:l,team:c,combo:n.combo}),n.love>=100&&(n.love=0,n.loveT=je.loveTime,Et(n,"love",{}))}function mx(n,e,t){let i=n.players[e];if(i.lift){if(!t||n.tiles[t])return Et(n,"bad",{x:i.x,y:i.y,id:e,m:"\uBE48 \uCE78\uC5D0 \uB193\uAE30"});for(let r in n.players){let o=n.players[r],[a,c]=t.split(",").map(Number),l=Math.max(a,Math.min(o.x,a+1)),h=Math.max(c,Math.min(o.y,c+1));if(Math.hypot(o.x-l,o.y-h)<je.radius)return Et(n,"bad",{x:i.x,y:i.y,id:e,m:"\uC0AC\uB78C\uC774 \uC788\uB294 \uCE78"})}return n.tiles[t]=i.lift,i.lift=null,n.ready={},Et(n,"place",{x:i.x,y:i.y,id:e})}let s=n.tiles[t];if(s){if(s.fix)return Et(n,"bad",{x:i.x,y:i.y,id:e,m:"\uCC3D\uAD6C\uB294 \uBABB \uC62E\uAE40"});i.lift=s,delete n.tiles[t],n.ready={},Et(n,"lift",{x:i.x,y:i.y,id:e})}}function Wu(n){for(let e of[2,3,4,1])for(let t of[4,3,5,2,6,1,7]){let i=rn(t,e);if(n.tiles[i]||Object.values(n.players).some(r=>Math.abs(r.x-t-.5)<.85&&Math.abs(r.y-e-.5)<.85))continue;n.tiles[i]={t:"counter"};let s=!qu(n);if(delete n.tiles[i],s)return i}return null}function gx(n,e){let t=Wu(n);if(t)return n.tiles[t]=e,t;for(let i=1;i<Bt;i++)for(let s=0;s<Yn;s++)if(!n.tiles[rn(s,i)])return n.tiles[rn(s,i)]=e,rn(s,i)}function Xu(n,e){let t=null;if(e!=="counter"){for(let i of["8,3","8,2","2,5","3,5","5,5","4,5","6,5","7,5","8,1","1,5","0,3"])if(n.tiles[i]&&n.tiles[i].t==="counter"){t=i;break}}return t||(t=Wu(n)),t?(n.tiles[t]={t:e,i:null,p:0,n:0},e==="mold"&&(n.tiles[t].st="empty"),e==="oden"&&(n.tiles[t].n=je.oden.max),t):null}function qu(n){let e={},t=[];for(let i in n.players){let s=n.players[i],r=rn(Math.floor(s.x),Math.floor(s.y));e[r]=1,t.push(r);break}for(t.length||(t.push("4,2"),e["4,2"]=1);t.length;){let[i,s]=t.pop().split(",").map(Number);for(let[r,o]of[[1,0],[-1,0],[0,1],[0,-1]]){let a=rn(i+r,s+o);i+r<0||s+o<0||i+r>=Yn||s+o>=Bt||e[a]||n.tiles[a]||(e[a]=1,t.push(a))}}for(let i in n.players){let s=n.players[i];if(!e[rn(Math.floor(s.x),Math.floor(s.y))])return"\uB458\uC774 \uC11C\uB85C \uB9C9\uD600 \uC788\uC74C"}for(let i in n.tiles){if(n.tiles[i].t==="counter")continue;let[s,r]=i.split(",").map(Number);if(![[1,0],[-1,0],[0,1],[0,-1]].some(([o,a])=>e[rn(s+o,r+a)]))return"\uC190\uC774 \uC548 \uB2FF\uB294 \uAE30\uAD6C\uAC00 \uC788\uC74C"}return null}function Yu(n,e){if(n.phase!=="prep")return;if(Object.values(n.players).some(i=>i.lift))return Et(n,"msg",{m:"\uB4E0 \uAE30\uAD6C\uB97C \uBA3C\uC800 \uB0B4\uB824\uB193\uAE30"});let t=qu(n);if(t)return Et(n,"msg",{m:t});n.ready[e]=!n.ready[e],Object.keys(n.players).every(i=>n.ready[i])&&(Ro(n),n.phase="open",Et(n,"open",{}))}function $u(n,e){if(n.phase!=="prep")return;let t=vl[n.shop].find(s=>s[0]===e);if(!t)return;if(n.money<t[1])return Et(n,"msg",{m:"\uAC00\uAC8C \uB3C8\uC774 \uBAA8\uC790\uB78C"});let i=Xu(n,e);if(!i)return Et(n,"msg",{m:"\uB193\uC744 \uC790\uB9AC\uAC00 \uC5C6\uC74C"});n.money-=t[1],n.ready={},Et(n,"buy",{at:i})}function Ju(n,e){if(n.phase!=="pick"||!n.pick||!n.pick.includes(e))return;n.cards[e]=Cn(n,e)+1;let t=Ji[e];t.menu&&n.menu.push(t.menu),t.st&&Xu(n,t.st),n.pick=null,n.phase="prep",Ro(n),Et(n,"card",{c:e})}function Zu(n){n.phase==="result"&&(n.ok?(n.day++,n.phase="pick",n.pick||_x(n)):(n.phase="prep",Ro(n)))}function _x(n){let e=Object.keys(Ji).filter(r=>{let o=Ji[r];return(!o.shop||o.shop===n.shop)&&Cn(n,r)<(o.max||1)}),t=e.filter(r=>Ji[r].menu),i=e.filter(r=>!Ji[r].menu),s=[];for(t.length&&s.push(t[Math.floor(Ai(n)*t.length)]);s.length<3&&i.length;)s.push(i.splice(Math.floor(Ai(n)*i.length),1)[0]);for(;s.length<3;){let r=t.find(o=>!s.includes(o));if(!r)break;s.push(r)}n.pick=s,s.length||(n.phase="prep",Ro(n))}function yx(n,e){let t=1+Math.floor(Ai(n)*e.size);if(n.shop==="bung"){let r=[];for(let o=0;o<t;o++)r.push(n.menu[Math.floor(Ai(n)*n.menu.length)]);return r}let i=n.menu.filter(r=>r!=="bun"&&r!=="patty"),s=["bun","patty"];for(let r of i)Ai(n)<(n.day<4?.45:.55)&&s.push(r);return s}function Ku(n,e){for(let c in n.players){let l=n.players[c];if(l.busy=0,!l.act||n.phase!=="open")continue;let h=n.tiles[l.tk];if(!h)continue;let[u,d]=l.tk.split(",").map(Number),f=(_,g)=>Et(n,_,{x:u+.5,y:d+.5,id:c,...g}),m=1+.5*Cn(n,"hands");if(h.t==="board"&&h.i&&_l[h.i.k]&&!l.hold)l.busy=1,h.p+=e*m/je.chop,h.p>=1&&(h.i={k:_l[h.i.k],by:{...h.i.by||{},[c]:1}},h.p=0,f("chopped"));else if(h.t==="sink"&&h.n>0&&!l.hold){if(l.busy=2,h.p+=e*m/je.wash,h.p>=1){h.p=0,h.n--;for(let _ in n.tiles)if(n.tiles[_].t==="plates"){n.tiles[_].n++;break}f("washed")}}else h.t==="mold"&&h.st==="flip"?(h.st="b",h.p=0,h.by[c]=1,f("flip")):h.t==="mold"&&h.st==="burnt"&&(l.busy=3,h.p+=e/je.scrape,h.p>=1&&(h.st="empty",h.p=0,h.f=null,f("scraped")))}if(n.phase!=="open")return;let t=Sl(n),i=1+.2*Cn(n,"fire"),s=5*Cn(n,"thick"),r=n.loveT>0;r&&(n.loveT=Math.max(0,n.loveT-e));for(let c in n.tiles){let l=n.tiles[c],[h,u]=c.split(",").map(Number),d=f=>Et(n,f,{x:h+.5,y:u+.5});if(l.t==="mold"){let f=je.mold;if(l.st==="a")l.p+=e*i/f.a,l.p>=1&&(l.st="flip",l.p=0,d("ding"));else if(l.st==="b")l.p+=e*i/f.b,l.p>=1&&(l.st="done",l.n=2,l.p=0,d("done"));else if((l.st==="flip"||l.st==="done")&&!r){let m=l.p;l.p+=e/(f.burn+s),m<.6&&l.p>=.6&&d("warn"),l.p>=1&&(n.stat.burnt+=l.st==="done"?l.n:2,l.st="burnt",l.n=0,l.p=0,d("burnt"))}}if(l.t==="grill"&&l.i){let f=je.grill;if(l.i.k==="pattyraw")l.p+=e*i/f.cook,l.p>=1&&(l.i.k="patty",l.p=0,d("done"));else if(l.i.k==="patty"&&!r){let m=l.p;l.p+=e/(f.burn+s),m<.6&&l.p>=.6&&d("warn"),l.p>=1&&(n.stat.burnt++,l.i={k:"pattyburnt"},l.p=0,d("burnt"))}}l.t==="oden"&&l.n<je.oden.max&&(l.p+=e*i/je.oden.refill,l.p>=1&&(l.p=0,l.n++,d("ding")))}n.dirtyQ=n.dirtyQ.map(c=>c-e).filter(c=>c<=0?(rg(n),!1):!0),n.time+=e;let o=()=>{let c=new Set(n.cust.filter(l=>l.st!=="happy"&&l.st!=="angry").map(l=>l.slot));return[0,1,2,3].filter(l=>!c.has(l))},a=c=>{let l=yx(n,t),h=t.pat+(n.shop==="bung"?(l.length-1)*6:(l.length-2)*5);n.cust.push({id:n.nid++,slot:c,o:l,p:h,pm:h,st:"come",t:0,v:Math.floor(Ai(n)*1e6)})};if(n.day>=3&&n.rush<4){let c=je.rush[n.rush>>1]*je.dayLen;if(!(n.rush&1)&&n.time>c-5)n.rush++,Et(n,"rush",{});else if(n.rush&1&&n.time>c){n.rush++;for(let l=0;l<2;l++){let h=o();h.length&&a(h[Math.floor(Ai(n)*h.length)])}n.spawnT=Math.max(n.spawnT,0)+t.gap}}if(n.time<je.dayLen){if(n.spawnT-=e,n.spawnT<=0){let c=o();c.length?(a(c[Math.floor(Ai(n)*c.length)]),n.spawnT=t.gap*(.75+Ai(n)*.5)):n.spawnT=1}!n.cust.some(c=>c.st==="wait"||c.st==="come")&&n.spawnT>2.5&&(n.spawnT=2.5)}for(let c of n.cust)if(c.t+=e,c.st==="come"&&c.t>1.1)c.st="wait",Et(n,"cust",{slot:c.slot});else if(c.st==="wait"&&!r){let l=c.p;c.p-=e,l/c.pm>=.25&&c.p/c.pm<.25&&Et(n,"hurry",{slot:c.slot}),c.p<=0&&(c.st="angry",c.t=0,n.lost++,n.combo=0,Et(n,"lost",{slot:c.slot}))}n.cust=n.cust.filter(c=>!((c.st==="happy"||c.st==="angry")&&c.t>2)),(n.lost>=je.lives||n.time>=je.dayLen&&!n.cust.some(c=>c.st==="wait"||c.st==="come"))&&vx(n)}function vx(n){let e=lr(n);n.tg=e,n.ok=n.lost<je.lives,n.stars=n.ok?1+(n.rev>=e?1:0)+(n.rev>=e*1.35&&n.lost===0?1:0):0,n.money+=n.rev,n.best=Math.max(n.best||0,n.rev),n.coin=Math.round((n.rev*.1+n.stars*300)/100)*100,n.newBest=n.rev>=n.best,n.phase="result";for(let t in n.players)n.players[t].hold=null;Et(n,n.ok?"win":"lose",{})}function ju(n,e,t){let i=n.players[e];if(!i)return{};if(n.phase==="prep")return{g:i.lift?"\uB193\uAE30":t&&n.tiles[t]&&!n.tiles[t].fix?"\uB4E4\uAE30":""};if(n.phase!=="open")return{};let s=i.hold,r=n.tiles[t],o=ag(n,e);if(s&&o&&!n.players[o].hold&&(!r||!t))return{g:"\uAC74\uB124\uAE30"};if(!r)return{};if(yl[r.t]){let a=yl[r.t];return{g:s?s.k===a?s.n&&s.n<je.jug+2*Cn(n,"jug")?"\uCC44\uC6B0\uAE30":"\uB193\uAE30":s.k==="fish"&&a==="bag"?"\uB2F4\uAE30":"":"\uC7A1\uAE30"}}switch(r.t){case"counter":return{g:s?r.i?s.k==="bag"&&r.i.k==="fish"||s.k==="fish"&&r.i.k==="bag"?"\uB2F4\uAE30":"\uBC14\uAFB8\uAE30":"\uB193\uAE30":r.i?"\uC7A1\uAE30":""};case"bin":return{g:s?"\uBC84\uB9AC\uAE30":""};case"oden":return{g:r.n&&(!s||s.k==="bag")?"\uB2F4\uAE30":""};case"serve":return{g:s?"\uC8FC\uAE30":""};case"mold":return r.st==="empty"?{g:s&&s.k==="batter"?"\uBD93\uAE30":""}:r.st==="batter"?{g:s&&(s.k==="bean"||s.k==="custard")?"\uC18D \uB123\uAE30":""}:r.st==="fill"?{g:s&&s.k==="batter"?"\uBC18\uC8FD \uB36E\uAE30":""}:r.st==="flip"?{a:"\uB4A4\uC9D1\uAE30"}:r.st==="burnt"?{a:"\uAE01\uAE30"}:r.st==="done"?{g:s?s.k==="bag"?"\uB2F4\uAE30":"":"\uAEBC\uB0B4\uAE30"}:{}}return{}}var tg={"fish:bean":"\uD325","fish:custard":"\uC288\uD06C\uB9BC",oden:"\uC5B4\uBB35"};function Qu(n,e){let t=n.players[e];if(!t||n.phase!=="open"||n.shop!=="bung")return null;let i=t.hold,s=E=>{let[C,M]=E.split(",").map(Number);return Math.hypot(C+.5-t.x,M+.5-t.y)},r=E=>Object.keys(n.tiles).filter(C=>n.tiles[C].t===E),o=E=>E.sort((C,M)=>s(C)-s(M))[0],a=E=>r("mold").filter(C=>n.tiles[C].st===E),c=n.cust.filter(E=>E.st==="wait").sort((E,C)=>E.p-C.p),l=(E,C)=>{let M=[...E];for(let y of C||[]){let R=M.indexOf(y);if(R<0)return null;M.splice(R,1)}return M},h=(E,C)=>E?{k:E,t:C}:null;if(a("flip").length)return h(o(a("flip")),"\uC791\uC5C5 \uBC84\uD2BC\uC73C\uB85C \uB4A4\uC9D1\uAE30");if(a("burnt").length&&!i)return h(o(a("burnt")),"\uC791\uC5C5 \uBC84\uD2BC\uC744 \uAFB9 \uB20C\uB7EC \uAE01\uC5B4\uB0B4\uAE30");let u=E=>a("done").filter(C=>"fish:"+n.tiles[C].f===E),d=()=>{let E=r("oden")[0];return E&&n.tiles[E].n?E:null},f=E=>E==="oden"?!!d():u(E).length>0,m=E=>E==="oden"||r("mold").some(C=>{let M=n.tiles[C];return"fish:"+M.f===E&&(M.st==="b"||M.st==="a"&&M.p>.5)}),_=r("counter"),g=_.filter(E=>n.tiles[E].i&&n.tiles[E].i.k==="bag"),p=_.filter(E=>!n.tiles[E].i&&!E.endsWith(",0")),b=E=>h(r("serve").find(C=>n.tiles[C].slot===E.slot),"\uC190\uB2D8\uC5D0\uAC8C \uC8FC\uAE30");if(i&&i.k==="fish"){let E="fish:"+i.f,C=c.find(M=>M.o.length===1&&M.o[0]===E);return C?b(C):c.some(M=>M.o.includes(E))?h(o(r("bag")),"\uBD09\uD22C\uC5D0 \uB2F4\uAE30"):h(o(r("bin")),"\uC548 \uC4F0\uB294 \uBD95\uC5B4\uBE75 \uBC84\uB9AC\uAE30")}if(i&&i.k==="bag"){let E=null;for(let C of c){let M=l(C.o,i.c);if(M){if(!M.length)return b(C);E=E||[C,M];for(let y of M)if(f(y))return y==="oden"?h(d(),"\uC5B4\uBB35 \uB2F4\uAE30"):h(o(u(y)),tg[y]+" \uBD95\uC5B4\uBE75 \uB2F4\uAE30")}}return E&&E[1].some(m)?null:i.c.length?!E&&c.length?h(o(r("bin")),"\uC8FC\uBB38\uC5D0 \uC5C6\uB294 \uC74C\uC2DD \uBC84\uB9AC\uAE30"):h(o(p),"\uBD09\uD22C \uC7A0\uAE50 \uB0B4\uB824\uB193\uAE30"):h(o(r("bag")),"\uBD09\uD22C \uB3CC\uB824\uB193\uAE30")}let x=[...g.flatMap(E=>n.tiles[E].i.c),...Object.values(n.players).flatMap(E=>E.hold&&E.hold.k==="bag"?E.hold.c:[])],S=c.flatMap(E=>E.o);for(let E of x){let C=S.indexOf(E);C>=0&&S.splice(C,1)}let A=E=>S.filter(C=>C===E).length-r("mold").filter(C=>"fish:"+n.tiles[C].f===E&&n.tiles[C].st!=="burnt").reduce((C,M)=>C+(n.tiles[M].st==="done"?n.tiles[M].n:2),0),I=()=>n.menu.filter(E=>E.startsWith("fish")).map(E=>[E,A(E)]).sort((E,C)=>C[1]-E[1])[0][0].slice(5);if(i&&i.k==="batter")return a("fill").length?h(o(a("fill")),"\uBC18\uC8FD\uC73C\uB85C \uB36E\uAE30"):a("empty").length?h(o(a("empty")),"\uD2C0\uC5D0 \uBC18\uC8FD \uBD93\uAE30"):h(o(r("batter")),"\uC8FC\uC804\uC790 \uB3CC\uB824\uB193\uAE30");if(i&&(i.k==="bean"||i.k==="custard"))return a("batter").length?h(o(a("batter")),"\uC18D \uB123\uAE30"):h(o(r(i.k)),"\uC81C\uC790\uB9AC\uC5D0 \uB3CC\uB824\uB193\uAE30");if(!i){let E=o(g.filter(C=>c.some(M=>{let y=l(M.o,n.tiles[C].i.c);return y&&(!y.length||y.some(f))})));if(E)return h(E,"\uBD09\uD22C \uB2E4\uC2DC \uC7A1\uAE30");if(S.some(f)&&!Object.keys(n.players).some(C=>C!==e&&n.players[C].hold&&n.players[C].hold.k==="bag"))return h(o(r("bag")),"\uBD09\uD22C \uC7A1\uAE30");if(a("fill").length)return h(o(r("batter")),"\uBC18\uC8FD \uC8FC\uC804\uC790 \uC7A1\uAE30");if(a("batter").length){let C=I();return h(o(r(C)),tg["fish:"+C]+" \uC7A1\uAE30")}if(a("empty").length)return h(o(r("batter")),"\uBC18\uC8FD \uC8FC\uC804\uC790 \uC7A1\uAE30");if(n.menu.some(C=>C.startsWith("fish")&&A(C)>0)){let C=a("done").filter(M=>!S.includes("fish:"+n.tiles[M].f));if(C.length)return h(o(C),"\uC548 \uC4F0\uB294 \uBD95\uC5B4\uBE75 \uAEBC\uB0B4\uAE30")}}return null}var Ug=0,Hd=1,Fg=2;var Gd=1,Ac=2,pi=3,jn=0,mn=1,mi=2,ki=0,Cs=1,Wd=2,Xd=3,qd=4,kg=5,is=100,Bg=101,zg=102,Vg=103,Hg=104,Gg=200,Wg=201,Xg=202,qg=203,Kl=204,jl=205,Yg=206,$g=207,Jg=208,Zg=209,Kg=210,jg=211,Qg=212,e_=213,t_=214,Cc=0,Rc=1,Ic=2,Rs=3,Pc=4,Dc=5,Nc=6,Lc=7,Oc=0,n_=1,i_=2,Bi=0,s_=1,r_=2,o_=3,a_=4,l_=5,c_=6,h_=7;var Yd=300,Os=301,Us=302,Uc=303,Fc=304,_a=306,Ar=1e3,ns=1001,Ql=1002,kn=1003,u_=1004;var ya=1005;var Pn=1006,kc=1007;var cs=1008;var ti=1009,$d=1010,Jd=1011,qr=1012,Bc=1013,hs=1014,gi=1015,Yr=1016,zc=1017,Vc=1018,$r=1020,Zd=35902,Kd=35899,jd=1021,Qd=1022,zn=1023,Cr=1026,Jr=1027,ef=1028,Hc=1029,tf=1030,Gc=1031;var Wc=1033,va=33776,xa=33777,ba=33778,Sa=33779,Xc=35840,qc=35841,Yc=35842,$c=35843,Jc=36196,Zc=37492,Kc=37496,jc=37808,Qc=37809,eh=37810,th=37811,nh=37812,ih=37813,sh=37814,rh=37815,oh=37816,ah=37817,lh=37818,ch=37819,hh=37820,uh=37821,dh=36492,fh=36494,ph=36495,mh=36283,gh=36284,_h=36285,yh=36286;var Vo=2300,ec=2301,Jl=2302,Id=2400,Pd=2401,Dd=2402;var d_=3200,f_=3201;var nf=0,p_=1,zi="",qt="srgb",Is="srgb-linear",Ho="linear",mt="srgb";var Ts=7680;var Nd=519,m_=512,g_=513,__=514,sf=515,y_=516,v_=517,x_=518,b_=519,tc=35044;var rf="300 es",Kn=2e3,Go=2001;var Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var td=Math.PI/180,nc=180/Math.PI;function Li(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function st(n,e,t){return Math.max(e,Math.min(t,n))}function xx(n,e){return(n%e+e)%e}function nd(n,e,t){return(1-t)*n+t*e}function li(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function yt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var de=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=_;return}if(u!==_||c!==d||l!==f||h!==m){let g=1-a,p=c*d+l*f+h*m+u*_,b=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let A=Math.sqrt(x),I=Math.atan2(A,p*b);g=Math.sin(g*I)/A,a=Math.sin(a*I)/A}let S=a*b;if(c=c*g+d*S,l=l*g+f*S,h=h*g+m*S,u=u*g+_*S,g===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-a*f,e[t+2]=l*m+h*f+a*d-c*u,e[t+3]=h*m-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return id.copy(this).projectOnVector(e),this.sub(id)}reflect(e){return this.sub(id.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},id=new P,lg=new Qn,Je=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],_=s[0],g=s[3],p=s[6],b=s[1],x=s[4],S=s[7],A=s[2],I=s[5],E=s[8];return r[0]=o*_+a*b+c*A,r[3]=o*g+a*x+c*I,r[6]=o*p+a*S+c*E,r[1]=l*_+h*b+u*A,r[4]=l*g+h*x+u*I,r[7]=l*p+h*S+u*E,r[2]=d*_+f*b+m*A,r[5]=d*g+f*x+m*I,r[8]=d*p+f*S+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=t*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(s*l-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(i*c-l*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(sd.makeScale(e,t)),this}rotate(e){return this.premultiply(sd.makeRotation(-e)),this}translate(e,t){return this.premultiply(sd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sd=new Je;function of(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Rr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function S_(){let n=Rr("canvas");return n.style.display="block",n}var cg={};function Ir(n){n in cg||(cg[n]=!0,console.warn(n))}function M_(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var hg=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ug=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bx(){let n={enabled:!0,workingColorSpace:Is,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mt&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(s.r=Tr(s.r),s.g=Tr(s.g),s.b=Tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?Ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ir("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ir("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Is]:{primaries:e,whitePoint:i,transfer:Ho,toXYZ:hg,fromXYZ:ug,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:hg,fromXYZ:ug,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),n}var lt=bx();function Oi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Tr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var cr,ic=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{cr===void 0&&(cr=Rr("canvas")),cr.width=e.width,cr.height=e.height;let s=cr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=cr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Rr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Oi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Oi(t[i]/255)*255):t[i]=Oi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sx=0,Pr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(rd(s[o].image)):r.push(rd(s[o]))}else r=rd(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function rd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ic.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mx=0,od=new P,pn=class n extends Ui{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ns,s=ns,r=Pn,o=cs,a=zn,c=ti,l=n.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=Li(),this.name="",this.source=new Pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(od).x}get height(){return this.source.getSize(od).y}get depth(){return this.source.getSize(od).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ar:e.x=e.x-Math.floor(e.x);break;case ns:e.x=e.x<0?0:1;break;case Ql:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ar:e.y=e.y-Math.floor(e.y);break;case ns:e.y=e.y<0?0:1;break;case Ql:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Yd;pn.DEFAULT_ANISOTROPY=1;var pt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,S=(f+1)/2,A=(p+1)/2,I=(h+d)/4,E=(u+_)/4,C=(m+g)/4;return x>S&&x>A?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=I/i,r=E/i):S>A?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=I/s,r=C/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=E/r,s=C/r),this.set(i,s,r,t),this}let b=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sc=class extends Ui{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new pn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Pr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends sc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Wo=class extends pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var rc=class extends pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ci=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ml.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ml.copy(i.boundingBox)),Ml.applyMatrix4(e.matrixWorld),this.union(Ml)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Io),wl.subVectors(this.max,Io),hr.subVectors(e.a,Io),ur.subVectors(e.b,Io),dr.subVectors(e.c,Io),Zi.subVectors(ur,hr),Ki.subVectors(dr,ur),Ss.subVectors(hr,dr);let t=[0,-Zi.z,Zi.y,0,-Ki.z,Ki.y,0,-Ss.z,Ss.y,Zi.z,0,-Zi.x,Ki.z,0,-Ki.x,Ss.z,0,-Ss.x,-Zi.y,Zi.x,0,-Ki.y,Ki.x,0,-Ss.y,Ss.x,0];return!ad(t,hr,ur,dr,wl)||(t=[1,0,0,0,1,0,0,0,1],!ad(t,hr,ur,dr,wl))?!1:(El.crossVectors(Zi,Ki),t=[El.x,El.y,El.z],ad(t,hr,ur,dr,wl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ci=[new P,new P,new P,new P,new P,new P,new P,new P],$n=new P,Ml=new ci,hr=new P,ur=new P,dr=new P,Zi=new P,Ki=new P,Ss=new P,Io=new P,wl=new P,El=new P,Ms=new P;function ad(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ms.fromArray(n,r);let a=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),c=e.dot(Ms),l=t.dot(Ms),h=i.dot(Ms);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var wx=new ci,Po=new P,ld=new P,Ps=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):wx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Po.subVectors(e,this.center);let t=Po.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Po,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ld.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Po.copy(e.center).add(ld)),this.expandByPoint(Po.copy(e.center).sub(ld))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ri=new P,cd=new P,Tl=new P,ji=new P,hd=new P,Al=new P,ud=new P,Xo=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){cd.copy(e).add(t).multiplyScalar(.5),Tl.copy(t).sub(e).normalize(),ji.copy(this.origin).sub(cd);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Tl),a=ji.dot(this.direction),c=-ji.dot(Tl),l=ji.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(cd).addScaledVector(Tl,d),f}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);let i=Ri.dot(this.direction),s=Ri.dot(Ri)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,i,s,r){hd.subVectors(t,e),Al.subVectors(i,e),ud.crossVectors(hd,Al);let o=this.direction.dot(ud),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ji.subVectors(this.origin,e);let c=a*this.direction.dot(Al.crossVectors(ji,Al));if(c<0)return null;let l=a*this.direction.dot(hd.cross(ji));if(l<0||c+l>o)return null;let h=-a*ji.dot(ud);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gt=class n{constructor(e,t,i,s,r,o,a,c,l,h,u,d,f,m,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,d,f,m,_,g)}set(e,t,i,s,r,o,a,c,l,h,u,d,f,m,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/fr.setFromMatrixColumn(e,0).length(),r=1/fr.setFromMatrixColumn(e,1).length(),o=1/fr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,_=l*u;t[0]=d+_*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,_=l*u;t[0]=d-_*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,_=a*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,_=a*l;t[0]=c*h,t[4]=_-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ex,e,Tx)}lookAt(e,t,i){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Qi.crossVectors(i,Rn),Qi.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Qi.crossVectors(i,Rn)),Qi.normalize(),Cl.crossVectors(Rn,Qi),s[0]=Qi.x,s[4]=Cl.x,s[8]=Rn.x,s[1]=Qi.y,s[5]=Cl.y,s[9]=Rn.y,s[2]=Qi.z,s[6]=Cl.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],_=i[6],g=i[10],p=i[14],b=i[3],x=i[7],S=i[11],A=i[15],I=s[0],E=s[4],C=s[8],M=s[12],y=s[1],R=s[5],L=s[9],k=s[13],H=s[2],W=s[6],X=s[10],te=s[14],G=s[3],B=s[7],K=s[11],j=s[15];return r[0]=o*I+a*y+c*H+l*G,r[4]=o*E+a*R+c*W+l*B,r[8]=o*C+a*L+c*X+l*K,r[12]=o*M+a*k+c*te+l*j,r[1]=h*I+u*y+d*H+f*G,r[5]=h*E+u*R+d*W+f*B,r[9]=h*C+u*L+d*X+f*K,r[13]=h*M+u*k+d*te+f*j,r[2]=m*I+_*y+g*H+p*G,r[6]=m*E+_*R+g*W+p*B,r[10]=m*C+_*L+g*X+p*K,r[14]=m*M+_*k+g*te+p*j,r[3]=b*I+x*y+S*H+A*G,r[7]=b*E+x*R+S*W+A*B,r[11]=b*C+x*L+S*X+A*K,r[15]=b*M+x*k+S*te+A*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*f-i*c*f)+_*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+g*(+t*l*u-t*a*f-r*o*u+i*o*f+r*a*h-i*l*h)+p*(-s*a*h-t*c*u+t*a*d+s*o*u-i*o*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],b=u*g*l-_*d*l+_*c*f-a*g*f-u*c*p+a*d*p,x=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,S=h*_*l-m*u*l+m*a*f-o*_*f-h*a*p+o*u*p,A=m*u*c-h*_*c-m*a*d+o*_*d+h*a*g-o*u*g,I=t*b+i*x+s*S+r*A;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/I;return e[0]=b*E,e[1]=(_*d*r-u*g*r-_*s*f+i*g*f+u*s*p-i*d*p)*E,e[2]=(a*g*r-_*c*r+_*s*l-i*g*l-a*s*p+i*c*p)*E,e[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*f-i*c*f)*E,e[4]=x*E,e[5]=(h*g*r-m*d*r+m*s*f-t*g*f-h*s*p+t*d*p)*E,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*E,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*E,e[8]=S*E,e[9]=(m*u*r-h*_*r-m*i*f+t*_*f+h*i*p-t*u*p)*E,e[10]=(o*_*r-m*a*r+m*i*l-t*_*l-o*i*p+t*a*p)*E,e[11]=(h*a*r-o*u*r-h*i*l+t*u*l+o*i*f-t*a*f)*E,e[12]=A*E,e[13]=(h*_*s-m*u*s+m*i*d-t*_*d-h*i*g+t*u*g)*E,e[14]=(m*a*s-o*_*s-m*i*c+t*_*c+o*i*g-t*a*g)*E,e[15]=(o*u*s-h*a*s+h*i*c-t*u*c-o*i*d+t*a*d)*E,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,_=o*h,g=o*u,p=a*u,b=c*l,x=c*h,S=c*u,A=i.x,I=i.y,E=i.z;return s[0]=(1-(_+p))*A,s[1]=(f+S)*A,s[2]=(m-x)*A,s[3]=0,s[4]=(f-S)*I,s[5]=(1-(d+p))*I,s[6]=(g+b)*I,s[7]=0,s[8]=(m+x)*E,s[9]=(g-b)*E,s[10]=(1-(d+_))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=fr.set(s[0],s[1],s[2]).length(),o=fr.set(s[4],s[5],s[6]).length(),a=fr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Jn.copy(this);let l=1/r,h=1/o,u=1/a;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,t.setFromRotationMatrix(Jn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Kn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),m,_;if(c)m=r/(o-r),_=o*r/(o-r);else if(a===Kn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Go)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Kn,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),m,_;if(c)m=1/(o-r),_=o/(o-r);else if(a===Kn)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Go)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},fr=new P,Jn=new gt,Ex=new P(0,0,0),Tx=new P(1,1,1),Qi=new P,Cl=new P,Rn=new P,dg=new gt,fg=new Qn,bn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return dg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fg.setFromEuler(this),this.setFromQuaternion(fg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var qo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ax=0,pg=new P,pr=new Qn,Ii=new gt,Rl=new P,Do=new P,Cx=new P,Rx=new Qn,mg=new P(1,0,0),gg=new P(0,1,0),_g=new P(0,0,1),yg={type:"added"},Ix={type:"removed"},mr={type:"childadded",child:null},dd={type:"childremoved",child:null},jt=class n extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new P,t=new bn,i=new Qn,s=new P(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new Je}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(mg,e)}rotateY(e){return this.rotateOnAxis(gg,e)}rotateZ(e){return this.rotateOnAxis(_g,e)}translateOnAxis(e,t){return pg.copy(e).applyQuaternion(this.quaternion),this.position.add(pg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mg,e)}translateY(e){return this.translateOnAxis(gg,e)}translateZ(e){return this.translateOnAxis(_g,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Rl.copy(e):Rl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Do.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Do,Rl,this.up):Ii.lookAt(Rl,Do,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(Ii),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yg),mr.child=e,this.dispatchEvent(mr),mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ix),dd.child=e,this.dispatchEvent(dd),dd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yg),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,e,Cx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,Rx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};jt.DEFAULT_UP=new P(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=new P,Pi=new P,fd=new P,Di=new P,gr=new P,_r=new P,vg=new P,pd=new P,md=new P,gd=new P,_d=new pt,yd=new pt,vd=new pt,Ni=class n{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Zn.subVectors(e,t),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Zn.subVectors(s,t),Pi.subVectors(i,t),fd.subVectors(e,t);let o=Zn.dot(Zn),a=Zn.dot(Pi),c=Zn.dot(fd),l=Pi.dot(Pi),h=Pi.dot(fd),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Di.x),c.addScaledVector(o,Di.y),c.addScaledVector(a,Di.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return _d.setScalar(0),yd.setScalar(0),vd.setScalar(0),_d.fromBufferAttribute(e,t),yd.fromBufferAttribute(e,i),vd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(_d,r.x),o.addScaledVector(yd,r.y),o.addScaledVector(vd,r.z),o}static isFrontFacing(e,t,i,s){return Zn.subVectors(i,t),Pi.subVectors(e,t),Zn.cross(Pi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),Zn.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;gr.subVectors(s,i),_r.subVectors(r,i),pd.subVectors(e,i);let c=gr.dot(pd),l=_r.dot(pd);if(c<=0&&l<=0)return t.copy(i);md.subVectors(e,s);let h=gr.dot(md),u=_r.dot(md);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(gr,o);gd.subVectors(e,r);let f=gr.dot(gd),m=_r.dot(gd);if(m>=0&&f<=m)return t.copy(r);let _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(_r,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return vg.subVectors(r,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(vg,a);let p=1/(g+_+d);return o=_*p,a=d*p,t.copy(i).addScaledVector(gr,o).addScaledVector(_r,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},w_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},Il={h:0,s:0,l:0};function xd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var $e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=lt.workingColorSpace){if(e=xx(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=xd(o,r,e+1/3),this.g=xd(o,r,e),this.b=xd(o,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=qt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let i=w_[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return lt.workingToColorSpace(an.copy(this),e),Math.round(st(an.r*255,0,255))*65536+Math.round(st(an.g*255,0,255))*256+Math.round(st(an.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(an.copy(this),t);let i=an.r,s=an.g,r=an.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=qt){lt.workingToColorSpace(an.copy(this),e);let t=an.r,i=an.g,s=an.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(es),this.setHSL(es.h+e,es.s+t,es.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(es),e.getHSL(Il);let i=nd(es.h,Il.h,t),s=nd(es.s,Il.s,t),r=nd(es.l,Il.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new $e;$e.NAMES=w_;var Px=0,hi=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=Cs,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kl,this.blendDst=jl,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(i.blending=this.blending),this.side!==jn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Kl&&(i.blendSrc=this.blendSrc),this.blendDst!==jl&&(i.blendDst=this.blendDst),this.blendEquation!==is&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Fi=class extends hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wt=new P,Pl=new de,Dx=0,Pt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=tc,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Pl.fromBufferAttribute(this,t),Pl.applyMatrix3(e),this.setXY(t,Pl.x,Pl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=li(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=yt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=li(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=li(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=li(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=li(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==tc&&(e.usage=this.usage),e}};var Yo=class extends Pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var $o=class extends Pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var It=class extends Pt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Nx=0,Fn=new gt,bd=new jt,yr=new P,In=new ci,No=new ci,Zt=new P,zt=class n extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(of(e)?$o:Yo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,i){return Fn.makeTranslation(e,t,i),this.applyMatrix4(Fn),this}scale(e,t,i){return Fn.makeScale(e,t,i),this.applyMatrix4(Fn),this}lookAt(e){return bd.lookAt(e),bd.updateMatrix(),this.applyMatrix4(bd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new It(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];In.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];No.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(In.min,No.min),In.expandByPoint(Zt),Zt.addVectors(In.max,No.max),In.expandByPoint(Zt)):(In.expandByPoint(No.min),In.expandByPoint(No.max))}In.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Zt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Zt.fromBufferAttribute(a,l),c&&(yr.fromBufferAttribute(e,l),Zt.add(yr)),s=Math.max(s,i.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new P,c[C]=new P;let l=new P,h=new P,u=new P,d=new de,f=new de,m=new de,_=new P,g=new P;function p(C,M,y){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,M),m.fromBufferAttribute(r,y),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(R),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(R),a[C].add(_),a[M].add(_),a[y].add(_),c[C].add(g),c[M].add(g),c[y].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,M=b.length;C<M;++C){let y=b[C],R=y.start,L=y.count;for(let k=R,H=R+L;k<H;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let x=new P,S=new P,A=new P,I=new P;function E(C){A.fromBufferAttribute(s,C),I.copy(A);let M=a[C];x.copy(M),x.sub(A.multiplyScalar(A.dot(M))).normalize(),S.crossVectors(I,M);let R=S.dot(c[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,R)}for(let C=0,M=b.length;C<M;++C){let y=b[C],R=y.start,L=y.count;for(let k=R,H=R+L;k<H;k+=3)E(e.getX(k+0)),E(e.getX(k+1)),E(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new Pt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xg=new gt,ws=new Xo,Dl=new Ps,bg=new P,Nl=new P,Ll=new P,Ol=new P,Sd=new P,Ul=new P,Sg=new P,Fl=new P,Ut=class extends jt{constructor(e=new zt,t=new Fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ul.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Sd.fromBufferAttribute(u,e),o?Ul.addScaledVector(Sd,h):Ul.addScaledVector(Sd.sub(t),h))}t.add(Ul)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Dl.copy(i.boundingSphere),Dl.applyMatrix4(r),ws.copy(e.ray).recast(e.near),!(Dl.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Dl,bg)===null||ws.origin.distanceToSquared(bg)>(e.far-e.near)**2))&&(xg.copy(r).invert(),ws.copy(e.ray).applyMatrix4(xg),!(i.boundingBox!==null&&ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let S=b,A=x;S<A;S+=3){let I=a.getX(S),E=a.getX(S+1),C=a.getX(S+2);s=kl(this,p,e,i,l,h,u,I,E,C),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let b=a.getX(g),x=a.getX(g+1),S=a.getX(g+2);s=kl(this,o,e,i,l,h,u,b,x,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),x=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let S=b,A=x;S<A;S+=3){let I=S,E=S+1,C=S+2;s=kl(this,p,e,i,l,h,u,I,E,C),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let b=g,x=g+1,S=g+2;s=kl(this,o,e,i,l,h,u,b,x,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Lx(n,e,t,i,s,r,o,a){let c;if(e.side===mn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===jn,a),c===null)return null;Fl.copy(a),Fl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Fl);return l<t.near||l>t.far?null:{distance:l,point:Fl.clone(),object:n}}function kl(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Nl),n.getVertexPosition(c,Ll),n.getVertexPosition(l,Ol);let h=Lx(n,e,t,i,Nl,Ll,Ol,Sg);if(h){let u=new P;Ni.getBarycoord(Sg,Nl,Ll,Ol,u),s&&(h.uv=Ni.getInterpolatedAttribute(s,a,c,l,u,new de)),r&&(h.uv1=Ni.getInterpolatedAttribute(r,a,c,l,u,new de)),o&&(h.normal=Ni.getInterpolatedAttribute(o,a,c,l,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new P,materialIndex:0};Ni.getNormal(Nl,Ll,Ol,d.normal),h.face=d,h.barycoord=u}return h}var ss=class n extends zt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(u,2));function m(_,g,p,b,x,S,A,I,E,C,M){let y=S/E,R=A/C,L=S/2,k=A/2,H=I/2,W=E+1,X=C+1,te=0,G=0,B=new P;for(let K=0;K<X;K++){let j=K*R-k;for(let be=0;be<W;be++){let Xe=be*y-L;B[_]=Xe*b,B[g]=j*x,B[p]=H,l.push(B.x,B.y,B.z),B[_]=0,B[g]=0,B[p]=I>0?1:-1,h.push(B.x,B.y,B.z),u.push(be/E),u.push(1-K/C),te+=1}}for(let K=0;K<C;K++)for(let j=0;j<E;j++){let be=d+j+W*K,Xe=d+j+W*(K+1),it=d+(j+1)+W*(K+1),at=d+(j+1)+W*K;c.push(be,Xe,at),c.push(Xe,it,at),G+=6}a.addGroup(f,G,M),f+=G,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function ln(n){let e={};for(let t=0;t<n.length;t++){let i=Fs(n[t]);for(let s in i)e[s]=i[s]}return e}function Ox(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function af(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var E_={clone:Fs,merge:ln},Ux=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ux,this.fragmentShader=Fx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=Ox(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Jo=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ts=new P,Mg=new de,wg=new de,Kt=class extends Jo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(td*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nc*2*Math.atan(Math.tan(td*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ts.x,ts.y).multiplyScalar(-e/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ts.x,ts.y).multiplyScalar(-e/ts.z)}getViewSize(e,t){return this.getViewBounds(e,Mg,wg),t.subVectors(wg,Mg)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(td*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vr=-90,xr=1,oc=class extends jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(vr,xr,e,t);s.layers=this.layers,this.add(s);let r=new Kt(vr,xr,e,t);r.layers=this.layers,this.add(r);let o=new Kt(vr,xr,e,t);o.layers=this.layers,this.add(o);let a=new Kt(vr,xr,e,t);a.layers=this.layers,this.add(a);let c=new Kt(vr,xr,e,t);c.layers=this.layers,this.add(c);let l=new Kt(vr,xr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Kn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Go)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Zo=class extends pn{constructor(e=[],t=Os,i,s,r,o,a,c,l,h){super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ac=class extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Zo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ss(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:Fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:ki});r.uniforms.tEquirect.value=t;let o=new Ut(s,r),a=t.minFilter;return t.minFilter===cs&&(t.minFilter=Pn),new oc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Tt=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},kx={type:"move"},Dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Tt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Ko=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Nr=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},jo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=tc,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new P,Lr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=li(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=yt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=li(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=li(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=li(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=li(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Or=class extends hi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},br,Lo=new P,Sr=new P,Mr=new P,wr=new de,Oo=new de,T_=new gt,Bl=new P,Uo=new P,zl=new P,Eg=new de,Md=new de,Tg=new de,Qo=class extends jt{constructor(e=new Or){if(super(),this.isSprite=!0,this.type="Sprite",br===void 0){br=new zt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new jo(t,5);br.setIndex([0,1,2,0,2,3]),br.setAttribute("position",new Lr(i,3,0,!1)),br.setAttribute("uv",new Lr(i,2,3,!1))}this.geometry=br,this.material=e,this.center=new de(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Sr.setFromMatrixScale(this.matrixWorld),T_.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Mr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sr.multiplyScalar(-Mr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Vl(Bl.set(-.5,-.5,0),Mr,o,Sr,s,r),Vl(Uo.set(.5,-.5,0),Mr,o,Sr,s,r),Vl(zl.set(.5,.5,0),Mr,o,Sr,s,r),Eg.set(0,0),Md.set(1,0),Tg.set(1,1);let a=e.ray.intersectTriangle(Bl,Uo,zl,!1,Lo);if(a===null&&(Vl(Uo.set(-.5,.5,0),Mr,o,Sr,s,r),Md.set(0,1),a=e.ray.intersectTriangle(Bl,zl,Uo,!1,Lo),a===null))return;let c=e.ray.origin.distanceTo(Lo);c<e.near||c>e.far||t.push({distance:c,point:Lo.clone(),uv:Ni.getInterpolation(Lo,Bl,Uo,zl,Eg,Md,Tg,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Vl(n,e,t,i,s,r){wr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Oo.x=r*wr.x-s*wr.y,Oo.y=s*wr.x+r*wr.y):Oo.copy(wr),n.copy(e),n.x+=Oo.x,n.y+=Oo.y,n.applyMatrix4(T_)}var wd=new P,Bx=new P,zx=new Je,ai=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=wd.subVectors(i,t).cross(Bx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(wd),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||zx.getNormalMatrix(e),s=this.coplanarPoint(wd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Es=new Ps,Vx=new de(.5,.5),Hl=new P,Ur=class{constructor(e=new ai,t=new ai,i=new ai,s=new ai,r=new ai,o=new ai){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Kn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],b=r[12],x=r[13],S=r[14],A=r[15];if(s[0].setComponents(l-o,f-h,p-m,A-b).normalize(),s[1].setComponents(l+o,f+h,p+m,A+b).normalize(),s[2].setComponents(l+a,f+u,p+_,A+x).normalize(),s[3].setComponents(l-a,f-u,p-_,A-x).normalize(),i)s[4].setComponents(c,d,g,S).normalize(),s[5].setComponents(l-c,f-d,p-g,A-S).normalize();else if(s[4].setComponents(l-c,f-d,p-g,A-S).normalize(),t===Kn)s[5].setComponents(l+c,f+d,p+g,A+S).normalize();else if(t===Go)s[5].setComponents(c,d,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){Es.center.set(0,0,0);let t=Vx.distanceTo(e.center);return Es.radius=.7071067811865476+t,Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Hl.x=s.normal.x>0?e.max.x:e.min.x,Hl.y=s.normal.y>0?e.max.y:e.min.y,Hl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Hl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Fr=class extends hi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ag=new gt,Ld=new Xo,Gl=new Ps,Wl=new P,ea=class extends jt{constructor(e=new zt,t=new Fr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gl.copy(i.boundingSphere),Gl.applyMatrix4(s),Gl.radius+=r,e.ray.intersectsSphere(Gl)===!1)return;Ag.copy(s).invert(),Ld.copy(e.ray).applyMatrix4(Ag);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,_=f;m<_;m++){let g=l.getX(m);Wl.fromBufferAttribute(u,g),Cg(Wl,g,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,_=f;m<_;m++)Wl.fromBufferAttribute(u,m),Cg(Wl,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Cg(n,e,t,i,s,r,o){let a=Ld.distanceSqToPoint(n);if(a<t){let c=new P;Ld.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ds=class extends pn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ta=class extends pn{constructor(e,t,i=hs,s,r,o,a=kn,c=kn,l,h=Cr,u=1){if(h!==Cr&&h!==Jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},na=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ia=class n extends zt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,m=i*2+r,_=s+1,g=new P,p=new P;for(let b=0;b<=m;b++){let x=0,S=0,A=0,I=0;if(b<=i){let M=b/i,y=M*Math.PI/2;S=-h-e*Math.cos(y),A=e*Math.sin(y),I=-e*Math.cos(y),x=M*u}else if(b<=i+r){let M=(b-i)/r;S=-h+M*t,A=e,I=0,x=u+M*d}else{let M=(b-i-r)/i,y=M*Math.PI/2;S=h+e*Math.sin(y),A=e*Math.cos(y),I=e*Math.sin(y),x=u+d+M*u}let E=Math.max(0,Math.min(1,x/f)),C=0;b===0?C=.5/s:b===m&&(C=-.5/s);for(let M=0;M<=s;M++){let y=M/s,R=y*Math.PI*2,L=Math.sin(R),k=Math.cos(R);p.x=-A*k,p.y=S,p.z=A*L,a.push(p.x,p.y,p.z),g.set(-A*k,I,A*L),g.normalize(),c.push(g.x,g.y,g.z),l.push(y+C,E)}if(b>0){let M=(b-1)*_;for(let y=0;y<s;y++){let R=M+y,L=M+y+1,k=b*_+y,H=b*_+y+1;o.push(R,L,k),o.push(L,H,k)}}}this.setIndex(o),this.setAttribute("position",new It(a,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var rs=class n extends zt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,_=[],g=i/2,p=0;b(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new It(u,3)),this.setAttribute("normal",new It(d,3)),this.setAttribute("uv",new It(f,2));function b(){let S=new P,A=new P,I=0,E=(t-e)/i;for(let C=0;C<=r;C++){let M=[],y=C/r,R=y*(t-e)+e;for(let L=0;L<=s;L++){let k=L/s,H=k*c+a,W=Math.sin(H),X=Math.cos(H);A.x=R*W,A.y=-y*i+g,A.z=R*X,u.push(A.x,A.y,A.z),S.set(W,E,X).normalize(),d.push(S.x,S.y,S.z),f.push(k,1-y),M.push(m++)}_.push(M)}for(let C=0;C<s;C++)for(let M=0;M<r;M++){let y=_[M][C],R=_[M+1][C],L=_[M+1][C+1],k=_[M][C+1];(e>0||M!==0)&&(h.push(y,R,k),I+=3),(t>0||M!==r-1)&&(h.push(R,L,k),I+=3)}l.addGroup(p,I,0),p+=I}function x(S){let A=m,I=new de,E=new P,C=0,M=S===!0?e:t,y=S===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,g*y,0),d.push(0,y,0),f.push(.5,.5),m++;let R=m;for(let L=0;L<=s;L++){let H=L/s*c+a,W=Math.cos(H),X=Math.sin(H);E.x=M*X,E.y=g*y,E.z=M*W,u.push(E.x,E.y,E.z),d.push(0,y,0),I.x=W*.5+.5,I.y=X*.5*y+.5,f.push(I.x,I.y),m++}for(let L=0;L<s;L++){let k=A+L,H=R+L;S===!0?h.push(H,H+1,k):h.push(H+1,H,k),C+=3}l.addGroup(p,C,S===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ui=class n extends rs{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new de:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new P,s=[],r=[],o=[],a=new P,c=new gt;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(st(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(st(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},kr=class extends Dn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new de){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},lc=class extends kr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function lf(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Xl=new P,Ed=new lf,Td=new lf,Ad=new lf,cc=class extends Dn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new P){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Xl.subVectors(s[0],s[1]).add(s[0]),l=Xl);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Xl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Ed.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,_,g),Td.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,_,g),Ad.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Ed.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Td.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Ad.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Ed.calc(c),Td.calc(c),Ad.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Rg(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function Hx(n,e){let t=1-n;return t*t*e}function Gx(n,e){return 2*(1-n)*n*e}function Wx(n,e){return n*n*e}function Bo(n,e,t,i){return Hx(n,e)+Gx(n,t)+Wx(n,i)}function Xx(n,e){let t=1-n;return t*t*t*e}function qx(n,e){let t=1-n;return 3*t*t*n*e}function Yx(n,e){return 3*(1-n)*n*n*e}function $x(n,e){return n*n*n*e}function zo(n,e,t,i,s){return Xx(n,e)+qx(n,t)+Yx(n,i)+$x(n,s)}var sa=class extends Dn{constructor(e=new de,t=new de,i=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new de){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(zo(e,s.x,r.x,o.x,a.x),zo(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hc=class extends Dn{constructor(e=new P,t=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(zo(e,s.x,r.x,o.x,a.x),zo(e,s.y,r.y,o.y,a.y),zo(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ra=class extends Dn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uc=class extends Dn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oa=class extends Dn{constructor(e=new de,t=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new de){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Bo(e,s.x,r.x,o.x),Bo(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dc=class extends Dn{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Bo(e,s.x,r.x,o.x),Bo(e,s.y,r.y,o.y),Bo(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},aa=class extends Dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Rg(a,c.x,l.x,h.x,u.x),Rg(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},Od=Object.freeze({__proto__:null,ArcCurve:lc,CatmullRomCurve3:cc,CubicBezierCurve:sa,CubicBezierCurve3:hc,EllipseCurve:kr,LineCurve:ra,LineCurve3:uc,QuadraticBezierCurve:oa,QuadraticBezierCurve3:dc,SplineCurve:aa}),fc=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Od[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Od[s.type]().fromJSON(s))}return this}},la=class extends fc{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ra(this.currentPoint.clone(),new de(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new oa(this.currentPoint.clone(),new de(e,t),new de(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new sa(this.currentPoint.clone(),new de(e,t),new de(i,s),new de(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new aa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new kr(e,t,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Br=class extends la{constructor(e){super(e),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new la().fromJSON(s))}return this}};function Jx(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=A_(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=eb(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=n[d],m=n[d+1];f<a&&(a=f),m<c&&(c=m),f>h&&(h=f),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return ca(r,o,t,a,c,l,0),o}function A_(n,e,t,i,s){let r;if(s===ub(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Ig(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Ig(o/i|0,n[o],n[o+1],r);return r&&zr(r,r.next)&&(ua(r),r=r.next),r}function Ns(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(zr(t,t.next)||Ot(t.prev,t,t.next)===0)){if(ua(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ca(n,e,t,i,s,r,o){if(!n)return;!o&&r&&rb(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Kx(n,i,s,r):Zx(n)){e.push(c.i,n.i,l.i),ua(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=jx(Ns(n),e),ca(n,e,t,i,s,r,2)):o===2&&Qx(n,e,t,i,s,r):ca(Ns(n),e,t,i,s,r,1);break}}}function Zx(n){let e=n.prev,t=n,i=n.next;if(Ot(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&ko(s,a,r,c,o,l,m.x,m.y)&&Ot(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Kx(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Ot(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),m=Math.min(h,u,d),_=Math.max(a,c,l),g=Math.max(h,u,d),p=Ud(f,m,e,t,i),b=Ud(_,g,e,t,i),x=n.prevZ,S=n.nextZ;for(;x&&x.z>=p&&S&&S.z<=b;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&ko(a,h,c,u,l,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0||(x=x.prevZ,S.x>=f&&S.x<=_&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&ko(a,h,c,u,l,d,S.x,S.y)&&Ot(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&ko(a,h,c,u,l,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;S&&S.z<=b;){if(S.x>=f&&S.x<=_&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&ko(a,h,c,u,l,d,S.x,S.y)&&Ot(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function jx(n,e){let t=n;do{let i=t.prev,s=t.next.next;!zr(i,s)&&R_(i,t,t.next,s)&&ha(i,s)&&ha(s,i)&&(e.push(i.i,t.i,s.i),ua(t),ua(t.next),t=n=s),t=t.next}while(t!==n);return Ns(t)}function Qx(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&lb(o,a)){let c=I_(o,a);o=Ns(o,o.next),c=Ns(c,c.next),ca(o,e,t,i,s,r,0),ca(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function eb(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=A_(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(ab(l))}s.sort(tb);for(let r=0;r<s.length;r++)t=nb(s[r],t);return t}function tb(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function nb(n,e){let t=ib(n,e);if(!t)return e;let i=I_(t,n);return Ns(i,i.next),Ns(t,t.next)}function ib(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(zr(n,t))return t;do{if(zr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&C_(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);ha(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&sb(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function sb(n,e){return Ot(n.prev,n,e.prev)<0&&Ot(e.next,n,n.next)<0}function rb(n,e,t,i){let s=n;do s.z===0&&(s.z=Ud(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ob(s)}function ob(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Ud(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function ab(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function C_(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function ko(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&C_(n,e,t,i,s,r,o,a)}function lb(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!cb(n,e)&&(ha(n,e)&&ha(e,n)&&hb(n,e)&&(Ot(n.prev,n,e.prev)||Ot(n,e.prev,e))||zr(n,e)&&Ot(n.prev,n,n.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function zr(n,e){return n.x===e.x&&n.y===e.y}function R_(n,e,t,i){let s=Yl(Ot(n,e,t)),r=Yl(Ot(n,e,i)),o=Yl(Ot(t,i,n)),a=Yl(Ot(t,i,e));return!!(s!==r&&o!==a||s===0&&ql(n,t,e)||r===0&&ql(n,i,e)||o===0&&ql(t,n,i)||a===0&&ql(t,e,i))}function ql(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Yl(n){return n>0?1:n<0?-1:0}function cb(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&R_(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ha(n,e){return Ot(n.prev,n,n.next)<0?Ot(n,e,n.next)>=0&&Ot(n,n.prev,e)>=0:Ot(n,e,n.prev)<0||Ot(n,n.next,e)<0}function hb(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function I_(n,e){let t=Fd(n.i,n.x,n.y),i=Fd(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Ig(n,e,t,i){let s=Fd(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ua(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Fd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ub(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var kd=class{static triangulate(e,t,i=2){return Jx(e,t,i)}},As=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Pg(e),Dg(i,e);let o=e.length;t.forEach(Pg);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Dg(i,t[c]);let a=kd.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Pg(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Dg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var da=class n extends zt{constructor(e=new Br([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new It(s,3)),this.setAttribute("uv",new It(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:db,x,S=!1,A,I,E,C;p&&(x=p.getSpacedPoints(h),S=!0,d=!1,A=p.computeFrenetFrames(h,!1),I=new P,E=new P,C=new P),d||(g=0,f=0,m=0,_=0);let M=a.extractPoints(l),y=M.shape,R=M.holes;if(!As.isClockWise(y)){y=y.reverse();for(let ie=0,Q=R.length;ie<Q;ie++){let Z=R[ie];As.isClockWise(Z)&&(R[ie]=Z.reverse())}}function k(ie){let Z=10000000000000001e-36,J=ie[0];for(let fe=1;fe<=ie.length;fe++){let re=fe%ie.length,pe=ie[re],qe=pe.x-J.x,Ge=pe.y-J.y,T=qe*qe+Ge*Ge,v=Math.max(Math.abs(pe.x),Math.abs(pe.y),Math.abs(J.x),Math.abs(J.y)),F=Z*v*v;if(T<=F){ie.splice(re,1),fe--;continue}J=pe}}k(y),R.forEach(k);let H=R.length,W=y;for(let ie=0;ie<H;ie++){let Q=R[ie];y=y.concat(Q)}function X(ie,Q,Z){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(Q,Z)}let te=y.length;function G(ie,Q,Z){let J,fe,re,pe=ie.x-Q.x,qe=ie.y-Q.y,Ge=Z.x-ie.x,T=Z.y-ie.y,v=pe*pe+qe*qe,F=pe*T-qe*Ge;if(Math.abs(F)>Number.EPSILON){let q=Math.sqrt(v),ne=Math.sqrt(Ge*Ge+T*T),Y=Q.x-qe/q,De=Q.y+pe/q,ue=Z.x-T/ne,Re=Z.y+Ge/ne,Ie=((ue-Y)*T-(Re-De)*Ge)/(pe*T-qe*Ge);J=Y+pe*Ie-ie.x,fe=De+qe*Ie-ie.y;let oe=J*J+fe*fe;if(oe<=2)return new de(J,fe);re=Math.sqrt(oe/2)}else{let q=!1;pe>Number.EPSILON?Ge>Number.EPSILON&&(q=!0):pe<-Number.EPSILON?Ge<-Number.EPSILON&&(q=!0):Math.sign(qe)===Math.sign(T)&&(q=!0),q?(J=-qe,fe=pe,re=Math.sqrt(v)):(J=pe,fe=qe,re=Math.sqrt(v/2))}return new de(J/re,fe/re)}let B=[];for(let ie=0,Q=W.length,Z=Q-1,J=ie+1;ie<Q;ie++,Z++,J++)Z===Q&&(Z=0),J===Q&&(J=0),B[ie]=G(W[ie],W[Z],W[J]);let K=[],j,be=B.concat();for(let ie=0,Q=H;ie<Q;ie++){let Z=R[ie];j=[];for(let J=0,fe=Z.length,re=fe-1,pe=J+1;J<fe;J++,re++,pe++)re===fe&&(re=0),pe===fe&&(pe=0),j[J]=G(Z[J],Z[re],Z[pe]);K.push(j),be=be.concat(j)}let Xe;if(g===0)Xe=As.triangulateShape(W,R);else{let ie=[],Q=[];for(let Z=0;Z<g;Z++){let J=Z/g,fe=f*Math.cos(J*Math.PI/2),re=m*Math.sin(J*Math.PI/2)+_;for(let pe=0,qe=W.length;pe<qe;pe++){let Ge=X(W[pe],B[pe],re);Le(Ge.x,Ge.y,-fe),J===0&&ie.push(Ge)}for(let pe=0,qe=H;pe<qe;pe++){let Ge=R[pe];j=K[pe];let T=[];for(let v=0,F=Ge.length;v<F;v++){let q=X(Ge[v],j[v],re);Le(q.x,q.y,-fe),J===0&&T.push(q)}J===0&&Q.push(T)}}Xe=As.triangulateShape(ie,Q)}let it=Xe.length,at=m+_;for(let ie=0;ie<te;ie++){let Q=d?X(y[ie],be[ie],at):y[ie];S?(E.copy(A.normals[0]).multiplyScalar(Q.x),I.copy(A.binormals[0]).multiplyScalar(Q.y),C.copy(x[0]).add(E).add(I),Le(C.x,C.y,C.z)):Le(Q.x,Q.y,0)}for(let ie=1;ie<=h;ie++)for(let Q=0;Q<te;Q++){let Z=d?X(y[Q],be[Q],at):y[Q];S?(E.copy(A.normals[ie]).multiplyScalar(Z.x),I.copy(A.binormals[ie]).multiplyScalar(Z.y),C.copy(x[ie]).add(E).add(I),Le(C.x,C.y,C.z)):Le(Z.x,Z.y,u/h*ie)}for(let ie=g-1;ie>=0;ie--){let Q=ie/g,Z=f*Math.cos(Q*Math.PI/2),J=m*Math.sin(Q*Math.PI/2)+_;for(let fe=0,re=W.length;fe<re;fe++){let pe=X(W[fe],B[fe],J);Le(pe.x,pe.y,u+Z)}for(let fe=0,re=R.length;fe<re;fe++){let pe=R[fe];j=K[fe];for(let qe=0,Ge=pe.length;qe<Ge;qe++){let T=X(pe[qe],j[qe],J);S?Le(T.x,T.y+x[h-1].y,x[h-1].x+Z):Le(T.x,T.y,u+Z)}}}$(),se();function $(){let ie=s.length/3;if(d){let Q=0,Z=te*Q;for(let J=0;J<it;J++){let fe=Xe[J];Ce(fe[2]+Z,fe[1]+Z,fe[0]+Z)}Q=h+g*2,Z=te*Q;for(let J=0;J<it;J++){let fe=Xe[J];Ce(fe[0]+Z,fe[1]+Z,fe[2]+Z)}}else{for(let Q=0;Q<it;Q++){let Z=Xe[Q];Ce(Z[2],Z[1],Z[0])}for(let Q=0;Q<it;Q++){let Z=Xe[Q];Ce(Z[0]+te*h,Z[1]+te*h,Z[2]+te*h)}}i.addGroup(ie,s.length/3-ie,0)}function se(){let ie=s.length/3,Q=0;Me(W,Q),Q+=W.length;for(let Z=0,J=R.length;Z<J;Z++){let fe=R[Z];Me(fe,Q),Q+=fe.length}i.addGroup(ie,s.length/3-ie,1)}function Me(ie,Q){let Z=ie.length;for(;--Z>=0;){let J=Z,fe=Z-1;fe<0&&(fe=ie.length-1);for(let re=0,pe=h+g*2;re<pe;re++){let qe=te*re,Ge=te*(re+1),T=Q+J+qe,v=Q+fe+qe,F=Q+fe+Ge,q=Q+J+Ge;rt(T,v,F,q)}}}function Le(ie,Q,Z){c.push(ie),c.push(Q),c.push(Z)}function Ce(ie,Q,Z){Mt(ie),Mt(Q),Mt(Z);let J=s.length/3,fe=b.generateTopUV(i,s,J-3,J-2,J-1);D(fe[0]),D(fe[1]),D(fe[2])}function rt(ie,Q,Z,J){Mt(ie),Mt(Q),Mt(J),Mt(Q),Mt(Z),Mt(J);let fe=s.length/3,re=b.generateSideWallUV(i,s,fe-6,fe-3,fe-2,fe-1);D(re[0]),D(re[1]),D(re[3]),D(re[1]),D(re[2]),D(re[3])}function Mt(ie){s.push(c[ie*3+0]),s.push(c[ie*3+1]),s.push(c[ie*3+2])}function D(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return fb(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Od[s.type]().fromJSON(s)),new n(i,e.options)}},db={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new de(r,o),new de(a,c),new de(l,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],_=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new de(o,1-c),new de(l,1-u),new de(d,1-m),new de(_,1-p)]:[new de(a,1-c),new de(h,1-u),new de(f,1-m),new de(g,1-p)]}};function fb(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var os=class n extends zt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let b=p*d-o;for(let x=0;x<l;x++){let S=x*u-r;m.push(S,-b,0),_.push(0,0,1),g.push(x/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let x=b+l*p,S=b+l*(p+1),A=b+1+l*(p+1),I=b+1+l*p;f.push(x,S,I),f.push(S,A,I)}this.setIndex(f),this.setAttribute("position",new It(m,3)),this.setAttribute("normal",new It(_,3)),this.setAttribute("uv",new It(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var di=class n extends zt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new P,d=new P,f=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){let b=[],x=p/i,S=0;p===0&&o===0?S=.5/t:p===i&&c===Math.PI&&(S=-.5/t);for(let A=0;A<=t;A++){let I=A/t;u.x=-e*Math.cos(s+I*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(s+I*r)*Math.sin(o+x*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(I+S,1-x),b.push(l++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){let x=h[p][b+1],S=h[p][b],A=h[p+1][b],I=h[p+1][b+1];(p!==0||o>0)&&f.push(x,S,I),(p!==i-1||c<Math.PI)&&f.push(S,A,I)}this.setIndex(f),this.setAttribute("position",new It(m,3)),this.setAttribute("normal",new It(_,3)),this.setAttribute("uv",new It(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Vr=class n extends zt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new P,u=new P,d=new P;for(let f=0;f<=i;f++)for(let m=0;m<=s;m++){let _=m/s*r,g=f/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){let _=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,b=(s+1)*f+m;o.push(_,g,b),o.push(g,p,b)}this.setIndex(o),this.setAttribute("position",new It(a,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var fi=class extends hi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nf,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pc=class extends hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=d_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mc=class extends hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $l(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function pb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ls=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gc=class extends Ls{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Id,endingEnd:Id}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pd:r=e,a=2*t-i;break;case Dd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Pd:o=e,c=2*i-t;break;case Dd:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(s-t),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,b=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,x=(-1-f)*g+(1.5+f)*_+.5*m,S=f*g-f*_;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+b*o[l+A]+x*o[c+A]+S*o[u+A];return r}},_c=class extends Ls{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},yc=class extends Ls{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$l(t,this.TimeBufferType),this.values=$l(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:$l(e.times,Array),values:$l(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vo:t=this.InterpolantFactoryMethodDiscrete;break;case ec:t=this.InterpolantFactoryMethodLinear;break;case Jl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return ec;case this.InterpolantFactoryMethodSmooth:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&pb(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Jl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let _=t[u+m];if(_!==t[d+m]||_!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=ec;var as=class extends Nn{constructor(e,t,i){super(e,t,i)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Vo;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}};vc.prototype.ValueTypeName="color";var xc=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}};xc.prototype.ValueTypeName="number";var bc=class extends Ls{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Qn.slerpFlat(r,0,o,l-a,o,l,c);return r}},fa=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new bc(this.times,this.values,this.getValueSize(),e)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Nn{constructor(e,t,i){super(e,t,i)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Vo;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Sc=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}};Sc.prototype.ValueTypeName="vector";var Zl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Mc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},P_=new Mc,Hr=class{constructor(e){this.manager=e!==void 0?e:P_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Hr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Er=new WeakMap,wc=class extends Hr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Zl.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Er.get(o);u===void 0&&(u=[],Er.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Rr("img");function c(){h(),t&&t(this);let u=Er.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Er.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),Zl.remove(`image:${e}`);let d=Er.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}Er.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Zl.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var pa=class extends Hr{constructor(e){super(e)}load(e,t,i,s){let r=new pn,o=new wc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Gr=class extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Wr=class extends Gr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Cd=new gt,Ng=new P,Lg=new P,Ec=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Ng.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ng),Lg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lg),t.updateMatrixWorld(),Cd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cd,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Cd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Og=new gt,Fo=new P,Rd=new P,Bd=class extends Ec{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Fo.setFromMatrixPosition(e.matrixWorld),i.position.copy(Fo),Rd.copy(i.position),Rd.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Rd),i.updateMatrixWorld(),s.makeTranslation(-Fo.x,-Fo.y,-Fo.z),Og.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Og,i.coordinateSystem,i.reversedDepth)}},ma=class extends Gr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Bd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ga=class extends Jo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zd=class extends Ec{constructor(){super(new ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xr=class extends Gr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new zd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Tc=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var cf="\\[\\]\\.:\\/",mb=new RegExp("["+cf+"]","g"),hf="[^"+cf+"]",gb="[^"+cf.replace("\\.","")+"]",_b=/((?:WC+[\/:])*)/.source.replace("WC",hf),yb=/(WCOD+)?/.source.replace("WCOD",gb),vb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hf),xb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hf),bb=new RegExp("^"+_b+yb+vb+xb+"$"),Sb=["material","materials","bones","map"],Vd=class{constructor(e,t,i){let s=i||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Rt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mb,"")}static parseTrackName(e){let t=bb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Sb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Vd;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var CR=new Float32Array(1);function uf(n,e,t,i){let s=Mb(i);switch(t){case jd:return n*e;case ef:return n*e/s.components*s.byteLength;case Hc:return n*e/s.components*s.byteLength;case tf:return n*e*2/s.components*s.byteLength;case Gc:return n*e*2/s.components*s.byteLength;case Qd:return n*e*3/s.components*s.byteLength;case zn:return n*e*4/s.components*s.byteLength;case Wc:return n*e*4/s.components*s.byteLength;case va:case xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ba:case Sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qc:case $c:return Math.max(n,16)*Math.max(e,8)/4;case Xc:case Yc:return Math.max(n,8)*Math.max(e,8)/2;case Jc:case Zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case eh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case th:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case nh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ih:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case sh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case rh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case oh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ah:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case lh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ch:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case hh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case uh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case dh:case fh:case ph:return Math.ceil(n/4)*Math.ceil(e/4)*16;case mh:case gh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case _h:case yh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mb(n){switch(n){case ti:case $d:return{byteLength:1,components:1};case qr:case Jd:case Yr:return{byteLength:2,components:1};case zc:case Vc:return{byteLength:2,components:4};case hs:case Bc:case gi:return{byteLength:4,components:1};case Zd:case Kd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function t0(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Rb(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let _=u[f];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Ib=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pb=`#ifdef USE_ALPHAHASH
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
#endif`,Db=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ob=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ub=`#ifdef USE_AOMAP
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
#endif`,Fb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kb=`#ifdef USE_BATCHING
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
#endif`,Bb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gb=`#ifdef USE_IRIDESCENCE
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
#endif`,Wb=`#ifdef USE_BUMPMAP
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
#endif`,Xb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$b=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qb=`#define PI 3.141592653589793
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
} // validated`,eS=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tS=`vec3 transformedNormal = objectNormal;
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
#endif`,nS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,oS="gl_FragColor = linearToOutputTexel( gl_FragColor );",aS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lS=`#ifdef USE_ENVMAP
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
#endif`,cS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hS=`#ifdef USE_ENVMAP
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
#endif`,uS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dS=`#ifdef USE_ENVMAP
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
#endif`,fS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_S=`#ifdef USE_GRADIENTMAP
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
}`,yS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bS=`uniform bool receiveShadow;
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
#endif`,SS=`#ifdef USE_ENVMAP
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
#endif`,MS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ES=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,TS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,AS=`PhysicalMaterial material;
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
#endif`,CS=`struct PhysicalMaterial {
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
}`,RS=`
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
#endif`,IS=`#if defined( RE_IndirectDiffuse )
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
#endif`,PS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,DS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,NS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,LS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,OS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,US=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,FS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,BS=`#if defined( USE_POINTS_UV )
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
#endif`,zS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,VS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,HS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,GS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,WS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XS=`#ifdef USE_MORPHTARGETS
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
#endif`,qS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,YS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$S=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,JS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ZS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,KS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jS=`#ifdef USE_NORMALMAP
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
#endif`,QS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,oM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,aM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pM=`float getShadowMask() {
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
}`,mM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gM=`#ifdef USE_SKINNING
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
#endif`,_M=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yM=`#ifdef USE_SKINNING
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
#endif`,vM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,SM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,MM=`#ifdef USE_TRANSMISSION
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
#endif`,wM=`#ifdef USE_TRANSMISSION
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
#endif`,EM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,RM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,IM=`uniform sampler2D t2D;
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
}`,PM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,NM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OM=`#include <common>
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
}`,UM=`#if DEPTH_PACKING == 3200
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
}`,FM=`#define DISTANCE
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
}`,kM=`#define DISTANCE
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
}`,BM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VM=`uniform float scale;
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
}`,HM=`uniform vec3 diffuse;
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
}`,GM=`#include <common>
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
}`,WM=`uniform vec3 diffuse;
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
}`,XM=`#define LAMBERT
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
}`,qM=`#define LAMBERT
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
}`,YM=`#define MATCAP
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
}`,$M=`#define MATCAP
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
}`,JM=`#define NORMAL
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
}`,ZM=`#define NORMAL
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
}`,KM=`#define PHONG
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
}`,jM=`#define PHONG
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
}`,QM=`#define STANDARD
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
}`,ew=`#define STANDARD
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
}`,tw=`#define TOON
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
}`,nw=`#define TOON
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
}`,iw=`uniform float size;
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
}`,sw=`uniform vec3 diffuse;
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
}`,rw=`#include <common>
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
}`,ow=`uniform vec3 color;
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
}`,aw=`uniform float rotation;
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
}`,lw=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Ib,alphahash_pars_fragment:Pb,alphamap_fragment:Db,alphamap_pars_fragment:Nb,alphatest_fragment:Lb,alphatest_pars_fragment:Ob,aomap_fragment:Ub,aomap_pars_fragment:Fb,batching_pars_vertex:kb,batching_vertex:Bb,begin_vertex:zb,beginnormal_vertex:Vb,bsdfs:Hb,iridescence_fragment:Gb,bumpmap_pars_fragment:Wb,clipping_planes_fragment:Xb,clipping_planes_pars_fragment:qb,clipping_planes_pars_vertex:Yb,clipping_planes_vertex:$b,color_fragment:Jb,color_pars_fragment:Zb,color_pars_vertex:Kb,color_vertex:jb,common:Qb,cube_uv_reflection_fragment:eS,defaultnormal_vertex:tS,displacementmap_pars_vertex:nS,displacementmap_vertex:iS,emissivemap_fragment:sS,emissivemap_pars_fragment:rS,colorspace_fragment:oS,colorspace_pars_fragment:aS,envmap_fragment:lS,envmap_common_pars_fragment:cS,envmap_pars_fragment:hS,envmap_pars_vertex:uS,envmap_physical_pars_fragment:SS,envmap_vertex:dS,fog_vertex:fS,fog_pars_vertex:pS,fog_fragment:mS,fog_pars_fragment:gS,gradientmap_pars_fragment:_S,lightmap_pars_fragment:yS,lights_lambert_fragment:vS,lights_lambert_pars_fragment:xS,lights_pars_begin:bS,lights_toon_fragment:MS,lights_toon_pars_fragment:wS,lights_phong_fragment:ES,lights_phong_pars_fragment:TS,lights_physical_fragment:AS,lights_physical_pars_fragment:CS,lights_fragment_begin:RS,lights_fragment_maps:IS,lights_fragment_end:PS,logdepthbuf_fragment:DS,logdepthbuf_pars_fragment:NS,logdepthbuf_pars_vertex:LS,logdepthbuf_vertex:OS,map_fragment:US,map_pars_fragment:FS,map_particle_fragment:kS,map_particle_pars_fragment:BS,metalnessmap_fragment:zS,metalnessmap_pars_fragment:VS,morphinstance_vertex:HS,morphcolor_vertex:GS,morphnormal_vertex:WS,morphtarget_pars_vertex:XS,morphtarget_vertex:qS,normal_fragment_begin:YS,normal_fragment_maps:$S,normal_pars_fragment:JS,normal_pars_vertex:ZS,normal_vertex:KS,normalmap_pars_fragment:jS,clearcoat_normal_fragment_begin:QS,clearcoat_normal_fragment_maps:eM,clearcoat_pars_fragment:tM,iridescence_pars_fragment:nM,opaque_fragment:iM,packing:sM,premultiplied_alpha_fragment:rM,project_vertex:oM,dithering_fragment:aM,dithering_pars_fragment:lM,roughnessmap_fragment:cM,roughnessmap_pars_fragment:hM,shadowmap_pars_fragment:uM,shadowmap_pars_vertex:dM,shadowmap_vertex:fM,shadowmask_pars_fragment:pM,skinbase_vertex:mM,skinning_pars_vertex:gM,skinning_vertex:_M,skinnormal_vertex:yM,specularmap_fragment:vM,specularmap_pars_fragment:xM,tonemapping_fragment:bM,tonemapping_pars_fragment:SM,transmission_fragment:MM,transmission_pars_fragment:wM,uv_pars_fragment:EM,uv_pars_vertex:TM,uv_vertex:AM,worldpos_vertex:CM,background_vert:RM,background_frag:IM,backgroundCube_vert:PM,backgroundCube_frag:DM,cube_vert:NM,cube_frag:LM,depth_vert:OM,depth_frag:UM,distanceRGBA_vert:FM,distanceRGBA_frag:kM,equirect_vert:BM,equirect_frag:zM,linedashed_vert:VM,linedashed_frag:HM,meshbasic_vert:GM,meshbasic_frag:WM,meshlambert_vert:XM,meshlambert_frag:qM,meshmatcap_vert:YM,meshmatcap_frag:$M,meshnormal_vert:JM,meshnormal_frag:ZM,meshphong_vert:KM,meshphong_frag:jM,meshphysical_vert:QM,meshphysical_frag:ew,meshtoon_vert:tw,meshtoon_frag:nw,points_vert:iw,points_frag:sw,shadow_vert:rw,shadow_frag:ow,sprite_vert:aw,sprite_frag:lw},ge={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},_i={basic:{uniforms:ln([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:ln([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:ln([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:ln([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:ln([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:ln([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:ln([ge.points,ge.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:ln([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:ln([ge.common,ge.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:ln([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:ln([ge.sprite,ge.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:ln([ge.common,ge.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:ln([ge.lights,ge.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};_i.physical={uniforms:ln([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var vh={r:0,b:0,g:0},ks=new bn,cw=new gt;function hw(n,e,t,i,s,r,o){let a=new $e(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(x){let S=x.isScene===!0?x.background:null;return S&&S.isTexture&&(S=(x.backgroundBlurriness>0?t:e).get(S)),S}function _(x){let S=!1,A=m(x);A===null?p(a,c):A&&A.isColor&&(p(A,1),S=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,S){let A=m(S);A&&(A.isCubeTexture||A.mapping===_a)?(h===void 0&&(h=new Ut(new ss(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:Fs(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ks.copy(S.backgroundRotation),ks.x*=-1,ks.y*=-1,ks.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(cw.makeRotationFromEuler(ks)),h.material.toneMapped=lt.getTransfer(A.colorSpace)!==mt,(u!==A||d!==A.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,f=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Ut(new os(2,2),new ei({name:"BackgroundMaterial",uniforms:Fs(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=lt.getTransfer(A.colorSpace)!==mt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=A,d=A.version,f=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,S){x.getRGB(vh,af(n)),i.buffers.color.setClear(vh.r,vh.g,vh.b,S,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,S=1){a.set(x),c=S,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:_,addToRenderList:g,dispose:b}}function uw(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(y,R,L,k,H){let W=!1,X=u(k,L,R);r!==X&&(r=X,l(r.object)),W=f(y,k,L,H),W&&m(y,k,L,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,S(y,R,L,k),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,R,L){let k=L.wireframe===!0,H=i[y.id];H===void 0&&(H={},i[y.id]=H);let W=H[R.id];W===void 0&&(W={},H[R.id]=W);let X=W[k];return X===void 0&&(X=d(c()),W[k]=X),X}function d(y){let R=[],L=[],k=[];for(let H=0;H<t;H++)R[H]=0,L[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:k,object:y,attributes:{},index:null}}function f(y,R,L,k){let H=r.attributes,W=R.attributes,X=0,te=L.getAttributes();for(let G in te)if(te[G].location>=0){let K=H[G],j=W[G];if(j===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(j=y.instanceColor)),K===void 0||K.attribute!==j||j&&K.data!==j.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function m(y,R,L,k){let H={},W=R.attributes,X=0,te=L.getAttributes();for(let G in te)if(te[G].location>=0){let K=W[G];K===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(K=y.instanceColor));let j={};j.attribute=K,K&&K.data&&(j.data=K.data),H[G]=j,X++}r.attributes=H,r.attributesNum=X,r.index=k}function _(){let y=r.newAttributes;for(let R=0,L=y.length;R<L;R++)y[R]=0}function g(y){p(y,0)}function p(y,R){let L=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;L[y]=1,k[y]===0&&(n.enableVertexAttribArray(y),k[y]=1),H[y]!==R&&(n.vertexAttribDivisor(y,R),H[y]=R)}function b(){let y=r.newAttributes,R=r.enabledAttributes;for(let L=0,k=R.length;L<k;L++)R[L]!==y[L]&&(n.disableVertexAttribArray(L),R[L]=0)}function x(y,R,L,k,H,W,X){X===!0?n.vertexAttribIPointer(y,R,L,H,W):n.vertexAttribPointer(y,R,L,k,H,W)}function S(y,R,L,k){_();let H=k.attributes,W=L.getAttributes(),X=R.defaultAttributeValues;for(let te in W){let G=W[te];if(G.location>=0){let B=H[te];if(B===void 0&&(te==="instanceMatrix"&&y.instanceMatrix&&(B=y.instanceMatrix),te==="instanceColor"&&y.instanceColor&&(B=y.instanceColor)),B!==void 0){let K=B.normalized,j=B.itemSize,be=e.get(B);if(be===void 0)continue;let Xe=be.buffer,it=be.type,at=be.bytesPerElement,$=it===n.INT||it===n.UNSIGNED_INT||B.gpuType===Bc;if(B.isInterleavedBufferAttribute){let se=B.data,Me=se.stride,Le=B.offset;if(se.isInstancedInterleavedBuffer){for(let Ce=0;Ce<G.locationSize;Ce++)p(G.location+Ce,se.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ce=0;Ce<G.locationSize;Ce++)g(G.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,Xe);for(let Ce=0;Ce<G.locationSize;Ce++)x(G.location+Ce,j/G.locationSize,it,K,Me*at,(Le+j/G.locationSize*Ce)*at,$)}else{if(B.isInstancedBufferAttribute){for(let se=0;se<G.locationSize;se++)p(G.location+se,B.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let se=0;se<G.locationSize;se++)g(G.location+se);n.bindBuffer(n.ARRAY_BUFFER,Xe);for(let se=0;se<G.locationSize;se++)x(G.location+se,j/G.locationSize,it,K,j*at,j/G.locationSize*se*at,$)}}else if(X!==void 0){let K=X[te];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(G.location,K);break;case 3:n.vertexAttrib3fv(G.location,K);break;case 4:n.vertexAttrib4fv(G.location,K);break;default:n.vertexAttrib1fv(G.location,K)}}}}b()}function A(){C();for(let y in i){let R=i[y];for(let L in R){let k=R[L];for(let H in k)h(k[H].object),delete k[H];delete R[L]}delete i[y]}}function I(y){if(i[y.id]===void 0)return;let R=i[y.id];for(let L in R){let k=R[L];for(let H in k)h(k[H].object),delete k[H];delete R[L]}delete i[y.id]}function E(y){for(let R in i){let L=i[R];if(L[y.id]===void 0)continue;let k=L[y.id];for(let H in k)h(k[H].object),delete k[H];delete L[y.id]}}function C(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:I,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:g,disableUnusedAttributes:b}}function dw(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function fw(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==zn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===Yr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ti&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==gi&&!C)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,I=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:S,vertexTextures:A,maxSamples:I}}function pw(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ai,a=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let b=r?0:i,x=b*4,S=p.clippingState||null;c.value=S,S=h(m,d,x,f);for(let A=0;A!==x;++A)S[A]=t[A];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=c.value,m!==!0||g===null){let p=f+_*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,S=f;x!==_;++x,S+=4)o.copy(u[x]).applyMatrix4(b,a),o.normal.toArray(g,S),g[S+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function mw(n){let e=new WeakMap;function t(o,a){return a===Uc?o.mapping=Os:a===Fc&&(o.mapping=Us),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Uc||a===Fc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ac(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Kr=4,D_=[.125,.215,.35,.446,.526,.582],Vs=20,df=new ga,N_=new $e,ff=null,pf=0,mf=0,gf=!1,zs=(1+Math.sqrt(5))/2,Zr=1/zs,L_=[new P(-zs,Zr,0),new P(zs,Zr,0),new P(-Zr,0,zs),new P(Zr,0,zs),new P(0,zs,-Zr),new P(0,zs,Zr),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],gw=new P,Sh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=gw}=r;ff=this._renderer.getRenderTarget(),pf=this._renderer.getActiveCubeFace(),mf=this._renderer.getActiveMipmapLevel(),gf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=F_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=U_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ff,pf,mf),this._renderer.xr.enabled=gf,e.scissorTest=!1,xh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Os||e.mapping===Us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ff=this._renderer.getRenderTarget(),pf=this._renderer.getActiveCubeFace(),mf=this._renderer.getActiveMipmapLevel(),gf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:Yr,format:zn,colorSpace:Is,depthBuffer:!1},s=O_(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=O_(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_w(r)),this._blurMaterial=yw(r,e,t)}return s}_compileMaterial(e){let t=new Ut(this._lodPlanes[0],e);this._renderer.compile(t,df)}_sceneToCubeUV(e,t,i,s,r){let c=new Kt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(N_),u.toneMapping=Bi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new Fi({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),g=new Ut(new ss,_),p=!1,b=e.background;b?b.isColor&&(_.color.copy(b),e.background=null,p=!0):(_.color.copy(N_),p=!0);for(let x=0;x<6;x++){let S=x%3;S===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[x],r.y,r.z)):S===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[x]));let A=this._cubeSize;xh(s,S*A,x>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=b}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Os||e.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=F_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=U_());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;xh(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,df)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=L_[(s-r-1)%L_.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ut(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Vs-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Vs;g>Vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Vs}`);let p=[],b=0;for(let E=0;E<Vs;++E){let C=E/_,M=Math.exp(-C*C/2);p.push(M),E===0?b+=M:E<g&&(b+=2*M)}for(let E=0;E<p.length;E++)p[E]=p[E]/b;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=m,d.mipInt.value=x-i;let S=this._sizeLods[s],A=3*S*(s>x-Kr?s-x+Kr:0),I=4*(this._cubeSize-S);xh(t,A,I,3*S,2*S),c.setRenderTarget(t),c.render(u,df)}};function _w(n){let e=[],t=[],i=[],s=n,r=n-Kr+1+D_.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Kr?c=D_[o-n+Kr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,b=new Float32Array(_*m*f),x=new Float32Array(g*m*f),S=new Float32Array(p*m*f);for(let I=0;I<f;I++){let E=I%3*2/3-1,C=I>2?0:-1,M=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];b.set(M,_*m*I),x.set(d,g*m*I);let y=[I,I,I,I,I,I];S.set(y,p*m*I)}let A=new zt;A.setAttribute("position",new Pt(b,_)),A.setAttribute("uv",new Pt(x,g)),A.setAttribute("faceIndex",new Pt(S,p)),e.push(A),s>Kr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function O_(n,e,t){let i=new Bn(n,e,t);return i.texture.mapping=_a,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xh(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function yw(n,e,t){let i=new Float32Array(Vs),s=new P(0,1,0);return new ei({name:"SphericalGaussianBlur",defines:{n:Vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tf(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function U_(){return new ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tf(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function F_(){return new ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Tf(){return`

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
	`}function vw(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Uc||c===Fc,h=c===Os||c===Us;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Sh(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Sh(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function xw(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ir("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function bw(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,_=0;if(f!==null){let b=f.array;_=f.version;for(let x=0,S=b.length;x<S;x+=3){let A=b[x+0],I=b[x+1],E=b[x+2];d.push(A,I,I,E,E,A)}}else if(m!==void 0){let b=m.array;_=m.version;for(let x=0,S=b.length/3-1;x<S;x+=3){let A=x+0,I=x+1,E=x+2;d.push(A,I,I,E,E,A)}}else return;let g=new(of(d)?$o:Yo)(d,1);g.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Sw(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function l(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,d*o,m),t.update(f,i,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,i,1)}function u(d,f,m,_){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,m);let p=0;for(let b=0;b<m;b++)p+=f[b]*_[b];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Mw(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ww(n,e,t){let i=new WeakMap,s=new pt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let M=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],x=0;f===!0&&(x=1),m===!0&&(x=2),_===!0&&(x=3);let S=a.attributes.position.count*x,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let I=new Float32Array(S*A*4*u),E=new Wo(I,S,A,u);E.type=gi,E.needsUpdate=!0;let C=x*4;for(let y=0;y<u;y++){let R=g[y],L=p[y],k=b[y],H=S*A*4*y;for(let W=0;W<R.count;W++){let X=W*C;f===!0&&(s.fromBufferAttribute(R,W),I[H+X+0]=s.x,I[H+X+1]=s.y,I[H+X+2]=s.z,I[H+X+3]=0),m===!0&&(s.fromBufferAttribute(L,W),I[H+X+4]=s.x,I[H+X+5]=s.y,I[H+X+6]=s.z,I[H+X+7]=0),_===!0&&(s.fromBufferAttribute(k,W),I[H+X+8]=s.x,I[H+X+9]=s.y,I[H+X+10]=s.z,I[H+X+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new de(S,A)},i.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Ew(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var n0=new pn,k_=new ta(1,1),i0=new Wo,s0=new rc,r0=new Zo,B_=[],z_=[],V_=new Float32Array(16),H_=new Float32Array(9),G_=new Float32Array(4);function Qr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=B_[s];if(r===void 0&&(r=new Float32Array(s),B_[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function $t(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function wh(n,e){let t=z_[e];t===void 0&&(t=new Int32Array(e),z_[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Tw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Aw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2fv(this.addr,e),$t(t,e)}}function Cw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;n.uniform3fv(this.addr,e),$t(t,e)}}function Rw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4fv(this.addr,e),$t(t,e)}}function Iw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,i))return;G_.set(i),n.uniformMatrix2fv(this.addr,!1,G_),$t(t,i)}}function Pw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,i))return;H_.set(i),n.uniformMatrix3fv(this.addr,!1,H_),$t(t,i)}}function Dw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,i))return;V_.set(i),n.uniformMatrix4fv(this.addr,!1,V_),$t(t,i)}}function Nw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Lw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2iv(this.addr,e),$t(t,e)}}function Ow(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3iv(this.addr,e),$t(t,e)}}function Uw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4iv(this.addr,e),$t(t,e)}}function Fw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function kw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2uiv(this.addr,e),$t(t,e)}}function Bw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3uiv(this.addr,e),$t(t,e)}}function zw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4uiv(this.addr,e),$t(t,e)}}function Vw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(k_.compareFunction=sf,r=k_):r=n0,t.setTexture2D(e||r,s)}function Hw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||s0,s)}function Gw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||r0,s)}function Ww(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||i0,s)}function Xw(n){switch(n){case 5126:return Tw;case 35664:return Aw;case 35665:return Cw;case 35666:return Rw;case 35674:return Iw;case 35675:return Pw;case 35676:return Dw;case 5124:case 35670:return Nw;case 35667:case 35671:return Lw;case 35668:case 35672:return Ow;case 35669:case 35673:return Uw;case 5125:return Fw;case 36294:return kw;case 36295:return Bw;case 36296:return zw;case 35678:case 36198:case 36298:case 36306:case 35682:return Vw;case 35679:case 36299:case 36307:return Hw;case 35680:case 36300:case 36308:case 36293:return Gw;case 36289:case 36303:case 36311:case 36292:return Ww}}function qw(n,e){n.uniform1fv(this.addr,e)}function Yw(n,e){let t=Qr(e,this.size,2);n.uniform2fv(this.addr,t)}function $w(n,e){let t=Qr(e,this.size,3);n.uniform3fv(this.addr,t)}function Jw(n,e){let t=Qr(e,this.size,4);n.uniform4fv(this.addr,t)}function Zw(n,e){let t=Qr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Kw(n,e){let t=Qr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function jw(n,e){let t=Qr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Qw(n,e){n.uniform1iv(this.addr,e)}function e1(n,e){n.uniform2iv(this.addr,e)}function t1(n,e){n.uniform3iv(this.addr,e)}function n1(n,e){n.uniform4iv(this.addr,e)}function i1(n,e){n.uniform1uiv(this.addr,e)}function s1(n,e){n.uniform2uiv(this.addr,e)}function r1(n,e){n.uniform3uiv(this.addr,e)}function o1(n,e){n.uniform4uiv(this.addr,e)}function a1(n,e,t){let i=this.cache,s=e.length,r=wh(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||n0,r[o])}function l1(n,e,t){let i=this.cache,s=e.length,r=wh(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||s0,r[o])}function c1(n,e,t){let i=this.cache,s=e.length,r=wh(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r0,r[o])}function h1(n,e,t){let i=this.cache,s=e.length,r=wh(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||i0,r[o])}function u1(n){switch(n){case 5126:return qw;case 35664:return Yw;case 35665:return $w;case 35666:return Jw;case 35674:return Zw;case 35675:return Kw;case 35676:return jw;case 5124:case 35670:return Qw;case 35667:case 35671:return e1;case 35668:case 35672:return t1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return s1;case 36295:return r1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return h1}}var yf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Xw(t.type)}},vf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=u1(t.type)}},xf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},_f=/(\w+)(\])?(\[|\.)?/g;function W_(n,e){n.seq.push(e),n.map[e.id]=e}function d1(n,e,t){let i=n.name,s=i.length;for(_f.lastIndex=0;;){let r=_f.exec(i),o=_f.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){W_(t,l===void 0?new yf(a,n,e):new vf(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new xf(a),W_(t,u)),t=u}}}var jr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);d1(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function X_(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var f1=37297,p1=0;function m1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var q_=new Je;function g1(n){lt._getMatrix(q_,lt.workingColorSpace,n);let e=`mat3( ${q_.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case Ho:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Y_(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+m1(n.getShaderSource(e),a)}else return r}function _1(n,e){let t=g1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function y1(n,e){let t;switch(e){case s_:t="Linear";break;case r_:t="Reinhard";break;case o_:t="Cineon";break;case a_:t="ACESFilmic";break;case c_:t="AgX";break;case h_:t="Neutral";break;case l_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bh=new P;function v1(){lt.getLuminanceCoefficients(bh);let n=bh.x.toFixed(4),e=bh.y.toFixed(4),t=bh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function b1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function S1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ma(n){return n!==""}function $_(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function J_(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var M1=/^[ \t]*#include +<([\w\d./]+)>/gm;function bf(n){return n.replace(M1,E1)}var w1=new Map;function E1(n,e){let t=Ke[e];if(t===void 0){let i=w1.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return bf(t)}var T1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Z_(n){return n.replace(T1,A1)}function A1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function K_(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function C1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Gd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ac?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===pi&&(e="SHADOWMAP_TYPE_VSM"),e}function R1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Os:case Us:e="ENVMAP_TYPE_CUBE";break;case _a:e="ENVMAP_TYPE_CUBE_UV";break}return e}function I1(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Us&&(e="ENVMAP_MODE_REFRACTION"),e}function P1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Oc:e="ENVMAP_BLENDING_MULTIPLY";break;case n_:e="ENVMAP_BLENDING_MIX";break;case i_:e="ENVMAP_BLENDING_ADD";break}return e}function D1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function N1(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=C1(t),l=R1(t),h=I1(t),u=P1(t),d=D1(t),f=x1(t),m=b1(r),_=s.createProgram(),g,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ma).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ma).join(`
`),p.length>0&&(p+=`
`)):(g=[K_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),p=[K_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Bi?y1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,_1("linearToOutputTexel",t.outputColorSpace),v1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ma).join(`
`)),o=bf(o),o=$_(o,t),o=J_(o,t),a=bf(a),a=$_(a,t),a=J_(a,t),o=Z_(o),a=Z_(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===rf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=b+g+o,S=b+p+a,A=X_(s,s.VERTEX_SHADER,x),I=X_(s,s.FRAGMENT_SHADER,S);s.attachShader(_,A),s.attachShader(_,I),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(R){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(A)||"",H=s.getShaderInfoLog(I)||"",W=L.trim(),X=k.trim(),te=H.trim(),G=!0,B=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,A,I);else{let K=Y_(s,A,"vertex"),j=Y_(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+W+`
`+K+`
`+j)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(X===""||te==="")&&(B=!1);B&&(R.diagnostics={runnable:G,programLog:W,vertexShader:{log:X,prefix:g},fragmentShader:{log:te,prefix:p}})}s.deleteShader(A),s.deleteShader(I),C=new jr(s,_),M=S1(s,_)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,f1)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=p1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=I,this}var L1=0,Sf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Mf(e),t.set(e,i)),i}},Mf=class{constructor(e){this.id=L1++,this.code=e,this.usedTimes=0}};function O1(n,e,t,i,s,r,o){let a=new qo,c=new Sf,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,y,R,L,k){let H=L.fog,W=k.geometry,X=M.isMeshStandardMaterial?L.environment:null,te=(M.isMeshStandardMaterial?t:e).get(M.envMap||X),G=te&&te.mapping===_a?te.image.height:null,B=m[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let K=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,j=K!==void 0?K.length:0,be=0;W.morphAttributes.position!==void 0&&(be=1),W.morphAttributes.normal!==void 0&&(be=2),W.morphAttributes.color!==void 0&&(be=3);let Xe,it,at,$;if(B){let dt=_i[B];Xe=dt.vertexShader,it=dt.fragmentShader}else Xe=M.vertexShader,it=M.fragmentShader,c.update(M),at=c.getVertexShaderID(M),$=c.getFragmentShaderID(M);let se=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),Le=k.isInstancedMesh===!0,Ce=k.isBatchedMesh===!0,rt=!!M.map,Mt=!!M.matcap,D=!!te,ie=!!M.aoMap,Q=!!M.lightMap,Z=!!M.bumpMap,J=!!M.normalMap,fe=!!M.displacementMap,re=!!M.emissiveMap,pe=!!M.metalnessMap,qe=!!M.roughnessMap,Ge=M.anisotropy>0,T=M.clearcoat>0,v=M.dispersion>0,F=M.iridescence>0,q=M.sheen>0,ne=M.transmission>0,Y=Ge&&!!M.anisotropyMap,De=T&&!!M.clearcoatMap,ue=T&&!!M.clearcoatNormalMap,Re=T&&!!M.clearcoatRoughnessMap,Ie=F&&!!M.iridescenceMap,oe=F&&!!M.iridescenceThicknessMap,ve=q&&!!M.sheenColorMap,ze=q&&!!M.sheenRoughnessMap,Ne=!!M.specularMap,_e=!!M.specularColorMap,Ze=!!M.specularIntensityMap,N=ne&&!!M.transmissionMap,he=ne&&!!M.thicknessMap,me=!!M.gradientMap,Ee=!!M.alphaMap,ae=M.alphaTest>0,ee=!!M.alphaHash,Pe=!!M.extensions,Ye=Bi;M.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Ye=n.toneMapping);let wt={shaderID:B,shaderType:M.type,shaderName:M.name,vertexShader:Xe,fragmentShader:it,defines:M.defines,customVertexShaderID:at,customFragmentShaderID:$,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Ce,batchingColor:Ce&&k._colorsTexture!==null,instancing:Le,instancingColor:Le&&k.instanceColor!==null,instancingMorph:Le&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Is,alphaToCoverage:!!M.alphaToCoverage,map:rt,matcap:Mt,envMap:D,envMapMode:D&&te.mapping,envMapCubeUVHeight:G,aoMap:ie,lightMap:Q,bumpMap:Z,normalMap:J,displacementMap:d&&fe,emissiveMap:re,normalMapObjectSpace:J&&M.normalMapType===p_,normalMapTangentSpace:J&&M.normalMapType===nf,metalnessMap:pe,roughnessMap:qe,anisotropy:Ge,anisotropyMap:Y,clearcoat:T,clearcoatMap:De,clearcoatNormalMap:ue,clearcoatRoughnessMap:Re,dispersion:v,iridescence:F,iridescenceMap:Ie,iridescenceThicknessMap:oe,sheen:q,sheenColorMap:ve,sheenRoughnessMap:ze,specularMap:Ne,specularColorMap:_e,specularIntensityMap:Ze,transmission:ne,transmissionMap:N,thicknessMap:he,gradientMap:me,opaque:M.transparent===!1&&M.blending===Cs&&M.alphaToCoverage===!1,alphaMap:Ee,alphaTest:ae,alphaHash:ee,combine:M.combine,mapUv:rt&&_(M.map.channel),aoMapUv:ie&&_(M.aoMap.channel),lightMapUv:Q&&_(M.lightMap.channel),bumpMapUv:Z&&_(M.bumpMap.channel),normalMapUv:J&&_(M.normalMap.channel),displacementMapUv:fe&&_(M.displacementMap.channel),emissiveMapUv:re&&_(M.emissiveMap.channel),metalnessMapUv:pe&&_(M.metalnessMap.channel),roughnessMapUv:qe&&_(M.roughnessMap.channel),anisotropyMapUv:Y&&_(M.anisotropyMap.channel),clearcoatMapUv:De&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:ue&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:ze&&_(M.sheenRoughnessMap.channel),specularMapUv:Ne&&_(M.specularMap.channel),specularColorMapUv:_e&&_(M.specularColorMap.channel),specularIntensityMapUv:Ze&&_(M.specularIntensityMap.channel),transmissionMapUv:N&&_(M.transmissionMap.channel),thicknessMapUv:he&&_(M.thicknessMap.channel),alphaMapUv:Ee&&_(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(J||Ge),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!W.attributes.uv&&(rt||Ee),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Me,skinning:k.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:be,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ye,decodeVideoTexture:rt&&M.map.isVideoTexture===!0&&lt.getTransfer(M.map.colorSpace)===mt,decodeVideoTextureEmissive:re&&M.emissiveMap.isVideoTexture===!0&&lt.getTransfer(M.emissiveMap.colorSpace)===mt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===mi,flipSided:M.side===mn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Pe&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&M.extensions.multiDraw===!0||Ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function p(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)y.push(R),y.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(b(y,M),x(y,M),y.push(n.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function b(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function x(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function S(M){let y=m[M.type],R;if(y){let L=_i[y];R=E_.clone(L.uniforms)}else R=M.uniforms;return R}function A(M,y){let R;for(let L=0,k=h.length;L<k;L++){let H=h[L];if(H.cacheKey===y){R=H,++R.usedTimes;break}}return R===void 0&&(R=new N1(n,y,M,r),h.push(R)),R}function I(M){if(--M.usedTimes===0){let y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function E(M){c.remove(M)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:S,acquireProgram:A,releaseProgram:I,releaseShaderCache:E,programs:h,dispose:C}}function U1(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function F1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function j_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Q_(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,f,m,_,g){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),e++,p}function a(u,d,f,m,_,g){let p=o(u,d,f,m,_,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,m,_,g){let p=o(u,d,f,m,_,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||F1),i.length>1&&i.sort(d||j_),s.length>1&&s.sort(d||j_)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function k1(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Q_,n.set(i,[o])):s>=r.length?(o=new Q_,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function B1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new $e};break;case"SpotLight":t={position:new P,direction:new P,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function z1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var V1=0;function H1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function G1(n){let e=new B1,t=z1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new P);let s=new P,r=new gt,o=new gt;function a(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,b=0,x=0,S=0,A=0,I=0,E=0;l.sort(H1);for(let M=0,y=l.length;M<y;M++){let R=l[M],L=R.color,k=R.intensity,H=R.distance,W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*k,u+=L.g*k,d+=L.b*k;else if(R.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(R.sh.coefficients[X],k);E++}else if(R.isDirectionalLight){let X=e.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let te=R.shadow,G=t.get(R);G.shadowIntensity=te.intensity,G.shadowBias=te.bias,G.shadowNormalBias=te.normalBias,G.shadowRadius=te.radius,G.shadowMapSize=te.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=W,i.directionalShadowMatrix[f]=R.shadow.matrix,b++}i.directional[f]=X,f++}else if(R.isSpotLight){let X=e.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(L).multiplyScalar(k),X.distance=H,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,i.spot[_]=X;let te=R.shadow;if(R.map&&(i.spotLightMap[A]=R.map,A++,te.updateMatrices(R),R.castShadow&&I++),i.spotLightMatrix[_]=te.matrix,R.castShadow){let G=t.get(R);G.shadowIntensity=te.intensity,G.shadowBias=te.bias,G.shadowNormalBias=te.normalBias,G.shadowRadius=te.radius,G.shadowMapSize=te.mapSize,i.spotShadow[_]=G,i.spotShadowMap[_]=W,S++}_++}else if(R.isRectAreaLight){let X=e.get(R);X.color.copy(L).multiplyScalar(k),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=X,g++}else if(R.isPointLight){let X=e.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){let te=R.shadow,G=t.get(R);G.shadowIntensity=te.intensity,G.shadowBias=te.bias,G.shadowNormalBias=te.normalBias,G.shadowRadius=te.radius,G.shadowMapSize=te.mapSize,G.shadowCameraNear=te.camera.near,G.shadowCameraFar=te.camera.far,i.pointShadow[m]=G,i.pointShadowMap[m]=W,i.pointShadowMatrix[m]=R.shadow.matrix,x++}i.point[m]=X,m++}else if(R.isHemisphereLight){let X=e.get(R);X.skyColor.copy(R.color).multiplyScalar(k),X.groundColor.copy(R.groundColor).multiplyScalar(k),i.hemi[p]=X,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==f||C.pointLength!==m||C.spotLength!==_||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==b||C.numPointShadows!==x||C.numSpotShadows!==S||C.numSpotMaps!==A||C.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=S+A-I,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=E,C.directionalLength=f,C.pointLength=m,C.spotLength=_,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=b,C.numPointShadows=x,C.numSpotShadows=S,C.numSpotMaps=A,C.numLightProbes=E,i.version=V1++)}function c(l,h){let u=0,d=0,f=0,m=0,_=0,g=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let x=l[p];if(x.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),u++}else if(x.isSpotLight){let S=i.spot[f];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(x.isRectAreaLight){let S=i.rectArea[m];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(x.width*.5,0,0),S.halfHeight.set(0,x.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){let S=i.hemi[_];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:i}}function e0(n){let e=new G1(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function W1(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new e0(n),e.set(s,[a])):r>=o.length?(a=new e0(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var X1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q1=`uniform sampler2D shadow_pass;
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
}`;function Y1(n,e,t){let i=new Ur,s=new de,r=new de,o=new pt,a=new pc({depthPacking:f_}),c=new mc,l={},h=t.maxTextureSize,u={[jn]:mn,[mn]:jn,[mi]:mi},d=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:X1,fragmentShader:q1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new zt;m.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ut(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gd;let p=this.type;this.render=function(I,E,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||I.length===0)return;let M=n.getRenderTarget(),y=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),L=n.state;L.setBlending(ki),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let k=p!==pi&&this.type===pi,H=p===pi&&this.type!==pi;for(let W=0,X=I.length;W<X;W++){let te=I[W],G=te.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let B=G.getFrameExtents();if(s.multiply(B),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,G.mapSize.y=r.y)),G.map===null||k===!0||H===!0){let j=this.type!==pi?{minFilter:kn,magFilter:kn}:{};G.map!==null&&G.map.dispose(),G.map=new Bn(s.x,s.y,j),G.map.texture.name=te.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let K=G.getViewportCount();for(let j=0;j<K;j++){let be=G.getViewport(j);o.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),L.viewport(o),G.updateMatrices(te,j),i=G.getFrustum(),S(E,C,G.camera,te,this.type)}G.isPointLightShadow!==!0&&this.type===pi&&b(G,C),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(M,y,R)};function b(I,E){let C=e.update(_);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Bn(s.x,s.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(E,null,C,d,_,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(E,null,C,f,_,null)}function x(I,E,C,M){let y=null,R=C.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(R!==void 0)y=R;else if(y=C.isPointLight===!0?c:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let L=y.uuid,k=E.uuid,H=l[L];H===void 0&&(H={},l[L]=H);let W=H[k];W===void 0&&(W=y.clone(),H[k]=W,E.addEventListener("dispose",A)),y=W}if(y.visible=E.visible,y.wireframe=E.wireframe,M===pi?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:u[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let L=n.properties.get(y);L.light=C}return y}function S(I,E,C,M,y){if(I.visible===!1)return;if(I.layers.test(E.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&y===pi)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,I.matrixWorld);let k=e.update(I),H=I.material;if(Array.isArray(H)){let W=k.groups;for(let X=0,te=W.length;X<te;X++){let G=W[X],B=H[G.materialIndex];if(B&&B.visible){let K=x(I,B,M,y);I.onBeforeShadow(n,I,E,C,k,K,G),n.renderBufferDirect(C,null,k,K,I,G),I.onAfterShadow(n,I,E,C,k,K,G)}}}else if(H.visible){let W=x(I,H,M,y);I.onBeforeShadow(n,I,E,C,k,W,null),n.renderBufferDirect(C,null,k,W,I,null),I.onAfterShadow(n,I,E,C,k,W,null)}}let L=I.children;for(let k=0,H=L.length;k<H;k++)S(L[k],E,C,M,y)}function A(I){I.target.removeEventListener("dispose",A);for(let C in l){let M=l[C],y=I.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var $1={[Cc]:Rc,[Ic]:Nc,[Pc]:Lc,[Rs]:Dc,[Rc]:Cc,[Nc]:Ic,[Lc]:Pc,[Dc]:Rs};function J1(n,e){function t(){let N=!1,he=new pt,me=null,Ee=new pt(0,0,0,0);return{setMask:function(ae){me!==ae&&!N&&(n.colorMask(ae,ae,ae,ae),me=ae)},setLocked:function(ae){N=ae},setClear:function(ae,ee,Pe,Ye,wt){wt===!0&&(ae*=Ye,ee*=Ye,Pe*=Ye),he.set(ae,ee,Pe,Ye),Ee.equals(he)===!1&&(n.clearColor(ae,ee,Pe,Ye),Ee.copy(he))},reset:function(){N=!1,me=null,Ee.set(-1,0,0,0)}}}function i(){let N=!1,he=!1,me=null,Ee=null,ae=null;return{setReversed:function(ee){if(he!==ee){let Pe=e.get("EXT_clip_control");ee?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),he=ee;let Ye=ae;ae=null,this.setClear(Ye)}},getReversed:function(){return he},setTest:function(ee){ee?se(n.DEPTH_TEST):Me(n.DEPTH_TEST)},setMask:function(ee){me!==ee&&!N&&(n.depthMask(ee),me=ee)},setFunc:function(ee){if(he&&(ee=$1[ee]),Ee!==ee){switch(ee){case Cc:n.depthFunc(n.NEVER);break;case Rc:n.depthFunc(n.ALWAYS);break;case Ic:n.depthFunc(n.LESS);break;case Rs:n.depthFunc(n.LEQUAL);break;case Pc:n.depthFunc(n.EQUAL);break;case Dc:n.depthFunc(n.GEQUAL);break;case Nc:n.depthFunc(n.GREATER);break;case Lc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ee=ee}},setLocked:function(ee){N=ee},setClear:function(ee){ae!==ee&&(he&&(ee=1-ee),n.clearDepth(ee),ae=ee)},reset:function(){N=!1,me=null,Ee=null,ae=null,he=!1}}}function s(){let N=!1,he=null,me=null,Ee=null,ae=null,ee=null,Pe=null,Ye=null,wt=null;return{setTest:function(dt){N||(dt?se(n.STENCIL_TEST):Me(n.STENCIL_TEST))},setMask:function(dt){he!==dt&&!N&&(n.stencilMask(dt),he=dt)},setFunc:function(dt,Ei,oi){(me!==dt||Ee!==Ei||ae!==oi)&&(n.stencilFunc(dt,Ei,oi),me=dt,Ee=Ei,ae=oi)},setOp:function(dt,Ei,oi){(ee!==dt||Pe!==Ei||Ye!==oi)&&(n.stencilOp(dt,Ei,oi),ee=dt,Pe=Ei,Ye=oi)},setLocked:function(dt){N=dt},setClear:function(dt){wt!==dt&&(n.clearStencil(dt),wt=dt)},reset:function(){N=!1,he=null,me=null,Ee=null,ae=null,ee=null,Pe=null,Ye=null,wt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,b=null,x=null,S=null,A=null,I=null,E=new $e(0,0,0),C=0,M=!1,y=null,R=null,L=null,k=null,H=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,te=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(G)[1]),X=te>=1):G.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),X=te>=2);let B=null,K={},j=n.getParameter(n.SCISSOR_BOX),be=n.getParameter(n.VIEWPORT),Xe=new pt().fromArray(j),it=new pt().fromArray(be);function at(N,he,me,Ee){let ae=new Uint8Array(4),ee=n.createTexture();n.bindTexture(N,ee),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<me;Pe++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,Ee,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(he+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return ee}let $={};$[n.TEXTURE_2D]=at(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=at(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=at(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=at(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(n.DEPTH_TEST),o.setFunc(Rs),Z(!1),J(Hd),se(n.CULL_FACE),ie(ki);function se(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Me(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Le(N,he){return u[N]!==he?(n.bindFramebuffer(N,he),u[N]=he,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=he),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=he),!0):!1}function Ce(N,he){let me=f,Ee=!1;if(N){me=d.get(he),me===void 0&&(me=[],d.set(he,me));let ae=N.textures;if(me.length!==ae.length||me[0]!==n.COLOR_ATTACHMENT0){for(let ee=0,Pe=ae.length;ee<Pe;ee++)me[ee]=n.COLOR_ATTACHMENT0+ee;me.length=ae.length,Ee=!0}}else me[0]!==n.BACK&&(me[0]=n.BACK,Ee=!0);Ee&&n.drawBuffers(me)}function rt(N){return m!==N?(n.useProgram(N),m=N,!0):!1}let Mt={[is]:n.FUNC_ADD,[Bg]:n.FUNC_SUBTRACT,[zg]:n.FUNC_REVERSE_SUBTRACT};Mt[Vg]=n.MIN,Mt[Hg]=n.MAX;let D={[Gg]:n.ZERO,[Wg]:n.ONE,[Xg]:n.SRC_COLOR,[Kl]:n.SRC_ALPHA,[Kg]:n.SRC_ALPHA_SATURATE,[Jg]:n.DST_COLOR,[Yg]:n.DST_ALPHA,[qg]:n.ONE_MINUS_SRC_COLOR,[jl]:n.ONE_MINUS_SRC_ALPHA,[Zg]:n.ONE_MINUS_DST_COLOR,[$g]:n.ONE_MINUS_DST_ALPHA,[jg]:n.CONSTANT_COLOR,[Qg]:n.ONE_MINUS_CONSTANT_COLOR,[e_]:n.CONSTANT_ALPHA,[t_]:n.ONE_MINUS_CONSTANT_ALPHA};function ie(N,he,me,Ee,ae,ee,Pe,Ye,wt,dt){if(N===ki){_===!0&&(Me(n.BLEND),_=!1);return}if(_===!1&&(se(n.BLEND),_=!0),N!==kg){if(N!==g||dt!==M){if((p!==is||S!==is)&&(n.blendEquation(n.FUNC_ADD),p=is,S=is),dt)switch(N){case Cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wd:n.blendFunc(n.ONE,n.ONE);break;case Xd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wd:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Xd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,x=null,A=null,I=null,E.set(0,0,0),C=0,g=N,M=dt}return}ae=ae||he,ee=ee||me,Pe=Pe||Ee,(he!==p||ae!==S)&&(n.blendEquationSeparate(Mt[he],Mt[ae]),p=he,S=ae),(me!==b||Ee!==x||ee!==A||Pe!==I)&&(n.blendFuncSeparate(D[me],D[Ee],D[ee],D[Pe]),b=me,x=Ee,A=ee,I=Pe),(Ye.equals(E)===!1||wt!==C)&&(n.blendColor(Ye.r,Ye.g,Ye.b,wt),E.copy(Ye),C=wt),g=N,M=!1}function Q(N,he){N.side===mi?Me(n.CULL_FACE):se(n.CULL_FACE);let me=N.side===mn;he&&(me=!me),Z(me),N.blending===Cs&&N.transparent===!1?ie(ki):ie(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Ee=N.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),re(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):Me(n.SAMPLE_ALPHA_TO_COVERAGE)}function Z(N){y!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),y=N)}function J(N){N!==Ug?(se(n.CULL_FACE),N!==R&&(N===Hd?n.cullFace(n.BACK):N===Fg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Me(n.CULL_FACE),R=N}function fe(N){N!==L&&(X&&n.lineWidth(N),L=N)}function re(N,he,me){N?(se(n.POLYGON_OFFSET_FILL),(k!==he||H!==me)&&(n.polygonOffset(he,me),k=he,H=me)):Me(n.POLYGON_OFFSET_FILL)}function pe(N){N?se(n.SCISSOR_TEST):Me(n.SCISSOR_TEST)}function qe(N){N===void 0&&(N=n.TEXTURE0+W-1),B!==N&&(n.activeTexture(N),B=N)}function Ge(N,he,me){me===void 0&&(B===null?me=n.TEXTURE0+W-1:me=B);let Ee=K[me];Ee===void 0&&(Ee={type:void 0,texture:void 0},K[me]=Ee),(Ee.type!==N||Ee.texture!==he)&&(B!==me&&(n.activeTexture(me),B=me),n.bindTexture(N,he||$[N]),Ee.type=N,Ee.texture=he)}function T(){let N=K[B];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function F(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ue(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ie(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function oe(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ve(N){Xe.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Xe.copy(N))}function ze(N){it.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),it.copy(N))}function Ne(N,he){let me=l.get(he);me===void 0&&(me=new WeakMap,l.set(he,me));let Ee=me.get(N);Ee===void 0&&(Ee=n.getUniformBlockIndex(he,N.name),me.set(N,Ee))}function _e(N,he){let Ee=l.get(he).get(N);c.get(he)!==Ee&&(n.uniformBlockBinding(he,Ee,N.__bindingPointIndex),c.set(he,Ee))}function Ze(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},B=null,K={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,b=null,x=null,S=null,A=null,I=null,E=new $e(0,0,0),C=0,M=!1,y=null,R=null,L=null,k=null,H=null,Xe.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:Me,bindFramebuffer:Le,drawBuffers:Ce,useProgram:rt,setBlending:ie,setMaterial:Q,setFlipSided:Z,setCullFace:J,setLineWidth:fe,setPolygonOffset:re,setScissorTest:pe,activeTexture:qe,bindTexture:Ge,unbindTexture:T,compressedTexImage2D:v,compressedTexImage3D:F,texImage2D:Ie,texImage3D:oe,updateUBOMapping:Ne,uniformBlockBinding:_e,texStorage2D:ue,texStorage3D:Re,texSubImage2D:q,texSubImage3D:ne,compressedTexSubImage2D:Y,compressedTexSubImage3D:De,scissor:ve,viewport:ze,reset:Ze}}function Z1(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new de,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,v){return f?new OffscreenCanvas(T,v):Rr("canvas")}function _(T,v,F){let q=1,ne=Ge(T);if((ne.width>F||ne.height>F)&&(q=F/Math.max(ne.width,ne.height)),q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Y=Math.floor(q*ne.width),De=Math.floor(q*ne.height);u===void 0&&(u=m(Y,De));let ue=v?m(Y,De):u;return ue.width=Y,ue.height=De,ue.getContext("2d").drawImage(T,0,0,Y,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Y+"x"+De+")."),ue}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),T;return T}function g(T){return T.generateMipmaps}function p(T){n.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(T,v,F,q,ne=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=v;if(v===n.RED&&(F===n.FLOAT&&(Y=n.R32F),F===n.HALF_FLOAT&&(Y=n.R16F),F===n.UNSIGNED_BYTE&&(Y=n.R8)),v===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(Y=n.R8UI),F===n.UNSIGNED_SHORT&&(Y=n.R16UI),F===n.UNSIGNED_INT&&(Y=n.R32UI),F===n.BYTE&&(Y=n.R8I),F===n.SHORT&&(Y=n.R16I),F===n.INT&&(Y=n.R32I)),v===n.RG&&(F===n.FLOAT&&(Y=n.RG32F),F===n.HALF_FLOAT&&(Y=n.RG16F),F===n.UNSIGNED_BYTE&&(Y=n.RG8)),v===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(Y=n.RG8UI),F===n.UNSIGNED_SHORT&&(Y=n.RG16UI),F===n.UNSIGNED_INT&&(Y=n.RG32UI),F===n.BYTE&&(Y=n.RG8I),F===n.SHORT&&(Y=n.RG16I),F===n.INT&&(Y=n.RG32I)),v===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),F===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),F===n.UNSIGNED_INT&&(Y=n.RGB32UI),F===n.BYTE&&(Y=n.RGB8I),F===n.SHORT&&(Y=n.RGB16I),F===n.INT&&(Y=n.RGB32I)),v===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),F===n.UNSIGNED_INT&&(Y=n.RGBA32UI),F===n.BYTE&&(Y=n.RGBA8I),F===n.SHORT&&(Y=n.RGBA16I),F===n.INT&&(Y=n.RGBA32I)),v===n.RGB&&(F===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),F===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),v===n.RGBA){let De=ne?Ho:lt.getTransfer(q);F===n.FLOAT&&(Y=n.RGBA32F),F===n.HALF_FLOAT&&(Y=n.RGBA16F),F===n.UNSIGNED_BYTE&&(Y=De===mt?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function S(T,v){let F;return T?v===null||v===hs||v===$r?F=n.DEPTH24_STENCIL8:v===gi?F=n.DEPTH32F_STENCIL8:v===qr&&(F=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===hs||v===$r?F=n.DEPTH_COMPONENT24:v===gi?F=n.DEPTH_COMPONENT32F:v===qr&&(F=n.DEPTH_COMPONENT16),F}function A(T,v){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==kn&&T.minFilter!==Pn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function I(T){let v=T.target;v.removeEventListener("dispose",I),C(v),v.isVideoTexture&&h.delete(v)}function E(T){let v=T.target;v.removeEventListener("dispose",E),y(v)}function C(T){let v=i.get(T);if(v.__webglInit===void 0)return;let F=T.source,q=d.get(F);if(q){let ne=q[v.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&M(T),Object.keys(q).length===0&&d.delete(F)}i.remove(T)}function M(T){let v=i.get(T);n.deleteTexture(v.__webglTexture);let F=T.source,q=d.get(F);delete q[v.__cacheKey],o.memory.textures--}function y(T){let v=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(v.__webglFramebuffer[q]))for(let ne=0;ne<v.__webglFramebuffer[q].length;ne++)n.deleteFramebuffer(v.__webglFramebuffer[q][ne]);else n.deleteFramebuffer(v.__webglFramebuffer[q]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[q])}else{if(Array.isArray(v.__webglFramebuffer))for(let q=0;q<v.__webglFramebuffer.length;q++)n.deleteFramebuffer(v.__webglFramebuffer[q]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let q=0;q<v.__webglColorRenderbuffer.length;q++)v.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[q]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let F=T.textures;for(let q=0,ne=F.length;q<ne;q++){let Y=i.get(F[q]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(F[q])}i.remove(T)}let R=0;function L(){R=0}function k(){let T=R;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),R+=1,T}function H(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function W(T,v){let F=i.get(T);if(T.isVideoTexture&&pe(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&F.__version!==T.version){let q=T.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(F,T,v);return}}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+v)}function X(T,v){let F=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){$(F,T,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+v)}function te(T,v){let F=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){$(F,T,v);return}t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+v)}function G(T,v){let F=i.get(T);if(T.version>0&&F.__version!==T.version){se(F,T,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+v)}let B={[Ar]:n.REPEAT,[ns]:n.CLAMP_TO_EDGE,[Ql]:n.MIRRORED_REPEAT},K={[kn]:n.NEAREST,[u_]:n.NEAREST_MIPMAP_NEAREST,[ya]:n.NEAREST_MIPMAP_LINEAR,[Pn]:n.LINEAR,[kc]:n.LINEAR_MIPMAP_NEAREST,[cs]:n.LINEAR_MIPMAP_LINEAR},j={[m_]:n.NEVER,[b_]:n.ALWAYS,[g_]:n.LESS,[sf]:n.LEQUAL,[__]:n.EQUAL,[x_]:n.GEQUAL,[y_]:n.GREATER,[v_]:n.NOTEQUAL};function be(T,v){if(v.type===gi&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Pn||v.magFilter===kc||v.magFilter===ya||v.magFilter===cs||v.minFilter===Pn||v.minFilter===kc||v.minFilter===ya||v.minFilter===cs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,B[v.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,B[v.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,B[v.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,K[v.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,K[v.minFilter]),v.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,j[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===kn||v.minFilter!==ya&&v.minFilter!==cs||v.type===gi&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Xe(T,v){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",I));let q=v.source,ne=d.get(q);ne===void 0&&(ne={},d.set(q,ne));let Y=H(v);if(Y!==T.__cacheKey){ne[Y]===void 0&&(ne[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,F=!0),ne[Y].usedTimes++;let De=ne[T.__cacheKey];De!==void 0&&(ne[T.__cacheKey].usedTimes--,De.usedTimes===0&&M(v)),T.__cacheKey=Y,T.__webglTexture=ne[Y].texture}return F}function it(T,v,F){return Math.floor(Math.floor(T/F)/v)}function at(T,v,F,q){let Y=T.updateRanges;if(Y.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,F,q,v.data);else{Y.sort((oe,ve)=>oe.start-ve.start);let De=0;for(let oe=1;oe<Y.length;oe++){let ve=Y[De],ze=Y[oe],Ne=ve.start+ve.count,_e=it(ze.start,v.width,4),Ze=it(ve.start,v.width,4);ze.start<=Ne+1&&_e===Ze&&it(ze.start+ze.count-1,v.width,4)===_e?ve.count=Math.max(ve.count,ze.start+ze.count-ve.start):(++De,Y[De]=ze)}Y.length=De+1;let ue=n.getParameter(n.UNPACK_ROW_LENGTH),Re=n.getParameter(n.UNPACK_SKIP_PIXELS),Ie=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let oe=0,ve=Y.length;oe<ve;oe++){let ze=Y[oe],Ne=Math.floor(ze.start/4),_e=Math.ceil(ze.count/4),Ze=Ne%v.width,N=Math.floor(Ne/v.width),he=_e,me=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ze),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),t.texSubImage2D(n.TEXTURE_2D,0,Ze,N,he,me,F,q,v.data)}T.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ue),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Re),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ie)}}function $(T,v,F){let q=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(q=n.TEXTURE_3D);let ne=Xe(T,v),Y=v.source;t.bindTexture(q,T.__webglTexture,n.TEXTURE0+F);let De=i.get(Y);if(Y.version!==De.__version||ne===!0){t.activeTexture(n.TEXTURE0+F);let ue=lt.getPrimaries(lt.workingColorSpace),Re=v.colorSpace===zi?null:lt.getPrimaries(v.colorSpace),Ie=v.colorSpace===zi||ue===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let oe=_(v.image,!1,s.maxTextureSize);oe=qe(v,oe);let ve=r.convert(v.format,v.colorSpace),ze=r.convert(v.type),Ne=x(v.internalFormat,ve,ze,v.colorSpace,v.isVideoTexture);be(q,v);let _e,Ze=v.mipmaps,N=v.isVideoTexture!==!0,he=De.__version===void 0||ne===!0,me=Y.dataReady,Ee=A(v,oe);if(v.isDepthTexture)Ne=S(v.format===Jr,v.type),he&&(N?t.texStorage2D(n.TEXTURE_2D,1,Ne,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,Ne,oe.width,oe.height,0,ve,ze,null));else if(v.isDataTexture)if(Ze.length>0){N&&he&&t.texStorage2D(n.TEXTURE_2D,Ee,Ne,Ze[0].width,Ze[0].height);for(let ae=0,ee=Ze.length;ae<ee;ae++)_e=Ze[ae],N?me&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,_e.width,_e.height,ve,ze,_e.data):t.texImage2D(n.TEXTURE_2D,ae,Ne,_e.width,_e.height,0,ve,ze,_e.data);v.generateMipmaps=!1}else N?(he&&t.texStorage2D(n.TEXTURE_2D,Ee,Ne,oe.width,oe.height),me&&at(v,oe,ve,ze)):t.texImage2D(n.TEXTURE_2D,0,Ne,oe.width,oe.height,0,ve,ze,oe.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){N&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,Ne,Ze[0].width,Ze[0].height,oe.depth);for(let ae=0,ee=Ze.length;ae<ee;ae++)if(_e=Ze[ae],v.format!==zn)if(ve!==null)if(N){if(me)if(v.layerUpdates.size>0){let Pe=uf(_e.width,_e.height,v.format,v.type);for(let Ye of v.layerUpdates){let wt=_e.data.subarray(Ye*Pe/_e.data.BYTES_PER_ELEMENT,(Ye+1)*Pe/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,Ye,_e.width,_e.height,1,ve,wt)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,_e.width,_e.height,oe.depth,ve,_e.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,Ne,_e.width,_e.height,oe.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,_e.width,_e.height,oe.depth,ve,ze,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,Ne,_e.width,_e.height,oe.depth,0,ve,ze,_e.data)}else{N&&he&&t.texStorage2D(n.TEXTURE_2D,Ee,Ne,Ze[0].width,Ze[0].height);for(let ae=0,ee=Ze.length;ae<ee;ae++)_e=Ze[ae],v.format!==zn?ve!==null?N?me&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,_e.width,_e.height,ve,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,Ne,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?me&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,_e.width,_e.height,ve,ze,_e.data):t.texImage2D(n.TEXTURE_2D,ae,Ne,_e.width,_e.height,0,ve,ze,_e.data)}else if(v.isDataArrayTexture)if(N){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,Ne,oe.width,oe.height,oe.depth),me)if(v.layerUpdates.size>0){let ae=uf(oe.width,oe.height,v.format,v.type);for(let ee of v.layerUpdates){let Pe=oe.data.subarray(ee*ae/oe.data.BYTES_PER_ELEMENT,(ee+1)*ae/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,oe.width,oe.height,1,ve,ze,Pe)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ve,ze,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ne,oe.width,oe.height,oe.depth,0,ve,ze,oe.data);else if(v.isData3DTexture)N?(he&&t.texStorage3D(n.TEXTURE_3D,Ee,Ne,oe.width,oe.height,oe.depth),me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ve,ze,oe.data)):t.texImage3D(n.TEXTURE_3D,0,Ne,oe.width,oe.height,oe.depth,0,ve,ze,oe.data);else if(v.isFramebufferTexture){if(he)if(N)t.texStorage2D(n.TEXTURE_2D,Ee,Ne,oe.width,oe.height);else{let ae=oe.width,ee=oe.height;for(let Pe=0;Pe<Ee;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,Ne,ae,ee,0,ve,ze,null),ae>>=1,ee>>=1}}else if(Ze.length>0){if(N&&he){let ae=Ge(Ze[0]);t.texStorage2D(n.TEXTURE_2D,Ee,Ne,ae.width,ae.height)}for(let ae=0,ee=Ze.length;ae<ee;ae++)_e=Ze[ae],N?me&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ve,ze,_e):t.texImage2D(n.TEXTURE_2D,ae,Ne,ve,ze,_e);v.generateMipmaps=!1}else if(N){if(he){let ae=Ge(oe);t.texStorage2D(n.TEXTURE_2D,Ee,Ne,ae.width,ae.height)}me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,ze,oe)}else t.texImage2D(n.TEXTURE_2D,0,Ne,ve,ze,oe);g(v)&&p(q),De.__version=Y.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function se(T,v,F){if(v.image.length!==6)return;let q=Xe(T,v),ne=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+F);let Y=i.get(ne);if(ne.version!==Y.__version||q===!0){t.activeTexture(n.TEXTURE0+F);let De=lt.getPrimaries(lt.workingColorSpace),ue=v.colorSpace===zi?null:lt.getPrimaries(v.colorSpace),Re=v.colorSpace===zi||De===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Ie=v.isCompressedTexture||v.image[0].isCompressedTexture,oe=v.image[0]&&v.image[0].isDataTexture,ve=[];for(let ee=0;ee<6;ee++)!Ie&&!oe?ve[ee]=_(v.image[ee],!0,s.maxCubemapSize):ve[ee]=oe?v.image[ee].image:v.image[ee],ve[ee]=qe(v,ve[ee]);let ze=ve[0],Ne=r.convert(v.format,v.colorSpace),_e=r.convert(v.type),Ze=x(v.internalFormat,Ne,_e,v.colorSpace),N=v.isVideoTexture!==!0,he=Y.__version===void 0||q===!0,me=ne.dataReady,Ee=A(v,ze);be(n.TEXTURE_CUBE_MAP,v);let ae;if(Ie){N&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,Ze,ze.width,ze.height);for(let ee=0;ee<6;ee++){ae=ve[ee].mipmaps;for(let Pe=0;Pe<ae.length;Pe++){let Ye=ae[Pe];v.format!==zn?Ne!==null?N?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe,0,0,Ye.width,Ye.height,Ne,Ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe,Ze,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe,0,0,Ye.width,Ye.height,Ne,_e,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe,Ze,Ye.width,Ye.height,0,Ne,_e,Ye.data)}}}else{if(ae=v.mipmaps,N&&he){ae.length>0&&Ee++;let ee=Ge(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,Ze,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(oe){N?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ve[ee].width,ve[ee].height,Ne,_e,ve[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ze,ve[ee].width,ve[ee].height,0,Ne,_e,ve[ee].data);for(let Pe=0;Pe<ae.length;Pe++){let wt=ae[Pe].image[ee].image;N?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe+1,0,0,wt.width,wt.height,Ne,_e,wt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe+1,Ze,wt.width,wt.height,0,Ne,_e,wt.data)}}else{N?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ne,_e,ve[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ze,Ne,_e,ve[ee]);for(let Pe=0;Pe<ae.length;Pe++){let Ye=ae[Pe];N?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe+1,0,0,Ne,_e,Ye.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe+1,Ze,Ne,_e,Ye.image[ee])}}}g(v)&&p(n.TEXTURE_CUBE_MAP),Y.__version=ne.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Me(T,v,F,q,ne,Y){let De=r.convert(F.format,F.colorSpace),ue=r.convert(F.type),Re=x(F.internalFormat,De,ue,F.colorSpace),Ie=i.get(v),oe=i.get(F);if(oe.__renderTarget=v,!Ie.__hasExternalTextures){let ve=Math.max(1,v.width>>Y),ze=Math.max(1,v.height>>Y);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,Y,Re,ve,ze,v.depth,0,De,ue,null):t.texImage2D(ne,Y,Re,ve,ze,0,De,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),re(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,ne,oe.__webglTexture,0,fe(v)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,ne,oe.__webglTexture,Y),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Le(T,v,F){if(n.bindRenderbuffer(n.RENDERBUFFER,T),v.depthBuffer){let q=v.depthTexture,ne=q&&q.isDepthTexture?q.type:null,Y=S(v.stencilBuffer,ne),De=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=fe(v);re(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,Y,v.width,v.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,Y,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Y,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,T)}else{let q=v.textures;for(let ne=0;ne<q.length;ne++){let Y=q[ne],De=r.convert(Y.format,Y.colorSpace),ue=r.convert(Y.type),Re=x(Y.internalFormat,De,ue,Y.colorSpace),Ie=fe(v);F&&re(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,Re,v.width,v.height):re(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie,Re,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Re,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(v.depthTexture);q.__renderTarget=v,(!q.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),W(v.depthTexture,0);let ne=q.__webglTexture,Y=fe(v);if(v.depthTexture.format===Cr)re(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(v.depthTexture.format===Jr)re(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function rt(T){let v=i.get(T),F=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let q=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),q){let ne=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,q.removeEventListener("dispose",ne)};q.addEventListener("dispose",ne),v.__depthDisposeCallback=ne}v.__boundDepthTexture=q}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let q=T.texture.mipmaps;q&&q.length>0?Ce(v.__webglFramebuffer[0],T):Ce(v.__webglFramebuffer,T)}else if(F){v.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[q]),v.__webglDepthbuffer[q]===void 0)v.__webglDepthbuffer[q]=n.createRenderbuffer(),Le(v.__webglDepthbuffer[q],T,!1);else{let ne=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,Y)}}else{let q=T.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Le(v.__webglDepthbuffer,T,!1);else{let ne=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,Y)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(T,v,F){let q=i.get(T);v!==void 0&&Me(q.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&rt(T)}function D(T){let v=T.texture,F=i.get(T),q=i.get(v);T.addEventListener("dispose",E);let ne=T.textures,Y=T.isWebGLCubeRenderTarget===!0,De=ne.length>1;if(De||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=v.version,o.memory.textures++),Y){F.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer[ue]=[];for(let Re=0;Re<v.mipmaps.length;Re++)F.__webglFramebuffer[ue][Re]=n.createFramebuffer()}else F.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer=[];for(let ue=0;ue<v.mipmaps.length;ue++)F.__webglFramebuffer[ue]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(De)for(let ue=0,Re=ne.length;ue<Re;ue++){let Ie=i.get(ne[ue]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&re(T)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ue=0;ue<ne.length;ue++){let Re=ne[ue];F.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[ue]);let Ie=r.convert(Re.format,Re.colorSpace),oe=r.convert(Re.type),ve=x(Re.internalFormat,Ie,oe,Re.colorSpace,T.isXRRenderTarget===!0),ze=fe(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,ve,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,F.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),Le(F.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),be(n.TEXTURE_CUBE_MAP,v);for(let ue=0;ue<6;ue++)if(v.mipmaps&&v.mipmaps.length>0)for(let Re=0;Re<v.mipmaps.length;Re++)Me(F.__webglFramebuffer[ue][Re],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re);else Me(F.__webglFramebuffer[ue],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);g(v)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let ue=0,Re=ne.length;ue<Re;ue++){let Ie=ne[ue],oe=i.get(Ie),ve=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ve=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,oe.__webglTexture),be(ve,Ie),Me(F.__webglFramebuffer,T,Ie,n.COLOR_ATTACHMENT0+ue,ve,0),g(Ie)&&p(ve)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ue=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,q.__webglTexture),be(ue,v),v.mipmaps&&v.mipmaps.length>0)for(let Re=0;Re<v.mipmaps.length;Re++)Me(F.__webglFramebuffer[Re],T,v,n.COLOR_ATTACHMENT0,ue,Re);else Me(F.__webglFramebuffer,T,v,n.COLOR_ATTACHMENT0,ue,0);g(v)&&p(ue),t.unbindTexture()}T.depthBuffer&&rt(T)}function ie(T){let v=T.textures;for(let F=0,q=v.length;F<q;F++){let ne=v[F];if(g(ne)){let Y=b(T),De=i.get(ne).__webglTexture;t.bindTexture(Y,De),p(Y),t.unbindTexture()}}}let Q=[],Z=[];function J(T){if(T.samples>0){if(re(T)===!1){let v=T.textures,F=T.width,q=T.height,ne=n.COLOR_BUFFER_BIT,Y=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(T),ue=v.length>1;if(ue)for(let Ie=0;Ie<v.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let Re=T.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ie=0;Ie<v.length;Ie++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[Ie]);let oe=i.get(v[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,F,q,0,0,F,q,ne,n.NEAREST),c===!0&&(Q.length=0,Z.length=0,Q.push(n.COLOR_ATTACHMENT0+Ie),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Q.push(Y),Z.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let Ie=0;Ie<v.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,De.__webglColorRenderbuffer[Ie]);let oe=i.get(v[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let v=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function fe(T){return Math.min(s.maxSamples,T.samples)}function re(T){let v=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function pe(T){let v=o.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function qe(T,v){let F=T.colorSpace,q=T.format,ne=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==Is&&F!==zi&&(lt.getTransfer(F)===mt?(q!==zn||ne!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),v}function Ge(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=L,this.setTexture2D=W,this.setTexture2DArray=X,this.setTexture3D=te,this.setTextureCube=G,this.rebindTextures=Mt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=re}function K1(n,e){function t(i,s=zi){let r,o=lt.getTransfer(s);if(i===ti)return n.UNSIGNED_BYTE;if(i===zc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===$d)return n.BYTE;if(i===Jd)return n.SHORT;if(i===qr)return n.UNSIGNED_SHORT;if(i===Bc)return n.INT;if(i===hs)return n.UNSIGNED_INT;if(i===gi)return n.FLOAT;if(i===Yr)return n.HALF_FLOAT;if(i===jd)return n.ALPHA;if(i===Qd)return n.RGB;if(i===zn)return n.RGBA;if(i===Cr)return n.DEPTH_COMPONENT;if(i===Jr)return n.DEPTH_STENCIL;if(i===ef)return n.RED;if(i===Hc)return n.RED_INTEGER;if(i===tf)return n.RG;if(i===Gc)return n.RG_INTEGER;if(i===Wc)return n.RGBA_INTEGER;if(i===va||i===xa||i===ba||i===Sa)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xc||i===qc||i===Yc||i===$c)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jc||i===Zc||i===Kc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Jc||i===Zc)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Kc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===jc||i===Qc||i===eh||i===th||i===nh||i===ih||i===sh||i===rh||i===oh||i===ah||i===lh||i===ch||i===hh||i===uh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===jc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===eh)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===th)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nh)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ih)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sh)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rh)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===oh)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ah)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===lh)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ch)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hh)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uh)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dh||i===fh||i===ph)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===dh)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ph)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mh||i===gh||i===_h||i===yh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===mh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===gh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_h)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$r?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var j1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q1=`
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

}`,wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new na(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ei({vertexShader:j1,fragmentShader:Q1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new os(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ef=class extends Ui{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,_=typeof XRWebGLBinding<"u",g=new wf,p={},b=t.getContextAttributes(),x=null,S=null,A=[],I=[],E=new de,C=null,M=new Kt;M.viewport=new pt;let y=new Kt;y.viewport=new pt;let R=[M,y],L=new Tc,k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let se=A[$];return se===void 0&&(se=new Dr,A[$]=se),se.getTargetRaySpace()},this.getControllerGrip=function($){let se=A[$];return se===void 0&&(se=new Dr,A[$]=se),se.getGripSpace()},this.getHand=function($){let se=A[$];return se===void 0&&(se=new Dr,A[$]=se),se.getHandSpace()};function W($){let se=I.indexOf($.inputSource);if(se===-1)return;let Me=A[se];Me!==void 0&&(Me.update($.inputSource,$.frame,l||o),Me.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",te);for(let $=0;$<A.length;$++){let se=I[$];se!==null&&(I[$]=null,A[$].disconnect(se))}k=null,H=null,g.reset();for(let $ in p)delete p[$];e.setRenderTarget(x),f=null,d=null,u=null,s=null,S=null,at.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",X),s.addEventListener("inputsourceschange",te),b.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Le=null,Ce=null;b.depth&&(Ce=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=b.stencil?Jr:Cr,Le=b.stencil?$r:hs);let rt={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(rt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Bn(d.textureWidth,d.textureHeight,{format:zn,type:ti,depthTexture:new ta(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Me={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Bn(f.framebufferWidth,f.framebufferHeight,{format:zn,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),at.setContext(s),at.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function te($){for(let se=0;se<$.removed.length;se++){let Me=$.removed[se],Le=I.indexOf(Me);Le>=0&&(I[Le]=null,A[Le].disconnect(Me))}for(let se=0;se<$.added.length;se++){let Me=$.added[se],Le=I.indexOf(Me);if(Le===-1){for(let rt=0;rt<A.length;rt++)if(rt>=I.length){I.push(Me),Le=rt;break}else if(I[rt]===null){I[rt]=Me,Le=rt;break}if(Le===-1)break}let Ce=A[Le];Ce&&Ce.connect(Me)}}let G=new P,B=new P;function K($,se,Me){G.setFromMatrixPosition(se.matrixWorld),B.setFromMatrixPosition(Me.matrixWorld);let Le=G.distanceTo(B),Ce=se.projectionMatrix.elements,rt=Me.projectionMatrix.elements,Mt=Ce[14]/(Ce[10]-1),D=Ce[14]/(Ce[10]+1),ie=(Ce[9]+1)/Ce[5],Q=(Ce[9]-1)/Ce[5],Z=(Ce[8]-1)/Ce[0],J=(rt[8]+1)/rt[0],fe=Mt*Z,re=Mt*J,pe=Le/(-Z+J),qe=pe*-Z;if(se.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(qe),$.translateZ(pe),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ce[10]===-1)$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let Ge=Mt+pe,T=D+pe,v=fe-qe,F=re+(Le-qe),q=ie*D/T*Ge,ne=Q*D/T*Ge;$.projectionMatrix.makePerspective(v,F,q,ne,Ge,T),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function j($,se){se===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(se.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let se=$.near,Me=$.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(Me=g.depthFar)),L.near=y.near=M.near=se,L.far=y.far=M.far=Me,(k!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),k=L.near,H=L.far),L.layers.mask=$.layers.mask|6,M.layers.mask=L.layers.mask&3,y.layers.mask=L.layers.mask&5;let Le=$.parent,Ce=L.cameras;j(L,Le);for(let rt=0;rt<Ce.length;rt++)j(Ce[rt],Le);Ce.length===2?K(L,M,y):L.projectionMatrix.copy(M.projectionMatrix),be($,L,Le)};function be($,se,Me){Me===null?$.matrix.copy(se.matrixWorld):($.matrix.copy(Me.matrixWorld),$.matrix.invert(),$.matrix.multiply(se.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=nc*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function($){return p[$]};let Xe=null;function it($,se){if(h=se.getViewerPose(l||o),m=se,h!==null){let Me=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Le=!1;Me.length!==L.cameras.length&&(L.cameras.length=0,Le=!0);for(let D=0;D<Me.length;D++){let ie=Me[D],Q=null;if(f!==null)Q=f.getViewport(ie);else{let J=u.getViewSubImage(d,ie);Q=J.viewport,D===0&&(e.setRenderTargetTextures(S,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(S))}let Z=R[D];Z===void 0&&(Z=new Kt,Z.layers.enable(D),Z.viewport=new pt,R[D]=Z),Z.matrix.fromArray(ie.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(ie.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Q.x,Q.y,Q.width,Q.height),D===0&&(L.matrix.copy(Z.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Le===!0&&L.cameras.push(Z)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let D=u.getDepthInformation(Me[0]);D&&D.isValid&&D.texture&&g.init(D,s.renderState)}if(Ce&&Ce.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let D=0;D<Me.length;D++){let ie=Me[D].camera;if(ie){let Q=p[ie];Q||(Q=new na,p[ie]=Q);let Z=u.getCameraImage(ie);Q.sourceTexture=Z}}}}for(let Me=0;Me<A.length;Me++){let Le=I[Me],Ce=A[Me];Le!==null&&Ce!==void 0&&Ce.update(Le,se,l||o)}Xe&&Xe($,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),m=null}let at=new t0;at.setAnimationLoop(it),this.setAnimationLoop=function($){Xe=$},this.dispose=function(){}}},Bs=new bn,eE=new gt;function tE(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,af(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,x,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,S)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,b,x):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===mn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===mn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=e.get(p),x=b.envMap,S=b.envMapRotation;x&&(g.envMap.value=x,Bs.copy(S),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),g.envMapRotation.value.setFromMatrix4(eE.makeRotationFromEuler(Bs)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,b,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===mn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function nE(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,x){let S=x.program;i.uniformBlockBinding(b,S)}function l(b,x){let S=s[b.id];S===void 0&&(m(b),S=h(b),s[b.id]=S,b.addEventListener("dispose",g));let A=x.program;i.updateUBOMapping(b,A);let I=e.render.frame;r[b.id]!==I&&(d(b),r[b.id]=I)}function h(b){let x=u();b.__bindingPointIndex=x;let S=n.createBuffer(),A=b.__size,I=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,A,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,S),S}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let x=s[b.id],S=b.uniforms,A=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let I=0,E=S.length;I<E;I++){let C=Array.isArray(S[I])?S[I]:[S[I]];for(let M=0,y=C.length;M<y;M++){let R=C[M];if(f(R,I,M,A)===!0){let L=R.__offset,k=Array.isArray(R.value)?R.value:[R.value],H=0;for(let W=0;W<k.length;W++){let X=k[W],te=_(X);typeof X=="number"||typeof X=="boolean"?(R.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,L+H,R.__data)):X.isMatrix3?(R.__data[0]=X.elements[0],R.__data[1]=X.elements[1],R.__data[2]=X.elements[2],R.__data[3]=0,R.__data[4]=X.elements[3],R.__data[5]=X.elements[4],R.__data[6]=X.elements[5],R.__data[7]=0,R.__data[8]=X.elements[6],R.__data[9]=X.elements[7],R.__data[10]=X.elements[8],R.__data[11]=0):(X.toArray(R.__data,H),H+=te.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,x,S,A){let I=b.value,E=x+"_"+S;if(A[E]===void 0)return typeof I=="number"||typeof I=="boolean"?A[E]=I:A[E]=I.clone(),!0;{let C=A[E];if(typeof I=="number"||typeof I=="boolean"){if(C!==I)return A[E]=I,!0}else if(C.equals(I)===!1)return C.copy(I),!0}return!1}function m(b){let x=b.uniforms,S=0,A=16;for(let E=0,C=x.length;E<C;E++){let M=Array.isArray(x[E])?x[E]:[x[E]];for(let y=0,R=M.length;y<R;y++){let L=M[y],k=Array.isArray(L.value)?L.value:[L.value];for(let H=0,W=k.length;H<W;H++){let X=k[H],te=_(X),G=S%A,B=G%te.boundary,K=G+B;S+=B,K!==0&&A-K<te.storage&&(S+=A-K),L.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=S,S+=te.storage}}}let I=S%A;return I>0&&(S+=A-I),b.__size=S,b.__cache={},this}function _(b){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function g(b){let x=b.target;x.removeEventListener("dispose",g);let S=o.indexOf(x.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Mh=class{constructor(e={}){let{canvas:t=S_(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,A=!1;this._outputColorSpace=qt;let I=0,E=0,C=null,M=-1,y=null,R=new pt,L=new pt,k=null,H=new $e(0),W=0,X=t.width,te=t.height,G=1,B=null,K=null,j=new pt(0,0,X,te),be=new pt(0,0,X,te),Xe=!1,it=new Ur,at=!1,$=!1,se=new gt,Me=new P,Le=new pt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function Mt(){return C===null?G:1}let D=i;function ie(w,O){return t.getContext(w,O)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",ae,!1),D===null){let O="webgl2";if(D=ie(O,w),D===null)throw ie(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Q,Z,J,fe,re,pe,qe,Ge,T,v,F,q,ne,Y,De,ue,Re,Ie,oe,ve,ze,Ne,_e,Ze;function N(){Q=new xw(D),Q.init(),Ne=new K1(D,Q),Z=new fw(D,Q,e,Ne),J=new J1(D,Q),Z.reversedDepthBuffer&&d&&J.buffers.depth.setReversed(!0),fe=new Mw(D),re=new U1,pe=new Z1(D,Q,J,re,Z,Ne,fe),qe=new mw(S),Ge=new vw(S),T=new Rb(D),_e=new uw(D,T),v=new bw(D,T,fe,_e),F=new Ew(D,v,T,fe),oe=new ww(D,Z,pe),ue=new pw(re),q=new O1(S,qe,Ge,Q,Z,_e,ue),ne=new tE(S,re),Y=new k1,De=new W1(Q),Ie=new hw(S,qe,Ge,J,F,f,c),Re=new Y1(S,F,Z),Ze=new nE(D,fe,Z,J),ve=new dw(D,Q,fe),ze=new Sw(D,Q,fe),fe.programs=q.programs,S.capabilities=Z,S.extensions=Q,S.properties=re,S.renderLists=Y,S.shadowMap=Re,S.state=J,S.info=fe}N();let he=new Ef(S,D);this.xr=he,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=Q.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Q.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(X,te,!1))},this.getSize=function(w){return w.set(X,te)},this.setSize=function(w,O,z=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,te=O,t.width=Math.floor(w*G),t.height=Math.floor(O*G),z===!0&&(t.style.width=w+"px",t.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(X*G,te*G).floor()},this.setDrawingBufferSize=function(w,O,z){X=w,te=O,G=z,t.width=Math.floor(w*z),t.height=Math.floor(O*z),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(j)},this.setViewport=function(w,O,z,V){w.isVector4?j.set(w.x,w.y,w.z,w.w):j.set(w,O,z,V),J.viewport(R.copy(j).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(be)},this.setScissor=function(w,O,z,V){w.isVector4?be.set(w.x,w.y,w.z,w.w):be.set(w,O,z,V),J.scissor(L.copy(be).multiplyScalar(G).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(w){J.setScissorTest(Xe=w)},this.setOpaqueSort=function(w){B=w},this.setTransparentSort=function(w){K=w},this.getClearColor=function(w){return w.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,z=!0){let V=0;if(w){let U=!1;if(C!==null){let le=C.texture.format;U=le===Wc||le===Gc||le===Hc}if(U){let le=C.texture.type,ye=le===ti||le===hs||le===qr||le===$r||le===zc||le===Vc,Te=Ie.getClearColor(),Se=Ie.getClearAlpha(),ke=Te.r,Ve=Te.g,Oe=Te.b;ye?(m[0]=ke,m[1]=Ve,m[2]=Oe,m[3]=Se,D.clearBufferuiv(D.COLOR,0,m)):(_[0]=ke,_[1]=Ve,_[2]=Oe,_[3]=Se,D.clearBufferiv(D.COLOR,0,_))}else V|=D.COLOR_BUFFER_BIT}O&&(V|=D.DEPTH_BUFFER_BIT),z&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Ie.dispose(),Y.dispose(),De.dispose(),re.dispose(),qe.dispose(),Ge.dispose(),F.dispose(),_e.dispose(),Ze.dispose(),q.dispose(),he.dispose(),he.removeEventListener("sessionstart",oi),he.removeEventListener("sessionend",$m),vs.stop()};function me(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let w=fe.autoReset,O=Re.enabled,z=Re.autoUpdate,V=Re.needsUpdate,U=Re.type;N(),fe.autoReset=w,Re.enabled=O,Re.autoUpdate=z,Re.needsUpdate=V,Re.type=U}function ae(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ee(w){let O=w.target;O.removeEventListener("dispose",ee),Pe(O)}function Pe(w){Ye(w),re.remove(w)}function Ye(w){let O=re.get(w).programs;O!==void 0&&(O.forEach(function(z){q.releaseProgram(z)}),w.isShaderMaterial&&q.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,z,V,U,le){O===null&&(O=Ce);let ye=U.isMesh&&U.matrixWorld.determinant()<0,Te=ox(w,O,z,V,U);J.setMaterial(V,ye);let Se=z.index,ke=1;if(V.wireframe===!0){if(Se=v.getWireframeAttribute(z),Se===void 0)return;ke=2}let Ve=z.drawRange,Oe=z.attributes.position,ot=Ve.start*ke,_t=(Ve.start+Ve.count)*ke;le!==null&&(ot=Math.max(ot,le.start*ke),_t=Math.min(_t,(le.start+le.count)*ke)),Se!==null?(ot=Math.max(ot,0),_t=Math.min(_t,Se.count)):Oe!=null&&(ot=Math.max(ot,0),_t=Math.min(_t,Oe.count));let Ft=_t-ot;if(Ft<0||Ft===1/0)return;_e.setup(U,V,Te,z,Se);let Ct,vt=ve;if(Se!==null&&(Ct=T.get(Se),vt=ze,vt.setIndex(Ct)),U.isMesh)V.wireframe===!0?(J.setLineWidth(V.wireframeLinewidth*Mt()),vt.setMode(D.LINES)):vt.setMode(D.TRIANGLES);else if(U.isLine){let Ue=V.linewidth;Ue===void 0&&(Ue=1),J.setLineWidth(Ue*Mt()),U.isLineSegments?vt.setMode(D.LINES):U.isLineLoop?vt.setMode(D.LINE_LOOP):vt.setMode(D.LINE_STRIP)}else U.isPoints?vt.setMode(D.POINTS):U.isSprite&&vt.setMode(D.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Ir("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))vt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Ue=U._multiDrawStarts,Nt=U._multiDrawCounts,ct=U._multiDrawCount,Tn=Se?T.get(Se).bytesPerElement:1,or=re.get(V).currentProgram.getUniforms();for(let An=0;An<ct;An++)or.setValue(D,"_gl_DrawID",An),vt.render(Ue[An]/Tn,Nt[An])}else if(U.isInstancedMesh)vt.renderInstances(ot,Ft,U.count);else if(z.isInstancedBufferGeometry){let Ue=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Nt=Math.min(z.instanceCount,Ue);vt.renderInstances(ot,Ft,Nt)}else vt.render(ot,Ft)};function wt(w,O,z){w.transparent===!0&&w.side===mi&&w.forceSinglePass===!1?(w.side=mn,w.needsUpdate=!0,pl(w,O,z),w.side=jn,w.needsUpdate=!0,pl(w,O,z),w.side=mi):pl(w,O,z)}this.compile=function(w,O,z=null){z===null&&(z=w),p=De.get(z),p.init(O),x.push(p),z.traverseVisible(function(U){U.isLight&&U.layers.test(O.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),w!==z&&w.traverseVisible(function(U){U.isLight&&U.layers.test(O.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();let V=new Set;return w.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let le=U.material;if(le)if(Array.isArray(le))for(let ye=0;ye<le.length;ye++){let Te=le[ye];wt(Te,z,U),V.add(Te)}else wt(le,z,U),V.add(le)}),p=x.pop(),V},this.compileAsync=function(w,O,z=null){let V=this.compile(w,O,z);return new Promise(U=>{function le(){if(V.forEach(function(ye){re.get(ye).currentProgram.isReady()&&V.delete(ye)}),V.size===0){U(w);return}setTimeout(le,10)}Q.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let dt=null;function Ei(w){dt&&dt(w)}function oi(){vs.stop()}function $m(){vs.start()}let vs=new t0;vs.setAnimationLoop(Ei),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(w){dt=w,he.setAnimationLoop(w),w===null?vs.stop():vs.start()},he.addEventListener("sessionstart",oi),he.addEventListener("sessionend",$m),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(O),O=he.getCamera()),w.isScene===!0&&w.onBeforeRender(S,w,O,C),p=De.get(w,x.length),p.init(O),x.push(p),se.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),it.setFromProjectionMatrix(se,Kn,O.reversedDepth),$=this.localClippingEnabled,at=ue.init(this.clippingPlanes,$),g=Y.get(w,b.length),g.init(),b.push(g),he.enabled===!0&&he.isPresenting===!0){let le=S.xr.getDepthSensingMesh();le!==null&&Uu(le,O,-1/0,S.sortObjects)}Uu(w,O,0,S.sortObjects),g.finish(),S.sortObjects===!0&&g.sort(B,K),rt=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,rt&&Ie.addToRenderList(g,w),this.info.render.frame++,at===!0&&ue.beginShadows();let z=p.state.shadowsArray;Re.render(z,w,O),at===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=g.opaque,U=g.transmissive;if(p.setupLights(),O.isArrayCamera){let le=O.cameras;if(U.length>0)for(let ye=0,Te=le.length;ye<Te;ye++){let Se=le[ye];Zm(V,U,w,Se)}rt&&Ie.render(w);for(let ye=0,Te=le.length;ye<Te;ye++){let Se=le[ye];Jm(g,w,Se,Se.viewport)}}else U.length>0&&Zm(V,U,w,O),rt&&Ie.render(w),Jm(g,w,O);C!==null&&E===0&&(pe.updateMultisampleRenderTarget(C),pe.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(S,w,O),_e.resetDefaultState(),M=-1,y=null,x.pop(),x.length>0?(p=x[x.length-1],at===!0&&ue.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Uu(w,O,z,V){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||it.intersectsSprite(w)){V&&Le.setFromMatrixPosition(w.matrixWorld).applyMatrix4(se);let ye=F.update(w),Te=w.material;Te.visible&&g.push(w,ye,Te,z,Le.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||it.intersectsObject(w))){let ye=F.update(w),Te=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Le.copy(w.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Le.copy(ye.boundingSphere.center)),Le.applyMatrix4(w.matrixWorld).applyMatrix4(se)),Array.isArray(Te)){let Se=ye.groups;for(let ke=0,Ve=Se.length;ke<Ve;ke++){let Oe=Se[ke],ot=Te[Oe.materialIndex];ot&&ot.visible&&g.push(w,ye,ot,z,Le.z,Oe)}}else Te.visible&&g.push(w,ye,Te,z,Le.z,null)}}let le=w.children;for(let ye=0,Te=le.length;ye<Te;ye++)Uu(le[ye],O,z,V)}function Jm(w,O,z,V){let U=w.opaque,le=w.transmissive,ye=w.transparent;p.setupLightsView(z),at===!0&&ue.setGlobalState(S.clippingPlanes,z),V&&J.viewport(R.copy(V)),U.length>0&&fl(U,O,z),le.length>0&&fl(le,O,z),ye.length>0&&fl(ye,O,z),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Zm(w,O,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new Bn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Yr:ti,minFilter:cs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let le=p.state.transmissionRenderTarget[V.id],ye=V.viewport||R;le.setSize(ye.z*S.transmissionResolutionScale,ye.w*S.transmissionResolutionScale);let Te=S.getRenderTarget(),Se=S.getActiveCubeFace(),ke=S.getActiveMipmapLevel();S.setRenderTarget(le),S.getClearColor(H),W=S.getClearAlpha(),W<1&&S.setClearColor(16777215,.5),S.clear(),rt&&Ie.render(z);let Ve=S.toneMapping;S.toneMapping=Bi;let Oe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),at===!0&&ue.setGlobalState(S.clippingPlanes,V),fl(w,z,V),pe.updateMultisampleRenderTarget(le),pe.updateRenderTargetMipmap(le),Q.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let _t=0,Ft=O.length;_t<Ft;_t++){let Ct=O[_t],vt=Ct.object,Ue=Ct.geometry,Nt=Ct.material,ct=Ct.group;if(Nt.side===mi&&vt.layers.test(V.layers)){let Tn=Nt.side;Nt.side=mn,Nt.needsUpdate=!0,Km(vt,z,V,Ue,Nt,ct),Nt.side=Tn,Nt.needsUpdate=!0,ot=!0}}ot===!0&&(pe.updateMultisampleRenderTarget(le),pe.updateRenderTargetMipmap(le))}S.setRenderTarget(Te,Se,ke),S.setClearColor(H,W),Oe!==void 0&&(V.viewport=Oe),S.toneMapping=Ve}function fl(w,O,z){let V=O.isScene===!0?O.overrideMaterial:null;for(let U=0,le=w.length;U<le;U++){let ye=w[U],Te=ye.object,Se=ye.geometry,ke=ye.group,Ve=ye.material;Ve.allowOverride===!0&&V!==null&&(Ve=V),Te.layers.test(z.layers)&&Km(Te,O,z,Se,Ve,ke)}}function Km(w,O,z,V,U,le){w.onBeforeRender(S,O,z,V,U,le),w.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),U.onBeforeRender(S,O,z,V,w,le),U.transparent===!0&&U.side===mi&&U.forceSinglePass===!1?(U.side=mn,U.needsUpdate=!0,S.renderBufferDirect(z,O,V,U,w,le),U.side=jn,U.needsUpdate=!0,S.renderBufferDirect(z,O,V,U,w,le),U.side=mi):S.renderBufferDirect(z,O,V,U,w,le),w.onAfterRender(S,O,z,V,U,le)}function pl(w,O,z){O.isScene!==!0&&(O=Ce);let V=re.get(w),U=p.state.lights,le=p.state.shadowsArray,ye=U.state.version,Te=q.getParameters(w,U.state,le,O,z),Se=q.getProgramCacheKey(Te),ke=V.programs;V.environment=w.isMeshStandardMaterial?O.environment:null,V.fog=O.fog,V.envMap=(w.isMeshStandardMaterial?Ge:qe).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,ke===void 0&&(w.addEventListener("dispose",ee),ke=new Map,V.programs=ke);let Ve=ke.get(Se);if(Ve!==void 0){if(V.currentProgram===Ve&&V.lightsStateVersion===ye)return Qm(w,Te),Ve}else Te.uniforms=q.getUniforms(w),w.onBeforeCompile(Te,S),Ve=q.acquireProgram(Te,Se),ke.set(Se,Ve),V.uniforms=Te.uniforms;let Oe=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Oe.clippingPlanes=ue.uniform),Qm(w,Te),V.needsLights=lx(w),V.lightsStateVersion=ye,V.needsLights&&(Oe.ambientLightColor.value=U.state.ambient,Oe.lightProbe.value=U.state.probe,Oe.directionalLights.value=U.state.directional,Oe.directionalLightShadows.value=U.state.directionalShadow,Oe.spotLights.value=U.state.spot,Oe.spotLightShadows.value=U.state.spotShadow,Oe.rectAreaLights.value=U.state.rectArea,Oe.ltc_1.value=U.state.rectAreaLTC1,Oe.ltc_2.value=U.state.rectAreaLTC2,Oe.pointLights.value=U.state.point,Oe.pointLightShadows.value=U.state.pointShadow,Oe.hemisphereLights.value=U.state.hemi,Oe.directionalShadowMap.value=U.state.directionalShadowMap,Oe.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Oe.spotShadowMap.value=U.state.spotShadowMap,Oe.spotLightMatrix.value=U.state.spotLightMatrix,Oe.spotLightMap.value=U.state.spotLightMap,Oe.pointShadowMap.value=U.state.pointShadowMap,Oe.pointShadowMatrix.value=U.state.pointShadowMatrix),V.currentProgram=Ve,V.uniformsList=null,Ve}function jm(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=jr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Qm(w,O){let z=re.get(w);z.outputColorSpace=O.outputColorSpace,z.batching=O.batching,z.batchingColor=O.batchingColor,z.instancing=O.instancing,z.instancingColor=O.instancingColor,z.instancingMorph=O.instancingMorph,z.skinning=O.skinning,z.morphTargets=O.morphTargets,z.morphNormals=O.morphNormals,z.morphColors=O.morphColors,z.morphTargetsCount=O.morphTargetsCount,z.numClippingPlanes=O.numClippingPlanes,z.numIntersection=O.numClipIntersection,z.vertexAlphas=O.vertexAlphas,z.vertexTangents=O.vertexTangents,z.toneMapping=O.toneMapping}function ox(w,O,z,V,U){O.isScene!==!0&&(O=Ce),pe.resetTextureUnits();let le=O.fog,ye=V.isMeshStandardMaterial?O.environment:null,Te=C===null?S.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Is,Se=(V.isMeshStandardMaterial?Ge:qe).get(V.envMap||ye),ke=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ve=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Oe=!!z.morphAttributes.position,ot=!!z.morphAttributes.normal,_t=!!z.morphAttributes.color,Ft=Bi;V.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ft=S.toneMapping);let Ct=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,vt=Ct!==void 0?Ct.length:0,Ue=re.get(V),Nt=p.state.lights;if(at===!0&&($===!0||w!==y)){let dn=w===y&&V.id===M;ue.setState(V,w,dn)}let ct=!1;V.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==Nt.state.version||Ue.outputColorSpace!==Te||U.isBatchedMesh&&Ue.batching===!1||!U.isBatchedMesh&&Ue.batching===!0||U.isBatchedMesh&&Ue.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Ue.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Ue.instancing===!1||!U.isInstancedMesh&&Ue.instancing===!0||U.isSkinnedMesh&&Ue.skinning===!1||!U.isSkinnedMesh&&Ue.skinning===!0||U.isInstancedMesh&&Ue.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Ue.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Ue.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Ue.instancingMorph===!1&&U.morphTexture!==null||Ue.envMap!==Se||V.fog===!0&&Ue.fog!==le||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ue.numPlanes||Ue.numIntersection!==ue.numIntersection)||Ue.vertexAlphas!==ke||Ue.vertexTangents!==Ve||Ue.morphTargets!==Oe||Ue.morphNormals!==ot||Ue.morphColors!==_t||Ue.toneMapping!==Ft||Ue.morphTargetsCount!==vt)&&(ct=!0):(ct=!0,Ue.__version=V.version);let Tn=Ue.currentProgram;ct===!0&&(Tn=pl(V,O,U));let or=!1,An=!1,Co=!1,Lt=Tn.getUniforms(),On=Ue.uniforms;if(J.useProgram(Tn.program)&&(or=!0,An=!0,Co=!0),V.id!==M&&(M=V.id,An=!0),or||y!==w){J.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Lt.setValue(D,"projectionMatrix",w.projectionMatrix),Lt.setValue(D,"viewMatrix",w.matrixWorldInverse);let xn=Lt.map.cameraPosition;xn!==void 0&&xn.setValue(D,Me.setFromMatrixPosition(w.matrixWorld)),Z.logarithmicDepthBuffer&&Lt.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Lt.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,An=!0,Co=!0)}if(U.isSkinnedMesh){Lt.setOptional(D,U,"bindMatrix"),Lt.setOptional(D,U,"bindMatrixInverse");let dn=U.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Lt.setValue(D,"boneTexture",dn.boneTexture,pe))}U.isBatchedMesh&&(Lt.setOptional(D,U,"batchingTexture"),Lt.setValue(D,"batchingTexture",U._matricesTexture,pe),Lt.setOptional(D,U,"batchingIdTexture"),Lt.setValue(D,"batchingIdTexture",U._indirectTexture,pe),Lt.setOptional(D,U,"batchingColorTexture"),U._colorsTexture!==null&&Lt.setValue(D,"batchingColorTexture",U._colorsTexture,pe));let Un=z.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&oe.update(U,z,Tn),(An||Ue.receiveShadow!==U.receiveShadow)&&(Ue.receiveShadow=U.receiveShadow,Lt.setValue(D,"receiveShadow",U.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(On.envMap.value=Se,On.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&O.environment!==null&&(On.envMapIntensity.value=O.environmentIntensity),An&&(Lt.setValue(D,"toneMappingExposure",S.toneMappingExposure),Ue.needsLights&&ax(On,Co),le&&V.fog===!0&&ne.refreshFogUniforms(On,le),ne.refreshMaterialUniforms(On,V,G,te,p.state.transmissionRenderTarget[w.id]),jr.upload(D,jm(Ue),On,pe)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(jr.upload(D,jm(Ue),On,pe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Lt.setValue(D,"center",U.center),Lt.setValue(D,"modelViewMatrix",U.modelViewMatrix),Lt.setValue(D,"normalMatrix",U.normalMatrix),Lt.setValue(D,"modelMatrix",U.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let dn=V.uniformsGroups;for(let xn=0,Fu=dn.length;xn<Fu;xn++){let xs=dn[xn];Ze.update(xs,Tn),Ze.bind(xs,Tn)}}return Tn}function ax(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function lx(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,O,z){let V=re.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),re.get(w.texture).__webglTexture=O,re.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let z=re.get(w);z.__webglFramebuffer=O,z.__useDefaultFramebuffer=O===void 0};let cx=D.createFramebuffer();this.setRenderTarget=function(w,O=0,z=0){C=w,I=O,E=z;let V=!0,U=null,le=!1,ye=!1;if(w){let Se=re.get(w);if(Se.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(D.FRAMEBUFFER,null),V=!1;else if(Se.__webglFramebuffer===void 0)pe.setupRenderTarget(w);else if(Se.__hasExternalTextures)pe.rebindTextures(w,re.get(w.texture).__webglTexture,re.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Oe=w.depthTexture;if(Se.__boundDepthTexture!==Oe){if(Oe!==null&&re.has(Oe)&&(w.width!==Oe.image.width||w.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(w)}}let ke=w.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(ye=!0);let Ve=re.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ve[O])?U=Ve[O][z]:U=Ve[O],le=!0):w.samples>0&&pe.useMultisampledRTT(w)===!1?U=re.get(w).__webglMultisampledFramebuffer:Array.isArray(Ve)?U=Ve[z]:U=Ve,R.copy(w.viewport),L.copy(w.scissor),k=w.scissorTest}else R.copy(j).multiplyScalar(G).floor(),L.copy(be).multiplyScalar(G).floor(),k=Xe;if(z!==0&&(U=cx),J.bindFramebuffer(D.FRAMEBUFFER,U)&&V&&J.drawBuffers(w,U),J.viewport(R),J.scissor(L),J.setScissorTest(k),le){let Se=re.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,Se.__webglTexture,z)}else if(ye){let Se=O;for(let ke=0;ke<w.textures.length;ke++){let Ve=re.get(w.textures[ke]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ke,Ve.__webglTexture,z,Se)}}else if(w!==null&&z!==0){let Se=re.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Se.__webglTexture,z)}M=-1},this.readRenderTargetPixels=function(w,O,z,V,U,le,ye,Te=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ye!==void 0&&(Se=Se[ye]),Se){J.bindFramebuffer(D.FRAMEBUFFER,Se);try{let ke=w.textures[Te],Ve=ke.format,Oe=ke.type;if(!Z.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-V&&z>=0&&z<=w.height-U&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Te),D.readPixels(O,z,V,U,Ne.convert(Ve),Ne.convert(Oe),le))}finally{let ke=C!==null?re.get(C).__webglFramebuffer:null;J.bindFramebuffer(D.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(w,O,z,V,U,le,ye,Te=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ye!==void 0&&(Se=Se[ye]),Se)if(O>=0&&O<=w.width-V&&z>=0&&z<=w.height-U){J.bindFramebuffer(D.FRAMEBUFFER,Se);let ke=w.textures[Te],Ve=ke.format,Oe=ke.type;if(!Z.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ot),D.bufferData(D.PIXEL_PACK_BUFFER,le.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Te),D.readPixels(O,z,V,U,Ne.convert(Ve),Ne.convert(Oe),0);let _t=C!==null?re.get(C).__webglFramebuffer:null;J.bindFramebuffer(D.FRAMEBUFFER,_t);let Ft=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await M_(D,Ft,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ot),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,le),D.deleteBuffer(ot),D.deleteSync(Ft),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,z=0){let V=Math.pow(2,-z),U=Math.floor(w.image.width*V),le=Math.floor(w.image.height*V),ye=O!==null?O.x:0,Te=O!==null?O.y:0;pe.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,z,0,0,ye,Te,U,le),J.unbindTexture()};let hx=D.createFramebuffer(),ux=D.createFramebuffer();this.copyTextureToTexture=function(w,O,z=null,V=null,U=0,le=null){le===null&&(U!==0?(Ir("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=U,U=0):le=0);let ye,Te,Se,ke,Ve,Oe,ot,_t,Ft,Ct=w.isCompressedTexture?w.mipmaps[le]:w.image;if(z!==null)ye=z.max.x-z.min.x,Te=z.max.y-z.min.y,Se=z.isBox3?z.max.z-z.min.z:1,ke=z.min.x,Ve=z.min.y,Oe=z.isBox3?z.min.z:0;else{let Un=Math.pow(2,-U);ye=Math.floor(Ct.width*Un),Te=Math.floor(Ct.height*Un),w.isDataArrayTexture?Se=Ct.depth:w.isData3DTexture?Se=Math.floor(Ct.depth*Un):Se=1,ke=0,Ve=0,Oe=0}V!==null?(ot=V.x,_t=V.y,Ft=V.z):(ot=0,_t=0,Ft=0);let vt=Ne.convert(O.format),Ue=Ne.convert(O.type),Nt;O.isData3DTexture?(pe.setTexture3D(O,0),Nt=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(pe.setTexture2DArray(O,0),Nt=D.TEXTURE_2D_ARRAY):(pe.setTexture2D(O,0),Nt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);let ct=D.getParameter(D.UNPACK_ROW_LENGTH),Tn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),or=D.getParameter(D.UNPACK_SKIP_PIXELS),An=D.getParameter(D.UNPACK_SKIP_ROWS),Co=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ct.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ct.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ke),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ve),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Oe);let Lt=w.isDataArrayTexture||w.isData3DTexture,On=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let Un=re.get(w),dn=re.get(O),xn=re.get(Un.__renderTarget),Fu=re.get(dn.__renderTarget);J.bindFramebuffer(D.READ_FRAMEBUFFER,xn.__webglFramebuffer),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,Fu.__webglFramebuffer);for(let xs=0;xs<Se;xs++)Lt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,re.get(w).__webglTexture,U,Oe+xs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,re.get(O).__webglTexture,le,Ft+xs)),D.blitFramebuffer(ke,Ve,ye,Te,ot,_t,ye,Te,D.DEPTH_BUFFER_BIT,D.NEAREST);J.bindFramebuffer(D.READ_FRAMEBUFFER,null),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(U!==0||w.isRenderTargetTexture||re.has(w)){let Un=re.get(w),dn=re.get(O);J.bindFramebuffer(D.READ_FRAMEBUFFER,hx),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,ux);for(let xn=0;xn<Se;xn++)Lt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Un.__webglTexture,U,Oe+xn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Un.__webglTexture,U),On?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,dn.__webglTexture,le,Ft+xn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,dn.__webglTexture,le),U!==0?D.blitFramebuffer(ke,Ve,ye,Te,ot,_t,ye,Te,D.COLOR_BUFFER_BIT,D.NEAREST):On?D.copyTexSubImage3D(Nt,le,ot,_t,Ft+xn,ke,Ve,ye,Te):D.copyTexSubImage2D(Nt,le,ot,_t,ke,Ve,ye,Te);J.bindFramebuffer(D.READ_FRAMEBUFFER,null),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else On?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Nt,le,ot,_t,Ft,ye,Te,Se,vt,Ue,Ct.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Nt,le,ot,_t,Ft,ye,Te,Se,vt,Ct.data):D.texSubImage3D(Nt,le,ot,_t,Ft,ye,Te,Se,vt,Ue,Ct):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,le,ot,_t,ye,Te,vt,Ue,Ct.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,le,ot,_t,Ct.width,Ct.height,vt,Ct.data):D.texSubImage2D(D.TEXTURE_2D,le,ot,_t,ye,Te,vt,Ue,Ct);D.pixelStorei(D.UNPACK_ROW_LENGTH,ct),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Tn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,or),D.pixelStorei(D.UNPACK_SKIP_ROWS,An),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Co),le===0&&O.generateMipmaps&&D.generateMipmap(Nt),J.unbindTexture()},this.initRenderTarget=function(w){re.get(w).__webglFramebuffer===void 0&&pe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?pe.setTextureCube(w,0):w.isData3DTexture?pe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?pe.setTexture2DArray(w,0):pe.setTexture2D(w,0),J.unbindTexture()},this.resetState=function(){I=0,E=0,C=null,J.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var Bf={};eg(Bf,{CLOTHC:()=>yi,Chef:()=>xi,EXTRA:()=>Ff,FACE:()=>Uf,GLOW:()=>Hs,HAIR:()=>Ch,HAIRC:()=>Ra,HAT:()=>Of,Mk:()=>Qe,OUTFIT:()=>Lf,SKIN:()=>Ca,TOP:()=>Nf,VM:()=>eo,defLook:()=>io,fishMk:()=>Hn,iconModel:()=>Vi,itemMesh:()=>Aa,kit:()=>no,loadKit:()=>Df,moldFood:()=>Ah,randLook:()=>kf,shared:()=>vi,stationMesh:()=>to});function l0(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new zt,l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=a0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let m=a0(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function a0(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Pt(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let _=h.getComponent(d,m);a.setComponent(d+u,m,_)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var wa=new P;function Vn(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;wa.copy(e),wa[i]=0,wa.normalize();let l=.5*o/(o+a),h=1-wa.angleTo(n)/c;return Math.sign(wa[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Eh=class n extends ss{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new P,l=new P,h=new P(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,_=new P,g=.5/o;for(let p=0,b=0;p<u.length;p+=3,b+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:_.set(1,0,0),f[b+0]=Vn(_,l,"z","y",r,i),f[b+1]=1-Vn(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),f[b+0]=1-Vn(_,l,"z","y",r,i),f[b+1]=1-Vn(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),f[b+0]=1-Vn(_,l,"x","z",r,e),f[b+1]=Vn(_,l,"z","x",r,i);break;case 3:_.set(0,-1,0),f[b+0]=1-Vn(_,l,"x","z",r,e),f[b+1]=1-Vn(_,l,"z","x",r,i);break;case 4:_.set(0,0,1),f[b+0]=1-Vn(_,l,"x","y",r,e),f[b+1]=1-Vn(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),f[b+0]=Vn(_,l,"x","y",r,e),f[b+1]=1-Vn(_,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var c0={pot_large:{t:"r",v:451,p:0,n:5412,u:6768,i:10376,c:1164},pot_A:{t:"r",v:346,p:12704,n:16856,u:17896,i:20664,c:972},chair_stool:{t:"r",v:262,p:22608,n:25752,u:26540,i:28636,c:816},crate:{t:"r",v:256,p:30268,n:33340,u:34108,i:36156,c:396},crate_lid:{t:"r",v:360,p:36948,n:41268,u:42348,i:45228,c:492},jar_A_medium:{t:"r",v:190,p:46212,n:48492,u:49064,i:50584,c:564},jar_B_medium:{t:"r",v:190,p:51712,n:53992,u:54564,i:56084,c:564},jar_C_medium:{t:"r",v:190,p:57212,n:59492,u:60064,i:61584,c:564},papertowel:{t:"r",v:224,p:62712,n:65400,u:66072,i:67864,c:684},menu:{t:"r",v:150,p:69232,n:71032,u:71484,i:72684,c:324},bowl:{t:"r",v:210,p:73332,n:75852,u:76484,i:78164,c:768},bowl_small:{t:"r",v:226,p:79700,n:82412,u:83092,i:84900,c:768},ketchup:{t:"r",v:170,p:86436,n:88476,u:88988,i:90348,c:504},mustard:{t:"r",v:170,p:91356,n:93396,u:93908,i:95268,c:504},cuttingboard:{t:"r",v:62,p:96276,n:97020,u:97208,i:97704,c:114},crate_onions:{t:"r",v:1586,p:97932,n:116964,u:121724,i:134412,c:4956},crate_potatoes:{t:"r",v:736,p:144324,n:153156,u:155364,i:161252,c:3204},lid_large:{t:"r",v:183,p:167660,n:169856,u:170408,i:171872,c:600},building_A_withoutBase:{t:"c",v:819,p:173072,n:182900,u:185360,i:191912,c:1305},building_B_withoutBase:{t:"c",v:1104,p:194524,n:207772,u:211084,i:219916,c:1758},building_C_withoutBase:{t:"c",v:1236,p:223432,n:238264,u:241972,i:251860,c:1998},building_D_withoutBase:{t:"c",v:1581,p:255856,n:274828,u:279572,i:292220,c:2544},building_E_withoutBase:{t:"c",v:1762,p:297308,n:318452,u:323740,i:337836,c:2850},building_F_withoutBase:{t:"c",v:2019,p:343536,n:367764,u:373824,i:389976,c:3291},streetlight:{t:"c",v:190,p:396560,n:398840,u:399412,i:400932,c:528},bench:{t:"c",v:80,p:401988,n:402948,u:403188,i:403828,c:132},trash_A:{t:"c",v:16,p:404092,n:404284,u:404332,i:404460,c:54},trash_B:{t:"c",v:16,p:404568,n:404760,u:404808,i:404936,c:54},dumpster:{t:"c",v:232,p:405044,n:407828,u:408524,i:410380,c:378},firehydrant:{t:"c",v:218,p:411136,n:413752,u:414408,i:416152,c:540},box_A:{t:"c",v:64,p:417232,n:418e3,u:418192,i:418704,c:96},box_B:{t:"c",v:38,p:418896,n:419352,u:419468,i:419772,c:60},car_hatchback:{t:"c",v:1504,p:419892,n:437940,u:442452,i:454484,c:3582},car_taxi:{t:"c",v:1653,p:461648,n:481484,u:486444,i:499668,c:3768},bush:{t:"c",v:82,p:507204,n:508188,u:508436,i:509092,c:216}};var eo=new fi({vertexColors:!0}),Hs=new Fi({vertexColors:!0}),If={},Ta=null,Af={};async function Df(n){let[e,t,i]=await Promise.all([fetch(n+"kit.bin").then(s=>s.arrayBuffer()),...["r","c"].map(s=>new pa().loadAsync(n+"tex_"+s+".png"))]);Ta=e;for(let[s,r]of[["r",t],["c",i]])r.flipY=!1,r.colorSpace=qt,r.magFilter=r.minFilter=Pn,r.generateMipmaps=!1,If[s]=new fi({map:r});If.c.color.set("#8b8fb8")}function no(n,e=.5){let t=c0[n];if(!Af[n]){let s=new zt;s.setAttribute("position",new Pt(new Float32Array(Ta,t.p,t.v*3),3)),s.setAttribute("normal",new Pt(new Int8Array(Ta,t.n,t.v*3),3,!0)),s.setAttribute("uv",new Pt(new Float32Array(Ta,t.u,t.v*2),2)),s.setIndex(new Pt(new Uint16Array(Ta,t.i,t.c),1)),Af[n]=s}let i=new Ut(Af[n],If[t.t]);return i.scale.setScalar(e),i.castShadow=i.receiveShadow=!0,i}var Qe=class{constructor(){this.g=[],this.m=new gt}add(e,t,i=0,s=0,r=0,o={}){let a=e.index?e.toNonIndexed():e.clone();for(let f of Object.keys(a.attributes))f!=="position"&&f!=="normal"&&a.deleteAttribute(f);let c=new bn(o.rx||0,o.ry||0,o.rz||0),l=o.s?Array.isArray(o.s)?o.s:[o.s,o.s,o.s]:[1,1,1];a.applyMatrix4(new gt().compose(new P(i,s,r),new Qn().setFromEuler(c),new P(...l)));let h=new $e(t),u=a.attributes.position.count,d=new Float32Array(u*3);for(let f=0;f<u;f++)d[f*3]=h.r,d[f*3+1]=h.g,d[f*3+2]=h.b;return a.setAttribute("color",new Pt(d,3)),this.g.push(a),this}box(e,t,i,s,r,o,a,c={}){let l=Math.min(c.r??.03,t/2.01,i/2.01,s/2.01);return this.add(new Eh(t,i,s,2,l),e,r,o,a,c)}cyl(e,t,i,s,r,o,a,c={}){return this.add(new rs(t,i,s,c.seg||18),e,r,o,a,c)}sph(e,t,i,s,r,o={}){return this.add(new di(t,o.seg||16,o.seg2||12),e,i,s,r,o)}cap(e,t,i,s,r,o,a={}){return this.add(new ia(t,i,5,12),e,s,r,o,a)}tor(e,t,i,s,r,o,a={}){return this.add(new Vr(t,i,8,a.seg||22,a.arc||Math.PI*2),e,s,r,o,a)}geo(){return l0(this.g)}mesh(e=eo){let t=new Ut(this.geo(),e);return t.castShadow=t.receiveShadow=e===eo,t}},Cf={};function vi(n,e){Cf[n]||(Cf[n]=e().geo());let t=new Ut(Cf[n],eo);return t.castShadow=!0,t.receiveShadow=!0,t}function sE(){let n=new Br;return n.moveTo(-.2,0),n.bezierCurveTo(-.2,.1,-.1,.135,0,.125),n.bezierCurveTo(.02,.17,.08,.165,.09,.115),n.bezierCurveTo(.13,.09,.15,.06,.165,.045),n.bezierCurveTo(.2,.11,.27,.13,.285,.1),n.bezierCurveTo(.27,.05,.25,.02,.25,0),n.bezierCurveTo(.25,-.02,.27,-.05,.285,-.1),n.bezierCurveTo(.27,-.13,.2,-.11,.165,-.045),n.bezierCurveTo(.12,-.1,.02,-.135,-.05,-.125),n.bezierCurveTo(-.14,-.115,-.2,-.08,-.2,0),n}function Hn(n,e=0,t=0,i=0,s={}){let r=s.raw,o=s.burnt,a=o?"#3a2a22":r?"#f3dfae":s.f==="custard"?"#efb04a":"#d98b3a",c=o?"#241a16":r?"#e2c78c":s.f==="custard"?"#cf8327":"#a8601f",l=s.k||1,h=s.ry||0,u=s.tilt||0,d=new Qe;d.add(new da(sE(),{depth:.045,bevelEnabled:!0,bevelThickness:.035,bevelSize:.03,bevelSegments:4,curveSegments:14}),a,0,0,-.022),d.sph(c,.021,-.125,.03,.062,{s:[1,1,.6]}),d.tor(c,.07,.009,-.1,0,.058,{arc:1.9,rz:-.95});for(let[m,_]of[[0,.02],[.045,.09],[-.045,.09],[0,.14]])d.tor(c,.036,.0085,_-.03,m,.058,{arc:2.2,rz:-1.1,seg:10});for(let m of[-.05,0,.05])d.box(c,.05,.009,.012,.225,m,.055,{rz:m*3,r:.004});d.box(c,.03,.008,.012,-.195,-.02,.045,{r:.003,rz:.3});let f=d.geo();return f.applyMatrix4(new gt().makeRotationFromEuler(new bn(-Math.PI/2+u,0,h,"YXZ"))),f.scale(l,l,l),f.translate(e,t,i),n.g.push(f),n}var rE=n=>n.slice(5);function Aa(n){let e=n.k+(n.c?"|"+[...n.c].sort().join():"")+(n.f||"");return vi("it_"+e,()=>{let t=new Qe;switch(n.k){case"batter":t.cyl("#d9dde2",.13,.15,.2,0,.1,0).cyl("#f2f4f6",.135,.135,.02,0,.205,0).cyl("#f3dfae",.115,.115,.012,0,.217,0).cyl("#d9dde2",.022,.035,.17,.18,.15,0,{rz:-.75}).tor("#8a4b2a",.085,.018,-.15,.12,0,{arc:4.2,rz:1.05});break;case"bean":t.cyl("#c9ced6",.15,.1,.1,0,.05,0).sph("#5a2430",.13,0,.09,0,{s:[1,.5,1]}).sph("#6e2f3c",.05,.05,.14,.02).sph("#6e2f3c",.045,-.04,.145,-.03).cap("#c98b4a",.016,.2,.1,.2,0,{rz:-.6});break;case"custard":t.cyl("#c9ced6",.15,.1,.1,0,.05,0).sph("#ffdc6b",.13,0,.09,0,{s:[1,.55,1]}).sph("#ffe693",.05,.02,.16,0).cap("#c98b4a",.016,.2,.1,.2,0,{rz:-.6});break;case"fish":Hn(t,0,.06,0,{f:n.f});break;case"bag":{t.box("#f4ead6",.3,.24,.16,0,.24/2,0,{r:.02}).box("#e8472f",.3+.004,.05,.164,0,.1,0,{r:.008}).box("#cdb890",.3-.03,.01,.13,0,.24,0,{r:.003}),n.c.forEach((r,o)=>{let a=(o-(n.c.length-1)/2)*.075;r==="oden"?t.cap("#d9a35e",.009,.3,a,.24+.1,.02,{rz:-a}).box("#f0d9a4",.055,.05,.035,a,.24+.05,.02,{r:.016}).box("#f0d9a4",.06,.05,.035,a,.24+.11,.02,{r:.016}):Hn(t,a,.24+.04,o%2*.03-.02,{f:rE(r),k:.72,tilt:1.45,ry:-1.57-a})});break}default:t.box("#888",.2,.2,.2,0,.1,0)}return t})}var oE="#c3c9d2",aE="#9aa3b0",h0="#b9733c",lE="#8f5328",Pf="#ef5a2c",cE="#c73f1b";function Th(n,e=oE,t=Pf){n.box(t,.96,.4,.96,0,.22,0,{r:.04}),n.box(cE,.97,.04,.97,0,.05,0,{r:.015}),n.box(e,1,.07,1,0,.455,0,{r:.022})}var Nf=.49;function to(n){let e=new Tt,t=vi("st_"+n,()=>{let i=new Qe;if(n==="counter"){i.box(lE,.94,.4,.94,0,.22,0,{r:.03});for(let s=0;s<4;s++)i.box(s%2?h0:"#c47f45",.245,.07,1,-.375+s*.25,.455,0,{r:.018});for(let s of[-.3,0,.3])i.box("#7c4521",.02,.32,.95,s,.23,0,{r:.005})}else if(n==="serve"){i.box(Pf,.98,.42,.96,0,.22,0,{r:.03});for(let s=0;s<4;s++)i.box(s%2?"#fff3df":Pf,.246,.3,.02,-.375+s*.25,.24,.485,{r:.004});i.box("#e2a45f",1.02,.08,1.04,0,.46,0,{r:.025}).box("#fff3df",.5,.012,.34,0,.505,.18,{r:.004}).box("#f0b429",.44,.014,.28,0,.506,.18,{r:.004}).box("#fff3df",.38,.016,.22,0,.507,.18,{r:.004})}else if(n==="batter")Th(i),i.cyl("#e8ebef",.36,.33,.26,0,.6,0).cyl("#aeb5c0",.37,.37,.03,0,.73,0).cyl("#f3dfae",.33,.33,.02,0,.745,0).cap("#aeb5c0",.018,.34,.16,.86,-.05,{rz:-.5}).cyl("#fbeec9",.09,.09,.012,-.08,.758,.08);else if(n==="bean"||n==="custard"){let s=n==="bean"?["#5a2430","#6e2f3c","#7d3a48"]:["#f7c948","#ffdc6b","#ffe693"];Th(i),i.cyl("#e8ebef",.38,.3,.2,0,.57,0).cyl("#aeb5c0",.39,.39,.025,0,.67,0).sph(s[0],.35,0,.66,0,{s:[1,.42,1]});for(let r=0;r<11;r++)i.sph(s[1+r%2],.06+r%3*.012,Math.cos(r*2.4)*.055*r**.6,.8-.012*r,Math.sin(r*2.4)*.055*r**.6,{seg:9,seg2:7});i.cap("#c98b4a",.022,.34,.2,.86,.04,{rz:-.6})}else if(n==="bag"){Th(i,h0),i.box("#8f5328",.7,.06,.5,0,.52,0,{r:.02});for(let s=0;s<6;s++)i.box(s%2?"#f4ead6":"#e9dcc0",.4,.035,.3,s%2*.02-.01,.565+s*.034,s%3*.012,{r:.008,ry:(s%3-1)*.05});i.box("#e8472f",.402,.036,.08,0,.737,.02,{r:.008})}else if(n==="mold")i.box("#454a55",.96,.36,.96,0,.2,0,{r:.04}).box(aE,1,.05,1,0,.4,0,{r:.02}).box("#3d8ad6",.12,.12,.03,.28,.22,.48,{r:.02}).cyl("#e8472f",.045,.045,.05,-.05,.22,.49,{rx:1.57}).cyl("#e8472f",.045,.045,.05,-.25,.22,.49,{rx:1.57}).box("#2b2f38",.94,.08,.78,0,.47,.02,{r:.03});else if(n==="oden"){Th(i),i.box("#8d96a3",.84,.24,.74,0,.6,0,{r:.04}).box("#c3c9d2",.88,.04,.78,0,.72,0,{r:.015}).box("#c98a3d",.76,.02,.66,0,.735,0,{r:.01}).box("#c3c9d2",.03,.05,.66,0,.735,0,{r:.01});for(let[s,r]of[[-.2,.1],[.22,-.12],[.15,.2]])i.cyl("#f5efd9",.085,.085,.05,s,.75,r).cyl("#e7ddb8",.05,.05,.052,s,.751,r)}else n==="bin"&&i.cyl("#4e9a63",.36,.3,.52,0,.28,0,{seg:20}).cyl("#3d7f50",.39,.39,.07,0,.56,0,{seg:20}).cyl("#23392b",.3,.3,.02,0,.595,0).box("#fff3df",.26,.2,.02,0,.32,.335,{rx:-.11,r:.01}).tor("#4e9a63",.05,.014,0,.32,.348);return i});if(e.add(t),n==="mold"){e.userData.cav=vi("moldcav",()=>{let r=new Qe;r.box("#1d2027",.9,.03,.74,0,.51,.02,{r:.012});for(let o of[-.16,.2])r.box("#363b46",.72,.012,.31,0,.526,o,{r:.05});return r}),e.add(e.userData.cav);let i=new Tt;i.position.set(0,.53,-.36),i.add(vi("moldlid",()=>{let r=new Qe;return r.box("#2b2f38",.92,.07,.74,0,.04,.37,{r:.03}).box("#3b404c",.8,.02,.6,0,.08,.37,{r:.02}),Hn(r,0,.09,.2,{burnt:1,k:1.15}),Hn(r,0,.09,.54,{burnt:1,k:1.15}),r.cap("#8a4b2a",.03,.14,0,.05,.8,{rx:1.57}),r})),i.rotation.x=-1.75,e.add(i),e.userData.lid=i;let s=new Qe;for(let r=0;r<7;r++)s.cyl(r%2?"#6fc6ff":"#ffb14a",0,.035,.1,-.3+r*.1,.38,.44,{seg:7});e.userData.fire=s.mesh(Hs),e.userData.fire.visible=!1,e.add(e.userData.fire),e.userData.food=new Tt,e.add(e.userData.food)}if(n==="oden"){e.userData.sk=[];for(let i=0;i<4;i++){let s=vi("skewer",()=>{let r=new Qe;r.cap("#d9a35e",.011,.42,0,.1,0);for(let o=0;o<3;o++)r.box("#f0d9a4",.09,.055,.05,o%2*.014-.007,.02+o*.06,0,{r:.022});return r});s.position.set(-.28+i*.18,.75,-.02+i%2*.1),s.rotation.set(-.35,0,.12*(i-1.5)),e.add(s),e.userData.sk.push(s)}}return e}function Ah(n,e){return n==="empty"?null:vi("mf_"+n+e,()=>{let t=new Qe;for(let i of[-.16,.2])n==="flip2"?Hn(t,0,.55,i,{f:e,k:1.12}):n==="batter"||n==="fill"||n==="a"?(Hn(t,0,.53,i,{raw:1,k:n==="a"?1.12:.98}),n==="fill"&&t.sph(e==="bean"?"#5a2430":"#ffd257",.07,-.01,.57,i,{s:[1.4,.5,.8]})):Hn(t,0,.55,i,{f:e,k:1.12,burnt:n==="burnt"});return t})}var Ca=["#ffdfc4","#f7c9a0","#e8ac7c","#c4865a","#8d5a3a"],Ra=["#2b2023","#5b3524","#8e5a33","#c98d4b","#e7c06a","#c2485a","#e88aa8","#7a6ad8","#4f8fc9","#e9e6e0"],yi=["#e8472f","#f0912d","#f5c93b","#6fb552","#2f9c8c","#3b82d0","#6a5bd0","#d95c96","#f4f1ea","#3a3d4d"],Ch=[["short","\uC9E7\uC740 \uBA38\uB9AC",0],["dandy","\uB304\uB514\uCEF7",0],["bob","\uB2E8\uBC1C",0],["long","\uAE34 \uC0DD\uBA38\uB9AC",0],["pony","\uD3EC\uB2C8\uD14C\uC77C",0],["bun","\uB2F9\uACE0 \uBA38\uB9AC",600],["twin","\uC591\uAC08\uB798",600],["perm","\uBF40\uAE00 \uD30C\uB9C8",900]],Lf=[["sweat","\uB9E8\uD22C\uB9E8",0],["padding","\uD328\uB529",0],["overall","\uBA5C\uBE75\uBC14\uC9C0",500],["dobok","\uB3C4\uBCF5",800],["stripe","\uC904\uBB34\uB2AC \uD2F0",500],["hanbok","\uC0DD\uD65C\uD55C\uBCF5",1500]],Of=[["none","\uC5C6\uC74C",0],["band","\uBA38\uB9BF\uC218\uAC74",0],["beanie","\uBC29\uC6B8 \uD138\uBAA8\uC790",400],["cap","\uCEA1 \uBAA8\uC790",400],["muffs","\uADC0\uB9C8\uAC1C",600],["chef","\uC694\uB9AC\uC0AC \uBAA8\uC790",900],["rabbit","\uD1A0\uB07C \uBA38\uB9AC\uB760",1200],["fish","\uBD95\uC5B4\uBE75 \uBAA8\uC790",2500]],Uf=[["smile","\uC0DD\uAE0B",0],["round","\uB3D9\uAE00",0],["wink","\uC719\uD06C",300],["sleepy","\uB098\uB978",300],["proud","\uB2F9\uB2F9",500]],Ff=[["none","\uC5C6\uC74C",0],["glass","\uB3D9\uADF8\uB780 \uC548\uACBD",400],["sun","\uC120\uAE00\uB77C\uC2A4",800],["scarf","\uBAA9\uB3C4\uB9AC",600],["mask","\uB9C8\uC2A4\uD06C",300]],io=n=>n?{skin:0,hair:"bob",hc:1,out:"sweat",oc:7,ap:8,hat:"none",tc:0,face:"smile",ex:"none"}:{skin:1,hair:"dandy",hc:0,out:"sweat",oc:5,ap:0,hat:"band",tc:0,face:"smile",ex:"none"},Rf={};function u0(n,e,t){let i=n+e+t;if(Rf[i])return Rf[i];let s=document.createElement("canvas");s.width=s.height=256;let r=s.getContext("2d");r.lineCap="round",r.lineJoin="round";let o=82,a=174,c=126,l="#33211d",h=(_,g)=>{if(r.fillStyle=r.strokeStyle=l,r.lineWidth=9,e==="happy"||g==="arc"){r.beginPath(),r.arc(_,c+8,17,Math.PI*1.12,Math.PI*1.88),r.stroke();return}let p=n==="round"?25:n==="sleepy"?13:21;r.beginPath(),r.ellipse(_,c,n==="round"?18:15,p,0,0,7),r.fill(),r.fillStyle="#fff",r.beginPath(),r.arc(_+5,c-p*.42,n==="sleepy"?4:6.5,0,7),r.fill(),r.globalAlpha=.8,r.beginPath(),r.arc(_-5,c+p*.4,3,0,7),r.fill(),r.globalAlpha=1,n==="sleepy"&&(r.strokeStyle=l,r.lineWidth=8,r.beginPath(),r.moveTo(_-20,c-9),r.lineTo(_+20,c-9),r.stroke())};h(o),h(a,n==="wink"?"arc":0),r.strokeStyle="rgba(70,40,30,.75)",r.lineWidth=7;let u=e==="angry"?[10,-6]:e==="sad"?[-8,5]:n==="proud"?[7,-3]:[0,0],d=c-40;r.beginPath(),r.moveTo(o-16,d-u[0]*.4+(u[1]<0?-4:4)),r.quadraticCurveTo(o,d-8,o+16,d+u[0]),r.moveTo(a+16,d-u[0]*.4+(u[1]<0?-4:4)),r.quadraticCurveTo(a,d-8,a-16,d+u[0]),r.stroke(),r.fillStyle="rgba(255,110,100,.42)";for(let _ of[o-22,a+22])r.beginPath(),r.ellipse(_,c+34,19,12,0,0,7),r.fill();r.strokeStyle="#8a3a33",r.lineWidth=7,r.beginPath();let f=c+42;e==="angry"?(r.moveTo(114,f+10),r.quadraticCurveTo(128,f-4,142,f+10),r.stroke()):e==="sad"?(r.moveTo(116,f+8),r.quadraticCurveTo(128,f,140,f+8),r.stroke()):e==="happy"?(r.fillStyle="#8a3a33",r.moveTo(106,f-4),r.quadraticCurveTo(128,f+36,150,f-4),r.closePath(),r.fill(),r.fillStyle="#ff8f86",r.beginPath(),r.ellipse(128,f+12,10,5,0,0,7),r.fill()):n==="proud"?(r.moveTo(114,f),r.quadraticCurveTo(134,f+12,146,f-6),r.stroke()):(r.moveTo(114,f),r.quadraticCurveTo(128,f+14,142,f),r.stroke());let m=new Ds(s);return m.colorSpace=qt,m.anisotropy=4,Rf[i]=new fi({map:m,transparent:!0,depthWrite:!1})}var Ea=.3,d0=[1.08,1,1],xi=class{constructor(e){this.root=new Tt,this.mood="",this.t=Math.random()*9,this.phase=0,this.set(e)}set(e){this.look=e;let t=JSON.stringify(e);if(t===this.key)return;this.key=t,this.root.clear();let i=Ca[e.skin]||Ca[0],s=Ra[e.hc]||Ra[0],r=yi[e.oc]||yi[0],o=e.ap<0?null:yi[e.ap],a=yi[e.tc]||yi[0],c=y=>"#"+new $e(y).multiplyScalar(.72).getHexString(),l=this.body=new Tt,h=new Qe,u="#fbf8f2",d=r,f="#4a5070";if(e.out==="padding")h.sph(r,.235,0,.27,0,{s:[1,.62,.9]}).sph(r,.235,0,.37,0,{s:[.98,.55,.88]}).sph(r,.21,0,.46,0,{s:[1,.5,.9]}).tor(c(r),.13,.04,0,.52,0,{rx:1.57});else if(e.out==="dobok")d=u,f=u,h.cap(u,.19,.14,0,.36,0,{s:[1.04,1,.9]}).cyl(u,.2,.24,.12,0,.23,0).box("#26262c",.05,.26,.02,-.05,.42,.165,{rz:-.5,rx:-.12,r:.008}).box("#26262c",.05,.26,.02,.05,.42,.165,{rz:.5,rx:-.12,r:.008}).tor(r,.198,.026,0,.3,0,{rx:1.57,s:[1.04,.93,1]}).box(r,.045,.13,.025,.035,.235,.215,{rz:.25,r:.01}).box(r,.045,.12,.025,-.035,.235,.215,{rz:-.25,r:.01});else if(e.out==="hanbok")f=c(r),h.cap(r,.19,.12,0,.37,0,{s:[1.05,1,.9]}).cyl(r,.2,.25,.1,0,.25,0).box(u,.045,.24,.02,-.045,.44,.163,{rz:-.55,rx:-.12,r:.008}).box(u,.045,.24,.02,.045,.44,.165,{rz:.55,rx:-.12,r:.008}).box("#e8472f",.03,.17,.02,.05,.3,.195,{rz:.2,r:.008}).box("#e8472f",.03,.13,.02,0,.31,.197,{rz:-.3,r:.008});else if(e.out==="overall")f=r,d=u,h.cap(u,.19,.14,0,.37,0,{s:[1.03,1,.9]}).cyl(r,.203,.215,.16,0,.26,0,{s:[1.03,1,.92]}).box(r,.2,.14,.03,0,.38,.168,{r:.02}).box(r,.035,.2,.02,-.1,.47,.13,{rx:-.5,r:.008}).box(r,.035,.2,.02,.1,.47,.13,{rx:-.5,r:.008}).sph("#f5c93b",.018,-.08,.43,.188).sph("#f5c93b",.018,.08,.43,.188);else if(h.cap(e.out==="stripe"?u:r,.19,.14,0,.36,0,{s:[1.04,1,.9]}),e.out==="stripe"){d=u;for(let y of[.27,.35,.43])h.cyl(r,.1925,.1925,.035,0,y,0,{s:[1.045,1,.905],seg:24})}else h.tor(c(r),.176,.022,0,.23,0,{rx:1.57,s:[1.06,.95,1]});if(o){let y=e.out==="padding"?.04:0,R=["dobok","hanbok","overall"].includes(e.out)?.03:0,L=(k,H,W,X,te,G)=>h.add(new rs(H,W,X,18,1,!0,-G,G*2),k,0,te,0,{s:[1.06,1,.96]});L(o,.2+y,.212+y+R,.19,.295,.85),L(o,.176+y,.2+y,.13,.45,.5),L(c(o),.209+y+R*.6,.214+y+R,.07,.285,.3),h.tor(c(o),.201+y,.01,0,.388,0,{rx:1.57,s:[1.06,.97,1]})}let m=h.mesh();l.add(m),this.legs=[-1,1].map(y=>{let R=new Tt;return R.position.set(y*.085,.2,0),R.add(new Qe().cap(f,.07,.06,0,-.07,0).sph(e.out==="dobok"?i:"#5b3a2c",.078,0,-.155,.025,{s:[.95,.6,1.3]}).mesh()),this.root.add(R),R}),this.arms=[-1,1].map(y=>{let R=new Tt;R.position.set(y*.185,.46,0);let L=new Qe,k=e.out==="padding"?.074:.056;return L.cap(d,k,.1,0,-.08,0),e.out==="padding"&&L.sph(d,.08,0,-.05,0,{s:[1,.7,1]}).sph(d,.078,0,-.13,0,{s:[1,.7,1]}),e.out==="stripe"&&L.cyl(r,.058,.058,.03,0,-.06,0).cyl(r,.058,.058,.03,0,-.12,0),L.sph(i,.056,0,-.2,0),R.add(L.mesh()),R.userData.s=y,l.add(R),R});let _=this.head=new Tt;_.position.y=.76;let g=new Qe;g.sph(i,Ea,0,0,0,{s:d0,seg:28,seg2:22}).sph(i,.055,-Ea*1.06,-.03,0,{s:[.6,1,.9]}).sph(i,.055,Ea*1.06,-.03,0,{s:[.6,1,.9]});let p=e.hat,b=["beanie","cap","chef"].includes(p),x=Ea+.018,S=y=>Math.min(y,.2-I),A=(y,R)=>new di(x*R,28,16,0,Math.PI*2,0,Math.PI*y);g.add(A(.56,1.03),s,0,0,-.012,{rx:-.52,s:[1.08,1,1.03]});let I=p==="beanie"?.075:p==="cap"?.05:p==="band"?.03:0,E=(y,R,L)=>p==="cap"?0:y.forEach((k,H)=>{R=S(R);let W=Math.sqrt(Math.max(0,.105-k*k*.9-R*R*.2));g.sph(s,.085,k,R,W*.92-.012,{s:[L[0],L[1],.5],rz:-k*1.6,rx:-.35,seg:12})}),C=(y,R,L=.9)=>g.sph(s,.29,0,y,-.075,{s:[1.09,R,L],seg:22});switch(e.hair){case"short":E([-.17,-.06,.06,.17],.19,[1.05,.85]),C(-.03,.86),b||g.sph(s,.05,.02,.33,-.02,{s:[.7,1.2,.7],rz:-.4});break;case"dandy":E([-.2,-.11,0,.1],.17,[1.15,1]),g.sph(s,.08,.19,.19,.17,{s:[1,.8,.6],rz:-.8}),C(-.03,.84);break;case"bob":E([-.17,-.057,.057,.17],.165,[1.1,1.15]),C(-.1,1,.98);for(let y of[-1,1])g.sph(s,.12,y*.27,-.1,.04,{s:[.62,1.5,1.15]});break;case"long":E([-.17,-.06,.06,.17],.175,[1.1,1.05]),C(-.08,.95),g.box(s,.5,.5,.16,0,-.22,-.21,{r:.075,rx:.06});for(let y of[-1,1])g.cap(s,.06,.24,y*.275,-.14,.05);break;case"pony":E([-.17,-.06,.06,.17],.185,[1.05,.95]),C(-.03,.88),g.sph("#e8472f",.055,0,.13,-.33).sph(s,.13,0,.02,-.43,{s:[.85,1.5,.85],rx:.35}).sph(s,.08,0,-.16,-.45,{s:[.8,1.4,.8]});break;case"bun":E([-.17,-.06,.06,.17],.185,[1.05,.95]),C(-.03,.88),b?g.sph(s,.1,0,-.05,-.36):g.sph(s,.135,0,.37,-.06).tor("#e8472f",.085,.025,0,.28,-.05,{rx:1.4});break;case"twin":E([-.17,-.06,.06,.17],.175,[1.05,1.05]),C(-.03,.88);for(let y of[-1,1])g.sph("#f5c93b",.045,y*.31,.03,-.06).sph(s,.1,y*.39,-.06,-.06,{s:[.85,1.4,.85],rz:y*.3}).sph(s,.065,y*.43,-.2,-.05,{s:[.8,1.4,.8]});break;case"perm":for(let y=0;y<30;y++){let R=y*2.4,L=.12+y/30*1.6,k=Math.cos(L)*.29,H=Math.sin(L)*.29,W=Math.sin(R)*H;W>.12&&k<.17||b&&k>.12||g.sph(s,.1,Math.cos(R)*H*1.05,k+.03,W-.02,{seg:10,seg2:8})}break}if(p==="band"&&g.add(new di(x*1.075,26,14,0,Math.PI*2,0,Math.PI*.4),a,0,.012,-.01,{rx:-.3,s:[1.08,1,1.03]}).sph(a,.05,-.05,.02,-.37,{s:[1.2,.7,.6],rz:.5}).sph(a,.05,.06,-0,-.37,{s:[1.2,.7,.6],rz:-.7}),p==="beanie"&&g.add(new di(x*1.12,26,14,0,Math.PI*2,0,Math.PI*.46),a,0,.03,-.01,{rx:-.22,s:[1.08,1.06,1.03]}).tor("#fff3df",.325,.05,0,.095,-.035,{rx:1.36,s:[1.07,1.02,1.15]}).sph("#fff3df",.085,0,.41,-.09),p==="cap"&&g.add(new di(x*1.1,26,14,0,Math.PI*2,0,Math.PI*.45),a,0,.03,-.01,{rx:-.2,s:[1.08,1,1.03]}).cyl(c(a),.2,.2,.03,0,.135,.29,{s:[1.05,1,.95],rx:.18,seg:24}).sph(c(a),.028,0,.385,-.08),p==="chef"&&g.cyl("#fbf8f2",.275,.26,.15,0,.27,-.05,{rx:-.15,seg:26}).sph("#fbf8f2",.17,-.13,.43,-.06).sph("#fbf8f2",.17,.13,.43,-.06).sph("#fbf8f2",.18,0,.47,.02).sph("#fbf8f2",.17,0,.44,-.18).tor(a,.273,.022,0,.225,-.043,{rx:1.42}),p==="muffs"&&g.tor("#3a3d4d",.345,.02,0,.02,0,{arc:Math.PI}).sph(a,.1,-.345,-.03,0,{s:[.65,1,1]}).sph(a,.1,.345,-.03,0,{s:[.65,1,1]}),p==="rabbit"){g.tor(a,.335,.018,0,.03,-.02,{arc:Math.PI});for(let y of[-1,1])g.cap("#fbf8f2",.055,.2,y*.13,.49,-.03,{rz:-y*.18}).cap("#ffb3c0",.03,.17,y*.13,.49,.006,{rz:-y*.18})}p==="fish"&&Hn(g,.02,.4,-.02,{f:"bean",k:1.35,tilt:.12,ry:0}),_.add(g.mesh());let M=new di(Ea*1.012,24,18,Math.PI/2-.82,1.64,Math.PI/2-.72,1.5);if(this.fm=new Ut(M,u0(e.face,"",e.skin)),this.fm.scale.set(...d0),_.add(this.fm),e.ex==="glass"||e.ex==="sun"){let y=new Qe;for(let R of[-1,1])y.tor("#3a2a2a",.068,.011,R*.108,.012,.292,{ry:R*.33,seg:26}),e.ex==="sun"&&y.cyl("#23232b",.067,.067,.012,R*.108,.012,.288,{rx:1.57,rz:-R*.33});y.cap("#3a2a2a",.009,.04,0,.02,.31,{rz:1.57}),_.add(y.mesh())}e.ex==="mask"&&_.add(new Qe().sph("#fbf8f2",.16,0,-.13,.19,{s:[1.1,.72,.75]}).mesh()),e.ex==="scarf"&&l.add(new Qe().tor(a,.155,.058,0,.52,.01,{rx:1.5}).box(a,.09,.2,.05,.1,.42,.19,{r:.025,rz:.12}).mesh()),l.add(_),this.hold=new Tt,this.hold.position.set(0,.29,.35),l.add(this.hold),this.root.add(l),this.mood="x",this.setMood("")}setMood(e){e!==this.mood&&(this.mood=e,this.fm.material=u0(this.look.face,e,this.look.skin))}anim(e,t,i,s){this.t+=e,this.phase+=e*t*13;let r=Math.sin(this.phase),o=Math.cos(this.phase),a=1-Math.pow(5e-4,e);this.mvS=(this.mvS||0)+(t-(this.mvS||0))*a;let c=this.mvS;this.legs[0].rotation.x=r*.85*c,this.legs[1].rotation.x=-r*.85*c,this.body.position.y=Math.abs(o)*.045*c+Math.sin(this.t*2.2)*.006,this.body.rotation.set(.1*c+(s===1||s===3?.12:0),0,r*.05*c),this.head.rotation.set(-.06*c+Math.sin(this.t*2.2+.6)*.015,Math.sin(this.t*.7)*.06*(1-c),-r*.03*c),this.arms.forEach((l,h)=>{let u=l.userData.s,d=(h?r:-r)*.8*c+.05,f=u*.28,m=0;i&&(d=-1.25,f=u*-.12),s===1&&(d=h?-1.1-Math.abs(Math.sin(this.t*14))*.7:-1.15,f=u*-.15),s===2&&(d=-1.15+Math.sin(this.t*11+(h?0:3))*.25,f=u*(-.1+Math.cos(this.t*11)*.2)),s===3&&(d=-1.2+Math.sin(this.t*16)*.25,f=u*-.15),s===4&&(d=-2.8+Math.sin(this.t*12+h)*.2,f=u*.35),l.rotation.x+=(d-l.rotation.x)*a,l.rotation.z+=(f-l.rotation.z)*a}),this.hold.rotation.z=-this.body.rotation.z*.5}};function kf(n){let e=n>>>0,t=s=>(e=Math.imul(e,1664525)+1013904223>>>0,Math.floor(e/4294967296*s)),i=s=>s[t(s.length)][0];return{skin:t(4),hair:i(Ch),hc:t(6),out:["sweat","padding","stripe","sweat","padding","dobok","overall"][t(7)],oc:t(10),ap:-1,hat:["none","none","none","beanie","cap","muffs","none"][t(7)],tc:t(8),face:["smile","round","smile","sleepy","proud"][t(5)],ex:["none","none","none","glass","scarf","scarf","none"][t(7)]}}function Vi(n){if(n.startsWith("fish:"))return Aa({k:"fish",f:n.slice(5)});if(["bag","batter","bean","custard"].includes(n))return Aa({k:n,c:n==="bag"?["fish:bean","fish:bean"]:void 0});if(n==="mold"){let e=to("mold");return e.userData.food.add(Ah("done","bean")),e}return n==="counter"?to("counter"):vi("ic_"+n,()=>{let e=new Qe;switch(n){case"oden":e.cap("#d9a35e",.014,.5,0,.05,0,{rz:-.5});for(let t=0;t<3;t++)e.box("#f0d9a4",.15,.085,.07,(t-1)*.055+.03,.02+(t-1)*.1+.04,0,{r:.035,rz:-.5});break;case"coin":for(let[t,i,s]of[[0,0,0],[.02,.05,.01],[-.01,.1,0]])e.cyl("#f5b93b",.17,.17,.04,t,i,s,{seg:26}).cyl("#ffd970",.12,.12,.044,t,i,s,{seg:26});break;case"heart":e.sph("#ff5a6e",.12,-.08,.08,0,{s:[1,1,.7]}).sph("#ff5a6e",.12,.08,.08,0,{s:[1,1,.7]}).add(new ui(.185,.26,20),"#ff5a6e",0,-.09,0,{rx:Math.PI,s:[1,1,.55]});break;case"shoe":e.sph("#fbf8f2",.13,.07,0,0,{s:[1.5,.75,.85]}).cap("#ef5a2c",.09,.08,-.07,.09,0).box("#3a3d4d",.42,.05,.21,.04,-.09,0,{r:.025}).box("#ef5a2c",.03,.12,.23,.05,.03,0,{rz:-.5,r:.01});break;case"fire":e.add(new ui(.17,.4,16),"#ff7a2c",0,.08,0).sph("#ff7a2c",.17,0,-.1,0).add(new ui(.1,.26,16),"#ffd34d",0,0,.09).sph("#ffd34d",.1,0,-.12,.09).add(new ui(.08,.22,12),"#ff7a2c",.13,.03,0,{rz:-.35});break;case"pan":e.box("#2b2f38",.5,.08,.4,0,0,0,{r:.03}).box("#454a55",.42,.02,.32,0,.045,0,{r:.01}).cap("#8a4b2a",.03,.2,.36,.02,0,{rz:1.57});break;case"jar":e.cyl("#d8ecf2",.15,.15,.28,0,0,0).cyl("#ef5a2c",.16,.16,.07,0,.17,0);for(let t=0;t<5;t++)e.cyl("#f5b93b",.07,.07,.025,Math.cos(t*2)*.06,-.1+t*.03,.1,{rx:.5+t*.4});break;case"tang":e.cap("#d9a35e",.014,.62,0,0,0,{rz:-.5}),["#e8362a","#7fbf4d","#ff8a2c","#e8362a"].forEach((t,i)=>{let s=(i-1.4)*.13;e.sph(t,.078,s*.48,s*.88,0).sph("#fff",.02,s*.48-.03,s*.88+.035,.06)});break;case"cafe":e.cyl("#fff3df",.17,.125,.34,0,0,0,{seg:26}).cyl("#8f5328",.176,.15,.13,0,-.01,0,{seg:26}).cyl("#5b3524",.18,.18,.04,0,.19,0,{seg:26}).cyl("#5b3524",.15,.16,.04,0,.225,0,{seg:26});break;case"burger":e.cyl("#e0a04a",.2,.18,.07,0,-.1,0,{seg:26}).cyl("#7a4326",.21,.21,.06,0,-.035,0,{seg:26}).box("#ffd257",.36,.02,.36,0,0,0,{r:.008,ry:.4}).cyl("#6fb552",.225,.225,.03,0,.025,0,{seg:14}).cyl("#e8472f",.19,.19,.03,0,.055,0,{seg:26}).sph("#e0a04a",.205,0,.07,0,{s:[1,.68,1],seg:26});for(let t=0;t<9;t++){let i=t*2.4,s=.03+t*.013;e.sph("#fff3df",.014,Math.cos(i)*s,.205-s*s*2.2,Math.sin(i)*s,{seg:6,seg2:5,s:[1,.6,1.5]})}break;case"pizza":e.add(new rs(.42,.42,.045,16,1,!1,-.42,.84),"#ffd257",0,.02,-.2).add(new Vr(.42,.04,8,16,.84),"#d98b3a",0,.03,-.2,{rx:1.57,rz:0,ry:0,s:1});for(let[t,i]of[[-.05,.05],[.07,.12],[0,-.06]])e.cyl("#d9402a",.045,.045,.03,t,.045,i);break;default:e.box("#888",.2,.2,.2,0,0,0)}return e})}var Gn=n=>n-Yn/2,Hi=n=>n-Bt/2,Rh=(n,e,t)=>{let i=(e-n)%(Math.PI*2);return i>Math.PI&&(i-=Math.PI*2),i<-Math.PI&&(i+=Math.PI*2),n+i*t};function zf(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new Ds(i);return s.colorSpace=qt,s.anisotropy=4,s}var Ih=class{constructor(e){let t=(navigator.hardwareConcurrency||8)<=4;this.R=new Mh({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.R.setPixelRatio(Math.min(devicePixelRatio||1,t?1.5:2)),this.R.shadowMap.enabled=!0,this.R.shadowMap.type=Ac;let i=this.S=new Nr;i.background=new $e("#1d1b3a"),i.fog=new Ko("#1d1b3a",22,42),this.C=new Kt(30,1,.5,80),this.cp=new P(0,8,12),this.cl=new P,this.view="title",i.add(new Wr("#ffe9cf","#454080",1.75));let s=this.sun=new Xr("#ffdca8",2.1);s.position.set(3,9,4.5),s.castShadow=!0,s.shadow.mapSize.set(1536,1536),Object.assign(s.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:24}),s.shadow.normalBias=.035,s.shadow.bias=-6e-4,i.add(s);for(let[a,c]of[[-2.4,-1.4],[2.4,-1.4]]){let l=new ma("#ffb45a",9,7,1.7);l.position.set(a,2,c),i.add(l)}this.env(),this.tiles=new Map,this.people=new Map,this.cust=new Map,this.puffs=[],this.tm=0,this.hl=new Ut(new Qe().box("#ffd43b",1.1,.05,.06,0,0,.53,{r:.02}).box("#ffd43b",1.1,.05,.06,0,0,-.53,{r:.02}).box("#ffd43b",.06,.05,1.1,.53,0,0,{r:.02}).box("#ffd43b",.06,.05,1.1,-.53,0,0,{r:.02}).geo(),Hs),this.hl.visible=!1,i.add(this.hl),this.arrow=new Ut(new Qe().add(new ui(.2,.3,4),"#ffd43b",0,0,0,{rx:Math.PI,ry:.785}).box("#ffd43b",.14,.22,.14,0,.24,0,{r:.02}).geo(),Hs),this.arrow.visible=!1,i.add(this.arrow);let r=zf(64,64,a=>{let c=a.createRadialGradient(32,32,2,32,32,31);c.addColorStop(0,"rgba(255,255,255,.95)"),c.addColorStop(.5,"rgba(255,255,255,.4)"),c.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=c,a.fillRect(0,0,64,64)});this.pt=r;for(let a=0;a<46;a++){let c=new Qo(new Or({map:r,transparent:!0,depthWrite:!1,opacity:0}));c.visible=!1,i.add(c),this.puffs.push({m:c,t:9,l:1,v:new P})}this.hearts=[];let o=Vi("heart").geometry;for(let a=0;a<14;a++){let c=new Ut(o,eo);c.visible=!1,i.add(c),this.hearts.push({m:c,t:9,l:1,v:new P})}}env(){let e=this.S,t=zf(512,512,(B,K)=>{B.fillStyle="#59577a",B.fillRect(0,0,K,K);for(let j=0;j<8;j++)for(let be=-1;be<4;be++){let Xe=(be*7+j*13)%5;B.fillStyle=["#676489","#625f84","#6c698e","#5f5c80","#696690"][Math.abs(Xe)],B.beginPath(),B.roundRect(be*128+j%2*64+3,j*64+3,122,58,7),B.fill()}});t.wrapS=t.wrapT=Ar,t.repeat.set(17,17);let i=new Ut(new os(68,68),new fi({map:t}));i.rotation.x=-Math.PI/2,i.position.y=-.01,i.receiveShadow=!0,e.add(i);let s=new Qe;for(let B=0;B<18;B++)s.box(["#a8744b","#b27d52","#a06d45"][B%3],Yn+.3,.05,.31,0,.005,-Bt/2+.17+B*(Bt/17.4),{r:.02});let r=s.mesh();r.castShadow=!1,e.add(r);let o=new Qe;for(let[B,K]of[[-7.4,1.2],[7.6,1.9],[-8.2,-4.6],[8.1,-3.9],[-6.8,5.2],[6.6,5.4],[1.8,6.3],[-2.6,-8.7],[2.4,-9.2]])for(let j=0;j<5;j++)o.sph(j%2?"#c9d2f2":"#dbe2fb",.42+j%3*.13,B+Math.cos(j*2.1+B)*.5,-.03,K+Math.sin(j*1.7+K)*.38,{s:[1.2,.42,.9],seg:14});let a=o.mesh();a.castShadow=!1,e.add(a);let c=["building_A_withoutBase","building_C_withoutBase","building_E_withoutBase","building_B_withoutBase","building_D_withoutBase","building_F_withoutBase"];c.concat(c).forEach((B,K)=>{let j=no(B,2.1);j.position.set(-17+K*3.6,0,-11.5-K%2*.7),j.castShadow=!1,e.add(j),(this.front=this.front||[]).push(j)}),c.slice(0,6).forEach((B,K)=>{let j=K<3?-1:1,be=no(B,2);be.position.set(j*11.5,0,-6+K%3*4.4),be.rotation.y=-j*Math.PI/2,be.castShadow=!1,e.add(be)}),c.concat(c).forEach((B,K)=>{let j=no(B,2.1);j.position.set(-18+K*3.4,0,13.2+K%2),j.rotation.y=Math.PI,j.castShadow=!1,e.add(j),this.back=this.back||[],this.back.push(j)});let l=(B,K,j,be,Xe=0)=>{let it=no(B,be);return it.position.set(K,0,j),it.rotation.y=Xe,e.add(it),it};l("streetlight",-6.3,-5.4,2.6,1.57),l("streetlight",6.3,-5.4,2.6,-1.57),l("bench",-7.6,-3.2,1.9,1.2),l("trash_A",6.3,-3.9,1.8),l("box_A",6,3.3,1.8,.4),l("box_B",6.9,2.7,1.8,-.3),l("firehydrant",-6.5,-2.2,2),l("car_hatchback",-8.6,-7.7,2.2,1.57),l("car_taxi",5.7,-8,2.2,-1.57),l("crate_onions",-5.9,1.3,.42,.2),l("crate",-5.95,2.4,.42,-.1),l("crate_potatoes",-5.95,2.35,.42).position.y=.34,l("pot_large",5.9,1,.5,.7);for(let[B,K]of[[-6.2,.1],[6.1,-.2],[-3.3,4.2],[-2.2,4.5]]){let j=vi("pstool",()=>{let be=new Qe;be.box("#e23d2e",.5,.06,.5,0,.42,0,{r:.03}).box("#c22d20",.44,.05,.44,0,.36,0,{r:.02});for(let Xe of[-1,1])for(let it of[-1,1])be.box("#e23d2e",.09,.4,.09,Xe*.19,.2,it*.19,{r:.02,rx:it*-.1,rz:Xe*.1});return be});j.position.set(B,0,K),j.rotation.y=B,e.add(j)}let h=new Qe().cyl("#8f98a8",.24,.24,.6,0,.34,0).sph("#8f98a8",.24,0,.62,0,{s:[1,.5,1]}).cyl("#e8472f",.08,.08,.12,0,.8,0).mesh();h.position.set(5.5,0,2),e.add(h);let u=this.stall=new Tt;e.add(u);let d=new Qe,f=Yn/2+.28,m=-Bt/2-.18,_=Bt/2+.2;for(let B of[-f,f])d.cyl("#d5d9e2",.05,.05,2.6,B,1.3,m),d.cyl("#d5d9e2",.05,.05,.95,B,.47,_),d.cyl("#d5d9e2",.045,.045,Bt+.3,B,.95,0,{rx:Math.PI/2});d.cyl("#d5d9e2",.045,.045,2*f,0,2.55,m,{rz:Math.PI/2}),u.add(d.mesh());let g=new Qe;for(let B of[-f,f])for(let K=0;K<8;K++)g.box(K%2?"#fff3df":"#ef5a2c",.05,.8,Bt/8+.03,B,.5,-Bt/2+Bt/16+K*Bt/8,{r:.02});u.add(g.mesh());let p=zf(1536,192,(B,K,j)=>{B.fillStyle="#e9502a",B.fillRect(0,0,K,j);for(let be=0;be<24;be+=2)B.fillStyle="#fff3df",B.fillRect(be*64,j-46,64,46);B.fillStyle="#fff3df",B.font="104px Jua",B.textAlign="center",B.textBaseline="middle",[["\uC5B4\uBB35",250],["\uBD95\uC5B4\uBE75",768],["\uAD6D\uBB3C \uACF5\uC9DC",1286]].forEach(([be,Xe])=>B.fillText(be,Xe,78))});this.bt=p;let b=new Ut(new os(2*f+.1,1.15),new Fi({map:p,side:jn}));b.rotation.y=Math.PI,b.position.set(0,2.2,m-.08);let x=this.roof=new Tt,S=new Qe;for(let B=0;B<14;B++){let K=(2*f+.5)/14,j=-f-.25+K*(B+.5),be=B%2?"#fff3df":"#ef5a2c";S.box(be,K+.005,.07,3.65,j,3.2,-1.68,{rx:-.3,r:.02}),S.box(be,K+.005,.07,3.65,j,3.2,1.72,{rx:.3,r:.02})}x.add(S.mesh(),b);let A=new Qe;for(let B of[-f,f])A.cyl("#d5d9e2",.05,.05,2.7,B,1.3,_);x.add(A.mesh()),u.add(x);let I=new Qe,E=new Qe;for(let B=0;B<=12;B++){let K=B/12,j=-f+K*2*f,be=2.42-Math.sin(K*Math.PI*3)**2*.16;I.cyl("#2b2540",.015,.02,.09,j,be-.02,m),E.sph("#ffe08a",.072,j,be-.12,m,{seg:12})}this.bulbs=E.mesh(Hs),u.add(I.mesh(),this.bulbs),this.deco=[];let C=new Tt,M=new Qe,y=new Qe;for(let B of[-f,f])for(let K=0;K<9;K++){let j=K/8;y.sph(["#ff7b6b","#ffd34d","#7be08c","#76b8ff"][K%4],.06,B,1.12-Math.sin(j*Math.PI*2)**2*.08,m+.2+j*(Bt-.1),{seg:10})}C.add(y.mesh(Hs));let R=new Tt;for(let B of[-f-.02,f+.02]){let K=new Qe().sph("#e8362a",.24,0,0,0,{s:[1,1.12,1]}).cyl("#3a2a2a",.1,.1,.06,0,.27,0).cyl("#3a2a2a",.1,.1,.06,0,-.27,0).cyl("#f5b93b",.02,.02,.16,0,-.36,0).mesh(new fi({vertexColors:!0,emissive:"#a82a12"}));K.position.set(B,2.05,m-.28),R.add(K)}let L=new Tt,k=new Qe;k.box("#4a2b1a",2.2,.95,.12,0,0,0,{r:.08}).box("#6b3d22",2.05,.8,.14,0,0,0,{r:.05}),Hn(k,-.05,0,-.1,{f:"bean",k:3.1,tilt:Math.PI/2}),Hn(k,.05,0,.1,{f:"bean",k:3.1,tilt:Math.PI/2});let H=k.mesh();H.position.set(-f-1.6,2.35,m-.3);let W=new Qe().cyl("#d5d9e2",.06,.06,2.1,0,0,0).mesh();W.position.set(-f-1.6,.95,m-.3),L.add(H,W);for(let B of[C,R,L])B.visible=!1,e.add(B),this.deco.push(B);let X=240,te=new Float32Array(X*3);for(let B=0;B<X;B++)te[B*3]=(Math.random()-.5)*26,te[B*3+1]=Math.random()*9,te[B*3+2]=(Math.random()-.5)*24;let G=new zt;G.setAttribute("position",new Pt(te,3)),this.snow=new ea(G,new Fr({color:"#fff",size:.075,transparent:!0,opacity:.8,depthWrite:!1})),e.add(this.snow)}redrawSign(){let e=this.bt.image,t=e.getContext("2d");t.fillStyle="#e9502a",t.fillRect(0,0,1536,146),t.fillStyle="#fff3df",t.font="104px Jua",t.textAlign="center",t.textBaseline="middle",[["\uC5B4\uBB35",250],["\uBD95\uC5B4\uBE75",768],["\uAD6D\uBB3C \uACF5\uC9DC",1286]].forEach(([i,s])=>t.fillText(i,s,78)),this.bt.needsUpdate=!0}resize(){let e=innerWidth,t=innerHeight;this.w=e,this.h=t,this.R.setSize(e,t,!1),this.C.aspect=e/t,this.C.updateProjectionMatrix(),this.fit()}fit(){let e=this.C,t=this.w>this.h*1.15,i=t?.9:.98,s=new P(0,Math.sin(i),Math.cos(i)),r=[[-4.95,0,-3.6],[4.95,0,-3.6],[-4.95,0,3.25],[4.95,0,3.25],[-4.5,1.5,-3.7],[4.5,1.5,-3.7]].map(g=>new P(...g)),o=t?74:Math.max(96,this.h*.13),a=t?6:Math.min(250,this.h*.29),l=this.w-6*2,h=this.h-o-a,u=5,d=60,f;e.clearViewOffset();for(let g=0;g<26;g++){let p=(u+d)/2;e.position.copy(s).multiplyScalar(p),e.lookAt(0,0,0),e.updateMatrixWorld(),e.updateProjectionMatrix();let b=9,x=-9,S=9,A=-9;for(let C of r){let M=C.clone().project(e);b=Math.min(b,M.x),x=Math.max(x,M.x),S=Math.min(S,M.y),A=Math.max(A,M.y)}let I=(x-b)/2*this.w,E=(A-S)/2*this.h;f=[S,A],I>l||E>h?u=p:d=p}this.kd=d,this.ps=t?1.1:1.24,this.kdir=s;let m=(1-(f[0]+f[1])/2)/2*this.h,_=o+h/2;this.koff=m-_,this.view==="play"&&(this.S.fog.near=this.kd+7,this.S.fog.far=this.kd+24)}target(){let e=this.view,t=this.w<this.h;if(e==="play")return[this.kdir.clone().multiplyScalar(this.kd),new P(0,0,0),this.koff];if(e==="dress")return t?[new P(0,1.25,5.4),new P(0,.62,0).add(new P(0,0,0)),this.h*.19]:[new P(0,1.25,4.2),new P(0,.6,0),0,this.w*.27];let i=Math.sin(this.tm*.12)*.6;return t?[new P(3.4+i,2.7,-19),new P(0,1.5,-1.5),this.h*.02]:[new P(3+i,2.3,-13.5),new P(0,1.5,-2),this.h*.1,this.w*.12]}setView(e,t){this.view=e,this.roof.visible=e==="title",this.back.forEach(i=>i.visible=e!=="play"),this.front.forEach(i=>i.visible=e!=="title"),this.S.fog.near=e==="play"?this.kd+7:24,this.S.fog.far=e==="play"?this.kd+24:46,this.stall.visible=e!=="dress",t&&(this.snap=1),this.snap=1}tileMesh(e,t){let i=this.tiles.get(e);if(i&&i.t===t.t)return i;i&&this.S.remove(i.g);let s=to(t.t),[r,o]=e.split(",").map(Number);return s.position.set(Gn(r+.5),0,Hi(o+.5)),this.S.add(s),i={t:t.t,g:s,it:new Tt,pop:0},i.it.position.y=Nf,s.add(i.it),this.tiles.set(e,i),i}setItem(e,t){let i=t?JSON.stringify([t.k,t.c,t.f]):"";return e.userData.k===i?!1:(e.userData.k=i,e.clear(),t&&e.add(Aa(t)),!0)}puff(e,t,i,s={}){let r=this.puffs.find(o=>o.t>=o.l);r&&(r.t=0,r.l=s.l||1.3,r.sz=s.sz||.35,r.op=s.op||.4,r.m.material.color.set(s.c||"#ffffff"),r.m.position.set(e+(Math.random()-.5)*.25,t,i+(Math.random()-.5)*.2),r.v.set((Math.random()-.5)*.25,s.v||.55,0),r.m.visible=!0)}heart(e,t){for(let i=0;i<4;i++){let s=this.hearts.find(r=>r.t>=r.l);if(!s)return;s.t=-i*.09,s.l=1.2,s.m.position.set(e+(Math.random()-.5)*.6,1.1,t),s.v.set((Math.random()-.5)*.5,.9,0)}}sync(e,t,i,s,r,o){this.tm+=s;let a=[3,5,7];this.deco.forEach((p,b)=>p.visible=this.view!=="dress"&&!!e&&e.day>=a[b]);let c=this.view!=="dress";if(e){for(let[p,b]of this.tiles)e.tiles[p]||(this.S.remove(b.g),this.tiles.delete(p));for(let p in e.tiles){let b=e.tiles[p],x=this.tileMesh(p,b);if(x.g.visible=c,this.setItem(x.it,b.i),b.t==="mold"){let A=x.g.userData,I=b.st==="a"||b.st==="b",E=b.st+(b.f||"")+(b.st==="done"?b.n:"");if(A.key!==E){A.key=E,A.food.clear();let C=Ah(b.st==="flip"?"a":b.st==="b"?"flip2":b.st,b.f);C&&A.food.add(C)}A.lid.rotation.x+=((I||b.st==="flip"?0:-1.75)-A.lid.rotation.x)*(1-Math.pow(2e-4,s));{let C=Math.min(1,Math.max(0,-A.lid.rotation.x/1.75));A.lid.scale.z=1-C*.62,A.lid.scale.y=1-C*.3}if(A.fire.visible=I||b.st==="flip"||b.st==="done",A.fire.scale.y=1+Math.sin(this.tm*23)*.08,A.st!==b.st&&(b.st==="b"&&A.st==="flip"&&(A.fl=1),A.st=b.st),A.fl>0){A.fl=Math.max(0,A.fl-s*2.6);let C=A.fl;x.g.children.forEach(M=>{M===A.lid||M===A.cav||A.food}),A.lid.position.y=.53+Math.sin(C*Math.PI)*.35,A.lid.rotation.z=Math.sin(C*Math.PI)*.35}else A.lid.position.y=.53,A.lid.rotation.z=0;if(e.phase==="open"){let C=(b.st==="flip"||b.st==="done")&&b.p>.55;Math.random()<s*(C?9:I?2.6:b.st==="done"?2:b.st==="burnt"?7:0)&&this.puff(x.g.position.x,.7,x.g.position.z,C||b.st==="burnt"?{c:"#4a4350",op:.55,sz:.42}:{op:.3})}}b.t==="oden"&&(x.g.userData.sk.forEach((A,I)=>A.visible=I<b.n),Math.random()<s*2.4&&this.puff(x.g.position.x,.85,x.g.position.z,{op:.28})),x.pop=Math.max(0,x.pop-s*4);let S=1+Math.sin(x.pop*Math.PI)*.09;x.g.scale.set(S,2-S,S)}}if(e&&c){for(let p in e.players){let b=e.players[p],x=this.people.get(p);x||(x={ch:new xi(b.look),x:b.x,y:b.y,r:0,h:new Tt,lift:null},x.ch.hold.add(x.h),this.people.set(p,x),this.S.add(x.ch.root));let S=JSON.stringify(b.look);x.lk!==S&&(x.ch.set(b.look),x.ch.hold.add(x.h),x.lk=S);let A=p===t&&i?i:b,I=p===t?1:1-Math.pow(2e-5,s),E=x.x,C=x.y;Math.hypot(A.x-x.x,A.y-x.y)>2.5&&(x.x=A.x,x.y=A.y),x.x+=(A.x-x.x)*I,x.y+=(A.y-x.y)*I,x.r=Rh(x.r,Math.atan2(A.dx,A.dy),1-Math.pow(1e-5,s)),x.ch.root.scale.setScalar(this.view==="play"?this.ps:1),x.ch.root.visible=!0,x.ch.root.position.set(Gn(x.x),.03,Hi(x.y)),x.ch.root.rotation.y=x.r;let M=p===t?A.mv:Math.min(1,Math.hypot(x.x-E,x.y-C)/Math.max(s,.001)/2.6);this.setItem(x.h,b.hold),!!b.lift!=!!x.lift&&(x.lift&&(x.ch.root.remove(x.lift),x.lift=null),b.lift&&(x.lift=to(b.lift.t),x.lift.scale.setScalar(.72),x.lift.position.set(0,1.12,.12),x.ch.root.add(x.lift)));let y=e.phase==="result"&&e.ok;x.ch.setMood(y||e.loveT>0?"happy":e.phase==="result"&&!e.ok?"sad":""),x.ch.anim(s,M,!!b.hold,b.lift||y?4:b.busy||0)}for(let[p,b]of this.people)e.players[p]||(this.S.remove(b.ch.root),this.people.delete(p));for(let p of e.cust){let b=this.cust.get(p.id),x=Gn([1,3,5,7][p.slot]+.5);b||(b={ch:new xi(kf(p.v)),h:new Tt,side:p.v%2?1:-1},b.ch.hold.add(b.h),this.cust.set(p.id,b),this.S.add(b.ch.root)),b.seen=this.tm;let S=b.ch.root,A=-Bt/2-.62,I=0;if(p.st==="come"){let E=Math.min(1,p.t/1.1),C=1-(1-E)*(1-E);S.position.set(x+b.side*(1-C)*2.2,0,A-(1-C)*3.4),S.rotation.y=Rh(b.r??0,E<.85?Math.atan2(-b.side*2.2,3.4):0,1),I=E<.9?1:0}else if(p.st==="wait"){S.position.set(x,0,A),S.rotation.y=Rh(S.rotation.y,0,.2);let E=p.p/p.pm;b.ch.setMood(E<.3?"angry":E<.6?"":"happy"),E<.25&&(S.position.x=x+Math.sin(this.tm*26)*.012)}else{let E=p.t;p.st==="happy"?(this.setItem(b.h,{k:"bag",c:p.o}),b.ch.setMood("happy")):b.ch.setMood("angry");let C=p.st==="happy"?.55:.2;if(E>C){let M=(E-C)*2.4;S.position.set(x-b.side*M*.9,0,A-M*1.3),S.rotation.y=Rh(S.rotation.y,Math.atan2(-b.side*.9,-1.3),.2),I=1}else p.st==="happy"&&(S.position.y=Math.abs(Math.sin(E*14))*.12)}S.scale.setScalar(this.view==="play"?this.ps:1),S.visible=!0,b.ch.anim(s,I,p.st==="happy",0)}for(let[p,b]of this.cust)b.seen!==this.tm&&(this.S.remove(b.ch.root),this.cust.delete(p))}else{for(let p of this.people.values())p.ch.root.visible=!1;for(let p of this.cust.values())p.ch.root.visible=!1}let l=(p,b,x)=>{let[S,A]=b.split(",").map(Number);p.position.set(Gn(S+.5),x,Hi(A+.5))};if(this.hl.visible=!!r&&c,r){l(this.hl,r,e.tiles[r]?.51:.08);let p=1+Math.sin(this.tm*7)*.018;this.hl.scale.set(p,1,p)}this.arrow.visible=!!o&&c&&o!==r,o&&(l(this.arrow,o,1.35+Math.sin(this.tm*6)*.1),this.arrow.rotation.y=this.tm*2);for(let p of this.puffs)if(p.t<p.l){p.t+=s;let b=p.t/p.l;p.m.position.addScaledVector(p.v,s),p.m.scale.setScalar(p.sz*(.5+b*1.1)),p.m.material.opacity=p.op*Math.sin(Math.min(1,b)*Math.PI),b>=1&&(p.m.visible=!1)}for(let p of this.hearts)if(p.t<p.l){p.t+=s;let b=Math.max(0,p.t/p.l);p.m.visible=p.t>0&&b<1,p.m.position.addScaledVector(p.v,p.t>0?s:0),p.m.scale.setScalar(Math.sin(Math.min(1,b*1.05)*Math.PI)*.8),p.m.rotation.y=Math.sin(b*9)*.4}let h=this.snow.geometry.attributes.position,u=h.array;for(let p=0;p<u.length;p+=3)u[p+1]-=s*.75,u[p]+=Math.sin(this.tm+p)*s*.18,u[p+1]<0&&(u[p+1]=9);h.needsUpdate=!0;let[d,f,m=0,_=0]=this.target(),g=this.snap?1:1-Math.pow(.01,s);this.snap=0,this.cp.lerp(d,g),this.cl.lerp(f,g),this.C.position.copy(this.cp),this.C.lookAt(this.cl),this.C.setViewOffset(this.w,this.h,_,m,this.w,this.h),this.R.render(this.S,this.C)}screen(e,t,i){let s=new P(e,t,i).project(this.C);return[(s.x+1)/2*this.w,(1-s.y)/2*this.h]}tileXY(e,t){let[i,s]=e.split(",").map(Number);return this.screen(Gn(i+.5),t,Hi(s+.5))}icon(e,t=112,i={}){if(!this.iS){this.iS=new Nr,this.iS.add(new Wr("#fff6e8","#9b86a8",2.6));let _=new Xr("#fff",2.2);_.position.set(2,4,3),this.iS.add(_),this.iC=new Kt(24,1,.1,30)}let s=new Bn(t*2,t*2,{samples:4,colorSpace:qt});this.iS.add(e);let r=new ci().setFromObject(e),o=r.getCenter(new P),a=r.getSize(new P).length()/2;if(i.at)this.iC.position.set(...i.from),this.iC.lookAt(...i.at);else{let _=new P(...i.dir||[.35,.95,1]).normalize().multiplyScalar(a/Math.sin(.21)*.86);this.iC.position.copy(o).add(_),this.iC.lookAt(o)}let c=this.R,l=c.getClearAlpha(),h=c.shadowMap.enabled;c.setClearColor(0,0),c.setRenderTarget(s),c.clear(),c.render(this.iS,this.iC);let u=t*2,d=new Uint8Array(u*u*4);c.readRenderTargetPixels(s,0,0,u,u,d),c.setRenderTarget(null),this.iS.remove(e),s.dispose();let f=document.createElement("canvas");f.width=f.height=u;let m=new ImageData(u,u);for(let _=0;_<u;_++)m.data.set(d.subarray((u-1-_)*u*4,(u-_)*u*4),_*u*4);for(let _=0;_<m.data.length;_+=4){let g=m.data[_+3]/255;for(let p=0;p<3;p++)m.data[_+p]=g?Math.min(255,Math.round(m.data[_+p]/g)):0}return f.getContext("2d").putImageData(m,0,0),f.toDataURL()}};var f0=()=>{};var Hf={NODE_CLIENT:!1,NODE_ADMIN:!1,SDK_VERSION:"${JSCORE_VERSION}"};var ce=function(n,e){if(!n)throw Ws(e)},Ws=function(n){return new Error("Firebase Database ("+Hf.SDK_VERSION+") INTERNAL ASSERT FAILED: "+n)};var g0=function(n){let e=[],t=0;for(let i=0;i<n.length;i++){let s=n.charCodeAt(i);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&i+1<n.length&&(n.charCodeAt(i+1)&64512)===56320?(s=65536+((s&1023)<<10)+(n.charCodeAt(++i)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},hE=function(n){let e=[],t=0,i=0;for(;t<n.length;){let s=n[t++];if(s<128)e[i++]=String.fromCharCode(s);else if(s>191&&s<224){let r=n[t++];e[i++]=String.fromCharCode((s&31)<<6|r&63)}else if(s>239&&s<365){let r=n[t++],o=n[t++],a=n[t++],c=((s&7)<<18|(r&63)<<12|(o&63)<<6|a&63)-65536;e[i++]=String.fromCharCode(55296+(c>>10)),e[i++]=String.fromCharCode(56320+(c&1023))}else{let r=n[t++],o=n[t++];e[i++]=String.fromCharCode((s&15)<<12|(r&63)<<6|o&63)}}return e.join("")},Nh={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,i=[];for(let s=0;s<n.length;s+=3){let r=n[s],o=s+1<n.length,a=o?n[s+1]:0,c=s+2<n.length,l=c?n[s+2]:0,h=r>>2,u=(r&3)<<4|a>>4,d=(a&15)<<2|l>>6,f=l&63;c||(f=64,o||(d=64)),i.push(t[h],t[u],t[d],t[f])}return i.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(g0(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):hE(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,i=[];for(let s=0;s<n.length;){let r=t[n.charAt(s++)],a=s<n.length?t[n.charAt(s)]:0;++s;let l=s<n.length?t[n.charAt(s)]:64;++s;let u=s<n.length?t[n.charAt(s)]:64;if(++s,r==null||a==null||l==null||u==null)throw new Gf;let d=r<<2|a>>4;if(i.push(d),l!==64){let f=a<<4&240|l>>2;if(i.push(f),u!==64){let m=l<<6&192|u;i.push(m)}}}return i},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},Gf=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},Wf=function(n){let e=g0(n);return Nh.encodeByteArray(e,!0)},Ia=function(n){return Wf(n).replace(/\./g,"")},Ph=function(n){try{return Nh.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function _0(n){return y0(void 0,n)}function y0(n,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:let t=e;return new Date(t.getTime());case Object:n===void 0&&(n={});break;case Array:n=[];break;default:return e}for(let t in e)!e.hasOwnProperty(t)||!uE(t)||(n[t]=y0(n[t],e[t]));return n}function uE(n){return n!=="__proto__"}function dE(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var fE=()=>dE().__FIREBASE_DEFAULTS__,pE=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},mE=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,gE=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,p0=new Set;function Vf(n){p0.has(n)||(p0.add(n),console.warn(`[@firebase/util] ${n}`))}function _E(n){if(typeof n!="string")return!1;let e=gE.exec(n);if(!e)return!1;let t=Number(e[1]);return t>=1&&t<=65535}function yE(n){if(!n||typeof n!="object"||Array.isArray(n))return;let e=n;if("forceEnvironment"in e&&(Vf("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){let t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!mE.test(t))Vf(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(let i of Object.keys(e.emulatorHosts)){let s=e.emulatorHosts[i];_E(s)||(Vf(`Ignoring \`emulatorHosts.${i}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(s)}' is not a loopback host, so '${i}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[i])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}var vE=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&Ph(n[1]);return e?yE(JSON.parse(e)):void 0},v0=()=>{try{return f0()||fE()||pE()||vE()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},xE=n=>v0()?.emulatorHosts?.[n],x0=n=>{let e=xE(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let i=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),i]:[e.substring(0,t),i]},Xf=()=>v0()?.config;var Sn=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,i)=>{t?this.reject(t):this.resolve(i),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,i))}}};function b0(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},i=e||"demo-project",s=n.iat||0,r=n.sub||n.user_id;if(!r)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let o={iss:`https://securetoken.google.com/${i}`,aud:i,iat:s,exp:s+3600,auth_time:s,sub:r,user_id:r,firebase:{sign_in_provider:"custom",identities:{}},...n};return[Ia(JSON.stringify(t)),Ia(JSON.stringify(o)),""].join(".")}function bE(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function qf(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(bE())}function S0(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function bi(){return Hf.NODE_CLIENT===!0||Hf.NODE_ADMIN===!0}function M0(){try{return typeof indexedDB=="object"}catch{return!1}}function w0(){return new Promise((n,e)=>{try{let t=!0,i="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(i);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(i),n(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{e(s.error?.message||"")}}catch(t){e(t)}})}var SE="FirebaseError",Gs=class n extends Error{constructor(e,t,i){super(t),this.code=e,this.customData=i,this.name=SE,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Pa.prototype.create)}},Pa=class{constructor(e,t,i){this.service=e,this.serviceName=t,this.errors=i}create(e,...t){let i=t[0]||{},s=`${this.service}/${e}`,r=this.errors[e],o=r?ME(r,i):"Error",a=`${this.serviceName}: ${o} (${s}).`;return new Gs(s,a,i)}};function ME(n,e){try{let t=0,i="";for(;t<n.length;){let s=n.indexOf("{$",t);if(s===-1){i+=n.substring(t);break}let r=n.indexOf("}",s+2);if(r===-1){i+=n.substring(t);break}let o=n.substring(s+2,r),a=e[o];i+=n.substring(t,s)+(a!=null?String(a):`<${o}?>`),t=r+1}return i}catch{return n}}function so(n){return JSON.parse(n)}function Xt(n){return JSON.stringify(n)}var E0=function(n){let e={},t={},i={},s="";try{let r=n.split(".");e=so(Ph(r[0])||""),t=so(Ph(r[1])||""),s=r[2],i=t.d||{},delete t.d}catch{}return{header:e,claims:t,data:i,signature:s}};var T0=function(n){let e=E0(n),t=e.claims;return!!t&&typeof t=="object"&&t.hasOwnProperty("iat")},A0=function(n){let e=E0(n).claims;return typeof e=="object"&&e.admin===!0};function Wn(n,e){return Object.prototype.hasOwnProperty.call(n,e)}function us(n,e){if(Object.prototype.hasOwnProperty.call(n,e))return n[e]}function Lh(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Da(n,e,t){let i={};for(let s in n)Object.prototype.hasOwnProperty.call(n,s)&&(i[s]=e.call(t,n[s],s,n));return i}function ro(n,e){if(n===e)return!0;let t=Object.keys(n),i=Object.keys(e);for(let s of t){if(!i.includes(s))return!1;let r=n[s],o=e[s];if(m0(r)&&m0(o)){if(!ro(r,o))return!1}else if(r!==o)return!1}for(let s of i)if(!t.includes(s))return!1;return!0}function m0(n){return n!==null&&typeof n=="object"}function C0(n){let e=[];for(let[t,i]of Object.entries(n))Array.isArray(i)?i.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(i));return e.length?"&"+e.join("&"):""}var Dh=class{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=512/8,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,t){t||(t=0);let i=this.W_;if(typeof e=="string")for(let u=0;u<16;u++)i[u]=e.charCodeAt(t)<<24|e.charCodeAt(t+1)<<16|e.charCodeAt(t+2)<<8|e.charCodeAt(t+3),t+=4;else for(let u=0;u<16;u++)i[u]=e[t]<<24|e[t+1]<<16|e[t+2]<<8|e[t+3],t+=4;for(let u=16;u<80;u++){let d=i[u-3]^i[u-8]^i[u-14]^i[u-16];i[u]=(d<<1|d>>>31)&4294967295}let s=this.chain_[0],r=this.chain_[1],o=this.chain_[2],a=this.chain_[3],c=this.chain_[4],l,h;for(let u=0;u<80;u++){u<40?u<20?(l=a^r&(o^a),h=1518500249):(l=r^o^a,h=1859775393):u<60?(l=r&o|a&(r|o),h=2400959708):(l=r^o^a,h=3395469782);let d=(s<<5|s>>>27)+l+c+h+i[u]&4294967295;c=a,a=o,o=(r<<30|r>>>2)&4294967295,r=s,s=d}this.chain_[0]=this.chain_[0]+s&4294967295,this.chain_[1]=this.chain_[1]+r&4294967295,this.chain_[2]=this.chain_[2]+o&4294967295,this.chain_[3]=this.chain_[3]+a&4294967295,this.chain_[4]=this.chain_[4]+c&4294967295}update(e,t){if(e==null)return;t===void 0&&(t=e.length);let i=t-this.blockSize,s=0,r=this.buf_,o=this.inbuf_;for(;s<t;){if(o===0)for(;s<=i;)this.compress_(e,s),s+=this.blockSize;if(typeof e=="string"){for(;s<t;)if(r[o]=e.charCodeAt(s),++o,++s,o===this.blockSize){this.compress_(r),o=0;break}}else for(;s<t;)if(r[o]=e[s],++o,++s,o===this.blockSize){this.compress_(r),o=0;break}}this.inbuf_=o,this.total_+=t}digest(){let e=[],t=this.total_*8;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let s=this.blockSize-1;s>=56;s--)this.buf_[s]=t&255,t/=256;this.compress_(this.buf_);let i=0;for(let s=0;s<5;s++)for(let r=24;r>=0;r-=8)e[i]=this.chain_[s]>>r&255,++i;return e}};function Xs(n,e){return`${n} failed: ${e} argument `}var R0=function(n){let e=[],t=0;for(let i=0;i<n.length;i++){let s=n.charCodeAt(i);if(s>=55296&&s<=56319){let r=s-55296;i++,ce(i<n.length,"Surrogate pair missing trail surrogate.");let o=n.charCodeAt(i)-56320;s=65536+(r<<10)+o}s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):s<65536?(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},Na=function(n){let e=0;for(let t=0;t<n.length;t++){let i=n.charCodeAt(t);i<128?e++:i<2048?e+=2:i>=55296&&i<=56319?(e+=4,t++):e+=3}return e};var FP=14400*1e3;function Si(n){return n&&n._delegate?n._delegate:n}function Yf(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function I0(n){return(await fetch(n,{credentials:"include"})).ok}var Gi=class{constructor(e,t,i){this.name=e,this.instanceFactory=t,this.type=i,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var qs="[DEFAULT]";var Oh=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let i=new Sn;if(this.instancesDeferred.set(t,i),this.isInitialized(t)||this.shouldAutoInitialize())try{let s=this.getOrInitializeService({instanceIdentifier:t});s&&i.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),i=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(EE(e))try{this.getOrInitializeService({instanceIdentifier:qs})}catch{}for(let[t,i]of this.instancesDeferred.entries()){let s=this.normalizeInstanceIdentifier(t);try{let r=this.getOrInitializeService({instanceIdentifier:s});i.resolve(r)}catch{}}}}clearInstance(e=qs){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=qs){return this.instances.has(e)}getOptions(e=qs){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,i=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(i))throw Error(`${this.name}(${i}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let s=this.getOrInitializeService({instanceIdentifier:i,options:t});for(let[r,o]of this.instancesDeferred.entries()){let a=this.normalizeInstanceIdentifier(r);i===a&&o.resolve(s)}return s}onInit(e,t){let i=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(i)??new Set;s.add(e),this.onInitCallbacks.set(i,s);let r=this.instances.get(i);return r&&e(r,i),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let i=this.onInitCallbacks.get(t);if(i)for(let s of i)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let i=this.instances.get(e);if(!i&&this.component&&(i=this.component.instanceFactory(this.container,{instanceIdentifier:wE(e),options:t}),this.instances.set(e,i),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(i,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,i)}catch{}return i||null}normalizeInstanceIdentifier(e=qs){return this.component?this.component.multipleInstances?e:qs:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function wE(n){return n===qs?void 0:n}function EE(n){return n.instantiationMode==="EAGER"}var La=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new Oh(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var P0;(function(n){n.LAZY="LAZY",n.EAGER="EAGER",n.EXPLICIT="EXPLICIT"})(P0||(P0={}));var D0;(function(n){n.PUBLIC="PUBLIC",n.PRIVATE="PRIVATE",n.VERSION="VERSION"})(D0||(D0={}));var TE=[],xt;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(xt||(xt={}));var AE={debug:xt.DEBUG,verbose:xt.VERBOSE,info:xt.INFO,warn:xt.WARN,error:xt.ERROR,silent:xt.SILENT},CE=xt.INFO,RE={[xt.DEBUG]:"log",[xt.VERBOSE]:"log",[xt.INFO]:"info",[xt.WARN]:"warn",[xt.ERROR]:"error"},IE=(n,e,...t)=>{if(e<n.logLevel)return;let i=new Date().toISOString(),s=RE[e];if(s)console[s](`[${i}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},oo=class{constructor(e){this.name=e,this._logLevel=CE,this._logHandler=IE,this._userLogHandler=null,TE.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in xt))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?AE[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,xt.DEBUG,...e),this._logHandler(this,xt.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,xt.VERBOSE,...e),this._logHandler(this,xt.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,xt.INFO,...e),this._logHandler(this,xt.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,xt.WARN,...e),this._logHandler(this,xt.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,xt.ERROR,...e),this._logHandler(this,xt.ERROR,...e)}};var PE=(n,e)=>e.some(t=>n instanceof t),N0,L0;function DE(){return N0||(N0=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function NE(){return L0||(L0=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var O0=new WeakMap,Jf=new WeakMap,U0=new WeakMap,$f=new WeakMap,Kf=new WeakMap;function LE(n){let e=new Promise((t,i)=>{let s=()=>{n.removeEventListener("success",r),n.removeEventListener("error",o)},r=()=>{t(Mi(n.result)),s()},o=()=>{i(n.error),s()};n.addEventListener("success",r),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&O0.set(t,n)}).catch(()=>{}),Kf.set(e,n),e}function OE(n){if(Jf.has(n))return;let e=new Promise((t,i)=>{let s=()=>{n.removeEventListener("complete",r),n.removeEventListener("error",o),n.removeEventListener("abort",o)},r=()=>{t(),s()},o=()=>{i(n.error||new DOMException("AbortError","AbortError")),s()};n.addEventListener("complete",r),n.addEventListener("error",o),n.addEventListener("abort",o)});Jf.set(n,e)}var Zf={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Jf.get(n);if(e==="objectStoreNames")return n.objectStoreNames||U0.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Mi(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function F0(n){Zf=n(Zf)}function UE(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let i=n.call(Uh(this),e,...t);return U0.set(i,e.sort?e.sort():[e]),Mi(i)}:NE().includes(n)?function(...e){return n.apply(Uh(this),e),Mi(O0.get(this))}:function(...e){return Mi(n.apply(Uh(this),e))}}function FE(n){return typeof n=="function"?UE(n):(n instanceof IDBTransaction&&OE(n),PE(n,DE())?new Proxy(n,Zf):n)}function Mi(n){if(n instanceof IDBRequest)return LE(n);if($f.has(n))return $f.get(n);let e=FE(n);return e!==n&&($f.set(n,e),Kf.set(e,n)),e}var Uh=n=>Kf.get(n);function B0(n,e,{blocked:t,upgrade:i,blocking:s,terminated:r}={}){let o=indexedDB.open(n,e),a=Mi(o);return i&&o.addEventListener("upgradeneeded",c=>{i(Mi(o.result),c.oldVersion,c.newVersion,Mi(o.transaction),c)}),t&&o.addEventListener("blocked",c=>t(c.oldVersion,c.newVersion,c)),a.then(c=>{r&&c.addEventListener("close",()=>r()),s&&c.addEventListener("versionchange",l=>s(l.oldVersion,l.newVersion,l))}).catch(()=>{}),a}var kE=["get","getKey","getAll","getAllKeys","count"],BE=["put","add","delete","clear"],jf=new Map;function k0(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(jf.get(e))return jf.get(e);let t=e.replace(/FromIndex$/,""),i=e!==t,s=BE.includes(t);if(!(t in(i?IDBIndex:IDBObjectStore).prototype)||!(s||kE.includes(t)))return;let r=async function(o,...a){let c=this.transaction(o,s?"readwrite":"readonly"),l=c.store;return i&&(l=l.index(a.shift())),(await Promise.all([l[t](...a),s&&c.done]))[0]};return jf.set(e,r),r}F0(n=>({...n,get:(e,t,i)=>k0(e,t)||n.get(e,t,i),has:(e,t)=>!!k0(e,t)||n.has(e,t)}));var ep=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(zE(t)){let i=t.getImmediate();return`${i.library}/${i.version}`}else return null}).filter(t=>t).join(" ")}};function zE(n){return n.getComponent()?.type==="VERSION"}var tp="@firebase/app",z0="0.16.8";var Xi=new oo("@firebase/app"),VE="@firebase/app-compat",HE="@firebase/analytics-compat",GE="@firebase/analytics",WE="@firebase/app-check-compat",XE="@firebase/app-check",qE="@firebase/auth",YE="@firebase/auth-compat",$E="@firebase/crashlytics",JE="@firebase/database",ZE="@firebase/data-connect",KE="@firebase/database-compat",jE="@firebase/functions",QE="@firebase/functions-compat",eT="@firebase/installations",tT="@firebase/installations-compat",nT="@firebase/messaging",iT="@firebase/messaging-compat",sT="@firebase/performance",rT="@firebase/performance-compat",oT="@firebase/remote-config",aT="@firebase/remote-config-compat",lT="@firebase/storage",cT="@firebase/storage-compat",hT="@firebase/firestore",uT="@firebase/ai",dT="@firebase/firestore-compat",fT="firebase",pT="13.5.0";var np="[DEFAULT]",mT={[tp]:"fire-core",[VE]:"fire-core-compat",[GE]:"fire-analytics",[HE]:"fire-analytics-compat",[XE]:"fire-app-check",[WE]:"fire-app-check-compat",[qE]:"fire-auth",[YE]:"fire-auth-compat",[$E]:"fire-cls",[JE]:"fire-rtdb",[ZE]:"fire-data-connect",[KE]:"fire-rtdb-compat",[jE]:"fire-fn",[QE]:"fire-fn-compat",[eT]:"fire-iid",[tT]:"fire-iid-compat",[nT]:"fire-fcm",[iT]:"fire-fcm-compat",[sT]:"fire-perf",[rT]:"fire-perf-compat",[oT]:"fire-rc",[aT]:"fire-rc-compat",[lT]:"fire-gcs",[cT]:"fire-gcs-compat",[hT]:"fire-fst",[dT]:"fire-fst-compat",[uT]:"fire-vertex","fire-js":"fire-js",[fT]:"fire-js-all"};var Fh=new Map,gT=new Map,ip=new Map;function V0(n,e){try{n.container.addComponent(e)}catch(t){Xi.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Oa(n){let e=n.name;if(ip.has(e))return Xi.debug(`There were multiple attempts to register component ${e}.`),!1;ip.set(e,n);for(let t of Fh.values())V0(t,n);for(let t of gT.values())V0(t,n);return!0}function X0(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function q0(n){return n==null?!1:n.settings!==void 0}var _T={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Wi=new Pa("app","Firebase",_T);var sp=class{constructor(e,t,i){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=i,this.container.addComponent(new Gi("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Wi.create("app-deleted",{appName:this._name})}};var Y0=pT;function ap(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let i={name:np,automaticDataCollectionEnabled:!0,...e},s=i.name;if(typeof s!="string"||!s)throw Wi.create("bad-app-name",{appName:String(s)});if(t||(t=Xf()),!t)throw Wi.create("no-options");let r=Fh.get(s);if(r)if(ro(t,r.options)){if(ro(i,r.config))return r;throw Wi.create("duplicate-app",{appName:s,mismatchedParam:"config",oldValue:JSON.stringify(r.config),newValue:JSON.stringify(i)})}else throw Wi.create("duplicate-app",{appName:s,mismatchedParam:"options",oldValue:JSON.stringify(r.options),newValue:JSON.stringify(t)});let o=new La(s);for(let c of ip.values())o.addComponent(c);let a=new sp(t,i,o);return Fh.set(s,a),a}function $0(n=np){let e=Fh.get(n);if(!e&&n===np&&Xf())return ap();if(!e)throw Wi.create("no-app",{appName:n});return e}function ds(n,e,t){let i=mT[n]??n;t&&(i+=`-${t}`);let s=i.match(/\s|\//),r=e.match(/\s|\//);if(s||r){let o=[`Unable to register library "${i}" with version "${e}":`];s&&o.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&r&&o.push("and"),r&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Xi.warn(o.join(" "));return}Oa(new Gi(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}var yT="firebase-heartbeat-database",vT=1,Ua="firebase-heartbeat-store",Qf=null;function J0(){return Qf||(Qf=B0(yT,vT,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Ua)}catch(t){console.warn(t)}}}}).catch(n=>{throw Wi.create("idb-open",{originalErrorMessage:n.message})})),Qf}async function xT(n){try{let t=(await J0()).transaction(Ua),i=await t.objectStore(Ua).get(Z0(n));return await t.done,i}catch(e){if(e instanceof Gs)Xi.warn(e.message);else{let t=Wi.create("idb-get",{originalErrorMessage:e?.message});Xi.warn(t.message)}}}async function H0(n,e){try{let i=(await J0()).transaction(Ua,"readwrite");await i.objectStore(Ua).put(e,Z0(n)),await i.done}catch(t){if(t instanceof Gs)Xi.warn(t.message);else{let i=Wi.create("idb-set",{originalErrorMessage:t?.message});Xi.warn(i.message)}}}function Z0(n){return`${n.name}!${n.options.appId}`}var bT=1024,ST=30,rp=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new op(t),this._heartbeatsCachePromise=this._storage.read().then(i=>(this._heartbeatsCache=i,i))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=G0();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(s=>s.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:t}),this._heartbeatsCache.heartbeats.length>ST){let s=wT(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){Xi.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=G0(),{heartbeatsToSend:t,unsentEntries:i}=MT(this._heartbeatsCache.heartbeats),s=Ia(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(e){return Xi.warn(e),""}}};function G0(){return new Date().toISOString().substring(0,10)}function MT(n,e=bT){let t=[],i=n.slice();for(let s of n){let r=t.find(o=>o.agent===s.agent);if(r){if(r.dates.push(s.date),W0(t)>e){r.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),W0(t)>e){t.pop();break}i=i.slice(1)}return{heartbeatsToSend:t,unsentEntries:i}}var op=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return M0()?w0().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await xT(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let i=await this.read();return H0(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let i=await this.read();return H0(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}};function W0(n){return Ia(JSON.stringify({version:2,heartbeats:n})).length}function wT(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let i=1;i<n.length;i++)n[i].date<t&&(t=n[i].date,e=i);return e}function ET(n){Oa(new Gi("platform-logger",e=>new ep(e),"PRIVATE")),Oa(new Gi("heartbeat",e=>new rp(e),"PRIVATE")),ds(tp,z0,n),ds(tp,z0,"esm2020"),ds("fire-js","")}ET("");var TT="firebase",AT="13.5.1";ds(TT,AT,"app");var K0="@firebase/database",j0="1.1.8";var um="";function CT(n){um=n}var mp=class{constructor(e){this.domStorage_=e,this.prefix_="firebase:"}set(e,t){t==null?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),Xt(t))}get(e){let t=this.domStorage_.getItem(this.prefixedName_(e));return t==null?null:so(t)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e))}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}};var gp=class{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(e,t){t==null?delete this.cache_[e]:this.cache_[e]=t}get(e){return Wn(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e]}};var Dy=function(n){try{if(typeof window<"u"&&typeof window[n]<"u"){let e=window[n];return e.setItem("firebase:sentinel","cache"),e.removeItem("firebase:sentinel"),new mp(e)}}catch{}return new gp},$s=Dy("localStorage"),_p=Dy("sessionStorage");var co=new oo("@firebase/database"),Ny=(function(){let n=1;return function(){return n++}})(),Ly=function(n){let e=R0(n),t=new Dh;t.update(e);let i=t.digest();return Nh.encodeByteArray(i)},ja=function(...n){let e="";for(let t=0;t<n.length;t++){let i=n[t];Array.isArray(i)||i&&typeof i=="object"&&typeof i.length=="number"?e+=ja.apply(null,i):typeof i=="object"?e+=Xt(i):e+=i,e+=" "}return e},Zs=null,Q0=!0,RT=function(n,e){ce(!e||n===!0||n===!1,"Can't turn on custom loggers persistently."),n===!0?(co.logLevel=xt.VERBOSE,Zs=co.log.bind(co),e&&_p.set("logging_enabled",!0)):typeof n=="function"?Zs=n:(Zs=null,_p.remove("logging_enabled"))},tn=function(...n){if(Q0===!0&&(Q0=!1,Zs===null&&_p.get("logging_enabled")===!0&&RT(!0)),Zs){let e=ja.apply(null,n);Zs(e)}},Qa=function(n){return function(...e){tn(n,...e)}},yp=function(...n){let e="FIREBASE INTERNAL ERROR: "+ja(...n);co.error(e)},Yi=function(...n){let e=`FIREBASE FATAL ERROR: ${ja(...n)}`;throw co.error(e),new Error(e)},Mn=function(...n){let e="FIREBASE WARNING: "+ja(...n);co.warn(e)},IT=function(){typeof window<"u"&&window.location&&window.location.protocol&&window.location.protocol.indexOf("https:")!==-1&&Mn("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().")},du=function(n){return typeof n=="number"&&(n!==n||n===Number.POSITIVE_INFINITY||n===Number.NEGATIVE_INFINITY)},PT=function(n){if(bi()||document.readyState==="complete")n();else{let e=!1,t=function(){if(!document.body){setTimeout(t,Math.floor(10));return}e||(e=!0,n())};document.addEventListener?(document.addEventListener("DOMContentLoaded",t,!1),window.addEventListener("load",t,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",()=>{document.readyState==="complete"&&t()}),window.attachEvent("onload",t))}},uo="[MIN_NAME]",Ks="[MAX_NAME]",er=function(n,e){if(n===e)return 0;if(n===uo||e===Ks)return-1;if(e===uo||n===Ks)return 1;{let t=ey(n),i=ey(e);return t!==null?i!==null?t-i===0?n.length-e.length:t-i:-1:i!==null?1:n<e?-1:1}},DT=function(n,e){return n===e?0:n<e?-1:1},Fa=function(n,e){if(e&&n in e)return e[n];throw new Error("Missing required key ("+n+") in object: "+Xt(e))},dm=function(n){if(typeof n!="object"||n===null)return Xt(n);let e=[];for(let i in n)e.push(i);e.sort();let t="{";for(let i=0;i<e.length;i++)i!==0&&(t+=","),t+=Xt(e[i]),t+=":",t+=dm(n[e[i]]);return t+="}",t},Oy=function(n,e){let t=n.length;if(t<=e)return[n];let i=[];for(let s=0;s<t;s+=e)s+e>t?i.push(n.substring(s,t)):i.push(n.substring(s,s+e));return i};function cn(n,e){for(let t in n)n.hasOwnProperty(t)&&e(t,n[t])}var Uy=function(n){ce(!du(n),"Invalid JSON number");let e=11,t=52,i=(1<<e-1)-1,s,r,o,a,c;n===0?(r=0,o=0,s=1/n===-1/0?1:0):(s=n<0,n=Math.abs(n),n>=Math.pow(2,1-i)?(a=Math.min(Math.floor(Math.log(n)/Math.LN2),i),r=a+i,o=Math.round(n*Math.pow(2,t-a)-Math.pow(2,t))):(r=0,o=Math.round(n/Math.pow(2,1-i-t))));let l=[];for(c=t;c;c-=1)l.push(o%2?1:0),o=Math.floor(o/2);for(c=e;c;c-=1)l.push(r%2?1:0),r=Math.floor(r/2);l.push(s?1:0),l.reverse();let h=l.join(""),u="";for(c=0;c<64;c+=8){let d=parseInt(h.substr(c,8),2).toString(16);d.length===1&&(d="0"+d),u=u+d}return u.toLowerCase()},NT=function(){return!!(typeof window=="object"&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href))},LT=function(){return typeof Windows=="object"&&typeof Windows.UI=="object"},OT=new RegExp("^-?(0*)\\d{1,10}$"),UT=-2147483648,FT=2147483647,ey=function(n){if(OT.test(n)){let e=Number(n);if(e>=UT&&e<=FT)return e}return null},bo=function(n){try{n()}catch(e){setTimeout(()=>{let t=e.stack||"";throw Mn("Exception was thrown by user callback.",t),e},Math.floor(0))}},kT=function(){return(typeof window=="object"&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0},Va=function(n,e){let t=setTimeout(n,e);return typeof t=="number"&&typeof Deno<"u"&&Deno.unrefTimer?Deno.unrefTimer(t):typeof t=="object"&&t.unref&&t.unref(),t};var vp=class{constructor(e,t){this.appCheckProvider=t,this.appName=e.name,q0(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.appCheck=t?.getImmediate({optional:!0}),this.appCheck||t?.get().then(i=>this.appCheck=i)}getToken(e){if(this.serverAppAppCheckToken){if(e)throw new Error("Attempted reuse of `FirebaseServerApp.appCheckToken` after previous usage failed.");return Promise.resolve({token:this.serverAppAppCheckToken})}return this.appCheck?this.appCheck.getToken(e):new Promise((t,i)=>{setTimeout(()=>{this.appCheck?this.getToken(e).then(t,i):t(null)},0)})}addTokenChangeListener(e){this.appCheckProvider?.get().then(t=>t.addTokenListener(e))}notifyForInvalidToken(){Mn(`Provided AppCheck credentials for the app named "${this.appName}" are invalid. This usually indicates your app was not initialized correctly.`)}};var xp=class{constructor(e,t,i){this.appName_=e,this.firebaseOptions_=t,this.authProvider_=i,this.auth_=null,this.auth_=i.getImmediate({optional:!0}),this.auth_||i.onInit(s=>this.auth_=s)}getToken(e){return this.auth_?this.auth_.getToken(e).catch(t=>t&&t.code==="auth/token-not-initialized"?(tn("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(t)):new Promise((t,i)=>{setTimeout(()=>{this.auth_?this.getToken(e).then(t,i):t(null)},0)})}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then(t=>t.addAuthTokenListener(e))}removeTokenChangeListener(e){this.authProvider_.get().then(t=>t.removeAuthTokenListener(e))}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?e+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?e+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':e+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',Mn(e)}},ps=class{constructor(e){this.accessToken=e}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken)}removeTokenChangeListener(e){}notifyForInvalidToken(){}};ps.OWNER="owner";var Bh="5",Fy="v",ky="s",By="r",zy="f",Vy=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,Hy="ls",Gy="p",bp="ac",Wy="websocket",Xy="long_polling";var zh=class{constructor(e,t,i,s,r=!1,o="",a=!1,c=!1,l=null){this.secure=t,this.namespace=i,this.webSocketOnly=s,this.nodeAdmin=r,this.persistenceKey=o,this.includeNamespaceInQueryParams=a,this.isUsingEmulator=c,this.emulatorOptions=l,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=$s.get("host:"+e)||this._host}isCacheableHost(){return this.internalHost.substr(0,2)==="s-"}isCustomHost(){return this._domain!=="firebaseio.com"&&this._domain!=="firebaseio-demo.com"}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&$s.set("host:"+this._host,this.internalHost))}toString(){let e=this.toURLString();return this.persistenceKey&&(e+="<"+this.persistenceKey+">"),e}toURLString(){let e=this.secure?"https://":"http://",t=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return`${e}${this.host}/${t}`}};function BT(n){return n.host!==n.internalHost||n.isCustomHost()||n.includeNamespaceInQueryParams}function qy(n,e,t){ce(typeof e=="string","typeof type must == string"),ce(typeof t=="object","typeof params must == object");let i;if(e===Wy)i=(n.secure?"wss://":"ws://")+n.internalHost+"/.ws?";else if(e===Xy)i=(n.secure?"https://":"http://")+n.internalHost+"/.lp?";else throw new Error("Unknown connection type: "+e);BT(n)&&(t.ns=n.namespace);let s=[];return cn(t,(r,o)=>{s.push(r+"="+o)}),i+s.join("&")}var Sp=class{constructor(){this.counters_={}}incrementCounter(e,t=1){Wn(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=t}get(){return _0(this.counters_)}};var lp={},cp={};function fm(n){let e=n.toString();return lp[e]||(lp[e]=new Sp),lp[e]}function zT(n,e){let t=n.toString();return cp[t]||(cp[t]=e()),cp[t]}var Mp=class{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(e,t){this.closeAfterResponse=e,this.onClose=t,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(e,t){for(this.pendingResponses[e]=t;this.pendingResponses[this.currentResponseNum];){let i=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let s=0;s<i.length;++s)i[s]&&bo(()=>{this.onMessage_(i[s])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}};var ty="start",VT="close",HT="pLPCommand",GT="pRTLPCB",Yy="id",$y="pw",Jy="ser",WT="cb",XT="seg",qT="ts",YT="d",$T="dframe",Zy=1870,Ky=30,JT=Zy-Ky,ZT=25e3,KT=3e4,wp=class n{constructor(e,t,i,s,r,o,a){this.connId=e,this.repoInfo=t,this.applicationId=i,this.appCheckToken=s,this.authToken=r,this.transportSessionId=o,this.lastSessionId=a,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=Qa(e),this.stats_=fm(t),this.urlFn=c=>(this.appCheckToken&&(c[bp]=this.appCheckToken),qy(t,Xy,c))}open(e,t){this.curSegmentNum=0,this.onDisconnect_=t,this.myPacketOrderer=new Mp(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor(KT)),PT(()=>{if(this.isClosed_)return;this.scriptTagHolder=new Ep((...r)=>{let[o,a,c,l,h]=r;if(this.incrementIncomingBytes_(r),!!this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,o===ty)this.id=a,this.password=c;else if(o===VT)a?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(a,()=>{this.onClosed_()})):this.onClosed_();else throw new Error("Unrecognized command received: "+o)},(...r)=>{let[o,a]=r;this.incrementIncomingBytes_(r),this.myPacketOrderer.handleResponse(o,a)},()=>{this.onClosed_()},this.urlFn);let i={};i[ty]="t",i[Jy]=Math.floor(Math.random()*1e8),this.scriptTagHolder.uniqueCallbackIdentifier&&(i[WT]=this.scriptTagHolder.uniqueCallbackIdentifier),i[Fy]=Bh,this.transportSessionId&&(i[ky]=this.transportSessionId),this.lastSessionId&&(i[Hy]=this.lastSessionId),this.applicationId&&(i[Gy]=this.applicationId),this.appCheckToken&&(i[bp]=this.appCheckToken),typeof location<"u"&&location.hostname&&Vy.test(location.hostname)&&(i[By]=zy);let s=this.urlFn(i);this.log_("Connecting via long-poll to "+s),this.scriptTagHolder.addTag(s,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){n.forceAllow_=!0}static forceDisallow(){n.forceDisallow_=!0}static isAvailable(){return bi()?!1:n.forceAllow_?!0:!n.forceDisallow_&&typeof document<"u"&&document.createElement!=null&&!NT()&&!LT()}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_())}send(e){let t=Xt(e);this.bytesSent+=t.length,this.stats_.incrementCounter("bytes_sent",t.length);let i=Wf(t),s=Oy(i,JT);for(let r=0;r<s.length;r++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,s.length,s[r]),this.curSegmentNum++}addDisconnectPingFrame(e,t){if(bi())return;this.myDisconnFrame=document.createElement("iframe");let i={};i[$T]="t",i[Yy]=e,i[$y]=t,this.myDisconnFrame.src=this.urlFn(i),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(e){let t=Xt(e).length;this.bytesReceived+=t,this.stats_.incrementCounter("bytes_received",t)}},Ep=class n{constructor(e,t,i,s){if(this.onDisconnect=i,this.urlFn=s,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(Math.random()*1e8),this.sendNewPolls=!0,bi())this.commandCB=e,this.onMessageCB=t;else{this.uniqueCallbackIdentifier=Ny(),window[HT+this.uniqueCallbackIdentifier]=e,window[GT+this.uniqueCallbackIdentifier]=t,this.myIFrame=n.createIFrame_();let r="";this.myIFrame.src&&this.myIFrame.src.substr(0,11)==="javascript:"&&(r='<script>document.domain="'+document.domain+'";<\/script>');let o="<html><body>"+r+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(o),this.myIFrame.doc.close()}catch(a){tn("frame writing exception"),a.stack&&tn(a.stack),tn(a)}}}static createIFrame_(){let e=document.createElement("iframe");if(e.style.display="none",document.body){document.body.appendChild(e);try{e.contentWindow.document||tn("No IE domain setting required")}catch{let i=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+i+"';document.close();})())"}}else throw"Document body has not initialized. Wait to initialize Firebase until after the document is ready.";return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout(()=>{this.myIFrame!==null&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));let e=this.onDisconnect;e&&(this.onDisconnect=null,e())}startLongPoll(e,t){for(this.myID=e,this.myPW=t,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;let e={};e[Yy]=this.myID,e[$y]=this.myPW,e[Jy]=this.currentSerial;let t=this.urlFn(e),i="",s=0;for(;this.pendingSegs.length>0&&this.pendingSegs[0].d.length+Ky+i.length<=Zy;){let o=this.pendingSegs.shift();i=i+"&"+XT+s+"="+o.seg+"&"+qT+s+"="+o.ts+"&"+YT+s+"="+o.d,s++}return t=t+i,this.addLongPollTag_(t,this.currentSerial),!0}else return!1}enqueueSegment(e,t,i){this.pendingSegs.push({seg:e,ts:t,d:i}),this.alive&&this.newRequest_()}addLongPollTag_(e,t){this.outstandingRequests.add(t);let i=()=>{this.outstandingRequests.delete(t),this.newRequest_()},s=setTimeout(i,Math.floor(ZT)),r=()=>{clearTimeout(s),i()};this.addTag(e,r)}addTag(e,t){bi()?this.doNodeLongPoll(e,t):setTimeout(()=>{try{if(!this.sendNewPolls)return;let i=this.myIFrame.doc.createElement("script");i.type="text/javascript",i.async=!0,i.src=e,i.onload=i.onreadystatechange=function(){let s=i.readyState;(!s||s==="loaded"||s==="complete")&&(i.onload=i.onreadystatechange=null,i.parentNode&&i.parentNode.removeChild(i),t())},i.onerror=()=>{tn("Long-poll script failed to load: "+e),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(i)}catch{}},Math.floor(1))}};var jT=16384,QT=45e3,Vh=null;typeof MozWebSocket<"u"?Vh=MozWebSocket:typeof WebSocket<"u"&&(Vh=WebSocket);var qi=class n{constructor(e,t,i,s,r,o,a){this.connId=e,this.applicationId=i,this.appCheckToken=s,this.authToken=r,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=Qa(this.connId),this.stats_=fm(t),this.connURL=n.connectionURL_(t,o,a,s,i),this.nodeAdmin=t.nodeAdmin}static connectionURL_(e,t,i,s,r){let o={};return o[Fy]=Bh,!bi()&&typeof location<"u"&&location.hostname&&Vy.test(location.hostname)&&(o[By]=zy),t&&(o[ky]=t),i&&(o[Hy]=i),s&&(o[bp]=s),r&&(o[Gy]=r),qy(e,Wy,o)}open(e,t){this.onDisconnect=t,this.onMessage=e,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,$s.set("previous_websocket_failure",!0);try{let i;if(bi()){let s=this.nodeAdmin?"AdminNode":"Node";i={headers:{"User-Agent":`Firebase/${Bh}/${um}/${process.platform}/${s}`,"X-Firebase-GMPID":this.applicationId||""}},this.authToken&&(i.headers.Authorization=`Bearer ${this.authToken}`),this.appCheckToken&&(i.headers["X-Firebase-AppCheck"]=this.appCheckToken);let r=process.env,o=this.connURL.indexOf("wss://")===0?r.HTTPS_PROXY||r.https_proxy:r.HTTP_PROXY||r.http_proxy;o&&(i.proxy={origin:o})}this.mySock=new Vh(this.connURL,[],i)}catch(i){this.log_("Error instantiating WebSocket.");let s=i.message||i.data;s&&this.log_(s),this.onClosed_();return}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_()},this.mySock.onmessage=i=>{this.handleIncomingFrame(i)},this.mySock.onerror=i=>{this.log_("WebSocket error.  Closing connection.");let s=i.message||i.data;s&&this.log_(s),this.onClosed_()}}start(){}static forceDisallow(){n.forceDisallow_=!0}static isAvailable(){let e=!1;if(typeof navigator<"u"&&navigator.userAgent){let t=/Android ([0-9]{0,}\.[0-9]{0,})/,i=navigator.userAgent.match(t);i&&i.length>1&&parseFloat(i[1])<4.4&&(e=!0)}return!e&&Vh!==null&&!n.forceDisallow_}static previouslyFailed(){return $s.isInMemoryStorage||$s.get("previous_websocket_failure")===!0}markConnectionHealthy(){$s.remove("previous_websocket_failure")}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){let t=this.frames.join("");this.frames=null;let i=so(t);this.onMessage(i)}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[]}extractFrameCount_(e){if(ce(this.frames===null,"We already have a frame buffer"),e.length<=6){let t=Number(e);if(!isNaN(t))return this.handleNewFrameCount_(t),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(this.mySock===null)return;let t=e.data;if(this.bytesReceived+=t.length,this.stats_.incrementCounter("bytes_received",t.length),this.resetKeepAlive(),this.frames!==null)this.appendFrame_(t);else{let i=this.extractFrameCount_(t);i!==null&&this.appendFrame_(i)}}send(e){this.resetKeepAlive();let t=Xt(e);this.bytesSent+=t.length,this.stats_.incrementCounter("bytes_sent",t.length);let i=Oy(t,jT);i.length>1&&this.sendString_(String(i.length));for(let s=0;s<i.length;s++)this.sendString_(i[s])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive()},Math.floor(QT))}sendString_(e){try{this.mySock.send(e)}catch(t){this.log_("Exception thrown from WebSocket.send():",t.message||t.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0)}}};qi.responsesRequiredToBeHealthy=2;qi.healthyTimeout=3e4;var Hh=class n{static get ALL_TRANSPORTS(){return[wp,qi]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}constructor(e){this.initTransports_(e)}initTransports_(e){let t=qi&&qi.isAvailable(),i=t&&!qi.previouslyFailed();if(e.webSocketOnly&&(t||Mn("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),i=!0),i)this.transports_=[qi];else{let s=this.transports_=[];for(let r of n.ALL_TRANSPORTS)r&&r.isAvailable()&&s.push(r);n.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}};Hh.globalTransportInitialized_=!1;var eA=6e4,tA=5e3,nA=10*1024,iA=100*1024,hp="t",ny="d",sA="s",iy="r",rA="e",sy="o",ry="a",oy="n",ay="p",oA="h",Tp=class{constructor(e,t,i,s,r,o,a,c,l,h){this.id=e,this.repoInfo_=t,this.applicationId_=i,this.appCheckToken_=s,this.authToken_=r,this.onMessage_=o,this.onReady_=a,this.onDisconnect_=c,this.onKill_=l,this.lastSessionId=h,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=Qa("c:"+this.id+":"),this.transportManager_=new Hh(t),this.log_("Connection created"),this.start_()}start_(){let e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;let t=this.connReceiver_(this.conn_),i=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(t,i)},Math.floor(0));let s=e.healthyTimeout||0;s>0&&(this.healthyTimeout_=Va(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>iA?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>nA?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()))},Math.floor(s)))}nextTransportId_(){return"c:"+this.id+":"+this.connectionCount++}disconnReceiver_(e){return t=>{e===this.conn_?this.onConnectionLost_(t):e===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection")}}connReceiver_(e){return t=>{this.state_!==2&&(e===this.rx_?this.onPrimaryMessageReceived_(t):e===this.secondaryConn_?this.onSecondaryMessageReceived_(t):this.log_("message on old connection"))}}sendRequest(e){let t={t:"d",d:e};this.sendData_(t)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(e){if(hp in e){let t=e[hp];t===ry?this.upgradeIfSecondaryHealthy_():t===iy?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),(this.tx_===this.secondaryConn_||this.rx_===this.secondaryConn_)&&this.close()):t===sy&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(e){let t=Fa("t",e),i=Fa("d",e);if(t==="c")this.onSecondaryControl_(i);else if(t==="d")this.pendingDataMessages.push(i);else throw new Error("Unknown protocol layer: "+t)}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:ay,d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:ry,d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:oy,d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(e){let t=Fa("t",e),i=Fa("d",e);t==="c"?this.onControl_(i):t==="d"&&this.onDataMessage_(i)}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(e){let t=Fa(hp,e);if(ny in e){let i=e[ny];if(t===oA){let s={...i};this.repoInfo_.isUsingEmulator&&(s.h=this.repoInfo_.host),this.onHandshake_(s)}else if(t===oy){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let s=0;s<this.pendingDataMessages.length;++s)this.onDataMessage_(this.pendingDataMessages[s]);this.pendingDataMessages=[],this.tryCleanupConnection()}else t===sA?this.onConnectionShutdown_(i):t===iy?this.onReset_(i):t===rA?yp("Server Error: "+i):t===sy?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):yp("Unknown control packet command: "+t)}}onHandshake_(e){let t=e.ts,i=e.v,s=e.h;this.sessionId=e.s,this.repoInfo_.host=s,this.state_===0&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,t),Bh!==i&&Mn("Protocol version mismatch detected"),this.tryStartUpgrade_())}tryStartUpgrade_(){let e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e)}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;let t=this.connReceiver_(this.secondaryConn_),i=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(t,i),Va(()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close())},Math.floor(eA))}onReset_(e){this.log_("Reset packet received.  New host: "+e),this.repoInfo_.host=e,this.state_===1?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(e,t){this.log_("Realtime connection established."),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(t,this.sessionId),this.onReady_=null),this.primaryResponsesRequired_===0?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):Va(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor(tA))}sendPingOnPrimaryIfNecessary_(){!this.isHealthy_&&this.state_===1&&(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:ay,d:{}}}))}onSecondaryConnectionLost_(){let e=this.secondaryConn_;this.secondaryConn_=null,(this.tx_===e||this.rx_===e)&&this.close()}onConnectionLost_(e){this.conn_=null,!e&&this.state_===0?(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&($s.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)):this.state_===1&&this.log_("Realtime connection lost."),this.close()}onConnectionShutdown_(e){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(e){if(this.state_!==1)throw"Connection is not connected";this.tx_.send(e)}close(){this.state_!==2&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}};var Gh=class{put(e,t,i,s){}merge(e,t,i,s){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,t,i){}onDisconnectMerge(e,t,i){}onDisconnectCancel(e,t){}reportStats(e){}};var Wh=class{constructor(e){this.allowedEvents_=e,this.listeners_={},ce(Array.isArray(e)&&e.length>0,"Requires a non-empty array")}trigger(e,...t){if(Array.isArray(this.listeners_[e])){let i=[...this.listeners_[e]];for(let s=0;s<i.length;s++)i[s].callback.apply(i[s].context,t)}}on(e,t,i){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:t,context:i});let s=this.getInitialEvent(e);s&&t.apply(i,s)}off(e,t,i){this.validateEventType_(e);let s=this.listeners_[e]||[];for(let r=0;r<s.length;r++)if(s[r].callback===t&&(!i||i===s[r].context)){s.splice(r,1);return}}validateEventType_(e){ce(this.allowedEvents_.find(t=>t===e),"Unknown event: "+e)}};var Xh=class n extends Wh{static getInstance(){return new n}constructor(){super(["online"]),this.online_=!0,typeof window<"u"&&typeof window.addEventListener<"u"&&!qf()&&(window.addEventListener("online",()=>{this.online_||(this.online_=!0,this.trigger("online",!0))},!1),window.addEventListener("offline",()=>{this.online_&&(this.online_=!1,this.trigger("online",!1))},!1))}getInitialEvent(e){return ce(e==="online","Unknown event type: "+e),[this.online_]}currentlyOnline(){return this.online_}};var ly=32,cy=768,ut=class{constructor(e,t){if(t===void 0){this.pieces_=e.split("/");let i=0;for(let s=0;s<this.pieces_.length;s++)this.pieces_[s].length>0&&(this.pieces_[i]=this.pieces_[s],i++);this.pieces_.length=i,this.pieceNum_=0}else this.pieces_=e,this.pieceNum_=t}toString(){let e="";for(let t=this.pieceNum_;t<this.pieces_.length;t++)this.pieces_[t]!==""&&(e+="/"+this.pieces_[t]);return e||"/"}};function ht(){return new ut("")}function et(n){return n.pieceNum_>=n.pieces_.length?null:n.pieces_[n.pieceNum_]}function _s(n){return n.pieces_.length-n.pieceNum_}function bt(n){let e=n.pieceNum_;return e<n.pieces_.length&&e++,new ut(n.pieces_,e)}function pm(n){return n.pieceNum_<n.pieces_.length?n.pieces_[n.pieces_.length-1]:null}function aA(n){let e="";for(let t=n.pieceNum_;t<n.pieces_.length;t++)n.pieces_[t]!==""&&(e+="/"+encodeURIComponent(String(n.pieces_[t])));return e||"/"}function Xa(n,e=0){return n.pieces_.slice(n.pieceNum_+e)}function jy(n){if(n.pieceNum_>=n.pieces_.length)return null;let e=[];for(let t=n.pieceNum_;t<n.pieces_.length-1;t++)e.push(n.pieces_[t]);return new ut(e,0)}function Vt(n,e){let t=[];for(let i=n.pieceNum_;i<n.pieces_.length;i++)t.push(n.pieces_[i]);if(e instanceof ut)for(let i=e.pieceNum_;i<e.pieces_.length;i++)t.push(e.pieces_[i]);else{let i=e.split("/");for(let s=0;s<i.length;s++)i[s].length>0&&t.push(i[s])}return new ut(t,0)}function tt(n){return n.pieceNum_>=n.pieces_.length}function _n(n,e){let t=et(n),i=et(e);if(t===null)return e;if(t===i)return _n(bt(n),bt(e));throw new Error("INTERNAL ERROR: innerPath ("+e+") is not within outerPath ("+n+")")}function lA(n,e){let t=Xa(n,0),i=Xa(e,0);for(let s=0;s<t.length&&s<i.length;s++){let r=er(t[s],i[s]);if(r!==0)return r}return t.length===i.length?0:t.length<i.length?-1:1}function mm(n,e){if(_s(n)!==_s(e))return!1;for(let t=n.pieceNum_,i=e.pieceNum_;t<=n.pieces_.length;t++,i++)if(n.pieces_[t]!==e.pieces_[i])return!1;return!0}function Xn(n,e){let t=n.pieceNum_,i=e.pieceNum_;if(_s(n)>_s(e))return!1;for(;t<n.pieces_.length;){if(n.pieces_[t]!==e.pieces_[i])return!1;++t,++i}return!0}var Ap=class{constructor(e,t){this.errorPrefix_=t,this.parts_=Xa(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let i=0;i<this.parts_.length;i++)this.byteLength_+=Na(this.parts_[i]);Qy(this)}};function cA(n,e){n.parts_.length>0&&(n.byteLength_+=1),n.parts_.push(e),n.byteLength_+=Na(e),Qy(n)}function hA(n){let e=n.parts_.pop();n.byteLength_-=Na(e),n.parts_.length>0&&(n.byteLength_-=1)}function Qy(n){if(n.byteLength_>cy)throw new Error(n.errorPrefix_+"has a key path longer than "+cy+" bytes ("+n.byteLength_+").");if(n.parts_.length>ly)throw new Error(n.errorPrefix_+"path specified exceeds the maximum depth that can be written ("+ly+") or object contains a cycle "+Ys(n))}function Ys(n){return n.parts_.length===0?"":"in property '"+n.parts_.join(".")+"'"}var Cp=class n extends Wh{static getInstance(){return new n}constructor(){super(["visible"]);let e,t;typeof document<"u"&&typeof document.addEventListener<"u"&&(typeof document.hidden<"u"?(t="visibilitychange",e="hidden"):typeof document.mozHidden<"u"?(t="mozvisibilitychange",e="mozHidden"):typeof document.msHidden<"u"?(t="msvisibilitychange",e="msHidden"):typeof document.webkitHidden<"u"&&(t="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,t&&document.addEventListener(t,()=>{let i=!document[e];i!==this.visible_&&(this.visible_=i,this.trigger("visible",i))},!1)}getInitialEvent(e){return ce(e==="visible","Unknown event type: "+e),[this.visible_]}};var ka=1e3,uA=300*1e3,hy=30*1e3,dA=1.3,fA=3e4,pA="server_kill",uy=3,js=class n extends Gh{constructor(e,t,i,s,r,o,a,c){if(super(),this.repoInfo_=e,this.applicationId_=t,this.onDataUpdate_=i,this.onConnectStatus_=s,this.onServerInfoUpdate_=r,this.authTokenProvider_=o,this.appCheckTokenProvider_=a,this.authOverride_=c,this.id=n.nextPersistentConnectionId_++,this.log_=Qa("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=ka,this.maxReconnectDelay_=uA,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,c&&!bi())throw new Error("Auth override specified in options, but not supported on non Node.js platforms");Cp.getInstance().on("visible",this.onVisible_,this),e.host.indexOf("fblocal")===-1&&Xh.getInstance().on("online",this.onOnline_,this)}sendRequest(e,t,i){let s=++this.requestNumber_,r={r:s,a:e,b:t};this.log_(Xt(r)),ce(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(r),i&&(this.requestCBHash_[s]=i)}get(e){this.initConnection_();let t=new Sn,s={action:"g",request:{p:e._path.toString(),q:e._queryObject},onComplete:o=>{let a=o.d;o.s==="ok"?t.resolve(a):t.reject(a)}};this.outstandingGets_.push(s),this.outstandingGetCount_++;let r=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(r),t.promise}listen(e,t,i,s){this.initConnection_();let r=e._queryIdentifier,o=e._path.toString();this.log_("Listen called for "+o+" "+r),this.listens.has(o)||this.listens.set(o,new Map),ce(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"listen() called for non-default but complete query"),ce(!this.listens.get(o).has(r),"listen() called twice for same path/queryId.");let a={onComplete:s,hashFn:t,query:e,tag:i};this.listens.get(o).set(r,a),this.connected_&&this.sendListen_(a)}sendGet_(e){let t=this.outstandingGets_[e];this.sendRequest("g",t.request,i=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,this.outstandingGetCount_===0&&(this.outstandingGets_=[]),t.onComplete&&t.onComplete(i)})}sendListen_(e){let t=e.query,i=t._path.toString(),s=t._queryIdentifier;this.log_("Listen on "+i+" for "+s);let r={p:i},o="q";e.tag&&(r.q=t._queryObject,r.t=e.tag),r.h=e.hashFn(),this.sendRequest(o,r,a=>{let c=a.d,l=a.s;n.warnOnListenWarnings_(c,t),(this.listens.get(i)&&this.listens.get(i).get(s))===e&&(this.log_("listen response",a),l!=="ok"&&this.removeListen_(i,s),e.onComplete&&e.onComplete(l,c))})}static warnOnListenWarnings_(e,t){if(e&&typeof e=="object"&&Wn(e,"w")){let i=us(e,"w");if(Array.isArray(i)&&~i.indexOf("no_index")){let s='".indexOn": "'+t._queryParams.getIndex().toString()+'"',r=t._path.toString();Mn(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${s} at ${r} to your security rules for better performance.`)}}}refreshAuthToken(e){this.authToken_=e,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(e)}reduceReconnectDelayIfAdminCredential_(e){(e&&e.length===40||A0(e))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=hy)}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){let e=this.authToken_,t=T0(e)?"auth":"gauth",i={cred:e};this.authOverride_===null?i.noauth=!0:typeof this.authOverride_=="object"&&(i.authvar=this.authOverride_),this.sendRequest(t,i,s=>{let r=s.s,o=s.d||"error";this.authToken_===e&&(r==="ok"?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(r,o))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},e=>{let t=e.s,i=e.d||"error";t==="ok"?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(t,i)})}unlisten(e,t){let i=e._path.toString(),s=e._queryIdentifier;this.log_("Unlisten called for "+i+" "+s),ce(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"unlisten() called for non-default but complete query"),this.removeListen_(i,s)&&this.connected_&&this.sendUnlisten_(i,s,e._queryObject,t)}sendUnlisten_(e,t,i,s){this.log_("Unlisten on "+e+" for "+t);let r={p:e},o="n";s&&(r.q=i,r.t=s),this.sendRequest(o,r)}onDisconnectPut(e,t,i){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",e,t,i):this.onDisconnectRequestQueue_.push({pathString:e,action:"o",data:t,onComplete:i})}onDisconnectMerge(e,t,i){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",e,t,i):this.onDisconnectRequestQueue_.push({pathString:e,action:"om",data:t,onComplete:i})}onDisconnectCancel(e,t){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",e,null,t):this.onDisconnectRequestQueue_.push({pathString:e,action:"oc",data:null,onComplete:t})}sendOnDisconnect_(e,t,i,s){let r={p:t,d:i};this.log_("onDisconnect "+e,r),this.sendRequest(e,r,o=>{s&&setTimeout(()=>{s(o.s,o.d)},Math.floor(0))})}put(e,t,i,s){this.putInternal("p",e,t,i,s)}merge(e,t,i,s){this.putInternal("m",e,t,i,s)}putInternal(e,t,i,s,r){this.initConnection_();let o={p:t,d:i};r!==void 0&&(o.h=r),this.outstandingPuts_.push({action:e,request:o,onComplete:s}),this.outstandingPutCount_++;let a=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(a):this.log_("Buffering put: "+t)}sendPut_(e){let t=this.outstandingPuts_[e].action,i=this.outstandingPuts_[e].request,s=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(t,i,r=>{this.log_(t+" response",r),delete this.outstandingPuts_[e],this.outstandingPutCount_--,this.outstandingPutCount_===0&&(this.outstandingPuts_=[]),s&&s(r.s,r.d)})}reportStats(e){if(this.connected_){let t={c:e};this.log_("reportStats",t),this.sendRequest("s",t,i=>{if(i.s!=="ok"){let r=i.d;this.log_("reportStats","Error sending stats: "+r)}})}}onDataMessage_(e){if("r"in e){this.log_("from server: "+Xt(e));let t=e.r,i=this.requestCBHash_[t];i&&(delete this.requestCBHash_[t],i(e.b))}else{if("error"in e)throw"A server-side error has occurred: "+e.error;"a"in e&&this.onDataPush_(e.a,e.b)}}onDataPush_(e,t){this.log_("handleServerMessage",e,t),e==="d"?this.onDataUpdate_(t.p,t.d,!1,t.t):e==="m"?this.onDataUpdate_(t.p,t.d,!0,t.t):e==="c"?this.onListenRevoked_(t.p,t.q):e==="ac"?this.onAuthRevoked_(t.s,t.d):e==="apc"?this.onAppCheckRevoked_(t.s,t.d):e==="sd"?this.onSecurityDebugPacket_(t):yp("Unrecognized action received from server: "+Xt(e)+`
Are you using the latest client?`)}onReady_(e,t){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=new Date().getTime(),this.handleTimestamp_(e),this.lastSessionId=t,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(e){ce(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(e))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=ka,this.realtime_||this.scheduleConnect_(0)),this.visible_=e}onOnline_(e){e?(this.log_("Browser went online."),this.reconnectDelay_=ka,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){this.visible_?this.lastConnectionEstablishedTime_&&(new Date().getTime()-this.lastConnectionEstablishedTime_>fA&&(this.reconnectDelay_=ka),this.lastConnectionEstablishedTime_=null):(this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=new Date().getTime());let e=Math.max(0,new Date().getTime()-this.lastConnectionAttemptTime_),t=Math.max(0,this.reconnectDelay_-e);t=Math.random()*t,this.log_("Trying to reconnect in "+t+"ms"),this.scheduleConnect_(t),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,this.reconnectDelay_*dA)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=new Date().getTime(),this.lastConnectionEstablishedTime_=null;let e=this.onDataMessage_.bind(this),t=this.onReady_.bind(this),i=this.onRealtimeDisconnect_.bind(this),s=this.id+":"+n.nextConnectionId_++,r=this.lastSessionId,o=!1,a=null,c=function(){a?a.close():(o=!0,i())},l=function(u){ce(a,"sendRequest call when we're not connected not allowed."),a.sendRequest(u)};this.realtime_={close:c,sendRequest:l};let h=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{let[u,d]=await Promise.all([this.authTokenProvider_.getToken(h),this.appCheckTokenProvider_.getToken(h)]);o?tn("getToken() completed but was canceled"):(tn("getToken() completed. Creating connection."),this.authToken_=u&&u.accessToken,this.appCheckToken_=d&&d.token,a=new Tp(s,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,t,i,f=>{Mn(f+" ("+this.repoInfo_.toString()+")"),this.interrupt(pA)},r))}catch(u){this.log_("Failed to get token: "+u),o||(this.repoInfo_.nodeAdmin&&Mn(u),c())}}}interrupt(e){tn("Interrupting connection for reason: "+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(e){tn("Resuming connection for reason: "+e),delete this.interruptReasons_[e],Lh(this.interruptReasons_)&&(this.reconnectDelay_=ka,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(e){let t=e-new Date().getTime();this.onServerInfoUpdate_({serverTimeOffset:t})}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){let t=this.outstandingPuts_[e];t&&"h"in t.request&&t.queued&&(t.onComplete&&t.onComplete("disconnect"),delete this.outstandingPuts_[e],this.outstandingPutCount_--)}this.outstandingPutCount_===0&&(this.outstandingPuts_=[])}onListenRevoked_(e,t){let i;t?i=t.map(r=>dm(r)).join("$"):i="default";let s=this.removeListen_(e,i);s&&s.onComplete&&s.onComplete("permission_denied")}removeListen_(e,t){let i=new ut(e).toString(),s;if(this.listens.has(i)){let r=this.listens.get(i);s=r.get(t),r.delete(t),r.size===0&&this.listens.delete(i)}else s=void 0;return s}onAuthRevoked_(e,t){tn("Auth token revoked: "+e+"/"+t),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),(e==="invalid_token"||e==="permission_denied")&&(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=uy&&(this.reconnectDelay_=hy,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(e,t){tn("App check token revoked: "+e+"/"+t),this.appCheckToken_=null,this.forceTokenRefresh_=!0,(e==="invalid_token"||e==="permission_denied")&&(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=uy&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):"msg"in e&&console.log("FIREBASE: "+e.msg.replace(`
`,`
FIREBASE: `))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(let e of this.listens.values())for(let t of e.values())this.sendListen_(t);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){let e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete)}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e)}sendConnectStats_(){let e={},t="js";bi()&&(this.repoInfo_.nodeAdmin?t="admin_node":t="node"),e["sdk."+t+"."+um.replace(/\./g,"-")]=1,qf()?e["framework.cordova"]=1:S0()&&(e["framework.reactnative"]=1),this.reportStats(e)}shouldReconnect_(){let e=Xh.getInstance().currentlyOnline();return Lh(this.interruptReasons_)&&e}};js.nextPersistentConnectionId_=0;js.nextConnectionId_=0;var nt=class n{constructor(e,t){this.name=e,this.node=t}static Wrap(e,t){return new n(e,t)}};var fo=class{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,t){let i=new nt(uo,e),s=new nt(uo,t);return this.compare(i,s)!==0}minPost(){return nt.MIN}};var kh,qh=class extends fo{static get __EMPTY_NODE(){return kh}static set __EMPTY_NODE(e){kh=e}compare(e,t){return er(e.name,t.name)}isDefinedOn(e){throw Ws("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(e,t){return!1}minPost(){return nt.MIN}maxPost(){return new nt(Ks,kh)}makePost(e,t){return ce(typeof e=="string","KeyIndex indexValue must always be a string."),new nt(e,kh)}toString(){return".key"}},ho=new qh;var lo=class{constructor(e,t,i,s,r=null){this.isReverse_=s,this.resultGenerator_=r,this.nodeStack_=[];let o=1;for(;!e.isEmpty();)if(e=e,o=t?i(e.key,t):1,s&&(o*=-1),o<0)this.isReverse_?e=e.left:e=e.right;else if(o===0){this.nodeStack_.push(e);break}else this.nodeStack_.push(e),this.isReverse_?e=e.right:e=e.left}getNext(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_.pop(),t;if(this.resultGenerator_?t=this.resultGenerator_(e.key,e.value):t={key:e.key,value:e.value},this.isReverse_)for(e=e.left;!e.isEmpty();)this.nodeStack_.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack_.push(e),e=e.left;return t}hasNext(){return this.nodeStack_.length>0}peek(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}},gn=class n{constructor(e,t,i,s,r){this.key=e,this.value=t,this.color=i??n.RED,this.left=s??qn.EMPTY_NODE,this.right=r??qn.EMPTY_NODE}copy(e,t,i,s,r){return new n(e??this.key,t??this.value,i??this.color,s??this.left,r??this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,i){let s=this,r=i(e,s.key);return r<0?s=s.copy(null,null,null,s.left.insert(e,t,i),null):r===0?s=s.copy(null,t,null,null,null):s=s.copy(null,null,null,null,s.right.insert(e,t,i)),s.fixUp_()}removeMin_(){if(this.left.isEmpty())return qn.EMPTY_NODE;let e=this;return!e.left.isRed_()&&!e.left.left.isRed_()&&(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,t){let i,s;if(i=this,t(e,i.key)<0)!i.left.isEmpty()&&!i.left.isRed_()&&!i.left.left.isRed_()&&(i=i.moveRedLeft_()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed_()&&(i=i.rotateRight_()),!i.right.isEmpty()&&!i.right.isRed_()&&!i.right.left.isRed_()&&(i=i.moveRedRight_()),t(e,i.key)===0){if(i.right.isEmpty())return qn.EMPTY_NODE;s=i.right.min_(),i=i.copy(s.key,s.value,null,null,i.right.removeMin_())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth_(){let e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");let e=this.left.check_();if(e!==this.right.check_())throw new Error("Black depths differ");return e+(this.isRed_()?0:1)}};gn.RED=!0;gn.BLACK=!1;var Rp=class{copy(e,t,i,s,r){return this}insert(e,t,i){return new gn(e,t,null)}remove(e,t){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}},qn=class n{constructor(e,t=n.EMPTY_NODE){this.comparator_=e,this.root_=t}insert(e,t){return new n(this.comparator_,this.root_.insert(e,t,this.comparator_).copy(null,null,gn.BLACK,null,null))}remove(e){return new n(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,gn.BLACK,null,null))}get(e){let t,i=this.root_;for(;!i.isEmpty();){if(t=this.comparator_(e,i.key),t===0)return i.value;t<0?i=i.left:t>0&&(i=i.right)}return null}getPredecessorKey(e){let t,i=this.root_,s=null;for(;!i.isEmpty();)if(t=this.comparator_(e,i.key),t===0){if(i.left.isEmpty())return s?s.key:null;for(i=i.left;!i.right.isEmpty();)i=i.right;return i.key}else t<0?i=i.left:t>0&&(s=i,i=i.right);throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new lo(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,t){return new lo(this.root_,e,this.comparator_,!1,t)}getReverseIteratorFrom(e,t){return new lo(this.root_,e,this.comparator_,!0,t)}getReverseIterator(e){return new lo(this.root_,null,this.comparator_,!0,e)}};qn.EMPTY_NODE=new Rp;function mA(n,e){return er(n.name,e.name)}function gm(n,e){return er(n,e)}var Ip;function gA(n){Ip=n}var ev=function(n){return typeof n=="number"?"number:"+Uy(n):"string:"+n},tv=function(n){if(n.isLeafNode()){let e=n.val();ce(typeof e=="string"||typeof e=="number"||typeof e=="object"&&Wn(e,".sv"),"Priority must be a string or number.")}else ce(n===Ip||n.isEmpty(),"priority of unexpected type.");ce(n===Ip||n.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};var dy,$i=class n{static set __childrenNodeConstructor(e){dy=e}static get __childrenNodeConstructor(){return dy}constructor(e,t=n.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=t,this.lazyHash_=null,ce(this.value_!==void 0&&this.value_!==null,"LeafNode shouldn't be created with null/undefined value."),tv(this.priorityNode_)}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(e){return new n(this.value_,e)}getImmediateChild(e){return e===".priority"?this.priorityNode_:n.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return tt(e)?this:et(e)===".priority"?this.priorityNode_:n.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(e,t){return null}updateImmediateChild(e,t){return e===".priority"?this.updatePriority(t):t.isEmpty()&&e!==".priority"?this:n.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,t).updatePriority(this.priorityNode_)}updateChild(e,t){let i=et(e);return i===null?t:t.isEmpty()&&i!==".priority"?this:(ce(i!==".priority"||_s(e)===1,".priority must be the last token in a path"),this.updateImmediateChild(i,n.__childrenNodeConstructor.EMPTY_NODE.updateChild(bt(e),t)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(e,t){return!1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(this.lazyHash_===null){let e="";this.priorityNode_.isEmpty()||(e+="priority:"+ev(this.priorityNode_.val())+":");let t=typeof this.value_;e+=t+":",t==="number"?e+=Uy(this.value_):e+=this.value_,this.lazyHash_=Ly(e)}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===n.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof n.__childrenNodeConstructor?-1:(ce(e.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(e))}compareToLeafNode_(e){let t=typeof e.value_,i=typeof this.value_,s=n.VALUE_TYPE_ORDER.indexOf(t),r=n.VALUE_TYPE_ORDER.indexOf(i);return ce(s>=0,"Unknown leaf type: "+t),ce(r>=0,"Unknown leaf type: "+i),s===r?i==="object"?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:r-s}withIndex(){return this}isIndexed(){return!0}equals(e){if(e===this)return!0;if(e.isLeafNode()){let t=e;return this.value_===t.value_&&this.priorityNode_.equals(t.priorityNode_)}else return!1}};$i.VALUE_TYPE_ORDER=["object","boolean","number","string"];var nv,iv;function _A(n){nv=n}function yA(n){iv=n}var Pp=class extends fo{compare(e,t){let i=e.node.getPriority(),s=t.node.getPriority(),r=i.compareTo(s);return r===0?er(e.name,t.name):r}isDefinedOn(e){return!e.getPriority().isEmpty()}indexedValueChanged(e,t){return!e.getPriority().equals(t.getPriority())}minPost(){return nt.MIN}maxPost(){return new nt(Ks,new $i("[PRIORITY-POST]",iv))}makePost(e,t){let i=nv(e);return new nt(t,new $i("[PRIORITY-POST]",i))}toString(){return".priority"}},Dt=new Pp;var vA=Math.log(2),Dp=class{constructor(e){let t=r=>parseInt(Math.log(r)/vA,10),i=r=>parseInt(Array(r+1).join("1"),2);this.count=t(e+1),this.current_=this.count-1;let s=i(this.count);this.bits_=e+1&s}nextBitIsOne(){let e=!(this.bits_&1<<this.current_);return this.current_--,e}},Yh=function(n,e,t,i){n.sort(e);let s=function(c,l){let h=l-c,u,d;if(h===0)return null;if(h===1)return u=n[c],d=t?t(u):u,new gn(d,u.node,gn.BLACK,null,null);{let f=parseInt(h/2,10)+c,m=s(c,f),_=s(f+1,l);return u=n[f],d=t?t(u):u,new gn(d,u.node,gn.BLACK,m,_)}},r=function(c){let l=null,h=null,u=n.length,d=function(m,_){let g=u-m,p=u;u-=m;let b=s(g+1,p),x=n[g],S=t?t(x):x;f(new gn(S,x.node,_,null,b))},f=function(m){l?(l.left=m,l=m):(h=m,l=m)};for(let m=0;m<c.count;++m){let _=c.nextBitIsOne(),g=Math.pow(2,c.count-(m+1));_?d(g,gn.BLACK):(d(g,gn.BLACK),d(g,gn.RED))}return h},o=new Dp(n.length),a=r(o);return new qn(i||e,a)};var up,ao={},po=class n{static get Default(){return ce(ao&&Dt,"ChildrenNode.ts has not been loaded"),up=up||new n({".priority":ao},{".priority":Dt}),up}constructor(e,t){this.indexes_=e,this.indexSet_=t}get(e){let t=us(this.indexes_,e);if(!t)throw new Error("No index defined for "+e);return t instanceof qn?t:null}hasIndex(e){return Wn(this.indexSet_,e.toString())}addIndex(e,t){ce(e!==ho,"KeyIndex always exists and isn't meant to be added to the IndexMap.");let i=[],s=!1,r=t.getIterator(nt.Wrap),o=r.getNext();for(;o;)s=s||e.isDefinedOn(o.node),i.push(o),o=r.getNext();let a;s?a=Yh(i,e.getCompare()):a=ao;let c=e.toString(),l={...this.indexSet_};l[c]=e;let h={...this.indexes_};return h[c]=a,new n(h,l)}addToIndexes(e,t){let i=Da(this.indexes_,(s,r)=>{let o=us(this.indexSet_,r);if(ce(o,"Missing index implementation for "+r),s===ao)if(o.isDefinedOn(e.node)){let a=[],c=t.getIterator(nt.Wrap),l=c.getNext();for(;l;)l.name!==e.name&&a.push(l),l=c.getNext();return a.push(e),Yh(a,o.getCompare())}else return ao;else{let a=t.get(e.name),c=s;return a&&(c=c.remove(new nt(e.name,a))),c.insert(e,e.node)}});return new n(i,this.indexSet_)}removeFromIndexes(e,t){let i=Da(this.indexes_,s=>{if(s===ao)return s;{let r=t.get(e.name);return r?s.remove(new nt(e.name,r)):s}});return new n(i,this.indexSet_)}};var Ba,He=class n{static get EMPTY_NODE(){return Ba||(Ba=new n(new qn(gm),null,po.Default))}constructor(e,t,i){this.children_=e,this.priorityNode_=t,this.indexMap_=i,this.lazyHash_=null,this.priorityNode_&&tv(this.priorityNode_),this.children_.isEmpty()&&ce(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority")}isLeafNode(){return!1}getPriority(){return this.priorityNode_||Ba}updatePriority(e){return this.children_.isEmpty()?this:new n(this.children_,e,this.indexMap_)}getImmediateChild(e){if(e===".priority")return this.getPriority();{let t=this.children_.get(e);return t===null?Ba:t}}getChild(e){let t=et(e);return t===null?this:this.getImmediateChild(t).getChild(bt(e))}hasChild(e){return this.children_.get(e)!==null}updateImmediateChild(e,t){if(ce(t,"We should always be passing snapshot nodes"),e===".priority")return this.updatePriority(t);{let i=new nt(e,t),s,r;t.isEmpty()?(s=this.children_.remove(e),r=this.indexMap_.removeFromIndexes(i,this.children_)):(s=this.children_.insert(e,t),r=this.indexMap_.addToIndexes(i,this.children_));let o=s.isEmpty()?Ba:this.priorityNode_;return new n(s,o,r)}}updateChild(e,t){let i=et(e);if(i===null)return t;{ce(et(e)!==".priority"||_s(e)===1,".priority must be the last token in a path");let s=this.getImmediateChild(i).updateChild(bt(e),t);return this.updateImmediateChild(i,s)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;let t={},i=0,s=0,r=!0;if(this.forEachChild(Dt,(o,a)=>{t[o]=a.val(e),i++,r&&n.INTEGER_REGEXP_.test(o)?s=Math.max(s,Number(o)):r=!1}),!e&&r&&s<2*i){let o=[];for(let a in t)o[a]=t[a];return o}else return e&&!this.getPriority().isEmpty()&&(t[".priority"]=this.getPriority().val()),t}hash(){if(this.lazyHash_===null){let e="";this.getPriority().isEmpty()||(e+="priority:"+ev(this.getPriority().val())+":"),this.forEachChild(Dt,(t,i)=>{let s=i.hash();s!==""&&(e+=":"+t+":"+s)}),this.lazyHash_=e===""?"":Ly(e)}return this.lazyHash_}getPredecessorChildName(e,t,i){let s=this.resolveIndex_(i);if(s){let r=s.getPredecessorKey(new nt(e,t));return r?r.name:null}else return this.children_.getPredecessorKey(e)}getFirstChildName(e){let t=this.resolveIndex_(e);if(t){let i=t.minKey();return i&&i.name}else return this.children_.minKey()}getFirstChild(e){let t=this.getFirstChildName(e);return t?new nt(t,this.children_.get(t)):null}getLastChildName(e){let t=this.resolveIndex_(e);if(t){let i=t.maxKey();return i&&i.name}else return this.children_.maxKey()}getLastChild(e){let t=this.getLastChildName(e);return t?new nt(t,this.children_.get(t)):null}forEachChild(e,t){let i=this.resolveIndex_(e);return i?i.inorderTraversal(s=>t(s.name,s.node)):this.children_.inorderTraversal(t)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,t){let i=this.resolveIndex_(t);if(i)return i.getIteratorFrom(e,s=>s);{let s=this.children_.getIteratorFrom(e.name,nt.Wrap),r=s.peek();for(;r!=null&&t.compare(r,e)<0;)s.getNext(),r=s.peek();return s}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,t){let i=this.resolveIndex_(t);if(i)return i.getReverseIteratorFrom(e,s=>s);{let s=this.children_.getReverseIteratorFrom(e.name,nt.Wrap),r=s.peek();for(;r!=null&&t.compare(r,e)>0;)s.getNext(),r=s.peek();return s}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===el?-1:0}withIndex(e){if(e===ho||this.indexMap_.hasIndex(e))return this;{let t=this.indexMap_.addIndex(e,this.children_);return new n(this.children_,this.priorityNode_,t)}}isIndexed(e){return e===ho||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return!0;if(e.isLeafNode())return!1;{let t=e;if(this.getPriority().equals(t.getPriority()))if(this.children_.count()===t.children_.count()){let i=this.getIterator(Dt),s=t.getIterator(Dt),r=i.getNext(),o=s.getNext();for(;r&&o;){if(r.name!==o.name||!r.node.equals(o.node))return!1;r=i.getNext(),o=s.getNext()}return r===null&&o===null}else return!1;else return!1}}resolveIndex_(e){return e===ho?null:this.indexMap_.get(e.toString())}};He.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;var Np=class extends He{constructor(){super(new qn(gm),He.EMPTY_NODE,po.Default)}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return He.EMPTY_NODE}isEmpty(){return!1}},el=new Np;Object.defineProperties(nt,{MIN:{value:new nt(uo,He.EMPTY_NODE)},MAX:{value:new nt(Ks,el)}});qh.__EMPTY_NODE=He.EMPTY_NODE;$i.__childrenNodeConstructor=He;gA(el);yA(el);var xA=!0;function kt(n,e=null){if(n===null)return He.EMPTY_NODE;if(typeof n=="object"&&".priority"in n&&(e=n[".priority"]),ce(e===null||typeof e=="string"||typeof e=="number"||typeof e=="object"&&".sv"in e,"Invalid priority type found: "+typeof e),typeof n=="object"&&".value"in n&&n[".value"]!==null&&(n=n[".value"]),typeof n!="object"||".sv"in n){let t=n;return new $i(t,kt(e))}if(!(n instanceof Array)&&xA){let t=[],i=!1;if(cn(n,(o,a)=>{if(o.substring(0,1)!=="."){let c=kt(a);c.isEmpty()||(i=i||!c.getPriority().isEmpty(),t.push(new nt(o,c)))}}),t.length===0)return He.EMPTY_NODE;let r=Yh(t,mA,o=>o.name,gm);if(i){let o=Yh(t,Dt.getCompare());return new He(r,kt(e),new po({".priority":o},{".priority":Dt}))}else return new He(r,kt(e),po.Default)}else{let t=He.EMPTY_NODE;return cn(n,(i,s)=>{if(Wn(n,i)&&i.substring(0,1)!=="."){let r=kt(s);(r.isLeafNode()||!r.isEmpty())&&(t=t.updateImmediateChild(i,r))}}),t.updatePriority(kt(e))}}_A(kt);var Lp=class extends fo{constructor(e){super(),this.indexPath_=e,ce(!tt(e)&&et(e)!==".priority","Can't create PathIndex with empty path or .priority key")}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return!e.getChild(this.indexPath_).isEmpty()}compare(e,t){let i=this.extractChild(e.node),s=this.extractChild(t.node),r=i.compareTo(s);return r===0?er(e.name,t.name):r}makePost(e,t){let i=kt(e),s=He.EMPTY_NODE.updateChild(this.indexPath_,i);return new nt(t,s)}maxPost(){let e=He.EMPTY_NODE.updateChild(this.indexPath_,el);return new nt(Ks,e)}toString(){return Xa(this.indexPath_,0).join("/")}};var Op=class extends fo{compare(e,t){let i=e.node.compareTo(t.node);return i===0?er(e.name,t.name):i}isDefinedOn(e){return!0}indexedValueChanged(e,t){return!e.equals(t)}minPost(){return nt.MIN}maxPost(){return nt.MAX}makePost(e,t){let i=kt(e);return new nt(t,i)}toString(){return".value"}},bA=new Op;function sv(n){return{type:"value",snapshotNode:n}}function mo(n,e){return{type:"child_added",snapshotNode:e,childName:n}}function qa(n,e){return{type:"child_removed",snapshotNode:e,childName:n}}function Ya(n,e,t){return{type:"child_changed",snapshotNode:e,childName:n,oldSnap:t}}function SA(n,e){return{type:"child_moved",snapshotNode:e,childName:n}}var $a=class{constructor(e){this.index_=e}updateChild(e,t,i,s,r,o){ce(e.isIndexed(this.index_),"A node must be indexed if only a child is updated");let a=e.getImmediateChild(t);return a.getChild(s).equals(i.getChild(s))&&a.isEmpty()===i.isEmpty()||(o!=null&&(i.isEmpty()?e.hasChild(t)?o.trackChildChange(qa(t,a)):ce(e.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):a.isEmpty()?o.trackChildChange(mo(t,i)):o.trackChildChange(Ya(t,i,a))),e.isLeafNode()&&i.isEmpty())?e:e.updateImmediateChild(t,i).withIndex(this.index_)}updateFullNode(e,t,i){return i!=null&&(e.isLeafNode()||e.forEachChild(Dt,(s,r)=>{t.hasChild(s)||i.trackChildChange(qa(s,r))}),t.isLeafNode()||t.forEachChild(Dt,(s,r)=>{if(e.hasChild(s)){let o=e.getImmediateChild(s);o.equals(r)||i.trackChildChange(Ya(s,r,o))}else i.trackChildChange(mo(s,r))})),t.withIndex(this.index_)}updatePriority(e,t){return e.isEmpty()?He.EMPTY_NODE:e.updatePriority(t)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}};var $h=class n{constructor(e){this.indexedFilter_=new $a(e.getIndex()),this.index_=e.getIndex(),this.startPost_=n.getStartPost_(e),this.endPost_=n.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){let t=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,i=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return t&&i}updateChild(e,t,i,s,r,o){return this.matches(new nt(t,i))||(i=He.EMPTY_NODE),this.indexedFilter_.updateChild(e,t,i,s,r,o)}updateFullNode(e,t,i){t.isLeafNode()&&(t=He.EMPTY_NODE);let s=t.withIndex(this.index_);s=s.updatePriority(He.EMPTY_NODE);let r=this;return t.forEachChild(Dt,(o,a)=>{r.matches(new nt(o,a))||(s=s.updateImmediateChild(o,He.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(e,s,i)}updatePriority(e,t){return e}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){let t=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),t)}else return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){let t=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),t)}else return e.getIndex().maxPost()}};var Up=class{constructor(e){this.withinDirectionalStart=t=>this.reverse_?this.withinEndPost(t):this.withinStartPost(t),this.withinDirectionalEnd=t=>this.reverse_?this.withinStartPost(t):this.withinEndPost(t),this.withinStartPost=t=>{let i=this.index_.compare(this.rangedFilter_.getStartPost(),t);return this.startIsInclusive_?i<=0:i<0},this.withinEndPost=t=>{let i=this.index_.compare(t,this.rangedFilter_.getEndPost());return this.endIsInclusive_?i<=0:i<0},this.rangedFilter_=new $h(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}updateChild(e,t,i,s,r,o){return this.rangedFilter_.matches(new nt(t,i))||(i=He.EMPTY_NODE),e.getImmediateChild(t).equals(i)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,t,i,s,r,o):this.fullLimitUpdateChild_(e,t,i,r,o)}updateFullNode(e,t,i){let s;if(t.isLeafNode()||t.isEmpty())s=He.EMPTY_NODE.withIndex(this.index_);else if(this.limit_*2<t.numChildren()&&t.isIndexed(this.index_)){s=He.EMPTY_NODE.withIndex(this.index_);let r;this.reverse_?r=t.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):r=t.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let o=0;for(;r.hasNext()&&o<this.limit_;){let a=r.getNext();if(this.withinDirectionalStart(a))if(this.withinDirectionalEnd(a))s=s.updateImmediateChild(a.name,a.node),o++;else break;else continue}}else{s=t.withIndex(this.index_),s=s.updatePriority(He.EMPTY_NODE);let r;this.reverse_?r=s.getReverseIterator(this.index_):r=s.getIterator(this.index_);let o=0;for(;r.hasNext();){let a=r.getNext();o<this.limit_&&this.withinDirectionalStart(a)&&this.withinDirectionalEnd(a)?o++:s=s.updateImmediateChild(a.name,He.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,s,i)}updatePriority(e,t){return e}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,t,i,s,r){let o;if(this.reverse_){let u=this.index_.getCompare();o=(d,f)=>u(f,d)}else o=this.index_.getCompare();let a=e;ce(a.numChildren()===this.limit_,"");let c=new nt(t,i),l=this.reverse_?a.getFirstChild(this.index_):a.getLastChild(this.index_),h=this.rangedFilter_.matches(c);if(a.hasChild(t)){let u=a.getImmediateChild(t),d=s.getChildAfterChild(this.index_,l,this.reverse_);for(;d!=null&&(d.name===t||a.hasChild(d.name));)d=s.getChildAfterChild(this.index_,d,this.reverse_);let f=d==null?1:o(d,c);if(h&&!i.isEmpty()&&f>=0)return r?.trackChildChange(Ya(t,i,u)),a.updateImmediateChild(t,i);{r?.trackChildChange(qa(t,u));let _=a.updateImmediateChild(t,He.EMPTY_NODE);return d!=null&&this.rangedFilter_.matches(d)?(r?.trackChildChange(mo(d.name,d.node)),_.updateImmediateChild(d.name,d.node)):_}}else return i.isEmpty()?e:h&&o(l,c)>=0?(r!=null&&(r.trackChildChange(qa(l.name,l.node)),r.trackChildChange(mo(t,i))),a.updateImmediateChild(t,i).updateImmediateChild(l.name,He.EMPTY_NODE)):e}};var Fp=class n{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=Dt}hasStart(){return this.startSet_}isViewFromLeft(){return this.viewFrom_===""?this.startSet_:this.viewFrom_==="l"}getIndexStartValue(){return ce(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return ce(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:uo}hasEnd(){return this.endSet_}getIndexEndValue(){return ce(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return ce(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:Ks}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&this.viewFrom_!==""}getLimit(){return ce(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===Dt}copy(){let e=new n;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}};function MA(n){return n.loadsAllData()?new $a(n.getIndex()):n.hasLimit()?new Up(n):new $h(n)}function fy(n){let e={};if(n.isDefault())return e;let t;if(n.index_===Dt?t="$priority":n.index_===bA?t="$value":n.index_===ho?t="$key":(ce(n.index_ instanceof Lp,"Unrecognized index type!"),t=n.index_.toString()),e.orderBy=Xt(t),n.startSet_){let i=n.startAfterSet_?"startAfter":"startAt";e[i]=Xt(n.indexStartValue_),n.startNameSet_&&(e[i]+=","+Xt(n.indexStartName_))}if(n.endSet_){let i=n.endBeforeSet_?"endBefore":"endAt";e[i]=Xt(n.indexEndValue_),n.endNameSet_&&(e[i]+=","+Xt(n.indexEndName_))}return n.limitSet_&&(n.isViewFromLeft()?e.limitToFirst=n.limit_:e.limitToLast=n.limit_),e}function py(n){let e={};if(n.startSet_&&(e.sp=n.indexStartValue_,n.startNameSet_&&(e.sn=n.indexStartName_),e.sin=!n.startAfterSet_),n.endSet_&&(e.ep=n.indexEndValue_,n.endNameSet_&&(e.en=n.indexEndName_),e.ein=!n.endBeforeSet_),n.limitSet_){e.l=n.limit_;let t=n.viewFrom_;t===""&&(n.isViewFromLeft()?t="l":t="r"),e.vf=t}return n.index_!==Dt&&(e.i=n.index_.toString()),e}var kp=class n extends Gh{reportStats(e){throw new Error("Method not implemented.")}static getListenId_(e,t){return t!==void 0?"tag$"+t:(ce(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}constructor(e,t,i,s){super(),this.repoInfo_=e,this.onDataUpdate_=t,this.authTokenProvider_=i,this.appCheckTokenProvider_=s,this.log_=Qa("p:rest:"),this.listens_={}}listen(e,t,i,s){let r=e._path.toString();this.log_("Listen called for "+r+" "+e._queryIdentifier);let o=n.getListenId_(e,i),a={};this.listens_[o]=a;let c=fy(e._queryParams);this.restRequest_(r+".json",c,(l,h)=>{let u=h;if(l===404&&(u=null,l=null),l===null&&this.onDataUpdate_(r,u,!1,i),us(this.listens_,o)===a){let d;l?l===401?d="permission_denied":d="rest_error:"+l:d="ok",s(d,null)}})}unlisten(e,t){let i=n.getListenId_(e,t);delete this.listens_[i]}get(e){let t=fy(e._queryParams),i=e._path.toString(),s=new Sn;return this.restRequest_(i+".json",t,(r,o)=>{let a=o;r===404&&(a=null,r=null),r===null?(this.onDataUpdate_(i,a,!1,null),s.resolve(a)):s.reject(new Error(a))}),s.promise}refreshAuthToken(e){}restRequest_(e,t={},i){return t.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([s,r])=>{s&&s.accessToken&&(t.auth=s.accessToken),r&&r.token&&(t.ac=r.token);let o=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+C0(t);this.log_("Sending REST request for "+o);let a=new XMLHttpRequest;a.onreadystatechange=()=>{if(i&&a.readyState===4){this.log_("REST Response for "+o+" received. status:",a.status,"response:",a.responseText);let c=null;if(a.status>=200&&a.status<300){try{c=so(a.responseText)}catch{Mn("Failed to parse JSON response for "+o+": "+a.responseText)}i(null,c)}else a.status!==401&&a.status!==404&&Mn("Got unsuccessful REST response for "+o+" Status: "+a.status),i(a.status);i=null}},a.open("GET",o,!0),a.send()})}};var Bp=class{constructor(){this.rootNode_=He.EMPTY_NODE}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,t){this.rootNode_=this.rootNode_.updateChild(e,t)}};function Jh(){return{value:null,children:new Map}}function So(n,e,t){if(tt(e))n.value=t,n.children.clear();else if(n.value!==null)n.value=n.value.updateChild(e,t);else{let i=et(e);n.children.has(i)||n.children.set(i,Jh());let s=n.children.get(i);e=bt(e),So(s,e,t)}}function zp(n,e){if(tt(e))return n.value=null,n.children.clear(),!0;if(n.value!==null){if(n.value.isLeafNode())return!1;{let t=n.value;return n.value=null,t.forEachChild(Dt,(i,s)=>{So(n,new ut(i),s)}),zp(n,e)}}else if(n.children.size>0){let t=et(e);return e=bt(e),n.children.has(t)&&zp(n.children.get(t),e)&&n.children.delete(t),n.children.size===0}else return!0}function Vp(n,e,t){n.value!==null?t(e,n.value):wA(n,(i,s)=>{let r=new ut(e.toString()+"/"+i);Vp(s,r,t)})}function wA(n,e){n.children.forEach((t,i)=>{e(i,t)})}var Hp=class{constructor(e){this.collection_=e,this.last_=null}get(){let e=this.collection_.get(),t={...e};return this.last_&&cn(this.last_,(i,s)=>{t[i]=t[i]-s}),this.last_=e,t}};var my=10*1e3,EA=30*1e3,TA=300*1e3,Gp=class{constructor(e,t){this.server_=t,this.statsToReport_={},this.statsListener_=new Hp(e);let i=my+(EA-my)*Math.random();Va(this.reportStats_.bind(this),Math.floor(i))}reportStats_(){let e=this.statsListener_.get(),t={},i=!1;cn(e,(s,r)=>{r>0&&Wn(this.statsToReport_,s)&&(t[s]=r,i=!0)}),i&&this.server_.reportStats(t),Va(this.reportStats_.bind(this),Math.floor(Math.random()*2*TA))}};var ni;(function(n){n[n.OVERWRITE=0]="OVERWRITE",n[n.MERGE=1]="MERGE",n[n.ACK_USER_WRITE=2]="ACK_USER_WRITE",n[n.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"})(ni||(ni={}));function rv(){return{fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}function _m(){return{fromUser:!1,fromServer:!0,queryId:null,tagged:!1}}function ym(n){return{fromUser:!1,fromServer:!0,queryId:n,tagged:!0}}var Wp=class n{constructor(e,t,i){this.path=e,this.affectedTree=t,this.revert=i,this.type=ni.ACK_USER_WRITE,this.source=rv()}operationForChild(e){if(tt(this.path)){if(this.affectedTree.value!=null)return ce(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{let t=this.affectedTree.subtree(new ut(e));return new n(ht(),t,this.revert)}}else return ce(et(this.path)===e,"operationForChild called for unrelated child."),new n(bt(this.path),this.affectedTree,this.revert)}};var Zh=class n{constructor(e,t){this.source=e,this.path=t,this.type=ni.LISTEN_COMPLETE}operationForChild(e){return tt(this.path)?new n(this.source,ht()):new n(this.source,bt(this.path))}};var go=class n{constructor(e,t,i){this.source=e,this.path=t,this.snap=i,this.type=ni.OVERWRITE}operationForChild(e){return tt(this.path)?new n(this.source,ht(),this.snap.getImmediateChild(e)):new n(this.source,bt(this.path),this.snap)}};var Kh=class n{constructor(e,t,i){this.source=e,this.path=t,this.children=i,this.type=ni.MERGE}operationForChild(e){if(tt(this.path)){let t=this.children.subtree(new ut(e));return t.isEmpty()?null:t.value?new go(this.source,ht(),t.value):new n(this.source,ht(),t)}else return ce(et(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new n(this.source,bt(this.path),this.children)}toString(){return"Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}};var wi=class{constructor(e,t,i){this.node_=e,this.fullyInitialized_=t,this.filtered_=i}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(tt(e))return this.isFullyInitialized()&&!this.filtered_;let t=et(e);return this.isCompleteForChild(t)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}};var Xp=class{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex()}};function AA(n,e,t,i){let s=[],r=[];return e.forEach(o=>{o.type==="child_changed"&&n.index_.indexedValueChanged(o.oldSnap,o.snapshotNode)&&r.push(SA(o.childName,o.snapshotNode))}),za(n,s,"child_removed",e,i,t),za(n,s,"child_added",e,i,t),za(n,s,"child_moved",r,i,t),za(n,s,"child_changed",e,i,t),za(n,s,"value",e,i,t),s}function za(n,e,t,i,s,r){let o=i.filter(a=>a.type===t);o.sort((a,c)=>RA(n,a,c)),o.forEach(a=>{let c=CA(n,a,r);s.forEach(l=>{l.respondsTo(a.type)&&e.push(l.createEvent(c,n.query_))})})}function CA(n,e,t){return e.type==="value"||e.type==="child_removed"||(e.prevName=t.getPredecessorChildName(e.childName,e.snapshotNode,n.index_)),e}function RA(n,e,t){if(e.childName==null||t.childName==null)throw Ws("Should only compare child_ events.");let i=new nt(e.childName,e.snapshotNode),s=new nt(t.childName,t.snapshotNode);return n.index_.compare(i,s)}function fu(n,e){return{eventCache:n,serverCache:e}}function Ha(n,e,t,i){return fu(new wi(e,t,i),n.serverCache)}function ov(n,e,t,i){return fu(n.eventCache,new wi(e,t,i))}function jh(n){return n.eventCache.isFullyInitialized()?n.eventCache.getNode():null}function Qs(n){return n.serverCache.isFullyInitialized()?n.serverCache.getNode():null}var dp,IA=()=>(dp||(dp=new qn(DT)),dp),wn=class n{static fromObject(e){let t=new n(null);return cn(e,(i,s)=>{t=t.set(new ut(i),s)}),t}constructor(e,t=IA()){this.value=e,this.children=t}isEmpty(){return this.value===null&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,t){if(this.value!=null&&t(this.value))return{path:ht(),value:this.value};if(tt(e))return null;{let i=et(e),s=this.children.get(i);if(s!==null){let r=s.findRootMostMatchingPathAndValue(bt(e),t);return r!=null?{path:Vt(new ut(i),r.path),value:r.value}:null}else return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,()=>!0)}subtree(e){if(tt(e))return this;{let t=et(e),i=this.children.get(t);return i!==null?i.subtree(bt(e)):new n(null)}}set(e,t){if(tt(e))return new n(t,this.children);{let i=et(e),r=(this.children.get(i)||new n(null)).set(bt(e),t),o=this.children.insert(i,r);return new n(this.value,o)}}remove(e){if(tt(e))return this.children.isEmpty()?new n(null):new n(null,this.children);{let t=et(e),i=this.children.get(t);if(i){let s=i.remove(bt(e)),r;return s.isEmpty()?r=this.children.remove(t):r=this.children.insert(t,s),this.value===null&&r.isEmpty()?new n(null):new n(this.value,r)}else return this}}get(e){if(tt(e))return this.value;{let t=et(e),i=this.children.get(t);return i?i.get(bt(e)):null}}setTree(e,t){if(tt(e))return t;{let i=et(e),r=(this.children.get(i)||new n(null)).setTree(bt(e),t),o;return r.isEmpty()?o=this.children.remove(i):o=this.children.insert(i,r),new n(this.value,o)}}fold(e){return this.fold_(ht(),e)}fold_(e,t){let i={};return this.children.inorderTraversal((s,r)=>{i[s]=r.fold_(Vt(e,s),t)}),t(e,this.value,i)}findOnPath(e,t){return this.findOnPath_(e,ht(),t)}findOnPath_(e,t,i){let s=this.value?i(t,this.value):!1;if(s)return s;if(tt(e))return null;{let r=et(e),o=this.children.get(r);return o?o.findOnPath_(bt(e),Vt(t,r),i):null}}foreachOnPath(e,t){return this.foreachOnPath_(e,ht(),t)}foreachOnPath_(e,t,i){if(tt(e))return this;{this.value&&i(t,this.value);let s=et(e),r=this.children.get(s);return r?r.foreachOnPath_(bt(e),Vt(t,s),i):new n(null)}}foreach(e){this.foreach_(ht(),e)}foreach_(e,t){this.children.inorderTraversal((i,s)=>{s.foreach_(Vt(e,i),t)}),this.value&&t(e,this.value)}foreachChild(e){this.children.inorderTraversal((t,i)=>{i.value&&e(t,i.value)})}};var ii=class n{constructor(e){this.writeTree_=e}static empty(){return new n(new wn(null))}};function Ga(n,e,t){if(tt(e))return new ii(new wn(t));{let i=n.writeTree_.findRootMostValueAndPath(e);if(i!=null){let s=i.path,r=i.value,o=_n(s,e);return r=r.updateChild(o,t),new ii(n.writeTree_.set(s,r))}else{let s=new wn(t),r=n.writeTree_.setTree(e,s);return new ii(r)}}}function gy(n,e,t){let i=n;return cn(t,(s,r)=>{i=Ga(i,Vt(e,s),r)}),i}function _y(n,e){if(tt(e))return ii.empty();{let t=n.writeTree_.setTree(e,new wn(null));return new ii(t)}}function qp(n,e){return tr(n,e)!=null}function tr(n,e){let t=n.writeTree_.findRootMostValueAndPath(e);return t!=null?n.writeTree_.get(t.path).getChild(_n(t.path,e)):null}function yy(n){let e=[],t=n.writeTree_.value;return t!=null?t.isLeafNode()||t.forEachChild(Dt,(i,s)=>{e.push(new nt(i,s))}):n.writeTree_.children.inorderTraversal((i,s)=>{s.value!=null&&e.push(new nt(i,s.value))}),e}function ms(n,e){if(tt(e))return n;{let t=tr(n,e);return t!=null?new ii(new wn(t)):new ii(n.writeTree_.subtree(e))}}function Yp(n){return n.writeTree_.isEmpty()}function _o(n,e){return av(ht(),n.writeTree_,e)}function av(n,e,t){if(e.value!=null)return t.updateChild(n,e.value);{let i=null;return e.children.inorderTraversal((s,r)=>{s===".priority"?(ce(r.value!==null,"Priority writes must always be leaf nodes"),i=r.value):t=av(Vt(n,s),r,t)}),!t.getChild(n).isEmpty()&&i!==null&&(t=t.updateChild(Vt(n,".priority"),i)),t}}function pu(n,e){return uv(e,n)}function PA(n,e,t,i,s){ce(i>n.lastWriteId,"Stacking an older write on top of newer ones"),s===void 0&&(s=!0),n.allWrites.push({path:e,snap:t,writeId:i,visible:s}),s&&(n.visibleWrites=Ga(n.visibleWrites,e,t)),n.lastWriteId=i}function DA(n,e){for(let t=0;t<n.allWrites.length;t++){let i=n.allWrites[t];if(i.writeId===e)return i}return null}function NA(n,e){let t=n.allWrites.findIndex(a=>a.writeId===e);ce(t>=0,"removeWrite called with nonexistent writeId.");let i=n.allWrites[t];n.allWrites.splice(t,1);let s=i.visible,r=!1,o=n.allWrites.length-1;for(;s&&o>=0;){let a=n.allWrites[o];a.visible&&(o>=t&&LA(a,i.path)?s=!1:Xn(i.path,a.path)&&(r=!0)),o--}if(s){if(r)return OA(n),!0;if(i.snap)n.visibleWrites=_y(n.visibleWrites,i.path);else{let a=i.children;cn(a,c=>{n.visibleWrites=_y(n.visibleWrites,Vt(i.path,c))})}return!0}else return!1}function LA(n,e){if(n.snap)return Xn(n.path,e);for(let t in n.children)if(n.children.hasOwnProperty(t)&&Xn(Vt(n.path,t),e))return!0;return!1}function OA(n){n.visibleWrites=lv(n.allWrites,UA,ht()),n.allWrites.length>0?n.lastWriteId=n.allWrites[n.allWrites.length-1].writeId:n.lastWriteId=-1}function UA(n){return n.visible}function lv(n,e,t){let i=ii.empty();for(let s=0;s<n.length;++s){let r=n[s];if(e(r)){let o=r.path,a;if(r.snap)Xn(t,o)?(a=_n(t,o),i=Ga(i,a,r.snap)):Xn(o,t)&&(a=_n(o,t),i=Ga(i,ht(),r.snap.getChild(a)));else if(r.children){if(Xn(t,o))a=_n(t,o),i=gy(i,a,r.children);else if(Xn(o,t))if(a=_n(o,t),tt(a))i=gy(i,ht(),r.children);else{let c=us(r.children,et(a));if(c){let l=c.getChild(bt(a));i=Ga(i,ht(),l)}}}else throw Ws("WriteRecord should have .snap or .children")}}return i}function cv(n,e,t,i,s){if(!i&&!s){let r=tr(n.visibleWrites,e);if(r!=null)return r;{let o=ms(n.visibleWrites,e);if(Yp(o))return t;if(t==null&&!qp(o,ht()))return null;{let a=t||He.EMPTY_NODE;return _o(o,a)}}}else{let r=ms(n.visibleWrites,e);if(!s&&Yp(r))return t;if(!s&&t==null&&!qp(r,ht()))return null;{let o=function(l){return(l.visible||s)&&(!i||!~i.indexOf(l.writeId))&&(Xn(l.path,e)||Xn(e,l.path))},a=lv(n.allWrites,o,e),c=t||He.EMPTY_NODE;return _o(a,c)}}}function FA(n,e,t){let i=He.EMPTY_NODE,s=tr(n.visibleWrites,e);if(s)return s.isLeafNode()||s.forEachChild(Dt,(r,o)=>{i=i.updateImmediateChild(r,o)}),i;if(t){let r=ms(n.visibleWrites,e);return t.forEachChild(Dt,(o,a)=>{let c=_o(ms(r,new ut(o)),a);i=i.updateImmediateChild(o,c)}),yy(r).forEach(o=>{i=i.updateImmediateChild(o.name,o.node)}),i}else{let r=ms(n.visibleWrites,e);return yy(r).forEach(o=>{i=i.updateImmediateChild(o.name,o.node)}),i}}function kA(n,e,t,i,s){ce(i||s,"Either existingEventSnap or existingServerSnap must exist");let r=Vt(e,t);if(qp(n.visibleWrites,r))return null;{let o=ms(n.visibleWrites,r);return Yp(o)?s.getChild(t):_o(o,s.getChild(t))}}function BA(n,e,t,i){let s=Vt(e,t),r=tr(n.visibleWrites,s);if(r!=null)return r;if(i.isCompleteForChild(t)){let o=ms(n.visibleWrites,s);return _o(o,i.getNode().getImmediateChild(t))}else return null}function zA(n,e){return tr(n.visibleWrites,e)}function VA(n,e,t,i,s,r,o){let a,c=ms(n.visibleWrites,e),l=tr(c,ht());if(l!=null)a=l;else if(t!=null)a=_o(c,t);else return[];if(a=a.withIndex(o),!a.isEmpty()&&!a.isLeafNode()){let h=[],u=o.getCompare(),d=r?a.getReverseIteratorFrom(i,o):a.getIteratorFrom(i,o),f=d.getNext();for(;f&&h.length<s;)u(f,i)!==0&&h.push(f),f=d.getNext();return h}else return[]}function HA(){return{visibleWrites:ii.empty(),allWrites:[],lastWriteId:-1}}function Qh(n,e,t,i){return cv(n.writeTree,n.treePath,e,t,i)}function vm(n,e){return FA(n.writeTree,n.treePath,e)}function vy(n,e,t,i){return kA(n.writeTree,n.treePath,e,t,i)}function eu(n,e){return zA(n.writeTree,Vt(n.treePath,e))}function GA(n,e,t,i,s,r){return VA(n.writeTree,n.treePath,e,t,i,s,r)}function xm(n,e,t){return BA(n.writeTree,n.treePath,e,t)}function hv(n,e){return uv(Vt(n.treePath,e),n.writeTree)}function uv(n,e){return{treePath:n,writeTree:e}}var $p=class{constructor(){this.changeMap=new Map}trackChildChange(e){let t=e.type,i=e.childName;ce(t==="child_added"||t==="child_changed"||t==="child_removed","Only child changes supported for tracking"),ce(i!==".priority","Only non-priority child changes can be tracked.");let s=this.changeMap.get(i);if(s){let r=s.type;if(t==="child_added"&&r==="child_removed")this.changeMap.set(i,Ya(i,e.snapshotNode,s.snapshotNode));else if(t==="child_removed"&&r==="child_added")this.changeMap.delete(i);else if(t==="child_removed"&&r==="child_changed")this.changeMap.set(i,qa(i,s.oldSnap));else if(t==="child_changed"&&r==="child_added")this.changeMap.set(i,mo(i,e.snapshotNode));else if(t==="child_changed"&&r==="child_changed")this.changeMap.set(i,Ya(i,e.snapshotNode,s.oldSnap));else throw Ws("Illegal combination of changes: "+e+" occurred after "+s)}else this.changeMap.set(i,e)}getChanges(){return Array.from(this.changeMap.values())}};var Jp=class{getCompleteChild(e){return null}getChildAfterChild(e,t,i){return null}},dv=new Jp,Ja=class{constructor(e,t,i=null){this.writes_=e,this.viewCache_=t,this.optCompleteServerCache_=i}getCompleteChild(e){let t=this.viewCache_.eventCache;if(t.isCompleteForChild(e))return t.getNode().getImmediateChild(e);{let i=this.optCompleteServerCache_!=null?new wi(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return xm(this.writes_,e,i)}}getChildAfterChild(e,t,i){let s=this.optCompleteServerCache_!=null?this.optCompleteServerCache_:Qs(this.viewCache_),r=GA(this.writes_,s,t,1,i,e);return r.length===0?null:r[0]}};function WA(n){return{filter:n}}function XA(n,e){ce(e.eventCache.getNode().isIndexed(n.filter.getIndex()),"Event snap not indexed"),ce(e.serverCache.getNode().isIndexed(n.filter.getIndex()),"Server snap not indexed")}function qA(n,e,t,i,s){let r=new $p,o,a;if(t.type===ni.OVERWRITE){let l=t;l.source.fromUser?o=Zp(n,e,l.path,l.snap,i,s,r):(ce(l.source.fromServer,"Unknown source."),a=l.source.tagged||e.serverCache.isFiltered()&&!tt(l.path),o=tu(n,e,l.path,l.snap,i,s,a,r))}else if(t.type===ni.MERGE){let l=t;l.source.fromUser?o=$A(n,e,l.path,l.children,i,s,r):(ce(l.source.fromServer,"Unknown source."),a=l.source.tagged||e.serverCache.isFiltered(),o=Kp(n,e,l.path,l.children,i,s,a,r))}else if(t.type===ni.ACK_USER_WRITE){let l=t;l.revert?o=KA(n,e,l.path,i,s,r):o=JA(n,e,l.path,l.affectedTree,i,s,r)}else if(t.type===ni.LISTEN_COMPLETE)o=ZA(n,e,t.path,i,r);else throw Ws("Unknown operation type: "+t.type);let c=r.getChanges();return YA(e,o,c),{viewCache:o,changes:c}}function YA(n,e,t){let i=e.eventCache;if(i.isFullyInitialized()){let s=i.getNode().isLeafNode()||i.getNode().isEmpty(),r=jh(n);(t.length>0||!n.eventCache.isFullyInitialized()||s&&!i.getNode().equals(r)||!i.getNode().getPriority().equals(r.getPriority()))&&t.push(sv(jh(e)))}}function fv(n,e,t,i,s,r){let o=e.eventCache;if(eu(i,t)!=null)return e;{let a,c;if(tt(t))if(ce(e.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),e.serverCache.isFiltered()){let l=Qs(e),h=l instanceof He?l:He.EMPTY_NODE,u=vm(i,h);a=n.filter.updateFullNode(e.eventCache.getNode(),u,r)}else{let l=Qh(i,Qs(e));a=n.filter.updateFullNode(e.eventCache.getNode(),l,r)}else{let l=et(t);if(l===".priority"){ce(_s(t)===1,"Can't have a priority with additional path components");let h=o.getNode();c=e.serverCache.getNode();let u=vy(i,t,h,c);u!=null?a=n.filter.updatePriority(h,u):a=o.getNode()}else{let h=bt(t),u;if(o.isCompleteForChild(l)){c=e.serverCache.getNode();let d=vy(i,t,o.getNode(),c);d!=null?u=o.getNode().getImmediateChild(l).updateChild(h,d):u=o.getNode().getImmediateChild(l)}else u=xm(i,l,e.serverCache);u!=null?a=n.filter.updateChild(o.getNode(),l,u,h,s,r):a=o.getNode()}}return Ha(e,a,o.isFullyInitialized()||tt(t),n.filter.filtersNodes())}}function tu(n,e,t,i,s,r,o,a){let c=e.serverCache,l,h=o?n.filter:n.filter.getIndexedFilter();if(tt(t))l=h.updateFullNode(c.getNode(),i,null);else if(h.filtersNodes()&&!c.isFiltered()){let f=c.getNode().updateChild(t,i);l=h.updateFullNode(c.getNode(),f,null)}else{let f=et(t);if(!c.isCompleteForPath(t)&&_s(t)>1)return e;let m=bt(t),g=c.getNode().getImmediateChild(f).updateChild(m,i);f===".priority"?l=h.updatePriority(c.getNode(),g):l=h.updateChild(c.getNode(),f,g,m,dv,null)}let u=ov(e,l,c.isFullyInitialized()||tt(t),h.filtersNodes()),d=new Ja(s,u,r);return fv(n,u,t,s,d,a)}function Zp(n,e,t,i,s,r,o){let a=e.eventCache,c,l,h=new Ja(s,e,r);if(tt(t))l=n.filter.updateFullNode(e.eventCache.getNode(),i,o),c=Ha(e,l,!0,n.filter.filtersNodes());else{let u=et(t);if(u===".priority")l=n.filter.updatePriority(e.eventCache.getNode(),i),c=Ha(e,l,a.isFullyInitialized(),a.isFiltered());else{let d=bt(t),f=a.getNode().getImmediateChild(u),m;if(tt(d))m=i;else{let _=h.getCompleteChild(u);_!=null?pm(d)===".priority"&&_.getChild(jy(d)).isEmpty()?m=_:m=_.updateChild(d,i):m=He.EMPTY_NODE}if(f.equals(m))c=e;else{let _=n.filter.updateChild(a.getNode(),u,m,d,h,o);c=Ha(e,_,a.isFullyInitialized(),n.filter.filtersNodes())}}}return c}function xy(n,e){return n.eventCache.isCompleteForChild(e)}function $A(n,e,t,i,s,r,o){let a=e;return i.foreach((c,l)=>{let h=Vt(t,c);xy(e,et(h))&&(a=Zp(n,a,h,l,s,r,o))}),i.foreach((c,l)=>{let h=Vt(t,c);xy(e,et(h))||(a=Zp(n,a,h,l,s,r,o))}),a}function by(n,e,t){return t.foreach((i,s)=>{e=e.updateChild(i,s)}),e}function Kp(n,e,t,i,s,r,o,a){if(e.serverCache.getNode().isEmpty()&&!e.serverCache.isFullyInitialized())return e;let c=e,l;tt(t)?l=i:l=new wn(null).setTree(t,i);let h=e.serverCache.getNode();return l.children.inorderTraversal((u,d)=>{if(h.hasChild(u)){let f=e.serverCache.getNode().getImmediateChild(u),m=by(n,f,d);c=tu(n,c,new ut(u),m,s,r,o,a)}}),l.children.inorderTraversal((u,d)=>{let f=!e.serverCache.isCompleteForChild(u)&&d.value===null;if(!h.hasChild(u)&&!f){let m=e.serverCache.getNode().getImmediateChild(u),_=by(n,m,d);c=tu(n,c,new ut(u),_,s,r,o,a)}}),c}function JA(n,e,t,i,s,r,o){if(eu(s,t)!=null)return e;let a=e.serverCache.isFiltered(),c=e.serverCache;if(i.value!=null){if(tt(t)&&c.isFullyInitialized()||c.isCompleteForPath(t))return tu(n,e,t,c.getNode().getChild(t),s,r,a,o);if(tt(t)){let l=new wn(null);return c.getNode().forEachChild(ho,(h,u)=>{l=l.set(new ut(h),u)}),Kp(n,e,t,l,s,r,a,o)}else return e}else{let l=new wn(null);return i.foreach((h,u)=>{let d=Vt(t,h);c.isCompleteForPath(d)&&(l=l.set(h,c.getNode().getChild(d)))}),Kp(n,e,t,l,s,r,a,o)}}function ZA(n,e,t,i,s){let r=e.serverCache,o=ov(e,r.getNode(),r.isFullyInitialized()||tt(t),r.isFiltered());return fv(n,o,t,i,dv,s)}function KA(n,e,t,i,s,r){let o;if(eu(i,t)!=null)return e;{let a=new Ja(i,e,s),c=e.eventCache.getNode(),l;if(tt(t)||et(t)===".priority"){let h;if(e.serverCache.isFullyInitialized())h=Qh(i,Qs(e));else{let u=e.serverCache.getNode();ce(u instanceof He,"serverChildren would be complete if leaf node"),h=vm(i,u)}h=h,l=n.filter.updateFullNode(c,h,r)}else{let h=et(t),u=xm(i,h,e.serverCache);u==null&&e.serverCache.isCompleteForChild(h)&&(u=c.getImmediateChild(h)),u!=null?l=n.filter.updateChild(c,h,u,bt(t),a,r):e.eventCache.getNode().hasChild(h)?l=n.filter.updateChild(c,h,He.EMPTY_NODE,bt(t),a,r):l=c,l.isEmpty()&&e.serverCache.isFullyInitialized()&&(o=Qh(i,Qs(e)),o.isLeafNode()&&(l=n.filter.updateFullNode(l,o,r)))}return o=e.serverCache.isFullyInitialized()||eu(i,ht())!=null,Ha(e,l,o,n.filter.filtersNodes())}}var jp=class{constructor(e,t){this.query_=e,this.eventRegistrations_=[];let i=this.query_._queryParams,s=new $a(i.getIndex()),r=MA(i);this.processor_=WA(r);let o=t.serverCache,a=t.eventCache,c=s.updateFullNode(He.EMPTY_NODE,o.getNode(),null),l=r.updateFullNode(He.EMPTY_NODE,a.getNode(),null),h=new wi(c,o.isFullyInitialized(),s.filtersNodes()),u=new wi(l,a.isFullyInitialized(),r.filtersNodes());this.viewCache_=fu(u,h),this.eventGenerator_=new Xp(this.query_)}get query(){return this.query_}};function jA(n){return n.viewCache_.serverCache.getNode()}function QA(n){return jh(n.viewCache_)}function eC(n,e){let t=Qs(n.viewCache_);return t&&(n.query._queryParams.loadsAllData()||!tt(e)&&!t.getImmediateChild(et(e)).isEmpty())?t.getChild(e):null}function Sy(n){return n.eventRegistrations_.length===0}function tC(n,e){n.eventRegistrations_.push(e)}function My(n,e,t){let i=[];if(t){ce(e==null,"A cancel should cancel all event registrations.");let s=n.query._path;n.eventRegistrations_.forEach(r=>{let o=r.createCancelEvent(t,s);o&&i.push(o)})}if(e){let s=[];for(let r=0;r<n.eventRegistrations_.length;++r){let o=n.eventRegistrations_[r];if(!o.matches(e))s.push(o);else if(e.hasAnyCallback()){s=s.concat(n.eventRegistrations_.slice(r+1));break}}n.eventRegistrations_=s}else n.eventRegistrations_=[];return i}function wy(n,e,t,i){e.type===ni.MERGE&&e.source.queryId!==null&&(ce(Qs(n.viewCache_),"We should always have a full cache before handling merges"),ce(jh(n.viewCache_),"Missing event cache, even though we have a server cache"));let s=n.viewCache_,r=qA(n.processor_,s,e,t,i);return XA(n.processor_,r.viewCache),ce(r.viewCache.serverCache.isFullyInitialized()||!s.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),n.viewCache_=r.viewCache,pv(n,r.changes,r.viewCache.eventCache.getNode(),null)}function nC(n,e){let t=n.viewCache_.eventCache,i=[];return t.getNode().isLeafNode()||t.getNode().forEachChild(Dt,(r,o)=>{i.push(mo(r,o))}),t.isFullyInitialized()&&i.push(sv(t.getNode())),pv(n,i,t.getNode(),e)}function pv(n,e,t,i){let s=i?[i]:n.eventRegistrations_;return AA(n.eventGenerator_,e,t,s)}var nu,iu=class{constructor(){this.views=new Map}};function iC(n){ce(!nu,"__referenceConstructor has already been defined"),nu=n}function sC(){return ce(nu,"Reference.ts has not been loaded"),nu}function rC(n){return n.views.size===0}function bm(n,e,t,i){let s=e.source.queryId;if(s!==null){let r=n.views.get(s);return ce(r!=null,"SyncTree gave us an op for an invalid query."),wy(r,e,t,i)}else{let r=[];for(let o of n.views.values())r=r.concat(wy(o,e,t,i));return r}}function mv(n,e,t,i,s){let r=e._queryIdentifier,o=n.views.get(r);if(!o){let a=Qh(t,s?i:null),c=!1;a?c=!0:i instanceof He?(a=vm(t,i),c=!1):(a=He.EMPTY_NODE,c=!1);let l=fu(new wi(a,c,!1),new wi(i,s,!1));return new jp(e,l)}return o}function oC(n,e,t,i,s,r){let o=mv(n,e,i,s,r);return n.views.has(e._queryIdentifier)||n.views.set(e._queryIdentifier,o),tC(o,t),nC(o,t)}function aC(n,e,t,i){let s=e._queryIdentifier,r=[],o=[],a=ys(n);if(s==="default")for(let[c,l]of n.views.entries())o=o.concat(My(l,t,i)),Sy(l)&&(n.views.delete(c),l.query._queryParams.loadsAllData()||r.push(l.query));else{let c=n.views.get(s);c&&(o=o.concat(My(c,t,i)),Sy(c)&&(n.views.delete(s),c.query._queryParams.loadsAllData()||r.push(c.query)))}return a&&!ys(n)&&r.push(new(sC())(e._repo,e._path)),{removed:r,events:o}}function gv(n){let e=[];for(let t of n.views.values())t.query._queryParams.loadsAllData()||e.push(t);return e}function gs(n,e){let t=null;for(let i of n.views.values())t=t||eC(i,e);return t}function _v(n,e){if(e._queryParams.loadsAllData())return mu(n);{let i=e._queryIdentifier;return n.views.get(i)}}function yv(n,e){return _v(n,e)!=null}function ys(n){return mu(n)!=null}function mu(n){for(let e of n.views.values())if(e.query._queryParams.loadsAllData())return e;return null}var su;function lC(n){ce(!su,"__referenceConstructor has already been defined"),su=n}function cC(){return ce(su,"Reference.ts has not been loaded"),su}var hC=1,ru=class{constructor(e){this.listenProvider_=e,this.syncPointTree_=new wn(null),this.pendingWriteTree_=HA(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map}};function Sm(n,e,t,i,s){return PA(n.pendingWriteTree_,e,t,i,s),s?nl(n,new go(rv(),e,t)):[]}function Js(n,e,t=!1){let i=DA(n.pendingWriteTree_,e);if(NA(n.pendingWriteTree_,e)){let r=new wn(null);return i.snap!=null?r=r.set(ht(),!0):cn(i.children,o=>{r=r.set(new ut(o),!0)}),nl(n,new Wp(i.path,r,t))}else return[]}function tl(n,e,t){return nl(n,new go(_m(),e,t))}function uC(n,e,t){let i=wn.fromObject(t);return nl(n,new Kh(_m(),e,i))}function dC(n,e){return nl(n,new Zh(_m(),e))}function fC(n,e,t){let i=Mm(n,t);if(i){let s=wm(i),r=s.path,o=s.queryId,a=_n(r,e),c=new Zh(ym(o),a);return Em(n,r,c)}else return[]}function ou(n,e,t,i,s=!1){let r=e._path,o=n.syncPointTree_.get(r),a=[];if(o&&(e._queryIdentifier==="default"||yv(o,e))){let c=aC(o,e,t,i);rC(o)&&(n.syncPointTree_=n.syncPointTree_.remove(r));let l=c.removed;if(a=c.events,!s){let h=l.findIndex(d=>d._queryParams.loadsAllData())!==-1,u=n.syncPointTree_.findOnPath(r,(d,f)=>ys(f));if(h&&!u){let d=n.syncPointTree_.subtree(r);if(!d.isEmpty()){let f=gC(d);for(let m=0;m<f.length;++m){let _=f[m],g=_.query,p=Sv(n,_);n.listenProvider_.startListening(Wa(g),Za(n,g),p.hashFn,p.onComplete)}}}!u&&l.length>0&&!i&&(h?n.listenProvider_.stopListening(Wa(e),null):l.forEach(d=>{let f=n.queryToTagMap.get(_u(d));n.listenProvider_.stopListening(Wa(d),f)}))}_C(n,l)}return a}function vv(n,e,t,i){let s=Mm(n,i);if(s!=null){let r=wm(s),o=r.path,a=r.queryId,c=_n(o,e),l=new go(ym(a),c,t);return Em(n,o,l)}else return[]}function pC(n,e,t,i){let s=Mm(n,i);if(s){let r=wm(s),o=r.path,a=r.queryId,c=_n(o,e),l=wn.fromObject(t),h=new Kh(ym(a),c,l);return Em(n,o,h)}else return[]}function Qp(n,e,t,i=!1){let s=e._path,r=null,o=!1;n.syncPointTree_.foreachOnPath(s,(d,f)=>{let m=_n(d,s);r=r||gs(f,m),o=o||ys(f)});let a=n.syncPointTree_.get(s);a?(o=o||ys(a),r=r||gs(a,ht())):(a=new iu,n.syncPointTree_=n.syncPointTree_.set(s,a));let c;r!=null?c=!0:(c=!1,r=He.EMPTY_NODE,n.syncPointTree_.subtree(s).foreachChild((f,m)=>{let _=gs(m,ht());_&&(r=r.updateImmediateChild(f,_))}));let l=yv(a,e);if(!l&&!e._queryParams.loadsAllData()){let d=_u(e);ce(!n.queryToTagMap.has(d),"View does not exist, but we have a tag");let f=yC();n.queryToTagMap.set(d,f),n.tagToQueryMap.set(f,d)}let h=pu(n.pendingWriteTree_,s),u=oC(a,e,t,h,r,c);if(!l&&!o&&!i){let d=_v(a,e);u=u.concat(vC(n,e,d))}return u}function gu(n,e,t){let s=n.pendingWriteTree_,r=n.syncPointTree_.findOnPath(e,(o,a)=>{let c=_n(o,e),l=gs(a,c);if(l)return l});return cv(s,e,r,t,!0)}function mC(n,e){let t=e._path,i=null;n.syncPointTree_.foreachOnPath(t,(l,h)=>{let u=_n(l,t);i=i||gs(h,u)});let s=n.syncPointTree_.get(t);s?i=i||gs(s,ht()):(s=new iu,n.syncPointTree_=n.syncPointTree_.set(t,s));let r=i!=null,o=r?new wi(i,!0,!1):null,a=pu(n.pendingWriteTree_,e._path),c=mv(s,e,a,r?o.getNode():He.EMPTY_NODE,r);return QA(c)}function nl(n,e){return xv(e,n.syncPointTree_,null,pu(n.pendingWriteTree_,ht()))}function xv(n,e,t,i){if(tt(n.path))return bv(n,e,t,i);{let s=e.get(ht());t==null&&s!=null&&(t=gs(s,ht()));let r=[],o=et(n.path),a=n.operationForChild(o),c=e.children.get(o);if(c&&a){let l=t?t.getImmediateChild(o):null,h=hv(i,o);r=r.concat(xv(a,c,l,h))}return s&&(r=r.concat(bm(s,n,i,t))),r}}function bv(n,e,t,i){let s=e.get(ht());t==null&&s!=null&&(t=gs(s,ht()));let r=[];return e.children.inorderTraversal((o,a)=>{let c=t?t.getImmediateChild(o):null,l=hv(i,o),h=n.operationForChild(o);h&&(r=r.concat(bv(h,a,c,l)))}),s&&(r=r.concat(bm(s,n,i,t))),r}function Sv(n,e){let t=e.query,i=Za(n,t);return{hashFn:()=>(jA(e)||He.EMPTY_NODE).hash(),onComplete:s=>{if(s==="ok")return i?fC(n,t._path,i):dC(n,t._path);{let r=xC(s,t);return ou(n,t,null,r)}}}}function Za(n,e){let t=_u(e);return n.queryToTagMap.get(t)}function _u(n){return n._path.toString()+"$"+n._queryIdentifier}function Mm(n,e){return n.tagToQueryMap.get(e)}function wm(n){let e=n.indexOf("$");return ce(e!==-1&&e<n.length-1,"Bad queryKey."),{queryId:n.substr(e+1),path:new ut(n.substr(0,e))}}function Em(n,e,t){let i=n.syncPointTree_.get(e);ce(i,"Missing sync point for query tag that we're tracking");let s=pu(n.pendingWriteTree_,e);return bm(i,t,s,null)}function gC(n){return n.fold((e,t,i)=>{if(t&&ys(t))return[mu(t)];{let s=[];return t&&(s=gv(t)),cn(i,(r,o)=>{s=s.concat(o)}),s}})}function Wa(n){return n._queryParams.loadsAllData()&&!n._queryParams.isDefault()?new(cC())(n._repo,n._path):n}function _C(n,e){for(let t=0;t<e.length;++t){let i=e[t];if(!i._queryParams.loadsAllData()){let s=_u(i),r=n.queryToTagMap.get(s);n.queryToTagMap.delete(s),n.tagToQueryMap.delete(r)}}}function yC(){return hC++}function vC(n,e,t){let i=e._path,s=Za(n,e),r=Sv(n,t),o=n.listenProvider_.startListening(Wa(e),s,r.hashFn,r.onComplete),a=n.syncPointTree_.subtree(i);if(s)ce(!ys(a.value),"If we're adding a query, it shouldn't be shadowed");else{let c=a.fold((l,h,u)=>{if(!tt(l)&&h&&ys(h))return[mu(h).query];{let d=[];return h&&(d=d.concat(gv(h).map(f=>f.query))),cn(u,(f,m)=>{d=d.concat(m)}),d}});for(let l=0;l<c.length;++l){let h=c[l];n.listenProvider_.stopListening(Wa(h),Za(n,h))}}return o}function xC(n,e){let t="Unknown Error";n==="too_big"?t="The data requested exceeds the maximum size that can be accessed with a single request.":n==="permission_denied"?t="Client doesn't have permission to access the desired data.":n==="unavailable"&&(t="The service is unavailable");let i=new Error(n+" at "+e._path.toString()+": "+t);return i.code=n.toUpperCase(),i}var em=class n{constructor(e){this.node_=e}getImmediateChild(e){let t=this.node_.getImmediateChild(e);return new n(t)}node(){return this.node_}},tm=class n{constructor(e,t){this.syncTree_=e,this.path_=t}getImmediateChild(e){let t=Vt(this.path_,e);return new n(this.syncTree_,t)}node(){return gu(this.syncTree_,this.path_)}},bC=function(n){return n=n||{},n.timestamp=n.timestamp||new Date().getTime(),n},Ey=function(n,e,t){if(!n||typeof n!="object")return n;if(ce(".sv"in n,"Unexpected leaf node or priority contents"),typeof n[".sv"]=="string")return SC(n[".sv"],e,t);if(typeof n[".sv"]=="object")return MC(n[".sv"],e);ce(!1,"Unexpected server value: "+JSON.stringify(n,null,2))},SC=function(n,e,t){if(n==="timestamp")return t.timestamp;ce(!1,"Unexpected server value: "+n)},MC=function(n,e,t){n.hasOwnProperty("increment")||ce(!1,"Unexpected server value: "+JSON.stringify(n,null,2));let i=n.increment;typeof i!="number"&&ce(!1,"Unexpected increment value: "+i);let s=e.node();if(ce(s!==null&&typeof s<"u","Expected ChildrenNode.EMPTY_NODE for nulls"),!s.isLeafNode())return i;let o=s.getValue();return typeof o!="number"?i:o+i},wC=function(n,e,t,i){return Am(e,new tm(t,n),i)},Tm=function(n,e,t){return Am(n,new em(e),t)};function Am(n,e,t){let i=n.getPriority().val(),s=Ey(i,e.getImmediateChild(".priority"),t),r;if(n.isLeafNode()){let o=n,a=Ey(o.getValue(),e,t);return a!==o.getValue()||s!==o.getPriority().val()?new $i(a,kt(s)):n}else{let o=n;return r=o,s!==o.getPriority().val()&&(r=r.updatePriority(new $i(s))),o.forEachChild(Dt,(a,c)=>{let l=Am(c,e.getImmediateChild(a),t);l!==c&&(r=r.updateImmediateChild(a,l))}),r}}var Ka=class{constructor(e="",t=null,i={children:{},childCount:0}){this.name=e,this.parent=t,this.node=i}};function yu(n,e){let t=e instanceof ut?e:new ut(e),i=n,s=et(t);for(;s!==null;){let r=us(i.node.children,s)||{children:{},childCount:0};i=new Ka(s,i,r),t=bt(t),s=et(t)}return i}function nr(n){return n.node.value}function Cm(n,e){n.node.value=e,nm(n)}function Mv(n){return n.node.childCount>0}function EC(n){return nr(n)===void 0&&!Mv(n)}function vu(n,e){cn(n.node.children,(t,i)=>{e(new Ka(t,n,i))})}function wv(n,e,t,i){t&&e(n),vu(n,s=>{wv(s,e,!0)})}function TC(n,e,t){let i=n.parent;for(;i!==null;){if(e(i))return!0;i=i.parent}return!1}function il(n){return new ut(n.parent===null?n.name:il(n.parent)+"/"+n.name)}function nm(n){n.parent!==null&&AC(n.parent,n.name,n)}function AC(n,e,t){let i=EC(t),s=Wn(n.node.children,e);i&&s?(delete n.node.children[e],n.node.childCount--,nm(n)):!i&&!s&&(n.node.children[e]=t.node,n.node.childCount++,nm(n))}var CC=/[\[\].#$\/\u0000-\u001F\u007F]/,RC=/[\[\].#$\u0000-\u001F\u007F]/,fp=10*1024*1024,Rm=function(n){return typeof n=="string"&&n.length!==0&&!CC.test(n)},Ev=function(n){return typeof n=="string"&&n.length!==0&&!RC.test(n)},IC=function(n){return n&&(n=n.replace(/^\/*\.info(\/|$)/,"/")),Ev(n)},Im=function(n){return n===null||typeof n=="string"||typeof n=="number"&&!du(n)||n&&typeof n=="object"&&Wn(n,".sv")},au=function(n,e,t,i){i&&e===void 0||sl(Xs(n,"value"),e,t)},sl=function(n,e,t){let i=t instanceof ut?new Ap(t,n):t;if(e===void 0)throw new Error(n+"contains undefined "+Ys(i));if(typeof e=="function")throw new Error(n+"contains a function "+Ys(i)+" with contents = "+e.toString());if(du(e))throw new Error(n+"contains "+e.toString()+" "+Ys(i));if(typeof e=="string"&&e.length>fp/3&&Na(e)>fp)throw new Error(n+"contains a string greater than "+fp+" utf8 bytes "+Ys(i)+" ('"+e.substring(0,50)+"...')");if(e&&typeof e=="object"){let s=!1,r=!1;if(cn(e,(o,a)=>{if(o===".value")s=!0;else if(o!==".priority"&&o!==".sv"&&(r=!0,!Rm(o)))throw new Error(n+" contains an invalid key ("+o+") "+Ys(i)+`.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);cA(i,o),sl(n,a,i),hA(i)}),s&&r)throw new Error(n+' contains ".value" child '+Ys(i)+" in addition to actual children.")}},PC=function(n,e){let t,i;for(t=0;t<e.length;t++){i=e[t];let r=Xa(i);for(let o=0;o<r.length;o++)if(!(r[o]===".priority"&&o===r.length-1)){if(!Rm(r[o]))throw new Error(n+"contains an invalid key ("+r[o]+") in path "+i.toString()+`. Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`)}}e.sort(lA);let s=null;for(t=0;t<e.length;t++){if(i=e[t],s!==null&&Xn(s,i))throw new Error(n+"contains a path "+s.toString()+" that is ancestor of another path "+i.toString());s=i}},DC=function(n,e,t,i){let s=Xs(n,"values");if(!(e&&typeof e=="object")||Array.isArray(e))throw new Error(s+" must be an object containing the children to replace.");let r=[];cn(e,(o,a)=>{let c=new ut(o);if(sl(s,a,Vt(t,c)),pm(c)===".priority"&&!Im(a))throw new Error(s+"contains an invalid value for '"+c.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");r.push(c)}),PC(s,r)},NC=function(n,e,t){if(du(e))throw new Error(Xs(n,"priority")+"is "+e.toString()+", but must be a valid Firebase priority (a string, finite number, server value, or null).");if(!Im(e))throw new Error(Xs(n,"priority")+"must be a valid Firebase priority (a string, finite number, server value, or null).")};var Tv=function(n,e,t,i){if(!(i&&t===void 0)&&!Ev(t))throw new Error(Xs(n,e)+'was an invalid path = "'+t+`". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`)},LC=function(n,e,t,i){t&&(t=t.replace(/^\/*\.info(\/|$)/,"/")),Tv(n,e,t,i)},fs=function(n,e){if(et(e)===".info")throw new Error(n+" failed = Can't modify data under /.info/")},OC=function(n,e){let t=e.path.toString();if(typeof e.repoInfo.host!="string"||e.repoInfo.host.length===0||!Rm(e.repoInfo.namespace)&&e.repoInfo.host.split(":")[0]!=="localhost"||t.length!==0&&!IC(t))throw new Error(Xs(n,"url")+`must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`)};var im=class{constructor(){this.eventLists_=[],this.recursionDepth_=0}};function Pm(n,e){let t=null;for(let i=0;i<e.length;i++){let s=e[i],r=s.getPath();t!==null&&!mm(r,t.path)&&(n.eventLists_.push(t),t=null),t===null&&(t={events:[],path:r}),t.events.push(s)}t&&n.eventLists_.push(t)}function Av(n,e,t){Pm(n,t),Cv(n,i=>mm(i,e))}function si(n,e,t){Pm(n,t),Cv(n,i=>Xn(i,e)||Xn(e,i))}function Cv(n,e){n.recursionDepth_++;let t=!0;for(let i=0;i<n.eventLists_.length;i++){let s=n.eventLists_[i];if(s){let r=s.path;e(r)?(UC(n.eventLists_[i]),n.eventLists_[i]=null):t=!1}}t&&(n.eventLists_=[]),n.recursionDepth_--}function UC(n){for(let e=0;e<n.events.length;e++){let t=n.events[e];if(t!==null){n.events[e]=null;let i=t.getEventRunner();Zs&&tn("event: "+t.toString()),bo(i)}}}var FC="repo_interrupt",kC=25,sm=class{constructor(e,t,i,s){this.repoInfo_=e,this.forceRestClient_=t,this.authTokenProvider_=i,this.appCheckProvider_=s,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new im,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=Jh(),this.transactionQueueTree_=new Ka,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}};function BC(n,e,t){if(n.stats_=fm(n.repoInfo_),n.forceRestClient_||kT())n.server_=new kp(n.repoInfo_,(i,s,r,o)=>{Ty(n,i,s,r,o)},n.authTokenProvider_,n.appCheckProvider_),setTimeout(()=>Ay(n,!0),0);else{if(typeof t<"u"&&t!==null){if(typeof t!="object")throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{Xt(t)}catch(i){throw new Error("Invalid authOverride provided: "+i)}}n.persistentConnection_=new js(n.repoInfo_,e,(i,s,r,o)=>{Ty(n,i,s,r,o)},i=>{Ay(n,i)},i=>{zC(n,i)},n.authTokenProvider_,n.appCheckProvider_,t),n.server_=n.persistentConnection_}n.authTokenProvider_.addTokenChangeListener(i=>{n.server_.refreshAuthToken(i)}),n.appCheckProvider_.addTokenChangeListener(i=>{n.server_.refreshAppCheckToken(i.token)}),n.statsReporter_=zT(n.repoInfo_,()=>new Gp(n.stats_,n.server_)),n.infoData_=new Bp,n.infoSyncTree_=new ru({startListening:(i,s,r,o)=>{let a=[],c=n.infoData_.getNode(i._path);return c.isEmpty()||(a=tl(n.infoSyncTree_,i._path,c),setTimeout(()=>{o("ok")},0)),a},stopListening:()=>{}}),Dm(n,"connected",!1),n.serverSyncTree_=new ru({startListening:(i,s,r,o)=>(n.server_.listen(i,r,s,(a,c)=>{let l=o(a,c);si(n.eventQueue_,i._path,l)}),[]),stopListening:(i,s)=>{n.server_.unlisten(i,s)}})}function Rv(n){let t=n.infoData_.getNode(new ut(".info/serverTimeOffset")).val()||0;return new Date().getTime()+t}function xu(n){return bC({timestamp:Rv(n)})}function Ty(n,e,t,i,s){n.dataUpdateCount++;let r=new ut(e);t=n.interceptServerDataCallback_?n.interceptServerDataCallback_(e,t):t;let o=[];if(s)if(i){let c=Da(t,l=>kt(l));o=pC(n.serverSyncTree_,r,c,s)}else{let c=kt(t);o=vv(n.serverSyncTree_,r,c,s)}else if(i){let c=Da(t,l=>kt(l));o=uC(n.serverSyncTree_,r,c)}else{let c=kt(t);o=tl(n.serverSyncTree_,r,c)}let a=r;o.length>0&&(a=Su(n,r)),si(n.eventQueue_,a,o)}function Ay(n,e){Dm(n,"connected",e),e===!1&&GC(n)}function zC(n,e){cn(e,(t,i)=>{Dm(n,t,i)})}function Dm(n,e,t){let i=new ut("/.info/"+e),s=kt(t);n.infoData_.updateSnapshot(i,s);let r=tl(n.infoSyncTree_,i,s);si(n.eventQueue_,i,r)}function Nm(n){return n.nextWriteId_++}function VC(n,e,t){let i=mC(n.serverSyncTree_,e);return i!=null?Promise.resolve(i):n.server_.get(e).then(s=>{let r=kt(s).withIndex(e._queryParams.getIndex());Qp(n.serverSyncTree_,e,t,!0);let o;if(e._queryParams.loadsAllData())o=tl(n.serverSyncTree_,e._path,r);else{let a=Za(n.serverSyncTree_,e);o=vv(n.serverSyncTree_,e._path,r,a)}return si(n.eventQueue_,e._path,o),ou(n.serverSyncTree_,e,t,null,!0),r},s=>(rl(n,"get for query "+Xt(e)+" failed: "+s),Promise.reject(new Error(s))))}function HC(n,e,t,i,s){rl(n,"set",{path:e.toString(),value:t,priority:i});let r=xu(n),o=kt(t,i),a=gu(n.serverSyncTree_,e),c=Tm(o,a,r),l=Nm(n),h=Sm(n.serverSyncTree_,e,c,l,!0);Pm(n.eventQueue_,h),n.server_.put(e.toString(),o.val(!0),(d,f)=>{let m=d==="ok";m||Mn("set at "+e+" failed: "+d);let _=Js(n.serverSyncTree_,l,!m);si(n.eventQueue_,e,_),yo(n,s,d,f)});let u=Nv(n,e);Su(n,u),si(n.eventQueue_,u,[])}function GC(n){rl(n,"onDisconnectEvents");let e=xu(n),t=Jh();Vp(n.onDisconnect_,ht(),(s,r)=>{let o=wC(s,r,n.serverSyncTree_,e);So(t,s,o)});let i=[];Vp(t,ht(),(s,r)=>{i=i.concat(tl(n.serverSyncTree_,s,r));let o=Nv(n,s);Su(n,o)}),n.onDisconnect_=Jh(),si(n.eventQueue_,ht(),i)}function WC(n,e,t){n.server_.onDisconnectCancel(e.toString(),(i,s)=>{i==="ok"&&zp(n.onDisconnect_,e),yo(n,t,i,s)})}function Cy(n,e,t,i){let s=kt(t);n.server_.onDisconnectPut(e.toString(),s.val(!0),(r,o)=>{r==="ok"&&So(n.onDisconnect_,e,s),yo(n,i,r,o)})}function XC(n,e,t,i,s){let r=kt(t,i);n.server_.onDisconnectPut(e.toString(),r.val(!0),(o,a)=>{o==="ok"&&So(n.onDisconnect_,e,r),yo(n,s,o,a)})}function qC(n,e,t,i){if(Lh(t)){tn("onDisconnect().update() called with empty data.  Don't do anything."),yo(n,i,"ok",void 0);return}n.server_.onDisconnectMerge(e.toString(),t,(s,r)=>{s==="ok"&&cn(t,(o,a)=>{let c=kt(a);So(n.onDisconnect_,Vt(e,o),c)}),yo(n,i,s,r)})}function YC(n,e,t){let i;et(e._path)===".info"?i=Qp(n.infoSyncTree_,e,t):i=Qp(n.serverSyncTree_,e,t),Av(n.eventQueue_,e._path,i)}function Ry(n,e,t){let i;et(e._path)===".info"?i=ou(n.infoSyncTree_,e,t):i=ou(n.serverSyncTree_,e,t),Av(n.eventQueue_,e._path,i)}function $C(n){n.persistentConnection_&&n.persistentConnection_.interrupt(FC)}function rl(n,...e){let t="";n.persistentConnection_&&(t=n.persistentConnection_.id+":"),tn(t,...e)}function yo(n,e,t,i){e&&bo(()=>{if(t==="ok")e(null);else{let s=(t||"error").toUpperCase(),r=s;i&&(r+=": "+i);let o=new Error(r);o.code=s,e(o)}})}function JC(n,e,t,i,s,r){rl(n,"transaction on "+e);let o={path:e,update:t,onComplete:i,status:null,order:Ny(),applyLocally:r,retryCount:0,unwatcher:s,abortReason:null,currentWriteId:null,currentInputSnapshot:null,currentOutputSnapshotRaw:null,currentOutputSnapshotResolved:null},a=Lm(n,e,void 0);o.currentInputSnapshot=a;let c=o.update(a.val());if(c===void 0)o.unwatcher(),o.currentOutputSnapshotRaw=null,o.currentOutputSnapshotResolved=null,o.onComplete&&o.onComplete(null,!1,o.currentInputSnapshot);else{sl("transaction failed: Data returned ",c,o.path),o.status=0;let l=yu(n.transactionQueueTree_,e),h=nr(l)||[];h.push(o),Cm(l,h);let u;typeof c=="object"&&c!==null&&Wn(c,".priority")?(u=us(c,".priority"),ce(Im(u),"Invalid priority returned by transaction. Priority must be a valid string, finite number, server value, or null.")):u=(gu(n.serverSyncTree_,e)||He.EMPTY_NODE).getPriority().val();let d=xu(n),f=kt(c,u),m=Tm(f,a,d);o.currentOutputSnapshotRaw=f,o.currentOutputSnapshotResolved=m,o.currentWriteId=Nm(n);let _=Sm(n.serverSyncTree_,e,m,o.currentWriteId,o.applyLocally);si(n.eventQueue_,e,_),bu(n,n.transactionQueueTree_)}}function Lm(n,e,t){return gu(n.serverSyncTree_,e,t)||He.EMPTY_NODE}function bu(n,e=n.transactionQueueTree_){if(e||Mu(n,e),nr(e)){let t=Pv(n,e);ce(t.length>0,"Sending zero length transaction queue"),t.every(s=>s.status===0)&&ZC(n,il(e),t)}else Mv(e)&&vu(e,t=>{bu(n,t)})}function ZC(n,e,t){let i=t.map(l=>l.currentWriteId),s=Lm(n,e,i),r=s,o=s.hash();for(let l=0;l<t.length;l++){let h=t[l];ce(h.status===0,"tryToSendTransactionQueue_: items in queue should all be run."),h.status=1,h.retryCount++;let u=_n(e,h.path);r=r.updateChild(u,h.currentOutputSnapshotRaw)}let a=r.val(!0),c=e;n.server_.put(c.toString(),a,l=>{rl(n,"transaction put response",{path:c.toString(),status:l});let h=[];if(l==="ok"){let u=[];for(let d=0;d<t.length;d++)t[d].status=2,h=h.concat(Js(n.serverSyncTree_,t[d].currentWriteId)),t[d].onComplete&&u.push(()=>t[d].onComplete(null,!0,t[d].currentOutputSnapshotResolved)),t[d].unwatcher();Mu(n,yu(n.transactionQueueTree_,e)),bu(n,n.transactionQueueTree_),si(n.eventQueue_,e,h);for(let d=0;d<u.length;d++)bo(u[d])}else{if(l==="datastale")for(let u=0;u<t.length;u++)t[u].status===3?t[u].status=4:t[u].status=0;else{Mn("transaction at "+c.toString()+" failed: "+l);for(let u=0;u<t.length;u++)t[u].status=4,t[u].abortReason=l}Su(n,e)}},o)}function Su(n,e){let t=Iv(n,e),i=il(t),s=Pv(n,t);return KC(n,s,i),i}function KC(n,e,t){if(e.length===0)return;let i=[],s=[],o=e.filter(a=>a.status===0).map(a=>a.currentWriteId);for(let a=0;a<e.length;a++){let c=e[a],l=_n(t,c.path),h=!1,u;if(ce(l!==null,"rerunTransactionsUnderNode_: relativePath should not be null."),c.status===4)h=!0,u=c.abortReason,s=s.concat(Js(n.serverSyncTree_,c.currentWriteId,!0));else if(c.status===0)if(c.retryCount>=kC)h=!0,u="maxretry",s=s.concat(Js(n.serverSyncTree_,c.currentWriteId,!0));else{let d=Lm(n,c.path,o);c.currentInputSnapshot=d;let f=e[a].update(d.val());if(f!==void 0){sl("transaction failed: Data returned ",f,c.path);let m=kt(f);typeof f=="object"&&f!=null&&Wn(f,".priority")||(m=m.updatePriority(d.getPriority()));let g=c.currentWriteId,p=xu(n),b=Tm(m,d,p);c.currentOutputSnapshotRaw=m,c.currentOutputSnapshotResolved=b,c.currentWriteId=Nm(n),o.splice(o.indexOf(g),1),s=s.concat(Sm(n.serverSyncTree_,c.path,b,c.currentWriteId,c.applyLocally)),s=s.concat(Js(n.serverSyncTree_,g,!0))}else h=!0,u="nodata",s=s.concat(Js(n.serverSyncTree_,c.currentWriteId,!0))}si(n.eventQueue_,t,s),s=[],h&&(e[a].status=2,(function(d){setTimeout(d,Math.floor(0))})(e[a].unwatcher),e[a].onComplete&&(u==="nodata"?i.push(()=>e[a].onComplete(null,!1,e[a].currentInputSnapshot)):i.push(()=>e[a].onComplete(new Error(u),!1,null))))}Mu(n,n.transactionQueueTree_);for(let a=0;a<i.length;a++)bo(i[a]);bu(n,n.transactionQueueTree_)}function Iv(n,e){let t,i=n.transactionQueueTree_;for(t=et(e);t!==null&&nr(i)===void 0;)i=yu(i,t),e=bt(e),t=et(e);return i}function Pv(n,e){let t=[];return Dv(n,e,t),t.sort((i,s)=>i.order-s.order),t}function Dv(n,e,t){let i=nr(e);if(i)for(let s=0;s<i.length;s++)t.push(i[s]);vu(e,s=>{Dv(n,s,t)})}function Mu(n,e){let t=nr(e);if(t){let i=0;for(let s=0;s<t.length;s++)t[s].status!==2&&(t[i]=t[s],i++);t.length=i,Cm(e,t.length>0?t:void 0)}vu(e,i=>{Mu(n,i)})}function Nv(n,e){let t=il(Iv(n,e)),i=yu(n.transactionQueueTree_,e);return TC(i,s=>{pp(n,s)}),pp(n,i),wv(i,s=>{pp(n,s)}),t}function pp(n,e){let t=nr(e);if(t){let i=[],s=[],r=-1;for(let o=0;o<t.length;o++)t[o].status===3?(ce(r===o-1,"All SENT_NEEDS_ABORT items should be at beginning of queue."),r=o):t[o].status===1?(ce(r===o-1,"All SENT items should be at beginning of queue."),r=o,t[o].status=3,t[o].abortReason="set"):(ce(t[o].status===0,"Unexpected transaction status in abort"),t[o].unwatcher(),s=s.concat(Js(n.serverSyncTree_,t[o].currentWriteId,!0)),t[o].onComplete&&i.push(t[o].onComplete.bind(null,new Error("set"),!1,null)));r===-1?Cm(e,void 0):t.length=r+1,si(n.eventQueue_,il(e),s);for(let o=0;o<i.length;o++)bo(i[o])}}function jC(n){let e="",t=n.split("/");for(let i=0;i<t.length;i++)if(t[i].length>0){let s=t[i];try{s=decodeURIComponent(s.replace(/\+/g," "))}catch{}e+="/"+s}return e}function QC(n){let e={};n.charAt(0)==="?"&&(n=n.substring(1));for(let t of n.split("&")){if(t.length===0)continue;let i=t.split("=");i.length===2?e[decodeURIComponent(i[0])]=decodeURIComponent(i[1]):Mn(`Invalid query segment '${t}' in query '${n}'`)}return e}var Iy=function(n,e){let t=eR(n),i=t.namespace;t.domain==="firebase.com"&&Yi(t.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),(!i||i==="undefined")&&t.domain!=="localhost"&&Yi("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),t.secure||IT();let s=t.scheme==="ws"||t.scheme==="wss";return{repoInfo:new zh(t.host,t.secure,i,s,e,"",i!==t.subdomain),path:new ut(t.pathString)}},eR=function(n){let e="",t="",i="",s="",r="",o=!0,a="https",c=443;if(typeof n=="string"){let l=n.indexOf("//");l>=0&&(a=n.substring(0,l-1),n=n.substring(l+2));let h=n.indexOf("/");h===-1&&(h=n.length);let u=n.indexOf("?");u===-1&&(u=n.length),e=n.substring(0,Math.min(h,u)),h<u&&(s=jC(n.substring(h,u)));let d=QC(n.substring(Math.min(n.length,u)));l=e.indexOf(":"),l>=0?(o=a==="https"||a==="wss",c=parseInt(e.substring(l+1),10)):l=e.length;let f=e.slice(0,l);if(f.toLowerCase()==="localhost")t="localhost";else if(f.split(".").length<=2)t=f;else{let m=e.indexOf(".");i=e.substring(0,m).toLowerCase(),t=e.substring(m+1),r=i}"ns"in d&&(r=d.ns)}return{host:e,port:c,domain:t,subdomain:i,secure:o,scheme:a,pathString:s,namespace:r}};var Py="-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz",tR=(function(){let n=0,e=[];return function(t){let i=t===n;n=t;let s,r=new Array(8);for(s=7;s>=0;s--)r[s]=Py.charAt(t%64),t=Math.floor(t/64);ce(t===0,"Cannot push at time == 0");let o=r.join("");if(i){for(s=11;s>=0&&e[s]===63;s--)e[s]=0;e[s]++}else for(s=0;s<12;s++)e[s]=Math.floor(Math.random()*64);for(s=0;s<12;s++)o+=Py.charAt(e[s]);return ce(o.length===20,"nextPushId: Length should be 20."),o}})();var lu=class{constructor(e,t,i,s){this.eventType=e,this.eventRegistration=t,this.snapshot=i,this.prevName=s}getPath(){let e=this.snapshot.ref;return this.eventType==="value"?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+Xt(this.snapshot.exportVal())}},cu=class{constructor(e,t,i){this.eventRegistration=e,this.error=t,this.path=i}getPath(){return this.path}getEventType(){return"cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}};var hu=class{constructor(e,t){this.snapshotCallback=e,this.cancelCallback=t}onValue(e,t){this.snapshotCallback.call(null,e,t)}onCancel(e){return ce(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,e)}get hasCancelCallback(){return!!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||this.snapshotCallback.userCallback!==void 0&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}};var rm=class{constructor(e,t){this._repo=e,this._path=t}cancel(){let e=new Sn;return WC(this._repo,this._path,e.wrapCallback(()=>{})),e.promise}remove(){fs("OnDisconnect.remove",this._path);let e=new Sn;return Cy(this._repo,this._path,null,e.wrapCallback(()=>{})),e.promise}set(e){fs("OnDisconnect.set",this._path),au("OnDisconnect.set",e,this._path,!1);let t=new Sn;return Cy(this._repo,this._path,e,t.wrapCallback(()=>{})),t.promise}setWithPriority(e,t){fs("OnDisconnect.setWithPriority",this._path),au("OnDisconnect.setWithPriority",e,this._path,!1),NC("OnDisconnect.setWithPriority",t);let i=new Sn;return XC(this._repo,this._path,e,t,i.wrapCallback(()=>{})),i.promise}update(e){fs("OnDisconnect.update",this._path),DC("OnDisconnect.update",e,this._path);let t=new Sn;return qC(this._repo,this._path,e,t.wrapCallback(()=>{})),t.promise}};var om=class n{constructor(e,t,i,s){this._repo=e,this._path=t,this._queryParams=i,this._orderByCalled=s}get key(){return tt(this._path)?null:pm(this._path)}get ref(){return new ri(this._repo,this._path)}get _queryIdentifier(){let e=py(this._queryParams),t=dm(e);return t==="{}"?"default":t}get _queryObject(){return py(this._queryParams)}isEqual(e){if(e=Si(e),!(e instanceof n))return!1;let t=this._repo===e._repo,i=mm(this._path,e._path),s=this._queryIdentifier===e._queryIdentifier;return t&&i&&s}toJSON(){return this.toString()}toString(){return this._repo.toString()+aA(this._path)}};var ri=class n extends om{constructor(e,t){super(e,t,new Fp,!1)}get parent(){let e=jy(this._path);return e===null?null:new n(this._repo,e)}get root(){let e=this;for(;e.parent!==null;)e=e.parent;return e}},vo=class n{constructor(e,t,i){this._node=e,this.ref=t,this._index=i}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(e){let t=new ut(e),i=xo(this.ref,e);return new n(this._node.getChild(t),i,Dt)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(e){return this._node.isLeafNode()?!1:!!this._node.forEachChild(this._index,(i,s)=>e(new n(s,xo(this.ref,i),Dt)))}hasChild(e){let t=new ut(e);return!this._node.getChild(t).isEmpty()}hasChildren(){return this._node.isLeafNode()?!1:!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}};function Mo(n,e){return n=Si(n),n._checkNotDeleted("ref"),e!==void 0?xo(n._root,e):n._root}function xo(n,e){return n=Si(n),et(n._path)===null?LC("child","path",e,!1):Tv("child","path",e,!1),new ri(n._repo,Vt(n._path,e))}function Om(n){return n=Si(n),new rm(n._repo,n._path)}function Lv(n,e){n=Si(n),fs("push",n._path),au("push",e,n._path,!0);let t=Rv(n._repo),i=tR(t),s=xo(n,i),r=xo(n,i),o;return e!=null?o=wo(r,e).then(()=>r):o=Promise.resolve(r),s.then=o.then.bind(o),s.catch=o.then.bind(o,void 0),s}function ol(n){return fs("remove",n._path),wo(n,null)}function wo(n,e){n=Si(n),fs("set",n._path),au("set",e,n._path,!1);let t=new Sn;return HC(n._repo,n._path,e,null,t.wrapCallback(()=>{})),t.promise}function Um(n){n=Si(n);let e=new hu(()=>{}),t=new uu(e);return VC(n._repo,n,t).then(i=>new vo(i,new ri(n._repo,n._path),n._queryParams.getIndex()))}var uu=class n{constructor(e){this.callbackContext=e}respondsTo(e){return e==="value"}createEvent(e,t){let i=t._queryParams.getIndex();return new lu("value",this,new vo(e.snapshotNode,new ri(t._repo,t._path),i))}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,t){return this.callbackContext.hasCancelCallback?new cu(this,e,t):null}matches(e){return e instanceof n?!e.callbackContext||!this.callbackContext?!0:e.callbackContext.matches(this.callbackContext):!1}hasAnyCallback(){return this.callbackContext!==null}},am=class n{constructor(e,t){this.eventType=e,this.callbackContext=t}respondsTo(e){let t=e==="children_added"?"child_added":e;return t=t==="children_removed"?"child_removed":t,this.eventType===t}createCancelEvent(e,t){return this.callbackContext.hasCancelCallback?new cu(this,e,t):null}createEvent(e,t){ce(e.childName!=null,"Child events should have a childName.");let i=xo(new ri(t._repo,t._path),e.childName),s=t._queryParams.getIndex();return new lu(e.type,this,new vo(e.snapshotNode,i,s),e.prevName)}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,e.prevName)}matches(e){return e instanceof n?this.eventType===e.eventType&&(!this.callbackContext||!e.callbackContext||this.callbackContext.matches(e.callbackContext)):!1}hasAnyCallback(){return!!this.callbackContext}};function Ov(n,e,t,i,s){let r;if(typeof i=="object"&&(r=void 0,s=i),typeof i=="function"&&(r=i),s&&s.onlyOnce){let c=t,l=(h,u)=>{Ry(n._repo,n,a),c(h,u)};l.userCallback=t.userCallback,l.context=t.context,t=l}let o=new hu(t,r||void 0),a=e==="value"?new uu(o):new am(e,o);return YC(n._repo,n,a),()=>Ry(n._repo,n,a)}function al(n,e,t,i){return Ov(n,"value",e,t,i)}function Uv(n,e,t,i){return Ov(n,"child_added",e,t,i)}iC(ri);lC(ri);var nR="FIREBASE_DATABASE_EMULATOR_HOST",lm={},iR=!1;function sR(n,e,t,i){let s=e.lastIndexOf(":"),r=e.substring(0,s),o=Yf(r);n.repoInfo_=new zh(e,o,n.repoInfo_.namespace,n.repoInfo_.webSocketOnly,n.repoInfo_.nodeAdmin,n.repoInfo_.persistenceKey,n.repoInfo_.includeNamespaceInQueryParams,!0,t),i&&(n.authTokenProvider_=i)}function rR(n,e,t,i,s){let r=i||n.options.databaseURL;r===void 0&&(n.options.projectId||Yi("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),tn("Using default host for project ",n.options.projectId),r=`${n.options.projectId}-default-rtdb.firebaseio.com`);let o=Iy(r,s),a=o.repoInfo,c,l;typeof process<"u"&&process.env&&(l=process.env[nR]),l?(c=!0,r=`http://${l}?ns=${a.namespace}`,o=Iy(r,s),a=o.repoInfo):c=!o.repoInfo.secure;let h=s&&c?new ps(ps.OWNER):new xp(n.name,n.options,e);OC("Invalid Firebase Database URL",o),tt(o.path)||Yi("Database URL must point to the root of a Firebase Database (not including a child path).");let u=aR(a,n,h,new vp(n,t));return new cm(u,n)}function oR(n,e){let t=lm[e];(!t||t[n.key]!==n)&&Yi(`Database ${e}(${n.repoInfo_}) has already been deleted.`),$C(n),delete t[n.key]}function aR(n,e,t,i){let s=lm[e.name];s||(s={},lm[e.name]=s);let r=s[n.toURLString()];return r&&Yi("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call."),r=new sm(n,iR,t,i),s[n.toURLString()]=r,r}var cm=class{constructor(e,t){this._repoInternal=e,this.app=t,this.type="database",this._instanceStarted=!1}get _repo(){return this._instanceStarted||(BC(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new ri(this._repo,ht())),this._rootInternal}_delete(){return this._rootInternal!==null&&(oR(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){this._rootInternal===null&&Yi("Cannot call "+e+" on a deleted database.")}};function Fv(n=$0(),e){let t=X0(n,"database").getImmediate({identifier:e});if(!t._instanceStarted){let i=x0("database");i&&lR(t,...i)}return t}function lR(n,e,t,i={}){n=Si(n),n._checkNotDeleted("useEmulator");let s=`${e}:${t}`,r=n._repoInternal;if(n._instanceStarted){if(s===n._repoInternal.repoInfo_.host&&ro(i,r.repoInfo_.emulatorOptions))return;Yi("connectDatabaseEmulator() cannot initialize or alter the emulator configuration after the database instance has started.")}let o;if(r.repoInfo_.nodeAdmin)i.mockUserToken&&Yi('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),o=new ps(ps.OWNER);else if(i.mockUserToken){let a=typeof i.mockUserToken=="string"?i.mockUserToken:b0(i.mockUserToken,n.app.options.projectId);o=new ps(a)}Yf(e)&&I0(e),sR(r,s,i,o)}function cR(n){CT(Y0),Oa(new Gi("database",(e,{instanceIdentifier:t})=>{let i=e.getProvider("app").getImmediate(),s=e.getProvider("auth-internal"),r=e.getProvider("app-check-internal");return rR(i,s,r,t)},"PUBLIC").setMultipleInstances(!0)),ds(K0,j0,n),ds(K0,j0,"esm2020")}var hR={".sv":"timestamp"};function kv(){return hR}var hm=class{constructor(e,t){this.committed=e,this.snapshot=t}toJSON(){return{committed:this.committed,snapshot:this.snapshot.toJSON()}}};function Fm(n,e,t){if(n=Si(n),fs("Reference.transaction",n._path),n.key===".length"||n.key===".keys")throw"Reference.transaction failed: "+n.key+" is a read-only object.";let i=t?.applyLocally??!0,s=new Sn,r=(a,c,l)=>{let h=null;a?s.reject(a):(h=new vo(l,new ri(n._repo,n._path),Dt),s.resolve(new hm(c,h)))},o=al(n,()=>{});return JC(n._repo,n._path,e,r,o,i),s.promise}js.prototype.simpleListen=function(n,e){this.sendRequest("q",{p:n},e)};js.prototype.echo=function(n,e){this.sendRequest("echo",{d:n},e)};cR();var Bv={apiKey:"AIzaSyBhQaR8YuG4CovQgFBaPKd2nZSO7ZjP0PY",authDomain:"taekwondo-wordgame.firebaseapp.com",databaseURL:"https://taekwondo-wordgame-default-rtdb.asia-southeast1.firebasedatabase.app",projectId:"taekwondo-wordgame",storageBucket:"taekwondo-wordgame.firebasestorage.app",messagingSenderId:"376591184218",appId:"1:376591184218:web:d4a4ee50773e787e300363"};var Eo=class{constructor(){this.id=Math.random().toString(36).slice(2,10),this.off=0,this.subs=[]}init(){this.db||(this.db=Fv(ap(Bv,"yasik")),al(Mo(this.db,".info/serverTimeOffset"),e=>this.off=e.val()||0),al(Mo(this.db,".info/connected"),e=>{this.on=!!e.val(),this.onConn&&this.onConn(this.on)}))}p(e){return Mo(this.db,"yasik/shops/"+this.code+(e?"/"+e:""))}now(){return Date.now()+this.off}async exists(e){return this.init(),(await Um(Mo(this.db,"yasik/shops/"+e+"/made"))).exists()}async create(){this.init();for(let e=0;e<30;e++){let t=String(1e3+Math.floor(Math.random()*9e3));if((await Fm(Mo(this.db,"yasik/shops/"+t+"/made"),s=>s?void 0:Date.now())).committed)return t}throw Error("full")}async enter(e){this.init(),this.code=e;let t=this.id,i=this.now(),s=async r=>{let o=await Fm(this.p(r),a=>a&&a.id!==t&&i-(a.at||0)<14e3?void 0:{id:t,at:i});return o.committed&&o.snapshot.val()?.id===t};for(let r of["host","guest"])if(await s(r))return this.role=r,await Om(this.p(r)).remove(),this.beat=setInterval(()=>wo(this.p(r),{id:t,at:kv()}).catch(()=>{}),4e3),r;return null}async load(){return(await Um(this.p("save"))).val()}save(e){return wo(this.p("save"),JSON.stringify(e)).catch(()=>{})}send(e,t){wo(this.p(e),t).catch(()=>{})}cmd(e){Lv(this.p("cmd"),JSON.stringify(e))}watch(e,t){this.subs.push(al(this.p(e),i=>t(i.val())))}cmds(e){ol(this.p("cmd")),this.subs.push(Uv(this.p("cmd"),t=>{let i=t.val();ol(t.ref);try{e(JSON.parse(i))}catch(s){console.warn(s)}}))}async leave(){if(clearInterval(this.beat),this.subs.forEach(e=>e()),this.subs=[],this.role){let e=this.role;this.role=null,await Om(this.p(e)).cancel().catch(()=>{}),await ol(this.p(e)).catch(()=>{}),e==="guest"&&await ol(this.p("in")).catch(()=>{})}}};var Be=n=>document.querySelector(n),Jt=n=>{let e=document.createElement("template");return e.innerHTML=n.trim(),e.content.firstChild},Ao=n=>String(n).replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),un=n=>Math.round(n).toLocaleString("ko-KR"),Qt={g(n,e){try{let t=localStorage.getItem("yasik_"+n);return t==null?e:JSON.parse(t)}catch{return e}},s(n,e){try{localStorage.setItem("yasik_"+n,JSON.stringify(e))}catch{}}},We={look:Qt.g("look",null),coin:Qt.g("coin",1500),own:Qt.g("own",{}),name:Qt.g("name",""),code:Qt.g("code",""),mute:Qt.g("mute",0)},xe,Ae=null,At="h",En="title",Fe=null,hn=null,ft=null,Ht={};var Tu=0,Au=0,Wm="",sr=!0,km=0,Cu=0,zv="",dR=null,ll=new URLSearchParams(location.search).get("r"),we={b:{},init(){if(this.c)return;let n=window.AudioContext||window.webkitAudioContext;if(n){this.c=new n,this.g=this.c.createGain(),this.g.gain.value=We.mute?0:1,this.g.connect(this.c.destination);for(let e of["n_pour","n_cover","n_flip","n_tss","n_drop","n_broth","n_bag","n_cash","n_scrape","n_sizzle","n_street","el_pop","el_bpop1","el_wood1","el_ding1","el_bell1","el_alarm4","el_lvup1","el_win3","el_lose2","el_combo1","el_combo2","el_combo3","el_combo4","el_click","el_swoosh1","el_chime_b1","el_piece2","el_spark1"])fetch("s/"+e+".mp3").then(t=>t.arrayBuffer()).then(t=>this.c.decodeAudioData(t)).then(t=>{this.b[e]=t,e==="n_sizzle"&&(this.siz=this.loop(e)),e==="n_street"&&(this.amb=this.loop(e),this.amb.gain.value=.35)}).catch(()=>{});this.bgm(this.want||"town")}},loop(n){let e=this.c.createBufferSource(),t=this.c.createGain();return e.buffer=this.b[n],e.loop=!0,t.gain.value=0,e.connect(t),t.connect(this.g),e.start(),t},p(n,e=1,t=1,i=0){if(!this.c||!this.b[n])return;let s=this.c.createBufferSource(),r=this.c.createGain();s.buffer=this.b[n],s.playbackRate.value=t,r.gain.value=e,s.connect(r),r.connect(this.g),s.start(this.c.currentTime+i)},bgm(n){this.want=n,this.c&&this.cur!==n&&(this.cur=n,this.m&&this.m.pause(),this.m=new Audio("s/"+n+".mp3"),this.m.loop=!0,this.m.volume=n==="town"?.32:.24,We.mute||this.m.play().catch(()=>{this.cur=""}))},mute(n){We.mute=n,Qt.s("mute",n),this.g&&(this.g.gain.value=n?0:1),this.m&&(n?this.m.pause():this.m.play().catch(()=>{})),Be("#bSnd").textContent=n?"\uC18C\uB9AC \uAEBC\uC9D0":"\uC18C\uB9AC"}};addEventListener("pointerdown",()=>{we.init(),we.c&&we.c.state==="suspended"&&we.c.resume()},!0);document.addEventListener("visibilitychange",()=>{we.m&&(document.hidden?we.m.pause():!We.mute&&we.m.play().catch(()=>{})),we.c&&(document.hidden?we.c.suspend():we.c.resume())});var Du=()=>we.p("el_click",.9),Vv,vn=n=>{let e=Be("#toast");e.textContent=n,e.classList.add("on"),clearTimeout(Vv),Vv=setTimeout(()=>e.classList.remove("on"),1500)},Eu=(n,e)=>{let t=Be("#banner");t.innerHTML=Ao(n)+(e?`<small>${Ao(e)}</small>`:""),t.classList.remove("on"),t.offsetWidth,t.classList.add("on")},sn=n=>{let e=Be("#ui");return e.replaceChildren(...n?[].concat(n):[]),e},St=(n,e,t)=>n.querySelectorAll(e).forEach(i=>i.addEventListener("click",s=>{Du(),t(i,s)})),fR=(n,e="")=>`<span class="ic ${e}"><img alt="" src="${Ht[n]||""}">${n==="fish:bean"?"<u>\uD325</u>":n==="fish:custard"?'<u class="c">\uC288</u>':""}</span>`;function rr(){En="title",Lu(),xe.setView("title"),we.bgm("town");let n=We.name||"\uC0AC\uC7A5\uB2D8";qv();let e=Jt(`<div class="title"><div class="logo"><b>\uC57C\uC2DD\uACE8\uBAA9</b><span>\uB458\uC774\uC11C \uC5EC\uB294 \uBD95\uC5B4\uBE75 \uD3EC\uC7A5\uB9C8\uCC28</span></div><div class="m">
   ${We.code?`<button class="btn" id="co">\uC6B0\uB9AC \uAC00\uAC8C \uB4E4\uC5B4\uAC00\uAE30 (${Ao(We.code)})</button><div class="rw"><button class="btn w" id="jn">\uB2E4\uB978 \uBC88\uD638</button><button class="btn w" id="so">\uD63C\uC790 \uD558\uAE30</button></div>`:'<button class="btn" id="mk">\uB458\uC774 \uD558\uAE30</button><div class="rw"><button class="btn w" id="jn">\uBC88\uD638\uB85C \uB4E4\uC5B4\uAC00\uAE30</button><button class="btn w" id="so">\uD63C\uC790 \uD558\uAE30</button></div>'}
   <button class="btn y" id="dr">\uB0B4 \uCE90\uB9AD\uD130 \uAFB8\uBBF8\uAE30</button></div></div>`);sn(e),St(e,"#mk",pR),St(e,"#co",()=>Nu(We.code)),St(e,"#jn",mR),St(e,"#so",()=>gR()),St(e,"#dr",()=>nx(rr))}function qv(){let n=xl("bung",null);ar(n,"h",We.look||io(0),""),ar(n,"g",dR||io(We.look&&We.look.hair==="bob"?0:1),""),n.players.h.x=4,n.players.h.y=1.45,n.players.g.x=5.05,n.players.g.y=1.45;for(let e of Object.values(n.players))e.dy=-1;n.players.h.hold={k:"bag",c:["fish:bean","fish:bean"]},n.demo=1,n.cust=[{id:1,slot:0,o:["fish:bean"],p:9,pm:10,st:"wait",t:0,v:7},{id:2,slot:3,o:["fish:bean"],p:9,pm:10,st:"wait",t:0,v:31}],n.phase="demo",Ae=n,At="h",ft=null}async function pR(){try{vn("\uAC00\uAC8C \uC790\uB9AC \uC54C\uC544\uBCF4\uB294 \uC911"),Fe=new Eo;let n=await Fe.create();We.code=n,Qt.s("code",n),await Nu(n)}catch(n){console.warn(n),vn("\uC11C\uBC84\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694"),Fe=null}}function mR(){let n="",e=Jt(`<div class="mid board"><h2>\uAC00\uAC8C \uBC88\uD638 4\uC790\uB9AC</h2><div class="paper"><div class="code">----</div><div class="keys">${[1,2,3,4,5,6,7,8,9,"\uC9C0\uC6B0\uAE30",0,"\uC785\uC7A5"].map(t=>`<button class="btn ${t==="\uC785\uC7A5"?"":"w"} s" data-k="${t}">${t}</button>`).join("")}</div></div><div class="row"><button class="btn w s" id="bk">\uB4A4\uB85C</button></div></div>`);sn(e),St(e,"[data-k]",async t=>{let i=t.dataset.k;if(i==="\uC9C0\uC6B0\uAE30")n=n.slice(0,-1);else if(i==="\uC785\uC7A5"){if(n.length<4)return vn("\uBC88\uD638 4\uC790\uB9AC\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694");let s=new Eo;try{if(!await s.exists(n))return vn("\uC5C6\uB294 \uAC00\uAC8C \uBC88\uD638\uC608\uC694")}catch{return vn("\uC11C\uBC84\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694")}return We.code=n,Qt.s("code",n),Nu(n)}else n.length<4&&(n+=i);e.querySelector(".code").textContent=n.padEnd(4,"-")}),St(e,"#bk",rr)}var Yv=()=>({money:0,open:["bung"],shops:{}});async function Nu(n){try{Fe=Fe||new Eo;let e=await Fe.enter(n);if(!e)return vn("\uC774\uBBF8 \uB450 \uBA85\uC774 \uB4E4\uC5B4\uC640 \uC788\uC5B4\uC694"),Fe=null,rr();if(e==="host"){let t=await Fe.load();hn=t?JSON.parse(t):Yv(),_R(n)}else vR(n)}catch(e){console.warn(e),vn("\uC11C\uBC84\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694"),Fe=null,rr()}}function gR(){Fe=null,hn=Qt.g("solo",null)||Yv(),qm()}var Xm=[["bung","\uBD95\uC5B4\uBE75 \uD3EC\uC7A5\uB9C8\uCC28","mold",0],["tang","\uD0D5\uD6C4\uB8E8","tang",15e4],["cafe","\uCE74\uD398","cafe",4e5],["burger","\uD584\uBC84\uAC70","burger",8e5],["pizza","\uD53C\uC790","pizza",15e5]];function qm(){En="map",xe.setView("title"),qv();let n=hn.money,e=Jt(`<div class="mid board"><h2>\uC57C\uC2DD\uACE8\uBAA9 \uAC00\uAC8C</h2><div class="shops">${Xm.map(([t,i,s,r],o)=>{let a=hn.open.includes(t),c=!a&&hn.open.includes(Xm[o-1][0]),l=hn.shops[t];return`<button class="shop ${a?"":"lk"}" data-s="${a?t:""}"><img alt="" src="${Ht[s]}"><span><b>${i}</b><small>${a?l?l.day+"\uC77C\uC9F8 \uC601\uC5C5 \uC911":"\uC0C8\uB85C \uBB38 \uC5F4\uAE30":un(r)+"\uC6D0 \uBAA8\uC73C\uBA74 \uAC1C\uC5C5"}</small>${c?`<span class="svb" style="display:block"><i style="width:${Math.min(100,n/r*100)}%"></i></span>`:""}</span><em>${a?"\uC601\uC5C5":"\uC900\uBE44 \uC911"}</em></button>`}).join("")}</div>
    <p class="dim2" style="color:var(--cr2);margin-top:11px">\uAC00\uC9C4 \uB3C8 ${un(n)}\uC6D0</p><div class="row"><button class="btn w s" id="bk">\uB4A4\uB85C</button></div></div>`);sn(e),St(e,".shop",t=>t.dataset.s?$v(t.dataset.s):vn("\uB2E4\uC74C\uC5D0 \uC5F4\uB9B4 \uAC00\uAC8C\uC608\uC694. \uB3C8\uC740 \uACC4\uC18D \uC313\uC5EC\uC694")),St(e,"#bk",async()=>{Fe&&(await Fe.leave(),Fe=null),rr()})}function $v(n){let e=hn.shops[n],t=xl(n,e?{...e,money:hn.money}:null);t.money=hn.money,Ae=t,At="h",ar(t,"h",We.look,We.name||"\uC0AC\uC7A5\uB2D8"),e&&e.pick&&(t.phase="pick",t.pick=e.pick),xR()}function _R(n){At="h",$v(hn.shops&&hn.last||"bung"),Fe.watch("hello",e=>{if(e&&Ae&&!Ae.demo){let t=JSON.parse(e);t.id!==Bm&&(Bm=t.id,Ae.players.g&&bl(Ae,"g")),!Ae.players.g?(ar(Ae,"g",t.look,t.name),yR("g"),Eu(t.name+" \uB3C4\uCC29","\uAC19\uC774 \uC7A5\uC0AC \uC2DC\uC791"),we.p("el_chime_b1",.8),Ae.ready={},yn=""):(Ae.players.g.look=t.look,Ae.players.g.name=t.name)}}),Fe.watch("guest",e=>{!e&&Ae&&Ae.players.g?(clearTimeout(hl),hl=setTimeout(()=>{Ae&&Ae.players.g&&(bl(Ae,"g"),Bm=null,vn("\uC0C1\uB300\uAC00 \uB098\uAC14\uC5B4\uC694"),yn="")},3500)):clearTimeout(hl)}),Fe.watch("in",e=>{let t=Ae&&Ae.players.g;if(!t||!e)return;let i=e.split("|");t.x=+i[0],t.y=+i[1],t.dx=+i[2],t.dy=+i[3],t.mv=+i[4],t.act=+i[5],t.tk=i[6]||null}),Fe.cmds(e=>Ym(e,"g")),Fe.send("hello",null)}var Bm=null,hl,yn="";function yR(n){let e=Ae.players[n];for(let[t,i]of[[5.5,2.5],[4.5,2.5],[3.5,1.5],[2.5,2.5],[6.5,2.5],[4.5,4.5],[2.5,4.5]])if(!Ti(Ae,Math.floor(t),Math.floor(i))){e.x=t,e.y=i;return}}function vR(n){At="g",Ae=null,En="wait",Cu=performance.now(),xe.setView("play"),sn(Jt('<div class="mid board"><h2>\uAC00\uAC8C\uB85C \uAC00\uB294 \uC911</h2></div>'));let e=()=>Fe&&Fe.send("hello",JSON.stringify({id:Fe.id,look:We.look,name:We.name||"\uC5EC\uBCF4",t:Date.now()%1e6}));e(),Fe.hello=e,Fe.watch("st",t=>{if(!t)return;let i;try{i=JSON.parse(t)}catch{return}Cu=performance.now();let s=!Ae;if(Ae=i,!i.players.g){Ae=s?null:i,performance.now()-(Fe.hT||0)>1200&&(Fe.hT=performance.now(),e());return}(s||!ft)&&(ft={...i.players.g},Au=i.evn,En="play",Jv())}),Fe.watch("host",t=>{clearTimeout(hl),t||(hl=setTimeout(async()=>{if(!Fe||Fe.role!=="guest")return;vn("\uC0C1\uB300\uAC00 \uB098\uAC00\uC11C \uAC00\uAC8C\uB97C \uC774\uC5B4\uBC1B\uC544\uC694");let i=Fe.code;await Fe.leave(),Fe=null,Lu(),Nu(i)},5e3))})}function xR(){ft=Ae.players[At],En="play",Au=Ae.evn,Jv()}function Jv(){xe.setView("play"),Be("#tools").hidden=!1,Be("#pad").hidden=!1,yn="",Wm=Ae.phase,sn()}function Lu(){Be("#hud").hidden=Be("#tools").hidden=Be("#pad").hidden=Be("#coach").hidden=!0,Ae&&!Ae.demo&&At==="h"&&Ou(),Ae=null,ft=null,Be("#ov").replaceChildren(),dl.clear(),we.siz&&(we.siz.gain.value=0)}async function bR(){let n=Fe,e=!n;Lu(),n&&(Fe=null,await n.leave()),e?qm():rr()}function Ou(){!Ae||Ae.demo||At!=="h"||(hn.money=Ae.money,hn.last=Ae.shop,hn.shops[Ae.shop]=Bu(Ae),Fe?Fe.save(hn):Qt.s("solo",hn))}function Ym(n,e){if(!Ae||Ae.demo)return;let t=Ae.players[e];if(!t)return;let i=Ae.phase;switch(n.k){case"grab":n.x!=null&&e!==At&&(t.x=n.x,t.y=n.y,t.dx=n.dx,t.dy=n.dy),Gu(Ae,e,n.tk);break;case"ready":Yu(Ae,e);break;case"buy":$u(Ae,n.t);break;case"pick":Ju(Ae,n.c);break;case"next":Zu(Ae);break;case"emo":Et(Ae,"emo",{x:t.x,y:t.y,id:e});break}(i!==Ae.phase||n.k==="buy"||n.k==="grab"&&i==="prep")&&Ou(),Ru=1}var To=n=>{At==="h"?Ym(n,"h"):Fe&&Fe.cmd(n)},Ru=0,nn={},Gt={x:0,y:0,id:null,cx:0,cy:0},Iu=0;addEventListener("keydown",n=>{n.target.tagName!=="INPUT"&&(nn[n.code]||((n.code==="Space"||n.code==="KeyJ")&&(Iu=1),["KeyE","KeyK","ShiftLeft","ShiftRight"].includes(n.code)&&Kv()),nn[n.code]=1,(n.code.startsWith("Arrow")||n.code==="Space")&&n.preventDefault())});addEventListener("keyup",n=>{nn[n.code]=0});addEventListener("blur",()=>{for(let n in nn)nn[n]=0;ex(),Tu=0});var Zv=0,Kv=()=>{Zv=performance.now()+280},Pu=Be("#pad"),ul=Be("#stick"),jv=ul.firstElementChild;Pu.addEventListener("pointerdown",n=>{if(!(n.target.closest("button")||Gt.id!=null||n.clientX>innerWidth*.62)){Gt.id=n.pointerId,Gt.cx=n.clientX,Gt.cy=n.clientY;try{Pu.setPointerCapture(n.pointerId)}catch{}ul.style.left=n.clientX-62+"px",ul.style.top=n.clientY-62+"px",ul.style.bottom="auto",Qv(n)}});function Qv(n){let e=n.clientX-Gt.cx,t=n.clientY-Gt.cy,i=Math.hypot(e,t),s=46;i>s&&(e*=s/i,t*=s/i,Gt.cx+=(n.clientX-Gt.cx-e)*.25,Gt.cy+=(n.clientY-Gt.cy-t)*.25),Gt.x=e/s,Gt.y=t/s,jv.style.transform=`translate(${e}px,${t}px)`}Pu.addEventListener("pointermove",n=>{n.pointerId===Gt.id&&Qv(n)});function ex(){Gt.id=null,Gt.x=Gt.y=0,jv.style.transform="",ul.style.cssText=""}for(let n of["pointerup","pointercancel"])Pu.addEventListener(n,e=>{e.pointerId===Gt.id&&ex()});var tx=(n,e,t)=>{n.addEventListener("pointerdown",i=>{i.preventDefault(),n.classList.add("dn"),e(),navigator.vibrate&&navigator.vibrate(8)});for(let i of["pointerup","pointercancel","pointerleave"])n.addEventListener(i,()=>{n.classList.remove("dn"),t&&t()})};tx(Be("#bGrab"),()=>Iu=1);tx(Be("#bAct"),()=>{Tu=1,Kv()},()=>Tu=0);Be("#bLove").addEventListener("click",()=>{let n=performance.now();n<(Gt.lv||0)||(Gt.lv=n+900,To({k:"emo"}))});Be("#bSnd").addEventListener("click",()=>{we.mute(We.mute?0:1),Du()});Be("#bOut").addEventListener("click",()=>{Du();let n=Jt('<div class="mid board"><h2>\uC7A5\uC0AC\uB97C \uBA48\uCD9C\uAE4C\uC694</h2><div class="paper dim2">\uADF8\uB0A0 \uC7A5\uC0AC\uB294 \uCC98\uC74C\uBD80\uD130 \uB2E4\uC2DC \uD574\uC694.<br>\uB3C8\uACFC \uBC30\uCE58\uB294 \uADF8\uB300\uB85C \uB0A8\uC544\uC694.</div><div class="row"><button class="btn" id="y">\uB098\uAC00\uAE30</button><button class="btn w" id="n">\uACC4\uC18D \uD558\uAE30</button></div></div>');sn(n),yn="out",St(n,"#y",bR),St(n,"#n",()=>{sn(),yn=""})});Be("#bHelp").addEventListener("click",()=>{Du();let e=Jt(`<div class="mid board"><h2>\uBD95\uC5B4\uBE75 \uAD7D\uB294 \uC21C\uC11C</h2><div class="paper help">${[["batter","\uBC18\uC8FD \uC8FC\uC804\uC790\uB97C \uB4E4\uACE0 \uBE48 \uD2C0\uC5D0 \uBD93\uAE30"],["bean","\uD325\uC774\uB098 \uC288\uD06C\uB9BC\uC744 \uB123\uAE30"],["batter","\uBC18\uC8FD\uC744 \uD55C \uBC88 \uB354 \uBD80\uC5B4 \uB36E\uAE30"],["mold","\uB2E4 \uC775\uC73C\uBA74 \uC791\uC5C5 \uBC84\uD2BC\uC73C\uB85C \uB4A4\uC9D1\uAE30"],["bag","\uBD09\uD22C\uB97C \uB4E4\uACE0 \uC8FC\uBB38\uD55C \uB9CC\uD07C \uB2F4\uAE30"],["coin","\uC190\uB2D8 \uC55E\uC5D0\uC11C \uC8FC\uAE30 \uBC84\uD2BC"],["heart","\uC0C1\uB300 \uC55E\uC5D0\uC11C \uBB3C\uAC74\uC744 \uAC74\uB124\uBA74 \uB458\uC774 \uBC88 \uD301"]].map(t=>`<div><img alt="" src="${Ht[t[0]]}"><span>${t[1]}</span></div>`).join("")}</div><div class="row"><button class="btn y s" id="co">\uD654\uC0B4\uD45C \uB3C4\uC6B0\uBBF8 ${sr?"\uB044\uAE30":"\uCF1C\uAE30"}</button><button class="btn s" id="n">\uB2EB\uAE30</button></div></div>`);sn(e),yn="help",St(e,"#co",t=>{sr=!sr,t.textContent="\uD654\uC0B4\uD45C \uB3C4\uC6B0\uBBF8 "+(sr?"\uB044\uAE30":"\uCF1C\uAE30")}),St(e,"#n",()=>{sn(),yn=""})});var dl=new Map;function zm(n,e,t,i,s){let r=dl.get(n);return r||(r=e(),dl.set(n,r),Be("#ov").append(r)),r.style.transform=`translate(${t.toFixed(1)}px,${i.toFixed(1)}px)`,s.add(n),r}var Ln=(n,e,t,i)=>{n["_"+e]!==t&&(n["_"+e]=t,i(t))},ir=0,Hv=n=>{let e=new Map;return[...n].sort().forEach(t=>e.set(t,(e.get(t)||0)+1)),[...e]};function SR(n){let e=new Set,t=Ae,i=xe.w>900?46:xe.w<430?36:40;if(t&&!t.demo&&En==="play"){let r=t.players[At]?.hold;for(let o of t.cust){if(o.st!=="wait")continue;let a=Gn([1,3,5,7][o.slot]+.5),[c,l]=xe.screen(a,1.32,-3.62),h=o.p/o.pm,u=zm("o"+o.id,()=>Jt(`<div class="ord"><div style="--is:${i}px"><span class="r">${Hv(o.o).map(([f,m])=>`<span class="g">${fR(f)}<b>${m>1?"\xD7"+m:""}</b></span>`).join("")}</span><span class="pt"><i></i></span></div></div>`),Math.max(46,Math.min(xe.w-46,c)),Math.max(i+22,l),e);u.querySelector(".pt i").style.transform=`scaleX(${Math.max(0,h)})`,Ln(u,"f",h<.25?"low":h<.55?"mid":"",f=>u.className="ord "+f);let d=r&&r.k==="bag"?[...r.c].sort().join():"";Ln(u,"g",d,()=>{let f=d?d.split(","):[];Hv(o.o).forEach(([m,_],g)=>{u.querySelectorAll(".g")[g].classList.toggle("got",f.filter(p=>p===m).length>=_)})})}if(t.phase==="open")for(let o in t.tiles){let a=t.tiles[o];if(a.t!=="mold")continue;let c=null,l="",h=0,u="",d="",f=a.f==="bean"?"\uD325":a.f?"\uC288":"";if(a.st==="a"||a.st==="b"?(c=a.p,l="#5fae57",u=f):a.st==="flip"?(d="\uB4A4\uC9D1\uAE30",h=a.p>.55):a.st==="done"?(c=1-a.p,l=a.p>.55?"#e33d2b":"#f5b93b",h=a.p>.55,u=f):a.st==="burnt"?a.p>0?(c=a.p,l="#f5b93b"):d="\uD0D4\uC5B4\uC694":a.st==="fill"&&(d="\uBC18\uC8FD \uB36E\uAE30"),c==null&&!d)continue;let[m,_]=o.split(",").map(Number),[g,p]=d?xe.tileXY(o,.95):xe.screen(Gn(m+.5),.42,Hi(_+1)),b=zm("r"+o+(d?"L":""),()=>Jt(`<div class="ring ${d?"lab":""}"><div><b></b><span></span></div></div>`),g,p,e);if(d)Ln(b,"t",d,x=>b.querySelector("span").textContent=x);else{let x=b.firstChild;x.style.setProperty("--p",(c*100).toFixed(1)),Ln(b,"c",l,S=>x.style.setProperty("--c",S)),Ln(b,"t",u,S=>b.querySelector("b").textContent=S)}b.classList.toggle("hot",!!h)}if(Object.keys(t.players).length>1)for(let o in t.players){let a=xe.people.get(o);if(!a)continue;let[c,l]=xe.screen(Gn(a.x),1.42,Hi(a.y)),h=zm("n"+o,()=>Jt('<div class="nm"><span></span></div>'),c,l,e);Ln(h,"t",t.players[o].name,u=>h.firstChild.textContent=u)}}for(let[r,o]of dl)e.has(r)||(o.remove(),dl.delete(r));let s=En==="play"&&t&&t.phase==="open";if(Be("#hud").hidden=!s,s){Ln(wu,"d",t.day,c=>Be("#dayN").textContent=c+"\uC77C\uC9F8"),Be("#clock i").style.width=Math.min(100,t.time/je.dayLen*100)+"%",ir+=(t.rev-ir)*(1-Math.pow(.002,n)),Math.abs(t.rev-ir)<6&&(ir=t.rev),Be("#rev").textContent=un(ir);let r=t.tg0||(t.tg0=lr(t)),o=lr(t);Be("#goal i").style.width=Math.min(100,ir/o*100)+"%",Ln(wu,"t",o,c=>Be("#goalT").textContent="\uBAA9\uD45C "+un(c)),Ln(wu,"l",t.lost,c=>Be("#lives").innerHTML=[0,1,2].map(l=>`<img alt="" src="${Ht.fish}" class="${l>=3-c?"x":""}">`).join("")),Ln(wu,"c",t.combo,c=>Be("#combo").textContent=c>1?c+" \uCF64\uBCF4":"");let a=Object.keys(t.players).length>1;Be("#love").hidden=!a,Be("#love i").style.width=(t.loveT>0?t.loveT/je.loveTime*100:t.love)+"%",Be("#love").classList.toggle("max",t.loveT>0)}}var wu={},Gv=(n,e,t,i="")=>{let s=Jt(`<div class="fly ${i}">${t}</div>`);s.style.left=n+"px",s.style.top=e+"px",Be("#ov").append(s),setTimeout(()=>s.remove(),1300)};function MR(){if(!(!Ae||!Ae.ev))for(let n of Ae.ev){if(n.n<=Au)continue;Au=n.n;let e=!n.id||n.id===At,t=e?1:.55,i=n.x!=null?Gn(n.x):0,s=n.y!=null?Hi(n.y):0,r=n.x!=null?Math.floor(n.x)+","+Math.floor(n.y):null,o=()=>{let a=xe.tiles.get(r);a&&(a.pop=1)};switch(n.k){case"take":we.p("el_bpop1",.55*t,1.05),o();break;case"put":we.p("el_wood1",.6*t),o();break;case"give":we.p("el_pop",.9),xe.heart(i,s);break;case"bag":we.p("n_bag",.95*t),o();break;case"drop":we.p("n_drop",.95*t,.95+Math.random()*.1),o();break;case"broth":we.p("n_broth",.95*t),o();break;case"pour":we.p("n_pour",t),we.p("n_tss",.7*t,1,.35),o();for(let a=0;a<3;a++)xe.puff(i,.7,s,{op:.4});break;case"plop":we.p(t),o();break;case"cover":we.p("n_cover",t),we.p("n_tss",.85*t,1,.35),we.p("n_flip",.4*t,1.3,.62),o();for(let a=0;a<4;a++)xe.puff(i,.7,s,{op:.45});break;case"flip":we.p("n_flip",1.1*t),we.p("n_tss",.8*t,1,.3),o();for(let a=0;a<5;a++)xe.puff(i,.8,s,{op:.5,v:.9});break;case"ding":we.p("el_ding1",.5);break;case"done":we.p("el_ding1",.65,1.12);for(let a=0;a<4;a++)xe.puff(i,.8,s,{op:.5});break;case"warn":we.p("el_bell1",.45);break;case"burnt":we.p("n_tss",1,.7);for(let a=0;a<8;a++)xe.puff(i,.8,s,{c:"#3a3440",op:.7,sz:.5});break;case"scraped":we.p("n_scrape",.9),we.p("n_scrape",.7,1.1,.25);break;case"bin":we.p("el_piece2",.6*t);break;case"bad":e&&(we.p("el_piece2",.5,.7),n.m&&vn(n.m));break;case"msg":vn(n.m),we.p("el_piece2",.5,.7);break;case"serve":{we.p("n_cash",.95),we.p("el_combo"+Math.min(4,Math.max(1,n.combo)),.4,1,.06);let[a,c]=xe.screen(i,1.2,s);Gv(a,c,"+"+un(n.v)+(n.team?"<small>\uB458\uC774 \uB9CC\uB4E0 \uD301</small>":n.tip?"<small>\uD301 "+un(n.tip)+"</small>":""),n.team?"y":""),n.team&&xe.heart(i,s-.5),o(),e&&navigator.vibrate&&navigator.vibrate(20);break}case"cust":we.p("el_chime_b1",.4,1.05);break;case"hurry":we.p("el_bell1",.45,1.15);break;case"lost":we.p("el_lose2",.5);{let[a,c]=xe.screen(Gn([1,3,5,7][n.slot]+.5),1.3,-3.6);Gv(a,c,"\uC190\uB2D8\uC774 \uB5A0\uB0A8")}break;case"rush":Eu("\uC190\uB2D8 \uBAB0\uB824\uC640\uC694","\uB458\uC774 \uD55C\uAEBC\uBC88\uC5D0"),we.p("el_swoosh1",.7);break;case"love":Eu("\uCC30\uB5A1 \uD638\uD761","\uC7A0\uAE50 \uB3D9\uC548 \uC548 \uD0C0\uACE0 \uC190\uB2D8\uB3C4 \uAE30\uB2E4\uB824\uC694"),we.p("el_lvup1",.8);for(let a of Object.values(Ae.players))xe.heart(Gn(a.x),Hi(a.y));break;case"emo":xe.heart(i,s),we.p("el_spark1",.6);break;case"open":Eu(Ae.day+"\uC77C\uC9F8 \uC7A5\uC0AC","\uBAA9\uD45C "+un(lr(Ae))+"\uC6D0"),we.p("el_lvup1",.6),ir=0;break;case"card":we.p("el_spark1",.8);break;case"buy":we.p("n_cash",.9),n.at&&setTimeout(()=>{let a=xe.tiles.get(n.at);a&&(a.pop=1.5)},60);break;case"lift":we.p("el_swoosh1",.5);break;case"place":we.p("el_wood1",.8,.8);break;case"win":we.p("el_win3",.75);break;case"lose":we.p("el_lose2",.8);break}}}function wR(){if(!Ae||Ae.demo||En!=="play"||["out","help"].includes(yn))return;let n=Ae,e=n.phase==="prep"?["prep",n.day,n.money,JSON.stringify(n.ready),Object.keys(n.players).length].join():n.phase==="pick"?"pick"+n.day+n.pick:n.phase==="result"?"res"+n.day+n.rev:"open";if(e===yn)return;let t=yn;if(yn=e,we.bgm(n.phase==="open"?"malang":"town"),n.phase!==Wm&&(n.phase==="result"&&n.coin&&(We.coin+=n.coin,Qt.s("coin",We.coin)),Wm=n.phase),Be("#pad").hidden=n.phase==="pick"||n.phase==="result",n.phase==="open")return sr=sr&&n.day<=2,sn();if(n.phase==="prep"){let i=Object.keys(n.players).length>1,s=Sl(n),r=Xm[1],o=Jt(`<div class="ptop paper"><b>${n.day}\uC77C\uC9F8 \uC900\uBE44</b><br><span>\uC624\uB298 \uC190\uB2D8 \uC57D ${Math.round(je.dayLen/s.gap)+1}\uBA85 \xB7 \uD55C \uBC88\uC5D0 ${s.size}\uAC1C\uAE4C\uC9C0${n.day>=3?" \xB7 \uBAB0\uB824\uC624\uB294 \uB54C 2\uBC88":""}</span><br><span>\uAC00\uC9C4 \uB3C8 ${un(n.money)}\uC6D0 \xB7 \uD0D5\uD6C4\uB8E8 \uAC1C\uC5C5\uAE4C\uC9C0 ${un(Math.max(0,r[3]-n.money))}\uC6D0</span></div>`),a=Jt(`<div class="goods L">${vl[n.shop].map(([h,u])=>`<button class="gd ${n.money<u?"no":""}" data-t="${h}"><img alt="" src="${Ht[h]}">${h==="mold"?"\uBD95\uC5B4\uBE75 \uD2C0":"\uC870\uB9AC\uB300"}<br><em>${un(u)}</em></button>`).join("")}</div>`),c=Jt(`<div class="goods"><button class="gd" id="dr"><img alt="" src="${Ht.me}">\uAFB8\uBBF8\uAE30</button>${Fe&&!i?`<button class="gd" id="iv"><img alt="" src="${Ht.heart}">\uCD08\uB300\uD558\uAE30</button>`:""}${Fe?"":`<button class="gd" id="mp"><img alt="" src="${Ht.fish}">\uAC00\uAC8C \uBAA9\uB85D</button>`}</div>`),l=Jt(`<div class="rdy"><small>${i?n.ready.h||n.ready.g?n.ready[At]?"\uC0C1\uB300\uB97C \uAE30\uB2E4\uB9AC\uB294 \uC911":"\uC0C1\uB300\uB294 \uC900\uBE44\uB410\uC5B4\uC694":"\uB458 \uB2E4 \uB204\uB974\uBA74 \uC2DC\uC791":Fe?"\uAC00\uAC8C \uBC88\uD638 "+Ao(Fe.code):""}</small><button class="btn ${n.ready[At]?"on2 w":"g"}">${n.ready[At]?"\uC900\uBE44 \uCDE8\uC18C":"\uC7A5\uC0AC \uC2DC\uC791"}</button></div>`);sn([o,a,c,l]),St(a,".gd",h=>To({k:"buy",t:h.dataset.t})),St(c,"#dr",()=>nx(()=>{xe.setView("play"),Be("#pad").hidden=Be("#tools").hidden=!1,En="play",yn="",sn();let h=Ae&&Ae.players[At];h&&(h.look=We.look,h.name=We.name||h.name),Fe&&At==="g"&&Fe.hello(),Ru=1})),St(c,"#iv",TR),St(c,"#mp",()=>{Lu(),qm()}),St(l,".btn",()=>To({k:"ready"}));return}if(n.phase==="pick"){let i=Jt(`<div class="mid board"><h2>\uAC00\uAC8C\uC5D0 \uB354\uD560 \uAC83 \uD558\uB098</h2><div class="cards">${n.pick.map(s=>{let r=Ji[s];return`<button class="card" data-c="${s}"><img alt="" src="${Ht[r.g]}"><b>${r.t}</b><small>${r.d}</small></button>`}).join("")}</div></div>`);sn(i),we.p("el_swoosh1",.6),St(i,".card",s=>To({k:"pick",c:s.dataset.c}));return}if(n.phase==="result"){let i=n.stat||{},s=i.burnt>=4?`\uBD95\uC5B4\uBE75 ${i.burnt}\uAC1C\uB97C \uD0DC\uC6E0\uC5B4\uC694. \uD55C \uBA85\uC740 \uBD88\uD310 \uC55E\uC744 \uB9E1\uC544 \uBCF4\uC138\uC694`:n.lost>=2?"\uC190\uB2D8\uC744 \uAE30\uB2E4\uB9AC\uAC8C \uD588\uC5B4\uC694. \uBBF8\uB9AC \uAD6C\uC6CC \uB450\uBA74 \uBE68\uB77C\uC694":i.wrong>=3?"\uC8FC\uBB38\uACFC \uB2E4\uB978 \uBD09\uD22C\uAC00 \uB9CE\uC558\uC5B4\uC694. \uC8FC\uBB38\uD45C\uB97C \uBA3C\uC800 \uBCF4\uC138\uC694":n.team<2&&Object.keys(n.players).length>1?"\uC11C\uB85C \uAC74\uB124\uC8FC\uBA74 \uD301\uC774 \uB298\uC5B4\uC694":n.stars>=3?"\uBE48\uD2C8\uC5C6\uB294 \uD558\uB8E8\uC600\uC5B4\uC694":"\uD2C0\uC774 \uC26C\uC9C0 \uC54A\uAC8C \uACC4\uC18D \uCC44\uC6CC \uBCF4\uC138\uC694",r=[["\uBC1B\uC740 \uC190\uB2D8",n.served,"\uBA85"],["\uC74C\uC2DD\uAC12",n.rev-n.tips,"\uC6D0"],["\uD301",n.tips,"\uC6D0"],...Object.keys(n.players).length>1?[["\uB458\uC774 \uB9CC\uB4E0 \uC8FC\uBB38",n.team,"\uBC88"]]:[],["\uCD5C\uACE0 \uCF64\uBCF4",n.bestCombo,"\uBC88"]],o=Jt(`<div class="mid"><div class="paper rcp"><h3>${n.ok?n.day+"\uC77C\uC9F8 \uC7A5\uC0AC \uB05D":"\uC624\uB298\uC740 \uC5EC\uAE30\uAE4C\uC9C0"}</h3>${r.map(c=>`<div class="ln"><span>${c[0]}</span><span><span data-n="${c[1]}">0</span>${c[2]}</span></div>`).join("")}<div class="ln t"><span>\uC624\uB298 \uBC88 \uB3C8</span><span><span data-n="${n.rev}">0</span>\uC6D0</span></div><div class="stars">${[1,2,3].map(()=>`<img alt="" src="${Ht.fish}">`).join("")}</div><div class="tipbox">${s}</div><div class="ln" style="justify-content:center;gap:6px;font-size:17px;margin-top:5px">\uAFB8\uBBF8\uAE30 \uCF54\uC778 +${un(n.coin)}</div></div><div class="row"><button class="btn ${n.ok?"g":""}" id="nx">${n.ok?"\uB2E4\uC74C \uB0A0":"\uB2E4\uC2DC \uB3C4\uC804"}</button></div></div>`);sn(o);let a=[...o.querySelectorAll("[data-n]")];a.forEach((c,l)=>ER(c,+c.dataset.n,260+l*240,l===a.length-1?900:420)),setTimeout(()=>[...o.querySelectorAll(".stars img")].forEach((c,l)=>{l<n.stars&&setTimeout(()=>{c.classList.add("on"),we.p("el_combo"+(l+2),.7)},l*330)}),260+a.length*240+800),St(o,"#nx",()=>To({k:"next"}))}}function ER(n,e,t,i){let s=performance.now()+t,r=0,o=a=>{let c=Math.max(0,Math.min(1,(a-s)/i)),l=1-Math.pow(1-c,3);n.textContent=un(e*l),c>0&&c<1&&a-r>65&&(r=a,we.p("el_click",.35,1+c*.5)),c<1&&n.isConnected&&requestAnimationFrame(o)};requestAnimationFrame(o)}async function TR(){let n=location.origin+location.pathname+"?r="+Fe.code,e=Jt(`<div class="mid board"><h2>\uAC19\uC774 \uD560 \uC0AC\uB78C \uCD08\uB300</h2><div class="paper"><div class="dim2">\uAC00\uAC8C \uBC88\uD638</div><div class="code">${Ao(Fe.code)}</div><div class="dim2">\uB9C1\uD06C\uB97C \uBCF4\uB0B4\uBA74 \uB204\uB974\uC790\uB9C8\uC790 \uB4E4\uC5B4\uC640\uC694</div></div><div class="row"><button class="btn" id="sh">\uB9C1\uD06C \uBCF4\uB0B4\uAE30</button><button class="btn w" id="n">\uB2EB\uAE30</button></div></div>`);sn(e),yn="help",St(e,"#n",()=>{sn(),yn=""}),St(e,"#sh",async()=>{try{navigator.share?await navigator.share({title:"\uC57C\uC2DD\uACE8\uBAA9",text:"\uBD95\uC5B4\uBE75 \uD3EC\uC7A5\uB9C8\uCC28 \uAC19\uC774 \uD558\uC790",url:n}):(await navigator.clipboard.writeText(n),vn("\uB9C1\uD06C\uB97C \uBCF5\uC0AC\uD588\uC5B4\uC694"))}catch{}})}var cl=[["\uBA38\uB9AC","hair",Ch,"hc","\uBA38\uB9AC\uC0C9",Ra],["\uC637","out",Lf,"oc","\uC637 \uC0C9",yi],["\uBAA8\uC790","hat",Of,"tc","\uBAA8\uC790 \uC0C9",yi],["\uC5BC\uAD74","face",Uf,"skin","\uD53C\uBD80\uC0C9",Ca],["\uC18C\uD488","ex",Ff,"ap","\uC55E\uCE58\uB9C8",yi]],Vm={};function nx(n){En="dress",Be("#hud").hidden=Be("#pad").hidden=Be("#tools").hidden=Be("#coach").hidden=!0,xe.setView("dress");let e=0,t={...We.look};xe.mir||(xe.mir=new xi(t),xe.S.add(xe.mir.root),xe.mirPl=new Qe().cyl("#8f5328",.6,.66,.12,0,.02,0,{seg:40}).cyl("#ef5a2c",.6,.6,.04,0,.08,0,{seg:40}).cyl("#fff3df",.5,.5,.046,0,.08,0,{seg:40}).mesh(),xe.S.add(xe.mirPl)),xe.mir.root.visible=xe.mirPl.visible=!0,xe.mir.set(t),xe.mir.root.position.y=.03;let i=Jt(`<div class="dtop"><div><button class="btn w s" id="ok">\uB2E4 \uB410\uC5B4\uC694</button><br><input class="nmi" maxlength="6" placeholder="\uC774\uB984" value="${Ao(We.name)}" aria-label="\uC774\uB984"></div><div class="coin"><img alt="" src="${Ht.coin}"><span></span></div></div>`),s=Jt('<div class="dress board"></div>');sn([i,s]);let r=()=>cl.reduce((c,l)=>{let h=l[2].find(u=>u[0]===t[l[1]]);return c+(h[2]&&!We.own[l[1]+h[0]]?h[2]:0)},0),o=()=>{let[c,l,h,u,d,f]=cl[e];i.querySelector(".coin span").textContent=un(We.coin);let m=r();s.innerHTML=`<div class="tabs">${cl.map((_,g)=>`<button class="${g===e?"on":""}" data-i="${g}">${_[0]}</button>`).join("")}</div><div class="grid">${h.map(_=>{let g=l+_[0];if(!Vm[g]){let p=new xi({...io(l==="hair"?1:0),hat:"none",ap:l==="ex"?-1:8,...l==="hair"?{hc:2}:{},[l]:_[0]});p.anim(.01,0,0,0),Vm[g]=l==="out"?xe.icon(p.root,80,{from:[.5,1.05,2.6],at:[0,.42,0]}):xe.icon(p.root,84,{from:[.6,1.2,2.35],at:[0,l==="hat"?.94:.84,0]})}return`<button class="it ${t[l]===_[0]?"on":""}" data-v="${_[0]}"><img alt="" src="${Vm[g]}">${_[1]}${_[2]&&!We.own[l+_[0]]?`<em>${un(_[2])}</em>`:""}</button>`}).join("")}</div><div class="sw"><span>${d}</span>${u==="ap"?`<button class="nn ${t.ap<0?"on":""}" data-c="-1" aria-label="\uC55E\uCE58\uB9C8 \uC5C6\uC74C"></button>`:""}${f.map((_,g)=>`<button style="background:${_}" class="${t[u]===g?"on":""}" data-c="${g}" aria-label="${d} ${g+1}"></button>`).join("")}</div>${m?`<button class="btn y" id="by">${un(m)} \uCF54\uC778\uC73C\uB85C \uC0AC\uAE30</button>`:""}`,St(s,"[data-i]",_=>{e=+_.dataset.i,o()}),St(s,".it",_=>{let g=s.querySelector(".grid").scrollTop;t[l]=_.dataset.v,xe.mir.set(t),xe.mir.setMood("happy"),xe.mjump=.5,we.p("el_pop",.6),a(),o(),s.querySelector(".grid").scrollTop=g}),St(s,"[data-c]",_=>{t[u]=+_.dataset.c,xe.mir.set(t),a(),o()}),St(s,"#by",()=>{let _=r();if(We.coin<_)return vn("\uCF54\uC778\uC774 "+un(_-We.coin)+" \uBAA8\uC790\uB77C\uC694. \uC7A5\uC0AC\uD558\uBA74 \uC313\uC5EC\uC694");We.coin-=_;for(let g of cl){let p=g[2].find(b=>b[0]===t[g[1]]);p[2]&&(We.own[g[1]+p[0]]=1)}Qt.s("coin",We.coin),Qt.s("own",We.own),we.p("n_cash",1),we.p("el_spark1",.7,1,.15),a(),o()})},a=()=>{let c={...We.look};for(let l of cl){let h=l[2].find(u=>u[0]===t[l[1]]);(!h[2]||We.own[l[1]+h[0]])&&(c[l[1]]=t[l[1]]),c[l[3]]=t[l[3]]}We.look=c,Qt.s("look",c)};o(),St(i,"#ok",()=>{We.name=i.querySelector("input").value.trim().slice(0,6),Qt.s("name",We.name),a(),Ht.me=ix(),xe.mir.root.visible=xe.mirPl.visible=!1,n()})}var ix=()=>{let n=new xi(We.look);return n.anim(.01,0,0,0),xe.icon(n.root,72,{from:[.6,1.3,2.9],at:[0,.82,0]})},Wv=0,Hm=0,Gm=0,Xv="";function sx(n){requestAnimationFrame(sx);let e=Math.min(.1,(n-Wv)/1e3||.016);Wv=n,rx(e)}function rx(n){let e=Ae,t=En==="play"&&e&&!e.demo,i=null,s=null;if(t&&ft){let r=(e.phase==="open"||e.phase==="prep")&&!["out","help"].includes(yn),o=Gt.x+(nn.ArrowRight||nn.KeyD?1:0)-(nn.ArrowLeft||nn.KeyA?1:0),a=Gt.y+(nn.ArrowDown||nn.KeyS?1:0)-(nn.ArrowUp||nn.KeyW?1:0),c=Math.hypot(o,a);c>1&&(o/=c,a/=c),At==="h"&&e.players.h!==ft&&(ft=e.players.h),r?zu(e,ft,o,a,n):ft.mv=0;let l=e.phase==="prep"&&e.players[At]?.lift;i=r?Vu(e,ft,!!l):null,i&&e.phase==="prep"&&!l&&e.tiles[i]?.fix&&(i=null);let h=Tu||nn.KeyE||nn.KeyK||nn.ShiftLeft||nn.ShiftRight||performance.now()<Zv?1:0;ft.act=h,ft.tk=i,Iu&&(Iu=0,r&&To({k:"grab",tk:i,x:+ft.x.toFixed(3),y:+ft.y.toFixed(3),dx:+ft.dx.toFixed(2),dy:+ft.dy.toFixed(2)}));let u=e.players[At],d=ju({...e,players:{...e.players,[At]:{...u,x:ft.x,y:ft.y,dx:ft.dx,dy:ft.dy}}},At,i),f=Be("#bGrab"),m=Be("#bAct");Ln(f,"t",d.g||(e.phase==="prep"?"\uB4E4\uAE30":"\uC7A1\uAE30"),p=>f.firstChild.textContent=p),f.classList.toggle("dim",!d.g),Ln(m,"t",d.a||"\uC791\uC5C5",p=>m.firstChild.textContent=p),m.classList.toggle("dim",!d.a),m.classList.toggle("go",!!d.a),m.hidden=e.phase!=="open",Be("#bLove").hidden=Object.keys(e.players).length<2,sr&&e.phase==="open"&&(s=Qu({...e,players:{...e.players,[At]:{...u,x:ft.x,y:ft.y}}},At));let _=Be("#coach");if(_.hidden=!s,s&&Ln(_,"t",s.t,p=>_.textContent=p),At==="h"){for(Hm+=n;Hm>=1/30;){Hm-=1/30;let p=e.phase;Ku(e,1/30),p!==e.phase&&Ou()}if(Fe&&(km+=n,km>.1||Ru)){km=0,Ru=0;let p=JSON.stringify(e,(b,x)=>typeof x=="number"&&!Number.isInteger(x)?Math.round(x*1e3)/1e3:b==="tg0"||b==="seed"?void 0:x);p!==zv&&(zv=p,Fe.send("st",p))}}else if(Fe){if(Gm+=n,Gm>.075){Gm=0;let p=[ft.x.toFixed(2),ft.y.toFixed(2),ft.dx.toFixed(2),ft.dy.toFixed(2),ft.mv.toFixed(1),h,i||""].join("|");p!==Xv&&(Xv=p,Fe.send("in",p))}performance.now()-Cu>9e3&&e.phase==="open"&&(Cu=performance.now(),vn("\uC0C1\uB300 \uD654\uBA74\uC774 \uAEBC\uC838 \uC788\uC5B4\uC694"))}let g=Object.values(e.tiles).filter(p=>p.t==="mold"&&["a","b","flip","done"].includes(p.st)).length;we.siz&&(we.siz.gain.value+=((e.phase==="open"?Math.min(.55,g*.2):0)-we.siz.gain.value)*.08)}(En==="play"||e&&e.demo)&&MR(),En==="dress"&&xe.mir&&(xe.mirT=(xe.mirT||0)+n,xe.mjump=Math.max(0,(xe.mjump||0)-n),xe.mir.root.position.y=.1+Math.abs(Math.sin(xe.mjump*Math.PI*2))*.14,xe.mir.root.rotation.y=Math.sin(xe.mirT*.7)*.45,xe.mir.anim(n,0,0,xe.mjump>0?4:0),xe.mjump||xe.mir.setMood("")),xe.sync(e,t?At:null,t?ft:null,n,i,s?.k),SR(n),t&&wR()}(async()=>{try{await Promise.all([Df("a/"),document.fonts.load("40px Jua")]),We.look||(We.look=io(ll?1:0),Qt.s("look",We.look)),xe=new Ih(Be("#cv")),xe.redrawSign(),xe.resize(),addEventListener("resize",()=>xe.resize());for(let n of["fish:bean","fish:custard","oden","bag","batter","bean","custard","mold","counter","coin","heart","shoe","fire","pan","jar"])Ht[n]=xe.icon(Vi(n),n==="mold"?100:84,n.startsWith("fish")?{dir:[.1,1.6,1]}:{});Ht.fish=Ht["fish:bean"],Ht.tang=xe.icon(Vi("tang")),Ht.cafe=xe.icon(Vi("cafe")),Ht.burger=xe.icon(Vi("burger")),Ht.pizza=xe.icon(Vi("pizza")),Ht.me=ix(),Be("#bLove").innerHTML=`<img alt="\uD558\uD2B8 \uBCF4\uB0B4\uAE30" src="${Ht.heart}">`,Be("#bSnd").textContent=We.mute?"\uC18C\uB9AC \uAEBC\uC9D0":"\uC18C\uB9AC",ll&&/^\d{4}$/.test(ll)&&(We.code=ll,Qt.s("code",ll)),rr(),requestAnimationFrame(sx),Be("#load").style.opacity=0,setTimeout(()=>Be("#load").remove(),450),window.__g={get st(){return Ae},get pos(){return ft},S:ed,W:xe,M:Bf,tick:rx,run:Ym,me:We,get net(){return Fe},get mode(){return En}}}catch(n){console.error(n),Be("#load p").textContent="\uD654\uBA74\uC744 \uC5EC\uB294 \uB370 \uC2E4\uD328\uD588\uC5B4\uC694. \uC0C8\uB85C\uACE0\uCE68\uD574 \uC8FC\uC138\uC694"}})();addEventListener("pagehide",()=>{At==="h"&&Ou()});document.addEventListener("contextmenu",n=>n.preventDefault());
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
