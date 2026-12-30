// A visual study of the supplied 8-inch dash. Proportions follow visible controls.
// Removal follows Metra 95-7637: one trim panel behind the screen on four clips,
// then four 10 mm bolts on the side brackets (lower brackets angled inward).
// Clip positions, bracket depths, plug shapes and wire runs are illustrative.

// Preserve identification through material batches. Counts refer to triangles,
// matching the faceIndex returned by Three's raycaster, even for indexed meshes.
function identifyPart(node, label) {
  if(label === false) node.userData.pickIgnore=true;
  else if(label) node.userData.pickLabel=label;
  return node;
}
function appendFaces(ranges,start,count,label) {
  const last=ranges[ranges.length-1];
  if(last && last.label===label && last.start+last.count===start) last.count+=count;
  else if(count>0) ranges.push({start,count,label});
}
function partOf(node) {
  for(let p=node;p;p=p.parent){
    if(p.userData.pickIgnore)return false;
    if(p.userData.pickLabel)return p.userData.pickLabel;
  }
}
function recordPart(ranges,node,start) {
  const src=node.geometry, data=node.userData;
  if(data.pickFaceRanges?.length){
    for(const r of data.pickFaceRanges) appendFaces(ranges,start+r.start,r.count,r.label);
    return;
  }
  appendFaces(ranges,start,(src.index?.count??src.attributes.position.count)/3,partOf(node));
}
function indexParts(mesh,ranges) {
  if(ranges.length===1) return identifyPart(mesh,ranges[0].label);
  mesh.userData.pickFaceRanges=ranges;
  mesh.userData.pickNameAt=face=>{
    let lo=0,hi=ranges.length-1;
    while(lo<=hi){
      const mid=(lo+hi)>>1, range=ranges[mid];
      if(face<range.start) hi=mid-1;
      else if(face>=range.start+range.count) lo=mid+1;
      else return range.label;
    }
  };
  return mesh;
}

// 2025 US Altima manual, Instruments and controls pp. 167–169. LIC3238
// identifies the driver's A rocker. The section view shows its motion only,
// with no inferred linkage, mounting points or full door switch arrangement.
function makeWindowDemo(T){
  const root=new T.Group();
  root.name='Automatic closing initialization · driver window';
  const group=(parent,x,y,z=0)=>{
    const o=new T.Group();parent.add(o);o.position.set(x,y,z);return o;
  };
  const finish=(color,roughness,metalness=.05)=>new T.MeshStandardMaterial({color,roughness,metalness});
  const nylon=finish(0x343941,.42),edge=finish(0x717b82,.31,.52);
  const seal=finish(0x161a20,.68),well=finish(0x070c11,.76),cap=finish(0x272c33,.36);
  const ink=color=>new T.MeshBasicMaterial({color,toneMapped:false});
  const mint=ink(0x72f2d8),pale=ink(0xe7edf1);
  function mesh(parent,geometry,material,x,y,z=0){
    const m=new T.Mesh(geometry,material);parent.add(m);m.position.set(x,y,z);return m;
  }
  function plate(parent,m,x,y,z,w,h,d,r,b=.014){
    const s=new T.Shape(),l=-w/2,rgt=w/2,top=h/2,low=-h/2;
    s.moveTo(l+r,low);s.lineTo(rgt-r,low);s.quadraticCurveTo(rgt,low,rgt,low+r);
    s.lineTo(rgt,top-r);s.quadraticCurveTo(rgt,top,rgt-r,top);
    s.lineTo(l+r,top);s.quadraticCurveTo(l,top,l,top-r);
    s.lineTo(l,low+r);s.quadraticCurveTo(l,low,l+r,low);
    const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:4,curveSegments:8});
    return mesh(parent,g.translate(0,0,-d/2),m,x,y,z);
  }
  // The recess and rocker share a local horizontal plane. Only the free
  // edge of the key tips. Its travel is illustrative, not a specified angle.
  const base=group(root,-1.34,.395);
  base.rotation.set(.52,-.31,.045);
  const surround=identifyPart(group(base,0,0),false);
  const deck=(owner,mat,x,y,w,depth,h,r,b)=>{
    const o=plate(owner,mat,x,y,0,w,depth,h,r,b);o.rotation.x=-Math.PI/2;return o;
  };
  deck(surround,seal,0,-.35,1.98,1.30,.19,.24,.044);
  deck(surround,nylon,0,-.225,2.02,1.32,.07,.22,.031);
  deck(surround,well,0,-.185,1.81,1.11,.028,.16,.024);
  deck(surround,seal,-.765,-.064,.23,1.06,.24,.08,.027);
  const rocker=identifyPart(group(base,-.61,.053),'Window switch');
  // Curved, radiused upper surface and a short rolled finger lip.
  const shape=new T.Shape();
  shape.moveTo(-.085,-.116);shape.lineTo(.93,-.142);
  shape.bezierCurveTo(1.13,-.15,1.29,-.035,1.29,.091);
  shape.quadraticCurveTo(1.29,.155,1.21,.155);
  shape.bezierCurveTo(.96,.126,.89,.086,.63,.091);
  shape.lineTo(.015,.091);shape.quadraticCurveTo(-.085,.09,-.085,-.016);shape.closePath();
  const form=new T.ExtrudeGeometry(shape,{depth:.812,bevelSize:.044,bevelThickness:.062,bevelSegments:7,curveSegments:16});
  mesh(rocker,form.translate(0,0,-.406),cap,0,0);
  deck(rocker,edge,1.15,.194,.053,.815,.011,.024,.006);
  const stroke=(parent,points,r,material)=>{
    const path=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)));
    return mesh(parent,new T.TubeGeometry(path,36,r,8),material,0,0);
  };
  stroke(rocker,[[.29,.141,-.168],[.60,.141,-.168],[.66,.141,-.125],[.663,.141,.148],[.626,.141,.178],[.365,.141,.178],[.29,.141,.148],[.278,.141,-.12],[.29,.141,-.168]],.012,pale);
  stroke(rocker,[[.367,.142,.096],[.442,.142,-.083],[.46,.142,-.091],[.548,.142,.096]],.016,pale);
  stroke(rocker,[[.408,.142,.029],[.513,.142,.029]],.013,pale);
  // A short cue tracks the free edge, without depicting a hand near glass.
  const cue=identifyPart(group(root,-.013,.32,.15),false);
  const pointer=new T.Shape();
  pointer.moveTo(-.034,-.19);pointer.lineTo(.034,-.19);pointer.lineTo(.034,.04);
  pointer.lineTo(.13,.04);pointer.lineTo(0,.206);pointer.lineTo(-.13,.04);
  pointer.lineTo(-.034,.04);pointer.closePath();
  mesh(cue,new T.ExtrudeGeometry(pointer,{depth:.02,bevelEnabled:false}),mint,0,0);

  // A separate opening illustrates relative glass height. The halfway ticks
  // are diagram references, not marks on an Altima door.
  const frame=identifyPart(group(root,1.32,.39),'Window opening · example');
  const pane=identifyPart(group(frame,0,0),'Window glass · example');
  plate(frame,seal,0,0,-.12,1.96,1.37,.13,.18,.032);
  plate(frame,edge,0,0,-.053,1.886,1.313,.021,.155);
  plate(frame,well,0,0,-.023,1.838,1.255,.04,.147);
  const texture=(w,h)=>{
    const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
    return {map,c:canvas.getContext('2d'),w,h};
  };
  // A parked car: the garage wall outside never moves, only the glass does.
  const outside=texture(640,448);
  {
    const c=outside.c,wall=c.createLinearGradient(0,0,0,448);
    wall.addColorStop(0,'#cfd6d6');wall.addColorStop(1,'#a7b0b1');
    c.fillStyle=wall;c.fillRect(0,0,640,448);
    c.strokeStyle='rgba(84,96,99,.42)';c.lineWidth=4;
    for(let row=0;row<8;row++){
      const y=row*58+6;c.beginPath();c.moveTo(0,y);c.lineTo(640,y);c.stroke();
      for(let x=row%2?64:0;x<700;x+=128){c.beginPath();c.moveTo(x,y);c.lineTo(x,y+58);c.stroke();}
    }
    c.fillStyle='#5b6a70';c.fillRect(392,250,190,14);c.fillRect(410,264,10,30);c.fillRect(554,264,10,30);
    for(const [x,w,h,k] of [[408,44,62,'#b9502f'],[462,38,84,'#33617a'],[510,52,48,'#d3a53a']]){c.fillStyle=k;c.fillRect(x,250-h,w,h);}
    outside.map.needsUpdate=true;
    const back=ink(0xffffff);back.map=outside.map;
    mesh(frame,new T.PlaneGeometry(1.80,1.22),back,0,0,.0135);
  }
  const glass=texture(64,448);
  const tint=glass.c.createLinearGradient(0,0,0,448);
  for(const [n,color] of [[0,'rgba(58,104,124,.60)'],[1,'rgba(24,52,68,.80)']])tint.addColorStop(n,color);
  glass.c.fillStyle=tint;glass.c.fillRect(0,0,64,448);
  const shader=ink(0xffffff);shader.map=glass.map;shader.transparent=true;shader.depthWrite=false;
  const sheet=mesh(pane,new T.PlaneGeometry(1.71,1.16),shader,0,0,.016);
  const upper=plate(pane,mint,0,.58,.024,1.713,.027,.012,.009,.003);
  plate(frame,nylon,0,-.635,.053,2.04,.112,.132,.045,.014);
  plate(frame,edge,0,-.59,.12,1.96,.014,.016,.006,.004);
  const marks=identifyPart(group(frame,0,0),false);
  for(const side of [-1,1])plate(marks,pale,side*.955,0,.094,.223,.021,.009,.008,.003);

  const legend=texture(1536,312),flat=ink(0xffffff);
  flat.map=legend.map;flat.transparent=true;flat.depthWrite=false;
  identifyPart(mesh(root,new T.PlaneGeometry(5.14,1.044),flat,0,-.967,.03),false);
  const lines=[
    ['Press all the way down','The window opens by itself'],
    ['Pull all the way up','It should close by itself'],
    ['Will not close by itself?','Open it more than halfway'],
    ['Hold the switch up','Keep hands clear of the glass'],
    ['Keep holding','More than 3 seconds after it shuts'],
    ['Let go','Then test one touch again']
  ];
  let prior=-1;
  function show(i){
    if(i===prior)return;
    prior=i;
    const {c,map,w,h}=legend;
    c.clearRect(0,0,w,h);c.textAlign='center';c.textBaseline='middle';
    c.shadowColor='#060b18';c.shadowBlur=13;c.shadowOffsetY=3;
    c.font='bold 105px Arial';c.fillStyle='#fff';c.fillText(lines[i][0],w/2,91,w-24);
    c.font='bold 88px Arial';c.fillStyle='#96ffe8';c.fillText(lines[i][1],w/2,216,w-24);
    map.needsUpdate=true;
  }
  function windowDemo(progress){
    // One touch down and up first. Then the reset: open past halfway, hold the
    // switch up until the glass shuts, and keep holding. Runs on the beat.
    const s=Math.max(0,Math.min(1,progress));
    const ease=(a,b)=>{const u=Math.min(1,Math.max(0,(s-a)/(b-a)));return u*u*(3-2*u)};
    const tapDown=ease(.03,.055)-ease(.085,.11),tapUp=ease(.17,.195)-ease(.225,.25);
    const down=ease(.33,.355)-ease(.43,.455);
    const up=ease(.475,.50)-ease(.86,.885);
    const open=.9*(ease(.055,.15)-ease(.195,.29))+.72*(ease(.355,.43)-ease(.50,.60));
    rocker.rotation.z=.208*(up-down)+.276*(tapUp-tapDown);
    const lift=up+tapUp,press=down+tapDown;
    cue.visible=lift+press>.15;
    cue.rotation.z=lift>.15?0:Math.PI;
    cue.position.y=.425+.43*(lift-press);
    marks.visible=s>=.32&&s<.50;
    sheet.scale.y=Math.max(.001,1-open);
    sheet.position.y=-.58*open;
    upper.position.y=.58-1.16*open;
    pane.visible=open<.998;
    show(s<.16?0:s<.31?1:s<.465?2:s<.60?3:s<.86?4:5);
  }
  windowDemo(0);
  return {root,windowDemo};
}

