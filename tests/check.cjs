const fs=require('fs'),assert=require('node:assert/strict'),{createCanvas}=require('@napi-rs/canvas');
const document={createElement:()=>createCanvas(1,1)},src=fs.readFileSync(require('path').join(__dirname,'../index.html'),'utf8').split('<script type="module">')[1].split('</script>')[0];
function get(a,b){let i=src.indexOf(a),j=src.indexOf(b,i+1);assert(i>=0&&j>i,a);return src.slice(i,j)}
let seed=49;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
class Vec{
 constructor(x=0,y=0,z=0){this.set(x,y,z)}
 set(x,y,z){Object.assign(this,{x,y,z});return this}copy(o){return this.set(o.x,o.y,o.z)}clone(){return new Vec().copy(this)}
 setScalar(){return this}setHex(){return this} setPosition(){return this}makeScale(){return this}
}
const V=(...a)=>new Vec(...a);
class G{
 constructor(geometry,material){Object.assign(this,{geometry,material:material||{emissive:V()},children:[],visible:true,userData:{},position:V(),rotation:V(),scale:V(),quaternion:V()})}
 add(...os){for(const o of os){if(o.parent)o.parent.children=o.parent.children.filter(x=>x!==o);this.children.push(o);o.parent=this}}
 lookAt(){}updateMatrixWorld(){}setMatrixAt(){}getWorldPosition(p){return p.copy(this.position)}
}
class Mat{constructor(m){Object.assign(this,m)}}
class Geo{rotateX(){return this}}
const THREE={Sprite:G,SpriteMaterial:Mat,Group:G,PointLight:G,Mesh:G,Scene:G,DirectionalLight:G,HemisphereLight:G,InstancedMesh:G,Color:Vec,Matrix4:Vec,MeshBasicMaterial:Mat,PlaneGeometry:Geo,CylinderGeometry:Geo,ConeGeometry:Geo,CanvasTexture:Mat,MathUtils:{clamp:(a,b,c)=>Math.min(c,Math.max(a,b))}};
const snow={},laserLED=new G(null,{color:V()}),box=()=>new G(),std=()=>new Mat(),camera=new G(),scene=new G(),room=new G(),rig=new G(),microscope=new G(),laser=new G(),laserState={nm:632,watts:.005,shutter:true},beamCore={visible:false},sun={shadow:{},intensity:1.6},spotMap={},MAT={},actx=null,intro={active:false},game={state:'playing',start:0,level:0},scopeState={x:0,y:0,z:1.5,bright:1,sample:0},LEVELS=[{}],DEG=Math.PI/180,clickables=[],pointers=[],components=[],isSpare=()=>false,addEventListener=()=>{},el={addEventListener},shownInWorld=()=>true,pxBubble=()=>({m:new G(),set(){}}),makePerson=()=>({g:new G(),head:new G(),arms:[{sh:new G(),el:new G()},{sh:new G()}]}),sensorWidths=()=>[.001,.0008],tone=()=>{},canvasTexture=(w,h,f)=>f(createCanvas(w,h).getContext('2d')),corr={rooms:[{kind:'flim',x:-4.2,g:new G(),z0:-5.7,z1:-9.7}],ward:{narnia:new G(),mask:{},x:8.6,front:-7.5}},axisView={style:{}},orbit={target:V()},renderer={xr:{isPresenting:false},shadowMap:{}},deskVel=V(),loco={vel:V()},walkKeys=new Set(),closeWardrobe=()=>{},headInLab=()=>true,useCast=true,profHead=null,castModels={expression(){}},gogglesBlock=()=>false,labDoor={target:0},pxFaceCam=()=>{},pressPad=()=>{},gaussW=()=>.001;
let labDresser=null,failing=null;
microscope.userData.turret=new G();scene.add(rig);rig.add(camera);room.add(corr.ward.narnia);
const syntax=require('node:child_process').spawnSync(process.execPath,['--input-type=module','--check'],{input:src});
assert.equal(syntax.status,0,syntax.stderr.toString());
eval(get('const v2={','const useCast=')+get('const SAMPLES =','const PINHOLES')+get('// Shared physical instrument','function launchReview').replace(/const FLIM213 = \(\(\) => \{[\s\S]*?(?=const turretV2=)/,'const FLIM213={draw(){},update(){}};\n')+`
const port=new G();port.userData.reactive=true;microscope.add(port);microscope.userData.lit=true;
game.segs=[{hit:port,p:.005}];
for(let i=0;i<200;i++){game.segs[0].p=.005*(.85+.06*Math.sin(i*.17));if(i>61&&i<92)game.segs[0].p=.0004;acquireV2()}
assert.equal(v2.signal.length,200);v2.times=v2.signal.map((_,i)=>i*25);
for(let i=0;i<4;i++){
 labDesk.tab=i;paintDesk(labDesk);assert(labDesk.buttons.length>=5);
 if(process.env.EXPORT_PANELS)fs.writeFileSync('panel'+i+'.png',labDesk.g.canvas.toBuffer('image/png'))
}
for(let i=0;i<6;i++)turnObjective();assert.equal(v2.zoom,60);
for(const tau of [1.2,3.8]){
 const mean=Array.from({length:200},()=>decayV2(tau,4600).tau).reduce((a,b)=>a+b)/200;
 assert(Math.abs(mean-tau)<.05);console.log(tau,mean)
}
assert.equal(decayV2(2,0).tau,null);
let dial=new G();dial.userData.kind='mirror';components.push(dial);labDresser(dial);dial.children[1].userData.onClick();assert(Math.abs(dial.rotation.y-.05*DEG)<1e-7);
for(let i=0;i<3;i++){cycleLight();labUpdate(.016,i,V())}
visitV2(true);labUpdate(.016,4,V());assert(v2.visitor.inspect);
visitV2(false);labUpdate(.016,5,V());assert(!v2.visitor.inspect);
for(let i=0;i<2;i++){
 enterWinter();assert(v2.winter&&rig.parent===v2.realm);
 assert(winterBounds(0,-6)&&!winterBounds(-.56,-6.5));changeHall(true);assert(v2.hall&&winterBounds(0,-3));changeHall(false);leaveWinter();assert(!v2.winter&&rig.parent===scene&&corr.ward.narnia.parent===room);
}
console.log('v2 passes')
`)
