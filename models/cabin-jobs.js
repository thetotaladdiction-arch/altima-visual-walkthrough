// The in-car lessons: cover, screws, plugs, trial, function, refit, restore.
// One pose per moment, computed from progress alone: five equal beats, so
// playing, scrubbing and stepping back always give the same picture.
import {makeParts} from './cabin-parts.js?v=68';
import {makeHand} from './hand.js?v=68';

export async function makeCabinJob(T,id,makeDash,leftTarget=false,radioTail=false){
  const dash=makeDash(T,'job',null,true),r=dash.rig;
  dash.update('look',0,-1);
  const PI=Math.PI,rad=PI/180,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
  const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
  const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
  const S=(a,b,t)=>ease((t-a)/(b-a));           // smooth 0..1 between two moments
  const L=(a,b,t)=>clamp((t-a)/(b-a));          // straight 0..1
  const mix=(a,b,t)=>a+(b-a)*t;
  const pulse=(a,b,c,d,t)=>S(a,b,t)*(1-S(c,d,t));
  const K=makeParts(T,r);
  const {model,cap,stock,wrench,drive,ratchet,bolts,boltSeats,HOOD}=r;
  const ctx={radioTail,leftTarget,T,r,K,dash,PI,rad,V,clamp,ease,S,L,mix,pulse};

  // Everything that belongs to other lessons stays out of these scenes.
  for(const g of [r.harness,r.rest,r.displayRest,r.stockDeck,r.kitDeck,r.stackedFrame,r.panelTool,r.paper,r.comparison,r.shroud,r.bay,r.recess])g.visible=false;
  r.cabin.visible=true;

  // The lessons call this part the cover.
  cap.traverse(o=>{const u=o.userData;if(/^Trim panel/.test(u.pickLabel||''))u.pickLabel='Cover behind the screen';for(const q of u.pickFaceRanges||[])if(/^Trim panel/.test(q.label||''))q.label='Cover behind the screen';
    if(u.pickNameAt){const old=u.pickNameAt;u.pickNameAt=f=>{const n=old(f);return /^Trim panel/.test(n||'')?'Cover behind the screen':n;};}});
  // ---- Names on the real parts: at most two short labels at a time ----------
  let labels=[];
  const note=(text,at,show,dx=0,dy=-54)=>{if(show>.02&&labels.length<2)labels.push({text,at:at.isVector3?at:V(...at),show,dx,dy})};
  const pills=[];let layer=null;
  function notes(host,camera,turned){
    if(!layer){
      layer=document.createElement('div');layer.className='jobNotes';layer.setAttribute('aria-hidden','true');
      layer.style.cssText='position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2';
      for(let i=0;i<2;i++){
        const line=document.createElement('i'),dot=document.createElement('b'),tag=document.createElement('span');
        line.style.cssText='position:absolute;left:0;top:0;height:1.5px;background:#ffffffd9;transform-origin:0 50%;box-shadow:0 0 2px #000a';
        dot.style.cssText='position:absolute;width:7px;height:7px;margin:-3.5px;border-radius:50%;background:#fff;box-shadow:0 0 0 2px #0a0c0eb0';
        tag.style.cssText='position:absolute;transform:translate(-50%,-50%);white-space:nowrap;background:#0f1214e6;color:#fff;font:600 14px/1.2 "DM Sans Var",system-ui,sans-serif;padding:6px 10px;border-radius:9px;box-shadow:0 1px 6px #0007';
        layer.append(line,dot,tag);pills.push({line,dot,tag});
      }
      host.append(layer);
    }else if(layer.parentNode!==host)host.append(layer);
    const W=host.clientWidth,H=host.clientHeight,k=clamp(W/520,1,1.35);
    pills.forEach((p,i)=>{
      const n=turned?null:labels[i],at=n&&model.localToWorld(n.at.clone()).project(camera);
      const on=!!at&&Math.abs(at.x)<.99&&Math.abs(at.y)<.99&&at.z<1;
      for(const e of [p.line,p.dot,p.tag])e.style.display=on?'':'none';
      if(!on)return;
      const x=(at.x+1)*W/2,y=(1-at.y)*H/2;
      if(p.tag.textContent!==n.text)p.tag.textContent=n.text;
      const hw=p.tag.offsetWidth/2+8;
      const tx=clamp(x+n.dx*k,hw,W-hw),ty=(q=>(n.dx||n.dy)&&Math.abs(q-y)<26?clamp(y<H/2?y+50:y-50,62,H-74):q)(clamp(y+n.dy*k,62,H-74)); // below the top bar
      p.tag.style.left=tx+'px';p.tag.style.top=ty+'px';p.dot.style.left=x+'px';p.dot.style.top=y+'px';
      if(!n.dx&&!n.dy)p.line.style.display=p.dot.style.display='none'; // a label without a line marks no spot
      p.line.style.left=x+'px';p.line.style.top=y+'px';p.line.style.width=Math.hypot(tx-x,ty-y)+'px';p.line.style.transform='rotate('+Math.atan2(ty-y,tx-x)+'rad)';
      for(const e of [p.line,p.dot,p.tag])e.style.opacity=String(n.show);
    });
  }

  // ---- Shared moves ---------------------------------------------------------
  function coverPose({left=0,right=0,lift=0,tilt=0,shift=0}={}){
    cap.visible=true;
    cap.position.set(HOOD[0],HOOD[1]+lift,HOOD[2]+shift);cap.rotation.set(0,0,tilt);
    K.bendCover(left,right);
  }
  const RADIO0=[0,40,18,-.112];
  const DOWN=[0,-207,56,1.655];
  const TIP=[[0,62,183,-.112],[0,24,205,.32],[0,-62,196,.86],[0,-150,128,1.36],DOWN];
  function radioPose(slide,tip=0){
    let p;
    if(tip<=0){const z=165*ease(slide);p=[0,40+22*clamp(z/26),18+z,-.112];}
    else{const x=ease(tip)*(TIP.length-1),i=Math.min(TIP.length-2,Math.floor(x)),f=x-i;
      const a=TIP[Math.max(0,i-1)],b=TIP[i],c=TIP[i+1],d=TIP[Math.min(TIP.length-1,i+2)];
      p=b.map((v,k)=>.5*(2*v+(c[k]-a[k])*f+(2*a[k]-5*v+4*c[k]-d[k])*f*f+(3*v-a[k]-3*c[k]+d[k])*f*f*f));}
    stock.visible=true;stock.position.set(p[0],p[1],p[2]);stock.rotation.set(p[3],0,0);
  }
  const mA=new T.Matrix4(),mB=new T.Matrix4(),qA=new T.Quaternion(),qB=new T.Quaternion(),sA=V();
  // Matrix of the radio case (r.mount) in dash units.
  function caseMatrix(){stock.updateMatrix();r.mount.updateMatrix();return mA.multiplyMatrices(stock.matrix,r.mount.matrix);}
  // Where each plug rests in the opening once it is off: whites over the lip.
  const REST=[[-52,56,2,1.05,.35,0],[26,52,-6,.72,-.3,.3],[92,31,-66,.1,.5,.4],[60,30,-74,.05,-.25,-.3],[-104,30,-60,.12,-.6,.2]]
    .map(([x,y,z,a,b,c])=>({at:V(x,y,z),q:new T.Quaternion().setFromEuler(new T.Euler(PI-a,b,c,'YXZ'))}));
  // out: 0 seated, 0..1 straight out of its socket, 1..2 over to its resting place.
  function plugPose(i,out,press=0){
    const p=K.plugs[i];
    mB.copy(caseMatrix()).multiply(new T.Matrix4().makeTranslation(p.x,p.y,K.BACK-1-46*Math.min(1,out)));
    mB.decompose(p.g.position,p.g.quaternion,sA);
    if(out>1){const f=ease(out-1);p.g.position.lerp(REST[i].at,f);p.g.position.y+=62*Math.sin(PI*f);p.g.quaternion.slerp(REST[i].q,f);}
    p.tab.rotation.x=-.13*press;p.g.visible=true;p.out=out;
  }
  const dirQ=V(),into=V(0,.1,1).normalize(),endQ=V();
  function cables(){
    K.plugs.forEach((p,i)=>{
      const loom=K.looms[i];loom.visible=p.g.visible;if(!loom.visible)return;
      dirQ.set(0,0,-1).applyQuaternion(p.g.quaternion);
      endQ.copy(p.g.position).addScaledVector(dirQ,p.len+(p.wires?33:0));
      loom.castShadow=true;
      const anchor=V(p.x*.34+(i-2)*9,54-6*(i%3),-226),far=endQ.z>30?1:0;
      K.drape(loom,endQ,dirQ,(i<2?92:78)*mix(.6,1,far),anchor,into,mix(60,130,far),K.lipFloor(p.loom+1),far?0:16);
    });
  }
  function radioPlugs(){for(let i=0;i<5;i++)plugPose(i,0);cables();}
  const plugFree=(i,to)=>{const p=K.plugs[i];p.g.visible=true;p.g.position.copy(to.at);p.g.quaternion.copy(to.q);p.tab.rotation.x=0;};
  const tags=(i,u)=>{const p=K.plugs[i],s=Math.max(.001,u);for(const f of [p.flag,p.flagS]){f.visible=u>.01;f.scale.setScalar(s);}};
  // Socket wrench on bolt i. gap: distance before it is seated, out: how far
  // the bolt has come out, angle: bolt turn, swing: handle position.
  const frame=(x,y)=>{const Y=y.clone().normalize(),X=x.clone().addScaledVector(Y,-x.dot(Y)).normalize();return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(X,Y,V().crossVectors(X,Y)))};
  const handle=boltSeats.map(s=>frame(s.kind==='upper'?V(1.2*s.side,0,1):V(.28*s.side,1,0),s.axis));
  function seatBolt(i){bolts[i].visible=true;bolts[i].position.copy(boltSeats[i].at);bolts[i].quaternion.copy(handle[i]);}
  function onBolt(i,{gap=0,out=0,angle=0,swing=0,withBolt=true}){
    const s=boltSeats[i];wrench.visible=true;
    wrench.position.copy(s.at).addScaledVector(s.axis,2.7+out+gap);wrench.quaternion.copy(handle[i]);
    drive.rotation.set(0,angle,0);ratchet.rotation.set(0,swing,0);
    if(withBolt){bolts[i].visible=true;bolts[i].position.copy(s.at).addScaledVector(s.axis,out);bolts[i].quaternion.copy(handle[i]).multiply(qA.setFromAxisAngle(V(0,1,0),angle));}
  }
  // One bolt from first contact to clear of its hole, u from 0 to 1.
  // dir 1 = undo (turn left), -1 = tighten (turn right, same path backwards).
  function undo(i,u,travel=46){
    if(u<=0){seatBolt(i);return}
    const a=L(0,.2,u),t=L(.24,.74,u),c=S(.76,1,u);
    if(u<.24){seatBolt(i);onBolt(i,{gap:120*(1-ease(a)),swing:0,withBolt:false});return;}
    const strokes=4,x=t*strokes,k=Math.min(strokes-1,Math.floor(x)),f=x-k,sw=.44;
    const turn=f<.55?ease(f/.55):1,backSwing=f<.55?0:ease((f-.55)/.45);
    const angle=sw*(k+turn),swing=t>=1?0:sw*(turn-backSwing)-sw/2;
    const out=24*(angle/(sw*strokes));
    onBolt(i,{out:out+travel*c,angle,swing:swing*(1-c)});
  }

  // A gloved hand on the metal side of the radio. away: 0 holds, 1 out of the way.
  const palms=[];
  function grip(s,away=0){
    if(!palms.length){const g=makeHand(T,{thick:52,pose:'tray'});for(const k of [-1,1]){const h=new T.Group(),q=k<0?g:g.clone();h.add(q);q.rotation.x=-PI/2;q.scale.set(k*1.58,1.58,1.58);h.name='Gloved hand';h.userData.pickLabel=k<0?'Your left hand':'Your right hand';r.mount.add(h);h.visible=false;palms.push(h);}}
    const h=palms[s<0?0:1];h.visible=away<.99;h.position.set(s*(236+60*away),119+90*away,-52+330*away);
  }
  // ---- Lessons --------------------------------------------------------------
  const lessons={
    cover:()=>{
      K.finishUV();
      // Whitening where the plastic is bent too hard, laid on the real shell.
      const clipGlow=K.coverClips.map(g=>{const m=new Map();g.traverse(o=>{if(o.isMesh){if(!m.has(o.material))m.set(o.material,Object.assign(o.material.clone(),{emissive:new T.Color(0x63d8c8),emissiveIntensity:0}));o.material=m.get(o.material)}});return [...m.values()];});
      // Tool poses at one end: s -1 driver's side, 1 passenger side.
      function hookAt(s,inn,pry,away){
        const h=K.hook;h.visible=away<.999;
        const edge=s<0?-277:252,heel=20;
        const a=.24*pry;
        // The heel stays on the dash while the handle leans away from the cover.
        const x=edge-s*(-16+25*inn),y=101.6;
        h.rotation.set(0,s<0?0:PI,0);h.rotateZ(a);
        h.position.set(x-s*0,y+heel*Math.sin(a)+150*away,-112);
      }
      function flatAt(s,inn,roll=0){
        const f=K.flat;f.visible=true;
        const d=s<0?V(-.12,.30,.945).normalize():V(.24,.30,.92).normalize(),X=d.clone().negate(),Z=V().crossVectors(X,V(0,1,0)).normalize(),Y=V().crossVectors(Z,X);
        f.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,Y,Z));f.rotateX(roll);
        const at=s<0?V(-263,103.5,-78):V(243,99,-92);
        f.position.copy(at).addScaledVector(d,190*(1-inn));
      }
      const keys=[[0,[-24,30,-.25,-.7,1.35,7.2,5.6]],[.55,[-24,30,-.25,-.7,1.35,7.2,5.6]],[.72,[-15,40,0,1.2,-.6,4.2,6.4]],[1,[-15,40,0,1.2,-.6,4.2,6.4]],
        [1.22,[27,33,2.45,1.5,-.75,2.7,2.5]],[2,[30,31,2.45,1.35,-.7,2.3,2.3]],[2.52,[30,31,2.45,1.35,-.7,2.3,2.3]],
        [2.68,[-10,47,-2.55,1.35,-.75,2.6,2.5]],[2.98,[-10,47,-2.55,1.35,-.75,2.6,2.5]],[3.16,[-58,48,-.3,1.5,-.95,3.7,4.6]],[3.62,[-58,48,-.3,1.5,-.95,3.7,4.6]],[3.86,[-33,24,-.12,2.75,-.6,4.6,6.4]],[4,[-33,24,-.12,2.75,-.6,4.6,6.4]],
        [4.2,[-10,50,0,.3,1.2,5.8,6.8]],[4.27,[-8,56,0,-.2,2.0,4.4,5.9]],[4.55,[-8,56,0,-.2,2.0,4.4,5.9]],[4.70,[-14,78,0,1.0,-1.1,4.2,5.0]],[5,[8,78,0,1.0,-1.1,4.0,4.8]]];
      return {keys,update(b,f){
        r.fade(r.hoodMats,1);
        K.layTowel(b?1:S(.10,.60,f));K.towel.visible=true;K.towel.position.y=b?0:150*(1-S(0,.12,f));
        [[.62,.72],[.74,.84],[.86,.97]].forEach(([a,z],i)=>K.layTape([0,2,1][i],b?1:L(a,z,f)));
        for(const c of clipGlow.flat())c.emissiveIntensity=0;
        if(b===0){coverPose();note('Painter\u2019s tape',[-292,103,-60],pulse(.72,.78,.95,1,f),-10,-64);}
        if(b===1){
          coverPose();
          note('Rear cover',[246,110,-70],pulse(.06,.13,.86,.96,f),52,60);
        }
        if(b===2){
          coverPose();
          K.aim(V((f<.5?242:-257),338,22),V(f<.5?243:-263,105,-85),.46*pulse(.08,.20,.72,.92,f));
          if(f<.49)note('Check the gap',[243,104,-86],pulse(.04,.1,.40,.48,f),46,62);
          else note('Check the other end',[-263,104,-78],pulse(.64,.71,.9,.97,f),-42,66);
        }
        if(b===3){
          const rise=S(.19,.81,f);
          coverPose({lift:245*rise,shift:-14*rise});
          note('Lift after release',[0,128+245*rise,-93-14*rise],pulse(.13,.2,.69,.77,f),22,-66);
        }
        if(b===4){
          // Leave the exact underside off-camera. The number is documented, not each attachment location.
          const leave=S(0,.32,f);
          coverPose({lift:245+335*leave,shift:-14-120*leave});
          cap.visible=leave<.98;
          const x=mix(-170,170,S(.41,.92,f));
          if(f>.35)K.aim(V(x*.7-40,420,-150),V(x,60,-112),S(.38,.56,f));
          note('Gap behind the radio',[x*.5,100,-112],pulse(.41,.55,.92,.99,f),10,-84);
        }
      }};
    },
    screws:()=>{
      K.finishUV();
      const place=V(4,0,158),bagUp=.0;
      K.bag.position.set(place.x,K.towelAt(place.x,place.z)+4,place.z);K.bag.rotation.set(-.16,.12,0);
      const PILE=[[-16,13,2,1.35,.4],[12,12,-3,1.5,2.1],[-4,22,4,1.1,3.6],[18,23,2,1.4,5.2]];
      const pileQ=new T.Quaternion();
      function drop(i,u){ // from above the bag into the pile
        const [x,y,z,a,w]=PILE[i],end=V(x,y,z).applyEuler(K.bag.rotation).add(K.bag.position);
        const b=bolts[i];b.visible=u>0;if(!b.visible)return;
        const fall=clamp(u/.62)**1.8,top=V(K.bag.position.x+x*.4,K.bag.position.y+236,K.bag.position.z-16);
        b.position.lerpVectors(top,end,fall);
        const hop=u>.62?Math.abs(Math.sin((u-.62)/.38*PI))*5*(1-u):0;b.position.y+=hop;
        pileQ.setFromEuler(new T.Euler(a+(1-fall)*2.4,w,(1-fall)*1.6));b.quaternion.copy(pileQ);
      }
      const nut=i=>boltSeats[i].at.clone().addScaledVector(boltSeats[i].axis,8);
      const keys=[[0,[-22,33,-2.12,1.0,-.45,2.35,2.25]],[.48,[-22,33,-2.12,1.0,-.45,2.35,2.25]],[.62,[23,33,2.12,1.0,-.45,2.35,2.25]],[1,[23,33,2.12,1.0,-.45,2.35,2.25]],
        [1.14,[-24,41,-2.25,.75,-.2,2.5,2.35]],[1.5,[-24,41,-2.25,.75,-.2,2.5,2.35]],[1.64,[24,41,2.25,.75,-.2,2.5,2.35]],[2,[24,41,2.25,.75,-.2,2.5,2.35]],
        [2.12,[-7,30,-2.05,1.15,.35,3.3,3.0]],[2.56,[-7,30,-2.05,1.15,.35,3.3,3.0]],[2.68,[30,26,2.35,1.15,.35,3.4,3.1]],[3,[30,26,2.35,1.15,.35,3.4,3.1]],
        [3.12,[-30,38,-2.1,1.95,-.3,3.7,3.2]],[3.54,[-30,38,-2.1,1.95,-.3,3.7,3.2]],[3.66,[10,38,.35,1.55,-.2,5.4,6.9]],[4,[10,38,.35,1.55,-.2,5.4,6.9]],
        [4.12,[-13,30,.04,-1.55,1.5,2.7,2.5]],[5,[-9,28,.04,-1.6,1.5,2.5,2.4]]];
      return {keys,update(b,f){
        cap.visible=false;radioPose(0);radioPlugs();K.towel.visible=true;K.layTowel(1);
        K.tapeSet.forEach((g,i)=>K.layTape(i,1));
        const cl=[b>1?1:b<1?0:S(.10,.42,f),b>1?1:b<1?0:S(.58,.9,f)];
        K.cloths.forEach((c,i)=>{c.visible=cl[i]>.01&&b<4;c.position.z=150*(1-cl[i]);c.position.y=64*(1-cl[i])**1.4;});
        for(let i=0;i<4;i++){r.boltMats[i].emissive.setHex(0x6fe0d2);r.boltMats[i].emissiveIntensity=0;seatBolt(i);}
        if(b===0){
          const s=f<.55?-1:1,g=f<.55?L(.04,.5,f):L(.6,1,f),lower=s<0?0:1,upper=s<0?3:2;
          const to=nut(upper).lerp(nut(lower),S(.42,.66,g)),inn=S(0,.18,g);
          K.aim(V(s*mix(330,276,inn),mix(400,276,inn),mix(20,-22,inn)),to,inn*(s<0?1-S(.94,1,g):1));
          r.boltMats[upper].emissiveIntensity=.5*pulse(.16,.28,.42,.6,g);
          r.boltMats[lower].emissiveIntensity=.5*S(.56,.72,g)*(s<0?1-S(.94,1,g):1);
          note('Upper bolt',nut(upper),pulse(.2,.3,2,3,g)*(s<0?1-S(.92,1,g):1),s*46,-58);
          note('Lower bolt',nut(lower),pulse(.58,.7,2,3,g)*(s<0?1-S(.92,1,g):1),s*44,66);
        }
        if(b===2){
          bolts[0].visible=f<.52;
          if(f<.55)undo(0,L(.10,.52,f));else{bolts[0].visible=false;undo(1,L(.62,1,f));}
          if(f<.55)note('Lower bolt',nut(0),pulse(.0,.05,.14,.2,f),-60,-60);
        }
        if(b>=3){bolts[0].visible=bolts[1].visible=false;}
        if(b===3){
          if(f<.54)undo(3,L(.12,.52,f),70);else{bolts[3].visible=false;undo(2,L(.64,1,f),70);}
          if(f>.5)grip(-1,1-S(.52,.64,f));
        }
        if(b===4){
          bolts[3].visible=bolts[2].visible=false;
          K.bag.visible=true;
          for(let i=0;i<4;i++)drop([0,1,3,2][i],L(.10+.19*i,.10+.19*i+.2,f));
        }
      }};
    },
    plugs:()=>{
      K.finishUV();
      K.bag.position.set(348,104,-46);K.bag.rotation.set(-PI/2+.06,0,-.5);
      const BOX=V(742,-622,398);K.box.position.copy(BOX);K.box.rotation.y=-.06;
      const inBox=[BOX.x-6,BOX.y+50,BOX.z-118,1.62];
      // Show the factory plugs without guessing their releases.
      for (const plug of K.plugs) plug.tab.visible=false;
      const chassisHand=(side,away)=>{
        grip(side,away);
        palms[side<0?0:1].position.set(side*(183+58*away),102+20*away,-76+102*away);
      };
      const edge=V();
      function clearPadding(){
        // The face is tilted towards the towel. Keep the bezel and knobs above
        // the existing padded console instead of dropping through the surface.
        stock.updateMatrix();
        let lift=0;
        for (const x of [-166,0,166]) for (const y of [34,90,176]) {
          edge.set(x,y,x===0?8:22).applyMatrix4(stock.matrix);
          if(edge.z>=24) lift=Math.max(lift,K.towelAt(edge.x,edge.z)+3-edge.y);
        }
        stock.position.y+=lift;
      }
      function inspectLooms(){
        const endpoint=V(),out=V(),opening=V();
        K.plugs.forEach((plug,i)=>{
          const loom=K.looms[i];
          loom.visible=true;loom.castShadow=true;
          out.set(0,0,-1).applyQuaternion(plug.g.quaternion);
          endpoint.copy(plug.g.position).addScaledVector(out,plug.len+(plug.wires?33:0));
          // The visible bend draws slack from inside the opening. Its hidden
          // run and maximum available travel are deliberately unspecified.
          opening.set(plug.x*.5+(i-2)*6,49-5*(i%3),-116);
          K.drape(loom,endpoint,out,i<2?82:69,opening,into,78,K.lipFloor(plug.loom+1),14);
        });
      }
      const PILE=[[-20,30,3],[14,26,-2],[-8,52,2],[24,54,-3]];
      const keys=[[0,[-27,27,-.1,.75,.6,5.4,6.2]],[1,[-27,30,-.1,.35,1.2,5.6,6.2]],[1.5,[-12,50,0,-.75,1.35,4.7,4.9]],[2,[-8,54,0,-.7,1.3,4.0,4.5]],
        [2.14,[-14,50,-.85,-.55,1.25,2.2,2.2]],[2.46,[-14,50,-.85,-.55,1.25,2.2,2.2]],[2.62,[-6,52,.15,-.5,1.15,3.4,3.9]],[3,[-6,52,.15,-.5,1.15,3.4,3.9]],
        [3.14,[-18,44,-.9,-.6,1.4,2.0,2.1]],[4,[-12,40,-.9,-.6,1.4,1.8,1.9]],[4.2,[-19,34,4.3,-1.9,1.9,9.2,12.4]],[5,[-15,38,5.0,-2.5,2.1,8.8,11.6]]];
      return {keys,update(b,f){
        cap.visible=false;K.towel.visible=true;K.layTowel(1);
        K.tapeSet.forEach((g,i)=>K.layTape(i,1));
        for(const x of bolts)x.visible=false;
        const marked=b>1?1:0;for(let i=0;i<5;i++)tags(i,b===1?S(.60+.07*i,.67+.07*i,f):marked);
        if(b===0){
          radioPose(S(.12,.86,f));
          for(const side of [-1,1]) chassisHand(side,1-S(0,.12,f));
          note('Move only while the wiring is slack',[0,60,110],pulse(.32,.46,.9,1,f),0,0);
        } else {
          radioPose(1,b===1?L(.04,.5,f):1);
          clearPadding();
          if(b<4){
            chassisHand(-1,0);
            chassisHand(1,b===1?S(.56,.7,f):1);
          }
        }
        if(b<4){
          for(let i=0;i<5;i++) plugPose(i,0);
          inspectLooms();
        }
        if(b===1) note('Tip only if the wiring stays slack',[0,60,110],pulse(.1,.25,.49,.59,f),0,0);
        if(b===2){
          const plug=K.plugs[1];
          const housing=V(0,0,-plug.len/2).applyQuaternion(plug.g.quaternion).add(plug.g.position);
          note('Plug body',housing,pulse(.12,.23,.5,.58,f),-20,-70);
          note('Confirm the release on your car',[0,60,110],pulse(.58,.68,.93,1,f),0,0);
        }
        if(b===3){
          const g=S(.1,.62,f),a=mix(-2.4,.35,g),p=K.plugs[0],c=p.g.position.clone().add(V(0,18,0));
          K.aim(c.clone().add(V(Math.sin(a)*96-30,120+26*Math.sin(g*PI),Math.cos(a)*96)),c.clone().add(V(0,-6,8*Math.cos(a))),.26*S(.02,.1,f));
          note('Stop if the release is unclear',[0,60,110],pulse(.24,.4,.94,1,f),0,0);
        }
        if(b===4){
          // After the confirmed release: show parked plugs without demonstrating
          // a latch action or making a connector travel while the radio moves.
          for(let i=0;i<5;i++) plugPose(i,2);
          inspectLooms();
          note('Box it only after every plug is free',[0,60,110],pulse(0,.07,.16,.25,f),0,0);
          K.box.visible=true;K.bag.visible=true;
          PILE.forEach(([x,y,z],i)=>{const q=bolts[i];q.visible=true;q.position.copy(V(x,y,z).applyEuler(K.bag.rotation).add(K.bag.position));q.quaternion.setFromEuler(new T.Euler(1.5+i,.6*i,1.2));});
          const u=L(.25,.61,f),e=ease(u),supportedY=stock.position.y;
          if(u>0){
            stock.position.set(mix(DOWN[0],inBox[0],e),mix(supportedY,inBox[1],S(.35,1,u))+250*Math.sin(PI*Math.min(1,u*1.02))**.9*(1-.25*u),mix(DOWN[2],inBox[2],e));
            stock.rotation.set(mix(DOWN[3],inBox[3],e)-.35*Math.sin(PI*u),0,.2*Math.sin(PI*u));
          }
          for(const side of [-1,1]) chassisHand(side,S(.60,.69,f));
          const v=L(.63,.98,f),g=ease(v);
          coverPose();
          cap.position.set(mix(690,BOX.x-4,g),mix(272,BOX.y+212,S(.3,1,v))+120*Math.sin(PI*v),mix(-330,BOX.z,g));
          cap.rotation.set(mix(.18,0,g),mix(-.1,-.06,g),0);
        }
      }};
    },
  };
  Object.assign(ctx,{note,grip,coverPose,radioPose,caseMatrix,seatBolt,onBolt,undo,plugPose,plugFree,cables,radioPlugs,tags,REST});
  const lesson=lessons[id]?lessons[id]():await (await import('./cabin-final.js?v=68')).finalLessons(ctx,id);

  let last=0;
  function pose(p){
    p=clamp(Number.isFinite(p)?p:0);last=p;
    const b=Math.min(4,Math.floor(p*5+1e-6)),f=clamp(p*5-b);
    labels=[];lesson.reset?.();K.hideAll();K.restLamp();wrench.visible=false;stock.visible=true;
    r.lamp(false,false);r.concept.visible=false;r.cabin.visible=true;for(const h of palms)h.visible=false;r.fade(r.hoodMats,1);
    lesson.update(b,f,p);
    for(const g of [...K.coverClips,...K.coverLocks])g.visible=false;
  }
  function jobView(p){
    const k=lesson.keys,t=clamp(p)*5;
    let i=0;while(i<k.length-2&&t>=k[i+1][0])i++;
    const [a,A]=k[i],[c,C]=k[i+1],u=ease((t-a)/Math.max(1e-6,c-a));
    return A.map((v,j)=>mix(v,C[j],u));
  }
  pose(radioTail?.92:0);
  return {root:dash.root,setAspect:dash.setAspect,detail:dash.detail,sightline:(yaw,pitch)=>dash.sightline(yaw,pitch>1.05&&pitch<1.46?1.05:pitch),
    update:(_,p)=>pose(p),study:(_,p)=>pose(p),focus:()=>null,jobView,notes};
}
