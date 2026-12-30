import * as T from './vendor/three.module.js';
import {RoomEnvironment} from './vendor/RoomEnvironment.js';

const detailIds=new Set("door boot mirror rear length front".split(" ")), testIds=new Set("activation lens reverse mounted permanent".split(" "));
const carIds=new Set('home plan records activation lens reverse length front rear door boot mirror fix permanent mounted space mats dimensions corners seams'.split(' '));
const dashIds=new Set('look baseline size kit cover screws mount trial close checkdrive restore'.split(' '));
// Lessons that move in models/cabin-jobs.js: five equal beats from progress.
const jobIds=new Set('cover screws plugs trial function refit restore'.split(' '));
// Lessons on the table and at the plugs: models/parts-jobs.js, same rules.
const partIds=new Set('layout kit computer mount main antenna usb'.split(' '));
const rad=Math.PI/180;
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(n,b));
const smooth=(a,b,t)=>{const r=clamp((t-a)/(b-a));return r*r*(3-2*r)};
const mix=(a,b,f)=>a+(b-a)*f;
const lerpPose=(a,b,f)=>a.map((x,i)=>mix(x,b[i],f));
const poses={
 home:[48,15,0,.70,0,3.35,6.1],
 plan:[71,36,0,.5,0,4.85,6.6],
 records:[41,20,0,.64,0,3.7,6.2],
 activation:[43,57,0,.6,0,5.45,6.0],lens:[86,40,0,.71,0,4.3,6.3],
 length:[67,66,0,.45,0,5,6.5],reverse:[139,21,0,.72,-1.1,3.45,4.8],
 front:[24,13,0,.66,1.88,2.05,3.25],rear:[152,23,0,.75,-1.83,2.30,3.45],
 door:[78,12,.7,.9,.18,2.1,3.42],boot:[58,15,.9,.90,.72,1.32,2.3],
 mirror:[46,10,.93,1,.68,.92,1.6],fix:[65,47,0,.45,0,5.3,6.6],
 permanent:[-42,20,0,.7,0,3.7,6.35],mounted:[139,18,0,.7,-1.37,2.9,4.4],
 space:[74,43,0,.2,0,5.3,9.7],mats:[90,79,0,0,0,5.7,9.9],
 dimensions:[90,45,0,.29,0,4.6,6.6],corners:[72,58,0,.15,2.5,4.3,6.4],
 seams:[90,79,0,.2,0,4.95,6.8],
 look:[12,7,0,.3,0,5.5,8.2],baseline:[-16,9,0,.1,0,5.9,8.5],
 size:[10,6,0,.6,0,6.35,9],kit:[-13,10,0,.58,0,6.3,9.2],
 cover:[12,20,0,1.25,-.4,5.2,7.8],screws:[3,54,0,.95,-.6,3.5,6.6],
 mount:[-38,17,0,.61,.06,5.1,7.7],trial:[23,6,0,.43,0,6.4,9.1],
 close:[-23,12,0,.55,0,6.44,8.9],checkdrive:[12,4,0,.23,0,6.5,9],
 restore:[29,18,0,.35,-.1,6.25,8.9]
};
const overlayIds=new Set(['activation','lens','reverse','front','rear','mirror','length','permanent','mounted']);
const studyIds=new Set(['space','mats','corners','seams','dimensions','plan']);
function equipment(root,id){
 const location=root.userData.locations;
 function mesh(geo,mat,xyz){
   const m=new T.Mesh(geo,mat);m.position.set(...xyz);root.add(m);return m;
 }
 function ink(color,opacity=1){return new T.MeshBasicMaterial({color,transparent:opacity<1,opacity,depthWrite:opacity===1,side:T.DoubleSide})}
 function bar(x,y,z,w,h,d,color){return mesh(new T.BoxGeometry(w,h,d),ink(color),[x,y,z])}
 const active=[];
 if(overlayIds.has(id)){
   const which=({front:["front"],rear:["rear"],reverse:["rear"],mounted:["rear"],mirror:["left"]})[id]||['left','right','front','rear'];
   for(const [index,name] of which.entries()){
     const anchor=new T.Group();anchor.position.set(...location[name]);root.add(anchor);
     const dot=mesh(new T.SphereGeometry(.045,20,16),ink(0x00cbad),[0,0,0]);
     const ring=mesh(new T.RingGeometry(.092,.105,48),ink(0x00a88d,.96),[0,0,0]);
     anchor.add(dot,ring);active.push({dot,ring,index});
   }
 }
 const mats=[];
 if(['mats','space','corners','fix','seams'].includes(id)){
   for(const sign of [-1,1]){
     const pad=new T.Group();pad.position.set(0,.025,sign*3.6);root.add(pad);
     pad.add(bar(0,0,0,4.4,.02,1.2,0xfafbfa));
     for(let edge of [-1,1])pad.add(bar(1.6*edge,.017,0,.6,.01,.6,0x182b3c));
     for(let i=0;i<7;i++)for(let j=0;j<5;j++)if((i+j)%2===0)pad.add(bar((i-3)*.2,.017,(j-2)*.2,.2,.01,.2,0x182b3c));
     mats.push(pad);
   }
 }
 const marks=[];
 if(id==='corners'){
   for(const x of [-1.30,1.30])for(const z of [3.30,3.90]){
     const m=mesh(new T.RingGeometry(.107,.15,40),ink(0x00c7ab),[x,.063,z]);m.rotation.x=-Math.PI/2;marks.push(m);
   }
 }
 const seams=[];
 if(id==='seams'){
   for(const x of [-1,1])for(const z of [-1,1]){
     const stripe=bar(x*1.53,.027,z*2.34,1.63,.015,.075,0x008c80);stripe.rotation.y=x*z*.79;seams.push(stripe)
   }
 }
 if(id==='dimensions'||id==='plan'){
   const z=id==='plan'?2.45:1.4125, midpoint=id==='plan'?0:.0275;
   for(const x of [-1,1]){
     bar(x*1.4,.033,midpoint,.029,.016,z*2,0x008779);
     for(let sign of [-1,1])bar(x*1.4,.034,midpoint+sign*z,.23,.019,.038,0x008779)
   }
 }
 return (p,camera)=>{
   for(const {dot,ring,index} of active){
     const f=(p*4-index+4)%4;
     const show=active.length===1||p<.13||p>.86||f<1;
     ring.visible=show;ring.quaternion.copy(camera.quaternion);
     ring.scale.setScalar(.84+.4*Math.sin(Math.PI*f*2)**2);
     dot.material.color.set(show?0x00ac96:0x788d94);
   }

   // The survey rig owns the tape and target transforms.
 }
}