// job: the in-car lessons in models/cabin-jobs.js. They need an open pocket the
// radio can really slide out of, and drive the parts returned as `rig`.
export function makeDash(THREE,lesson='look',receiverMaker=null,job=false) {
  if(lesson==='window')return makeWindowDemo(THREE);
  const T = THREE, PI = Math.PI;
  function group(parent, name, x=0, y=0, z=0) {
    const g = new T.Group();
    g.name = name;
    if (parent) parent.add(g);
    g.position.set(x,y,z);
    return g;
  }
  const root = group(null,'Altima · centre stack');
  const model = group(root,'Reference proportions');
  model.scale.setScalar(.01);
  const factory = group(model,'Factory assembly');
  const body = group(factory,'Instrument panel');
  const stock = group(factory,'Original radio',0,40,18);
  // Metra 99-7637 step 1: the textured panel behind the screen. Its pivot is
  // the middle of the panel so it can lift straight up and turn over in place.
  const HOOD=[0,125,-80];
  const cap = group(factory,'Trim panel behind the radio',...HOOD);
  const paper = group(model,'Paper outline');
  const comparison = group(model,'Separate display and receiver');
  const sample = group(comparison,'Example replacement display');
  const shroud = group(body,'Illustrative housing behind the fitted display');
  identifyPart(body,'Center dashboard');
  identifyPart(stock,'Factory radio');
  identifyPart(cap,'Trim panel behind the radio');
  identifyPart(paper,'310 × 192 mm paper preview');
  identifyPart(sample,'13.3-inch replacement display');
  identifyPart(shroud,'Example display housing');
  function paint(color,roughness=.58,metalness=.08) {
    return new T.MeshStandardMaterial({color,roughness,metalness});
  }
  const rubber = paint(0x181b20,.83,0), charcoal = paint(0x28292d,.7,0);
  const graphite = paint(0x414246,.55,.14), satin = paint(0x94979a,.36,.61);
  const aluminum = paint(0xc7c8c8,.29,.78), chrome = paint(0xf0efed,.19,.86);
  const piano = paint(0x11141c,.195,.19), plastic = paint(0x28282e,.47,.04);
  const glass = paint(0x090d1a,.115,.29), dark = paint(0x07080e,.88,0);
  const cavity = new T.MeshBasicMaterial({color:0x07090d});
  const dial = paint(0x1c1c22,.42,.09), ribbon = paint(0x888788,.43,.51);
  const blue = paint(0x3275dc), red = paint(0xe34442);
  const face = paint(0xeee9db,.84,0);
  const light = (color) => new T.MeshBasicMaterial({color});
  const ivory = light(0xeaf0fa), amber = light(0xffbb47), ruby = light(0xee433b);
  const panelGlow = paint(0x393d42,.64);
  const cue = () => paint(0xbcc0c8,.31,.45);
  const knobs=cue(), tabs=cue(), climate=cue(), surround=cue();
  const rightKnob=knobs.clone(), rightTab=tabs.clone();
  const hazard=paint(0x38393b,.56,.06), airbag=paint(0x2b2c2d,.34,.08);
  const steel = paint(0x999ea6,.4,.59);
  // Trim panel behind the screen: the same black grained plastic as the dash
  // top around it (owner photo: shoulders and dash top read as one tone).
  const coverEdge=paint(0x28292d,.7,0);
  const link=paint(0x64727b,.49,.27);
  // Radio body, brackets and the dash frame they bolt to.
  const zinc=paint(0x9ca3a8,.42,.58), bracketSteel=paint(0x8b9197,.44,.56);
  const lowerBracket=bracketSteel.clone(), frameSteel=paint(0x5d6267,.5,.48);
  const boltZinc=paint(0xc3c7ca,.3,.74);
  const plugWhite=paint(0xe3dfd4,.62), plugGray=paint(0x7d8186,.6);
  // Hand tools and workshop items keep their own materials so they can fade.
  const toolChrome=paint(0xe6e6e3,.2,.88), toolGrip=paint(0x232529,.8);
  const toolNylon=paint(0xe3aa2c,.56);
  const cardboard=paint(0x303a45,.74), towel=paint(0x6c7f95,.95);

  let partLabel;
  function mesh(g, geo, mat, x=0,y=0,z=0) {
    const m = new T.Mesh(geo,mat);
    identifyPart(m,partLabel);
    m.position.set(x,y,z);
    m.castShadow = !mat.isMeshBasicMaterial;
    m.receiveShadow = !mat.isMeshBasicMaterial;
    g.add(m);
    return m;
  }
  // Closed circular fillets on the corners of an arbitrary cross section.
  function profile(path, radius=2) {
    const s = new T.Shape(), n=path.length;
    const mid = (a,b) => [(a[0]+b[0])/2,(a[1]+b[1])/2];
    s.moveTo(...mid(path[n-1],path[0]));
    path.forEach(([x,y,r=radius], i)=>{
      const near = ([a,b]) => {
        const f=Math.min(.5, r/(Math.hypot(a-x,b-y)||1));
        return [x+(a-x)*f,y+(b-y)*f];
      };
      s.lineTo(...near(path[(i+n-1)%n]));
      s.quadraticCurveTo(x,y,...near(path[(i+1)%n]));
    });
    s.closePath();
    return s;
  }
  function slab(g, path, mat, front, depth, radius=2, bevel=.6, x=0, y=0) {
    const s = Array.isArray(path) ? profile(path,radius) : path;
    const b = Math.min(bevel,depth*.4);
    const geo=new T.ExtrudeGeometry(s,{depth:depth-2*b,bevelEnabled:b>0,
      bevelSize:b,bevelThickness:b,steps:1,bevelSegments:g===stock?5:2,curveSegments:g===stock?14:5});
    return mesh(g,geo,mat,x,y,front-depth+b);
  }
  function block(g,x,y,z,w,h,d,m,r=1,b=.5) {
    if (!r) return mesh(g,new T.BoxGeometry(w,h,d),m,x,y,z-d/2);
    const a=w/2,c=h/2;
    return slab(g,[[-a,-c],[a,-c],[a,c],[-a,c]],m,z,d,r,b,x,y);
  }
  // A side profile given as [z,y,(radius)] points, extruded across x and
  // centred on `x`. Used for parts whose shape is clearest from the side.
  function fin(g,path,mat,width,x=0,radius=6,bevel=2) {
    const b=Math.min(bevel,width*.4);
    const geo=new T.ExtrudeGeometry(profile(path.map(([z,y,r])=>[-z,y,r]),radius),
      {depth:width-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,steps:1,bevelSegments:2,curveSegments:4});
    geo.translate(0,0,b-width/2);
    geo.rotateY(PI/2);
    geo.translate(x,0,0);
    return mesh(g,geo,mat);
  }
  function round(g,x,y,z,r,d,m,segments=40) {
    const o=mesh(g,new T.CylinderGeometry(r,r,d,segments),m,x,y,z-d/2);
    o.rotation.x=PI/2;
    return o;
  }
  function arc(g,x,y,z,r,thick,m,a=0,b=2*PI) {
    const o=mesh(g,new T.TorusGeometry(r,thick,6,Math.max(6,Math.round(42*b/(2*PI))),b),m,x,y,z);
    o.rotation.z=a;
    return o;
  }
  // Continuous turned sections give the bevels a highlight as the user orbits.
  function turned(g,x,y,z,profile,m,n=40,across=false,flat=false) {
    let geom=new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),n);
    if(flat) {
      geom=geom.toNonIndexed();
      geom.computeVertexNormals();
    }
    const obj=mesh(g,geom,m,x,y,z);
    if(across)obj.rotation.x=PI/2;
    return obj;
  }
  function lip(g,pts,r,m) {
    const span=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)));
    mesh(g,new T.TubeGeometry(span,pts.length*5,r,6),m);
  }
  // Keep small printed legends together, with gutters for their mip levels.
  // Screen and paper artwork has its own page so an unused display doesn't
  // consume most of the high-resolution atlas on a close-up of the controls.
  const doc = typeof document==='object' ? document : null;
  const canvas=doc?.createElement('canvas');
  if(canvas){canvas.width=1920;canvas.height=584;}
  const ctx=canvas?.getContext('2d');
  const printed=light(0xffffff);
  // The passenger air bag status light shares the atlas but has its own
  // material, so it can go dark when the car has no power.
  const indicator=light(0xffffff);
  const artwork=[],pages=[];
  function scalable(map,draw,threshold=1.12,limit=2){
    if(!map.image)return map;
    map.generateMipmaps=true;
    map.minFilter=T.LinearMipmapLinearFilter;
    map.magFilter=T.LinearFilter;
    pages.push({map,draw,threshold,limit,w:map.image.width,h:map.image.height,scale:1});
    return map;
  }
  function printMap(page){
    const map=new T.CanvasTexture(page);
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
    return map;
  }
  if(ctx){
    const map=scalable(printMap(canvas),pen=>{for(const paint of artwork)paint(pen)});
    for(const m of [printed,indicator]){m.map=map;m.transparent=true;m.depthWrite=false;}
  }
  detail.prepare=max=>{detail(2,max);detail.ready=pages.every(p=>!p.draw)};
  function detail(zoom,maxTexture,incremental=false,prepareTexture){
    if(!ctx||!Number.isFinite(maxTexture))return false;
    let changed=false;
    for(const p of pages){
      if(zoom<p.threshold||!p.draw)continue;
      const cap=Math.min(p.limit,Math.floor(maxTexture/Math.max(p.w,p.h)));
      const scale=Math.min(cap,zoom>=3?3:2);
      if(scale<=p.scale)continue;
      const page=doc.createElement('canvas');
      page.width=p.w*scale;page.height=p.h*scale;
      const pen=page.getContext('2d');if(!pen)continue;
      pen.scale(scale,scale);
      p.draw(pen,p.w,p.h,scale);
      // The kit's fading material copies also reference this texture. Release
      // the old GPU storage before resizing, retaining the shared map object.
      const old=p.map.image;
      p.map.dispose();p.map.image=page;p.map.needsUpdate=true;
      old.width=old.height=1;
      p.scale=scale;changed=true;
      if(scale===cap){
        p.draw=null;
        if(p.map===printed.map)artwork.length=0;
      }
      // Interactive callers upload in the idle job. The synchronous export
      // caller keeps its existing behavior and uploads when drawing the tile.
      prepareTexture?.(p.map);
      if(incremental)break;
    }
    return changed;
  }
  function decal(g,x,y,z,w,h,u,v,W,H,draw,material=printed) {
    if(!ctx) return;
    const render=ctx=>{
    ctx.save();
    ctx.translate(u,v);
    ctx.beginPath();ctx.rect(0,0,W,H);ctx.clip();
    ctx.textBaseline='middle';ctx.textAlign='center';
    draw(ctx,W,H);
    ctx.restore();
    };
    render(ctx);artwork.push(render);
    const geo = new T.PlaneGeometry(w,h);
    const uv = geo.getAttribute('uv');
    for (let i=0;i<4;i++)
      uv.setXY(i,(u+uv.getX(i)*W)/canvas.width,1-(v+(1-uv.getY(i))*H)/canvas.height);
    mesh(g,geo,material,x,y,z);
  }
  function display(g,x,y,z,w,h,W,H,lessons,draw){
    if(!ctx)return;
    const page=doc.createElement('canvas');page.width=W;page.height=H;
    const render=(c,width,height)=>{
      c.textBaseline='middle';c.textAlign='center';
      draw(c,width,height);
    };
    const c=page.getContext('2d');if(!c)return;
    render(c,W,H);
    const material=light(0xffffff);
    material.transparent=true;material.depthWrite=false;
    material.map=printMap(page);
    if(lessons.includes(lesson))scalable(material.map,render,1.12,3);
    mesh(g,new T.PlaneGeometry(w,h),material,x,y,z);
  }
  function type(c,x,y,text,size=20,ink='#f0f4fb',weight=600) {
    c.font=weight+' '+size+'px Arial, sans-serif';c.fillStyle=ink;c.fillText(text,x,y);
  }
  function stroke(c,pts,ink='#e1e9f4',width=3) {
    c.strokeStyle=ink;c.lineWidth=width;c.lineJoin='round';c.lineCap='round';
    c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();
  }
  function circ(c,x,y,r,start=0,end=PI*2,width=3,color='#eff4fd') {
    c.lineWidth=width;c.strokeStyle=color;c.lineCap='round';c.beginPath();
    c.arc(x,y,r,start,end);c.stroke();
  }
  function powerMark(c,x,y,r) {
    circ(c,x,y,r,-PI*.30,PI*1.30,r*.18);
    stroke(c,[[x,y-r*1.15],[x,y]],'#eff4fd',r*.18);
  }
  const powered=group(stock,'Factory FM display');
  identifyPart(powered,"Factory radio screen");
  display(powered,0,126,1.35,271,169,1084,676,['look','baseline','restore'],(c,w,h)=>{
    const grad=c.createRadialGradient(500,690,80,535,540,590);
    grad.addColorStop(0,'#5489e5');grad.addColorStop(.53,'#254fa8');grad.addColorStop(1,'#121838');
    c.fillStyle=grad;c.fillRect(0,0,w,h);
    type(c,w/2,43,'FM',40);type(c,w-73,43,'2:41',44);
    stroke(c,[[12,82],[w-12,82]],'#8fd9ff',5);
    type(c,w/2,128,'87.9  FM',38);
    // Source and FM Menu: dark pills with a pale blue rim, as on the car.
    for (let i=0;i<2;i++) {
      c.beginPath();c.roundRect(20,100+84*i,236,70,35);
      c.fillStyle='#172552';c.fill();
      c.strokeStyle='#a6dcff';c.lineWidth=6;c.stroke();
      type(c,138,136+84*i,['Source','FM Menu'][i],34);
    }
    // First page of presets as stored in this car: pale tiles, a numbered
    // badge (preset 1 lit yellow) and the frequency, then two page dots.
    const freq=['87.9','90.1','98.1','106.1','107.9','107.9'];
    for(let i=0;i<6;i++) {
      const x=61+161*i,tile=c.createLinearGradient(0,433,0,537);
      tile.addColorStop(0,i?'#7690c6':'#859fd2');tile.addColorStop(1,i?'#627db6':'#7290c6');
      c.fillStyle=tile;c.fillRect(x,433,158,104);
      c.fillStyle=i===0?'#f5be50':'#101b3a';c.beginPath();c.arc(x+28,462,21,0,PI*2);c.fill();
      type(c,x+28,463,i+1,26,i===0?'#3b2b06':'#f4f7fd',700);
      type(c,x+88,509,freq[i]+' FM',28);
    }
    type(c,26,483,'‹',75);type(c,w-26,483,'›',75);
    c.fillStyle='#f5be50';c.beginPath();c.arc(w/2-11,551,6,0,PI*2);c.fill();
    c.fillStyle='#e8eef9';c.beginPath();c.arc(w/2+11,551,5,0,PI*2);c.fill();
    c.fillStyle='rgba(9,24,76,.47)';c.fillRect(0,563,w,113);
    // Phone has a wider cell of its own and Settings is set apart on the
    // right. USB1 is greyed out because nothing is plugged in.
    const cell=(w-216)/6;
    for(const x of [216,216+5*cell])stroke(c,[[x,565],[x,676]],'#6588c1',2);
    ['Phone','AM','FM','SiriusXM','BT Audio','USB1','Settings'].forEach((txt,i)=>{
      const x=i?216+(i-.5)*cell:108;
      c.save();c.translate(x,598);
      const ink=i===2?'#ffcf69':i===5?'#8193bd':'#eff4fd';
      if(i===0) {
        stroke(c,[[-13,-16],[-17,-12],[-11,1],[0,12],[12,17],[16,13]],ink,7);
        stroke(c,[[-13,-16],[-8,-11]],ink,8);stroke(c,[[10,8],[16,13]],ink,8);
      } else if(i===1||i===2) {
        stroke(c,[[0,-3],[-6,15],[6,15],[0,-3]],ink,3);
        for(const r of [10,16]){
          circ(c,0,-3,r,-.8,.8,3,ink);circ(c,0,-3,r,PI-.8,PI+.8,3,ink);
        }
      } else if(i===3){
        // SiriusXM mark: lower-case sxm between two pairs of signal arcs.
        type(c,0,1,'sxm',19,ink,800);
        for(const r of [52,59]){
          circ(c,0,40,r,-PI*.62,-PI*.38,2.6,ink);circ(c,0,-40,r,PI*.38,PI*.62,2.6,ink);
        }
      } else if(i===4) {
        stroke(c,[[-11,10],[9,-8],[0,-17],[0,17],[9,8],[-11,-10]],ink,3);
      } else if(i===5) {
        stroke(c,[[0,-15],[0,14],[-9,4],[-9,-5]],ink,3);
        stroke(c,[[0,8],[10,-2],[10,-8]],ink,3);
        stroke(c,[[-4,-12],[0,-17],[4,-12]],ink,3);circ(c,0,14,3,0,PI*2,3,ink);
      } else {
        for(let k=0;k<8;k++){stroke(c,[[0,12],[0,16]],ink,5);c.rotate(PI/4);}
        circ(c,0,0,11,0,2*PI,4);circ(c,0,0,4,0,2*PI,3);
      }
      c.restore();
      type(c,x,650,txt,txt.length>7?24:26,ink);
    });
    const sheen=c.createLinearGradient(0,0,w,h);
    sheen.addColorStop(0,'#ffffff16');sheen.addColorStop(.58,'#ffffff00');sheen.addColorStop(1,'#ffffff11');
    c.fillStyle=sheen;c.fillRect(0,0,w,h);
    const glare=c.createLinearGradient(w*.82,h,w*.94,h*.24);
    glare.addColorStop(0,'#c8e6ff00');glare.addColorStop(1,'#c8e6ff18');
    c.beginPath();c.moveTo(w,.16*h);c.lineTo(.71*w,h);c.lineTo(w,h);c.closePath();
    c.fillStyle=glare;c.fill();
  });

  // The centre stack is a cutaway. The side wings taper into the silver strip.
  const mirror=(half)=>[...half,...half.slice().reverse().map(([x,y,r])=>[-x,y,r])];
  // The radio sits in a pocket in the top of the panel, under the trim panel.
  // Open a section beside each bracket only for the labeled tool cutaway.
  const pocket=job?250:lesson==='screws'?272:228;
  slab(body,mirror([[pocket,12,6],[pocket,91,3],[420,91,19],[420,-56,20],[251,-121,60],[232,-220,21],[204,-236,17]]),
    charcoal,-19,186,14,7);
  for(const s of [-1,1])
    slab(body,[[pocket,99,2],[415,99,12],[415,45,14],[286,28,13],[pocket,22,4]].map(([x,y,r])=>[s*x,y,r]),
      charcoal,-12,198,8,2);
  // The top surface returns to the front edge of the bezel. Maintain a
  // continuous dark shoulder, including under the two narrow panel ends.
  for(const s of [-1,1]){
    fin(body,[[-17,100.4,1.2],[-11.8,100.4,1.7],[-5,98.6,1.5],[2.4,92.5,1.4],
      [2.4,85,1.8],[-17,85,1.4]],charcoal,job?145:211,(job?338.5:305.5)*s,1.8,.55);
  }
  partLabel="Center dash trim";
  const sweep=mirror([...(job?[[228,34,6],[249,56,8],[258,65,3]]:[]),[414,65,10],[414,22,4],[341,13,20],[312,4,16],[225,-70,30],[185,-80,12]]);
  slab(body,sweep,dark,-3,30,6,3);
  const trim=mirror([...(job?[[228,35,6],[249,58,8],[262,80,3]]:[]),[412,80,8],[412,33,4],[328,18,21],[219,-63,29],[175,-70,12]]);
  slab(body,trim,aluminum,1,20,6,2);
  const bezel=profile(mirror([...(job?[[228,37,6],[249,60,8],[266,92,3]]:[]),[412,92,5],[412,40,4],[320,24,20],[215,-56,30],[176,-61,15]]),7);
  const opening=mirror([[223,28,7],[185,-17,12],[157,-30,14]]);
  bezel.holes.push(profile(opening,10));
  // Black centre bezel; the silver comes from the trim lines around it (photos).
  slab(body,bezel,paint(0x19191b,.29,.12),4,15,4,1.3);
  for(const side of [-1,1]){
    const trace=(points,z)=>points.map(([x,y])=>[side*x,y,z]);
    lip(body,trace([[410,92],[333,92],[269,92],[261,69],[247,48],[221,24],[180,-22],[156,-31],[0,-32]],4.15),.86,satin);
    lip(body,trace([[410,91],[334,91],[271,91],[263,67],[248,47],[223,23],[182,-23],[157,-32],[0,-33]],4.23),.51,chrome);
    lip(body,trace([[410,36],[363,31],[325,23],[307,15],[227,-46],[210,-57],[183,-64],[0,-66]],2.14),1.06,chrome);
  }
  partLabel=null;
  const vent=group(body,'Air outlets');
  identifyPart(vent,"Center air vents");
  slab(vent,opening,cavity,1.65,5,9,0);
  const sliders=[];
  // v66: Molded vent louvers with a soft edge reflection.
  // The adjustable tabs keep their separate satin faces and landmarks.
  const louver=paint(0x252527,.37,.06);
  for(const side of [-1,1]) {
    partLabel=side<0?'Left center air vent':'Right center air vent';
    for(let i=0;i<3;i++) {
      const end=[211,198,181][i], start=36-i*2;
      const y=19-i*16;
      const section=[[1.9,y+.8,.2],[3.62,y+1.1,.27],[4.82,y+.95,.27],
        [5.12,y+.27,.39],[4.96,y-.6,.29],[3.69,y-1.37,.22],[1.9,y-1.52,.19]];
      fin(vent,section,louver,end-start,side*(end+start)*.5,.24,.20);
    }
    for(let j=0;j<7;j++) {
      const x=side*(50+j*20);
      block(vent,x,-1,2.2,2.3,48,1.5,dark,0);
    }
    partLabel=null;
    const slider=group(vent,'Vent lever',side*119,0,0);
    identifyPart(slider,side<0?'Left center vent tab':'Right center vent tab');
    sliders.push(slider);
    block(slider,0,2.5,13,66,13,10,piano,7,1);
    block(slider,0,5.8,14.5,61,3.7,3.8,side>0?rightTab:tabs,2,.6);
    block(slider,0,6.7,14.83,57,.88,.85,chrome,.42,.17);
    block(slider,0,.54,14,54,3,.88,plastic,1.5,.21);
  }
  slab(vent,[[-37,27],[-29,-28],[29,-28],[37,27]],satin,7,8,2,.65);
  slab(vent,[[-25,26],[-20,-26],[20,-26],[25,26]],dark,8,5,3,.4);
  partLabel="Passenger air bag status indicator";
  slab(vent,[[-23,25],[-21,4],[21,4],[23,25]],airbag,9,5,2,.4);
  partLabel="Hazard warning switch";
  slab(vent,[[-20,1],[-18,-25],[18,-25],[20,1]],hazard,9.8,4,2,.6);
  partLabel="Passenger air bag status indicator";
  decal(vent,0,14.4,9.2,43,20,920,10,344,160,(c,w)=>{
    type(c,114,50,'OFF',55,'#ffbf43',700);
    c.fillStyle='#ffbf43';c.beginPath();c.arc(243,46,19,0,PI*2);c.fill();
    c.beginPath();c.arc(195,19,9,0,PI*2);c.fill();
    stroke(c,[[198,38],[210,62],[231,68],[244,82]],'#ffbf43',9);
    stroke(c,[[181,37],[196,77],[220,84]],'#ffbf43',8);
    type(c,w/2,124,'PASS AIR BAG',39);
  },indicator);
  partLabel="Hazard warning switch";
  // Hazard symbol: two nested red outline triangles, as printed on the
  // switch in the owner's dash photos (was a single outline).
  const hazardMark=k=>[[-7,-17],[7,-17],[0,-5]].map(([x,y])=>[x*k,-12.98+(y+12.98)*k]);
  for(const [k0,k1] of [[1,.74],[.56,.34]]){
    const triangle=profile(hazardMark(k0),1.1*k0);
    triangle.holes.push(profile(hazardMark(k1),.8*k1));
    slab(vent,triangle,ruby,10.2,.4,0,0);
  }
  partLabel=null;
  const panel=group(body,'Climate control pod',0,-154,0);
  identifyPart(panel,"Climate controls");
  panel.rotation.x=-.055;
  const climateShape=mirror([[179,43,21],[201,24,15],[201,-19,22],[180,-35,18],[136,-29,15],[105,-43,12]]);
  slab(panel,climateShape,rubber,0,39,13,3.5);
  slab(panel,climateShape,climate,3,8,8,1.2);
  slab(panel,mirror([[177,39,18],[198,19,15],[198,-19,20],[179,-32,14],[135,-25,8],[101,-39,11]]),
    piano,6,6,9,1.2);
  block(panel,0,-1,7,231,27,4,piano,5);
  // v27, climate photo: the two blank keys in the top row (left and right
  // ends) are wider and reach towards the knobs; every working key has a
  // lamp slit, lit amber for recirculation, A/C and the face vents.
  // The climate keys are satin molded plastic, set into gloss trim.
  const climateKey=paint(0x333235,.49,.035);
  const lampOff=paint(0x434347,.49,.08);
  const upperClimate=['Left blank switch cover','Windshield defroster','Rear window defroster','Air recirculation','Right blank switch cover'];
  const lowerClimate=['Air conditioning','Face vents','Face and foot vents','Foot vents','Foot vents and defroster'];
  for (let row of [-1,1]) {
    for(let col=-2;col<=2;col++){
      const blank=row===1&&Math.abs(col)===2;
      const x=col*44.5+(blank?col*2:0),y=row*22;
      partLabel=(row===1?upperClimate:lowerClimate)[col+2];
      block(panel,x,y,9.1,blank?50.7:42.7,21.7,5,climateKey,2,.48);
      if(blank)continue;
      const lit=(row===1 && col===1)||(row===-1 && col<=-1);
      block(panel,x,y+7.2,9.6,10.3,2.1,1,lit?amber:lampOff,1,.15);
    }
  }
  partLabel=false;
  decal(panel,0,0,9.9,223,70,10,10,892,280,(c)=>{
    const words=['','FRONT','REAR','',''];
    for (let i=0;i<5;i++) {
      const x=90+i*178;
      if(i===0)type(c,x,243,'A/C',27);
      else {
        c.save();c.translate(x,243);
        circ(c,13,-17,4,0,2*PI,3);
        stroke(c,[[11,-9],[5,6],[-13,8],[-20,20]],'#f8fbfe',4);
        stroke(c,[[18,-6],[13,12],[1,13]],'#eff4fd',2.3);
        if(i<3){
          stroke(c,[[-23,-9],[1,-9],[-5,-14]],'#eff4fd',3);
          stroke(c,[[1,-9],[-5,-4]],'#eff4fd',3);
        }
        if(i>1) {
          stroke(c,[[-21,-3],[-21,10],[-25,6]],'#eff4fd',3);
          stroke(c,[[-21,10],[-17,6]],'#eff4fd',3);
        }
        if(i===4)stroke(c,[[-22,-11],[-24,-19],[-5,-19],[-7,-11]],'#eff4fd',2);
        c.restore();
      }
      type(c,x,75,words[i],18);
      // v27, climate photo: FRONT is the curved windshield outline, REAR the
      // square rear window, each with three wavy heat arrows.
      if(i===1) {
        c.strokeStyle='#eff6ff';c.lineWidth=3;c.lineJoin='round';c.beginPath();
        c.moveTo(x-23,32);c.quadraticCurveTo(x,24,x+23,32);c.lineTo(x+16,56);
        c.quadraticCurveTo(x,52,x-16,56);c.closePath();c.stroke();
      }
      if(i===2) {
        c.strokeStyle='#eff6ff';c.lineWidth=3;c.lineJoin='round';c.beginPath();
        c.moveTo(x-17,29);c.lineTo(x+17,29);c.quadraticCurveTo(x+20,29,x+20,32);c.lineTo(x+20,53);
        c.quadraticCurveTo(x+20,56,x+17,56);c.lineTo(x-17,56);c.quadraticCurveTo(x-20,56,x-20,53);
        c.lineTo(x-20,32);c.quadraticCurveTo(x-20,29,x-17,29);c.stroke();
      }
      if(i===1||i===2) for(let a=-1;a<=1;a++) {
        const u=x+a*(i===1?9:10);
        stroke(c,[[u,51],[u-2.6,47],[u,43],[u-2,39.5]],'#eff6ff',2);
        stroke(c,[[u-5,41],[u-2,36],[u+1.5,40.5]],'#eff6ff',1.8);
      }
    }
    stroke(c,[[590,71],[607,43],[640,43],[658,57],[668,57],[668,71],[590,71]],'#fff',3);
    c.save();c.translate(624,60);c.scale(1,.47);
    circ(c,0,0,14,-.15,3.96,4);
    stroke(c,[[-17,-6],[-9,-13],[-6,-3]],'#eff4fd',4);
    c.restore();
  });

  partLabel=null;
  function knob(g,x,y,z,r,ring) {
    round(g,x,y,z,r+3,7,dark);
    turned(g,x,y,z,[[r+1.9,-1],[r+2,.5],[r+1.65,1.3],[r+.8,1.8],[r-.3,2]],ring,56,true);
    arc(g,x,y,z+1.76,r+1.2,.28,chrome);
    round(g,x,y,z+7,r,6,rubber);
    const climateKnob=r>25,ridges=climateKnob?94:66;
    const ridgeRadius=climateKnob?r-.05:r;
    for(let i=0;i<ridges;i++){
      const a=2*PI*i/ridges;
      const m=block(g,x+ridgeRadius*Math.sin(a),y+ridgeRadius*Math.cos(a),z+7,
        climateKnob?.6:.69,climateKnob?.77:1,5,satin,0);
      m.rotation.z=-a;
      m.rotateX(.09);
    }
    turned(g,x,y,z,[[r,6.7],[r+.18,7.4],[r-.25,8.3],[r-1.4,9.55],[r-3.1,10.5],[r-3.95,10.65]],ring,56,true);
    arc(g,x,y,z+9.5,r-1.4,.61,chrome);
    arc(g,x,y,z+10.31,r-3.07,.32,aluminum);
    round(g,x,y,z+11,r-3.2,3,plastic);
    round(g,x,y,z+12,r-5,2,dial);
    arc(g,x,y,z+11.65,r-4.5,.58,piano);
    arc(g,x,y,z+11.86,r-5,.29,graphite);
  }
  const fanSpeed='Fan speed and OFF knob',temperature='Temperature and MAX A/C knob';
  for(const s of [-1,1]){
    partLabel=s<0?fanSpeed:temperature;
    knob(panel,161*s,-1,10,32,climate);
  }
  // v27, climate photos: the scales run from about 8 o'clock over the top to
  // about 4 o'clock (blue on the left, red on the right of the temperature
  // knob; a white fan-speed scale with a break near 10 o'clock). Each
  // knurled ring carries a pale window with an orange pointer, shown where
  // the photos had them (fan about 11 o'clock, temperature about 9).
  partLabel=temperature;
  arc(panel,161,-1,22.4,26,1.35,blue,PI*.5,PI*.66);
  arc(panel,161,-1,22.4,26,1.35,red,-PI/6,PI*.66);
  partLabel=fanSpeed;
  arc(panel,-161,-1,22.4,26,.75,ivory,PI*.8,PI*.36);
  arc(panel,-161,-1,22.4,26,1.05,ivory,-PI/6,PI*.92);
  const pointerWindow=paint(0xe6e7e5,.62,0), pointer=light(0xff6a1e);
  for(const [s,a] of [[-1,PI*.61],[1,PI]]){
    partLabel=s<0?fanSpeed:temperature;
    const px=161*s+29.6*Math.cos(a),py=-1+29.6*Math.sin(a);
    const w=block(panel,px,py,21.3,8.2,6.2,1.5,pointerWindow,1.2,.2);w.rotation.z=a-PI/2;
    const p=block(panel,px,py,21.65,3,4.4,.6,pointer,.5,.1);p.rotation.z=a-PI/2;
  }
  partLabel=false;
  decal(panel,0,-1,22.5,370,31,10,360,1480,124,(c)=>{
    c.save();c.translate(97,47);circ(c,0,0,4,0,2*PI,3);
    for(let i=0;i<4;i++) {
      c.beginPath();c.moveTo(1,-6);c.bezierCurveTo(-5,-22,7,-26,13,-20);
      c.bezierCurveTo(18,-14,3,-16,3,-5);c.fillStyle='#eff5fc';c.fill();c.rotate(PI/2);
    }
    c.restore();
    type(c,97,97,'OFF',24);
    type(c,1384,54,'MAX',26);type(c,1384,92,'A/C',27);
  });

  partLabel=null;
  // Narrow ledge and housing behind the face, shown without fictitious mounts.
  if(!job){
  slab(body,mirror([[202,68,6],[164,35,7]]),dark,10,24,5,1);
  slab(body,mirror([[199,67,7],[162,37,8]]),aluminum,11,10,5,.6);
  }
  // Pocket under the trim panel: dark floor, a top plate towards the
  // windshield and the frame tabs the four radio bolts thread into.
  block(body,0,14,-14,2*pocket,4,118,dark,2,.5);
  block(body,0,99,-156,2*pocket,6,50,charcoal,2,.6);
  // Metra Figure A supplies a count, not clip coordinates or release points.
  // Do not add clip sockets or suggested pry sites to the instrument pad.
  const UP=new T.Vector3(0,1,0), FORE=new T.Vector3(0,0,1);
  const outward=s=>new T.Vector3(.68*s,.38,.68).normalize();
  // Upper bolts stand straight up through the outer ears. The lower brackets
  // are turned inward under the ears, so their bolts face the door side and
  // the seats and cannot be seen from above (Metra Figure B).
  // Removal order: both lower bolts first, then the uppers (lead's steps).
  // Order: start on the driver's side, as Metra Figure B is drawn (left lower,
  // right lower, right upper, left upper). Metra gives no order.
  const boltSeats=[[-1,'lower'],[1,'lower'],[1,'upper'],[-1,'upper']].map(([s,kind])=>kind==='upper'?
    {side:s,kind,at:new T.Vector3(206*s,117,-72),axis:UP.clone()}:
    job?{side:s,kind,at:new T.Vector3(226*s,71,-46),axis:new T.Vector3(.05*s,.09,1).normalize()}:
    {side:s,kind,at:new T.Vector3(185*s,80,-64),axis:outward(s)});
  // A flat plate whose front face sits at `at` (less `back`) facing `axis`.
  function plate(g,at,axis,w,h,t,mat,back=0){
    const m=block(g,0,0,0,w,h,t,mat,1,.35);
    m.geometry.translate(0,0,m.position.z);
    m.quaternion.setFromUnitVectors(FORE,axis);
    m.position.copy(at).addScaledVector(axis,-back);
    return m;
  }
  partLabel="Radio mounting frame · example";
  for(const s of job?[]:[-1,1]){
    block(body,s*211,109,-60,24,8,26,frameSteel,1,.4);
    block(body,s*221,103,-58,15,20,30,frameSteel,1,.4);
    const seat=boltSeats.find(b=>b.side===s&&b.kind==='lower');
    plate(body,seat.at,seat.axis,32,32,3,frameSteel,3.5);
    block(body,s*196,42,-74,10,58,12,frameSteel,1,.4);
  }

  partLabel=null;
  // Trim panel behind the screen (Metra 95-7637 step 1 and Figure A, the
  // owner's dash photo, a Metra product photo). From the seats it shows as a
  // raised shoulder each side of the screen: top edge level with the middle of
  // the glass, a seam on the silver strip below. The driver's shoulder runs
  // out level and ends in a short, steep rounded end; the passenger shoulder
  // slopes down from the screen to the strip (photo). Behind the screen it
  // wraps the back of the housing at the same height and runs back level
  // under the dash top. Its depth, back edge and clip positions are not in
  // any source: drawn plainly and labelled to confirm on the car.
  // Coordinates are the dash's own: +x passenger side, +z towards the seats.
  const capBody=group(cap,'Panel · as fitted',-HOOD[0],-HOOD[1],-HOOD[2]);
  const capArm=group(capBody,'Back of the screen');
  const capBase=group(capBody,'Shoulders beside the screen');
  const SEAM=101,CREST=170,NOTCH=197,SHOULDER=201,SKIN=3.2;
  // Side profiles [z,y,fillet] from the front edge, over the top, to the back edge.
  // job: the back edge ends flush at the lip of the dash top, so the panel can
  // really lift straight up without passing through the pad above it.
  const capBack=job?[[-104,168,30],[-131,167,3],[-134,SEAM]]:[[-118,167,40],[-151,161,9],[-157,SEAM]];
  const shoulderSide=[[-15,SEAM],[-29,164,5],[-37,CREST,8],...capBack];
  const screenSide=[[-38,SEAM],[-45.5,163,4],[-50,CREST,5],...capBack];
  function sidePath(points,n=40){
    const p=new T.Path();
    p.moveTo(...points[0]);
    for(let i=1;i<points.length-1;i++){
      const [z,y,r]=points[i];
      const near=([a,b])=>{const f=Math.min(.5,r/(Math.hypot(a-z,b-y)||1));return [z+(a-z)*f,y+(b-y)*f];};
      p.lineTo(...near(points[i-1]));
      p.quadraticCurveTo(z,y,...near(points[i+1]));
    }
    p.lineTo(...points.at(-1));
    return p.getSpacedPoints(n).map(v=>[v.x,v.y]);
  }
  const shoulderCut=sidePath(shoulderSide),screenCut=sidePath(screenSide);
  // Front view of each outer end [level to, reaches the strip at, corner share].
  const ends={'-1':[232,277,.55],'1':[SHOULDER,252,.25]};
  function endHeight(x){
    const [flat,foot,c]=ends[Math.sign(x)];
    const q=clamp01((Math.abs(x)-flat)/(foot-flat)),b=1/(1-c/2);
    return q<c?1-b*q*q/(2*c):Math.max(0,1-b*c/2-b*(q-c));
  }
  function clamp01(v){return Math.min(1,Math.max(0,v));}
  const squash=(cut,k)=>cut.map(([z,y])=>[z,SEAM+(y-SEAM)*k]);
  // The plastic is a thin shell; the inside is offset along each profile normal.
  function inside(cut){
    return cut.map(([z,y],i)=>{
      const [z0,y0]=cut[Math.max(0,i-1)],[z1,y1]=cut[Math.min(cut.length-1,i+1)];
      const l=Math.hypot(z1-z0,y1-y0)||1;
      return [z-SKIN*(y1-y0)/l,Math.max(SEAM,y+SKIN*(z1-z0)/l)];
    });
  }
  function skin(g,rows,mat,flip){
    const n=rows[0][1].length,pos=[],idx=[];
    for(const [x,cut] of rows)for(const [z,y] of cut)pos.push(x,y,z);
    for(let i=0;i<rows.length-1;i++)for(let j=0;j<n-1;j++){
      const a=i*n+j,b=a+1,c=a+n,d=c+1;
      if(flip)idx.push(a,b,c,b,d,c);else idx.push(a,c,b,b,c,d);
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    geo.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(pos.length/3*2),2));
    geo.setIndex(idx);geo.computeVertexNormals();
    return mesh(g,geo,mat);
  }
  const capField=paint(0x1d1e21,.74,0); // unpainted underside of the shell
  function panelShell(g,rows){
    const inner=rows.map(([x,cut])=>[x,inside(cut)]);
    skin(g,rows,coverEdge,false);
    skin(g,inner,capField,true);
    // Bottom edges that sit on the dash: front seam and back seam.
    for(const j of [0,rows[0][1].length-1])
      skin(g,rows.map(([x,cut],i)=>[x,[cut[j],inner[i][1][j]]]),coverEdge,j===0);
  }
  panelShell(capArm,[[-NOTCH,screenCut],[NOTCH,screenCut]]);
  for(const s of [-1,1]){
    const [flat,foot]=ends[s],along=[SHOULDER];
    for(let x=SHOULDER+4;x<flat;x+=9)along.push(x);
    for(let i=0;i<=14;i++)along.push(flat+(foot-flat)*(1-(1-i/14)**1.3));
    const rows=[...new Set(along.map(x=>Math.round(x*10)/10))].map(x=>[s*x,squash(shoulderCut,endHeight(s*x))]);
    // Short walls beside the screen where the shoulder meets the cut-out.
    const wall=[[s*NOTCH,screenCut],[s*SHOULDER,shoulderCut]];
    panelShell(capBase,s>0?rows:rows.reverse());
    panelShell(capBase,s>0?wall:wall.reverse());
    // job: the thin front edge beside the screen, down to the silver strip.
    if(job){
      const low=[[199.5,24],[212,28],[225,36.5],[237,46.5],[247,58],[256,72],[264,91]],xe=Math.min(264,foot),front=[];
      for(let i=0;i<=16;i++){
        const x=199.5+(xe-199.5)*i/16;let k=0;while(k<low.length-2&&x>low[k+1][0])k++;
        const [xa,ya]=low[k],[xb,yb]=low[k+1],y0=Math.min(91,ya+(yb-ya)*(x-xa)/(xb-xa));
        front.push([s*x,[[-15,SEAM+.4],[-9,SEAM],[-4,99],[-1.2,95.5],[-.2,Math.max(y0,91)-.01],[.6,(y0+91)/2],[1,y0]]]);
      }
      const back=front.map(([x,cut])=>[x,cut.map(([z,y])=>[z-2.6,y-(z<-3?2.6:0)])]);
      if(s<0){front.reverse();back.reverse();}
      skin(capBase,front,coverEdge,false);skin(capBase,back,capField,true);
      skin(capBase,front.map(([x,cut],i)=>[x,[cut.at(-1),back[i][1].at(-1)]]),coverEdge,false);
    }
  }
  // The panel highlight covers the entire shell. A bright line along the
  // join could be mistaken for a specified tool insertion point.
  stock.rotation.x=-.112;
  const shell=mirror([[176,229,21],[196,35,10],[170,3,9]]);
  slab(stock,shell,plastic,-6,33,12,5.5);
  slab(stock,mirror([[177,231,20],[197,31,9],[169,2,9]]),surround,-3,12,15,2);
  slab(stock,mirror([[175,229,18],[196,30,9],[168,3,6]]),piano,-1.5,10,7,1.5);
  slab(stock,mirror([[173,228,18],[195,27,11],[187,23,9]]),glass,.35,4,9,.9);
  partLabel="Factory radio screen";
  block(stock,0,126,.7,277,175,2,rubber,3,.6);
  block(stock,0,126,1.1,272,170,1,glass,1.5,.28);
  const volume='Power and volume knob',tuning='Tune, scroll and sound knob';
  for(const s of [-1,1]){
    partLabel=s<0?volume:tuning;
    knob(stock,s*166,60,2,19,s>0?rightKnob:knobs);
  }
  const radioKeys=['Display brightness','Seek and track','Audio button','Menu button','Phone button','Camera button','Back button'];
  const widths=[46,43,48,60,43,43,46];
  let left=-164.5;
  widths.forEach((w,i)=>{
    partLabel=radioKeys[i];
    const x=left+w/2;
    const poly=[[-w*.5+1+(i===0?11:0),-8],[w*.5-1-(i===6?11:0),-8],
      [w*.5-1,8],[-w*.5+1,8]];
    slab(stock,poly,plastic,1,6,1.7,.4,x,13);
    left+=w;
  });
  partLabel=false;
  decal(stock,0,13,1.3,330,18,10,500,1320,72,(c)=>{
    let at=0;
    ['','','AUDIO','MENU','','CAMERA',''].forEach((txt,i)=>{
      c.save();c.translate(at+2*widths[i]+(i===0?9:i===6?-9:0),36);
      if(i===0) {
        circ(c,-22,0,6);
        for(let j=0;j<8;j++){
          const a=j*PI/4;
          stroke(c,[[-22+10*Math.cos(a),10*Math.sin(a)],[-22+14*Math.cos(a),14*Math.sin(a)]]);
        }
        stroke(c,[[-4,13],[5,-13]]);
        circ(c,23,0,10,-1.1,2.92);circ(c,19,-5,9,-.42,2.40);
      } else if(i===1){
        for(const s of [-1,1]){
          c.save();c.scale(s,1);stroke(c,[[53,-10],[53,10]]);
          for(const j of [0,1]) {
            c.beginPath();c.moveTo(18+j*16,-10);c.lineTo(18+j*16,10);c.lineTo(33+j*16,0);c.closePath();
            c.fillStyle='#f1f4fc';c.fill();
          }
          c.restore();
        }
      } else if(i===3){
        stroke(c,[[-65,0],[-52,-11],[-39,0],[-42,0],[-42,10],[-62,10],[-62,0],[-65,0]]);
        type(c,17,1,txt,26);
      } else if(i===4) {
        stroke(c,[[-11,-12],[-14,-8],[-8,3],[2,11],[10,13],[14,9]],'#eff4fd',6);
        stroke(c,[[-11,-12],[-7,-7]],'#eff4fd',7);stroke(c,[[9,5],[14,9]],'#eff4fd',7);
      } else if(i===6){
        stroke(c,[[-4,-13],[-12,-5],[-4,2]]);stroke(c,[[-12,-5],[7,-5],[14,1],[14,7],[7,13],[-7,13]]);
      } else type(c,0,1,txt,i===5?23:25);
      c.restore();
      at+=4*widths[i];
    });
  });
  for(let i=0;i<2;i++) {
    partLabel=i?tuning:volume;
    const x=i?166:-166;
    decal(stock,x,89,1.3,51,11,1280+322*i,10,306,66,c=>{
      type(c,153,33,i?'TUNE·SCROLL':'VOL',i?34:38);
    });
    decal(stock,x,31,1.3,51,11,1280+322*i,92,306,66,c=>{
      type(c,i?153:125,32,i?'PUSH SOUND':'PUSH',34);
      if(!i)powerMark(c,199,31,16);
    });
  }
  partLabel=null;
  // Back of the screen, then the radio body that sits in the dash pocket.
  // The body group cancels the screen's lean, so its numbers are dash
  // coordinates while the radio is fitted. Plug shapes are illustrative.
  slab(stock,mirror([[165,219,16],[179,41,10],[160,25,8]]),rubber,-35,12,11,3);
  const mount=group(stock,'Radio body and side brackets');
  identifyPart(mount,"Factory radio chassis");
  mount.rotation.x=.112;
  mount.position.set(0,-40,-18).applyAxisAngle(new T.Vector3(1,0,0),.112);
  block(mount,0,58,-38,300,76,90,zinc,6,1.5);
  for(let i=0;i<6;i++)block(mount,-120+i*24,96.4,-50,11,.8,58,cavity,0);
  block(mount,78,96.3,-58,62,.8,46,face,0);
  for(let i=0;i<5;i++)block(mount,74,96.8,-66-6*i,44,.3,1.4,graphite,0);
  for(const s of [-1,1]){
    partLabel=s<0?'Left radio bracket':'Right radio bracket';
    block(mount,s*152,78,-58,4,76,42,bracketSteel,1,.4);
    block(mount,s*186,115,-58,68,4,28,bracketSteel,1.5,.5);
    // Lower bracket: one bent strap from the side plate out to the bolt,
    // turned inward so its bolt faces the door side, not the roof.
    const seat=boltSeats.find(b=>b.side===s&&b.kind==='lower');
    plate(mount,seat.at,seat.axis,28,28,3,lowerBracket);
    const inner=seat.at.clone().add(new T.Vector3(-.74*s,.24,.63).multiplyScalar(19));
    plate(mount,inner,seat.axis,24,20,3,lowerBracket);
    block(mount,s*158,92,-60,10,24,24,lowerBracket,1,.35);
  }
  // Rear plugs stay latched to the radio until the bench step.
  partLabel="Rear connector · example";
  const plugs=[[-58,58,62,28,plugWhite],[22,54,44,24,plugGray],[94,62,16,16,graphite]];
  // The in-car jobs draw the five real plugs themselves (models/cabin-parts.js).
  for(const [x,y,w,h,m] of job?[]:plugs){
    block(mount,x,y,-128,w+10,h+8,5,dark,2,.5);
    block(mount,x,y,-131,w,h,20,m,3,.8);
    block(mount,x,y+h/2+1.5,-134,Math.min(16,w*.4),3,10,m,1,.3);
  }
  partLabel=null;
  const plugExits=plugs.map(([x,y])=>new T.Vector3(x,y,-151));

  // This is a separate connector lesson illustration. The stock face preserves
  // front/rear orientation, but none of the illustrated sockets are OEM locators.
  const plugRear=lesson==='plugs'?group(model,'Rear connector example · confirm on your car'):null;
  if(plugRear){
    identifyPart(plugRear,"Rear connector example");
    const sheath=paint(0x24282b,.8);
    block(plugRear,0,95,-85,304,121,56,zinc,7,1.7);
    block(plugRear,0,95,-115,302,106,7,graphite,7,1);
    block(plugRear,0,147,-118,282,1.6,1.7,satin,1,.2);
    block(plugRear,0,43,-118,282,1.6,1.7,zinc,1,.2);
    for(let i=0;i<8;i++)block(plugRear,-109+i*31,149,-88,13,.8,21,cavity,1,.1);

    const mainExample=group(plugRear,'Latched rectangular plug example',-49,96,-119);
    identifyPart(mainExample,"Main harness plug · example");
    block(mainExample,0,0,-2,88,45,9,plastic,4,1);
    block(mainExample,0,0,-10,73,33,20,plugWhite,5,1);
    block(mainExample,0,6,-19,60,17,9,plugGray,2,.4);
    // Accent the exposed bridge of the latch, with no arrow or release motion.
    partLabel="Harness latch · example";
    block(mainExample,0,19,-12,25,6,16,satin,1.8,.6);
    block(mainExample,0,22,-14,18,2.4,8,plugWhite,1,.3);
    partLabel=null;
    block(mainExample,0,-4,-25,37,19,11,sheath,4,1);

    const antennaExample=group(plugRear,'Latched small antenna lead example',61,92,-119);
    identifyPart(antennaExample,"Antenna plug · example");
    block(antennaExample,0,0,-2,38,32,9,plastic,4,1);
    round(antennaExample,0,0,-5,12.6,11,zinc,22);
    block(antennaExample,0,0,-18,26,22,18,plugGray,4,.8);
    partLabel="Antenna latch · example";
    block(antennaExample,0,12,-14,10,5,10,satin,1,.3);
    partLabel=null;
    round(antennaExample,0,0,-24,5.3,12,sheath,20);

    function lead(points,radius){
      const curve=new T.CubicBezierCurve3(...points.map(point=>new T.Vector3(...point)));
      mesh(plugRear,new T.TubeGeometry(curve,19,radius,7,false),sheath);
      mesh(plugRear,new T.SphereGeometry(radius,10,6),sheath,...points[3]);
    }
    partLabel="Harness lead · example";
    lead([[-49,92,-145],[-55,90,-172],[-75,54,-180],[-101,53,-180]],7);
    partLabel="Antenna lead · example";
    lead([[61,92,-150],[61,89,-174],[77,63,-185],[97,62,-185]],3.5);

    partLabel=null;
    const card=group(plugRear,'Illustrative rear view label',0,174,-127);
    identifyPart(card,false);
    card.rotation.y=PI;
    display(card,0,0,0,286,29,744,76,['plugs'],(c,w,h)=>{
      c.fillStyle='#131e25';c.fillRect(0,0,w,h);
      type(c,w/2,h*.50,'REAR CONNECTOR EXAMPLE',38,'#d8ebeb',700);
    });
    plugRear.visible=false;
  }

  // A 310 x 192 paper preview, related to the visible 8-inch diagonal only.
  const paperW=490, paperH=paperW*192/310;
  block(paper,0,0,0,paperW,paperH,1.35,face,.75,.25);
  display(paper,0,0,.25,484,paperH-6,969,591,['size'],(c,w,h)=>{
    c.strokeStyle='#1d6c65';c.lineWidth=4;c.setLineDash([18,11]);c.strokeRect(9,9,w-18,h-18);
    c.setLineDash([]);
    type(c,w/2,205,'PAPER PREVIEW',36,'#236359',700);
    type(c,w/2,295,'310 × 192 mm',82,'#173747',700);
    type(c,w/2,390,'Check reach and sight lines',34,'#314c5b',500);
    const bar=w*100/310;
    for(const x of [w/4,3*w/4]){
      type(c,x,63,'100 mm',32,'#184544',700);
      stroke(c,[[x-bar/2,95],[x+bar/2,95]],'#173f48',5);
      for(let k=0;k<=10;k++){
        const edge=x+bar*(k/10-.5);
        stroke(c,[[edge,95],[edge,95+(k%5===0?27:14)]],'#173f48',4);
      }
    }
    c.setLineDash([13,9]);
    stroke(c,[[w/2,14],[w/2,148]],'#236359',3);
    stroke(c,[[w/2,409],[w/2,h-14]],'#236359',3);c.setLineDash([]);
    stroke(c,[[w/2,446],[w/2,542]],'#1d6c65',5);
    stroke(c,[[w/2-15,523],[w/2,542],[w/2+15,523]],'#1d6c65',5);
  });
  // Neutral concept display. No claimed working camera image or kit UI.
  block(sample,0,0,-3,489,302,16,rubber,11,3);
  block(sample,0,0,-1,489,302,9,aluminum,10,1.3);
  block(sample,0,0,1,487,300,5,piano,9,1.1);
  block(sample,0,0,1.55,462,274,1.5,glass,5,.5);
  const exampleDisplayBacking=group(sample,'Illustrative rear fittings');
  identifyPart(exampleDisplayBacking,"Display backing · example");
  block(exampleDisplayBacking,0,0,-17,314,163,12,plastic,11,2);
  for (const sign of [-1,1]){
    for(let i=0;i<14;i++)
      block(exampleDisplayBacking,sign*124,58-i*9,-28,45,4.3,3,graphite,2,.65);
  }
  block(exampleDisplayBacking,0,0,-28,182,88,10,link,9,1.7);
  // A neutral shroud closes the visual gap behind the panel. It has neither
  // release points nor fittings specific to any supplied kit.
  block(shroud,0,95,44,315,93,69,plastic,19,2.5);
  block(shroud,0,102,46,291,69,4,graphite,16,1.1);
  const concept=group(sample,'Illustrative outline · not kit software');
  display(concept,0,0,1.8,460,272,1054,618,['kit','checkdrive','function','restore'],(c,w,h)=>{
    const grad=c.createLinearGradient(0,0,w,h);
    grad.addColorStop(0,'#0d1628');grad.addColorStop(.48,'#18233a');grad.addColorStop(1,'#0b1724');
    c.fillStyle=grad;c.fillRect(0,0,w,h);
    for(let i=0;i<15;i++){
      c.beginPath();c.moveTo(0,h*.59+i*17);
      c.bezierCurveTo(w*.38,h*1.21-i*5,w*.57,h*.34+i*7,w,h*.16+i*10);
      c.lineWidth=3;
      c.strokeStyle='rgba(63,160,174,'+(.24-.011*i)+')';
      c.stroke();
    }
    // A tinted glass reflection, with no assumed software or camera image.
    const bounce=c.createLinearGradient(0,0,w*.54,h*.31);
    bounce.addColorStop(0,'rgba(235,245,255,.20)');
    bounce.addColorStop(.57,'rgba(177,204,227,.04)');
    bounce.addColorStop(.58,'rgba(110,138,160,0)');
    bounce.addColorStop(1,'rgba(145,168,196,0)');
    c.fillStyle=bounce;c.fillRect(0,0,w,h);
  });
  // The mount inspection alone uses the bare unit dimensions. The spacing
  // of the parts and the lead envelope are schematic, not fit allowances.
  const scaleMM=1.58, width=166*scaleMM, height=50*scaleMM, depth=94*scaleMM;
  const receiver=group(comparison,'Bare receiver with separate support');
  const chassis=group(receiver,'Receiver body · before leads');
  // Bench photo, viewed from the display-ribbon edge. The grille is left of
  // center and flush with the metal cover. Its proportions are illustrative.
  const fan=group(receiver,'Flush top fan grille · keep clear',-width*.13,height/2-1.42,-depth*.41);
  const faceplate=group(receiver,'Rear landmarks · other sockets omitted',0,0,-depth-.25);
  const spacing=group(receiver,'Illustrative space for leads',0,0,-depth);
  const collar=group(receiver,'Illustrative display support');
  identifyPart(chassis,"Receiver chassis");
  identifyPart(fan,"Receiver cooling grille");
  identifyPart(faceplate,"Receiver rear panel");
  identifyPart(spacing,"Illustrative lead clearance");
  identifyPart(collar,"Display support · example");
  const brushed=paint(0x737d84,.43,.55), edge=paint(0x9aa4a9,.34,.53);
  const fanRim=paint(0x82909a,.38,.5), port=paint(0xd4dedf,.42,.18);
  const leadInk=light(0x39d4ba);
  // The display-to-chassis coupling is intentionally free of fixing details.
  block(collar,0,0,8,206,70,11,graphite,7,1.6);
  block(collar,0,0,21,158,61,16,link,6,1.2);
  block(collar,0,0,25,131,56,6,aluminum,4,1);
  // Use one receiver for the bench, clearance study and trial assembly.
  // AVM measures 5.82 in its own scene coordinates, AHU measures width here.
  // The sockets face away from the screen, i.e. local -Z in this assembly.
  if(receiverMaker){
    const body=receiverMaker(T,'avm');
    body.update('avm',0);
    const detail=body.root.getObjectByName('JY-UTS23N12 • receiver rear • socket identification');
    const scale=width/5.82;
    detail.scale.setScalar(scale);
    detail.rotation.y=PI;
    detail.position.set(0,0,-depth+1.25*scale);
    chassis.add(detail);
    fan.position.set(-1.06*scale,height/2,-depth*.41);
    faceplate.visible=false;
  }else{
    // Standalone geometry checks use the original envelope without the bench library.
  block(chassis,0,0,0,width-4.14,height-4.14,depth,brushed,4,2);
  block(chassis,0,0,-3,width-2,height-1.8,5,edge,4,.8);
  block(chassis,0,0,-depth+7,width-2,height-1.8,4,graphite,4,.8);
  // Folded edges sit within the bare housing dimensions.
  for(const side of [-1,1]){
    block(chassis,side*(width/2-.49),height/2-7,-8,.98,1.4,depth-15,graphite,0);
    block(chassis,side*(width/2-.49),height/2-5.9,-8,.98,.72,depth-15,edge,0);
    block(chassis,side*(width/2-.49),-height/2+6,-8,.98,.85,depth-15,graphite,0);
    block(chassis,side*(width/2-8),height/2-.39,-8,.85,.78,depth-15,edge,0);
    block(chassis,side*(width/2-8),-height/2+.39,-8,.85,.78,depth-15,graphite,0);
  }
  // The cover has curved vent openings. The blades sit under the cover.
  fan.rotation.x=-PI/2;
  const grille=width*.25;
  block(fan,0,0,.18,grille*1.18,grille*1.18,.32,fanRim,6,.09);
  const fanSlot=new T.Shape();
  fanSlot.moveTo(-.015*grille,.207*grille);
  fanSlot.quadraticCurveTo(-.14*grille,.302*grille,-.112*grille,.484*grille);
  fanSlot.quadraticCurveTo(-.014*grille,.459*grille,.039*grille,.421*grille);
  fanSlot.quadraticCurveTo(-.022*grille,.33*grille,-.015*grille,.207*grille);
  const fanSlotGeometry=new T.ShapeGeometry(fanSlot,10);
  for(let i=0;i<8;i++)mesh(fan,fanSlotGeometry,cavity,0,0,.24).rotation.z=i*PI/4;
  // Look directly at the back to read the three verified landmarks. These
  // are not hole templates. No wire colour, electrical function or key inferred.
  faceplate.rotation.y=PI;
  block(faceplate,0,0,.75,width-9,height-7,1,plastic,3,.25);
  partLabel="AVM360 socket";
  block(faceplate,-90,11,3.75,65,30.1,3.5,graphite,2.9,.42);
  block(faceplate,-90,11,5.45,63,29,4.7,port,1.75,.56);
  block(faceplate,-90,11,5.75,57,23,1,rubber,1.7,.3);
  for(const s of [-1,1]){
    block(faceplate,-90+s*29.8,11,6.73,2.7,26.4,2.07,port,.75,.33);
    block(faceplate,-90,11+s*12.9,6.73,60.5,2.75,2.07,port,.75,.33);
  }
  for(const y of [6.1,15.9]){
    for(let i=0;i<6;i++){
      const x=-112.5+i*9;
      block(faceplate,x,y,6.11,7.7,7.6,1.3,satin,.6,.17);
      block(faceplate,x,y,6.25,5.85,5.8,.7,cavity,.4,.1);
    }
  }
  // AR is indicated by its legend only, without claiming its connector type.
  decal(faceplate,-90,31.2,2,65,10.2,1550,186,230,38,c=>type(c,115,20,'AVM360',36,'#c6fff3',700));
  partLabel="AR marking";
  decal(faceplate,-35,12,2,29,13,1550,246,124,51,c=>type(c,62,26,'AR',46,'#f6f8fa',700));
  partLabel="Radio-ANT socket";
  round(faceplate,-108,-19,4,12.5,4,satin,28);
  round(faceplate,-108,-19,5,9.7,2,cavity,28);
  arc(faceplate,-108,-19,5.4,10.2,.8,chrome);
  arc(faceplate,-108,-19,5.4,8.5,.46,graphite);
  decal(faceplate,-59,-19,2,68,11.5,1550,318,230,44,c=>type(c,115,23,'Radio-ANT',38,'#f6f8fa',700));
  partLabel=null;
  }
  // A dashed boundary illustrates that leads need additional room behind
  // the bare box. No connector or specific bend radius is assumed.
  for(const x of [-width/2,width/2])for(const y of [-height/2,height/2]){
    for(let i=0;i<5;i++)block(spacing,x,y,-8-i*16,1.65,1.65,8,leadInk,0);
    block(spacing,x,y,-80,1.7,12,1.7,leadInk,0);
    block(spacing,x-Math.sign(x)*7,y,-80,15,1.7,1.7,leadInk,0);
  }
  const label=group(spacing,'Lead space label',0,95,-53);
  label.rotation.set(-.2,2.28,0,'YXZ');
  block(label,0,0,0,119,25,2,plastic,3,.5);
  decal(label,0,0,.6,114,21,1550,380,230,46,c=>type(c,115,24,'LEAD SPACE',33,'#89ffe3'));
  // Keep all four examples on the same, clearly separate parts tray. One
  // example moves in a freestanding socket fixture rather than on the dash.
  const steelBlue=paint(0x254358,.38,.35);
  const accentBand=paint(0x25aa96,.34,.27);
  const trayMat=paint(0x142533,.7);
  // Freestanding comparison furniture, not part of the car or the radio kit.
  // Both specimens share a single scale. No trial-fit pose is used here.
  const stockDeck=group(factory,'Factory reference plinth');
  const kitDeck=group(comparison,'Display comparison plinth');
  const stackedFrame=group(model,'Comparison shelf uprights');
  for(const stand of [stockDeck,kitDeck,stackedFrame]) identifyPart(stand,false);
  function deck(g,w,label,atlasY,tone) {
    block(g,0,-280,82,w,52,323,steelBlue,12,2);
    block(g,0,-253,80,w-4,11,319,slatePad,5,1);
    block(g,0,-245,77,w-10,7,313,rubber,3,.8);
    block(g,0,-301,81,w-12,6,318,trayMat,2,.6);
    block(g,0,-278,84,393,50,6,trayMat,8,1.4);
    decal(g,0,-278,84.4,369,44,920,atlasY,566,71,(c,w,h)=>{
      type(c,w/2,h/2+2,label,57,tone,700);
    });
  }
  const slatePad=paint(0x49616b,.16,.77);
  deck(stockDeck,867,'Factory 8″',186,'#f6fafc');
  deck(kitDeck,540,'Joying 13.3″',273,'#8ff2da');
  // A felt-lined shelf carries the bare panel. Its separate case rests on
  // the bench underneath, with the connector markings facing the viewer.
  block(kitDeck,0,-72,63,527,22,236,steelBlue,7,1.4);
  block(kitDeck,0,-59,60,520,7,228,rubber,3,.65);
  block(kitDeck,0,-71,64,502,3,2,slatePad,1,.36);
  for(const side of [-1,1]){
    const x=216*side;
    block(kitDeck,x,-161,42,28,162,198,slatePad,5,1.2);
    block(kitDeck,x,-161,44,22,153,4,steelBlue,5,.6);
    block(kitDeck,x,-236,53,52,12,220,rubber,4,.75);
    block(kitDeck,x,31,-26,29,175,15,steelBlue,5,1).rotation.x=-.107;
    block(kitDeck,x,-51,34,49,15,16,rubber,3,1);
    block(kitDeck,x,-51,35,43,3,3,accentBand,1,.4);
    const leg=side*365;
    block(stackedFrame,leg,-297,-48,32,581,157,steelBlue,8,1.4);
    block(stackedFrame,leg,-297,-46,22,565,8,slatePad,4,.6);
    block(stackedFrame,leg,-586,39,101,42,250,steelBlue,9,1.3);
  }
  block(stackedFrame,0,-589,-26,795,34,186,steelBlue,7,1.4);
  // Four illustrative fasteners with 10 mm heads. Each has its own finish so the
  // count can light them one at a time. Local +y is the bolt axis.
  const bolts=[],boltMats=[];
  boltSeats.forEach((seat,i)=>{
    const bolt=group(factory,'10 mm bolt · '+seat.kind+(seat.side>0?' right':' left'));
    identifyPart(bolt,(seat.side<0?'Left ':'Right ')+seat.kind+' radio bolt · 10 mm head');
    const m=boltZinc.clone();
    bolts.push(bolt);boltMats.push(m);
    turned(bolt,0,0,0,[[0,-24],[3.9,-24],[4.75,-23],[4.75,0]],m,12);
    turned(bolt,0,0,0,[[4.75,0],[11.4,0],[11.8,.37],[11.8,1.87],[11.45,2.32],[10.4,2.7],[7.5,2.7]],m,48);
    // A single six-flat profile seats inside the socket, through the crown.
    turned(bolt,0,0,0,[[8.91,2.69],[9.12,3.16],[9.12,10.85],[8.35,11.54],[7.89,11.6],[0,11.6]],m,6,false,true);
  });
  // Fastener storage is shown separately in the player's count inset.
  // 10 mm six-point socket on a short 3/8 in extension and a ratchet.
  // Local zero is the open end of the socket; +y runs up the extension.
  const wrench=group(model,'10 mm socket, extension and ratchet');
  const drive=group(wrench,'Socket and extension');
  const ratchet=group(wrench,'Ratchet handle');
  identifyPart(drive,"10 mm socket");
  identifyPart(ratchet,"Ratchet");
  const rim=new T.Shape();
  rim.absarc(0,0,13.4,0,2*PI,false);
  const hex=new T.Path();
  for(let i=0;i<=6;i++){
    const a=PI*i/3+PI/6;
    if(i)hex.lineTo(9.6*Math.cos(a),9.6*Math.sin(a));else hex.moveTo(9.6*Math.cos(a),9.6*Math.sin(a));
  }
  rim.holes.push(hex);
  const mouth=slab(drive,rim,toolChrome,14,14,0,.15);
  mouth.rotation.x=-PI/2;mouth.position.set(0,.5,0);
  turned(drive,0,0,0,[[13.4,13.5],[13.4,30],[12.2,33],[9.8,35],[9.8,40],[0,40]],toolChrome,32);
  arc(drive,0,21,0,13.5,.55,toolGrip).rotation.x=PI/2;
  partLabel="Socket extension";
  turned(drive,0,0,0,[[9,39],[9,47],[7.5,51],[7.5,148],[10.5,153],[10.5,166],[0,166]],toolChrome,24);
  partLabel=null;
  turned(ratchet,0,0,0,[[0,163],[24,163],[26,166],[26,183],[23.5,186],[0,186]],toolChrome,36);
  block(ratchet,0,188.5,8,10,5,16,toolGrip,1.5,.5);
  block(ratchet,70,174.5,9,104,14,18,toolChrome,5,1.5);
  block(ratchet,200,174.5,13,160,22,26,toolGrip,9,2.5);
  // Nylon panel tool. Local zero is the forked tip; the blade runs along +x.
  const panelTool=group(model,'Plastic panel tool');
  identifyPart(panelTool,"Plastic panel tool");
  const blade=group(panelTool,'Blade');
  blade.rotation.x=PI/2;
  const bladeShape=profile([[0,-10,1],[16,-2,1],[16,2,1],[0,10,1],[34,15,6],[240,15,6],[252,8,4],[252,-8,4],[240,-15,6],[34,-15,6]],2);
  const hang=new T.Path();hang.absarc(232,0,5,0,2*PI,true);bladeShape.holes.push(hang);
  slab(blade,bladeShape,toolNylon,3,6,2,1);
  for(let i=0;i<4;i++)block(blade,150+14*i,0,4.4,4,26,2,toolNylon,1,.4);
  // Section view of a padded resting surface. The real base depends on
  // the support selected. Never depict a stand over the shifter or brake.
  const rest=group(model,'Separate padded support · surface only');
  identifyPart(rest,"Padded radio support · example");
  block(rest,0,-28,99,214,12,198,cardboard,5,1);
  block(rest,0,-11,99,214,22,198,towel,9,3);
  block(rest,0,-15,101,216,9,5,towel,3,1.5);

  const plugPrep=lesson==='plugs'?group(model,'Separate padded support example',402,-118,296):null;
  const supportPad=plugPrep?group(plugPrep,'Protective pad'):null;
  if(plugPrep){
    identifyPart(plugPrep,"Separate padded support · example");
    // A standalone work surface beside the radio reference, never balanced
    // on the shifter or placed against the vehicle's controls.
    block(plugPrep,0,-17,0,205,10,158,cardboard,5,1);
    // Local y=0 is the underside of the padding. Both hems travel with it.
    // The support top is at -11 including the one-unit rolled edge.
    block(supportPad,0,8,68,174,12,136,towel,7,2);
    block(supportPad,0,5,70,170,4,5,towel,2,1);
    for(const side of [-1,1])block(supportPad,side*87,6,60,3,4,120,towel,1.5,.6);
    for(const side of [-1,1])block(plugPrep,side*73,-82,0,14,121,143,plastic,4,1);
    plugPrep.visible=false;
  }
  // Wiring from the rear plugs into the dash. Rebuilt in place as the radio
  // moves; one material keeps it out of the per-material batching below.
  const harness=group(factory,'Rear plugs and dash wiring');
  identifyPart(harness,"Factory wiring · example");
  const wireMat=paint(0x1b1c20,.72);
  const wireRadius=[6.2,4.6,2.6],wireRings=15,wireSides=8;
  const wirePositions=new Float32Array(3*wireRings*wireSides*3),wireNormals=new Float32Array(wirePositions.length);
  const wireIndex=[];
  for(let w=0;w<3;w++)for(let k=0;k<wireRings-1;k++)for(let j=0;j<wireSides;j++){
    const a=(w*wireRings+k)*wireSides,b=a+wireSides,j1=(j+1)%wireSides;
    wireIndex.push(a+j,b+j,a+j1,a+j1,b+j,b+j1);
  }
  const wireGeo=new T.BufferGeometry();
  wireGeo.setAttribute('position',new T.BufferAttribute(wirePositions,3));
  wireGeo.setAttribute('normal',new T.BufferAttribute(wireNormals,3));
  wireGeo.setAttribute('uv',new T.BufferAttribute(new Float32Array(wirePositions.length/3*2),2));
  wireGeo.setIndex(wireIndex);
  const wires=mesh(harness,wireGeo,wireMat);
  wires.frustumCulled=false;
  const wireAnchors=plugs.map(([x])=>new T.Vector3(x*.6,24,-185));
  const displayRest=group(model,'Freestanding padded display support');
  identifyPart(displayRest,"Padded display support · example");
  const displayPad=slatePad.clone(),displayCushion=rubber.clone();
  block(displayRest,0,-8,-12,386,13,93,displayPad,8,1.3);
  block(displayRest,0,1,-12,381,7,90,displayCushion,5,.8);
  const bay=group(body,'Shadow behind the original radio');
  identifyPart(bay,"Radio opening");
  block(bay,0,77,-17,344,57,12,dark,8,.7);
  block(bay,0,76,-14,301,45,6,cavity,7,.8);
  const recess=group(body,'Control outlines for the exploded view');
  identifyPart(recess,false);
  slab(recess,opening,dark,1.5,5,9,0);
  slab(recess,climateShape,dark,-13,10,13,1,0,-154);
  block(recess,0,-154,-12,327,57,8,plastic,15,.6);

  // Fold each rigid part by material. The moving pieces retain independent
  // transforms while knurling, lettering and blades cost very few draw calls.
  function batch(g) {
    const groups=new Map();
    for (const o of g.children.slice()) {
      if(o.isGroup) {batch(o);continue;}
      if(!o.isMesh) continue;
      let list=groups.get(o.material);
      if(!list) groups.set(o.material,list=[]);
      list.push(o);
    }
    for(const [mat,items] of groups) {
      if(items.length<2) continue;
      const count=items.reduce((n,m)=>n+m.geometry.attributes.position.count,0);
      const geom=new T.BufferGeometry();
      const attrs=['position','normal','uv'];
      for(const attr of attrs) {
        const size=attr==='uv'?2:3;
        geom.setAttribute(attr,new T.BufferAttribute(new Float32Array(count*size),size));
      }
      const picks=[];
      let offset=0;
      const indices=[];
      for(const m of items){
        recordPart(picks,m,indices.length/3);
        m.updateMatrix();
        const src=m.geometry;
        src.applyMatrix4(m.matrix);
        for(const attr of attrs){
          const dest=geom.attributes[attr];
          dest.array.set(src.attributes[attr].array,offset*dest.itemSize);
        }
        const n=src.attributes.position.count;
        if(src.index) {
          const ix=src.index.array;
          for(let k=0;k<ix.length;k++) indices.push(ix[k]+offset);
        } else for(let i=0;i<n;i++) indices.push(i+offset);
        offset+=n;
        src.dispose();
        g.remove(m);
      }
      geom.setIndex(indices);
      indexParts(mesh(g,geom,mat),picks);
    }
  }
  batch(model);
  // The factory unit is the common datum in the cabin and the exploded view.
  // Design coordinates describe the projected outlines in the reference only.
  let cabin,instruments=null;
  function installCabin(){
    cabin=group(model,'Altima SR · driver view',-1854/1.543,648/1.543,8/1.543);
    cabin.scale.setScalar(1/1.543);
    addShell(T,cabin);
    instruments=addWheel(T,cabin,scalable).userData.power;
    addConsole(T,cabin);
    // Combine repeated metalwork and seams per rigid body. Keep any special
    // vertex attributes (including the shell's vertex colour) intact.
    const bake=g=>{
      const batches=new Map();
      for(const o of g.children.slice()){
        if(o.isGroup){bake(o);continue}
        if(!o.isMesh||o.isInstancedMesh||Array.isArray(o.material)||o.material.transparent)continue;
        const a=o.geometry.attributes;
        if(!a.position||!a.normal||!a.uv||Object.keys(a).length!==3)continue;
        if(!batches.has(o.material))batches.set(o.material,[]);
        batches.get(o.material).push(o);
      }
      for(const [mat,list] of batches){
        if(list.length<2)continue;
        let n=0,k=0;
        for(const m of list){let g=m.geometry;n+=g.attributes.position.count;k+=g.index?.count||g.attributes.position.count}
        const buf=new T.BufferGeometry(),ind=n>65535?new Uint32Array(k):new Uint16Array(k);
        for(const a of ['position','normal','uv']){
          const width=a==='uv'?2:3;
          buf.setAttribute(a,new T.BufferAttribute(new Float32Array(n*width),width))
        }
        const picks=[];
        let v=0,i=0;
        for(const m of list){
          recordPart(picks,m,i/3);
          m.updateMatrix();
          const geo=m.geometry.clone().applyMatrix4(m.matrix);
          const size=geo.attributes.position.count;
          for(const a of ['position','normal','uv']){
            const attr=buf.attributes[a];attr.array.set(geo.attributes[a].array,v*attr.itemSize)
          }
          const src=geo.index?.array;
          for(let j=0;j<(src?src.length:size);j++)ind[i++]=v+(src?src[j]:j);
          v+=size;g.remove(m);geo.dispose();
        }
        buf.setIndex(new T.BufferAttribute(ind,1));
        g.add(indexParts(new T.Mesh(buf,mat),picks));
      }
    };
    bake(cabin);
    cabin.traverse(m=>{m.updateMatrix();m.matrixAutoUpdate=false});
  }
  if(job||['look','baseline','size','kit','cover','screws','plugs','checkdrive','restore','trial','close','function'].includes(lesson))installCabin();
  // A knob can span different finishes and both merged and single meshes.
  // Keep its entire visible surface selectable as one physical control.
  model.traverse(o=>{
    if(!o.isMesh||o.userData.pickFaceRanges||o.userData.pickNameAt)return;
    const label=partOf(o);
    if(!label)return;
    const count=(o.geometry.index?.count??o.geometry.attributes.position.count)/3;
    o.userData.pickFaceRanges=[{start:0,count,label}];
    o.userData.pickNameAt=()=>label;
  });
  // Two shared 128 px material tiles add microstructure at close range.
  // Red is height and green controls roughness. Both use the same sampler.
  // Mipmaps average the grain away at phone scale instead of shimmering.
  function finishTile(machined) {
    const n=128,data=new Uint8Array(n*n*4),noise=new Float32Array(n*n);
    let state=machined?3151:6113;
    for(let i=0;i<noise.length;i++){
      state=(Math.imul(state,1664525)+1013904223)>>>0;
      noise[i]=state/4294967296-.5;
    }
    const f=(x,y)=>noise[(x&127)+128*(y&127)];
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const k=4*(x+n*y);
      const fleck=f(x,y);
      const cluster=(f(x-1,y)+f(x+1,y)+f(x,y-1)+f(x,y+1))*.25;
      const surface=machined?.48*f(1,y)+.37*f(x>>4,y)+.15*fleck:
        .51*fleck+.91*cluster+.24*f(x>>1,y>>1);
      data[k]=Math.max(0,Math.min(255,128+surface*155));
      data[k+1]=Math.max(0,Math.min(255,209+surface*71+fleck*21));
      data[k+2]=data[k+3]=255;
    }
    const tile=new T.DataTexture(data,n,n,T.RGBAFormat);
    tile.wrapS=tile.wrapT=T.RepeatWrapping;
    tile.minFilter=T.LinearMipmapLinearFilter;
    tile.magFilter=T.LinearFilter; tile.generateMipmaps=true;
    tile.needsUpdate=true;
    return tile;
  }
  const stipple=finishTile(false),brush=finishTile(true);
  const repeats=new Map();
  function finish(materials,tile,patch,strength) {
    for(const m of materials){
      m.bumpMap=tile;m.bumpScale=strength;
      m.roughnessMap=tile;m.roughness=Math.min(1,m.roughness*1.21);
      repeats.set(m,patch);
    }
  }
  finish([charcoal,panelGlow],stipple,83,.00092);
  // The trim panel matches the fine-grained dash top around it.
  finish([coverEdge],stipple,83,.00092);
  finish([rubber,plastic,graphite,dial,trayMat,slatePad,cardboard,toolNylon,plugWhite,plugGray,capField,climateKey],stipple,41,.00032);
  finish([towel],stipple,23,.0011);
  finish([ribbon,brushed,edge,zinc],brush,94,.00042);
  finish([steel,aluminum,steelBlue,satin,fanRim,bracketSteel,lowerBracket,frameSteel,toolChrome,...boltMats],brush,41,.00016);
  // Extrusions and turned pieces have very different native UV scales.
  // Project once per vertex on the dominant plane of the finished rigid part.
  model.traverse(o=>{
    const period=repeats.get(o.material);if(!period)return;
    const {position:p,normal:n,uv}=o.geometry.attributes;
    for(let i=0;i<p.count;i++){
      const x=Math.abs(n.getX(i)),y=Math.abs(n.getY(i)),z=Math.abs(n.getZ(i));
      const u=x>z&&x>y?p.getZ(i):p.getX(i);
      const v=y>z&&y>x?p.getZ(i):p.getY(i);
      uv.setXY(i,u/period,v/period);
    }
  });
  const clamp=x=>Math.min(1,Math.max(0,x));
  const ease=x=>{x=clamp(x);return x*x*(3-2*x);};
  const interpolate=(a,b,t)=>a+(b-a)*t;
  const cabinHome=cabin?.position.clone();
  function dissolve(g) {
    const materials=new Map();
    g.traverse(o=>{
      if(!o.isMesh||Array.isArray(o.material))return;
      const m=o.material;
      if(!materials.has(m))materials.set(m,m.clone());
      o.material=materials.get(m);
    });
    return amount=>{
      g.visible=amount>.002;
      for(const [original,material] of materials){
        const transparent=original.transparent||amount<.999;
        if(material.transparent!==transparent){material.transparent=transparent;material.needsUpdate=true;}
        material.opacity=original.opacity*amount;
        material.depthWrite=original.depthWrite&&amount>.94;
      }
    };
  }
  // Start dark: the kit view copies the cabin materials once, below.
  instruments?.(false,false);
  const kitFurniture=lesson==='kit'?[stockDeck,kitDeck,stackedFrame].map(dissolve):[];
  const kitCabin=lesson==='kit'&&cabin?dissolve(cabin):null;
  const accents=[surround,knobs,rightKnob,tabs,rightTab,hazard,airbag,climate,coverEdge,link,port,fanRim,
    towel,plugWhite,plugGray];
  // Highlights draw a turquoise halo just outside the part (a shell pushed out
  // along smoothed normals, brightest where it turns away from the viewer), so
  // the part keeps its real colour. A tint turned the black hazard key teal.
  const halos=new Map();
  {
    const vertexShader=`attribute vec3 haloNormal;uniform float width;varying float rim;
      void main(){vec4 p=modelViewMatrix*vec4(position+haloNormal*width,1.);
        vec3 v=normalize(-p.xyz);rim=1.-abs(dot(normalize(normalMatrix*haloNormal),v));
        p.xyz+=v*.03;gl_Position=projectionMatrix*p;}`;
    // Clear over the part's face, bright only around its outline.
    const fragmentShader=`uniform vec3 tone;uniform float strength;varying float rim;
      void main(){float a=strength*smoothstep(.22,.7,rim);gl_FragColor=vec4(tone,a);}`;
    const key=(p,i)=>Math.round(p.getX(i)*50)+','+Math.round(p.getY(i)*50)+','+Math.round(p.getZ(i)*50);
    const smooth=geo=>{
      if(geo.attributes.haloNormal)return;
      const p=geo.attributes.position,n=geo.attributes.normal,sum=new Map(),out=new Float32Array(p.count*3);
      for(let i=0;i<p.count;i++){const k=key(p,i),s=sum.get(k)||[0,0,0];
        s[0]+=n.getX(i);s[1]+=n.getY(i);s[2]+=n.getZ(i);sum.set(k,s);}
      for(let i=0;i<p.count;i++){const s=sum.get(key(p,i)),l=Math.hypot(...s)||1;
        out[3*i]=s[0]/l;out[3*i+1]=s[1]/l;out[3*i+2]=s[2]/l;}
      geo.setAttribute('haloNormal',new T.BufferAttribute(out,3));
    };
    const wanted=new Set([...accents,...boltMats,lowerBracket]);
    const hosts=[];
    model.traverse(o=>{if(o.isMesh&&wanted.has(o.material)&&o.geometry.attributes.normal)hosts.push(o);});
    for(const o of hosts){
      if(!halos.has(o.material)){
        const fastener=boltMats.includes(o.material);
        const shell=new T.ShaderMaterial({vertexShader,fragmentShader,transparent:true,depthWrite:false,
          uniforms:{width:{value:fastener?.76:o.material===coverEdge?1.12:2.2},strength:{value:0},tone:{value:new T.Vector3(.65,.89,.9)}}});
        shell.visible=false;halos.set(o.material,shell);
      }
      smooth(o.geometry);
      const h=new T.Mesh(o.geometry,halos.get(o.material));
      identifyPart(h,false);
      h.name='Highlight halo';h.renderOrder=2;o.add(h);
    }
  }
  const glow=(m,strength)=>{
    const h=halos.get(m);if(!h)return;
    h.uniforms.strength.value=Math.min(.42,strength*.72);h.visible=strength>.004;
  };
  const offset=new T.Vector3();
  let stacked=false;
  function setAspect(aspect){
    stacked=Number.isFinite(aspect)&&aspect>0&&aspect<1.24;
  }
  function kitView(t,aspect){
    const portrait=aspect<1.24;
    const seated=[-3,5,-.66,.74,.72,6.1,portrait?7.4:10.2];
    const comparison=portrait?[-5,5,0,.19,0,10.25,7.35]:[-9,8,0,.4,0,7.4,11.6];
    // Open up while the radio clears the fascia, then approach the seated screen.
    const transfer=[-3,6,0,.87,.28,8.6,12.2];
    const fitted=[-5,6,-.32,.88,.52,5.8,portrait?7.1:8.8];
    const review=[7,4,.10,.80,.54,6.0,portrait?7.3:9.1];
    const mixPose=(from,to,amount)=>from.map((v,i)=>interpolate(v,to[i],amount));
    if(t<.20)return mixPose(seated,comparison,ease((t-.030)/.070));
    if(t<.35)return mixPose(comparison,transfer,ease((t-.20)/.15));
    if(t<.58)return mixPose(transfer,fitted,ease((t-.44)/.14));
    // End on the side-by-side comparison: original radio installed, display apart.
    const position=mixPose(fitted,review,ease((t-.57)/.27));
    const withdrawal=mixPose(position,transfer,ease((t-.77)/.069));
    return mixPose(withdrawal,comparison,ease((t-.865)/.04));
  }
  // ---- Removal choreography (Metra 99-7637 steps 1 and 2). ----
  // Everything below is computed from the lesson time alone, with reused
  // scratch objects, so scrubbing in either direction gives the same frame.
  const vA=new T.Vector3(),vB=new T.Vector3(),vC=new T.Vector3(),qA=new T.Quaternion(),qB=new T.Quaternion();
  const mA=new T.Matrix4();
  const REST_AT=new T.Vector3(40,96,140);
  function frame(x,y){
    // Orthonormal turn whose local +y is `y` and whose local +x leans to `x`.
    const Yv=y.clone().normalize(),Xv=x.clone().addScaledVector(Yv,-x.dot(Yv)).normalize();
    return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(Xv,Yv,new T.Vector3().crossVectors(Xv,Yv)));
  }
  // Ratchet handles lie level towards the seats on the upper bolts and stand
  // up beside the screen on the lower ones, so every swing clears the screen.
  const handleWay=s=>new T.Vector3(1.54*s,0,1);
  const seatTurn=boltSeats.map(seat=>frame(seat.kind==='upper'?handleWay(seat.side):UP,seat.axis));
  const socketAt=boltSeats.map(seat=>seat.at.clone().addScaledVector(seat.axis,2.7));
  // Guided timing follows the narration: count, find, rest, test the socket,
  // then both lower bolts before the two uppers, each straight into the tray.
  const boltPlan=[
    {a:[.505,.555],u:[.600,.624],c:[.624,.641]},
    {a:[.641,.657],u:[.657,.680],c:[.680,.696]},
    {a:[.696,.709],u:[.709,.731],c:[.731,.747]},
    {a:[.747,.758],u:[.758,.781],c:[.781,.796]}];
  const studyPlan=[0,1,2,3].map(i=>{const o=.04+.23*i;return {a:[o,o+.06],u:[o+.06,o+.15],c:[o+.15,o+.23]};});
  const span=(t,r)=>clamp((t-r[0])/(r[1]-r[0]));
  const wrenchMats=[toolChrome,toolGrip], hoodMats=[coverEdge,capField], toolMats=[toolNylon];
  const supportMats=[cardboard,towel];
  // Hidden or solid parts stay opaque, so the studio's illustrated finish
  // (applied to opaque materials at load) still reaches them.
  function fade(mats,amount){
    const see=amount>.002&&amount<.999;
    for(const m of mats){
      if(m.transparent!==see){m.transparent=see;m.needsUpdate=true;}
      m.opacity=see?amount:1;m.depthWrite=!see||amount>.94;
    }
  }
  // Metra does not specify the insertion point or tool angle. The separate tool
  // drawing stays off the cover. Only the free panel lifts away in this model.
  function plugsAt(i,out){
    // Plug exit in factory coordinates for the current radio pose.
    stock.updateMatrix();mount.updateMatrix();
    return out.copy(plugExits[i]).applyMatrix4(mA.multiplyMatrices(stock.matrix,mount.matrix));
  }
  let wireReach=0;
  const bezier=(a,b,c,d,s,out)=>{
    const u=1-s;
    return out.set(0,0,0).addScaledVector(a,u*u*u).addScaledVector(b,3*u*u*s).addScaledVector(c,3*u*s*s).addScaledVector(d,s*s*s);
  };
  const wireP=[new T.Vector3(),new T.Vector3(),new T.Vector3(),new T.Vector3()],wireAt=new T.Vector3(),wireNext=new T.Vector3();
  const across=new T.Vector3(1,0,0),ringA=new T.Vector3(),ringB=new T.Vector3(),wireTan=new T.Vector3();
  function dressWires(){
    if(!harness.visible)return;
    for(let w=0;w<3;w++){
      const [P0,P1,P2,P3]=wireP;
      plugsAt(w,P0);
      vA.set(0,0,-1).applyQuaternion(qA.setFromRotationMatrix(mA));
      P1.copy(P0).addScaledVector(vA,40);
      // The middle of each lead drops into the pocket as the radio comes
      // out, so it loops over the trim strip rather than through it.
      P3.copy(wireAnchors[w]);
      P2.set(P3.x*1.2,28+8*w,interpolate(-192,-82,wireReach));
      for(let k=0;k<wireRings;k++){
        const s=k/(wireRings-1);
        bezier(P0,P1,P2,P3,s,wireAt);
        bezier(P0,P1,P2,P3,Math.min(1,s+.02),wireNext);
        if(s>=.98)bezier(P0,P1,P2,P3,s-.02,wireTan).sub(wireAt).negate();
        else wireTan.copy(wireNext).sub(wireAt);
        wireTan.normalize();
        ringA.crossVectors(wireTan,across);
        if(ringA.lengthSq()<1e-8)ringA.set(0,1,0);
        ringA.normalize();
        ringB.crossVectors(wireTan,ringA);
        for(let j=0;j<wireSides;j++){
          const a=2*PI*j/wireSides,c=Math.cos(a),n=Math.sin(a);
          const o=3*((w*wireRings+k)*wireSides+j);
          const nx=c*ringA.x+n*ringB.x,ny=c*ringA.y+n*ringB.y,nz=c*ringA.z+n*ringB.z;
          wireNormals[o]=nx;wireNormals[o+1]=ny;wireNormals[o+2]=nz;
          wirePositions[o]=wireAt.x+wireRadius[w]*nx;
          wirePositions[o+1]=wireAt.y+wireRadius[w]*ny;
          wirePositions[o+2]=wireAt.z+wireRadius[w]*nz;
        }
      }
    }
    wireGeo.attributes.position.needsUpdate=wireGeo.attributes.normal.needsUpdate=true;
    wireGeo.computeBoundingSphere();
  }
  // Seat every bolt in its bracket (the default for a fitted radio).
  function seatBolts(){
    bolts.forEach((bolt,i)=>{
      bolt.visible=true;
      fade([boltMats[i]],1);
      bolt.position.copy(boltSeats[i].at);
      bolt.quaternion.copy(seatTurn[i]);
    });
  }
  function trayBolt(i){bolts[i].visible=false;}
  function boltsInTray(){bolts.forEach(b=>{b.visible=false;});}
  // Only show the approach along each head's axis. A path between sides
  // would imply verified clearance and can run through the radio itself.
  function grip(){drive.rotation.set(0,0,0);ratchet.rotation.set(0,0,0);}
  function engage(i,out,angle,swing){
    const seat=boltSeats[i];
    wrench.position.copy(socketAt[i]).addScaledVector(seat.axis,out);
    wrench.quaternion.copy(seatTurn[i]);
    drive.rotation.set(0,angle,0);ratchet.rotation.set(0,swing,0);
    bolts[i].position.copy(seat.at).addScaledVector(seat.axis,out);
    bolts[i].quaternion.copy(seatTurn[i]).multiply(qA.setFromAxisAngle(UP,angle));
  }
  // Four working strokes back the bolt out (anticlockwise seen from the head)
  // and the return strokes only click. The rise is exaggerated so it reads;
  // it is not a turn count or a torque figure.
  const STROKE=.26;
  function turnOut(i,u){
    const x=4*u,k=Math.min(3,Math.floor(x)),f=x-k,s=Math.sin(2*PI*f);
    const angle=2*STROKE*k+(f<.25?STROKE*s:f<.75?STROKE:2*STROKE+STROKE*s);
    engage(i,24*angle/(8*STROKE),angle,STROKE*s);
  }
  function approach(i,a){
    grip();
    level.wrench*=ease(a/.33);
    wrench.position.copy(socketAt[i]).addScaledVector(boltSeats[i].axis,48*(1-ease(a)));
    wrench.quaternion.copy(seatTurn[i]);
  }
  function carry(i,c){
    const seat=boltSeats[i];
    wrench.position.copy(socketAt[i]).addScaledVector(seat.axis,24+36*ease(c));
    wrench.quaternion.copy(seatTurn[i]);
    const alpha=1-ease((c-.55)/.45);
    level.wrench*=alpha;
    fade([boltMats[i]],alpha);
    if(alpha<=.002)bolts[i].visible=false;
    drive.rotation.set(0,8*STROKE,0);ratchet.rotation.set(0,0,0);
    // Keep the fastener seated through extraction. The count inset records its transfer.
    vA.set(0,-2.7,0).applyQuaternion(wrench.quaternion).add(wrench.position);
    qB.copy(wrench.quaternion).multiply(qA.setFromAxisAngle(UP,8*STROKE));
    bolts[i].position.copy(vA);
    bolts[i].quaternion.copy(qB);
  }
  // Returns the index of the bolt being worked on (4 when all are out).
  function unscrew(plan,t){
    wrench.visible=true;
    for(let i=0;i<4;i++)if(t>=plan[i].c[1])trayBolt(i);
    for(let i=0;i<4;i++){
      const p=plan[i];
      if(t<p.a[0]){wrench.visible=false;return i;}
      if(t<p.a[1]){approach(i,span(t,p.a));return i;}
      if(t<p.u[0]){engage(i,0,0,.12*Math.sin(4*PI*(t-p.a[1])/(p.u[0]-p.a[1])));return i;}
      if(t<p.u[1]){turnOut(i,span(t,p.u));return i;}
      if(t<p.c[1]){carry(i,span(t,p.c));return i;}
    }
    grip();
    wrench.visible=false;
    return 4;
  }
  // Show the panel only as one released part. Preserve the four-clip
  // count in the caption. The attachment locations are not documented.
  function hoodPose(fr,br,bl,fl,lift=0,flip=0,aside=0,toward=-1){
    const free=5*Math.min(fr,br,bl,fl);
    const front=4.5*(fr+fl-br-bl),right=4.5*(fr+br-bl-fl);
    const seats=toward<0?flip:0;
    cap.position.set(HOOD[0]+150*seats+250*aside,
      HOOD[1]+2.25*(fr+br+bl+fl)+free+190*lift+40*flip-150*aside,
      HOOD[2]-24*lift+(toward<0?70:-150)*flip+190*aside);
    cap.rotation.set(-Math.atan(front/86)+toward*1.92*flip,0,Math.atan(right/472)-.4*aside);
  }
  function supportAt(amount){
    rest.visible=amount>.002;
    rest.position.copy(REST_AT).y+=34*(1-amount);
    fade(supportMats,amount);
  }
  // Radio out of its pocket: up until the screen and then the body clear the
  // trim strip, towards the seats, then down onto the support. The screen
  // keeps its lean. u=0 is fitted; u=1 with settle=1 rests on the towel.
  function radioPath(u,settle,rise=82){
    const up=rise*ease(u/.42)-6*settle,slide=ease((u-.25)/.75);
    stock.position.set(40*slide,40+up,18+220*slide);
    stock.rotation.set(-.112,-.05*slide,0);
    wireReach=slide;
  }
  // 0 = fitted with its bolts; 1 = resting on the support, bolts in the tray.
  function withdraw(amount,rise){
    radioPath(clamp(amount/.86),ease((amount-.86)/.14),rise);
    level.support=ease((amount-.05)/.3);
    if(amount>.004)boltsInTray();
  }
  // A single timeline builds every pose from scratch. Fades are applied once
  // per frame so a material never flips between opaque and see-through twice.
  const level={support:0,hood:1,wrench:1,tool:1};
  // Power follows the narration (voice/timing.json). Dark whenever the voice
  // has power isolated; on for the parked look and baseline record, the final
  // checks until "switch off" (35.4 s + 2.5 s), the restore after power returns
  // with the radio seated, and the air bag check from ignition on.
  const lessonEnd={look:31.3455,baseline:45.2478,checkdrive:59.3033,restore:56.7787,function:62.7829};
  function powerAt(id,s){
    if(s<0)return false; // Intact, isolated reference for close and recovery.
    if(id==='look'||id==='baseline')return true;
    if(id==='checkdrive')return s<37.9;
    if(id==='restore')return s>=36;
    if(id==='function')return s>=1.5&&s<42.9||s>=50.44;
    return false;
  }
  // Ignition about 1.5 s into lines 1 and 5; the gauge lamp stays lit ~7 s.
  const gaugeLampAt=s=>s>=1.5&&s<8.5||s>=50.44&&s<57.44;
  let spokenNow,coverStage=0;
  function pose(id,t,inspection) {
    arrange(id,t,inspection);
    const s=Number.isFinite(spokenNow)?spokenNow:clamp(Number.isFinite(t)?t:0)*(lessonEnd[id]||0);
    const on=!inspection&&powerAt(id,s);
    if(!on){powered.visible=false;if(id!=='kit')concept.visible=false;}
    instruments?.(on,on&&id==='function'&&gaugeLampAt(s));
    indicator.color.setHex(on?0xffffff:0x3a3c40);
    amber.color.setHex(on?0xffbb47:0x4a4640);
    supportAt(level.support);
    fade(hoodMats,level.hood);
    fade(wrenchMats,level.wrench);
    fade(toolMats,level.tool);
    if(level.hood<=.002)cap.visible=false;
    if(level.wrench<=.002)wrench.visible=false;
    if(level.tool<=.002)panelTool.visible=false;
    // Bolts and leads belong to the original radio; hide them with it.
    if(!stock.visible){for(const b of bolts)b.visible=false;harness.visible=false;}
    dressWires();
  }
  function arrange(id,t,inspection) {
    t=clamp(Number.isFinite(t)?t:0);
    const move=(a=.08,b=.88)=>ease((t-a)/(b-a));
    const window=(a,b,c,d)=>move(a,b)*(1-move(c,d));
    const pulse=(m,a,b,k=.75)=>{
      const strength=k*window(a,(a+b)/2,(a+b)/2,b);
      glow(m,strength);
      if(m===knobs)glow(rightKnob,strength);
      if(m===tabs)glow(rightTab,strength);
    };
    accents.forEach(m=>glow(m,0));
    const shop=id==='mount', kit=id==='kit',compare=kit||id==='size';
    const fitted=['close','trial','checkdrive','function'].includes(id);
    const fixedControls=fitted||id==='restore'||id==='plugs';
    const inspectParts=inspection&&!compare&&!shop&&!fixedControls&&id!=='cover'&&id!=='screws';
    const s=move(0,1);
    const turn=inspectParts?move(.14,.97):0;
    // Model-space pivot adds parallax when the host camera ends head-on.
    const studyAngle=(id==='checkdrive'?1.23:1.04)*turn;
    model.rotation.set(.084*turn,studyAngle,0);
    // Restore and trial use a relative cabin pivot. Keep the whole dash
    // fixed during the clearance reference and move only its viewing camera.
    if(cabin&&!inspection) {
      const opening=1-move(.01,.89);
      if(id==='restore')model.rotation.y=-29*PI/180*opening;
      if(id==='trial'){
        // Show the free edge from the side, then compare sight lines from
        // near straight ahead. Vary the view, never the display's depth.
        const side=1-move(.08,.40)+move(.70,.96);
        model.rotation.y=-(21*opening+32*side)*PI/180;
      }
    }
    model.position.set(.15*turn,0,0);
    model.scale.setScalar(.01*(1-.235*turn));
    const rearView=id==='plugs'&&(inspection||t>=.60);
    body.visible=!shop&&!rearView;
    mount.visible=!rearView;
    if(plugRear)plugRear.visible=rearView;
    if(plugPrep){
      plugPrep.visible=id==='plugs'&&!inspection&&t>=.40&&t<.60;
      // Prepare the rest before recording the connectors. This is a separate
      // example surface, not a recommended location or a measure of loom reach.
      const lift=1-move(.405,.477);
      supportPad.position.set(0,-11+72*lift,-79);
      supportPad.rotation.z=.068*lift;
    }
    if(cabin)cabin.visible=!inspection&&lesson===id&&!rearView;
    factory.position.set(0,0,0);
    comparison.position.set(0,0,0);
    stockDeck.visible=kitDeck.visible=kit;
    stackedFrame.visible=kit&&stacked;
    stock.visible=!shop&&!fitted;
    // Screens and lamps are switched by power in pose().
    powered.visible=!inspection&&['look','baseline','restore'].includes(id);
    wrench.visible=panelTool.visible=false;
    level.support=0;level.hood=level.wrench=level.tool=1;
    for(const m of boltMats)glow(m,0);
    glow(lowerBracket,0);
    seatBolts();
    harness.visible=true;
    wireReach=0;
    bay.visible=false;
    shroud.visible=false;
    displayRest.visible=false;
    recess.visible=inspectParts&&t>.54;
    cap.visible=!shop&&!['screws','plugs'].includes(id);
    // The back shell hugs the original screen; with the new display fitted
    // only the base over the pocket remains.
    capArm.visible=!fitted;
    sample.visible=shop||fitted||id==='kit';
    exampleDisplayBacking.visible=id!=='close'&&id!=='trial';
    concept.visible=['kit','checkdrive','function'].includes(id);
    receiver.visible=shop||fitted||kit;
    collar.visible=!kit;
    spacing.visible=label.visible=false;
    collar.position.z=0;
    sample.scale.set(310*scaleMM/495,192*scaleMM/308,1);
    paper.visible=id==='size';
    stock.position.set(0,40,18);
    stock.rotation.set(-.112,0,0);
    hoodPose(0,0,0,0);
    sample.position.set(0,193,65);
    sample.rotation.set(-.077,0,0);
    panel.position.set(0,-154,0);
    panel.rotation.set(-.055,0,0);
    vent.position.set(0,0,0);
    vent.rotation.set(0,0,0);
    sliders.forEach((lever,i)=>{lever.position.set((i?1:-1)*119,0,0);});
    // Display, illustrative support and measured bare receiver. The gaps
    // make the pieces readable. They do not specify cable or bracket lengths.
    function placeReceiver(gap,swivel=0) {
      receiver.position.copy(sample.position).add(offset.set(0,0,-63-104*gap).applyEuler(sample.rotation));
      receiver.rotation.copy(sample.rotation);
      receiver.rotation.y+=swivel;
      collar.position.z=51*gap;
    }
    function inCabin(withdrawal, side=1, spread=0, clearance=115) {
      const raised=withdrawal*(18+22*withdrawal);
      sample.position.set(side*withdrawal*clearance,193+raised,65+withdrawal*153+spread*43);
      sample.rotation.set(-.077+.028*withdrawal,-.155*side*withdrawal,.016*side*withdrawal);
      shroud.visible=withdrawal<.20;
      bay.visible=!shroud.visible;
      receiver.visible=withdrawal>.18;
      receiver.position.copy(sample.position).add(offset.set(0,-82,-50-50*spread).applyEuler(sample.rotation));
      receiver.rotation.copy(sample.rotation);
      collar.visible=false;
      displayRest.visible=!inspection&&withdrawal>.64;
      displayRest.position.copy(sample.position).add(offset.set(0,-160,0).applyEuler(sample.rotation));
      displayRest.rotation.set(0,sample.rotation.y,0);
    }
    if (id==='screws') {
      // Four fasteners, two per bracket. Keep the entire dash clear of loose items.
      if(inspection){
        const active=unscrew(studyPlan,t);
        if(active<4)glow(boltMats[active],.32);
      } else {
        // Count all four, show the hidden lower pair, then the uppers and
        // the inward-turned lower brackets that lead to the lower pair.
        for(let i=0;i<4;i++)glow(boltMats[i],.62*(boltSeats[i].side<0
          ?window(.004,.012,.057,.065):window(.065,.073,.12,.129))
          +.7*(i<2?window(.129,.14,.19,.2)+window(.37,.38,.39,.40):window(.298,.31,.33,.34)));
        glow(lowerBracket,.55*(window(.129,.14,.19,.2)+window(.34,.35,.36,.37)));
        level.support=move(.40,.44);
        glow(towel,.42*window(.43,.47,.51,.539));
        level.wrench=move(.505,.53)*(1-move(.80,.83));
        const active=unscrew(boltPlan,t);
        if(active<4&&t>.539)glow(boltMats[active],.3);
      }
      return;
    }
    if (id==='cover') {
      if(inspection){
        const freed=move(.07,.17);
        hoodPose(freed,freed,freed,freed,.6*move(.17,.45),move(.5,.9),0,1);
        glow(coverEdge,.36*window(.51,.58,.85,.94));
        glow(coverEdge,.27*window(.2,.3,.45,.55));
      } else {
        // Show the panel once freed without implying a clip order or pry point.
        coverStage=t;
        // Line 5: the vents and the hazard panel stay in the dash.
        pulse(tabs,.85,.93,.45);
          glow(coverEdge,.3*(window(.05,.09,.16,.19)+window(.30,.32,.38,.4)+window(.595,.614,.675,.715)));
        const free=move(.687,.701);
          // Metra Figure A shows an upward release. The unseen underside
          // and the route out of the cabin are not service references.
          hoodPose(free,free,free,free,.49*move(.701,.806));
          level.hood=1-move(.81,.85);
        level.tool=0;
        pulse(hazard,.921,1,.5);
      }
      return;
    }
    if(shop) {
      const gap=inspection?s:1-move(.28,.92);
      sample.position.set(0,54,70+35*gap);
      placeReceiver(gap,inspection?0:-.4*(1-move(.05,.56)));
      pulse(port,-.12,.39,.57);
      pulse(fanRim,.14,.63,.8);
      pulse(link,.46,.94,.58);
      spacing.visible=inspection?t>.46:t>.54;
      spacing.scale.z=.28+.72*move(.54,.82);
      label.visible=t>.61;
      return;
    }
    if(kit) {
      const introduction=inspection?0:1-move(.047,.096);
      // Line 5 (29.75 s, t .808) "keep the original radio installed": the
      // preview ends, the display leaves the dash, the original radio drops
      // straight back in, then both return to the side-by-side comparison.
      const unpreview=inspection?0:move(.81,.845);
      const factoryReturn=inspection?0:move(.83,.865);
      const outro=inspection?0:move(.86,.90);
      const arrival=inspection?0:move(.20,.52)*(1-outro);
      const arrive=Math.max(introduction,arrival);
      const furnishings=inspection?1:Math.max((1-introduction)*(1-move(.20,.30)),outro);
      const bodyReveal=inspection?0:Math.max(introduction,move(.29,.345)*(1-outro));
      const offsetCase=inspection?s:window(.24,.36,.39,.55);
      model.scale.setScalar(interpolate(stacked?.0064:.0069,.01,arrive));
      model.position.set(0,(stacked?.52:.48)*(1-arrive),0);
      factory.position.set((stacked?0:-298)*(1-arrive),(stacked?293:0)*(1-arrive),0);
      // Out and back along one vertical path, clear of the gauges.
      const stockAway=inspection?0:move(.211,.35)*(1-factoryReturn);
      stock.position.set(0,40+260*stockAway,18+232*stockAway);
      stock.visible=stockAway<.984;
      // Bolts and leads stay with the dash; show them only while it is home.
      const home=stockAway<.02;
      for(const b of bolts)b.visible=home;
      harness.visible=capArm.visible=home;
      powered.visible=false;
      const staging=inspection?0:move(.20,.34)*(1-outro);
      const screenIn=inspection?0:move(.34,.55)*(1-unpreview);
      const stagingX=stacked?235:366;
      const pathX=interpolate(stacked?0:452,stagingX,staging)*(1-screenIn);
      const stagingY=interpolate(stacked?-207:95,223,staging);
      sample.position.set(pathX,interpolate(stagingY,193,screenIn),interpolate(7+127*staging,65,screenIn));
      sample.rotation.set(interpolate(-.107,-.077,arrive),-.16*staging*(1-screenIn),0);
      sample.visible=introduction<.89;
      const caseIn=inspection?0:move(.236,.385)*(1-outro);
      // Bring the chassis up behind the glass before approaching the bay.
      // This tracks the same support shown in Trial and Close, not a pinout.
      receiver.rotation.set(interpolate(0,sample.rotation.x,caseIn),(PI-.12*offsetCase)*(1-caseIn)+sample.rotation.y*caseIn,0);
      const backing=offset.set(0,-82,-50).applyEuler(sample.rotation).add(sample.position);
      receiver.position.set(interpolate(stacked?0:452,backing.x,caseIn),interpolate(stacked?-504:-202,backing.y,caseIn),interpolate(-157+64*offsetCase,backing.z,caseIn));
      receiver.visible=introduction<.89&&screenIn<.94;
      collar.visible=false;
      shroud.visible=screenIn>.94;
      bay.visible=stockAway>.68&&!shroud.visible;
      kitFurniture[0]?.(furnishings);kitFurniture[1]?.(furnishings);kitFurniture[2]?.(stacked?furnishings:0);
      // The shelf moves out with the subjects before fading offstage.
      kitDeck.position.set((stacked?0:452),stacked?-302:0,0);
      if(kitCabin){
        cabin.position.copy(cabinHome).add(factory.position);
        cabin.updateMatrix();
        kitCabin(bodyReveal);
      }
      pulse(port,.13,.39,.53);
      pulse(tabs,.51,.81,.50);
      pulse(hazard,.67,.81,.53);
      return;
    }
    if(id==='size') {
      // Pull the paper clear of both knobs before tilting it.
      const open=inspection?s:1-move(.40,.54);
      const clear=inspection?0:move(.76,.818);
      const tilt=inspection?ease((open-.23)/.77):open*(1-move(.015,.23))*.37;
      paper.position.set(-144*tilt+856*clear,201+22*open-52*clear,54+188*open+215*clear);
      paper.rotation.set(-.077+.088*open,-.808*tilt-.84*clear,.06*tilt-.16*clear);
      paper.visible=clear<.999;
      pulse(tabs,.28,.62);pulse(hazard,.47,.78,.6);
    }
    if(id==='look'&&!inspection) {
      // Each of the player's five beats occupies 1/5 of normalized progress.
      // The spoken controls are not evenly spaced within those beats.
      const beat=Math.floor(t*5);
      if(beat<3) {
        const seconds=lookTimes[beat]+(5*t-beat)*(lookTimes[beat+1]-lookTimes[beat]);
        const cue=spokenControl(seconds);
        if(cue) {
          const fade=ease((seconds-cue.start)/.135)*ease((cue.end-seconds)/.135);
          glow(cue.material,cue.intensity*fade);
        }
      }
    } else if(id==='look'||id==='baseline'||id==='checkdrive'||compare) {
      if(!compare&&(inspection||id!=='baseline')) {
        pulse(surround,0,.34);pulse(knobs,.03,.4);
        pulse(tabs,.25,.58);pulse(airbag,.44,.65,.4);
        pulse(hazard,.53,.8,.49);pulse(climate,.67,1.02);
      }
      if(!inspection&&id!=='baseline') {
        const left=window(.18,.35,.42,.54);
        const right=window(.39,.52,.56,.69);
        sliders[0].position.x+=24*left;
        sliders[1].position.x-=24*right;
      }
    }
    if(!fitted&&!compare) {
      if(id==='restore'&&!inspection) {
        // Line 3 (19-34 s) restores the radio, panels and cover; line 4
        // (from 34.1 s) restores power, so all fixings finish by t .60.
        const out=move(.04,.32);
        const originalIn=move(.36,.50);
        sample.visible=out<.988;
        concept.visible=sample.visible&&out<.09;
        inCabin(out,1,.35*out,interpolate(115,395,move(.14,.34)));
        receiver.visible=sample.visible&&receiver.visible;
        displayRest.visible=sample.visible&&displayRest.visible;
        stock.visible=t>.332;
        // The original radio returns along the same path it came out on.
        if(stock.visible)withdraw(1-originalIn);
        cap.visible=originalIn>.82;
        level.hood=move(.49,.52);
        const press=1-move(.57,.595);
        hoodPose(press,press,press,press,.6*(1-move(.52,.57)));
        // The trim panel goes back last: lowered straight down, four clips pressed home.
        pulse(coverEdge,.49,.60,.45);
        pulse(surround,.66,.86);
      } else if(id==='plugs'){
        // The radio and connectors never move. The rear example is a separate
        // view, not a depiction of access, removal, port positions or loom slack.
        radioPath(0,0);
        harness.visible=false;
        if(rearView)boltsInTray();
        else pulse(surround,.05,.38,.24);
      } else if(inspection) {
        // The panel pops, rises and moves back towards the windshield, out of
        // the radio's way, staying low enough to remain in frame.
        const pop=move(.01,.06),off=move(.06,.30);
        hoodPose(pop,pop,pop,pop,.3*off);
        cap.position.z-=120*off;
        withdraw(move(.28,.78));
        // The box support belongs to the plug and refit lessons only; in the
        // other exploded views it would hide the climate panel.
        if(id!=='plugs'&&id!=='restore')level.support=0;
      }
    }
    if(id==='close'||id==='trial') {
      // A bare display for comparing the edge with the fixed controls. Keep it
      // visibly forward of the trim so it cannot imply a seating position.
      // Bracket geometry, cable routing and mounting depth are unverified.
      // The viewing angle changes. The receiver never travels into the dash.
      if(id==='trial'){
        sample.position.set(0,230,118);
        model.position.y=-.49;
        // In the standalone study, turn the whole comparison through a
        // shallow arc to show the clearance. The gap stays constant.
        if(inspection)model.rotation.y=(13-22*move(0,1))*PI/180;
        pulse(tabs,.33,.66);pulse(hazard,.49,.83,.65);
      }else sample.position.set(0,210,118);
      receiver.visible=collar.visible=false;
      bay.visible=true;
    } else if(fitted) {
      const out=inspection?move(.10,.56):0;
      const spread=inspection?move(.52,.95):0;
      inCabin(out,1,spread);
    }
    // A comparative exploded view of the user-facing controls, never an
    // instruction to remove the vents or the hazard panel while replacing a radio.
    if(inspectParts) {
      const air=move(.55,.88),clim=move(.69,1);
      vent.position.set(14*air,-5*air,159*air);
      panel.position.set(32*clim,-154-6*clim,193*clim);
      panel.rotation.y=-.13*clim;
      sliders.forEach(tab=>tab.position.z=15*move(.84,1));
    }
  }
  // spoken: seconds into the narration (studio passes it); else t of the lesson.
  const update=(id,t,spoken)=>{spokenNow=spoken;try{pose(id,t,false);}finally{spokenNow=undefined;}};
  // Both inspection directions traverse the continuous comparison-to-seat motion.
  const kitStudy=t=>.60-.425*clamp(t);
  const study=(id,t)=>id==='kit'?pose(id,kitStudy(t),false):pose(id,t,true);

  // Anchor to the rigid groups retained by batch(), never to a mesh that was
  // merged away. The viewer updates matrixWorld after each guided pose.
  function target(label,part,x,y,z){
    const local=new T.Vector3(x,y,z);
    return ()=>{
      for(let node=part;node;node=node.parent)if(!node.visible)return null;
      return {point:local.clone().applyMatrix4(part.matrixWorld),label};
    };
  }
  const hazardKey=target('Hazard button',vent,0,-12,10.3);
  const stockScreen=target('8-inch screen',stock,0,126,1.4);
  const trialScreen=target('Replacement display',sample,0,0,1.9);
  // voice/timing.json and the audible pauses in voice/look.m4a. End the
  // walkthrough before the equipment list, photograph and stop conditions.
  const lookTimes=[0,5.4085,9.4145,18.4945];
  const controlWalk=[
    {start:3.12,end:lookTimes[1],material:surround,intensity:.37,
      anchor:target('Original radio',stock,0,112,1.4)},
    {start:lookTimes[1],end:7.20,material:surround,intensity:.57,anchor:stockScreen},
    {start:7.20,end:8.24,material:knobs,intensity:.88,
      anchor:target('Left knob',stock,-166,60,14.1)},
    {start:8.24,end:lookTimes[2],material:rightKnob,intensity:.88,
      anchor:target('Right knob',stock,166,60,14.1)},
    {start:lookTimes[2],end:10.64,material:tabs,intensity:.91,
      anchor:target('Left vent',sliders[0],0,5.8,14.9)},
    {start:10.64,end:12.12,material:rightTab,intensity:.91,
      anchor:target('Right vent',sliders[1],0,5.8,14.9)},
    {start:12.12,end:14.82,material:hazard,intensity:.36,anchor:hazardKey},
    {start:14.82,end:16.84,material:airbag,intensity:.28,
      anchor:target('Passenger airbag light',vent,0,14.4,9.3)},
    {start:16.84,end:lookTimes[3],material:climate,intensity:.68,
      anchor:target('Climate controls',panel,0,0,22.5)}
  ];
  function spokenControl(seconds) {
    return controlWalk.find(cue=>seconds>=cue.start&&seconds<cue.end);
  }
  // Air bag check: the gauge warning light while it is lit, then the
  // passenger air bag off light (lines 1 and 5 of voice/timing.json).
  const gaugeLamp=target('Air bag light · confirm on your car',cabin??model,956,-396,42.5);
  const passLamp=target('Passenger air bag off light',vent,0,14.4,9.3);
  function airbagMark(seconds){
    if(!cabin||!Number.isFinite(seconds))return null;
    if(seconds>=12.6009&&seconds<48.9374){
      if(seconds<14.6)return gaugeLamp();
      if(seconds<22.3)return trialScreen();
      if(seconds<25.3935)return target('Wheel controls',cabin,593,-650,647)();
      if(seconds>=39.7984&&seconds<41.9)return target('Park',cabin,1696,-1295,326)();
      return null;
    }
    return gaugeLampAt(seconds)||seconds<1.5||seconds>=40&&seconds<50.44?gaugeLamp():passLamp();
  }
  function walkFocus(id,seconds) {
    if(id==='function')return airbagMark(seconds);
    if(id==='size'){
      if(seconds>=7.3&&seconds<9.44)return target('Left scale',paper,-121,100,.3)();
      if(seconds>=9.44&&seconds<11.26)return target('Right scale',paper,121,100,.3)();
      if(seconds>=11.26&&seconds<12.7)return target('Join here',paper,0,107,.3)();
      if(seconds>=20.81&&seconds<22.26)return target('Vent tab',sliders[0],0,5.8,14.9)();
      if(seconds>=22.26&&seconds<23.78)return hazardKey();
      if(seconds>=26.02&&seconds<27.97)return target('Climate controls',panel,0,0,22.5)();
      return null;
    }
    if(id==='baseline'&&cabin){
      const secondsInto=seconds;
      if(secondsInto>=8.6&&secondsInto<10.85)return target('Park',cabin,1696,-1295,326)();
      if(secondsInto>=13.15&&secondsInto<16.5)return target('Passenger airbag light',vent,0,14.4,9.3)();
      if(secondsInto>=16.8&&secondsInto<18.9)return stockScreen();
      if(secondsInto>=19.55&&secondsInto<22.45)return target('Wheel controls',cabin,593,-650,647)();
      if(secondsInto>=24.95&&secondsInto<27.88)return target('Front ports',cabin,1717,-1050,44)();
      if(secondsInto>=29.8&&secondsInto<31.8)return hazardKey();
      return null;
    }
    if(id!=='look'||!Number.isFinite(seconds))return null;
    return spokenControl(seconds)?.anchor()??null;
  }
  const cues={
    look:[
      stockScreen,
      hazardKey,
      null // The equipment list is not shown.
    ],
    baseline:[
      target('Passenger airbag light',vent,0,14.4,9.3),
      target('Phone button',stock,54,13,1.4),
      hazardKey
    ],
    size:[
      target('Paper dimensions',paper,0,0,.3),
      target('Paper edge',paper,-239,0,.3),
      target('Left vent tab',sliders[0],0,5.8,14.9)
    ],
    kit:[
      target('Illustrative display',sample,0,0,1.9),
      null, // The diagram and vehicle harness are outside this comparison.
      trialScreen
    ],
    cover:[
      target('Trim panel behind the screen',capBody,212,166,-62),
      ()=>coverStage>=.574?target('Fragile edge · do not pry here',capBody,213,120,-20)():null,
        // Mark the outer shell for the count, never an inferred clip site.
      (()=>{
        const edge=target('Protect the front edge',capBody,213,120,-20);
          const clips=target('4 clips · positions unverified',capBody,0,168,-84);
        return ()=>coverStage>=.76?clips():edge();
      })()
    ],
    screws:[
      // Fixed points on the dash, so the camera does not chase the tools.
      target('2 left bolts · Metra Fig. B',body,-196,98,-76),
      target('Lower head · cutaway',body,-185,80,-64),
      // Between both brackets after the screws have cleared.
      target('Support radio · Example order',body,40,100,-76)
    ],
    mount:[
      target('Radio case',chassis,width/2,0,-depth/2),
      target('Top cooling fan',fan,0,0,.24),
      target('Display support',collar,104,12,3)
    ],
    trial:[
      trialScreen,
      target('Right vent tab',sliders[1],0,5.8,14.9),
      target('Lower screen edge',sample,0,-145,1.2)
    ],
    close:[null,null,null], // The fixed display comparison establishes no cable path.
    checkdrive:[
      hazardKey,
      target('Radio display',sample,0,0,1.9),
      null
    ],
    plugs:[null,null,null], // No pointers to an actual connector or release point.
    restore:[
      target('Padded support',rest,0,0,70),
      target('Original radio',stock,0,126,1.4),
      stockScreen
    ]
  };
  function focus(id,index){
    // For the air bag check the second argument is the spoken time in seconds.
    if(id==='function')return airbagMark(index);
    if(!Number.isInteger(index)||index<1||index>3||!Object.hasOwn(cues,id))return null;
    return cues[id][index-1]?.()??null;
  }
  update('look',0);
  // A view from outside the windshield must be a cutaway. Pose() restores
  // furniture for each normal view, including the kit's own staged reveal.
  let cutaway=false;
  function sightline(yaw,pitch) {
    if(!cabin)return false;
    const side=Math.cos(yaw-model.rotation.y);
    const cut=side<.48||pitch<-.44||pitch>1.05;
    if(cut)cabin.visible=false;
    const changed=cutaway!==cut;
    cutaway=cut;
    return changed;
  }
  function plugView(p){
    // The jump is an editing cut into an illustrated rear view. Do not blend
    // through the windshield or move the factory radio to get this perspective.
    if(p>=.60){
      const u=ease((p-.60)/.30);
      return [167+21*u,16+5*u,0,1.12,-1.22,3.55,4.63];
    }
    const u=ease(p/.34), prepare=ease((p-.305)/.175);
    return [17+14*u-13*prepare,9+2*u+3*prepare,1.43*prepare,.55-1.04*prepare,.27+.89*prepare,6.18-.3*u+.08*prepare,9.05+.42*prepare];
  }
  // These subjects move relative to each other. Fit them as a set without
  // including the windshield, the entire instrument panel or the floor.
  const frameParts=lesson==='kit'?[stock,sample,receiver]:
    lesson==='plugs'?[stock,plugPrep]:
    lesson==='size'?[paper]:
    lesson==='cover'?[cap,panelTool]:
    lesson==='screws'?[wrench,rest]:null;
  // First power-up after the battery goes back on: everything dark, ignition
  // on (gauges and warning lamps light), then the new screen starts. Beat driven.
  let splash=null;
  function startDemo(u) {
    u=clamp(u);
    const on=u>=.22;
    update('function',0,on?1.5+(u-.22)/.42*7:0);
    if(!ctx)return;
    if(!splash){
      const at=group(sample,'Example start-up picture',0,0,2.3),ground=light(0x05080d),glow=light(0x8fe9ff),words=doc.createElement('canvas');
      words.width=1024;words.height=160;
      const c=words.getContext('2d');c.textAlign='center';c.textBaseline='middle';
      c.font='600 92px "DM Sans Var",Arial,sans-serif';c.fillStyle='#e8f4fb';c.fillText('Starting',512,84);
      const text=light(0xffffff);text.map=printMap(words);
      for(const m of [ground,glow,text]){m.transparent=true;m.depthWrite=false;}
      mesh(at,new T.PlaneGeometry(460,272),ground,0,0,0);
      const ring=mesh(at,new T.RingGeometry(31,37,64,1,0,4.7),glow,0,22,.4);
      mesh(at,new T.PlaneGeometry(230,36),text,0,-48,.4);
      at.children.forEach((m,i)=>{m.renderOrder=i?3:2;});
      splash={at,ring,mats:[ground,glow,text]};
    }
    const shown=on?1-ease((u-.72)/.1):0;
    splash.at.visible=shown>.002;
    splash.ring.rotation.z=-u*26;
    splash.mats[0].opacity=shown;
    splash.mats[1].opacity=splash.mats[2].opacity=Math.min(shown,ease((u-.27)/.07));
  }
  const rig=job?{model,factory,body,stock,cap,capBody,capArm,capBase,mount,shroud,bay,recess,paper,comparison,sample,harness,rest,
    displayRest,stockDeck,kitDeck,stackedFrame,wrench,drive,ratchet,panelTool,bolts,boltSeats,boltMats,cabin,vent,panel,sliders,powered,concept,
    HOOD,SEAM,pocket,indicator,amber,hoodMats,repeats,plugExits,
    mats:{rubber,charcoal,graphite,satin,aluminum,chrome,piano,plastic,glass,dark,cavity,zinc,bracketSteel,frameSteel,boltZinc,plugWhite,plugGray,
      toolChrome,toolGrip,toolNylon,cardboard,towel,coverEdge,capField},
    mirror,profile,block,slab,fin,round,turned,arc,plate,mesh,paint,light,batch,identifyPart,fade,glow,halos,surround,vent,
    lamp(on,srs){instruments?.(on,on&&srs);indicator.color.setHex(on?0xffffff:0x3a3c40);amber.color.setHex(on?0xffbb47:0x4a4640);powered.visible=false;}}:null;
  return {root,update,study,focus,walkFocus,setAspect,detail,kitView,kitStudy,sightline,plugView,frameParts,startDemo,rig};
}


