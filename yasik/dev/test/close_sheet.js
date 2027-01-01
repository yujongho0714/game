import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {Close} from '../src/close.js';
import {fireTick} from '../src/models.js';
window.run=async(list,cols,w,h)=>{const n=list.length,rows=Math.ceil(n/cols),c=document.querySelector('canvas'),R=new T.WebGLRenderer({canvas:c,antialias:true,preserveDrawingBuffer:true});R.setSize(cols*w,rows*h);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.autoClear=false;const env=new T.PMREMGenerator(R).fromScene(new RoomEnvironment,.04).texture;
 const go=()=>{const K=new Close(env);list.forEach((steps,i)=>{const r={left:(i%cols)*w,bottom:(Math.floor(i/cols)+1)*h,width:w-4,height:h-4};let o=null;const k='k'+i;let tm=0;for(const[a,sec]of steps){const N=Math.round(sec/.033);for(let j=0;j<N;j++){const A=typeof a==='function'?a(j/N):a;o=K.pick(k,A,.033);tm+=.033;if(o&&K.K[o.z]){K.K[o.z].draw(o,.033);K.K[o.z].fit(w/h)}else if(o)K.draw(R,r,rows*h,o,.033)}}fireTick(tm);if(o)K.draw(R,r,rows*h,o,.001)})};
 go();await new Promise(r=>setTimeout(r,900));go()};
window.ok=1;
