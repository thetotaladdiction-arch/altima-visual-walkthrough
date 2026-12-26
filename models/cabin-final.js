// The four in-car lessons with the new unit: trial, function, refit, restore.
// Same rule as cabin-jobs.js: every pose comes from progress alone.
import {makeNew} from './cabin-new.js?v=63';
export async function finalLessons(ctx,id){
  const {T,r,K,V,PI,S,L,mix,pulse,clamp,ease,note,coverPose,radioPose,seatBolt,onBolt,undo,plugPose,plugFree,cables,radioPlugs,tags,REST}=ctx;
  const {model,bolts,boltSeats,stock,cap,wrench}=r,N=makeNew(T,r,K);
  K.finishUV();
  const at=o=>model.worldToLocal(o.getWorldPosition(V()));
  // Way of the new unit: 0 seated, 1 slid out, 2 face down on the towel.
  const WAY=[[0,0,0],[4,176,0],[-40,226,.40],[-150,250,.92],[-292,206,1.44],[-384,176,1.755]];
  function way(s){
    if(s<=1)return {y:4*S(0,.3,s),z:176*s,tip:0};
    const x=1+ease(s-1)*(WAY.length-2),i=Math.min(WAY.length-2,Math.floor(x)),f=x-i,a=WAY[Math.max(0,i-1)],b=WAY[i],c=WAY[i+1],d=WAY[Math.min(WAY.length-1,i+2)];
    const [y,z,tip]=b.map((v,k)=>.5*(2*v+(c[k]-a[k])*f+(2*a[k]-5*v+4*c[k]-d[k])*f*f+(3*v-a[k]-3*c[k]+d[k])*f*f*f));return {y,z,tip};
  }
  // The box as one piece with the unit: it keeps its place behind the frame.
  const m0=new T.Matrix4(),m1=new T.Matrix4(),q0=new T.Quaternion(),one=V(1,1,1),sc=V();
  const seat0=new T.Matrix4().compose(V(...N.HOME),q0.setFromEuler(new T.Euler(N.TILT,0,0)),one).invert();
  function boxWithUnit(near=0){
    N.boxPose();N.unit.updateMatrix();
    m1.makeTranslation(N.BOX[0],N.BOX[1]+near*70,N.BOX[2]+near*24);
    m0.copy(N.unit.matrix).multiply(seat0).multiply(m1).decompose(N.box.position,N.box.quaternion,sc);
  }
  // The car's own plugs, laid aside in the opening.
  const ASIDE=[[-206,46,-96,.5,.9,.2],[206,50,-104,.5,-.9,-.2],[214,32,-150,.2,-.5,.3],[-214,30,-150,.1,.5,-.3],[-190,28,-186,.1,.4,.2]]
    .map(([x,y,z,a,b,c])=>({at:V(x,y,z),q:new T.Quaternion().setFromEuler(new T.Euler(PI-a,b,c,'YXZ'))}));
  function plugsAside(){for(let i=0;i<5;i++){const p=K.plugs[i];p.g.visible=true;p.g.position.copy(ASIDE[i].at);p.g.quaternion.copy(ASIDE[i].q);p.tab.rotation.x=0;tags(i,1);}cables();}
  // Everything that stays the same once the old radio is out.
  function openDash(){
    cap.visible=false;stock.visible=false;K.towel.visible=true;K.layTowel(1);K.tapeSet.forEach((g,i)=>K.layTape(i,1));for(const b of bolts)b.visible=false;
  }
  const EDGE=192; // the far edge of the screen on its lean, nearest to you when it leans
  const edgeHand=N.hand('edge',1,N.lean);edgeHand.position.set(155,58,10);
  // Shift lever: the leather boot follows the lever at its top.
  function makeShifter(){
    const grp=N.take(['Gear selector','Selector release button','Selector collar'],'Gear selector',[-48,-640,120]);
    const boot=N.take(['Gear selector boot'],'Gear selector boot',[0,0,0]);
    boot.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position,d=new Float32Array(p.count*3);
      for(let i=0;i<p.count;i++){const y=p.getY(i),x=p.getX(i),z=p.getZ(i),w=1-clamp((Math.hypot(x+39,(y+385)*1.0,(z-305)*.9)-22)/96),k=w*w*(3-2*w);d[3*i+1]=-8.5*k;d[3*i+2]=25*k;}
      o.geometry.morphAttributes.position=[new T.BufferAttribute(d,3)];o.geometry.morphTargetsRelative=true;o.updateMorphTargets();});
    return u=>{grp.rotation.x=.098*u;boot.traverse(o=>{if(o.morphTargetInfluences)o.morphTargetInfluences[0]=u;});};
  }
  const lineMat=new T.MeshBasicMaterial({color:0x6ff0dc,toneMapped:false,depthTest:false,transparent:true});

  const lessons={
    // =====================================================================
    trial:()=>{
      N.deepen();
      const boxHand=N.hand('wide',-1,N.box,1.58),leftEdge=N.hand('edge',-1,N.lean);
      const lit={road:N.road(),gauges:N.wash(['Tachometer and coolant gauge','Speedometer and fuel gauge','Vehicle information display']),
        vents:N.wash(['Center air vents','Left center vent tab','Right center vent tab'],r.factory),hazard:N.wash(['Hazard warning switch'],r.factory,0xff8a70),knobs:N.wash(['Temperature and MAX A/C knob','Fan speed and OFF knob'],r.factory),bag:N.wash(['Passenger air bag status indicator'],r.factory)};
      // One inch above the fan, drawn as a thin measure.
      const inch=new T.Group();inch.name='About one inch';model.add(inch);
      {const bar=(w,h,d,x,y)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),lineMat);m.position.set(x,y,0);m.renderOrder=9;m.userData.pickIgnore=true;inch.add(m)};bar(2.4,40,2.4,0,20);bar(26,2.4,2.4,0,1);bar(26,2.4,2.4,0,40);}
      // Second screen and frame for the side by side view on the towel.
      const demo=N.own('New screen, seen from the back'),back=N.screen.clone(true);demo.add(back);back.position.set(0,0,0);back.scale.setScalar(1.58);back.rotation.x=PI/2;
      demo.position.set(0,19,0);
      const hooks=N.take(['Hook on the back of the screen'],'Clips on the back of the screen',[0,0,0],back);
      const side=N.own('New screen on its frame, from the side'),sf=N.frame.clone(true),ss=N.screen.clone(true);side.add(sf,ss);side.scale.setScalar(1.58);
      const mark=new T.Mesh(new T.BoxGeometry(150,1.6,1.6),lineMat);mark.userData.pickIgnore=true;side.add(mark);
      const keys=[[0,[-10,49,.05,-.95,1.5,5.8,6.2]],[.5,[-18,40,.05,-.1,1.1,6.6,6.9]],[1,[-22,24,.1,1.0,.6,6.6,7.4]],
        [1.16,[-13,15,-2.9,1.4,0,9.2,10.4]],[1.5,[-13,15,-2.6,1.2,0,8.6,10.2]],[1.66,[-9,14,.1,-.35,.1,5.0,5.8]],[2,[-9,14,.1,-.45,.1,5.0,5.8]],
        [2.14,[-20,47,-.05,1.15,-.6,4.0,4.7]],[3,[-9,42,-.05,1.15,-.6,3.7,4.4]],
        [3.0001,[-15,50,0,.6,.05,9.0,6.1]],[4,[-9,48,0,.6,.05,8.8,5.9]],
        [4.0001,[-20,30,.1,.4,1.0,6.9,7.2]],[4.5,[-15,44,.05,-.5,1.3,6.4,6.6]],[5,[-9,50,.05,-1.0,1.5,5.2,5.6]]];
      return {keys,update(b,f){
        openDash();inch.visible=false;mark.visible=false;
        if(b!==3)plugsAside();
        if(b===0){
          // one piece, box end first: the last line of this lesson the other way round
          const g=1-f;N.unitPose(way(2*S(.08,.86,g)));boxWithUnit(S(.2,.7,g));N.layRibbon(2);
          const come=1-S(.0,.07,f);edgeHand.visible=true;edgeHand.position.set(155+90*come,58,10);
          const off=S(.46,.58,f)+come;boxHand.visible=off<.98;boxHand.position.set(-139-60*off,40+20*off,-70+210*off);
          const hold=pulse(.54,.64,.90,.99,f);leftEdge.visible=hold>.02;leftEdge.position.set(-155-90*(1-hold),58,10);
          note('Radio box first, fan up',V(-30,42,-60).applyQuaternion(N.box.quaternion).add(N.box.position),pulse(.20,.27,.43,.48,f),-20,-86);
        }
        if(b===1){
          N.unitPose();N.boxPose();N.layRibbon();edgeHand.visible=true;edgeHand.position.set(155,58,10);
          const w=(a,z)=>pulse(a,a+.04,z-.04,z,f);
          lit.road(pulse(.06,.14,.5,.56,f));lit.gauges(w(.16,.40));lit.bag(1.3*w(.5,.70));lit.hazard(1.2*w(.68,.96));lit.vents(.8*w(.76,.99));lit.knobs(w(.84,1.2));
          note('Road',[-560,470,-330],w(.10,.34),20,-60);note('Gauges',[-560,150,60],w(.18,.42),-10,-64);
          note('PASS AIR BAG',[0,16,9],w(.5,.68),0,58);note('Hazard button',[0,-12,10],w(.70,.83),0,-70);note('Heater knobs',[166,-146,24],w(.85,1.2),-60,56);note('Vents',[-150,2,8],w(.78,1.2),-10,-64);
        }
        if(b===2){
          N.unitPose();N.boxPose();N.layRibbon();edgeHand.visible=true;edgeHand.position.set(155,58,10);
          N.ghost(S(.10,.24,f));const a=mix(-.5,.35,S(.05,.9,f));
          K.aim(V(-190+230*a,380,-20),V(-46+40*a,100,-114),.8*S(.02,.14,f));
          inch.visible=f>.46;inch.position.set(-46,101,-112);inch.scale.y=Math.max(.02,S(.46,.6,f));
          note('Fan on top',[-46,100,-122],pulse(.24,.3,.42,.48,f),-70,-70);note('About 1 inch free',[-34,121,-112],S(.56,.64,f),84,-56);
        }
        if(b===3){
          N.stage(demo,side);demo.position.set(0,19,-240);demo.rotation.y=0;
          side.position.set(0,140,230);side.rotation.set(-.1,0,0);
          const u=S(.24,.52,f);hooks.position.y=-10.4*u;ss.position.set(0,2+10.4*S(.58,.80,f),12.4);
          mark.visible=true;mark.position.set(0,98,13);
          note('Clips one row lower',[118,34,-240+20],pulse(.26,.34,2,3,f),-20,-84);note('Screen sits higher',[90,296,236],S(.62,.72,f),40,60);
        }
        if(b===4){
          const s=2*S(.08,.86,f);N.unitPose(way(s));boxWithUnit(S(.2,.7,f));N.layRibbon(2);edgeHand.visible=true;edgeHand.position.set(155,58,10);
          const g=S(.88,.98,f);edgeHand.position.x+=90*g;edgeHand.visible=g<.98;
          note('Back of the radio box',V(0,26,-64).applyQuaternion(N.box.quaternion).add(N.box.position),S(.9,.96,f),30,-92);
        }
      }};
    },
    // =====================================================================
    function:()=>{
      N.deepen();
      const shift=makeShifter();
      const pedal=N.take(['Brake pedal'],'Foot brake',[-467,-60,-175]);
      const foot=N.shoe();pedal.add(foot);foot.rotation.x=.87;
      const redGlow=new T.Mesh(new T.PlaneGeometry(74,74),new T.MeshBasicMaterial({map:K.text(128,128,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,2,w/2,h/2,w/2);g.addColorStop(0,'rgba(255,70,50,.85)');g.addColorStop(.35,'rgba(255,50,30,.26)');g.addColorStop(1,'rgba(255,40,20,0)');c.fillStyle=g;c.fillRect(0,0,w,h);}),transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));
      redGlow.visible=false;
      const signOf=ink=>new T.MeshBasicMaterial({transparent:true,depthTest:false,depthWrite:false,toneMapped:false,map:K.text(256,256,(c,w,h)=>{
        c.fillStyle='#101317';c.strokeStyle='#59606a';c.lineWidth=5;c.beginPath();c.roundRect(8,8,w-16,h-16,38);c.fill();c.stroke();
        c.fillStyle=c.strokeStyle=ink;c.lineCap='round';c.lineJoin='round';c.beginPath();c.arc(104,64,21,0,7);c.fill();
        c.lineWidth=24;c.beginPath();c.moveTo(94,106);c.lineTo(104,164);c.lineTo(162,170);c.lineTo(176,220);c.stroke();
        c.lineWidth=12;c.beginPath();c.moveTo(70,100);c.lineTo(80,196);c.stroke();c.beginPath();c.arc(176,112,38,0,7);c.fill();})});
      const signOn=new T.Mesh(new T.PlaneGeometry(46,46),signOf('#ff4334')),signOff=new T.Mesh(signOn.geometry,signOf('#3a3f47'));
      for(const m of [signOn,signOff]){m.position.set(-565,190,70);m.rotation.x=-.2;m.renderOrder=20;m.raycast=()=>{};m.userData.pickIgnore=true;m.name='Sample of the air bag sign';model.add(m);}
      const wheelLit=N.wash(['Volume up','Volume down','OK button','Up arrow','Down arrow','Left arrow','Right arrow','Previous track','Next track','Steering wheel Back button','Voice control','Steering wheel Phone button']);
      const pedalLit=N.wash(['Passenger air bag status indicator'],r.factory);
      // Sound rings.
      const ringMat=[0,1,2].map(()=>new T.MeshBasicMaterial({color:0x74f0de,transparent:true,opacity:0,depthWrite:false,depthTest:false,side:T.DoubleSide,toneMapped:false}));
      const ringGeo=new T.RingGeometry(.93,1,72);
      const SPOTS=[[-985,214,-150,-PI/2+.25,.35,1],[985,214,-150,-PI/2+.25,-.35,1],[-1190,-560,360,0,PI/2-.25,2],[1190,-560,360,0,-PI/2+.25,2]].map(([x,y,z,a,c,k])=>{
        const g=new T.Group();g.name='Sound';g.position.set(x,y,z);g.rotation.set(a,c,0,'YXZ');model.add(g);g.userData.pickIgnore=true;
        const m=[0,1,2].map(i=>{const q=new T.Mesh(ringGeo,ringMat[i]);q.renderOrder=8;q.raycast=()=>{};g.add(q);return q;});return {g,m,k};});
      const rear=rearShelf();
      function sound(list,f,size){for(const s of SPOTS)s.g.visible=false;
        for(let i=0;i<3;i++){const q=(f*2+i/3)%1;ringMat[i].opacity=.9*Math.sin(PI*Math.min(1,q*1.02))**.8*S(0,.06,f)*(1-S(.92,1,f));for(const s of list){s.g.visible=true;s.m[i].scale.setScalar(size*(.18+q));}}}
      const keys=[[0,[-3,12,-5.65,1.36,.3,2.9,2.4]],[.46,[-3,12,-5.65,1.36,.3,2.9,2.4]],[.66,[-6,16,-.2,.35,.1,3.4,3.9]],[1,[-6,16,-.1,.3,.1,3.2,3.7]],
        [1.12,[-12,14,.1,1.75,.4,5.0,6.0]],[2,[-9,12,.1,1.85,.4,4.5,5.7]],
        [2.08,[-2,24,-.3,-.6,-.4,17,23.5]],[2.26,[-2,24,-.3,-.6,-.4,17,23.5]],[2.32,[-2,22,-.2,-2.4,1,18,29]],[2.52,[-2,22,-.2,-2.4,1,18,29]],[2.5201,[0,27,0,2.9,-.9,7.4,12.6]],[2.76,[0,24,0,2.9,-.9,7.0,12.0]],[2.7601,[-3,16,-6.4,.1,4.0,6.0,7.4]],[3,[-3,16,-6.4,.1,4.1,5.4,6.8]],
        [3.0001,[-46,-9,-4.5,-4.0,.7,5.0,4.8]],[3.17,[-46,-9,-4.5,-4.0,.7,5.0,4.8]],[3.1701,[-16,34,-.5,-3.4,3.0,4.2,4.0]],[3.36,[-16,34,-.4,-3.3,3.0,4.2,4.0]],[3.48,[-11,17,0,.55,.9,7.4,6.6]],[3.62,[-11,15,.1,1.4,.6,6.0,6.2]],[4,[-10,14,.1,1.3,.6,6.4,6.4]],
        [4.12,[-9,12,.1,1.85,.4,4.6,5.7]],[5,[-7,11,.1,1.9,.4,4.2,5.5]]];
      return {keys,update(b,f){
        openDash();K.towel.visible=false;K.tapeSet.forEach((g,i)=>K.layTape(i,0));N.unitPose();N.boxPose();N.layRibbon();N.leads(1);
        for(const s of SPOTS)s.g.visible=false;rear.visible=false;shift(0);pedal.rotation.x=0;
        r.lamp(true,false);signOn.visible=b===0&&f<.30;signOff.visible=b===0&&f>=.30&&f<.52;foot.visible=b===3;
        const P=N.pages;
        if(b===0){
          N.show(P.start(),.9*S(.5,.6,f));pedalLit(.0+.9*pulse(.66,.74,2,3,f)*(.75+.25*Math.sin(f*40)));
          note(f<.30?'Find this red sign in your gauges':'It goes out after 7 seconds',[-565,152,70],pulse(.03,.07,.48,.52,f),0,0);
          note('Stays on',[0,16,9],pulse(.62,.68,2,3,f),10,62);
        }
        if(b===1){
          const t=f;N.show(t<.08?P.start():t<.2?P.car(0):t<.32?P.car(1):t<.44?P.car(2):t<.50?P.car(3):t<.62?P.car(4):t<.74?P.camera(0):P.camera(1));
        }
        if(b===2){
          N.show(P.radio());
          if(f<.27)sound([SPOTS[0],SPOTS[1]],L(.08,.27,f),230);
          else if(f<.52)sound([SPOTS[2],SPOTS[3]],L(.3,.52,f),300);
          else if(f<.76){rear.visible=true;N.stage(rear);N.table.visible=false;rear.sound(L(.54,.76,f));}
          else wheelLit(1.1*S(.8,.86,f)*(.8+.2*Math.sin(f*50)));
          note('Dash corners',[-985,214,-150],pulse(.08,.12,.22,.26,f),70,-60);note('Front doors',[-1190,-560,360],pulse(.31,.35,.46,.5,f),84,-60);
          note('Rear shelf',rear.at,pulse(.55,.58,.72,.755,f),40,-80);note('Wheel buttons',[-840,0,410],S(.82,.88,f),40,-90);
        }
        if(b===3){
          pedal.rotation.x=.17*S(.04,.12,f);{const q=70*(1-S(0,.04,f));foot.position.set(0,-538+.64*q,342+.77*q);}
          if(f<.175){K.aim(V(-900,60,900),V(-467,-400,0),1.1);K.beam.visible=false;}
          const inR=S(.26,.34,f)*(1-S(.68,.72,f))+S(.80,.85,f);shift(inR);
          N.show(inR>.9?P.reverse():f<.72?P.home():P.music());
          note('Hold the foot brake',[-467,-320,-40],pulse(.02,.05,.14,.17,f),20,-96);note(inR>.5?'R':'P',[-48,-226,360],pulse(.2,.24,.38,.42,f),66,-30);
          note('By itself',[0,330,45],pulse(.44,.5,.62,.67,f),0,-34);note('Music on',[0,330,45],pulse(.73,.75,.79,.81,f),0,-34);note('Backup picture',[0,330,45],S(.88,.93,f),0,-34);
        }
        if(b===4){N.show(P.settings(f>.4));}
      }};
    },
    // =====================================================================
    refit:()=>{
      N.deepen();
      const shift=makeShifter();
      const door=N.take(['Driver door trim','Driver door armrest','Door switches','Mirror control','Window switch'],"Driver's door",[-1120,-100,-90]);
      const holdHand=N.hand('edge',-1,N.lean);holdHand.rotation.z=-PI/2; // it grips the edge nearest to you
      const outside=driveway();
      const keys=[[0,[50,15,-8.2,-.3,1.6,13,17.4]],[.62,[50,15,-8.2,-.3,1.6,13,17.4]],[.8,[-6,62,0,1.8,-.4,5.2,6.0]],[1,[-6,64,0,1.7,-.5,4.8,5.6]],
        [1.14,[-14,50,0,1.05,-.7,4.4,5.4]],[2,[9,50,0,1.05,-.7,4.1,5.2]],
        [2.12,[-6,49,0,.85,.6,6.2,6.4]],[2.31,[-6,49,0,.85,.6,6.2,6.4]],[2.37,[-17,46,-1.9,1.0,.3,3.5,3.3]],[2.47,[-17,46,-1.9,1.0,.3,3.5,3.3]],[2.52,[17,46,1.9,1.0,.3,3.5,3.3]],[2.62,[17,46,1.9,1.0,.3,3.5,3.3]],[2.70,[-5,46,0,2.0,-.5,5.9,6.1]],[3,[5,47,0,2.0,-.5,5.7,5.9]],
        [3.12,[-20,38,.05,2.0,-.5,5.8,6.4]],[3.5,[-18,40,.05,1.9,-.5,5.6,6.4]],[3.62,[-18,42,.05,1.9,-.5,5.6,6.4]],[3.84,[-8,69,0,1.4,-.6,4.9,5.9]],[4,[-6,70,0,1.4,-.6,4.7,5.8]],
        [4.16,[-12,24,-.1,-.6,1.4,8.6,6.4]],[4.46,[-12,22,-.05,-.3,1.2,8.2,6.3]],[4.7,[-10,14,.05,1.4,.5,5.8,6.2]],[5,[-9,13,.05,1.4,.5,5.6,6.1]]];
      return {keys,update(b,f){
        openDash();K.towel.visible=b>0&&b<4;K.tapeSet.forEach((g,i)=>K.layTape(i,b<4?1:0));N.unitPose();N.boxPose();N.leads(b===0?0:1);door.rotation.y=0;shift(0);outside.visible=b===0;
        const P=N.pages;
        if(b===0){
          const o=S(.14,.5,f),on=f<.44;door.rotation.y=-1.02*o;r.lamp(on,false);N.show(on?P.home():null);N.layRibbon();
          note(on?'Car off, door open':'Screen goes dark',on?[-1210,-60,330]:[0,250,48],pulse(.2,.26,.62,.68,f)*(on?1:S(.44,.48,f)),on?30:0,-76);
          note('Still open behind it',[60,120,-110],S(.84,.92,f),0,96);
        }
        if(b===1){
          N.layRibbon();N.leads(L(.26,.74,f));N.ghost(S(.06,.18,f)*(1-S(.94,1,f)));
          K.aim(V(-130,396,10),V(mix(-60,10,S(.1,.9,f)),95,-116),.7*S(.02,.1,f));
          note('Fan stays free',[-46,100,-122],S(.76,.84,f),20,-90);note('Cables to the sides',[-188,48,-140],S(.8,.88,f),30,96);
        }
        if(b===2){
          // Screen unclipped and leaning forward for the lower pair, back up for the upper.
          const down=S(.02,.10,f)*(1-S(.62,.70,f));
          N.unitPose({open:.98*down});N.lean.position.z=2.4+16*down;N.lean.position.y+=-6*down;N.layRibbon(4*down);
          const H=pulse(.0,.03,.67,.73,f);
          edgeHand.visible=false;holdHand.visible=H>.02;holdHand.position.set(36,EDGE+70*(1-H),10+30*(1-H));
          const start=(i,a,z)=>{const u=L(a,z,f),B=boltSeats[i];if(u<=0&&f<a){bolts[i].visible=false;return;}
            const out=4+24*(1-S(.3,1,u))+70*(1-S(0,.3,u)),turn=-u*9;bolts[i].visible=true;seatBolt(i);bolts[i].position.copy(B.at).addScaledVector(B.axis,out);bolts[i].rotateY(turn);};
          start(0,.10,.18);start(1,.14,.22);start(3,.18,.26);start(2,.22,.30);
          const snug=(i,a,z)=>{const u=L(a,z,f);if(u<=0)return;if(u>=1){seatBolt(i);return;}
            const g=S(0,.2,u),t=S(.26,.76,u),c=S(.84,1,u);onBolt(i,{gap:110*(1-g)+110*c,out:4*(1-t),angle:-.9*t,swing:-.45*t+.22});if(c>0){seatBolt(i);}};
          snug(0,.34,.48);snug(1,.50,.63);snug(3,.72,.85);snug(2,.86,.985);
          if(f>=1)for(let i=0;i<4;i++)seatBolt(i);
          note('Start by hand',boltSeats[0].at,pulse(.11,.15,.27,.32,f),-10,88);note('Hold it all the time',model.worldToLocal(N.lean.localToWorld(V(36,EDGE-6,0))),pulse(.18,.22,.3,.34,f),70,70);
        }
        if(b>=3){for(let i=0;i<4;i++)seatBolt(i);N.layRibbon();}
        if(b===3){
          const u=S(.06,.62,f),set=S(.66,.80,f);
          N.wingPose({lift:mix(330,34,u)-34*set,z:mix(-10,0,u),tip:-.16*(1-S(.3,.95,u))});
          note('Clips point down',[-217,N.wing.position.y-34,-40],pulse(.08,.14,.30,.36,f),60,70);note('Flat all around',[80,180,-90],S(.86,.92,f),0,96);
        }
        if(b===4){
          N.wingPose();r.lamp(true,false);const inR=S(.34,.46,f);shift(inR);N.show(inR>.9?P.reverse():P.home());
          note(inR>.5?'R':'P',[-48,-226,360],pulse(.12,.2,.56,.64,f),70,-24);note('Backup picture',[0,330,45],S(.76,.84,f),0,-34);
        }
      }};
    },
    // =====================================================================
    restore:async()=>{
      N.deepen();
      const leftHold=N.hand('edge',-1,N.lean);
      const {makeBench}=await import('./bench.js?v=63');
      const battery=[makeBench(T,'off'),makeBench(T,'reconnect')];
      for(const b of battery){ctx.dash.root.add(b.root);b.root.visible=false;}
      function clamp3(i,t){for(const b of battery)b.root.visible=false;const b=battery[i];if(t===null)return;b.root.visible=true;b.update(i?'reconnect':'off',t);}
      const shift=makeShifter();
      const H=N.J.harness(),mates=N.own('Harness of the new radio'),ant=N.J.antennaAdapter(),sq=N.J.squareAdapter();mates.add(H,ant,sq);
      const glow=[ant,sq].map(g=>{const m=new Map();g.userData.socket.traverse(o=>{if(o.isMesh&&!Array.isArray(o.material)){if(!m.has(o.material))m.set(o.material,Object.assign(o.material.clone(),{emissive:new T.Color(0x63d8c8),emissiveIntensity:0}));o.material=m.get(o.material);}});return [...m.values()];});mates.scale.setScalar(1.58);
      const hu=H.userData,flip=new T.Quaternion().setFromAxisAngle(V(0,1,0),PI);
      const FREE=[{at:V(-86,72,64),q:new T.Quaternion().setFromEuler(new T.Euler(PI-.5,.5,.1,'YXZ'))},{at:V(66,70,60),q:new T.Quaternion().setFromEuler(new T.Euler(PI-.55,-.4,-.1,'YXZ'))}];
      const ADAPT=[[2,ant.userData,{at:V(164,78,34),q:new T.Quaternion().setFromEuler(new T.Euler(PI-.6,-.55,-.1,'YXZ'))},V(110,52,-250)],[4,sq.userData,{at:V(-170,78,30),q:new T.Quaternion().setFromEuler(new T.Euler(PI-.6,.55,.1,'YXZ'))},V(-118,52,-250)]];
      const INSIDE=[V(-74,64,-262),V(64,58,-262)],SOCK=N.boxIn.userData.sockets;
      // The new harness stays on the radio box. e brings the two white pairs
      // from inside the dash to its edge, gap opens each pair (in units).
      function pairs(e,gap){
        mates.visible=true;[[0,hu.wide],[1,hu.small]].forEach(([i,m])=>{const p=K.plugs[i],F=FREE[i];p.g.visible=true;
          p.g.position.copy(INSIDE[i]).lerp(F.at,e);p.g.position.y+=26*Math.sin(PI*e);p.g.quaternion.copy(F.q);
          const d=V(0,0,1).applyQuaternion(F.q);m.position.copy(p.g.position).addScaledVector(d,-6+gap[i]);m.position.y-=.22*gap[i];m.position.divideScalar(1.58);m.quaternion.copy(F.q).multiply(flip);});
        N.box.updateWorldMatrix(true,true);N.J.seat(hu.power,SOCK.power,0);N.J.seat(hu.yellow,SOCK.vin,0);
        hu.case.position.set(mix(150,214,e),mix(40,-150,e)+40*Math.sin(PI*e),mix(-250,92,e)).divideScalar(1.58);hu.case.rotation.set(.35*e,.2-PI/2,0);
        hu.blue.position.set(mix(120,170,e),mix(50,-120,e),mix(-256,64,e)).divideScalar(1.58);hu.blue.rotation.set(.4,2.2,0);hu.lay({sag:10,slack:.3});
        ADAPT.forEach(([i,a,F,from],k)=>{const p=K.plugs[i];p.g.visible=true;p.g.position.copy(from).lerp(F.at,e);p.g.position.y+=22*Math.sin(PI*e);p.g.quaternion.copy(F.q);
          const d=V(0,0,1).applyQuaternion(F.q);a.socket.position.copy(p.g.position).addScaledVector(d,10+gap[2+k]);a.socket.position.y+=.15*gap[2+k];a.socket.position.divideScalar(1.58);a.socket.quaternion.copy(F.q).multiply(flip);});
        const A=ant.userData,Q=sq.userData;N.J.seat(A.plug,SOCK.antenna,0);N.J.seat(Q.plug,SOCK.usbTop,0);
        A.blue.position.copy(A.socket.position).add(V(16,-26,20));A.blue.rotation.set(.9,.5,0);A.lay({sag:6,slack:.3});Q.lay({sag:6,slack:.3});
      }
      const keys=[[0,[-56,46,-1.05,.85,.5,5.8,5.1]],[.5,[-52,46,-1.05,.8,.5,5.5,4.8]],[.5001,[-10,49,.1,.2,-.3,9.6,7.6]],[1,[-7,48,.1,.2,-.3,9.3,7.4]],
        [1.0001,[-16,32,.05,1.9,-.2,6.4,6.8]],[1.24,[-10,45,0,1.0,.5,6.3,6.6]],[1.46,[-10,46,0,1.1,.3,6.2,6.6]],[1.55,[-19,36,.1,.2,1.2,7.0,7.4]],[1.69,[-10,46,-.05,0,.9,4.6,5.1]],[2,[-8,47,-.05,0,.9,4.4,4.9]],
        [2.0001,[-10,50,-.1,-.55,1.25,4.4,4.7]],[3,[-6,54,0,-.6,1.2,3.7,4.3]],
        [3.0001,[-20,28,0,.5,.9,6.8,6.9]],[3.32,[-14,34,0,1.0,.2,5.6,5.8]],[3.42,[-7,46,0,1.0,-.3,5.3,5.5]],[3.68,[-7,46,0,1.0,-.3,5.3,5.5]],[3.8,[-16,34,0,1.6,-.4,5.9,6.4]],[4,[-13,26,0,1.6,-.3,5.9,6.4]],
        [4.0001,[-56,46,-1.05,.75,.5,5.8,5.1]],[4.42,[-52,46,-1.1,.45,.5,4.7,4.1]],[4.4201,[-12,24,-.1,-.7,1.3,8.0,6.2]],[4.72,[-12,22,-.1,-.6,1.2,7.8,6.1]],[4.86,[-9,14,.05,1.2,.4,5.2,5.6]],[5,[-8,13,.05,1.2,.4,5.0,5.5]]];
      const TABLE={radio:[-20,-60,30],cap:[10,0,-230],bag:[250,8,210]};
      const PILE=[[-20,30,3],[14,26,-2],[-8,52,2],[24,54,-3]];
      function bagOf(x,y,z,ry){K.bag.visible=true;K.bag.position.set(x,y,z);K.bag.rotation.set(-PI/2+.06,0,ry);
        PILE.forEach(([a,c,d],i)=>{const q=bolts[i];q.visible=true;q.position.copy(V(a,c,d).applyEuler(K.bag.rotation).add(K.bag.position));q.quaternion.setFromEuler(new T.Euler(1.5+i,.6*i,1.2));});}
      return {keys,update(b,f){
        model.visible=true;clamp3(0,null);shift(0);for(const x of bolts)x.visible=false;
        for(let i=0;i<5;i++)tags(i,1);
        if(b===0){
          if(f<.5){clamp3(0,.795);model.visible=false;return;}
          stock.visible=true;coverPose();N.stage(stock,cap,K.bag,...bolts);
          stock.position.set(-10,128,150);stock.rotation.set(-PI/2+.02,0,.06);
          cap.position.set(20,2,-330);cap.rotation.set(0,-.05,0);bagOf(150,10,300,-.35);
          note(f<.78?'Old radio':'Bag with 4 bolts',f<.78?[-60,150,-20]:[146,24,240],pulse(.56,.62,.98,1,f),f<.78?-60:-90,f<.78?70:10);note('Old cover',[60,58,-372],pulse(.62,.68,.98,1,f),40,-50);
          return;
        }
        openDash();
        if(b===1){
          N.unitPose();N.boxPose();for(let i=0;i<4;i++)seatBolt(i);
          for(const i of f<.48?[2,3,4]:[3])plugFree(i,ASIDE[i]);
          const lift=S(.02,.16,f);
          if(f<.24)N.wingPose({lift:320*lift,z:60*S(.1,.2,f),tip:-.3*lift});
          if(f<.48){N.leads(1);const lean=S(.17,.21,f)*(1-S(.42,.46,f));N.unitPose({open:.98*lean});N.lean.position.z=2.4+16*lean;N.lean.position.y-=6*lean;
            const H=pulse(.14,.18,.44,.48,f);leftHold.rotation.z=-PI/2;leftHold.visible=H>.02;leftHold.position.set(36,EDGE+70*(1-H),10+30*(1-H));
            const go=(i,a,z)=>{const u=L(a,z,f);if(u<=0)return;const B=boltSeats[i];onBolt(i,{gap:110*(1-S(0,.2,u))+0,out:26*S(.24,.72,u)+80*S(.76,1,u),angle:2.2*S(.24,.72,u),swing:.2-.4*S(.24,.72,u)});if(u>=1){bolts[i].visible=false;wrench.visible=false;}};
            go(0,.20,.29);go(1,.28,.36);go(3,.35,.42);go(2,.41,.475);N.layRibbon(3*lean);}
          else{
            for(const x of bolts)x.visible=false;
            N.unitPose(way(2*S(.48,.67,f)));boxWithUnit(S(.53,.64,f));N.layRibbon(2);
            pairs(S(.53,.67,f),[64*S(.71,.76,f),64*S(.79,.84,f),54*S(.87,.91,f),54*S(.94,.98,f)]);
            [pulse(.84,.87,.92,.94,f),pulse(.91,.94,2,3,f)].forEach((k,i)=>glow[i].forEach(m=>m.emissiveIntensity=.42*k));
            K.plugs[0].tab.rotation.x=-.13*pulse(.68,.70,.75,.78,f);K.plugs[1].tab.rotation.x=-.13*pulse(.76,.78,.83,.86,f);
          }
          cables();
          note('Wide white plug',FREE[0].at,pulse(.67,.69,.77,.79,f),-16,-84);note('Smaller white plug',FREE[1].at,pulse(.77,.79,.85,.87,f),24,-84);
          note('Antenna adapter',ADAPT[0][1].socket.position.clone().multiplyScalar(1.58),pulse(.85,.87,.93,.95,f),-30,70);note('USB adapter',ADAPT[1][1].socket.position.clone().multiplyScalar(1.58),pulse(.92,.94,2,3,f),30,70);
        }
        if(b===2){
          radioPose(1,1);
          [1,0,2,3,4].forEach((i,k)=>{const a=.06+.18*k,u=L(a,a+.17,f);plugPose(i,2-S(0,.6,u)-S(.62,.95,u),pulse(.62,.7,.9,1,u));});
          cables();const i=[1,0,2,3,4][Math.min(4,Math.floor(L(.06,.96,f)*5))];
          note(K.plugs[i].short+' to '+K.plugs[i].short,at(K.plugs[i].socket),pulse(.04,.08,.95,.99,f),-20,86);
        }
        if(b===3){
          const tip=1-S(.02,.14,f),slide=1-S(.13,.30,f);radioPose(tip>0?1:slide,tip);radioPlugs();
          const start=(i,a,z)=>{const u=L(a,z,f),B=boltSeats[i];if(f<a){bolts[i].visible=false;return;}seatBolt(i);bolts[i].position.copy(B.at).addScaledVector(B.axis,3+24*(1-S(.3,1,u))+70*(1-S(0,.3,u)));bolts[i].rotateY(-u*9);};
          [[0,.32],[1,.35],[3,.38],[2,.41]].forEach(([i,a])=>start(i,a,a+.08));
          const snug=(i,a,z)=>{const u=L(a,z,f);if(u<=0)return;if(u>=1){seatBolt(i);return;}const t=S(.26,.76,u),c=S(.84,1,u);onBolt(i,{gap:110*(1-S(0,.2,u))+110*c,out:3*(1-t),angle:-.9*t,swing:-.45*t+.22});if(c>0)seatBolt(i);};
          snug(3,.50,.59);snug(2,.59,.68);
          if(f>.68)for(let i=0;i<4;i++)seatBolt(i);
          const u=S(.68,.88,f),snap=[S(.90,.93,f),S(.95,.98,f)];
          if(f>.68)coverPose({lift:300*(1-u),left:14*(1-snap[0])*S(.6,1,u),right:14*(1-snap[1])*S(.6,1,u),tilt:0});
          note('By hand first',boltSeats[3].at,pulse(.36,.4,.47,.5,f),30,-90);note('Snap',[246,112,-70],pulse(.95,.97,2,3,f),10,64);
        }
        if(b===4){
          if(f<.42){clamp3(1,mix(.26,.395,S(0,.94,f/.42)));model.visible=false;return;}
          radioPose(0);radioPlugs();for(const p of K.plugs)p.g.visible=true;for(let i=0;i<4;i++)seatBolt(i);coverPose();K.towel.visible=false;K.tapeSet.forEach((g,i)=>K.layTape(i,0));
          r.lamp(true,false);const inR=S(.56,.66,f);shift(inR);N.old.visible=inR>.9;
          note(inR>.5?'R':'P',[-48,-226,360],pulse(.46,.5,.70,.76,f),70,-24);note('Backup picture',[0,262,20],S(.86,.92,f),0,-34);
        }
      }};
    },
  };
  // Rear shelf with its two speakers and the rear window, seen from the front seats.
  function rearShelf(){
    const g=N.own('Rear shelf');const mat=(c,q=.9)=>new T.MeshStandardMaterial({color:c,roughness:q});
    const put=(geo,m,x,y,z,label)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;o.userData.pickLabel=label;g.add(o);return o;};
    const cloth=mat(0x2b2d31,.96),leather=mat(0x24262a,.6),dark=mat(0x0c0d0f,.8);
    const s=new T.Shape();s.moveTo(-620,0);s.lineTo(620,0);s.lineTo(560,330);s.quadraticCurveTo(0,420,-560,330);s.closePath();
    const shelf=new T.ExtrudeGeometry(s,{depth:16,bevelEnabled:true,bevelSize:5,bevelThickness:5,bevelSegments:3});shelf.rotateX(-PI/2);put(shelf,cloth,0,240,30,'Rear shelf');
    // Rear window above the shelf.
    const w=new T.Shape();w.moveTo(-580,0);w.lineTo(580,0);w.quadraticCurveTo(520,250,440,390);w.quadraticCurveTo(0,430,-440,390);w.quadraticCurveTo(-520,250,-580,0);
    const glass=put(new T.ShapeGeometry(w,24),new T.MeshStandardMaterial({color:0x8fa3ad,roughness:.12,metalness:.1,emissive:0x5f7480,emissiveIntensity:.55}),0,258,-300,'Rear window');glass.rotation.x=.5;glass.castShadow=false;
    for(let i=0;i<9;i++){const l=put(new T.BoxGeometry(1060-i*26,2,1),mat(0x5a2f22,.6),0,40+i*36,1,'Rear window');g.remove(l);glass.add(l);l.castShadow=false;}
    // Roof lining and side trim around the window.
    {const o=new T.Shape();o.moveTo(-1700,-420);o.lineTo(1700,-420);o.lineTo(1700,1100);o.lineTo(-1700,1100);o.closePath();const h=new T.Path(w.getPoints(24).reverse());o.holes.push(h);
      const t=new T.Mesh(new T.ExtrudeGeometry(o,{depth:10,bevelEnabled:true,bevelSize:4,bevelThickness:6,bevelSegments:3}),mat(0x66686a,.95));t.position.z=-6;t.receiveShadow=true;t.userData.pickLabel='Rear window trim';glass.add(t);}
    // Seat back with three headrests.
    const round=(W,H,D,R)=>{const q=new T.Shape(),a=W/2,b=H/2;q.moveTo(-a+R,-b);q.lineTo(a-R,-b);q.quadraticCurveTo(a,-b,a,-b+R);q.lineTo(a,b-R);q.quadraticCurveTo(a,b,a-R,b);q.lineTo(-a+R,b);q.quadraticCurveTo(-a,b,-a,b-R);q.lineTo(-a,-b+R);q.quadraticCurveTo(-a,-b,-a+R,-b);
      const e=new T.ExtrudeGeometry(q,{depth:D,bevelEnabled:true,bevelSize:18,bevelThickness:18,bevelSegments:6,curveSegments:16});e.translate(0,0,-D/2);return e;};
    for(const x of [-385,385]){put(round(440,620,70,60),leather,x,-90,110,'Rear seat').rotation.x=-.24;put(round(270,470,20,60),mat(0x2f3136,.7),x,-60,164,'Rear seat').rotation.x=-.24;}
    put(round(250,620,60,40),leather,0,-90,104,'Rear seat').rotation.x=-.24;
    for(const x of [-385,0,385]){const h=put(round(x?190:170,x?110:70,46,34),leather,x,x?296:268,54,'Rear headrest');h.rotation.x=-.14;for(const q of [-1,1])put(new T.CylinderGeometry(5,5,60,12),mat(0xa8adb1,.3),x+q*42,232,52,'Rear headrest');}
    const spots=[];
    for(const x of [-300,300]){
      const o=new T.Group();o.position.set(x,263,-140);o.rotation.x=-PI/2;g.add(o);
      const e=new T.Mesh(new T.CylinderGeometry(1,1,8,56),dark);e.rotation.x=PI/2;e.scale.set(124,8,82);e.scale.set(124,1,82);e.userData.pickLabel='Rear speaker';o.add(e);
      const rim=new T.Mesh(new T.TorusGeometry(1,.045,12,72),mat(0x1a1b1e,.5));rim.scale.set(126,84,90);rim.userData.pickLabel='Rear speaker';o.add(rim);
      const dots=new T.InstancedMesh(new T.CircleGeometry(3.1,10),mat(0x34373b,.7),400),m=new T.Matrix4();let n=0;
      for(let a=-12;a<=12;a++)for(let c=-8;c<=8;c++){const X=a*9.6+(c%2?4.8:0),Y=c*9;if((X/114)**2+(Y/74)**2<1&&n<400)dots.setMatrixAt(n++,m.makeTranslation(X,Y,4.6));}
      dots.count=n;dots.userData.pickLabel='Rear speaker';o.add(dots);
      const mats=[0,1,2].map(()=>new T.MeshBasicMaterial({color:0x74f0de,transparent:true,opacity:0,depthWrite:false,depthTest:false,side:T.DoubleSide,toneMapped:false}));
      spots.push(mats.map(q=>{const h=new T.Mesh(new T.RingGeometry(.94,1,72),q);h.position.z=12;h.renderOrder=8;h.raycast=()=>{};o.add(h);return h;}));
    }
    g.at=[-300,270,-140];
    g.sound=f=>{for(const list of spots)list.forEach((h,i)=>{const q=(f*2+i/3)%1;h.scale.set(250*(.3+q),180*(.3+q),1);h.position.z=12+90*q;h.material.opacity=.9*Math.sin(PI*q)**.8*S(0,.08,f)*(1-S(.92,1,f));});};
    return g;
  }
  // What the open door shows: garage floor and wall in soft light.
  function driveway(){
    const g=N.own('Garage');const m=new T.MeshStandardMaterial({color:0x6d7073,roughness:.95}),w=new T.MeshStandardMaterial({color:0x8a8d8f,roughness:.96});
    const floor=new T.Mesh(new T.PlaneGeometry(9000,12000),m);floor.rotation.x=-PI/2;floor.position.set(-5600,-1480,-1500);floor.receiveShadow=true;g.add(floor);
    const wall=new T.Mesh(new T.PlaneGeometry(14000,5200),w);wall.rotation.y=PI/2;wall.position.set(-6400,900,-1500);g.add(wall);const strip=new T.Mesh(new T.PlaneGeometry(14000,360),new T.MeshStandardMaterial({color:0x4d565d,roughness:.9}));strip.rotation.y=PI/2;strip.position.set(-6390,-1300,-1500);g.add(strip);
    for(let i=0;i<5;i++){const j=new T.Mesh(new T.PlaneGeometry(9000,14),new T.MeshStandardMaterial({color:0x4b4e50,roughness:.95}));j.rotation.x=-PI/2;j.position.set(-5600,-1478,-4200+i*1500);g.add(j);}
    for(const o of [floor,wall])o.userData.pickLabel='Garage';return g;
  }
  const lesson=await lessons[id]();
  return {...lesson,reset:N.reset,N};
}