const motion={
 look:[[-14,8,0,.22,-.15,5.92,7.9],[6,4,0,.26,-.15,5.65,7.7]],
 size:[[-16,6,0,.94,.2,8.05,8],[2,5,0,.88,.2,7.23,8]],
 kit:[[-14,8,0,.99,.2,8.1,8],[7,6,0,.79,.2,7.3,8]],
 // v27: from the driver's seat leaning in, as Metra Figure B is drawn: the
 // left pair, with the lower bolt under its inward-angled bracket. Then up
 // over the console so both brackets stay in view.
 screws:[[-34,30,-.9,1,-.55,3.8,5.7],[-3,51,0,.95,-.6,3.5,6.6]],
 // v25: mount and trial are wider so the 13.3-inch screen stays in frame.
 mount:[[125,16,0,.54,-.3,6.7,6.6],[72,16,0,.54,-.3,6.7,6.6]],
 trial:[[-26,7,0,.55,.14,8.3,8.4],[0,5,0,.55,.14,8.1,8.4]],
 close:[[-23,10,0,.55,.14,6.9,7],[4,6,0,.55,.14,6.9,7]],
 restore:[[-35,11,0,.3,.05,6.3,7],[2,6,0,.3,.05,6.15,7]],
 front:[[36,20,0,.67,1.34,3,4.25],[2,10,0,.65,2.04,1.65,2.85]],
 rear:[[125,22,0,.72,-1.43,2.97,4.8],[177,12,0,.75,-2.05,1.9,3.05]],
 door:[[58,25,.4,.75,.14,3.47,5.5],[92,5,.85,.79,.24,1.89,3.18]],
 boot:[[80,12,.83,.9,.65,1.83,3.28],[67,6,.86,.82,.8,1.12,1.75]],
 mirror:[[62,14,.75,.94,.58,1.47,2.4],[100,-10,.98,.96,.7,.62,1.15]],
 plan:[[62,25,0,.55,0,4.5,6.44],[90,85,0,.1,0,4.2,6.44]],
 dimensions:[[92,45,0,.35,0,4.6,6.5],[90,8,0,.65,0,3.28,6.4]],
 mats:[[71,62,0,0,0,6.65,10.12],[90,87,0,0,0,5.4,9.3]],
 corners:[[76,57,0,.13,2.43,4.7,6.6],[90,86,1.10,0,3.5,2.73,3.6]],
};
// v25: lessons whose voice moves into the cabin for some lines: when the cabin
// shows (narration seconds), its camera, its animation and its marker.
const cabinScenes={
 plugs:{show:s=>s<15.7401,
  view:s=>lerpPose([15,10,-.28,.55,.4,6.85,8.5],[57,18,.23,1.22,.93,5.5,6.55],smooth(1.65,12.34,s)),
  update:(m,p)=>m.update('plugs',p),
  mark:m=>m.focus('plugs',1),
  push:s=>smooth(.25,1.05,s)*(1-smooth(14.95,15.7,s))},
 // Lines 1 and 5 are the air bag lamp check: the gauge lamp lights for about
 // 7 s after switch-on, and PASS AIR BAG OFF stays lit with the seat empty.
 function:{show:s=>s<25.3935||s>=39.7984&&s<41.9||s>=48.9374,
  view:s=>{
   const wheel=[-18,10,-3.3,.95,.3,3.4,7.6],display=[-8,8,-.8,1,.2,4.24,6.62];
   if(s<25.3935)return lerpPose(wheel,display,smooth(14.15,16.25,s)*(1-smooth(21.24,22.75,s)));
   return lerpPose([-15,20,-1.75,-1,1.3,5.8,8.45],wheel,smooth(40.95,44.8,s));
  },
  update:(m,p,s)=>m.update('function',p,s),
  mark:(m,s)=>m.focus('function',s),
  push:s=>s<25.3935?smooth(1.2,2,s)*(1-smooth(24.98,25.36,s)):s<41.9?1-smooth(41.4,41.9,s):smooth(50.1,50.9,s)}
};
const framing={label:1.10,'tool-socket':1.28,'tool-torque':1.10,rear:1.085,layout:1.052,front:1.052,look:1.09,baseline:1.145,size:1.06,fix:1.8,space:1.325,mats:1.20,seams:1.18,checkdrive:1.21,restore:1.11};
function pose(id,p){
 const values=shot(id,p);
 let pad=framing[id]||1;
 // v25: restore widens about 12% while the example screen slides out of the dash.
 if(id==='restore')pad*=1+.12*smooth(.1,.17,p)*(1-smooth(.33,.4,p));
 return values.map((n,i)=>i<5?n:n*pad)
}
function shot(id,p){
 if(id==='mechanical-key')return [11-11*smooth(.15,.87,p),12-6*smooth(.2,.78,p),0,.30-.45*smooth(.27,.82,p),.03,4.35,3.6];
 // The bench moves the engine bay itself for the two battery steps.
 if(id==='off'||id==='reconnect')return [6,9,0,0,0,4.85,7.35];
 if(detailIds.has(id)||testIds.has(id))return [smooth(0,1,p)*25,9+3*Math.sin(p*Math.PI),0,0,0,4.6,7.55];
 if(id==='cover'){
  // v27: the owner's own view, from the passenger seat leaning in (the side
  // Metra Figure A is drawn from). Screen, vents, hazard block, dash top and
  // windshield base stay in frame; never a shot from the windshield side.
  const seat=[12,20,0,1.25,-.4,5.2,7.8],find=[34,28,.45,1.45,-.6,4.3,6.6];
  const tool=[49,34,1.56,1.34,-.5,3.75,5.83],lift=[34,30,.7,2.15,-.7,5.85,7.85];
  let v=lerpPose(seat,find,smooth(.1,.3,p));
  v=lerpPose(v,tool,smooth(.4,.5,p));
  v=lerpPose(v,lift,smooth(.6,.71,p));
  return lerpPose(v,[14,18,0,1,-.3,5.5,8.1],smooth(.82,.95,p));
 }
 if(id==='screws'){
  // Stay outside the bracket with the socket in view. Cut to the other
  // side only during a tool change. No sweep through the radio glass.
  const full=[0,53,0,1.18,-.54,5.45,8.25];
  const side=s=>[s*31,38,s*1.65,1.83,-.28,5.49,7.58];
  const left=side(-1),right=side(1);
  // Look past the lower corner of the glass to show both heads on this
  // bracket during identification. Pull out before the support comes in.
  if(p<.26){
   const s=p<.065?-1:1;
   return lerpPose([s*48,43,s*1.18,1.27,-.34,3.12,4.8],
     lerpPose(left,full,.88*smooth(.16,.31,p)),smooth(.16,.26,p));
  }
  if(p<.641)return lerpPose(left,full,.88*smooth(.16,.31,p)*(1-smooth(.41,.514,p)));
  if(p<.747)return right;
  return lerpPose(left,full,smooth(.797,.88,p));
 }
 if(motion[id])return lerpPose(...motion[id],smooth(.01,.89,p));
 const a=[...(poses[id]||[12,9,0,0,0,4.6,7.55])];
 if(id==='home')return a;
 const t=smooth(0,1,p);
 a[0]+=((id==='lens'||id==='activation'||id==='permanent')?158:32)*(t-.37);
 a[1]+=3*Math.sin(t*Math.PI);
 return a;
}
// Keep a stable reference frame while pieces move.
const inspectionAngles={
  // v26: inspect the panel from the passenger seat, as in the guided view.
  cover:[34,28,.45,1.45,-.6,4.6,7.0],
  mount:[123,23,0,.55,-.32,5.9,7.2],
  corners:[84,68,0,.12,2.3,5.1,7.25],
  mats:[90,80,0,0,0,5.95,10.8],
  space:[80,61,0,.1,0,6.8,11.55],
  fix:[75,59,0,.18,0,7.0,10.95],
  dimensions:[90,39,0,.32,0,4.75,6.8]
};
const inspectionScale={antenna:1.23};
function studyPose(id,t){
 const shot=inspectionAngles[id]||pose(id,.45);
 const scale=inspectionScale[id]||1;
 return shot.map((n,i)=>i<5?n:n*scale);
}
// A single continuous camera rail. The optical axis and focus distance move
// together, so the control stays in view while the cabin recedes.
const rails={
 look:[
 [0,-2,1,-3.08,-.98,1.25,10.7,16.9],
 [2.72,1.4,1.4,-2.66,-.7,1,9.84,15.45],
 [5.36,-4,.5,0,1.42,.04,3.93,5.73],
 [7.21,-1,1,0,1.37,.07,3.55,5.48],
 [9.03,2,1,0,1.1,.07,3.72,5.62],
 [9.96,2,1,0,.1,.08,2.92,4.94],
 [11.66,0,.7,0,.07,.08,2.9,4.85],
 [12.87,-2,1,0,.04,.07,1.74,2.69],
 [16.38,1,1,0,.04,.07,1.89,2.93],
 [17.43,2,2,0,-1.37,.10,2.65,5.06],
 [18.55,2,2,0,-1.38,.1,2.70,5.17],
 [21.6,-2,1,-1.56,-.48,.78,8.78,12.55],
 [24.54,0,0,0,.27,.02,6.32,8.56],
 [28.98,1,1,0,1.21,.1,4.73,6.46],
 [32,-1,0,-.18,.38,.08,6.51,9.32]],
 baseline:[
 [0,2,1,-3.05,-1.36,1.16,11.1,17.4],[6.75,-3,1,-2.72,-1,1,10.56,16.2],
 [8.68,-8,11,.15,-4.06,3.06,4.65,6.18],[10.65,-3,13,.15,-4.06,3.06,4.65,6.18],
 [11.8,-2,1,.92,-.62,.4,7.1,10.2],[13.78,1,1,0,.05,.075,2.04,3.2],
 [15.86,-1,2,0,.10,.075,2.19,3.39],[17.4,1,1,0,1.15,.1,4.4,5.89],
 [18.21,1,1,0,1.15,.1,4.4,5.89],[20.08,-3,2,-6.39,.08,4.13,4.1,6.9],
 [21.91,-1,2,-6.58,.08,4.11,3.98,6.76],[23.32,0,1,0,1.28,.16,4.21,6.1],
 [24,-1,1,0,.76,.13,4.75,6.8],[25.28,-12,-2,-.95,-2.62,.55,1.95,2.42],
 [27.53,-14,-2,-.98,-2.63,.53,1.8,2.26],[29.8,-1,2,-1.05,.13,1.3,6.53,9.64],
 [31.25,-2,1,0,.28,.18,5.5,7.31],[33,0,2,0,1.41,.09,3.81,5.53],
 [36,1,1,0,1.53,.09,3.58,5.33],[39,3,1,-2.2,-.53,.89,9.27,14.2],
 [44,-2,1,-2.83,-1,1.2,10.3,16.7]],
 size:[
 [0,-3,2,-1,.5,1,7.85,11.86],[4.47,1,1,-.55,1.31,1,7.03,9.4],
 [6.92,-2,1,0,2.15,2.62,4.52,6.7],[11.6,2,1,0,2.15,2.62,4.32,6.33],
 [15,-3,1,-1.1,.45,1.11,8.3,11.2],[19.86,-1,1,0,.87,.31,7.47,8.51],
 [22,3,3,0,.15,.4,3.7,5.73],[23.7,1,1,0,.15,.34,3.66,5.68],
 [25.82,-1,1,-2.79,-.93,1.1,10.9,16.6],[27.98,1,1,-2.62,-1.17,1.1,11.1,16.65],
 [30.31,1,2,0,-.75,.3,4.53,6.2],[36,-3,2,0,.37,.43,6.34,8.57]]
};
function railPose(track,time){
 let i=1;while(i<track.length-1&&track[i][0]<time)i++;
 const a=track[i-1],b=track[i],q=smooth(a[0],b[0],time);
 return lerpPose(a,b,q).slice(1);
}
let renderer,environment,lost=false,edgeSamples=0;
function sampleCount(){
 const gl=renderer.getContext();
 return gl.getContextAttributes()?.antialias ? gl.getParameter(gl.SAMPLES)||0 : 0;
}
function init(){
 if(renderer)return;
 renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:"high-performance",preserveDrawingBuffer:false});
 edgeSamples=sampleCount();
 renderer.domElement.addEventListener('webglcontextlost',event=>{event.preventDefault();lost=true;});
 renderer.domElement.addEventListener('webglcontextrestored',()=>{
  lost=false;edgeSamples=sampleCount();
  try{const prev=environment;environment=captureStudio();prev?.dispose()}catch(error){
   console.warn('Could not refresh studio reflections',error.message);
  }
 });
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
 try{environment=captureStudio();return}catch(e){console.warn("Using ambient reflections",e.message)}
 const room=new RoomEnvironment(), gen=new T.PMREMGenerator(renderer);
 environment=gen.fromScene(room,.035);
 room.dispose();gen.dispose();
}
// Local occlusion under the sill and the four tire patches. Keep these
// independent of the directional shadow so the contact reads at low angles.
function tireGrounding(scene){
 const tile=document.createElement("canvas");tile.width=512;tile.height=1024;
 const c=tile.getContext("2d");
 function shade(x,z,w,d,a,fade){
  c.save();c.translate(256+128*x,512-128*z);c.scale(w*128,d*128);
  const g=c.createRadialGradient(0,0,0,0,0,1);
  for(const [t,f] of [[0,1],[.42,fade],[.78,fade*.24],[1,0]])g.addColorStop(t,"rgba(2,6,12,"+(a*f)+")");
  c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
 }
 shade(0,0,1.62,3.2,.59,.84);
 for(const z of [-1.51,0,1.51])shade(0,z,1.21,1.71,.6,.87);
 for(const side of [-1,1]){
  shade(side*.6,0,.51,2.48,.45,.8);
  for(const z of [-1.385,1.44]){
   shade(side*.7975,z,.42,.56,.85,.55);
   shade(side*.7975,z,.185,.25,.96,.91);
  }
 }
 const tex=new T.CanvasTexture(tile);tex.anisotropy=4;
 const base=new T.Mesh(new T.PlaneGeometry(4,8),new T.MeshBasicMaterial({map:tex,depthWrite:false,transparent:true,toneMapped:false}));
 base.rotation.x=-Math.PI/2;base.position.y=.0001;base.renderOrder=-1;scene.add(base);
 return base;
}
// Fade only the contact and cast shadows in every animated view
// before the viewport edge, keeping the car and controls sharp at every zoom.
function featherGround(mesh){
 const size=new T.Vector2();
 mesh.onBeforeRender=r=>{r.getDrawingBufferSize(size)};
 mesh.material.onBeforeCompile=shader=>{
  shader.uniforms.groundSize={value:size};
  shader.fragmentShader='uniform vec2 groundSize;\n'+shader.fragmentShader.replace(/}\s*$/, `
   vec2 edge=abs(gl_FragCoord.xy / groundSize * 2.0 - 1.0);
   gl_FragColor.a *= 1.0-smoothstep(0.73,0.994,max(edge.x,edge.y));
  }`);
 };
}
function softShadow(scene,car){
 if(car){
  const base=tireGrounding(scene);scene.userData.tireContact=base;
  const plane=new T.Mesh(new T.PlaneGeometry(18,18),new T.ShadowMaterial({color:0x020711,opacity:.206,transparent:true,depthWrite:false}));
  featherGround(base);featherGround(plane);
  plane.position.y=-.004;plane.rotation.x=-Math.PI/2;plane.receiveShadow=true;plane.renderOrder=-2;scene.add(plane);
  return;
 }
 const canvas=document.createElement("canvas");canvas.width=canvas.height=256;
 const c=canvas.getContext("2d"),g=c.createRadialGradient(128,128,0,128,128,128);
 // v26: a neutral contact shadow instead of the blue glow.
 g.addColorStop(0,"rgba(6,7,8,.5)");g.addColorStop(.54,"rgba(8,9,10,.26)");g.addColorStop(.83,"rgba(10,11,12,.06)");g.addColorStop(1,"rgba(10,11,12,0)");
 c.fillStyle=g;c.fillRect(0,0,256,256);
 const m=new T.Mesh(new T.PlaneGeometry(8,4),new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),depthWrite:false,transparent:true}));
 m.rotation.x=-Math.PI/2;m.position.y=-1.7;featherGround(m);
 scene.add(m);
 return m;
}
function destroy(scene){
 const materials=new Set(),geometries=new Set(),textures=new Set();
 scene.traverse(m=>{m.collectDisplayResources?.(materials,textures);m.shadow?.dispose();if(m.geometry)geometries.add(m.geometry);if(m.material)[m.material].flat().forEach(a=>materials.add(a))});
 materials.forEach(m=>{Object.values(m).forEach(v=>{if(v?.isTexture)textures.add(v)});m.dispose()});
 geometries.forEach(g=>g.dispose());textures.forEach(t=>t.dispose());
}
const sedanModule=()=>import('./models/sedan.js?v=68');
const dashModule=()=>import('./models/dash.js?v=68');
const pickerModule=()=>import('./models/pick.js?v=68');
export async function buildModel(host,lessonId,valid=()=>true,release=()=>{},cuts,radioTail=false){
 radioTail=radioTail&&lessonId==="restore";
 const viewId=lessonId,leftTarget=lessonId==="mounted";if(leftTarget)lessonId="refit";
 const locationOnly=locationSubjects.has(lessonId),ground=false;
 const id=lessonId,job=jobIds.has(lessonId)||partIds.has(lessonId);
 const active=()=>valid()&&host.isConnected;
 const car=ground||carIds.has(id)&&!detailIds.has(id)&&!testIds.has(id),dash=job||dashIds.has(id);
 const cabin=locationOnly||job?null:cabinScenes[id];
 const benchModule=()=>import('./models/bench.js?v=68');
 const detailsModule=()=>import('./models/detail.js?v=68');
 const dashRefit=id==='close'&&host.closest('.studio')?.dataset.refit==='dash';
 const contextNeeded=id==='park'||detailIds.has(id)&&id!=='length';
 const withReceiver=dash&&!job&&['kit','mount','trial','checkdrive'].includes(id);
 const partsJob=partIds.has(lessonId);
 const [lib,{createPicker},cabinModule,trimDetails,permanentDetails,switchLib,sedan,survey,receiver,jobModule]=await Promise.all([
  ground?sedanModule():detailIds.has(id)?detailsModule():testIds.has(id)?import('./models/cameras.js?v=68'):car?sedanModule():dash?dashModule():benchModule(),
  pickerModule(),
  cabin?dashModule():null,
  id==='close'&&!dashRefit?detailsModule():null,
  id==='permanent'?detailsModule():null,
  lessonId==='reconnect'?dashModule():null,
  contextNeeded||id==='rear'||id==='close'&&!dashRefit?sedanModule():null,
  car&&!ground&&id!=='home'?import('./models/survey.js?v=68'):null,
  withReceiver?benchModule():null,
  partsJob?import('./models/parts-jobs.js?v=68'):job?import('./models/cabin-jobs.js?v=68'):null,
  release()
 ]);
 if(!active())return;
 init();
 const contextCar=contextNeeded?sedan.makeSedan(T):null;
 const scene=new T.Scene(), camera=new T.PerspectiveCamera(26,1,.065,300);
 const stationary=id==='look'||id==='baseline'||id==='home';
 studioLights(scene,car);renderer.toneMappingExposure=1.05;
 // The camera jig and brushed case are lit by the same softboxes as the cabin.
 if(id==='avm'){scene.environmentIntensity=.94;renderer.toneMappingExposure=1.01}
 const rail=rails[id]||survey?.surveyRail?.(id);
 const mirrors=id==='mirror'?lib:permanentDetails;
 const receiverMaker=receiver?.makeBench;
 const model=partsJob?await jobModule.makePartsJob(T,lessonId,lib.makeDash):job?await jobModule.makeCabinJob(T,lessonId,lib.makeDash,leftTarget,radioTail):ground?{root:lib.makeSedan(T)}:detailIds.has(id)?lib.makeDetail(T,id,locationOnly,id==='rear'?sedan.makeTrunkBadges:null):testIds.has(id)?lib.makeCameras(T,id):car?{root:lib.makeSedan(T)}:dash?lib.makeDash(T,id,receiverMaker):lib.makeBench(T,id);
 if(!active()){scene.add(model.root);destroy(scene);if(contextCar)destroy(contextCar);return}
 const removal=cabinModule?.makeDash(T,id);
 if(removal){dress(removal.root,false);scene.add(removal.root)}
 scene.add(model.root);const glow=dash?null:softShadow(scene,car);
 if(id==='avm'){
  const floor=new T.Mesh(new T.PlaneGeometry(30,28),new T.ShadowMaterial({color:0x020407,opacity:.32,transparent:true,depthWrite:false}));
  floor.rotation.x=-Math.PI/2;floor.position.y=-.891;floor.receiveShadow=true;floor.renderOrder=-2;featherGround(floor);scene.add(floor);
  glow.position.set(0,-.891,-.39);glow.scale.set(1.21,1.58,1);
 }
 const extras=car&&!ground?equipment(model.root,id):null;
 const moving=survey?survey.makeSurvey(T,model.root,id):model;
 if(id==='records')model.frameParts=model.root.getObjectByName('Service notebook');
 if(id==='fix'){const front=model.root.getObjectByName('Loose kit example · confirm on your car · front');if(front)front.visible=false}
 const groundStudy=ground?createGroundStudy(T,model.root,id):null;
 // A topic may span several real areas. Keep the alternate objects hidden
 // outside their cue, with no moving car parts during an evidence hold.
 const inserts=Object.create(null);
 if(id==='fix'){
  inserts.inventory={root:new T.Group()};
  createGroundStudy(T,inserts.inventory.root,'permanent');
 }
 if(switchLib){inserts.window=switchLib.makeDash(T,'window');inserts.cabin=switchLib.makeDash(T,'function');}
 if(mirrors)inserts.fold=mirrors.makeDetail(T,'mirror-motion',true);
 if(trimDetails)for(const zone of ['door','rear']){
  inserts[zone]=trimDetails.makeDetail(T,zone,true,zone==='rear'?sedan.makeTrunkBadges:null);
 }
 if(!job&&(id==='antenna'||id==='main'))inserts.avm=lib.makeBench(T,'avm');
 for(const part of Object.values(inserts)){
  part.root.visible=false;scene.add(part.root);dress(part.root,false);
 }
 let lastZone='';
 function focusZone(){
  const beat=Math.min(4,Math.floor(p*5));
  const zone=mirrors&&beat===2?'fold':inserts.inventory&&!inspecting&&beat===1?'inventory':switchLib&&!inspecting&&beat===4?'window':switchLib&&!inspecting&&beat===3&&5*p-3>=.5?'cabin':trimDetails?(beat===2?'door':beat===3?'rear':''):
   inserts.avm&&(beat===0||id==='antenna'&&beat===4)?'avm':'';
  if(zone!==lastZone){
   if(lastZone)inserts[lastZone].root.visible=false;
   if(zone)inserts[zone].root.visible=true;
   model.root.visible=!zone;
   if(glow)glow.visible=!zone;
   shadowReady=false;lastZone=zone;
  }
  return zone;
 }
 dress(model.root,car);
 const context=contextCar?establish(scene,model,contextCar,id):null;
 const canvas=renderer.domElement;host.appendChild(canvas);
 const marker=document.createElement('div');marker.className='targetSpot';marker.hidden=true;
 marker.innerHTML='<i></i><span></span>';marker.setAttribute('aria-hidden','true');host.append(marker);
 const label=marker.lastElementChild;
 const partLabel=document.createElement('button');partLabel.type='button';partLabel.className='studio-part-label';partLabel.hidden=true;
 const partStatus=document.createElement('span');partStatus.setAttribute('role','status');
 partStatus.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap';
 host.append(partLabel,partStatus);
 let labelPointer=null,labelReleased=false;
 const picker=createPicker(T,camera,name=>{
  const restoreFocus=!name&&document.activeElement===partLabel;
  labelPointer=null;labelReleased=false;
  partLabel.hidden=!name;partLabel.textContent=name;partStatus.textContent=name||'Part selection cleared';
  if(name){partLabel.dataset.picked=name;canvas.dataset.picked=name;partLabel.setAttribute('aria-label',name+'. Clear part selection');}
  else{delete partLabel.dataset.picked;delete canvas.dataset.picked;partLabel.removeAttribute('aria-label');}
  if(restoreFocus)canvas.focus({preventScroll:true});
  redraw();
 });
 // A touch can synthesize a click on the chip that appeared under its canvas
 // release. Dismiss only after a separate pointer gesture on the chip itself.
 partLabel.onpointerdown=e=>{labelReleased=false;labelPointer=e.button===0&&e.isPrimary?e.pointerId:null;};
 partLabel.onpointerup=e=>{labelReleased=labelPointer===e.pointerId;labelPointer=null;};
 partLabel.onpointercancel=()=>{labelPointer=null;labelReleased=false;};
 partLabel.onclick=e=>{
  const keyboard=e.detail===0&&!e.pointerType&&!e.sourceCapabilities?.firesTouchEvents;
  const dismiss=labelReleased||keyboard;labelReleased=false;
  if(dismiss){picker.clear();canvas.focus({preventScroll:true});}
 };
 canvas.setAttribute('aria-label','3D model. Tap a part to identify it. Use Enter to identify the part at the center, or Escape to clear. Drag or use arrow keys to turn. Pinch or scroll to zoom. Two fingers, right-drag or Shift and drag to move. Double-tap or press Home to reset.');canvas.tabIndex=0;
 let az=0,el=0,zoom=1,p=radioTail?.92:0,inspecting=false,dirty=true,down=null,tap=null,pickContext=0,dead=false;
 let spoken=0,shadowReady=false,shadowStudy=false,shadowPose=-1,shadowTime=-1,shadowContext=-1;
 // v26: one drag turns, pinch or wheel zooms, two fingers or right-drag move,
 // all at once. pan3 is the turning pivot in world space.
 const pan3=new T.Vector3();
 let activeFocus=null;
 const caption=host.closest('.studio')?.querySelector('.cueSubject');
 function describeFocus(name){
  if(!caption)return;
  if(!activeFocus){caption.hidden=true;caption.textContent='';return}
  const i=activeFocus.index;
  const description=dashRefit?['Center dash trim','Screen · verify support','Screen edge · cable hidden','Indicator above hazard button','Trim fit'][i]:{
   'screws-0':'Four radio fasteners','screws-1':'Upper and lower fasteners',
   'plugs-3':'Harness and antenna examples','main-1':'Example adapter parts',
   'trial-2':'Vents and hazard switch','reconnect-3':'Hood, then the screen','reconnect-4':'Driver’s window switch',
   'function-3':'Park and shutdown checks','front-4':'Grille · keep intact',
   'door-2':'Sensor hidden in door','door-3':'Behind the door trim',
   'boot-2':'Connector hidden in sleeve','close-2':'Behind the door trim',
   'permanent-0':'Four loose cameras','permanent-3':'Mounting points unverified','permanent-4':'No drill points verified',
   'fix-1':'Four loose cameras','dimensions-0':'Body measurements','dimensions-2':'Reference dimensions',
   'dimensions-3':'Reference dimensions','dimensions-4':'Reference dimensions',
   'space-3':'Profile required','space-4':'Clearance example',
   'corners-2':'Example corners only','seams-2':'Check line continuity',
   'seams-3':'Check all four views','seams-4':'Example seam check'
  }[lessonId+'-'+i];
  const label=description||({label:'Camera lead labels',mats:'Sample target prints',corners:'Example target corners',
   seams:'Reference line',length:'Cable length check'})[lessonId]||name.split(' / ')[0];
  if(caption.textContent!==label)caption.textContent=label;
  caption.hidden=!label;
 }
 // Focus is transient. Transfer the exact lens and offset to the manual
 // view on touch or wheel so a user can keep exploring without a snap.
 function releaseGuide(keep=false){
  if(!activeFocus)return;
  if(keep){
   zoom=goal=activeFocus.z;tx=activeFocus.x;ty=activeFocus.y;
  }
  activeFocus=null;picker.releaseFocus();describeFocus('');
  delete canvas.dataset.focusPart;delete canvas.dataset.focusZoom;
  dirty=true;
 }
 function focusCue(i){
  releaseGuide();
  if(Number.isInteger(i)){
   const names=dashRefit?[['Center dash trim'],['13.3-inch replacement display'],['13.3-inch replacement display'],picker.names('close',1),['Center dash trim']][i]:picker.names(lessonId,i);
   if(names){
    control('reset');
    const all=dashRefit&&i===3||['label','permanent','dimensions','fix'].includes(lessonId)||lessonId==='screws'&&i<2||
       lessonId==='main'&&i===1||lessonId==='function'&&i===3||
       lessonId==='trial'&&i===2||lessonId==='plugs'&&i===3;
    activeFocus={index:i,names,all,z:1,x:0,y:0,stamp:performance.now(),start:performance.now()};
   }
  }
  redraw()
 }
 // Work in fractions of the visible canvas, with the origin at its center.
 // Keep authored close-ups of the cabin. Free-standing models, including
 // inserted examples, get a second constraint on their entire silhouette.
 const stage=host.closest('.studio'),badge=stage?.querySelector?.('.model-flag');
 const projection=new T.Matrix4(),clip=new T.Matrix4(),instance=new T.Matrix4(),instanceProjection=new T.Matrix4();
 const authoredLook=new T.Vector3();
 const markProjection=new T.Vector3();
 let authoredPhi,authoredAlpha,authoredDistance;
 let margins,layoutKey,framingX=0,framingY=0,framingScale=1;
 function usableFrame(){
  const expanded=stage?.classList.contains('wide-view');
  const state=[wpx,hpx,host.className,stage?.className,badge?.textContent,inspecting,expanded?stage.style.getPropertyValue('--low'):''].join('|');
  if(state===layoutKey)return margins;
  layoutKey=state;
  if(badge?.style)badge.style.translate='';
  let top=0,bottom=0,captionHeight=0;
  const boxes=[];
  if(stage?.querySelectorAll&&host.getBoundingClientRect){
   const r=host.getBoundingClientRect();
   // Expanded playback overlays the instruction below the model. Keep the
   // camera framing unchanged but don't label parts behind that instruction.
   if(expanded){
    const deck=stage.parentElement?.querySelector('.panel .deck');
    if(deck){
     // Measure the settled bottom edge even while the panel slides up.
     const panel=deck.parentElement;
     captionHeight=Math.max(0,panel.offsetHeight-(deck.getBoundingClientRect().top-panel.getBoundingClientRect().top));
    }
   }
   for(const control of stage.querySelectorAll('.model-flag,.rigTools button,.view-tools button,.viewMenu,.view-tools select')){
    const box=control.getBoundingClientRect();
    if(!box.width||!box.height||box.bottom<=r.top||box.top>=r.bottom||box.right<=r.left||box.left>=r.right)continue;
    const a={flag:control===badge,l:box.left-r.left,t:box.top-r.top,r:box.right-r.left,b:box.bottom-r.top};
    boxes.push(a);
    if(a.t+a.b<hpx)top=Math.max(top,a.b);else bottom=Math.max(bottom,hpx-a.t);
   }
  }
  const pad=Math.min(14,Math.max(6,hpx*.032));
  top=Math.min(top,.23*hpx);bottom=Math.min(bottom,.23*hpx);
  return margins={top,bottom,captionHeight,boxes,pad,l:pad/wpx-.5,r:.5-pad/wpx,t:(top+pad)/hpx-.5,b:.5-(bottom+pad)/hpx};
 }
 // Keep the ring on its actual 3D landmark. Only the caption and status
 // badge can move. Work in CSS pixels, independent of supersampling.
 let spotSize,spotKey;
 function placeSpot(safe,x,y,W,H){
  const dot=marker.firstElementChild;
  if(!dot?.getBoundingClientRect||!label?.getBoundingClientRect)return;
  const key=layoutKey+label.textContent;
  if(key!==spotKey){
   label.style.maxWidth=Math.max(1,W-12)+'px';
   label.style.whiteSpace='normal';
   label.style.width='max-content';
   const box=label.getBoundingClientRect();
   spotSize={w:box.width,h:box.height,r:dot.offsetWidth/2+3};
   spotKey=box.width?key:null;
  }
  const {w,h,r}=spotSize;
  const ring={l:x-r,r:x+r,t:y-r,b:y+r};
  const hits=(a,b)=>a.l<b.r+3&&a.r>b.l-3&&a.t<b.b+3&&a.b>b.t-3;
  const flag=safe.boxes.find(a=>a.flag);
  const obstacles=safe.boxes.filter(a=>!a.flag);
  if(flag){
   const dx=W-flag.r-5,dy=H-flag.b-10;
   let placed=false;
   for(const [u,v] of [[0,0],[dx,0],[0,dy],[dx,dy]]){
    const slot={l:flag.l+u,r:flag.r+u,t:flag.t+v,b:flag.b+v};
    if(hits(slot,ring)||obstacles.some(a=>hits(a,slot)))continue;
    badge.style.translate=u||v?u+'px '+v+'px':'';
    obstacles.push(slot);placed=true;break;
   }
   if(!placed){badge.style.translate='';obstacles.push(flag)}
  }
  // A user may pan the target off the stage. Never leave half a reticle
  // or a floating name at the edge.
  if(ring.l<0||ring.r>W||ring.t<0||ring.b>H||obstacles.some(a=>hits(a,ring))){
   marker.hidden=true;return;
  }
  const cx=clamp(x-w/2,6,W-6-w),cy=clamp(y-h/2,5,H-5-h);
  const above=y-r-5-h,below=y+r+5;
  const rows=y>H/2?[above,below]:[below,above];
  const positions=[[cx,rows[0]],[cx,rows[1]],[x+r+5,cy],[x-r-5-w,cy]];
  for(const t of [5,H-h-5])for(const l of [cx,6,W-w-6])positions.push([l,t]);
  for(const [l,t] of positions){
   const a={l,t,r:l+w,b:t+h};
   if(l<3||t<3||a.r>W-3||a.b>H-3||hits(a,ring)||obstacles.some(o=>hits(o,a)))continue;
   label.style.left=(l+w/2-x)+'px';
   label.style.top=(t-y)+'px';
   label.style.bottom='auto';
   return;
  }
  marker.hidden=true;
 }
 function silhouette(root){
  if(!root)return null;
  projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity;
  function extend(x,y,z){
   const e=clip.elements;
   const d=e[3]*x+e[7]*y+e[11]*z+e[15];
   if(d<=camera.near)return;
   const u=.5*(e[0]*x+e[4]*y+e[8]*z+e[12])/d;
   const v=-.5*(e[1]*x+e[5]*y+e[9]*z+e[13])/d;
   l=Math.min(l,u);r=Math.max(r,u);t=Math.min(t,v);b=Math.max(b,v);
  }
  for(const subject of Array.isArray(root)?root:[root]){
   let parent=subject;
   while(parent?.visible)parent=parent.parent;
   if(parent||!subject)continue;
   subject.updateWorldMatrix(true,true);
   subject.traverseVisible(o=>{
   if(!(o.isMesh||o.isSprite||o.isLine)||!o.geometry||o.renderOrder<0||o.name==='Instruction highlight')return;
   const m=o.material;
   if(m?.isShadowMaterial||m?.visible===false||m?.opacity<.05||!o.geometry.drawRange.count)return;
   if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
   const {min,max}=o.geometry.boundingBox;
   if(o.isSprite){
    clip.multiplyMatrices(camera.matrixWorldInverse,o.matrixWorld);
    const e=clip.elements,dx=Math.hypot(e[0],e[1],e[2])*.5,dy=Math.hypot(e[4],e[5],e[6])*.5;
    const x=e[12],y=e[13],z=e[14];
    clip.copy(camera.projectionMatrix);extend(x-dx,y-dy,z);extend(x+dx,y+dy,z);
    return;
   }
   const projected=clip.multiplyMatrices(projection,o.matrixWorld);
   if(o.isInstancedMesh){
    instanceProjection.copy(projected);
    for(let j=0;j<o.count;j++){
     o.getMatrixAt(j,instance);clip.multiplyMatrices(instanceProjection,instance);
     for(let i=0;i<8;i++)extend(i&1?max.x:min.x,i&2?max.y:min.y,i&4?max.z:min.z);
    }
   }else{
    for(let i=0;i<8;i++)extend(i&1?max.x:min.x,i&2?max.y:min.y,i&4?max.z:min.z);
   }
   });
  }
  return Number.isFinite(l+r+t+b)?{l,r,t,b}:null;
 }
 function boundView(bounds,safe,z,x,y){
  if(!bounds)return {z,x,y};
  const {l,r,t,b}=bounds;
  z=Math.min(z,(safe.r-safe.l)/Math.max(.001,r-l),(safe.b-safe.t)/Math.max(.001,b-t));
  return {z,x:clamp(x,safe.l-l*z,safe.r-r*z),y:clamp(y,safe.t-t*z,safe.b-b*z)};
 }
 function applyLens(z,x,y){
  const nextZoom=framingScale*z,zoomChanged=camera.zoom!==nextZoom;
  const dx=framingX*z+x,dy=framingY*z+y,view=camera.view;
  camera.zoom=nextZoom;
  // Keep the offset projection active at zero shift on short screens.
  const compact=id!=='home'&&wpx<=640&&hpx<=295&&!host.closest('.wide-view');
  if(compact||dx||dy){
   const offsetX=-dx*wpx,offsetY=-dy*hpx;
   if(zoomChanged||!view?.enabled||camera.aspect!==wpx/hpx||
      view.fullWidth!==wpx||view.fullHeight!==hpx||view.width!==wpx||view.height!==hpx||
      view.offsetX!==offsetX||view.offsetY!==offsetY){
    camera.setViewOffset(wpx,hpx,offsetX,offsetY,wpx,hpx);
   }
  }else if(view?.enabled)camera.clearViewOffset();
  else if(zoomChanged)camera.updateProjectionMatrix();
 }
 function toScreen(bounds,fit){
  if(!bounds)return null;
  return {l:bounds.l*fit.z+fit.x,r:bounds.r*fit.z+fit.x,t:bounds.t*fit.z+fit.y,b:bounds.b*fit.z+fit.y};
 }
 function followPart(safe,frameStart,group){
  const f=activeFocus;
  if(!f)return;
  for(const root of [model.root,removal?.root,contextCar,...Object.values(inserts).map(i=>i.root)]){
   if(root?.visible)root.updateWorldMatrix(true,true);
  }
  const folding=lastZone==='fold';
  const part=picker.focus(folding?(5*p-2<.42?mirrorGlass:mirrorBody):f.names,folding?false:f.all);
  const dt=Math.max(0,frameStart-f.stamp);
  const k=reduceMotion?1:1-Math.exp(-Math.min(90,dt)/105);
  const now=frameStart-f.start;
  const limit=({lens:1.24,main:1.48,plugs:1.5,antenna:1.62,usb:1.54,activation:1.43,reverse:1.36,
    checkdrive:1.46,fix:1.44,space:1.29,dimensions:1.24,mats:1.35,permanent:1.59,seams:1.32,corners:1.4,
    screws:1.48,cover:1.45,trial:1.34,mounted:1.42,function:1.51,off:1.26,reconnect:1.26})[lessonId]||2.08;
  // Keep the switch and its associated glass visible through the entire hold.
  const paired=lastZone==='window'||folding;
  const tagging=lessonId==='label'&&f.index===3;
  const z=paired?1.06:part?Math.min(tagging?(hpx<215?1.06:1.22):limit,part.z):1.06;
  const x=part&&!paired?part.x*z/part.z:0;
  const y=tagging&&hpx<215 ? .125 : part&&!paired ? part.y*z/part.z : 0;
  f.stamp=frameStart;
  const prev=f.z;
  // Ease toward a safe destination, then constrain the intermediate frame
  // too. A moving target must stay visible even while the lens catches up.
  const target=part?.bounds;
  // The separate stand is the whole subject of this instruction. Keep
  // the radio as context in Guided, but let a tap move in on the stand.
  if(lessonId==='plugs'&&f.index===2&&target)group=null;
  const bounds=group&&target?{
   l:Math.min(group.l,target.l),r:Math.max(group.r,target.r),
   t:Math.min(group.t,target.t),b:Math.max(group.b,target.b)
  }:group||target;
  const goal=boundView(bounds,safe,z,x,y);
  const fit=boundView(bounds,safe,mix(f.z,goal.z,k),mix(f.x,goal.x,k),mix(f.y,goal.y,k));
  f.z=fit.z;f.x=fit.x;f.y=fit.y;
  if(now<620&&!reduceMotion)redraw();
  if(prev<1.35&&f.z>=1.35)highRes();
  applyLens(f.z,f.x,f.y);
  const name=part?.label||'';
  if(name&&name!==canvas.dataset.focusPart){canvas.dataset.focusPart=name;describeFocus(name)}
  if(!name&&canvas.dataset.focusPart){delete canvas.dataset.focusPart;describeFocus('')}
  const ratio=f.z.toFixed(2);
  if(canvas.dataset.focusZoom!==ratio)canvas.dataset.focusZoom=ratio;
 }
 let lastD=1,lastSpan=1,twisting=false,twistSum=0;
 let shotRoot=null,shotPitch=0;
 const showingRemoval=()=>!!removal&&!inspecting&&cabin.show(spoken);
 const mirrorGlass=['Outside mirror glass'],mirrorBody=['Outside mirror housing','Outside mirror fold joint'];
 function viewPose(){
  if(job)return model.jobView(p,camera.aspect);
  if(showingRemoval())return cabin.view(spoken);
  // Leave room for the nearer bumper at the high-pitch end of the idle orbit.
  if(id==='home')return [47+18*Math.sin(phase),13+2.7*Math.sin(phase*.87),0,.54,0,3.08,5.91];
  if(id==='kit')return moving.kitView(inspecting?moving.kitStudy(p):p,camera.aspect);
  if(rail&&!inspecting)return railPose(rail,spoken);
  return inspecting?studyPose(id,p):pose(id,p);
 }
 // Three calls this after synchronizing world matrices and before rendering
 // shadow maps. Compare the actual opaque casters, not the narration clock.
 // Animated shader, cutout and custom depth materials keep the full shadow
 // pass. A real pose, visibility, geometry or light change still redraws it.
 const shadowStates=new WeakMap();
 let shadowCheck=false,shadowInvalidated=false,shadowCount=0,shadowComparable=false,shadowPass=0;
 const shadowMatrix=(object,state,key)=>{
  const matrix=object.matrixWorld.elements;
  const old=state[key]||(state[key]=new Float64Array(16));
  let changed=false;
  for(let i=0;i<16;i++)if(matrix[i]!==old[i]){old[i]=matrix[i];changed=true}
  return changed;
 };
 scene.onBeforeRender=()=>{
  if(!shadowCheck)return;
  shadowCheck=false;
  let changed=shadowInvalidated||!shadowComparable,comparable=true,count=0;
  const pass=++shadowPass;
  scene.traverseVisible(object=>{
   if(!object.castShadow)return;
   count++;
   let state=shadowStates.get(object);
   if(!state){state={};shadowStates.set(object,state)}
   if(state.pass!==pass-1||state.mask!==object.layers.mask)changed=true;
   state.pass=pass;state.mask=object.layers.mask;
   if(shadowMatrix(object,state,'world'))changed=true;
   if(object.isLight){
    if(object.target&&shadowMatrix(object.target,state,'target'))changed=true;
    return;
   }
   const material=object.material,geometry=object.geometry,position=geometry?.attributes.position,index=geometry?.index;
   if(!object.isMesh||!material?.isMeshStandardMaterial||material.alphaTest||material.alphaHash||
      material.displacementMap||material.clippingPlanes?.length||object.customDepthMaterial||
      object.customDistanceMaterial||object.isSkinnedMesh||object.isBatchedMesh||object.morphTargetInfluences||
      object.onBeforeShadow!==T.Object3D.prototype.onBeforeShadow||
      object.onAfterShadow!==T.Object3D.prototype.onAfterShadow||!position||position.isInterleavedBufferAttribute){
    comparable=false;return;
   }
   const version=position.version,indexVersion=index?.version,instances=object.instanceMatrix,instanceVersion=instances?.version;
   const {start,count:drawCount}=geometry.drawRange;
   if(state.geometry!==geometry||state.position!==position||state.version!==version||
      state.index!==index||state.indexVersion!==indexVersion||state.drawStart!==start||state.drawCount!==drawCount||
      state.instances!==instances||state.instanceVersion!==instanceVersion||state.instanceCount!==object.count||
      state.visible!==material.visible||state.side!==material.side||state.shadowSide!==material.shadowSide||
      state.wireframe!==material.wireframe||state.wireWidth!==material.wireframeLinewidth||
      state.frustumCulled!==object.frustumCulled)changed=true;
   state.geometry=geometry;state.position=position;state.version=version;
   state.index=index;state.indexVersion=indexVersion;state.drawStart=start;state.drawCount=drawCount;
   state.instances=instances;state.instanceVersion=instanceVersion;state.instanceCount=object.count;
   state.visible=material.visible;state.side=material.side;state.shadowSide=material.shadowSide;
   state.wireframe=material.wireframe;state.wireWidth=material.wireframeLinewidth;state.frustumCulled=object.frustumCulled;
  });
  renderer.shadowMap.needsUpdate=changed||!comparable||count!==shadowCount;
  shadowCount=count;shadowComparable=comparable;
 };
 function draw(){
  if(dead||!host.isConnected||!dirty||lost||!drawable)return;
  dirty=false;
  if(scene.environment!==environment.texture){scene.environment=environment.texture;shadowReady=false}
  const frameStart=performance.now();
  groundStudy?.(p);
  const zone=focusZone();
  if(scene.userData.tireContact)scene.userData.tireContact.visible=!zone;
  const partProgress=Math.min(1,5*p-Math.min(4,Math.floor(5*p)));
  if(zone==='window')inserts.window.windowDemo(partProgress);
  else if(zone==='cabin')inserts.cabin.startDemo((partProgress-.5)/.5);
  else if(zone==='fold')inserts.fold.update('mirror-motion',partProgress);
  else if(zone)referenceAnimation(zone,inserts[zone],zone==='rear'?.52-.09*smooth(.16,.92,partProgress):zone==='avm'?.02:partProgress,spoken);
  else if(lessonId==='label'&&moving.labelCue)moving.labelCue(Math.min(4,Math.floor(5*p)),partProgress,spoken);
  else if(locationOnly)referenceAnimation(lessonId,moving,p,spoken);
  else if(inspecting)moving.study(id,p);else moving.update?.(id,p,spoken);
  const pull=showingRemoval();
  if(removal){
   model.root.visible=!pull;
   removal.root.visible=pull;
   if(glow)glow.visible=!pull;
   if(pull)cabin.update(removal,p,spoken);
  }
  const intro=context?context(spoken,inspecting):1;
  if(zone)model.root.visible=false;
  const beat=Math.floor(p*5),frac=p*5-beat;
  const neg=!locationOnly&&id==='minus'&&!inspecting;
  const timed=(!!rail&&moving.walkFocus)||neg;
  const terminalCue=spoken<3.75?0:spoken<7.7?2:spoken<16.58?0:spoken<18.58?2:spoken<20.3?7:spoken<22.17?3:spoken<23.92?6:spoken<26.63?3:spoken<29.12?0:spoken<31.35?8:0;
  const follow=!zone&&!locationOnly&&!pull&&intro>.98&&!inspecting&&moving.focus&&(timed||beat>=1&&beat<=3)&&host.closest('.studio')?.classList.contains('lesson');
  if(follow)model.root.updateMatrixWorld(true);
  if(pull)removal.root.updateMatrixWorld(true);
  const mark=pull?cabin.mark(removal,spoken):follow?(neg?moving.focus(id,terminalCue):timed?moving.walkFocus(id,spoken):moving.focus(id,beat)):null;
  const push=pull?(mark?cabin.push(spoken):0):mark?timed||id==='cover'?1:smooth(0,.16,frac)*(1-smooth(.87,1,frac)):0;
  let [a,b,x,y,z,h,w]=locationOnly?referencePose(lessonId,p):viewPose();
  if(zone){
   if(zone!=='cabin')[a,b,x,y,z,h,w]=referencePose(zone,zone==='avm'?.04:partProgress);
   if(zone==='cabin'){
    [a,b,x,y,z,h,w]=lerpPose([-15,11,-2.35,.75,.3,4.7,10.4],[-13,10,-2.75,1.05,.28,5,10.8],smooth(.5,.95,partProgress));
   }else if(zone==='inventory'){
    [a,b,x,y,z,h,w]=[78+19*smooth(.03,.9,partProgress),37,1.98,.43,.05,2.08,3.67];
   }else if(zone==='window'){
    [a,b,x,y,z,h,w]=[0,0,0,0,0,3.7,5.9];
   }else if(zone==='fold'){
    [a,b,x,y,z,h,w]=[-38,10,0,.05,0,4.05,5.7];
   }else if(zone==='avm'&&id==='antenna'){
    [a,b,x,y,z,h,w]=lerpPose([-19,17,0,0,-.42,5.4,9.2],[-12,12,-1.55,-.18,.48,3.32,5.28],smooth(.06,.87,partProgress));
   }
  }else if(lessonId==='plugs'&&moving.plugView)[a,b,x,y,z,h,w]=moving.plugView(p);
  if(id==='function'&&!job&&!pull&&!inspecting&&spoken>=25.3935&&spoken<31.8){
   const focus=1-smooth(26.6,30.4,spoken);
   x=mix(x,-1.55,focus);y=mix(y,.03,focus);
   h=mix(h,2.6,focus);w=mix(w,4.2,focus);
  }
  if(context&&intro<1&&id==='rear'){
   const dive=smooth(.18,3.62,spoken);
   const rotation=2.23+(Math.PI-2.23)*dive;
   [a,b,x,y,z,h,w]=[0,14-5*dive,-Math.sin(rotation)*2.25*dive,-.08-.02*dive,-Math.cos(rotation)*2.25*dive,3.64-1.92*dive,6.25-3.40*dive];
  }else if(context&&intro<1){
   const tire=id==='park'?smooth(6.86,10.2,spoken)*(1-smooth(11.96,14.66,spoken)):0;
   const side=1;
   [a,b,x,y,z,h,w]=lerpPose([0,14,side*tire*1.21,-.08-.34*tire,.05,3.64-1.4*tire,6.25-3.16*tire],[a,b,x,y,z,h,w],intro)
  }
  if(neg){
   const close=smooth(2.75,4.57,spoken)*(1-smooth(6.84,8.2,spoken));
   const detail=smooth(14.76,16.96,spoken)*(1-smooth(26.55,28.69,spoken));
   const f=Math.max(close,detail);
   const pivot=moving.focus(id,7);
   if(pivot){
    x=mix(x,pivot.point.x+.09,f);y=mix(y,pivot.point.y-.11,f);z=mix(z,pivot.point.z,f);
    a=mix(a,22+13*detail,f);b=mix(b,13,f);
    h=mix(h,1.53,f);w=mix(w,2.24,f)
   }
  }
  // An inset or a cut to a different model has its own world origin.
  // Keep the user's optical zoom, but don't orbit the new shot around a
  // point in the old one. Rebase any drag still in progress at the cut.
  const nextRoot=zone?inserts[zone].root:pull?removal.root:intro<1?contextCar:
   model.root;
  if(shotRoot!==null&&shotRoot!==nextRoot){
   pan3.set(0,0,0);tx=ty=0;
   tap=null;picker.clear();
   if(down&&fingers.has(down[4])){
    const [px,py]=fingers.get(down[4]);
    down[0]=px;down[1]=py;down[2]=az;down[3]=el;
   }
  }
  shotRoot=nextRoot;shotPitch=b;
  const phi=(az+a)*rad,alpha=clamp(el+b,-55,89)*rad;
  if((zone==='cabin'?inserts.cabin:pull?removal:model).sightline?.(phi,alpha))shadowReady=false;
  if(push&&!pull&&!timed&&id!=='kit'){
   const f=(dash?.36:car?.32:.135)*push;
   x=mix(x,mark.point.x,f);y=mix(y,mark.point.y,f);z=mix(z,mark.point.z,f);
  }
  // v26: the turning pivot the viewer chose by zooming and moving.
  x+=pan3.x;y+=pan3.y;z+=pan3.z;
  const punch=pull||timed||id==='kit'?1:1+(dash?.19:car?.13:.052)*push;
  if(rail&&!inspecting&&camera.aspect>2.24)h=Math.min(h,Math.max(w*.375,Math.min(h,24/camera.aspect)));
  const fov=rail&&!inspecting?9:26;
  const safe=usableFrame();
  if(['minus','park','off','reconnect'].includes(id)){
   camera.userData.noteTop=safe.top;camera.userData.noteBottom=safe.bottom;camera.userData.captionHeight=safe.captionHeight;
  }
  const d=Math.max(h,w/camera.aspect)*.5/Math.tan(fov*rad/2);
  lastD=d;lastSpan=Math.max(h,w);
  // Depth precision stays stable on phones even in a very tall viewport.
  const near=Math.max(.055,d*.14),far=d+66;
  // The silhouette uses the authored lens before the manual lens is applied.
  // Set all authored values first so the projection only updates once.
  if(camera.zoom!==punch||camera.fov!==fov||camera.near!==near||camera.far!==far||camera.view?.enabled){
   camera.zoom=punch;camera.fov=fov;camera.near=near;camera.far=far;
   if(camera.view?.enabled)camera.clearViewOffset();
   else camera.updateProjectionMatrix();
  }
  const hideGrip=!activeFocus&&!(Math.abs(tx)+Math.abs(ty)+Math.abs(az)+Math.abs(el)+pan3.length()>.001||Math.abs(zoom-1)>.001);
  if(grip.hidden!==hideGrip)grip.hidden=hideGrip;
  // Pure optical zoom and screen pan do not change this world-space pose.
  if(phi!==authoredPhi||alpha!==authoredAlpha||d!==authoredDistance||
     x!==authoredLook.x||y!==authoredLook.y||z!==authoredLook.z){
   authoredPhi=phi;authoredAlpha=alpha;authoredDistance=d;authoredLook.set(x,y,z);
   camera.position.set(x+d*Math.sin(phi)*Math.cos(alpha),y+d*Math.sin(alpha),z+d*Math.cos(phi)*Math.cos(alpha));
   camera.lookAt(authoredLook);camera.updateMatrixWorld();
  }
  extras?.(inspecting?1-p:p,camera);
  if(picker.setRoots([zone?inserts[zone].root:pull?removal.root:model.root,zone||pull?null:contextCar])){tap=null;pickContext++;}
  picker.refresh();
  const subject=zone&&zone!=='cabin'?inserts[zone]:model;
  const calibrationLayout=id==='fix'&&(inspecting||beat===2||spoken>=41.16);
  const freeStanding=zone&&zone!=='cabin'||ground||calibrationLayout||id==='mount'&&!job||detailIds.has(id)||testIds.has(id)||
    (!dash&&!car&&!pull&&!['park','minus','off','reconnect'].includes(id))||false;
  const establishing=intro<1&&id!=='park'&&id!=='rear';
  const silhouetteBox=establishing?silhouette(contextCar):
   freeStanding&&intro>=1?silhouette(subject.root):silhouette(subject.frameParts);
  // Reserve a little travel for tapped instructions even when a complete
  // assembly already fills the usable space. Manual zoom remains independent.
  const framingRoom=freeStanding&&!inspecting ? .94 : 1;
  const fit=boundView(silhouetteBox,safe,1,0,0);
  if(silhouetteBox&&framingRoom<1){
   fit.z*=framingRoom;fit.x*=framingRoom;fit.y*=framingRoom;
  }
  framingScale=punch*fit.z;framingX=fit.x;framingY=fit.y;
  applyLens(zoom,tx,ty);
  followPart(safe,frameStart,toScreen(silhouetteBox,fit));
  subject.fitNotes?.(camera,wpx,hpx,safe);
  // A camera move alone does not invalidate a shadow cast from the fixed key.
  const castPose=!stationary||inspecting?p:0;
  const castTime=!inspecting&&(moving.narrated||context&&intro<1)?spoken:0;
  renderer.shadowMap.autoUpdate=false;
  if(!shadowReady||inspecting!==shadowStudy||castPose!==shadowPose||castTime!==shadowTime||intro!==shadowContext){
   shadowInvalidated=!shadowReady;shadowCheck=true;shadowReady=true;shadowStudy=inspecting;
   shadowPose=castPose;shadowTime=castTime;shadowContext=intro;
  }
  renderer.render(scene,camera);
  // The in-car jobs put their one or two part names on the moving parts.
  if(job)model.notes?.(host,camera,inspecting||Math.abs(az)>40||Math.abs(el)>34);
  // The walkthrough's reticle assumes the authored line of sight.
  // After a manual turn it could otherwise point through an opaque panel.
  const authoredAngle=Math.abs(az%360)<.01&&Math.abs(el)<.01;
  const at=authoredAngle&&!activeFocus&&push>.025?markProjection.copy(mark.point).project(camera):null;
  const hideMarker=!at||(id==='reverse'&&['Rear camera view','Side camera view','Music screen'].includes(mark.label))||Math.abs(at.x)>.97||Math.abs(at.y)>.97||Math.abs(at.z)>1;
  if(marker.hidden!==hideMarker)marker.hidden=hideMarker;
  if(!hideMarker){
   const W=wpx,H=hpx;
   const left=(at.x+1)*W/2,top=(1-at.y)*H/2;
   if(label.textContent!==mark.label)label.textContent=mark.label;
   const side=label.offsetWidth/2+6;
   marker.style.cssText='left:'+left+'px;top:'+top+'px;opacity:'+Math.min(push*1.6,1)+';--shift:'+(Math.max(side,Math.min(left,W-side))-left)+'px;--center-offset:'+(W/2-left)+'px;--top-offset:'+(6-top)+'px';
   marker.classList.toggle('above',top>H*.49);
   placeSpot(safe,left,top,W,H);
  }else if(badge?.style)badge.style.translate='';
  return true;
 }
 // Allocate the full backing buffer once per viewport. Never change it in a gesture.
 let tick=0,full=1,wpx=0,hpx=0,drawable=false,lastPresent=null,lastDensity=0;
 function resetPacing(){lastPresent=null;meter?.reset()}
 function makeMeter(){
  if(!new URLSearchParams(location.search).has('fps'))return;
  const player=host.closest('.play'),slot=player?.querySelector('.bar .mid');
  if(!slot)return;
  const out=document.createElement('span');
  out.className='frameMeter';out.setAttribute('aria-hidden','true');
  slot.replaceChildren(out);out.textContent='FPS · Play';
  let first=null,last=null,n=0,gap=0;
  function reset(){first=last=null;n=gap=0}
  function submit(stamp){
   // One count per submitted frame, never pointer events or offscreen warm-ups.
   if(document.hidden||!player.classList.contains('playing')){reset();return}
   if(last===null){last=first=stamp;return}
   if(stamp<=last)return;
   gap=Math.max(gap,stamp-last);last=stamp;n++;
   const span=stamp-first;
   if(span>=750){
    out.textContent=Math.round(1000*n/span)+' fps · '+Math.round(gap)+' ms';
    n=0;gap=0;first=stamp;
   }
  }
  const check=()=>{if(document.hidden||!player.classList.contains('playing'))reset()};
  const obs=new MutationObserver(check);obs.observe(player,{attributes:true,attributeFilter:['class']});
  document.addEventListener('visibilitychange',check);
  return {reset,submit,stop(){obs.disconnect();document.removeEventListener('visibilitychange',check)}}
 }
 const meter=makeMeter();
 function present(stamp=document.timeline?.currentTime){
  // Playback already runs in a frame callback. Keep its first draw in that
  // frame and combine any overlapping gesture or focus redraw with it.
  if(!dirty||dead||lost||!active())return;
  // A fold can deliver the new CSS size one frame before the density,
  // with no second resize or media query event. Do not poll while idle.
  if(lastDensity!==(window.devicePixelRatio||1))resize();
  if(stamp!=null&&stamp===lastPresent){redraw();return}
  if(tick){cancelAnimationFrame(tick);tick=0}
  if(draw()&&stamp!=null){
   lastPresent=stamp;
   meter?.submit(stamp);
  }
 }
 function redraw(){
  dirty=true;
  if(tick||dead||lost||!active())return;
  tick=requestAnimationFrame(stamp=>{tick=0;present(stamp)});
 }
 function restoreContext(){
  if(dead||!active()||canvas.parentNode!==host)return;
  resetPacing();shadowReady=false;wpx=hpx=0;resize();redraw();
 }
 function resize(){
  if(dead||!active())return;
  const w=host.clientWidth,h=host.clientHeight;
  drawable=w>0&&h>0;
  if(!drawable)return;
  // Supersample fine details on standard displays and use the device resolution on phones.
  const phone=Math.min(window.innerWidth,window.innerHeight)<650;
  // If the browser declines MSAA, give the compositor extra edge samples.
  const limit=Math.min(renderer.capabilities.maxTextureSize,phone?3840:4608);
  const budget=phone?6500000:8400000;
  lastDensity=window.devicePixelRatio||1;
  const ratio=Math.min(Math.max(edgeSamples>1?2.35:2.65,lastDensity),3,limit/Math.max(w,h),Math.sqrt(budget/(w*h)));
  if(w===wpx&&h===hpx&&full===ratio){cursorRect=null;return}
  const rebase=wpx&&hpx;
  wpx=w;hpx=h;full=ratio;resetPacing();
  cursorRect=null;
  if(rebase){
   stopEase();
   if(fingers.size===2)pinch=measure();
   if(down&&fingers.has(down[4]))down=[...fingers.get(down[4]),az,el,down[4],true,down[6],false];
  }
  if(!lost)renderer.setDrawingBufferSize(w,h,ratio);

  camera.aspect=w/h;camera.updateProjectionMatrix();model.setAspect?.(camera.aspect);redraw();
 }
 const observer=new ResizeObserver(resize);observer.observe(host);
 // Folding may change display density without changing the host's CSS size.
 let density;
 function watchDensity(){
  density?.removeEventListener?.('change',displayChanged);
  density=window.matchMedia?.('(resolution: '+window.devicePixelRatio+'dppx)');
  density?.addEventListener?.('change',displayChanged);
 }
 function displayChanged(){watchDensity();resize()}
 watchDensity();
 window.addEventListener('resize',resize);
 canvas.addEventListener('webglcontextrestored',restoreContext);
 function control(a){
  if(!['bright','studio','recover'].includes(a))releaseGuide(a!=='reset');
  if(a==='bright'||a==='studio'){
   scene.environmentIntensity=(id==='avm'?.94:car?.91:.86)*(a==='bright'?1.4:1);
   renderer.toneMappingExposure=a==='bright'?1.17:id==='avm'?1.01:1.05;
  }
  if(a==='reset'){stopEase();picker.clear();fingers.clear();pinch=down=tap=null;zoom=goal=1;az=el=tx=ty=0;pan3.set(0,0,0);twisting=false;twistSum=0;highRes()}
  if(a==='near'||a==='far'){glide((easing?goal:zoom)*(a==='near'?1.32:1/1.32));return}
  if(a==='left'||a==='right'){centrePivot();az+=a==='left'?22:-22}
  if(a==='above'){centrePivot();el=82-shotPitch}
  redraw();
 }
 const fingers=new Map();
 let pinch=null,tx=0,ty=0,easing=0,goal=1,detailTimer=0,detailIdle=0,detailDue=0;
 const reduceMotion=matchMedia('(prefers-reduced-motion:reduce)').matches;
 function cancelDetailUpgrade(){
  clearTimeout(detailTimer);
  if(detailIdle)window.cancelIdleCallback(detailIdle);
  detailTimer=detailIdle=0;
 }
 function detailLive(){return !dead&&!lost&&active()}
 function uploadDetailTexture(texture){renderer.initTexture(texture)}
 function waitForDetail(delay){detailTimer=setTimeout(queueDetailUpgrade,delay)}
 function upgradeDetail(deadline){
  detailIdle=0;
  if(!detailLive())return;
  // Recheck after the idle callback was queued. A pointer may have started
  // turning or panning without changing zoom in the meantime.
  if(fingers.size||easing||(deadline&&!deadline.didTimeout&&deadline.timeRemaining()<5&&performance.now()<detailDue)){
   waitForDetail(56);return;
  }
  const subject=showingRemoval()?removal:model;
  if(subject?.detail?.(activeFocus?.z||zoom,renderer.capabilities.maxTextureSize,true,uploadDetailTexture)){
   detailDue=performance.now()+180;
   redraw();waitForDetail(56);
  }
 }
 function queueDetailUpgrade(){
  detailTimer=0;
  if(!detailLive())return;
  if(fingers.size||easing){waitForDetail(56);return;}
  if(typeof window.requestIdleCallback==='function'&&typeof window.cancelIdleCallback==='function'){
   // Set a timeout so narrated playback can still gain full detail even
   // when there is no long idle period between its frames.
   detailIdle=window.requestIdleCallback(upgradeDetail,{timeout:Math.max(1,detailDue-performance.now())});
  }else upgradeDetail();
 }
 function highRes(){
  const target=showingRemoval()?removal:model;
  if(!target?.detail||target.detail.ready)return;
  cancelDetailUpgrade();detailDue=performance.now()+340;waitForDetail(160);
 }
 function zoomAt(value,x=0,y=0,dx=0,dy=0){
  const next=clamp(value,.52,10),r=next/zoom,bound=.38+Math.max(0,(next-1)*.535);
  tx=clamp(tx*r+x*(1-r)+dx,-bound,bound);
  ty=clamp(ty*r+y*(1-r)+dy,-bound,bound);
  if(zoom!==next){zoom=next;highRes()}redraw()
 }
 function stopEase(){cancelAnimationFrame(easing);easing=0;goal=zoom}
 function glide(next,x=0,y=0){
  stopEase();goal=clamp(next,.52,10);
  if(reduceMotion){zoomAt(goal,x,y);return}
  const from=zoom,t0=performance.now();
  function frame(now){
   const k=clamp((now-t0)/155);
   zoomAt(mix(from,goal,1-(1-k)**3),x,y);present(now);
   if(k<1)easing=requestAnimationFrame(frame);
   else easing=0;
  }
  easing=requestAnimationFrame(frame)
 }
 let cursorRect,cursorStamp,cursorW,cursorH;
 function point(x,y){
   // Both pointers arrive in the same refresh. Use the same transform for both.
   const stamp=document.timeline?.currentTime
   if(!cursorRect||stamp==null||stamp!==cursorStamp||cursorW!==wpx||cursorH!==hpx){
    cursorStamp=stamp;cursorRect=canvas.getBoundingClientRect();cursorW=wpx;cursorH=hpx;
   }
   const r=cursorRect
   return [(x-r.left)/r.width-.5,(y-r.top)/r.height-.5]
 }
 function measure(){
  const [a,b]=fingers.values();
  return [Math.max(1,Math.hypot(b[0]-a[0],b[1]-a[1])),...point((a[0]+b[0])/2,(a[1]+b[1])/2),Math.atan2(b[1]-a[1],b[0]-a[0])]
 }
 // Fold the on-screen offset into the pivot before turning, so the model
 // turns about the part being looked at instead of swinging out of view.
 const orbitX=new T.Vector3(),orbitY=new T.Vector3();
 function centrePivot(){
  if(!tx&&!ty)return;
  // A simultaneous pinch changes zoom before the next rendered frame.
  const span=2*lastD*Math.tan(camera.fov*rad/2)/(framingScale*zoom||1);
  camera.updateMatrixWorld();
  const right=orbitX.setFromMatrixColumn(camera.matrixWorld,0);
  const up=orbitY.setFromMatrixColumn(camera.matrixWorld,1);
  pan3.addScaledVector(right,-tx*span*camera.aspect).addScaledVector(up,ty*span);
  if(pan3.length()>lastSpan*.8)pan3.setLength(lastSpan*.8);
  tx=ty=0;
 }
 canvas.oncontextmenu=e=>e.preventDefault();
 function pickAt(x,y,contextAtPress){
  if(dead||lost||!host.isConnected)return;
  draw();
  if(contextAtPress!==pickContext)return;
  const bounds=canvas.getBoundingClientRect();
  if(!bounds.width||!bounds.height)return;
  picker.hit(2*(x-bounds.left)/bounds.width-1,1-2*(y-bounds.top)/bounds.height);
 }
 canvas.onpointerdown=e=>{
  if(e.button>2||fingers.size>1)return;
  releaseGuide(true);
  labelPointer=null;labelReleased=false;
  tap=!fingers.size&&e.button===0&&!e.shiftKey?{id:e.pointerId,x:e.clientX,y:e.clientY,time:performance.now(),limit:e.pointerType==='touch'?5:3,context:pickContext}:null;
  stopEase();canvas.setPointerCapture(e.pointerId);
  fingers.set(e.pointerId,[e.clientX,e.clientY]);
  // Drag turns. Right or middle drag, or Shift and drag, moves.
  const slide=e.pointerType!=='touch'&&(e.button===1||e.button===2)||e.shiftKey;
  down=[e.clientX,e.clientY,az,el,e.pointerId,false,slide,false];
  if(fingers.size===2){pinch=measure();twisting=false;twistSum=0}
 };
 canvas.onpointermove=e=>{
  if(!fingers.has(e.pointerId)||!down)return;
  if(tap?.id===e.pointerId&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>=tap.limit)tap=null;
  const [lastX,lastY]=fingers.get(e.pointerId);
  fingers.set(e.pointerId,[e.clientX,e.clientY]);
  if(pinch&&fingers.size===2){
   // Pinch zooms, the pair moves the view and a twist turns it, together.
   const [dist,x,y,angle]=measure();
   if(dist>=22&&pinch[0]>=22)zoomAt(zoom*clamp(dist/pinch[0],.72,1.4),pinch[1],pinch[2],x-pinch[1],y-pinch[2]);
   let turn=angle-pinch[3];turn=Math.atan2(Math.sin(turn),Math.cos(turn));
   if(dist>=40){
    if(!twisting){twistSum+=turn;if(Math.abs(twistSum)>.07){twisting=true;centrePivot();turn=twistSum}else turn=0}
    if(turn){az-=turn*57.3;redraw()}
   }
   pinch=[dist,x,y,angle];return;
  }
  if(down[4]!==e.pointerId)return;
  if(e.pointerType==='touch'&&!down[5]){
   if(Math.hypot(e.clientX-down[0],e.clientY-down[1])<5)return;
   down[5]=true;
  }
  if(down[6]){
   zoomAt(zoom,0,0,(e.clientX-lastX)/host.clientWidth,(e.clientY-lastY)/host.clientHeight);return
  }
  if(!down[7]){
   if(Math.hypot(e.clientX-down[0],e.clientY-down[1])<3)return;
   down[7]=true;centrePivot();down[0]=e.clientX;down[1]=e.clientY;down[2]=az;down[3]=el;
  }
  az=down[2]-(e.clientX-down[0])*.39;
  el=clamp(down[3]+(e.clientY-down[1])*.32,-53-shotPitch,88-shotPitch);redraw()
 };
 canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=e=>{
  if(!fingers.delete(e.pointerId))return;
  const chosen=tap;tap=null;
  if(e.type==='pointerup'&&chosen?.id===e.pointerId&&!fingers.size&&performance.now()-chosen.time<480&&
     Math.hypot(e.clientX-chosen.x,e.clientY-chosen.y)<chosen.limit)pickAt(e.clientX,e.clientY,chosen.context);
  pinch=null;twisting=false;twistSum=0;
  const [left]=fingers;
  down=left?[...left[1],az,el,left[0],true,false,false]:null;
 };
 canvas.ondblclick=e=>{e.preventDefault();control('reset')};
  canvas.onwheel=e=>{
  if(!e.deltaY)return;
  releaseGuide(true);
  tap=null;
  e.preventDefault();
  const dy=e.deltaY*(e.deltaMode===1?14:e.deltaMode===2?host.clientHeight:1);
  const factor=Math.exp(clamp(-dy*(e.ctrlKey?.01:.0024),-.44,.44));
  const pointer=point(e.clientX,e.clientY);
  if(Math.abs(dy)>48&&!e.ctrlKey)glide((easing?goal:zoom)*factor,...pointer);
  else{stopEase();zoomAt(zoom*factor,...pointer)}
 };
 canvas.onkeydown=e=>{
  if(/^(Arrow|Enter| )/.test(e.key))releaseGuide(true);
  if(e.key==='Escape'&&picker.clear()){e.preventDefault();e.stopPropagation();return;}
  if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();if(!e.repeat){draw();picker.hit(0,0);}return;}
  const move={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(move){
   e.preventDefault();stopEase();
   if(e.shiftKey)zoomAt(zoom,0,0,move[0]*.065,move[1]*.065);
   else{centrePivot();az-=move[0]*6;el=clamp(el+move[1]*6,-53-shotPitch,88-shotPitch);redraw()}
   return;
  }
  const op={Home:'reset','0':'reset','+':'near','=':'near','-':'far'}[e.key];
  if(op){e.preventDefault();control(op)}
 };
 // Keep the chosen angle and the visible area even across aspect ratios.
// A tile is smaller than most phone screens. Only the final 2D canvas is 4K.
 function snapshot(){
  if(lost||dead||!host.isConnected)throw Error('Model is unavailable');
  if((showingRemoval()?removal:model).detail?.(Math.max(2,zoom),renderer.capabilities.maxTextureSize))dirty=true;
  draw();
  const W=3840,H=2560,n=4,w=W/n,h=H/n;
  const resultW=host.clientWidth,resultH=host.clientHeight,pr=renderer.getPixelRatio();
  const photo=document.createElement('canvas');photo.width=W;photo.height=H;
  const c=photo.getContext('2d',{alpha:false});
  if(!c)throw Error('Image canvas is unavailable');
  const bright=host.closest('.studio').classList.contains('light-rig');
  c.save();c.scale(W,H);
  const backdrop=c.createRadialGradient(.51,.47,.05,.51,.47,.76);
  const palette=id==='avm'||id==='layout'||id==='label'?['#6d7884','#414a54','#252b33']:bright?['#ffffff','#eef4f7','#d4e2e9']:['#8b9faa','#405767','#111f2c'];
  backdrop.addColorStop(0,palette[0]);backdrop.addColorStop(.57,palette[1]);backdrop.addColorStop(1,palette[2]);
  c.fillStyle=backdrop;c.fillRect(0,0,1,1);c.restore();
  const lens=camera.clone();
  if(camera.aspect>W/H)lens.zoom*=W/H/camera.aspect;
  const offsetX=(camera.view?.enabled?camera.view.offsetX/wpx:0)*W*Math.min(1,camera.aspect/(W/H));
  const offsetY=(camera.view?.enabled?camera.view.offsetY/hpx:0)*H*Math.min(1,(W/H)/camera.aspect);
  try{
   // Decide once against the full export frame. A label crossing two tiles
   // must be drawn consistently on both sides of their shared edge.
   lens.setViewOffset(W,H,offsetX,offsetY,W,H);
   lens.updateMatrixWorld();
   (inserts[focusZone()]||model).fitNotes?.(lens,W,H);
   // The lamps and casters are identical for all tile cameras.
   renderer.setDrawingBufferSize(w,h,1);
   for(let row=0;row<n;row++)for(let col=0;col<n;col++){
    lens.userData.exportTile={x:col*w,y:row*h};
    lens.setViewOffset(W,H,col*w+offsetX,row*h+offsetY,w,h);
    renderer.render(scene,lens);
    c.drawImage(canvas,col*w,row*h,w,h);
   }
   if(lost)throw Error('Rendering interrupted');
  }finally{
   renderer.setDrawingBufferSize(resultW,resultH,pr);dirty=true;draw();
  }
  c.fillStyle='rgba(6,18,26,.75)';c.beginPath();c.roundRect(68,H-139,1470,93,16);c.fill();
  c.fillStyle='#e1f2f8';c.font='500 34px system-ui';
  c.fillText('ALTIMA SR AWD     /     '+id.toUpperCase()+'     •     3D illustration     /     Verify fit on the car',100,H-80,1400);
  return new Promise((resolve,reject)=>photo.toBlob(blob=>blob?resolve(blob):reject(Error('Unable to save this view')),'image/png'));
 }
 let phase=0,motionFrame=0,lastFrame=0;
 const hand=document.createElement('div');hand.className='cameraGesture';
 // v26: no Move/Rotate switch. Turning, zooming and moving all work at once.
 hand.innerHTML='<button class="fitBtn" type="button" aria-label="Reset view" title="Reset view"><svg viewBox="0 0 24 24"><path d="M4 5v6h6M4.1 11a8 8 0 1 1 1.1 5"/></svg></button>';
 const grip=hand.firstElementChild;
 grip.hidden=true;
 function resetView(){control('reset');canvas.focus({preventScroll:true})}
 grip.onclick=resetView;
 // After a pinch some mobile browsers deliver touchend but suppress click.
 let resetTouch=null;
 grip.ontouchstart=e=>{resetTouch=e.touches.length===1?e.touches[0]:null};
 grip.ontouchcancel=()=>{resetTouch=null};
 grip.ontouchend=e=>{
  const start=resetTouch,end=e.changedTouches[0];resetTouch=null;
  if(!start||!end||e.touches.length||start.identifier!==end.identifier||
     Math.hypot(end.clientX-start.clientX,end.clientY-start.clientY)>10)return;
  if(e.cancelable)e.preventDefault();
  resetView();
 };
 host.append(hand);
 let animate=null;
 if(id==='home'){
  animate=document.createElement('button');animate.type='button';animate.className='srIdle';
  function orbitCar(t){
   if(dead||!host.isConnected)return;
   if(lastFrame&&!document.hidden&&!lost&&!down&&!fingers.size){phase+=Math.min(60,t-lastFrame)/4550;dirty=true;present(t)}
   lastFrame=t;motionFrame=requestAnimationFrame(orbitCar)
  }
  function run(on){
   cancelAnimationFrame(motionFrame);motionFrame=0;lastFrame=0;
   animate.setAttribute('aria-label',on?'Pause car motion':'Animate car');
   animate.innerHTML=on?'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>':'<svg viewBox="0 0 24 24"><path d="M7 5v14l11-7z"/></svg>';
   if(on)motionFrame=requestAnimationFrame(orbitCar)
  }
  animate.onclick=()=>run(!motionFrame);
  hand.prepend(animate);run(!reduceMotion)
 }
 resize();
 // Build the dashboard's largest inspection legends before a pinch can begin.
 // Use the same device caps as snapshots and upload only maps actually drawn.
 if(host.closest('.play')){
  model.detail?.prepare?.(renderer.capabilities.maxTextureSize);
  removal?.detail?.prepare?.(renderer.capabilities.maxTextureSize);
 }
 const benchIntro=id==='kit',detailIntro=context&&detailIds.has(id);
 // Prepare the actually used material variants while the poster is up.
 // These are absolute poses of the existing animation, never extra play time.
 const warmPoses=({
  reconnect:[.04,.744,.89], layout:[.055,.164,.33], refit:[.248,.425,.62],
  restore:radioTail?[.92,.933]:[.035,.153,.22,.288,.366,.503,.89,.933], trial:[.15,.27,.49,.7,.92],
  kit:[.072,.175,.263,.475,.89], antenna:[.11,.275,.46,.899],
  mount:[.09,.278,.55,.83], main:[.081,.324,.45,.72], computer:[.104,.45],
  usb:[.1,.265,.351,.523,.65,.71,.85,.931], screws:[.16,.485,.74,.906],
  function:[.155,.298,.352,.433,.489,.531,.576,.748,.752,.864,.916], cover:[.145,.398,.718], plugs:[.112,.379,.79],
  'tool-socket':[.24,.74], tools:[.09,.225,.393,.444,.66], 'tool-torque':[.24,.71],
  label:[.06,.55,.739],off:[.139,.37,.511],minus:[.052,.099,.42,.793],
  baseline:[.085,.58,.655],size:[.096,.38,.76],look:[.075,.261,.457],
  mats:[.085,.229,.51],fix:[.23,.58,.739],space:[.128,.54,.741,.94],corners:[.06,.52,.85],front:[.065,.272,.491],reverse:[.076,.748],seams:[.055,.666],activation:[.039,.24,.334,.447,.55]
 })[id];
 if((warmPoses||benchIntro||detailIntro)&&wpx&&hpx&&renderer.getViewport&&renderer.setViewport){
  // Warm the transparent and solid bench, or the detail following the
  // exterior approach, in the same color pipeline as the visible canvas.
  const prior=renderer.getViewport(new T.Vector4());
  const clipBefore=renderer.getScissor(new T.Vector4()),testBefore=renderer.getScissorTest();
  try{
   renderer.setViewport(0,0,4,4);renderer.setScissor(0,0,4,4);renderer.setScissorTest(true);
   if(detailIntro)spoken=3.71;
   const points=warmPoses||(benchIntro?[.072,.175]:[.11])
   for(const pose of points){
    p=pose;
    const i=Math.min(4,Math.floor(5*pose));
    spoken=Array.isArray(cuts)&&cuts.length===6?mix(cuts[i],cuts[i+1],5*pose-i):0;
    if(detailIntro)spoken=Math.max(3.71,spoken);
    dirty=true;draw()
   }
  }finally{
   renderer.setViewport(prior);renderer.setScissor(clipBefore);renderer.setScissorTest(testBefore);
   p=radioTail?.92:0;spoken=0;dirty=true;shadowReady=false;
   resetPacing();
  }
 }
 draw();
 return {control,snapshot,focusCue,view:()=>({zoom,az,el,tx,ty,px:pan3.x,py:pan3.y,pz:pan3.z,lesson:viewId,revision:35}),restoreView(v){
  if(!v||(v.lesson&&v.lesson!==viewId)||((locationOnly||id==='cover')&&v.revision!==35)||![v.zoom,v.az,v.el,v.tx,v.ty].every(Number.isFinite))return;
  stopEase();zoom=goal=clamp(v.zoom,.52,10);az=v.az;el=v.el;tx=v.tx;ty=v.ty;
  pan3.set(+v.px||0,+v.py||0,+v.pz||0);
  highRes();redraw()
 },clearPick:()=>{tap=null;return picker.clear();},locationOnly,hasStudy:!locationOnly&&typeof moving.study==="function",
  render(t,study=false,seconds=spoken,scrub=false){
   if(!study&&seconds!==spoken){spoken=seconds;if(rail||context||moving.narrated||id==='minus')dirty=true}
   if(study&&(locationOnly||!moving.study))return;
   if(study!==inspecting){picker.clear();tap=null;inspecting=study;dirty=true}
   // A short last frame can fall inside the redraw tolerance. Always land on
   // the exact assembled or separated pose, including reverse playback.
   else if(!dirty&&p===t)return; // Even tiny narrated movements need a new frame at high refresh rates.
   p=t;dirty=true;if(scrub)redraw();else present()
  },resize,
 dispose(){dead=true;for(const o of host.querySelectorAll('.jobNotes'))o.remove();cancelAnimationFrame(motionFrame);resetPacing();meter?.stop();density?.removeEventListener?.('change',displayChanged);window.removeEventListener('resize',resize);observer.disconnect();canvas.removeEventListener('webglcontextrestored',restoreContext);cancelAnimationFrame(tick);stopEase();cancelDetailUpgrade();fingers.clear();picker.dispose();delete canvas.dataset.picked;partLabel.remove();partStatus.remove();hand.remove();canvas.oncontextmenu=canvas.ondblclick=canvas.onwheel=canvas.onpointerdown=canvas.onpointermove=canvas.onpointerup=canvas.onkeydown=canvas.onlostpointercapture=canvas.onpointercancel=null;marker.remove();canvas.remove();destroy(scene);renderer.renderLists.dispose();}};
}


