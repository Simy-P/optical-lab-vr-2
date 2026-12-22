import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as THREE from 'three';
const source=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const start=source.indexOf('function createPhoneMovement('),end=source.indexOf('// ── pints',start);
assert(start>=0&&end>start);
const {createPhoneMovement,desktopWalk}=eval(source.slice(start,end)+'\n;({createPhoneMovement,desktopWalk})');
class Target{
 constructor(){this.events=new Map();this.captured=new Set();this.hidden=false}
 addEventListener(name,fn){if(!this.events.has(name))this.events.set(name,[]);this.events.get(name).push(fn)}
 fire(name,e={}){e.preventDefault??=()=>e.prevented=true;e.stopPropagation??=()=>e.stopped=true;for(const fn of this.events.get(name)||[])fn(e);return e}
 setPointerCapture(id){this.captured.add(id)}
 hasPointerCapture(id){return this.captured.has(id)}
 releasePointerCapture(id){this.captured.delete(id)}
 getBoundingClientRect(){return {left:10,right:160,top:300,bottom:450,width:150,height:150}}
}
const host=new Target(),doc=new Target(),media=new Target(),xr=new Target(),pad=new Target(),grid=new Target();
const buttons=['w','a','d','s'].map(dir=>({dataset:{dir},attr:{},closest:()=>buttons.find(b=>b.dataset.dir===dir),setAttribute(k,v){this.attr[k]=v}}));
pad.querySelector=()=>grid;pad.querySelectorAll=()=>buttons;
let running=false,stops=0;
const V=(...a)=>new THREE.Vector3(...a),UP=V(0,1,0),deskVel=V(),walkKeys=new Set(),renderer={xr},camera={position:V(0,1.6,0)},orbit={target:V(0,1.6,-1)};
const travelled=V();
function walkBy(x,z){travelled.add(V(x,0,z));camera.position.add(V(x,0,z));orbit.target.add(V(x,0,z))}
media.matches=true;xr.isPresenting=false;
const phoneMovement=createPhoneMovement({pad,host,doc,media,xr,enabled:()=>running,onStop:()=>{stops++;deskVel.set(0,0,0)}});
const held=(...keys)=>assert.deepEqual([...phoneMovement.keys].sort(),keys.sort());
const press=(dir,id)=>grid.fire('pointerdown',{button:0,pointerId:id,target:buttons.find(b=>b.dataset.dir===dir)});
const move=(id,x,y)=>grid.fire('pointermove',{pointerId:id,clientX:x,clientY:y});
const release=id=>grid.fire('pointerup',{pointerId:id});
assert(pad.hidden);running=true;phoneMovement.sync();assert(!pad.hidden);
assert(press('w',1).stopped);held('w');assert(grid.hasPointerCapture(1));assert.equal(buttons[0].attr['aria-pressed'],'true');
desktopWalk(1);assert(Math.abs(travelled.z+2.2)<1e-6);
press('d',2);held('w','d');desktopWalk(1);assert(Math.abs(deskVel.length()-2.2)<1e-6);assert(deskVel.x>0&&deskVel.z<0);
release(1);held('d');assert(!grid.hasPointerCapture(1));assert(grid.hasPointerCapture(2));
move(2,15,305);held('w','a');move(2,85,375);held();move(2,190,305);held();move(2,85,445);held('s');
walkKeys.add('w');desktopWalk(1);assert(deskVel.length()<1e-7);walkKeys.clear();
grid.fire('pointercancel',{pointerId:2});held();assert.equal(stops,1);assert.equal(deskVel.length(),0);
press('a',3);grid.fire('lostpointercapture',{pointerId:3});held();assert.equal(stops,2);
press('s',4);host.fire('blur');held();assert.equal(stops,3);assert(!grid.hasPointerCapture(4));
press('d',5);doc.hidden=true;doc.fire('visibilitychange');held();assert(pad.hidden);
doc.hidden=false;doc.fire('visibilitychange');assert(!pad.hidden);
press('w',6);xr.isPresenting=true;xr.fire('sessionstart');held();assert(pad.hidden);const before=travelled.clone();walkKeys.add('w');desktopWalk(1);assert(travelled.equals(before));walkKeys.clear();
xr.isPresenting=false;xr.fire('sessionend');assert(!pad.hidden);
press('a',7);running=false;phoneMovement.sync();held();assert(pad.hidden);
running=true;media.matches=false;media.fire('change');assert(pad.hidden);
host.fire('pointerdown',{pointerType:'touch'});assert(!pad.hidden);
host.fire('resize');held();
walkKeys.add('w');desktopWalk(1);assert(deskVel.z<0);walkKeys.clear();
assert(source.includes('id="phonePad"')&&source.includes('phoneMovement.sync();'));
console.log('Mobile D-pad: touch detection, hold, diagonal, independent pointers, keyboard, cancellation and XR visibility passed.');
