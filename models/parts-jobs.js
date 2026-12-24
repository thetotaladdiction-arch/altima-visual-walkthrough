// Lessons with the new parts on the table and at the plugs:
// layout, kit, computer, mount, main, antenna, usb.
// Everything follows from progress alone: five equal beats, t = progress * 5.
import {joyingParts,SCREEN_ON_FRAME,BOX_Z} from './joying.js?v=61';
import {makeParts} from './cabin-parts.js?v=61';
import {makeHand} from './hand.js?v=61';
const PI=Math.PI,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const ease=(a,b,t)=>{const r=clamp((t-a)/(b-a));return r*r*(3-2*r);};
const mix=(a,b,f)=>a+(b-a)*f;
export async function makePartsJob(T,id,makeDash){
  const J=joyingParts(T),{V,M}=J,root=new T.Group();
  root.name='New parts';
  // Millimetres on the table. The towel surface is y=0.
  const bench=J.group(root);bench.scale.setScalar(.01);bench.name='Work table';

  // ---------- light on a part
  const lampVS='varying vec3 vN,vP;void main(){vec4 q=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vP=-q.xyz;gl_Position=projectionMatrix*q;}';
  const lampFS='uniform float k;uniform vec3 tint;varying vec3 vN,vP;void main(){float f=1.-abs(dot(normalize(vN),normalize(vP)));gl_FragColor=vec4(tint,k*(.1+.8*pow(f,1.5)));}';
  function lamp(target,label){
    const mat=new T.ShaderMaterial({uniforms:{k:{value:0},tint:{value:new T.Color(0x2fe6c4)}},vertexShader:lampVS,fragmentShader:lampFS,transparent:true,depthWrite:false,
      polygonOffset:true,polygonOffsetFactor:-1.5,polygonOffsetUnits:-3,side:T.FrontSide});
    const skins=[],list=[];
    for(const o of [target].flat())o.traverse(m=>{if(m.isMesh&&!m.isInstancedMesh&&!m.userData.skin&&!m.material.transparent&&m.material.visible!==false)list.push(m);});
    for(const m of list){
      let geo=m.geometry;
      if(label){
        const ranges=(m.userData.pickFaceRanges||[]).filter(r=>[label].flat().includes(r.label));
        if(!ranges.length){if(![label].flat().includes(m.userData.pickLabel))continue;}
        else{
          const n=ranges.reduce((s,r)=>s+r.count*9,0),pos=new Float32Array(n),nor=new Float32Array(n);let at=0;
          const ix=m.geometry.index,P=m.geometry.attributes.position,Q=m.geometry.attributes.normal;
          if(ix)for(const r of ranges)for(let i=r.start*3;i<(r.start+r.count)*3;i++,at+=3){const j=ix.getX(i);pos[at]=P.getX(j);pos[at+1]=P.getY(j);pos[at+2]=P.getZ(j);nor[at]=Q.getX(j);nor[at+1]=Q.getY(j);nor[at+2]=Q.getZ(j);}
          else for(const r of ranges){pos.set(m.geometry.attributes.position.array.subarray(r.start*9,(r.start+r.count)*9),at);nor.set(m.geometry.attributes.normal.array.subarray(r.start*9,(r.start+r.count)*9),at);at+=r.count*9;}
          geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('normal',new T.BufferAttribute(nor,3));
        }
      }
      const s=new T.Mesh(geo,mat);s.userData.skin=s.userData.pickIgnore=true;s.renderOrder=3;s.frustumCulled=m.frustumCulled;s.visible=false;m.add(s);skins.push(s);
    }
    return k=>{mat.uniforms.k.value=k;for(const s of skins)s.visible=k>.004;};
  }
  // A soft pane of light on a flat side.
  function pane(parent,w,h,p){
    const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:0x2fe6c4,transparent:true,opacity:0,depthWrite:false,toneMapped:false,side:T.DoubleSide}));
    m.userData.pickIgnore=true;m.castShadow=m.receiveShadow=false;m.renderOrder=4;parent.add(put(m,p));
    return k=>{m.material.opacity=k*.6;m.visible=k>.004;};
  }
  // A light that rises, breathes once and goes out again between a and b.
  const pulse=(t,a,b,top=.85)=>t<=a||t>=b?0:top*ease(a,a+.09,t)*(1-ease(b-.09,b,t))*(.8+.2*Math.cos((t-a)*13));

  // ---------- short live labels, the same look as in cabin-jobs.js
  const list=[],pills=[];let layer=null;
  function note(text,anchor,{dx=0,dy=-52}={}){const n={text,anchor,dx,dy,k:0};list.push(n);return k=>{n.k=k;};}
  const at=V();
  function notes(host,camera,turned){
    if(!layer){
      layer=document.createElement('div');layer.className='jobNotes';layer.setAttribute('aria-hidden','true');
      layer.style.cssText='position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2';
      for(let i=0;i<3;i++){
        const line=document.createElement('i'),dot=document.createElement('b'),tag=document.createElement('span');
        line.style.cssText='position:absolute;left:0;top:0;height:1.5px;background:#ffffffd9;transform-origin:0 50%;box-shadow:0 0 2px #000a';
        dot.style.cssText='position:absolute;width:7px;height:7px;margin:-3.5px;border-radius:50%;background:#fff;box-shadow:0 0 0 2px #0a0c0eb0';
        tag.style.cssText='position:absolute;transform:translate(-50%,-50%);white-space:nowrap;background:#0f1214e6;color:#fff;font:600 14px/1.2 "DM Sans Var",system-ui,sans-serif;padding:6px 10px;border-radius:9px;box-shadow:0 1px 6px #0007';
        layer.append(line,dot,tag);pills.push({line,dot,tag});
      }
      host.append(layer);
    }else if(layer.parentNode!==host)host.append(layer);
    const W=host.clientWidth,H=host.clientHeight,k=clamp(W/520,1,1.35),placed=[];let i=0;
    if(!turned)for(const n of list){
      if(n.k<.02||i>=pills.length)continue;
      let v=n.anchor;while(v?.visible)v=v.parent;if(v)continue;
      n.anchor.getWorldPosition(at).project(camera);
      if(Math.abs(at.x)>.99||Math.abs(at.y)>.99||at.z>1)continue;
      const p=pills[i++],x=(at.x+1)*W/2,y=(1-at.y)*H/2;
      for(const e of [p.line,p.dot,p.tag]){e.style.display='';e.style.opacity=String(n.k);}
      p.dot.style.left=x+'px';p.dot.style.top=y+'px';
      if(!n.text){p.line.style.display=p.tag.style.display='none';continue;}
      if(p.tag.textContent!==n.text)p.tag.textContent=n.text;
      const w=p.tag.offsetWidth,h=p.tag.offsetHeight,X=clamp(x+n.dx*k,w/2+8,W-w/2-8);let Y=clamp(y+n.dy*k,60,H-74);
      for(const q of placed)if(Math.abs(q.X-X)<(q.w+w)/2+6&&Math.abs(q.Y-Y)<h+6)Y=clamp(q.Y+(Y<q.Y?-1:1)*(h+7),60,H-74);
      placed.push({X,Y,w});
      p.tag.style.left=X+'px';p.tag.style.top=Y+'px';
      p.line.style.left=x+'px';p.line.style.top=y+'px';p.line.style.width=Math.hypot(X-x,Y-y)+'px';p.line.style.transform='rotate('+Math.atan2(Y-y,X-x)+'rad)';
    }
    for(;i<pills.length;i++)for(const e of [pills[i].line,pills[i].dot,pills[i].tag])e.style.display='none';
  }
  const show=(t,a,b)=>ease(a,a+.07,t)*(1-ease(b-.06,b,t));
  const spot=(parent,x,y,z)=>{const o=new T.Object3D();o.position.set(x,y,z);parent.add(o);return o;};

  // ---------- posing
  const E=new T.Euler();
  const put=(o,p)=>{o.position.set(p[0],p[1],p[2]);o.rotation.set(p[3]||0,p[4]||0,p[5]||0);return o;};
  const between=(a,b,f)=>a.map((v,i)=>mix(v,b[i]??0,f));
  // keys: [[t,pose],...]. lift raises the middle of each move.
  function follow(o,keys,t,lift=0){
    let i=0;while(i<keys.length-2&&t>keys[i+1][0])i++;
    const [a,A]=keys[i],[b,B]=keys[i+1]||keys[i],f=ease(a,b,t),p=between([...A,0,0,0].slice(0,6),[...B,0,0,0].slice(0,6),f);
    p[1]+=lift*Math.sin(PI*f);return put(o,p);
  }
  // Camera shots: {to,on:'bench'|'dash',keys:[[t,[turn,tilt,x,y,z,height,width]],...]}
  // Lengths in the units of what is shown (mm on the table).
  let shots=[],dash=null;
  function shotAt(t){return shots.find(s=>t<s.to)||shots.at(-1);}
  function jobView(p){
    const t=clamp(p)*5,s=shotAt(t),k=s.keys;let i=0;
    while(i<k.length-2&&t>k[i+1][0])i++;
    const [a,A]=k[i],[b,B]=k[i+1]||k[i],q=between(A,B,k.length>1?ease(a,b,t):0);
    return [q[0],q[1],q[2]*.01,q[3]*.01,q[4]*.01,q[5]*.01,q[6]*.01];
  }

  // ---------- table, towel, box
  function tableTop({w=1700,d=1200,z=-120}={}){
    const wood=J.canvas(1024,1024,(c,W,H)=>{
      c.fillStyle='#8d6a48';c.fillRect(0,0,W,H);let s=11;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
      for(let b=0;b<6;b++){
        const y0=b*H/6,h=H/6,l=(rnd()-.5)*16;c.fillStyle=`rgba(${l>0?255:0},${l>0?226:0},${l>0?180:0},${Math.abs(l)/130})`;c.fillRect(0,y0,W,h);
        for(let i=0;i<120;i++){const y=y0+rnd()*h,a=rnd()*7,f=rnd()*6;c.strokeStyle=`rgba(${rnd()>.55?'52,32,17':'205,166,118'},${.05+rnd()*.13})`;c.lineWidth=.6+rnd()*1.8;c.beginPath();for(let x=0;x<=W;x+=32)c.lineTo(x,y+Math.sin(x*.004+f)*a);c.stroke();}
        c.fillStyle='rgba(28,16,8,.6)';c.fillRect(0,y0,W,1.6);
      }
    });
    if(wood){wood.wrapS=wood.wrapT=T.RepeatWrapping;wood.repeat.set(1/900,1/900);}
    const m=J.slab(bench,J.rr(w,d,34),32,new T.MeshStandardMaterial({map:wood,roughness:.56}),0,3,'Table',[],3);
    m.geometry.rotateX(-PI/2);m.position.set(0,-5-32+3,z);m.userData.still=true;return m;
  }
  function cloth(w,d,x=0,z=0,name='Towel',parent=bench,tint='#6f8492'){
    const nx=96,nz=72,geo=new T.PlaneGeometry(w,d,nx,nz);geo.rotateX(-PI/2);
    const p=geo.attributes.position;
    for(let i=0;i<p.count;i++){
      const X=p.getX(i),Z=p.getZ(i),e=Math.min(w/2-Math.abs(X),d/2-Math.abs(Z)),k=clamp(1-e/70);
      const drop=e<5?4.6*(1-Math.sqrt(1-(1-e/5)**2)):0;
      p.setY(i,-drop+k*(e>3?1:0)*(.9*Math.sin(X*.05+Z*.02)*Math.sin(Z*.043)+.5*Math.sin(X*.013)));
      p.setX(i,X+1.6*Math.sin(Z*.021)*k);p.setZ(i,Z+1.6*Math.sin(X*.017)*k);
    }
    geo.computeVertexNormals();
    const map=J.canvas(1024,Math.round(1024*d/w),(c,W,H)=>{
      c.fillStyle=tint;c.fillRect(0,0,W,H);let s=5;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
      for(let i=0;i<26000;i++){const a=rnd();c.fillStyle=a>.5?'rgba(255,255,255,.07)':'rgba(18,28,38,.09)';c.fillRect(rnd()*W,rnd()*H,1+rnd()*2.4,1+rnd()*1.6);}
      c.strokeStyle='rgba(30,44,56,.32)';c.lineWidth=2;c.strokeRect(15,15,W-30,H-30);c.setLineDash([5,4]);c.strokeStyle='rgba(235,242,247,.5)';c.lineWidth=1.6;c.strokeRect(11,11,W-22,H-22);
    });
    const nap=J.grain(128,1,110);if(nap)nap.repeat.set(w/70,d/70);
    const m=J.mesh(parent,geo,new T.MeshStandardMaterial({map,bumpMap:nap,bumpScale:1.5,roughness:.96}),x,0,z,name);m.userData.still=true;return m;
  }
  // A plain folded cloth used as a rest under the radio box.
  function pad(w,h,d,name='Folded cloth'){
    const g=J.group(null,name),mat=new T.MeshStandardMaterial({color:0x74889a,roughness:.95,bumpMap:J.grain(128,20,110),bumpScale:.9});
    const n=Math.max(2,Math.round(h/11));for(let i=0;i<n;i++){const b=J.block(g,w-(i%2)*3,h/n-.3,d-(i%2)*2,mat,(i%2)*1.2,h/n*(i+.5),0,h/n*.4,name,h/n*.3);b.userData.pickLabel=name;}
    return J.bake(g);
  }
  function carton(){
    const g=J.group(null,'Shipping box'),card=J.std(0xb08a5e,.86),dark=J.std(0x8d6c47,.9),W=430,H=165,D=300,t=4;
    for(const s of [-1,1]){J.block(g,W,H,t,card,0,H/2,s*D/2,1);J.block(g,t,H,D,card,s*W/2,H/2,0,1);
      const f=J.block(g,W,150,3,s>0?card:dark,0,H,s*(D/2+1),1);f.geometry.translate(0,75,0);f.rotation.x=s*2.15;
      const e=J.block(g,3,120,D-6,card,s*(W/2+1),H,0,1);e.geometry.translate(0,60,0);e.rotation.z=-s*2.3;}
    J.block(g,W-6,3,D-6,dark,0,2,0,1);
    const tape=J.block(g,W+3,50,.6,J.std(0xc9a878,.4),0,H-26,D/2+2.3,.2);tape.scale.x=.22;tape.position.x=-W/2+49;
    return J.bake(g);
  }
  function phone(){
    const g=J.moving(J.group(null,'Your phone'));
    J.block(g,75,156,8.4,J.std(0x2a2d33,.32,.55),0,0,0,10,'Your phone',1.6);
    J.slab(g,J.rr(71.5,152.5,8.6),.5,M.glass,4.5,.2,'Your phone');
    const make=flash=>J.canvas(512,1100,(c,W,H)=>{
      c.fillStyle='#0b0d10';c.fillRect(0,0,W,H);c.save();c.beginPath();c.rect(0,130,W,690);c.clip();
      c.fillStyle='#8ea1b0';c.fillRect(0,130,W,690);for(let i=0;i<900;i++){c.fillStyle=i%2?'rgba(255,255,255,.09)':'rgba(20,30,40,.1)';c.fillRect((i*97)%W,130+(i*57)%690,4,3);}
      c.translate(W/2,470);c.rotate(-.06);c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=26;c.shadowOffsetY=14;c.fillStyle='#ece9df';c.beginPath();c.roundRect(-205,-150,410,300,18);c.fill();c.shadowColor='transparent';
      c.fillStyle='#d9d5c9';c.fillRect(-205,96,410,20);c.fillStyle='#fbf8ec';c.fillRect(-150,-96,300,158);c.strokeStyle='rgba(120,110,90,.4)';c.lineWidth=2;c.strokeRect(-150,-96,300,158);c.restore();
      c.strokeStyle='#f6d65c';c.lineWidth=5;for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,1]]){c.beginPath();c.moveTo(W/2+x*180,470+y*76);c.lineTo(W/2+x*180,470+y*120);c.lineTo(W/2+x*132,470+y*120);c.stroke();}
      c.fillStyle='#f4f6f7';c.beginPath();c.arc(W/2,950,56,0,PI*2);c.fill();c.strokeStyle='#0b0d10';c.lineWidth=5;c.beginPath();c.arc(W/2,950,46,0,PI*2);c.stroke();
      if(flash){c.fillStyle='rgba(255,255,255,.86)';c.fillRect(0,130,W,690);}
    });
    const a=make(false),b=make(true),mat=new T.MeshBasicMaterial({map:a,toneMapped:false});
    const face=J.mesh(g,new T.PlaneGeometry(68,146),mat,0,0,4.6,'Your phone');face.userData.still=true;
    J.bake(g);g.userData.flash=on=>{mat.map=on&&b?b:a;};return g;
  }
  function ruler(l=300){
    const g=J.group(null,'Ruler');J.block(g,l,1.6,30,J.std(0xd9c26a,.44),0,.8,0,.6,'Ruler');
    const m=J.decal(g,l,30,6,(c,W,H)=>{c.fillStyle='#2b2513';for(let i=0;i<=l;i++){const h=i%10===0?.44:i%5===0?.32:.2;c.fillRect(i/l*W-1,0,i%10===0?3:1.8,H*h);}
      for(let i=0;i<=l/25.4*8;i++){const x=i*25.4/8,h=i%8===0?.4:i%4===0?.28:.17;c.fillRect(x/l*W-1,H*(1-h),i%8===0?3:1.8,H*h);}},0,0,0,'Ruler');
    m.geometry.rotateX(-PI/2);m.position.y=1.72;return g;
  }

  // ---------- the assembled unit: frame, box, ribbon, screen
  function unit(parts={}){
    const g=J.group(null,''),frame=J.frame({bracket:false}),box=J.box(),ribbon=J.ribbon(),screen=J.screen();
    g.add(frame,box,ribbon,screen);
    box.position.z=BOX_Z;screen.position.z=SCREEN_ON_FRAME;
    const u={g,frame,box,ribbon,screen,
      // Ribbon from the box socket to a plug in the screen (or wherever screenEnd is).
      lay(via){
        const e=J.tail(ribbon.userData.boxEnd,ribbon),f=J.tail(ribbon.userData.screenEnd,ribbon);
        ribbon.userData.run([{p:e.p},{p:e.p.clone().addScaledVector(e.d,7)},...(via||[]).map(p=>({p})),{p:f.p.clone().addScaledVector(f.d,7)},{p:f.p}]);
      },
      joined(){
        J.seat(ribbon.userData.boxEnd,box.userData.socket,-5);J.latch(box,0);
        J.seat(ribbon.userData.screenEnd,screen.userData.socket,-5);J.latch(screen,0);u.lay([V(-8,-9,-12),V(-3,-4,-6)]);
      }};
    return u;
  }

  // The box stands on the towel behind the upright frame. Only the flat cable
  // joins them: what holds the box is a question for Joying.
  const APART=[0,-71.3,-75];
  function standApart(u,parent){
    const low=pad(250,14.4,46);parent.add(low);put(low,[0,.2,-24]);u.g.position.y=96.6;
    const sides=[-1,1].map(s=>pane(u.box,96,33,[s*89.5,-6,-52,0,s*PI/2]));
    const names=[note('Left side',spot(u.box,-89,-4,-52),{dx:26,dy:-64}),note('Right side',spot(u.box,89,-4,-52),{dx:-26,dy:-64})];
    // Free end hanging out of the slot.
    const hang=()=>{u.box.position.set(...APART);J.seat(u.ribbon.userData.boxEnd,u.box.userData.socket,-5);J.latch(u.box,0);
      put(u.ribbon.userData.screenEnd,[0,-27,50,1.05]);u.lay([V(-5,-62,-38),V(-1,-6,-17),V(0,-1,-4),V(0,-4,24)]);};
    // Both sides light up in turn while the view goes around the back.
    const both=(t,a)=>{sides[0](pulse(t,a+.1,a+.5));names[0](show(t,a+.12,a+.5));sides[1](pulse(t,a+.56,a+.98));names[1](show(t,a+.58,a+.98));};
    const view=a=>[[a,[-140,30,-4,48,-112,250,320]],[a+.4,[-136,28,-10,40,-116,215,285]],[a+.64,[-222,28,10,40,-116,215,285]],[a+1,[-224,28,10,40,-116,205,275]]];
    return {low,hang,both,view};
  }

  // =====================================================================
  const jobs={};
  // The whole kit at rest on the towel: [x,y,z,turnX,turnY,turnZ].
  const REST={
    box:[-215,25.3,-178,0,.05,0],frame:[-200,61,82,-PI/2,0,.02],cover:[158,22.5,-168,0,-.05,0],screen:[165,27.4,28,-PI/2,0,-.02],
  };
  function harnessAtRest(h,x=0,z=0,s=1){
    const u=h.userData;
    put(u.wide,[x-322,12,z+178,0,-1.42]);put(u.small,[x-316,10,z+236,0,-1.72]);put(u.case,[x-168,8.2,z+206,0,-PI/2]);
    put(u.power,[x-22,8.2,z+190,0,1.5]);put(u.yellow,[x-26,7,z+240,0,1.28]);put(u.blue,[x-78,2.4,z+272,0,1.1]);u.lay({floor:0});
  }
  function coil(c,r,turns,phase=0){const v=[];const n=Math.round(turns*7);for(let i=0;i<=n;i++){const a=phase+i/n*turns*PI*2;v.push(V(c[0]+Math.cos(a)*(r-i*.35),2.4+(i/n)*4.6*turns,c[1]+Math.sin(a)*(r-i*.35)));}return v;}
  function smallParts(parent){
    const s={},g=J.group(parent);s.g=g;
    s.screws=J.group(g,'Small screws');for(let i=0;i<8;i++){const q=J.screw();put(q,[44+(i%4)*13+(i>3?5:0),2.9,166+(i>3?13:0)+(i%3)*2,PI/2,0,i]);s.screws.add(q);}
    s.gps=J.gps();g.add(s.gps);put(s.gps.userData.puck,[72,6.6,236,0,.2]);put(s.gps.userData.plug,[118,4.7,282,0,.5]);s.gps.userData.lay({floor:0});
    s.strips=[];['Wi-Fi antenna','Wi-Fi antenna','4G antenna','4G antenna'].forEach((n,i)=>{const a=J.smaLead(n);g.add(a);put(a.userData.bar,[288,2.7,166+i*21,0,PI]);put(a.userData.plug,[182,4.7,168+i*21,0,-1.5]);a.userData.lay({floor:0,slack:.3});s.strips.push(a);});
    s.mic=J.mic();g.add(s.mic);put(s.mic.userData.head,[166,11,262,0,.3]);put(s.mic.userData.plug,[190,4.2,300,0,.9]);s.mic.userData.tape.visible=false;s.mic.userData.lay({floor:0});
    s.usb=[0,1].map(i=>{const a=J.usbLead('USB cable'),x=252+i*76,z=283;g.add(a);put(a.userData.plug,[x-14,4.4,z+46,0,-.35+i*.2]);put(a.userData.end,[x+22,5.2,z+38,0,.42]);
      a.userData.lead.userData.run([...J.drape(J.tail(a.userData.plug,a),J.tail(a.userData.end,a),{floor:0,r:2.3,via:coil([x,z-4],24,2.2,2.2)})]);return a;});
    return s;
  }
  function kitSet(){
    tableTop();cloth(860,700,0,30);
    const k={box:J.box(),frame:J.frame({bracket:false}),cover:J.cover(),screen:J.screen(),ribbon:J.ribbon(),harness:J.harness('Harness')};
    for(const n of ['box','frame','cover','screen'])bench.add(put(k[n],REST[n]));
    k.boxSet=J.group(bench);k.boxSet.add(k.box,k.ribbon);bench.add(k.harness);
    J.latch(k.box,0);J.latch(k.screen,.0);
    // The loose end of the flat cable lies on the towel in front of the box.
    J.seat(k.ribbon.userData.boxEnd,k.box.userData.socket,-5);
    put(k.ribbon.userData.screenEnd,[-226,3.6,-36,0,.06]);
    const e=J.tail(k.ribbon.userData.boxEnd,k.ribbon),f=J.tail(k.ribbon.userData.screenEnd,k.ribbon);
    k.ribbon.userData.run([{p:e.p},{p:e.p.clone().addScaledVector(e.d,16)},{p:V(-224,3,-118)},{p:V(-225,1.2,-86)},{p:f.p.clone().addScaledVector(f.d,14)},{p:f.p}]);
    harnessAtRest(k.harness);
    k.small=smallParts(bench);
    return k;
  }

  // ---------- 1. Count the parts
  jobs.layout=()=>{
    const k=kitSet(),L={screen:lamp(k.screen),box:lamp(k.boxSet),frame:lamp(k.frame),cover:lamp(k.cover),harness:lamp(k.harness)};
    const carts=carton();put(carts,[40,-5,-520,0,.1]);bench.add(carts);
    const bits=[[k.small.screws],[k.small.gps,...k.small.strips],[k.small.mic],k.small.usb].map(g=>lamp(g));
    const N=[note('Screen',spot(k.screen,0,40,0),{dy:-46}),note('Radio box',spot(k.box,30,25,-60),{dy:-50}),note('Fan',spot(k.box,-29,26,-36),{dx:-70,dy:-40}),
      note('Frame',spot(k.frame,0,72,0),{dy:-40}),note('Winged cover',spot(k.cover,0,52,-60),{dy:-44}),
      note('To your car',spot(k.harness.userData.wide,0,14,4),{dy:-46}),note('To the radio box',spot(k.harness.userData.power,0,8,4),{dy:-46}),
      note('Screws',spot(k.small.g,66,6,174),{dy:-44}),note('Antennas',spot(k.small.g,286,6,196),{dy:-54}),note('Microphone',spot(k.small.mic.userData.head,0,5,0),{dy:-50}),note('USB cables',spot(k.small.g,290,10,280),{dy:-48})];
    const order=[k.boxSet,k.cover,k.frame,k.screen,k.harness,k.small.g],base=order.map(o=>o.position.y);
    // A light that runs along the harness from the car end to the box end.
    const run=k.harness.userData,stops=[[run.wide,run.small,run.trunks[0],run.trunks[1]],[run.case],[run.trunks[2],run.trunks[3],run.power,run.yellow]].map(g=>lamp(g));
    shots=[{to:5,keys:[[0,[0,54,0,20,20,640,880]],[.8,[-3,50,0,20,20,620,860]],[1,[-3,50,0,20,20,620,860]],[1.12,[8,40,165,25,30,250,360]],[1.48,[4,38,165,25,30,240,350]],[1.62,[-14,36,-212,20,-150,200,290]],[2,[-20,38,-212,20,-140,205,295]],
      [2.14,[-10,44,-200,50,80,230,330]],[2.48,[-4,40,-200,55,80,225,325]],[2.62,[10,28,158,45,-180,190,400]],[3,[16,30,158,45,-180,190,395]],
      [3.14,[-6,46,-172,10,206,215,390]],[3.55,[-3,44,-172,10,206,205,385]],[4,[2,44,-172,10,206,205,385]],[4.12,[0,52,206,5,240,225,372]],[5,[4,49,206,5,240,215,362]]]}];
    return {update(t){
      order.forEach((o,i)=>{const a=.08+i*.12,f=ease(a,a+.2,t);o.visible=t>a;o.position.y=base[i]+(1-f)*(1-f)*150;});
      L.screen(pulse(t,1.1,1.5));L.box(pulse(t,1.62,2));L.frame(pulse(t,2.1,2.46,.7));L.cover(pulse(t,2.62,2.98,.7));
      const turn=(a,b)=>Math.sin(PI*2*clamp((t-a)/(b-a)))*Math.sin(PI*clamp((t-a)/(b-a)));
      k.frame.position.y=base[2]+34*Math.sin(PI*clamp((t-2.12)/.36))+(1-ease(.32,.52,t))**2*150*(t<.6);k.frame.rotation.set(-PI/2+.42*Math.sin(PI*clamp((t-2.12)/.36)),0,.02+.2*turn(2.12,2.48));
      k.cover.position.y=base[1]+26*Math.sin(PI*clamp((t-2.62)/.34))+(1-ease(.2,.4,t))**2*150*(t<.6);k.cover.rotation.y=-.05+.4*turn(2.62,2.96);
      stops[0](pulse(t,3.12,3.48));stops[1](pulse(t,3.4,3.7));stops[2](pulse(t,3.62,3.98));
      bits.forEach((b,i)=>b(pulse(t,4.12+i*.2,4.36+i*.2)));
      N[0](show(t,1.12,1.48));N[1](show(t,1.64,1.98));N[2](show(t,1.7,1.98));N[3](show(t,2.12,2.46));N[4](show(t,2.64,2.97));
      N[5](show(t,3.14,3.96));N[6](show(t,3.3,3.96));
      for(let i=0;i<4;i++)N[7+i](show(t,4.12+i*.2,4.36+i*.2));
    }};
  };

  // A flat ring that marks a place on a part.
  function halo(parent,r,x,y,z,axis='y'){
    const m=new T.Mesh(new T.RingGeometry(r*.72,r,40),new T.MeshBasicMaterial({color:0x2fe6c4,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));
    if(axis==='y')m.rotation.x=-PI/2;m.position.set(x,y,z);m.userData.pickIgnore=true;m.renderOrder=4;m.visible=false;parent.add(m);
    return k=>{m.material.opacity=k;m.visible=k>.01;m.scale.setScalar(1.35-.35*Math.min(1,k));};
  }
  // Leads of the car's own plugs run out of the picture.
  const hush=(...o)=>o.forEach(x=>{x.visible=false;});

  // ---------- 2. Check the fit before you start
  jobs.kit=()=>{
    const go=car.kit(),k=kitSet(),set=bench.children.slice(1),carts=carton();put(carts,[-40,-5,-505,0,-.08]);bench.add(carts);set.push(carts);
    const stand=J.group(bench),towel=cloth(620,520,0,0,'Towel',stand),u=unit();stand.add(u.g);hush(u.screen);
    const apart=standApart(u,stand),box=lamp(u.box),avm=lamp(u.box,'AVM360 socket');
    const plug=J.harness('Harness'),h=plug.userData;stand.add(plug);
    const rule=ruler(300);stand.add(rule);
    // Length marks beside the ruler: box and plug, then one inch more.
    const mark=(z0,z1,color)=>{const g=J.group(stand),m=new T.MeshBasicMaterial({color,toneMapped:false});g.userData.pickIgnore=true;const a=new T.Mesh(new T.BoxGeometry(1.6,1.2,1),m);g.add(a);const e=[0,1].map(()=>{const b=new T.Mesh(new T.BoxGeometry(16,1.2,1.6),m);g.add(b);return b;});
      return f=>{const l=(z1-z0)*f;g.visible=f>.01;a.scale.z=Math.max(.01,Math.abs(l));a.position.set(150,4,z0+l/2);e[0].position.set(150,4,z0);e[1].position.set(150,4,z0+l);};};
    const END=105+7+7+15,size=mark(0,-END,0x2fe6c4);
    const N=[note('Box with its plugs',spot(stand,150,5,-END*.5),{dx:56,dy:44}),note('AVM360',spot(u.box,76,5,-110),{dx:-4,dy:-74})];
    shots=[go.shot,
      {to:2,keys:apart.view(1)},
      {to:3,keys:[[2,[58,44,40,8,-90,270,350]],[3,[66,50,60,6,-96,245,330]]]},
      {to:4,keys:[[3,[166,17,0,24,-100,150,232]],[3.4,[170,14,28,30,-108,110,176]],[4,[174,12,32,30,-108,104,168]]]},
      {to:5,keys:[[4,[-10,44,10,10,-60,640,900]],[5,[8,42,10,10,-70,620,880]]]}];
    return {update(t){
      go.update(t);const two=t<2,three=t>=2&&t<3;
      for(const o of set)o.visible=t>=4;stand.visible=t<4;
      u.frame.visible=u.ribbon.visible=apart.low.visible=two;u.g.position.y=two?96.6:25.2;
      if(two)apart.hang();else u.box.position.set(0,0,0);apart.both(t,1);
      plug.visible=rule.visible=three;
      if(three){
        J.seat(h.power,u.box.userData.sockets.power,7);put(h.case,[-20,8.2,-300,0,PI]);
        for(const o of [h.wide,h.small,h.yellow,h.blue])put(o,[-20+(o===h.small?60:0),12,-430]);h.lay({floor:0});
      }
      put(rule,[132,0,-150,0,PI/2]);
      size(three?ease(2.2,2.7,t):0);box(pulse(t,2.05,2.3,.5));N[0](show(t,2.4,2.98));
      avm(pulse(t,3.2,3.98));N[1](show(t,3.24,3.98));
    }};
  };

  // ---------- 3. Find the right harness
  jobs.computer=()=>{
    tableTop();cloth(860,700,0,0);
    const A=J.harness('Harness for the 8-inch radio'),B=J.harness('Second harness'),a=A.userData,b=B.userData;
    bench.add(A,B);harnessAtRest(A,150,-290);harnessAtRest(B,150,-130);
    const ant=J.antennaAdapter(),sq=J.squareAdapter(),v=ant.userData,q=sq.userData;bench.add(ant,sq);
    put(v.socket,[66,8.2,-196,0,-1.1]);put(v.plug,[176,6.4,-214,0,1.2]);put(v.blue,[142,2.4,-168,0,1.1]);v.lay({floor:0});
    put(q.socket,[216,9.4,-128,0,-.9]);put(q.plug,[300,5,-104,0,1.0]);q.lay({floor:0});
    const cell=phone();bench.add(cell);
    const LA=lamp([A]),LB=lamp([B]),lab=[lamp(a.wide,'Label on the white plug'),lamp(b.wide,'Label on the white plug'),lamp(a.case,'Label on the small box'),lamp(a.small,'Label on the white plug'),lamp(b.small,'Label on the white plug')];
    const tri=[lamp([ant]),lamp([a.yellow,a.trunks[3]]),lamp([sq])];
    // A clear bag with a write-on strip.
    const bag=J.group(bench,'Bag for the second harness'),film=new T.MeshPhysicalMaterial({color:0xeaf3f7,transparent:true,opacity:.2,roughness:.18,clearcoat:.7,side:T.DoubleSide,depthWrite:false});
    for(const s of [1,0]){
      const g=new T.PlaneGeometry(390,190,30,16);g.rotateX(-PI/2);const p=g.attributes.position;
      for(let i=0;i<p.count;i++){const x=p.getX(i)/195,z=p.getZ(i)/95,e=Math.pow(Math.max(0,(1-Math.pow(Math.abs(z),3))*(x<0?1:1-Math.pow(x,4))),.6);p.setY(i,s?1.2+25*e+1.3*Math.sin(x*17+z*5)*e:.6);}
      g.computeVertexNormals();const m=J.mesh(bag,g,film,0,0,0,'Bag for the second harness');m.renderOrder=s?6:-1;m.userData.still=true;
    }
    J.block(bag,3,3,190,J.std(0x3b86d8,.4),-184,2,0,1);
    const strip=J.decal(bag,96,46,6.25,(c,W,H)=>{c.fillStyle='rgba(250,250,246,.96)';c.beginPath();c.roundRect(4,4,W-8,H-8,16);c.fill();c.strokeStyle='#1b1e22';c.lineWidth=20;c.lineCap=c.lineJoin='round';
      const l=p=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();};l([[158,212],[164,78],[250,214],[258,76]]);c.beginPath();c.ellipse(378,146,56,70,.1,0,PI*2);c.stroke();},0,0,0,'Bag for the second harness');
    strip.geometry.rotateX(-PI/2);strip.position.set(-96,27.6,-52);strip.renderOrder=8;
    const N=[note('Harness 1',spot(a.case,0,9,0),{dy:-54}),note('Harness 2',spot(b.case,0,9,0),{dy:-54}),note('Label',spot(a.wide,0,13,-2),{dx:44,dy:-48}),note('Same place',spot(b.wide,0,13,-2),{dx:44,dy:-48}),
      note('Antenna adapter',spot(v.socket,0,10,2),{dx:-6,dy:-50}),note('Yellow camera plug',spot(a.yellow,0,7,-8),{dy:48}),note('Square USB adapter',spot(q.socket,0,10,4),{dy:-50})];
    shots=[{to:1,keys:[[0,[-8,48,-20,8,0,430,430]],[.12,[-8,46,-20,8,-10,410,420]],[.38,[-6,42,-20,8,-72,250,385]],[.55,[-6,42,-20,8,-72,250,385]],[.8,[4,42,-20,8,84,250,385]],[1,[4,42,-20,8,84,248,382]]]},
      {to:2,keys:[[1,[-14,48,-168,12,-98,110,140]],[1.44,[-10,46,-168,12,-98,100,128]],[1.6,[-10,46,-168,12,62,104,132]],[2,[-6,46,-168,12,62,100,128]]]},
      {to:3,keys:[[2,[-6,42,-140,30,-88,190,250]],[2.5,[-4,40,-140,30,-88,180,240]],[2.66,[-2,40,-8,28,-66,180,240]],[3,[0,40,-8,28,-66,175,236]]]},
      {to:4,keys:[[3,[-10,46,168,6,-130,240,330]],[4,[4,44,172,6,-128,225,318]]]},
      {to:5,keys:[[4,[-4,46,70,6,56,300,470]],[4.6,[0,44,130,6,62,290,455]],[5,[4,44,120,6,40,300,470]]]}];
    return {update(t){
      LA(pulse(t,.36,.62,.6));LB(pulse(t,.76,.99,.6));N[0](show(t,.34,.62));N[1](show(t,.74,.99));
      lab[0](pulse(t,1.14,1.48));lab[3](pulse(t,1.14,1.48));lab[1](pulse(t,1.64,1.98));lab[4](pulse(t,1.64,1.98));N[2](show(t,1.12,1.48));N[3](show(t,1.64,1.98));
      cell.visible=t>=2&&t<3;
      // The phone comes in over the label, takes the picture, moves on.
      follow(cell,[[2.02,[-60,190,60,-.95,0,.05]],[2.22,[-128,86,-58,-.9,.04,.04]],[2.5,[-128,84,-60,-.9,.04,.04]],[2.72,[6,84,-36,-.9,-.02,-.02]],[3,[6,82,-38,-.9,-.02,-.02]]],t);
      cell.userData.flash((t>2.34&&t<2.385)||(t>2.83&&t<2.875));lab[2](pulse(t,2.7,2.98,.5));
      tri.forEach((l,i)=>l(pulse(t,3.06+i*.31,3.36+i*.31)));N[4](show(t,3.06,3.36));N[5](show(t,3.37,3.67));N[6](show(t,3.68,3.98));
      const into=ease(4.12,4.46,t),off=ease(4.68,4.97,t);
      bag.visible=t>=4;put(bag,[172+off*720,off*60,78]);
      B.position.set(into*196+off*720,off*60+into*2.2,0);strip.visible=t>4.5;strip.material.opacity=ease(4.5,4.6,t);
    }};
  };

  // ---------- 4. Put the new screen together
  jobs.mount=()=>{
    const go=car.mount();
    tableTop();cloth(760,620,0,0);
    const u=unit(),stand=J.group(bench);stand.add(u.g);const apart=standApart(u,stand);
    const F=u.frame,R=u.ribbon.userData,sw=lamp(u.box,'Tiny white switch'),sws=lamp(u.box.userData.slider);
    const lock=lamp(u.box.userData.latches),plugLamp=lamp(R.boxEnd),slot=lamp(F,'Middle plate of the frame'),socket=lamp(u.screen,'Flat cable socket'),hooks=lamp(u.screen,'Hook on the back of the screen');
    const press=[[-75,13],[75,13],[75,-13],[-75,-13]].map(([x,y])=>halo(u.screen,10,x,y,1,'z'));
    const N=[note('Toward the slot: CAN',spot(u.box,-72,-9.6,3),{dx:34,dy:-52}),note('Card slot',spot(u.box,-57.5,-14.4,.4),{dx:38,dy:46}),note('Side lock',spot(u.box,-41,-13,14),{dx:-34,dy:-50}),
      note('Through the slot',spot(F,24,0,-3),{dx:40,dy:-60}),note('Middle of its back',spot(u.screen,20,4,-12),{dx:20,dy:-58}),note('Push here',spot(u.screen,75,13,1),{dx:-30,dy:-56})];
    shots=[go.shot,
      {to:2,keys:[[1,[-20,26,0,26,-20,190,260]],[1.3,[-14,14,-56,14,0,58,74]],[2,[-10,12,-56,14,0,54,70]]]},
      {to:3,keys:[[2,[-34,34,-6,24,-50,170,230]],[2.42,[-30,32,-6,24,-56,140,196]],[2.6,[-28,26,0,78,10,240,320]],[2.8,[-26,22,0,92,20,240,320]],[3,[-20,20,0,92,20,220,304]]]},
      {to:4,keys:apart.view(3)},
      {to:5,keys:[[4,[118,30,0,96,48,270,330]],[4.34,[112,28,0,96,48,240,300]],[4.56,[64,18,0,96,24,270,350]],[4.7,[14,10,0,96,20,240,350]],[5,[6,8,0,96,20,232,340]]]}];
    return {update(t){
      go.update(t);const b=Math.floor(t);
      // The box alone for the switch, then on the towel behind the frame.
      stand.visible=b>0;apart.low.visible=b>1;
      if(b===1)u.box.position.set(0,0,0);else u.box.position.set(...APART);u.g.position.y=b===1?25.2:96.6;
      F.visible=b>1;u.ribbon.visible=b>1;u.screen.visible=b===4;F.position.set(0,0,0);
      const slide=ease(1.5,1.68,t);u.box.userData.slider.position.x=-1.4+2.8*(b>1?1:slide);
      sw(pulse(t,1.24,1.98,.5));sws(pulse(t,1.24,1.98,.9));N[0](show(t,1.36,1.98));N[1](show(t,1.36,1.7));
      if(b===2){
        const come=ease(2.08,2.32,t),shut=ease(2.34,2.44,t),up=ease(2.46,2.62,t),on=ease(2.52,2.82,t),droop=ease(2.84,2.98,t);
        J.seat(R.boxEnd,u.box.userData.socket,mix(62,-5,come));J.latch(u.box,1-shut);
        // The free end rises to the height of the slot and the frame comes over it.
        F.position.z=mix(300,0,on);F.visible=apart.low.visible=t>2.5;
        put(R.screenEnd,[mix(-9,0,up),mix(mix(-92.6,-1,up),-27,droop),mix(mix(mix(104,44,come),52,up),50,droop),mix(0,1.05,droop)]);
        if(up<=0)u.lay([V(-9,-89,mix(26,-30,come)),V(-9,-94,mix(62,2,come))]);
        else u.lay([V(mix(-9,-5,up),mix(-89,-62,up),mix(-30,-38,up)),V(mix(-9,-1,up),mix(-94,-6,up),mix(2,-17,up)),V(mix(-9,0,up),mix(-94,-1,up),mix(18,-4,up)),V(0,mix(mix(-93.5,-1,up),-4,droop),mix(28,24,up))]);
      }else if(b===3)apart.hang();
      plugLamp(pulse(t,2.04,2.32,.6));lock(pulse(t,2.32,2.52));slot(pulse(t,2.6,2.98,.5));N[2](show(t,2.33,2.52));N[3](show(t,2.8,2.99));
      apart.both(t,3);
      if(b===4){
        // Cable first, then the four hooks.
        const cable=ease(4.12,4.34,t),close=ease(4.42,4.62,t),S=u.screen;
        J.latch(u.box,0);J.seat(R.boxEnd,u.box.userData.socket,-5);
        const push=[0,1,2,3].reduce((s,i)=>s+ease(4.7+i*.06,4.74+i*.06,t)*.25,0);
        put(S,[0,mix(-6,0,close),mix(112,SCREEN_ON_FRAME+3-3*push,close),mix(-.34,0,close),0,0]);
        J.latch(S,1-ease(4.32,4.4,t));J.seat(R.screenEnd,S.userData.socket,mix(46,-5,cable));
        if(cable<1){const p=R.screenEnd.position,s=1-cable;p.y-=s*22;p.z+=s*2;R.screenEnd.rotateX(-s*.6);}
        u.lay([V(-5,-62,-38),V(-1,-6,-17),V(0,-1,-6),V(0,mix(-6,-3,close),mix(26,-2,close))]);
        press.forEach((r,i)=>r(show(t,4.68+i*.06,4.98)));
      }
      socket(pulse(t,4.04,4.36));hooks(pulse(t,4.38,4.62));N[4](show(t,4.06,4.38));N[5](show(t,4.68,4.98));
    }};
  };

  // ---------- the open dash, from the driver's seat
  // Units of the dash model: 1.58 per mm. Its radio and trim panel are out.
  const D=1.58,GLASS=[0,193,65,-.077]; // middle of the new screen in the dash
  function openDash({radio=false}={}){
    dash=makeDash(T,'job',null,true);const r=dash.rig;root.add(dash.root);
    dash.update('look',0,-1);r.cabin.visible=true;r.cap.visible=radio;r.stock.visible=radio;
    for(const b of r.bolts)b.visible=radio;
    for(const g of [r.harness,r.rest,r.displayRest,r.stockDeck,r.kitDeck,r.stackedFrame,r.panelTool,r.paper,r.comparison,r.shroud,r.bay,r.recess])g.visible=false;
    const set=J.group(r.model,'');set.scale.setScalar(D);
    const K=makeParts(T,r);K.hideAll();K.restLamp();
    return {r,set,K};
  }
  // Two gloved hands that hold a flat part of half width x by its edges.
  function hands(parent,x,y=-14){
    const R=makeHand(T),L=R.clone(true),g=J.group(parent);L.scale.x=-1;R.position.set(x,y,0);L.position.set(-x,y,0);g.add(R,L);return g;
  }
  const inDash=()=>({p:V(),d:V(0,.3,1).normalize()});
  // The new unit in its place, its middle a little below the glass.
  const HOME=[0,163/D,(65-SCREEN_ON_FRAME*D)/D,-.077],RAISE=19;
  // Plug with a start pose and a socket: f 0..1 brings it over and pushes it in.
  const qa=new T.Quaternion(),pa=V(),Eu=new T.Euler();
  function plugIn(plug,socket,rest,f,gap,far=46){
    const over=ease(0,.62,f),push=ease(.68,1,f);
    J.seat(plug,socket,mix(far,gap,push));pa.copy(plug.position);
    qa.setFromEuler(Eu.set(rest[3]||0,rest[4]||0,rest[5]||0));
    plug.quaternion.slerpQuaternions(qa,plug.quaternion.clone(),over);
    plug.position.set(mix(rest[0],pa.x,over),mix(rest[1],pa.y,over)+10*Math.sin(PI*over),mix(rest[2],pa.z,over));
  }
  // The unit on the towel with its back to you: sockets in front, fan side up.
  // The unit lies as in the car: face down on the towel, sockets up, fan side toward you.
  function backBench(){
    cloth(1100,900,0,20);const u=unit();bench.add(u.g);put(u.g,[0,24,0,PI/2]);u.joined();
    return {...u,S:u.box.userData.sockets};
  }
  // The harness with the car's two white plugs already in. The car leads run
  // off towards you.
  function wired(o={}){
    const h=J.harness('Harness for the 8-inch radio'),a=h.userData,car=J.carPlugs();bench.add(h,car.wide,car.small);
    put(a.case,o.case||[-240,8.2,60,0,PI+.08]);put(a.wide,[-292,12,-92,0,PI-.06]);put(a.small,[-214,10,-100,0,PI+.06]);
    put(a.power,[-118,8.2,152,0,PI+.35]);put(a.yellow,[-64,7,148,0,PI-.3]);put(a.blue,[28,2.4,168,0,PI-.7]);
    for(const [p,c] of [[a.wide,car.wide],[a.small,car.small]]){const s=spot(p,0,0,17);J.seat(c,s,0);c.userData.lead({p:V(c.position.x*.8,4,-470),d:V(0,0,1)},{floor:0});}
    return {h,a,car,lay:(q={})=>a.lay({floor:0,...q})};
  }
  // Car plugs hanging out of the open dash, in mm of the dash set.
  const fromPocket=(x,z=-70)=>({p:V(x/D,58/D,z/D),d:V(0,.25,1).normalize()});
  const lip=(x,down=0)=>[V(x/D,64/D,-8/D),V(x/D,52/D,22/D),V(x*.98/D,-6/D,48/D),...(down>.02?[V(x*.96/D,mix(-30,-150,down)/D,mix(56,104,down)/D)]:[])];
  function dashTowel(K){K.towel.visible=true;K.layTowel(1);const at=(x,z,up)=>[x/D,(K.towelAt(x,z)+2)/D+up,z/D];return at;}

  // Lines that happen in the car.
  const car={
    // The new cover beside the old one.
    kit(){
      const {r,set}=openDash({radio:true}),c=J.cover(),A=lamp(c),B=lamp(r.cap);set.add(c);
      const N=[note('New cover',spot(c,-60,60,-60),{dx:-20,dy:-48}),note('Old cover',spot(r.cap,-225,25,40),{dx:-26,dy:48}),note('',spot(r.cap,205,25,40))];
      return {shot:{to:1,on:'dash',keys:[[0,[-22,20,-30,200,40,560,640]],[.4,[-16,26,0,235,0,470,600]],[1,[-10,28,0,235,0,455,590]]]},
        update(t){
          follow(c,[[0,[-150,250,190,.2,.5,-.12]],[.38,[0,196,-28,.1,0,0]],[1,[0,190,-30,.1,.0,0]]],t);
          const k=t>.36?pulse(t,.36,1,.42):0;A(k);B(k);N[0](show(t,.4,.99));N[1](show(t,.46,.99));
        }};
    },
    // A ruler straight in to the first hard part. The box with its plugs waits
    // on the towel.
    mount(){
      const {r,set,K}=openDash(),at=dashTowel(K),b=J.box(),h=J.harness('Harness'),a=h.userData,rule=ruler(300);set.add(b,h,rule);
      put(b,[...at(16,176,25.3),0,PI-.12]);J.seat(a.power,b.userData.sockets.power,7);J.seat(a.yellow,b.userData.sockets.vin,.6);
      put(a.case,[...at(20,424,9),0,.1]);put(a.wide,[...at(-96,470,14),0,.1]);put(a.small,[...at(-10,474,12),0,0]);put(a.blue,[...at(96,400,4),0,-.6]);a.lay({floor:-153});
      const WALL=-145.2/D,L=lamp(rule),B=lamp(b),hit=pane(r.model,120,60,[-20,64,-142]);
      const N=[note('Radio box with its plugs',spot(b,30,26,-60),{dx:10,dy:-52}),note('First hard part',spot(rule,150,2,0),{dx:36,dy:-70})];
      return {shot:{to:1,on:'dash',keys:[[0,[-22,34,-10,-60,110,640,660]],[.3,[-20,32,-10,-40,90,600,630]],[.56,[-16,19,-14,66,-10,330,420]],[1,[-13,18,-14,66,-20,300,390]]]},
        update(t){
          const f=ease(.34,.72,t);put(rule,[-20/D,mix(76,38,ease(.2,.42,t)),mix(330,WALL+150,f),0,PI/2,0]);
          B(pulse(t,.04,.34,.5));N[0](show(t,.05,.34));L(pulse(t,.36,.98,.35));hit(pulse(t,.7,.99,1));N[1](show(t,.72,.99));
        }};
    },
    // The harness on the towel, then the two white plugs.
    main(){
      const {set,K}=openDash(),at=dashTowel(K),h=J.harness('Harness for the 8-inch radio'),a=h.userData,c=J.carPlugs();set.add(h,c.wide,c.small);
      put(a.wide,[...at(-46,214,11.5),0,PI+.06]);put(a.small,[...at(52,218,9.5),0,PI-.08]);put(a.case,[...at(4,312,9),.03,PI]);
      put(a.power,[...at(-52,436,16),.12,-.25]);put(a.yellow,[...at(40,432,16),.12,.2]);put(a.blue,[...at(84,392,8),0,.5]);
      a.lay({floor:-151,slack:.24});
      const L=[lamp(a.wide,'Label on the white plug'),lamp(a.small,'Label on the white plug'),lamp(a.case,'Label on the small box')],W=[lamp(c.wide),lamp(c.small)];
      const S=[a.wide,a.small].map(p=>spot(p,0,0,17)),rest=[[-62/D,-96/D,74/D,.9,0,0],[66/D,-92/D,78/D,.9,.1,0]];
      const N=[note('Label',spot(a.wide,0,13,-2),{dx:-34,dy:-50}),note('Wide plug',spot(c.wide,0,10,0),{dx:-40,dy:-54}),note('Small plug',spot(c.small,0,8,0),{dx:44,dy:-54})];
      return {shot:{to:2,on:'dash',keys:[[0,[-20,36,0,-120,170,560,600]],[.5,[-14,46,0,-205,286,330,350]],[1,[-12,48,0,-205,280,315,340]],[1.14,[-20,34,0,-150,150,330,360]],[1.5,[-16,40,0,-195,180,250,290]],[2,[-14,42,0,-200,192,235,280]]]},
        update(t){
          [c.wide,c.small].forEach((p,i)=>{
            const f=clamp((t-(1.12+i*.4))/.36);plugIn(p,S[i],rest[i],t<1?0:f,0,34);
            const x=i?70:-66;p.userData.lead(fromPocket(x),{via:lip(x,ease(.3,.9,t<1?0:f)).reverse(),slack:.06,fan:22});
          });
          L.forEach(l=>l(pulse(t,.4,.98)));N[0](show(t,.42,.98));W[0](pulse(t,1.06,1.48,.6));W[1](pulse(t,1.5,1.9,.6));N[1](show(t,1.08,1.46));N[2](show(t,1.52,1.88));
        }};
    },
    // Gray plug and gray adapter in front of the open dash; the GPS piece.
    antenna(){
      const {r,set,K}=openDash(),at=dashTowel(K),ad=J.antennaAdapter(),v=ad.userData,c=J.carPlugs(),gps=J.gps(),q=gps.userData;set.add(ad,c.gray,gps);
      put(v.plug,[...at(-40,312,7),0,-.5]);put(v.blue,[...at(60,306,3),0,.7]);
      const s=spot(v.socket,0,0,16),A=lamp([v.socket]),B=lamp([c.gray]),G=lamp([q.puck]);
      const N=[note('From the car',spot(c.gray,0,8,0),{dx:84,dy:-26}),note('Gray adapter',spot(v.socket,0,10,6),{dx:-84,dy:30}),note('Flat, magnet side down',spot(q.puck,0,7,0),{dx:-10,dy:-64})];
      return {shot:{to:1,on:'dash',keys:[[0,[-20,32,0,-90,110,480,520]],[.35,[-24,38,6,-185,165,235,260]],[1,[-20,40,6,-196,190,205,235]]]},
        shot2:{to:5,on:'dash',keys:[[4,[-18,30,20,120,-20,560,620]],[4.45,[-14,42,60,110,-70,330,400]],[5,[-10,44,60,110,-70,310,380]]]},
        update(t){
          const one=t<1;ad.visible=c.gray.visible=one;for(const p of c.gray.userData.parts)p.visible=one;K.towel.visible=one;gps.visible=!one;
          if(one){
            // Both come together: the adapter is lifted a little to meet the plug.
            const f=clamp((t-.3)/.5),m=ease(0,.6,f);put(v.socket,[...at(6,220,9.5+16*Math.sin(PI*ease(.3,.95,t))),-.12*Math.sin(PI*ease(.3,.95,t)),PI,0]);
            plugIn(c.gray,s,[30/D,-100/D,66/D,.95,-.1,0],f,1.5,30);c.gray.userData.lead(fromPocket(96),{via:lip(96,ease(.3,.9,f)).reverse(),slack:.06});
            v.lay({floor:-151});
            B(pulse(t,.24,.7,.7));A(pulse(t,.24,.9,.7));N[0](show(t,.24,.72));N[1](show(t,.3,.95));
          }else{
            const f=ease(4.12,4.56,t);put(q.puck,[mix(-20,35.4,f),mix(158,85.4,f)+22*Math.sin(PI*f),mix(60,-66,f),mix(.35,.0,f),mix(-.5,PI,f),0]);
            put(q.plug,[14,15.6,-20,0,PI-.6,0]);q.lay({via:[V(30,mix(110,46,f),mix(30,-34,f)),V(26,mix(60,14,f),mix(10,-30,f))],slack:.2});
          }
          G(pulse(t,4.08,4.98,.7));N[2](show(t,4.5,4.99));
        }};
    },
    // Glove box, microphone, moving parts, and the screen in the opening.
    usb(){
      const {r,set,K}=openDash(),lead=J.usbLead('USB cable'),q=lead.userData,mic=J.mic(),m=mic.userData;set.add(mic,lead);
      const glove=lamp(r.model,['Glove box','Glove box handle']),shift=lamp(r.model,['Gear selector','Gear selector boot','Gear positions']),feet=lamp(r.model,['Brake pedal','Accelerator pedal']),column=lamp(r.model,['Steering column']);
      // The cable ends on the passenger side of the opening. Its way down is
      // for you to find, so none is drawn.
      q.plug.visible=false;put(q.plug,[-40,18,-66,0,PI-.9,0]);put(q.end,[104,21,-14,0,PI/2-.12,0]);q.lay({via:[V(-6,18.6,-44),V(44,18.6,-20)],slack:.2});
      const ends=lamp([q.end]),head=lamp([m.head]);
      put(m.plug,[-150,40,-60,0,0,0]);
      const u=unit();put(u.g,HOME);set.add(u.g);u.joined();u.g.userData.sit=true;u.screen.position.y=RAISE;const hold=hands(u.g,155,RAISE-12),face=lamp([u.screen]);
      // Low behind the frame, out of sight: where the box sits is Joying's answer.
      u.box.position.y=-52;u.joined();u.ribbon.visible=false;
      const N=[note('Cable end',spot(q.end,0,5,4),{dx:-20,dy:-56}),note('Glove box',spot(r.model,440,-150,-70),{dx:20,dy:54}),note('Edge above the gauges',spot(m.head,0,4,0),{dx:-24,dy:-54}),note('Pedals',spot(r.model,-400,-300,-40),{dx:-10,dy:50}),note('Shifter',spot(r.model,-48,-240,320),{dx:20,dy:-54}),note('Steering column',spot(r.model,-560,40,150),{dx:-20,dy:-56}),
        note('Shifter stays free',spot(r.model,-48,-250,310),{dx:80,dy:-20}),note('Gap stays open',spot(r.model,-222,128,-36),{dx:-10,dy:-74})];
      return {shots:{glove:{to:2,on:'dash',keys:[[1.5,[8,28,250,-10,-10,560,660]],[1.76,[10,27,270,-40,-20,480,570]],[2,[11,26,274,-44,-20,465,550]]]},
          mic:{to:3,on:'dash',keys:[[2.56,[-6,20,-500,250,40,420,520]],[2.8,[8,18,-560,290,90,170,230]],[3,[8,18,-560,290,90,160,220]]]},
          move:{to:3.8,on:'dash',keys:[[3.32,[52,17,-330,-170,120,760,820]],[3.8,[48,17,-330,-170,120,720,780]]]},
          fit:{to:5,on:'dash',keys:[[4,[-30,20,-40,90,120,760,860]],[4.45,[-22,17,0,60,80,720,820]],[4.66,[-24,24,0,20,90,720,800]],[4.86,[-48,40,-150,190,-20,380,440]],[5,[-49,41,-150,190,-20,365,425]]]}},
        update(t){
          const mm=t>=2&&t<3;lead.visible=t>=1&&t<2;mic.visible=mm;u.g.visible=t>=4;
          ends(pulse(t,1.52,1.98,1));N[0](show(t,1.54,1.98));glove(pulse(t,1.64,1.98,.9));N[1](show(t,1.66,1.98));
          if(mm){const f=ease(2.62,2.84,t);put(m.head,[mix(-300,-356,f),mix(232,199,f),mix(110,60,f),0,-.06,0]);
            m.lay({via:[V(-336,193.5,26),V(-318,190,-8),V(-286,175,-34),V(-238,150,-44),V(-196,76,-46)],slack:.1});m.plug.visible=false;}
          head(pulse(t,2.62,2.98,.6));N[2](show(t,2.76,2.99));
          feet(pulse(t,3.34,3.52,2));shift(pulse(t,3.48,3.66,1)+pulse(t,4.56,4.8,.6));column(pulse(t,3.62,3.8,1.6));
          N[3](show(t,3.35,3.52));N[4](show(t,3.49,3.66));N[5](show(t,3.63,3.8));
          if(t>=4){follow(u.g,[[4,[-34,60,250,-.34,-.12,0]],[4.42,HOME],[5,HOME]],t);const off=ease(4.5,4.66,t);hold.position.set(0,-110*off,190*off);hold.visible=off<.98;}
          face(pulse(t,4.02,4.4,.25));N[6](show(t,4.56,4.8));N[7](show(t,4.8,4.99));
        }};
    }
  };

  // ---------- 5. Plug in the harness
  jobs.main=()=>{
    const go=car.main(),b=backBench(),w=wired(),{a}=w,S=b.S,cell=phone();bench.add(cell);
    const vin=lamp(b.box,'Round yellow socket VIN'),yel=lamp([a.yellow]),pow=lamp(b.box,'Wide black power socket'),big=lamp([a.power]),fuse=lamp(b.box,'Blue fuse 15'),tag=lamp(a.case,'Label on the small box');
    const N=[note('VIN',spot(b.box,-16.5,18,-116),{dx:-30,dy:-66}),note('Round yellow plug',spot(a.yellow,0,7,-14),{dx:-60,dy:46}),note('Power',spot(b.box,-69.5,14,-108),{dx:-34,dy:72}),note('Blue fuse',spot(b.box,-76,-11,-116),{dx:-20,dy:-60}),note('Label on the small box',spot(a.case,0,9,0),{dx:-10,dy:62})];
    const Y=[-64,7,148,0,PI-.3],P=[-118,8.2,152,0,PI+.35];
    shots=[go.shot,
      {to:3,keys:[[2,[8,44,-30,96,50,290,330]],[2.4,[14,47,-20,170,16,180,225]],[3,[18,48,-18,172,14,138,185]]]},
      {to:4,keys:[[3,[-8,44,-50,120,36,250,300]],[3.45,[-14,47,-58,172,8,164,210]],[4,[-18,46,-62,174,4,140,186]]]},
      {to:5,keys:[[4,[6,40,-226,24,50,240,280]],[4.5,[0,45,-240,16,58,190,230]],[5,[-2,47,-240,16,58,182,222]]]}];
    return {update(t){
      go.update(t);if(t<2)return;
      plugIn(a.yellow,S.vin,Y,(t-2.12)/.5,.6);plugIn(a.power,S.power,P,(t-3.1)/.52,7);
      w.lay({slack:.42});
      vin(pulse(t,2.06,2.62,.7));yel(pulse(t,2.06,2.5,.7));pow(pulse(t,3.05,3.6,.6));big(pulse(t,3.05,3.5,.6));fuse(pulse(t,3.02,3.42));
      N[0](show(t,2.12,2.96));N[1](show(t,2.08,2.4));N[2](show(t,3.52,3.98));N[3](show(t,3.03,3.42));
      cell.visible=t>=4;follow(cell,[[4.04,[-156,200,240,-.9,0,0]],[4.32,[-240,84,96,-.86,0,.02]],[5,[-240,82,95,-.86,0,.02]]],t);cell.userData.flash(t>4.6&&t<4.655);
      tag(pulse(t,4.04,4.4));N[4](show(t,4.06,4.24));
    }};
  };

  // ---------- 6. Connect the antennas
  jobs.antenna=()=>{
    const go=car.antenna(),b=backBench(),w=wired(),{a}=w,S=b.S;J.seat(a.power,S.power,7);J.seat(a.yellow,S.vin,.6);
    const ad=J.antennaAdapter(),v=ad.userData,gray=J.carPlugs().gray,gps=J.gps(),wifi=J.smaLead('Wi-Fi antenna');bench.add(ad,gray,gps,wifi);
    put(v.socket,[236,8.2,-40,0,PI-.1]);J.seat(gray,spot(v.socket,0,0,16),1.5);gray.userData.lead({p:V(200,4,-470),d:V(0,0,1)},{floor:0});
    put(gps.userData.puck,[-196,6.6,214,0,.5]);put(wifi.userData.bar,[228,2.7,176,0,1.35]);
    const ant=lamp(b.box,'Radio-ANT socket'),pl=lamp([v.plug]),bl=lamp([v.blue]),bh=lamp([a.blue]),gs=lamp(b.box,'GPS socket'),ws=lamp(b.box,'WIFI socket');
    const N=[note('Radio ANT',spot(b.box,74.3,-12.7,-112),{dx:34,dy:-70}),note('Blue wire of the adapter',spot(v.blue,0,2,0),{dx:36,dy:50}),note('Blue wire of the harness',spot(a.blue,0,2,0),{dx:-36,dy:-50}),note('GPS',spot(b.box,-62.6,19.4,-116),{dx:-44,dy:40}),note('WIFI',spot(b.box,56.6,20.4,-116),{dx:-50,dy:44}),note('Fingers only',spot(gps.userData.plug,0,0,2),{dx:84,dy:-34})];
    const AP=[108,6.4,152,0,PI+.3],GP=[-120,4.7,150,0,PI+.2],WP=[124,4.7,148,0,PI-.3];
    shots=[go.shot,
      {to:2,keys:[[1,[12,44,60,100,50,290,330]],[1.42,[18,47,70,170,2,168,212]],[2,[20,47,72,172,-4,134,178]]]},
      {to:3,keys:[[2,[10,38,50,30,150,220,270]],[2.5,[6,44,46,12,176,120,165]],[3,[4,46,46,12,176,112,155]]]},
      {to:4,keys:[[3,[-10,44,-46,150,34,210,260]],[3.24,[-14,46,-60,178,24,116,152]],[3.5,[-14,46,-60,180,22,106,142]],[3.62,[12,46,54,178,24,118,154]],[4,[16,46,56,180,22,106,142]]]},
      go.shot2];
    return {update(t){
      go.update(t);if(t<1||t>=4)return;
      plugIn(v.plug,S.antenna,AP,(t-1.12)/.5,4.5);
      // The two blue ends come to rest side by side. No joint is shown.
      const near=ease(2.3,2.64,t);put(v.blue,[mix(116,60,near),2.4+14*Math.sin(PI*near),mix(210,182,near),0,mix(.4,-1.0,near)]);put(a.blue,[30,2.4,170,0,mix(PI-.7,PI-1.12,near)]);
      v.lay({floor:0});w.lay({slack:.42});
      const turn=(p,s,rest,f,o)=>{plugIn(p,s,rest,f,.6,24);if(f>.62)p.userData.nut.rotation.z=-(ease(.62,1,f))*PI*5;};
      turn(gps.userData.plug,S.gps,GP,clamp((t-3.06)/.42));turn(wifi.userData.plug,S.wifi,WP,clamp((t-3.52)/.42));gps.userData.lay({floor:0});wifi.userData.lay({floor:0});
      ant(pulse(t,1.06,1.98,.6));pl(pulse(t,1.06,1.46,.6));bl(pulse(t,2.06,2.98));bh(pulse(t,2.5,2.98));gs(pulse(t,3.04,3.5,.7));ws(pulse(t,3.52,3.98,.7));
      N[0](show(t,1.08,1.98));N[1](show(t,2.1,2.98));N[2](show(t,2.5,2.98));N[3](show(t,3.06,3.5));N[5](show(t,3.22,3.5));N[4](show(t,3.54,3.98));
    }};
  };

  // ---------- 7. USB to your phone
  // A turn of black tape around the end of a wire that lies along x.
  function tapeTurn(parent,x,y,z){
    const n=46,L=27,W=12,r=1.55,geo=new T.BufferGeometry(),pos=new Float32Array(n*6),idx=[];
    for(let i=0;i<n-1;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2);}
    geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setIndex(idx);
    const m=J.mesh(parent,geo,new T.MeshStandardMaterial({color:0x15161a,roughness:.34,side:T.DoubleSide}),x,y,z,'Black tape');m.frustumCulled=false;m.userData.moves=true;
    return f=>{
      const wound=L*f,start=-.6;
      for(let i=0;i<n;i++){
        const s=i/(n-1)*L,w=Math.min(s,wound),a=start+w/r,R=r+.07*w/r;let Y=Math.cos(a)*R,Z=Math.sin(a)*R;
        if(s>wound){const e=s-wound;Y-=Math.sin(a)*e;Z+=Math.cos(a)*e;}
        pos.set([-W/2,Y,Z,W/2,Y,Z],i*6);
      }
      geo.attributes.position.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingSphere();return m;
    };
  }
  jobs.usb=()=>{
    const go=car.usb(),b=backBench(),S=b.S,usb=J.usbLead('USB cable'),sq=J.squareAdapter(),black=J.carPlugs().black,mic=J.mic(),q=usb.userData,s=sq.userData,m=mic.userData;bench.add(usb,sq,black,mic);
    const w=wired();J.seat(w.a.power,S.power,7);J.seat(w.a.yellow,S.vin,.6);w.lay({slack:.42});
    put(s.socket,[232,9.4,64,0,PI-.05]);const into=spot(s.socket,0,0,18);
    // A thin loose wire with a bare copper end.
    const wire=J.cable(1.05,J.std(0xe4e1d8,.5),'Thin loose wire');bench.add(wire);wire.userData.run([V(350,1.4,330),V(268,1.4,268),V(222,3.4,247),V(200,6.2,245),V(186,6.4,245),V(166,6.4,245)]);
    const bare=J.group(bench,'Bare end of the wire');put(bare,[166,6.4,245]);for(let i=0;i<7;i++){const a=i/6*PI*2,c=i===6?0:.52;const g=new T.CylinderGeometry(.24,.24,9-i%3*.7,8);g.rotateZ(PI/2);J.mesh(bare,g,J.std(0xc67a45,.32,.85),-4.2+i%3*.35,Math.cos(a)*c,Math.sin(a)*c,'Bare end of the wire');}
    const tape=tapeTurn(bench,163,6.4,245);
    const port=lamp(b.box,'USB port'),cab=lamp([q.plug]),shell=lamp([s.socket]),plug=lamp([black]),ms=lamp(b.box,'MIC socket'),mp=lamp([m.plug]),fan=lamp(b.box,'Fan grille on the radio box');
    const N=[note('USB',spot(b.box,54.3,-7,-108),{dx:34,dy:-70}),note('To the glove box',spot(q.end,0,5,0),{dx:-6,dy:-46}),note('Black plug from the car',spot(black,0,8,0),{dx:-40,dy:-52}),note('Square adapter',spot(s.socket,0,10,6),{dx:-46,dy:58}),note('MIC',spot(b.box,38,-12.4,-109),{dx:-56,dy:64}),note('One turn of tape',spot(m.plug,0,4,-2),{dx:-84,dy:-24}),note('Fan stays clear',spot(b.box,-29,26,-36),{dx:-10,dy:-56}),note('Bare end',spot(bare,-4,1,0),{dx:-20,dy:-54})];
    const UP=[72,4.6,156,0,PI+.2],SP=[124,4.6,150,0,PI-.25],MP=[24,4.4,148,0,PI-.2];
    shots=[{to:1,keys:[[0,[14,42,200,30,40,260,300]],[.32,[10,44,232,20,30,180,220]],[.5,[14,44,150,90,40,280,320]],[.76,[18,47,56,170,4,156,200]],[1,[20,47,56,172,2,142,186]]]},
      {to:1.5,keys:[[1,[10,44,60,100,60,290,330]],[1.28,[18,47,56,170,4,156,200]],[1.5,[20,44,120,120,40,300,350]]]},go.shots.glove,
      {to:2.56,keys:[[2,[8,44,34,140,30,210,255]],[2.3,[12,47,38,172,-4,116,152]],[2.56,[14,47,38,173,-6,106,140]]]},go.shots.mic,
      {to:3.32,keys:[[3,[-16,40,176,4,246,84,112]],[3.32,[-10,42,168,5,245,58,78]]]},
      go.shots.move,{to:4,keys:[[3.8,[16,24,-8,90,30,250,310]],[4,[14,24,-8,90,30,240,300]]]},go.shots.fit];
    return {update(t){
      go.update(t);
      const click=clamp((t-.08)/.34);plugIn(black,into,[256,7,-44,0,-.12],click,3,30);black.userData.lead({p:V(220,4,-470),d:V(0,0,1)},{floor:0});
      plugIn(s.plug,S.usbTop,SP,(t-.46)/.42,1.5,34);s.lay({floor:0});
      plugIn(q.plug,S.usbLow,UP,(t-1.06)/.26,1.5,34);
      // The free end leads off to the passenger side.
      const side=ease(1.3,1.48,t);put(q.end,[mix(48,262,side),5.2+10*Math.sin(PI*side),mix(214,150,side),0,mix(.2,1.35,side)]);q.lay({floor:0});
      plugIn(m.plug,S.mic,MP,(t-2.08)/.38,.5,28);put(m.head,[24,11,216,0,-.5]);m.lay({floor:0});
      usb.visible=t>=1;mic.visible=t>=2;wire.visible=bare.visible=t>=3;tape(ease(3.08,3.27,t)).visible=t>=3.03;
      plug(pulse(t,.04,.4,.6));shell(pulse(t,.04,.46,.6));N[2](show(t,.06,.42));N[3](show(t,.1,.46));
      port(pulse(t,.5,.98,.5)+pulse(t,1.04,1.4,.5));cab(pulse(t,1.04,1.3,.6));N[0](show(t,.54,.98)+show(t,1.06,1.34));N[1](show(t,1.36,1.5));
      ms(pulse(t,2.05,2.54,.7));mp(pulse(t,2.05,2.4,.6));N[4](show(t,2.06,2.54));N[5](show(t,2.1,2.42));
      N[7](show(t,3.01,3.14));fan(pulse(t,3.8,3.99));N[6](show(t,3.8,3.99));
    }};
  };

  // ---------- run
  const make=jobs[id];
  if(!make)throw new Error('No parts lesson '+id);
  const job=make();
  let last=-1;
  function update(_,p=0){
    const t=clamp(p,0,.99999)*5;last=p;
    const on=shotAt(t).on||'bench';
    bench.visible=on==='bench';if(dash)dash.root.visible=on==='dash';
    job.update(t);
  }
  update('',0);
  return {root,update,study:update,jobView,notes,focus:()=>null,setAspect:a=>dash?.setAspect?.(a),
    sightline:(a,b)=>dash&&dash.root.visible?dash.sightline?.(a,b):false,
    get detail(){return dash?.detail;}};
}