// The light cards stay out of the scene. Their high dynamic range reflections
// pick out turned edges and clear coat as the actual meshes move past them.
function captureStudio(){
 const studio=new T.Scene(),gen=new T.PMREMGenerator(renderer);
 studio.background=new T.Color(.04,.043,.048);
 const rig=[
  // position, size and linear RGB radiance. v25: daylight-neutral panels (the
  // former teal and purple panels tinted the black paint and the dash trim).
  [[-3.3,6,3.8],[6.8,3.2],[5.2,5.5,5.85],-.15],
  [[4.1,6.8,-.75],[6.7,1.05],[5.4,5.6,5.9],.14],
  [[0,3.35,-7.5],[13.0,.49],[10.0,10.6,11.4],0],
  [[6.4,1.9,2.4],[.85,6.2],[6.1,6.3,6.6],-.19],
  [[6.1,1,-3.5],[1.25,5.7],[5.4,5.5,5.6],.18],
  [[-6.7,1.7,-3.4],[1.3,6.6],[4.2,4.2,4.3],.12],
  [[-5.5,.68,4.4],[.56,4.6],[3.2,2.86,2.36],0],
  [[0,.8,8.6],[6.8,2.9],[.95,1.04,1.08],0],
  [[2.4,-4,-.8],[13.4,8],[.12,.147,.19],0],
  [[-.5,8.5,.8],[9.2,7.2],[.64,.73,.92],-.06]
 ];
 // Feathered studio diffusers give glass and clearcoat a soft reflection edge.
 // The shared map is used only while building the environment, not in the live scene.
 const edgeSize=64,falloff=new Uint8Array(edgeSize*edgeSize*4);
 for(let y=0;y<edgeSize;y++)for(let x=0;x<edgeSize;x++){
  const distance=Math.min(x,y,edgeSize-1-x,edgeSize-1-y);
  const light=Math.round(255*smooth(0,4,distance));
  const offset=(y*edgeSize+x)*4;
  falloff.set([light,light,light,255],offset);
 }
 const diffuser=new T.DataTexture(falloff,edgeSize,edgeSize);
 diffuser.magFilter=T.LinearFilter;diffuser.minFilter=T.LinearFilter;diffuser.needsUpdate=true;
 for(const [where,extent,rgb,roll] of rig){
  const panel=new T.Mesh(new T.PlaneGeometry(...extent),new T.MeshBasicMaterial({color:new T.Color(...rgb),map:diffuser,toneMapped:false,side:T.DoubleSide}));
  panel.position.set(...where);panel.lookAt(0,0,0);panel.rotateZ(roll);studio.add(panel);
 }
 // v26: finer reflections for the shine on gloss trim, chrome and paint.
 const size=largeLightingBudget()?512:256;
 try{return gen.fromScene(studio,.006,.2,40,{size})}
 finally{destroy(studio);gen.dispose()}
}
function largeLightingBudget(){
 return Math.min(innerWidth,innerHeight)>=700&&renderer.capabilities.maxTextureSize>=8192;
}
function studioLights(scene,car){
 scene.environment=environment.texture;
 scene.environmentIntensity=car?.91:.86;
 const sun=(color,power,xyz)=>{const lamp=new T.DirectionalLight(color,power);lamp.position.set(...xyz);scene.add(lamp);return lamp};
 const main=sun(0xfffaf3,1.92,[-4.4,8.1,5.9]);
 sun(0xe8efff,.65,[5.4,4,-6.2]);sun(0xf4f7ff,.17,[4,.85,4.8]);
 sun(0xffefe1,.13,[-5.2,1,-5.4]);
 scene.add(new T.HemisphereLight(0xe7f3ff,0x929ba9,.13));
 main.castShadow=true;
 const radius=car?4.12:4.8;
 Object.assign(main.shadow.camera,{left:-radius,right:radius,top:radius,bottom:-radius,near:1,far:23});
 main.shadow.camera.updateProjectionMatrix();
 // v26: sharper, fuller shadows (2048 on phones, 4096 where the GPU allows).
 const resolution=largeLightingBudget()?4096:2048;
 main.shadow.mapSize.set(resolution,resolution);
 const texel=2*radius/resolution;
 main.shadow.normalBias=Math.max(.0015,texel*.8);main.shadow.bias=-.00008;
 main.shadow.radius=Math.min(6,.012/texel);main.shadow.intensity=.82;
}
function dress(model,car){
 const paints=new Map(),seen=new Set();
 const maxAnisotropy=renderer.capabilities.getMaxAnisotropy();
 model.updateMatrixWorld(true);
 model.traverse(o=>{
  if(!o.isMesh)return;
  if(o.material?.isMeshStandardMaterial&&!o.material.transparent&&o.material.opacity===1){
   if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();
   // v26: small parts (clips, screws, plugs) cast real shadows too.
   const scale=o.matrixWorld.getMaxScaleOnAxis();
   o.castShadow=o.geometry.boundingSphere.radius*scale>=.012;
   o.receiveShadow=true;
  }
  if(car&&['Graphite metallic','Piano black','Smoked glazing','Tail lenses'].includes(o.material.name)){
   let m=o.material;
   if(!paints.has(m)){
    const paint=m.name==='Graphite metallic',glass=m.name==='Smoked glazing';
    const p=new T.MeshPhysicalMaterial();
    T.MeshStandardMaterial.prototype.copy.call(p,m);
    p.defines={STANDARD:'',PHYSICAL:''};
    // Gloss plastic, glazing and lens surfaces are dielectrics; the paint retains its metallic base.
    Object.assign(p,{roughness:paint?.315:glass?.105:.23,metalness:paint?.62:0,clearcoat:paint?.78:.56,clearcoatRoughness:glass?.065:.115});
    // v25: paint, glass and gloss trim stay smooth (the satin grain read as frost on them).
    p.userData.nativeFinish=true;
    paints.set(m,p);
   }
   o.material=paints.get(m);
  }
  for(const mat of [o.material].flat()){
   if(seen.has(mat))continue;
   seen.add(mat);
   if(mat.map){
    mat.map.anisotropy=Math.min(maxAnisotropy,16);
    if(mat.map.isCanvasTexture){mat.map.generateMipmaps=true;mat.map.minFilter=T.LinearMipmapLinearFilter}
   }
   if(!mat.isMeshStandardMaterial)continue;
   // Keep existing detail maps readable at raking angles without increasing texture sizes.
   for(const map of [mat.bumpMap,mat.normalMap,mat.roughnessMap,mat.metalnessMap,mat.clearcoatNormalMap]){
    if(map?.generateMipmaps)map.anisotropy=Math.min(maxAnisotropy,8);
   }
   if(mat.transparent||mat.userData.recess)continue;
   if(mat.userData.nativeFinish||mat.map?.isDataTexture||mat.bumpMap||mat.normalMap){inkFinish(mat);continue}
   if(mat.map)continue;
   if(mat.onBeforeCompile!==T.Material.prototype.onBeforeCompile)continue;
   // v25: glossy parts (piano black, chrome, lenses) stay smooth.
   if(mat.roughness<.3){inkFinish(mat);continue}
   // A subtle object-space satin grain. Fade it below the pixel footprint
   // to avoid noisy highlights when the camera pulls away.
   mat.onBeforeCompile=surfaceFinish;
   mat.customProgramCacheKey=()=> "satin2";
   inkFinish(mat);
  }
 });
 paints.forEach((fresh,old)=>old.dispose());
}
function surfaceFinish(shader){
 shader.vertexShader='varying vec3 vLocalSurface;\n'+shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vLocalSurface=position;');
 shader.fragmentShader='varying vec3 vLocalSurface;\n'+shader.fragmentShader.replace('#include <roughnessmap_fragment>',
 `#include <roughnessmap_fragment>
 vec3 fragSize=fwidth(vLocalSurface);
 float texelSpan=max(max(fragSize.x,fragSize.y),fragSize.z);
 float weave=156.0;
 vec3 cell=fract(floor(vLocalSurface*weave)*vec3(.1303,.1077,.11369));
 cell+=dot(cell,cell.yxz+19.18);
 float grit=fract((cell.x+cell.y)*cell.z)-.5;
 // v25: the grain shows only while a cell is 1 to 12 pixels wide. Closer than
 // that the 6 mm cells read as a dot grid, so the surface goes smooth instead.
 float cellsPerPixel=texelSpan*weave;
 float atten=smoothstep(.05,.16,cellsPerPixel)*(1.-smoothstep(.6,2.7,cellsPerPixel));
 roughnessFactor=clamp(roughnessFactor+grit*atten*.03,.06,1.);
 diffuseColor.rgb*=1.+grit*atten*.012;`);
}