// The wheel and binnacle are an illustration of the supplied front view.
// Reference pixels define the silhouette. All depths are illustrative.
function addWheel(T,parent,scalable) {
  const PI=Math.PI, tau=2*PI, V=T.Vector3;
  const group=(name,p=parent)=>{const g=new T.Group();g.name=name;p.add(g);return g};
  const dash=group('Driver · twin instruments'), wheel=group('SR · steering wheel');
  // Rotate about the hub so that the upper rim tips toward the windshield.
  wheel.position.set(875,-620,590);
  wheel.rotation.x=-.177;
  identifyPart(dash,'Instrument cluster');
  identifyPart(wheel,'Steering wheel');
  let partLabel='Instrument hood';
  const front=group('Wheel face',wheel);
  front.position.set(-875,620,0);
  const mat=(color,roughness=.52,metalness=.06,extra={})=>
    new T.MeshStandardMaterial({color,roughness,metalness,...extra});
  const ink=mat(0x090a0f,.65), rubber=mat(0x202127,.66), shell=mat(0x303036,.57);
  const black=mat(0x121319,.25,.21), silver=mat(0xe1dfd9,.29,.61);
  const edge=mat(0x999aa1,.3,.47), darkMetal=mat(0x484851,.36,.41);
  // Orange contrast thread, as on the rim and the gauge hood in the photos.
  const thread=mat(0xd07a54,.62,0,{emissive:0x3c1507,side:T.DoubleSide});
  const paddleInk=mat(0xd9dce2,.55,.05);
  const lit=color=>new T.MeshBasicMaterial({color});
  function paint(w,h,draw) {
    if(typeof document==='undefined')return new T.Texture();
    const el=document.createElement('canvas');el.width=w;el.height=h;
    draw(el.getContext('2d'),w,h,1);
    const m=new T.CanvasTexture(el);m.colorSpace=T.SRGBColorSpace;m.anisotropy=4;return m;
  }
  // Repaint only the fine type and scale marks, never the grain or leather.
  const lettering=(w,h,draw)=>scalable(paint(w,h,draw),draw,1.9);
  function label(c,s,x,y,size,color='#f7f9ff',font='bold') {
    c.fillStyle=color;c.font=font+' '+size+'px Arial, sans-serif';
    c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y);
  }
  function add(p,g,m,x=0,y=0,z=0) {
    const o=identifyPart(new T.Mesh(g,m),partLabel);o.position.set(x,-y,z);p.add(o);return o;
  }
  function disc(p,x,y,z,r,d,m,n=56) {
    const g=new T.CylinderGeometry(r,r,d,n);g.rotateX(PI/2);
    return add(p,g,m,x,y,z-d/2);
  }
  function ring(p,x,y,z,r,t,m,n=72) {
    return add(p,new T.TorusGeometry(r,t,8,n),m,x,y,z);
  }
  function curve(a,loop=false) {
    return new T.CatmullRomCurve3(a.map(([x,y,z=0])=>new V(x,-y,z)),loop);
  }
  function pipe(p,a,r,m,n=36,loop=false) {
    return add(p,new T.TubeGeometry(curve(a,loop),n,r,7,loop),m);
  }
  // Fillet each plan corner before beveling the extrusion.
  function plate(p,a,z,d,b,m,r=b*2) {
    const pts=a.map(([x,y])=>new T.Vector2(x,-y)),s=new T.Shape();
    pts.forEach((v,i)=>{
      const cut=q=>v.clone().lerp(q,Math.min(.43,r/v.distanceTo(q)));
      const before=cut(pts[(i+pts.length-1)%pts.length]),after=cut(pts[(i+1)%pts.length]);
      if(i)s.lineTo(before.x,before.y);else s.moveTo(before.x,before.y);
      s.quadraticCurveTo(v.x,v.y,after.x,after.y);
    });
    s.closePath();
    const g=new T.ExtrudeGeometry(s,{depth:d,bevelThickness:b,bevelSize:b,
       bevelSegments:2,curveSegments:3,steps:1});
    return add(p,g,m,0,0,z-d-b);
  }
  function surface(p,rows,cols,sample,m,rev=false) {
    const xyz=[],uv=[],idx=[];
    for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
      const k=i*(cols+1)+j, l=k+cols+1;
      const u=i/rows,v=j/cols;
      xyz.push(...sample(u,v,i,j));uv.push(u,v);
      if(i<rows && j<cols)idx.push(k,k+1,l,l,k+1,l+1);
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setIndex(rev?idx.reverse():idx);g.computeVertexNormals();
    return add(p,g,m);
  }
  // Stitches as thin flat strips lying on a surface: each entry is a start
  // point, an end point and the surface normal. Geometry stays sharp when
  // zoomed, where a thin texture line would blur away.
  function stitches(p,segments,width,m) {
    const pos=[],idx=[],s=new V();
    for(const [A,B,n] of segments){
      s.subVectors(B,A).cross(n).normalize().multiplyScalar(width/2);
      const j=pos.length/3;
      pos.push(A.x+s.x,A.y+s.y,A.z+s.z,A.x-s.x,A.y-s.y,A.z-s.z,
        B.x+s.x,B.y+s.y,B.z+s.z,B.x-s.x,B.y-s.y,B.z-s.z);
      idx.push(j,j+1,j+2,j+2,j+1,j+3);
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setIndex(idx);g.computeVertexNormals();
    return add(p,g,m);
  }
  // Recessed gauge housing, with an overhanging arc swept from the dash up
  // and forward, then back into the dark recess above the gauge wells.
  const brow=curve([[581,679],[502,419],[633,282],[774,200],[976,180],
    [1149,201],[1269,274],[1370,382],[1310,658]]);
  const inside=curve([[663,675],[610,491],[668,421],[768,368],[970,360],
    [1149,373],[1278,423],[1321,490],[1283,654]]);
  const arch=(u,f,z)=>brow.getPoint(u).lerp(inside.getPoint(u),f).setZ(z);
  // Roll the rear of the hood down into the padded dash. Stopping at z=7
  // left an open seam above the instruments in oblique cabin views.
  const folds=[[.05,-470,147],[.025,-259,43],[.01,-102,13],[.05,7,0],
    [-.02,89,0],[0,139,0],[.05,156,0],[.11,158,0],[.17,149,0],[.32,132,0],[.61,86,0],[1,38,0]];
  for(const [start,end,m] of [[0,8,shell],[8,11,rubber]]) {
    surface(dash,80,end-start,(u,v,i,j)=>{
      const [f,z,drop]=folds[j+start],point=arch(u,f,z);
      point.y-=drop*Math.sin(PI*u);
      return point.toArray();
    },m);
  }
  pipe(dash,Array.from({length:25},(_,i)=>{
    const q=arch(i/24,.075,156);return [q.x,-q.y,157];
  }),2.4,darkMetal,64);
  // Two rows of orange stitching run along the top of the hood, just behind
  // the rolled lip (front cabin photo). Spaced by arc length, lifted 1 unit.
  {
    const rows=[];
    for(const z of [121,131]){
      const f=-.02+.02*(z-89)/50,count=Math.round(brow.getLength()*.88/9.5);
      for(let i=0;i<count;i++){
        const at=k=>brow.getUtoTmapping(.06+.88*(i+k)/count);
        const a=arch(at(.1),f,z),b=arch(at(.8),f,z);
        const n=arch(at(.43),f-.02,z).sub(arch(at(.43),f,z)).normalize();
        rows.push([a.addScaledVector(n,1),b.addScaledVector(n,1),n]);
      }
    }
    stitches(dash,rows,2.1,thread);
  }
  partLabel=null;
  plate(dash,[[539,441],[724,340],[1152,335],[1357,452],[1308,699],[594,705]],40,245,6,ink,65);
  partLabel="Vehicle information display";
  plate(dash,[[740,464],[810,405],[1157,405],[1234,462],[1193,620],[778,620]],54,10,3,edge,22);
  plate(dash,[[759,474],[830,414],[1136,414],[1206,469],[1178,618],[797,618]],62,6,3,black,20);
  // v27: laid out as in the owner's cluster photo (7-inch display): clock and
  // outside temperature on top, blue rules, the car outline in the middle
  // (doors shut here; the photo showed a door warning) and the gear in a box
  // at the bottom centre. Odometer and range fields are left blank.
  const lcd=lettering(660,400,(c,w,h,scale)=>{
    c.scale(2,2);
    const bg=c.createLinearGradient(0,0,0,200);
    bg.addColorStop(0,'#121633');bg.addColorStop(.17,'#1a2048');bg.addColorStop(.19,'#0b0d1d');
    bg.addColorStop(1,'#04050f');
    c.fillStyle=bg;c.fillRect(0,0,330,200);
    c.shadowColor='#639dff';c.shadowBlur=4*scale;
    label(c,'2:41',120,18,16);label(c,'PM',143,20,8);
    label(c,'50°F',198,18,15);
    c.fillStyle='#b9c9f4';c.fillRect(86,10,1.4,16);c.fillRect(238,10,1.4,16);
    c.fillStyle='#3d66ee';c.fillRect(0,35,330,3);c.fillStyle='#a8c0ff';c.fillRect(0,40,330,1.1);
    c.fillStyle='#3d66ee';c.fillRect(0,158,330,3);c.fillStyle='#a8c0ff';c.fillRect(0,155,330,1.1);
    // Car seen from above, nose up.
    c.save();c.translate(162,98);c.shadowBlur=2*scale;
    const body=c.createLinearGradient(-15,0,15,0);
    body.addColorStop(0,'#8796b8');body.addColorStop(.5,'#dfe7fb');body.addColorStop(1,'#8796b8');
    c.fillStyle=body;c.beginPath();
    c.moveTo(-11,-38);c.quadraticCurveTo(0,-43,11,-38);c.quadraticCurveTo(15,-30,15,-18);
    c.lineTo(15,30);c.quadraticCurveTo(14,39,0,40);c.quadraticCurveTo(-14,39,-15,30);
    c.lineTo(-15,-18);c.quadraticCurveTo(-15,-30,-11,-38);c.fill();
    c.fillStyle='#2c3657';
    c.beginPath();c.moveTo(-11,-17);c.quadraticCurveTo(0,-22,11,-17);c.lineTo(9,-8);c.lineTo(-9,-8);c.fill();
    c.beginPath();c.moveTo(-9,20);c.lineTo(9,20);c.lineTo(11,27);c.quadraticCurveTo(0,30,-11,27);c.fill();
    c.fillStyle='#aab6d4';c.fillRect(-19,-12,4,4);c.fillRect(15,-12,4,4);
    c.restore();
    // Gear position, boxed, bottom centre.
    c.shadowBlur=3*scale;c.strokeStyle='#dfe7ff';c.lineWidth=1.6;c.strokeRect(152,166,20,22);
    label(c,'P',162,178,17);
  });
  // Instrument lighting follows the car's power (see power() below).
  const screenInk=new T.MeshBasicMaterial({map:lcd});
  add(dash,new T.PlaneGeometry(330,200),screenInk,821+165,520,65);
  // Air bag warning light, top centre of the cluster (position illustrative:
  // the manual only says it is in the meter; the photo shows lit lamps there):
  // a seated figure with the belt and the deployed bag in front.
  const srs=paint(128,128,c=>{
    c.fillStyle=c.strokeStyle='#fff';c.lineCap='round';c.lineJoin='round';
    c.beginPath();c.arc(48,24,12,0,tau);c.fill();
    c.lineWidth=13;c.beginPath();c.moveTo(42,46);c.lineTo(48,80);c.lineTo(84,84);c.lineTo(92,114);c.stroke();
    c.lineWidth=7;c.beginPath();c.moveTo(30,44);c.lineTo(36,98);c.stroke();
    c.beginPath();c.arc(92,52,22,0,tau);c.fill();
  });
  const srsInk=new T.MeshBasicMaterial({map:srs,transparent:true,depthWrite:false,color:0x2a2b30});
  partLabel="Instrument cluster";
  // A flush dead-front lens in the black face, like the lamps in the photo
  // (was a 17-unit box standing out of the face above the display).
  plate(dash,[[945,386],[967,386],[967,406],[945,406]],41.2,1,.3,black,2);
  const srsLamp=add(dash,new T.PlaneGeometry(17,17),srsInk,956,396,41.6);
  srsLamp.name='Air bag warning light';srsLamp.visible=false; // its place is not proven, so nothing is drawn there
  // v27: scales as in the owner's cluster photo: tachometer 0-8 (x1000) with
  // half-step ticks and a red band from 6.5; speedometer 0-140 mph in 20s
  // with 5 mph ticks and an inner km/h scale; small coolant (C-H) and fuel
  // (E-F, orange low end) gauges at the foot of each dial.
  function dial(x,r,tach) {
    const y=529, start=.83*PI, span=1.34*PI, max=tach?8:140;
    const major=tach?1:20, minor=tach?.5:5;
    const face=lettering(512,512,(c,w,h,scale)=>{
      c.translate(256,256);c.scale(2,2);
      const bg=c.createRadialGradient(0,0,4,0,0,126);
      bg.addColorStop(0,'#191925');bg.addColorStop(.64,'#0a0d19');bg.addColorStop(.9,'#1c1e2a');bg.addColorStop(1,'#05060a');
      c.fillStyle=bg;c.fillRect(-128,-128,256,256);
      const at=v=>start+span*v/max;
      if(tach){
        c.strokeStyle='#ff5b3a';c.lineWidth=6;c.lineCap='butt';
        c.beginPath();c.arc(0,0,118.5,at(6.5),at(8));c.stroke();
      }
      c.shadowColor='#9abbff';c.shadowBlur=3*scale;c.fillStyle='#eef7ff';
      for(let k=0;k*minor<=max+1e-6;k++){
        const v=k*minor,a=at(v),big=Math.abs(v/major-Math.round(v/major))<1e-6;
        const mid=!tach&&!big&&v%10===0;
        c.save();c.rotate(a);c.fillStyle='#eef7ff';
        if(big)c.fillRect(101,-1.6,20,4);else if(mid)c.fillRect(106,-1.2,15,3);else c.fillRect(111,-1,10,2.2);
        c.restore();
        if(big)label(c,String(Math.round(v)),85*Math.cos(a),85*Math.sin(a),tach?19:16);
      }
      // The inner metric scale shares the angle of the equivalent mph.
      if(!tach)for(let km=20;km<=220;km+=20){
        const a=at(km/1.609344);
        label(c,String(km),58*Math.cos(a),58*Math.sin(a),8,'#b6c8e8');
      }
      label(c,tach?'RPMx1000':'MPH',0,tach?-66:-70,8);
      if(!tach)label(c,'km/h',0,-44,7,'#b6c8e8');
      // Sub-gauge: a short arc below the hub with end letters and a needle.
      c.save();c.translate(0,64);
      c.strokeStyle='#e9f1ff';c.lineWidth=2.4;c.lineCap='round';
      c.beginPath();c.arc(0,0,24,.17*PI,.83*PI);c.stroke();
      if(!tach){c.strokeStyle='#ff7a2a';c.lineWidth=3.2;c.beginPath();c.arc(0,0,24,.72*PI,.83*PI);c.stroke();}
      for(let i=0;i<=4;i++){
        const a=(.17+.165*i)*PI;c.save();c.rotate(a);c.fillStyle='#e9f1ff';c.fillRect(19,-.8,5,1.6);c.restore();
      }
      label(c,tach?'C':'E',-27,6,8);label(c,tach?'H':'F',27,6,8);
      const n=(tach?.62:.5)*PI;
      c.strokeStyle='#f4f8ff';c.lineWidth=1.8;c.beginPath();c.moveTo(0,0);c.lineTo(21*Math.cos(n),21*Math.sin(n));c.stroke();
      c.restore();
      c.shadowBlur=0;
      const glint=c.createLinearGradient(0,-124,0,30);glint.addColorStop(0,'rgba(172,193,241,.16)');glint.addColorStop(1,'rgba(64,69,95,0)');
      c.fillStyle=glint;c.fillRect(-128,-128,256,256);
    });
    partLabel=tach?'Tachometer and coolant gauge':'Speedometer and fuel gauge';
    disc(dash,x,y,79,r+7,39,ink);
    ring(dash,x,y,82,r+1,4,edge);ring(dash,x,y,84,r-3,3,darkMetal);
    const faceInk=new T.MeshBasicMaterial({map:face});dials.push(faceInk);
    add(dash,new T.CircleGeometry(r-3,80),faceInk,x,y,85);
    // Both needles rest at zero: parked, engine not running.
    const angle=start;
    const dx=Math.cos(angle)*.94*r,dy=Math.sin(angle)*.94*r;
    plate(dash,[[x+8,y-8],[x+10,y+1],[x+dx,y+dy],[x+dx-1,y+dy-2]],93,3,.65,needleInk,1);
    disc(dash,x,y,99,13,13,black,24);ring(dash,x,y,98,12,1,darkMetal,24);
  }
  const dials=[],needleInk=lit(0xe8f7ff);
  dial(765,114,true);dial(1197,112,false);
  // Telescoping column and indicator stalks.
  partLabel="Steering column";
  const column=curve([[1001,685,19],[971,685,262],[894,656,485],[881,653,554]]);
  add(dash,new T.TubeGeometry(column,16,126,28,false),rubber);
  for(const dir of [-1,1]){
    partLabel=dir<0?'Left control stalk':'Right control stalk';
    const X=d=>922+dir*d;
    pipe(dash,[[922,686,329],[X(273),626,347],[X(485),573,375]],24,rubber,14);
    pipe(dash,[[X(393),596,364],[X(475),576,375],[X(503),569,380]],31,shell,10);
    const end=new T.SphereGeometry(1,20,12);
    end.scale(11,31,31);end.rotateZ(dir*.27);
    add(dash,end,shell,X(503),569,380);
    for(const q of [424,433,481]){
      const at=d=>[X(d),596-(d-393)*.245,364+(d-393)*.14];
      pipe(dash,[at(q),at(q+4)],32,black,3);
    }
    partLabel=dir<0?'Left shift paddle −':'Right shift paddle +';
    const off=dir<0?0:69;
    plate(front,[[495+off,590],[518+off,540],[572+off,560],[576+off,788],[537+off,797]].map(([x,y])=>[dir<0?x:1820-x,y]),-70,22,7,black,13);
    // Shift paddles: a pale "−" on the left one and "+" on the right one,
    // printed near the top where they show above the spokes.
    const [px,py,size]=dir<0?[541,567,15]:[1214,556,12];
    add(front,new T.BoxGeometry(size,3,1.2),paddleInk,px,py,-69.5);
    if(dir>0)add(front,new T.BoxGeometry(3,size,1.2),paddleInk,px,py,-69.5);
  }

  partLabel="Steering wheel rim";
  // A swept, varying grip section on a D-shaped centreline. Two rows of
  // saddle stitches follow the inside of the leather, even around the flats.
  let seed=820;
  function grain(c,w,h,base) {
    const pixels=c.createImageData(w,h);
    for(let i=0;i<pixels.data.length;i+=4) {
      seed=(1664525*seed+1013904223)>>>0;
      const a=base+(seed>>>27)-16;
      pixels.data.set([a,a+1,a+5,255],i);
    }
    c.putImageData(pixels,0,0);
  }
  const hide=paint(2048,256,(c,w,h)=>{
    grain(c,w,h,42);
    // Seam groove at 140 degrees round the grip (inner front face). The
    // orange thread itself is geometry (see below).
    c.fillStyle='#16141a';c.fillRect(0,155,w,2);
  });
  const leather=mat(0xffffff,.42,.045,{map:hide,bumpMap:hide,bumpScale:1.8});
  const hoop=curve([[857,155],[1063,199],[1238,316],[1323,462],[1355,629],
    [1311,875],[1165,1027],[1068,1054],[897,1074],[677,1087],[568,1030],
    [473,921],[393,773],[383,624],[409,488],[474,350],[640,211]],true);
  function grip(u,a,extra=0){
    u=(u+1)%1;
    const q=hoop.getPoint(u),t=hoop.getTangent(u);
    const side=Math.abs(t.y),thumb=Math.exp(-((q.y+532)**2)/6100)*side;
    const base=44+5*side+9*thumb, radius=base+extra;
    const R=radius*Math.cos(a)-7*thumb;
    return [q.x-t.y*R,q.y+t.x*R,(radius+6)*Math.sin(a)];
  }
  surface(front,204,26,(u,v)=>grip(u,tau*v),leather);
  for(const a of [2,5,11,15]){
    surface(front,4,26,(u,v)=>grip(a/17+.002*(u-.5),v*tau,1.6*Math.sin(PI*u)),ink);
  }
  // Orange baseball stitch all the way round the inner face of the rim,
  // straddling the seam groove in the leather (wheel photo): separate
  // V-shaped stitches about 5 mm apart, not one continuous zigzag.
  {
    const marks=[],N=Math.round(hoop.getLength()/14.5),a0=2.45,d=.1,h=.55/N;
    const on=(s,a,lift)=>new V(...grip(hoop.getUtoTmapping(s%1),a,lift));
    for(let k=0;k<N;k++){
      const s=k/N,n=on(s,a0,4).sub(on(s,a0,0)).normalize();
      for(const side of [-1,1])marks.push([on(s,a0+side*d,.9),on(s+h,a0,.9),n]);
    }
    stitches(front,marks,2.4,thread);
  }
  partLabel="Steering wheel spokes";
  // Sculpted bridge, polished outer border and recessed piano-black fascia.
  const bridge=[[415,683],[465,636],[502,623],[690,585],[1090,571],[1254,584],
    [1304,619],[1331,677],[1303,702],[1110,737],[1035,851],[984,1046],
    [825,1056],[763,866],[666,757],[453,756]];
  plate(front,bridge,-11,68,16,rubber,34);
  plate(front,[[446,731],[457,667],[498,625],[711,580],[1087,566],[1259,579],
    [1309,637],[1311,684],[1102,714],[1021,840],[971,1047],[835,1052],
    [775,848],[687,740]],15,24,5,silver,28);
  plate(front,[[446,719],[464,663],[501,629],[704,590],[1090,574],[1254,586],
    [1299,634],[1306,676],[1095,703],[997,840],[957,998],[847,1004],
    [800,843],[690,728]],22,9,4,black,22);
  // Uniform labelling across individual raised key tops. The UV coordinates
  // are projected from the same drawing as the key outlines.
  const keys=lettering(1792,384,(c,w,h)=>{
    c.scale(2,2);c.translate(-440,-550);
    const grad=c.createLinearGradient(0,570,0,720);
    grad.addColorStop(0,'#69696d');grad.addColorStop(1,'#303035');
    c.fillStyle=grad;c.fillRect(440,550,w/2,h/2);
    for(const [s,x,y,n=11] of [['+',519,638,16],['−',499,674,16],
      ['◀',554,650],['▶',642,645],['▲',600,627],['▼',597,675],['OK',600,650],
      ['I◀◀',509,710,9],['▶▶I',558,710,9],['↩',621,711,18],
      ['RES +',1163,595,10],['CANCEL',1167,618,9],['SET −',1174,644,10]]) label(c,s,x,y,n);
    // Bottom row of the right pad, drawn as in the wheel photo: cruise on/off
    // (a small speedometer), then voice (a head with sound arcs). The two
    // keys on the right of the cross carry no marking.
    c.strokeStyle='#f7f9ff';c.fillStyle='#f7f9ff';c.lineWidth=1.5;c.lineCap='round';
    c.beginPath();c.arc(1149,684,5.6,PI*.8,PI*2.2);c.stroke();
    c.beginPath();c.moveTo(1149,684);c.lineTo(1152.6,680.4);c.stroke();
    c.beginPath();c.arc(1204,674.5,2.6,0,PI*2);c.fill();
    c.beginPath();c.moveTo(1200,682.5);c.quadraticCurveTo(1204,676,1208,682.5);c.fill();
    for(const r of [3.5,6]){c.beginPath();c.arc(1207.5,675,r,-PI*.3,PI*.3);c.stroke();}
    // Volume key between + and −: an outlined speaker, box on the left and
    // the cone opening to the right (wheel photo; was a plain triangle).
    c.lineWidth=1.3;c.lineJoin='round';c.beginPath();
    for(const [x,y] of [[506.5,652.8],[509.6,652.8],[514.6,649.6],[514.6,661.4],[509.6,658.2],[506.5,658.2]])c.lineTo(x,y);
    c.closePath();c.stroke();
    c.beginPath();c.moveTo(509.6,652.8);c.lineTo(509.6,658.2);c.stroke();
    // Phone: a curved handset.
    c.save();c.translate(1250,668);c.rotate(-PI/4);
    c.lineWidth=2.4;c.beginPath();c.arc(0,0,6,PI*.2,PI*.8);c.stroke();
    for(const a of [PI*.2,PI*.8]){c.beginPath();c.ellipse(6*Math.cos(a),6*Math.sin(a),2.4,1.6,a+PI/2,0,2*PI);c.fill();}
    c.restore();
  });
  const keyMat=mat(0xffffff,.5,.05,{map:keys});
  function key(a,z=33) {
    // All buttons seat into the fascia, including the higher centre keys.
    const o=plate(front,a,z,z-23,1.45,keyMat,3);
    const {position,uv}=o.geometry.attributes;
    for(let i=0;i<position.count;i++)uv.setXY(i,(position.getX(i)-440)/896,1+(position.getY(i)+550)/192);
  }
  partLabel="Steering wheel controls";
  for(const a of [
    [[472,689],[498,630],[682,600],[681,693]],
    [[1102,579],[1252,585],[1285,650],[1109,673]]
  ])plate(front,a,26,5,2,ink,14);
  partLabel="Volume up";
  key([[507,632],[548,624],[535,643],[501,646]]);
  partLabel="Volume";
  key([[499,650],[533,647],[525,662],[492,663]]);
  partLabel="Volume down";
  key([[490,667],[524,666],[519,686],[480,686]]);
  partLabel="Up arrow";
  key([[554,623],[657,609],[621,635],[579,638]]);
  partLabel="Left arrow";
  key([[550,627],[575,641],[570,660],[525,678]]);
  partLabel="Right arrow";
  key([[663,611],[658,679],[625,659],[626,637]]);
  partLabel="Down arrow";
  key([[524,684],[574,664],[621,663],[655,685]]);
  partLabel="OK button";
  key([[581,641],[621,639],[619,659],[575,660]],38);
  partLabel="Previous track";
  key([[490,703],[533,702],[529,717],[484,717]]);
  partLabel="Next track";
  key([[539,702],[584,702],[582,718],[535,717]]);
  partLabel="Steering wheel Back button";
  key([[591,702],[651,703],[654,719],[590,718]]);
  partLabel="Cruise RES +";
  key([[1115,586],[1202,589],[1181,605],[1148,608]]);
  partLabel="Unmarked left control";
  key([[1109,587],[1145,612],[1148,631],[1118,656]]);
  partLabel="Unmarked right control";
  key([[1208,590],[1235,643],[1193,627],[1186,608]]);
  partLabel="Cruise SET −";
  key([[1120,662],[1152,635],[1189,632],[1234,647]]);
  partLabel="Cruise CANCEL";
  key([[1150,612],[1182,609],[1188,628],[1152,631]],38);
  // Far right: two blank keys stacked (owner's wheel photo shows a split
  // here; the places other trims use for driver-assist buttons).
  partLabel="Upper blank switch cover";
  key([[1215,589],[1249,591],[1263,618],[1228,619]]);
  partLabel="Lower blank switch cover";
  key([[1230,624],[1266,623],[1276,643],[1241,646]]);
  partLabel="Cruise control";
  key([[1122,676],[1175,670],[1178,689],[1123,696]]);
  partLabel="Voice control";
  key([[1182,669],[1222,664],[1226,682],[1185,688]]);
  partLabel="Steering wheel Phone button";
  key([[1228,663],[1267,657],[1272,676],[1232,681]]);

  partLabel="Horn pad";
  // Soft horn pad. Align each loft section to the central roundel while
  // allowing the outer shoulder to roll down into the asymmetric lower spoke.
  const pad=curve([[863,497],[953,515],[1052,556],[1086,623],[1076,721],
    [1024,815],[985,854],[947,905],[881,910],[813,864],[740,796],
    [691,705],[692,614],[754,539]],true);
  const cx=877,cy=652;
  const padSkin=paint(512,512,(c,w,h)=>{
    grain(c,w,h,56);
    for(const diff of [1,0]) {
      const color=diff?'#636164':'#201f25';
      label(c,'SRS',258,306+diff,16,color);
      label(c,'AIRBAG',258,326+diff,15,color);
      c.strokeStyle=color;c.lineWidth=1.6;
      for(const x of [122,382]){
        c.beginPath();c.moveTo(x,203+diff);c.lineTo(x+15,202+diff);
        c.lineTo(x+18,200+diff);c.lineTo(x+18,210+diff);c.lineTo(x+15,208+diff);
        c.lineTo(x,209+diff);c.closePath();c.stroke();
      }
    }
  });
  const padMat=mat(0xffffff,.64,0,{map:padSkin,bumpMap:padSkin,bumpScale:2.6});
  const shape=[[1,-55],[1,22],[.988,39],[.954,50],[.895,58],[.73,69],[.5,80],
    [.27,86],[.13,88],[.045,87],[0,85],[-.042,81],[-.105,74],[-.18,70],[-.42,69],[-1,69]];
  const cushion=surface(front,84,shape.length-1,(u,v,i,j)=>{
    const pt=pad.getPoint(u),dx=pt.x-cx,dy=pt.y+cy;
    const [f,z]=shape[j],k=Math.hypot(dx,dy),r=f>0?100+f*(k-100):100*(1+f);
    return [cx+dx*r/k,-cy+dy*r/k,z];
  },padMat);
  const {position,uv}=cushion.geometry.attributes;
  for(let i=0;i<position.count;i++)uv.setXY(i,(position.getX(i)-620)/512,1+(position.getY(i)+447)/512);
  // The badge has separate chromed shoulders, inner bevels and inset script.
  partLabel="Nissan emblem";
  const badge=group('Nissan · hub emblem',front);
  badge.position.set(cx,-cy,0);badge.rotation.z=.046;
  disc(badge,0,0,74,72,8,ink);
  disc(badge,0,0,75,54,6,rubber);
  ring(badge,0,0,76,63,7.2,silver);
  ring(badge,0,0,79,68,2.3,edge);
  ring(badge,0,0,79,56,1.8,silver);
  plate(badge,[[-78,-18],[78,-18],[78,18],[-78,18]],83,10,3,ink,6);
  const badgeMap=paint(640,144,c=>{
    c.scale(4,4);
    const grad=c.createLinearGradient(0,0,126,36);
    for(const [u,col] of [[0,'#e6e3dd'],[.3,'#fffdf5'],[.65,'#aaa9aa'],[.88,'#fffefa'],[1,'#c8c7c7']])grad.addColorStop(u,col);
    c.fillStyle=grad;c.fillRect(-20,-12,200,70);
    for(const d of [1,0]){
      c.save();c.translate(0,d);
      c.strokeStyle=d?'#faf7f2':'#323339';c.lineWidth=3.6;c.lineJoin='round';
      for(const path of [
        [[10,26],[10,10],[27,25],[27,9]],[[37,10],[37,26]],
        [[66,11],[47,11],[47,17],[65,18],[65,25],[46,25]],
        [[94,11],[75,11],[75,17],[93,18],[93,25],[74,25]],
        [[102,26],[111,11],[115,11],[125,26]],[[106,21],[120,21]],
        [[132,26],[132,10],[149,25],[149,9]]
      ]){
        c.beginPath();path.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();
      }
      c.restore();
    }
  });
  const bar=plate(badge,[[-77,-14],[77,-14],[77,14],[-77,14]],89,6,2.4,
    mat(0xffffff,.3,.25,{map:badgeMap}),4);
  const attr=bar.geometry.attributes;
  for(let i=0;i<attr.position.count;i++)
    attr.uv.setXY(i,.5+attr.position.getX(i)/160,.5+attr.position.getY(i)/36);
  // Instrument lighting. Dark with no power: unlit faces, blank screen.
  const dim=new T.Color(0x3e4148), white=new T.Color(0xffffff);
  wheel.userData.power=(on,airbag)=>{
    screenInk.color.setHex(on?0xffffff:0x07080b);
    for(const m of dials)m.color.copy(on?white:dim);
    needleInk.color.setHex(on?0xe8f7ff:0x8d939c);
    srsInk.color.setHex(airbag?0xff3b2f:0x2a2b30);
  };
  return wheel;
}

