import * as THREE from 'three';
import {createRequire} from 'node:module';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const {createCanvas}=createRequire(import.meta.url)('@napi-rs/canvas');
const document={createElement:()=>createCanvas(1,1)},V=(...a)=>new THREE.Vector3(...a),std=(color,metalness=0,roughness=.6,extra={})=>new THREE.MeshStandardMaterial({color,metalness,roughness,...extra}),box=(x,y,z,m)=>new THREE.Mesh(new THREE.BoxGeometry(x,y,z),m),canvasTexture=(w,h,f)=>{const c=createCanvas(w,h);f(c.getContext('2d'),w,h);return new THREE.CanvasTexture(c)},corr={rooms:[{kind:'flim',x:-4.2,z0:-5.7,z1:-9.7,g:new THREE.Group()}]},scene=new THREE.Scene(),instruments=[],clickables=[],tone=()=>{},v2={};
let lastPick;
const src=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8').split('<script type="module">')[1].split('</script>')[0];
const part=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)));
eval(part('function instrument(parent','const turretV2=')+part('function decayV2','function acquireV2')+`
 const paintDesk=d=>FLIM213.draw(d);
 const a=FLIM213,s=a.state;
 scene.add(lifetimeRoom.g);paintDesk(lifeDesk);scene.updateMatrixWorld(true);
 assert(Math.abs(lifeDesk.m.position.z-lifetimeRoom.z1)<.07);assert(lifeDesk.m.position.y>2);
 const eye=V(-4.2,1.6,-6.43),strips=clickables.slice(-2);
 function fire(m,u,v){
  const pt=m.localToWorld(V((u-.5)*m.geometry.parameters.width,(.5-v)*m.geometry.parameters.height,0));
  lastPick=new THREE.Raycaster(eye,pt.sub(eye).normalize()).intersectObjects(clickables,false)[0];
  assert.equal(lastPick?.object,m);m.userData.onClick();scene.updateMatrixWorld(true)
 }
 function tap(i,n){fire(strips[i],(n+.5)/(i?5:9),.5)}
 function wall(i){const b=lifeDesk.buttons[i];fire(lifeDesk.m,(b.x+b.w/2)/1024,(b.y+b.h/2)/640)}
 a.action('run');assert(!s.run);paintDesk(lifeDesk);
 tap(0,0);assert(!a.status().ray.ok);
 for(const i of [2,3,5,8]){tap(0,i);tap(0,i)}
 assert(a.status().ray.ok);
 tap(1,4);assert(!s.run);tap(1,0);tap(1,4);assert(!s.run);
 tap(1,1);for(let i=0;i<4;i++)tap(1,3);
 assert(a.status().ready);if(process.env.EXPORT_PANELS)fs.writeFileSync('Focus.png',lifeDesk.g.canvas.toBuffer('image/png'));
 tap(1,4);assert(s.run);assert(Math.abs(s.readout.tau-2.5)<.35);
 if(process.env.EXPORT_PANELS)fs.writeFileSync('TCSPC.png',lifeDesk.g.canvas.toBuffer('image/png'));
 wall(4);assert(s.hold);a.action('hold');a.update(V(0,1.6,0));assert(s.hold);
 a.action('trim',1);assert(!s.run&&!s.readout);a.action('reset');paintDesk(lifeDesk);
 assert(!s.light&&!s.sample);if(process.env.EXPORT_PANELS)fs.writeFileSync('Align.png',lifeDesk.g.canvas.toBuffer('image/png'));
 console.log('Verified wall monitor, controller-ray input, alignment, focus gate, decay, hold and reset.')
`)