// v26 realistic finish. Owner, 2026-12-17: "make every single thing realistic
// ... like it does in real life ... shadow shine". The cel bands and ink
// outlines are gone. Light, shadow and reflections are physically based.
function inkFinish(m){}

// Reveal the relevant subassembly in front of a turntable view. The car
// provides orientation, never a hidden mounting location or a cable route.
function establish(scene,model,car,id){
 const park=id==='park',platform=new T.Group();
 scene.add(platform);platform.add(car);
 car.position.y=-.82;
 tireGrounding(car);
 dress(car,true);
 const pads=new T.Group();car.add(pads);
 if(park){
  const face=new T.Shape();
  face.moveTo(0,0);face.lineTo(.23,0);face.lineTo(.21,.12);face.lineTo(.17,.12);face.closePath();
  const shape=new T.ExtrudeGeometry(face,{depth:.174,bevelSegments:2,bevelThickness:.006,bevelSize:.006});
  const pad=new T.MeshStandardMaterial({color:0xffac3b,roughness:.72});
  for(const side of [-1,1])for(const end of [-1,1]){
    const chock=new T.Mesh(shape,pad);
    chock.rotation.y=-end*Math.PI/2;
    chock.position.set(.7975*side+end*.087,.009,-1.385+end*.129);
    chock.userData.end=end;
    chock.userData.pickLabel=(end>0?'Front':'Rear')+' wheel chock · '+(side>0?'driver side':'passenger side');
    pads.add(chock)
  }
 }
 return (seconds,study)=>{
   // Dolly toward the real trunk position, then cut to the hinge view.
   // Both assets keep their own scale. Neither floats apart or shrinks.
   if(id==='rear'){
    const close=study||seconds>=3.7;
    platform.visible=!close;model.root.visible=close;
    platform.rotation.y=mix(2.23,Math.PI,smooth(.18,3.62,seconds));
    platform.rotation.x=0;
    return close?1:0;
   }
   // Cut on the parked-car cue or after the exterior approach. These
   // subjects have different scales and must never pass through each other.
   const k=study||seconds>=(park?25.5558:3.7)?1:0;
   platform.visible=k<.999;
   model.root.visible=k>.001;
   pads.visible=park&&seconds>8.9;
   const settle=smooth(8.9,10.45,seconds);
   for(const pad of pads.children){pad.position.z=-1.385+pad.userData.end*(.129+.23*(1-settle));pad.scale.setScalar(Math.min(1,.003+settle*4))}
   const sweep=smooth(0,3.7,seconds);
   platform.rotation.y=park?-.88-.72*smooth(0,10,seconds)+.98*smooth(10,22.6,seconds):id==='front'?.7-.59*sweep:(['door','boot','mirror'].includes(id)?-1:1)*(1.02+.45*sweep);
   platform.rotation.x=park?.031:.14;


   return k;
 }
}
// These remain operable 3D location studies, including in print. They never
// enter the unverified disassembly, wiring, fastening or calibration motion.
const locationSubjects=new Set(); // every lesson plays its own scene now
const groundViews={
 space:[[42,25,0,.60,0,3.9,6.8],[89,73,0,.15,0,5.35,8.5]],
 mats:[[103,54,.70,.34,0,5.2,7.2],[90,79,.78,.22,0,4.65,6.95]],
 dimensions:[[90,77,0,.43,0,4,6.55],[90,12,0,.67,0,3.5,6.55]],
 corners:[[96,54,.90,.34,0,5.18,7.1],[90,76,1.03,.22,0,4.92,6.85]],
 seams:[[90,82,.39,.18,0,4.52,6.55],[149,57,.42,.32,-.34,5.38,6.35]],
 permanent:[[37,20,.28,.65,.18,3.68,6.35],[135,37,.72,.42,-.12,4.2,6.35]]
};
function referencePose(key,p){
 const u=smooth(.05,.85,p);
 if(groundViews[key])return lerpPose(...groundViews[key],u);
 if(key==='close'){
  // Bare outline only. Keep the entire display, vent faces and switch visible.
  return lerpPose([-20,10,0,.85,.45,7.55,10.55],[17,8,0,1,.48,7.1,10.5],smooth(0,.39,p)*(1-smooth(.81,1,p)));
 }
 if(key==='avm'){
  // Hold on the identified white socket, then pull back to all four landmarks.
  const inspect=smooth(.13,.34,p)*(1-smooth(.67,.88,p));
  return lerpPose([-30+42*u,22-11*u,0,0,-.42,4.85,8.7],[-11,10,-1.89,.28,1.22,2.62,4.42],inspect);
 }
 if(key==='label')return p>=.6&&p<.8?[5,6,0,.52,0,5.5,8.1]:[4+7*u,7,0,.13,0,5.24,8.10];
 if(key==='door')return [10*u,9+2*Math.sin(p*Math.PI),0,.04,0,5.08,8.14];
 if(key==='rear')return [12*u,8+2*Math.sin(p*Math.PI),0,-.10*(1-u),0,5.16,8.3];
 if(key==='boot')return [13*u,9+2*Math.sin(p*Math.PI),0,0,0,4.95-.34*u,7.82-.52*u];
 if(detailIds.has(key))return [u*(key==='door'?10:19),9+2*Math.sin(p*Math.PI),0,0,0,4.65,7.55];
 return [4+21*u,11+4*Math.sin(Math.PI*p),0,0,0,4.75,7.65];
}
function referenceAnimation(key,model,p,spoken){
 const u=smooth(.03,.84,p);
 switch(key){
  case 'close':return model.update('close',p,-1);
  case 'door':return model.update(key,.266*smooth(.4,.72,p));
  // Keep the sleeve seated and the hinge context visible. The cutaway starts at .185.
  case 'boot':return model.update(key,.18*u);
  case 'front':return model.update(key,.27*u*(1-smooth(.74,.95,p)));
  // Closed for the factory camera, open for the liner, sweep down in profile
  // during the hinge cue. Never reach the detached accessory.
  case 'rear':return model.update(key,.20*smooth(.34,.50,p)-.14*smooth(.58,.79,p));
  // Show the exterior base, then the inside corner. Stay below the .35 split.
  case 'mirror':return model.update(key,.18*smooth(.08,.32,p)+.125*smooth(.56,.81,p));
  case 'main':case 'antenna':case 'label':return model.update(key,p,spoken);
  case 'avm':return model.update(key,p,0);
 }
 // Parked-car studies use the independent reference overlays above.
}