// SR passenger cell. Reference coordinates are in screen pixels, with depth
// estimated for the teaching view. These surfaces carry no installation data.
function addShell(T,parent) {
  const shell=new T.Group();
  shell.name='SR cabin';
  parent.add(shell);
  const V=(x,y,z)=>new T.Vector3(x,-y,z);
  const batches=new Map();
  const finish=(name,roughness,metalness=0)=>new T.MeshStandardMaterial({
    name,roughness,metalness,side:T.DoubleSide,vertexColors:true
  });
  const soft=finish('Grained soft touch',.71), plastic=finish('Graphite ABS',.49,.07),
        bright=finish('Satin brightwork',.29,.78), satin=finish('Brushed fascia',.43,.51),
        piano=finish('Gloss inserts',.24,.24),
        cloth=finish('Floor and headlining',.96), hide=finish('Seat bolsters',.47);
  const glass=new T.MeshBasicMaterial({name:'Windshield light',side:T.DoubleSide,
    vertexColors:true,toneMapped:false});
  // Repeat a tiny, deterministic grain tile. Coordinate projection includes
  // depth to keep the grain over the rolled dash edge and the seat shoulders.
  let seed=6291;
  const tile=new Uint8Array(128*128*4);
  for(let i=0;i<tile.length;i+=4){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    tile[i]=tile[i+1]=tile[i+2]=168+(seed>>>26);
    tile[i+3]=255;
  }
  const grain=new T.DataTexture(tile,128,128);
  grain.wrapS=grain.wrapT=T.RepeatWrapping;
  grain.magFilter=T.LinearFilter;grain.minFilter=T.LinearMipmapLinearFilter;
  grain.generateMipmaps=true;grain.needsUpdate=true;
  for(const m of [soft,cloth,hide])m.map=grain;
  // The footwells sit in permanent shade, away from the studio's reflected
  // strip lights. Use the actual nap texture with baked occlusion in this area.
  const carpet=new T.MeshBasicMaterial({name:'Shadowed charcoal pile',map:grain,
    vertexColors:true,side:T.DoubleSide,toneMapped:false});
  // Batch fixed components by finish.
  let partLabel;
  function emit(m,geo,colour){
    if(!batches.has(m))batches.set(m,{p:[],n:[],c:[],uv:[],i:[],picks:[]});
    const b=batches.get(m),offset=b.p.length/3;
    const p=geo.attributes.position,n=geo.attributes.normal,idx=geo.index;
    const cc=new T.Color();
    appendFaces(b.picks,b.i.length/3,(idx?.count??p.count)/3,partLabel);
    for(let j=0;j<p.count;j++){
      const x=p.getX(j),y=p.getY(j),z=p.getZ(j);
      b.p.push(x,y,z);b.n.push(n.getX(j),n.getY(j),n.getZ(j));
      cc.setHex(Array.isArray(colour)?colour[j]:colour);
      b.c.push(cc.r,cc.g,cc.b);b.uv.push((x+.32*z)/179,(y+.68*z)/179);
    }
    for(let j=0;j<(idx?idx.count:p.count);j++)b.i.push(offset+(idx?idx.getX(j):j));
    geo.dispose();
  }
  function loft(m,columns){
    const pos=[],col=[],idx=[],h=columns[0].length;
    for(const column of columns)for(const [x,y,z,c] of column){
      const j=col.length;
      pos.push(x,-y,z);col.push(c);
      if(j>=h&&j%h)idx.push(j-h-1,j-h,j,j-h-1,j,j-1);
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    geo.setIndex(idx);geo.computeVertexNormals();emit(m,geo,col);
  }
  function line(m,c,r,points,n=points.length*3){
    const path=new T.CatmullRomCurve3(points.map(p=>V(...p)));
    emit(m,new T.TubeGeometry(path,n,r,6,false),c);
  }
  function panel(m,c,z,points,r=4,d=8,b=2){
    const s=new T.Shape(),N=points.length;
    function edge(p,q){
      const f=Math.min(.47,r/Math.hypot(q[0]-p[0],q[1]-p[1]));
      return [p[0]+(q[0]-p[0])*f,-p[1]-(q[1]-p[1])*f];
    }
    points.forEach((p,i)=>{
      const a=edge(p,points[(i+N-1)%N]);
      if(!i)s.moveTo(...a);else s.lineTo(...a);
      s.quadraticCurveTo(p[0],-p[1],...edge(p,points[(i+1)%N]));
    });
    s.closePath();
    const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:b>0,
      bevelThickness:b,bevelSize:b,bevelSegments:2,curveSegments:3});
    g.translate(0,0,z-d-b);emit(m,g,c);
  }
  function pad(m,c,x,y,z,w,h,r,b,d){
    panel(m,c,z,[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],r,d,b);
  }
  const cut=0x08090e, coal=0x19191f, edge=0x37373c, silver=0xc8c9ca;
  partLabel="Windshield";
  // Daylight through the windshield, black frit and the pale A-pillar rolls.
  // v27: neutral daylight as in the cabin photos (bright, colourless glass).
  // The former cyan and violet streaks were not in any photo.
  loft(glass,[-2600,30,860,1700,2650,3600,5700].map(x=>[
    [x,-2700,-1180,0x2b2e31],[x,-450,-745,0x63676a],
    [x,-85,-668,0x9ea2a4],[x,80,-611,0xc3c6c7],[x,270,-575,0xdcdedd],
    [x,580,-539,0xa3a6a7]
  ]));
  // The dark dash top mirrored faintly in the lower glass, as photographed.
  loft(glass,[-2600,400,1850,3300,5700].map(x=>[
    [x,150,-592,0xd3d5d5],[x,205,-583,0xb9bcbd],[x,236,-578,0xa9acad]
  ]));
  loft(plastic,[-2600,400,1850,3300,5700].map(x=>[
    [x,228+Math.abs(x-1850)*.006,-531,0x474747],[x,236+Math.abs(x-1850)*.006,-526,cut],
    [x,320,-522,cut],[x,4000,-1150,cut]
  ]));
  for(const side of [1,-1]){
    partLabel="Dashboard side trim";
    const X=x=>side===1?x:3700-x;
    // Continuous side return beneath the pillar. It wraps inside the
    // weather seal and under both vent pods, including on wider screens.
    loft(soft,[[-1100,17,455],[-260,143,145],[0,214,48],[106,238,-71],[181,228,-148],
      [267,224,-215],[337,232,-302],[433,242,-381],[575,252,-402]].map(([x,y,z])=>[
      [X(x),y,z-96,cut],[X(x),y+52,z-42,coal],[X(x),y+114,z-27,0x25262b],
      [X(x),y+170,z-18,0x25262c],[X(x-34),520,z,0x1e1f24],
      [X(x-49),637,z,0x15151c],[X(x-49),870,z-11,0x101116],
      [X(x-93),1250,z-51,cut],[X(x-200),1900,z-85,cut]
    ]));
    loft(plastic,[[72,570,-30],[116,495,-53],[180,438,-83],[253,386,-102],
      [314,365,-136],[370,341,-179],[452,310,-292]].map(([x,y,z])=>[
      [X(x-56),y-29,z-106,cut],[X(x-7),y-2,z-19,0x202025],
      [X(x),y,z,0x323237],[X(x+15),y+19,z-4,0x45454a],
      [X(x+71),y+61,z-49,0x414248],[X(x+136),y+109,z-151,0x24252b]
    ]));
    partLabel=side===1?'Left A-pillar trim':'Right A-pillar trim';
    loft(cloth,[[-750,-440,225],[-150,-80,100],[32,42,0],[150,118,-105],
      [225,157,-177],[267,189,-233],[288,221,-304],[305,283,-367],[347,336,-400]]
      .map(([y,x,z])=>[[-290,-4,cut],[-164,41,0x4a4644],[-93,53,0x817e79],
        [-42,41,0xbcb6a9],[-16,18,0xdad4c5],[0,-25,0xe4dfd3],
        [5,-54,0x2e2d2d],[11,-120,coal],[20,-240,cut]].map(([u,v,c])=>[X(x+u),y,z+v,c])));
    partLabel=side===1?'Driver door trim':'Passenger door trim';
    // Upper door, triangular mirror sail and weather seal.
    loft(soft,[[-800,90,1490],[-295,259,790],[-120,327,450],[40,333,255],
      [130,309,110],[208,307,-25],[277,322,-122],[305,363,-180]]
      .map(([x,y,z])=>[[x,y-47,z-129,cut],[x,y-6,z-41,0x45454a],[x,y,z,0x777779],
        [x-14,y+12,z+17,0x777578],[x-49,y+68,z+41,0x4c4b4d],
        [x-118,y+208,z+56,0x313035],[x-157,682,z+65,0x1a191f],
        [x-149,692,z+68,edge],[x-151,704,z+57,cut],[x-152,738,z+70,0x37373c],
        [x-151,890,z+60,coal],[x-126,985,z+50,0x101014],[x-73,1730,z+68,cut],
        [x-133,2800,z+124,cut]].map(([a,b,f,c])=>[X(a),b,f,c])));
    partLabel="Front door corner trim";
    loft(plastic,[[-190,-385,437],[-30,-51,300],[65,135,160],[150,259,-15],[216,305,-68]]
      .map(([x,y,z])=>[[x,y,z-117,cut],[x,y,z,0x242428],[x,y+(325-y)*.53,z+32,coal],
        [x,321,z+18,0x101015],[x,413,z-91,cut]].map(([a,b,f,c])=>[X(a),b,f,c])));
    partLabel="Door weather seal";
    line(plastic,cut,8,[[X(202),306,-69],[X(278),323,-115],[X(303),373,-139],[X(180),461,-68],
      [X(89),588,19],[X(144),704,39],[X(142),845,62]]);
  }
  partLabel="Dashboard top";
  // Moulded instrument pad. The front section ducks behind the removable fascia.
  const stations=[
    [193,501,-98],[241,462,-111],[300,418,-133],[361,389,-151],[462,378,-157],
    [740,374,-170],[982,377,-181],[1200,383,-198],[1430,383,-205],[1845,378,-212],
    [2220,380,-207],[2510,378,-200],[2680,377,-187],[3000,366,-153],
    [3260,357,-142],[3370,369,-140],[3520,450,-93]
  ];
  // Black soft-touch, as in the cabin photos; the lighter rows only shape the roll.
  loft(soft,stations.map(([x,y,z])=>{
    const taper=Math.max(0,415-x, x-3290),q=Math.abs(x-1660)/1500;
    return [[x+taper*(x<1500?1:-1),239+15*q,-501,0x1f1f23],
      [x+taper*(x<1500?.9:-.9),248+17*q,-475,0x2c2b2f],
      [x+taper*(x<1500?.56:-.56),266+28*q,-427,0x323135],
      [x+taper*(x<1500?.28:-.28),283+43*q,-395,0x343337],
      [x,y-34,z-83,0x363539],[x,y-9,z-31,0x38373b],[x,y+11,z-9,0x323135],
      [x,y+34,z,0x29282c],[x,Math.max(y+35,471-10*q),z-1,0x252428],
      [x,Math.max(y+40,488-10*q),z-6,0x1d1c20],[x,Math.max(y+49,495-10*q),z-18,cut],
      [x,566,z-21,coal],[x,625,z-90,cut]];
  }));
  // The instrument pad is one molded skin. The former unattached tubes
  // above the radio did not follow its contour and resembled loose wires.
  partLabel="Lower dashboard";
  // Lower dash and knee bolsters. Keep a continuous dark back behind the
  // climate controls and the tunnel, even during an oblique inspection.
  loft(soft,[[117,628,4],[159,641,-23],[225,649,-49],[430,666,-85],
    [750,700,-138],[1000,748,-184],[1190,810,-193],[1380,891,-208],
    [1510,937,-211],[1854,940,-220],[2186,928,-207],[2290,890,-202],
    [2370,815,-197],[2482,764,-193],[2672,742,-183],[2910,723,-131],
    [3190,704,-115],[3390,687,-71],[3530,641,-37],[3600,625,8]]
    .map(([x,y,z])=>[
      [x,462,z-129,0x1c1b20],[x,490,z-85,coal],[x,563,z-54,cut],
      [x,y-97,z-49,0x0b0b11],[x,y-62,z-37,0x2a292f],
      [x,y-26,z-19,0x444349],[x,y-6,z-7,0x414146],
      [x,y+22,z,0x2d2c33],[x,y+65,z,0x212128],[x,y+118,z-6,0x19191f],
      [x,Math.max(1020,y+130),z-38,0x141418],[x,1130,z-122,cut],[x,1220,z-290,cut]
    ]));
  partLabel="Dashboard trim";
  // Satin wings have a rolled outer lip and a second, slimmer bright strip.
  // At the inboard ends these overlap the factory bezel from the back.
  for(const side of [1,-1]){
    const X=x=>side===1?x:3708-x;
    const taper=side===1?
      [[129,480,33,-18],[176,481,34,-27],[360,485,35,-40],[540,490,39,-43],
       [860,498,57,-33],[1100,505,72,-9],[1160,506,79,-4],[1190,506,80,-3],[1226,506,80,-3]]:
      [[129,440,34,-19],[176,445,35,-23],[354,450,41,-39],[565,462,44,-49],
       [800,473,48,-46],[1020,484,53,-26],[1120,497,69,-10],[1178,505,78,-4],[1200,506,80,-3],[1226,506,80,-3]];
    loft(plastic,taper.map(([x,y,w,z])=>[
      [X(x+32),y-5,z-192,0x27272c],[X(x+29),y-5,z-20,0x313035],
      [X(x+27),y,z-9,cut],[X(x),y+w+7,z-8,cut],[X(x-17),y+w+37,z-15,cut],
      [X(x-35),y+w+43,z-32,0x111017],[X(x-37),y+w+72,z-114,cut],
      [X(x-38),y+w+96,z-217,cut]
    ]));
    loft(satin,taper.map(([x,y,w,z])=>{
      const a=Math.min(1,Math.max(0,(1170-x)/560));
      // Silver lip along the top, black face below (bezel wings in the photos).
      return [[X(x+25*a),y-1,z-16,0x44454b],[X(x+24*a),y-1,z-3,0xb0b1b2],
        [X(x+23*a),y,z,0xc7c8cb],[X(x+22*a),y+3,z+.36,0x3a3b3f],
        [X(x+11*a),y+w*.58,z+.42,0x222327],[X(x),y+w-2,z+.28,0x212226],
        [X(x),y+w,z-1,0x1e1f23],[X(x),y+w+1,z-7,0x18181c]];
    }));
    loft(bright,taper.map(([x,y,w,z])=>{
      const a=Math.min(1,Math.max(0,(1180-x)/280));
      return [[X(x-2*a),y+w+5*a,z-10,edge],[X(x-3*a),y+w+1+5*a,z-4,silver],
        [X(x-5*a),y+w+2+5*a,z-4,0xe6e6e6],[X(x-10*a),y+w+9+9*a,z-4,silver],
        [X(x-11*a),y+w+11+9*a,z-7,0x8d8d92],[X(x-14*a),y+w+12+9*a,z-16,edge]];
    }));
    partLabel=side===1?'Driver side air vent':'Passenger side air vent';
    // Slim outer vents, with the black directional vanes recessed under
    // the bright strip. Passenger-side outlet continues beyond the crop.
    const yy=side===1?0:-34,vent=(points)=>points.map(([x,y])=>[X(x),y+yy]);
    panel(plastic,coal,9,vent([[127,540],[472,552],[492,685],[149,672],[100,604]]),19,101,5);
    panel(piano,cut,14,vent([[137,551],[461,560],[474,675],[158,664],[112,603]]),11,7,3);
    panel(plastic,0x050509,16,vent([[142,558],[453,566],[464,668],[160,658],[121,603]]),8,5,2);
    for(let i=0;i<5;i++){
      const x=189+i*51;
      panel(plastic,0x17171c,20,vent([[x,561],[x+6,562],[x+13,660],[x+6,660]]),2,3,.8);
    }
    [574,606,638].forEach((y,i)=>{
      const x=[138,126,146][i];
      panel(plastic,0x242429,29,vent([[x,y],[458,y+11],[458,y+16],[x+2,y+5]]),2,10,1);
      line(plastic,0x414147,.9,[[X(x),y+yy,30],[X(458),y+yy+11,30]],1);
    });
    panel(plastic,0x404045,27,vent([[248,589],[267,590],[267,654],[247,653]]),3,6,1);
    partLabel=side===1?'Driver side vent tab':'Passenger side vent tab';
    panel(piano,coal,41,vent([[279,604],[362,607],[363,619],[279,616]]),9,12,3);
    line(bright,silver,1.5,[[X(288),606+yy,44],[X(352),608+yy,44]],1);
  }
  partLabel="Glove box";
  // Glove box lid and its recessed pull.
  const lid=[[2303,900,-175],[2353,874,-161],[2450,849,-148],[2560,838,-139],
    [2780,818,-129],[3100,792,-108],[3270,783,-104],[3360,783,-95]];
  loft(soft,lid.map(([x,y,z])=>[
    [x,y-5,z-52,cut],[x,y-5,z-8,cut],[x,y-4,z,0x46454a],
    [x,y,z,cut],[x,y+3,z-5,cut],[x,y+6,z,0x222127],
    [x,y+19,z+3,0x201f24],[x,980,z-2,0x19191e],
    [x,1093,z-37,0x101015],[x,1150,z-142,cut]
  ]));
  pad(plastic,cut,2398,960,-117,167,51,14,3,28);
  partLabel="Glove box handle";
  pad(plastic,0x1b1a20,2404,964,-108,153,33,9,2,9);
  line(plastic,0x36353a,2,[[2409,994,-106],[2464,993,-106],[2550,988,-106]]);
  partLabel="Instrument switch panel";
  // Switch bank below the left outlet, as photographed: narrow blank end caps,
  // trunk release, instrument brightness − / +, then TRIP RESET.
  pad(soft,0x2b2b30,179,697,-7,312,88,18,7,48);
  pad(plastic,cut,206,709,1,261,59,9,4,9);
  for(const [x,w,c] of [[209,5,0x1d1d22],[220,65,0x2a2a30],[291,94,0x2a2a30],
    [391,62,0x2a2a30],[459,5,0x1d1d22]]){
    partLabel=x===220?'Trunk release':x===291?'Instrument brightness':x===391?'Trip reset':'Switch panel trim';
    pad(plastic,c,x,714,7,w,49,3,1.2,10);
  }
  if(typeof document!=='undefined'){
    // Printed legends: one cut-out decal just proud of the key faces.
    const art=document.createElement('canvas');art.width=1024;art.height=232;
    const c=art.getContext('2d'),u=x=>(x-206)*1024/261,ink='#eef0f3';
    const PI=Math.PI,PI2=2*Math.PI;
    c.fillStyle=c.strokeStyle=ink;c.lineCap=c.lineJoin='round';
    // Trunk release: a sedan side view with the lid raised.
    c.save();c.translate(u(252.5),118);c.lineWidth=6;c.beginPath();
    for(const [x,y] of [[-42,12],[-42,1],[-22,-2],[-12,-15],[12,-15],[20,-3],[40,-3],[42,12]])c.lineTo(x,y);
    c.closePath();c.fill();
    c.beginPath();c.moveTo(22,-7);c.lineTo(44,-21);c.stroke();
    c.globalCompositeOperation='destination-out';
    for(const x of [-26,26]){c.beginPath();c.arc(x,12,10,0,PI2);c.fill();}
    c.globalCompositeOperation='source-over';
    for(const x of [-26,26]){c.beginPath();c.arc(x,12,6,0,PI2);c.fill();}
    c.restore();
    // Brightness: − and + in shallow dimples, a dial arc with a small sun.
    for(const x of [313,365]){c.fillStyle='#1f1f24';c.beginPath();c.arc(u(x),121,30,0,PI2);c.fill();}
    c.fillStyle=ink;c.fillRect(u(313)-14,118,28,6);c.fillRect(u(365)-14,118,28,6);c.fillRect(u(365)-3,107,6,28);
    c.lineWidth=5;c.beginPath();c.arc(u(338),124,17,PI*.55,PI*1.75);c.stroke();
    c.beginPath();c.moveTo(u(338),124);c.lineTo(u(338)+10,114);c.stroke();
    c.beginPath();c.arc(u(343)+4,103,6,0,PI2);c.fill();
    c.lineWidth=3;
    for(let k=0;k<8;k++){const a=k*PI/4,x0=u(343)+4,y0=103;
      c.beginPath();c.moveTo(x0+10*Math.cos(a),y0+10*Math.sin(a));c.lineTo(x0+14*Math.cos(a),y0+14*Math.sin(a));c.stroke();}
    c.font='bold 36px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';
    c.fillText('TRIP',u(422),101);c.fillText('RESET',u(422),138);
    const map=new T.CanvasTexture(art);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
    const legend=new T.Mesh(new T.PlaneGeometry(261,59),new T.MeshBasicMaterial({
      map,alphaTest:.4,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));
    legend.name='Switch bank legends';legend.position.set(336.5,-738.5,7.25);
    identifyPart(legend,false);
    shell.add(legend);
  }
  partLabel="Driver door armrest";
  // Driver's armrest and mirror/window controls.
  panel(soft,0x232328,407,[[-532,814],[148,957],[183,1031],[-86,1612],[-512,1424]],35,388,18);
  panel(bright,0xadadac,420,[[-511,831],[122,962],[-151,1395],[-512,1288]],32,19,4);
  panel(piano,0x111115,426,[[-509,838],[98,957],[-156,1362],[-505,1282]],23,12,3);
  partLabel="Door switches";
  for(let i=0;i<3;i++){
    const x=-22+i*36,y=934+i*7;
    panel(plastic,edge,437,[[x,y],[x+26,y+5],[x+13,y+21],[x-13,y+16]],4,11,1);
    line(plastic,silver,1.3,[[x-2,y+7,438],[x+5,y+9,438]],1);
  }
  partLabel="Mirror control";
  for(const [w,h,z,c] of [[38,19,429,0x77777b],[34,16,435,0x23232a]]){
    const g=new T.SphereGeometry(1,22,10);
    g.scale(w,h,7);g.translate(15,-977,z);emit(plastic,g,c);
  }
  for(let i=0;i<4;i++){
    const a=Math.PI*i/2,x=15+24*Math.cos(a),y=977+10*Math.sin(a);
    line(plastic,silver,1.4,[[x-1,y,441],[x+1,y,441]],1);
  }
  partLabel="Window switch";
  panel(plastic,edge,445,[[-75,1006],[15,1021],[4,1068],[-86,1051]],9,19,4);
  line(bright,silver,2,[[-68,1014,446],[3,1026,446]],1);
  partLabel="Footwell carpet";
  // The driver's fixed left foot support is a rise in the carpet itself.
  // Fade it into the sidewall, toe board and mat with shared vertices.
  loft(carpet,[[-1700,0],[62,0],[181,23],[325,-14],[455,-22,25],[570,-31,66],
    [662,-36,81],[728,-39,78],[788,-42,45],[859,-45,7],[960,-50],[1300,-18],
    [1460,0],[1840,39],[2210,0],[2550,-24],[2900,-51],[3480,-13],[3890,0],[5300,0]]
    .map(([x,y,lift=0])=>[
      [x,595,-453,cut],[x,906,-434,0x09090f],
      [x,1120+y,-318+lift*.45,lift?0x111116:0x0d0d12],
      [x,1230+y,-234+lift,lift>50?0x1c1c21:lift?0x14141a:0x101015],
      [x,1300+y,-180+lift*.55,lift>50?0x19191e:0x111116],
      [x,1380+y,-60,0x141419],[x,1465+y,68,0x141419],
      [x,1720+y,383,0x141418],[x,2040+y,752,cut],[x,3100,1460,cut]
    ]));
  for(const [x,y] of [[502,0],[2445,-75]]){
    partLabel=x===502?'Driver floor mat':'Passenger floor mat';
    loft(carpet,[[0,162],[41,68],[115,9],[204,0],[490,-14],[714,-12],[740,109],
      [768,130],[842,141],[891,146]].map(([u,v])=>[
        [x+u,y+1319+v,-164+v*1.52,0x0c0b10],
        [x+u,y+1325+v,-86+v*1.52,0x24262a],
        [x+u,y+1347+v,-49+v*1.52,0x1d1e21],
        [x+u,y+1598,296,0x1b1d21],[x+u,y+1840,616,0x121317]
      ]));
    for(let i=0;i<52;i++){
      const a=x+125+i*11;
      line(carpet,0x674038,.96,[[a,y+1333-i*.39,-61-i*.51],[a+6.3,y+1333-i*.39,-61-i*.51]],1);
    }
  }
  partLabel="Driver floor mat";
  // The flat heel insert follows the incline of the driver's mat.
  loft(carpet,[[876,54],[898,23],[931,9],[1009,3],[1221,0],[1304,6],[1339,24],[1358,53]]
    .map(([x,y])=>[
      [x,1490+y,130+y*1.35,cut],[x,1494+y,162+y*1.35,0x242529],
      [x,1497+y,166+y*1.35,0x111215],[x,1575,274,0x151619],
      [x,1669,396,0x0d0e11],[x,1718,440,cut]
    ]));
  // The two operating pedals extend from under the knee trim. Keep the
  // relief on each face embedded in the rubber when seen at an angle.
  partLabel="Brake pedal";
  line(carpet,0x17161a,15,[[1170,932,-239],[1168,1049,-153],[1141,1150,-107],[1138,1201,-85]],12);
  partLabel="Accelerator pedal";
  line(carpet,0x15151b,10,[[1352,935,-250],[1361,1044,-160],[1360,1160,-111]],10);
  partLabel="Brake pedal";
  pad(carpet,0x303031,1067,1163,-57,133,74,9,5,38);
  for(let i=0;i<5;i++)line(carpet,0x424244,2.7,
    [[1078+i*19,1225,-56],[1104+i*19,1177,-56]],1);
  partLabel="Accelerator pedal";
  panel(carpet,0x2b2b2d,-61,[[1332,1133],[1389,1131],[1386,1243],[1341,1253]],12,84,4);
  for(let i=0;i<4;i++){
    const x=1344+i*11;
    line(carpet,0x3b3b3e,2,[[x,1150,-60],[x+4,1231,-60]],1);
  }
  partLabel="Center console side trim";
  // Side walls of the tunnel, shaded under the console rails.
  loft(carpet,[[1355,-139,0x131217],[1420,-115,0x1b191f],[1580,-95,0x212028],
    [1840,-104,0x18171b],[2025,-112,0x1d1c22],[2180,-122,0x151418],[2222,-176,0x101015]]
    .map(([x,z,c])=>[
      [x,974,z-96,cut],[x+31,1100,z,0x121116],[x+89,1305,z+148,c],
      [x+176,1520,z+(x>=1840?315:402),c],[x+269,1750,z+(x>=1840?488:681),c],[x+386,2070,z+886,0x131217],
      [x+461,2400,z+1097,cut]
    ]));
  // Continuous return from the stitched rails into the shaded carpet.
  for(const side of [-1,1]){
    const rail=side<0?[[1441,975,-69],[1472,1008,55],[1512,1059,166],
      [1557,1146,216],[1595,1252,269],[1653,1394,372],[1725,1557,531],
      [1794,1728,802],[1841,1846,1008],[1900,2080,1096]]:
      [[2048,964,-72],[2019,1001,130],[2061,1060,185],[2103,1167,239],
      [2195,1282,322],[2299,1415,425],[2390,1539,509],[2500,1671,637],
      [2578,1819,1009],[2700,2060,1096]];
    loft(carpet,rail.map(([x,y,z])=>[
      [x-side*20,y,z-39,0x121317],[x+side*14,y,z-16,0x28292e],
      [x+side*32,y+4,z-28,0x34353a],[x+side*59,y+24,z-64,0x292a2e],
      [x+side*96,y+67,z-114,0x1d1d21],[x+side*126,y+124,z-218,0x15161b],
      [x+side*145,y+193,z-339,0x101115],[x+side*150,y+260,z-601,cut]
    ]));
  }
  // Curved seat cushions, with raised side bolsters and contrast stitching.
  for(const [origin,top,depth] of [[225,1702,655],[2343,1618,589]]){
    partLabel=origin===225?'Driver seat':'Passenger seat';
    const shape=[[0,315,-130],[17,228,-59],[68,176,-23],[117,143,-5],
      [149,121,3],[171,111,7],[176,113,-6],[181,107,9],[214,93,23],
      [350,64,45],[584,25,59],[800,6,71],[972,3,82],[1094,10,89],
      [1156,19,91],[1161,23,78],[1167,21,84],[1193,27,89],
      [1247,54,77],[1296,90,56],[1340,141,27],[1378,228,-17],[1394,288,-106]];
    loft(hide,shape.map(([x,y,z],i)=>{
      const X=origin+x,Y=top+y,Z=depth+z;
      const seam=i===6||i===15;
      // v27: black leather, as in the cabin photos (was mid grey).
      return [[X,Y+255,Z-365,cut],[X,Y+74,Z-226,0x111114],
        [X,Y+19,Z-127,0x1c1c1f],[X,Y+3,Z-71,seam?cut:0x2d2d30],
        [X,Y,Z-41,seam?cut:0x353538],[X,Y+9,Z,seam?cut:0x2f2f32],
        [X,Y+46,Z+57,seam?cut:0x262629],[X,Y+116,Z+119,seam?cut:0x1d1d21],
        [X,Y+259,Z+225,seam?cut:0x1c1c20],[X,Y+702,Z+549,coal],
        [X,Y+1190,Z+718,cut]];
    }));
    for(let i=0;i<22;i++){
      const t=i/22;
      line(hide,0xa85d40,1.2,[[origin+1176,top+31+234*t,depth+89+225*t],
        [origin+1176,top+37+234*t,depth+94+225*t]],1);
    }
  }
  for(const [m,b] of batches){
    const g=new T.BufferGeometry();
    for(const [name,data,size] of [['position',b.p,3],['normal',b.n,3],['color',b.c,3],['uv',b.uv,2]])
      g.setAttribute(name,new T.Float32BufferAttribute(data,size));
    g.setIndex(b.i);
    const mesh=new T.Mesh(g,m);
    mesh.name=m.name;
    indexParts(mesh,b.picks);
    shell.add(mesh);
  }
  return shell;
}

