import * as T from 'three';import {ch3} from '../src/ch3.js';
window.go=async()=>{const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(1840,900);R.outputColorSpace=T.SRGBColorSpace;document.body.append(R.domElement);const S=new T.Scene;S.background=new T.Color('#e8d8bc');const t=await new T.TextureLoader().loadAsync('a/ch3.webp');t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
 S.add(new T.HemisphereLight('#ffffff','#ffe9d8',2.1));const d=new T.DirectionalLight('#fff4e2',1.5);d.position.set(1.5,2.5,3);S.add(d);
 [0,-.6,-1.57,3.14,.7].forEach((r,i)=>{const c=ch3(t,{bald:0});c.root.rotation.y=r;c.root.position.x=(i-2)*.78;S.add(c.root)});const C=new T.PerspectiveCamera(18,1840/900,.1,50);C.position.set(0,1.15,6.1);C.lookAt(0,.64,0);R.render(S,C)}