// Parked location studies. +Z is forward, +X is the driver's side.
// All motion is visual emphasis. No target positions or camera fields.
function createGroundStudy(T, root, id) {
  if (!['space','mats','dimensions','corners','seams','permanent'].includes(id)) return null;
  const pi=Math.PI, mint=0x68f6e0, ice=0xe4f3fb;
  const group=(parent,x=0,y=0,z=0)=>{
    const o=new T.Group();
    o.position.set(x,y,z); parent.add(o);
    return o;
  };
  const study=group(root);
  study.name='Stationary reference · '+id;
  const fade=(a,b,p)=>{
    const t=Math.max(0,Math.min(1,(p-a)/(b-a)));
    return t*t*(3-2*t);
  };
  // Local panel coordinates are left to right and bottom to top.
  const face=(parent,x,y,z,tilt=pi/2,yaw=pi/2)=>{
    const o=group(parent,x,y,z);
    o.rotation.set(-tilt,yaw,0,'YXZ');
    return o;
  };
  const unit=new T.PlaneGeometry(1,1);
  function patch(parent,x,y,w,h,color,order=0,map=null) {
    const mat=new T.MeshBasicMaterial({color,map,transparent:true,depthWrite:false,
      toneMapped:false,side:map?T.FrontSide:T.DoubleSide});
    const o=new T.Mesh(unit,mat);
    o.position.set(x,y,order*.001); o.scale.set(w,h,1);
    o.renderOrder=3+order; parent.add(o); return o;
  }
  function texture(w,h,draw){
    const c=document.createElement('canvas');c.width=w;c.height=h;
    draw(c.getContext('2d'),w,h);
    const tex=new T.CanvasTexture(c); tex.colorSpace=T.SRGBColorSpace;
    return tex;
  }
  function wash(vertical,stops){
    return texture(vertical?4:256,vertical?256:4,(c,w,h)=>{
      const g=c.createLinearGradient(0,0,vertical?0:w,vertical?h:0);
      for(const [pos,a] of stops)g.addColorStop(pos,'rgba(255,255,255,'+a+')');
      c.fillStyle=g;c.fillRect(0,0,w,h);
    });
  }
  function solid(parent,geometry,material,x,y,z){
    const object=new T.Mesh(geometry,material);
    object.position.set(x,y,z);object.castShadow=object.receiveShadow=true;parent.add(object);
    return object;
  }
  const darkFinish=new T.MeshStandardMaterial({color:0x1c2630,roughness:.58,metalness:.16});
  function framedPanel(parent,width,height){
    solid(parent,new T.BoxGeometry(width+.045,height+.045,.038),darkFinish,0,0,-.025);
    const bevel=new T.MeshStandardMaterial({color:0x536174,roughness:.46,metalness:.28});
    const rail=new T.BoxGeometry(width+.055,.014,.019);
    for(const sign of [-1,1])solid(parent,rail,bevel,0,sign*(height/2+.016),-.005);
  }
  if(id==='permanent'){
    // A separate kit tray. The reference photographs establish two squared
    // and two cylindrical housings, but do not establish positions or fit.
    const stand=group(study,1.98,0,.05);
    const tray=face(stand,0,.43,0,pi*.25);
    framedPanel(tray,2.12,.98);
    const mat=patch(tray,0,0,2.12,.98,0x303c48);
    mat.material.transparent=false;
    for(const end of [-1,1]){
      solid(stand,new T.BoxGeometry(.37,.35,.06),darkFinish,0,.19,end*.74);
      solid(stand,new T.BoxGeometry(.62,.042,.16),darkFinish,0,.024,end*.74);
    }
    const shell=new T.MeshStandardMaterial({color:0x171c20,roughness:.34,metalness:.2});
    const rings=new T.MeshStandardMaterial({color:0x293541,roughness:.24,metalness:.42});
    const lens=new T.MeshPhysicalMaterial({color:0x142738,roughness:.09,metalness:.22,clearcoat:1});
    const square=new T.BoxGeometry(.32,.32,.107),barrel=new T.CylinderGeometry(.142,.152,.15,32);
    const collar=new T.CylinderGeometry(.119,.123,.039,32);
    barrel.rotateX(pi/2);collar.rotateX(pi/2);
    const rim=new T.TorusGeometry(.106,.015,8,36),dome=new T.SphereGeometry(.094,32,12);
    for(const [j,x] of [-.77,-.26,.26,.77].entries()){
      const squared=j<2;
      const camera=group(tray,x,.119,squared?.054:.075);
      camera.userData.pickLabel=(squared?'Square-housing':'Cylindrical')+' kit camera '+(j%2+1)+' · loose example';
      solid(camera,squared?square:barrel,shell,0,0,0);
      if(squared)solid(camera,collar,shell,0,0,.068);
      solid(camera,rim,rings,0,0,.081);
      const glass=solid(camera,dome,lens,0,0,.081);
      glass.scale.z=.38;
    }
    const title=texture(960,136,(c,w,h)=>{
      c.fillStyle='#151f2a';c.fillRect(0,0,w,h);
      c.fillStyle='#f4f8f8';c.font='600 68px Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';
      c.fillText('Loose kit cameras · confirm on your car',w/2,h/2,w-52);
    });
    patch(tray,0,-.337,1.92,.272,0xffffff,1,title);
    return ()=>{};
  }
  if(id==='space'){
    // Open, outward strokes, never a closed boundary or measured offset.
    const ink=texture(512,256,(c,w,h)=>{
      const g=c.createRadialGradient(w/2,118,0,w/2,118,132);
      g.addColorStop(0,'rgba(255,255,255,.29)');
      g.addColorStop(1,'rgba(255,255,255,0)');
      c.fillStyle=g;c.fillRect(0,0,w,h);
      c.lineCap='round';c.lineJoin='round';c.strokeStyle='white';
      for(const [y,a] of [[62,1],[137,.54]]){
        c.globalAlpha=a;c.lineWidth=19;c.beginPath();
        c.moveTo(148,y+56);c.lineTo(256,y);c.lineTo(364,y+56);c.stroke();
      }
    });
    const waves=[0,pi/2,pi,-pi/2].map((yaw,i)=>{
      const plane=face(study,0,.012,0,pi/2,yaw);
      plane.userData.pickLabel=['Front','Driver-side','Rear','Passenger-side'][i]+' clearance reference';
      // Local up on the horizontal plane points away from the centre.
      const arrow=patch(plane,0,0,1.32,.66,0x14786e,0,ink);
      return [arrow,i%2?1.27:2.66];
    });
    return p=>{
      const t=fade(.01,.99,p),wave=(1-Math.cos(6*pi*t))*.5;
      for(const [arrow,start] of waves){
        arrow.position.y=start+.37*wave;
        arrow.material.opacity=.66+.34*wave;
      }
    };
  }
  if(id==='dimensions'){
    // Nissan 2025 manual pp. 518–519. Body envelope excludes mirrors
    // and plate bracket. Axle stations match makeSedan, in metres.
    function span(o,n,caption,extension,width){
      o.userData.pickLabel=caption;
      const pieces=[];
      const add=(x,y,w,h,c,order=0,map=null)=>{
        const part=patch(o,x,y,w,h,c,order,map);
        pieces.push(part); return part;
      };
      add(0,0,n-.09,.025,mint);
      for(const sign of [-1,1]){
        add(sign*n/2,(extension-.06)/2,.022,extension+.18,0x457781);
        for(const flip of [-1,1]){
          const edge=add(sign*(n/2-.085),flip*.047,.17,.036,mint,1);
          edge.rotation.z=-flip*sign*.5;
        }
      }
      const label=texture(768,180,(c,w,h)=>{
        c.fillStyle='#0c1b24';c.fillRect(0,0,w,h);
        c.fillStyle='#eafdfd';c.textAlign='center';c.textBaseline='middle';
        c.font='600 115px Arial,sans-serif';c.fillText(caption,w/2,h*.52,w-64);
      });
      add(0,0,width,.34,0xffffff,2,label);
      return opacity=>{
        o.visible=opacity>.002;
        for(const part of pieces)part.material.opacity=opacity;
      };
    }
    const length=span(face(study,1.38,.016,0),4.900,'Body length · 4,900 mm',.51,1.97);
    const width=span(face(study,0,.016,2.8,pi/2,0),1.852,'Body width · 1,852 mm',.38,1.52);
    const axles=face(study,1.075,.3353,(1.44-1.385)/2,0);
    const wheelbase=span(axles,2.825,'Wheelbase · 2,825 mm',.115,1.78);
    return p=>{
      // The wheelbase instruction begins at .20. Switch callouts together
      // so they never stack and a tap can focus the new span immediately.
      const body=p<.20;
      width(body?1:0);
      length(body?1:0);
      axles.rotation.x=-(77-65*fade(.05,.85,p))*pi/180;
      wheelbase(body?0:1);
    };
  }
  if(id==='seams'){
    // A single, unbroken example floor marking. A moving glint traces it.
    // Do not synthesize a stitched camera feed or a calibration result.
    const floor=face(study,1.34,.012,0);
    floor.userData.pickLabel='Continuous example line · seam check';
    const bed=patch(floor,0,0,5.24,.138,0x132f3c);
    const line=patch(floor,0,0,5.22,.071,0xfff7d4,1);
    const sheen=wash(false,[[0,0],[.28,.32],[.5,1],[.72,.32],[1,0]]);
    const glint=patch(floor,0,0,1.25,.104,mint,2,sheen);
    const light=patch(floor,0,0,1.25,.22,mint,3,sheen);
    return p=>{
      const phase=.5-.5*Math.cos(2*pi*fade(.02,.95,p));
      glint.position.x=light.position.x=-1.99+3.98*phase;
      light.material.opacity=.12;bed.material.opacity=1;
      line.material.opacity=1;
    };
  }
  // Separate sloped study panel, never a cloth on the floor. Draw the
  // small and large end-square examples as two distinct prints.
  // The alternate is a visual comparison only. No user-selectable points.
  const prints=id==='mats';
  const board=face(study,1.91,.41,0,pi*.36);
  board.userData.pickLabel=prints?'Calibration target print comparison':'Example target corner visibility comparison';
  framedPanel(board,4.24,1.33);
  const artwork=texture(2048,640,(c,w,h)=>{
    const round=(x,y,a,b,r,color)=>{
      c.fillStyle=color;c.beginPath();c.roundRect(x,y,a,b,r);c.fill();
    };
    const gradient=c.createLinearGradient(0,0,0,h);
    gradient.addColorStop(0,'#203444');gradient.addColorStop(1,'#0b1522');
    round(1,1,w-2,h-2,52,'#71949e');
    round(6,6,w-12,h-12,48,gradient);
    c.fillStyle='#e7ffff';c.textAlign='center';c.textBaseline='middle';
    c.font='600 99px Arial,sans-serif';
    c.fillText(prints?'Compare end squares':'Check target visibility',1024,94);
    const grid=(x,y,d)=>{
      c.fillStyle='#0a1018';
      for(let row=0;row<5;row++)for(let col=row%2;col<7;col+=2)
        c.fillRect(x+col*d,y+row*d,d,d);
    };
    for(const cx of [530,1518]){
      if(prints){
        const x=cx-440,y=252;
        c.fillStyle='#f6fafc';c.fillRect(x,y,880,240);
        c.fillStyle='#0a1018';
        const side=cx===530?120:200;for(const center of [120,760])c.fillRect(x+center-side/2,y+(240-side)/2,side,side);
        grid(x+300,y+20,40);
      }else{
        c.fillStyle='#f6fafc';c.fillRect(cx-306,171,612,452);
        grid(cx-280,197,80);
      }
    }
  });
  patch(board,0,0,4.24,1.325,0xffffff,0,artwork);
  if(prints){
    const lines=[-1,1].map(s=>patch(board,s*1.023,-.506,1.75,.035,mint,1));
    return p=>{
      const a=fade(.24,.57,p),b=fade(.75,.95,p);
      lines[0].material.opacity=1-.84*a*(1-b);
      lines[1].material.opacity=.16+.84*a;
      board.rotation.x=-pi*(.31+.105*fade(.02,.88,p));
    };
  }
  // Unobstructed grid beside the same grid obscured by a broad soft shadow.
  const shade=texture(612,452,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,w,h);
    for(const [x,a] of [[0,0],[.18,.12],[.31,.94],[.64,.94],[.83,.16],[1,0]])
      g.addColorStop(x,'rgba(7,14,23,'+a+')');
    c.fillStyle=g;c.fillRect(0,0,w,h);
  });
  const shadePanel=patch(board,1.023,-.1594,1.267,.936,0xffffff,1,shade);
  return p=>{
    board.rotation.x=-pi*(.31+.09*fade(.02,.88,p));
    shadePanel.material.opacity=.32+.68*fade(.22,.54,p)-.56*fade(.78,.96,p);
  };
}
