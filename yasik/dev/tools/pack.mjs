// 무료(CC0) KayKit 모델 → 작은 묶음 파일
import fs from 'fs';import path from 'path';
const R='/home/claude/vendor/KayKit-Restaurant-Bits-1.0/addons/kaykit_restaurant_bits/Assets/gltf/';
const C=path.dirname(fs.readdirSync('/home/claude/vendor/KayKit-City-Builder-Bits-1.0',{recursive:true}).map(f=>'/home/claude/vendor/KayKit-City-Builder-Bits-1.0/'+f).find(f=>f.endsWith('building_A_withoutBase.gltf')))+'/';
const list=[[R,'r',['pot_large','pot_A','chair_stool','crate','crate_lid','jar_A_medium','jar_B_medium','jar_C_medium','papertowel','menu','bowl','bowl_small','ketchup','mustard','cuttingboard','crate_onions','crate_potatoes','lid_large']],
[C,'c',['building_A_withoutBase','building_B_withoutBase','building_C_withoutBase','building_D_withoutBase','building_E_withoutBase','building_F_withoutBase','streetlight','bench','trash_A','trash_B','dumpster','firehydrant','box_A','box_B','car_hatchback','car_taxi','bush']]];
const bins=[],idx={};let off=0;const add=b=>{while(off%4){bins.push(Buffer.alloc(1));off++}const o=off;bins.push(b);off+=b.length;return o};
for(const[D,t,names]of list)for(const n of names){const j=JSON.parse(fs.readFileSync(D+n+'.gltf'));const buf=j.buffers.map(b=>fs.readFileSync(D+b.uri));
  const get=i=>{const a=j.accessors[i],v=j.bufferViews[a.bufferView],T={5126:Float32Array,5123:Uint16Array,5125:Uint32Array}[a.componentType],N={SCALAR:1,VEC2:2,VEC3:3}[a.type]*a.count;const s=(v.byteOffset||0)+(a.byteOffset||0);return new T(buf[v.buffer].buffer.slice(buf[v.buffer].byteOffset+s,buf[v.buffer].byteOffset+s+N*T.BYTES_PER_ELEMENT))};
  let P=[],No=[],U=[],I=[];
  const walk=(ni,o)=>{const nd=j.nodes[ni],tr=nd.translation||[0,0,0],q=[o[0]+tr[0],o[1]+tr[1],o[2]+tr[2]];
    if(nd.mesh!=null)for(const p of j.meshes[nd.mesh].primitives){const b=P.length/3,a=get(p.attributes.POSITION);for(let i=0;i<a.length;i++)P.push(a[i]+q[i%3]);No.push(...get(p.attributes.NORMAL));U.push(...get(p.attributes.TEXCOORD_0));for(const i of get(p.indices))I.push(i+b)}
    for(const c of nd.children||[])walk(c,q)};
  for(const r of j.scenes[0].nodes)walk(r,[0,0,0]);
  idx[n]={t,v:P.length/3,p:add(Buffer.from(new Float32Array(P).buffer)),n:add(Buffer.from(new Int8Array(No.map(x=>Math.round(x*127))).buffer)),u:add(Buffer.from(new Float32Array(U).buffer)),i:add(Buffer.from(new Uint16Array(I).buffer)),c:I.length};
  if(!idx._tex)idx._tex={};idx._tex[t]=D+j.images[0].uri}
for(const t in idx._tex)fs.copyFileSync(idx._tex[t],'dist/a/tex_'+t+'.png');delete idx._tex;
fs.writeFileSync('dist/a/kit.bin',Buffer.concat(bins));fs.writeFileSync('src/kit.json',JSON.stringify(idx));console.log(off,fs.readdirSync('dist/a').map(f=>f+fs.statSync('dist/a/'+f).size))
