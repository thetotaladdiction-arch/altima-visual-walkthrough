// Illustrative parts. Dimensions below are model coordinates, never vehicle specifications.
// The guides use +Z for the inspection view. Every pose is a pure function of playback time.
export function makeBench(T, id) {
  const root = new T.Group();
  root.name = 'Workbench · ' + id;
  const pi = Math.PI, half = pi / 2;
  const soften = (t, a, b) => {
    const v = Math.min(1, Math.max(0, (t-a)/(b-a)));
    return v*v*(3-2*v);
  };
  const plastic = (color, roughness=.47, metalness=0) =>
    new T.MeshStandardMaterial({color, metalness, roughness});
  const ink=plastic(0x1b1d20), rubber=plastic(0x141516,.72), slate=plastic(0x4b5056),
        dark=plastic(0x2a2d31), white=plastic(0xe6e7e3), ivory=plastic(0xece6d6),
        teal=plastic(0x078675,.37), mint=plastic(0x6cddbe), orange=plastic(0xe8792b),
        red=plastic(0xc4302a), gun=plastic(0x6e7377,.39,.68),
        steel=plastic(0xd0d1ce,.29,.91), bright=plastic(0xe2e4e3,.23,.96),
        gold=plastic(0xd9a650,.262,.746), glass=plastic(0x0e1114,.094,0);
  const bezel=plastic(0x5b6063,.31,.77), satin=plastic(0xc3c5c4,.43,.86),
        zinc=plastic(0xa2a4a3,.52,.72), seam=plastic(0x0f1012,.74),
        nickel=plastic(0xe2e1d9,.27,.91), brass=plastic(0xc58840,.33,.8);
  const charcoal='#1d1f22', sea='#056d5e', frost='#f6faf9';
  const toolCloseup=['tools','tool-socket','tool-torque','tool-bits'].includes(id);
  if(toolCloseup){
    for(const material of [bright,nickel,satin,steel])material.envMapIntensity=.87;
    bright.roughness=.275;nickel.roughness=.32;
    rubber.roughness=.79;seam.roughness=.81;
  }
  // Small periodic relief maps, built only for surfaces in this chapter. Mipmaps
  // average the fine relief away in the wide shot. No external image or shader.
  function applyFinishes(stage) {
    const maps=new Map(), used=new Set();
    function relief(kind) {
      if(maps.has(kind)) return maps.get(kind);
      const size=toolCloseup?256:kind==='molded'?64:128, mask=size-1;
      const raw=new Float32Array(size*size), pixels=new Uint8Array(size*size*4);
      let state=0x529f51;
      function sample() {
        state=(Math.imul(state,1664525)+1013904223)>>>0;
        return state/4294967296-.5;
      }
      // The cutting marks run around the barrel. Elastomer and plastic have
      // isotropic grain with a softer, larger grain on the overmolded grip.
      for(let y=0;y<size;y++){
        const track=sample();
        for(let x=0;x<size;x++) raw[y*size+x]=kind==='turned'?track+.113*sample():sample();
      }
      const at=(x,y)=>raw[(y&mask)*size+(x&mask)];
      const coarse=kind==='felt'?.72:kind==='grip'?.52:.17;
      for(let y=0;y<size;y++)for(let x=0;x<size;x++){
        const u=at(x-1,y)-at(x+1,y)+coarse*(at(x-2,y)-at(x+2,y));
        const v=at(x,y-1)-at(x,y+1)+coarse*(at(x,y-2)-at(x,y+2));
        const s=127/Math.sqrt(1+u*u+v*v),k=(y*size+x)*4;
        pixels[k]=Math.round(127.5+s*u);pixels[k+1]=Math.round(127.5+s*v);
        pixels[k+2]=Math.round(127.5+s);pixels[k+3]=255;
      }
      const map=new T.DataTexture(pixels,size,size,T.RGBAFormat);
      map.name='Workbench '+kind;
      map.wrapS=map.wrapT=T.RepeatWrapping;
      map.magFilter=T.LinearFilter;
      map.minFilter=T.LinearMipmapLinearFilter;
      map.generateMipmaps=true;
      map.needsUpdate=true;
      maps.set(kind,map);
      return map;
    }
    const soft=new Set([rubber,seam]);
    stage.traverse(o=>{
      const m=o.material;
      if(!m?.isMeshStandardMaterial||m.transparent||m===glass||m.map||used.has(m)||m.userData.plain) return;
      used.add(m);
      const kind=id==='avm'?'molded':m.userData.felt?'felt':soft.has(m)?'grip':m.metalness>.6?'turned':'molded';
      // v26: realistic shading shows relief plainly, so molded plastic keeps only a fine texture.
      const standardDepth=kind==='felt'?.205:kind==='grip'?.066:kind==='molded'?.019:m===bright||m===nickel?.012:.024;
      const depth=m.userData.reliefScale??standardDepth;
      m.normalMap=relief(kind);
      m.normalScale.set(depth,depth);
      m.userData.nativeFinish=true;
    });
  }
  function put(p,obj,x=0,y=0,z=0,rx=0,ry=0,rz=0) {
    obj.position.set(x,y,z);
    obj.rotation.set(rx,ry,rz,'YXZ');
    p.add(obj);
    return obj;
  }
  const group=(p,...a)=>put(p,new T.Group(),...a);
  const mesh=(p,geo,m,...a)=>put(p,new T.Mesh(geo,m),...a);
  const pick=(part,label)=>{
    // Canvas text is optional in the offline geometry validator.
    if(!part)return part;
    part.userData.pickLabel=label;
    delete part.userData.pickIgnore;
    return part;
  };
  const stage=group(root);
  // Targets live on rigid parents retained by batchRigid, not on individual
  // triangles. Cues about paperwork or equipment absent from this view stay wide.
  const targets=new Map();
  function target(index,parent,label,x,y,z) {
    targets.set(index,{parent,label,local:new T.Vector3(x,y,z)});
  }
  function focus(chapter,index) {
    if(chapter!==id) return null;
    const anchor=targets.get(index);
    if(!anchor) return null;
    for(let p=anchor.parent;p;p=p.parent) if(!p.visible) return null;
    const {parent,label,local}=anchor;
    return {point:local.clone().applyMatrix4(parent.matrixWorld),label};
  }
  const cache = new Map();
  function reuse(key, build) {
    if (!cache.has(key)) cache.set(key,build());
    return cache.get(key);
  }
  // Lay the grid lines along the edge fillets, preserving flat planes even on thin shells.
  function box(p,m,w,h,d,x=0,y=0,z=0,r=.028,...rot) {
    const R = Math.min(r,w*.499,h*.499,d*.499);
    const geo = reuse([w,h,d,R].join('/'),()=>{
      if (!R) return new T.BoxGeometry(w,h,d);
      const n=R<.021?3:R>.097?7:5, g=new T.BoxGeometry(w,h,d,n,n,n);
      const {position:v,normal:q,uv}=g.attributes;
      const pos=new T.Vector3(),flat=new T.Vector3();
      const inner=new T.Vector3(w/2-R,h/2-R,d/2-R),low=inner.clone().negate();
      const edge=(a,b)=>Math.sign(a)*(b/2-R+R*(Math.abs(a/b)*n-.5)/((n-1)/2));
      for(let i=0;i<v.count;i++) {
        pos.set(edge(v.getX(i),w),edge(v.getY(i),h),edge(v.getZ(i),d));
        flat.copy(pos).clamp(low,inner);
        pos.sub(flat).normalize();
        const nx=q.getX(i),ny=q.getY(i),nz=q.getZ(i);
        q.setXYZ(i,pos.x,pos.y,pos.z);
        pos.multiplyScalar(R).add(flat);
        v.setXYZ(i,pos.x,pos.y,pos.z);
        // Preserve physical grain density even across a long thin rib.
        uv.setXY(i,nx?-nx*pos.z:nz?nz*pos.x:pos.x,ny?-ny*pos.z:pos.y);
      }
      return g;
    });
    return mesh(p,geo,m,x,y,z,...rot);
  }
  // A turned edge catches a thin highlight across each machined shoulder.
  function turnedGeo(profile,n=40) {
    const g=new T.LatheGeometry(profile.map(v=>new T.Vector2(...v)),n);
    const {uv}=g.attributes;
    const wraps=Math.max(1,Math.round(2*pi*Math.max(...profile.map(v=>v[0]))));
    let distance=0;
    for(let i=0;i<profile.length;i++){
      if(i) distance+=Math.hypot(profile[i][0]-profile[i-1][0],profile[i][1]-profile[i-1][1]);
      for(let j=0;j<=n;j++) uv.setXY(j*profile.length+i,wraps*j/n,distance);
    }
    if(n>12) return g;
    const flat=g.toNonIndexed();
    flat.computeVertexNormals();
    return flat;
  }
  function cyl(p,m,r,h,x=0,y=0,z=0,n=32,rx=0,ry=0,rz=0,bottom=r) {
    const k=['c',r,h,n,bottom].join('/');
    const g=reuse(k,()=>{
      if(n>12 && (h<.054||r<.102)) return new T.CylinderGeometry(r,bottom,h,n);
      const a=h*.5, e=Math.min(.026,a*.27,r*.105,bottom*.105), b=bottom;
      return turnedGeo([[0,-a],[b-e,-a],[b-.27*e,-a+.3*e],[b,-a+e],
        [r,a-e],[r-.27*e,a-.3*e],[r-e,a],[0,a]],n);
    });
    return mesh(p,g,m,x,y,z,rx,ry,rz);
  }
  // Raised diamond knurling. One mesh covers a whole collar, no texture or external asset.
  function knurl(p,m,r,h,rows,teeth,x,y,z,rx=0,rz=0) {
    const key=['knurl',r,h,rows,teeth].join('/');
    const geo=reuse(key,()=>{
      const pos=[],uv=[],rise=Math.min(r*.05,h/rows*.136);
      const emit=(u,v,crest=false)=>{
        const angle=2*pi*u,rad=r+(crest?rise:-.001);
        pos.push(rad*Math.sin(angle),h*(v-.5),rad*Math.cos(angle));
        uv.push(u,v);
      };
      for(let j=0;j<rows;j++)for(let i=0;i<teeth;i++){
        const u=(i+.5*(j%2))/teeth,v=(j+1)/(rows+1),du=.5/teeth,dv=1/(rows+1);
        const edge=[[u-du,v],[u,v-dv],[u+du,v],[u,v+dv]];
        for(let a=0;a<4;a++){
          emit(...edge[a]);emit(...edge[(a+1)%4]);emit(u,v,true);
        }
      }
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      g.computeVertexNormals();
      return g;
    });
    return mesh(p,geo,m,x,y,z,rx,0,rz);
  }
  function sleeve(p,m,outer,inner,h,x=0,y=0,z=0,rx=0,rz=0,n=40) {
    const r=Math.min(.022,(outer-inner)*.33,h*.2), a=h/2;
    const pts=[[outer,-a+r],[outer,a-r],[outer-r,a],[inner+r,a],[inner,a-r],
      [inner,-a+r],[inner+r,-a],[outer-r,-a],[outer,-a+r]];
    const geo=reuse(['s',outer,inner,h,n].join('/'),()=>
      turnedGeo(pts,n));
    return mesh(p,geo,m,x,y,z,rx,0,rz);
  }
  function wire(p,m,r,points,n=36) {
    const path=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)));
    const geo=new T.TubeGeometry(path,n,r,12,false);
    const {uv}=geo.attributes, length=path.getLength(),wraps=Math.max(1,Math.round(2*pi*r));
    for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*length,uv.getY(i)*wraps);
    return mesh(p,geo,m);
  }
  function profile(p,m,outline,depth,bevel,...pose) {
    const s=new T.Shape(outline.map(v=>new T.Vector2(...v)));
    const geo=new T.ExtrudeGeometry(s,{depth,bevelSegments:3,bevelSize:bevel,bevelThickness:bevel});
    geo.translate(0,0,-depth/2);
    return mesh(p,geo,m,...pose);
  }
  // Printed marks are canvas textures drawn at three to six times logical size
  // so print stays crisp in close-ups. A lit print sits on a part and takes the
  // scene light; an unlit one is a floating guide tag.
  function canvasMap(w,h,draw,px=384) {
    if (typeof document==='undefined') return null;
    const c=document.createElement('canvas'), W=128*w/h;
    c.height=px; c.width=Math.min(4096,Math.ceil(px*w/h));
    const ctx=c.getContext('2d');
    if (!ctx) return null;
    ctx.scale(c.width/W,px/128);
    draw(ctx,W,128);
    const map=new T.CanvasTexture(c);
    map.colorSpace=T.SRGBColorSpace; map.anisotropy=8;
    return map;
  }
  function decal(p,w,h,draw,x,y,z,rx=0,ry=0,rz=0,finish=null,px=toolCloseup?512:384) {
    const map=canvasMap(w,h,draw,px);
    if (!map) return null;
    const shared={map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4};
    const mat=finish?new T.MeshStandardMaterial({...shared,...finish}):new T.MeshBasicMaterial({...shared,toneMapped:false});
    const tag=mesh(p,new T.PlaneGeometry(w,h),mat,x,y,z,rx,ry,rz);
    tag.name='Print';
    tag.userData.pickIgnore=true;
    return tag;
  }
  function rounded(ctx,x,y,w,h,r) {
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x,y,w,h,r); else ctx.rect(x,y,w,h);
  }
  function text(p,str,w,h,x,y,z,bg=charcoal,fg=frost,rx=0,ry=0,rz=0) {
    const tag=decal(p,w,h,(ctx,W)=>{
      if (bg) { ctx.fillStyle=bg; rounded(ctx,0,0,W,128,17); ctx.fill(); }
      ctx.fillStyle=fg; ctx.font='bold 88px Arial, sans-serif';
      ctx.textAlign='center'; ctx.textBaseline='middle';
      ctx.fillText(str,W/2,69,W*.9);
    },x,y,z,rx,ry,rz);
    if (tag) tag.name=str;
    return tag;
  }
  // The owner's own masking-tape flag, hand-lettered. Never a factory marking.
  function tape(p,str,w,h,x,y,z,rx=0,ry=0,rz=0) {
    const tag=decal(p,w,h,(ctx,W,H)=>{
      ctx.fillStyle='#eadfb8';
      ctx.beginPath(); ctx.moveTo(0,4);
      for (let i=1;i<=6;i++) ctx.lineTo(i%2?7:0,4+i*(H-8)/6);
      ctx.lineTo(W,H-4);
      for (let i=1;i<=6;i++) ctx.lineTo(W-(i%2?7:0),H-4-i*(H-8)/6);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle='rgba(120,100,60,.18)'; ctx.fillRect(0,H*.72,W,H*.06);
      ctx.fillStyle='#1d2126'; ctx.font='bold 70px "Segoe Print","Comic Sans MS",cursive';
      ctx.textAlign='center'; ctx.textBaseline='middle';
      ctx.fillText(str,W/2,62,W*.8);
    },x,y,z,rx,ry,rz,{roughness:.86,metalness:0});
    if (tag) tag.name='Tape '+str;
    return tag;
  }
  // Print wrapped on a turned part, axis along Y. Angle 0 faces +Z.
  function band(p,r,h,draw,y,start,arc,finish={roughness:.5,metalness:.3},px=384) {
    const map=canvasMap(arc*r,h,draw,px);
    if (!map) return null;
    const geo=new T.CylinderGeometry(r,r,h,Math.max(8,Math.ceil(arc*28)),1,true,start,arc);
    const mat=new T.MeshStandardMaterial({map,transparent:true,depthWrite:false,...finish});
    const print=mesh(p,geo,mat,0,y,0);
    print.name='Print';
    return print;
  }
  // Six caution pictograms printed on automotive batteries (owner's manual
  // p.467): no flames or sparks, shield eyes, keep away from children,
  // battery acid, note operating instructions and explosive gas.
  function batteryCautions(ctx,W,H) {
    ctx.fillStyle='#d8dad6'; rounded(ctx,0,0,W,H,9); ctx.fill();
    const n=6, cell=Math.min(H*.84,(W-24)/n), gap=(W-n*cell)/(n+1), s=cell*.86;
    ctx.lineCap=ctx.lineJoin='round';
    for (let i=0;i<n;i++) {
      const cx=gap*(i+1)+cell*(i+.5), cy=H/2, u=s/100;
      ctx.save(); ctx.translate(cx,cy); ctx.scale(u,u);
      ctx.strokeStyle=ctx.fillStyle='#141618'; ctx.lineWidth=5;
      rounded(ctx,-48,-48,96,96,12); ctx.stroke();
      ctx.lineWidth=6;
      if (i===0) {
        ctx.beginPath(); ctx.moveTo(0,26);
        ctx.bezierCurveTo(-22,22,-18,-4,-4,-28); ctx.bezierCurveTo(-2,-12,16,-6,14,10);
        ctx.bezierCurveTo(14,22,8,26,0,26); ctx.fill();
        ctx.strokeStyle='#c4302a'; ctx.lineWidth=8;
        ctx.beginPath(); ctx.arc(0,0,38,0,2*pi); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-27,-27); ctx.lineTo(27,27); ctx.stroke();
      } else if (i===1) {
        ctx.beginPath(); ctx.arc(0,4,34,0,2*pi); ctx.stroke();
        for (const s2 of [-1,1]) { ctx.beginPath(); ctx.arc(14*s2,-4,11,0,2*pi); ctx.fill(); }
        ctx.fillRect(-36,-7,72,6);
        ctx.beginPath(); ctx.arc(0,18,11,.15*pi,.85*pi); ctx.stroke();
      } else if (i===2) {
        ctx.beginPath(); ctx.arc(-4,-24,10,0,2*pi); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-4,-12); ctx.lineTo(-4,14); ctx.moveTo(-4,14); ctx.lineTo(-16,36);
        ctx.moveTo(-4,14); ctx.lineTo(8,36); ctx.moveTo(-4,-4); ctx.lineTo(18,-14); ctx.moveTo(-4,-4); ctx.lineTo(-20,8);
        ctx.stroke();
        ctx.strokeStyle='#c4302a'; ctx.lineWidth=7;
        ctx.beginPath(); ctx.moveTo(-34,-34); ctx.lineTo(34,34); ctx.stroke();
      } else if (i===3) {
        ctx.save(); ctx.rotate(-.55);
        ctx.strokeRect(-8,-40,16,40); ctx.fillRect(-8,-14,16,14); ctx.restore();
        for (const [x,y] of [[16,8],[24,22]]) {
          ctx.beginPath(); ctx.moveTo(x,y-9); ctx.quadraticCurveTo(x+7,y+2,x,y+5); ctx.quadraticCurveTo(x-7,y+2,x,y-9); ctx.fill();
        }
        ctx.beginPath(); ctx.moveTo(-30,36); ctx.lineTo(-14,30); ctx.lineTo(-2,36); ctx.lineTo(12,30); ctx.lineTo(30,36); ctx.stroke();
      } else if (i===4) {
        ctx.beginPath(); ctx.moveTo(0,-22); ctx.quadraticCurveTo(-18,-30,-36,-24); ctx.lineTo(-36,26);
        ctx.quadraticCurveTo(-18,20,0,28); ctx.quadraticCurveTo(18,20,36,26); ctx.lineTo(36,-24);
        ctx.quadraticCurveTo(18,-30,0,-22); ctx.lineTo(0,28); ctx.stroke();
        ctx.lineWidth=3;
        for (let k=0;k<3;k++) for (const s2 of [-1,1]) {
          ctx.beginPath(); ctx.moveTo(8*s2,-10+k*11); ctx.lineTo(28*s2,-12+k*11); ctx.stroke();
        }
      } else {
        ctx.beginPath();
        for (let k=0;k<24;k++) {
          const a=k*pi/12, r=k%2?18:38;
          ctx[k?'lineTo':'moveTo'](r*Math.sin(a),-r*Math.cos(a));
        }
        ctx.closePath(); ctx.fill();
        ctx.fillStyle='#d8dad6'; ctx.beginPath(); ctx.arc(0,0,9,0,2*pi); ctx.fill();
      }
      ctx.restore();
    }
  }
  // Generic yellow fan caution sticker: a warning triangle and a fan glyph.
  function fanCaution(ctx,W,H) {
    ctx.fillStyle='#f0c12b'; rounded(ctx,0,0,W,H,10); ctx.fill();
    ctx.strokeStyle=ctx.fillStyle='#141618'; ctx.lineWidth=6; ctx.lineJoin='round';
    rounded(ctx,6,6,W-12,H-12,7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W*.27,20); ctx.lineTo(W*.27+38,96); ctx.lineTo(W*.27-38,96); ctx.closePath(); ctx.stroke();
    ctx.fillRect(W*.27-4,44,8,30); ctx.fillRect(W*.27-4,80,8,8);
    ctx.save(); ctx.translate(W*.7,64);
    for (let k=0;k<3;k++) {
      ctx.rotate(2*pi/3); ctx.beginPath(); ctx.moveTo(0,0);
      ctx.quadraticCurveTo(30,-10,34,-30); ctx.quadraticCurveTo(14,-34,0,0); ctx.fill();
    }
    ctx.beginPath(); ctx.arc(0,0,38,0,2*pi); ctx.stroke(); ctx.restore();
  }
  // Black aluminium flashlight with a satin bezel, switch and tail cap.
  function flashlight(p,x,y,z,rx=0,ry=0,rz=0) {
    const torch=group(p,x,y,z,rx,ry,rz); pick(torch,'Flashlight');
    cyl(torch,ink,.17,1.4,0,0,0,32,0,0,half);
    knurl(torch,seam,.172,.5,4,30,-.3,0,0,0,half);
    cyl(torch,satin,.18,.34,.86,0,0,40,0,0,half,.26);
    cyl(torch,glass,.22,.03,1.04,0,0,40,0,0,half);
    cyl(torch,ink,.12,.08,-.74,0,0,24,0,0,half);
    box(torch,rubber,.18,.06,.14,.3,.17,0,.03);
    return torch;
  }
  // The orange nonconductive boot and yellow restraint strap.
  function bootKit(p,x,y,z,size=1) {
    const kit=group(p,x,y,z); kit.scale.setScalar(size); kit.userData.size=size;
    const terminalCover=pick(group(kit),'Insulating terminal cover'), strapParts=pick(group(kit),'Restraint strap');
    const boot=reuse('mat:boot',()=>plastic(0xe0641c,.68)), strap=reuse('mat:strap',()=>plastic(0xe7bf2c,.58));
    box(terminalCover,boot,.62,.26,.5,0,.13,0,.11);
    box(terminalCover,boot,.42,.07,.32,0,.28,0,.03);
    mesh(strapParts,reuse('kitLoop',()=>new T.TorusGeometry(.2,.035,8,28)),strap,.62,.04,.05,half);
    box(strapParts,strap,.5,.025,.08,1.02,.015,.05,.01);
    box(strapParts,gun,.11,.045,.13,.8,.03,.05,.012);
    return kit;
  }
  // A 3/8-in style ratchet, built on the drive axis: the drive points to -Z,
  // the handle runs along +Y. Round head, flip direction lever, chrome beam,
  // black grip. The socket is a separate part.
  // The bench example uses a 1/4 in square with a 10 mm socket. One unit
  // here represents 20 mm. The two square shanks share the same slip fit.
  function tang(p,y) {
    box(p,steel,.315,.32,.315,0,y+.15,0,.025);
    cyl(p,bezel,.049,.005,0,y+.218,.157,32,half);
    const ball=mesh(p,reuse('detent',()=>new T.SphereGeometry(.052,24,16)),bright,0,y+.218,.148);
    ball.scale.z=.31;
  }
  function driveHead(arm,scale,roll) {
    const nose=group(arm,0,0,0,0,0,roll);
    const spindle=group(nose,0,0,0,-half);
    spindle.scale.setScalar(scale);
    cyl(spindle,gun,.246,.045,0,.167,0,56);
    sleeve(spindle,nickel,.259,.216,.023,0,.168,0,0,0,64);
    tang(spindle,.19);
    cyl(arm,bezel,.065,.018,0,0,.116,40,half);
    cyl(arm,bright,.052,.029,0,0,.125,40,half);
    sleeve(arm,satin,.044,.035,.007,0,0,.14,half);
  }
  function ratchet(p,len=1.6,onReverseLever) {
    const arm=group(p); pick(arm,'Ratchet');
    if(toolCloseup) driveHead(arm,1/1.65,-Math.atan(.8));
    else box(arm,satin,.1,.1,.15,0,0,-.165,.012);
    cyl(arm,satin,.205,.2,0,0,0,40,half);
    sleeve(arm,bright,.214,.17,.04,0,0,.1,half);
    cyl(arm,nickel,.172,.014,0,0,.104,40,half);
    for (const s of [-1,1]) fastener(arm,.09*s,-.06,.112,.022);
    const lever=group(arm,0,toolCloseup?.148:.075,.122,0,0,.34);
    if(toolCloseup){
      cyl(arm,gun,.058,.059,0,.148,.09,32,half);
      for(let i=-1;i<=1;i++) box(lever,gun,.104,.008,.005,0,.12+.014*i,.018,.002);
      // Recessed neck panel and machined hub on the drive side.
      profile(arm,gun,[[-.085,.244],[.085,.244],[.046,.46],[-.046,.46]],.008,.005,0,0,-.077);
      sleeve(arm,bezel,.187,.157,.012,0,0,-.103,half);
      for(const s of [-1,1]) box(arm,gun,.019,len*.4-.075,.087,s*.06,.51+len*.2,0,.009);
    }
    box(lever,bright,.072,.2,.03,0,.02,0,.013);
    box(lever,satin,.13,.06,.034,0,.12,0,.016);
    profile(arm,satin,[[-.15,.1],[.15,.1],[.08,.52],[-.08,.52]],.12,.018);
    box(arm,bright,.13,len*.4,.08,0,.5+len*.2,0,.036);
    const gy=.48+len*.4, gl=len-gy+.2;
    box(arm,rubber,.2,gl,.14,0,gy+gl/2,0,.065);
    for (let i=0;i<5;i++) box(arm,seam,.212,.022,.152,0,gy+.18+i*(gl-.36)/4,0,.008);
    box(arm,red,.205,.06,.145,0,gy+.05,0,.02);
    cyl(arm,satin,.055,.03,0,gy+gl-.1,.072,20,half);
    onReverseLever?.(lever);
    return arm;
  }
  // Click-type torque wrench on the same axis: head, tube, a main scale with
  // newton-metre and inch-pound columns, locking grip and end knob. The scale
  // carries no setting: the value always comes from the Nissan specification.
  function torqueWrench(p,len=2.7,face=0,printUnitMarks=true) {
    const arm=group(p); pick(arm,'Torque wrench');
    if(toolCloseup) driveHead(arm,.9/1.72,0);
    else box(arm,satin,.1,.1,.15,0,0,-.165,.012);
    cyl(arm,satin,.18,.19,0,0,0,40,half);
    sleeve(arm,bright,.188,.148,.036,0,0,.096,half);
    const lever=group(arm,0,toolCloseup?.144:.06,.116,0,0,.3);
    if(toolCloseup){
      cyl(arm,nickel,.151,.018,0,0,.101,48,half);
      cyl(arm,gun,.058,.064,0,.144,.079,32,half);
      for(const s of [-1,1]) fastener(arm,.09*s,-.06,.102,.019);
      box(lever,gun,.089,.049,.032,0,.098,0,.01);
    }
    box(lever,bright,.064,.17,.028,0,.02,0,.012);
    profile(arm,satin,[[-.13,.09],[.13,.09],[.07,.46],[-.07,.46]],.11,.016);
    cyl(arm,bright,.07,len*.38,0,.46+len*.19,0,28);
    const sy=.46+len*.38;
    cyl(arm,satin,.108,.62,0,sy+.31,0,40);
    band(arm,.111,.54,(ctx,W,H)=>{
      // Markings sit on the existing metal scale sleeve.
      ctx.strokeStyle=ctx.fillStyle='#12181d'; ctx.lineWidth=3;
      ctx.beginPath(); ctx.moveTo(W/2,8); ctx.lineTo(W/2,H-8); ctx.stroke();
      for (let k=0;k<13;k++) {
        const y=14+k*(H-28)/12, l=k%4?7:14;
        ctx.beginPath(); ctx.moveTo(W/2-l,y); ctx.lineTo(W/2,y); ctx.moveTo(W/2,y); ctx.lineTo(W/2+l*.9,y); ctx.stroke();
      }
      if(printUnitMarks){
        ctx.font='bold 18px Arial, sans-serif'; ctx.textBaseline='middle';
        ctx.save(); ctx.translate(W*.3,H/2); ctx.rotate(-half); ctx.textAlign='center'; ctx.fillText('N·m',0,0); ctx.restore();
        ctx.save(); ctx.translate(W*.71,H/2); ctx.rotate(-half); ctx.textAlign='center'; ctx.fillText('in·lb',0,0); ctx.restore();
      }
    },sy+.31,face-.8,1.6,{roughness:.45,metalness:.2},toolCloseup?768:640);
    const gy=sy+.62;
    sleeve(arm,gun,.12,.1,.05,0,gy+.02,0);
    cyl(arm,satin,.104,.15,0,gy+.12,0,40);
    for (let k=0;k<24;k++) {
      const h=toolCloseup&&k%4===0?.094:.06;
      box(arm,ink,.008,h,.012,.106*Math.sin(k*pi/12),gy+.14-h/2,.106*Math.cos(k*pi/12),0,0,k*pi/12);
    }
    if(toolCloseup){
      const index=group(arm,0,gy,0,0,face);
      profile(index,white,[[0,.038],[-.018,.006],[.018,.006]],.003,.001,0,0,.12);
      sleeve(arm,nickel,.118,.093,.032,0,gy+.192,0);
    }
    const gl=len-gy+.1;
    cyl(arm,rubber,.13,gl,0,gy+.2+gl/2,0,32);
    knurl(arm,seam,.13,gl-.12,9,22,0,gy+.2+gl/2,0);
    cyl(arm,ink,.118,.12,0,gy+.26+gl,0,32);
    knurl(arm,gun,.118,.08,2,24,0,gy+.26+gl,0);
    return arm;
  }
  function fastener(p,x,y,z,r=.065) {
    cyl(p,seam,1.24*r,.017,x,y,z-.005,24,half);
    cyl(p,satin,r,.022,x,y,z,24,half);
    box(p,rubber,r*1.3,r*.26,.009,x,y,z+.012,0,0,0,.4);
    for(const side of [-1,1]) box(p,rubber,r*.26,r*.52,.009,
      x-side*r*.39*Math.sin(.4),y+side*r*.39*Math.cos(.4),z+.012,0,0,0,.4);
  }
  function boot(p,x,y,z,size=1) {
    const g=group(p,x,y,z); g.scale.setScalar(size);
    cyl(g,rubber,.137,.39,0,0,0,28,0,0,0,.09);
    for(let i=0;i<5;i++) cyl(g,ink,.114+i*.011,.045,0,-.15+.075*i);
    return g;
  }

  // An inspection offset is always absolute. Returning to the guided chapter restores
  // its own position, including hinged parts, labels and joint locks.
  const sweep=t=>soften(t,.035,.965);
  function socketWalls(p,m,w,h,d,thick,r=.028,tabGap=false) {
    for (const s of [-1,1]) {
      box(p,m,w,h,thick,0,0,s*(d-thick)/2,r);
      if(tabGap && s===1) {
        const flank=(d-2*thick-.389)/2;
        for(const side of [-1,1]) box(p,m,thick,h,flank,(w-thick)/2,0,side*(flank+.389)/2,r);
      } else box(p,m,thick,h,d-2*thick,s*(w-thick)/2,0,0,r);
    }
  }
  // A circular outside and an actual broached opening. Keep each internal
  // flat while smoothing the specular highlights on the turned exterior.
  function barrel(shape,depth,bevelSize,bevelThickness,outerStart=.36) {
    const g=new T.ExtrudeGeometry(shape,{depth,bevelSize,bevelThickness,bevelSegments:3,curveSegments:32});
    const {position,normal}=g.attributes;
    for(let i=0;i<position.count;i++){
      const x=position.getX(i),y=position.getY(i),r=Math.hypot(x,y);
      if(r<outerStart) continue;
      const nz=normal.getZ(i),s=Math.sqrt(Math.max(0,1-nz*nz))/r;
      normal.setXYZ(i,x*s,y*s,nz);
    }
    return g;
  }
  function squareReceiver(p,r,depth,halfWidth) {
      const back=new T.Shape();
      back.absarc(0,0,r,0,2*pi,false);
      const drive=new T.Path();
      const s=halfWidth;
      drive.moveTo(-s,-s); drive.lineTo(-s,s);
      drive.lineTo(s,s); drive.lineTo(s,-s);
      drive.closePath();
      back.holes.push(drive);
      mesh(p,barrel(back,depth,.009,.013,r-.02),steel,0,.014,0,-half);
  }
  function crossBit(p,x=0,y=0) {
    const bit=group(p,x,y,0);
    cyl(bit,satin,.143,.449,0,.185,0,6);
    cyl(bit,gun,.099,.088,0,.429,0,24,0,0,0,.124);
    cyl(bit,steel,.099,.077,0,.497,0,32);
    cyl(bit,steel,.029,.204,0,.625,0,24,0,0,0,.091);
    // Four ground wings taper down to the small central land.
    for(let i=0;i<4;i++) {
      const fin=group(bit,0,0,0,0,i*half);
      profile(fin,gun,[[0,.514],[.092,.514],[.115,.583],[.115,.642],[.042,.754],[.019,.771],[0,.771]],.033,.004);
    }
    return bit;
  }
  function driveSocket(parent,stamp=false) {
      const socket=group(parent);
      squareReceiver(socket,.39,.401,stamp?.174:.151);
      knurl(socket,satin,.399,.201,4,48,0,.185,0);
      for(const y of [.071,.306]) sleeve(socket,bezel,.405,.393,.025,0,y,0);
      sleeve(socket,nickel,.405,.377,.037,0,.353,0);
      cyl(socket,gun,.385,.043,0,.441,0);
      // Cut a real hexagonal recess with a circular outer wall.
      const ring=new T.Shape();
      ring.absarc(0,0,.4,0,2*pi,false);
      const hole=new T.Path();
      // The extrusion bevel grows into the cutout. Allow for it on all
      // six faces so the illustrative 10 mm head fits across the flats.
      const radius=stamp?.308:.285;
      for(let i=0;i<=6;i++) {
        const a=-i*pi/3;
        hole[i?'lineTo':'moveTo'](radius*Math.cos(a),radius*Math.sin(a));
      }
      ring.holes.push(hole);
      mesh(socket,barrel(ring,.465,.014,.018),bright,0,.458,0,-half);
      sleeve(socket,bezel,.417,.401,.018,0,.557,0);
      sleeve(socket,satin,.421,.401,.031,0,.891,0);
      // Size stamped on the barrel, twice around, as on a real 10 mm socket.
      if(stamp) for(const a of [0,pi]) band(socket,.416,.272,(ctx,W,H)=>{
        ctx.textBaseline='middle';
        for(const i of [1,0]){
          ctx.fillStyle=i?'#fafafa':'#23272b';
          ctx.textAlign='right'; ctx.font='bold 110px Arial, sans-serif';
          ctx.fillText('10',W/2+18+i,H/2+4+2*i);
          ctx.textAlign='left'; ctx.font='bold 46px Arial, sans-serif';
          ctx.fillText('mm',W/2+22+i,H/2+25+2*i);
        }
      },.718,a-.69,1.38,{roughness:.51,metalness:.24},512);
      return socket;
  }
  // Combine fixed surfaces within each moving part. No merge crosses a hinge or label.
  const moving=new Set();
  function batchRigid(p) {
    const byMaterial=new Map();
    for(const c of p.children) {
      if(c.isGroup) batchRigid(c);
      if(!c.isMesh || moving.has(c) || c.material.transparent || c.name || c.userData.pickLabel || c.userData.pickIgnore) continue;
      if(!byMaterial.has(c.material)) byMaterial.set(c.material,[]);
      byMaterial.get(c.material).push(c);
    }
    for(const [material,list] of byMaterial) {
      if(list.length<2) continue;
      let vertices=0,indices=0;
      for(const c of list){
        vertices+=c.geometry.attributes.position.count;
        indices+=c.geometry.index?.count??c.geometry.attributes.position.count;
      }
      const data=new T.BufferGeometry(), point=new T.Vector3(), normalMat=new T.Matrix3();
      const pos=new Float32Array(vertices*3),norm=new Float32Array(vertices*3),uv=new Float32Array(vertices*2);
      const faces=vertices>65534?new Uint32Array(indices):new Uint16Array(indices);
      let start=0,cursor=0;
      for(const obj of list) {
        obj.updateMatrix();
        normalMat.getNormalMatrix(obj.matrix);
        const {attributes:a,index}=obj.geometry;
        for(let k=0;k<a.position.count;k++){
          point.fromBufferAttribute(a.position,k).applyMatrix4(obj.matrix).toArray(pos,3*(start+k));
          point.fromBufferAttribute(a.normal,k).applyNormalMatrix(normalMat).toArray(norm,3*(start+k));
        }
        if(a.uv) uv.set(a.uv.array,start*2);
        const count=index?.count??a.position.count;
        for(let k=0;k<count;k++) faces[cursor++]=start+(index?index.getX(k):k);
        start+=a.position.count;
        p.remove(obj);
      }
      data.setAttribute('position',new T.BufferAttribute(pos,3));
      data.setAttribute('normal',new T.BufferAttribute(norm,3));
      data.setAttribute('uv',new T.BufferAttribute(uv,2));
      data.setIndex(new T.BufferAttribute(faces,1));
      const baked=mesh(p,data,material);
      baked.matrixAutoUpdate=false;
    }
  }
  let pose,seconds,labelCue;
  // Guided motion uses spoken time. Manual inspection always owns its full
  // mechanical range and never changes the next narrated pose.
  const talking=()=>Number.isFinite(seconds);
  const at=(start,end)=>soften(seconds,start,end);
  // White pictograms for spoken checks, drawn in a 100-unit box at the origin.
  // Generic symbols only: never a copy of a vehicle lamp layout or screen.
  function glyph(ctx,kind) {
    if (kind.endsWith('-off')) {
      glyph(ctx,kind.slice(0,-4));
      ctx.strokeStyle='#ff5a4a'; ctx.lineWidth=8; ctx.beginPath(); ctx.moveTo(-40,-40); ctx.lineTo(40,40); ctx.stroke();
      return;
    }
    const P=()=>ctx.beginPath(), S=()=>ctx.stroke(), F=()=>ctx.fill();
    ctx.strokeStyle=ctx.fillStyle='#f2f4f5'; ctx.lineWidth=6; ctx.lineCap=ctx.lineJoin='round';
    ctx.textAlign='center'; ctx.textBaseline='middle';
    if (kind==='smoke') for (const x of [-20,0,20]) { P(); ctx.moveTo(x,36); ctx.bezierCurveTo(x-14,20,x+14,6,x,-8); ctx.bezierCurveTo(x-14,-22,x+10,-30,x,-40); S(); }
    else if (kind==='heat') { P(); rounded(ctx,-28,-40,20,58,10); S(); P(); ctx.arc(-18,26,13,0,2*pi); F(); ctx.fillRect(-21,-12,6,32);
      for (const y of [-24,-4,16]) { P(); ctx.moveTo(8,y); ctx.bezierCurveTo(16,y-9,24,y+9,36,y); S(); } }
    else if (kind==='fuse') { P(); rounded(ctx,-30,-36,60,42,8); S(); ctx.fillRect(-22,6,10,28); ctx.fillRect(12,6,10,28);
      P(); ctx.moveTo(-18,-14); ctx.lineTo(-6,-14); ctx.lineTo(-2,-24); S(); P(); ctx.moveTo(3,-6); ctx.lineTo(7,-14); ctx.lineTo(18,-14); S(); }
    else if (kind==='wiring') { P(); ctx.moveTo(-44,14); ctx.lineTo(-14,14); ctx.moveTo(44,-6); ctx.lineTo(14,-6); S(); ctx.lineWidth=3;
      for (const a of [-.55,0,.55]) { P(); ctx.moveTo(-14,14); ctx.lineTo(-14+16*Math.cos(a),14+16*Math.sin(a)); ctx.moveTo(14,-6); ctx.lineTo(14-16*Math.cos(a),-6+16*Math.sin(a)); S(); }
      for (let k=0;k<8;k++) { const a=k*pi/4; P(); ctx.moveTo(6*Math.cos(a),-30+6*Math.sin(a)); ctx.lineTo(14*Math.cos(a),-30+14*Math.sin(a)); S(); } }
    else if (kind==='leak') { P(); ctx.moveTo(0,-40); ctx.bezierCurveTo(24,-8,24,16,0,18); ctx.bezierCurveTo(-24,16,-24,-8,0,-40); F(); P(); ctx.ellipse(0,36,36,7,0,0,2*pi); S(); }
    else if (kind==='airbag') { ctx.strokeStyle=ctx.fillStyle='#ff5a4a'; P(); ctx.arc(-16,-28,9,0,2*pi); F();
      P(); ctx.moveTo(-22,-14); ctx.lineTo(-26,14); ctx.lineTo(-2,16); ctx.lineTo(6,38); S(); P(); ctx.arc(20,-6,17,0,2*pi); F(); }
    else if (kind==='warning') { ctx.strokeStyle=ctx.fillStyle='#f6b81c'; P(); ctx.moveTo(0,-40); ctx.lineTo(42,34); ctx.lineTo(-42,34); ctx.closePath(); S(); ctx.fillRect(-4,-14,8,30); ctx.fillRect(-4,22,8,8); }
    else if (kind==='speaker') { P(); ctx.moveTo(-36,-12); ctx.lineTo(-18,-12); ctx.lineTo(0,-30); ctx.lineTo(0,30); ctx.lineTo(-18,12); ctx.lineTo(-36,12); ctx.closePath(); F();
      for (const r of [16,30]) { P(); ctx.arc(4,0,r,-.8,.8); S(); } }
    else if (kind==='radio') { ctx.font='bold 34px Arial, sans-serif'; ctx.fillText('AM',0,-17); ctx.fillText('FM',0,21); }
    else if (kind==='nav') { P(); ctx.moveTo(0,-40); ctx.lineTo(30,36); ctx.lineTo(0,20); ctx.lineTo(-30,36); ctx.closePath(); F(); }
    else if (kind==='wheel') { P(); ctx.arc(0,0,36,0,2*pi); S(); P(); ctx.arc(0,4,10,0,2*pi); F();
      P(); ctx.moveTo(-34,0); ctx.lineTo(-10,4); ctx.moveTo(34,0); ctx.lineTo(10,4); ctx.moveTo(0,14); ctx.lineTo(0,34); S(); }
    else if (kind==='voice') { P(); ctx.arc(-12,-8,14,0,2*pi); F(); P(); ctx.moveTo(-36,38); ctx.quadraticCurveTo(-12,0,12,38); F();
      for (const r of [12,24]) { P(); ctx.arc(8,-8,r,-.7,.7); S(); } }
    else if (kind==='phone') { ctx.save(); ctx.rotate(-pi/4); ctx.lineWidth=10; P(); ctx.arc(0,0,28,.25*pi,.75*pi); S();
      for (const a of [.25*pi,.75*pi]) { P(); ctx.ellipse(28*Math.cos(a),28*Math.sin(a),11,7,a+half,0,2*pi); F(); } ctx.restore(); }
    else if (kind==='wireless') { P(); ctx.moveTo(-14,-16); ctx.lineTo(14,14); ctx.lineTo(0,30); ctx.lineTo(0,-30); ctx.lineTo(14,-14); ctx.lineTo(-14,16); S();
      ctx.strokeStyle='#ff5a4a'; ctx.lineWidth=7; P(); ctx.moveTo(-36,-36); ctx.lineTo(36,36); S(); }
    else if (kind==='door') { P(); ctx.moveTo(-30,38); ctx.lineTo(-30,-12); ctx.lineTo(-10,-38); ctx.lineTo(24,-38); ctx.lineTo(24,38); ctx.closePath(); S();
      P(); ctx.moveTo(-22,-10); ctx.lineTo(-6,-30); ctx.lineTo(16,-30); ctx.lineTo(16,-10); ctx.closePath(); F(); ctx.fillRect(6,4,12,6);
      P(); ctx.moveTo(32,8); ctx.lineTo(46,-6); S(); }
    else if (kind==='power') { P(); ctx.arc(0,4,30,-pi/2+.6,3*pi/2-.6); S(); P(); ctx.moveTo(0,-36); ctx.lineTo(0,0); S(); }
    else if (kind==='mobile') { P(); rounded(ctx,-21,-40,42,80,9); S(); ctx.fillRect(-7,28,14,5); }
    else if (kind==='park') { P(); rounded(ctx,-36,-38,72,76,12); S(); ctx.font='bold 56px Arial, sans-serif'; ctx.fillText('P',0,3); }
    else if (kind==='bt') { P(); ctx.moveTo(-14,-16); ctx.lineTo(14,14); ctx.lineTo(0,30); ctx.lineTo(0,-30); ctx.lineTo(14,-14); ctx.lineTo(-14,16); S(); }
    else if (kind==='shutdown') { P(); rounded(ctx,-42,-30,84,56,8); S(); ctx.lineWidth=5; P(); ctx.arc(0,-2,13,-pi/2+.6,3*pi/2-.6); S(); P(); ctx.moveTo(0,-20); ctx.lineTo(0,-4); S(); ctx.fillRect(-14,30,28,6); }
    else if (kind==='reverse') { P(); rounded(ctx,-36,-38,72,76,12); S(); ctx.font='bold 56px Arial, sans-serif'; ctx.fillText('R',0,3); }
  }
  // A pictogram tile with a caption, on a thin black card.
  function tile(p,kind,caption,x,y,z,size=1,px=512) {
    const g=group(p,x,y,z);
    g.scale.setScalar(size); g.userData.size=size;
    box(g,ink,1,1.2,.08,0,0,-.045,.06);
    decal(g,.94,1.14,(ctx,W,H)=>{
      ctx.fillStyle='#25282c'; rounded(ctx,0,0,W,H,12); ctx.fill();
      ctx.save(); ctx.translate(W/2,50); ctx.scale(.62,.62); glyph(ctx,kind); ctx.restore();
      ctx.fillStyle='#f2f4f5'; ctx.font='bold 14px Arial, sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
      ctx.fillText(caption,W/2,108,W-10);
    },0,0,.002,0,0,0,{roughness:.6,metalness:0},px);
    return g;
  }
  // Grow a part in place to show it; hide it below a small threshold.
  const grow=(part,f)=>{
    if (!part) return;
    part.visible=f>.001;
    part.scale.setScalar(Math.max(.001,f)*(part.userData.size||1));
  };
  // Guide highlight: a thin mint frame that fades in around a part.
  function halo(p,w,h,x,y,z,rx=0,ry=0,rz=0) {
    const mat=new T.MeshBasicMaterial({color:0x5fe0bd,transparent:true,opacity:0,depthWrite:false,toneMapped:false});
    const g=group(p,x,y,z,rx,ry,rz), t=.045;
    for (const [sx,sy,px,py] of [[w+t,t,0,h/2],[w+t,t,0,-h/2],[t,h,w/2,0],[t,h,-w/2,0]]) {
      const edge=mesh(g,reuse('unit',()=>new T.PlaneGeometry(1,1)),mat,px,py,0);
      edge.scale.set(sx,sy,1); edge.name='Halo'; edge.renderOrder=3;
    }
    g.visible=false;
    g.userData.pickIgnore=true;
    g.set=f=>{ mat.opacity=.95*f; g.visible=f>.01; };
    return g;
  }
  // SR steering wheel: flat-bottom black rim with orange stitching, satin
  // spoke trim and two gloss black key pads printed like the owner's wheel
  // (audio keys left; cruise, voice and phone keys right). No ProPILOT key.
  function srWheel(p) {
    const pts=[];
    for (let k=0;k<48;k++) { const a=k/48*2*pi; pts.push(new T.Vector3(1.48*Math.cos(a),Math.max(1.48*Math.sin(a),-1.2),0)); }
    const hoop=new T.CatmullRomCurve3(pts,true);
    mesh(p,new T.TubeGeometry(hoop,160,.17,14,true),rubber);
    for (let k=0;k<132;k++) {
      const u=k/132, q=hoop.getPointAt(u), d=hoop.getTangentAt(u);
      box(p,orange,.048,.014,.012,q.x-d.y*.075,q.y+d.x*.075,.152,0,0,0,Math.atan2(d.y,d.x));
    }
    const gloss=reuse('mat:gloss',()=>plastic(0x0c0d0f,.16));
    for (const s of [-1,1]) {
      box(p,dark,1.1,.6,.2,s*.92,.02,.02,.1);
      box(p,satin,1.08,.05,.07,s*.92,-.3,.11,.02);
      box(p,gloss,.94,.5,.07,s*.91,.04,.14,.06);
    }
    profile(p,satin,[[-.28,-.3],[.28,-.3],[.17,-1.16],[-.17,-1.16]],.12,.02,0,0,.03);
    box(p,ink,.98,.9,.36,0,-.02,.06,.2);
    sleeve(p,satin,.2,.155,.04,0,.08,.25,half,0,40);
    const key=(ctx,x,y,w,h,label='',size=15)=>{
      ctx.fillStyle='#2c2f34'; rounded(ctx,x-w/2,y-h/2,w,h,7); ctx.fill();
      ctx.strokeStyle='#4b4f56'; ctx.lineWidth=1.5; ctx.stroke();
      if (label) { ctx.fillStyle='#f4f5f7'; ctx.font=`bold ${size}px Arial, sans-serif`; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(label,x,y+1); }
    };
    const pad=draw=>(ctx,W,H)=>{ ctx.fillStyle='#111214'; rounded(ctx,0,0,W,H,14); ctx.fill(); draw(ctx); };
    decal(p,.9,.47,pad(ctx=>{
      key(ctx,28,24,40,30,'+',22); key(ctx,28,64,40,30); ctx.save(); ctx.translate(28,64); ctx.scale(.2,.2); glyph(ctx,'speaker'); ctx.restore(); key(ctx,28,104,40,30,'−',22);
      key(ctx,122,24,34,26,'▲',13); key(ctx,82,64,32,30,'◀',13); key(ctx,122,64,34,30,'OK',13);
      key(ctx,162,64,32,30,'▶',13); key(ctx,122,104,34,26,'▼',13);
      key(ctx,214,24,44,30,'I◀◀',11); key(ctx,214,64,44,30,'▶▶I',11); key(ctx,214,104,44,30,'↩',18);
    }),-.91,.04,.18,0,0,0,{roughness:.3,metalness:0});
    decal(p,.9,.47,pad(ctx=>{
      key(ctx,40,24,64,28,'RES +',12); key(ctx,40,64,64,28,'CANCEL',11); key(ctx,40,104,64,28,'SET −',12);
      for (const [x,y] of [[112,44],[160,44],[112,98],[160,98],[212,98]]) key(ctx,x,y,42,36);
      ctx.strokeStyle='#f4f5f7'; ctx.lineWidth=2.2; ctx.lineCap='round';
      ctx.beginPath(); ctx.arc(112,101,10,pi*.8,pi*2.2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(112,101); ctx.lineTo(118,94); ctx.stroke();
      for (const [x,kind] of [[160,'voice'],[212,'phone']]) { ctx.save(); ctx.translate(x,98); ctx.scale(.3,.3); glyph(ctx,kind); ctx.restore(); }
    }),.91,.04,.18,0,0,0,{roughness:.3,metalness:0});
    return p;
  }
  // White tag card with one or two printed lines (owner's notes, examples).
  function card(p,lines,w,h,x,y,z,px=384) {
    return decal(p,w,h,(ctx,W,H)=>{
      ctx.fillStyle='#f3f3ef'; rounded(ctx,1,1,W-2,H-2,10); ctx.fill();
      ctx.strokeStyle='#8d949a'; ctx.lineWidth=2; ctx.stroke();
      ctx.fillStyle='#16191c'; ctx.textAlign='center'; ctx.textBaseline='middle';
      lines.forEach((s,k)=>{ ctx.font=`bold ${k?30:44}px Arial, sans-serif`; ctx.fillText(s,W/2,lines.length===1?66:k?94:42,W-20); });
    },x,y,z,0,0,0,{roughness:.6,metalness:0},px);
  }
  const foam=plastic(0x4a565e,.96);
  foam.userData.felt=true;
  function paddedRest(parent,x,y,z,w,d){
    const rest=group(parent,x,y,z); pick(rest,'Padded receiver support');
    box(rest,ink,w,.231,d,0,-.204,0,.074);
    box(rest,foam,w-.06,.115,d-.052,0,-.056,0,.051);
    for(const side of [-1,1]){
      box(rest,rubber,.123,.179,d-.119,side*(w/2-.086),-.004,0,.045);
      for(const z of [-1,1])box(rest,seam,.39,.095,.329,side*(w/2-.28),-.349,z*(d/2-.24),.046);
    }
    return rest;
  }

  if(id==='mechanical-key'){
    const fob=pick(group(stage,0,.65,0),'Back of the Intelligent Key');
    const housing=plastic(0x282a2d,.55,.08),back=plastic(0x17191b,.67,.055),slider=plastic(0x404348,.66,.065),blank=plastic(0xbfc2c2,.35,.72);
    function shellOutline(open,s){
      const q=new T.Shape(),p=(x,y)=>[s*x,s*y];
      q.moveTo(...p(0,1.05));q.bezierCurveTo(...p(.45,1.05),...p(.67,.76),...p(.67,.22));
      q.bezierCurveTo(...p(.65,-.24),...p(.55,-.67),...p(.43,-.92));
      q.quadraticCurveTo(...p(.40,-1),...p(.32,-1));
      if(open){q.lineTo(...p(.255,-1));q.lineTo(...p(.255,-.77));q.quadraticCurveTo(...p(.255,-.72),...p(.19,-.72));q.lineTo(...p(-.19,-.72));q.quadraticCurveTo(...p(-.255,-.72),...p(-.255,-.77));q.lineTo(...p(-.255,-1));}
      q.lineTo(...p(-.32,-1));q.quadraticCurveTo(...p(-.40,-1),...p(-.43,-.92));
      q.bezierCurveTo(...p(-.55,-.67),...p(-.65,-.24),...p(-.67,.22));q.bezierCurveTo(...p(-.67,.76),...p(-.45,1.05),...p(0,1.05));q.closePath();return q;
    }
    const shell=(shape,mat,z,d,r)=>mesh(fob,new T.ExtrudeGeometry(shape,{depth:d,bevelThickness:r,bevelSize:r,bevelSegments:3,curveSegments:18}),mat,0,0,z);
    shell(shellOutline(false,1),housing,-.218,.212,.069);
    shell(shellOutline(true,.988),back,.037,.114,.049);
    box(fob,seam,.411,.209,.065,0,-.435,.193,.03);
    box(fob,seam,.413,.225,.044,0,-.845,.115,.029);
    const knob=pick(group(fob,-.084,-.435,.229),'Lock knob on the back');
    box(knob,slider,.219,.135,.056,0,0,0,.021);
    for(const x of [-.058,-.019,.019,.058])box(knob,slate,.008,.071,.008,x,0,.03,.003);
    const key=pick(group(stage),'Mechanical key');
    box(key,blank,.248,.94,.061,0,.432,.113,.023);
    const bow=new T.Shape();bow.moveTo(-.274,.09);bow.quadraticCurveTo(-.274,.174,-.177,.182);
    bow.lineTo(.177,.182);bow.quadraticCurveTo(.274,.174,.274,.09);bow.lineTo(.274,-.244);
    bow.quadraticCurveTo(.274,-.337,.183,-.339);bow.lineTo(-.183,-.339);
    bow.quadraticCurveTo(-.274,-.337,-.274,-.244);bow.closePath();
    const ring=new T.Path();ring.absellipse(0,-.212,.151,.065,0,2*pi,true);bow.holes.push(ring);
    mesh(key,new T.ExtrudeGeometry(bow,{depth:.109,bevelSize:.018,bevelThickness:.018,bevelSegments:3,curveSegments:14}),housing,0,0,.055);
    box(key,blank,.239,.13,.062,0,.166,.112,.016);
    const cueArrow=(parent,x,y,z,rz)=>decal(parent,.52,.218,(c,W,H)=>{
      c.strokeStyle=c.fillStyle='#9af1d8';c.lineWidth=12;c.lineCap='round';
      c.beginPath();c.moveTo(14,H*.5);c.lineTo(W*.72,H*.5);c.stroke();
      c.beginPath();c.moveTo(W*.69,H*.19);c.lineTo(W*.91,H*.5);c.lineTo(W*.69,H*.81);c.fill();
    },x,y,z,0,0,rz);
    const unlock=cueArrow(fob,0,-.659,.242,0),pull=cueArrow(stage,.55,-.74,.175,-half);
    const indicate=(arrow,t,a,b,c,d)=>{if(!arrow)return;arrow.material.opacity=soften(t,a,b)*(1-soften(t,c,d));arrow.visible=arrow.material.opacity>.015;};
    pose=(t,inspect)=>{
      const slide=soften(t,.15,.35)*(1-soften(t,.77,.87));
      const out=soften(t,.4,.81);
      knob.position.x=-.084+.161*slide;
      key.position.set(0,-.399-1.33*out,0);
      stage.rotation.z=.075-.13*soften(t,0,1);
      indicate(unlock,inspect?1:t,.055,.14,.35,.45);indicate(pull,inspect?1:t,.38,.49,.74,.85);
      if(t<.4)target(0,knob,'Release lock knob',0,0,.04);
      else target(0,key,'Mechanical key',0,.05,.12);
    };
  } else if (['park','minus','off','reconnect'].includes(id)) {
    // Shared engine bay for the battery steps: US 2025 Altima SR 2.5 (L34).
    // True scale in decimetres (1 unit = 10 cm): +x toward the driver fender,
    // +y up, +z toward the front bumper.
    // Owner's manual: LDI3652 (PDF p.18/457) puts the battery behind the air
    // cleaner, inboard of the driver strut tower, with the brake fluid
    // reservoir inboard and the fuse/fusible-link boxes along the fender;
    // LDI3272 (p.469) shows the terminals on the inboard edge and the current
    // sensor just past the negative clamp; LPD3370 (printed p.201) puts the
    // support rod into the hood slot on the passenger side and lowers the hood
    // to about 30 cm before releasing it; p.468: sealed lid with no vent caps.
    // FACTS.md item 1 (2019-2024 guide): + toward the front, - toward the
    // windshield, 10 mm terminal nuts, red flip cover on +, fabric heat-shield
    // flap, one-bolt hold-down on the driver side of the tray.
    // Anything those sources leave open carries a "confirm on your car" tag.
    // Engine, radiator and passenger-side parts are context only.
    const bay=group(stage),turn=group(bay),car=group(turn);
    bay.name='Engine bay • battery corner';
    const park=id==='park';
    const END={park:42,minus:37.8854,off:43.1035,reconnect:56.4426}[id];
    const coat=(color,roughness,metalness,clearcoat,clearcoatRoughness)=>
      new T.MeshPhysicalMaterial({color,roughness,metalness,clearcoat,clearcoatRoughness});
    const paint=coat(0x060709,.35,.19,.84,.091), shellPaint=coat(0x0b0c0e,.47,.13,.41,.24);
    const pp=plastic(0x17181a,.74), ppSatin=plastic(0x1f2124,.55), ppGrey=plastic(0x3b3e42,.6),
          caseBlack=plastic(0x141517,.735), lidBlack=plastic(0x1e2023,.61), felt=plastic(0x1c1d1e,.98),
          hook=plastic(0x2c2d30,.92), jacket=plastic(0x0e0f10,.66), loom=plastic(0x121315,.76),
          seal=plastic(0x0b0c0d,.82), lead=plastic(0x8b8d8a,.65,.58), terminal=plastic(0xaeb0ac,.54,.81),
          zincBolt=plastic(0xcfd1cd,.41,.88), blackBolt=plastic(0x2a2c2f,.52,.55), clampSteel=plastic(0x222428,.52,.65),
          capRed=plastic(0xaf1a21,.57), ridgeRed=plastic(0xc92a2d,.61), sensorBody=plastic(0x292b2f,.67),
          alu=plastic(0x8e9295,.46,.78), castAlu=plastic(0x6c7074,.62,.6), engine=plastic(0x222427,.62,.25),
          camGrey=plastic(0x2c2e31,.58,.12), milky=plastic(0xd5d1c3,.49), dipYellow=plastic(0xe9b821,.45),
          markGrey=plastic(0xb4b7ba,.5), bootOrange=plastic(0xd46626,.822), strapYellow=plastic(0xe4bb33,.69),
          core=plastic(0x3c4043,.56,.55), floor=plastic(0x060607,1), rodBlack=plastic(0x15161a,.36,.5);
    felt.userData.felt=true;
    // Fine molded grain reuses the existing normal map. Keep the painted panels and reservoir smooth.
    for(const m of [lidBlack,caseBlack,capRed,sensorBody])m.userData.reliefScale=.016;
    for(const m of [bootOrange,milky,paint,shellPaint])m.userData.plain=m.userData.nativeFinish=true;
    const glowMat=(depthTest=true)=>new T.MeshBasicMaterial({color:0x5fe0bd,transparent:true,opacity:0,depthWrite:false,depthTest,toneMapped:false});
    const B=(p,m,w,h,d,x,y,z,r=.03,rx=0,ry=0,rz=0)=>box(p,m,w,h,d,x,y,z,r,rx,ry,rz);
    const lathe=(p,m,pts,n,x,y,z,rx=0,ry=0,rz=0)=>
      mesh(p,reuse('bay:'+n+':'+pts.join(';'),()=>turnedGeo(pts,n)),m,x,y,z,rx,ry,rz);
    // Chamfered round part along local y (posts, caps, bushings).
    const round=(p,m,r,h,x,y,z,rx=0,ry=0,rz=0,top=r,n=32)=>{
      const a=h/2,e=Math.min(r,top,h)*.16;
      return lathe(p,m,[[0,-a],[r-e,-a],[r,-a+e],[top,a-e],[top-e,a],[0,a]],n,x,y,z,rx,ry,rz);
    };
    // Hex head or nut without a bore, chamfered, af = across flats.
    const hexPart=(p,m,af,h,x,y,z,rx=0,ry=0,rz=0)=>{
      const r=af/Math.sqrt(3),a=h/2,e=h*.18;
      return lathe(p,m,[[0,-a],[r*.86,-a],[r,-a+e],[r,a-e],[r*.86,a],[0,a]],6,x,y,z,rx,ry,rz);
    };
    // Corrugated loom or rubber bellows: rings follow the tube length.
    function ribbed(p,m,r,points,pitch,depth=.13){
      const path=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)));
      const len=path.getLength(),n=Math.max(32,Math.round(len/pitch*6)),rs=14;
      const geo=new T.TubeGeometry(path,n,r,rs,false);
      const P=geo.attributes.position,c=new T.Vector3(),v=new T.Vector3();
      for(let i=0;i<=n;i++){
        path.getPointAt(i/n,c);
        const k=1+depth*Math.cos(2*pi*i/n*len/pitch);
        for(let j=0;j<=rs;j++){
          const q=i*(rs+1)+j;
          v.fromBufferAttribute(P,q).sub(c).multiplyScalar(k).add(c);
          P.setXYZ(q,v.x,v.y,v.z);
        }
      }
      geo.computeVertexNormals();
      const {uv}=geo.attributes;
      for(let q=0;q<uv.count;q++)uv.setXY(q,uv.getX(q)*len,uv.getY(q)*2);
      return mesh(p,geo,m);
    }
    // Thin closed panel from a top-surface function (u along +x, v along +z).
    function sheet(p,m,nu,nv,at,thick){
      const P=[],U=[],I=[];
      const add=(q,dy=0)=>{P.push(q[0],q[1]-dy,q[2]);U.push(q[0],q[2]);return P.length/3-1;};
      for(const [dy,up] of [[0,true],[thick,false]]){
        const base=P.length/3;
        for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)add(at(i/nu,j/nv),dy);
        for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){
          const a=base+j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;
          if(up)I.push(a,c,b,b,c,d);else I.push(a,b,c,b,d,c);
        }
      }
      const rim=[];
      for(let i=0;i<nu;i++)rim.push([i,0]);
      for(let j=0;j<nv;j++)rim.push([nu,j]);
      for(let i=nu;i>0;i--)rim.push([i,nv]);
      for(let j=nv;j>0;j--)rim.push([0,j]);
      rim.push(rim[0]);
      for(let k=0;k<rim.length-1;k++){
        const q0=at(rim[k][0]/nu,rim[k][1]/nv),q1=at(rim[k+1][0]/nu,rim[k+1][1]/nv);
        const a=add(q0),b=add(q1),c=add(q0,thick),d=add(q1,thick);
        I.push(a,b,c,b,d,c);
      }
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(P,3));
      g.setAttribute('uv',new T.Float32BufferAttribute(U,2));
      g.setIndex(I);g.computeVertexNormals();
      return mesh(p,g,m);
    }

    // ---- Body shell: floor shadow, aprons, strut towers, fenders, cowl.
    B(car,floor,17,.2,13.6,0,-3.1,.2,.05);
    const yg=z=>3.85-.095*(z+6.1);
    for(const s of [-1,1]){
      B(car,shellPaint,.1,5.9,12.3,7.98*s,-.05,-.05,.03);
      // Strut tower dome with its three stud nuts and rubber centre cap.
      const tower=group(car,7.3*s,0,-3.0);
      lathe(tower,shellPaint,[[0,-1.6],[1.06,-1.6],[.97,.6],[.88,1.55],[.82,1.82],[.74,1.9],[0,1.9]],40,0,0,0);
      lathe(tower,seal,[[0,0],[.3,0],[.31,.05],[.26,.2],[0,.22]],28,0,1.88,0);
      for(let k=0;k<3;k++){
        const a=pi/2+k*2*pi/3;
        hexPart(tower,blackBolt,.14,.09,.55*Math.cos(a),1.94,.55*Math.sin(a));
        round(tower,blackBolt,.04,.08,.55*Math.cos(a),2.0,.55*Math.sin(a),0,0,0,.032,12);
      }
      // Fender: a narrow top beside the hood gutter rolling over into the side.
      // Outer edge at about 9.25 dm from the centre line (body about 1.85 m wide).
      sheet(car,paint,26,26,(u,v)=>{
        const z=-6.1+13.1*(s>0?v:1-v),d=u*4.43;
        let x,y;
        if(d<.5){x=8.0+d;y=.03*Math.sin(pi*d/.5);}
        else if(d<1.678){const a=(d-.5)/.75;x=8.5+.75*Math.sin(a);y=.75*(Math.cos(a)-1);}
        else{x=9.25+.04*(d-1.678);y=-.75-(d-1.678);}
        return [s*x,yg(z)+y,z];
      },.03);
      B(car,shellPaint,.05,.42,12.1,7.99*s,3.15,-.05,.01,.0948);
      // Gutter channel under the hood edge, closing the gap into the bay.
      B(car,shellPaint,.62,.04,12.1,7.69*s,2.95,-.05,.01,.0948);
      for(const z of [-4.5,-.6,3.4])hexPart(car,blackBolt,.1,.05,7.9*s,yg(z)+.03,z);
    }
    // Cowl top with intake louvers and the hood seal; windshield base behind.
    B(car,pp,15.6,.26,.82,0,3.42,-6.55,.08);
    for(let i=-9;i<=9;i++)if(Math.abs(i)>1)B(car,seal,.42,.03,.5,i*.78,3.56,-6.6,.012);
    B(car,seal,15.2,.1,.12,0,3.57,-6.13,.04);
    B(car,shellPaint,15.8,6.6,.12,0,.2,-6.26,.03);
    B(car,glass,15.0,.04,2.95,0,4.33,-8.28,.02,.4715);
    // Windshield pillars and the front edge of the roof, so the glass is held.
    for(const s of [-1,1])B(car,shellPaint,.5,.16,3.2,7.45*s,4.36,-8.3,.06,.4715);
    B(car,shellPaint,15.4,.3,.7,0,5.07,-9.85,.12,.2);
    // Brake booster, master cylinder and its fluid reservoir (inboard of the
    // battery's rear corner, LDI3652 item 5).
    round(car,blackBolt,1.15,1.0,3.0,.25,-5.68,half,0,0,1.15,48);
    round(car,alu,.3,1.75,3.0,.52,-4.325,half,0,0,.26,24);
    B(car,milky,.82,.95,1.0,3.0,1.48,-4.1,.12);
    round(car,blackBolt,.31,.2,3.0,2.05,-4.1,0,0,0,.29,28);
    B(car,ppGrey,.08,.5,.7,3.42,1.3,-4.1,.02);

    // ---- Engine (PR25DD) and front end: context shapes only.
    B(car,engine,6.8,3.9,5.6,-1.0,-1.05,-.2,.25);
    B(car,camGrey,6.2,1.25,2.8,-1.1,1.52,-1.4,.28);
    for(let i=0;i<7;i++)B(car,engine,6.0,.06,.08,-1.1,2.16,-2.55+i*.38,.02);
    for(let i=0;i<4;i++){
      const x=-3.0+i*1.4;
      round(car,engine,.22,.36,x,2.3,-1.25,0,0,0,.2,24);
      B(car,ppGrey,.36,.22,.5,x,2.46,-1.0,.05);
      wire(car,jacket,.03,[[x,2.5,-.75],[x+.2,2.55,-.4],[x+.6,2.5,-.2],[x+1.2,2.42,-.12]],16);
    }
    round(car,engine,.3,.22,-2.4,2.25,-2.3,0,0,0,.28,32);
    B(car,pp,6.0,1.35,2.0,-1.05,1.2,1.6,.32);
    for(let i=0;i<4;i++){
      const x=-3.0+i*1.4;
      mesh(car,reuse('bay:runner',()=>new T.TorusGeometry(.62,.22,14,28,pi)),pp,x,1.4,.62,0,half,0);
      B(car,pp,.06,.7,1.6,x+.7,1.9,1.6,.02);
    }
    round(car,alu,.36,.46,2.25,1.42,1.3,0,0,half,.36,32);
    mesh(car,reuse('bay:dip',()=>new T.TorusGeometry(.12,.035,10,24)),dipYellow,-.6,2.05,2.75,0,0,0);
    round(car,engine,.05,.6,-.6,1.7,2.75,0,0,0,.05,12);
    B(car,castAlu,3.2,2.2,4.2,3.95,-1.9,-1.4,.2);
    // Passenger side: coolant reservoir and washer filler (LDI3652 items 1, 10).
    B(car,milky,1.2,1.7,1.9,-6.7,1.45,-.25,.18);
    round(car,blackBolt,.3,.2,-6.6,2.38,.2,0,0,0,.28,28);
    round(car,blackBolt,.28,.2,-6.3,2.2,3.6,0,0,0,.26,28);
    round(car,pp,.1,1.4,-6.3,1.4,3.6,0,0,0,.1,16);
    // Radiator, top tank, fan shroud and the cooling fan on its engine side.
    B(car,core,7.4,4.2,.28,0,-.6,5.45,.03);
    B(car,pp,7.6,.36,.5,0,1.55,5.45,.08);
    const shroudShape=new T.Shape();
    shroudShape.moveTo(-3.6,-2.0);shroudShape.lineTo(3.6,-2.0);shroudShape.lineTo(3.6,2.0);shroudShape.lineTo(-3.6,2.0);shroudShape.closePath();
    const fanHole=new T.Path();fanHole.absarc(.9,-.2,1.55,0,2*pi,true);shroudShape.holes.push(fanHole);
    const shroudGeo=new T.ExtrudeGeometry(shroudShape,{depth:.1,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:48});
    mesh(car,shroudGeo,pp,0,-.75,5.08);
    sleeve(car,pp,1.62,1.55,.32,.9,-.95,4.92,half,0,64);
    for(const a of [.3,2.4,4.5])B(car,pp,.1,1.5,.06,.9+.8*Math.cos(a),-.95+.8*Math.sin(a),4.72,.02,0,0,a-half);
    const fan=pick(group(car,.9,-.95,4.9),'Engine cooling fan illustration');
    round(fan,engine,.45,.5,0,0,-.3,half,0,0,.45,32);
    const blades=group(fan);
    for(let k=0;k<7;k++){
      const g=group(blades,0,0,0,0,0,k*2*pi/7);
      B(g,pp,.5,1.0,.04,0,.95,0,.02,0,.45,0);
    }
    round(blades,pp,.32,.2,0,0,0,half,0,0,.32,32);
    // Radiator core support, its plastic cover and the hood latch.
    B(car,shellPaint,13.2,.45,.45,0,1.78,6.12,.05);
    B(car,pp,12.8,.22,1.3,0,2.15,6.45,.08);
    B(car,terminal,.5,.38,.3,0,2.43,6.55,.04);
    B(car,blackBolt,.12,.06,.46,.18,2.6,6.6,.02);
    // Front: the nose rolls down from the support cover to the grille face,
    // with smoked headlamp lenses at the corners (context only).
    const nose=(u,v,lift=0)=>{
      const x=-8.4+16.8*u,r=(x/8.4)**4,d=v*3.6;
      let z,y;
      if(d<.9){z=7.1+d;y=2.3-.12*d;}
      else if(d<2.471){const a=d-.9;z=8.0+Math.sin(a);y=2.19+Math.cos(a)-1;}
      else{z=9.0;y=1.19-(d-2.471);}
      return [x,y+lift,z-.9*r];
    };
    sheet(car,paint,32,12,nose,.04);
    for(const s of [-1,1])sheet(car,glass,8,6,(u,v)=>{
      const q=nose(s>0?.67+.3*u:.03+.3*u,.04+.42*v,.012);
      return q;
    },.01);
    B(car,seal,8.2,1.0,.06,0,.62,9.04,.04);

    // ---- Driver corner: headlamp back, air cleaner, fuse boxes.
    B(car,pp,2.6,1.8,1.9,6.9,1.4,5.35,.35);
    round(car,ppSatin,.48,.24,7.15,1.5,4.32,half,0,0,.46,40);
    for(let k=0;k<12;k++){
      const a=k*pi/6;
      B(car,ppSatin,.06,.06,.2,7.15+.47*Math.cos(a),1.5+.47*Math.sin(a),4.32,.01);
    }
    B(car,ppGrey,.5,.32,.3,6.1,.95,4.32,.05);
    const airCleaner=pick(group(car),'Air cleaner assembly');
    // Air cleaner (LDI3652 item 8): lower body, flange, domed lid, spring
    // clips, outlet bellows to the throttle body and the fresh-air duct.
    B(airCleaner,pp,2.45,1.1,2.85,5.125,.7,1.425,.12);
    B(airCleaner,pp,2.57,.08,2.97,5.125,1.27,1.425,.03);
    B(airCleaner,pp,2.45,.78,2.85,5.125,1.66,1.425,.26);
    for(const [x,z,ry] of [[4.35,2.89,0],[5.9,2.89,0],[6.39,.6,half],[6.39,2.2,half]]){
      B(airCleaner,zincBolt,.13,.42,.05,x,1.27,z,.015,0,ry,0);
      B(airCleaner,zincBolt,.16,.05,.1,x,1.5,z,.01,0,ry,0);
    }
    round(airCleaner,pp,.42,.32,3.75,1.55,.75,0,0,half,.42,32);
    ribbed(airCleaner,seal,.36,[[3.62,1.55,.75],[3.2,1.5,.95],[2.8,1.45,1.15],[2.5,1.42,1.3]],.11,.1);
    B(airCleaner,pp,.95,.6,2.7,5.0,1.0,4.15,.22);
    // Fuse/fusible-link boxes along the fender (LDI3652 item 7). Closed.
    for(const [z,len,top] of [[-.95,1.9,1.45],[1.4,2.6,1.55]]){
      const fuseBox=pick(group(car),'Closed fuse or fusible-link box');
      B(fuseBox,pp,1.35,top+.2,len,7.175,(top-.2)/2,z,.06);
      B(fuseBox,ppSatin,1.39,.24,len+.04,7.175,top+.08,z,.07);
      for(let i=0;i<3;i++)B(fuseBox,ppSatin,1.1,.04,.06,7.175,top+.21,z-len*.3+i*len*.3,.015);
      for(const dz of [-.3,.3])B(fuseBox,ppSatin,.08,.26,.22,6.47,top-.04,z+dz*len,.02);
    }
    // Main engine-room harness from the fuse box, in front of the battery.
    ribbed(car,loom,.11,[[6.48,1.0,.6],[5.9,1.35,-.42],[4.6,1.38,-.5],[3.6,1.38,-.35],[2.7,1.3,.2],[1.6,1.65,.4]],.06,.12);

    // ---- 12 V battery (group L2 / H5, 242 x 175 x 190 mm) on its tray.
    const BX=5.0,BZ=-2.2,NX=4.425,NZ=-3.08,PZ=-1.32;
    B(car,pp,2.5,.15,2.8,BX,-.075,BZ,.03);
    for(const s of [-1,1]){
      B(car,pp,.06,.12,2.8,BX+1.22*s,.04,BZ,.02);
      B(car,pp,2.5,.12,.06,BX,.04,BZ+1.37*s,.02);
    }
    B(car,blackBolt,2.2,.4,.3,BX,-.35,BZ,.04);
    const batteryCase=pick(group(car),'12 V battery case');
    // Polypropylene case with the base ledge along both long sides.
    B(batteryCase,caseBlack,1.75,1.52,2.42,BX,.76,BZ,.05);
    for(const s of [-1,1])B(batteryCase,caseBlack,.08,.12,2.42,BX+.9*s,.06,BZ,.02);
    // Sealed lid (no vent caps, manual p.468) with recessed corner pockets
    // for the posts on the inboard edge: + toward the front, - toward the rear.
    // The - pocket is wider: the clamp ears and nut sit on its near side.
    // The slab beside the pockets is one piece, so the label lies flat on it.
    B(batteryCase,lidBlack,.975,.34,2.42,5.3875,1.69,BZ,.04);
    B(batteryCase,lidBlack,.21,.34,1.32,4.81,1.69,-1.65,.04);
    B(batteryCase,lidBlack,.58,.34,.50,4.415,1.69,-2.1,.04);
    B(batteryCase,lidBlack,.785,.18,1.08,4.5175,1.61,-2.87,.03);
    B(batteryCase,lidBlack,.58,.18,.86,4.415,1.61,-1.42,.03);
    B(batteryCase,caseBlack,1.77,.02,2.44,BX,1.53,BZ,.01);
    B(batteryCase,lidBlack,.92,.03,2.36,5.3875,1.865,BZ,.012);
    // Molded polarity marks beside each pocket (manual p.457/469).
    const markGroup=group(car,5.12,1.86,NZ); pick(markGroup,'Negative polarity mark');
    const minusInk=markGrey.clone(); minusInk.emissive.set(0x2fd8b0); minusInk.emissiveIntensity=0;
    B(markGroup,minusInk,.05,.03,.2,0,.022,0,.01);
    B(car,markGrey,.05,.03,.2,4.98,1.872,PZ,.01);
    B(car,markGrey,.2,.03,.05,4.98,1.872,PZ,.01);
    // Six caution pictograms on the lid (manual p.467).
    decal(car,1.5,.42,batteryCautions,5.42,1.882,BZ,-half,half,0,{roughness:.56,metalness:0});
    const labelGlow=glowMat(),labelCue=group(car,5.42,1.886,BZ,-half,half,0); labelCue.userData.pickIgnore=true;
    for(const [w,h,x,y] of [[1.6,.03,0,.24],[1.6,.03,0,-.24],[.03,.48,.79,0],[.03,.48,-.79,0]]){
      const edge=mesh(labelCue,reuse('unit',()=>new T.PlaneGeometry(1,1)),labelGlow,x,y,0);
      edge.scale.set(w,h,1);edge.name='Caution frame';
    }
    // Tapered lead posts (SAE sizes) with their seals.
    for(const [z,r] of [[NZ,.088],[PZ,.096]]){
      const post=pick(group(car),z===NZ?'Negative battery post':'Positive battery post');
      sleeve(post,ppGrey,r+.07,r,.03,NX,1.715,z);
      round(post,lead,r,.26,NX,1.83,z,0,0,0,r-.009,36);
    }
    // Optional fabric sleeve. Its fold and attachment are illustrative.
    for(const s of [-1,1]){
      B(car,felt,.06,1.42,2.58,BX+.925*s,1.01,BZ,.025);
      B(car,felt,1.91,1.42,.06,BX,1.01,BZ+1.26*s,.025);
    }
    // Hinged here on the front edge and folded forward over the air cleaner,
    // which keeps the terminals and the hold-down in view.
    const flap=group(car,BX,2.24,BZ+1.26,2.72,0,0); pick(flap,'Illustrated battery insulation flap');
    B(car,felt,1.91,.55,.05,BX,1.975,BZ+1.26,.02);
    B(flap,felt,1.91,.05,2.6,0,.025,-1.3,.02);
    B(flap,hook,1.7,.012,.22,0,-.004,-2.45,.005);
    // Example tray hold-down (FACTS item 1). Leave this hardware untouched.
    const hold=group(car,6.04,0,BZ); pick(hold,'Example battery hold-down');
    B(hold,clampSteel,.26,.3,.7,0,.15,0,.03);
    B(hold,clampSteel,.16,.06,.7,-.12,.15,0,.02);
    sleeve(hold,zincBolt,.11,.04,.02,.02,.31,0);
    hexPart(hold,zincBolt,.13,.08,.02,.36,0);
    // Positive terminal: red flip cover, and the black fusible-link block
    // over the inboard edge (LDI3272), cables to the starter and fuse box.
    const plus=group(car,NX,0,PZ); pick(plus,'Positive terminal cover');
    B(plus,capRed,.62,.3,.58,0,1.97,0,.07);
    B(plus,capRed,.5,.06,.48,0,2.13,0,.03);
    B(plus,ridgeRed,.04,.02,.24,.02,2.165,0,.008);
    B(plus,ridgeRed,.24,.02,.04,.02,2.165,0,.008);
    round(plus,capRed,.05,.5,-.33,2.0,0,half,0,0,.05,16);
    B(plus,terminal,.5,.05,.18,-.4,1.86,0,.01);
    B(car,pp,.52,.5,1.1,3.72,1.88,PZ,.06);
    B(car,ppSatin,.56,.1,1.14,3.72,2.16,PZ,.04);
    for(const dz of [-.3,0,.3])B(car,ppSatin,.06,.14,.14,3.44,2.06,PZ+dz,.02);
    wire(car,jacket,.065,[[3.62,1.66,-1.18],[3.2,1.1,-.95],[2.8,.1,-.7],[2.6,-1.4,-.4]],24);
    wire(car,jacket,.05,[[3.6,1.7,-1.6],[2.95,1.25,-1.9],[2.45,.5,-2.15],[2.3,-.5,-2.2]],24);
    wire(car,jacket,.045,[[3.82,1.95,-.86],[4.4,2.02,-.66],[5.4,1.92,-.6],[6.2,1.7,-.62],[6.5,1.4,-.7]],28);

    // ---- Negative terminal, 10 mm nut and current sensor (manual p.469,
    // LDI3272): a split clamp on the post with its ears and pinch bolt on the
    // near (fender) side, the bolt running fore-aft with a hex toward the
    // front; a tongue with a stud nut leads to the sensor, which lies along
    // the far edge of the battery. Exact shapes are tagged for checking.
    const seat=1.76;
    const clamp=group(car,NX,seat,NZ); pick(clamp,'Negative battery clamp');
    clamp.name='Negative terminal and attached current sensor';
    const gap=.3;
    // The clamp metal can be lit on its own when the voice names it.
    const clampMetal=terminal.clone(); clampMetal.emissive.set(0x2fd8b0); clampMetal.emissiveIntensity=0;
    mesh(clamp,reuse('bay:ring',()=>new T.LatheGeometry([[.16,0],[.166,.012],[.166,.168],[.16,.18],[.096,.18],[.09,.168],[.09,.012],[.096,0],[.16,0]].map(v=>new T.Vector2(...v)),44,half+gap,2*pi-2*gap)),clampMetal);
    for(const s of [-1,1])B(clamp,clampMetal,.31,.18,.045,.235,.09,.0495*s,.012);
    round(clamp,zincBolt,.03,.255,.3,.09,.0475,half,0,0,.03,16);
    hexPart(clamp,zincBolt,.1,.045,.3,.09,-.0945,half,0,0);
    const nut=group(clamp,.3,.09,.109); pick(nut,'Negative clamp pinch nut');
    sleeve(nut,bright,.0577,.03,.05,0,0,0,half,0,6);
    sleeve(nut,nickel,.068,.03,.012,0,0,-.031,half,0,40);
    for(let i=0;i<3;i++)sleeve(clamp,satin,.032,.026,.012,.3,.09,.146+i*.012,half,0,12);
    // Tongue over the far edge with the sensor's stud and nut, then the
    // sensor body lying fore-aft, its connector on top at the rear end.
    B(clamp,clampMetal,.4,.035,.17,-.3,.09,0,.012);
    round(clamp,zincBolt,.028,.14,-.27,.17,0,0,0,0,.028,12);
    hexPart(clamp,zincBolt,.12,.06,-.27,.15,0);
    const currentSensor=pick(group(clamp),'Battery current sensor and connector');
    B(currentSensor,sensorBody,.34,.26,.78,-.62,-.02,-.02,.05);
    B(currentSensor,sensorBody,.36,.03,.8,-.62,.1,-.02,.015);
    B(currentSensor,ppGrey,.2,.13,.2,-.64,.16,-.28,.03);
    B(currentSensor,ppGrey,.13,.03,.1,-.64,.235,-.28,.01);
    round(currentSensor,jacket,.075,.16,-.62,-.04,-.49,half,0,0,.075,20);
    // Flexible cable runs: the clamp end follows the lift, the far end stays.
    const flex=[];
    function flexible(radius,points){
      const n=32,span=wire(car,jacket,radius,points,n);
      moving.add(span);
      const {position,normal}=span.geometry.attributes;
      const xyz=position.array.slice(),normals=normal.array.slice();
      const stride=position.count/(n+1);
      const v=new T.Vector3(),a=new T.Vector3(),d=new T.Vector3(),q=new T.Quaternion();
      const rings=Array.from({length:n+1},(_,i)=>{
        const center=new T.Vector3();
        for(let k=0;k<stride-1;k++)center.add(v.fromArray(xyz,3*(i*stride+k)));
        center.multiplyScalar(1/(stride-1));
        const u=i/n;
        return {center,next:center.clone(),weight:1-soften(u,.08,.95),slack:Math.sin(pi*u)**2};
      });
      span.frustumCulled=false;
      let lastX,lastY,lastZ;
      flex.push((dx,dy,dz)=>{
        if(dx===lastX&&dy===lastY&&dz===lastZ)return;
        lastX=dx;lastY=dy;lastZ=dz;
        for(const r of rings)r.next.set(r.weight*dx,r.weight*dy-.12*Math.abs(dx)*r.slack,r.weight*dz).add(r.center);
        for(let i=0;i<=n;i++){
          const l=rings[Math.max(0,i-1)],rr=rings[Math.min(n,i+1)],r=rings[i];
          a.subVectors(rr.center,l.center).normalize();
          d.subVectors(rr.next,l.next).normalize();
          q.setFromUnitVectors(a,d);
          for(let j=0;j<stride;j++){
            const k=i*stride+j;
            v.fromArray(xyz,3*k).sub(r.center).applyQuaternion(q).add(r.next).toArray(position.array,3*k);
            v.fromArray(normals,3*k).applyQuaternion(q).toArray(normal.array,3*k);
          }
        }
        position.needsUpdate=normal.needsUpdate=true;
        span.geometry.computeBoundingSphere();
      });
    }
    flexible(.055,[[NX-.62,seat-.04,NZ-.57],[3.72,1.45,-3.85],[3.58,.8,-3.9],[3.5,0,-3.75],[3.45,-.9,-3.5]]);
    flexible(.022,[[NX-.64,seat+.24,NZ-.38],[3.75,2.08,-3.6],[3.6,1.9,-3.72],[3.52,1.2,-3.7],[3.48,.4,-3.62]]);
    // Insulating boot and restraint strap, fitted once the clamp is clear.
    const real=id==='off'||id==='reconnect';
    const cover=group(clamp); pick(cover,'Insulating terminal cover');
    // A soft open-bottomed boot: body, rolled lip, neck over the tongue and
    // three grip ribs. The clamp sits inside it.
    B(cover,bootOrange,.72,.33,.58,.08,.115,.02,.13);
    B(cover,bootOrange,.78,.07,.64,.08,-.03,.02,.034);
    B(cover,bootOrange,.25,.27,.31,-.335,.135,0,.06);
    for(let i=-1;i<=1;i++)B(cover,bootOrange,.05,.035,.36,.08+.14*i,.285,.02,.017);
    const restraint=group(real?car:clamp); pick(restraint,'Clamp restraint strap');
    let wrap=null;
    if(real){
      // Hook-and-loop strap. It runs once round the covered clamp and the
      // wiring behind the battery. The draw range winds it on and off.
      const w=.36,top=.335,low=-.29,r=.13,path=[],across=[];
      // Short even pieces, so the bends look smooth and it winds on steadily.
      const lay=(y,z,a)=>{
        const p=path[path.length-1],q=p?Math.max(1,Math.round(Math.hypot(y-p[0],z-p[1])/.02)):1;
        for(let j=1;j<q;j++){path.push([p[0]+(y-p[0])*j/q,p[1]+(z-p[1])*j/q]);across.push(a);}
        path.push([y,z]);across.push(a);
      };
      const corner=(z,y,a0,R=r)=>{for(let k=0;k<=12;k++){const a=a0+k*half/12;lay(y+R*Math.sin(a),z+R*Math.cos(a),a);}};
      corner(.02+w-r,top-r,0);corner(.02-w+r,top-r,half);corner(.02-w+r,low+r,pi);corner(.02+w-r,low+r,3*half);
      // The loose end lies flat over its own start.
      corner(.02+w-r,top-r,0,r+.03);lay(top+.03,.02+w-r-.1,half);
      const P=[],I=[],hw=.075,th=.014;
      path.forEach(([y,z],k)=>{
        const a=across[k],ny=Math.sin(a),nz=Math.cos(a);
        for(const [sx,sn] of [[-1,1],[1,1],[1,-1],[-1,-1]])P.push(.08+sx*hw,y+sn*th*ny,z+sn*th*nz);
        if(k)for(let j=0;j<4;j++){const p0=4*(k-1)+j,p1=4*(k-1)+(j+1)%4,q0=p0+4,q1=p1+4;I.push(p0,q0,p1,p1,q0,q1);}
      });
      const e=4*(path.length-1);I.push(0,1,2,0,2,3,e,e+2,e+1,e,e+3,e+2);
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(P,3));
      g.setAttribute('uv',new T.Float32BufferAttribute(P.flatMap((v,k)=>k%3?[]:[v,P[k+1]]),2));
      g.setIndex(I);
      const flat=g.toNonIndexed();flat.computeVertexNormals();
      const strapMat=strapYellow.clone();strapMat.side=T.DoubleSide;
      const band=mesh(restraint,flat,strapMat);moving.add(band);
      const n=24*(path.length-1);
      wrap=u=>{restraint.visible=u>.01;flat.setDrawRange(0,u<1?24*Math.round(u*n/24):Infinity);};
    }else{
      mesh(restraint,reuse('bay:strap',()=>new T.TorusGeometry(.36,.03,8,36)),strapYellow,.1,.12,0,half,0,0);
    }
    if(real){
      // Engine-room wiring along the back of the battery. Context only.
      const rear=pick(group(car),'Engine-room wiring · illustration');
      ribbed(rear,loom,.082,[[6.9,-1.2,-5.5],[6.72,.1,-5.3],[6.4,.85,-4.95],[5.95,1.2,-4.6],[5.2,1.38,-4.34],[4.5,1.4,-4.26],[4.06,1.18,-4.3],[3.86,.5,-4.38],[3.82,-.7,-4.2]],.05,.11);
      for(const [x,y,z] of [[5.6,1.27,-4.44]])B(rear,pp,.09,.24,.24,x,y,z,.03,0,.25,.2);
    }
    // Spare boot and strap waiting on the fuse box lid.
    const kit=group(car,7.1,1.68,-1.05);
    B(kit,bootOrange,.66,.3,.5,0,.15,0,.12);
    B(kit,bootOrange,.42,.08,.34,0,.31,0,.04);
    mesh(kit,reuse('bay:coil',()=>new T.TorusGeometry(.26,.03,8,32)),strapYellow,0,.04,.62,half,0,0);
    // Guide cues for step 11.
    const traceGlow=glowMat();
    const markRing=mesh(markGroup,reuse('bay:markRing',()=>new T.TorusGeometry(.2,.014,8,48)),traceGlow,0,.04,0,half,0,0);
    markRing.name='Minus mark'; markRing.userData.pickIgnore=true;
    const trace=wire(car,traceGlow,.014,[[5.12,1.92,NZ],[4.98,2.06,NZ],[4.76,2.12,NZ],[4.54,2.07,NZ],[NX,2.0,NZ]],40);
    trace.name='Trace'; trace.userData.pickIgnore=true;
    const postRing=mesh(car,reuse('bay:postRing',()=>new T.TorusGeometry(.15,.014,8,40)),traceGlow,NX,1.99,NZ,half,0,0);
    postRing.name='Negative post'; postRing.userData.pickIgnore=true;
    const fanGlow=glowMat(false);
    const fanCue=mesh(fan,new T.TorusGeometry(1.62,.045,10,96),fanGlow,0,0,0);
    fanCue.name='Fan zone';fanCue.renderOrder=6;fanCue.userData.pickIgnore=true;

    // ---- Hood, hinged at the cowl, and its support rod (manual p.201): the
    // rod lifts from its clamp and goes into the slot on the passenger side.
    const hood=group(car,0,3.95,-6.1); pick(hood,'Hood');
    const hw=7.5,crown=x=>1-(x/hw)**2;
    sheet(hood,paint,24,20,(u,v)=>{
      const x=(u-.5)*2*hw,zf=13.4-.6*(x/hw)**2;
      return [x,.24*crown(x)*(.75+.25*Math.sin(pi*v))-.02*v,.12+v*(zf-.12)];
    },.025);
    const inner=new T.Shape();
    inner.moveTo(-7.25,.3);inner.lineTo(7.25,.3);inner.lineTo(7.25,12.5);
    inner.quadraticCurveTo(7.1,12.95,6.4,13.0);inner.lineTo(-6.4,13.0);
    inner.quadraticCurveTo(-7.1,12.95,-7.25,12.5);inner.closePath();
    for(const [x0,z0,x1,z1] of [[-6.3,1.2,-.7,4.6],[.7,1.2,6.3,4.6],[-6.3,5.6,-.7,9.2],[.7,5.6,6.3,9.2],[-3.9,10.1,3.9,11.8]]){
      const h=new T.Path(),r=.45;
      h.moveTo(x0+r,z0);h.lineTo(x1-r,z0);h.quadraticCurveTo(x1,z0,x1,z0+r);h.lineTo(x1,z1-r);
      h.quadraticCurveTo(x1,z1,x1-r,z1);h.lineTo(x0+r,z1);h.quadraticCurveTo(x0,z1,x0,z1-r);
      h.lineTo(x0,z0+r);h.quadraticCurveTo(x0,z0,x0+r,z0);
      inner.holes.push(h);
    }
    const innerGeo=new T.ExtrudeGeometry(inner,{depth:.05,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:10});
    mesh(hood,innerGeo,shellPaint,0,-.2,0,half,0,0);
    for(const s of [-1,1])B(hood,shellPaint,.06,.26,12.6,7.26*s,-.1,6.6,.02);
    B(hood,shellPaint,14.5,.26,.06,0,-.1,.3,.02);
    B(hood,shellPaint,12.8,.26,.06,0,-.1,13.0,.02);
    mesh(hood,reuse('bay:striker',()=>new T.TorusGeometry(.16,.035,8,20,pi)),zincBolt,0,-.3,12.75,0,0,pi);
    const slot=[-4.6,-.27,11.0];
    mesh(hood,reuse('bay:grommet',()=>new T.TorusGeometry(.11,.035,8,24)),seal,slot[0],slot[1],slot[2],half,0,0);
    for(const s of [-1,1]){
      B(hood,shellPaint,.12,.12,.9,7.0*s,-.12,.45,.03);
      B(car,shellPaint,.14,.5,.3,7.0*s,3.7,-6.15,.03);
    }
    const pivot=new T.Vector3(-4.6,2.3,6.25);
    const OPEN=45*pi/180,CLOSED=-5.9*pi/180,HELD=6.9*pi/180;
    const slotAt=b=>new T.Vector3(slot[0],3.95+slot[1]*Math.cos(b)+slot[2]*Math.sin(b),-6.1-slot[1]*Math.sin(b)+slot[2]*Math.cos(b));
    const rodSpan=slotAt(OPEN).sub(pivot),rodLength=rodSpan.length();
    const up=new T.Vector3(0,1,0);
    const propped=new T.Quaternion().setFromUnitVectors(up,rodSpan.clone().normalize());
    const stowed=new T.Quaternion().setFromUnitVectors(up,new T.Vector3(1,0,0));
    const rod=group(car,pivot.x,pivot.y,pivot.z); pick(rod,'Hood support rod');
    round(rod,rodBlack,.04,rodLength-.1,0,(rodLength-.1)/2,0,0,0,0,.04,12);
    round(rod,seal,.055,.14,0,rodLength-.08,0,0,0,0,.05,16);
    B(car,pp,.3,.22,.3,pivot.x,pivot.y-.06,pivot.z,.05);
    B(car,pp,.22,.18,.22,pivot.x+rodLength-.5,pivot.y-.04,pivot.z,.04);

    // ---- Callouts: legible, secondary, facing the viewer. Once per drawn
    // frame every shown card is sized for the screen (about 42 to 64 CSS
    // pixels tall), kept inside the frame and clear of the other cards, and
    // its leader is redrawn from the part to the card. A callout whose part
    // is outside the frame (a close-up) stays hidden.
    const callouts=[];
    const measure=typeof document!=='undefined'?document.createElement('canvas').getContext('2d'):null;
    const screen=new T.Vector2(),ndc=new T.Vector3(),span3=new T.Vector3(),size3=new T.Vector3(),
          turn3=new T.Quaternion();
    // A tiled render (the 4K picture) draws one part of the full frame at a
    // time: positions are worked out in the full frame.
    function toFull(v,camera){
      const o=camera.view;
      const tile=camera.userData.exportTile;
      if(o?.enabled&&tile){
        const px=tile.x+(v.x+1)/2*o.width,py=tile.y+(1-v.y)/2*o.height;
        v.x=px/o.fullWidth*2-1;v.y=1-py/o.fullHeight*2;
      }
      return v;
    }
    function fromFull(v,camera){
      const o=camera.view;
      const tile=camera.userData.exportTile;
      if(o?.enabled&&tile){
        const px=(v.x+1)/2*o.fullWidth,py=(1-v.y)/2*o.fullHeight;
        v.x=(px-tile.x)/o.width*2-1;v.y=1-(py-tile.y)/o.height*2;
      }
      return v;
    }
    let laid=-1;
    function layout(renderer,camera){
      const frame=renderer.info.render.frame;
      if(frame===laid)return;
      laid=frame;
      const el=renderer.domElement;
      renderer.getSize(screen);
      const ch=el.clientHeight||screen.y,cw=ch*camera.aspect;
      const target=Math.min(64,Math.max(42,.07*Math.min(ch,1.4*cw)));
      const span=Math.tan(camera.fov*pi/360)/camera.zoom,placed=[];
      // Reserve the leader endpoints first so a clamped card cannot cover
      // its own landmark or the end of a neighbouring leader.
      for(const c of callouts){
        c.hide=true;c.inView=false;
        if(!c.on)continue;
        c.dot.getWorldPosition(c.a);
        toFull(ndc.copy(c.a).project(camera),camera);
        if(Math.abs(ndc.x)>.98||Math.abs(ndc.y)>.98||Math.abs(ndc.z)>1)continue;
        c.inView=true;
        placed.push({x:ndc.x,y:ndc.y,hw:18/cw,hh:18/ch});
      }
      for(const c of callouts){
        if(!c.inView)continue;
        c.card.getWorldPosition(c.b);
        // Use optical depth, not radial distance. Keep each billboard and
        // its leader inside the actual panned view, even at high zoom.
        const tall=-2*ndc.copy(c.b).applyMatrix4(camera.matrixWorldInverse).z*span;
        if(tall<=0)continue;
        c.k=Math.min(2.6*(c.size||1),Math.min(target*(c.size||1),.94*cw/c.ratio)*tall/(.31*ch));
        c.shift.set(0,0,0);
        toFull(ndc.copy(c.b).project(camera),camera);
        if(Math.abs(ndc.z)>=1)continue;
        const hw=c.ratio*.155*c.k*2/(tall*camera.aspect),hh=.155*c.k*2/tall;
        const lx=Math.max(0,.96-hw);
        const ly=1-hh-2*Math.max((camera.userData.noteTop||0)+6,Math.min(46,ch*.18))/ch;
        const low=-1+hh+2*Math.max((camera.userData.noteBottom||0)+6,Math.min(66,ch*.24))/ch;
        if(low>ly)continue;
        const aim=Math.max(-lx,Math.min(lx,ndc.x)),want=Math.max(low,Math.min(ly,ndc.y));
        // Test every available row against *all* the earlier cards. Shifting
        // one pair at a time can push a third card back under the first.
        let x,y,nearest=Infinity;
        const consider=(col,row)=>{
          if(col < -lx||col>lx||row<low||row>ly)return;
          const distance=(cw*(col-aim))**2+(ch*(row-want))**2;
          if(distance>=nearest)return;
          for(const p of placed)if(Math.abs(col-p.x)<hw+p.hw+.01&&Math.abs(row-p.y)<hh+p.hh+.01)return;
          nearest=distance;x=col;y=row;
        };
        consider(aim,want);
        if(y===undefined){
          const cols=[aim],rows=[want];
          for(const p of placed){
            cols.push(p.x+p.hw+hw+.012,p.x-p.hw-hw-.012);
            rows.push(p.y+p.hh+hh+.012,p.y-p.hh-hh-.012);
          }
          for(const col of cols)for(const row of rows)consider(col,row);
        }
        if(y===undefined)continue;
        c.hide=false;
        placed.push({x,y,hw,hh});
        if(x!==ndc.x||y!==ndc.y){
          ndc.x=x;ndc.y=y;
          c.shift.copy(fromFull(ndc,camera).unproject(camera)).sub(c.b);
        }
      }
    }
    function callout(title,note,parent,anchor,at,views,key=''){
      const f1='bold 46px Arial, sans-serif',f2='bold 34px Arial, sans-serif';
      let W=360;
      if(measure){measure.font=f1;W=Math.max(W,measure.measureText(title).width+48);
        if(note){measure.font=f2;W=Math.max(W,measure.measureText(note).width+48);}}
      const card=group(parent,...at);
      const tag=decal(card,W/128,1,(ctx,w,h)=>{
        ctx.fillStyle='rgba(15,17,20,.9)';rounded(ctx,2,2,w-4,h-4,18);ctx.fill();
        ctx.strokeStyle='rgba(255,255,255,.28)';ctx.lineWidth=2;ctx.stroke();
        ctx.textAlign='left';ctx.textBaseline='middle';
        ctx.fillStyle='#f4f6f7';ctx.font=f1;ctx.fillText(title,22,note?42:66,w-40);
        if(note){ctx.fillStyle='#ffd27a';ctx.font=f2;ctx.fillText(note,22,94,w-40);}
      },0,0,0,0,0,0,null,384);
      const line=new T.MeshBasicMaterial({color:0xe9eef0,transparent:true,opacity:0,depthTest:false,depthWrite:false,toneMapped:false});
      const a=new T.Vector3(...anchor),b=new T.Vector3(...at),mid=a.clone().add(b).multiplyScalar(.5);
      const lead=group(parent,mid.x,mid.y,mid.z);
      lead.quaternion.setFromUnitVectors(up,b.clone().sub(a).normalize());
      const stem=mesh(lead,reuse('bay:stem',()=>new T.CylinderGeometry(1,1,1,8)),line);
      stem.scale.y=a.distanceTo(b);
      const dot=mesh(parent,reuse('bay:dot',()=>new T.SphereGeometry(1,16,12)),line,...anchor);
      stem.renderOrder=dot.renderOrder=8;stem.name=dot.name='Leader';
      stem.frustumCulled=dot.frustumCulled=false;
      const c={card,tag,stem,dot,line,views,key,ratio:W/128,k:1,on:false,hide:true,
        shift:new T.Vector3(),a:new T.Vector3(),b:new T.Vector3()};
      stem.onBeforeRender=(r,s,camera)=>{
        layout(r,camera);
        span3.copy(c.b).add(c.shift).sub(c.a);
        const len=Math.max(1e-6,span3.length());
        turn3.setFromUnitVectors(up,span3.multiplyScalar(1/len));
        const t=c.hide?0:.0085*c.k;
        span3.copy(c.b).add(c.shift).add(c.a).multiplyScalar(.5);
        stem.matrixWorld.compose(span3,turn3,size3.set(t,c.hide?0:len,t));
      };
      dot.onBeforeRender=(r,s,camera)=>{
        layout(r,camera);
        dot.matrixWorld.compose(c.a,turn3.identity(),size3.setScalar(c.hide?0:.022*c.k));
      };
      if(tag){
        tag.material.depthTest=false;tag.renderOrder=9;tag.name=title;tag.frustumCulled=false;
        tag.onBeforeRender=(r,s,camera)=>{
          layout(r,camera);
          tag.matrixWorld.compose(span3.copy(c.b).add(c.shift),camera.quaternion,
            size3.setScalar(c.hide?0:.31*c.k));
        };
      }
      callouts.push(c);
    }
    const rodMid=pivot.clone().addScaledVector(rodSpan,.55);
    callout('12 V battery','Driver side, behind the air cleaner',car,[BX,1.95,BZ],[BX+.6,6.2,BZ-.6],['wide']);
    callout('Air cleaner','',car,[5.6,1.7,2.86],[3.6,5.0,4.2],['wide']);
    callout('Hood support rod','Slot on the passenger side (manual p. 201)',car,rodMid.toArray(),[rodMid.x+1.4,rodMid.y+1.6,rodMid.z+.6],['wide'],'rod');
    callout('Cooling fan, behind the radiator','Can start even with the ignition OFF',car,[.9,.55,4.9],[-.6,4.2,4.6],['fan']);
    if(id==='minus'){
      callout('Current sensor','Shape varies',clamp,[-.62,.12,-.02],[-.85,.4,-.95],['battery','clamp'],'sensor');
      callout('Clamp nut','10 mm socket',nut,[0,0,.033],[.57,-.19,.15],['clamp'],'clampNut');
      callout('Battery hold-down','Leave in place',car,[6.06,.42,BZ],[6.4,.31,-3.75],['battery'],'tray');
      callout('Shield flap','If fitted',car,[5.5,2.87,.58],[5.9,2.67,1.3],['battery'],'flap');
    }
    // Timer for either wait, a guide element at a fixed place on screen,
    // drawn over the scene (layer by layer) so no part can hide it.
    const clock=group(stage,park?-2.1:-2.6,1.5,.6); clock.userData.pickIgnore=true;
    const overlay=m=>{const c=m.clone();c.depthTest=false;return c;};
    const [cInk,cWhite,cDark,cOrange]=[ink,white,dark,orange].map(overlay);
    const layer=(o,n)=>{o.renderOrder=n;o.name='Timer';return o;};
    const dial=group(clock);
    layer(cyl(dial,cInk,.443,.086,0,0,0,44,half),10);
    layer(cyl(dial,cWhite,.373,.032,0,0,.049,44,half),11);
    for(let i=0;i<12;i++){
      const angle=i*pi/6;
      layer(box(dial,cDark,.021,.058,.015,.318*Math.sin(angle),.318*Math.cos(angle),.076,.006,0,0,-angle),12);
    }
    const hand=group(dial);
    layer(box(hand,cInk,.042,.294,.027,0,.116,.102,.013),13);
    layer(cyl(dial,cOrange,.048,.043,0,0,.124,24,half),14);
    let clockParts=null;

    // ---- A 10 mm socket on a 1/4-in ratchet (the torque wrench when
    // reconnecting) along the pinch-bolt axis, from the front of the car.
    const holder=group(clamp,.3,.09,.41),drive=group(holder),arm=group(holder);
    pick(drive,'10 mm socket');
    const socket=driveSocket(drive);
    socket.rotation.x=-half;
    socket.scale.set(.2026,.276,.2026);
    socket.position.z=-.066;
    box(drive,satin,.064,.064,.07,0,0,-.03,.006);
    const body=id==='reconnect'?torqueWrench(arm,3.4,-half):ratchet(arm,2.2);
    body.scale.setScalar(id==='reconnect'?.74:.585);
    const lean=-.35;

    // ---- Focus targets (studio terminal cues and lesson beats).
    if(park)target(3,clock,'Shutdown wait',0,0,.139);
    if(id==='minus'){
      target(2,markGroup,'Molded minus sign',0,.03,0);
      target(6,clamp,'Current sensor',-.62,.15,-.02);
      target(7,car,'Negative post',NX,1.96,NZ);
      target(8,plus,'Keep covered',0,2.16,0);
      target(3,nut,'Clamp nut',0,0,.03);
    }
    // Off and reconnect: the steps on Nissan's own install sheets (1WX32 pages
    // 6 and 20). Everything below runs on beats, five equal parts, so a new
    // recording of the voice never moves the action away from its line.
    let timer=null,turnCue=null,moveCue=null,gapCue=null,nutRing=null,loose=null;
    const tags={};
    if(real){
      kit.visible=false;
      const cueInk=glowMat(false);
      const flat=(p,outline,holes=[])=>{
        const s=new T.Shape(outline.map(v=>new T.Vector2(...v)));
        const o=mesh(p,new T.ShapeGeometry(s),cueInk);o.renderOrder=7;o.name='Direction';o.material.side=T.DoubleSide;return o;
      };
      // A curved arrow beside the tool head, on the side the handle never uses.
      turnCue=group(clamp,.3,.09,.5);turnCue.userData.pickIgnore=true;
      {
        const a0=1.62,a1=3.95,r0=.31,r1=.375,head=.32,pts=[];
        const right=id==='reconnect',from=right?a1:a0,to=right?a0:a1,dir=right?-1:1;
        const neck=to-dir*head;
        for(let k=0;k<=20;k++){const a=from+(neck-from)*k/20;pts.push([r1*Math.cos(a),r1*Math.sin(a)]);}
        const m=(r0+r1)/2,w=.1;
        pts.push([(m+w)*Math.cos(neck),(m+w)*Math.sin(neck)],[m*Math.cos(to),m*Math.sin(to)],[(m-w)*Math.cos(neck),(m-w)*Math.sin(neck)]);
        for(let k=20;k>=0;k--){const a=from+(neck-from)*k/20;pts.push([r0*Math.cos(a),r0*Math.sin(a)]);}
        flat(turnCue,pts);
      }
      const nutRingAt=group(clamp,.3,.09,.14);nutRingAt.userData.pickIgnore=true;
      nutRing=mesh(nutRingAt,new T.TorusGeometry(.125,.011,8,44),glowMat(false));nutRing.name='Clamp nut ring';nutRing.renderOrder=7;
      const straight=[[-.03,-.2],[.03,-.2],[.03,.04],[.1,.04],[0,.2],[-.1,.04],[-.03,.04]];
      moveCue=group(car);moveCue.userData.pickIgnore=true;flat(moveCue,straight);
      gapCue=group(car);gapCue.userData.pickIgnore=true;
      flat(gapCue,[[-.42,0],[-.3,.075],[-.3,.022],[.3,.022],[.3,.075],[.42,0],[.3,-.075],[.3,-.022],[-.3,-.022],[-.3,-.075]]);
      // Loose tools left on the bay, taken away before the clamp goes back on.
      if(id==='reconnect'){
        loose=[];
        const add=(label,at,build)=>{const g=group(car,...at);pick(g,label);build(g);loose.push({g,at});return g;};
        add('Ratchet',[7.12,1.705,-.42],g=>{
          const r=group(g,0,.33,0,-half+.13,.16,-.1);ratchet(r,2.2).scale.setScalar(.585);
          const s=group(r,0,0,-.066);const so=driveSocket(s);so.rotation.x=-half;so.scale.set(.2026,.276,.2026);
        });
        add('Forgotten screwdriver',[6.66,1.66,-1.25],g=>{
          const d=group(g,0,.12,0,half,0,.02);
          round(d,capRed,.12,.95,0,.42,0,0,0,0,.1,24);
          for(let k=0;k<6;k++)B(d,ridgeRed,.03,.7,.03,.112*Math.cos(k*pi/3),.42,.112*Math.sin(k*pi/3),.012,0,-k*pi/3,0);
          round(d,terminal,.035,1.0,0,-.5,0,0,0,0,.035,16);
        });
      }
      // Work light: a soft second lamp from the raised hood. No shadow of its own.
      const lamp=new T.DirectionalLight(0xfff3e4,.95);lamp.position.set(3.2,6.2,4.8);stage.add(lamp);
      // The three-minute timer: a guide element at a fixed place on screen.
      if(id==='off'&&typeof document!=='undefined'){
        timer=group(stage,-2.16,.2,.7);timer.userData.pickIgnore=true;
        const plate=document.createElement('canvas');plate.width=plate.height=512;
        const ctx=plate.getContext('2d'),map=new T.CanvasTexture(plate);
        map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
        const skin=m=>{const c=m.clone();c.depthTest=false;return c;};
        const put=(o,n)=>{o.renderOrder=n;o.name='Timer';o.castShadow=false;return o;};
        put(cyl(timer,skin(gun),1.07,.12,0,0,0,72,half),20);
        put(cyl(timer,skin(ink),1.0,.03,0,0,.06,72,half),21);
        put(mesh(timer,new T.CircleGeometry(.985,72),new T.MeshBasicMaterial({map,transparent:true,depthTest:false,depthWrite:false,toneMapped:false}),0,0,.085),22);
        const notes=['Car off, doors closed','Before you unplug a wire'].map(str=>{
          const tag=decal(timer,2.62,.4,(c,W,H)=>{
            c.fillStyle='rgba(12,16,20,.94)';rounded(c,2,2,W-4,H-4,60);c.fill();
            c.strokeStyle='rgba(111,232,203,.75)';c.lineWidth=4;c.stroke();
            c.fillStyle='#f3f7f7';c.font='600 60px "DM Sans Var","DM Sans",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';
            c.fillText(str,W/2,H/2+3,W-60);
          },0,-1.3,.09,0,0,0,null,256);
          if(tag){tag.material.depthTest=false;put(tag,23);}
          return tag;
        });
        // Same corner of the picture, facing the viewer, however the view is
        // turned or zoomed. Units are the lesson's opening frame, 4.85 high
        // and at least 7.35 wide.
        const hud=new T.Matrix4(),place=new T.Matrix4();
        for(const o of timer.children){
          o.frustumCulled=false;
          o.onBeforeRender=(r,s,camera)=>{
            const d = 6;
            const halfHeight = d * Math.tan(camera.fov * pi / 360) / camera.zoom;
            const halfWidth = halfHeight * camera.aspect;
            const unit = 2 * halfHeight / Math.max(4.85, 7.35 / camera.aspect);
            const k = 1.045 * unit * timer.scale.x;
            // The 2.62-unit caption is wider than the dial. Allow for its
            // near-facing projection plus a margin within the full frame.
            const labelHalfWidth = 1.34 * k;
            let x = Math.max(-2.32 * unit, -.93 * halfWidth + labelHalfWidth);
            let y = .17 * unit;
            const view = camera.view;
            if (view?.enabled) {
              // Cancel scene panning. Keep the tile crop during 4K export
              // so the overlay remains a single dial across tile edges.
              const tile = camera.userData.exportTile;
              x += 2 * halfWidth * (view.offsetX - (tile?.x ?? 0)) / view.fullWidth;
              y -= 2 * halfHeight * (view.offsetY - (tile?.y ?? 0)) / view.fullHeight;
            }
            hud.makeScale(k, k, k).setPosition(x, y, -d);
            o.matrixWorld.copy(camera.matrixWorld).multiply(hud).multiply(place.compose(o.position,o.quaternion,o.scale));
          };
        }
        let shown='';
        timer.set=(size,left,turn)=>{
          timer.visible=size>.35;timer.scale.setScalar(Math.max(.001,.94*(.6+.4*size)));
          if(!timer.visible)return;
          const key='wait'+turn;
          notes.forEach((n,i)=>{if(n)n.visible=i===turn-1;});
          if(key===shown)return;shown=key;
          const C=256;
          ctx.clearRect(0,0,512,512);
          const bg=ctx.createRadialGradient(C,190,30,C,C,256);bg.addColorStop(0,'#1d252b');bg.addColorStop(1,'#0b0f13');
          ctx.fillStyle=bg;ctx.beginPath();ctx.arc(C,C,254,0,2*pi);ctx.fill();
          ctx.lineWidth=10;ctx.strokeStyle='#ffcb72';ctx.beginPath();ctx.arc(C,C,235,0,2*pi);ctx.stroke();
          ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#ffcb72';
          ctx.font='700 52px "DM Sans Var",Arial,sans-serif';ctx.fillText('FULL WAIT',C,142);
          ctx.font='800 112px "DM Sans Var",Arial,sans-serif';ctx.fillStyle='#fff';ctx.fillText('3 MIN',C,256);
          ctx.font='600 58px "DM Sans Var",Arial,sans-serif';ctx.fillStyle='#dce3e8';ctx.fillText(turn+' of 2',C,365);
          map.needsUpdate=true;
        };
      }
      const tag=(name,show,size,...args)=>{callout(...args,['steps']);const c=callouts.at(-1);c.show=show;c.size=size;return c;};
      const between=(a,b,c,d)=>B0=>soften(B0,a,b)*(1-soften(B0,c,d));
      const spot=[BX,1.95,BZ];
      for(const c of callouts)c.show=()=>0;
      if(id==='off'){
        tag('battery',between(1.46,1.51,1.66,1.71),1,'12 V battery','Driver’s side, behind the air cleaner',car,spot,[BX+.6,6.4,BZ-.6]);
        tag('cleaner',between(1.46,1.51,1.66,1.71),1,'Air cleaner','',car,[5.6,1.7,2.86],[2.2,3.4,4.6]);
        tag('flap',between(1.74,1.78,1.86,1.9),.92,'Shield flap, if fitted','Confirm on your car',car,[5.0,2.87,.42],[4.4,2.3,2.2]);
        tag('tray',between(1.74,1.78,1.86,1.9),.92,'Hold-down: leave alone','Confirm on your car',car,[6.06,.42,BZ],[7.3,.3,-2.3]);
        tag('sensor',between(1.88,1.92,2.3,2.36),.92,'Sensor: leave alone','Shape: confirm on your car',clamp,[-.62,.12,.25],[-.95,-.2,1.5]);
        tag('nut',between(2.03,2.07,2.3,2.36),1.15,'10 mm nut','Minus clamp only',clamp,[.3,.09,.13],[-.05,-.15,.75]);
        tag('plus',between(2.46,2.52,2.96,3.0),.92,'Plus side','Keep tools away',car,[NX+.1,2.16,PZ-.22],[NX+1.2,2.0,PZ+.05]);
      }else{
        tag('torque',between(2.37,2.43,2.88,2.94),1.35,'5 N·m','Only a light pull',clamp,[.36,-.04,.45],[1.05,-.15,1.45]);
      }
    }

    // ---- Staged views: open hood, battery, clamp (decimetre focus point,
    // scale in world units per decimetre, turn and tilt in radians).
    const views={
      wide:{f:[.6,3.9,-.4],s:.335,yaw:-.4,pitch:.34,g:'wide'},
      fan:{f:[2.4,1.3,1.6],s:.52,yaw:-.66,pitch:.8,g:'fan'},
      battery:{f:[4.95,1.62,-2.15],s:id==='minus'?1.0:1.12,yaw:-1.02,pitch:.8,g:'battery'},
      aside:{f:[4.05,1.72,-2.9],s:1.95,yaw:-.52,pitch:.86,g:'clamp'},
      clamp:{f:[4.2,1.86,-2.95],s:2.55,yaw:-.42,pitch:.86,g:'clamp'}
    };
    const knots={
      park:[[0,'wide'],[22.65,'wide'],[26.5,'battery']],
      minus:[[0,'wide'],[1.3,'wide'],[3.1,'battery'],[11.9,'battery'],[13.2,'fan'],[14.4,'fan'],[15.9,'battery']],
      // Beats, not seconds: 0 to 5.
      off:[[0,'wait'],[1.18,'wait'],[1.39,'wide'],[1.67,'wide'],[1.78,'battery'],[1.84,'battery'],[1.93,'mark'],[2.02,'mark'],[2.12,'nut'],[2.36,'nut'],[2.48,'swing'],[3.0,'swing'],[3.1,'lift'],[3.3,'lift'],[3.46,'aside'],[4.0,'aside'],[4.14,'gap']],
      reconnect:[[0,'wide'],[.08,'wide'],[.3,'check'],[1.0,'check'],[1.12,'aside'],[1.42,'aside'],[1.6,'lift'],[2.0,'lift'],[2.12,'nut'],[2.27,'nut'],[2.4,'swing'],[3.0,'swing'],[3.09,'hood'],[3.2,'hood'],[3.43,'shut']]
    }[id];
    if(real)Object.assign(views,{
      wait:{f:[-1.8,3.7,1.4],s:.33,yaw:-.44,pitch:.08,g:'wide'},
      wide:{f:[.6,3.9,-.4],s:.35,yaw:-.4,pitch:.36,g:'wide'},
      hood:{f:[.2,4.1,2.4],s:.37,yaw:-.44,pitch:.27,g:'wide'},
      shut:{f:[.3,3.5,1.6],s:.385,yaw:-.44,pitch:.07,g:'wide'},
      check:{f:[5.55,1.75,-2.25],s:1.0,yaw:-.5,pitch:.86,g:'battery'},
      battery:{f:[5.0,1.7,-1.9],s:1.2,yaw:-.86,pitch:.82,g:'battery'},
      mark:{f:[4.62,1.85,-2.95],s:3.1,yaw:-.5,pitch:.86,g:'clamp'},
      nut:{f:[4.72,1.87,-2.85],s:4.5,yaw:-.34,pitch:.8,g:'clamp'},
      swing:{f:[4.7,1.95,-2.42],s:2.75,yaw:-.3,pitch:.78,g:'clamp'},
      lift:{f:[4.4,2.05,-3.1],s:2.9,yaw:-.5,pitch:.72,g:'clamp'},
      aside:{f:[4.5,1.85,-3.6],s:2.7,yaw:-.62,pitch:.82,g:'clamp'},
      gap:{f:[4.02,1.85,-3.55],s:2.35,yaw:-.45,pitch:.84,g:'clamp'}
    });
    function mixView(a,b,u){
      const s=a.s*Math.pow(b.s/a.s,u);
      const w=Math.abs(b.s-a.s)<1e-6?u:(1-a.s/s)/(1-a.s/b.s);
      const g={};
      for(const k of ['wide','fan','battery','clamp'])g[k]=(a.g===k?1-u:0)+(b.g===k?u:0);
      return {f:a.f.map((n,i)=>n+(b.f[i]-n)*w),s,yaw:a.yaw+(b.yaw-a.yaw)*u,pitch:a.pitch+(b.pitch-a.pitch)*u,g};
    }
    function viewAt(sec){
      let i=0;
      while(i<knots.length-1&&knots[i+1][0]<=sec)i++;
      const [t0,k0]=knots[i],[t1,k1]=knots[Math.min(i+1,knots.length-1)];
      return mixView(views[k0],views[k1],t1>t0?soften(sec,t0,t1):0);
    }
    const qTurn=new T.Quaternion(),eFace=new T.Euler(0,0,0,'YXZ');
    let hoodParts=null;
    // Off and reconnect. t runs 0 to 1 over five equal beats.
    const PARK=[.05,-.19,-1.18],LIFT=.52;
    const face3=new T.Euler(-9*pi/180,6*pi/180,0,'YXZ');
    function setHood(alpha){
      if(!hoodParts){
        hoodParts=[];
        hood.traverse(o=>{if(!o.isMesh)return;o.material=o.material.clone();if(o.material.clearcoat>.9)o.material.envMapIntensity=.5;hoodParts.push(o);});
      }
      hood.visible=rod.visible=alpha>0;
      for(const o of hoodParts){
        // The raised hood would shade the whole battery corner.
        o.castShadow=false;
        const m=o.material,fading=alpha>0&&alpha<1;
        m.opacity=alpha;
        if(m.transparent!==fading){m.transparent=fading;m.depthWrite=!fading;m.needsUpdate=true;}
      }
    }
    function poseSteps(t,inspect){
      const back=id==='reconnect',b=inspect?NaN:t*5;
      const go=(a,c)=>inspect?0:soften(b,a,c),during=(a,c,d,e)=>go(a,c)*(1-go(d,e));
      const v=inspect?mixView(views.lift,views.aside,soften(t,.2,.7)):viewAt(b);
      if(inspect)v.s=2.1;
      bay.rotation.set(v.pitch,0,0,'YXZ');
      turn.rotation.set(0,v.yaw,0);
      car.scale.setScalar(v.s);
      car.position.set(-v.f[0]*v.s,-v.f[1]*v.s,-v.f[2]*v.s);
      // Clamp: straight up off the post, back towards the windshield, down.
      let up,away,cap,tie,loosen=1;
      if(inspect){up=soften(t,.08,.3);away=soften(t,.3,.6);cap=soften(t,.6,.8);tie=soften(t,.8,.98);}
      else if(back){tie=1-go(1.1,1.26);cap=1-go(1.24,1.44);away=1-go(1.44,1.68);up=1-go(1.68,1.9);}
      else{up=go(3.08,3.27);away=go(3.27,3.5);cap=go(3.5,3.72);tie=go(3.72,3.93);loosen=0;}
      // Tool: down in front of the nut, then straight onto it.
      const ready=back?during(2.1,2.27,2.86,2.98):during(2.24,2.44,2.9,2.99);
      const fly=soften(ready,0,.72),seated=soften(ready,.72,1),far=1-fly;
      holder.visible=!inspect&&ready>.002;
      holder.scale.setScalar(1);
      const L0=back?-1.0:-1.01,L1=back?-.5:-.3,strokes=back?3:4;
      let lean3=back?L1:L0;
      if(!inspect){
        const run=Math.max(0,Math.min(strokes,back?(b-2.33)*strokes/.47:(b-2.5)*strokes/.38)),n=Math.min(strokes-1,Math.floor(run)),w=run-n;
        const pull=soften(w,.04,.58),ret=n<strokes-1?soften(w,.64,.98):0;
        const k=pull-ret;
        lean3=back?L1+(L0-L1)*k:L0+(L1-L0)*k;
        loosen=back?(b>=3?0:1-(n+pull)/strokes):(n+pull)/strokes;
        turnCue.visible=run>.02&&run<strokes;
        const cue=turnCue.visible?.55+.45*(pull-soften(w,.6,.8)):0;
        turnCue.children[0].material.opacity=Math.max(cue,.95*Math.max(during(3.1,3.14,3.24,3.28)*(back?0:1),during(1.7,1.74,1.86,1.9)*(back?1:0),during(4.1,4.2,4.98,5)*(back?0:1)));
      }else turnCue.visible=false;
      const turned=(L1-L0)*strokes*loosen;
      arm.rotation.z=lean3;
      drive.rotation.z=turned;
      nut.rotation.z=pi/6+turned;
      nut.position.z=.109+.026*loosen;
      holder.position.set(.3+(back?.2:2.1)*far*far,.09+1.25*far,.41+.026*loosen+.16*(1-seated));
      const dx=PARK[0]*away,dy=LIFT*up*(1-soften(away,.55,1))+PARK[1]*soften(away,.55,1),dz=PARK[2]*away;
      clamp.position.set(NX+dx,seat+dy,NZ+dz);
      for(const bend of flex)bend(dx,dy,dz);
      cover.visible=cap>.002;
      const off3=1-cap;
      cover.position.set(1.5*off3*off3,1.6*off3,.35*off3*off3);
      restraint.position.set(NX+PARK[0],seat+PARK[1],NZ+PARK[2]);
      wrap(tie);
      // Named parts light up as the voice reaches them.
      const lit=back?0:during(1.8,1.87,1.985,2.0);
      minusInk.emissiveIntensity=.95*lit;
      clampMetal.emissiveIntensity=.42*Math.max(lit,back?during(1.86,1.92,1.97,2.0):0);
      traceGlow.opacity=.95*lit;
      markRing.visible=lit>.01;
      trace.visible=lit>.01&&go(1.86,1.94)>0;
      trace.geometry.setDrawRange(0,72*Math.ceil(40*go(1.86,1.95)));
      postRing.visible=false;
      labelGlow.opacity=0;labelCue.visible=false;fanGlow.opacity=0;fanCue.visible=false;
      // Direction arrows face the viewer.
      eFace.copy(face3);clock.quaternion.setFromEuler(eFace);clock.visible=false;
      qTurn.copy(bay.quaternion).multiply(turn.quaternion).invert().multiply(clock.quaternion);
      const lifting=back?0:during(3.1,3.14,3.24,3.28),lowering=back?during(1.7,1.74,1.86,1.9):0;
      moveCue.visible=lifting+lowering>.01;
      moveCue.position.set(NX+.6,seat+dy+.3,NZ+dz-.05);
      moveCue.quaternion.copy(qTurn);
      if(lowering>0)moveCue.rotateZ(pi);
      gapCue.visible=!back&&during(4.1,4.2,4.98,5)>.01;
      gapCue.position.set(NX+.02,1.98,NZ-.42);
      gapCue.rotation.set(-half,0,half);
      if(timer){
        const first=1-go(1.0,1.05),second=go(4.0,4.05);
        timer.quaternion.setFromEuler(face3);
        if(inspect)timer.set(0,1,1);
        else if(b<2)timer.set(first,1-Math.max(0,Math.min(1,(b-.16)/.7)),1);
        else timer.set(second,1-Math.max(0,Math.min(1,(b-4.24)/.62)),2);
      }
      if(loose)loose.forEach(({g,at:[x,y,z]},i)=>{
        const o=go(.52+.16*i,.74+.16*i);
        g.visible=!inspect&&b<.99&&o<.999;
        g.position.set(x+3.4*o*o*o,y+4.2*o,z+1.2*o);
      });
      nutRing.visible=!back&&during(2.02,2.06,2.28,2.34)>.01;
      nutRing.material.opacity=back?0:.95*during(2.02,2.06,2.28,2.34);
      flap.rotation.x=2.72*(back?1-go(3.05,3.17):inspect?1:go(1.41,1.5));
      // Disconnect: the release pops the hood, it stays down for the first wait,
      // then it opens and the rod holds it. Reconnect: the same, backwards.
      const POP=1.7*pi/180;
      const stow=back?go(3.11,3.19):1-go(1.38,1.45),lower=go(3.18,3.37),drop=go(3.39,3.42);
      hood.rotation.set(-(back?OPEN+(HELD-OPEN)*lower+(CLOSED-HELD)*drop:CLOSED+POP*go(.08,.1)+(OPEN-CLOSED-POP)*go(1.24,1.4)),0,0);
      rod.quaternion.slerpQuaternions(propped,stowed,stow);
      setHood(inspect?0:soften(v.g.wide||0,.06,.84));
      for(const c of callouts){
        const w=inspect?0:c.show(b),on=w>.02;
        c.on=on;
        c.card.visible=c.stem.visible=c.dot.visible=on;
        c.card.quaternion.copy(qTurn);
        c.card.scale.setScalar(.31/v.s);
        c.stem.scale.x=c.stem.scale.z=.0085/v.s;
        c.dot.scale.setScalar(.022/v.s);
        c.line.opacity=.85*w;
        if(c.tag)c.tag.material.opacity=w;
      }
    }
    pose=(t,inspect)=>{
      if(real)return poseSteps(t,inspect);
      const back=id==='reconnect',minus=id==='minus';
      const sec=inspect?NaN:talking()?seconds:t*END;
      const timed=Number.isFinite(sec);
      const tt=(a,b)=>timed?soften(sec,a,b):0;
      const v=inspect?mixView(views.battery,views.clamp,park?0:.5):viewAt(sec);
      if(inspect){v.yaw=-1.05+.6*soften(t,0,1);v.pitch=.84;}
      // The studio camera swings about 32 degrees round the car during a
      // lesson. In the battery view the bay follows most of that swing, or
      // the fender would hide the hold-down late in a step. (Not while the
      // studio holds its own close-ups of the post in step 11, and not in the
      // close clamp views, where the raised hood would then block a phone's
      // taller frame.)
      const camT=inspect?.45:t,ease=soften(camT,0,1);
      const closeUp=minus?Math.max(tt(2.75,4.57)*(1-tt(6.84,8.2)),tt(14.76,16.96)*(1-tt(26.55,28.69))):0;
      const follow=inspect?0:.8*32*ease*(v.g.battery||0)*(1-closeUp);
      bay.rotation.set(v.pitch,follow*pi/180,0,'YXZ');
      turn.rotation.set(0,v.yaw,0);
      car.scale.setScalar(v.s);
      car.position.set(-v.f[0]*v.s,-v.f[1]*v.s,-v.f[2]*v.s);
      // Clamp mechanics.
      let loosen=0,lift=0,slide=0,cap=0;
      if(!minus&&!park){
        if(inspect){
          loosen=soften(t,.045,.226);lift=soften(t,.227,.474);slide=soften(t,.479,.789);cap=soften(t,.786,.98);
        }else if(back){
          cap=1-tt(20.35,21.66);slide=1-tt(21.72,23.36);lift=1-tt(23.4,25.48);loosen=1;
        }else{
          lift=tt(19.59,21.39);slide=tt(21.42,24.87);cap=tt(25.109,27.89);
        }
      }
      // Tool: test fit in step 11, three swings to loosen or tighten.
      arm.rotation.z=lean;
      if(park){
        holder.visible=false;
      }else if(minus){
        const e=timed?sec-24.2:-1;
        const ready=soften(e,0,.78)-soften(e,2.4,3.2);
        holder.visible=ready>0;
        holder.scale.setScalar(.001+.999*soften(ready,0,.28));
        holder.position.z=.41+2.0*(1-ready);
        drive.rotation.z=0;
      }else{
        const elapsed=timed?sec-(back?25.62:12.94):-1;
        const ready=soften(elapsed,0,.78)-soften(elapsed,3.23,4.12);
        holder.visible=ready>0;
        holder.scale.setScalar(.001+.999*soften(ready,0,.28));
        if(timed){
          const progress=Math.max(0,Math.min(3,(elapsed-.78)*3/2.45));
          const complete=Math.floor(progress),within=progress-complete,turnNow=soften(within,0,.61);
          const advance=(complete+turnNow)/3;
          loosen=back?1-advance:advance;
          arm.rotation.z=lean+(back?-1:1)*(.948*(turnNow-soften(within,.61,1))-.474);
        }
        holder.position.z=.41+.02*loosen+2.0*(1-ready);
        drive.rotation.z=2.844*loosen;
      }
      nut.rotation.z=pi/6+2.844*loosen;
      nut.position.z=.109+.02*loosen;
      const dx=-.75*slide,dy=.4*lift-.4*soften(slide,.78,1),dz=.25*slide;
      clamp.position.set(NX+dx,seat+dy,NZ+dz);
      for(const bend of flex)bend(dx,dy,dz);
      for(const part of [cover,restraint]){
        part.visible=cap>0;
        part.scale.setScalar(Math.max(.001,.55+.45*soften(cap,0,.42)));
      }
      cover.position.y=.5*(1-cap);
      const spare=park?0:minus?(timed?tt(27,28.4):1):(1-soften(cap,0,.2))*(back?1-tt(30.5,31.45):1);
      kit.visible=spare>0;
      kit.scale.setScalar(Math.max(.001,spare));
      // Step 11 cues in spoken order.
      const mk=minus&&timed;
      const markOn=mk?Math.max(tt(3.9,4.5)*(1-tt(7.2,7.7)),tt(16.6,17.1)*(1-tt(20.4,21))):0;
      const drawn=mk?tt(17.5,18.8)*(1-tt(20.4,21)):0;
      traceGlow.opacity=.95*markOn;
      markRing.visible=markOn>.01;
      trace.visible=drawn>.001;
      trace.geometry.setDrawRange(0,72*Math.ceil(40*(mk?tt(17.5,18.8):0)));
      postRing.visible=mk&&markOn>.01&&tt(18.6,18.8)>0;
      const warn=mk?tt(8,8.6)*(1-tt(11.8,12.3)):0;
      const zone=mk?tt(12.4,13.0)*(1-tt(15.4,16.0)):0;
      labelGlow.opacity=.92*warn;labelCue.visible=warn>0;
      fanGlow.opacity=.92*zone;fanCue.visible=zone>0;
      const run=mk?Math.max(0,Math.min(4.2,sec-12.4)):0;
      blades.rotation.z=-1.6*run*run;
      // The optional flap clears the posts before identification and returns
      // after the wrench and loose equipment are out of the engine bay.
      const unfolded=park?0:minus&&timed?tt(1.35,3.05):back&&timed?1-tt(31.5,33.25):1;
      flap.rotation.x=2.72*unfolded;
      // Hood: closed in the reconnect step once the tools are clear: the rod
      // back in its clamp, lowered to about 30 cm, then released to latch.
      const stow=back&&timed?tt(33.4,34.4):0,lower=back&&timed?tt(34.5,35.9):0,drop=back&&timed?tt(36.0,36.3):0;
      hood.rotation.set(-(OPEN+(HELD-OPEN)*lower+(CLOSED-HELD)*drop),0,0);
      rod.quaternion.slerpQuaternions(propped,stowed,stow);
      // The raised hood would throw the key light's shadow across the whole
      // battery corner, so it receives light but casts none.
      // Use a cutaway for close views, including portrait and inspection.
      // Clone only the hood finishes so the rest of the body stays opaque.
      if(!hoodParts){
        hoodParts=[];
        hood.traverse(o=>{
          if(!o.isMesh)return;
          o.material=o.material.clone();
          hoodParts.push(o);
        });
      }
      const hoodAlpha=soften(v.g.wide||0,.06,.84);
      hood.visible=hoodAlpha>0;
      rod.visible=hood.visible;
      for(const o of hoodParts){
        o.castShadow=false;
        const m=o.material;
        m.opacity=hoodAlpha;
        const fading=hoodAlpha>0&&hoodAlpha<1;
        if(m.transparent!==fading){
          m.transparent=fading;
          m.depthWrite=!fading;
          m.needsUpdate=true;
        }
      }
      // Separate wait cues. The dial never supplies a service interval.
      const wait=park?1:id==='off'&&timed?tt(28.17,29.12):0;
      if(!clockParts){clockParts=[];clock.traverse(o=>{if(o.isMesh)clockParts.push(o);});}
      for(const o of clockParts)o.castShadow=false;
      clock.visible=wait>0;
      clock.scale.setScalar(Math.max(.001,wait));
      hand.rotation.z=-(park?(talking()?tt(29.2,34.45):sweep(t)):tt(28.22,39.4))*pi*1.56;
      // Face the default studio camera; callouts keep a constant size.
      eFace.set(-(9+3*Math.sin(ease*pi))*pi/180,(12+32*(ease-.37))*pi/180,0,'YXZ');
      clock.quaternion.setFromEuler(eFace);
      qTurn.copy(bay.quaternion).multiply(turn.quaternion).invert();
      qTurn.multiply(clock.quaternion);
      const open=1-lower;
      for(const c of callouts){
        let w=0;
        for(const k of c.views)w+=v.g[k]||0;
        if(inspect)w=c.views.includes('clamp')?1:0;
        // During identification, name the pinch nut instead of the adjacent sensor.
        const nutCue=minus&&!inspect&&t>=.4&&t<.52;
        if(!inspect&&c.key==='clampNut')w=nutCue?1:0;
        if(nutCue&&c.key==='sensor')w=0;
        if(c.key==='rod')w*=1-stow;
        if(c.key==='tray')w*=1-closeUp;
        if(c.key==='flap')w*=soften(unfolded,.99,1)*(1-closeUp);
        w*=open;
        const on=w>.02;
        c.on=on;
        c.card.visible=c.stem.visible=c.dot.visible=on;
        c.card.quaternion.copy(qTurn);
        c.card.scale.setScalar(.31/v.s);
        c.stem.scale.x=c.stem.scale.z=.0085/v.s;
        c.dot.scale.setScalar(.022/v.s);
        c.line.opacity=.85*w;
        if(c.tag)c.tag.material.opacity=w;
      }
    };
  } else if (id==='main') {
    // External housing examples only. No terminals, wire colours or mating motion.
    const loom=group(stage), checks=group(stage);
    const nylon=plastic(0x9cabae,.52), overmold=plastic(0x303b44,.55);
    const ends=[];
    for (const [i,name] of ['VEHICLE END','RECEIVER END'].entries()) {
      const side=i*2-1, x=side*1.48;
      const shell=pick(group(loom,x,.2,.02,.05,-.27*side,.022*side),i?'Receiver-side connector example':'Vehicle-side connector example');
      wire(shell,rubber,.08,[[0,-.13,-.27],[0,-.21,-.53],[.05*side,-.44,-.74],[.47*side,-.82,-.99]],30);
      const relief=group(shell,0,-.115,-.36,half);
      sleeve(relief,overmold,.143,.083,.324,0,0,0);
      for(let j=0;j<4;j++)sleeve(relief,dark,.157,.126,.028,0,-.125+j*.067,0);
      box(shell,overmold,1.13,.572,.648,0,0,0,.075);
      box(shell,nylon,1.084,.474,.126,0,-.018,.309,.045);
      box(shell,ink,.854,.323,.036,0,-.02,.381,.025);
      box(shell,slate,i?.61:.44,.10,.334,-side*.09,.312,.002,.029);
      box(shell,nylon,.35,.054,.295,.09*side,.366,.028,.02);
      card(loom,[name,'EXAMPLE SHELL'],1.59,.5,x,-.62,.41);
      ends.push({shell,side,ring:halo(shell,1.27,.74,0,.065,.418)});
      target(i+1,shell,name==='VEHICLE END'?'Vehicle-side example':'Receiver-side example',0,.06,.412);
    }
    const dec=group(loom,0,-1.06,-.01,.16,-.14); pick(dec,'Example decoder, if required');
    box(dec,ink,1.15,.53,.52,0,0,0,.055);
    for(let k=0;k<5;k++) box(dec,overmold,.95,.026,.04,0,.27,-.183+k*.088,.009);
    card(loom,['DECODER IF REQUIRED'],1.73,.32,0,-1.49,.3);
    card(loom,['COMPARE BOTH ENDS','USE THE EXACT DIAGRAM'],2.49,.46,0,1.31,.18);
    const req=group(checks,0,0,.16,0,-.10); pick(req,'Functions to verify with Joying');
    box(req,ivory,3.48,2.73,.057,0,0,-.019,.055);
    decal(req,3.35,2.58,(ctx,W,H)=>{
      ctx.fillStyle='#faf9f4';ctx.fillRect(0,0,W,H);
      ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillStyle='#173e47';ctx.font='bold 12px Arial';
      ctx.fillText('VERIFY WITH JOYING',7,11,W-14);
      ctx.fillStyle='#695034';ctx.font='bold 6px Arial';ctx.fillText('FUNCTIONS ONLY · NO TERMINAL ASSIGNMENTS',7,23,W-14);
      ['POWER & GROUND','SPEAKERS','STEERING CONTROLS','REVERSE SIGNAL','PARKING BRAKE INTERLOCK'].forEach((row,k)=>{
        const y=38+k*18;
        ctx.strokeStyle='#698580';ctx.lineWidth=1.2;ctx.strokeRect(9,y-4,7,7);
        ctx.fillStyle='#203943';ctx.font='bold 7.5px Arial';ctx.fillText(row,23,y,W-29);
      });
    },0,0,.012,0,0,0,{roughness:.83,metalness:0},1024);
    const rowMark=halo(req,3.16,.34,0,.5,.027);
    const stop=card(checks,['MISSING DIAGRAM OR SETTING?','LEAVE POWER DISCONNECTED'],3.23,.52,0,-1.65,.28);
    target(3,req,'Functions to confirm',0,.83,.04);
    pose=(t,inspect)=>{
      const slip=inspect?0:at(20.9,22.0), key=inspect?soften(t,0,1):at(13.9,14.9);
      changeSubject(loom,1-slip,-1);changeSubject(checks,slip,1);
      ends.forEach(({shell,side,ring},i)=>{
        shell.rotation.y=-side*(.27+.29*key);
        ring.set(inspect?0:i===0?at(7.2,8.1)*(1-at(14.1,14.7)):at(14.1,14.7)*(1-at(20.2,21)));
      });
      const row=seconds<23.1?0:seconds<24?1:seconds<25.3?2:seconds<26.3?3:4;
      rowMark.position.y=.54-.361*row;rowMark.set(inspect?0:at(22.1,22.5)*(1-at(28.5,29.1)));
      grow(stop,inspect?0:at(28.8,29.45));
    };
  } else if (['computer','plugs','fault'].includes(id)) {
    // Key and latch are schematic. There are deliberately no contacts or wire assignments.
    const dec=id==='computer'||id==='fault';
    const plugGrey=plastic(0xb4b8bb,.5), latchGrey=plastic(0xd9dcde,.45);
    const b=pick(group(stage,1.58,0,0),dec?'Example decoder housing':'Factory radio housing illustration');
    const cradle=!dec?paddedRest(stage,1.58,-.896,0,3.046,2.397):null;
    if(!dec){
      // Front face opposite the rear socket. Keep controls turned away
      // from the connector work and avoid suggesting an exact panel fit.
      box(b,ink,.162,2.042,2.341,1.212,.123,0,.079);
      box(b,glass,.064,1.846,2.103,1.287,.125,0,.029);
      for(const s of [-1,1]){
        box(b,satin,.079,.22,1.71,1.097,s*.709,0,.034);
        fastener(b,1.067,s*.717,.874,.052);
      }
    }
    box(b,dec?ink:gun,2.31,1.76,1.67,0,0,0,.118);
    box(b,dec?slate:steel,2.32,1.78,.153,0,0,.773,.066);
    box(b,dark,2.16,1.57,.054,0,0,.842,.026);
    box(b,seam,2.333,1.788,.036,0,0,.694,.017);
    for(const sign of [-1,1]){
      // Stamped rails and shadowed vent lips on the shell only.
      box(b,dec?dark:satin,2.354,.084,1.431,0,.758*sign,-.037,.038);
      box(b,dec?ink:gun,.042,1.436,.063,sign*1.153,0,-.648,.02);
      box(b,dec?ink:gun,2.018,.057,1.313,0,.865*sign,-.032,.028);
      box(b,slate,.071,1.131,.042,sign*.979,0,.867,.017);
      for(let i=0;i<6;i++) {
        box(b,seam,.029,.39,.071,1.148*sign,.111,-.47+i*.176,.014);
        box(b,dec?slate:satin,.036,.377,.029,1.161*sign,.114,-.428+i*.176,.014);
      }
    }
    for(let i=0;i<6;i++) {
      box(b,seam,1.63,.042,.086,.048,.889,.455-i*.21,.016);
      box(b,dec?slate:satin,1.59,.033,.032,.055,.906,.407-i*.21,.012);
    }
    for(const s of [-1,1]) for(const v of [-1,1]) fastener(b,s*.932,v*.641,.88);
    // Printed rear sticker: a name only, no part or serial numbers.
    decal(b,1.5,.46,(ctx,W,H)=>{
      ctx.fillStyle='#eceeea'; rounded(ctx,0,0,W,H,8); ctx.fill();
      ctx.fillStyle='#1c1f23'; ctx.textAlign='left'; ctx.textBaseline='middle';
      ctx.font='bold 46px Arial, sans-serif'; ctx.fillText(dec?'DECODER':'FACTORY RADIO',14,40,W-28);
      ctx.font='bold 26px Arial, sans-serif'; ctx.fillText(dec?'IF REQUIRED · EXAMPLE':'REAR VIEW',14,92,W-28);
      if(id==='plugs') for(let k=0;k<26;k++) ctx.fillRect(W*.62+k*7,76,k%3?2:4,36);
    },dec?0:-.25,.36,.878,0,0,0,{roughness:.6,metalness:0});
    const extraTags=[];
    if(id==='plugs'){
      // Second harness plug and the antenna lead, still connected, each with
      // the owner's tape letter. Shapes and colours are illustrative.
      const plugB=pick(group(b,-.42,-.36,.88),'Example factory harness plug');
      box(plugB,ink,.66,.44,.14,0,0,.05,.03);
      box(plugB,plugGrey,.56,.36,.36,0,0,.25,.05);
      box(plugB,latchGrey,.22,.05,.26,0,.2,.27,.015);
      box(plugB,latchGrey,.1,.07,.06,0,.22,.4,.01);
      const hues=[0xc83a2e,0x2b63c4,0xe2bd2c,0x2f9a55,0x1b1d20];
      for(let k=0;k<5;k++) wire(plugB,reuse('wire'+k,()=>plastic(hues[k],.5)),.034,[[-.2+.1*k,0,.42],[-.2+.1*k,-.02,.62],[-.12+.06*k,-.3,.78],[-.06+.03*k,-.75,.85]],14);
      extraTags.push(tape(plugB,'B',.3,.24,0,.04,.435));
      const plugC=group(b,.55,-.36,.88);
      box(plugC,ink,.34,.34,.12,0,0,.05,.03);
      box(plugC,ink,.26,.26,.32,0,0,.24,.04);
      box(plugC,latchGrey,.12,.04,.18,0,.15,.24,.012);
      wire(plugC,rubber,.055,[[0,0,.38],[0,-.02,.6],[.05,-.35,.78],[.08,-.8,.85]],14);
      extraTags.push(tape(plugC,'C',.26,.22,0,.03,.405));
    }
    const port=group(b,-1.156,0,0); pick(port,'Example receiver connector opening');
    const casing=group(port,-.233,0,0,0,0,half);
    socketWalls(casing,ink,1.017,.412,1.173,.107,.026,true);
    box(port,rubber,.041,1.115,1.237,-.017,0,0,.019);
    const rim=group(port,-.392,0,0,0,0,half);
    socketWalls(rim,ivory,1.069,.107,1.211,.13,.024,true);
    box(port,ivory,.222,.093,.374,-.307,.662,0,.025);
    for(const sign of [-1,1]){
      box(port,ivory,.119,.137,.22,-.272,.547,.237*sign,.028);
      box(port,dark,.216,.073,1.207,-.221,.414*sign,0,.024);
    }
    const portTag=group(port);
    tape(portTag,'A',.34,.36,-.237,0,.64);
    const plug=group(stage,-.39,0,0); pick(plug,'Example harness plug housing');
    box(plug,ivory,.902,.902,1.061,-.482,0,0,.065);
    box(plug,ivory,.04,.5,.9,-.94,0,0,.012);
    box(plug,white,.141,.973,1.117,-.135,0,0,.044);
    box(plug,slate,.41,.737,.895,.133,0,0,.041);
    box(plug,rubber,.022,.59,.754,.338,0,0,.011);
    for(let i=0;i<4;i++) box(plug,white,.065,.771,.061,-.84+.09*i,0,.537,.027);
    box(plug,dark,.083,.817,1.022,-.964,0,0,.038);
    for(const sign of [-1,1]) {
      box(plug,white,.775,.064,1.092,-.547,.357*sign,0,.024);
      box(plug,slate,.047,.713,.078,-.852,0,.507*sign,.015);
      box(plug,ivory,.116,.128,.229,-.229,.491,.338*sign,.024);
    }
    const plugTag=group(plug);
    tape(plugTag,'A',.37,.37,-.358,0,.574);
    // Latch lever moulded with the housing, in a lighter grey so it reads.
    const latch=group(plug,-.022,.503,0); pick(latch,'Example connector release latch');
    box(latch,latchGrey,.838,.097,.29,-.32,.043,0,.045);
    box(latch,latchGrey,.333,.083,.391,-.659,.091,0,.033);
    for(let i=0;i<3;i++) box(latch,plugGrey,.044,.024,.291,-.754+.093*i,.133,0,.009);
    box(latch,plugGrey,.149,.046,.135,-.074,.072,0,.016);
    const hues=[0xc83a2e,0x2b63c4,0xe2bd2c,0x2f9a55,0x1b1d20];
    for(let i=0;i<5;i++) {
      const y=(i-2)*.157;
      wire(plug,reuse('wire'+i,()=>plastic(hues[i],.5)),.072,[[-.811,y,0],[-1.137,y,.02],[-1.375,y*.67,.043],[-1.759,y*.33,.017]]);
    }
    cyl(plug,rubber,.248,.465,-1.642,0,0,30,0,0,half);
    sleeve(plug,slate,.271,.224,.051,-1.842,0,0,0,half);
    sleeve(plug,seam,.266,.211,.082,-1.427,0,0,0,half);
    let guideRemoval;
    if(id==='plugs'){
      target(1,b,'Radio case',-.19,.912,.245);
      target(2,plug,'Plug label',-.358,0,.575);
      target(3,latch,'Example latch',-.659,.146,0);
      const latchCue=targets.get(3);
      const gripCue={parent:plug,label:'Pull by housing',local:new T.Vector3(-.716,.008,.572)};
      const restCue={parent:cradle,label:'Padded support',local:new T.Vector3(0,-.055,1.174)};
      // A flexible bridge joins the example lever to the plastic shell. The
      // marker shows a direction of motion, not a tool or an additional catch.
      box(plug,latchGrey,.095,.156,.18,.028,.429,0,.022);
      const direction=(parent,x,y,z,angle)=>{
        const cue=group(parent,x,y,z,0,0,angle);
        const shape=[[0,0],[-.173,.204],[-.066,.204],[-.066,.495],
                     [.066,.495],[.066,.204],[.173,.204]];
        profile(cue,ink,shape,.042,.021);
        profile(cue,mint,shape,.028,.004,0,0,.046);
        return cue;
      };
      const down=direction(latch,-.659,.22,0,0);
      const pull=direction(plug,-1.177,.356,.632,-half);
      const grip=group(plug);
      for(const side of [-1,1]){
        // Bracket just the molded ridges, leaving both wires and tag clear.
        const y=side*.269;
        box(grip,mint,.312,.038,.028,-.733,y,.586,.012);
        for(const x of [-.87,-.596])box(grip,mint,.038,.101,.028,x,y-side*.042,.586,.012);
      }
      const reveal=(part,f)=>{
        part.visible=f>.001;
        part.scale.setScalar(Math.max(.001,f));
      };
      guideRemoval=(t,inspect)=>{
        const spoken=talking();
        const progress=spoken?Math.min(1,Math.max(0,(seconds-25.845)/3.71)):t;
        const depress=soften(progress,.015,.245);
        const withdraw=soften(progress,.313,.884);
        const release=soften(progress,.843,.998);
        // Keep the receiver on its rest. Press, move the entire housing
        // straight back, then let the lever rise only once clear.
        latch.rotation.z=-.231+.253*(depress-release);
        plug.position.x=-.004-1.11*withdraw;
        const showPress=spoken?at(24.58,25.56):soften(t,0,.09);
        reveal(down,showPress*(1-soften(progress,.234,.325)));
        down.rotation.z=-latch.rotation.z;
        down.position.y=.201+.148*(1-depress);
        const showGrip=soften(progress,.224,.318);
        reveal(grip,showGrip*(1-(spoken?at(30.06,30.75):release)));
        reveal(pull,showGrip*(1-soften(progress,.758,.912)));
        targets.set(3,spoken&&seconds>=29.57?restCue:progress>=.291?gripCue:latchCue);
        // Favor the joint rather than looking through the receiver case.
        // Let the open socket become visible after the shell clears it.
        stage.rotation.y=inspect?.16:.104+.316*soften(t,.377,.907);
        stage.position.x=-.236+.31*withdraw;
      };
    }
    const core=id==='fault'?group(root):null, alt=group(root);
    core?.add(stage);
    let extra=null;
    if(id==='fault'){
      // Line 2: conditions that mean stop, instead of the decoder.
      const board=group(alt), stops=group(board,0,-.12,0);
      text(stops,'STOP',1.5,.5,0,1.62,.05,'#b8322b');
      const kinds=[['smoke','SMOKE'],['heat','HEAT'],['fuse','BLOWN FUSES'],['wiring','DAMAGED WIRING'],['leak','LEAKS'],['airbag','AIR BAG LIGHT']];
      const tiles=kinds.map(([kind,cap],k)=>tile(stops,kind,cap,(k%3-1)*1.3,k<3?.62:-.78,0,1));
      const times=[7.3,7.75,8.2,9.6,10.6,11.4];
      target(1,stops,'Stop conditions',0,1.62,.1);
      extra=(t,inspect)=>{
        const show=inspect?0:at(7.14,7.8)*(1-at(20.9,21.5));
        alt.visible=!inspect;
        changeSubject(core,1-show,-1); changeSubject(board,show,1);
        tiles.forEach((g,k)=>grow(g,inspect?1:at(times[k],times[k]+.45)));
      };
    }
    batchRigid(alt);
    if(id==='computer'){
      target(1,b,'Optional decoder',0,.554,.872);
      target(2,plug,'Harness plug',-.75,.038,.569);
    }
    if(id==='fault') target(2,b,'Optional decoder',0,.554,.872);
    for(let i=0;i<5;i++) cyl(plug,dark,.258,.031,-1.428-.093*i,0,0,30,0,0,half);
    pose=(t,inspect)=>{
      if(cradle){
        const movingOut=id==='plugs'&&talking();
        const pull=movingOut?at(6.3,12.26):1;
        const rest=movingOut?at(12.38,15.68):1;
        // The entire connected harness follows the receiver until it rests.
        const travel=-1.19*(1-pull);
        b.position.z=plug.position.z=travel;
        b.position.y=plug.position.y=.492*(1-rest);
        cradle.visible=id==='plugs'||!inspect;
        portTag.scale.setScalar(movingOut?Math.max(.001,at(18.94,20.94)):1);
        plugTag.scale.setScalar(movingOut?Math.max(.001,at(17.87,19.18)):1);
        for(const tag of extraTags) tag?.scale.setScalar(movingOut?Math.max(.001,at(19.6,20.94)):1);
      }
      const focus=inspect?.413:soften(t,0,1);
      stage.rotation.set(.224+.15*Math.sin(pi*focus),.21+.24*soften(focus,.04,.98),-.031);
      if(guideRemoval)return guideRemoval(t,inspect);
      const oldPhase=inspect||id==='fault'?t:1-t;
      const phase=!talking()?oldPhase:id==='fault'?at(44.99,48.1):oldPhase;
      const withdraw=soften(phase,.253,.868);
      plug.position.x=-.004-1.11*withdraw;
      const press=soften(phase,.043,.243)-soften(phase,.637,.903);
      latch.rotation.z=-.154+.154*press;
      stage.position.x=.239*withdraw-.083;
      // A straight pull stays aligned with the socket. Only the whole assembly turns.
      if(dec) stage.rotation.y-=.16;
      extra?.(t,inspect);
    };
  } else if(id==='avm'){
    // Joying JY-UTS23N12, rear view 10. X/Y are registered to receiverMap in
    // shopping.js. The envelope uses drawing 19. Face relief is for legibility,
    // not a connector mating model. No contact assignment or insertion motion.
    const unit=group(stage),k=5.82/637,W=637*k,H=W*50/166,D=W*94/166;
    unit.name='JY-UTS23N12 • receiver rear • socket identification';
    pick(unit,'Joying JY-UTS23N12 receiver case');
    const x=v=>(v-640.5)*k,y=v=>(302-v)*k;
    const panel=group(unit,0,0,1.25);
    const plate=plastic(0x9fa8ae,.35,.71), folded=plastic(0x879399,.31,.68);
    const liner=plastic(0x23262b,.56), nylon=plastic(0xd6d6c9,.38),shade=plastic(0x292e32,.4);
    const edgeSteel=plastic(0xb5b9ba,.25,.78),golden=plastic(0xb5853c,.25,.83);
    const screw=(a,b,r=.065)=>{
      const g=group(panel,x(a),y(b),.063,0,0,(a%6)*.23);
      cyl(g,bezel,r*1.21,.021,0,0,-.012,32,half);
      cyl(g,edgeSteel,r,.031,0,0,.007,40,half);
      sleeve(g,zinc,r*.94,r*.77,.013,0,0,.025,half);
      for(let i=0;i<2;i++)box(g,shade,r*1.2,r*.207,.006,0,0,.025,.002,0,0,i*half);
    };
    box(panel,folded,W-.061,H-.073,D-.05,0,-.017,-D/2,.029);
    box(panel,plate,W-.107,.021,D-.085,0,H/2-.043,-D/2,.009);
    const outline=[[322,239],[360,239],[410,208],[870,208],[922,239],[959,239],[959,396],[322,396]];
    profile(panel,satin,outline.map(([a,b])=>[x(a),y(b)]),.044,.009,0,0,-.006);
    profile(panel,plate,[[329,244],[362,244],[412,214],[868,214],[920,245],[952,245],[952,388],[329,388]].map(([a,b])=>[x(a),y(b)]),.021,.006,0,0,.025);
    for(const sign of [-1,1]){
      box(panel,bezel,W-.05,.023,D-.12,0,sign*(H/2-.036),-D/2,.009);
      box(panel,satin,.025,.045,D-.12,sign*(W/2-.033),H/2-.085,-D/2,.009);
    }
    const jack=(a,b,r,finish,label)=>{
      const socket=pick(group(panel),label), shell=steel;
      const X=x(a),Y=y(b),R=r*k;
      cyl(socket,seam,R*1.04,.04,X,Y,.057,40,half);
      sleeve(socket,finish,R*.98,R*.8,.168,X,Y,.143,half);
      sleeve(socket,shell,R*.819,R*.69,.225,X,Y,.178,half);
      sleeve(socket,bright,R*.84,R*.788,.018,X,Y,.264,half);
      sleeve(socket,finish,R*.686,R*.412,.19,X,Y,.179,half);
      cyl(socket,seam,R*.47,.13,X,Y,.127,40,half);
      sleeve(socket,brass,R*.416,R*.372,.152,X,Y,.155,half);
    };
    // Recessed RF connectors. Ring colours follow the product diagram.
    for(const a of [426,476,527,577,628,850]){
      const g=pick(group(panel,x(a),y(231),.044),'Threaded antenna socket · verify label');
      cyl(g,bezel,.174,.022,0,0,.009,40,half);
      cyl(g,golden,.146,.094,0,0,.056,6,half);
      sleeve(g,golden,.114,.09,.181,0,0,.19,half);
      for(let j=0;j<6;j++)sleeve(g,gold,.125,.108,.014,0,0,.121+.026*j,half);
      cyl(g,ivory,.087,.032,0,0,.228,32,half);
      cyl(g,golden,.03,.057,0,0,.231,32,half);
      cyl(g,seam,.015,.003,0,0,.261,24,half);
    }
    const rc=[plastic(0xe8bc46),plastic(0x3f995e),slate,red,red,red,ivory,ivory,ivory];
    rc.forEach((mat,i)=>jack(690+54*(i%3),240+54*Math.floor(i/3),21,mat,'RCA socket · verify label'));
    jack(371,342,23,brass,'Radio-ANT socket');
    jack(498,345,12,dark,'Round socket · verify label');
    jack(633,285,21,orange,'RCA socket · verify label');
    for(const [a,b] of [[456,267],[544,267],[601,306],[716,266],[716,322],[769,266],[769,322],[884,271]])screw(a,b,.067);
    function recess(a,b,w,h,trim,depth=.135,parent=panel){
      const X=x(a),Y=y(b),rw=w*k,rh=h*k,T=.026;
      box(parent,ink,rw+.02,rh+.02,.026,X,Y,.055,.012);
      box(parent,seam,rw-.02,rh-.02,.021,X,Y,.081,.008);
      for(const v of [-1,1]){
        box(parent,trim,T,rh,depth,X+v*(rw-T)/2,Y,.065+depth/2,.005);
        box(parent,trim,rw-2*T,T,depth,X,Y+v*(rh-T)/2,.065+depth/2,.005);
      }
    }
    // Only the outer socket locations are construction references. Never
    // derive a terminal assignment from this model.
    const avmSocket=pick(group(panel),'AVM360 socket'), arSocket=pick(group(panel),'AR socket');
    recess(367,276,54,36,nylon,.168,avmSocket);recess(419.5,276,45,36,nylon,.168,arSocket);
    for(const [a,w,socket] of [[367,54,avmSocket],[419.5,45,arSocket]]){
      const X=x(a),Y=y(276),rw=w*k;
      box(socket,liner,rw-.065,.241,.012,X,Y,.12,.004);
      for(const v of [-1,1]){
        box(socket,nylon,.021,.235,.086,X+v*(rw/2-.051),Y,.155,.004);
        box(socket,nylon,.028,.046,.052,X+v*.093,Y-.126,.165,.005);
      }
      box(socket,rubber,.126,.045,.048,X,Y-.152,.195,.006);
      box(socket,satin,rw-.091,.019,.087,X,Y+.118,.158,.003);
    }
    // Show the documented 12-place AVM form without conductor colours,
    // pin numbers, loose contacts, a matching plug, or a wiring path.
    for(let u=0;u<6;u++)for(const v of [-1,1]){
      const X=x(367)+(u-2.5)*.061,Y=y(276)+v*.048;
      box(avmSocket,slate,.055,.068,.021,X,Y,.137,.004);
      box(avmSocket,seam,.044,.052,.014,X,Y,.149,.002);
    }
    for(const sy of [-1,1])box(arSocket,slate,.255,.015,.031,x(419.5),y(276)+sy*.067,.143,.003);
    for(const [a,socket] of [[367,avmSocket],[419.5,arSocket]])box(socket,ivory,.165,.049,.085,x(a),y(297),.11,.009);
    const power=pick(group(panel),'POWER harness socket'), fuse=pick(group(panel),'Receiver fuse');
    for(const [a,b,w,h] of [[440,339,58,62],[500,272,55,19],[555,356,57,19],[555,313,48,20],[577,265,35,13],[633,347,37,35]])recess(a,b,w,h,dark,.085);
    recess(883,322,122,40,dark,.085,power);recess(883,355,100,26,dark,.085,fuse);
    for(const a of [-1,1])box(panel,bezel,.017,.57,.068,x(440)+a*.24,y(339),.154,.005);
    for(const b of [311,339,367])box(panel,edgeSteel,50*k,.024,.082,x(440),y(b),.15,.004);
    for(const b of [324,354])for(const a of [-1,1])box(panel,satin,.021,.044,.041,x(440)+a*.14,y(b)-.081,.132,.002);
    for(const b of [323,355])box(panel,slate,39*k,.05,.054,x(440),y(b),.138,.005);
    box(power,slate,.033,.31,.052,x(883),y(322),.125,.005);
    for(const v of [-1,1]){
      box(power,shade,.46,.022,.057,x(883)+v*.261,y(322),.128,.005);
      box(power,ink,.044,.46,.088,x(883)+v*.552,y(322),.127,.007);
      box(power,slate,.024,.23,.058,x(883)+v*.435,y(322),.135,.004);
    }
    box(power,shade,.236,.034,.064,x(883),y(291),.14,.006);
    box(power,ink,.2,.12,.07,x(883),y(298),.085,.012);
    box(fuse,plastic(0x2069b1,.22),78*k,20*k,.096,x(889),y(355),.172,.019);
    for(const v of [-1,1])box(fuse,steel,.112,.037,.012,x(889)+.21*v,y(355),.225,.004);
    // The lid in the supplier's actual bench view has a stamped, flush
    // curved-slot intake, offset to the left as viewed from the display lead.
    const lid=group(panel,0,H/2-.029,-D*.59,-half);
    // Rails follow the full chassis, independent of the offset fan stamping.
    const rails=group(panel,0,H/2-.029,-D*.50,-half);
    for(const side of [-1,1]){
      box(rails,plate,.68,D-.1,.044,side*2.49,0,.024,.018);
      box(rails,satin,.028,D-.23,.044,side*2.14,0,.035,.009);
      for(const ty of [-1.1,-.52,1.43])fastener(rails,side*2.48,ty,.059,.089);
      for(const ty of [-1,-.8,.85,1.05])cyl(rails,bezel,.045,.014,side*2.48,ty,.053,24,half);
      box(lid,satin,.935*1.97,1.92,.054,side*1.061,0,.012,.024);
      box(lid,plate,.935*1.92,1.87,.052,side*1.061,0,.02,.022);
    }
    const fan=group(lid,1.06,0,.049); pick(fan,'Receiver cooling grille');
    const slot=plastic(0x0c0d10,.91);
    for(let n=0;n<13;n++){
      const blade=group(fan,0,0,.001,0,0,n*2*pi/13);
      const edge=[];
      for(let i=0;i<=16;i++){const t=i/16,a=-.47*t*t+.12*t,r=.376+.338*t;edge.push([r*Math.cos(a),r*Math.sin(a)])}
      for(let i=16;i>=0;i--){const t=i/16,a=-.47*t*t+.12*t+.096+.165*Math.sin(pi*t),r=.376+.338*t;edge.push([r*Math.cos(a),r*Math.sin(a)])}
      profile(blade,slot,edge,.002,.0004);
    }
    for(const dx of [-1,1])for(const dy of [-1,1])fastener(fan,dx*.724,dy*.714,.011,.049);
    for(const a of [-1,1])for(const b of [-1,1])fastener(lid,a*1.81,b*1.257,.024,.077);
    for(const a of [-1,1]){
      const wall=group(panel,a*(W/2-.029),0,-D/2,0,a*half);
      box(wall,plate,D-.09,H-.104,.028,0,-.008,0,.012);
      // Side ventilation is visible in the supplier demonstration.
      for(let j=0;j<5;j++){
        box(wall,shade,.085,.778,.013,(-1.29+j*.163)*a,.195,.019,.006);
        box(wall,edgeSteel,.023,.77,.014,(-1.245+j*.163)*a,.195,.028,.005);
      }
    }
    // The harness cue occupies .65–2.65 in the five-beat source. In the
    // next cue the rear panel is orientation only: any marked port would
    // imply a factory-camera assignment that needs Joying's wiring diagram.
    const portGuide=group(panel);
    portGuide.userData.pickIgnore=true;
    const avmMark=halo(portGuide,.579,.407,x(367),y(276)-.019,.245);
    const arMark=halo(portGuide,.475,.407,x(419.5),y(276)-.019,.245);
    const arLabel=card(portGuide,['AR · leave empty'],1.42,.29,x(445),y(192),.27);
    target(1,portGuide,'AVM360 socket',x(367),y(276),.219);
    target(2,portGuide,'AVM360 socket',x(367),y(276),.219);
    target(3,portGuide,'AR socket · leave empty',x(419.5),y(276),.219);
    pose=(t,inspect)=>{
      stage.rotation.y=inspect?.29*soften(t,.01,.99):.095*Math.sin(pi*t);
      portGuide.visible=!inspect&&t>=.13&&t<.53;
      avmMark.set(.86*soften(t,.13,.16)*(1-soften(t,.4,.465)));
      arMark.set(.84*soften(t,.407,.442)*(1-soften(t,.505,.53)));
      if(arLabel) arLabel.visible=t>=.43&&t<.525;
    };
  } else if (['label','layout'].includes(id)) {
    // The kit inventory establishes two squared housings and two barrels.
    // Keep the housings together, independent of the breakout and its labels.
    const showKit=id==='layout', four=group(stage,showKit?-1.31:0,0,0);
    stage.scale.setScalar(showKit?.93:1.26);
    const jacket=plastic(0x222428,.46,.035), boot=plastic(0x14161a,.58,.03);
    const polymer=plastic(0x25272a,.36,.1), anodized=plastic(0x30343a,.29,.71);
    const paper=plastic(0xe3dfd1,.77), inset=plastic(0x090b0e,.56);
    // Soft overmold at the fan-out and rounded strain relief ribs. No pin faces,
    // keyed shells or color coding are inferred from the packaging photograph.
    wire(four,jacket,.091,[[-1.87,-.08,-.1],[-1.68,-.095,-.097],[-1.43,-.053,-.048],[-1.14,-.028,0]]);
    cyl(four,jacket,.091,.012,-1.868,-.08,-.1,40,0,0,half);
    const split=pick(group(four,-.965,-.028,0,0,0,-half),'Example four-way camera breakout');
    mesh(split,reuse('fanout43',()=>turnedGeo([[0,-.31],[.098,-.31],[.109,-.295],[.115,-.16],
      [.123,-.13],[.18,-.012],[.204,.033],[.21,.072],[.21,.194],[.206,.21],[.19,.219],[0,.219]],48)),boot);
    for(let i=0;i<4;i++)sleeve(split,jacket,.121+i*.002,.104,.022,0,-.279+i*.036,0);
    const delta=i=>(1.5-i)*.714-.075;
    const branchFlags=[], matchingFlags=[];
    ['FRONT','REAR','LEFT','RIGHT'].forEach((name,i)=>{
      const y=delta(i),bend=(1.5-i)*.073,z=i%2?.055:-.055;
      const branch=pick(group(four),name[0]+name.slice(1).toLowerCase()+' camera lead example');
      wire(branch,jacket,.053,[[-.79,bend-.028,z],[-.62,bend*1.5-.028,z*.92],[-.41,y*.65,.024],
        [-.18,y*.947,.013],[.126,y,0],[.85,y,.013],[1.15,y,.016],[1.44,y,.012]],52);
      const strain=group(branch,1.469,y,.012,0,0,-half);
      mesh(strain,reuse('branchBoot43',()=>turnedGeo([[0,-.212],[.055,-.212],[.061,-.205],
        [.076,-.075],[.094,-.028],[.107,-.003],[.107,.156],[.101,.172],[.091,.176],[0,.176]],48)),boot);
      for(let k=0;k<5;k++)sleeve(strain,jacket,.069+.004*k,.059,.016,0,-.182+.025*k,0);
      sleeve(strain,polymer,.116,.102,.084,0,.066,0);
      sleeve(strain,boot,.113,.103,.018,0,.133,0);
      // Folded identification flags, legible from either side in inspection.
      const tag=pick(group(branch,.55,y+.198,.006,0,0,[.023,-.022,.013,-.017][i]),name+' example ID tag');
      sleeve(tag,paper,.062,.052,.207,0,-.198,0,0,half,32);
      box(tag,paper,.208,.12,.036,0,-.153,0,.01);
      box(tag,paper,1.094,.32,.025,0,0,0,.012);
      for(const s of [-1,1])decal(tag,1.06,.297,(ctx,W,H)=>{
        ctx.fillStyle='#21252a';ctx.font='bold 87px Arial, sans-serif';
        ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(name,W/2,H*.525,W*.91);
      },0,0,s*.0138,0,s===1?0:pi,0,{roughness:.78,metalness:0},192);
      if(!showKit){
        branchFlags.push(halo(four,1.16,.36,tag.position.x,tag.position.y,.045));
        const end=pick(card(four,[name],.79,.26,1.53,y-.17,.082,384),name+' matching example ID tag');
        matchingFlags.push(end);
      }
    });
    const inventory=group(stage,1.76,0,0);
    if(showKit){
      const coating=new T.MeshPhysicalMaterial({color:0x344659,roughness:.075,metalness:.26,
        clearcoat:1,clearcoatRoughness:.042,transparent:true,opacity:.43,depthWrite:false});
      const iris=plastic(0x0c1924,.18,.47), pupil=plastic(0x040609,.21,.24);
      const glint=new T.MeshBasicMaterial({color:0xd0e4f5,transparent:true,opacity:.54,depthWrite:false});
      for(const column of [-1,1])for(const row of [-1,1]){
        const barrel=column===1;
        const body=pick(group(inventory,column*.58,row*.696,0,.13+.034*row,barrel?-.55:-.26,.034*row),barrel?'Cylindrical camera example':'Squared camera example');
        // A short, freely curved pigtail ends behind its own housing.
        const back=barrel?-.43:-.314;
        wire(body,jacket,.039,[[0,0,back+.03],[0,0,back-.151],[-.055,-.213,back-.218],
          [-.295,-.372,back-.25],[-.476,-.377,back-.28]],32);
        cyl(body,jacket,.039,.01,-.475,-.377,back-.28,32,0,0,half);
        cyl(body,boot,.078,.19,0,0,back-.05,36,half,0,0,.052);
        for(let j=0;j<3;j++)sleeve(body,jacket,.063+j*.005,.048,.017,0,0,back-.125+.031*j,half);
        if(barrel){
          cyl(body,anodized,.318,.797,0,0,-.04,72,half);
          sleeve(body,boot,.365,.302,.097,0,0,.241,half,0,72);
          sleeve(body,anodized,.392,.284,.075,0,0,.31,half,0,80);
        }else{
          box(body,polymer,.798,.764,.558,0,0,-.036,.118);
          box(body,inset,.789,.756,.064,0,0,.191,.031);
          box(body,polymer,.794,.76,.148,0,0,.277,.072);
        }
        // Concentric glass surfaces over an inset aperture. A coating reflection
        // follows the convex objective; the outer black rim remains matte.
        const lens=pick(group(body),'Camera lens');
        cyl(lens,boot,.316,.087,0,0,.362,72,half);
        sleeve(lens,anodized,.307,.248,.069,0,0,.401,half,0,80);
        sleeve(lens,inset,.255,.21,.058,0,0,.409,half,0,80);
        sleeve(lens,iris,.213,.128,.019,0,0,.414,half,0,80);
        cyl(lens,pupil,.132,.017,0,0,.413,64,half);
        const dome=mesh(lens,reuse('glass43',()=>new T.SphereGeometry(.215,64,28,0,2*pi,0,half)),
          coating,0,0,.424,half);
        dome.scale.y=.43;
        mesh(lens,reuse('lensLight43',()=>new T.TorusGeometry(.166,.004,8,36,.85)),
          glint,0,0,.484,0,0,1.78);
      }
      target(2,four,'Four labeled leads',-.91,-.028,.211);
    }else{
      target(1,four,'Rear lead',.55,delta(1)+.198,.02);
      target(2,four,'Driver side',.55,delta(2)+.198,.02);
    }
    const direction=null;
    const mismatch=null;
    // A separate tagging example shows one continuous, disconnected extension.
    // Keep the plug faces turned away: these silhouettes establish no pinout,
    // physical keying, cable length or color-to-channel assignment.
    let tagging=null;
    if(!showKit){
      const demo=group(stage);
      demo.name='Tag both ends of a disconnected camera lead';
      const example=pick(group(demo),'Disconnected camera extension example');
      wire(example,jacket,.061,[[-2.26,.49,.045],[-1.72,.49,.045],[-1.19,.48,.045],[-.81,.12,.035],
        [-.42,-.36,.02],[0,-.49,.005],[.42,-.36,.02],[.81,.12,.035],[1.19,.48,.045],[1.72,.49,.045],[2.26,.49,.045]],72);
      for(const s of [-1,1]){
        const end=group(example,s*2.05,.49,.045,0,0,s*half);
        mesh(end,reuse('loose-label-boot',()=>turnedGeo([[.066,-.17],[.068,-.13],[.102,-.055],[.117,.025],[.117,.17],[.105,.184],[0,.184]],40)),boot);
        for(let j=0;j<3;j++)sleeve(end,jacket,.078+.007*j,.062,.014,0,-.124+.028*j,0);
      }
      const heading=null;
      if(heading)heading.userData.pickIgnore=true;
      const flags=[-1,1].map((s,i)=>{
        const anchor=pick(group(demo,s*1.51,.49,.045),i?'LEFT tag at second end':'LEFT tag at first end');
        const front=group(anchor,0,0,.073);
        const rear=group(anchor,0,0,-.072);
        const loop=sleeve(anchor,paper,.077,.063,.73,0,0,0,0,half,32);
        box(front,paper,.88,.61,.014,0,.301,0,.037);
        box(rear,paper,.88,.61,.014,0,-.301,0,.037);
        const word=(ctx,W,H)=>{
          ctx.fillStyle='#e9e4d4';ctx.fillRect(0,0,W,H);
          ctx.fillStyle='#23262a';ctx.font='bold 104px Arial, sans-serif';
          ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('LEFT',W/2,H*.53,W*.85);
        };
        decal(front,.808,.46,word,0,.324,.010,0,0,0,{roughness:.86,metalness:0},384);
        const reversePrint=decal(rear,.808,.46,word,0,-.324,.010,0,0,pi,{roughness:.86,metalness:0},384);
        return {anchor,rear,loop,reversePrint};
      });
      demo.visible=false;
      tagging=progress=>{
        demo.visible=Number.isFinite(progress);
        four.visible=!demo.visible;
        if(!demo.visible)return;
        for(const [i,{anchor,rear,loop,reversePrint}] of flags.entries()){
          const start=i*.43;
          const seated=soften(progress,start+.07,start+.21);
          const closed=soften(progress,start+.22,start+.38);
          anchor.position.y=.49+.92*(1-seated);
          anchor.position.z=.045+.35*(1-seated);
          anchor.rotation.y=(i?-.14:.14)*(1-seated);
          rear.rotation.x=pi*closed;
          loop.visible=closed>.92;
          if(reversePrint)reversePrint.visible=loop.visible;
        }
      };
      labelCue=(cue,partProgress,spoken)=>seek((cue+partProgress)/5,false,spoken,cue===3?partProgress:undefined);
    }
    pose=(t,inspect,labelProgress)=>{
      const u=soften(t,.06,.96);
      stage.rotation.set(.041,.103-.196*u,0);
      inventory.rotation.y=.144-.237*u;
      inventory.position.x=1.76+(inspect?.19:0)*(u-.5);
      if(showKit)return;
      tagging(labelProgress);
      const names=at(3.45,4.1)*(1-at(10.1,10.9)), sides=at(10.4,11.1)*(1-at(16.7,17.4));
      const ends=inspect?1:at(17.0,17.75)*(1-at(24.2,25));
      branchFlags.forEach((flag,i)=>flag.set(inspect?0:Math.max(i<2?names:sides,ends*.72)));
      matchingFlags.forEach(flag=>grow(flag,ends));
      grow(direction,inspect?1:sides);
      grow(mismatch,inspect?0:at(24.65,25.35));
    };
  } else if (id==='antenna') {
    // Compare fastening mechanisms without assigning either connector to a vehicle service.
    const a=pick(group(stage,-1.398,0,0),'Push-in antenna fitting example'), b=pick(group(stage,1.398,0,0),'Threaded antenna fitting example');
    stage.scale.setScalar(.788);
    for(const [k,p] of [a,b].entries()) {
      const sign=k===0?-1:1;
      wire(p,rubber,.115,[[0,-.47,0],[0,-.961,0],[.222*sign,-1.252,0],[1.068*sign,-1.33,.03]]);
      boot(p,0,-.626,0,1.534);
      cyl(p,ink,.34,.667,0,-.165,0);
      for(let i=0;i<5;i++) cyl(p,slate,.361,.052,0,-.413+i*.11,0);
      cyl(p,k?gold:bright,.345,.13,0,.188,0);
    }
    cyl(a,steel,.272,.969,0,.693,0);
    for(const y of [.33,.83,.953]) cyl(a,gun,.275,.034,0,y,0);
    cyl(a,ivory,.191,.066,0,1.187,0);
    cyl(a,bright,.088,.361,0,1.38,0,32,0,0,0,.094);
    cyl(a,gun,.088,.065,0,1.579,0,32,0,0,0,.088);
    sleeve(b,gold,.413,.253,.481,0,.511,0,0,0,6);
    cyl(b,gold,.25,.91,0,.788,0);
    cyl(b,brass,.292,.084,0,.318,0);
    sleeve(b,gold,.251,.199,.125,0,1.289,0);
    cyl(b,ivory,.192,.072,0,1.263,0);
    cyl(b,gold,.062,.155,0,1.349,0);
    knurl(a,gun,.343,.094,2,32,0,.182,0);
    sleeve(b,brass,.373,.334,.073,0,.243,0);
    const screw=[];
    for(let i=0;i<=120;i++) screw.push([.266*Math.cos(i*pi/10),.781+.084*i/20,.266*Math.sin(i*pi/10)]);
    wire(b,gold,.034,screw,155);
    // Upper sockets have an open bore. The coupling turns independently of either cable.
    const push=pick(group(stage,a.position.x,0,0),'Push-in socket example'), threaded=pick(group(stage,b.position.x,0,0),'Threaded socket example');
    sleeve(push,gun,.359,.284,1.005,0,.501,0);
    sleeve(push,bright,.389,.289,.161,0,.099,0);
    cyl(push,ink,.427,.206,0,1.086,0);
    cyl(push,steel,.293,.049,0,1.211,0);
    knurl(push,satin,.359,.238,5,44,0,.686,0);
    for(const y of [.544,.833]) sleeve(push,bezel,.369,.351,.033,0,y,0);
    const collar=group(threaded); pick(collar,'Threaded coupling collar example');
    sleeve(collar,gold,.472,.355,.691,0,.346,0,0,0,6);
    box(collar,ink,.082,.441,.026,.205,.352,.355,.011,0,pi/6);
    for(const y of [.034,.656]) sleeve(collar,brass,.481,.394,.043,0,y,0,0,0,6);
    knurl(threaded,gun,.319,.128,3,30,0,.779,0);
    cyl(threaded,gun,.32,.19,0,.785,0);
    sleeve(threaded,brass,.381,.312,.069,0,.716,0);
    cyl(threaded,ink,.426,.223,0,.962,0);
    for(const [k,g] of [push,threaded].entries()) {
      const y=k?1.07:1.209;
      cyl(g,rubber,.238,.292,0,y+.116,0);
      for(let i=0;i<3;i++) cyl(g,slate,.248,.043,0,y+.047+i*.081,0);
    }
    card(stage,['PUSH-IN','EXAMPLE'],1.54,.49,-1.398,-1.196,.597);
    card(stage,['THREADED','EXAMPLE'],1.66,.49,1.398,-1.196,.597);
    target(1,a,'Push-in example',0,.195,.345);
    target(2,push,'Mating sleeve',0,.498,.359);
    // Keep the examples physically separate throughout narration and inspection.
    const pair=group(root), leadSet=group(root), leadRow=group(leadSet,0,-.12,0);
    pair.add(stage);
    const keyMark=halo(a,.89,.68,0,.96,.32);
    const sleeveMark=halo(threaded,.99,.80,0,.49,.49);
    const labelRow=card(stage,['EXAMPLE FASTENERS','VERIFY KEY AND AMPLIFIER POWER'],3.2,.47,0,-1.88,.58,768);
    const gps=pick(group(leadRow,-1.21,.05,0,.04,-.24),'GPS antenna example'), mic=pick(group(leadRow,1.26,.05,0,.04,-.28),'External microphone example');
    const coax=plastic(0x22272a,.61);
    box(gps,ink,1.19,.993,.285,0,.65,0,.147);
    box(gps,dark,1.07,.875,.098,0,.65,.151,.13);
    wire(gps,coax,.046,[[0,.17,-.04],[0,-.16,-.04],[-.15,-.55,.07],[-.63,-.72,.1]],32);
    cyl(gps,satin,.13,.26,-.73,-.72,.1,32,0,0,half);
    cyl(mic,dark,.246,.418,0,.59,0,40,0,0,half);
    sleeve(mic,slate,.247,.197,.123,.168,.59,0,0,half,48);
    cyl(mic,seam,.198,.022,.235,.59,0,40,0,half);
    for(let i=0;i<5;i++)box(mic,gun,.018,.022,.235,.25,.49+i*.048,.01,.006);
    box(mic,ink,.43,.12,.355,0,.345,-.02,.053);
    wire(mic,coax,.044,[[-.22,.59,0],[-.56,.55,-.018],[-.61,.06,.067],[-.39,-.51,.128],[-.67,-.69,.14]],40);
    cyl(mic,satin,.085,.24,-.78,-.68,.14,32,0,0,half);
    card(gps,['GPS ANTENNA','EXAMPLE'],1.67,.49,-.01,-1.05,.12,512);
    card(mic,['COMPATIBLE MIC','EXAMPLE'],1.67,.49,-.01,-1.05,.12,512);
    const safeLead=card(leadRow,['KEEP LEADS CLEAR OF AIRBAG PATHS'],3.4,.34,0,-1.59,.22,768);
    batchRigid(leadSet);
    target(3,gps,'GPS antenna example',0,.65,.22);
    pose=(t,inspect)=>{
      const swap=inspect?soften(t,.48,.75):Number(t>=.60);
      changeSubject(pair,1-swap,-1);
      changeSubject(leadSet,swap,1);
      a.position.y=-.67;b.position.y=-.67;
      push.position.y=1.01;threaded.position.y=1.06;
      const compare=inspect?t:at(10.9,11.8);
      collar.rotation.y=-.27*compare;
      stage.rotation.set(.09,.12-.31*compare,0);
      stage.position.y=-.07;
      keyMark.set(inspect?0:at(3.5,4.04)*(1-at(10.8,11.5)));
      sleeveMark.set(inspect?0:at(10.87,11.6)*(1-at(17,17.6)));
      grow(labelRow,inspect?1:at(10.9,11.7));
      grow(safeLead,inspect?1:at(22.4,23));
    };
  } else if (id==='usb'||id==='function') {
    const tips=[],ports=[];
    stage.scale.setScalar(.849);
    let clip;
    for(let i=0;i<3;i++){
      // Preserve the A, C and mic component indices. The dashboard numbers
      // the sockets in the opposite order, with USB-C 1 on the left.
      const lane=i===2?1:-i;
      const x=lane*1.878;
      const p=pick(group(stage,x,.191,0),['USB-A lead example','USB-C lead example','External microphone example'][i]);
      tips.push(p);
      wire(p,rubber,.092,[[0,-.557,0],[0,-1.113,0],[.226*lane,-1.57,0],[.659*lane+.189,-1.91,.031]]);
      boot(p,0,-.742,0,1.34);
      if(i<2) {
        box(p,ink,i?.677:.954,.965,.476,0,-.094,0,.105);
        box(p,dark,i?.662:.928,.1,.469,0,-.38,0,.044);
        if(!i){
          // Through-cut shell windows with the insulator kept behind them.
          const shell=new T.Shape();
          shell.moveTo(-.368,.357); shell.lineTo(.368,.357);
          shell.lineTo(.368,1.041); shell.lineTo(-.368,1.041);shell.closePath();
          for(const s of [-1,1]) {
            const slot=new T.Path(),cx=.167*s;
            slot.moveTo(cx-.067,.701);slot.lineTo(cx-.067,.813);
            slot.lineTo(cx+.067,.813);slot.lineTo(cx+.067,.701);slot.closePath();
            shell.holes.push(slot);
            box(p,satin,.025,.704,.279,.367*s,.701,0,.01);
          }
          const stamped=new T.ExtrudeGeometry(shell,{depth:.015,bevelThickness:.005,bevelSize:.007,bevelSegments:2});
          for(const s of [-1,1]) mesh(p,stamped,satin,0,0,s*.135,0,s<0?pi:0);
          box(p,ink,.693,.486,.073,0,.784,-.088,.017);
          box(p,white,.643,.515,.061,0,.786,-.031,.012);
        } else {
          box(p,steel,.499,.551,.229,0,.615,0,.106);
          box(p,ink,.428,.059,.154,0,.873,0,.029);
          box(p,dark,.341,.026,.057,0,.896,0,.011);
        }
        for(const s of [-1,1]) {
          box(p,dark,.043,.576,.331,(i?.335:.472)*s,-.021,0,.019);
          for(let j=0;j<4;j++) box(p,i?ink:slate,.029,.04,.261,(i?.355:.492)*s,.1-.095*j,0,.014);
        }
        box(p,gun,i?.586:.847,.051,.395,0,.387,0,.021);
        text(p,i?'C':'A',.338,.327,0,.019,.249,null,frost);
        const port=pick(group(stage,x,0,0),i?'Front USB-C port 1':'Front USB-A port 2');
        const h=i?.592:.752;
        ports.push(port);
        socketWalls(port,dark,i?.839:1.093,h,.562,.099);
        const trim=group(port,0,.064-h/2,0);
        socketWalls(trim,steel,i?.872:1.123,.12,.601,.116,.018);
        box(port,ink,i?.877:1.133,.133,.59,0,h*.5,0,.051);
        box(port,white,.369,.057,.033,0,.122,.287,.016);
        for(const s of [-1,1]){
          box(port,slate,.16,h*.64,.558,(i?.377:.501)*s,.055,0,.036);
          box(port,seam,.186,.068,.038,(i?.25:.376)*s,-.098,.281,.018);
        }
      } else {
        cyl(p,gun,.219,.65,0,-.168,0);
        box(p,dark,.392,.683,.216,0,-.071,-.265,.065);
        clip=group(p,.036,.043,-.402); pick(clip,'Microphone clip');
        box(clip,ink,.133,.717,.142,0,-.237,-.095,.041);
        cyl(clip,steel,.069,.253,0,0,0,24,0,0,half);
        cyl(p,gun,.233,.074,0,.112,0);
        const foam=mesh(p,new T.SphereGeometry(.391,36,24),rubber,0,.598,0);
        foam.scale.y=1.331;
        sleeve(p,seam,.248,.218,.043,0,.074,0);
        knurl(p,bezel,.219,.243,6,29,0,-.063,0);
        for(const s of [-1,1]) cyl(clip,satin,.044,.04,.14*s,0,0,20,0,0,half);
        for(let j=0;j<4;j++) box(clip,dark,.135,.022,.075,0,-.428-j*.042,-.064,.01);
        for(let j=0;j<3;j++) cyl(p,ink,.23,.041,0,-.347+.069*j,0);
      }
    }
    // The car's front console panel (owner's manual p.167): USB-C "1",
    // USB-A "2" and a 3.5 mm AUX jack, with the 12 V outlet and its grey
    // flip cap beside them. Only these front ports carry data.
    const panel=group(stage,-.939,1.641,0); pick(panel,'Front USB and AUX panel');
    box(panel,ink,5.5,.463,1.028,.8,0,0,.108);
    box(panel,seam,5.3,.29,.072,.8,0,.517,.032);
    for(const x of [-1.75,3.36]) fastener(panel,x,0,.561);
    const usbPrint=n=>(ctx,W,H)=>{
      const y=H/2, x0=W*.12;
      ctx.fillStyle=ctx.strokeStyle='#d6d9dc'; ctx.lineWidth=5; ctx.lineCap='round';
      ctx.beginPath(); ctx.arc(x0,y,9,0,2*pi); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x0,y); ctx.lineTo(x0+150,y); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x0+170,y); ctx.lineTo(x0+148,y-12); ctx.lineTo(x0+148,y+12); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x0+34,y); ctx.lineTo(x0+56,y-28); ctx.lineTo(x0+86,y-28); ctx.stroke();
      ctx.fillRect(x0+82,y-37,16,16);
      ctx.beginPath(); ctx.moveTo(x0+52,y); ctx.lineTo(x0+74,y+26); ctx.lineTo(x0+104,y+26); ctx.stroke();
      ctx.beginPath(); ctx.arc(x0+110,y+26,9,0,2*pi); ctx.fill();
      ctx.font='bold 88px Arial, sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
      ctx.fillText(n,W*.82,y+5);
    };
    decal(panel,.98,.27,usbPrint('1'),-.939,0,.556,0,0,0,{roughness:.5,metalness:0});
    decal(panel,.98,.27,usbPrint('2'),.939,0,.556,0,0,0,{roughness:.5,metalness:0});
    const aux=pick(group(panel),'AUX input, if fitted');
    sleeve(aux,satin,.115,.062,.05,2.05,0,.555,half,0,32);
    cyl(aux,seam,.064,.02,2.05,0,.56,24,half);
    decal(panel,.42,.2,(ctx,W,H)=>{
      ctx.fillStyle='#d6d9dc'; ctx.font='bold 70px Arial, sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
      ctx.fillText('AUX',W/2,H/2+4,W-8);
    },1.62,0,.556,0,0,0,{roughness:.5,metalness:0});
    const outlet=pick(group(panel),'12 V outlet cover');
    cyl(outlet,gun,.2,.09,2.85,0,.565,40,half);
    cyl(outlet,slate,.16,.03,2.85,0,.615,40,half);
    box(outlet,gun,.12,.08,.1,2.85,.2,.56,.02);
    text(stage,'TEST USB DATA',2.056,.443,-.943,-1.142,.542,sea);
    text(stage,'MIC',.994,.438,1.899,-1.142,.548);
    if(id==='usb'){
      target(1,tips[1],'Factory USB-C · verify data',0,.318,.241);
      target(2,tips[2],'External microphone',0,.598,.391);
      target(3,tips[1],'Cable strain relief',0,-.76,.171);
    } else {
      target(1,tips[2],'Mic for call test',0,.598,.391);
      target(2,tips[1],'Test front USB-C data',0,.323,.24);
    }
    // Function test, lines 2 to 4 (the cabin covers lines 1 and 5): the
    // spoken checklist, wireless off, wired data straight at the Joying
    // lead, then the front ports, then shutdown with the driver's door open.
    let extra=null;
    if(id==='function'){
      const core=group(root), alt=group(root);
      core.add(stage);
      const list=group(alt), last=group(alt);
      const checks=[['warning','WARNING LIGHTS'],['speaker','SOUND · EACH CORNER'],['radio','AM / FM'],['nav','NAVIGATION'],
        ['wheel','STEERING KEYS'],['voice','VOICE'],['phone','CALLS']];
      const tiles=checks.map(([kind,cap],k)=>tile(list,kind,cap,k<4?(k-1.5)*1.25:(k-5)*1.25,k<4?.72:-.74,0,.95));
      const times=[12.8,18.7,20.7,21.6,22.4,23.8,24.5];
      const offs=[tile(list,'mobile-off','PROJECTION OFF',-1.75,.05,0,1.05),tile(list,'bt-off','BLUETOOTH AUDIO OFF',-.45,.05,0,1.05)];
      pick(offs[0],'Projection off');pick(offs[1],'Bluetooth audio off');
      const joy=group(list,1.2,.05,0);pick(joy,'Joying USB direct test');
      box(joy,ink,.62,.5,.42,0,-.1,0,.06);
      box(joy,rubber,.5,.2,.3,0,.08,0,.02);
      wire(joy,rubber,.07,[[0,-.35,0],[0,-.8,0],[.2,-1.2,.05]],12);
      box(joy,dark,.54,.6,.32,0,.62,0,.06);
      box(joy,satin,.44,.26,.2,0,.24,0,.02);
      wire(joy,rubber,.07,[[0,.92,0],[0,1.3,0],[-.2,1.6,.05]],12);
      card(joy,['JOYING USB','DIRECT TEST'],1.1,.42,.95,-.3,.25);
      const ends=[['park','IN PARK'],['power','SWITCH OFF'],['door','DRIVER DOOR OPEN'],['shutdown','COMPARE SHUTDOWN']];
      const finals=ends.map(([kind,cap],k)=>tile(last,kind,cap,(k-1.5)*1.3,.05,0,1));
      // v25: IN PARK arrives with line 4 (39.8 s) so the bench is never empty.
      const finalTimes=[40.2,41.9,42.9,44.4];
      finals.forEach((tile,i)=>pick(tile,['Park','Switch off','Driver door open','Shutdown comparison'][i]));
      batchRigid(alt);
      target(1,tiles[0],'Warning lights',0,.1,.1);
      target(3,finals[2],'Driver door open',0,.1,.1);
      const usbMark=targets.get(2), joyMark={parent:joy,label:'Wired data at Joying',local:new T.Vector3(0,.3,.25)};
      extra=(t,inspect)=>{
        alt.visible=!inspect;
        if(inspect){ changeSubject(core,1,1); return; }
        const a=at(12.6,13.3)*(1-at(31.2,31.8)), b=at(39.8,40.5)*(1-at(48.9,49.6));
        changeSubject(core,1-Math.max(a,b),1);
        changeSubject(list,a,-1); changeSubject(last,b,-1);
        const later=1-at(25,25.5);
        tiles.forEach((g,k)=>grow(g,at(times[k],times[k]+.45)*later));
        grow(offs[0],at(24.9,25.37)); grow(offs[1],at(26.8,27.3)); grow(joy,at(29.6,30.3));
        finals.forEach((g,k)=>grow(g,at(finalTimes[k],finalTimes[k]+.45)));
        targets.set(2,seconds<31.5?joyMark:usbMark);
      };
    }
    pose=(t,inspect)=>{
      extra?.(t,inspect);
      stage.rotation.set(.147,inspect?.019:.158-.125*t,0);
      stage.position.y=.072;
      panel.visible=!inspect;
      tips.forEach((p,i)=>{
        if(i===2){
          const open=inspect?sweep(t):Math.sin(pi*(talking()?(id==='function'?at(21,25.2):at(15.2,20.8)):soften(t,.41,.59)));
          clip.rotation.x=.069+.453*open;
          p.rotation.y=-.568-.447*open;
          p.position.y=.205;
          return;
        }
        const order=1-i;
        const demo=soften(t,.045+order*.39,.482+order*.39);
        const out=inspect?sweep(t):talking()?(id==='function'?
          1-at(32+1.1*order,32.9+1.1*order)+at(36.2+.9*order,37+.9*order):
          1-at(4.85+order*2.89,7.46+order*2.89)):id==='function'?1-Math.sin(pi*demo):1-demo;
        const travel=i?.964:1.127;
        ports[i].position.y=.401+(i?.702:.785)+(inspect?(travel-.513)*out:0);
        p.position.y=ports[i].position.y-(i?.702:.785)-travel*out;
      });
    };
  } else if (['tools','tool-socket','tool-torque'].includes(id)) {
    const torque=id==='tool-torque';
    // Lay a tool built on its drive axis (handle +Y, drive -Z) in the scene.
    const lay=(parent,x,y,z,handle,drive)=>{
      const g=group(parent,x,y,z);
      const H=new T.Vector3(...handle).normalize(), D=new T.Vector3(...drive).normalize().negate();
      const X=new T.Vector3().crossVectors(H,D).normalize();
      H.crossVectors(D,X);
      g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,H,D));
      return g;
    };
    if(torque) {
      // The setting is a separate guide label so it reads on a narrow phone.
      const holder=group(stage,0,.42,0,0,0,.14);
      const wrench=lay(holder,-2.55,0,0,[1,0,0],[0,-1,0]);
      wrench.scale.setScalar(1.72);
      torqueWrench(wrench,2.75,half,false);
      const socket=group(holder,-2.55,0,0,pi); pick(socket,'Drive socket');
      socket.scale.setScalar(.9);
      driveSocket(socket,true);
      target(1,wrench,'Wrench scale',.115,1.81,0);
      target(2,wrench,'Wrench scale',.115,1.81,0);
      target(3,wrench,'Scale pointer',.12,2.15,0);
      const setting=group(stage);
      setting.userData.pickIgnore=true;
      text(setting,'44 in-lb · 5 N·m',2.54,.43,1.06,-.95,.44,sea);
      const leader=wire(setting,mint,.012,[[.56,.47,.225],[.66,.16,.32],[.84,-.68,.44]],8);
      leader.castShadow=false;
      pose=(t,inspect)=>{
        const separation=inspect?sweep(t):1-soften(t,.123,.779);
        const focus=inspect?.566:t;
        socket.position.y=-.176-1.1*separation;
        const readScale=!inspect?soften(t,.402,.444)*(1-soften(t,.564,.599)):0;
        setting.visible=readScale>.15;
        stage.rotation.set(.3-.2*soften(focus,.088,.899)-.11*readScale,-.22+.3*focus,0);
        stage.scale.setScalar(1+.14*readScale);
        stage.position.set(-.08*readScale,.2,0);
      };
    } else {
      // Ratchet, extension and a 10 mm socket on one drive line, with an
      // example 10 mm flange bolt for the fit check. Drive sizes match.
      const line=group(stage,0,0,0,0,0,.24), set=group(line);
      const wrench=lay(set,-2.25,0,0,[0,-1,.8],[1,0,0]);
      wrench.scale.setScalar(1.65);
      let reverseLever;
      ratchet(wrench,1.5,lever=>{reverseLever=lever;});
      const ext=pick(group(set,0,0,0,0,0,-half),'Socket extension'), socket=pick(group(set,0,0,0,0,0,-half),'10 mm socket');
      driveSocket(socket,true);
      squareReceiver(ext,.32,.409,.174);
      knurl(ext,satin,.329,.226,5,46,0,.219,0);
      for(const y of [.084,.355]) sleeve(ext,bezel,.332,.311,.018,0,y,0,0,0,64);
      cyl(ext,steel,.177,.13,0,.493,0,60,0,0,0,.319);
      cyl(ext,bright,.177,.901,0,.953,0,60);
      for(const y of [.595,1.323]) sleeve(ext,gun,.18,.17,.015,0,y,0,0,0,64);
      cyl(ext,steel,.237,.084,0,1.415,0,60,0,0,0,.177);
      cyl(ext,steel,.237,.093,0,1.498,0,60);
      tang(ext,1.544);
      band(ext,.179,.616,(ctx,W,H)=>{
        ctx.translate(W/2,H/2); ctx.rotate(-half);
        ctx.fillStyle='#26292d'; ctx.font='bold 28px Arial, sans-serif';
        ctx.textAlign='center'; ctx.textBaseline='middle';
        ctx.fillText('1/4″ DRIVE',0,1,H*.94);
      },.955,-.91,1.82,{roughness:.49,metalness:.24},768);
      // Example flange bolt: hex head toward the socket, threads beyond.
      const bolt=group(line,1.425,0,0,0,0,-half); pick(bolt,'Example flange bolt');
      cyl(bolt,zinc,.25/Math.cos(pi/6),.244,0,.122,0,6,0,pi/6);
      cyl(bolt,zinc,.36,.053,0,.268,0,64);
      cyl(bolt,satin,.13,.75,0,.67,0,40);
      const helix=[];
      for(let i=0;i<=280;i++){const a=-i*pi/10; helix.push([.134*Math.cos(a),.322+.7*i/280,.134*Math.sin(a)]);}
      wire(bolt,satin,.016,helix,280);
      const legend=group(stage);
      const socketLesson=id==='tool-socket';
      text(legend,socketLesson?'10 mm SOCKET':'10 mm',socketLesson?2.056:1.168,.441,0,0,.53,sea);
      legend.legendMaterial=legend.children[0]?.material;
      target(1,socket,'10 mm socket',.41,.62,0);
      if(id==='tool-socket'){
        pick(reverseLever,'Ratchet direction lever');
        target(1,reverseLever,'Ratchet direction lever',0,.12,.022);
        target(2,ext,'Square drive',.157,1.727,0);
        target(3,socket,'Socket joint',.41,.1,0);
      }
      if(id==='tools'){
        // The other items named in step 7: a nylon trim tool, a flashlight
        // and matching driver bits in a holder.
        const nylon=plastic(0xe1782f,.62);
        const lever=group(stage,-.25,-1.75,.25,0,0,.06); pick(lever,'Plastic trim lever');
        profile(lever,nylon,[[-1.05,-.12],[.55,-.15],[.95,-.05],[1.05,0],[.95,.05],[.55,.15],[-1.05,.12],[-1.12,0]],.09,.03);
        for(let i=0;i<6;i++) box(lever,nylon,.03,.2,.12,-.85+.11*i,0,.02,.01);
        flashlight(stage,1.55,-1.0,.2,0,0,.08);
        const bits=group(stage,3.0,-1.62,0); pick(bits,'Driver bit holder');
        box(bits,ink,.9,.28,.36,0,0,0,.06);
        for(let i=0;i<4;i++){
          const x=-.3+.2*i;
          sleeve(bits,slate,.087,.063,.058,x,.136,0);
          if(i<2) crossBit(bits,x,.111).scale.setScalar(.48+.038*i);
          else {
            cyl(bits,satin,.07,.284,x,.242,0,6);
            cyl(bits,steel,.046,.093,x,.407,0,20,0,0,0,.062);
            const w=i===2?.055:.069;
            profile(bits,gun,[[-.036,.434],[.036,.434],[w,.556],[-w,.556]],.019,.004,x,0,0);
          }
        }
      }
      pose=(t,inspect)=>{
        // Silent and spoken previews share one sequence: parts apart, the
        // drive joints seat, then the socket reaches the example bolt head.
        const join=inspect?1-sweep(t):soften(t,.36,.6);
        const reach=inspect?0:soften(t,.62,.76)*(1-soften(t,.9,.985));
        // Both joints slide along the drive line, including the exploded view.
        // At full reach the socket rim stops at the example bolt's flange.
        const travel=bolt.position.x+.241-(-.51+.941);
        set.position.set(travel*reach,0,0);
        line.position.set(-.3,1.0,0);
        ext.position.set(-2.06+.41*(1-join),0,0);
        socket.position.set(-.51+.85*(1-join),0,0);
        const focus=inspect?.351:t;
        const seeLever=socketLesson&&!inspect?soften(t,.20,.237)*(1-soften(t,.361,.399)):0;
        stage.rotation.set(.14+.12*focus,(inspect?.12:.18-.3*focus)+.96*seeLever,0);
        stage.position.set(id==='tools'?-.05:0,id==='tools'?.05:-.12,-.3);
        reverseLever.rotation.z=.34-.61*seeLever*soften(t,.262,.335);
        const legendFade=inspect?1:soften(t,.16,.24)*(1-soften(t,.56,.64))+soften(t,.84,.9);
        const fade=legendFade*(1-seeLever);
        legend.visible=fade>0;
        if(legend.legendMaterial) legend.legendMaterial.opacity=fade;
        // In the tool lesson the legend follows the socket, away from the bolt.
        const early=!inspect&&t<.72;
        const socketCenter=set.position.x+socket.position.x+.46;
        const lx=early&&!socketLesson?2.2:socketCenter;
        const ly=early?(socketLesson?socket.position.y+.88:.68):Math.min(socket.position.y,0)-.74;
        const c=Math.cos(.24), sn=Math.sin(.24);
        legend.position.set(-.3+lx*c-ly*sn,1.0+lx*sn+ly*c,.5);
      };
    }
  } else if (id==='tool-bits') {
    const nylon=plastic(0xe1782f,.62), nylonLight=plastic(0xf0a060,.6);
    const driver=group(stage,0,.732,0,0,0,-half); pick(driver,'Screwdriver handle');
    cyl(driver,red,.377,1.756,0,-1.57,0);
    knurl(driver,seam,.377,1.32,12,26,0,-1.57,0);
    for(const y of [-2.27,-.873]) sleeve(driver,ink,.39,.368,.059,0,y,0);
    cyl(driver,red,.412,.172,0,-.732,0);
    cyl(driver,red,.387,.168,0,-2.407,0);
    cyl(driver,ink,.332,.182,0,-2.523,0,28,0,0,0,.245);
    for(let i=0;i<10;i++) {
      const a=i*2*pi/10;
      box(driver,i%2?rubber:red,.127,1.294,.082,.358*Math.sin(a),-1.568,.358*Math.cos(a),.04,0,a);
    }
    cyl(driver,bright,.147,1.88,0,.201,0,6);
    // Broached hex bore, clocked to the bit flats. The back of the
    // insert seats against the shoulder instead of floating in a round tube.
    const collar=new T.Shape(), bore=new T.Path();
    collar.absarc(0,0,.205,0,2*pi,false);
    for(let i=0;i<=6;i++){
      const a=i*pi/3;
      bore[i?'lineTo':'moveTo'](.155*Math.sin(a),.155*Math.cos(a));
    }
    collar.holes.push(bore);
    mesh(driver,barrel(collar,.483,.007,.009,.18),bright,0,1.12,0,-half);
    sleeve(driver,gun,.223,.206,.109,0,1.494,0);
    knurl(driver,satin,.212,.238,5,26,0,1.299,0);
    sleeve(driver,ink,.226,.198,.039,0,1.547,0);
    // Fit a shoulder between the hex shank and the otherwise floating collar.
    cyl(driver,steel,.178,.075,0,1.126,0);
    const bit=crossBit(driver); pick(bit,'Phillips-style driver bit');
    const paddle=group(stage,0,-.561,0); pick(paddle,'Plastic trim lever');
    const trimBody=profile(paddle,nylon,[[-2.651,.301],[-2.192,.339],[-1.394,.206],[1.088,.227],[1.892,.303],[2.468,.303],[2.468,-.312],[1.826,-.312],[1.062,-.231],[-1.394,-.206],[-2.187,-.336],[-2.651,-.308],[-2.183,0]],.081,.046);
    // Taper both working ends, with a gentle offset behind the fork and
    // a thin rounded wedge on the opposite end. Keep the handle full depth.
    const trimPos=trimBody.geometry.attributes.position;
    for(let i=0;i<trimPos.count;i++){
      const x=trimPos.getX(i), fork=soften(-x,1.44,2.66), wedge=soften(x,1.79,2.5);
      trimPos.setZ(i,trimPos.getZ(i)*(1-.64*fork-.77*wedge)+.173*fork-.059*wedge);
    }
    trimBody.geometry.computeVertexNormals();
    box(paddle,nylonLight,2.271,.316,.051,0,0,.095,.025);
    target(1,paddle,'Plastic trim lever',1.788,0,.083);
    target(2,paddle,'Forked end',-2.198,.166,.084);
    target(3,bit,'Driver tip',0,.573,.091);
    for(let i=0;i<9;i++) box(paddle,nylon,.061,.264,.058,-.732+.178*i,0,.139,.026,0,0,-.187);
    pose=(t,inspect)=>{
      const focus=inspect?.386:soften(t,0,1);
      const out=inspect?sweep(t):1-soften(t,.183,.826);
      driver.rotation.y=.212*soften(focus,.1,.85);
      bit.position.y=1.203+1.035*out;
      driver.rotation.z=-half+.034*Math.sin(pi*focus);
      paddle.rotation.x=.216+.464*soften(focus,.33,.91);
      stage.rotation.set(.173,-.113+.253*focus,.124-.272*focus);
      stage.position.x=-.129;
    };
  } else if (id==='tool-safegear') {
    const {glasses,chocks}=protectiveGear(stage);
    // Light, a twist timer and the nonconductive boot with its restraint,
    // brought out as they are named.
    const items=[flashlight(stage,-2.9,.55,.2,0,.3,1.3),bootKit(stage,-.32,-1.62,.55,1.45)];
    const timer=group(stage,2.85,.62,.1,-.15,-.35); pick(timer,'Timer');
    items.push(timer);
    cyl(timer,ink,.46,.22,0,0,0,44,half);
    cyl(timer,white,.39,.04,0,0,.12,44,half);
    for(let i=0;i<12;i++) box(timer,dark,.024,i%3?.05:.09,.012,.33*Math.sin(i*pi/6),.33*Math.cos(i*pi/6),.145,.005,0,0,-i*pi/6);
    box(timer,ink,.06,.6,.05,0,0,.17,.02,0,0,-.9);
    cyl(timer,orange,.07,.06,0,0,.18,20,half);
    box(timer,ink,.36,.12,.28,0,-.5,-.04,.04);
    target(1,glasses,'Safety glasses',0,.45,.238);
    pose=(t,inspect)=>{
      const show=inspect?1:soften(t,.24,.34);
      for(const item of items){ item.visible=show>0; item.scale.setScalar(Math.max(.001,show)*(item.userData.size||1)); }
      // Packing layout only. A parked vehicle is never shown losing a chock.
      const rise=soften(t,.043,.642), spread=soften(t,.228,.934);
      stage.rotation.set(.098,inspect?.045:-.134+.421*soften(t,.011,.956),0);
      glasses.rotation.x=.107+.124*rise;
      glasses.rotation.y=-.145*Math.sin(pi*rise);
      chocks[0].rotation.y=.18*Math.sin(pi*spread);
      chocks[1].rotation.y=-chocks[0].rotation.y;
      glasses.position.y=.274+.66*rise;
      chocks.forEach((chock,i)=>{
        chock.position.x=(i?1:-1)*(.966+1.012*spread);
        chock.position.y=-1.326-.112*spread;
      });
    };
  } else if(id==='tool-measurekit'){
    const tapes=[], caseYellow=plastic(0xf0bd1c,.5), blade=plastic(0xf2d13c,.4,.2);
    for(const i of [0,1]){
      const p=pick(group(stage,i?1.769:-1.897,i?.613:-.679,i?-.188:.251,0,i?-.296:.163),'Metric tape measure');
      box(p,rubber,1.397,1.393,.728,0,0,0,.258);
      box(p,i?caseYellow:orange,1.223,1.22,.777,0,0,0,.209);
      cyl(p,ink,.461,.122,0,0,.403,44,half);
      text(p,'METRIC',.842,.257,0,0,.474,null,frost);
      box(p,ink,.471,.144,.475,0,.681,0,.061);
      const strip=group(p,i?-.672:.672,-.484,0,0,i?pi:0); pick(strip,'Metric measuring tape blade');
      const tape=group(strip);
      box(tape,blade,1,.256,.089,.5,0,0,.018);
      const print=group(strip);
      for(let j=0;j<30;j++) box(print,ink,.012,j%5?.081:.172,.101,.105*j+.059,j%5?.073:.031,0,0);
      batchRigid(print);
      const ticks=print.children[0].geometry;
      const hook=group(strip); pick(hook,'Measuring tape end hook');
      box(hook,steel,.092,.347,.284,0,-.057,0,.024);
      box(hook,satin,.256,.177,.028,-.118,0,.054,.011);
      for(const dx of [-.18,-.082])cyl(hook,gun,.031,.025,dx,0,.071,14,half);
      for(const side of [-1,1]){
        fastener(p,side*.389,.392,.397,.045);
        box(p,dark,.167,.058,.529,side*.268,-.676,0,.023);
      }
      for(let j=0;j<5;j++) box(p,slate,.033,.042,.376,-.137+.069*j,.758,0,.016);
      sleeve(p,gun,.502,.452,.041,0,0,.411,half);
      tapes.push({tape,hook,ticks});
    }
    // Named first: string, inspection mirror, cable labels and lens cloth.
    // Then chalk and removable tape for the temporary target layout.
    const twine=plastic(0xcdb98c,.86), cloth=plastic(0x4f6d8f,.95), chalk=plastic(0xf1efe8,.9),
          painter=plastic(0x3f86c9,.7), core=plastic(0xc8a46a,.8), mirror=plastic(0xdfe6ea,.05,.95);
    cloth.userData.felt=true;
    const first=[], later=[];
    const spool=group(stage,2.95,-1.15,.2,.25); pick(spool,'Measuring string'); first.push(spool);
    for(const y of [-.33,.33]) cyl(spool,ink,.34,.07,0,y,0,36);
    cyl(spool,twine,.27,.6,0,0,0,36);
    knurl(spool,twine,.272,.56,9,40,0,0,0);
    wire(spool,twine,.018,[[.27,.1,.05],[.5,-.05,.2],[.75,-.25,.1]],10);
    const scope=group(stage,-3.0,1.25,.1,.3,0,-.5); pick(scope,'Inspection mirror'); first.push(scope);
    cyl(scope,satin,.05,1.1,0,-.55,0,16);
    cyl(scope,bright,.035,.7,0,-1.35,0,16);
    cyl(scope,rubber,.08,.4,0,-1.85,0,20);
    cyl(scope,mirror,.27,.025,0,.3,0,40,.5);
    sleeve(scope,satin,.29,.26,.045,0,.3,0,.5,0,40);
    const wipe=group(stage,-.25,-1.85,.35,.2); pick(wipe,'Lens cloth'); first.push(wipe);
    box(wipe,cloth,1.1,.07,.82,0,0,0,.03);
    box(wipe,cloth,1.1,.07,.4,0,.07,-.2,.03);
    const sheet=group(stage,-3.05,-1.65,.3,.4); pick(sheet,'Cable identification labels'); first.push(sheet);
    box(sheet,white,1,.03,.7,0,0,0,.01);
    decal(sheet,.92,.62,(ctx,W,H)=>{
      ctx.fillStyle='#f4f4f1'; ctx.fillRect(0,0,W,H);
      for(let r=0;r<2;r++) for(let c=0;c<3;c++){
        ctx.fillStyle='#ffffff'; ctx.strokeStyle='#9aa1a8'; ctx.lineWidth=2;
        rounded(ctx,8+c*(W-16)/3,10+r*56,(W-16)/3-8,46,6); ctx.fill(); ctx.stroke();
      }
    },0,.02,0,-half,0,0,{roughness:.8,metalness:0});
    const sticks=group(stage,1.05,1.75,.2,.2,0,.3); pick(sticks,'Marking chalk'); later.push(sticks);
    for(const dz of [-.1,.1]) cyl(sticks,chalk,.06,.55,0,0,dz,16,0,0,half);
    const roll=group(stage,2.15,1.7,.1,.9); pick(roll,'Removable painter’s tape'); later.push(roll);
    sleeve(roll,painter,.4,.26,.24,0,0,0,0,0,40);
    sleeve(roll,core,.26,.22,.25,0,0,0,0,0,40);
    const card=group(stage,-.848,1.004,-.414,.051,-.204,.072); pick(card,'Opaque camera test card');
    box(card,slate,1.846,1.112,.045,0,0,0,.021);
    target(1,tapes[0].tape,'Metric tape',.523,0,.051);
    target(2,card,'Opaque card',-.542,.303,.025);
    target(3,tapes[0].hook,'Tape hook',0,-.059,.144);
    pose=(t,inspect)=>{
      tapes.forEach(({tape,hook,ticks},i)=>{
        const x=.111+(i?1.728:2.951)*soften(t,.05+i*.192,.738+i*.211);
        tape.scale.x=x; hook.position.x=x;
        const shown=Math.min(30,Math.max(0,Math.ceil((x-.095)/.105)));
        ticks.setDrawRange(0,shown*ticks.index.count/30);
      });
      for(const [list,a] of [[first,.2],[later,.42]]){
        const f=inspect?1:soften(t,a,a+.08);
        for(const item of list){ item.visible=f>0; item.scale.setScalar(Math.max(.001,f)); }
      }
      const focus=inspect?.353:soften(t,0,1);
      stage.rotation.set(.211,.201-.381*focus,.047);
    };
  } else if (id==='tool-holdtools') {
    const mount=group(stage,-1.235,-.266,0,.135); pick(mount,'Example camera mounting bracket');
    const pins=[];
    box(mount,gun,1.879,.157,1.191,0,-.653,0,.071);
    for(const s of [-1,1]){
      const wall=new T.Shape();
      wall.moveTo(-.421,-.648);
      wall.lineTo(.421,-.648); wall.lineTo(.421,.222);
      wall.quadraticCurveTo(.421,.395,.226,.395);
      wall.lineTo(-.226,.395); wall.quadraticCurveTo(-.421,.395,-.421,.222);
      wall.closePath();
      const bore=new T.Path();
      bore.absarc(0,.117,.096,0,2*pi,true);
      wall.holes.push(bore);
      const rail=new T.ExtrudeGeometry(wall,{depth:.096,bevelSize:.017,bevelThickness:.017,bevelSegments:3});
      rail.translate(0,0,-.048);
      mesh(mount,rail,steel,.72*s,0,0,0,half);
      const pin=group(mount,s*.786,.117,0); pick(pin,'Example bracket fastener');
      pins.push(pin);
      cyl(pin,gun,.198,.069,.032*s,0,0,32,0,0,half);
      cyl(pin,bright,.138,.131,.122*s,0,0,6,0,0,half);
      cyl(pin,steel,.069,.231,-.112*s,0,0,24,0,0,half);
      for(let i=0;i<4;i++) cyl(pin,gun,.076,.012,-(.062+i*.041)*s,0,0,24,0,0,half);
    }
    const camera=group(mount,0,.119,0); pick(camera,'Example camera housing');
    box(camera,dark,1.276,1.173,1.129,0,0,0,.191);
    cyl(camera,ink,.472,.374,0,0,.642,44,half);
    cyl(camera,gun,.436,.148,0,0,.837,44,half);
    cyl(camera,glass,.366,.097,0,0,.934,44,half);
    cyl(camera,ink,.255,.025,0,0,.986,44,half);
    cyl(camera,gun,.057,.018,-.141,.144,1.002,28,half);
    sleeve(camera,bezel,.48,.406,.031,0,0,.789,half);
    sleeve(camera,nickel,.411,.372,.031,0,0,.912,half);
    for(const s of [-1,1]){
      box(camera,ink,.031,.648,.636,.622*s,0,0,.014);
      sleeve(camera,satin,.124,.074,.046,.623*s,0,0,0,half);
    }
    const seal=group(stage,1.399,.201,0,half,.282); pick(seal,'Example rubber grommet');
    sleeve(seal,rubber,.662,.383,.579);
    for(const s of [-1,1]) sleeve(seal,ink,.804,.391,.218,0,s*.196,0);
    for(const y of [-.305,.305]) {
      sleeve(seal,rubber,.727,.689,.038,0,y,0);
      sleeve(seal,rubber,.561,.537,.021,0,y,0);
    }
    text(stage,'NO CUT YET',2.287,.495,.604,-1.29,.854,'#9e4024');
    // Illustrate the kind of paper template required without implying a kit pattern.
    decal(stage,2.5,1.9,(ctx,W,H)=>{
      ctx.fillStyle='#f3f1ea'; ctx.fillRect(0,0,W,H);
      ctx.strokeStyle='#2b3036'; ctx.lineWidth=2.5; ctx.setLineDash([9,7]);
      rounded(ctx,W*.2,H*.18,W*.6,H*.64,14); ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(W/2-16,H/2); ctx.lineTo(W/2+16,H/2); ctx.moveTo(W/2,H/2-16); ctx.lineTo(W/2,H/2+16); ctx.stroke();
      ctx.beginPath(); ctx.arc(W/2,H/2,10,0,2*pi); ctx.stroke();
      ctx.fillStyle='#2b3036'; ctx.font='bold 13px Arial, sans-serif'; ctx.textAlign='center'; ctx.fillText('EXAMPLE TEMPLATE',W/2,H*.12,W*.9);
    },-1.235,-.05,-.95,0,0,0,{roughness:.85,metalness:0});
    target(1,mount,'Example bracket',-.245,-.643,.591);
    target(2,seal,'Rubber grommet',.589,.309,0);
    target(3,camera,'Camera lens',0,0,.997);
    pose=(t,inspect)=>{
      const phase=inspect?t:1-t;
      const turn=soften(phase,.033,.33), remove=soften(phase,.322,.513);
      for(const [i,pin] of pins.entries()) {
        const sign=i?1:-1;
        pin.position.x=sign*(.786+.237*turn+.401*remove);
        pin.rotation.x=sign*turn*2.57*pi;
      }
      const focus=inspect?.453:soften(t,0,1);
      stage.rotation.set(.094,.102-.132*focus,.013);
      seal.rotation.y=.681-.894*soften(focus,.08,.84);
      camera.position.y=.117+1.133*soften(phase,.515,.954);
      camera.rotation.y=.215*soften(phase,.844,.979);
      camera.rotation.x=-.05+.094*soften(focus,.247,.88);
    };
  } else {
    throw new RangeError('No workbench model for ' + id);
  }
  // Reuse rigid assets for related lessons. No hole pattern or in-car routing
  // is inferred from a workbench example.
  function protectiveGear(stage) {
    const glasses=group(stage,0,.693,0,.115); pick(glasses,'Safety glasses');
    const clear=new T.MeshPhysicalMaterial({color:0xebeff0,roughness:.11,transparent:true,opacity:.23,depthWrite:false,clearcoat:.54,side:T.DoubleSide});
    const chocks=[];
    for(const s of [-1,1]){
      const lens=group(glasses,s*.874,0,0,0,s*.188);
      box(lens,clear,1.582,.919,.134,0,0,0,.065);
      box(lens,ink,1.753,.131,.232,0,.469,0,.058);
      box(lens,slate,.16,.588,.174,s*.789,.204,0,.062);
      wire(lens,ink,.076,[[s*.769,.332,0],[s*.785,.356,-.391],[s*.965,.302,-.979]]);
      wire(lens,ink,.092,[[s*.946,.308,-.936],[s*1.074,.083,-1.717],[s*1.19,-.301,-1.974]]);
      fastener(lens,s*.788,.309,.091,.049);
      const edge=s*.711;
      wire(lens,slate,.019,[[.717*s,.275,.051],[.773*s,-.235,.053],
        [edge,-.407,.052],[.41*s,-.451,.054],[-.58*s,-.451,.055],[-.741*s,-.391,.041]],22);
      box(lens,slate,1.346,.042,.201,0,.466,.024,.019);
      const c=pick(group(stage,1.17*s,-1.468,0),'Wheel chock');
      chocks.push(c);
      profile(c,rubber,[[-.874,0],[.869,0],[.869,1.037],[.532,1.011],[-.043,.478],[-.836,.211]],.847,.044);
      profile(c,plastic(0xd18a3e,.67),[[-.591,.111],[.708,.111],[.708,.866],[.568,.866],[.04,.366],[-.571,.166]],.033,.011,0,0,.471);
      for(let i=0;i<6;i++) box(c,seam,.174,.043,.858,-.684+i*.277,-.041,0,.021);
      for(let i=0;i<3;i++){
        const r=.054+i*.028;
        cyl(c,rubber,r,.046,.005+i*.244,.206+i*.07,.496,28,half);
        sleeve(c,dark,r+.014,r,.026,.005+i*.244,.206+i*.07,.506,half);
      }
      for(let i=0;i<5;i++) box(c,slate,.116,.114,.942,.483-i*.104,.986-i*.097,0,.038,0,0,.727);
    }
    box(glasses,dark,.413,.211,.143,0,.238,.136,.068);
    box(glasses,ink,.392,.148,.222,0,.46,.123,.067);

    return {glasses,chocks};
  }
  function display(parent) {
    const unit=pick(group(parent),'Example display and bezel');
    box(unit,gun,2.89,1.58,.81,0,0,-.38,.109);
    for(let i=0;i<9;i++) box(unit,ink,.108,1.23,.075,-1.08+i*.27,0,-.799,.029);
    box(unit,ink,3.65,2.06,.227,0,0,.074,.108);
    box(unit,bezel,3.661,2.067,.064,0,0,.157,.029);
    box(unit,seam,3.614,2.022,.093,0,0,.194,.045);
    box(unit,glass,3.331,1.811,.024,.064,0,.235,.012);
    for(const sign of [-1,1]){
      box(unit,dark,.098,1.267,.55,1.46*sign,0,-.353,.047);
      for(let i=0;i<4;i++)box(unit,seam,.194,.031,.076,1.192*sign,.789,-.27-.107*i,.013);
    }
    for(let i=0;i<4;i++)box(unit,steel,.079,.021,.011,-1.704,.668-i*.273,.244,.005);
    sleeve(unit,steel,.054,.036,.014,-1.704,-.636,.246,half,0,20);
    return unit;
  }
  // A smooth change of subject around a spoken beat. The rig stays fixed
  // during manual inspection so the two named endpoints remain unchanged.
  function changeSubject(p,amount,side) {
    p.visible=amount>.0001;
    p.scale.setScalar(Math.max(.0001,amount*(1.29-.29*amount)));
    p.position.set(side*4.25*(1-amount),-.17*(1-amount),-1.45*(1-amount));
    p.rotation.y=side*.53*(1-amount);
  }
  if(id==='tools'||id==='layout'||id==='computer'){
    const core=group(root);
    core.add(stage);
    const benchPose=pose;
    const alt=group(root);
    let choreography;
    if(id==='tools'){
      const pad=pick(group(alt),'Padded receiver support'),radio=display(pad);
      // Continuous padded cradle with a back stop and a retaining lip.
      box(pad,dark,4.72,.365,2.283,0,-1.41,-.234,.111);
      box(pad,foam,4.556,.204,2.17,0,-1.132,-.234,.091);
      box(pad,rubber,4.412,.236,.162,0,-.975,.736,.07);
      box(pad,foam,4.412,1.34,.246,0,-.462,-1.16,.087);
      for(const s of [-1,1]){
        box(pad,ink,.396,.705,1.869,2.019*s,-.87,-.19,.083);
        box(pad,foam,.383,.142,1.822,2.019*s,-.487,-.19,.062);
        for(const z of [-.961,.481])box(pad,seam,.68,.136,.512,1.782*s,-1.644,z,.067);
        for(let j=0;j<4;j++) box(pad,slate,.21,.052,.022,s*(1.988-j*.302),-1.417,.912,.01);
      }
      const gear=group(alt);
      const {glasses,chocks}=protectiveGear(gear);
      for(const s of [-1,1]){
        const tray=pick(group(gear,1.083*s,1.415,0,.48,0,.042*s),'Labeled fastener tray');
        const m=s===1?zinc:slate;
        box(tray,ink,1.82,.077,.92);
        for(const u of [-1,1]){
          box(tray,m,.094,.309,.914,.871*u,.111,0,.042);
          box(tray,m,1.827,.31,.081,0,.111,.433*u,.039);
        }
        box(tray,ivory,.68,.17,.025,0,.118,.481,.012);
        for(let j=-1;j<=1;j++) {
          cyl(tray,satin,.062,.4,j*.424,.124,0,12,half);
          cyl(tray,steel,.114,.085,j*.424,.124,.216,6,half);
        }
      }
      const phone=group(alt); pick(phone,'Phone for reference photos');
      box(phone,steel,1.563,2.969,.197,0,0,0,.097);
      box(phone,seam,1.532,2.937,.098,0,0,.064,.048);
      box(phone,glass,1.407,2.784,.038,0,0,.108,.018);
      box(phone,ink,.557,.114,.027,0,1.272,.125,.013);
      box(phone,white,.443,.043,.018,0,-1.282,.13,.009);
      for(const y of [.206,.681])box(phone,gun,.086,.344,.075,-.776,y,0);
      box(phone,slate,.816,.84,.137,.313,.983,-.145,.066);
      for(const [x,y] of [[.134,.787],[.134,1.179],[.503,.983]]){
        cyl(phone,steel,.187,.092,x,y,-.221,24,half);
        cyl(phone,seam,.161,.094,x,y,-.233,24,half);
        cyl(phone,glass,.093,.097,x,y,-.242,24,half);
        cyl(phone,mint,.022,.012,x-.029,y+.027,-.292,16,half);
      }
      // Download symbol on the phone, followed by the camera lenses.
      box(phone,mint,.119,.781,.038,0,.275,.146,.015);
      for(const s of [-1,1]) box(phone,mint,.119,.565,.034,s*.169,.019,.14,.015,0,0,-s*.79);
      box(phone,white,.977,.089,.034,0,-.507,.148,.015);
      target(2,glasses,'Safety glasses',0,.423,.221);
      target(3,phone,'Photo record',0,.86,-.28);
      choreography=(t,inspect)=>{
        const before=1-soften(t,.161,.224),after=soften(t,.369,.432);
        const pack=after*(1-soften(t,.531,.599));
        const document=after-pack;
        const ready=before+document;
        const photo=soften(t,.599,.636)-soften(t,.775,.851);
        changeSubject(core,inspect?1:1-before-after,1);
        alt.visible=!inspect;
        changeSubject(gear,pack,t<.51?-1:1);
        glasses.position.y=.195+.092*soften(t,.411,.526);
        chocks.forEach((p,i)=>{p.position.x=(i?1:-1)*(1.17+.58*soften(t,.421,.557))});
        gear.rotation.y-=.27*soften(t,.402,.57);
        changeSubject(pad,ready,-1);
        pad.scale.multiplyScalar(1-.39*photo);
        pad.position.x-=1.246*photo;
        pad.rotation.y+=.21-.47*soften(t,.001,.154)+.26*document;
        radio.position.y=0;
        changeSubject(phone,photo,1);
        phone.position.x+=1.412*photo;
        phone.rotation.y+=pi*soften(t,.663,.763)-.133;
        phone.rotation.z=-.062;
        benchPose(inspect?t:soften(t,.184,.393),inspect);
      };
    } else if(id==='layout'){
      const packageSet=group(alt),radio=display(packageSet);
      const frame=group(packageSet); pick(frame,'Example screen frame · verify fit');
      for(const s of [-1,1]){
        box(frame,dark,4.4,.282,.38,0,s*1.235,0,.093);
        box(frame,ink,.31,2.447,.378,s*2.038,0,0,.061);
        box(frame,slate,3.789,.038,.077,0,s*1.123,.171,.018);
        for(const u of [-1,1])fastener(frame,s*2.039,u*.93,.193);
      }
      const extras=group(alt), cloth=pick(group(extras),'Separate calibration cloth example');
      // Separate folded fabric without suggesting a calibration pattern.
      for(let j=0;j<4;j++){
        box(cloth,j%2?white:ivory,2.381,1.65,.161,-1.295,.11,.159*j,.077,0,0,.018*j);
        box(cloth,slate,.112,1.663,.174,-1.295-.917*Math.cos(.018*j),.11-.917*Math.sin(.018*j),.159*j,.035,0,0,.018*j);
      }
      const mic=group(extras,1.989,.657,0,0,0,-.22); pick(mic,'Example microphone');
      cyl(mic,slate,.303,.72);
      cyl(mic,rubber,.371,.593,0,.24,0);
      for(let j=0;j<6;j++)sleeve(mic,ink,.378,.337,.044,0,.039+j*.091,0);
      box(mic,gun,.215,.718,.089,.305,-.35,0,.044);
      wire(mic,seam,.067,[[0,-.32,0],[.004,-.78,0],[.491,-.92,0],[.746,-.672,0]]);
      const usb=group(extras,.599,.27,0,.26,-.27,.138); pick(usb,'Example USB adapter');
      box(usb,rubber,.865,.538,1.15,0,0,-.19,.101);
      box(usb,satin,.767,.349,.223,0,0,.446,.024);
      box(usb,seam,.679,.278,.036,0,0,.557,.016);
      box(usb,white,.597,.081,.044,0,.049,.575,.017);
      wire(usb,ink,.071,[[0,0,-.694],[0,-.427,-.971],[.372,-.814,-.826],[.674,-.709,-.766]]);
      const antenna=group(extras,1.19,-1.02,0,.12,-.36); pick(antenna,'Example antenna adapter');
      cyl(antenna,rubber,.165,1.14,.447,0,0,24,0,0,half);
      cyl(antenna,satin,.177,.751,-.471,0,0,24,0,0,half);
      cyl(antenna,brass,.067,.271,-.957,0,0,16,0,0,half);
      for(let j=0;j<5;j++)sleeve(antenna,slate,.197,.16,.046,.803-j*.098,0,0,0,half);
      target(1,frame,'Frame to confirm',0,1.238,.196);
      target(3,extras,'Separate cloth',-1.283,.19,.569);
      choreography=(t,inspect)=>{
        const before=1-soften(t,.369,.433),after=soften(t,.564,.625)*(1-soften(t,.777,.841));
        alt.visible=!inspect;
        changeSubject(packageSet,before,-1);
        changeSubject(extras,after,1);
        packageSet.rotation.y+=.26-.72*soften(t,0,.35);
        frame.position.z=-.386-1.017*soften(t,.137,.329);
        radio.position.z=.281+.42*soften(t,.172,.362);
        extras.rotation.y-=.39*soften(t,.609,.81);
        mic.rotation.z=-.22+.411*soften(t,.671,.811);
        changeSubject(core,inspect?1:1-before-after,before>0?1:-1);
        benchPose(inspect?t:soften(t,.387,.593),inspect);
      };
    } else {
      const controls=group(alt),reverse=group(alt);
      // The owner's SR wheel keys (no ProPILOT), the front console ports and
      // two symbols for radio shutdown and the automatic reverse signal.
      const wheel=group(controls,-1.12,.08,0,.08); pick(wheel,'Steering wheel controls');
      wheel.scale.setScalar(.86);
      srWheel(wheel);
      const port=group(controls,1.62,.74,0,.06,-.3); pick(port,'Front USB and AUX panel');
      box(port,ink,2.3,.5,.5,0,0,0,.1);
      box(port,seam,2.14,.34,.06,0,0,.26,.03);
      box(port,rubber,.3,.1,.06,-.74,.02,.28,.045);
      box(port,dark,.18,.025,.03,-.74,.02,.3,.01);
      box(port,rubber,.42,.15,.06,-.02,.02,.28,.012);
      box(port,white,.34,.05,.03,-.02,.045,.3,.01);
      sleeve(port,satin,.085,.045,.04,.5,.02,.285,half,0,28);
      cyl(port,seam,.046,.02,.5,.02,.29,20,half);
      decal(port,2.1,.3,(ctx,W,H)=>{
        ctx.fillStyle=ctx.strokeStyle='#d6d9dc'; ctx.textAlign='center'; ctx.textBaseline='middle';
        for(const [s,x] of [['1',-.47],['2',.28],['AUX',.8]]){ ctx.font=`bold ${s==='AUX'?60:80}px Arial, sans-serif`; ctx.fillText(s,(x+1.05)/2.1*W,H/2+4); }
      },0,0,.296,0,0,0,{roughness:.5,metalness:0},512);
      const shutdown=tile(controls,'shutdown','RADIO SHUTDOWN',1.08,-.58,.15,.72);
      const reverseSignal=tile(controls,'reverse','VERIFY REVERSE',2.16,-.58,.15,.72);
      const radio=display(reverse);
      radio.position.x=-.929;
      radio.scale.setScalar(.871);
      const rear=group(reverse,1.825,0,0,.04,-.343);
      box(rear,ink,1.173,1.042,.953,0,0,0,.174);
      box(rear,slate,1.132,.973,.19,0,0,.432,.076);
      cyl(rear,rubber,.439,.369,0,0,.633,32,half);
      for(let j=0;j<3;j++)sleeve(rear,gun,.443,.378,.024,0,0,.714+.044*j,half);
      cyl(rear,glass,.337,.104,0,0,.808,32,half);
      cyl(rear,seam,.21,.03,0,0,.862,32,half);
      cyl(rear,gun,.049,.015,-.094,.116,.881,18,half);
      wire(rear,rubber,.079,[[0,0,-.39],[0,-.508,-.736],[.414,-.898,-.647],[.706,-.894,-.247]]);
      const plugMark=targets.get(2);
      target(2,wheel,'Steering controls',.91,.04,.2);
      const controlMark=targets.get(2);
      target(3,rear,'New REAR · verify',0,0,.894);
      choreography=(t,inspect)=>{
        const start=soften(t,.364,.431),swap=soften(t,.569,.631),end=soften(t,.787,.853);
        alt.visible=!inspect;
        changeSubject(controls,start-swap,-1);
        changeSubject(reverse,swap-end,1);
        changeSubject(core,inspect?1:1-start+end,end>0?-1:1);
        wheel.rotation.z=.06-.12*soften(t,.408,.591);
        // Spoken order: wheel buttons, front data ports, shutdown, reverse.
        grow(port,inspect?1:soften(t,.462,.49));
        grow(shutdown,inspect?1:soften(t,.495,.52));
        grow(reverseSignal,inspect?1:soften(t,.53,.555));
        rear.rotation.y=-.602+.743*soften(t,.61,.807);
        benchPose(inspect?t:soften(t,0,.377),inspect);
        if(inspect || t<.401) targets.set(2,plugMark);
        else targets.set(2,controlMark);
      };

    }
    pose=choreography;
    batchRigid(alt);

  }
  // Glide 67: reuse the finish and pose state during paused inspection.
  const silentCues={
    off:[0,7.9655,19.5804,28.1681,35.5066,43],
    reconnect:[0,6.4618,18.614,32.0629,46.8784,57],
    plugs:[0,6.2864,15.7401,24.1199,33.2433,42],
    main:[0,6.5645,14.565,22.0164,29.1507,36.1792],
    label:[0,3.3779,10.8874,17.407,25.0821,31.2224],
    function:[0,12.6009,25.3935,39.7984,48.9374,62.7829],
    fault:[0,7.1385,21.4554,35.4055,49.0803,59.743],
    antenna:[0,3.4241,11.5345,17.6881,25.3101,31.1355]
  }[id];
  let lastProgress=NaN,lastInspect,lastSeconds,lastLabel,lastParent;
  function seek(t,inspect,spoken,labelProgress) {
    seconds=inspect?undefined:spoken;
    const progress=Number.isFinite(t)?Math.max(0,Math.min(1,t)):0;
    if(!inspect&&!talking()&&Number.isFinite(t)&&silentCues){
      const step=progress*5,i=Math.min(4,Math.floor(step));
      seconds=silentCues[i]+(step-i)*(silentCues[i+1]-silentCues[i]);
    }
    if(progress===lastProgress&&inspect===lastInspect&&seconds===lastSeconds&&labelProgress===lastLabel&&root.parent===lastParent)return;
    pose(progress,inspect,labelProgress);
    root.updateMatrixWorld(true);
    lastProgress=progress;lastInspect=inspect;lastSeconds=seconds;lastLabel=labelProgress;lastParent=root.parent;
  }
  const update=(_id,t,spoken)=>seek(t,false,spoken);
  const study=(_id,t)=>seek(t,true);
  batchRigid(stage);
  applyFinishes(root);
  cache.clear();
  moving.clear();
  update(id,0);
  return {root,update,study,focus,labelCue,narrated:true};
}