function addConsole(T, parent) {
  const assembly = new T.Group();
  assembly.name = 'Altima SR center console';
  parent.add(assembly);
  const part = (name) => {
    const group = new T.Group();
    group.name = name;
    assembly.add(group);
    return group;
  };
  const tunnel = part('Center tunnel and forward storage');
  const rails = part('Stitched console bolsters');
  const shift = part('Engine start and automatic CVT selector');
  const wells = part('Twin cup wells');
  const rest = part('Padded center armrest');
  identifyPart(assembly,'Center console');
  identifyPart(rails,'Console side trim');
  identifyPart(shift,'Gear selector');
  identifyPart(wells,'Cup holders');
  identifyPart(rest,'Center armrest');
  let partLabel;

  const canvasTexture = (w, h, draw) => {
    if(typeof document==='undefined')return new T.Texture();
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const context = canvas.getContext('2d');
    draw(context);
    const texture = new T.CanvasTexture(canvas);
    texture.anisotropy = 4;
    return texture;
  };
  const grain = canvasTexture(128, 128, (c) => {
    let state = 88471;
    const random = () => {
      state = (Math.imul(1664525, state) + 1013904223) >>> 0;
      return state / 4294967296;
    };
    c.fillStyle = '#777';
    c.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 5800; i++) {
      const value = 98 + Math.round(random() * 53);
      c.fillStyle = `rgb(${value},${value},${value})`;
      c.beginPath();
      c.ellipse(random() * 128, random() * 128, .48 + random(), .28 + random() * .45, random() * Math.PI, 0, 2 * Math.PI);
      c.fill();
    }
  });
  grain.wrapS = grain.wrapT = T.RepeatWrapping;
  const paint = (color, roughness, metalness = 0, bumpScale = 0) => new T.MeshStandardMaterial({
    color, roughness, metalness, ...(bumpScale ? {bumpMap: grain, bumpScale:bumpScale*.095} : {})
  });
  const shell = paint(0x252426, .74, .03, .6);
  // The cabin photos show dark leather with a broad, subdued sheen.
  const rail = paint(0x2a2929, .57, .03, .85);
  const hide = paint(0x302e2e, .53, .035, .95);
  const bootSkin = paint(0x333131, .54, 0, .71);
  bootSkin.userData.recess=true;
  const shade = paint(0x121215, .81);
  const rubber = paint(0x2a2828, .86, 0, 1.2);
  const gloss = paint(0x171718, .27, .1);
  const steel = paint(0xabadad, .35, .45);
  const bright = paint(0xd3d3d2, .32, .51);
  const edge = paint(0x6f7070, .43, .35);
  const seam = paint(0x1e1716, .85);
  const stitch = paint(0xc47d65, .73);
  const socket = paint(0x6e6a65, .39, .39);

  const interpolate = (a, b, t) => a + (b - a) * t;
  const roundPath = (corners, cut = .2, segments = 5) => {
    const path = [];
    for (let i = 0; i < corners.length; i++) {
      const a = corners[(i + corners.length - 1) % corners.length];
      const b = corners[i], d = corners[(i + 1) % corners.length];
      const start = b.map((v, j) => interpolate(v, a[j], cut));
      const end = b.map((v, j) => interpolate(v, d[j], cut));
      for (let j = 0; j <= segments; j++) {
        const t = j / segments;
        path.push(b.map((v, k) => (1 - t) ** 2 * start[k] + 2 * t * (1 - t) * v + t ** 2 * end[k]));
      }
    }
    return path;
  };
  const ellipse = (x, y, rx, ry, n = 48) => Array.from({length:n}, (_, i) => {
    const a = i / n * 2 * Math.PI;
    return [x + Math.cos(a) * rx, y + Math.sin(a) * ry];
  });
  const profile = (path, {x, y, scale = 1, z, offset = 0, moveX = 0, moveY = 0}) => {
    return path.map(([px, py]) => {
      const u = x + (px - x) * scale + moveX;
      const v = y + (py - y) * scale + moveY;
      return [u, v, (typeof z === 'number' ? z : z(u, v)) + offset];
    });
  };
  const geometry = (g, name, mat, points, index, customUv) => {
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(points.flatMap(([x, y, z]) => [x, -y, z]), 3));
    geo.setAttribute('uv', new T.Float32BufferAttribute(points.flatMap((p) => customUv ? customUv(p) : [p[0] / 145, -p[1] / 145]), 2));
    geo.setIndex(index);
    geo.computeVertexNormals();
    const mesh = new T.Mesh(geo, mat);
    mesh.name = name;
    identifyPart(mesh,partLabel);
    g.add(mesh);
    return mesh;
  };
  const cap = (g, name, mat, outline, holes = [], uv, reverse = false) => {
    const flat = (ring) => ring.map(([x, y]) => new T.Vector2(x, -y));
    const all = [outline, ...holes].flat();
    const triangles = T.ShapeUtils.triangulateShape(flat(outline), holes.map(flat));
    const index = triangles.flatMap(([a, b, c]) => {
      const p = all[a], q = all[b], r = all[c];
      const north = (q[1] - p[1]) * (r[0] - p[0]) - (q[0] - p[0]) * (r[1] - p[1]);
      return (north < 0) !== reverse ? [a, c, b] : [a, b, c];
    });
    return geometry(g, name, mat, all, index, uv);
  };
  const skin = (g, name, mat, rings, isTube = false, reverse = false) => {
    const length = rings[0].length, index = [];
    const row = isTube ? rings.length : rings.length - 1;
    for (let j = 0; j < row; j++) {
      for (let i = 0; i < length; i++) {
        const a = j * length + i, b = j * length + (i + 1) % length;
        const c = ((j + 1) % rings.length) * length + i, d = ((j + 1) % rings.length) * length + (i + 1) % length;
        index.push(...(reverse ? [a, b, c, b, d, c] : [a, c, b, b, c, d]));
      }
    }
    return geometry(g, name, mat, rings.flat(), index);
  };
  const forms = (g, name, mat, points, x, y, z, stops, cut = .18) => {
    const path = roundPath(points, cut);
    const rings = stops.map(([scale, offset]) => profile(path, {x, y, scale, offset, z}));
    skin(g, name, mat, rings);
    cap(g, name, mat, rings.at(-1));
    return rings.at(-1);
  };
  const boxPath = (x, y, w, h) => [[x,y], [x+w,y], [x+w,y+h], [x,y+h]];
  const pill = (g, name, mat, x, y, w, h, z, height = 4) => forms(g, name, mat, boxPath(x,y,w,h), x+w/2,y+h/2,z, [[1,0],[1,height*.55],[.90,height]],.25);
  const interpolateCurve = (points) => new T.CatmullRomCurve3(points.map(([x, y, z]) => new T.Vector3(x, -y, z)), false, 'centripetal');
  const line = (g, name, mat, points, thickness, count = 32) => {
    const mesh = new T.Mesh(new T.TubeGeometry(interpolateCurve(points), count, thickness, 6, false), mat);
    mesh.name = name;
    identifyPart(mesh,partLabel);
    g.add(mesh);
  };
  const sewing = (g, points, width = 1.12, pitch = 9) => {
    const guide = interpolateCurve(points);
    const count = Math.floor(guide.getLength() / pitch);
    const positions = [], indices = [];
    for (let i = 0; i < count; i++) {
      const a = guide.getPointAt((i+.13) / count), b = guide.getPointAt((i+.73) / count);
      const normal = new T.Vector3(b.y - a.y, a.x - b.x, 0).normalize().multiplyScalar(width);
      const first = positions.length;
      positions.push([a.x + normal.x, -(a.y + normal.y), a.z], [a.x - normal.x, -(a.y - normal.y), a.z],
        [(a.x+b.x)/2, -(a.y+b.y)/2, (a.z+b.z)/2+width], [b.x + normal.x, -(b.y + normal.y), b.z], [b.x - normal.x, -(b.y - normal.y), b.z]);
      indices.push(first,first+2,first+1, first,first+3,first+2, first+2,first+4,first+1, first+2,first+3,first+4);
    }
    return geometry(g, 'Saddle stitches', stitch, positions, indices);
  };
  const ink = (g, name, bounds, z, draw) => {
    const [x, y, w, h] = bounds;
    const texture = canvasTexture(512,512,c=>{c.scale(2,2);draw(c)});
    texture.colorSpace = T.SRGBColorSpace;
    // A cutout writes depth at the printed marks and leaves bare substrate elsewhere.
    const mat = new T.MeshBasicMaterial({map:texture, alphaTest:.32, toneMapped:false});
    return cap(g, name, mat, boxPath(x,y,w,h).map(([px,py]) => [px,py,typeof z === 'number' ? z : z(px,py)]), [], ([u, v]) => [(u-x)/w,1-(v-y)/h]);
  };

  // The console deck and the two openings share one perspective-correct slope.
  const deckZ = (_, y) => 235 + (y - 1200) * .64;
  const tub = roundPath([[1510,979],[1995,978],[2073,1040],[2201,1260],[2424,1555],[2601,1878],[1857,1878],[1758,1687],[1591,1298],[1495,1078]], .15);
  const baseZ = (x, y) => Math.max(24, deckZ(x, y) - 168);
  skin(tunnel, 'Molded tunnel outer frame', shell, [profile(tub,{x:1910,y:1370,z:baseZ,scale:.91}), profile(tub,{x:1910,y:1370,z:baseZ,offset:57}), profile(tub,{x:1910,y:1370,z:deckZ,offset:-17,scale:.96})]);

  const pocket = roundPath([[1535,988],[1978,982],[2032,1048],[2089,1194],[1610,1202],[1558,1131]], .24);
  const pocketRing = (scale, z, offset = 0) => profile(pocket, {x:1791,y:1103,scale,z,offset});
  const backZ = (_, y) => 30 + (y-980)*.38;
  partLabel="Front storage cubby";
  skin(tunnel, 'Forward cubby wall and lip', shell, [pocketRing(1,deckZ,22),pocketRing(.975,deckZ,25),pocketRing(.93,deckZ,12),pocketRing(.89,backZ,-23)]);
  cap(tunnel, 'Angled cubby backing', rubber, pocketRing(.89,backZ,-23));
  // The cubby floor is a flat, finely grained mat in the USB and climate
  // photos: no ribs (an earlier version drew four).
  forms(tunnel, 'Cubby floor mat', paint(0x161617, .86, 0, .9), [[1582,1129],[2026,1120],[2072,1180],[1612,1198]], 1796,1159,deckZ,[[1,-66],[.985,-59]], .18);
  const portZ = (x,y) => backZ(x,y)-23;
  partLabel="Front media panel";
  const media = part('Front media panel and accessory outlet');
  const resin = paint(0x343336,.66,.025,.43);
  const trim = paint(0xbcbdbd,.39,.46);
  const bore = paint(0x09090b,.89);
  const mediaDepth = h => (x,y) => portZ(x,y)+h;
  // Rounded rectangular profiles with independent corner radii. Each opening
  // is cut through the face, with its own bezel and dark recessed floor.
  const mediaRect = (x,y,w,h,r) => {
    const path=[];
    for(let k=0;k<4;k++){
      const cx=x+(k===0||k===3?1:-1)*(w/2-r);
      const cy=y+(k<2?1:-1)*(h/2-r);
      for(let i=0;i<=6;i++){
        const angle=(k+i/6)*Math.PI/2;
        path.push([cx+r*Math.cos(angle),cy+r*Math.sin(angle)]);
      }
    }
    return path;
  };
  const panelPath = mediaRect(1730,1050,120,51,7.5);
  const panelLayer = (s,o) => profile(panelPath,{x:1730,y:1050,scale:s,z:portZ,offset:o});
  skin(media,'Recess shadow around front media insert',bore,
    [panelLayer(1.035,-1),panelLayer(1.035,3),panelLayer(1.012,5),panelLayer(1,5)]);
  skin(media,'Rolled housing edge',resin,[panelLayer(1,5),panelLayer(.985,7),panelLayer(.967,7.6)]);
  const openings=[];
  const opening = (name,x,y,outline,inside) => {
    partLabel=name;
    const ring = (scale,offset) => profile(outline,{x,y,scale,z:portZ,offset});
    const seat=ring(1,7.6);
    openings.push(seat);
    skin(media,name+' light trim',trim,[seat,ring(.976,8.6),ring(.903,9.3),ring(inside+.045,9.3)]);
    skin(media,name+' inner lip',bright,[ring(inside+.045,9.3),ring(inside,8.15),ring(inside,7)]);
    const floor=ring(inside*.99,1.6);
    skin(media,name+' recessed walls',socket,[ring(inside,7),ring(inside,4.9),floor]);
    cap(media,name+' dark interior',bore,floor);
  };
  opening('USB-C 1',1699,1051,mediaRect(1699,1051,25,12.4,6.1),.716);
  opening('USB-A 2',1734,1050,mediaRect(1734,1050,35,18.4,4.2),.78);
  opening('AUX',1765,1049.7,ellipse(1765,1049.7,9.3,9.3,36),.602);
  partLabel="Front media panel";
  cap(media,'Textured media insert',resin,panelLayer(.967,7.6),openings);
  partLabel="USB-C 1";
  pill(media,'USB-C central blade',shell,1691.8,1049.8,14.4,2.4,mediaDepth(1.45),4.5);
  partLabel="USB-A 2";
  pill(media,'USB-A upper insert',shade,1721.2,1043.6,25.6,5.6,mediaDepth(1.45),4.9);
  // Printed markings identify the sockets, without implying data retention.
  for(const [x,n] of [[1699,'1'],[1734,'2']]){
    partLabel=n==='1'?'USB-C 1':'USB-A 2';
    ink(media,'USB symbol and port '+n,[x-12,1030.6,24,9.3],mediaDepth(7.96),c=>{
      c.save();
      c.scale(1,24/9.3);
      c.fillStyle=c.strokeStyle='#fafafa';
      c.lineWidth=11;c.lineCap='round';c.lineJoin='round';
      c.beginPath();
      c.moveTo(22,50);c.lineTo(158,50);
      c.moveTo(52,50);c.lineTo(82,21);c.lineTo(112,21);
      c.moveTo(72,50);c.lineTo(100,78);c.lineTo(126,78);
      c.stroke();
      for(const [u,v,r] of [[21,50,17],[111,21,11]]){
        c.beginPath();c.arc(u,v,r,0,2*Math.PI);c.fill();
      }
      c.fillRect(117,66,23,23);
      c.beginPath();c.moveTo(148,33);c.lineTo(180,50);c.lineTo(148,67);c.fill();
      c.font='bold 93px Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';
      c.fillText(n,220,54);
      c.restore();
    });
  }
  partLabel="AUX";
  ink(media,'AUX legend',[1755.2,1030.4,19.6,9.6],mediaDepth(7.96),c=>{
    c.fillStyle='#fafafa';c.textAlign='center';c.textBaseline='middle';
    c.font='bold 202px Arial,sans-serif';c.fillText('AUX',128,138,245);
  });
  // The adjacent outlet stays closed. Only the visible cover is illustrated.
  const outlet=[[1871,1016],[1928,1016],[1934,1036],[1931,1064],[1921,1090],
    [1881,1093],[1868,1077],[1863,1047]];
  partLabel="Accessory outlet cover";
  forms(media,'Outlet base',shade,outlet,1899,1054,portZ,[[1,-1],[1,5],[.96,9]],.27);
  forms(media,'Covered accessory outlet',rail,outlet,1899,1054,portZ,
    [[.98,6],[.979,14],[.916,20],[.831,24]],.31);
  pill(media,'Upper hinge recess',bore,1878,1019,46,17,mediaDepth(15),11);
  pill(media,'Rounded upper hinge',shell,1880,1019.5,42,14,mediaDepth(20),8);
  pill(media,'Lower lid lip',shell,1883,1080,34,5,mediaDepth(19),6);

  const holderCurve = new T.CatmullRomCurve3([[1968,1290],[2053,1281],[2132,1306],[2185,1353],[2214,1410],[2265,1464],[2326,1537],[2338,1590],[2309,1628],[2242,1650],[2160,1637],[2096,1607],[2053,1560],[2024,1499],[1986,1445],[1943,1396],[1920,1344],[1934,1309]].map(([x,y])=>new T.Vector3(x,y,0)),true);
  const holder=holderCurve.getPoints(216).slice(0,-1).map(p=>[p.x,p.y]);
  const selectorOuter = roundPath([[1612,1188],[1658,1180],[1734,1189],[1858,1226],[1894,1297],[1981,1533],[2087,1725],[2017,1786],[1851,1731],[1771,1587],[1700,1400]], .24);
  const outerDeck = roundPath([[1591,1197],[1703,1183],[2065,1184],[2206,1299],[2325,1453],[2462,1627],[2524,1834],[1883,1845],[1789,1649],[1709,1485],[1659,1349]], .20);
  const bowl = (s, offset) => profile(holder,{x:2127,y:1474,scale:s,z:deckZ,offset});
  // Use the exact same opening for the deck and the well rim.
  partLabel="Center console trim";
  cap(tunnel, 'Piano-black console deck', gloss, profile(outerDeck,{x:2011,y:1490,z:deckZ,offset:1}), [bowl(1,1)]);
  const outerShift = (scale, offset) => profile(selectorOuter,{x:1822,y:1442,scale,z:deckZ,offset});
  partLabel="Selector trim";
  skin(shift, 'Edge of selector garnish', edge, [outerShift(1,2),outerShift(1.006,7),outerShift(.994,11),outerShift(.971,13)]);
  cap(shift, 'Satin selector garnish', steel, outerShift(.971,13));

  // One continuous rolled rim encloses a low molded divider and two wells.
  partLabel=null;
  skin(wells, 'Outer ring', edge, [bowl(1,1),bowl(.998,6),bowl(.986,10)]);
  skin(wells, 'Polished cup rim', bright, [bowl(.986,10),bowl(.98,11.7),bowl(.967,13),
    bowl(.951,13),bowl(.934,12),bowl(.922,10.7),bowl(.911,8)]);
  skin(wells, 'Inner rim', steel, [bowl(.911,8),bowl(.9,6.6),bowl(.89,3.4),bowl(.883,0)]);
  // Recede along the deck normal. The front lips occlude the two seats
  // differently as the camera tilts. All distances are illustration units.
  const drift = d => .64 * d / (1 + .64 ** 2);
  const throat = (s,d) => profile(holder,{x:2127,y:1474,scale:s,z:deckZ,moveY:drift(d),offset:-d});
  const recess = (color,rough=.83) => {
    const m = paint(color,rough);
    m.userData.recess=true;
    return m;
  };
  const inner = recess(0x41403e,.77), graphite = recess(0x171717), liner = recess(0x111111);
  const lip = recess(0x333332,.55), shadowRubber = recess(0x202020);
  inner.vertexColors=true;
  const deepWall=(name,rows,levels)=>{
    const mesh=skin(wells,name,inner,rows);
    const colors=[];
    rows.forEach((row,j)=>row.forEach(([x,y])=>{
      const a=levels[j]*(.90+.10*Math.cos(x*.021-y*.012));
      colors.push(a,a,a);
    }));
    mesh.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  };
  const ledge=throat(.815,92);
  deepWall('Rolled throat and tapered inner walls',[
    throat(.883,0),throat(.872,3),throat(.864,8),throat(.86,14),
    throat(.856,22),throat(.845,42),throat(.833,74),throat(.827,86),ledge
  ],[.29,.70,.56,.44,.33,.22,.126,.079,.055]);
  const seat=(x,y)=>(s,d)=>{
    const path=ellipse(x,y,71*s,46*s,64).map(([u,v])=>[u+(v-y)*.56,v]);
    return profile(path,{x,y,z:deckZ,moveY:drift(d),offset:-d});
  };
  const seats=[seat(2080,1397),seat(2184,1522)];
  cap(wells,'Lower connecting saddle',graphite,ledge,seats.map(r=>r(1,92)));
  for(const ring of seats){
    deepWall('Individual cup well',[ring(1,92),ring(.968,95),ring(.946,103),ring(.92,138),ring(.89,144),ring(.84,146)],[.18,.12,.07,.036,.028,.02]);
    cap(wells,'Rubber foot pad',liner,ring(.84,146));
    for(const f of [.76,.64,.45]){
      const groove=ring(f,145.5);
      line(wells,'Grip rib',[.76,.45].includes(f)?graphite:shadowRubber,[...groove,groove[0]],1.05,64);
    }
  }
  // Opposed fingers rise from the connected liner. Sample the actual side
  // curves at each depth, so the shoulders stay seated against the walls.
  const blade = recess(0x303030,.59);
  const contour = (ring,y,side) => {
    const xs=[];
    ring.forEach(([x,a],i)=>{
      const [u,b]=ring[(i+1)%ring.length];
      if ((a>y)!==(b>y))xs.push(x+(u-x)*(y-a)/(b-a));
    });
    return side<0?Math.min(...xs):Math.max(...xs);
  };
  for(const side of [-1,1]){
    const band=(scale,d,reach)=>{
      const ring=throat(scale,d),lineA=[],lineB=[];
      for(let i=0;i<=44;i++){
        const t=i/44, y=1465+side*8+scale*(t-.5)*155+drift(d);
        const edge=contour(ring,y,side);
        const u=Math.max(0,1-((t-.50)/.5)**2);
        const width=(side<0?62:58)*reach*u**2.45;
        lineA.push([edge+.8*side,y,deckZ(edge,y)-d]);
        lineB.push([edge-side*(width+.15),y,deckZ(edge,y)-d]);
      }
      const outline=lineA.concat(lineB.reverse());
      return side<0?outline.reverse():outline;
    };
    const a=band(.815,92,.75),b=band(.84,55,.98),c=band(.856,23,1),e=band(.86,14,.99);
    skin(wells,'Tapered cup waist',graphite,[a,b,c,e]);
    const crown=band(.863,10,.94);
    skin(wells,'Radius on inner grip',lip,[e,crown]);
    cap(wells,'Sculpted lip between openings',blade,crown);
  }

  // Gear plate, shift-lock slot, PRNDL telltales and engine start button.
  const gate = [[1648,1258],[1680,1250],[1826,1251],[1861,1268],[1939,1462],[1955,1509],[1921,1522],[1771,1524],[1741,1482],[1679,1355]];
  const gateRing = (scale, offset) => profile(roundPath(gate,.18),{x:1805,y:1378,scale,z:deckZ,offset});
  partLabel="Selector surround";
  skin(shift, 'Selector surround sidewall', shade, [gateRing(1.02,13),gateRing(1.02,17),gateRing(1.01,20)]);
  skin(shift, 'Rolled chrome selector lip', bright, [gateRing(1.01,20),gateRing(.995,23),gateRing(.975,25),gateRing(.961,24)]);
  skin(shift, 'Piano-black PRNDL surround', gloss, [gateRing(.961,24),gateRing(.940,27),gateRing(.922,28)]);
  cap(shift, 'Automatic selector plate', gloss, gateRing(.922,28));
  const gateZ = (x,y) => deckZ(x,y)+28;
  partLabel="Shift lock cover";
  pill(shift, 'Shift-lock access door', shade, 1674,1260,38,20,gateZ,3);
  pill(shift, 'Shift-lock access emboss', shell, 1682,1264,22,10,(x,y)=>gateZ(x,y)+3,1);
  partLabel="Gear positions";
  ink(shift, 'Automatic selector positions P R N D L', [1680,1282,109,119], (x,y)=>gateZ(x,y)+1.5, (c) => {
    const letters = [['P',38,27],['R',69,100],['N',88,145],['D',108,190],['L',137,232]];
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = 'bold 34px Arial';
    letters.forEach(([letter,x,y],i) => {
      c.fillStyle = i === 0 ? '#f4f5f4' : '#dddede';
      c.fillText(letter,x,y+1);
      c.fillStyle = i === 0 ? '#f8e8d9' : '#b8bdc1'; c.fillRect(x+29,y-4,22,6);
      if (i === 0 || i === 2) {
        c.strokeStyle = '#c1c5c7'; c.lineWidth = 2.7; c.strokeRect(x-20,y-16,40,34);
      }
    });
  });
  const button = ellipse(1684,1225,34,21);
  const startRing = (s, o) => profile(button,{x:1684,y:1225,scale:s,z:deckZ,offset:o});
  partLabel="Engine Start/Stop button";
  skin(shift, 'Start button bezel', bright, [startRing(1.14,12),startRing(1.11,18),startRing(1.03,22),startRing(.89,22),startRing(.78,18)]);
  cap(shift, 'Start button face', shade, startRing(.79,18));
  ink(shift, 'START ENGINE STOP legend', [1659,1213,50,25], (x,y)=>deckZ(x,y)+19, (c) => {
    c.textAlign='center'; c.textBaseline='middle'; c.fillStyle='#f8d1c3';
    c.font='bold 59px Arial'; c.fillText('START',128,64);
    c.font='bold 44px Arial'; c.fillText('ENGINE',128,125);
    c.font='bold 59px Arial'; c.fillText('STOP',128,187);
  });
  partLabel="Selector switch panel";
  forms(shift, 'Rear selector pocket', shade, [[1821,1536],[1904,1530],[1937,1570],[1938,1626],[1853,1622]],1880,1578,deckZ,[[1,14],[.96,15]], .22);
  forms(shift, 'Rear selector pocket ledge', steel, [[1858,1612],[1934,1606],[1938,1618],[1862,1626]],1898,1616,deckZ,[[1,15],[.98,17]], .14);
  // The cabin photo shows (P) on the front switch (manual p. 280).
  // The rear cap has no legible marking. Brake hold is optional (pp. 282–283).
  const switchCap=paint(0x2c2c31,.5,.06);
  partLabel="Electronic parking brake switch";
  pill(shift,'Electronic parking brake switch',switchCap,1846,1541,52,27,(x,y)=>deckZ(x,y)+15,7);
  partLabel="Unmarked switch cover";
  pill(shift,'Unmarked rear cap',switchCap,1862,1578,46,20,(x,y)=>deckZ(x,y)+15,6);
  partLabel="Electronic parking brake switch";
  pill(shift,'Parking brake pull lip',edge,1848,1540,48,5,(x,y)=>deckZ(x,y)+22,1.4);
  const brakeMark=letter=>c=>{
    c.strokeStyle=c.fillStyle='#eceef1';c.lineWidth=13;
    c.beginPath();c.arc(128,128,62,0,2*Math.PI);c.stroke();
    for(const a of [0,Math.PI]){c.beginPath();c.arc(128,128,96,a-.62,a+.62);c.stroke();}
    c.font='bold 92px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(letter,128,134);
  };
  ink(shift,'Parking brake symbol (P)',[1861,1546,21,21],(x,y)=>deckZ(x,y)+22.3,brakeMark('P'));

  // Carry matching points on the skirt and collar through the same folds.
  // The long pleat flows into the selector neck, with no open joint underneath it.
  partLabel="Gear selector boot";
  const bootOutline = [[1742,1270],[1759,1259],[1818,1255],[1839,1273],[1844,1310],[1883,1394],[1911,1437],[1906,1453],[1849,1454],[1813,1450],[1791,1431],[1769,1377],[1747,1323],[1729,1294]];
  const bootPath = roundPath(bootOutline,.24,9);
  const collarX = 1792, collarY = 1241;
  const collarZ = (_,y) => 459 + (y-collarY)*.19;
  const folds = [151,220,298,333,357,376,389,403,426,448,463,478,492,504];
  const collarPath = roundPath(folds.map(degree=>{
    const angle=degree*Math.PI/180;
    return [collarX+26*Math.cos(angle),collarY+15*Math.sin(angle)];
  }),.24,9);
  const hem = (scale,offset) => profile(bootPath,{x:1815,y:1356,scale,z:gateZ,offset});
  skin(shift,'Stitched boot binding',shade,[hem(1.014,0),hem(1.010,2.3),hem(.997,3.1)]);
  const folded = (index,centre,width) => {
    const separation = Math.abs(index-centre);
    return Math.exp(-((Math.min(separation,bootPath.length-separation)/width)**2));
  };
  const bootRings=Array.from({length:23},(_,row)=>{
    const t=row/22;
    const middle=Math.sin(Math.PI*t);
    return bootPath.map(([x,y],i)=>{
      const a=i/bootPath.length*2*Math.PI;
      const [shoulderX,shoulderY]=collarPath[i];
      const fall=folded(i,86,15),pleat=folded(i,86,3.4),pinch=folded(i,63,9);
      const wide = 15*folded(i,119,12)+23*folded(i,76,9)-34*pinch;
      const crease=middle*(wide-5.6*pleat+2.5*Math.sin(a*9-6*t));
      const drift=middle*(-10*fall-15*pinch-4*Math.sin(2*a));
      return [interpolate(x,shoulderX,t)+drift,
        interpolate(y,shoulderY,t)+middle*(21*pinch-5*fall),
        interpolate(gateZ(x,y)+3.4,collarZ(shoulderX,shoulderY),t)+7.5*middle+crease];
    });
  });
  skin(shift,'Leather boot with saddle folds',bootSkin,bootRings);
  const leatherJoin = (column,lift) => bootRings.slice(1,-1).map(ring=>{
    const [x,y,z]=ring[column];
    return [x,y,z+lift];
  });
  line(shift,'Pressed centre crease',seam,leatherJoin(86,1.05),.96,38);
  sewing(shift,leatherJoin(83,2),1.21,7.4);
  sewing(shift,leatherJoin(89,2),1.21,7.4);
  const sleeve=(scale,offset)=>profile(collarPath,{x:collarX,y:collarY,scale,z:collarZ,offset});
  partLabel="Selector collar";
  skin(shift,'Leather boot shoulder ferrule',edge,[sleeve(1.01,-3),sleeve(1.035,1),sleeve(1.023,5),sleeve(.95,8)]);
  skin(shift,'Brushed ferrule edge',steel,[sleeve(.95,8),sleeve(.87,9),sleeve(.78,9)]);
  cap(shift,'Ferrule core',shade,sleeve(.78,9));

  // Cabin design units: X is lateral, Y is image height, and positive Z
  // faces the driver. Each row describes a complete XZ cross-section.
  const gripLeather=paint(0x302f30,.55,.035,.77);
  const palmCrease=paint(0x222125,.61,.01);
  const satinSilver=paint(0xaab0b3,.33,.42);
  const brightSilver=paint(0xd8ddde,.28,.46);
  const switchMaterial=paint(0x222329,.37,.08);
  for(const m of [gripLeather,palmCrease,satinSilver,brightSilver,switchMaterial])m.userData.recess=true;
  const gripSections=[
    [994,1777,2,495,2,3],[997,1776,14,496,12,14],[1003,1776,29,496,22,29],
    [1014,1778,44,488,36,48],[1031,1779,53,478,51,63],[1053,1780,57,472,60,75],
    [1074,1781,56,469,65,79],[1100,1784,51,466,64,76],[1122,1787,45,463,57,72],
    [1142,1790,38,460,49,66],[1158,1793,33,456,44,58],[1175,1796,27,452,40,50],
    [1194,1797,27,449,38,45],[1207,1797,28,445,36,42],[1223,1796,28,442,31,38],
    [1234,1794,27,440,24,36],[1244,1792,25,438,17,35],[1251,1791,22,438,13,31]
  ];
  function crossSection(y){
    let i=0;
    while(i<gripSections.length-2&&gripSections[i+1][0]<y)i++;
    const a=gripSections[i],b=gripSections[i+1];
    const before=gripSections[Math.max(0,i-1)],after=gripSections[Math.min(gripSections.length-1,i+2)];
    const span=b[0]-a[0], t=Math.min(1,Math.max(0,(y-a[0])/span));
    return a.slice(1).map((p,j)=>{
      const k=j+1,q=b[k];
      const m=(q-before[k])*span/(b[0]-before[0]);
      const n=(after[k]-p)*span/(after[0]-a[0]);
      const v=(2*t**3-3*t*t+1)*p+(t**3-2*t*t+t)*m+(-2*t**3+3*t*t)*q+(t**3-t*t)*n;
      return Math.min(Math.max(p,q),Math.max(Math.min(p,q),v));
    });
  }
  function selectorPoint(section,y,angle,lift=0){
    const [x,width,z,rear,front]=section;
    const s=Math.sin(angle),c=Math.cos(angle);
    const spread=Math.sign(s)*Math.abs(s)**.89;
    const depth=Math.sign(c)*Math.abs(c)**.83;
    const seamDepth=.8*Math.exp(-(((y-1045-11*Math.sin(angle)**2)/3.8)**2));
    return [x+width*spread+lift*s,y,z+(c>=0?front:rear)*depth+(lift-seamDepth)*c];
  }
  const sectionLoop=(y,count=80)=>{
    const section=crossSection(y);
    return Array.from({length:count},(_,i)=>selectorPoint(section,y,i/count*2*Math.PI));
  };
  const gripRows=(first,last,segments)=>Array.from({length:segments+1},(_,i)=>sectionLoop(interpolate(first,last,i/segments)));
  partLabel="Gear selector";
  skin(shift,'Closed leather palm grip',gripLeather,gripRows(994,1207,78));
  skin(shift,'Tapered satin selector pedestal',satinSilver,gripRows(1207,1251,14));
  for(const [at,upper,mat] of [[994,true,gripLeather],[1251,false,satinSilver]]){
    const rim=sectionLoop(at),spec=crossSection(at),index=[];
    const centre=[spec[0],at,spec[2]];
    for(let i=0;i<rim.length;i++){
      const next=(i+1)%rim.length;
      index.push(...(upper?[rim.length,i,next]:[rim.length,next,i]));
    }
    geometry(shift,upper?'Selector crown seal':'Selector stem seal',mat,[...rim,centre],index);
  }

  // Small raised trim surfaces follow the same curved volumes as the grip.
  // Their open strips do not bridge across the ends of each material patch.
  function trimSurface(name,mat,rows,segments=20){
    const points=[],index=[];
    rows.forEach(([y,left,right,lift],row)=>{
      const section=crossSection(y);
      for(let i=0;i<=segments;i++){
        points.push(selectorPoint(section,y,interpolate(left,right,i/segments),lift));
        if(row===0||i===0)continue;
        const d=row*(segments+1)+i,b=d-segments-1,c=d-1,a=b-1;
        index.push(a,c,b,b,c,d);
      }
    });
    return geometry(shift,name,mat,points,index);
  }
  const cheeks=[[1037,1.22,1.26],[1050,1.13,1.27],[1066,1.04,1.29],[1088,.99,1.34],
    [1110,.91,1.38],[1135,.81,1.43],[1156,.72,1.48],[1173,.83,1.53],
    [1193,.78,1.61],[1200,.61,1.62],[1205,.33,1.63],[1210,.11,1.59]];
  for(const side of [-1,1]){
    const sided=(y,a,b,raise)=>side===1?[y,a,b,raise]:[y,-b,-a,raise];
    trimSurface('Satin outer cheek',satinSilver,cheeks.map(([y,a,b])=>sided(y,a,b,2.4)));
    trimSurface('Polished inner edge of cheek',brightSilver,cheeks.map(([y,a,b])=>sided(y,a,Math.min(b,a+.076),3.12)),6);
  }
  // A rounded rectangular metal insert wraps over the leading edge.
  const crown=[];
  for(let j=0;j<=34;j++){
    const t=j/34, y=1005+34*t, section=crossSection(y);
    const half=(21+4*t)*Math.pow(1-(2*t-1)**8,.20);
    const theta=px=>Math.asin(Math.sign(px)*Math.min(.95,Math.abs(px/section[1]))**(1/.89));
    crown.push([y,theta(-half-2),theta(half-2)]);
  }
  trimSurface('Silver crown perimeter gasket',palmCrease,crown.map(([y,a,b])=>[y,a-.055,b+.055,1.7]));
  trimSurface('Metallic selector crown pad',brightSilver,crown.map(([y,a,b])=>[y,a-.02,b+.02,2.65]),30);
  trimSurface('Brushed centre of crown pad',satinSilver,crown.slice(1,-2).map(([y,a,b])=>[y,a*.94,b*.94,3.32]),28);
  const pressedLine=Array.from({length:33},(_,i)=>{
    const angle=interpolate(-2.08,2.08,i/32);
    const y=1045+11*Math.sin(angle)**2;
    return selectorPoint(crossSection(y),y,angle,.29);
  });
  line(shift,'Rolled leather grain break',palmCrease,pressedLine,.76,34);

  const releaseOutside=[[1153,-.23,.23,2.5],[1157,-.54,.54,2.6],[1166,-.73,.69,2.8],
    [1180,-.77,.74,2.8],[1192,-.69,.65,2.8],[1200,-.52,.51,2.7],[1204,-.24,.26,2.5]];
  partLabel="Selector release button";
  trimSurface('Recessed thumb-release opening',shade,releaseOutside);
  trimSurface('Curved thumb-operated release',switchMaterial,[[1160,-.23,.25,3.1],[1163,-.52,.52,3.5],
    [1175,-.62,.63,4.6],[1187,-.57,.57,4.7],[1195,-.39,.39,4.1],[1198,-.19,.19,3.5]],20);
  trimSurface('Silver thumb-switch inlay',brightSilver,[[1174,-.28,.28,5.03],[1175,-.41,.41,5.24],
    [1178,-.42,.42,5.31],[1179,-.29,.29,5.07]],14);

  const railTube = (name, points, radii) => {
    const curve = interpolateCurve(points);
    const steps = 86, sides = 32;
    const railFrame = (t) => {
      const p = curve.getPoint(t), d = curve.getTangent(t);
      const right = new T.Vector3(-d.y,d.x,0).normalize();
      const up = right.clone().cross(d).negate().normalize();
      const end = Math.min(1, t/.105, (1-t)/.105);
      const taper = .04 + .96*end*end*(3 - 2*end);
      const w = interpolate(radii[0],radii[1],t)*taper, depth = interpolate(20,31,t)*taper;
      return (a, margin = 0) => {
        const v = p.clone().addScaledVector(right, Math.cos(a)*(w+margin)).addScaledVector(up, Math.sin(a)*(depth+margin));
        return [v.x,-v.y,v.z];
      };
    };
    const rows = Array.from({length:steps + 1}, (_, i) => {
      const frame = railFrame(i/steps);
      return Array.from({length:sides}, (_, j) => frame(j/sides*Math.PI*2));
    });
    skin(rails, name, rail, rows, false, true);
    return (angle, margin) => Array.from({length:30}, (_, i) => railFrame(.112 + i*.773/29)(angle,margin));
  };
  const leftRail = [[1478,1000,55],[1512,1059,154],[1557,1146,217],[1595,1252,269],[1653,1394,371],[1725,1557,531],[1794,1728,802],[1841,1846,1008],[1893,1928,1064]];
  const rightRail = [[2006,970,33],[2022,1007,132],[2061,1060,187],[2103,1167,244],[2195,1282,328],[2299,1415,424],[2390,1539,509],[2500,1671,637],[2578,1819,1009],[2664,1951,1067]];
  partLabel=null;
  const leftSurface = railTube('Driver-side leather bolster', leftRail,[25,39]);
  railTube('Passenger-side leather bolster', rightRail,[24,39]);
  line(rails, 'Longitudinal bolster seam', seam, leftSurface(2.08,.65), 1.65, 60);
  sewing(rails, leftSurface(2.25,1.35), .98, 9);
  sewing(rails, leftSurface(1.91,1.35), 1.08, 9);

  const cushion = [[1873,1607],[1909,1574],[2013,1559],[2166,1550],[2395,1552],[2520,1569],[2580,1609],[2704,1706],[2852,1860],[2902,1916],[2029,1925],[1956,1839],[1872,1733],[1853,1664]];
  const armZ = (_,y) => 786 + (y-1560)*.46;
  const lid = roundPath(cushion,.22,7);
  const padded = (s, o) => profile(lid,{x:2302,y:1741,scale:s,z:armZ,offset:o});
  // The console continues below the cushion, including from the rear viewing angle.
  const armBase = profile(lid,{x:2302,y:1741,scale:.82,z:deckZ,offset:20});
  const underLid=(s,y,d)=>profile(lid,{x:2302,y:1741,scale:s,moveY:y,z:armZ,offset:d});
  const floorBack=underLid(.68,365,-246);
  skin(rest,'Upholstered center storage return',rail,[floorBack,underLid(.81,240,-183),underLid(.91,110,-122),padded(.94,-101)]);
  cap(rest,'Lower console end',shell,floorBack);
  skin(rest, 'Armrest hinge housing', shell, [armBase,padded(.78,-215),padded(.83,-167),padded(.89,-130),padded(.94,-101)]);
  skin(rest, 'Lower lid welt', seam, [padded(.94,-101),padded(.955,-88),padded(.953,-78)]);
  skin(rest, 'Padded armrest crown', hide, [padded(.953,-78),padded(.993,-55),padded(1,-30),padded(.995,-14),padded(.981,-3),padded(.961,5),padded(.934,8)]);
  cap(rest, 'Armrest leather center', hide, padded(.934,8));
  const seamPath = [[2177,1566],[2234,1612],[2290,1661],[2350,1718],[2415,1788],[2472,1854],[2508,1901]];
  const acrossLid = (dx, dz) => seamPath.map(([x,y]) => [x+dx,y,armZ(x,y)+dz]);
  line(rest, 'Centre bolster seam', seam, acrossLid(0,8.8), 2, 52);
  sewing(rest, acrossLid(-9,9.4), 1.45, 10.5);
  sewing(rest, acrossLid(9,9.4), 1.45, 10.5);

  return assembly;
}
