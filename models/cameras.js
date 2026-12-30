// Concept illustrations for the owner's US 2025 Altima SR AWD: black paint,
// 8-inch standard radio, one factory rear camera just above the licence plate
// and no Around View Monitor. The Joying JY-UTS23N12 face follows its listed
// 310 x 192 mm outline. Frame fit, wiring, pinouts and the kit's camera spots
// are unconfirmed and drawn as examples only. No part dimensions, software
// controls, connector layouts, vehicle mounting points or measured fields of
// view are implied.
export function makeCameras(T, id, factoryRear=false) {
  const pi=Math.PI, half=pi/2;
  const clamp=x=>Math.max(0,Math.min(1,x));
  const ease=(x,a,b)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x);};
  const pulse=(x,a,b,c,d)=>ease(x,a,b)*(1-ease(x,c,d));
  const put=(p,m,x=0,y=0,z=0)=>{
    if(p)p.add(m);
    m.position.set(x,y,z);return m;
  };
  const pickNames=new Map([
    ['Illustrative loose camera','Loose camera illustration'],
    ['Joying JY-UTS23N12 · 310 × 192 mm face · illustration','Joying display illustration'],
    ['PASS AIR BAG status light','Passenger air bag status light'],
    ['Manual climate controls · reference','Manual climate controls'],
    ['Soft cable marker','Cable label'],['Mounting collar','Example mounting collar'],
    ['Flexible seal','Example weather seal'],['Attached lead and flexible strain relief','Camera lead and strain relief'],
    ['Supplied template · example only','Example mounting template'],
    ['Loose parts on a padded work surface','Padded work surface'],['Padded tray for the loose cameras','Padded camera tray'],
    ['Matte test card','Opaque camera test card'],['Private record · app version, profiles, targets','Setup notebook'],
    ['PRNDL selector gate','Gear selector surround'],['START/STOP button','Ignition START/STOP button'],
    ['Electronic parking brake switch','Electronic parking brake switch'],['Automatic shift lever','Automatic shift lever'],
    ['Selected gear status','Illustrated gear status'],['Stationary accelerator','Accelerator pedal'],['Foot brake','Brake pedal'],
    ['Left · soft cone','Soft cone test target'],['Right · foam block','Foam block test target'],
  ]);
  const group=(p,name,...xyz)=>{
    const g=put(p,new T.Group(),...xyz);g.name=name;
    const label=pickNames.get(name);
    if(label) g.userData.pickLabel=label;
    else if(name.endsWith(' example lead')) g.userData.pickLabel=name;
    return g;
  };
  const root=group(null,'Camera checks · '+id);
  const paint=(color,metalness=.12,roughness=.47)=>new T.MeshStandardMaterial({color,metalness,roughness});
  const flat=color=>new T.MeshBasicMaterial({color});
  // True-colour finishes: black housings read black, satin reads silver and
  // orange stays orange. Earlier blue-grey tints are gone.
  const ebony=paint(0x121316,.2,.45),coal=paint(0x2b2d31,.25,.41),rubber=paint(0x1b1c1f,.08,.8);
  const slate=paint(0x5b5f65,.52,.46),concrete=paint(0x8f9497,.04,.88);
  const teal=paint(0x0c8a7c),aqua=flat(0x6fe9cb),ivory=paint(0xf2f1ea,.04,.65),orange=paint(0xf27728,.05,.67);
  const deep=paint(0x0a0b0d,.31,.19);
  const gunmetal=paint(0x45464a,.68,.34), chamfer=paint(0xb2b3b4,.74,.30);
  const anodized=paint(0x242529,.63,.40), satin=paint(0x9da0a3,.61,.34);
  const recessed=paint(0x0c0d0f,.16,.64), molding=paint(0x17181b,.14,.52);
  const silicone=paint(0x2c2e32,.07,.59), boot=paint(0x18191c,.03,.72);
  const smoked=paint(0x0b0e11,.17,.18);
  const blackout=flat(0x040506), panel=paint(0x1e2024,.12,.62);
  const ink='#16181c';
  const feature=['#75edca','#f3c166','#7fd3ff','#fea792'];
  const names=['LEFT','RIGHT','FRONT','REAR'];
  const mesh=(p,g,m,...xyz)=>put(p,new T.Mesh(g,m),...xyz);
  // Reuse immutable geometry within this scene. Each camera can still be
  // posed independently and the viewer owns normal scene disposal.
  const cache=new Map();
  function fixed(key,build){
    if(!cache.has(key))cache.set(key,build());
    return cache.get(key);
  }
  function surface(material,strength,streaked=false) {
    const size=64, data=new Uint8Array(size*size*4);
    let seed=9373;
    for(let v=0;v<size;v++){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      const grain=(seed>>>24)-128;
      for(let u=0;u<size;u++){
        seed=(Math.imul(seed,1664525)+1013904223)>>>0;
        const random=(seed>>>24)-128;
        const luma=Math.round(128+(streaked ? .53*grain+.09*random : .57*random));
        const pixel=(v*size+u)*4;
        data[pixel]=data[pixel+1]=data[pixel+2]=luma;
        data[pixel+3]=255;
      }
    }
    const tex=new T.DataTexture(data,size,size);
    tex.wrapS=tex.wrapT=T.RepeatWrapping;
    tex.generateMipmaps=true;
    tex.minFilter=T.LinearMipmapLinearFilter;
    tex.magFilter=T.LinearFilter;
    tex.repeat.set(streaked ? 1 : 5,streaked ? 12 : 5);
    tex.needsUpdate=true;
    const result=material.clone();
    result.bumpMap=tex;
    result.bumpScale=strength;
    return result;
  }
