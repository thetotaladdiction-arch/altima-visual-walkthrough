import * as T from './vendor/three.module.js';
import {RoomEnvironment} from './vendor/RoomEnvironment.js';

const detailIds=new Set("door boot mirror rear length front".split(" ")), testIds=new Set("activation lens reverse mounted permanent".split(" "));
const carIds=new Set('home plan records activation lens reverse length front rear door boot mirror fix permanent mounted space mats dimensions corners seams'.split(' '));
const dashIds=new Set('look baseline size kit cover screws mount trial close checkdrive restore'.split(' '));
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
 cover:[146,39,0,.89,-.4,4.6,7.6],screws:[174,39,0,1,-.55,4.95,7.6],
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
     for(let edge of [-1,1])pad.add(bar(1.6*edge,.017,0,1,.01,1,0x182b3c));
     for(let i=0;i<7;i++)for(let j=0;j<5;j++)if((i+j)%2===0)pad.add(bar((i-3)*.2,.017,(j-2)*.2,.2,.01,.2,0x182b3c));
     mats.push(pad);
   }
 }
 const marks=[];
 if(id==='corners'){
   for(const x of [-1.10,1.10])for(const z of [3.10,4.10]){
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
 screws:[[155,33,0,1.55,-1.45,4,5.6],[184,33,0,1.55,-1.45,4,5.6]],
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
 function:{show:s=>s<12.6009||s>=48.9374,
  view:()=>[-18,10,-3.3,.95,.3,3.4,7.6],
  update:(m,p,s)=>m.update('function',p,s),
  mark:(m,s)=>m.focus('function',s),
  push:s=>s<12.6009?smooth(1.2,2,s)*(1-smooth(12,12.6,s)):smooth(50.1,50.9,s)}
};
const framing={rear:1.085,layout:1.052,front:1.052,look:1.09,baseline:1.145,size:1.06,fix:1.8,space:1.325,mats:1.20,seams:1.18,checkdrive:1.21,restore:1.11};
function pose(id,p){
 const values=shot(id,p);
 let pad=framing[id]||1;
 // v25: restore widens about 12% while the example screen slides out of the dash.
 if(id==='restore')pad*=1+.12*smooth(.1,.17,p)*(1-smooth(.33,.4,p));
 return values.map((n,i)=>i<5?n:n*pad)
}
function shot(id,p){
 if(detailIds.has(id)||testIds.has(id))return [smooth(0,1,p)*25,9+3*Math.sin(p*Math.PI),0,0,0,4.6,7.55];
 if(id==='cover'){
  // The untrimmed center section stays in view as the lid clears the screen.
  const open=lerpPose([126,35,0,1.25,-.84,4.8,6.55],[157,48,0,1.43,-1.06,3.92,5.84],smooth(.025,.59,p));
  const clear=lerpPose(open,[169,34,1.26,1.64,-1.18,5.4,8.5],smooth(.618,.82,p));
  return lerpPose(clear,[64,24,1.1,.52,-.72,6.5,8.8],smooth(.855,.993,p));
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
  cover:[145,38,0,1.4,-1.05,4.4,5.95],
  mount:[123,23,0,.55,-.32,5.9,7.2],
  corners:[84,68,0,.12,2.3,5.1,7.25],
  mats:[90,80,0,0,0,5.95,10.8],
  space:[80,61,0,.1,0,6.8,11.55],
  fix:[75,59,0,.18,0,7.0,10.95],
  dimensions:[90,39,0,.32,0,4.75,6.8]
};
const inspectionScale={};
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
 renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:"default",preserveDrawingBuffer:false});
 edgeSamples=sampleCount();
 renderer.domElement.addEventListener('webglcontextlost',()=>{lost=true;});
 renderer.domElement.addEventListener('webglcontextrestored',()=>{lost=false;try{edgeSamples=sampleCount();const prev=environment;environment=captureStudio();prev.dispose()}catch{}});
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
}
function softShadow(scene,car){
 if(car){
  tireGrounding(scene);
  const plane=new T.Mesh(new T.PlaneGeometry(18,18),new T.ShadowMaterial({color:0x020711,opacity:.206,transparent:true,depthWrite:false}));
  plane.position.y=-.004;plane.rotation.x=-Math.PI/2;plane.receiveShadow=true;plane.renderOrder=-2;scene.add(plane);
  return;
 }
 const canvas=document.createElement("canvas");canvas.width=canvas.height=256;
 const c=canvas.getContext("2d"),g=c.createRadialGradient(128,128,0,128,128,128);
 g.addColorStop(0,"rgba(10,27,38,.57)");g.addColorStop(.54,"rgba(21,40,48,.32)");g.addColorStop(.83,"rgba(18,45,55,.07)");g.addColorStop(1,"rgba(20,44,56,0)");
 c.fillStyle=g;c.fillRect(0,0,256,256);
 const m=new T.Mesh(new T.PlaneGeometry(8,4),new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),depthWrite:false,transparent:true}));
 m.rotation.x=-Math.PI/2;m.position.y=-1.7;
 scene.add(m);
 return m;
}
function destroy(scene){
 const materials=new Set(),geometries=new Set(),textures=new Set();
 scene.traverse(m=>{m.shadow?.dispose();if(m.geometry)geometries.add(m.geometry);if(m.material)[m.material].flat().forEach(a=>materials.add(a))});
 materials.forEach(m=>{Object.values(m).forEach(v=>{if(v?.isTexture)textures.add(v)});m.dispose()});
 geometries.forEach(g=>g.dispose());textures.forEach(t=>t.dispose());
}
const sedanModule=()=>import('./models/sedan.js?v=25');
const dashModule=()=>import('./models/dash.js?v=25');
export async function buildModel(host,id,valid=()=>true){
 const active=()=>valid()&&host.isConnected;
 const car=carIds.has(id)&&!detailIds.has(id)&&!testIds.has(id),dash=dashIds.has(id);
 const cabin=cabinScenes[id];
 const cabinModule=cabin?await dashModule():null;
 const importContextCar=async()=> (await sedanModule()).makeSedan(T);
 const lib=await (detailIds.has(id)?import('./models/detail.js?v=25'):testIds.has(id)?import('./models/cameras.js?v=25'):car?sedanModule():dash?dashModule():import('./models/bench.js?v=25'));
 if(!active())return;
 init();
 const contextCar=(id==='park'||detailIds.has(id)&&id!=='length')?(await importContextCar()):null;
 if(!active())return;
 const scene=new T.Scene(), camera=new T.PerspectiveCamera(26,1,.065,300);
 const stationary=id==='look'||id==='baseline'||id==='home';
 studioLights(scene,car);renderer.toneMappingExposure=1.05;
 const survey=car && id!=="home"?await import('./models/survey.js?v=25'):null;
 if(!active()){destroy(scene);return}
 const rail=rails[id]||survey?.surveyRail?.(id);
 const model=detailIds.has(id)?lib.makeDetail(T,id):testIds.has(id)?lib.makeCameras(T,id):car?{root:lib.makeSedan(T)}:dash?lib.makeDash(T,id):lib.makeBench(T,id);
 const removal=cabinModule?.makeDash(T,id);
 if(removal){dress(removal.root,false);scene.add(removal.root)}
 scene.add(model.root);const glow=dash?null:softShadow(scene,car);
 const extras=car?equipment(model.root,id):null;
 const moving=survey?survey.makeSurvey(T,model.root,id):model;
 dress(model.root,car);
 const context=contextCar?establish(scene,model,contextCar,id):null;
 const canvas=renderer.domElement;host.appendChild(canvas);
 const marker=document.createElement('div');marker.className='targetSpot';marker.hidden=true;
 marker.innerHTML='<i></i><span></span>';marker.setAttribute('aria-hidden','true');host.append(marker);
 const label=marker.lastElementChild;
 canvas.setAttribute('aria-label','3D model. Drag or use arrow keys to move. Shift and drag to rotate. Pinch or scroll to zoom. Double-tap or press Home to fit.');canvas.tabIndex=0;
 let az=0,el=0,zoom=1,p=0,inspecting=false,dirty=true,down=null,dead=false;
 let spoken=0,shadowReady=false,shadowStudy=false,shadowPose=-1,shadowTime=-1,shadowContext=-1,orbit=false;
 const showingRemoval=()=>!!removal&&!inspecting&&cabin.show(spoken);
 function viewPose(){
  if(showingRemoval())return cabin.view(spoken);
  if(id==='home')return [47+18*Math.sin(phase),13+2.7*Math.sin(phase*.87),0,.72,0,2.88,5.91];
  if(id==='kit')return moving.kitView(inspecting?moving.kitStudy(p):p,camera.aspect);
  if(rail&&!inspecting)return railPose(rail,spoken);
  return inspecting?studyPose(id,p):pose(id,p);
 }
 function draw(){
  if(dead||!host.isConnected||!dirty||lost||host.clientWidth<1||host.clientHeight<1)return;
  dirty=false;
  if(scene.environment!==environment.texture){scene.environment=environment.texture;shadowReady=false}
  const frameStart=performance.now();
  const ratio=drawRatio();
  if(wpx&&hpx&&renderer.getPixelRatio()!==ratio)renderer.setDrawingBufferSize(wpx,hpx,ratio);
  model.setAspect?.(camera.aspect);
  if(inspecting)moving.study(id,p);else moving.update?.(id,p,spoken);
  const pull=showingRemoval();
  if(removal){
   model.root.visible=!pull;
   removal.root.visible=pull;
   if(glow)glow.visible=!pull;
   if(pull)cabin.update(removal,p,spoken);
  }
  const intro=context?context(spoken,inspecting):1;
  const beat=Math.floor(p*5),frac=p*5-beat;
  const neg=id==='minus'&&!inspecting;
  const timed=(!!rail&&moving.walkFocus)||neg;
  const terminalCue=spoken<3.75?0:spoken<7.7?2:spoken<16.58?0:spoken<18.58?2:spoken<20.3?7:spoken<22.17?3:spoken<23.92?6:spoken<26.63?3:spoken<29.12?0:spoken<31.35?8:0;
  const follow=!pull&&intro>.98&&!inspecting&&moving.focus&&(timed||beat>=1&&beat<=3)&&host.closest('.studio')?.classList.contains('lesson');
  if(follow)model.root.updateMatrixWorld(true);
  if(pull)removal.root.updateMatrixWorld(true);
  const mark=pull?cabin.mark(removal,spoken):follow?(neg?moving.focus(id,terminalCue):timed?moving.walkFocus(id,spoken):moving.focus(id,beat)):null;
  const push=pull?(mark?cabin.push(spoken):0):mark?timed||id==='cover'?1:smooth(0,.16,frac)*(1-smooth(.87,1,frac)):0;
  let [a,b,x,y,z,h,w]=viewPose();
  if(context&&intro<1){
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
  const phi=(az+a)*rad,alpha=clamp(el+b,-55,89)*rad;
  if((pull?removal:model).sightline?.(phi,alpha))shadowReady=false;
  if(push&&!pull&&!timed&&id!=='kit'){
   const f=(dash?.36:car?.32:.135)*push;
   x=mix(x,mark.point.x,f);y=mix(y,mark.point.y,f);z=mix(z,mark.point.z,f);
  }
  const punch=pull||timed||id==='kit'?1:1+(dash?.19:car?.13:.052)*push;
  if(rail&&!inspecting&&camera.aspect>2.24)h=Math.min(h,Math.max(w*.375,Math.min(h,24/camera.aspect)));
  const fov=rail&&!inspecting?9:26;
  const cameraScale=punch*zoom;
  if(camera.zoom!==cameraScale||camera.fov!==fov){camera.zoom=cameraScale;camera.fov=fov;camera.updateProjectionMatrix()}
  // Protect small models from the bottom row of controls on compact phones.
  const compact=id!=='home'&&wpx<=640&&hpx<=295&&!host.closest('.wide-view');
  const reserved=compact?Math.min(48,.24*hpx):0;
  const room=1-reserved/Math.max(1,hpx);
  const d=Math.max(h/room,w/camera.aspect)*.5/Math.tan(camera.fov*rad/2);
  // Depth precision stays stable on phones even in a very tall viewport.
  const near=Math.max(.055,d*.14),far=d+66;
  if(near!==camera.near||far!==camera.far){camera.near=near;camera.far=far;camera.updateProjectionMatrix()}
  grip.hidden=!(Math.abs(tx)+Math.abs(ty)+Math.abs(az)+Math.abs(el)>.001||Math.abs(zoom-1)>.001);
  if(tx||ty||reserved)camera.setViewOffset(wpx,hpx,-tx*wpx,-ty*hpx+reserved*.28,wpx,hpx);
  else if(camera.view?.enabled)camera.clearViewOffset();
  camera.position.set(x+d*Math.sin(phi)*Math.cos(alpha),y+d*Math.sin(alpha),z+d*Math.cos(phi)*Math.cos(alpha));
  camera.lookAt(x,y,z);camera.updateMatrixWorld();
  extras?.(inspecting?1-p:p,camera);
  // A camera move alone does not invalidate a shadow cast from the fixed key.
  const castPose=!stationary||inspecting?p:0;
  const castTime=!inspecting&&(moving.narrated||context&&intro<1)?spoken:0;
  renderer.shadowMap.autoUpdate=false;
  if(!shadowReady||inspecting!==shadowStudy||castPose!==shadowPose||castTime!==shadowTime||intro!==shadowContext){
   renderer.shadowMap.needsUpdate=true;shadowReady=true;shadowStudy=inspecting;
   shadowPose=castPose;shadowTime=castTime;shadowContext=intro;
  }
  renderer.render(scene,camera);
  sampleBudget(frameStart,performance.now()-frameStart);
  const at=push>.025?mark.point.clone().project(camera):null;
  marker.hidden=!at||Math.abs(at.x)>.97||Math.abs(at.y)>.97||Math.abs(at.z)>1;
  if(!marker.hidden){
   const W=host.clientWidth,H=host.clientHeight;
   const left=(at.x+1)*W/2,top=(1-at.y)*H/2;
   if(label.textContent!==mark.label)label.textContent=mark.label;
   const side=label.offsetWidth/2+6;
   marker.style.cssText='left:'+left+'px;top:'+top+'px;opacity:'+Math.min(push*1.6,1)+';--shift:'+(Math.max(side,Math.min(left,W-side))-left)+'px';
   marker.classList.toggle('above',top>H*.49);
  }
 }
 const qualityTiers=[1,.925,.85];
 let tick,restoreTimer,tier=0,full=1,prevDraw=0,workAverage=0,slowFrames=0,fastFrames=0,wpx=0,hpx=0;
 function drawRatio(){
  const floor=Math.min(full,Math.max(edgeSamples>1?1.5:2,window.devicePixelRatio||1));
  return Math.max(floor,full*qualityTiers[tier]);
 }
 // Measure scene update and rendering work instead of treating low display
 // refresh or widely spaced input events as slow rendering.
 function sampleBudget(start,work){
  const continuous=prevDraw>0&&start-prevDraw<100;
  prevDraw=start;
  workAverage=continuous?workAverage*.8+work*.2:work;
  slowFrames=continuous&&workAverage>17?slowFrames+1:0;
  fastFrames=continuous&&workAverage<8?fastFrames+1:0;
  if(slowFrames>=8&&tier<qualityTiers.length-1){tier++;slowFrames=fastFrames=0}
  if(fastFrames>=45&&tier>0){tier--;slowFrames=fastFrames=0}
  clearTimeout(restoreTimer);
  if(tier>0)restoreTimer=setTimeout(()=>{
   if(dead||lost||!host.isConnected)return;
   tier=slowFrames=fastFrames=prevDraw=0;
   redraw();
  },220);
 }
 function redraw(){dirty=true;cancelAnimationFrame(tick);tick=requestAnimationFrame(draw)}
 function resize(){
  if(dead||!active()||!host.clientWidth||!host.clientHeight)return;
  const w=host.clientWidth,h=host.clientHeight;
  // Supersample fine details on standard displays and use the device resolution on phones.
  const phone=Math.min(window.innerWidth,window.innerHeight)<650;
  // If the browser declines MSAA, give the compositor extra edge samples.
  // Keep device resolution while dragging, up to the same allocation cap.
  const limit=Math.min(renderer.capabilities.maxTextureSize,phone?3840:4608);
  const budget=phone?6500000:8400000;
  const ratio=Math.min(Math.max(edgeSamples>1?2:2.5,window.devicePixelRatio||1),3,limit/Math.max(w,h),Math.sqrt(budget/(w*h)));
  if(w===wpx&&h===hpx&&full===ratio)return;
  if(wpx&&hpx){fingers.clear();pinch=down=null;stopEase()}
  wpx=w;hpx=h;full=ratio;tier=slowFrames=fastFrames=prevDraw=0;
  renderer.setDrawingBufferSize(w,h,ratio);

  camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();redraw();
 }
 const observer=new ResizeObserver(resize);observer.observe(host);
 function control(a){
  if(a==='bright'||a==='studio'){
   scene.environmentIntensity=(car?.79:.72)*(a==='bright'?1.4:1);
   renderer.toneMappingExposure=a==='bright'?1.17:1.05;
  }
  if(a==='reset'){stopEase();fingers.clear();pinch=down=null;zoom=goal=1;az=el=tx=ty=0;if(orbit)orbitBtn.click();highRes()}
  if(a==='orbit'){orbit=!orbit;canvas.classList.toggle('orbitDrag',orbit);host.querySelector('.orbitBtn')?.setAttribute('aria-pressed',String(orbit))}
  if(a==='near'||a==='far'){glide((easing?goal:zoom)*(a==='near'?1.32:1/1.32));return}
  if(a==='left'||a==='right')az+=a==='left'?22:-22;
  if(a==='above')el=82-viewPose()[1];
  redraw();
 }
 const fingers=new Map();
 let pinch=null,tx=0,ty=0,easing=0,goal=1,detailTimer=0;
 const reduceMotion=matchMedia('(prefers-reduced-motion:reduce)').matches;
 function highRes(){
  if(!model.detail&&!removal?.detail)return;
  clearTimeout(detailTimer);
  detailTimer=setTimeout(()=>{
   if(!dead&&!lost&&host.isConnected&&(showingRemoval()?removal:model).detail?.(zoom,renderer.capabilities.maxTextureSize))redraw()
  },145);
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
   zoomAt(mix(from,goal,1-(1-k)**3),x,y);
   if(k<1)easing=requestAnimationFrame(frame);
   else easing=0;
  }
  easing=requestAnimationFrame(frame)
 }
 function point(x,y){
   const r=canvas.getBoundingClientRect();
   return [(x-r.left)/r.width-.5,(y-r.top)/r.height-.5]
 }
 function measure(){
  const [a,b]=fingers.values();
  return [Math.max(1,Math.hypot(b[0]-a[0],b[1]-a[1])),...point((a[0]+b[0])/2,(a[1]+b[1])/2)]
 }
 canvas.onpointerdown=e=>{
  if(e.button!==0||fingers.size>1)return;
  stopEase();canvas.setPointerCapture(e.pointerId);
  fingers.set(e.pointerId,[e.clientX,e.clientY]);
  down=[e.clientX,e.clientY,az,el,e.pointerId];
  if(fingers.size===2)pinch=measure()
 };
 canvas.onpointermove=e=>{
  if(!fingers.has(e.pointerId)||!down)return;
  const [lastX,lastY]=fingers.get(e.pointerId);
  fingers.set(e.pointerId,[e.clientX,e.clientY]);
  if(pinch&&fingers.size===2){
   const [dist,x,y]=measure();
   if(dist>=22&&pinch[0]>=22)zoomAt(zoom*clamp(dist/pinch[0],.72,1.4),pinch[1],pinch[2],x-pinch[1],y-pinch[2]);
   pinch=[dist,x,y];return;
  }
  if(down[4]!==e.pointerId)return;
  if(e.pointerType==='touch'&&!down[5]){
   if(Math.hypot(e.clientX-down[0],e.clientY-down[1])<5)return;
   down[5]=true;
  }
  if(!e.shiftKey&&!orbit){
   zoomAt(zoom,0,0,(e.clientX-lastX)/host.clientWidth,(e.clientY-lastY)/host.clientHeight);return
  }
  if(Math.hypot(e.clientX-down[0],e.clientY-down[1])<3)return;
  az=down[2]-(e.clientX-down[0])*.39;
  el=clamp(down[3]+(e.clientY-down[1])*.32,-53-viewPose()[1],88-viewPose()[1]);redraw()
 };
 canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=e=>{
  if(!fingers.delete(e.pointerId))return;
  pinch=null;
  const [left]=fingers;
  down=left?[...left[1],az,el,left[0]]:null;
 };
 canvas.ondblclick=e=>{e.preventDefault();control('reset')};
  canvas.onwheel=e=>{
  if(!e.deltaY)return;
  e.preventDefault();
  const dy=e.deltaY*(e.deltaMode===1?14:e.deltaMode===2?host.clientHeight:1);
  const factor=Math.exp(clamp(-dy*(e.ctrlKey?.01:.0024),-.44,.44));
  const pointer=point(e.clientX,e.clientY);
  if(Math.abs(dy)>48&&!e.ctrlKey)glide((easing?goal:zoom)*factor,...pointer);
  else{stopEase();zoomAt(zoom*factor,...pointer)}
 };
 canvas.onkeydown=e=>{
  const move={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(move){
   e.preventDefault();stopEase();
   if(e.shiftKey||orbit){az-=move[0]*6;el=clamp(el+move[1]*6,-53-viewPose()[1],88-viewPose()[1]);redraw()}
   else zoomAt(zoom,0,0,move[0]*.065,move[1]*.065);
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
  const palette=bright?['#ffffff','#eef4f7','#d4e2e9']:['#8b9faa','#405767','#111f2c'];
  backdrop.addColorStop(0,palette[0]);backdrop.addColorStop(.57,palette[1]);backdrop.addColorStop(1,palette[2]);
  c.fillStyle=backdrop;c.fillRect(0,0,1,1);c.restore();
  const lens=camera.clone();
  if(camera.aspect>W/H)lens.zoom*=W/H/camera.aspect;
  try{
   // The lamps and casters are identical for all tile cameras.
   renderer.setDrawingBufferSize(w,h,1);
   for(let row=0;row<n;row++)for(let col=0;col<n;col++){
    lens.setViewOffset(W,H,col*w-tx*W*Math.min(1,camera.aspect/(W/H)),row*h-ty*H*Math.min(1,(W/H)/camera.aspect),w,h);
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
 hand.innerHTML='<button class="fitBtn" type="button" aria-label="Reset view" title="Reset view"><svg viewBox="0 0 24 24"><path d="M4 5v6h6M4.1 11a8 8 0 1 1 1.1 5"/></svg></button><button type="button" class="orbitBtn" title="Switch drag between move and rotate" aria-pressed="false" aria-label="Rotate with drag"><svg viewBox="0 0 24 24"><path d="M7 12C1 5 9 1 16 8S23 24 13 19M10 18C2 24 0 13 9 7s14 1 8 7"/><circle cx="12" cy="12" r="1.4"/></svg><span>Rotate</span></button>';
 const grip=hand.firstElementChild,orbitBtn=hand.lastElementChild;
 grip.hidden=true;grip.onclick=()=>{control('reset');canvas.focus({preventScroll:true})};
 orbitBtn.onclick=()=>{control('orbit');orbitBtn.lastElementChild.textContent=orbit?'Move':'Rotate'};
 host.append(hand);
 let animate=null;
 if(id==='home'){
  animate=document.createElement('button');animate.type='button';animate.className='srIdle';
  function orbitCar(t){
   if(dead||!host.isConnected)return;
   if(lastFrame&&!document.hidden&&!lost&&!down&&!fingers.size){phase+=Math.min(60,t-lastFrame)/4550;dirty=true;draw()}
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
 resize();draw();
 return {control,snapshot,view:()=>({zoom,az,el,tx,ty,orbit,lesson:id,revision:24}),restoreView(v){
  if(!v||(v.lesson&&v.lesson!==id)||(id==='cover'&&v.revision!==24)||![v.zoom,v.az,v.el,v.tx,v.ty].every(Number.isFinite))return;
  stopEase();zoom=goal=clamp(v.zoom,.52,10);az=v.az;el=v.el;tx=v.tx;ty=v.ty;
  if(!!v.orbit!==orbit)orbitBtn.click();
  highRes();redraw()
 },hasStudy:typeof moving.study==="function",
  render(t,study=false,seconds=spoken,scrub=false){
   if(!study&&seconds!==spoken){spoken=seconds;if(rail||context||moving.narrated||id==='minus')dirty=true}
   if(study&&!moving.study)return;
   if(study!==inspecting){inspecting=study;dirty=true}
   else if(Math.abs(p-t)<.00003&&!dirty)return;
   p=t;dirty=true;if(scrub)redraw();else draw()
  },resize,
 dispose(){dead=true;cancelAnimationFrame(motionFrame);clearTimeout(restoreTimer);observer.disconnect();cancelAnimationFrame(tick);stopEase();clearTimeout(detailTimer);fingers.clear();hand.remove();canvas.classList.remove('orbitDrag');canvas.ondblclick=canvas.onwheel=canvas.onpointerdown=canvas.onpointermove=canvas.onpointerup=canvas.onkeydown=canvas.onlostpointercapture=canvas.onpointercancel=null;marker.remove();canvas.remove();destroy(scene);renderer.renderLists.dispose();}};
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
 for(const [where,extent,rgb,roll] of rig){
  const panel=new T.Mesh(new T.PlaneGeometry(...extent),new T.MeshBasicMaterial({color:new T.Color(...rgb),toneMapped:false,side:T.DoubleSide}));
  panel.position.set(...where);panel.lookAt(0,0,0);panel.rotateZ(roll);studio.add(panel);
 }
 try{return gen.fromScene(studio,.006,.2,40,{size:256})}
 finally{destroy(studio);gen.dispose()}
}
function studioLights(scene,car){
 scene.environment=environment.texture;
 scene.environmentIntensity=car?.79:.72;
 const sun=(color,power,xyz)=>{const lamp=new T.DirectionalLight(color,power);lamp.position.set(...xyz);scene.add(lamp);return lamp};
 const main=sun(0xfff5ea,2.48,[-5.6,8.1,4.5]);
 sun(0xdaeaff,1.61,[5.4,4,-6.2]);sun(0xe2efff,.31,[4,.85,4.8]);
 sun(0xffe2c8,.54,[-5.2,1,-5.4]);
 scene.add(new T.HemisphereLight(0xe7f3ff,0x929ba9,.20));
 main.castShadow=true;
 const radius=car?4.12:4.8;
 Object.assign(main.shadow.camera,{left:-radius,right:radius,top:radius,bottom:-radius,near:1,far:23});
 main.shadow.camera.updateProjectionMatrix();
 const resolution=renderer.capabilities.maxTextureSize<4096||innerWidth<700?1024:1536;
 main.shadow.mapSize.set(resolution,resolution);
 main.shadow.normalBias=.005;main.shadow.bias=-.00013;main.shadow.radius=2.6;main.shadow.intensity=.82;
}
function dress(model,car){
 const paints=new Map(),seen=new Set();
 const maxAnisotropy=renderer.capabilities.getMaxAnisotropy();
 model.updateMatrixWorld(true);
 model.traverse(o=>{
  if(!o.isMesh)return;
  if(o.material?.isMeshStandardMaterial&&!o.material.transparent&&o.material.opacity===1){
   if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();
   // Keep macro occlusion without submitting the smallest trim to the key.
   const scale=Math.max(o.matrixWorld.getMaxScaleOnAxis(),o.parent?.matrixWorld.getMaxScaleOnAxis()??0);
   o.castShadow=o.geometry.boundingSphere.radius*scale>=.049;
   o.receiveShadow=true;
  }
  if(car&&['Graphite metallic','Piano black','Smoked glazing','Tail lenses'].includes(o.material.name)){
   let m=o.material;
   if(!paints.has(m)){
    const paint=m.name==='Graphite metallic',glass=m.name==='Smoked glazing';
    const p=new T.MeshPhysicalMaterial({name:m.name,color:m.color,emissive:m.emissive,side:m.side,
     roughness:paint?.315:glass?.105:.23,metalness:paint?.62:glass?.42:.26,clearcoat:paint?.78:.56,clearcoatRoughness:glass?.065:.115});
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
    mat.map.anisotropy=Math.min(maxAnisotropy,8);
    if(mat.map.isCanvasTexture){mat.map.generateMipmaps=true;mat.map.minFilter=T.LinearMipmapLinearFilter}
   }
   if(mat.bumpMap?.generateMipmaps)mat.bumpMap.anisotropy=Math.min(maxAnisotropy,4);
   if(!mat.isMeshStandardMaterial||mat.transparent||mat.userData.recess)continue;
   if(mat.userData.nativeFinish||mat.map?.isDataTexture){inkFinish(mat);continue}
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

// Illustrated finish on the solid parts, leaving diagrams, displays and decals
// in their original colours. The bands follow the actual surface in camera space.
function inkFinish(m){
 const prior=m.onBeforeCompile, key=m.customProgramCacheKey();
 m.onBeforeCompile=function(shader,renderer){
  prior.call(this,shader,renderer);
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 inkN=normalize(nonPerturbedNormal);
   vec3 inkV=normalize(vViewPosition);
   float frontness=abs(dot(inkN,inkV));
   vec3 keyDirection=normalize(mat3(viewMatrix)*vec3(-.56,.81,.45));
   float exposureBand=dot(inkN,keyDirection);
   // Graphic light cuts with screen-space antialiasing at the terminator.
   float bandWidth=clamp(.94*fwidth(exposureBand),.008,.12);
   float lightCut=smoothstep(.14-bandWidth,.14+bandWidth,exposureBand);
   float topCut=smoothstep(.71-bandWidth,.71+bandWidth,exposureBand);
   float widthInk=clamp(.88*fwidth(frontness),.008,.14);
   float contour=1.-smoothstep(.075-widthInk,.075+widthInk,frontness);
   float rim=(1.-smoothstep(.164-widthInk,.164+widthInk,frontness))*(1.-contour);
   float rimSide=dot(inkN,mat3(viewMatrix)*vec3(1.,0.,0.));
   // True-colour bands (v25): neutral shadow and light so black trim stays
   // black, satin stays silver and the orange stitching keeps its hue.
   vec3 lightHue=mix(vec3(.50,.52,.56),vec3(.56,.58,.60),smoothstep(-.12,.12,rimSide));
   vec3 inkDark=vec3(.0025,.0025,.003);
   vec3 deep=vec3(.006,.006,.007);
   vec3 cut=mix(vec3(.36,.365,.385),vec3(.9,.905,.92),lightCut)+topCut*vec3(.30,.29,.27);
   vec3 reflected=max(vec3(0.),outgoingLight-totalEmissiveRadiance);
   float lum=dot(reflected,vec3(.2126,.7152,.0722));
   float litWidth=clamp(fwidth(lum)*.83,.004,.16);
   float hi=smoothstep(.32-litWidth,.32+litWidth,lum);
   float streak=smoothstep(.59-litWidth,.59+litWidth,lum);
   vec3 chroma=reflected/max(.008,lum);
   vec3 flats=mix(reflected,diffuseColor.rgb*1.04,.30-.17*metalnessFactor);
   vec3 shade=flats*cut+deep*(1.0-.66*lightCut);
   shade+=vec3(.012,.012,.013)*lightCut+topCut*vec3(.026,.026,.027);
   shade+=chroma*(.175*hi+.25*streak)*(.48+metalnessFactor*.66);
   shade+=rim*lightHue*(.07+.13*max(0.,inkN.y));
   shade+=totalEmissiveRadiance;
   outgoingLight=mix(shade,inkDark,contour*.94);
   #include <opaque_fragment>`);
 };
 m.customProgramCacheKey=()=>key+'-sr-cel25';
}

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
    pads.add(chock)
  }
 }
 return (seconds,study)=>{
   const k=study?1:park?smooth(22.6,28.95,seconds):smooth(.38,3.7,seconds);
   platform.visible=k<.999;
   model.root.visible=k>.001;
   pads.visible=park&&seconds>8.9;
   const settle=smooth(8.9,10.45,seconds);
   for(const pad of pads.children){pad.position.z=-1.385+pad.userData.end*(.129+.23*(1-settle));pad.scale.setScalar(Math.min(1,.003+settle*4))}
   const sweep=smooth(0,3.7,seconds);
   platform.rotation.y=park?-.88-.72*smooth(0,10,seconds)+.98*smooth(10,22.6,seconds):id==='rear'?2.23+.66*sweep:id==='front'?.7-.59*sweep:1.02+.45*sweep;
   platform.rotation.x=park?.031:.14;
   platform.position.set(-4.65*k,-.33*k,-k*4.7);
   platform.scale.setScalar(1-.999*k);
   model.root.position.set(2.16*(1-k),-.36*(1-k),-.28*(1-k));
   model.root.scale.setScalar(.001+.999*k);
   return k;
 }
}
