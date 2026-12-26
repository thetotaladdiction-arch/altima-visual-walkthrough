// The new Joying unit inside the car, for the in-car lessons: frame, screen,
// radio box, its cables, the winged cover, hands, live screen pictures, and
// cabin parts that have to move (shifter, foot brake, driver's door).
// Dash units: 1.58 per mm, +x passenger side, +y up, +z towards the seats.
import {joyingParts,SCREEN_ON_FRAME} from './joying.js?v=62';
import {makeScreens} from './cabin-screens.js?v=62';
import {makeHand} from './hand.js?v=62';
export function makeNew(T,r,K){
  const {model,cabin}=r,SC=1.58,PI=Math.PI,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
  const J=joyingParts(T),pages=makeScreens(T).pages;
  const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t;
  const own=(name)=>{const g=new T.Group();g.name=name;model.add(g);K.own.push(g);g.visible=false;parts.push(g);return g;},parts=[];

  // ---- frame and screen: origin in the middle of the frame, tilted like the dash
  const HOME=[0,172,32],TILT=-.112,UP=12.7;
  const unit=own('New screen on its frame'),mm=new T.Group();unit.add(mm);mm.scale.setScalar(SC);
  const frame=J.frame({bracket:false}),screen=J.screen(),lean=new T.Group();
  mm.add(frame,lean);lean.position.set(0,UP-94,SCREEN_ON_FRAME-10);screen.position.set(0,94,10);lean.add(screen);
  // Own copies of the materials, so that the unit can turn see-through.
  const skins=new Map();mm.traverse(o=>{if(!o.isMesh)return;if(!skins.has(o.material))skins.set(o.material,o.material.clone());o.material=skins.get(o.material);});
  // Metal ears at both sides, so that the four bolts hold the frame.
  const ears=new T.Group();ears.name='Metal ears of the new frame';ears.userData.pickLabel='Metal ears of the new frame';
  {
    const g=new T.Group();unit.add(ears);ears.add(g);
    const m=new T.Matrix4().compose(V(...HOME),new T.Quaternion().setFromEuler(new T.Euler(TILT,0,0)),V(1,1,1)).invert();
    m.decompose(g.position,g.quaternion,g.scale);
    const steel=new T.MeshStandardMaterial({color:0xaab0b5,roughness:.42,metalness:.62});skins.set(steel,steel);
    const slab=(w,h,d,x,y,z,hole)=>{
      const s=new T.Shape();const a=w/2,b=h/2,q=Math.min(5,a*.6,b*.6);
      s.moveTo(-a+q,-b);s.lineTo(a-q,-b);s.quadraticCurveTo(a,-b,a,-b+q);s.lineTo(a,b-q);s.quadraticCurveTo(a,b,a-q,b);s.lineTo(-a+q,b);s.quadraticCurveTo(-a,b,-a,b-q);s.lineTo(-a,-b+q);s.quadraticCurveTo(-a,-b,-a+q,-b);
      if(hole){const p=new T.Path();p.absarc(hole[0],hole[1],hole[2],0,2*PI,true);s.holes.push(p);}
      const geo=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.3,bevelThickness:.3,bevelSegments:2,curveSegments:20});geo.translate(0,0,-d/2);
      const o=new T.Mesh(geo,steel);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o;};
    for(const s of [-1,1]){
      const side=slab(66,86,2.2,s*193,86,-62);side.rotation.y=PI/2;
      const top=slab(38,36,2.2,s*209,114.6,-72,[-s*3,0,6]);top.rotation.x=-PI/2;
      slab(48,34,2.2,s*217,71,-49.2,[s*9,0,6]);
    }
  }
  function ghost(k){const a=1-.86*k,see=k>.01;for(const m of skins.values()){if(m.transparent!==see){m.transparent=see;m.needsUpdate=true;}m.opacity=see?a:1;m.depthWrite=k<.5;}}
  function unitPose({z=0,y=0,x=0,tip=0,open=0,up=0}={}){
    unit.visible=true;unit.position.set(HOME[0]+x,HOME[1]+y,HOME[2]+z);unit.rotation.set(TILT+tip,0,0);
    lean.rotation.x=open;lean.position.y=UP-94+up;
  }
  // ---- live picture
  const area=screen.getObjectByName('Display area'),darkMat=area.material;screen.traverse(o=>{if(o.isMesh&&o.material.isMeshPhysicalMaterial&&o.material.roughness<.35){o.material.clearcoat=.16;o.material.specularIntensity=.25;}});darkMat.clearcoat=.16;darkMat.specularIntensity=.25;
  const lit=new T.MeshBasicMaterial({toneMapped:false});
  function show(map,level=1){if(!map||level<=.01){area.material=darkMat;return;}if(lit.map!==map){const had=!!lit.map;lit.map=map;if(!had)lit.needsUpdate=true;}lit.color.setScalar(level);area.material=lit;}
  // The factory screen can show the same picture.
  const old=new T.Mesh(new T.PlaneGeometry(262,148),new T.MeshBasicMaterial({map:pages.reverse(),toneMapped:false}));
  {
    const glass=r.stock.getObjectByName('Factory FM display');
    old.name='Picture on the factory screen';old.visible=false;
    if(glass){
      r.stock.updateWorldMatrix(true,true);const b=new T.Box3(),q=new T.Box3(),inv=new T.Matrix4().copy(r.stock.matrixWorld).invert();
      glass.traverse(o=>{if(o.isMesh){o.geometry.computeBoundingBox();b.union(q.copy(o.geometry.boundingBox).applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld)));}});
      const c=b.getCenter(V());old.position.set(c.x,c.y,b.max.z+.8);old.scale.set((b.max.x-b.min.x)*.985/262,(b.max.y-b.min.y)*.98/148,1);r.stock.add(old);
    }
    old.renderOrder=6;
  }
  // ---- radio box, fan side up
  const BOX=[0,60,-66],box=own('Radio box'),boxIn=J.box();box.add(boxIn);boxIn.scale.setScalar(SC);
  function boxPose({x=0,y=0,z=0,tip=0}={}){box.visible=true;box.position.set(BOX[0]+x,BOX[1]+y,BOX[2]+z);box.rotation.set(tip,0,0);}
  // ---- flat cable between box and screen, through the slot of the frame
  const tapeHold=own('Flat cable holder'),ribbon=J.ribbon();tapeHold.scale.setScalar(SC);tapeHold.add(ribbon);
  const slot=new T.Object3D();slot.position.set(0,-1,-14);frame.add(slot);
  function layRibbon(sag=0){
    tapeHold.visible=true;const a=ribbon.userData.boxEnd,b=ribbon.userData.screenEnd;
    J.seat(a,boxIn.userData.socket,-5);J.seat(b,screen.userData.socket,-5);
    const e=J.tail(a,ribbon),f=J.tail(b,ribbon);slot.updateWorldMatrix(true,false);
    const m=new T.Matrix4().copy(ribbon.matrixWorld).invert().multiply(slot.matrixWorld),p=V().applyMatrix4(m),q=V(0,0,-7).applyMatrix4(m);
    const mid=e.p.clone().addScaledVector(e.d,9).lerp(q,.5);mid.y-=sag;
    ribbon.userData.run([{p:e.p},{p:e.p.clone().addScaledVector(e.d,6)},{p:mid},{p:q},{p},{p:f.p}]);
  }
  J.latch(boxIn,0);J.latch(screen,0);
  // ---- winged cover
  const wing=own('New winged cover'),wingIn=J.cover();{const tint=new Map();wingIn.traverse(o=>{if(!o.isMesh)return;if(!tint.has(o.material)){const c=o.material.clone();c.color.multiplyScalar(1.7);c.envMapIntensity=1.25;tint.set(o.material,c);}o.material=tint.get(o.material);});}wing.add(wingIn);wingIn.scale.set(1.53,SC,1.23);
  const WING=[-12,101.6,-23];
  function wingPose({lift=0,z=0,tip=0}={}){wing.visible=true;wing.position.set(WING[0],WING[1]+lift,WING[2]+z);wing.rotation.x=tip;}

  // ---- cables on the back of the box: over the fan at first, at the sides after
  const sock=boxIn.userData.sockets,paintOf=(c,q=.6)=>new T.MeshStandardMaterial({color:c,roughness:q});
  const LEADS=[
    {s:'power',r:7.4,side:1,h:0,mat:K.M.loom,end:[46,18,30,0x1b1c1f],name:'Harness of the new radio'},
    {s:'antenna',r:3.4,side:-1,h:8,mat:paintOf(0x26282b),end:[17,17,26,0x8d9195],name:'Radio antenna cable'},
    {s:'usbTop',r:3.7,side:-1,h:-10,mat:paintOf(0x1c1d20,.5),end:[24,9,34,0x232427],name:'USB cable'},
    {s:'usbLow',r:3.7,side:-1,h:22,mat:paintOf(0x2b2d31,.5),end:[24,9,34,0x232427],name:'USB cable'},
    {s:'vin',r:3.1,side:1,h:16,mat:paintOf(0x1e1f22,.5),end:[15,15,34,0xe2b32c],name:'Backup camera cable'},
    {s:'gps',r:2.4,side:1,h:-14,mat:paintOf(0x17181a,.5),end:[11,11,20,0xc9a24a],name:'GPS cable'},
    {s:'wifi',r:2.4,side:-1,h:-22,mat:paintOf(0x17181a,.5),end:[11,11,20,0xc9a24a],name:'Wi-Fi cable'},
  ].filter(l=>sock[l.s]);
  LEADS.forEach((l,i)=>{
    l.m=K.cable(model,l.mat,l.r,l.name);l.m.visible=false;l.m.castShadow=true;parts.push(l.m);K.own.push(l.m);
    const [w,h,d,c]=l.end,round=w===h,geo=round?new T.CylinderGeometry(w/2,w/2,d,24):new T.BoxGeometry(w,h,d);if(round)geo.rotateX(PI/2);
    const e=new T.Mesh(geo,new T.MeshStandardMaterial({color:c,roughness:.45,metalness:c===0xc9a24a?.7:0}));e.geometry.translate(0,0,d/2-4);e.scale.setScalar(1/SC);e.castShadow=true;
    e.userData.pickLabel=l.name;sock[l.s].add(e);l.plug=e;e.visible=false;l.k=i;
  });
  const pA=V();
  // u: 0 lying across the fan, 1 laid to both sides. lift bows them on the way.
  function leads(u=1,{only=99}={}){
    LEADS.forEach((l,i)=>{
      l.m.visible=l.plug.visible=i<only;if(i>=only)return;
      const s=l.side,k=clamp(u*1.5-.08*(i%4)),e=k*k*(3-2*k),h=l.h;
      sock[l.s].updateWorldMatrix(true,false);const a=model.worldToLocal(sock[l.s].getWorldPosition(pA)).clone();
      const c=a.clone();c.z-=30;const w=a.clone();w.z-=46;
      const top=101+l.r,j=(i*37%23)-11;
      const over=[V(a.x*.7+j,top+22,a.z+26),V(-70+j*3+h,top+3+(i%3)*l.r,-160),V(-46-h*1.3+j,top+1+(i%2)*5,-96),V(-s*(20-j)+h,top+2+(i%3)*4,-84),V(s*64+h,top+(i%3)*4,-122),V(s*172,72+h*.6,-190)];
      const side=[V(s*156,64+h,a.z-20),V(s*(180+h*.3),50+h*.9,-206),V(s*(188+h*.4),44+h*.9,-140),V(s*(196+h*.3),40+h*.8,-104),V(s*(214-h*.2),42+h*.7,-128),V(s*(212-h*.2),46+h*.6,-196)];
      const pts=[a,c,...over.map((p,q)=>{const t=p.lerp(side[q],e);t.y+=34*Math.sin(PI*e)*(q>0&&q<5?1:.3);return t;}),V(s*(200-h*.3),54+h*.5,-296)];
      const curve=new T.CatmullRomCurve3(pts,false,'centripetal'),P=l.m.pts;for(let q=0;q<P.length;q++)curve.getPoint(q/(P.length-1),P[q]);
      l.m.lay(P);
    });
  }
  // The box is deeper than the factory radio's lower half: open the back up.
  function deepen(){
    const [,back,l,m]=K.pocket.children;back.position.z=-306;for(const w of [l,m]){w.scale.z=1.9;w.position.z-=56;}
    K.pocket.traverse(o=>{if(o.userData.hump)o.visible=false;});
  }

  // ---- hands
  const hands={};
  // Two grips: 'edge' holds an upright edge (thumb in front), 'tray' a flat part.
  function hand(kind,side,parent,scale=1){
    const key=kind+side+parent.id;if(hands[key])return hands[key];
    const base=hands[kind]||(hands[kind]=makeHand(T,kind==='edge'?{thick:16}:kind==='wide'?{thick:52,pose:'tray'}:{thick:26,pose:'tray'}));
    const g=new T.Group(),h=base.clone();g.name='Gloved hand';g.userData.pickLabel=side>0?'Your right hand':'Your left hand';
    g.add(h);h.scale.set(side*scale,scale,scale);if(kind!=='edge')h.rotation.x=-PI/2;parent.add(g);handList.push(g);g.visible=false;return hands[key]=g;
  }
  const handList=[];

  // ---- cabin parts that move: their faces are lifted out of the joined cabin
  function faces(labels,root,cut){
    const want=new Set(labels),lots=[];root.updateWorldMatrix(true,true);
    root.traverse(o=>{
      const R=o.isMesh&&o.userData.pickFaceRanges;if(!R)return;
      const mine=R.filter(q=>want.has(q.label));if(!mine.length)return;
      const g=o.geometry,ix=g.index,at=g.attributes,out={position:[],normal:[],uv:[],color:[]};
      for(const q of mine)for(let t=q.start*3;t<(q.start+q.count)*3;t++){
        const i=ix?ix.getX(t):t;for(const n in out)if(at[n])for(let k=0;k<at[n].itemSize;k++)out[n].push(at[n].getComponent(i,k));
        if(cut&&ix)ix.setX(t,0);
      }
      if(cut){if(ix)ix.needsUpdate=true;else{for(const q of mine)for(let t=q.start*3;t<(q.start+q.count)*3;t++)at.position.setXYZ(t,0,0,0);at.position.needsUpdate=true;}}
      const geo=new T.BufferGeometry();for(const n in out)if(out[n].length)geo.setAttribute(n,new T.Float32BufferAttribute(out[n],at[n].itemSize));
      lots.push({geo,src:o,label:mine[0].label});
    });
    return lots;
  }
  function take(labels,name,pivot,root=cabin){
    const g=new T.Group();g.name=name;g.userData.pickLabel=name;root.add(g);
    g.position.copy(root.worldToLocal(model.localToWorld(V(...pivot))));g.updateWorldMatrix(true,false);
    const inv=new T.Matrix4().copy(g.matrixWorld).invert();
    for(const {geo,src} of faces(labels,root,true)){
      geo.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,src.matrixWorld));
      const m=new T.Mesh(geo,src.material);m.castShadow=src.castShadow;m.receiveShadow=src.receiveShadow;g.add(m);
    }
    return g;
  }
  // A soft teal wash over a real part, used for "look here".
  const washes=[];
  function wash(labels,root=cabin,color=0x59e6d2){
    const g=new T.Group();g.name='Highlight';g.userData.pickIgnore=true;model.add(g);g.updateWorldMatrix(true,false);
    const inv=new T.Matrix4().copy(g.matrixWorld).invert(),mat=new T.MeshBasicMaterial({color,transparent:true,opacity:0,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,blending:T.AdditiveBlending});
    for(const {geo,src} of faces(labels,root,false)){geo.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,src.matrixWorld));
      const m=new T.Mesh(geo,mat);m.userData.pickIgnore=true;m.raycast=()=>{};m.renderOrder=5;g.add(m);}
    const w=k=>{g.visible=k>.01;mat.opacity=.5*k;};w(0);w.g=g;washes.push(w);return w;
  }
  // The street ahead, seen through the real windshield faces.
  function road(){
    const mat=new T.MeshBasicMaterial({map:pages.road(),transparent:true,opacity:0,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),g=new T.Group(),E=V(-760,760,2300);
    g.userData.pickIgnore=true;model.add(g);g.updateWorldMatrix(true,false);const inv=new T.Matrix4().copy(g.matrixWorld).invert(),p=V();
    for(const {geo,src} of faces(['Windshield'],cabin,false)){
      geo.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,src.matrixWorld));const a=geo.attributes.position,uv=new Float32Array(a.count*2);
      for(let i=0;i<a.count;i++){p.fromBufferAttribute(a,i).sub(E);uv[2*i]=.44+Math.atan2(p.x,-p.z)/2.3;uv[2*i+1]=.50+Math.atan2(p.y,-p.z)/1.3;}
      geo.setAttribute('uv',new T.BufferAttribute(uv,2));const m=new T.Mesh(geo,mat);m.raycast=()=>{};m.renderOrder=1;g.add(m);
    }
    const w=k=>{g.visible=k>.01;mat.opacity=k;};w(0);washes.push(w);return w;
  }
  // A plain work shoe with a trouser leg, toe towards -z, sole at y = 0.
  function shoe(){
    const g=new T.Group(),L=440,N=44,M=30,I=(p,s)=>{let i=0;while(i<p.length-2&&s>p[i+1][0])i++;const [a,A]=p[i],[b,B]=p[i+1],t=clamp((s-a)/(b-a)),q=t*t*(3-2*t);return A+(B-A)*q;};
    const W=[[0,30],[.06,50],[.3,50],[.5,56],[.72,74],[.9,58],[1,16]],H=[[0,96],[.12,138],[.34,132],[.55,92],[.75,66],[.92,50],[1,20]];
    const mk=(rows,mat)=>{const p=[],ix=[];rows.forEach(r=>r.forEach(q=>p.push(...q)));const m=rows[0].length;for(let j=0;j<rows.length-1;j++)for(let i=0;i<m-1;i++){const a=j*m+i;ix.push(a,a+1,a+m,a+1,a+m+1,a+m);}
      const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(p,3));e.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(p.length/3*2),2));e.setIndex(ix);e.computeVertexNormals();const o=new T.Mesh(e,mat);o.castShadow=o.receiveShadow=true;g.add(o);return o;};
    const pow=(v,k)=>Math.sign(v)*Math.abs(v)**k,up=new T.MeshStandardMaterial({color:0x3a3f45,roughness:.86,side:T.DoubleSide}),sole=new T.MeshStandardMaterial({color:0xc9c6bd,roughness:.8,side:T.DoubleSide}),cloth=new T.MeshStandardMaterial({color:0x2a3a52,roughness:.95,side:T.DoubleSide});
    const upper=[],base=[];
    for(let j=0;j<=N;j++){const s=j/N,w=I(W,s),h=I(H,s),z=-s*L,a=[],b=[];
      for(let i=0;i<=M;i++){const t=PI*i/M;a.push([w*pow(Math.cos(t),.72),30+(h-30)*pow(Math.sin(t),.8),z]);}
      const w2=w+5;for(const [x,y] of [[-w2+3,1],[-w2,7],[-w2,30],[-w2+4,34],[0,34],[w2-4,34],[w2,30],[w2,7],[w2-3,1],[0,0],[-w2+3,1]])b.push([x,y+(s>.86?(s-.86)*60:0),z]);
      upper.push(a);base.push(b);}
    mk(upper,up);mk(base,sole);
    // Laces across the instep.
    for(let i=0;i<5;i++){const s=.40+i*.055,h=I(H,s),l=new T.Mesh(new T.CapsuleGeometry(3.2,54-i*4,4,10),sole);l.rotation.z=PI/2;l.position.set(0,h+1.5,-s*L);g.add(l);}
    const leg=[];for(let j=0;j<=16;j++){const t=j/16,r0=58+22*t+2.5*Math.sin(j*1.9),c=V(0,104+t*560,-70+t*70),a=[];for(let i=0;i<=26;i++){const q=2*PI*i/26;a.push([c.x+r0*Math.cos(q),c.y+r0*.32*Math.sin(q)*.3,c.z+(r0+8)*Math.sin(q)]);}leg.push(a);}
    mk(leg,cloth);g.userData.pickLabel='Your foot';return g;
  }
  // ---- a towel on its own, for parts laid out beside the car
  const table=own('Towel');
  {
    const n=56,W=3200,geo=new T.PlaneGeometry(W,W,n,n);geo.rotateX(-PI/2);const p=geo.attributes.position,uv=geo.attributes.uv;
    for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,-3+2.2*Math.sin(x*.013+z*.006)+1.6*Math.sin(z*.021-x*.004));uv.setXY(i,x/52,z/52);}
    geo.computeVertexNormals();const m=new T.Mesh(geo,K.towel.children[0].material);m.receiveShadow=true;m.userData.pickLabel='Thick towel';table.add(m);
  }
  // Only the listed groups stay in view, on the towel.
  const hidden=[];
  function stage(...keep){
    const stay=new Set([table,...keep]);
    for(const g of [...new Set([...model.children,cabin])]){
      let has=stay.has(g);if(!has)for(const k of stay){for(let q=k;q;q=q.parent)if(q===g){has=true;break}}
      if(!has&&g.visible&&!g.isLight&&g!==K.lamp){hidden.push(g);g.visible=false;}
    }
    for(const g of keep)g.visible=true;table.visible=true;
  }
  function reset(){
    for(const g of hidden)g.visible=true;hidden.length=0;
    for(const p of parts)p.visible=false;for(const l of LEADS)l.plug.visible=false;for(const h of handList)h.visible=false;for(const w of washes)w(0);
    old.visible=false;ghost(0);show(null);lean.rotation.x=0;
  }
  return {J,SC,pages,road,shoe,unit,mm,frame,screen,lean,ears,unitPose,ghost,show,area,old,box,boxIn,BOX,boxPose,ribbon,layRibbon,wing,WING,wingPose,LEADS,leads,deepen,
    hand,take,faces,wash,table,stage,reset,HOME,TILT,UP,own,mix};
}