// Camera finishes and test-lot artwork revised in v66.
  const machined=surface(satin,.0055,true), turnedAnodized=surface(anodized,.0042,true);
  const matteHousing=surface(molding,.009), gripRubber=surface(boot,.011);
  function rect(p,x,y,z,w,h,d,r,m) {
    r=Math.min(w/2,h/2,r);
    const k=Math.min(d*.24,.015);
    const geo=fixed('box:'+ [w,h,d,r],()=>{
      const a=w/2,b=h/2,s=new T.Shape();
      s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);
      s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);
      s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);
      return new T.ExtrudeGeometry(s,{depth:d-2*k,bevelThickness:k,bevelSize:k,bevelSegments:2,steps:1,curveSegments:r>.08?7:3});
    });
    return mesh(p,geo,m,x,y,z-d/2+k);
  }
  function torus(p,x,y,z,r,t,m,arc=2*pi) {
    return mesh(p,fixed('ring:'+ [r,t,arc],()=>new T.TorusGeometry(r,t,8,56,arc)),m,x,y,z);
  }
  function pipe(p,points,r,m) {
    const curve=new T.CatmullRomCurve3(points.map(q=>new T.Vector3(...q)));
    const tube=mesh(p,new T.TubeGeometry(curve,36,r,16),m);
    // Close the illustrative crop without inventing a connector or pinout.
    const cap=mesh(tube,new T.CircleGeometry(r,16),m);
    cap.position.copy(curve.getPointAt(1));
    cap.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),curve.getTangentAt(1));
    return tube;
  }
  function plane(p,x,y,z,w,h,m) {
    return mesh(p,fixed('plane:'+ [w,h],()=>new T.PlaneGeometry(w,h)),m,x,y,z);
  }
  function texture(w,h,draw) {
    if(typeof document==='undefined') return null;
    const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
    const c=canvas.getContext('2d');
    if(!c)return null;
    draw(c,w,h);
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
    return map;
  }
  function print(w,h,draw,lit=false) {
    const map=texture(w,h,draw);
    return map?new T.MeshBasicMaterial({map,toneMapped:!lit}):flat(0x2a2d33);
  }
  function text(c,str,x,y,size,color='#f6f7f8',weight=700) {
    c.textAlign='center';c.textBaseline='middle';c.font=weight+' '+size+'px Arial, sans-serif';
    c.fillStyle=color;c.fillText(str,x,y);
  }
  // Labels are drawn at twice their nominal size so they stay crisp when
  // the viewer zooms in.
  function title(str,color='#f4f6f8',back=ink,width=384) {
    return print(width*2,192,(c,w,h)=>{
      c.fillStyle=back;c.fillRect(0,0,w,h);text(c,str,w/2,100,136,color);
    });
  }
  function rr(c,x,y,w,h,r) {
    c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);
    c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();
  }
  // Axial profiles run back to front. Recesses, rolled shoulders, rubber
  // lips and material changes are illustrative, never machining dimensions.
  // Shade nested, permanently joined lip profiles independently of the
  // moving camera. These values follow the existing points in each section.
  const lipShades={
    'Lens shroud':[.48,.64,.84,.97,1,.97,.94,.88,.61,.55,.47,.48],
    'Recessed retainer':[.43,.48,.78,.87,.82,.74,.61,.45,.43],
    'Weather lip':[.56,.68,.88,1,.98,.81,.62,.56],
    'Rolled collar':[.61,.69,.86,.97,1,.87,.86,.97,1,1,.94,.84,.78,.76,.84,.98,1,.95,.75,.58,.55,.61],
    'Flexible weather seal':[.53,.65,.69,.79,.93,1,.94,.88,.77,.68,.86,.98,.94,.81,.65,.58,.49,.47,.46,.48,.51,.53]
  };
  const lined=new Map();
  function turn(parent,name,profile,material,n=56){
    const form=new T.LatheGeometry(profile.map(([r,z])=>new T.Vector2(r,z)),n);
    form.rotateX(half);
    const tones=lipShades[name];
    if(tones){
      const values=new Uint8Array(form.attributes.position.count*3);
      for(let i=0;i<values.length;i+=3){
        const shade=tones[(i/3)%profile.length]??1;
        values.fill(Math.round(255*shade),i,i+3);
      }
      form.setAttribute('color',new T.BufferAttribute(values,3,true));
      if(!lined.has(material)){
        const tinted=material.clone();
        tinted.vertexColors=true;
        lined.set(material,tinted);
      }
      material=lined.get(material);
    }
    const part=mesh(parent,form,material);
    part.name=name;
    return part;
  }
  let coating=null;
  function opticalFace(parent,detail){
    // Map the optical stack radially across the exterior dome. The coloured
    // coating and iris remain under the moving specular environment reflection.
    if(!coating){
      coating=paint(0x101b24,.08,.108);
      coating.name='Optical glass';
      coating.envMapIntensity=.84;
      const picture=texture(384,384,(c,w,h)=>{
        c.translate(w*.5,h*.5);
        function arc(x,y,r,start,end,color,weight){
          c.beginPath();c.arc(x,y,r,start,end);c.lineWidth=weight;c.strokeStyle=color;c.stroke();
        }
        const layers=c.createRadialGradient(0,0,0,0,0,192);
        for(const [at,value] of [[0,'#04070b'],[.32,'#05090e'],[.361,'#0e171c'],[.381,'#172d32'],
          [.407,'#234044'],[.432,'#101e25'],[.5,'#192332'],[.61,'#101d28'],
          [.74,'#182834'],[.81,'#2b3d49'],[.86,'#233342'],[.96,'#101922'],[1,'#080e14']])
          layers.addColorStop(at,value);
        c.fillStyle=layers;c.fillRect(-192,-192,384,384);
        arc(0,0,99,.19,2.58,'#6bc1b88c',3);
        arc(0,0,129,2.68,4.29,'#5894a7a1',3);
        arc(0,0,83,3.64,5.86,'#238c9084',4);
        arc(0,0,153,.22,1.15,'#8d85bbb3',4);
        arc(0,0,157,3.51,5.28,'#8eb6bf58',5);
        arc(-2,1,70,3.89,5.48,'#c5a3af52',2);
        // Fine circular falloff under the convex coating. The environment
        // supplies the main highlight, leaving the center dark even head-on.
        for(let r=70;r<183;r+=6){
          arc(0,0,r,0,2*pi,r%12<6?'#0108177a':'#8dabcb23',1.25);
        }
        c.save();c.rotate(-.45);
        const strip=c.createLinearGradient(0,-159,0,-63);
        strip.addColorStop(0,'#8dbed100');strip.addColorStop(.36,'#b3e8ff63');strip.addColorStop(1,'#5de7ff06');
        c.fillStyle=strip;
        c.beginPath();c.ellipse(-9,-114,101,38,0,0,2*pi);c.fill();
        c.fillStyle='#d6eaef5a';c.beginPath();c.ellipse(-38,-114,41,8,-.12,0,2*pi);c.fill();
        c.fillStyle='#cdfeff9c';c.beginPath();c.arc(63,-105,6,0,pi*2);c.fill();
        c.restore();
      });
      if(picture){
        coating.color.set(0xffffff);coating.map=picture;
        // A slight view-dependent shift beneath the surface makes the iris
        // read through glass. The rim stays seated. Use the existing map
        // and one vertex pass for every view, including the four small units.
        coating.onBeforeCompile=shader=>{
          const key='#include <project_vertex>';
          shader.vertexShader=shader.vertexShader.replace(key,key+`
            #ifdef USE_MAP
              vec3 lensView=normalize(-mvPosition.xyz * mat3(modelViewMatrix));
              vec2 lensRadius=vMapUv-vec2(.5);
              float lensDepth=max(0.0,1.0 - 4.0 * dot(lensRadius,lensRadius));
              vMapUv-=.089*lensView.xy*lensDepth;
            #endif
          `);
        };
        coating.customProgramCacheKey=()=> 'recessed-lens-1';
      }
    }
    const count=detail?12:7;
    const profile=Array.from({length:count+1},(_,i)=>{
      const a=1.31*(1-i/count);
      return [.201*Math.sin(a),.288+.116*Math.cos(a)];
    });
    const dome=turn(parent,'Curved optical coating',profile,coating,detail?64:40);
    const {position,uv}=dome.geometry.attributes;
    for(let i=0;i<position.count;i++){
      uv.setXY(i,.5+position.getX(i)/.392,.5+position.getY(i)/.392);
    }
  }
  // A small sealed automotive camera: black molded tail, turned barrel,
  // weather lip, recessed glass dome and a moulded cable exit. All four kit
  // cameras are described as matching, so one body serves every position.
  let loosePrototype;
  function camera(p,detailed=false) {
    if(!detailed&&loosePrototype)return put(p,loosePrototype.clone());
    const g=group(p,'Illustrative loose camera');
    const n=detailed?72:40;
    turn(g,'Molded rear taper',[[0,-.34],[.168,-.34],[.209,-.334],[.258,-.307],[.285,-.283],
      [.294,-.267],[.294,-.232],[.288,-.226],[.269,-.224],[.265,-.2],[0,-.2]],matteHousing,n);
    const shell=[[.26,-.221],[.292,-.221],[.299,-.214],[.299,-.198]];
    for(let i=0;i<7;i++){
      const z=-.189+.04*i;
      shell.push([.3,z],[.306,z+.004],[.306,z+.014],[.299,z+.018],[.298,z+.028]);
    }
    shell.push([.299,.094],[.304,.098],[.304,.122],[.31,.129],[.29,.15],[0,.15]);
    turn(g,'Barrel with turned relief',shell,turnedAnodized,n);
    turn(g,'Shoulder',[[.29,.123],[.328,.123],[.34,.134],[.345,.145],[.345,.18],
      [.34,.196],[.324,.21],[.286,.215],[.284,.155],[.29,.123]],gunmetal,n);
    turn(g,'Polished shoulder edge',[[.344,.178],[.347,.181],[.347,.19],[.338,.2],[.333,.201]],chamfer,n);
    turn(g,'Weather lip',[[.268,.201],[.315,.203],[.319,.212],[.318,.235],
      [.306,.25],[.28,.251],[.258,.24],[.268,.201]],boot,n);
    turn(g,'Lens shroud',[[.24,.216],[.283,.227],[.294,.238],[.292,.261],
      [.283,.275],[.256,.299],[.248,.302],[.23,.304],[.22,.293],[.216,.276],[.18,.273],[.24,.216]],ebony,n);
    turn(g,'Recessed retainer',[[.175,.268],[.227,.273],[.225,.301],[.22,.308],
      [.203,.308],[.198,.321],[.189,.324],[.18,.283],[.175,.268]],recessed,n);
    turn(g,'Retainer edge',[[.221,.302],[.231,.304],[.229,.31],[.221,.313],[.216,.31]],satin,n);
    turn(g,'Mold parting line',[[.283,-.29],[.289,-.282],[.299,-.263],[.3,-.258],
      [.296,-.255],[.292,-.26],[.287,-.279]],recessed,n);
    turn(g,'Rear cable collar',[[.083,-.366],[.108,-.364],[.119,-.352],
      [.126,-.339],[.126,-.334],[.103,-.335],[.083,-.341],[.083,-.366]],gripRubber,n);
    turn(g,'Compression lip',[[.263,.244],[.299,.242],[.308,.244],[.311,.25],
      [.303,.255],[.294,.252],[.263,.25],[.263,.244]],gripRubber,n);
    turn(g,'Optical seat',[[.17,.314],[.195,.314],[.201,.322],[.197,.328],
      [.188,.33],[.18,.326],[.17,.326],[.17,.314]],recessed,n);
    opticalFace(g,detailed);
    if(detailed){
      const relief=[[.045,-.489],[.066,-.489],[.072,-.481]];
      for(let i=0;i<4;i++){
        const z=-.475+i*.029,r=.081+i*.012;
        relief.push([r-.009,z],[r,z+.006],[r,z+.013],[r-.007,z+.018],[r-.007,z+.025]);
      }
      relief.push([.128,-.356],[.146,-.35],[.146,-.336],[0,-.328]);
      turn(g,'Flexible ribbed cable exit',relief,gripRubber,40);
      turn(g,'Rear shell seam',[[.288,-.226],[.294,-.224],[.294,-.221],[.28,-.218]],slate,n);
    }else{
      loosePrototype=g;
    }
    return g;
  }

  // Joying JY-UTS23N12. Joying lists a 13.3-inch 1920 x 1080 panel with a
  // 310 x 192 mm face (also the project's size drawing). The 16:9 active area
  // is centred because its exact offset is unconfirmed. Plain black glass:
  // no buttons, logos or fixings are drawn because none are confirmed.
  const MM=4.74/310, FW=310*MM, FH=192*MM, SW=294.4*MM, SH=165.6*MM;
  function joying(parent,y,z=-.42){
    const g=group(parent,'Joying JY-UTS23N12 · 310 × 192 mm face · illustration',0,y,z);
    rect(g,0,0,-.013,FW,FH,.026,.07,smoked);
    rect(g,0,0,-.047,FW+.024,FH+.024,.046,.082,gunmetal);
    rect(g,0,0,-.118,FW-.05,FH-.05,.1,.078,matteHousing);
    rect(g,0,0,-.19,FW*.74,FH*.7,.06,.12,matteHousing);
    return g;
  }

  // A cropped SR center stack grounds the screen in the cabin: the wing
  // trim, both centre vents, the PASS AIR BAG lamp above the red hazard
  // switch and the manual climate panel. It is a reference, not a frame or
  // hazard clearance claim.
  let airbag={set(){},spot:null};
  function fascia(){
    const dash=group(root,'SR center stack · visual reference',0,0,-.67);
    const top=surface(paint(0x252629,.02,.76),.009), pad=surface(paint(0x181a1d,0,.71),.007);
    const bright=paint(0xc4c7cc,.74,.32);
    function sweep(m,section) {
      const pos=[],uv=[],idx=[],count=section.length;
      const stations=[[-3.05,.68,-.26],[-2.99,.69,-.21],[-2.83,.69,-.13],
        [-2.59,.66,-.07],[-2.31,.57,-.01],[-2.12,.48,0],[-1.79,.26,.01],
        [-1.58,.10,.03],[-1.38,.025,.043],[-1.12,0,.05],[0,0,.05],
        [1.12,0,.05],[1.38,.025,.043],[1.58,.1,.03],[1.79,.26,.01],
        [2.12,.48,0],[2.31,.57,-.01],[2.59,.66,-.07],[2.83,.69,-.13],
        [2.99,.69,-.21],[3.05,.68,-.26]];
      for(const [x,rise,back] of stations){
        for(const [y,z,f] of section){
          const k=pos.length/3;
          pos.push(x,y+rise*f,z+back);
          uv.push((x+3.05)/6.10,(k%count)/(count-1));
          if(k>=count&&k%count)idx.push(k-count-1,k-count,k,k-count-1,k,k-1);
        }
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      geo.setIndex(idx);geo.computeVertexNormals();m.side=T.DoubleSide;
      mesh(dash,geo,m);
    }
    sweep(top,[[.54,-.92,0],[.48,-.64,0],[.36,-.38,0],[.25,-.19,0],
      [.14,-.095,0],[-.05,-.042,0],[-.35,-.04,.2],[-.85,-.055,.78],[-1.22,-.072,1]]);
    sweep(pad,[[-.42,-.12,.72],[-.79,-.032,.94],[-1.19,.017,1],
      [-1.28,.02,1],[-1.33,.006,1],[-1.43,-.06,.95],[-1.59,-.32,.87]]);
    sweep(bright,[[-1.12,.064,1],[-1.14,.088,1],[-1.15,.102,1],
      [-1.224,.108,1],[-1.25,.098,1],[-1.258,.08,1],[-1.26,.05,1]]);
    sweep(anodized,[[-1.26,.072,1],[-1.274,.091,1],[-1.302,.095,1],[-1.31,.042,1]]);
    rect(dash,0,-1.0,.036,2.84,.36,.112,.153,deep);
    // Wide horizontal vents with bright surrounds, louvres and a centre tab.
    for(const side of [-1,1]){
      const x=.765*side;
      rect(dash,x,-1.0,.07,1.22,.3,.05,.06,satin);
      rect(dash,x,-1.0,.1,1.15,.245,.04,.045,recessed);
      for(let k=0;k<8;k++)rect(dash,x-.49+k*.14,-1.0,.112,.014,.21,.03,.005,coal);
      for(const row of [-1,0,1])rect(dash,x,-1.0+row*.072,.134,1.11,.022,.044,.01,coal);
      rect(dash,x+.2*side,-1.0,.16,.1,.05,.05,.02,satin);
    }
    // PASS AIR BAG status lamp above the hazard switch, between the vents.
    rect(dash,0,-1.008,.08,.32,.34,.07,.05,satin);
    rect(dash,0,-1.008,.11,.285,.305,.05,.04,coal);
    const lamp=group(dash,'PASS AIR BAG status light',0,-.94,.138);
    const lampFace=(lit)=>print(260,110,(c,w,h)=>{
      c.fillStyle='#0b0c0e';c.fillRect(0,0,w,h);
      const tone=lit?'#ffb22e':'#2a2c30';
      text(c,'OFF',78,40,40,tone);
      c.strokeStyle=tone;c.fillStyle=tone;c.lineWidth=5;
      c.beginPath();c.arc(178,24,9,0,2*pi);c.fill();
      c.beginPath();c.moveTo(166,40);c.lineTo(160,62);c.lineTo(186,62);c.stroke();
      c.beginPath();c.arc(206,42,15,0,2*pi);c.stroke();
      c.beginPath();c.moveTo(195,31);c.lineTo(217,53);c.stroke();
      text(c,'PASS AIR BAG',w/2,90,22,'#c9cdd2',600);
    },lit);
    plane(lamp,0,0,0,.26,.11,lampFace(false));
    const lit=plane(lamp,0,0,.001,.26,.11,lampFace(true));
    rect(dash,0,-1.075,.128,.19,.11,.04,.03,deep);
    plane(dash,0,-1.075,.149,.16,.09,print(160,90,(c,w,h)=>{
      c.fillStyle='#101114';c.fillRect(0,0,w,h);
      c.lineJoin='round';c.strokeStyle='#ff3b2f';
      c.lineWidth=9;c.beginPath();c.moveTo(80,10);c.lineTo(118,78);c.lineTo(42,78);c.closePath();c.stroke();
      c.lineWidth=5;c.beginPath();c.moveTo(80,38);c.lineTo(96,66);c.lineTo(64,66);c.closePath();c.stroke();
    }));
    // Manual single-zone climate panel: fan knob, temperature knob and two
    // rows of buttons. Shown for orientation only.
    const hvac=group(dash,'Manual climate controls · reference',0,-1.43,.02);
    rect(hvac,0,0,0,2.12,.44,.08,.08,coal);
    rect(hvac,0,0,.045,2.04,.37,.03,.07,recessed);
    for(const side of [-1,1]){
      torus(hvac,side*.8,0,.07,.152,.022,satin);
      const knob=mesh(hvac,fixed('climate knob',()=>new T.CylinderGeometry(.13,.136,.09,28)),ebony,side*.8,0,.1);
      knob.rotation.x=half;
      rect(hvac,side*.8,.07,.15,.026,.07,.012,.008,satin);
    }
    for(const row of [0,1])for(let k=0;k<5;k++)rect(hvac,-.46+k*.23,.085-row*.17,.075,.19,.115,.03,.02,deep);
    airbag={set(on){lit.visible=on;},spot:lamp};
    return dash;
  }

  // This car from above: 4,900 x 1,852 mm, wheelbase 2,825 mm (owner's
  // manual pp. 528-529), black paint, front up. Overhangs (1.01 m front,
  // 1.065 m rear) follow the guide's sedan model. Mirror span is unconfirmed.
  // Flat vector shapes stay sharp at any zoom. Screen x = the car's left.
  let carPlan=null;
  function carTop(parent,s,x=0,y=0,z=0){
    if(!carPlan){
      // One merged, vertex-coloured mesh keeps each diagram to one draw call.
      const pos=[],col=[],tone=new T.Color();
      let layer=0;
      const add=(draw,color,sx=1,sy=1)=>{
        const shape=new T.Shape();draw(shape);
        const geo=new T.ShapeGeometry(shape,10).toNonIndexed();
        const p=geo.attributes.position;
        tone.setHex(color);
        for(let i=0;i<p.count;i++){
          pos.push(p.getX(i)*sx,p.getY(i)*sy,.0004*layer);
          col.push(tone.r,tone.g,tone.b);
        }
        geo.dispose();layer++;
      };
      const poly=pts=>s=>{pts.forEach(([a,b],k)=>k?s.lineTo(a,b):s.moveTo(a,b));s.closePath();};
      const both=(pts,color)=>{add(poly(pts),color);add(poly(pts.map(([a,b])=>[-a,b])),color);};
      const body=s=>{
        s.moveTo(0,2.45);
        s.bezierCurveTo(.42,2.452,.80,2.40,.885,2.13);
        s.bezierCurveTo(.925,1.86,.927,1.6,.924,1.36);
        s.bezierCurveTo(.92,.6,.905,-.5,.92,-1.2);
        s.bezierCurveTo(.93,-1.6,.915,-2.05,.875,-2.27);
        s.bezierCurveTo(.80,-2.42,.44,-2.452,0,-2.45);
        s.bezierCurveTo(-.44,-2.452,-.80,-2.42,-.875,-2.27);
        s.bezierCurveTo(-.915,-2.05,-.93,-1.6,-.92,-1.2);
        s.bezierCurveTo(-.905,-.5,-.92,.6,-.924,1.36);
        s.bezierCurveTo(-.927,1.6,-.925,1.86,-.885,2.13);
        s.bezierCurveTo(-.80,2.40,-.42,2.452,0,2.45);
      };
      // A pale contour separates the black body from dark screen graphics.
      add(body,0x8a9099,1.032,1.012);
      add(body,0x141519);
      // Hood character lines and the shoulders over each axle.
      both([[.44,2.3],[.47,2.3],[.40,1.14],[.37,1.14]],0x2d3036);
      both([[.86,1.82],[.905,1.44],[.86,1.06],[.882,1.44]],0x34373e);
      both([[.866,-1.0],[.912,-1.385],[.866,-1.77],[.889,-1.385]],0x34373e);
      // Greenhouse: windshield, side glass and backlight around a black roof.
      add(s=>{
        s.moveTo(0,1.07);
        s.bezierCurveTo(.35,1.07,.62,1.05,.80,.97);
        s.bezierCurveTo(.845,.6,.855,-.6,.84,-1.42);
        s.bezierCurveTo(.80,-1.72,.55,-1.85,0,-1.87);
        s.bezierCurveTo(-.55,-1.85,-.80,-1.72,-.84,-1.42);
        s.bezierCurveTo(-.855,-.6,-.845,.6,-.80,.97);
        s.bezierCurveTo(-.62,1.05,-.35,1.07,0,1.07);
      },0x26313c);
      add(poly([[.12,1.02],[.36,1.0],[.1,.22],[-.14,.24]]),0x3a4a58);
      add(poly([[.3,-1.08],[.5,-1.1],[.34,-1.74],[.16,-1.72]]),0x34424f);
      add(s=>{
        s.moveTo(0,.13);
        s.bezierCurveTo(.40,.13,.62,.10,.69,.02);
        s.lineTo(.69,-.86);
        s.bezierCurveTo(.62,-.94,.40,-.96,0,-.96);
        s.bezierCurveTo(-.40,-.96,-.62,-.94,-.69,-.86);
        s.lineTo(-.69,.02);
        s.bezierCurveTo(-.62,.10,-.40,.13,0,.13);
      },0x111215);
      add(poly([[-.5,-.1],[.5,-.1],[.46,-.2],[-.46,-.2]]),0x1c1e22);
      both([[.80,.97],[.735,1.0],[.64,.06],[.69,.02]],0x0d0e10);
      both([[.69,-.32],[.852,-.32],[.852,-.42],[.69,-.42]],0x0d0e10);
      both([[.69,-1.12],[.846,-1.12],[.84,-1.42],[.7,-1.36]],0x0d0e10);
      // Shark-fin aerial just ahead of the backlight.
      add(s=>{s.absellipse(0,-.83,.045,.12,0,2*pi,false,0);},0x0a0b0d);
      // Mirrors, lamps and the trunk lip spoiler.
      both([[.84,.79],[1.05,.77],[1.085,.71],[1.06,.65],[.86,.64]],0x0e0f12);
      both([[.30,2.44],[.70,2.36],[.872,2.17],[.86,2.13],[.68,2.31],[.30,2.40]],0xe8f1fb);
      both([[.40,-2.445],[.78,-2.39],[.882,-2.24],[.87,-2.2],[.76,-2.34],[.40,-2.41]],0xc41e2a);
      add(poly([[-.62,-2.3],[.62,-2.3],[.62,-2.325],[-.62,-2.325]]),0x3a3d44);
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      geo.setAttribute('color',new T.Float32BufferAttribute(col,3));
      carPlan=new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true}));
      carPlan.name='Altima SR from above · 4,900 × 1,852 mm';
    }
    const g=carPlan.clone();
    g.scale.setScalar(s);
    return put(parent,g,x,y,z);
  }
  // The overhead teaching diagram: the car on grey ground with one coloured
  // zone per camera and dots at example camera spots. Not the vendor's
  // interface and not a calibrated view.
  const spotAt=[[-1.06,.71],[1.06,.71],[0,2.56],[0,-2.56]];
  function birdsEye(parent,name,w,h,x=0,y=0,z=0,{muted=false,scrambled=false,arrows=false,frame=false}={}){
    const g=group(parent,name,x,y,z);
    const s=h/9.4, X=w/(2*s), Y=4.7;
    if(frame){
      rect(g,0,0,-.012,w+.06,h+.06,.02,.05,panel);
      // The kit's camera positions are not confirmed: say so on the diagram.
      rect(g,0,-h/2-.085,-.006,w+.06,.17,.02,.04,panel);
      plane(g,0,-h/2-.085,.005,w,w*96/600,title('EXAMPLE SPOTS','#e9edf1',ink,600));
    }
    plane(g,0,0,0,w,h,flat(0x3c4047));
    const cx=.9,fy=2.18,ry=-2.28;
    const corners=[
      [[-cx,fy],[-X,Y],[-X,-Y],[-cx,ry]],
      [[cx,fy],[cx,ry],[X,-Y],[X,Y]],
      [[-cx,fy],[cx,fy],[X,Y],[-X,Y]],
      [[cx,ry],[-cx,ry],[-X,-Y],[X,-Y]]];
    const zones=corners.map((pts,j)=>{
      const shape=new T.Shape(pts.map(([a,b])=>new T.Vector2(a*s,b*s)));
      const mat=new T.MeshBasicMaterial({color:new T.Color(muted?'#9aa1aa':feature[j]),transparent:true,opacity:.42,depthWrite:false});
      const m=mesh(g,new T.ShapeGeometry(shape),mat,0,0,.002);
      m.renderOrder=1;
      if(scrambled){
        const turnBy=[.13,-.11,.08,-.14][j];
        m.rotation.z=turnBy;m.position.x=[.03,-.025,.02,-.03][j]*w;m.position.y=[-.02,.025,.03,-.025][j]*h;
        mat.opacity=.3;
      }
      return m;
    });
    if(!scrambled)for(const [a,b] of [[-cx,fy],[cx,fy],[cx,ry],[-cx,ry]]){
      const run=Math.hypot(Math.sign(a)*X-a,Math.sign(b)*Y-b);
      const seam=plane(g,(a+Math.sign(a)*X)*s/2,(b+Math.sign(b)*Y)*s/2,.003,.012,run*s,flat(0xe9edf1));
      seam.rotation.z=Math.atan2(Math.sign(a)*X-a,-(Math.sign(b)*Y-b));
    }
    carTop(g,s,0,0,.004);
    const spots=spotAt.map(([a,b],j)=>{
      const dot=group(g,names[j]+' example spot',a*s,b*s,.008);
      mesh(dot,fixed('spot ring',()=>new T.CircleGeometry(1,20)),flat(0xf4f6f8)).scale.setScalar(.2*s);
      mesh(dot,fixed('spot ring',()=>new T.CircleGeometry(1,20)),flat(parseInt(feature[j].slice(1),16)),0,0,.001).scale.setScalar(.14*s);
      return dot;
    });
    if(arrows)zones.forEach((zone,j)=>{
      const a=[[-2.2,0],[2.2,0],[0,3.5],[0,-3.5]][j], turnTo=[half,-half,0,pi][j];
      const tip=mesh(g,fixed('arrow',()=>{
        const t=new T.Shape();t.moveTo(0,.5);t.lineTo(.42,-.1);t.lineTo(.15,-.1);t.lineTo(.15,-.5);
        t.lineTo(-.15,-.5);t.lineTo(-.15,-.1);t.lineTo(-.42,-.1);t.closePath();return new T.ShapeGeometry(t);
      }),flat(0xf6f7f8),a[0]*s,a[1]*s,.006);
      tip.rotation.z=turnTo;tip.scale.setScalar(.9*s);
    });
    if(scrambled){
      const stamp=plane(g,0,0,.012,w*1.02,w*1.02*96/720,title('NOT CALIBRATED','#ffcf6b',ink,720));
      stamp.rotation.z=.32;
    }
    return {group:g,zones,spots};
  }

  // Wide-angle look for raw feeds: barrel distortion normalised so the
  // corners stay filled, with a soft lens vignette toward the edges.
  const BEND=.34;
  function fisheye(src,c,w,h){
    const from=src.getContext('2d').getImageData?.(0,0,w,h)?.data;
    // v25: a canvas without pixel access (the release test's stand-in) gets the flat view.
    if(!from||!c.createImageData){c.drawImage?.(src,0,0,w,h);return}
    const out=c.createImageData(w,h), to=out.data, k=h/w, rim=1+k*k, norm=1+BEND*rim;
    for(let y=0;y<h;y++){
      const ny=(2*(y+.5)/h-1)*k;
      for(let x=0;x<w;x++){
        const nx=2*(x+.5)/w-1, r2=nx*nx+ny*ny, f=(1+BEND*r2)/norm;
        const u=Math.min(w-1.001,Math.max(0,(nx*f+1)*w/2-.5));
        const v=Math.min(h-1.001,Math.max(0,(ny*f/k+1)*h/2-.5));
        const shade=r2<=.45?1:1-.42*((r2-.45)/(rim-.45))**1.6, o=(y*w+x)*4;
        const x0=u|0,y0=v|0,fx=u-x0,fy=v-y0,a=(y0*w+x0)*4,b=a+w*4;
        for(let ch=0;ch<3;ch++){
          const upper=from[a+ch]+(from[a+4+ch]-from[a+ch])*fx;
          const lower=from[b+ch]+(from[b+4+ch]-from[b+ch])*fx;
          to[o+ch]=(upper+(lower-upper)*fy)*shade;
        }
        to[o+3]=255;
      }
    }
    c.putImageData(out,0,0);
  }
  // Where a point of the flat scene lands after that mapping (960 x 540).
  function bent(x,y,w=960,h=540){
    const k=h/w, norm=1+BEND*(1+k*k), sx=2*x/w-1, sy=(2*y/h-1)*k, rs=Math.hypot(sx,sy);
    if(rs<1e-6)return [x,y];
    let r=rs;
    for(let i=0;i<8;i++)r-=(r*(1+BEND*r*r)/norm-rs)/((1+3*BEND*r*r)/norm);
    const f=r/rs;
    return [(sx*f+1)*w/2,(sy*f/k+1)*h/2];
  }
  // Original outdoor test scenes drawn at 960 x 540. Teaching graphics only,
  // never a screenshot of the vendor app or a calibration overlay.
  function testLot(c, i) {
    const W=960,H=540;
    let seed=35691+1777*i;
    const sample=()=>{
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      return seed/4294967296;
    };
    const box=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
    const oval=(x,y,a,b,color)=>{
      c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fillStyle=color;c.fill();
    };
    const poly=(pts,color)=>{
      c.beginPath();c.moveTo(...pts[0]);for(const point of pts.slice(1))c.lineTo(...point);
      c.closePath();c.fillStyle=color;c.fill();
    };
    const gradient=(x,y,bx,by,stops)=>{
      const g=c.createLinearGradient(x,y,bx,by);
      stops.forEach(([at,color])=>g.addColorStop(at,color));
      return g;
    };
    const grade=x=>246+(x-W/2)*[-.030,.065,-.048,.014][i];
    const band=(a,b,color)=>poly([[0,grade(0)+a],[W,grade(W)+a],[W,grade(W)+b],[0,grade(0)+b]],color);
    const shade=(x,y,r,ratio,color)=>{
      c.save();c.translate(x,y);c.scale(1,ratio);
      const wash=c.createRadialGradient(0,0,0,0,0,r);
      wash.addColorStop(0,color);wash.addColorStop(1,'#00000000');
      oval(0,0,r,r,wash);c.restore();
    };
  
    box(0,0,W,H,gradient(0,0,0,246,[[0,'#7e9eb1'],[.56,'#acc2c8'],[1,'#d9ddd4']]));
    for(let n=0;n<11;n++) {
      const x=sample()*W,y=25+sample()*115;
      shade(x,y,90+sample()*132,.12+sample()*.07,'#f5f2e45c');
    }
    const top=[-76,-134,-119,-93][i];
    const wallY=x=>grade(x)+top;
    const leaves=['#465849','#576953','#697a60','#788970','#8e9c7d'];
    const crowns=[
      [[77,54,85],[211,22,48],[882,71,86]],
      [[153,63,126],[438,21,48],[810,32,87]],
      [[79,48,78],[627,57,94],[872,63,107]],
      [[157,54,98],[796,51,111]],
    ];
    for(const [x,dy,w] of crowns[i]){
      const y=wallY(x)+3-dy;
      for(let n=0;n<145;n++){
        const a=sample()*Math.PI*2,d=Math.sqrt(sample());
        const dx=Math.cos(a)*w*d,topOffset=Math.sin(a)*w*.48*d;
        const leaf=3+sample()*13;
        oval(x+dx,y+topOffset,leaf,leaf*(.42+sample()*.44),leaves[(n+(dx>0?2:0))%leaves.length]);
      }
    }
  
    const walls=[
      ['#b2a38c','#8d8877'], ['#b8b5aa','#8f958e'],
      ['#aeb5a9','#82908a'], ['#beb4a8','#939389'],
    ];
    band(top,-13,gradient(0,104,W*.7,245,[[0,walls[i][0]],[.6,walls[i][0]],[1,walls[i][1]]]));
    band(top-7,top-3,'#ceccbb');
    band(top-3,top+.5,'#a7a69b');
    band(top+.5,top+4,'#59645eac');
    band(-34,-19,'#5156503e');
    for(let row=top+21,index=0;row<-20;row+=22,index++){
      band(row,row+1,'#62645c65');
      band(row+1,row+2.1,'#f3e9d85c');
      for(let x=-102+(index%2)*63;x<W;x+=126){
        const y=grade(x)+row;
        poly([[x+3,y-19],[x+119,y-19],[x+119,y-2],[x+3,y-2]],
          sample()<.52?'#ebd2b31d':'#424c4521');
        box(x+2,y-21,1.3,21,'#565b51a3');
        box(x+4,y-21,1.1,21,'#ebdfc943');
      }
    }
    for(let n=0;n<2420;n++){
      const x=sample()*W;
      const y=wallY(x)+5+sample()*(-top-24);
      box(x,y,.65+sample()*1.5,.8,n%3?'#ece4d12e':'#303c3832');
    }
    const door=[690,626,386,576][i], arch=[138,195,126,232][i];
    const base=grade(door)-10,height=-top-16,head=base-height;
    shade(door+arch*.48,base+1,arch*.87,.14,'#2c3a35c2');
    box(door-4,head-5,arch+10,height+7,'#a6a89e');
    box(door,head,arch,height,'#374640');
    const panel=gradient(door,head,door+arch,base,[[0,'#748578'],[.58,'#58675e'],[1,'#46554d']]);
    box(door+4,head+5,arch-9,height-7,panel);
    box(door+5,head+5,arch-10,5,'#2c3834a1');
    box(door+5,head+4,1,height-6,'#b7beb05f');
    if(i===1||i===3){
      for(let y=head+13;y<base-4;y+=7){
        box(door+7,y,arch-14,.9,'#303e359a');
        box(door+7,y+.9,arch-14,.8,'#b0b7a669');
      }
      box(door+arch*.46,base-11,arch*.10,2.5,'#c6cbc0');
    }else{
      box(door+arch*.65,head+height*.57,arch*.17,2.7,'#cbd0c281');
    }
    box(door-3,base-1,arch+8,3,'#c9c7b9');
  
    const road=gradient(0,217,0,H,[[0,'#777e79'],[.32,'#616b6a'],[1,'#3c464a']]);
    band(-3,570,road);
    for(const [x,y,r,s,color] of [[139,348,260,.22,'#a7b3b362'],[574,306,218,.15,'#adb6a937'],
      [802,469,341,.22,'#26343ca7'],[574,490,283,.27,'#788b9258'],[335,515,243,.22,'#2a374778']]){
      shade(x,y,r,s,color);
    }
    const apex=[522,394,581,481][i];
    for(const [far,near] of [[apex-101,-81],[apex+92,1055]]){
      const fy=grade(far)+18;
      poly([[far,fy],[far+2,fy],[near+18,H],[near,H]],'#d9d7c3c1');
      poly([[far-1,fy],[far,fy],[near+4,H],[near-2,H]],'#eee5cc68');
    }
    for(let n=0;n<10800;n++){
      const x=sample()*W,topY=grade(x)+3,depth=sample();
      const y=topY+depth*(H-topY),grain=.42+depth*2.48;
      box(x,y,grain*(.43+sample()),grain*.62,n%3?'#cdd0c34e':'#20293377');
    }
    for(let k=0;k<3;k++){
      const aim=apex+[-229,75,212][k];
      c.beginPath();c.moveTo(aim,grade(aim)+19);
      c.bezierCurveTo(aim+15,322,aim+33,412,aim+[-113,97,199][k],H);
      c.lineWidth=.75+k*.28;c.strokeStyle='#25343a68';c.stroke();
    }
    band(-22,-6,'#7e8073');
    band(-7,0,'#c6beab');
    band(0,5,'#a3a08e');
    band(5,9,'#545f60');
    band(9,14,'#222d315f');
    for(let x=-20;x<W;x+=66){
      const y=grade(x);
      poly([[x,y-7],[x+1,y-7],[x+5,y+8],[x+4,y+8]],'#3f4948a8');
    }
    const bushes=[[72,269,840],[62,207,886],[62,691,842],[69,186,854]];
    for(const x of bushes[i]){
      const y=grade(x)-9;
      shade(x+21,y+16,98,.123,'#1e2929c8');
      oval(x,y-7,56,12,'#384d39');
      for(let n=0;n<275;n++){
        const dx=(sample()-.5)*111,r=Math.max(0,1-Math.abs(dx)/61);
        const leaf=.8+sample()*2.5;
        oval(x+dx,y-sample()*(9+32*r),leaf,leaf*.57,leaves[n%leaves.length]);
      }
    }
    if(i===2)for(const x of [182,771]){
      const y=grade(x)+6;
      shade(x+15,y+7,45,.145,'#272e2aa7');
      box(x-5,y-39,11,39,gradient(x-5,0,x+6,0,[[0,'#745638'],[.42,'#b58e5d'],[1,'#734d31']]));
      oval(x+.5,y-39,5.5,2,'#cfb783');
      box(x-5,y-29,11,6,'#c2b8a1');
    }
  }
  function scenery(c,i,targets){
    const box=(x,y,a,b,color)=>{c.fillStyle=color;c.fillRect(x,y,a,b);};
    const oval=(x,y,a,b,color)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,pi*2);c.fillStyle=color;c.fill();};
    const poly=(pts,color)=>{c.beginPath();pts.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=color;c.fill();};
    const shade=(x,y,r,ratio,color)=>{
      c.save();c.translate(x,y);c.scale(1,ratio);
      const wash=c.createRadialGradient(0,0,0,0,0,r);wash.addColorStop(0,color);wash.addColorStop(1,'#00000000');
      oval(0,0,r,r,wash);c.restore();
    };
    testLot(c,i);
    if(i===3&&targets){
      // A soft cone about 1.3 m back on the left and a foam block about
      // 1 m back on the right, between the yellow and green marks.
      shade(272,359,128,.12,'#172025b4');
      shade(754,365,83,.12,'#192324bd');
      poly([[168,340],[336,340],[356,362],[148,362]],'#c75522');
      const vinyl=c.createLinearGradient(182,0,318,0);
      vinyl.addColorStop(0,'#bc4519');vinyl.addColorStop(.28,'#eb6d23');vinyl.addColorStop(.56,'#ff9c41');
      vinyl.addColorStop(.84,'#ed6d24');vinyl.addColorStop(1,'#b64918');
      poly([[234,196],[266,196],[318,346],[182,346]],vinyl);
      poly([[222,236],[278,236],[289,268],[211,268]],'#fff8df');
      poly([[204,292],[296,292],[306,322],[194,322]],'#fff8df');
      poly([[234,196],[247,196],[226,346],[183,346]],'#ffffff23');
      const foam=c.createLinearGradient(694,272,790,363);
      foam.addColorStop(0,'#48a899');foam.addColorStop(.51,'#25897d');foam.addColorStop(1,'#145f59');
      box(694,272,96,90,foam);box(706,272,12,90,'#e8e6d0');box(694,272,96,4,'#8dc5af');
    }
  }
  const coneAt=bent(250,280), blockAt=bent(742,316);
  // Nissan's RearView Monitor marks about 0.5 m red, 1 m yellow and 2 m
  // green from the bumper, plus vehicle width lines (owner's manual p. 227).
  // The aftermarket unit's own lines are unconfirmed: these are examples.
  function guides(c){
    const ground=(X,d)=>{const D=d+.15;return bent(480+170*X/D,232.8+144.4/D);};
    const stroke=(a,b,color,dash=false)=>{
      c.setLineDash(dash?[16,10]:[]);
      c.beginPath();c.moveTo(...a);c.lineTo(...b);
      c.lineWidth=11;c.strokeStyle='#00000070';c.stroke();
      c.lineWidth=6;c.strokeStyle=color;c.stroke();
    };
    c.lineCap='round';
    for(const X of [-1,1]){
      stroke(ground(X,.45),ground(X,.5),'#ff3a2f');
      stroke(ground(X,.5),ground(X,1),'#ffd21f');
      stroke(ground(X,1),ground(X,2),'#3ddc5a',true);
      stroke(ground(X,.5),ground(X*.74,.5),'#ff3a2f');
      stroke(ground(X,1),ground(X*.76,1),'#ffd21f');
      stroke(ground(X,2),ground(X*.62,2),'#3ddc5a');
    }
    c.setLineDash([]);
    rr(c,792,396,160,38,10);c.fillStyle='#0d0e10b0';c.fill();
    text(c,'EXAMPLE LINES',872,416,18,'#e9edf1');
  }
  // The camera sees a strip of the car's own black body at the lower edge.
  function bodyEdge(c,rear){
    const rise=rear?24:16, base=516;
    c.beginPath();c.moveTo(0,540);c.lineTo(0,base);
    c.quadraticCurveTo(480,base-rise*2,960,base);c.lineTo(960,540);c.closePath();
    const g=c.createLinearGradient(0,base-rise,0,540);
    g.addColorStop(0,'#3a3d44');g.addColorStop(.2,'#141519');g.addColorStop(1,'#060708');
    c.fillStyle=g;c.fill();
    c.beginPath();c.moveTo(30,base+4);c.quadraticCurveTo(480,base+4-rise*2,930,base+4);
    c.strokeStyle='#a9b0ba80';c.lineWidth=3;c.stroke();
  }
  function feed(i,{targets=false,body=false,lines=false,size=[960,540]}={}){
    const [w,h]=size;
    return print(w,h,c=>{
      const src=document.createElement('canvas');src.width=w;src.height=h;
      const s=src.getContext('2d');
      s.scale(w/960,h/540);scenery(s,i,targets);
      fisheye(src,c,w,h);
      src.width=src.height=1;
      c.save();c.scale(w/960,h/540);
      if(body)bodyEdge(c,i===3);
      if(lines)guides(c);
      c.restore();
    });
  }
  // A neutral music screen: artwork tile, title bars and transport icons.
  // Full-screen pictures use the panel's listed 1920 x 1080 resolution.
  function mediaScreen(){
    return print(1920,1080,(c)=>{
      c.scale(1.5,1.5);
      const w=1280,h=720;
      const bg=c.createLinearGradient(0,0,w,h);
      bg.addColorStop(0,'#22252b');bg.addColorStop(1,'#0b0c0f');
      c.fillStyle=bg;c.fillRect(0,0,w,h);
      c.fillStyle='#ffffff0c';c.fillRect(0,0,w,70);
      const art=c.createLinearGradient(130,150,530,550);
      art.addColorStop(0,'#ff9a52');art.addColorStop(.55,'#d8561d');art.addColorStop(1,'#5c200c');
      rr(c,130,150,400,400,30);c.fillStyle=art;c.fill();
      for(let r=40;r<190;r+=18){c.beginPath();c.arc(330,350,r,0,2*pi);c.strokeStyle='#ffffff14';c.lineWidth=3;c.stroke();}
      for(const [x,y] of [[300,390],[364,372]]){
        c.beginPath();c.ellipse(x,y,22,16,-.45,0,pi*2);c.fillStyle='#fff3e6';c.fill();
        c.fillRect(x+12,y-90,9,88);
      }
      c.beginPath();c.moveTo(312,296);c.lineTo(385,280);c.lineTo(385,302);c.lineTo(312,318);c.fill();
      rr(c,610,206,470,42,21);c.fillStyle='#e9ecef';c.fill();
      rr(c,610,272,320,30,15);c.fillStyle='#8e959e';c.fill();
      rr(c,610,430,540,10,5);c.fillStyle='#3a3f47';c.fill();
      rr(c,610,430,300,10,5);c.fillStyle='#f27728';c.fill();
      c.beginPath();c.arc(910,435,15,0,2*pi);c.fillStyle='#f6f7f8';c.fill();
      c.fillStyle='#e9ecef';
      const tri=(x,y,s)=>{c.beginPath();c.moveTo(x,y-s);c.lineTo(x+s*1.3*Math.sign(s),y);c.lineTo(x,y+s);c.closePath();c.fill();};
      c.beginPath();c.arc(880,540,46,0,2*pi);c.fillStyle='#f27728';c.fill();
      c.fillStyle='#16181c';c.fillRect(866,520,10,40);c.fillRect(886,520,10,40);
      c.fillStyle='#e9ecef';tri(760,540,-22);c.fillRect(726,518,7,44);tri(1000,540,22);c.fillRect(1027,518,7,44);
    });
  }
  // The foam saddle wraps underneath the casing. It does not bear on the
  // lens. It is a loose support, unrelated to any vehicle mounting.
  let saddleShadow;
  function cradle(station){
    if(!saddleShadow){
      const map=texture(96,96,(c,w)=>{
        const depth=c.createRadialGradient(w/2,w/2,9,w/2,w/2,w/2);
        depth.addColorStop(0,'#101518c2');depth.addColorStop(.47,'#0b0d0e93');depth.addColorStop(1,'#0b0d0e00');
        c.fillStyle=depth;c.fillRect(0,0,w,w);
      });
      if(map) saddleShadow=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false});
    }
    if(saddleShadow){
      const contact=plane(station,0,-.383,.028,1.12,.77,saddleShadow);
      contact.name='Soft contact beneath the bench rest';
      contact.rotation.x=-half;contact.raycast=()=>{};
    }
    const saddle=fixed('foam saddle',()=>{
      const s=new T.Shape();
      s.moveTo(-.392,-.37);s.lineTo(.392,-.37);
      s.lineTo(.392,-.169);s.quadraticCurveTo(.392,-.144,.364,-.144);
      s.lineTo(.294,-.144);s.quadraticCurveTo(.278,-.144,.265,-.163);
      s.bezierCurveTo(.204,-.268,.103,-.302,0,-.302);
      s.bezierCurveTo(-.103,-.302,-.204,-.268,-.265,-.163);
      s.quadraticCurveTo(-.278,-.144,-.294,-.144);
      s.lineTo(-.364,-.144);s.quadraticCurveTo(-.392,-.144,-.392,-.169);s.closePath();
      return new T.ExtrudeGeometry(s,{depth:.232,curveSegments:5,bevelThickness:.009,bevelSize:.007,bevelSegments:2});
    });
    mesh(station,saddle,gripRubber,0,0,-.145);
    for(const x of [-.325,.325])
      rect(station,x,-.322,.014,.087,.033,.345,.013,matteHousing);
    rect(station,0,-.366,.02,.944,.055,.655,.025,gunmetal);
    rect(station,0,-.33,.023,.896,.046,.564,.021,coal);
    rect(station,0,-.336,.305,.591,.021,.015,.009,satin);
    const lead=fixed('loose lead',()=>new T.TubeGeometry(
      new T.CatmullRomCurve3([[0,-.023,-.31],[.044,-.053,-.473],[.235,-.129,-.531],
        [.382,-.296,-.509],[.482,-.356,-.486],[.571,-.36,-.521]].map(pt=>new T.Vector3(...pt))),28,.033,10));
    mesh(station,lead,rubber);
    const band=group(station,'Soft cable marker',.45,-.329,-.5);
    band.rotation.y=-.26;
    rect(band,0,0,0,.10,.065,.071,.026,gripRubber);
    rect(band,.009,.026,0,.047,.024,.06,.012,ivory);
  }
  // All study positions are absolute. Scrubbing never depends on a previous
  // guided frame, animation clock, or the direction of a slider movement.
  // Focus belongs to the illustrated assembly, never to a guessed fastener or
  // vehicle coordinate. Group transforms survive batching of their child meshes.
  let locate;
  function at(parent,label,x=0,y=0,z=0){
    for(let o=parent;o;o=o.parent)if(!o.visible)return null;
    return {point:new T.Vector3(x,y,z).applyMatrix4(parent.matrixWorld),label};
  }
  function focus(which,index){
    if(which!==id||!Number.isInteger(index)||index<1||index>3)return null;
    return locate(index);
  }
  function schedule(guided,inspect) {
    function update(_,p){guided(clamp(p));}
    function study(_,p){inspect(ease(p,0,1));}
    update(id,0);
    return {root,update,study,focus};
  }
  // A changing length of straight tube joins two points on the same parent.
  const yAxis=new T.Vector3(0,1,0), vector=new T.Vector3();
  function rod(parent,r,material){
    const bar=mesh(parent,new T.CylinderGeometry(r,r,1,16),material);
    return (a,b)=>{
      bar.position.lerpVectors(a,b,.5);
      vector.subVectors(b,a);
      bar.scale.y=vector.length();
      bar.visible=bar.scale.y>.001;
      bar.quaternion.setFromUnitVectors(yAxis,vector.normalize());
    };
  }
  function badge(parent,label,x,y,z,w,color='#f7f8f9'){
    const note=group(parent,label,x,y,z);
    note.userData.pickIgnore=true;
    const h=.344;
    rect(note,0,0,0,w,h,.047,.052,panel);
    plane(note,0,0,.029,w-.06,h-.02,title(label,color,ink,Math.round((w-.06)*295)));
    return note;
  }
  // A separate teaching placard in front of the dark display. A blank panel
  // would otherwise be hard to distinguish from a lost camera connection.
  function offNote(display,words,icon='power'){
    const note=group(display,'Illustration · '+words,0,0,.31);
    const width=.156*words.length+.87;
    rect(note,0,0,-.045,width,.58,.076,.08,slate);
    rect(note,0,0,0,width-.035,.54,.05,.074,panel);
    plane(note,.224,0,.031,width-.58,.324,title(words,'#f8f9fa',ink,Math.round((width-.58)*295)));
    const amber=flat(0xffc76b), ix=.31-width*.5;
    if(icon==='lock'){
      const shackle=torus(note,ix,.03,.038,.075,.02,amber,pi);
      shackle.position.y=.035;
      rect(note,ix-.075,0,.038,.02,.07,.012,.008,amber);
      rect(note,ix+.075,0,.038,.02,.07,.012,.008,amber);
      rect(note,ix,-.07,.04,.21,.16,.016,.03,amber);
      plane(note,ix,-.075,.05,.035,.06,flat(0x1e2024));
    }else if(icon==='timer'){
      torus(note,ix,-.02,.038,.13,.021,amber);
      rect(note,ix,.15,.038,.08,.03,.012,.01,amber);
      const hand=rect(note,ix+.035,.01,.04,.02,.1,.012,.008,amber);
      hand.rotation.z=-.7;
    }else if(icon==='warn'){
      for(const k of [-1,1]){
        const edge=rect(note,ix+.05*k,0,.038,.024,.33,.012,.008,amber);
        edge.rotation.z=.32*k;
      }
      rect(note,ix,-.15,.038,.24,.024,.012,.008,amber);
      rect(note,ix,.01,.04,.028,.1,.012,.008,amber);
      rect(note,ix,-.09,.04,.028,.028,.012,.008,amber);
    }else{
      const arc=torus(note,ix,0,.038,.13,.021,amber,pi*1.61);
      arc.rotation.z=pi*.695;
      rect(note,ix,.095,.038,.034,.16,.019,.012,amber);
    }
    return amount=>{
      note.visible=amount>.01;
      note.scale.setScalar(.8+.2*amount);
      note.position.y=.16*(amount-1);
    };
  }

  if(id==='permanent'){
    const parts=group(root,'Example parts only',0,.02,0);
    // Outer radii of collar, head shoulder and seal; pad top; axial slides of
    // head, collar, seal and lead end. Illustration units, never mount sizes.
    const COLLAR=.928, HEAD=.347*2.12, SEAL=.898, PAD=-1.38, SLIDE=[1.9,.14,-.95,-.45];
    const head=camera(parts,true);head.scale.setScalar(2.12);
    const ring=group(parts,'Mounting collar');
    const seal=group(parts,'Flexible seal');
    turn(ring,'Rolled collar',[[.713,-.113],[.865,-.113],[.901,-.107],[.922,-.084],
      [.924,-.06],[.92,-.055],[.92,.061],[.928,.069],[.926,.093],[.902,.112],
      [.887,.115],[.869,.11],[.861,.09],[.756,.09],[.745,.094],[.733,.121],
      [.709,.133],[.686,.13],[.674,.11],[.674,-.087],[.69,-.108],[.713,-.113]],machined,84);
    turn(ring,'Outer bevel',[[.922,.093],[.928,.093],[.904,.117],[.881,.122],[.87,.114]],chamfer,84);
    turn(ring,'Dark collar insert',[[.76,.088],[.864,.088],[.855,.095],[.766,.095],[.76,.088]],gunmetal,84);
    turn(ring,'Rim seam',[[.92,-.06],[.924,-.055],[.924,-.04],[.92,-.039]],anodized,72);
    turn(seal,'Flexible weather seal',[[.727,-.072],[.823,-.072],[.844,-.082],
      [.862,-.08],[.891,-.056],[.898,-.025],[.898,.042],[.887,.059],[.858,.061],
      [.841,.046],[.817,.046],[.805,.087],[.792,.101],[.77,.101],[.755,.085],
      [.749,.052],[.719,.055],[.699,.06],[.68,.045],[.679,-.033],[.688,-.054],[.727,-.072]],silicone,72);
    turn(seal,'Recessed gasket edge',[[.739,-.073],[.77,-.076],[.81,-.075],[.819,-.072],
      [.827,-.069],[.721,-.069],[.739,-.073]],boot,72);
    // The lens is sealed into its housing. Only the generic surround and
    // gasket move independently. The attached lead always crosses both bores.
    const cord=group(parts,'Attached lead and flexible strain relief');
    const end=group(cord,'Slack beyond the seal');
    // The slack drops to the pad and lies on it.
    pipe(end,[[0,0,0],[0,0,-.2],[.04,-.05,-.4],[.14,-.25,-.52],[.3,-.55,-.54],
      [.45,-.78,-.44],[.58,-.822,-.26],[.68,-.822,-.06]],.104,rubber);
    const straight=rod(cord,.104,rubber);
    const joint=new T.Vector3();
    const notes=[
      badge(root,'CAMERA',-1.75,.34,.45,1.38),
      badge(root,'MOUNT',-.39,-1.20,.57,1.22),
      badge(root,'SEAL',1.19,-1.20,.57,1.06,'#76f7db'),
      badge(root,'LEAD',2.63,.95,.12,1.09)
    ];
    const guide=torus(seal,0,0,.074,.86,.018,aqua);
    const relief=torus(head,0,0,-.385,.117,.009,aqua);
    // Match the supplied template: a paper example with no hole size. The
    // lens diameter never sets the opening, so no cutter or circle is sized.
    const template=group(root,'Supplied template · example only',-2.85,1.1,-.6);
    template.rotation.set(-.05,.35,-.04);
    rect(template,0,0,-.012,1.22,1.5,.02,.03,ivory);
    plane(template,0,0,.0,1.16,1.44,print(464,576,(c,w,h)=>{
      c.fillStyle='#f6f4ec';c.fillRect(0,0,w,h);
      c.strokeStyle='#cfcabb';c.lineWidth=2;
      for(let y=40;y<h;y+=40){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();}
      text(c,'TEMPLATE',w/2,62,52,'#1c1e22');
      c.setLineDash([16,10]);c.strokeStyle='#1c1e22';c.lineWidth=5;
      rr(c,92,136,280,250,40);c.stroke();c.setLineDash([]);
      c.lineWidth=3;c.beginPath();c.moveTo(w/2,112);c.lineTo(w/2,410);c.moveTo(70,261);c.lineTo(394,261);c.stroke();
      text(c,'USE THE SUPPLIED',w/2,462,34,'#b4471a');
      text(c,'TEMPLATE ONLY',w/2,506,34,'#b4471a');
    }));
    // A separate, isolated harness comparison. The four equal sleeves
    // stand for the owner's matching tags, never a connector or pin order.
    const wiring=group(root,'Compare the four labeled leads while isolated',1.35,0,0);
    const isolated=joying(wiring,.827,-.27);
    isolated.position.x=.04;
    isolated.scale.setScalar(.428);
    plane(isolated,0,.36,.006,3.4,.56,title('POWER OFF','#ffcb78','#0b0c0e',512));
    plane(isolated,0,-.36,.006,4.1,.55,title('MATCH LABELS','#e9ecef','#0b0c0e',670));
    const leads=[];
    for(let j=0;j<4;j++){
      const x=(j-1.5)*.616;
      const loose=group(wiring,names[j]+' example lead',x,0,0);
      const tag=flat(parseInt(feature[j].slice(1),16));
      pipe(wiring,[[x*.54,.74,-.57],[x*.69,.312,-.48],[x,.134,-.17],[x,-.19,0]],.043,rubber);
      pipe(loose,[[0,-.184,0],[0,-.57,.007],[x*.036,-.937,.015],[x*.082,-1.135,-.069]],.043,rubber);
      rect(wiring,x,-.158,0,.212,.207,.16,.055,anodized);
      rect(wiring,x,-.103,.087,.163,.054,.021,.016,tag);
      rect(loose,0,-.292,0,.204,.183,.158,.048,boot);
      rect(loose,0,-.291,.086,.155,.048,.02,.015,tag);
      rect(loose,0,-.61,.023,.569,.232,.103,.04,ebony);
      plane(loose,0,-.61,.084,.54,.207,title(names[j],feature[j],ink,286));
      const cue=torus(wiring,x,-.204,.126,.188,.016,tag);
      leads.push({loose,cue});
    }
    // Deep enough that every loose part, separated or not, rests on the pad.
    const tray=group(root,'Loose parts on a padded work surface',0,-1.5,-.83);
    rect(tray,0,0,0,5.2,.136,4.05,.055,gunmetal);
    rect(tray,0,.08,0,5.12,.05,3.99,.024,rubber);
    rect(tray,0,.005,2.033,5.02,.032,.018,.009,satin);
    let currentLead=-1;
    locate=i=>{
      if(i===1)return template.visible?at(template,'Supplied template',0,.3,.01):at(ring,'Mounting collar',0,.802,.116);
      if(i===2)return at(seal,'Flexible seal',0,.795,.094);
      if(currentLead>=0)return at(leads[currentLead].loose,names[currentLead]+' tag',0,-.61,.084);
      return at(end,'Camera lead',.3,-.55,-.54);
    };
    function explode(q,showSeal,showRelief,t=0,inspection=false){
      const reveal=inspection?0:ease(t,.573,.635);
      tray.visible=!inspection;
      wiring.visible=reveal>.001;
      wiring.position.y=-.32*(1-reveal);
      wiring.scale.setScalar(.08+.92*reveal);
      // Matching the template, then both sides of the mount are inspected.
      const sheet=inspection?0:pulse(t,.236,.262,.375,.4);
      template.visible=sheet>.01;
      template.scale.setScalar(.63+.27*sheet);
      const flip=inspection?0:2*pi*ease(t,.292,.36);
      ring.rotation.y=seal.rotation.y=flip;
      currentLead=-1;
      for(const [j,{loose,cue}] of leads.entries()){
        const u=clamp((t-.625-j*.041)/.047);
        loose.position.y=-.259*(1-ease(u,.08,.86));
        cue.visible=!inspection&&u>.01&&u<.975;
        cue.scale.setScalar(.82+.27*Math.sin(pi*u));
        if(cue.visible)currentLead=j;
      }
      // The near shoulder seats against the front lip at the closed end.
      // The axial offsets are illustration coordinates, never mounting sizes.
      head.position.z=-.112+SLIDE[0]*q;
      ring.position.z=.014+SLIDE[1]*q;
      seal.position.z=-.199+SLIDE[2]*q;
      // On the pad the collar carries the assembly. Once the barrel clears
      // the collar, the head and seal settle onto the pad as well.
      head.position.y=inspection?0:-(COLLAR-HEAD)*ease(q,.56,.8);
      seal.position.y=inspection?0:-(COLLAR-SEAL)*ease(q,.02,.2);
      const size=1-.09*reveal;
      parts.position.set(-.78+.84*q-.681*reveal,inspection?.12:PAD+COLLAR*size,inspection?0:-.9);
      parts.scale.setScalar(size);
      parts.rotation.x=inspection?-.08:0;
      parts.rotation.y=-.46-.398*q;
      end.position.z=-1.45+SLIDE[3]*q;
      joint.set(0,head.position.y,head.position.z-.89);
      straight(joint,end.position);
      guide.visible=showSeal>.05;
      guide.scale.setScalar(1+.02*showSeal);
      relief.visible=showRelief>.05;
      relief.scale.setScalar(1+.25*showRelief);
      for(const note of notes){
        const amount=ease(q,.43,.8);
        note.visible=amount>.01;
        note.scale.setScalar(.74+.26*amount);
      }
    }
    return schedule(
      t=>explode(pulse(t,.115,.35,.439,.611),pulse(t,.318,.386,.505,.58),pulse(t,.495,.546,.59,.65),t),
      q=>explode(q,0,0,0,true)
    );
  }

  if(id==='activation'||id==='lens'){
    // The radio is already in the dash for these parked checks. The four
    // loose cameras rest on a padded tray clear of seats, controls and airbag
    // areas, their leads running back under the centre stack.
    const lensTest=id==='lens';
    const dash=fascia();
    const monitor=joying(root,.6);
    const tray=group(root,'Padded tray for the loose cameras',0,-1.53,.15);
    rect(tray,0,-.075,0,6.34,.13,1.3,.05,gunmetal);
    rect(tray,0,.005,0,6.22,.06,1.2,.028,rubber);
    rect(tray,0,.03,.61,6.1,.02,.02,.008,satin);
    const TW=SW/2-.014, TH=SH/2-.014;
    const plates=[],tiles=[],lamps=[],markers=[],stations=[],pointers=[],paths=[];
    for(let i=0;i<4;i++){
      const g=group(monitor,names[i]+' raw image',(i%2?1:-1)*SW/4,i<2?SH/4:-SH/4,.006);
      g.userData.pickLabel=names[i]+' feed illustration';
      plates.push(g);
      // A dark back and a matching colour edge become visible in the
      // separated view. These are diagrams of feeds, not detachable screens.
      const rim=rect(g,0,0,-.034,TW+.06,TH+.06,.06,.03,panel);
      plane(g,0,0,0,TW,TH,feed(i,{size:[1280,720]}));
      // Names sit in the outer corners, above the blackout, so a covered
      // feed still shows which camera went dark.
      const edge=(i%2?1:-1)*(TW/2-.47);
      const name=plane(g,edge,TH/2-.13,.012,.84,.2,title(names[i],feature[i],ink,336));
      name.renderOrder=3;
      const mask=plane(g,0,0,.008,TW,TH,blackout.clone());
      mask.material.transparent=true;mask.material.depthWrite=false;
      mask.renderOrder=2;tiles.push(mask);
      const lamp=flat(parseInt(feature[i].slice(1),16));
      lamps.push(plane(g,edge-.37,TH/2-.13,.014,.1,.1,lamp));
      lamps[i].renderOrder=3;
      const sx=(i-1.5)*1.44;
      const station=group(root,names[i]+' camera on a padded rest',sx,-1.11,.25);
      stations.push(station);
      const unit=camera(station);
      unit.rotation.x=-.08;
      cradle(station);
      const path=new T.CatmullRomCurve3([
        [sx+.571,-1.47,-.271],[sx+.66,-1.463,-.5],[sx*.7+.32,-1.46,-.72],
        [sx*.42,-1.42,-.86],[sx*.2,-1.35,-.98]
      ].map(v=>new T.Vector3(...v)));
      const loom=group(root,names[i]+' lead toward the radio');
      loom.userData.pickLabel=names[i]+' camera lead example';
      mesh(loom,new T.TubeGeometry(path,40,.042,8,false),gripRubber);
      for(const u of [.16,.24]){
        const collar=mesh(loom,fixed('tag sleeve',()=>new T.CylinderGeometry(.049,.049,.108,16)),lamp);
        collar.position.copy(path.getPointAt(u));
        collar.quaternion.setFromUnitVectors(yAxis,path.getTangentAt(u));
      }
      const trace=mesh(loom,fixed('feed cue',()=>new T.SphereGeometry(.079,14,10)),lamp);
      paths.push({path,loom,trace});
      // A name plate on the front edge of each foam rest.
      rect(station,0,-.34,.37,.88,.17,.04,.03,panel);
      plane(station,0,-.34,.391,.84,.14,title(names[i],feature[i],ink,460));
      markers.push(rect(station,0,-.445,.37,.6,.022,.03,.01,lamp));
      const match=torus(station,0,0,.248,.365,.014,lamp);
      const stripe=rect(g,0,-TH/2+.03,.012,TW-.1,.03,.01,.004,lamp);
      pointers.push({match,stripe,rim});
    }
    // Which camera is which: this car from above with one zone per feed.
    const compass=birdsEye(monitor,'Which camera is which · example spots',.95,1.36,0,0,.1,{frame:true});
    // Turn the opaque card edge-on between cameras. It never touches a lens.
    const card=group(root,'Matte test card');
    card.visible=lensTest;
    rect(card,0,0,0,1.07,.819,.034,.042,ivory);
    rect(card,0,0,.024,1.016,.761,.018,.034,teal);
    rect(card,0,0,.039,.97,.717,.021,.031,ivory);
    // A large, directional mark distinguishes the two faces of the card.
    for(const side of [-1,1]){
      const arm=rect(card,side*.093,.087,.06,.29,.055,.022,.015,panel);
      arm.rotation.z=-side*pi*.25;
    }
    rect(card,0,-.047,.06,.053,.404,.022,.015,panel);
    const cardImage=group(plates[0],'Card in the selected view',.1,-.08,.024);
    plane(cardImage,0,0,0,.76,.64,print(352,300,(c,w,h)=>{
      c.fillStyle='#087d72';c.fillRect(0,0,w,h);
      c.fillStyle='#fafaf1';c.fillRect(10,10,w-20,h-20);
      c.fillStyle='#1b1d21';c.beginPath();
      for(const [x,y] of [[176,24],[258,108],[204,108],[204,177],[148,177],[148,108],[94,108]])c.lineTo(x,y);
      c.fill();text(c,'LEFT',176,230,64,'#1b1d21');
    }));
    const cardMark=plane(card,0,-.222,.08,.58,.152,title('LEFT','#1b1d21','#f2f3e7',318));
    // The camera-facing side must carry the same directional mark. Keep
    // the opaque card blank on the camera side during the blackout check.
    const reversePrint=plane(card,0,0,-.019,1.028,.786,cardImage.children[0].material);
    reversePrint.rotation.y=pi;
    // Activation screens: neutral teaching layouts, not the vendor's menus.
    function screenCard(name,draw){
      const g=group(monitor,name);
      plane(g,0,0,.012,SW,SH,print(1920,1080,c=>{
        c.scale(1.5,1.5);
        const w=1280,h=720;
        const bg=c.createLinearGradient(0,0,0,h);
        bg.addColorStop(0,'#1d2026');bg.addColorStop(1,'#0c0d10');
        c.fillStyle=bg;c.fillRect(0,0,w,h);
        draw(c,w,h);
      }));
      return g;
    }
    let app=null,network=null,record=null,notebook=null,notYet=null;
    let waitNote=null,privateNote=null,looseNote=null,shortNote=null;
    const ticks=[],liveBadges=[];
    if(!lensTest){
      app=screenCard('Open the 360° app',(c)=>{
        c.fillStyle='#ffffff0d';c.fillRect(0,0,1280,72);
        text(c,'360° CAMERA APP',220,37,32,'#e9edf1');
        rr(c,660,150,540,420,28);c.fillStyle='#262a31';c.fill();
        c.strokeStyle='#f3c166';c.lineWidth=12;
        c.beginPath();c.arc(870,262,34,0,2*pi);c.stroke();
        c.fillStyle='#f3c166';c.fillRect(900,254,120,16);c.fillRect(992,254,14,40);c.fillRect(1018,254,14,30);
        text(c,'ACTIVATION',930,380,58,'#f4f6f8');
        text(c,'USE THE SUPPLIED STEPS',930,452,32,'#aab3bd',600);
        text(c,'Example layout',930,520,26,'#7d8590',500);
      });
      birdsEye(app,'Overhead diagram before activation',SW*.4,SH*.8,-SW*.25,-.05,.02,{muted:true});
      network=screenCard('AVM mode and signal format',c=>{
        text(c,'JOYING    /    SETTINGS TO CHECK',640,90,48,'#c8d5df',600);
        for(const [y,k,v] of [[259,'Mode','AVM 360'],[425,'Format','AHD 1080P25']]){
          rr(c,65,y-72,1150,144,24);c.fillStyle='#242c36';c.fill();
          text(c,k,235,y,64,'#e4ecf4',600);
          text(c,v,802,y,88,'#75f8dd',700);
        }
        text(c,'Confirm power with Joying',640,609,57,'#f7d398',600);
      });
      record=screenCard('Record only what Joying needs',(c)=>{
        rr(c,80,110,560,500,28);c.fillStyle='#262a31';c.fill();
        text(c,'ACTIVATION REQUEST',360,170,36,'#e9edf1');
        rr(c,130,215,460,70,14);c.fillStyle='#14161a';c.fill();
        text(c,'ID  ●●●●  ●●●●  ●●●●',360,251,34,'#c9cdd2');
        let seed=77;
        for(let y=0;y<11;y++)for(let x=0;x<11;x++){
          seed=(Math.imul(seed,1664525)+1013904223)>>>0;
          if(seed>>>31||x<3&&y<3||x>7&&y<3||x<3&&y>7){c.fillStyle='#e9edf1';c.fillRect(262+x*18,318+y*18,18,18);}
        }
        c.fillStyle='#262a31e8';c.fillRect(250,306,222,222);
        c.strokeStyle='#ffc76b';c.lineWidth=10;
        c.beginPath();c.arc(361,398,30,pi,2*pi);c.stroke();
        c.fillStyle='#ffc76b';c.fillRect(321,396,80,62);
        text(c,'PRIVATE',361,500,28,'#ffc76b');
        rr(c,760,180,330,240,18);c.fillStyle='#f2f1ea';c.fill();
        c.strokeStyle='#c9c4b5';c.lineWidth=3;
        for(let y=230;y<410;y+=36){c.beginPath();c.moveTo(790,y);c.lineTo(1060,y);c.stroke();}
        c.fillStyle='#b4471a';c.fillRect(760,180,26,240);
        text(c,'RECORD ONLY WHAT',925,482,40,'#f4f6f8');
        text(c,'JOYING NEEDS',925,532,40,'#f4f6f8');
      });
      waitNote=offNote(monitor,'OFF WHILE WAITING');
      privateNote=offNote(monitor,'KEEP CODES PRIVATE','lock');
      looseNote=offNote(monitor,'LOOSE CAMERA TEST');
      shortNote=offNote(monitor,'KEEP TESTS SHORT','timer');
      // The private record: app version, camera profiles and target layouts.
      notebook=group(root,'Private record · app version, profiles, targets',2.72,-.38,.35);
      notebook.rotation.set(-.06,-.3,0);
      rect(notebook,0,0,-.03,1.0,1.3,.05,.04,coal);
      plane(notebook,0,0,0,.92,1.22,print(460,610,(c,w,h)=>{
        c.fillStyle='#f6f4ec';c.fillRect(0,0,w,h);
        c.fillStyle='#b4471a';c.fillRect(0,0,w,92);
        text(c,'PRIVATE RECORD',w/2,48,40,'#fff8ef');
        const rows=['App version','Camera profiles','Target layouts'];
        rows.forEach((row,k)=>{
          const y=190+k*150;
          c.strokeStyle='#1c1e22';c.lineWidth=5;c.strokeRect(36,y-28,56,56);
          c.textAlign='left';c.font='700 40px Arial, sans-serif';c.fillStyle='#1c1e22';c.fillText(row,118,y+2);
          c.strokeStyle='#cfcabb';c.lineWidth=3;c.beginPath();c.moveTo(118,y+48);c.lineTo(w-30,y+48);c.stroke();
        });
      }));
      const tick=new T.MeshBasicMaterial({color:0x0c8a7c});
      for(let k=0;k<3;k++){
        const mark=group(notebook,'Recorded',-.329,.247-.3*k,.006);
        rect(mark,-.03,-.012,0,.05,.13,.012,.01,tick).rotation.z=.75;
        rect(mark,.028,.01,0,.05,.2,.012,.01,tick).rotation.z=-.62;
        ticks.push(mark);
      }
      const liveMat=print(240,84,(c,w,h)=>{
        rr(c,2,2,w-4,h-4,40);c.fillStyle='#0e7c52';c.fill();
        c.strokeStyle='#e9fff4';c.lineWidth=9;c.lineCap='round';
        c.beginPath();c.moveTo(34,44);c.lineTo(52,62);c.lineTo(84,24);c.stroke();
        text(c,'LIVE',158,45,44,'#e9fff4');
      });
      plates.forEach((g,k)=>{
        const badge=plane(g,(k%2?1:-1)*(TW/2-.36),-TH/2+.17,.016,.6,.21,liveMat);
        badge.renderOrder=3;liveBadges.push(badge);
      });
      notYet=screenCard('Loose cameras: no usable overhead view',(c)=>{
        text(c,'BIRD’S-EYE VIEW',930,250,50,'#e9edf1');
        text(c,'NOT USABLE YET',930,330,58,'#ffcf6b');
        text(c,'Mount the cameras,',930,430,34,'#aab3bd',600);
        text(c,'then calibrate',930,476,34,'#aab3bd',600);
      });
      notYet.position.z=.03;
      birdsEye(notYet,'Unaligned overhead diagram',SW*.42,SH*.84,-SW*.25,0,.02,{scrambled:true});
    }
    const endNote=lensTest?offNote(monitor,'OFF · CHECK LABELS'):null;
    const feedNames=['Left feed','Right feed','Front feed','Rear feed'];
    let selected=0,track=0;
    // Card hops LEFT→RIGHT, RIGHT→FRONT, FRONT→REAR: start and length in
    // lesson progress. Each feed cue runs while its lens is covered.
    const hopAt=[.472,.524,.56], hopFor=[.036,.017,.017], traceAt=[.402,.506,.54,.576];
    locate=action=>{
      if(!lensTest){
        if(action===1)return app.visible?at(app,'360° app',-1.12,0,.06):network.visible?at(network,'Mode and format',0,.25,.06):null;
        if(action===2){
          if(record.visible)return at(record,'Activation record',-.8,-.1,.06);
          return null;
        }
        if(notebook.visible)return at(notebook,'Private record',0,0,.02);
        if(!plates[selected].visible||!lamps[selected].visible)return null;
      }else{
        if(action===1){
          if(card.visible)return at(card,'Opaque card',0,0,.071);
          return at(stations[0],'Left camera',0,.031,.399);
        }
        if(action===3&&cardImage.visible)return at(cardImage,'Direction card');
        // The pointer glides between feeds with the card, never jumping.
        if(action===2&&plates[selected].visible){
          const k=Math.min(2,Math.floor(track)),f=track-k,a=plates[k].position,b=plates[k+1].position;
          return at(monitor,feedNames[selected],a.x+(b.x-a.x)*f,a.y+(b.y-a.y)*f-.08,a.z+.018);
        }
      }
      return at(plates[selected],feedNames[selected],0,-.08,.018);
    };
    function display(t,q,study){
      const activation=!lensTest;
      const compare=activation&&study;
      // The card reaches the LEFT lens as "choose LEFT" begins and stays
      // through "darkens and returns promptly", then hops quickly to RIGHT,
      // FRONT and REAR. A feed is dark exactly while the card is in front of
      // that lens, so the card and the picture always agree.
      let s=0,lift=0;
      if(!study&&!activation)for(let k=0;k<3;k++){
        const f=clamp((t-hopAt[k])/hopFor[k]);
        s+=ease(f,0,1);
        lift=Math.max(lift,Math.sin(pi*f)*(k?.7:.8));
      }
      const v=study?q:activation?0:ease(t,.158,.198)*(1-ease(t,.594,.606))*(1-lift);
      const i=study||t>=.6?0:Math.round(s);
      selected=i;track=study||t>=.6?0:s;
      const direction=!study&&t>=.606&&t<.79;
      const travel=Math.sin(2*pi*clamp((t-.61)/.17));
      const moving=direction?pulse(t,.606,.635,.748,.787):0;
      const overview=activation&&!study&&t>=.904;
      if(activation){
        app.visible=!study&&t>=.2&&t<.3;
        app.scale.setScalar(.9+.1*ease(t,.2,.235));
        network.visible=!study&&t>=.3&&t<.4;
        network.scale.setScalar(.92+.08*ease(t,.3,.33));
        record.visible=!study&&t>=.4&&t<.495;
        record.scale.setScalar(.92+.08*ease(t,.4,.43));
        waitNote(study?0:pulse(t,.494,.505,.528,.54));
        privateNote(study?0:pulse(t,.537,.548,.59,.6));
        looseNote(study?0:1-ease(t,.128,.142));
        shortNote(study?0:pulse(t,.136,.15,.188,.2));
        const noting=!study&&t>=.68&&t<.8;
        notebook.visible=noting;
        notebook.scale.setScalar(.85+.15*ease(t,.68,.71));
        ticks.forEach((mark,k)=>{mark.visible=noting&&t>=.712+.03*k;});
        liveBadges.forEach((mark,k)=>{
          mark.visible=!study&&t>=.8+.012*k&&!overview;
          mark.scale.setScalar(.6+.4*ease(t,.8+.012*k,.83+.012*k));
        });
        notYet.visible=overview;
        notYet.scale.setScalar(.94+.06*ease(t,.904,.93));
      }
      const switchedOff=!activation&&!study&&t>=.8;
      endNote?.(switchedOff?ease(t,.8,.836):0);
      // Ignition ON with the passenger seat empty: the PASS AIR BAG OFF
      // light stays lit. It goes dark whenever the car is switched off.
      airbag.set(study||(activation?!(t>=.495&&t<.6):!switchedOff));
      monitor.position.z=-.42-.27*q;
      monitor.position.y=.6+.07*q;
      // In the separated view the overview shrinks into the gap between feeds.
      compass.group.position.z=.1+.75*q;
      compass.group.scale.setScalar(1-.4*q);
      dash.visible=!study;
      tray.position.z=.15+.41*q;
      const tilesOn=!switchedOff&&!overview&&(!activation||study||t>=.598);
      compass.group.visible=tilesOn;
      for(let j=0;j<4;j++){
        const side=j%2?1:-1,upper=j<2;
        const live=activation&&!study?ease(t,.6+.021*j,.622+.021*j):1;
        const covered=activation?0:study?(j===0?ease(q,.60,.95):0):ease(v,.6,.93)*clamp(1-Math.abs(s-j)*2.5);
        const focus=study?(compare||j===0?q:0):activation?pulse(t,.598+.021*j,.61+.021*j,.632+.021*j,.65+.021*j):Math.max(covered,j===0?moving:0);
        const station=stations[j], plate=plates[j];
        station.position.set((j-1.5)*(1.44+.165*q),-1.11,.25+.41*q);
        const {path,loom,trace}=paths[j];
        loom.visible=!study;
        const progress=activation?clamp((t-.585-.021*j)/.04):clamp((t-traceAt[j])/(j?.018:.05));
        trace.visible=!study&&progress>.01&&progress<.99;
        path.getPointAt(.1+.8*progress,trace.position);
        plate.position.set(side*(SW/4+.21*q),upper?SH/4+.13*q:-SH/4-.048*q,.006+q*(upper?.52:.83)+.06*focus);
        plate.scale.setScalar(1-.097*q);
        plate.rotation.y=-side*.10*q;
        plate.visible=tilesOn;
        pointers[j].rim.visible=q>.02;
        pointers[j].stripe.visible=focus>.15||q>.1;
        pointers[j].match.visible=focus>.1||q>.1;
        pointers[j].match.scale.setScalar(1+.095*focus);
        const mask=tiles[j];
        mask.visible=live<1||covered>.001;
        mask.material.opacity=covered>.001?covered:1;
        mask.scale.y=covered>.001?1:Math.max(.001,1-live);
        mask.position.y=covered>.001?0:-TH/2*live;
        lamps[j].visible=live>.55;
        // The most recently opened camera follows the reveal, including seeks.
        if(activation&&!study&&lamps[j].visible)selected=j;
        lamps[j].scale.setScalar(.75+.24*focus);
        markers[j].scale.set(1+.38*focus,1+1.41*focus,1);
        compass.zones[j].material.opacity=(live>.55?.6:.08)*(1-.85*covered)+.25*focus;
      }
      card.visible=!activation&&(v>.015||moving>.01);
      const pos=stations[direction?0:Math.min(2,Math.floor(s))].position;
      const next=stations[direction?0:Math.min(3,Math.floor(s)+1)].position;
      const along=direction?0:s-Math.min(2,Math.floor(s));
      const amount=direction?moving:v;
      card.position.set(pos.x+(next.x-pos.x)*along+(direction?.29*travel:0),pos.y+.018+.264*(1-amount),pos.z+.541+.50*(1-amount)+(direction?.39:0));
      card.rotation.y=-(1-amount)*1.25;
      card.scale.setScalar(direction?.76:1);
      cardMark.visible=direction;
      reversePrint.visible=direction;
      cardImage.visible=direction&&moving>.01&&!activation;
      cardImage.position.x=.1+.5*travel;
      cardImage.scale.setScalar(Math.max(.001,moving));
    }
    return schedule(t=>display(t,0,false),q=>display(0,q,true));
  }

  const monitor=joying(root,.6);
  const dash=fascia();
  // The rear camera image. Only the later secured-camera comparison has
  // practice objects and a strip of the car's own bumper.
  const mountedView=id==='mounted';
  const picture=plane(monitor,0,0,.02,SW,SH,feed(3,{targets:mountedView,body:mountedView,lines:true,size:[1920,1080]}));
  if(id==='reverse') {
    const music=group(monitor,'Example audio source');
    plane(music,0,0,.015,SW,SH,mediaScreen());
    const index=group(root,'Automatic selector and gear indication',.70,-1.391,.40);
    // A raised satin surround, gloss gate, stitched boot and silver-capped
    // grip follow the SR console: START/STOP at the upper left, the P R N D L
    // legend on the driver's side of the lever and the parking brake switch
    // to its right. The larger adjacent status display is schematic.
    const consoleTop=group(index,'PRNDL selector gate',.48,-.008,.078);
    consoleTop.rotation.x=-.68;
    rect(consoleTop,0,.12,-.102,1.356,1.42,.221,.162,matteHousing);
    rect(consoleTop,0,.12,.031,1.303,1.364,.075,.135,turnedAnodized);
    rect(consoleTop,.017,.03,.082,1.171,1.0,.041,.123,deep);
    const bx=.08;
    rect(consoleTop,bx,.047,.107,.56,.850,.040,.112,coal);
    rect(consoleTop,bx,.047,.132,.51,.784,.031,.11,recessed);
    rect(consoleTop,bx,.050,.150,.46,.697,.021,.102,gripRubber);
    for(const side of [-1,1]){
      pipe(consoleTop,[[bx+.212*side,-.231,.159],[bx+.185*side,-.067,.171],
        [bx+.18*side,.104,.177],[bx+.192*side,.319,.162]],.017,molding);
      for(let j=0;j<9;j++) {
        const y=-.20+j*.059;
        rect(consoleTop,bx+side*.173,y,.181,.023,.012,.009,.004,orange);
      }
    }
    const letterY=[.34,.18,.01,-.16,-.329];
    for(let j=0;j<letterY.length;j++){
      plane(consoleTop,-.42,letterY[j],.109,.15,.13,title('PRNDL'[j],'#e9ecef','#0f1013',114));
    }
    const gateLight=rect(consoleTop,-.3,letterY[0],.126,.034,.074,.016,.016,aqua);
    const start=group(consoleTop,'START/STOP button',-.4,.6,.11);
    torus(start,0,0,0,.118,.022,satin);
    const startCap=mesh(start,fixed('start cap',()=>new T.CylinderGeometry(.1,.1,.05,32)),paint(0x7c1519,.18,.42),0,0,0);
    startCap.rotation.x=half;
    plane(start,0,0,.027,.15,.15,print(150,150,(c,w,h)=>{
      c.fillStyle='#7c1519';c.beginPath();c.arc(75,75,75,0,2*pi);c.fill();
      text(c,'START',75,60,28,'#f6f7f8');text(c,'STOP',75,94,28,'#f6f7f8');
    }));
    const startRing=torus(start,0,0,.035,.16,.012,aqua);
    const brakeSwitch=group(consoleTop,'Electronic parking brake switch',.5,.38,.11);
    rect(brakeSwitch,0,0,0,.2,.26,.05,.04,coal);
    plane(brakeSwitch,0,0,.027,.16,.2,print(160,200,(c,w,h)=>{
      c.fillStyle='#202226';c.fillRect(0,0,w,h);
      c.strokeStyle='#e9ecef';c.lineWidth=7;
      c.beginPath();c.arc(80,100,38,0,2*pi);c.stroke();
      c.beginPath();c.arc(80,100,56,-.75,.75);c.stroke();
      c.beginPath();c.arc(80,100,56,pi-.75,pi+.75);c.stroke();
      text(c,'P',80,102,44,'#e9ecef');
    }));
    const brakeRing=torus(brakeSwitch,0,0,.035,.19,.012,aqua);
    const selector=group(consoleTop,'Automatic shift lever',bx,.29,.139);
    pipe(selector,[[0,-.029,0],[0,-.018,.134],[-.009,.032,.261],[-.025,.079,.372]],.068,gunmetal);
    rect(selector,-.019,.075,.334,.249,.219,.173,.073,ebony);
    rect(selector,-.023,.120,.393,.249,.260,.147,.076,gripRubber);
    rect(selector,-.039,.214,.424,.221,.094,.115,.042,machined);
    rect(selector,-.019,.066,.472,.104,.077,.022,.021,coal);
    const status=group(index,'Selected gear status',-.48,.151,.185);
    rect(status,0,0,-.033,.868,.789,.099,.123,machined);
    rect(status,0,0,.030,.810,.733,.052,.108,deep);
    const parkState=plane(status,0,.018,.061,.472,.50,title('P','#80f6d3','#101114',116));
    const reverseState=plane(status,0,.018,.062,.472,.50,title('R','#80f6d3','#101114',116));
    // An anonymous navigation screen for the parked switching test. No route is implied.
    const navigation=factoryRear?null:plane(monitor,0,0,.015,SW,SH,print(960,540,(c,w,h)=>{
      c.fillStyle='#e2e7e4';c.fillRect(0,0,w,h);
      c.fillStyle='#c7daca';
      c.fillRect(39,172,143,102);c.fillRect(729,334,211,170);c.fillRect(382,86,139,83);
      const streets=[[[0,194],[342,214],[560,154],[960,167]],[[0,371],[290,365],[607,321],[960,345]],
        [[211,0],[228,176],[250,327],[197,540]],[[567,0],[552,184],[598,347],[676,540]],
        [[776,0],[746,174],[765,326],[830,540]],[[0,505],[318,450],[513,455],[960,469]]];
      c.lineCap='round';c.lineJoin='round';
      for(const [width,color] of [[32,'#bbc5bf'],[24,'#fcfdfb']]){
        c.lineWidth=width;c.strokeStyle=color;
        for(const [start,...points] of streets){
          c.beginPath();c.moveTo(...start);for(const point of points)c.lineTo(...point);c.stroke();
        }
      }
      c.fillStyle='#fff';c.beginPath();c.arc(580,274,32,0,2*pi);c.fill();
      c.fillStyle='#2563b6';c.beginPath();c.arc(580,274,21,0,2*pi);c.fill();
      c.fillStyle='#22292c';rr(c,31,29,303,61,13);c.fill();
      text(c,'EXAMPLE MAP',182,61,32);
    },true));
    const captions=[
      badge(root,'AUDIO',-1.47,-.42,.58,1.36),
      badge(root,'REAR',1.52,-.42,.58,1.30,'#80f6d3')
    ];
    // Driver's footwell as seen from the seat: broad service brake on the left,
    // slender accelerator to its right. Only the foot brake changes position.
    const pedal=group(root,'Automatic driver footwell',-1.79,-1.35,.28);
    rect(pedal,0,0,-.155,1.947,.914,.197,.129,matteHousing);
    rect(pedal,0,-.015,-.051,1.841,.813,.033,.115,recessed);
    rect(pedal,-.014,-.402,.123,1.868,.109,.548,.045,gripRubber);
    const lining=rect(pedal,0,-.361,.181,1.72,.283,.051,.036,boot);
    lining.rotation.x=-1.03;
    const upperEdge=rect(pedal,0,.363,.035,1.784,.092,.189,.033,coal);
    upperEdge.rotation.z=.022;
    const accelerator=group(pedal,'Stationary accelerator',.523,-.084,.019);
    pipe(accelerator,[[0,.296,-.055],[0,.121,-.047],[0,.01,.092],[0,-.09,.143]],.033,gunmetal);
    const acceleratorFace=group(accelerator,'Narrow vertical accelerator face',0,-.081,.168);
    acceleratorFace.rotation.z=-.09;
    rect(acceleratorFace,0,0,0,.252,.476,.071,.069,gunmetal);
    rect(acceleratorFace,0,0,.035,.230,.451,.046,.064,gripRubber);
    for(let j=-2;j<=2;j++)rect(acceleratorFace,0,j*.072,.06,.145,.016,.013,.006,coal);
    const lever=group(pedal,'Foot brake',-.348,.322,.014);
    pipe(lever,[[0,.018,-.049],[0,-.17,-.026],[0,-.311,.067],[0,-.448,.17]],.051,gunmetal);
    const brakeFace=group(lever,'Wide horizontal brake face',0,-.455,.163);
    rect(brakeFace,0,0,0,.695,.324,.070,.071,gunmetal);
    rect(brakeFace,0,0,.041,.655,.291,.048,.058,gripRubber);
    for(let j=-2;j<=2;j++)rect(brakeFace,0,j*.041,.069,.514,.016,.012,.006,coal);
    const brakeLight=rect(pedal,-.348,-.313,.191,.338,.031,.024,.012,aqua);
    const brakeName=badge(root,'FOOT BRAKE',-1.79,-.66,.62,1.64);
    const activeRing=group(status,'Automatic camera selection',0,-.273,.073);
    for(let j=-1;j<=1;j++)rect(activeRing,j*.138,0,0,.065,.032,.012,.012,aqua);
    const prep=offNote(monitor,'PARK · ENGINE OFF');
    const parked=offNote(monitor,'BACK IN PARK · OFF');
    const restart=offNote(monitor,'PARK · OFF');
    const example=group(monitor,'Illustrative view identification',0,SH/2-.2,.051);
    const looseRear=plane(example,0,0,0,3.64,.323,
      title(factoryRear?'FACTORY REAR VIEW':'SWITCHING TEST ONLY','#fff0d2','#16181c',810));
    let pressing=false;
    locate=action=>{
      if(action===1)return pressing?at(start,'Ignition button',0,0,.03):at(status,'Park indicator',0,.018,.064);
      if(picture.visible)return at(monitor,'Rear camera view',picture.position.x,picture.position.y,picture.position.z);
      if(action===2)return at(brakeFace,'Foot brake',0,0,.071);
      if(navigation?.visible)return at(monitor,'Map screen',0,0,.021);
      if(music.visible)return at(music,'Music screen',0,0,.016);
      return at(status,'Park indicator',0,.018,.064);
    };
    function switchView(t,q,inspection){
      // The ignition-off interval separates two parked sessions. Every
      // selector movement is within a brake hold, including the return.
      const shift=inspection?ease(q,.10,.43):Math.max(
        pulse(t,.433,.458,.552,.574),pulse(t,.628,.637,.661,.671),
        pulse(t,.736,.744,.764,.773));
      const held=inspection?ease(q,.002,.10):Math.max(
        pulse(t,.403,.432,.578,.599),pulse(t,.611,.625,.673,.681),
        pulse(t,.724,.735,.776,.784));
      const on=inspection||(t>.342&&t<.685)||(t>.715&&t<.786);
      // From OFF, one press without the brake selects ON: engine off.
      const press=inspection?0:pulse(t,.318,.327,.336,.345);
      pressing=!inspection&&t>=.296&&t<.37;
      start.position.z=.11-.024*press;
      startRing.visible=pressing;
      startRing.scale.setScalar(1+.12*press);
      brakeRing.visible=!inspection&&t>=.249&&t<.29;
      prep(inspection?0:1-ease(t,.326,.342));
      parked(inspection?0:ease(t,.786,.798));
      restart(inspection?0:pulse(t,.685,.691,.708,.715));
      const rear=shift>=.97;
      const mapOpen=!!navigation&&!inspection&&t>=.608&&t<.685;
      const spread=inspection?ease(q,.5,1):0;
      const size=1-.505*spread;
      selector.position.y=.29-.161*shift;
      selector.rotation.x=.07-.28*shift;
      gateLight.position.y=letterY[0]+(letterY[1]-letterY[0])*shift;
      parkState.visible=shift<=.03;
      reverseState.visible=rear;
      picture.visible=rear;
      picture.material.color.setScalar(1-.995*pulse(t,.513,.525,.541,.551));
      music.visible=on&&!mapOpen&&(!rear||spread>.01);
      if(navigation)navigation.visible=on&&mapOpen&&!rear;
      dash.visible=!inspection;
      airbag.set(on);
      looseRear.visible=!inspection&&rear;
      picture.position.set(1.51*spread,.04*spread,.02+.56*spread);
      picture.scale.setScalar(size);
      music.position.set(-1.42*spread,0,.015+.28*spread);
      music.scale.setScalar(size);
      for(const note of captions){
        note.visible=spread>.78;
        note.scale.setScalar(.77+.23*spread);
      }
      lever.rotation.x=held*.31;
      brakeLight.visible=held>.86;
      brakeName.visible=held>.1;
      activeRing.visible=rear;
      activeRing.children.forEach((child,i)=>{
        child.scale.setScalar(.7+.67*(Math.cos((inspection?q:t)*72-i*1.7)+1)*.5);
      });
    }
    return schedule(t=>switchView(t,0,false),q=>switchView(0,q,true));
  }

  // Two stationary soft objects. Only the correspondence cues move.
  root.position.set(0,.134,-.25);
  // Concrete pavement behind the car, with expansion joints like the
  // ground in the camera picture. Shown only while the targets are out.
  const floor=group(root,'Ground behind the vehicle',0,-1.583,.025);
  rect(floor,0,0,0,5.91,.137,1.89,.055,slate);
  rect(floor,0,.079,-.018,5.82,.044,1.82,.019,concrete);
  const joint=paint(0x6b7075,.05,.8);
  for(const x of [-1.95,0,1.95])rect(floor,x,.103,-.018,.024,.008,1.8,.003,joint);
  rect(floor,0,.103,-.018,5.8,.008,.024,.003,joint);
  const cone=group(root,'Left · soft cone',-1.33,-1.481,.245);
  const foot=group(cone,'Flat rubber base');
  foot.rotation.x=-half;
  rect(foot,0,0,.019,.93,.905,.038,.076,rubber);
  rect(foot,0,0,.062,.918,.888,.058,.071,orange);
  // Rolled tip and unbroken sloping surface beneath the reflective bands.
  const vinyl=paint(0xf46a16,.015,.385), tape=paint(0xfffae9,.225,.3);
  turn(foot,'Molded flexible cone',[[0,.087],[.359,.087],[.371,.094],[.372,.107],
    [.357,.118],[.337,.129],[.329,.141],[.092,.891],[.09,.926],[.085,.94],
    [.073,.946],[.061,.943],[.052,.931],[.052,.88],[.06,.86]],vinyl,48);
  function band(y0,y1) {
    const r=y=>.329-.316*(y-.141);
    turn(foot,'Reflective stripe',[[r(y0),y0],[r(y0)+.004,y0+.002],
      [r(y1)+.004,y1-.002],[r(y1),y1]],tape,48);
  }
  band(.21,.359);band(.539,.69);
  turn(foot,'Inner return',[[.052,.923],[.048,.89],[0,.881]],rubber,32);
  const marker=group(root,'Right · foam block',1.37,-1.115,.321);
  rect(marker,0,0,0,.699,.704,.7,.103,teal);
  rect(marker,-.171,0,.364,.081,.638,.027,.022,ivory);
  const music=group(monitor,'Radio on at ignition ON');
  plane(music,0,0,.012,SW,SH,mediaScreen());
  // All four secured views, each with a strip of the car's body, and the
  // overhead diagram with the direction each example camera faces.
  const raw=group(monitor,'Check each direction with no targets in place');
  const TW=SW/2-.014, TH=SH/2-.014;
  for(let j=0;j<4;j++){
    const tile=group(raw,names[j],j%2?SW/4:-SW/4,j<2?SH/4:-SH/4,.031);
    plane(tile,0,0,0,TW,TH,feed(j,{body:true,size:[1280,720]}));
    plane(tile,(j%2?1:-1)*(TW/2-.47),TH/2-.13,.006,.84,.2,title(names[j],feature[j],ink,336));
  }
  const compass=birdsEye(raw,'Direction each camera faces · example spots',.95,1.36,0,0,.09,{frame:true,arrows:true});
  const startNote=offNote(monitor,'CHECK TRUNK CLOSED');
  const placementNote=offNote(monitor,'OFF · SET OUT TARGETS');
  const stopNote=offNote(monitor,'FAULT? STAY PARKED','warn');
  const powerCycle=offNote(monitor,'PARK · OFF');
  const removeNote=offNote(monitor,'OFF · REMOVE TARGETS');
  const compareLabel=plane(monitor,0,SH/2-.2,.047,3.304,.277,
    title('COMPARE THE VIEW','#c2ffec','#16181c',759));
  // Animate a single directional comparison at a time. This frame marks
  // a view in the teaching diagram, not a control in an actual camera app.
  const highlight=group(raw,'Compare one view',0,0,.079);
  for(const side of [-1,1]){
    rect(highlight,side*TW/2,0,0,.027,TH+.03,.017,.008,aqua);
    rect(highlight,0,side*TH/2,0,TW+.03,.027,.017,.008,aqua);
  }
  // Ring the passenger airbag status light (fascia at z -.67, lamp at
  // y -.94 and .138 in front of it) without depending on world matrices.
  const airbagCue=torus(root,0,-.94,-.67+.138+.03,.2,.014,aqua);
  let viewIndex=0;
  // Position these comparison marks from the image coordinates of the
  // stationary objects. The article stays put as the diagram separates.
  function match(object,[x,y],r,top,base,color){
    const cue=group(root,'Object to image correspondence');
    const mat=flat(color);
    const ellipse=torus(cue,0,0,0,r,.026,mat);
    const lamp=torus(cue,object.position.x,-1.45,object.position.z,base,.031,mat);
    lamp.rotation.x=half;
    const start=new T.Vector3(object.position.x,top,object.position.z);
    const to=new T.Vector3(), beads=[];
    for(let i=0;i<6;i++)beads.push(mesh(cue,fixed('bead',()=>new T.SphereGeometry(.03,12,8)),mat));
    return (amount,flow)=>{
      cue.visible=amount>.01;
      lamp.scale.setScalar(.94+.09*amount);
      monitor.updateMatrix();
      const pos=ellipse.position.copy(picture.position);
      pos.x+=(x/960-.5)*SW;
      pos.y+=(.5-y/540)*SH;
      pos.z+=.048;
      pos.applyMatrix4(monitor.matrix);
      const size=.84+.16*amount;
      ellipse.scale.setScalar(size);
      to.copy(pos);to.y-=r*.9;
      beads.forEach((bead,j)=>{
        const u=(j+.52)/6;
        bead.position.lerpVectors(start,to,u);
        bead.scale.setScalar(amount*(.67+.99*Math.exp(-36*(u-flow)**2)));
      });
    };
  }
  const coneLink=match(cone,coneAt,.5,-.48,.684,0xffb354);
  const blockLink=match(marker,blockAt,.33,-.67,.531,0x5bf6d3);
  locate=action=>{
    // Door lamps, handles and resets are outside this display illustration.
    if(action===1)return airbagCue.visible?at(airbag.spot,'Passenger airbag light',0,0,.01):null;
    if(action===2)return raw.visible&&highlight.visible?at(highlight,names[viewIndex]+' view',0,0,.015):null;
    if(picture.visible)return at(monitor,'Compare rear view',picture.position.x,picture.position.y,picture.position.z);
    return null;
  };
  function compare(t,q,inspection){
    // Place and remove real test objects only during a screen-off interval.
    dash.visible=!inspection;
    const setOut=inspection||(t>.563&&t<.814);
    startNote(inspection?0:1-ease(t,.245,.265));
    stopNote(inspection?0:ease(t,.824,.849));
    cone.visible=marker.visible=floor.visible=setOut;
    const coneMotion=inspection?1:pulse(t,.563,.592,.793,.814);
    const blockMotion=inspection?1:pulse(t,.576,.609,.778,.802);
    cone.position.set(-1.33-.84*(1-coneMotion),-1.481+.202*Math.sin(pi*coneMotion),.245);
    marker.position.set(1.37+.95*(1-blockMotion),-1.115+.217*Math.sin(pi*blockMotion),.321);
    cone.scale.setScalar(.02+.98*ease(coneMotion,0,.34));
    marker.scale.setScalar(.02+.98*ease(blockMotion,0,.34));
    placementNote(inspection?0:pulse(t,.548,.56,.602,.617));
    powerCycle(inspection?0:pulse(t,.706,.711,.729,.735));
    removeNote(inspection?0:pulse(t,.771,.778,.811,.824));
    // Ignition ON: the radio plays and, with the passenger seat empty, the
    // PASS AIR BAG OFF lamp stays lit (owner's manual p. 75).
    const powered=!inspection&&((t>=.265&&t<.548)||(t>=.617&&t<.706)||(t>=.735&&t<.771));
    airbag.set(powered);
    airbagCue.visible=!inspection&&t>=.254&&t<.3;
    airbagCue.scale.setScalar(1+.15*Math.sin(pi*ease(t,.254,.3)));
    music.visible=!inspection&&t>=.265&&t<.43;
    raw.visible=!inspection&&t>=.43&&t<.548;
    viewIndex=Math.min(3,Math.floor(4*clamp((t-.479)/.069)));
    highlight.visible=t>=.479;
    highlight.position.set(viewIndex%2?SW/4:-SW/4,viewIndex<2?SH/4:-SH/4,.079);
    compass.zones.forEach((zone,j)=>{zone.material.opacity=t>=.479&&j===viewIndex?.88:.5;});
    picture.visible=inspection||(t>=.617&&t<.706)||(t>=.735&&t<.771);
    compareLabel.visible=picture.visible&&!inspection;
    picture.position.set(0,.203*q,.02+.545*q);
    monitor.position.z=-.42-.22*q;
    const both=pulse(t,.735,.742,.762,.771);
    const a=inspection?ease(q,.05,.47):Math.max(pulse(t,.618,.632,.658,.685),both);
    const b=inspection?ease(q,.49,.86):Math.max(pulse(t,.656,.673,.696,.706),both);
    coneLink(a,inspection?q:ease(t,.619,.677));
    blockLink(b,inspection?q:ease(t,.665,.710));
  }
  return schedule(t=>compare(t,0,false),q=>compare(0,q,true));
}
