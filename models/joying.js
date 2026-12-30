// The real Joying parts for this car, drawn from scratch as our own art.
// Shapes follow private photos of the kit. Used by parts-jobs.js (table) and
// by the dash lessons.
//
//   const J=joyingParts(THREE);  const screen=J.screen();  scene.add(screen);
//
// UNITS: 1 = 1 mm. On the table scale the holder by .01. Inside makeDash's
// model group (1.58 units per mm) scale the part by 1.58.
// AXES, every part, as it sits in the dash seen from the driver's seat:
// +x passenger side, +y up, +z towards you.
//
// J.screen()   310 x 192 x 12. Origin: middle of the glass front, back at z=-12.
//              Four hooks and the ribbon socket on the back. userData.latches
//              (2, use J.latch(part,0 closed..1 open)), userData.socket.
//              A picture can go on the plane named 'Display area' (294 x 166).
// J.frame()    274 x 164. Origin: middle of the front rim, z=0 is the rim face.
//              Sunken face, middle plate 188 x 54 with four square openings,
//              four round holes and one long slot (58 x 9.6) in the middle.
//              Skirt runs back to z=-44. {bracket:true} (default) also hangs
//              the metal bracket for the box behind the plate.
//              Screen on the frame: screen.position.z = 12.4.
//              Box in the bracket: box.position.z = BOX_Z (-27).
// J.box()      178 x 50 x 105 (depth is not published). Origin: middle of its
//              front face, fan side up, back at z=-105. userData.sockets has one
//              Object3D per socket: avm ar antenna usbTop usbLow mic wifi bt
//              wifi2 lte lte2 gps vin power, +z pointing out of the box.
//              userData.slider (the tiny white switch), slider.position.x
//              -1.4 left .. +1.4 right. userData.latches, userData.socket.
// J.cover()    the separate winged cover, about 340 wide. Origin: middle of its
//              front lower edge (the seam on the dash). Clips point down.
// J.ribbon()   flat striped cable. ribbon.userData.run(points) lays it through
//              points {p:Vector3} given in its parent's space, wide side along x.
// J.harness()  harness ends, all loose groups in userData: wide small (white
//              partners of the two car plugs), power (big black plug), yellow
//              (round camera plug), blue (thin blue wire end), case (small box).
//              The caller places them, then calls harness.userData.lay().
// J.carPlugs() wide and small white plugs of the car, gray antenna plug, black
//              USB plug: {wide,small,gray,black} as separate groups.
// J.antennaAdapter() J.gps() J.mic() J.usbLead() J.squareAdapter() J.smaLead()
// J.screw() J.screwdriver()
// Plugs: local +z is the end that goes in, the cable leaves at -z.
// J.seat(plug,socket,gap,parent) puts a plug in front of a socket at a gap (mm).
// J.cable(radius,material) is a soft cable: userData.run([Vector3...]).
// Every part carries userData.pickLabel names. J.bake(group) joins still
// geometry per material and keeps the names.
export const SCREEN_ON_FRAME=12.4, BOX_Z=-27;
export function joyingParts(T){
  const PI=Math.PI,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
  const std=(color,roughness,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});
  const doc=typeof document!=='undefined'?document:null;
  function canvas(w,h,paint){
    if(!doc)return null;
    const c=doc.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);
    const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;
  }
  function grain(size,cell,amount,streak=0){
    const t=canvas(size,size,(g)=>{
      const im=g.createImageData(size,size);let s=7;
      const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
      const rows=Array.from({length:size},rnd);
      for(let i=0;i<size*size;i++){
        const y=(i/size)|0,v=128+amount*((streak?rows[y]*streak+rnd()*(1-streak):rnd())-.5)*2;
        im.data[i*4]=im.data[i*4+1]=im.data[i*4+2]=v;im.data[i*4+3]=255;
      }
      g.putImageData(im,0,0);
    });
    if(!t)return null;
    t.colorSpace=T.NoColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/cell,1/cell);return t;
  }
  const pore=grain(128,34,80),brush=grain(128,60,60,.8);
  const M={
    glass:new T.MeshPhysicalMaterial({color:0x05060a,roughness:.07,metalness:0,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.6,name:'Screen glass'}),
    display:new T.MeshPhysicalMaterial({color:0x090d18,roughness:.09,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.6}),
    gloss:new T.MeshPhysicalMaterial({color:0x0c0c0f,roughness:.16,clearcoat:.8,clearcoatRoughness:.09}),
    abs:std(0x24262b,.6,0,{bumpMap:pore,bumpScale:.5}),
    absDark:std(0x131417,.74),
    void:std(0x040506,.95),
    steel:std(0xb9c1c5,.4,.62,{bumpMap:brush,bumpScale:.12}),
    steelEdge:std(0x9aa3a8,.38,.72),
    receiverShell:std(0xa9b0b5,.43,.74,{bumpMap:brush,bumpScale:.069,envMapIntensity:.94}),
    receiverPlate:std(0xb8c0c3,.36,.76,{bumpMap:brush,bumpScale:.044,envMapIntensity:.98}),
    nickel:std(0xcfd2d5,.22,.92),
    gold:std(0xd8a74a,.27,.95),
    white:std(0xf0ede3,.48),
    nylon:std(0xdedbd0,.56),
    clear:std(0xdfe3e2,.3),
    lime:std(0xe3d52e,.42),
    black:std(0x15161a,.5),
    rubber:std(0x17181b,.72),
    cableJacket:std(0x202124,.62,.015),
    wrappedHarness:std(0x18191c,.82,.01),
    gray:std(0x858b91,.54),
    blueFuse:new T.MeshPhysicalMaterial({color:0x2f7fe0,roughness:.2,clearcoat:.6}),
    yellow:std(0xf2c21a,.42),
    boot:std(0xe2b322,.5),
    red:std(0xc6262d,.42),green:std(0x2f9a52,.42),orange:std(0xe8692b,.42),
    paper:std(0xf7f3e6,.86),
    tape:std(0x101113,.66),
    print:new T.MeshBasicMaterial({color:0xffffff})
  };
  M.void.userData.recess=true;
  // ---- small geometry helpers
  function group(parent,name='',x=0,y=0,z=0){
    const g=new T.Group();g.position.set(x,y,z);
    if(name){g.name=name;g.userData.pickLabel=name;}
    parent?.add(g);return g;
  }
  function mesh(parent,geo,mat,x=0,y=0,z=0,label){
    const m=new T.Mesh(geo,mat);m.position.set(x,y,z);
    if(label){m.name=label;m.userData.pickLabel=label;}
    parent.add(m);return m;
  }
  function rr(w,h,r,x=0,y=0,Kind=T.Shape){
    const s=new Kind(),a=w/2,b=h/2;r=Math.min(r,a,b);
    s.moveTo(x-a+r,y-b);s.lineTo(x+a-r,y-b);s.absarc(x+a-r,y-b+r,r,-PI/2,0);
    s.lineTo(x+a,y+b-r);s.absarc(x+a-r,y+b-r,r,0,PI/2);
    s.lineTo(x-a+r,y+b);s.absarc(x-a+r,y+b-r,r,PI/2,PI);
    s.lineTo(x-a,y-b+r);s.absarc(x-a+r,y-b+r,r,PI,PI*1.5);
    return s;
  }
  const hole=(w,h,r,x=0,y=0)=>rr(w,h,r,x,y,T.Path);
  const round=(r,x=0,y=0)=>{const p=new T.Path();p.absarc(x,y,r,0,PI*2,true);return p;};
  function poly(points){const s=new T.Shape();points.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();return s;}
  // A plate whose front is at z, going back by depth.
  function slab(parent,shape,depth,mat,z=0,bevel=.4,label,holes=[],seg=2){
    for(const h of holes)shape.holes.push(h);
    const b=Math.min(bevel,depth*.45);
    const geo=new T.ExtrudeGeometry(shape,{depth:depth-2*b,bevelEnabled:b>0,bevelSize:b,bevelOffset:-b,bevelThickness:b,bevelSegments:seg,curveSegments:8});
    return mesh(parent,geo,mat,0,0,z-depth+b,label);
  }
  // A rounded block centred on x,y,z.
  function block(parent,w,h,d,mat,x=0,y=0,z=0,r=.8,label,bevel){
    const b=Math.min(bevel??Math.min(r,.6),d*.45);
    const geo=new T.ExtrudeGeometry(rr(w,h,Math.max(r,b*1.05)),{depth:d-2*b,bevelEnabled:true,bevelSize:b,bevelOffset:-b,bevelThickness:b,bevelSegments:2,curveSegments:5});
    geo.translate(0,0,-d/2+b);
    return mesh(parent,geo,mat,x,y,z,label);
  }
  // Cylinder along z from z0 to z1.
  function rod(parent,r,z0,z1,mat,x=0,y=0,label,r2=r,seg=28,open=false){
    const geo=new T.CylinderGeometry(r2,r,Math.abs(z1-z0),seg,1,open);
    geo.rotateX(PI/2);if(z1<z0)geo.rotateX(PI);
    return mesh(parent,geo,mat,x,y,(z0+z1)/2,label);
  }
  function ring(parent,r0,r1,depth,mat,x,y,z,label){
    const s=new T.Shape();s.absarc(0,0,r1,0,PI*2);s.holes.push(round(r0));
    const geo=new T.ExtrudeGeometry(s,{depth:depth-.5,bevelEnabled:true,bevelSize:.25,bevelOffset:-.25,bevelThickness:.25,bevelSegments:1,curveSegments:18});
    return mesh(parent,geo,mat,x,y,z-depth+.25,label);
  }
  // Turned metal and the shadowed liner have separate surfaces. Factory
  // port centers and their mating planes still come from box().
  function turned(parent,profile,mat,label,segments=26){
    const geo=new T.LatheGeometry(profile.map(([r,z])=>new T.Vector2(r,z)),segments);
    geo.rotateX(PI/2);
    return mesh(parent,geo,mat,0,0,0,label);
  }
  function screwThread(parent,label){
    // A shallow helical ridge on the solid core takes the place of six
    // separate round toruses. A thin thread needs only two visible flanks.
    const steps=112,runs=5.65,points=[],indices=[];
    for(let i=0;i<=steps;i++){
      const u=i/steps,a=u*runs*2*PI,z=3.01+u*6.08;
      const c=Math.cos(a),s=Math.sin(a),rise=Math.min(1,i/4,(steps-i)/4);
      for(const [r,dz] of [[2.98,-.19],[3.03+.24*rise,0],[2.98,.19]])points.push(r*c,r*s,z+dz);
      if(i<steps){
        const p=i*3;
        indices.push(p,p+3,p+1,p+1,p+3,p+4,p+1,p+4,p+2,p+2,p+4,p+5);
      }
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(points,3));
    geo.setAttribute('uv',new T.BufferAttribute(new Float32Array((steps+1)*6),2));
    geo.setIndex(indices);geo.computeVertexNormals();
    return mesh(parent,geo,M.gold,0,0,0,label);
  }
  function hex(parent,flat,z0,z1,mat,x=0,y=0,label){return rod(parent,flat/Math.sqrt(3),z0,z1,mat,x,y,label,flat/Math.sqrt(3),6);}
  function decal(parent,w,h,px,paint,x,y,z,label){
    const tex=canvas(Math.round(w*px),Math.round(h*px),paint);
    const mat=new T.MeshStandardMaterial({map:tex,transparent:true,roughness:.55,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
    const m=mesh(parent,new T.PlaneGeometry(w,h),mat,x,y,z,label);m.renderOrder=1;m.userData.still=true;return m;
  }
  // Join the still geometry of a rigid part. Names become face ranges.
  const box3=new T.Matrix4(),inv=new T.Matrix4();
  function bake(root){
    root.updateWorldMatrix(true,true);inv.copy(root.matrixWorld).invert();
    const lots=new Map();
    const walk=(o,label)=>{
      if(o.userData.moves&&o!==root)return;
      label=o.userData.pickLabel||label;
      for(const c of o.children.slice())walk(c,label);
      if(!o.isMesh||o.userData.still||o.isInstancedMesh||o.material.transparent)return;
      let geo=o.geometry;if(geo.index)geo=geo.toNonIndexed();
      box3.multiplyMatrices(inv,o.matrixWorld);geo=geo===o.geometry?geo.clone():geo;geo.applyMatrix4(box3);
      if(box3.determinant()<0){
        for(const a of Object.values(geo.attributes))for(let i=0;i<a.count;i+=3)for(let k=0;k<a.itemSize;k++){
          const t=a.array[(i+1)*a.itemSize+k];a.array[(i+1)*a.itemSize+k]=a.array[(i+2)*a.itemSize+k];a.array[(i+2)*a.itemSize+k]=t;
        }
      }
      if(!lots.has(o.material))lots.set(o.material,[]);
      lots.get(o.material).push({geo,label});o.removeFromParent();o.geometry.dispose();
    };
    walk(root,'');
    for(const [mat,list] of lots){
      const n=list.reduce((s,l)=>s+l.geo.attributes.position.count,0);
      const pos=new Float32Array(n*3),nor=new Float32Array(n*3),uv=new Float32Array(n*2),ranges=[];let at=0;
      for(const {geo,label} of list){
        const c=geo.attributes.position.count;
        pos.set(geo.attributes.position.array,at*3);nor.set(geo.attributes.normal.array,at*3);
        if(geo.attributes.uv)uv.set(geo.attributes.uv.array,at*2);
        const last=ranges.at(-1);
        if(last&&last.label===label)last.count+=c/3;else ranges.push({start:at/3,count:c/3,label});
        at+=c;geo.dispose();
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('normal',new T.BufferAttribute(nor,3));geo.setAttribute('uv',new T.BufferAttribute(uv,2));
      const m=new T.Mesh(geo,mat);m.name=root.name;m.userData.pickFaceRanges=ranges.filter(r=>r.label);m.castShadow=m.receiveShadow=true;
      root.add(m);
    }
    return root;
  }
  const moving=o=>{o.userData.moves=true;return o;};
  // ---- cables
  const up0=V(0,1,0);
  function cable(r,mat,label='',seg=44,sides=9){
    const n=seg+1,geo=new T.BufferGeometry();
    const pos=new Float32Array(n*(sides+1)*3),nor=new Float32Array(n*(sides+1)*3),uv=new Float32Array(n*(sides+1)*2),idx=[];
    for(let i=0;i<seg;i++)for(let j=0;j<sides;j++){const a=i*(sides+1)+j,b=a+sides+1;idx.push(a,b,a+1,b,b+1,a+1);}
    geo.setAttribute('position',new T.BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage));
    geo.setAttribute('normal',new T.BufferAttribute(nor,3).setUsage(T.DynamicDrawUsage));
    geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setIndex(idx);
    const finish=mat===M.rubber?M.cableJacket:mat===M.tape?M.wrappedHarness:mat;
    const m=new T.Mesh(geo,finish);m.frustumCulled=false;m.userData.moves=true;m.castShadow=m.receiveShadow=true;
    if(label){m.name=label;m.userData.pickLabel=label;}
    const tan=V(),nrm=V(),bin=V(),prev=V(),p=V(),before=V(),after=V(),right=V(1,0,0);
    const cos=[],sin=[];
    for(let j=0;j<=sides;j++){
      const angle=j/sides*PI*2;
      cos.push(Math.cos(angle));sin.push(Math.sin(angle));
    }
    // Shadows ask for a bounding sphere when the model is dressed.
    geo.boundingSphere=new T.Sphere(V(),1e4);
    // Rebuild the tube only when its path or drawn length changes.
    const saved=[];
    const curve=new T.CatmullRomCurve3(saved,false,'centripetal');
    let drawnLength;
    m.userData.curve=()=>drawnLength===undefined?undefined:curve;
    m.userData.run=(points,upto=1)=>{
      if(drawnLength===upto&&saved.length===points.length&&points.every((p,i)=>p.equals(saved[i])))return;
      saved.length=points.length;
      for(let i=0;i<points.length;i++){
        if(saved[i])saved[i].copy(points[i]);
        else saved[i]=points[i].clone();
      }
      curve.needsUpdate=true;drawnLength=upto;
      nrm.set(0,0,0);
      for(let i=0;i<n;i++){
        const t=i/seg*upto;
        curve.getPoint(t,p);
        // Same central difference as Curve.getTangent, with reused vectors.
        curve.getPoint(Math.max(0,t-.0001),before);
        curve.getPoint(Math.min(1,t+.0001),after);
        tan.subVectors(after,before).normalize();
        if(i===0){nrm.copy(Math.abs(tan.y)>.9?right:up0);}
        else nrm.copy(prev);
        nrm.addScaledVector(tan,-nrm.dot(tan)).normalize();prev.copy(nrm);bin.crossVectors(tan,nrm);
        for(let j=0;j<=sides;j++){
          const c=cos[j],s=sin[j],k=(i*(sides+1)+j)*3;
          const x=nrm.x*c+bin.x*s,y=nrm.y*c+bin.y*s,z=nrm.z*c+bin.z*s;
          pos[k]=p.x+x*r;pos[k+1]=p.y+y*r;pos[k+2]=p.z+z*r;nor[k]=x;nor[k+1]=y;nor[k+2]=z;
        }
      }
      geo.attributes.position.needsUpdate=geo.attributes.normal.needsUpdate=true;
      geo.computeBoundingBox();
    };
    return m;
  }
  // Points of a soft lead between two ends. Each end is {p,d}: place and the
  // direction in which the cable leaves it. floor keeps it on the table.
  function drape(a,b,{slack=.35,floor=null,r=2,sag=0,via=[]}={}){
    const l=Math.max(18,a.p.distanceTo(b.p)*slack),stub=Math.min(6,l*.2),pts=[];
    const a1=a.p.clone().addScaledVector(a.d,stub),b1=b.p.clone().addScaledVector(b.d,stub);
    pts.push(a.p.clone());
    if(via.length){
      pts.push(a1,a.p.clone().addScaledVector(a.d,Math.min(l,60)));for(const v of via)pts.push(v.clone());
      pts.push(b.p.clone().addScaledVector(b.d,Math.min(l,60)),b1);
    }else{
      // One even curve. A lead that has to turn back gets a wide loop.
      const turn=Math.max(l,34*(1+a.d.dot(b.d))),c=new T.CubicBezierCurve3(a1,a.p.clone().addScaledVector(a.d,turn),b.p.clone().addScaledVector(b.d,turn),b1);
      for(let i=0;i<=9;i++)pts.push(c.getPoint(i/9));
    }
    pts.push(b.p.clone());
    const m=pts.length-1;
    if(sag)pts.forEach((p,i)=>{if(i>1&&i<m-1)p.y-=sag*Math.sin(i/m*PI);});
    if(floor!==null)pts.forEach((p,i)=>{if(i>0&&i<m&&p.y<floor+r)p.y=floor+r;});
    return pts;
  }
  const q0=new T.Quaternion(),flip=new T.Quaternion().setFromAxisAngle(V(0,1,0),PI),m0=new T.Matrix4(),s0=V(),seatDirection=V();
  // Put a plug in front of a socket, nose towards it. parent holds the plug.
  function seat(plug,socket,gap=0,spin=0){
    const parent=plug.parent;parent.updateWorldMatrix(true,false);socket.updateWorldMatrix(true,false);
    m0.copy(parent.matrixWorld).invert().multiply(socket.matrixWorld);
    m0.decompose(plug.position,q0,s0);
    const out=seatDirection.set(0,0,1).applyQuaternion(q0);
    plug.position.addScaledVector(out,gap);
    plug.quaternion.copy(q0).multiply(flip);
    if(spin)plug.rotateZ(spin);
    return plug;
  }
  // Cable end of a plug in the space of `space`.
  function tail(plug,space,x=0,y=0,z){
    plug.updateWorldMatrix(true,false);space.updateWorldMatrix(true,false);
    const back=z??plug.userData.back??0;
    m0.copy(space.matrixWorld).invert().multiply(plug.matrixWorld);
    const p=V(x,y,back).applyMatrix4(m0),e=V(x,y,back-1).applyMatrix4(m0);
    return {p,d:e.sub(p).normalize()};
  }
  // ---- shared details
  // Box header for the flat cable: open face towards +z, a swinging lock at
  // each end.
  function header(parent,x,y,z,label='Flat cable socket'){
    const g=group(parent,label,x,y,z),W=58;
    slab(g,rr(W,10,1),9,M.black,9,.4,label,[hole(W-4,6.6,.6)]);
    slab(g,rr(W-3,8,.6),1,M.void,1.2,0,label);
    for(let i=0;i<20;i++)for(const v of [-1.27,1.27])mesh(g,new T.BoxGeometry(.6,.6,5),M.gold,(i-9.5)*2.54,v,3.6,label);
    const latches=[];
    for(const s of [-1,1]){
      block(g,5,11,5,M.black,s*(W/2+2.4),0,2.6,.7,label);
      const l=moving(group(g,'Side lock of the flat cable socket',s*(W/2+3),0,4.4));
      block(l,3.2,7.4,13,M.black,s*.3,0,6,.8);block(l,4.6,7.4,2.6,M.black,-s*.9,0,12.4,.7);
      block(l,5.4,8.6,3,M.rubber,s*1.6,0,9.4,.8);
      l.userData.side=s;bake(l);latches.push(l);
    }
    const anchor=new T.Object3D();anchor.position.set(0,0,9);g.add(anchor);
    return {g,latches,anchor};
  }
  function latch(part,open){for(const l of part.userData.latches)l.rotation.y=l.userData.side*open*.62;}
  function phillips(parent,r,x,y,z,axis='z',mat=M.nickel){
    const g=group(parent,'',x,y,z);
    const h=new T.SphereGeometry(r*1.32,18,7,0,PI*2,0,PI*.27);h.rotateX(PI/2);h.translate(0,0,-r*.88);
    mesh(g,h,mat);
    for(const a of [0,PI/2]){const s=mesh(g,new T.BoxGeometry(r*1.15,r*.24,.2),M.void,0,0,r*.4);s.rotation.z=a+.4;}
    if(axis==='y')g.rotation.x=-PI/2;if(axis==='-y')g.rotation.x=PI/2;
    return g;
  }
  // ================= screen
  function screen(){
    const g=group(null,'New 13.3-inch screen');
    slab(g,rr(310,192,7),3.2,M.glass,0,.9,'New 13.3-inch screen',[],4);
    const area=mesh(g,new T.PlaneGeometry(294,166),M.display,0,3,.06);area.name='Display area';area.userData.still=true;
    for(const s of [-1,1])mesh(g,new T.CircleGeometry(.7,12),M.void,s*96,-87.5,.1);
    slab(g,rr(306,188,9),6,M.gloss,-3,1.6,'Back of the new screen',[],4);
    slab(g,rr(306,188,9),4,M.gloss,-8,1.6,'Back of the new screen',[hole(196,104,9)],4);
    // Rows of spare holes for the hooks.
    const dot=[];
    for(const s of [-1,1])for(let i=0;i<4;i++)for(let j=0;j<7;j++)dot.push([s*(58+i*6.4)+(j%2?1.6:0),(j-3)*10.4]);
    for(const [x,y] of dot){const m=mesh(g,new T.CircleGeometry(.95,10),M.void,x,y,-9.12,'Back of the new screen');m.rotation.y=PI;}
    const back=group(g,'',0,0,-9);back.rotation.y=PI;
    const h=header(back,0,0,-4);
    slab(back,rr(78,18,2),.6,M.void,.25,0,'Flat cable socket');
    for(const x of [-75,75])for(const y of [-13,13]){
      const c=group(g,'Hook on the back of the screen',x,y,-9);
      block(c,13,10,4,M.clear,0,0,-2,1);block(c,8.4,7.6,11,M.clear,0,0,-8.6,1);
      block(c,7.2,2.2,16,M.lime,0,2.7,-10,.8);block(c,7.2,2.2,16,M.lime,0,-2.7,-10,.8);
      for(const v of [-1,1])block(c,7.2,1.6,3.4,M.lime,0,v*4.3,-13.6,.5);
    }
    g.userData.latches=h.latches;g.userData.socket=h.anchor;
    return bake(g);
  }
  // ================= metal bracket behind the frame
  const boxShape=(w=178)=>poly([[-w/2,-25],[w/2,-25],[w/2,15],[w/2-17,15],[w/2-27,25],[-w/2+27,25],[-w/2+17,15],[-w/2,15]]);
  function bracket(){
    const g=group(null,'Metal holder for the radio box');
    const holes=[hole(61,12,5,-1,-12)];
    for(const x of [-75,75])for(const y of [-13,13])holes.push(hole(18,13,.8,x,y>0?y-3:y));
    for(const x of [-46,46])for(const y of [-14,9])holes.push(round(1.7,x,y));
    slab(g,poly([[-90,-26.3],[90,-26.3],[90,16.3],[-90,16.3]]),1.3,M.steel,0,.25,'',holes);
    for(const s of [-1,1]){
      const arm=(w,y,len,x)=>{
        const sh=rr(w,len,2);sh.holes.push(round(1.8,0,-10),round(1.8,0,2));sh.holes.push(rr(3.4,8,1.7,0,-18,T.Path));
        const m=slab(g,sh,1.2,M.steel,0,.2);m.geometry.rotateX(PI/2);m.position.set(x,y,-len/2);
      };
      arm(15,15.1,48,s*81.6);arm(22,-26.3,48,s*78);
    }
    return bake(g);
  }
  // ================= frame
  function frame({bracket:withBracket=true}={}){
    const g=group(null,'Black front frame');
    slab(g,rr(274,164,9),5,M.abs,0,1.5,'',[hole(247,139,7)],4);
    slab(g,rr(245.4,137.4,6.4),5,M.abs,-.4,.7,'',[hole(236,128,6)],3);
    slab(g,rr(249,141,7),1,M.void,-3.4,0,'',[hole(240,132,6)]);
    // Sloped inner walls down to the sunken face.
    const a=[236,128],b=[212,106],z0=-.9,z1=-10,pos=[],nor=[];
    const loop=(w,h,r,z)=>rr(w,h,r).getPoints(8).map(p=>[p.x,p.y,z]);
    const A=loop(...a,6,z0),B=loop(...b,5,z1);A.push(A[0]);B.push(B[0]);
    for(let i=0;i<A.length-1;i++)pos.push(...A[i],...A[i+1],...B[i],...A[i+1],...B[i+1],...B[i]);
    const wall=new T.BufferGeometry();wall.setAttribute('position',new T.Float32BufferAttribute(pos,3));wall.computeVertexNormals();
    const wallMat=M.absWall||(M.absWall=std(0x24262b,.6,0,{side:T.DoubleSide}));
    mesh(g,wall,wallMat);
    slab(g,rr(214,108,5),2.4,M.abs,-9.8,.2,'Sunken face of the frame',[hole(184,50,1)]);
    const holes=[hole(58,9.6,1.4,0,-1)];
    for(const x of [-75,75])for(const y of [-13,13])holes.push(hole(17,13,.8,x,y));
    for(const x of [-43,43])for(const y of [-14.5,14.5])holes.push(round(4.4,x,y));
    slab(g,rr(188,54,1.6),7,M.abs,-4.6,.8,'Middle plate of the frame',holes,3);
    for(const y of [-24,24])block(g,1.6,4,.8,M.absDark,0,y,-4.4,.3);
    // Skirt behind the rim, ribs, and the legs along the lower edge.
    slab(g,rr(262,152,7),40,M.abs,-4,.6,'',[hole(256,146,5)]);
    for(const s of [-1,1]){
      block(g,2.4,140,16,M.absDark,s*112,0,-20,.4);block(g,250,2.2,14,M.absDark,0,s*60,-19,.4);
      block(g,18,9,22,M.abs,s*127,-77,-15,3);
    }
    block(g,268,9,16,M.abs,0,-78,-9,3);
    for(const x of [-70,0,70]){
      block(g,13,3,19,M.abs,x,-75,-51,1);block(g,13,6,4,M.abs,x,-77.5,-57,1);
      for(const s of [-1,1])block(g,2,7,30,M.abs,x+s*7.4,-78,-34,.6);
    }
    for(const x of [-92,92])block(g,11,3,14,M.abs,x,74.5,-49,1);
    if(withBracket){const m=bracket();m.position.z=-12.3;g.add(m);}
    return bake(g);
  }
  // ================= radio box
  const DEPTH=105;
  const names=[[-76,13.2,'AVM360'],[-62.6,13.2,'AR'],[-74.3,-22.2,'Radio-ANT'],[-54.3,-22.4,'USB'],[-38,-18.7,'MIC'],[-37.7,1.6,'HDMI IN'],[-16,5.2,'Type-C'],
    [-22,-8.6,'USB-OTG'],[-21.7,-21.6,'HDMI OUT'],[-.4,-20.2,'Optical'],[.4,-4.6,'Coaxial'],[23.6,23,'VIN'],[39,23,'CEN'],[54,23,'SUB'],[9,-3.6,'RIN'],[25.4,-3.6,'RR'],[40.4,-3.6,'FR'],
    [16.5,-19.2,'LIN'],[31.8,-19.2,'RL'],[47,-19.2,'FL'],[69.5,-19.6,'Power'],[-55,14,'WIFI'],[-41.4,14,'BT'],[-28.2,14,'WIFI'],[-14.6,14.4,'4G'],[.2,14,'4G'],[62.6,12.8,'GPS']];
  function box(){
    const g=group(null,'Radio box');
    const body=slab(g,boxShape(),DEPTH,M.receiverShell,0,.7,'',[],2);body.userData.pickLabel='Radio box';
    // Fan side: raised field, round grille, plain field beside it.
    const top=group(g,'',0,25,0);top.rotation.x=-PI/2; // local x right, y to the back, z up
    const field=(w,h,x,y,r)=>{const s=rr(w,h,r,x,y);slab(top,s,.7,M.receiverPlate,.6,.3);};
    field(52,50,-29,36,5);field(52,50,29,36,5);
    const fan=group(top,'Fan grille on the radio box',-29,36,0);
    ring(fan,19.4,21,.6,M.steelEdge,0,0,1);
    for(let i=0;i<14;i++){
      const a=i/14*PI*2,s=new T.Shape(),P=(r,t)=>[r*Math.cos(t),r*Math.sin(t)];
      const e=[P(7.4,a),P(12.6,a+.2),P(18.4,a+.62),P(18.4,a+.86),P(12.4,a+.5),P(7.4,a+.36)];
      s.moveTo(...e[0]);s.quadraticCurveTo(...e[1],...e[2]);s.lineTo(...e[3]);s.quadraticCurveTo(...e[4],...e[5]);s.closePath();
      mesh(fan,new T.ShapeGeometry(s,5),M.void,0,0,.72);
    }
    rod(fan,5.6,.5,1.1,M.steel);
    for(const [x,y] of [[-60,6],[60,6],[-56,72],[0,80],[56,72],[-24,92],[24,92]])phillips(top,2,x,y,.2);
    // Threaded holes where the holder is screwed on: shoulders and underneath.
    for(const s of [-1,1]){
      for(const z of [-7.3,-19.3]){const h=rod(g,1.7,0,.1,M.void,0,0,'Small hole in the radio box',1.7,14);h.rotation.x=-PI/2;h.position.set(s*81.6,15.1,z);}
      const h=rod(g,1.9,0,.1,M.void,0,0,'Small hole in the radio box',1.9,14);h.rotation.x=PI/2;h.position.set(s*78,-25.1,-19.3);
      // Air slots in the sides.
      for(let i=0;i<9;i++)for(const y of [-15,-4]){const m=mesh(g,new T.PlaneGeometry(3,8),M.void,s*89.12,y,-22-i*8.4,'Air slots in the side');m.rotation.y=s*PI/2;}
    }
    for(let i=0;i<14;i++)for(const z of [-34,-62]){const m=mesh(g,new T.PlaneGeometry(2.6,16),M.void,-52+i*8,-25.12,z,'Air slots underneath');m.rotation.x=PI/2;}
    // Front face: pressed ribs, long socket, card slots, tiny switch.
    const rib=(x0,x1,y)=>{const s=rr(x1-x0,6.4,3.2,(x0+x1)/2,y);slab(g,s,1.2,M.steel,.9,.55);};
    rib(-80,-46,17.4);rib(-80,-42,6.6);rib(34,80,14.4);rib(26,80,3.6);
    slab(g,rr(62,1.6,.8,-7,1.4),.8,M.steel,.6,.35);
    const h=header(g,-9,-13,0);
    const slot=(x,y,w,l)=>{slab(g,rr(w,2,.5,x,y),.3,M.void,.16,0,l);slab(g,rr(w+2,3.4,.8,x,y),.3,M.steelEdge,.1,0,l,[hole(w,2,.5,x,y)]);};
    slot(-57.5,-14.4,13,'Card slot');slot(56,-17,19,'Card slot');
    slab(g,rr(4,3,.4,34,-14.6),.3,M.void,.16,0,'Reset hole');slab(g,rr(1.7,1.7,.8,41,-15),.3,M.void,.16,0,'Reset hole');
    const sw=group(g,'Tiny white switch',-72,-11.6,0);
    slab(sw,rr(8,4.2,.5),1,M.steelEdge,.5,.15,'',[hole(6.6,2.9,.3)]);slab(sw,rr(6.6,2.9,.3),.3,M.void,.12,0);
    const slider=moving(group(sw,'Tiny white switch',-1.4,0,0));block(slider,3,2.5,3.2,M.white,0,0,1.1,.4);bake(slider);
    // Back face, local x to the right when you look at the back, z out.
    const back=group(g,'',0,0,-DEPTH);back.rotation.y=PI;
    // Narrow visible lip where the stamped rear plate meets the shell.
    // Keep the front of this plate below the existing port lettering.
    slab(back,boxShape(177.2),.18,M.steelEdge,.075,.025,'Radio box',[],1);
    const rearFace=poly([[-87.5,-24.3],[87.5,-24.3],[87.5,14.2],[70.8,14.2],
      [60.8,24.3],[-60.8,24.3],[-70.8,14.2],[-87.5,14.2]]);
    slab(back,rearFace,.105,M.receiverPlate,.115,.018,'Radio box',[],1);
    const sockets={},spot=(key,x,y,z)=>{const o=new T.Object3D();o.position.set(x,y,z);back.add(o);sockets[key]=o;return o;};
    decal(back,176,49,8,(c,w,hh)=>{
      c.fillStyle='#23282d';c.font='600 19px "DM Sans Var",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';
      for(const [x,y,t] of names)c.fillText(t,w/2+x*8,hh/2-y*8);
    },0,0,.14);
    const camera=(key,x,w,label)=>{
      const s=group(back,label,x,5,0);
      slab(s,rr(w+.55,11.15,.6),.55,M.steelEdge,.52,.10,label);
      slab(s,rr(w,10.6,.5),6,M.white,4.6,.35,label,[hole(w-2.2,8.2,.3)]);
      slab(s,rr(w-2,8.4,.3),.4,M.nylon,.63,0,label);
      const n=key==='avm'?6:5;for(let i=0;i<n;i++)for(const v of [-1.7,1.7])mesh(s,new T.BoxGeometry(.6,.6,3),M.nickel,(i-(n-1)/2)*2,v,2,label);
      block(s,6,1.4,4,M.white,0,5.6,2.6,.3,label);spot(key,x,5,4.6);
    };
    camera('avm',-76,14.6,'AVM360 socket');camera('ar',-60.6,13,'AR socket');
    // Round radio antenna socket.
    const ant=group(back,'Radio-ANT socket',-74.3,-12.7,0);
    turned(ant,[[4.85,.14],[6.4,.14],[6.8,.48],[6.75,5.72],[6.49,6.19],
      [5.45,6.19],[5.03,5.83],[4.95,1.53],[4.85,.14]],M.nickel);
    turned(ant,[[1.9,.35],[4.98,.35],[5,1.33],[4.15,2.24],[2.43,2.13],[1.9,1.61],[1.9,.35]],M.boot);
    rod(ant,1.9,1.4,1.7,M.void);spot('antenna',-74.3,-12.7,6.2);
    // Two USB ports, one above the other.
    const usb=(x,y,key,label)=>{
      const s=group(back,label,x,y,0);
      slab(s,rr(15,6.6,.6),8,M.nickel,2.2,.25,label,[hole(13.4,5.2,.3)]);
      // The dark liner sits over the solid case mesh, behind the stamped lip.
      slab(s,rr(13.6,5.4,.3),.2,M.void,.29,0,label);
      block(s,11.4,1.35,3.4,M.black,0,.94,-.12,.2,label);if(key)spot(key,x,y,2.2);
    };
    slab(back,rr(16.8,17,.8,-54.3,-11),1.2,M.steelEdge,1.1,.3,'USB ports',
      [hole(14.2,5.7,.4,-54.3,-7),hole(14.2,5.7,.4,-54.3,-15)]);
    usb(-54.3,-7,'usbTop','USB port');usb(-54.3,-15,'usbLow','USB port');usb(-22,-3,'otg','USB-OTG port');
    const mic=group(back,'MIC socket',-38,-12.4,0);ring(mic,1.9,3.8,3.6,M.black,0,0,3);rod(mic,1.9,.1,.5,M.void);ring(mic,1.8,2.5,3.7,M.nickel,0,0,3.1);spot('mic',-38,-12.4,3.1);
    const wide=(x,y,label)=>{
      const shell=poly([[-8,3],[8,3],[8,-.6],[5.8,-3],[-5.8,-3],[-8,-.6]]);
      const mouth=[[-7,2.1],[7,2.1],[7,-.3],[5.3,-2.1],[-5.3,-2.1],[-7,-.3]];
      const k=group(back,label,x,y,0);
      slab(k,shell,2,M.nickel,1.2,.2,label,[poly(mouth)]);
      slab(k,poly(mouth),.19,M.void,.34,0,label);
      block(k,10,.88,.89,M.black,0,.3,.64,.18,label);
    };
    wide(-37.7,7.3,'HDMI IN socket');wide(-21.7,-15.7,'HDMI OUT socket');
    const tc=group(back,'Type-C port',-16,9.7,0);slab(tc,rr(9.4,3.6,1.8),2,M.nickel,1.2,.2,'',[hole(8,2.3,1.1)]);slab(tc,rr(8,2.3,1.1),.22,M.void,.31,0);block(tc,5.6,.7,1,M.black,0,0,.5,.2);
    const op=group(back,'Optical socket',-.4,-11.8,0);block(op,10,10,3.4,M.black,0,0,1.4,.6);slab(op,rr(6.4,6.4,1.2),.3,M.absDark,3.2,0);
    // Colored round sockets.
    const rca=(x,y,mat,key,label)=>{
      const s=group(back,label,x,y,0);
      turned(s,[[3.6,.1],[5.43,.1],[5.6,.33],[5.6,1.22],[5.36,1.6],
        [4.16,1.6],[4.16,10.2],[4.05,10.57],[3.81,10.72],[3.5,10.72],[3.6,.1]],M.nickel,label);
      turned(s,[[1.88,9.25],[3.58,9.25],[3.6,10.8],[3.43,11.1],
        [2.12,11.1],[1.88,10.82],[1.88,9.25]],mat,label);
      rod(s,1.87,9.31,9.52,M.void,0,0,label,1.87,16);
      if(key)spot(key,x,y,11);
    };
    rca(16.5,18,M.yellow,'vin','Round yellow socket VIN');rca(31.8,18,M.green,'','Green round socket');rca(47,18,M.black,'','Black round socket');
    for(const [i,x] of [16.5,31.8,47].entries()){rca(x,3.2,M.red,'','Red round socket '+(i+1));rca(x,-11.4,M.white,'','White round socket '+(i+1));}
    rca(.4,4.4,M.orange,'','Orange round socket');
    // Gold screw sockets along the top edge.
    const gold=(x,y,key,label)=>{
      const s=group(back,label,x,y,0);
      hex(s,8,.12,2.6,M.gold,0,0,label);
      turned(s,[[1.6,2.6],[3.48,2.6],[3.48,2.86],[3.04,3.12],
        [3.04,9.36],[3.11,9.6],[2.94,10],[2.36,10],[2.2,9.7],[1.6,2.6]],M.gold,label,24);
      screwThread(s,label);
      turned(s,[[.69,9.58],[2.39,9.58],[2.44,9.88],[2.27,10.2],[.75,10.2],[.69,9.58]],M.white,label,20);
      rod(s,.69,9.59,9.76,M.void,0,0,label,.69,10);
      rod(s,.39,9.76,10.01,M.gold,0,0,label,.39,8);
      spot(key,x,y,10.2);
    };
    gold(-56.6,20.4,'wifi','WIFI socket');gold(-41.4,20.4,'bt','BT socket');gold(-28.2,20.4,'wifi2','WIFI socket 2');gold(-14.6,20.4,'lte','4G socket');gold(.2,20.4,'lte2','4G socket 2');gold(62.6,19.4,'gps','GPS socket');
    // Wide black power socket with its blue fuse.
    const pw=group(back,'Wide black power socket',69.5,-6.6,0);
    slab(pw,poly([[-17,9.4],[17,9.4],[17,-9.6],[-17,-9.6]]),9,M.black,7,.5,'',[hole(31,9.4,.4,0,3.2),hole(24,5.6,.4,3.4,-5.4)]);
    slab(pw,rr(33,18,.4),.4,M.void,.5,0);
    for(let i=0;i<10;i++)for(const v of [1.2,5.2])mesh(pw,new T.BoxGeometry(.9,.9,4.6),M.nickel,(i-4.5)*2.9+(i>4?.7:-.7),v,2.6);
    block(pw,5,4,6,M.black,-1,11,3.4,.5);
    const fuse=group(pw,'Blue fuse 15',5.6,-5.2,6);
    block(fuse,20.5,5.4,6.4,M.blueFuse,0,0,1.6,1.4);for(const s of [-1,1])block(fuse,5.6,4.6,6,M.blueFuse,s*7.2,0,2,1.2);
    decal(fuse,7,4,24,(c,w,hh)=>{c.fillStyle='#f3f8ff';c.font='700 78px "DM Sans Var",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('15',w/2,hh/2+4);},0,0,5.1,'Blue fuse 15');
    spot('power',69.5,-3.4,7);
    for(const [x,y] of [[-49.6,7.4],[-24.2,6.8],[-9.4,-2.4],[23.6,10.6],[38.6,10.6],[23.6,-4.3],[38.6,-4.3],[70,9.6]])phillips(back,1.7,x,y,.2);
    g.userData={...g.userData,sockets,slider,latches:h.latches,socket:h.anchor,depth:DEPTH};
    return bake(g);
  }
  // ================= winged cover
  function cover(){
    const g=group(null,'New winged cover');
    // Middle: an arch, open to the front, with ribs inside.
    const W=112,H=52,back=-88,front=-34,t=2.6;
    const arch=new T.Shape();
    const outline=(s,k)=>{s.moveTo(-W+k,0);s.lineTo(-W+k,H-26);s.quadraticCurveTo(-W+k,H-k,-W+30,H-k);s.lineTo(W-30,H-k);s.quadraticCurveTo(W-k,H-k,W-k,H-26);s.lineTo(W-k,0);s.closePath();return s;};
    outline(arch,0);const inner=outline(new T.Path(),t);arch.holes.push(inner);
    slab(g,arch,front-back,M.abs,front,.6);
    slab(g,outline(new T.Shape(),.4),t,M.abs,back+t,.5);
    for(const x of [-58,-7,7,58])block(g,2.4,H-4,front-back-8,M.absDark,x,H/2-1,(front+back)/2-3,.4);
    block(g,2*W,2.4,front-back,M.absDark,0,1.2,(front+back)/2,.4);
    // Wings: a curved top that comes forward beside the screen and runs out.
    const N=18,K=12;
    for(const s of [-1,1]){
      const rows=[];
      for(let i=0;i<=N;i++){
        const u=i/N,x=W-3+61*u,h=46*Math.pow(1-u*u,.72)+.8,z1=0-2*u,row=[];
        for(let j=0;j<=K;j++){
          const v=j/K,z=z1+(back+4-z1)*v;
          // rolls up from the front edge, level across the top, down at the back
          const y=h*Math.min(1,Math.pow(Math.min(1,v/.34),.55))*(v>.86?1-.18*((v-.86)/.14)**2:1);
          row.push([s*x,y,z]);
        }
        rows.push(row);
      }
      for(const inner of [0,1]){
        const pos=[],idx=[];
        for(const row of rows)for(const [x,y,z] of row)pos.push(x-(inner?s*1.2:0),inner?Math.max(0,y-t):y,z-(inner?1.4:0));
        for(let i=0;i<N;i++)for(let j=0;j<K;j++){const a=i*(K+1)+j,b=a+1,c=a+K+1,d=c+1;if((s>0)!==!!inner)idx.push(a,c,b,b,c,d);else idx.push(a,b,c,b,d,c);}
        const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();
        mesh(g,geo,inner?M.absDark:M.abs,0,0,0,s<0?'Left wing of the new cover':'Right wing of the new cover');
      }
      // Rim along the seam and the wall beside the screen.
      block(g,62,2.6,2.4,M.abs,s*(W+27),1.3,-1.4,.6);block(g,62,2.6,2.4,M.abs,s*(W+27),1.3,back+5,.6);
      const side=new T.Shape();side.moveTo(0,0);rows[0].forEach(([,y,z])=>side.lineTo(-z,y));side.lineTo(-back-4,0);side.closePath();
      const wall=slab(g,side,t,M.abs,0,.3);wall.geometry.rotateY(PI/2);wall.position.set(s*(W-3)-(s>0?0:t)*0-t/2,0,0);
      // Clips that point down.
      for(const z of [-14,-70]){
        const c=group(g,'Clip of the new cover',s*(W+22),0,z);
        block(c,9,14,2.6,M.abs,0,-6,0,.8);for(const v of [-1,1]){const f=block(c,3,15,2.4,M.black,v*3.2,-14,0,1);f.rotation.z=v*.2;}
        block(c,7,4,2.4,M.black,0,-21,0,1.4);
      }
    }
    for(const x of [-52,52])block(g,7,16,7,M.absDark,x,-7,back+14,1,'Clip of the new cover');
    return bake(g);
  }
  // ================= flat striped cable
  const stripes=canvas(320,16,(c,w,h)=>{
    const col=['#8a4a2c','#c9352f','#e07a2c','#ecc06a','#4f8f56','#3565b8','#6f5aa3','#8d9196','#eceae2','#3a3c40'];
    for(let i=0;i<40;i++){const x=i*8;c.fillStyle=col[i%10];c.fillRect(x,0,8,h);c.fillStyle='rgba(255,255,255,.22)';c.fillRect(x+2,0,2,h);c.fillStyle='rgba(0,0,0,.34)';c.fillRect(x+7,0,1,h);}
  });
  const stripeMat=new T.MeshStandardMaterial({map:stripes,roughness:.59,side:T.DoubleSide});
  function idc(parent){
    const g=moving(group(parent,'Flat cable plug'));
    block(g,53,6,8,M.black,0,0,4,.6);block(g,53,6.4,3,M.rubber,0,0,-1.8,.6);block(g,10,1.4,6,M.black,0,3.4,4,.4);
    for(let i=0;i<20;i++)for(const v of [-1.27,1.27])mesh(g,new T.BoxGeometry(.9,.9,.2),M.void,(i-9.5)*2.54,v,8.02);
    g.userData.back=-3.2;
    return bake(g);
  }
  function ribbon(){
    const g=group(null,'Flat cable'),W=50.8,seg=60,n=seg+1,geo=new T.BufferGeometry();
    const pos=new Float32Array(n*2*3),uv=new Float32Array(n*4),idx=[];
    for(let i=0;i<n;i++){uv.set([0,i/seg*12,1,i/seg*12],i*4);if(i<seg){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2);}}
    geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
    geo.boundingSphere=new T.Sphere(V(),1e4);
    const m=mesh(g,geo,stripeMat,0,0,0,'Flat cable');m.frustumCulled=false;moving(m);
    if(stripes){stripes.wrapT=T.RepeatWrapping;}
    // points: [{p:Vector3, x?:Vector3}] centre line and optional wide direction.
    const right=V(1,0,0),x=V(),p=V(),centers=[],across=[];
    const c=new T.CatmullRomCurve3(centers,false,'centripetal');
    g.userData.run=points=>{
      if(centers.length===points.length&&points.every((q,i)=>
        q.p.equals(centers[i])&&(q.x||right).equals(across[i])))return;
      centers.length=across.length=points.length;
      for(let i=0;i<points.length;i++){
        const q=points[i];
        (centers[i]||(centers[i]=V())).copy(q.p);
        (across[i]||(across[i]=V())).copy(q.x||right);
      }
      for(let i=0;i<n;i++){
        const t=i/seg;c.getPoint(t,p);
        const f=t*(points.length-1),k=Math.min(points.length-2,Math.floor(f));
        x.copy(across[k]).lerp(across[k+1],f-k).normalize().multiplyScalar(W/2);
        const k6=i*6;
        pos[k6]=p.x-x.x;pos[k6+1]=p.y-x.y;pos[k6+2]=p.z-x.z;
        pos[k6+3]=p.x+x.x;pos[k6+4]=p.y+x.y;pos[k6+5]=p.z+x.z;
      }
      geo.attributes.position.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingBox();
    };
    // The plug at the box end and the plug at the screen end.
    g.userData.boxEnd=idc(g);g.userData.screenEnd=idc(g);
    return g;
  }
  // ================= plugs and leads
  const wireHues=[0xc7372f,0x2f63b5,0xe8e4d8,0x27292c,0xe08a2b,0x3f9150,0x7d56a4,0xe6c33b,0x8b5a34,0x8f959a];
  const wireMats=wireHues.map(c=>std(c,.46));
  // A white plug housing. open: a shroud that receives the other one.
  function whitePlug(name,w,h,open,label=false){
    const g=moving(group(null,name)),len=24;
    if(open){
      slab(g,rr(w+4,h+4,1.4),17,M.white,17,.5,'',[hole(w+.8,h+.8,.6)]);block(g,w+4,h+4,9,M.nylon,0,0,-3.6,1);
      slab(g,rr(w,h,.6),.6,M.void,1.4,0);
      const n=Math.round(w/3.6);for(let i=0;i<n;i++)for(const v of h>17?[-6,-2,2,6]:[-3,3])mesh(g,new T.BoxGeometry(.8,.8,8),M.nickel,(i-(n-1)/2)*3.3,v,5);
      block(g,9,2,7,M.white,0,h/2+3,12,.5);
      for(const s of [-1,1])block(g,1.6,h*.6,14,M.nylon,s*(w/2+2.6),0,8,.4);
      g.userData.back=-8;g.userData.mouth=17;
    }else{
      block(g,w,h,len,M.white,0,0,3,1);block(g,w+1.6,h+1.6,5,M.nylon,0,0,-8,1);
      const n=Math.round(w/3.6);for(let i=0;i<n;i++)for(const v of h>17?[-6,-2,2,6]:[-3,3])slab(g,rr(1.8,1.8,.2,(i-(n-1)/2)*3.3,v),.2,M.void,15.12,0);
      block(g,8,1.8,17,M.white,0,h/2+1.6,2,.6);block(g,9,3,4.4,M.nylon,0,h/2+2.4,-6,.8,'Release tab of the white plug');block(g,8,1.4,2.4,M.nylon,0,h/2+2.6,8,.4);
      for(const s of [-1,1])for(let i=0;i<3;i++)block(g,.8,h*.7,1.2,M.nylon,s*(w/2+.3),0,-2+i*3,.2);
      g.userData.back=-10;g.userData.nose=15;
    }
    g.userData.w=w;g.userData.h=h;
    if(label){const l=tag(g,w*.62,12,0,0,0,'Label on the white plug');l.geometry.rotateX(-PI/2);l.position.set(0,h/2+2.4,-1.6);}
    return bake(g);
  }
  // Blank paper label around a part.
  function tag(parent,w,h,x,y,z,label='Paper label'){
    const m=slab(parent,rr(w,h,.8),.35,M.paper,0,.1,label);m.position.set(x,y,z);return m;
  }
  // A bunch of single wires between a plug and the start of a sleeve.
  function pigtail(count,spreadX,spreadY,label){
    const list=[];
    for(let i=0;i<count;i++){
      const rows=spreadY>8?3:2,cols=Math.ceil(count/rows),c=i%cols,r=Math.floor(i/cols);
      list.push({w:cable(1.05,wireMats[(i*3+r)%10],label,16,6),x:(cols>1?c/(cols-1)-.5:0)*spreadX,y:(rows>1?r/(rows-1)-.5:0)*spreadY});
    }
    return list;
  }
  function lay(list,plug,space,to){
    // to: {p,d} start of the sleeve, d pointing away from the plug
    const n=list.length;
    list.forEach(({w,x,y},i)=>{
      const a=tail(plug,space,x,y),r=2.6*Math.sqrt((i+.5)/n),t=i*2.4;
      const e=to.p.clone().add(V(Math.cos(t)*r,Math.sin(t)*r*.8,Math.sin(t)*r*.6));
      const l=a.p.distanceTo(e);
      w.userData.run([a.p,a.p.clone().addScaledVector(a.d,l*.34),e.clone().addScaledVector(to.d,-l*.3),e,e.clone().addScaledVector(to.d,4)]);
    });
  }
  function powerPlug(){
    const g=moving(group(null,'Big black plug'));
    block(g,30,8.4,14,M.black,0,0,7,.8);block(g,33,12,16,M.rubber,0,0,-7,1.4);block(g,5,3,17,M.black,-1,6.6,1,.6);
    for(let i=0;i<5;i++)block(g,31,.8,.8,M.black,0,6.2,-3-i*2.2,.3);
    g.userData.back=-15;return bake(g);
  }
  function yellowPlug(){
    const g=moving(group(null,'Round yellow plug'));
    ring(g,4.35,5.3,10,M.nickel,0,0,10);rod(g,1.5,0,15,M.nickel,0,0,'',.9,14);
    rod(g,6.6,-22,0,M.yellow,0,0,'',6.6,30);rod(g,3.4,-31,-22,M.yellow,0,0,'',6.4,24);
    for(let i=0;i<5;i++){const t=mesh(g,new T.TorusGeometry(6.6,.35,6,26),M.yellow,0,0,-4-i*3.4);}
    g.userData.back=-31;return bake(g);
  }
  function caseBox(){
    const g=moving(group(null,'Small box on the harness'));
    block(g,62,16,44,M.black,0,0,0,2.4,'',1.2);
    const l=tag(g,40,26,0,0,0,'Label on the small box');l.geometry.rotateX(-PI/2);l.position.set(0,8.4,0);
    for(const z of [-1,1])block(g,24,9,5,M.absDark,0,0,z*23,1);
    return bake(g);
  }
  function blueEnd(){
    const g=moving(group(null,'Thin blue wire'));
    rod(g,2,-9,3,M.blueWire||(M.blueWire=std(0x2a6fe0,.4)),0,0,'',2,14);rod(g,1.2,3,8,M.nickel,0,0,'',1,10);
    g.userData.back=-9;return bake(g);
  }
  // Harness: car side ends, small box, radio side ends. The leads follow.
  function harness(name='Harness for the 8-inch radio'){
    const g=group(null,name);
    const wide=whitePlug('Wide white plug of the harness',46,19,true,true),small=whitePlug('Small white plug of the harness',30,15,true,true);
    const power=powerPlug(),yellow=yellowPlug(),blue=blueEnd(),box=caseBox();
    g.add(wide,small,power,yellow,blue,box);
    const name2='Wires of the harness';
    const fans=[[wide,pigtail(14,38,13,name2)],[small,pigtail(8,24,8,name2)],[power,pigtail(12,25,5,name2)]];
    const a=cable(4.6,M.tape,name2),b=cable(3.8,M.tape,name2),c=cable(5.2,M.tape,name2),y=cable(1.9,M.rubber,'Lead of the round yellow plug'),bl=cable(1.05,M.blueWire,'Thin blue wire');
    g.add(a,b,c,y,bl);for(const [,list] of fans)for(const {w} of list)g.add(w);
    const sleeve=(plug,l)=>{const e=tail(plug,g);return {p:e.p.clone().addScaledVector(e.d,l),d:e.d};};
    // opts: floor height, via points for each lead, all in harness space.
    g.userData.lay=(o={})=>{
      const f=o.floor??null,port=(s,x)=>{const m=box.matrix;box.updateMatrix();const p=V(x,0,s*25).applyMatrix4(m),e=V(x,0,s*26).applyMatrix4(m);return {p,d:e.sub(p).normalize()};};
      const A=sleeve(wide,34),B=sleeve(small,30),C=sleeve(power,30);
      for(const s of [A,B,C])if(f!==null)s.p.y=Math.max(s.p.y,f+5);
      a.userData.run(drape(A,port(1,-7),{floor:f,r:4.6,slack:o.slack??.36,via:o.wideVia||[],sag:o.sag||0}));
      b.userData.run(drape(B,port(1,7),{floor:f,r:3.8,slack:o.slack??.36,via:o.smallVia||[],sag:o.sag||0}));
      c.userData.run(drape(C,port(-1,0),{floor:f,r:5.2,slack:o.slack??.36,via:o.powerVia||[],sag:o.sag||0}));
      lay(fans[0][1],wide,g,A);lay(fans[1][1],small,g,B);lay(fans[2][1],power,g,C);
      if(y.visible)y.userData.run(drape(tail(yellow,g),port(-1,8),{floor:f,r:1.9,slack:o.slack??.4,via:o.yellowVia||[]}));
      bl.userData.run(drape(tail(blue,g),port(-1,-8),{floor:f,r:1.1,slack:o.slack??.4,via:o.blueVia||[]}));
    };
    Object.assign(g.userData,{wide,small,power,yellow,blue,case:box,trunks:[a,b,c,y,bl]});
    return g;
  }
  // The car's own plugs. Each has userData.lead(from,opts): from {p,d}.
  function carPlugs(){
    const wide=whitePlug('Wide white car plug',46,19,false),small=whitePlug('Small white car plug',30,15,false);
    const gray=moving(group(null,'Gray antenna plug of the car'));
    block(gray,13,11,24,M.gray,0,0,2,1.6);block(gray,6,2.4,12,M.gray,0,6.4,2,.7);block(gray,7,3,3.4,M.gray,0,7.2,-4,.7);slab(gray,rr(9,7,.8),.3,M.void,14.2,0);rod(gray,1.6,14,15.4,M.gold,0,0,'',1.2,12);
    gray.userData.back=-10;bake(gray);
    const black=moving(group(null,'Black USB plug of the car'));
    block(black,17,13,24,M.black,0,0,0,1.4);block(black,7,2.2,13,M.black,0,7.2,2,.6);block(black,8,3,3.4,M.rubber,0,7.8,-6,.7);
    block(black,8,4,8,M.nickel,0,0,15,.9);slab(black,rr(6.6,2.6,.4),.3,M.void,19.2,0);
    black.userData.back=-12;bake(black);
    const add=(plug,count,sx,sy,r)=>{
      const list=count?pigtail(count,sx,sy,plug.name):[],sleeve=cable(r,M.tape,plug.name);
      plug.userData.parts=[sleeve,...list.map(l=>l.w)];
      // Lead from the plug to a fixed place in the dash, in the plug's parent space.
      plug.userData.lead=(to,o={})=>{
        const space=plug.parent;for(const m of plug.userData.parts)if(m.parent!==space)space.add(m);
        const e=tail(plug,space),s=count?{p:e.p.clone().addScaledVector(e.d,o.fan??26),d:e.d}:e;
        sleeve.userData.run(drape(s,to,{r,slack:o.slack??.36,floor:o.floor??null,via:o.via||[],sag:o.sag||0}));
        if(count)lay(list,plug,space,s);
      };
    };
    add(wide,14,38,13,4.8);add(small,8,24,8,3.9);add(gray,0,0,0,2.1);add(black,0,0,0,2.3);
    return {wide,small,gray,black};
  }
  // Gray adapter: open gray end, short lead, round metal plug, thin blue wire.
  function antennaAdapter(){
    const g=group(null,'Gray antenna adapter');
    const socket=moving(group(g,'Gray antenna adapter')),plug=moving(group(g,'Round antenna plug')),blue=blueEnd();
    slab(socket,rr(17,15,2),17,M.gray,16,.6,'',[hole(13.6,11.6,1)]);block(socket,17,15,10,M.gray,0,0,-5,2);slab(socket,rr(13,11,1),.4,M.void,.4,0);block(socket,8,2.4,8,M.gray,0,8.4,11,.6);
    socket.userData.back=-10;bake(socket);
    rod(plug,4.4,0,9,M.nickel,0,0,'',4.4,26);rod(plug,1.7,9,16,M.nickel,0,0,'',1.2,16);rod(plug,6,-20,0,M.rubber,0,0,'',6,26);rod(plug,2.6,-28,-20,M.rubber,0,0,'',5.6,20);
    for(let i=0;i<4;i++)mesh(plug,new T.TorusGeometry(6,.4,6,24),M.black,0,0,-4-i*4);
    plug.userData.back=-28;bake(plug);
    g.add(blue);
    const lead=cable(2.1,M.rubber,'Lead of the gray adapter'),bl=cable(1.05,M.blueWire,'Thin blue wire');g.add(lead,bl);
    g.userData={...g.userData,socket,plug,blue,lay(o={}){
      lead.userData.run(drape(tail(socket,g,2,0),tail(plug,g),{r:2.1,floor:o.floor??null,slack:o.slack??.42,via:o.via||[],sag:o.sag||0}));
      bl.userData.run(drape(tail(socket,g,-3.4,0),tail(blue,g),{r:1.1,floor:o.floor??null,slack:o.blueSlack??.42,via:o.blueVia||[],sag:o.sag||0}));
    }};
    return g;
  }
  // Small gold screw plug with its yellow sleeve. userData.nut turns.
  function smaPlug(name){
    const g=moving(group(null,name)),nut=moving(group(g,name));
    hex(nut,8,-2.4,6.4,M.gold);for(let i=0;i<3;i++)rod(nut,4.7,-1.4+i*2.6,-.6+i*2.6,M.gold,0,0,'',4.7,24);bake(nut);
    rod(g,3.1,-5,-2.4,M.gold);rod(g,3.6,-18,-5,M.boot,0,0,'',3.8,20);rod(g,1.6,-22,-18,M.rubber,0,0,'',3,14);
    g.userData.back=-22;g.userData.nut=nut;return bake(g);
  }
  function gps(){
    const g=group(null,'GPS piece'),puck=moving(group(g,'GPS piece')),plug=smaPlug('GPS plug');
    const b=block(puck,40,36,12,M.rubber,0,0,0,4,'',2);b.geometry.rotateX(-PI/2);const l=slab(puck,rr(30,26,3),.3,M.absDark,0,0);l.geometry.rotateX(-PI/2);l.position.y=6.1;
    const mag=slab(puck,rr(26,22,2),.6,M.steelEdge,0,.1,'Magnet side of the GPS piece');mag.geometry.rotateX(PI/2);mag.position.y=-6.2;
    block(puck,6,6,8,M.rubber,0,-1,-21,1.4);puck.userData.back=-25;bake(puck);g.add(plug);
    const lead=cable(1.5,M.rubber,'GPS lead');g.add(lead);
    g.userData={...g.userData,puck,plug,lay(o={}){lead.userData.run(drape(tail(puck,g,0,-1),tail(plug,g),{r:1.5,floor:o.floor??null,slack:o.slack??.5,via:o.via||[],sag:o.sag||0}));}};
    return g;
  }
  // Flat antenna strip or stick with the same screw plug.
  function smaLead(name='Wi-Fi antenna',size=[96,15,5]){
    const g=group(null,name),bar=moving(group(g,name)),plug=smaPlug(name+' plug');
    const b=block(bar,size[0],size[1],size[2],M.rubber,0,0,0,3,'',1.4);b.geometry.rotateX(-PI/2);
    const c=block(bar,7,4,9,M.rubber,size[0]/2-1,0,0,1);c.geometry.rotateY(-PI/2);
    bar.userData.tail=()=>{bar.updateMatrix();const p=V(size[0]/2+3,0,0).applyMatrix4(bar.matrix),e=V(size[0]/2+4,0,0).applyMatrix4(bar.matrix);return {p,d:e.sub(p).normalize()};};
    bake(bar);g.add(plug);
    const lead=cable(1.5,M.rubber,name+' lead');g.add(lead);
    g.userData={...g.userData,bar,plug,lay(o={}){lead.userData.run(drape(bar.userData.tail(),tail(plug,g),{r:1.5,floor:o.floor??null,slack:o.slack??.5,via:o.via||[],sag:o.sag||0}));}};
    return g;
  }
  function mic(){
    const g=group(null,'Microphone'),head=moving(group(g,'Microphone')),plug=moving(group(g,'Microphone plug'));
    // Head along z, foam end at +z, clip below.
    rod(head,4.6,-9,8,M.black,0,0,'',4.6,24);const cap=mesh(head,new T.SphereGeometry(5,20,12),M.absDark,0,0,8);cap.scale.z=.8;
    for(let i=0;i<3;i++)mesh(head,new T.TorusGeometry(4.65,.3,6,24),M.nickel,0,0,4-i*1.6);
    block(head,7,1.6,24,M.black,0,-7,1,.6,'Clip of the microphone');block(head,7,3.6,3,M.black,0,-5.4,-9,.6,'Clip of the microphone');block(head,7,1.4,20,M.black,0,-9.6,3,.6,'Clip of the microphone');
    head.userData.back=-10;bake(head);
    rod(plug,1.7,0,11,M.gold,0,0,'',1.7,18);rod(plug,1.7,11,14,M.gold,0,0,'',.7,18);rod(plug,1.75,3.4,4,M.black,0,0,'',1.75,18);rod(plug,1.75,7,7.6,M.black,0,0,'',1.75,18);
    rod(plug,4,-15,0,M.rubber,0,0,'',4,22);rod(plug,1.4,-21,-15,M.rubber,0,0,'',3.4,16);plug.userData.back=-21;
    const tape=moving(group(plug,'One turn of tape'));rod(tape,4.25,-4.6,.4,std(0xe8b93a,.55),0,0,'',4.25,26);bake(tape);bake(plug);
    const lead=cable(1.2,M.rubber,'Microphone lead');g.add(lead);
    g.userData={...g.userData,head,plug,tape,lay(o={}){lead.userData.run(drape(tail(head,g),tail(plug,g),{r:1.2,floor:o.floor??null,slack:o.slack??.5,via:o.via||[],sag:o.sag||0}));}};
    return g;
  }
  function usbA(name){
    const g=moving(group(null,name));
    slab(g,rr(12,4.5,.4),18,M.nickel,18,.2,'',[hole(11,3.5,.2)]);block(g,10.6,1.6,16,M.white,0,-.8,9.4,.2);
    for(const s of [-1,1])slab(g,rr(2,2,.2,s*2.6,0),.2,M.void,0,0).position.set(0,2.3,10);
    block(g,15.6,8.4,24,M.rubber,0,0,-12,2.2,'',1);rod(g,2.6,-32,-24,M.rubber,0,0,'',3.8,18);
    g.userData.back=-32;return bake(g);
  }
  // Long USB lead: a plug for the box, a socket for your phone cable.
  function usbLead(name='USB cable'){
    const g=group(null,name),plug=usbA(name+' plug'),end=moving(group(g,'Free end of the '+name));
    block(end,17,10,28,M.rubber,0,0,0,2.4,'',1);slab(end,rr(13.4,5.8,.5),.5,M.nickel,14.3,.1,'',[hole(12,4.4,.3)]);slab(end,rr(12,4.4,.3),.2,M.void,14.1,0);end.userData.back=-14;bake(end);
    g.add(plug);const lead=cable(2.3,M.rubber,name,130);g.add(lead);
    g.userData={...g.userData,plug,end,lead,lay(o={}){lead.userData.run(drape(tail(plug,g),tail(end,g),{r:2.3,floor:o.floor??null,slack:o.slack??.5,via:o.via||[],sag:o.sag||0}));}};
    return g;
  }
  // Square latching shell for the car's black USB plug, USB plug on the other end.
  function squareAdapter(){
    const g=group(null,'Square USB adapter'),socket=moving(group(g,'Square USB adapter')),plug=usbA('USB plug of the square adapter');
    slab(socket,rr(22,18,1.4),19,M.black,18,.6,'',[hole(17.8,13.8,.8)]);block(socket,22,18,12,M.black,0,0,-6,1.6);
    slab(socket,rr(17.6,13.6,.6),.4,M.void,.5,0);block(socket,8.8,4.8,6,M.nickel,0,0,3,.8);slab(socket,rr(7.6,3.6,.6),.2,M.void,6.2,0);
    block(socket,9,2.6,9,M.black,0,10,12,.7);socket.userData.back=-12;bake(socket);
    g.add(plug);const lead=cable(2.2,M.rubber,'Lead of the square USB adapter');g.add(lead);
    g.userData={...g.userData,socket,plug,lay(o={}){lead.userData.run(drape(tail(socket,g),tail(plug,g),{r:2.2,floor:o.floor??null,slack:o.slack??.42,via:o.via||[],sag:o.sag||0}));}};
    return g;
  }
  // Small machine screw, head at +z, thread to -z.
  function screw(name='Small Phillips screw'){
    const g=moving(group(null,name));phillips(g,2.9,0,0,1.6);rod(g,2.9,0,1.8,M.nickel);rod(g,1.45,-6,0,M.nickel,0,0,'',1.45,14);
    for(let i=0;i<7;i++)mesh(g,new T.TorusGeometry(1.45,.16,4,14),M.nickel,0,0,-.8-i*.8);
    return bake(g);
  }
  // Phillips screwdriver, tip at the origin, handle along +z.
  function screwdriver(){
    const g=moving(group(null,'Phillips screwdriver')),grip=std(0xc8372f,.36),dark=M.rubber;
    rod(g,.9,0,5,M.nickel,0,0,'',2.4,8);rod(g,2.4,5,92,M.nickel,0,0,'',2.4,20);rod(g,5,92,99,dark,0,0,'',7.4,22);
    const pts=[[0,99],[8,99],[9.4,106],[8.4,122],[9.8,140],[10.6,166],[9.6,182],[5,188],[0,189]].map(([a,b])=>new T.Vector2(a,b));
    const h=new T.LatheGeometry(pts,28);h.rotateX(PI/2);mesh(g,h,grip);
    for(let i=0;i<6;i++){const a=i/6*PI*2;const b=block(g,3,2.4,58,dark,Math.cos(a)*9.2,Math.sin(a)*9.2,152,1);b.rotation.z=a+PI/2;}
    return bake(g);
  }
  return {T,M,V,PI,group,mesh,rr,hole,round,poly,slab,block,rod,ring,hex,decal,canvas,std,grain,bake,moving,cable,drape,seat,tail,latch,tag,pigtail,lay,wireMats,
    screen,frame,bracket,box,cover,ribbon,harness,carPlugs,antennaAdapter,gps,smaLead,smaPlug,mic,usbLead,usbA,squareAdapter,screw,screwdriver,phillips,DEPTH};
}
