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
        steel=plastic(0xcdcecc,.27,.7), bright=plastic(0xe8e8e5,.22,.62),
        gold=plastic(0xd9a650,.262,.746), glass=plastic(0x0e1114,.094,.34);
  const bezel=plastic(0x5b6063,.25,.77), satin=plastic(0xcacac8,.38,.6),
        zinc=plastic(0xa2a4a3,.42,.66), seam=plastic(0x0f1012,.63),
        nickel=plastic(0xe2e1d9,.22,.88), brass=plastic(0xc58840,.33,.8);
  const charcoal='#1d1f22', sea='#056d5e', frost='#f6faf9';
  // Small periodic relief maps, built only for surfaces in this chapter. Mipmaps
  // average the fine relief away in the wide shot. No external image or shader.
  function applyFinishes(stage) {
    const maps=new Map(), used=new Set();
    function relief(kind) {
      if(maps.has(kind)) return maps.get(kind);
      const size=kind==='molded'?64:128, mask=size-1;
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
      if(!m?.isMeshStandardMaterial||m.transparent||m===glass||m.map||used.has(m)) return;
      used.add(m);
      const kind=m.userData.felt?'felt':soft.has(m)?'grip':m.metalness>.6?'turned':'molded';
      // v26: realistic shading shows relief plainly, so molded plastic keeps only a fine texture.
      const depth=kind==='felt'?.49:kind==='grip'?.278:kind==='molded'?.03:m===bright||m===nickel?.067:.154;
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
  // Printed marks are canvas textures drawn at three times their logical size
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
  function decal(p,w,h,draw,x,y,z,rx=0,ry=0,rz=0,finish=null,px=384) {
    const map=canvasMap(w,h,draw,px);
    if (!map) return null;
    const shared={map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4};
    const mat=finish?new T.MeshStandardMaterial({...shared,...finish}):new T.MeshBasicMaterial({...shared,toneMapped:false});
    const tag=mesh(p,new T.PlaneGeometry(w,h),mat,x,y,z,rx,ry,rz);
    tag.name='Print';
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
    const geo=new T.CylinderGeometry(r,r,h,Math.max(8,Math.ceil(arc*14)),1,true,start,arc);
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
    const torch=group(p,x,y,z,rx,ry,rz);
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
    const boot=reuse('mat:boot',()=>plastic(0xe0641c,.68)), strap=reuse('mat:strap',()=>plastic(0xe7bf2c,.58));
    box(kit,boot,.62,.26,.5,0,.13,0,.11);
    box(kit,boot,.42,.07,.32,0,.28,0,.03);
    mesh(kit,reuse('kitLoop',()=>new T.TorusGeometry(.2,.035,8,28)),strap,.62,.04,.05,half);
    box(kit,strap,.5,.025,.08,1.02,.015,.05,.01);
    box(kit,gun,.11,.045,.13,.8,.03,.05,.012);
    return kit;
  }
  // A 3/8-in style ratchet, built on the drive axis: the drive points to -Z,
  // the handle runs along +Y. Round head, flip direction lever, chrome beam,
  // black grip. The socket is a separate part.
  function ratchet(p,len=1.6) {
    const arm=group(p);
    box(arm,satin,.1,.1,.15,0,0,-.165,.012);
    cyl(arm,satin,.205,.2,0,0,0,40,half);
    sleeve(arm,bright,.214,.17,.04,0,0,.1,half);
    cyl(arm,nickel,.172,.014,0,0,.104,40,half);
    for (const s of [-1,1]) fastener(arm,.09*s,-.06,.112,.022);
    const lever=group(arm,0,.075,.122,0,0,.34);
    box(lever,bright,.072,.2,.03,0,.02,0,.013);
    box(lever,satin,.13,.06,.034,0,.12,0,.016);
    profile(arm,satin,[[-.15,.1],[.15,.1],[.08,.52],[-.08,.52]],.12,.018);
    box(arm,bright,.13,len*.4,.08,0,.5+len*.2,0,.036);
    const gy=.48+len*.4, gl=len-gy+.2;
    box(arm,rubber,.2,gl,.14,0,gy+gl/2,0,.065);
    for (let i=0;i<5;i++) box(arm,seam,.212,.022,.152,0,gy+.18+i*(gl-.36)/4,0,.008);
    box(arm,red,.205,.06,.145,0,gy+.05,0,.02);
    cyl(arm,satin,.055,.03,0,gy+gl-.1,.072,20,half);
    return arm;
  }
  // Click-type torque wrench on the same axis: head, tube, a main scale with
  // newton-metre and inch-pound columns, locking grip and end knob. The scale
  // carries no setting: the value always comes from the Nissan specification.
  function torqueWrench(p,len=2.7,face=0) {
    const arm=group(p);
    box(arm,satin,.1,.1,.15,0,0,-.165,.012);
    cyl(arm,satin,.18,.19,0,0,0,40,half);
    sleeve(arm,bright,.188,.148,.036,0,0,.096,half);
    const lever=group(arm,0,.06,.116,0,0,.3);
    box(lever,bright,.064,.17,.028,0,.02,0,.012);
    profile(arm,satin,[[-.13,.09],[.13,.09],[.07,.46],[-.07,.46]],.11,.016);
    cyl(arm,bright,.07,len*.38,0,.46+len*.19,0,28);
    const sy=.46+len*.38;
    cyl(arm,satin,.108,.62,0,sy+.31,0,40);
    band(arm,.111,.54,(ctx,W,H)=>{
      ctx.fillStyle='#e9ecee'; ctx.fillRect(W*.16,4,W*.68,H-8);
      ctx.strokeStyle=ctx.fillStyle='#16191c'; ctx.lineWidth=2.4;
      ctx.beginPath(); ctx.moveTo(W/2,8); ctx.lineTo(W/2,H-8); ctx.stroke();
      for (let k=0;k<13;k++) {
        const y=14+k*(H-28)/12, l=k%4?7:14;
        ctx.beginPath(); ctx.moveTo(W/2-l,y); ctx.lineTo(W/2,y); ctx.moveTo(W/2,y); ctx.lineTo(W/2+l*.9,y); ctx.stroke();
      }
      ctx.font='bold 17px Arial, sans-serif'; ctx.textBaseline='middle';
      ctx.save(); ctx.translate(W*.3,H/2); ctx.rotate(-half); ctx.textAlign='center'; ctx.fillText('N·m',0,0); ctx.restore();
      ctx.save(); ctx.translate(W*.71,H/2); ctx.rotate(-half); ctx.textAlign='center'; ctx.fillText('in·lb',0,0); ctx.restore();
    },sy+.31,face-.8,1.6,{roughness:.45,metalness:.2},640);
    const gy=sy+.62;
    sleeve(arm,gun,.12,.1,.05,0,gy+.02,0);
    cyl(arm,satin,.104,.15,0,gy+.12,0,40);
    for (let k=0;k<24;k++) box(arm,ink,.008,.06,.012,.106*Math.sin(k*pi/12),gy+.11,.106*Math.cos(k*pi/12),0,0,k*pi/12);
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
  function driveSocket(parent,stamp=false) {
      const socket=group(parent);
      // Preserve each flat inside the drive while keeping specular highlights continuous outside.
      function barrel(shape,depth,bevelSize,bevelThickness) {
        const g=new T.ExtrudeGeometry(shape,{depth,bevelSize,bevelThickness,bevelSegments:3,curveSegments:32});
        const {position,normal}=g.attributes;
        for(let i=0;i<position.count;i++){
          const x=position.getX(i),y=position.getY(i),r=Math.hypot(x,y);
          if(r<.36) continue;
          const nz=normal.getZ(i),s=Math.sqrt(Math.max(0,1-nz*nz))/r;
          normal.setXYZ(i,x*s,y*s,nz);
        }
        return g;
      }
      const back=new T.Shape();
      back.absarc(0,0,.39,0,2*pi,false);
      const drive=new T.Path();
      drive.moveTo(-.151,-.151); drive.lineTo(-.151,.151);
      drive.lineTo(.151,.151); drive.lineTo(.151,-.151);
      drive.closePath();
      back.holes.push(drive);
      const geo=barrel(back,.401,.009,.013);
      mesh(socket,geo,steel,0,.014,0,-half);
      knurl(socket,satin,.399,.201,4,48,0,.185,0);
      for(const y of [.071,.306]) sleeve(socket,bezel,.405,.393,.025,0,y,0);
      sleeve(socket,nickel,.405,.377,.037,0,.353,0);
      cyl(socket,gun,.385,.043,0,.441,0);
      // Cut a real hexagonal recess with a circular outer wall.
      const ring=new T.Shape();
      ring.absarc(0,0,.4,0,2*pi,false);
      const hole=new T.Path();
      for(let i=0;i<=6;i++) {
        const a=-i*pi/3;
        hole[i?'lineTo':'moveTo'](.285*Math.cos(a),.285*Math.sin(a));
      }
      ring.holes.push(hole);
      mesh(socket,barrel(ring,.465,.014,.018),bright,0,.458,0,-half);
      sleeve(socket,bezel,.417,.401,.018,0,.557,0);
      sleeve(socket,satin,.421,.401,.031,0,.891,0);
      // Size stamped on the barrel, twice around, as on a real 10 mm socket.
      if(stamp) for(const a of [0,pi]) band(socket,.421,.24,(ctx,W)=>{
        ctx.fillStyle='#2a2e32'; ctx.textBaseline='middle'; ctx.textAlign='right';
        ctx.font='bold 96px Arial, sans-serif'; ctx.fillText('10',W/2+18,70);
        ctx.textAlign='left'; ctx.font='bold 44px Arial, sans-serif'; ctx.fillText('mm',W/2+24,86);
      },.69,a-.7,1.4,{roughness:.42,metalness:.45});
      return socket;
  }
  // Combine fixed surfaces within each moving part. No merge crosses a hinge or label.
  const moving=new Set();
  function batchRigid(p) {
    const byMaterial=new Map();
    for(const c of p.children) {
      if(c.isGroup) batchRigid(c);
      if(!c.isMesh || moving.has(c) || c.material.transparent || c.name) continue;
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
      mesh(p,data,material);
    }
  }
  let pose,seconds;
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
  const foam=plastic(0x4d5862,.9);
  foam.userData.felt=true;
  function paddedRest(parent,x,y,z,w,d){
    const rest=group(parent,x,y,z);
    box(rest,ink,w,.231,d,0,-.204,0,.074);
    box(rest,foam,w-.06,.115,d-.052,0,-.056,0,.051);
    for(const side of [-1,1]){
      box(rest,dark,.123,.179,d-.119,side*(w/2-.086),-.004,0,.045);
      for(const z of [-1,1])box(rest,rubber,.39,.095,.329,side*(w/2-.28),-.349,z*(d/2-.24),.046);
    }
    return rest;
  }

  if (['park','minus','off','reconnect'].includes(id)) {
    const b=group(stage,.12,-.02,0);
    // Driver-side battery corner of the US 2025 Altima 2.5, after the owner's
    // manual drawings (battery location, current sensor LDI3272). Looking
    // outboard across the engine toward the driver fender: windshield to the
    // left, front of the car to the right. Sealed case with no vent caps, the
    // stamped hold-down across the middle, the negative clamp with its 10 mm
    // nut and current sensor at the rear corner, the fuse and fusible-link
    // box behind and the radiator fan zone ahead. Sizes are illustrative.
    b.name='Battery corner • terminal inspection';
    const graphite=plastic(0x292b2f,.57), shell=plastic(0x17191c,.48),
          rim=plastic(0x444749,.62), enamel=plastic(0x202328,.31,.43),
          capRed=plastic(0xb61e21,.39), ridgeRed=plastic(0xe4312c,.39),
          lead=plastic(0x91918f,.61,.4), passivate=plastic(0xb2a27e,.365,.72),
          sensorGrey=plastic(0x50555b,.46), latchGrey=plastic(0x9da3a8,.5),
          fuseBlack=plastic(0x232528,.6), bootOrange=plastic(0xe0641c,.68),
          strapYellow=plastic(0xe7bf2c,.58);
    const glowMat=()=>new T.MeshBasicMaterial({color:0x5fe0bd,transparent:true,opacity:0,depthWrite:false,toneMapped:false});
    // Tray, stamped support and shallow raised rails.
    box(b,enamel,4.71,.148,3.42,0,-2.827,0,.067);
    box(b,shell,4.35,.091,3.12,0,-2.729,0,.039);
    for(const s of [-1,1]){
      box(b,enamel,.076,.264,3.335,2.307*s,-2.737,0,.029);
      box(b,enamel,4.501,.127,.086,0,-2.733,s*1.647,.024);
      box(b,enamel,.362,.18,3.395,1.338*s,-2.962,0,.044);
      box(b,graphite,.209,.081,3.399,1.338*s,-3.019,0,.036);
      for(const z of [-1.503,1.503]){
        cyl(b,gun,.088,.021,2.182*s,-2.741,z,24);
        cyl(b,zinc,.067,.078,2.182*s,-2.707,z,6);
      }
    }
    // Molded polypropylene case, stepped base flange and lid joint.
    box(b,shell,3.967,2.541,2.801,0,-1.378,0,.084);
    box(b,graphite,4.098,.159,2.951,0,-2.595,0,.036);
    box(b,shell,4.032,.072,2.871,0,-2.492,0,.025);
    box(b,shell,4.072,.041,2.914,0,-.19,0,.015);
    box(b,rim,4.094,.039,2.932,0,-.163,0,.014);
    box(b,graphite,4.087,.261,2.923,0,-.008,0,.042);
    box(b,shell,4.096,.03,2.929,0,-.086,0,.009);
    // Flat sealed lid with no removable vent caps (owner's manual p.468):
    // terminal shelves at both ends of the inboard edge, small end vents only.
    box(b,shell,4.032,.221,1.968,0,.215,-.45,.036);
    box(b,shell,1.96,.223,.913,0,.216,.953,.034);
    box(b,graphite,3.907,.031,.934,0,.328,-.539,.012);
    for(const s of [-1,1]){
      box(b,rim,.042,.044,1.803,1.947*s,.332,-.437,.014);
      if(s>0) box(b,graphite,.691,.092,.112,s*1.588,.36,.399,.019);
      box(b,rim,.03,.036,.86,s*.995,.33,.953,.01);
      cyl(b,shell,.059,.058,s*2.004,.235,-1.188,24,0,0,half);
      cyl(b,rubber,.037,.061,s*2.007,.235,-1.188,24,0,0,half);
    }
    // Printed caution pictograms on the inboard face (manual p.467).
    decal(b,2.36,.6,batteryCautions,.62,-.66,1.405,0,0,0,{roughness:.56,metalness:0});
    const labelGlow=glowMat(), labelCue=group(b,.62,-.66,1.414);
    for(const [w,h,x,y] of [[2.5,.05,0,.325],[2.5,.05,0,-.325],[.05,.7,1.25,0],[.05,.7,-1.25,0]]){
      const edge=mesh(labelCue,reuse('unit',()=>new T.PlaneGeometry(1,1)),labelGlow,x,y,0);
      edge.scale.set(w,h,1); edge.name='Caution frame';
    }
    // Stamped hold-down across the middle of the lid (LDI3272): two pressed
    // legs around an arched opening, J-bolts at the outboard edge.
    const strap=new T.Shape();
    strap.moveTo(-.74,-1.36); strap.lineTo(.74,-1.36); strap.lineTo(.74,1.64);
    strap.lineTo(.4,1.64); strap.lineTo(.4,-.02); strap.absarc(0,-.02,.4,0,-pi,true);
    strap.lineTo(-.4,1.64); strap.lineTo(-.74,1.64); strap.closePath();
    const holdGeo=new T.ExtrudeGeometry(strap,{depth:.05,bevelSize:.014,bevelThickness:.014,bevelSegments:2,curveSegments:24});
    holdGeo.translate(0,0,-.025);
    mesh(b,holdGeo,enamel,0,.385,0,-half);
    for(const s of [-1,1]){
      const x=.57*s;
      box(b,enamel,.1,.03,2.5,x,.43,.08,.013);
      box(b,enamel,.24,.2,.05,.5*s,.31,1.39,.016);
      cyl(b,zinc,.033,3.05,x,-1.11,-1.56,16);
      cyl(b,satin,.092,.016,x,.418,-1.56,24);
      cyl(b,zinc,.074,.075,x,.462,-1.56,6);
      cyl(b,bright,.04,.05,x,.52,-1.56,16);
    }
    // Under-hood fuse and fusible-link box along the fender, behind the
    // battery. Kept closed: nothing inside it belongs to this step.
    const fuse=group(b,.55,-.5,-2.42);
    box(fuse,fuseBlack,3,1.75,1.02,0,-.66,0,.1);
    box(fuse,shell,3.1,.3,1.12,0,.33,0,.11);
    box(fuse,fuseBlack,2.8,.05,.9,0,.49,0,.02);
    for(let i=0;i<3;i++) box(fuse,rim,2.56,.03,.06,0,.515,-.3+.3*i,.012);
    for(const s of [-1,1]){
      box(fuse,fuseBlack,.32,.34,.09,s,.17,.58,.03);
      box(fuse,rim,.2,.05,.07,s,.31,.63,.016);
    }
    // Insulating boot and restraint strap waiting on the closed lid.
    const kit=group(fuse,-.35,.54,-.02);
    box(kit,bootOrange,.62,.26,.5,0,.13,0,.11);
    box(kit,bootOrange,.42,.07,.32,0,.28,0,.03);
    mesh(kit,reuse('kitLoop',()=>new T.TorusGeometry(.2,.035,8,28)),strapYellow,.62,.04,.05,half);
    box(kit,strapYellow,.5,.025,.08,1.02,.015,.05,.01);
    box(kit,gun,.11,.045,.13,.8,.03,.05,.012);
    // Radiator cooling-fan zone at the front of the bay. The fan can start
    // at any time, even with the ignition off (owner's manual p.456). Turned
    // toward the viewer so the zone reads; not a position measurement.
    const fan=group(b,3.62,-.7,-.5,0,-.16);
    fan.scale.setScalar(.9);
    const frame=new T.Shape();
    frame.moveTo(-1.05,-1.05); frame.lineTo(1.05,-1.05); frame.lineTo(1.05,1.05); frame.lineTo(-1.05,1.05); frame.closePath();
    const opening=new T.Path(); opening.absarc(0,0,.9,0,2*pi,true); frame.holes.push(opening);
    const shroudGeo=new T.ExtrudeGeometry(frame,{depth:.08,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:48});
    shroudGeo.translate(0,0,-.04);
    mesh(fan,shroudGeo,fuseBlack);
    sleeve(fan,shell,.93,.89,.3,0,0,.1,half,0,56);
    cyl(fan,graphite,.3,.36,0,0,-.08,40,half);
    for(let k=0;k<4;k++){
      const a=pi/4+k*half;
      box(fan,shell,.07,.62,.05,.6*Math.sin(a),.6*Math.cos(a),.22,.02,0,0,-a);
    }
    const blades=group(fan,0,0,.04);
    for(let k=0;k<7;k++){
      const g=group(blades,0,0,0,0,0,k*2*pi/7);
      box(g,graphite,.36,.6,.024,0,.56,0,.012,0,.5,0);
    }
    cyl(blades,gun,.2,.14,0,0,.06,32,half);
    decal(fan,.56,.42,fanCaution,.6,.8,.07,0,0,0,{roughness:.5,metalness:0});
    const fanGlow=glowMat();
    const fanCue=mesh(fan,new T.TorusGeometry(.98,.035,10,72),fanGlow,0,0,.2);
    fanCue.name='Fan zone';
    // Closed red insulating cap over the positive cable connection. The
    // stepped black fusible-link housing and harness sit beside the post.
    const nz=.979,nx=-1.47, seat=.35;
    box(b,shell,.801,.335,.819,1.47,.283,nz,.052);
    box(b,graphite,.427,.443,.812,2.012,.246,nz,.046);
    box(b,shell,.327,.698,.791,2.179,-.203,nz,.031);
    box(b,rim,.353,.068,.808,2.178,.054,nz,.018);
    for(const delta of [-1,1]){
      const z=nz+.211*delta;
      box(b,shell,.243,.593,.339,2.236,-.492,z,.036);
      box(b,graphite,.052,.223,.211,2.36,-.391,z,.022);
      box(b,rim,.044,.086,.151,2.39,-.311,z,.013);
      for(let k=0;k<3;k++)box(b,graphite,.038,.148,.027,2.361,-.631,z+.083*(k-1),.011);
      wire(b,rubber,.086,[[2.244,-.686,z],[2.253,-.921,z],[2.282,-1.165,z-.057],[2.365,-1.445,.364+.115*delta],[2.381,-1.648,.034+.085*delta]]);
    }
    wire(b,shell,.146,[[2.38,-1.564,.098],[2.39,-1.739,-.075],[2.384,-1.947,-.301],[2.355,-2.193,-.831],[2.277,-2.681,-.965]]);
    for(let i=0;i<9;i++)cyl(b,graphite,.157,.042,2.383,-1.647-i*.053,-.011-i*.063,20,.867);
    box(b,enamel,.506,.431,.596,2.265,-2.629,-.969,.051);
    box(b,shell,.316,.184,.432,2.314,-2.374,-.958,.035);
    // Injection-molded return lip, hinge barrels, snap catch, embossed +.
    const capShape=[[-.386,-.231],[-.271,-.368],[.523,-.368],[.572,-.298],
                    [.572,.302],[.505,.367],[-.267,.367],[-.386,.242]];
    profile(b,capRed,capShape,.291,.032,1.47,.424,nz,-half);
    profile(b,ridgeRed,capShape,.041,.024,1.47,.307,nz,-half);
    box(b,capRed,.228,.277,.567,2.095,.408,nz,.031);
    for(const delta of [-1,1]){
      box(b,ridgeRed,.715,.023,.021,1.549,.608,nz+.319*delta,.009);
      cyl(b,capRed,.068,.234,2.189,.534,nz+.189*delta,18,half);
      box(b,capRed,.044,.237,.094,1.959,.417,nz+.386*delta,.016);
    }
    box(b,capRed,.106,.21,.284,1.055,.394,nz,.023);
    box(b,ridgeRed,.147,.051,.298,1.042,.362,nz,.017);
    for(let j=0;j<4;j++)box(b,ridgeRed,.021,.102,.014,1.006,.448,nz-.089+.059*j,.005);
    profile(b,ridgeRed,[
      [-.185,-.031],[-.031,-.031],[-.031,-.185],[.031,-.185],
      [.031,-.031],[.185,-.031],[.185,.031],[.031,.031],
      [.031,.185],[-.031,.185],[-.031,.031],[-.185,.031]
    ],.024,.007,1.477,.611,nz,-half);
    // Tapered dull lead post and seal in a recessed tray. The polarity
    // mark is on the battery itself and stays put while the clamp moves.
    sleeve(b,shell,.293,.149,.041,nx,.141,nz);
    sleeve(b,graphite,.237,.152,.042,nx,.176,nz);
    cyl(b,lead,.132,.33,nx,.336,nz,40,0,0,0,.148);
    sleeve(b,zinc,.121,.11,.004,nx,.502,nz);
    // Molded minus mark on the lid beside the negative post (manual
    // p.457/469): a bold light bar on a dark pad so it reads on black.
    const marker=group(b,-1.588,.326,.399,-half);
    box(marker,graphite,.62,.2,.05,0,0,.025,.02);
    const indicator=box(marker,white,.36,.09,.03,0,0,.06,.012);
    moving.add(indicator);
    // Guide ring round the mark and a line traced from it to the post.
    const traceGlow=glowMat();
    const markRing=mesh(marker,reuse('markRing',()=>new T.TorusGeometry(.4,.022,8,48)),traceGlow,0,0,.09);
    markRing.scale.set(1,.42,1); markRing.name='Minus mark';
    const trace=wire(b,traceGlow,.02,[[-1.58,.43,.5],[-1.55,.62,.66],[-1.5,.67,.82],[-1.47,.62,.93],[-1.47,.56,.979]],40);
    trace.name='Trace';
    const postRing=mesh(b,reuse('postRing',()=>new T.TorusGeometry(.2,.022,8,40)),traceGlow,nx,.53,nz,half);
    postRing.name='Negative post';
    // The negative terminal is a folded split stamping. Its open throat
    // faces the pinch ears, and the pinch bolt passes through both ears.
    const clamp=group(b,nx,seat,nz,0,half);
    clamp.name='Negative terminal and attached current sensor';
    const split=(mat,section,angle=.169)=>{
      const vertices=section.map(v=>new T.Vector2(...v));
      const geo=new T.LatheGeometry(vertices,44,half+angle,pi*2-2*angle);
      mesh(clamp,geo,mat);
    };
    split(satin,[[.176,-.109],[.186,-.1],[.186,.091],[.181,.1],[.154,.1],
                 [.146,.093],[.146,-.093],[.153,-.109],[.176,-.109]]);
    for(const sign of [-1,1]){
      const y=sign*.096;
      split(zinc,[[.196,y-.012],[.199,y+.004],[.194,y+.014],[.157,y+.014],
                  [.15,y+.006],[.157,y-.012],[.196,y-.012]]);
      profile(clamp,satin,[[.145,-.084],[.339,-.091],[.379,-.049],[.379,.064],[.334,.098],[.145,.088]],.039,.012,0,0,sign*.069);
      box(clamp,zinc,.157,.173,.06,.289,0,sign*.121,.021);
      box(clamp,nickel,.171,.024,.072,.279,.086,sign*.093,.011);
    }
    cyl(clamp,gun,.047,.512,.285,0,.058,22,half);
    const nut=group(clamp,.285,0,.209);
    sleeve(nut,bright,.106,.062,.095,0,0,0,half,0,6);
    sleeve(nut,nickel,.085,.054,.012,0,0,.049,half);
    sleeve(clamp,zinc,.105,.054,.021,.285,0,.157,half);
    cyl(clamp,gun,.097,.058,.285,0,-.156,6,half);
    const thread=[];
    for(let i=0;i<=108;i++){
      const theta=i*pi/8;
      thread.push([.285+.047*Math.cos(theta),.047*Math.sin(theta),.163+.022*i/16]);
    }
    wire(clamp,satin,.005,thread,108);
    cyl(clamp,zinc,.046,.023,.285,0,.316,22,half);
    // Stepped stamped tongue and crimp into the sensor. A distinct small
    // latched signal plug sits on the rear edge opposite the heavy cable.
    profile(clamp,satin,[[-.16,-.068],[-.235,-.068],[-.291,.009],[-.512,.009],
      [-.512,.069],[-.267,.069],[-.208,.004],[-.16,.004]],.202,.011,0,0,0);
    for(const sign of [-1,1])box(clamp,zinc,.219,.047,.032,-.384,.079,.091*sign,.011);
    // Battery current sensor on the negative cable (manual p.469): its own
    // grey body and a latched signal plug. It stays on the cable.
    box(clamp,sensorGrey,.379,.298,.373,-.638,-.023,-.038,.033);
    box(clamp,graphite,.393,.049,.39,-.637,.098,-.039,.017);
    box(clamp,sensorGrey,.324,.035,.301,-.634,.133,-.026,.014);
    box(clamp,graphite,.303,.182,.253,-.644,-.038,-.287,.026);
    box(clamp,shell,.247,.129,.228,-.649,-.042,-.466,.022);
    box(clamp,latchGrey,.137,.054,.234,-.646,.051,-.407,.014);
    box(clamp,latchGrey,.139,.032,.112,-.645,.081,-.451,.011);
    for(let i=0;i<4;i++)box(clamp,shell,.022,.042,.036,-.699+.036*i,.089,-.461,.004);
    for(const side of [-1,1])box(clamp,rim,.022,.166,.031,-.644+.145*side,-.036,.157,.007);
    box(clamp,passivate,.146,.148,.182,-.872,-.038,0,.029);
    for(let i=0;i<2;i++)cyl(clamp,zinc,.101,.068,-.897-.063*i,-.038,0,14,0,0,half);
    cyl(clamp,rubber,.094,.149,-1.033,-.038,0,20,0,0,half);
    for(let i=0;i<3;i++)cyl(clamp,shell,.106,.025,-1.013-.032*i,-.038,0,16,0,0,half);
    // Flexible paths share fixed endpoints on the support and follow the
    // inboard-facing sensor on lift. Only the moving spans deform. The short
    // loom below them is context, not an underhood cable-routing diagram.
    const flex=[];
    function flexible(radius,points){
      const span=wire(b,rubber,radius,points,32);
      moving.add(span);
      const {position,normal}=span.geometry.attributes;
      const xyz=position.array.slice(),normals=normal.array.slice();
      const count=32, stride=position.count/(count+1);
      const v=new T.Vector3(),a=new T.Vector3(),d=new T.Vector3(),q=new T.Quaternion();
      const rings=Array.from({length:count+1},(_,i)=>{
        const center=new T.Vector3();
        for(let k=0;k<stride-1;k++)center.add(v.fromArray(xyz,3*(i*stride+k)));
        center.multiplyScalar(1/(stride-1));
        const u=i/count;
        return {center,next:center.clone(),weight:1-soften(u,.127,.942),slack:Math.sin(pi*u)**2};
      });
      span.frustumCulled=false;
      let oldX,oldY,oldZ;
      flex.push((dx,dy,dz)=>{
        if(dx===oldX&&dy===oldY&&dz===oldZ)return;
        oldX=dx;oldY=dy;oldZ=dz;
        for(const r of rings){
          r.next.set(r.weight*dx+.071*dy*r.slack,r.weight*dy,r.weight*dz-.18*dy*r.slack).add(r.center);
        }
        // Rotate each original ring onto the new tangent instead of shearing
        // its vertices sideways. Never accumulate deformation across seeks.
        for(let i=0;i<=count;i++){
          const left=rings[Math.max(0,i-1)],right=rings[Math.min(count,i+1)],r=rings[i];
          a.subVectors(right.center,left.center).normalize();
          d.subVectors(right.next,left.next).normalize();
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
    flexible(.084,[[nx,seat-.038,nz+.987],[nx,seat-.038,2.097],
      [-1.41,.263,2.257],[-1.185,.02,2.345],[-1.067,-.373,2.216],
      [-1.153,-.841,1.981],[-1.37,-1.165,1.86],[-1.573,-1.481,1.819]]);
    flexible(.042,[[nx-.527,seat-.042,nz+.649],[-2.146,.304,1.643],
      [-2.255,.211,1.803],[-2.187,-.233,1.986],[-2.001,-.751,1.952],
      [-1.842,-1.147,1.846],[-1.739,-1.494,1.802]]);
    box(b,enamel,.44,1.38,.127,-1.653,-2.094,1.667,.043);
    box(b,enamel,.451,.197,.578,-1.653,-2.682,1.594,.039);
    box(b,graphite,.429,.314,.284,-1.653,-1.524,1.801,.036);
    box(b,shell,.459,.087,.309,-1.653,-1.491,1.806,.022);
    cyl(b,gun,.104,.041,-1.653,-1.494,1.972,26,half);
    cyl(b,zinc,.072,.052,-1.653,-1.494,2.008,6,half);
    cyl(b,rubber,.131,1.037,-1.653,-2.104,1.822,22);
    for(let i=0;i<16;i++)cyl(b,shell,.149,.032,-1.653,-1.705-i*.054,1.822,18);
    box(b,graphite,.377,.191,.325,-1.653,-2.583,1.819,.036);
    // Nonconductive boot and a restraint strap on the cable, shown once the
    // clamp is clear of its post. The sensor stays on the lead.
    const cover=group(clamp,.012,0,0);
    box(cover,bootOrange,.96,.44,.9,0,.06,0,.17);
    box(cover,bootOrange,.62,.1,.56,0,.3,0,.05);
    box(cover,rubber,.46,.022,.05,0,.352,0,.01);
    const restraint=group(clamp,-1.13,-.038,0);
    mesh(restraint,reuse('cableLoop',()=>new T.TorusGeometry(.125,.032,8,28)),strapYellow,0,0,0,0,half);
    box(restraint,strapYellow,.07,.46,.13,0,-.36,.13,.02);
    box(restraint,gun,.1,.12,.16,0,-.17,.13,.02);
    const clock=group(b,0,.982,-.263,-.565);
    cyl(clock,ink,.443,.086,0,0,0,44,half);
    cyl(clock,white,.373,.032,0,0,.049,44,half);
    for(let i=0;i<12;i++) {
      const angle=i*pi/6;
      box(clock,dark,.021,.058,.015,.318*Math.sin(angle),.318*Math.cos(angle),.076,.006,0,0,-angle);
    }
    const hand=group(clock);
    box(hand,ink,.042,.294,.027,0,.116,.102,.013);
    cyl(clock,orange,.048,.043,0,0,.124,24,half);
    // A 10 mm socket on a ratchet (the torque wrench when reconnecting)
    // comes in along the pinch-bolt axis. No torque value, swing count or
    // any size beyond the 10 mm nut is implied by this view.
    let tool;
    if(id!=='park'){
      const holder=group(clamp,.285,0,.702),drive=group(holder),arm=group(holder);
      const socket=driveSocket(drive);
      socket.scale.setScalar(.468);
      socket.rotation.x=-half;
      socket.position.z=-.092;
      box(drive,satin,.124,.124,.222,0,0,-.128,.011);
      const body=id==='reconnect'?torqueWrench(arm,2.45,-half):ratchet(arm,1.5);
      body.scale.setScalar(.88);
      tool={holder,drive,arm};
    }
    if(id==='park') target(3,clock,'Shutdown wait',0,0,.139);
    if(id==='minus'){
      target(2,marker,'Molded minus sign',0,0,.08);
      target(6,clamp,'Current sensor',-.634,.15,-.026);
      target(7,clamp,'Negative post',0,.168,0);
      target(8,b,'Keep covered',1.47,.65,nz);
      target(3,nut,'Clamp nut',0,0,.071);
    }
    if(id==='off'){
      target(1,nut,'Clamp nut',0,0,.071);
      target(2,clamp,'Clamp body',-.094,.105,.148);
      target(3,b,'Negative post',nx,.508,nz);
    }
    if(id==='reconnect') target(2,clamp,'Negative clamp',-.094,.105,.148);
    pose=(t,inspect)=>{
      // Steps 10–11 are for identification. Never animate a disconnection there.
      const identify=id==='park'||id==='minus';
      const back=id==='reconnect';
      const directed=talking()&&!identify;
      const move=identify?0:inspect?t:back?1-t:t;
      let loosen=soften(move,.045,.226);
      if(tool){
        const {holder,drive,arm}=tool, lean=.5;
        arm.rotation.z=lean;
        if(id==='minus'){
          // Test fit only: the socket seats on the nut and comes away unturned.
          const e=talking()?seconds-24.2:-1;
          const ready=soften(e,0,.78)-soften(e,2.4,3.2);
          holder.visible=ready>0;
          holder.scale.setScalar(.001+.999*soften(ready,0,.28));
          holder.position.z=.687+.659*(1-ready);
          drive.rotation.z=0;
        } else {
          const arrival=back?25.62:12.94;
          const elapsed=directed?seconds-arrival:-1;
          const ready=soften(elapsed,0,.78)-soften(elapsed,3.23,4.12);
          holder.visible=ready>0;
          holder.scale.setScalar(.001+.999*soften(ready,0,.28));
          if(directed){
            const progress=Math.max(0,Math.min(3,(elapsed-.78)*3/2.45));
            const complete=Math.floor(progress),within=progress-complete;
            const turn=soften(within,0,.61);
            const advance=(complete+turn)/3;
            loosen=back?1-advance:advance;
            arm.rotation.z=lean+(back?-1:1)*(.948*(turn-soften(within,.61,1))-.474);
          }
          holder.position.z=.687+.01*loosen+.659*(1-ready);
          drive.rotation.z=2.844*loosen;
        }
      }
      nut.rotation.z=2.844*loosen;
      nut.position.z=.211+.01*loosen;
      const focus=inspect&&!identify?.42:t;
      stage.rotation.set(.611+.135*Math.sin(focus*pi),-.416+.212*soften(focus,.08,.93),0);
      const slide=directed?(back?1-at(21.72,23.36):at(21.42,24.87)):soften(move,.479,.789);
      const lift=directed?(back?1-at(23.4,25.48):at(19.59,21.39)):soften(move,.227,.474);
      const dx=-.773*slide,dy=.559*lift,dz=.129*slide;
      clamp.position.set(nx+dx,seat+dy,nz+dz);
      for(const bend of flex)bend(dx,dy,dz);
      const cap=directed?(back?1-at(20.35,21.66):at(25.109,27.89)):soften(move,.786,.98);
      for(const part of [cover,restraint]){
        part.visible=cap>0;
        part.scale.setScalar(Math.max(.001,.55+.45*soften(cap,0,.42)));
      }
      cover.position.set(.012,.516*(1-cap),0);
      // Boot and strap wait on the fuse box lid until they are used.
      const spare=id==='park'?0:id==='minus'?(talking()?at(27,28.4):inspect?1:soften(t,.66,.74)):1-soften(cap,0,.2);
      kit.visible=spare>0;
      kit.scale.setScalar(Math.max(.001,spare));
      marker.visible=true;
      indicator.scale.setScalar(id==='minus'?1+.112*Math.sin(t*pi):1);
      // Step 11: ring the minus mark (lines 1 and 3), then trace it to the post.
      const spokenMinus=id==='minus'&&talking();
      const markOn=spokenMinus?Math.max(at(3.9,4.5)*(1-at(7.2,7.7)),at(16.6,17.1)*(1-at(20.4,21))):0;
      const drawn=spokenMinus?at(17.5,18.8)*(1-at(20.4,21)):0;
      traceGlow.opacity=.95*markOn;
      markRing.visible=markOn>.01;
      trace.visible=drawn>.001;
      trace.geometry.setDrawRange(0,72*Math.ceil(40*(spokenMinus?at(17.5,18.8):0)));
      postRing.visible=spokenMinus&&markOn>.01&&at(18.6,18.8)>0;
      // Step 11 cautions in spoken order: printed pictograms, then the fan.
      const warn=id==='minus'&&talking()?at(8,8.6)*(1-at(11.8,12.3)):0;
      const zone=id==='minus'&&talking()?at(12.2,12.8)*(1-at(16,16.6)):0;
      labelGlow.opacity=.92*warn; labelCue.visible=warn>0;
      fanGlow.opacity=.92*zone; fanCue.visible=zone>0;
      const run=id==='minus'&&talking()?Math.max(0,Math.min(4.2,seconds-12.4)):0;
      blades.rotation.z=-1.6*run*run;
      const wait=id==='off'&&directed?at(28.17,29.12):0;
      clock.visible=id==='park'||wait>0;
      clock.scale.setScalar(id==='park'?1:Math.max(.001,wait));
      hand.rotation.z=-(talking()?(id==='park'?at(29.2,34.45):at(28.22,39.4)):sweep(t))*pi*1.56;
      b.scale.setScalar(.788);
      b.position.set(-.62+.118*slide,-.02,-.192);
      stage.position.y=.47-.119*slide;
    };
  } else if (['main','computer','plugs','fault'].includes(id)) {
    // Key and latch are schematic. There are deliberately no contacts or wire assignments.
    const dec=id==='computer'||id==='fault';
    const plugGrey=plastic(0xb4b8bb,.5), latchGrey=plastic(0xd9dcde,.45);
    const b=group(stage,1.58,0,0);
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
      ctx.font='bold 46px Arial, sans-serif'; ctx.fillText(dec?'DECODER':id==='main'?'NEW RADIO':'FACTORY RADIO',14,40,W-28);
      ctx.font='bold 26px Arial, sans-serif'; ctx.fillText(dec?'IF REQUIRED · EXAMPLE':id==='main'?'REAR VIEW · EXAMPLE':'REAR VIEW',14,92,W-28);
      if(id==='plugs') for(let k=0;k<26;k++) ctx.fillRect(W*.62+k*7,76,k%3?2:4,36);
    },dec?0:-.25,.36,.878,0,0,0,{roughness:.6,metalness:0});
    const extraTags=[];
    if(id==='plugs'){
      // Second harness plug and the antenna lead, still connected, each with
      // the owner's tape letter. Shapes and colours are illustrative.
      const plugB=group(b,-.42,-.36,.88);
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
    const port=group(b,-1.156,0,0);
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
    const plug=group(stage,-.39,0,0);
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
    const latch=group(plug,-.022,.503,0);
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
    // Main and fault change subject by spoken line: the bench stays in
    // `core`, paperwork and symbols live in `alt`.
    const core=id==='main'||id==='fault'?group(root):null, alt=group(root);
    core?.add(stage);
    let extra=null;
    if(id==='main'){
      target(3,port,'Radio socket',-.385,.223,.609);
      // Vehicle end of the new harness: left unplugged on the table.
      wire(plug,rubber,.1,[[-1.9,0,0],[-2.12,-.08,.06],[-2.3,-.42,.2],[-2.32,-.66,.3]],16);
      box(plug,plugGrey,.52,.4,.38,-2.32,-.84,.3,.05);
      box(plug,latchGrey,.22,.05,.28,-2.32,-.62,.3,.015);
      const endTag=card(plug,['VEHICLE END','KEEP DISCONNECTED'],1.15,.42,-2.32,-1.3,.5);
      card(plug,['JOYING HARNESS','EXAMPLE'],1.2,.4,-1.75,.62,.12);
      // Remaining Nissan plugs, lettered by the owner, each tagged with a
      // destination or documented unused status (blank, to fill in).
      const nissan=group(stage,-.55,-.8,1.4,0,.2), nissanTags=[];
      ['B','C'].forEach((l,k)=>{
        const g=group(nissan,k*1.05-.5,0,0);
        box(g,plugGrey,.5,.34,.4,0,0,0,.05);
        box(g,latchGrey,.2,.05,.28,0,.19,0,.015);
        wire(g,rubber,.06,[[0,0,-.2],[0,.03,-.5],[.06,.12,-.82]],10);
        tape(g,l,.26,.22,0,.03,.205);
        nissanTags.push(card(g,[l+' → ________','☐ UNUSED (DOCUMENTED)'],.98,.38,0,-.44,.22));
      });
      // Lines 2 and 3 on paper: Joying's vehicle diagram (categories only,
      // no pins, colours or fit), the lettered plug photos, then the decoder
      // with its lead and the parking brake lead, each labelled.
      const desk=group(alt), sheet=group(desk,-1.5,.05,0,0,.1);
      box(sheet,ivory,2.5,3.1,.04,0,0,-.03,.02);
      const rows=['POWER','GROUND','SPEAKERS','CONTROLS','REVERSE','PARKING BRAKE'];
      decal(sheet,2.4,3.0,(ctx,W)=>{
        ctx.fillStyle='#fbfaf6'; ctx.fillRect(0,0,W,128);
        ctx.fillStyle='#16191c'; ctx.textAlign='left'; ctx.textBaseline='middle';
        ctx.font='bold 7.5px Arial, sans-serif'; ctx.fillText('VEHICLE DIAGRAM',6,9,W-12);
        ctx.fillStyle='#b8322b'; ctx.font='bold 4.2px Arial, sans-serif'; ctx.fillText('EXAMPLE · CATEGORIES ONLY · NOT A PINOUT',6,16.5,W-12);
        ctx.fillStyle=ctx.strokeStyle='#16191c'; ctx.lineWidth=.8;
        rounded(ctx,6,25,18,92,3); ctx.stroke();
        ctx.save(); ctx.translate(15,71); ctx.rotate(-half); ctx.textAlign='center'; ctx.font='bold 4px Arial, sans-serif'; ctx.fillText('HARNESS PLUG',0,0); ctx.restore();
        rows.forEach((r,k)=>{
          const y=32+k*15.5;
          ctx.beginPath(); ctx.moveTo(24,y); ctx.lineTo(46,y); ctx.stroke();
          rounded(ctx,46,y-6,50,12,2); ctx.stroke();
          ctx.font='bold 5.4px Arial, sans-serif'; ctx.fillText(r,49,y+.3,44);
        });
      },0,0,0,0,0,0,{roughness:.85,metalness:0},1536);
      const rowCue=halo(sheet,1.24,.34,.464,0,.03);
      const rowY=k=>.75-.3633*k;
      const photos=group(desk,1.5,.35,0,0,-.12);
      box(photos,white,2.1,1.62,.04,0,0,-.03,.03);
      decal(photos,2.0,1.52,(ctx,W)=>{
        ctx.fillStyle='#f6f6f2'; ctx.fillRect(0,0,W,128);
        ctx.fillStyle='#16191c'; ctx.font='bold 10px Arial, sans-serif'; ctx.textAlign='left'; ctx.textBaseline='middle';
        ctx.fillText('YOUR PLUG PHOTOS',8,12,W-16);
        ['A','B','C'].forEach((l,k)=>{
          const w=(W-16)/3-4, x=10+k*(w+4);
          ctx.fillStyle='#2b2f33'; ctx.fillRect(x,24,w,80);
          ctx.fillStyle='#b4b8bb'; rounded(ctx,x+8,46,w-16,40,4); ctx.fill();
          ctx.fillStyle='#eadfb8'; ctx.fillRect(x+4,28,18,14);
          ctx.fillStyle='#1d2126'; ctx.font='bold 11px Arial, sans-serif'; ctx.fillText(l,x+9,35.5);
        });
        ctx.fillStyle='#16191c'; ctx.font='bold 7px Arial, sans-serif'; ctx.fillText('COMPARE EACH ONE WITH THE DIAGRAM',8,116,W-16);
      },0,0,0,0,0,0,{roughness:.8,metalness:0},768);
      const decoder=group(desk,1.5,.62,0,0,-.18);
      box(decoder,ink,1.35,.82,.5,0,0,0,.08);
      box(decoder,slate,1.37,.1,.52,0,-.3,0,.03);
      card(decoder,['DECODER','IF REQUIRED · EXAMPLE'],1.15,.5,0,.06,.256,512);
      wire(decoder,rubber,.05,[[-.6,-.2,0],[-.85,-.35,.08],[-.95,-.75,.15],[-.95,-1.02,.2]],20);
      box(decoder,plugGrey,.3,.34,.26,-.95,-1.18,.2,.04);
      card(decoder,['DECODER LEAD'],1.0,.3,-.95,-1.52,.34);
      const decCue=halo(decoder,1.25,.6,0,.06,.27);
      const brake=group(desk,2.25,-.55,.1);
      wire(brake,white,.035,[[.35,.55,0],[.25,.1,.08],[0,-.3,.18],[-.25,-.5,.24]],20);
      cyl(brake,satin,.05,.22,-.33,-.56,.25,16,0,0,half);
      card(brake,['PARKING BRAKE','CHECK THE DIAGRAM'],1.25,.42,-.1,-.95,.32);
      target(1,sheet,'Vehicle diagram',.46,.4,.05);
      target(2,decoder,'Decoder label',0,.06,.27);
      extra=(t,inspect)=>{
        if(inspect){
          changeSubject(core,1,1); alt.visible=false;
          grow(nissan,1); for(const g of [...nissanTags,endTag]) grow(g,1);
          return;
        }
        alt.visible=true;
        const away=at(6.0,6.7)*(1-at(26.9,27.5));
        changeSubject(core,1-away,-1); changeSubject(desk,away,1);
        grow(photos,1-at(17.75,18.3)); grow(decoder,at(17.9,18.6)); grow(brake,at(21.3,22));
        // Categories light in spoken order, then the parking brake row.
        const k=seconds<13.9?0:seconds<14.4?1:seconds<15.4?2:seconds<16.5?3:4;
        const pb=at(21.9,22.3)*(1-at(25.2,25.7));
        rowCue.set(Math.max(at(13.3,13.6)*(1-at(17.3,17.7)),pb));
        rowCue.position.y=rowY(pb>0?5:k);
        decCue.set(at(18.4,18.8)*(1-at(21.1,21.5)));
        grow(nissan,at(29.3,30)); for(const g of nissanTags) grow(g,at(29.8,30.6));
        grow(endTag,at(35.6,36.3));
      };
    }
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
      const phase=!talking()?oldPhase:id==='main'?1-at(27.3,29.9):id==='fault'?at(44.99,48.1):oldPhase;
      const withdraw=soften(phase,.253,.868);
      plug.position.x=-.004-1.11*withdraw;
      const press=soften(phase,.043,.243)-soften(phase,.637,.903);
      latch.rotation.z=-.154+.154*press;
      stage.position.x=.239*withdraw-.083;
      // A straight pull stays aligned with the socket. Only the whole assembly turns.
      if(dec) stage.rotation.y-=.16;
      extra?.(t,inspect);
    };
  } else if (['avm','label','layout'].includes(id)) {
    function cam(p,x,y,facing) {
      const c=group(p,x,y,0,.04,facing);
      box(c,rubber,.536,.504,.426,0,0,0,.103);
      box(c,dark,.52,.498,.151,0,0,.177,.071);
      cyl(c,gun,.212,.109,0,0,.278,40,half);
      cyl(c,rubber,.188,.063,0,0,.348,40,half);
      sleeve(c,gun,.182,.146,.046,0,0,.381,half);
      sleeve(c,rubber,.147,.121,.021,0,0,.398,half);
      const optic=mesh(c,reuse('optic',()=>new T.SphereGeometry(.136,28,14)),glass,0,0,.391);
      optic.scale.z=.317;
      cyl(c,ink,.066,.012,0,0,.431,32,half);
      cyl(c,gun,.017,.009,-.048,.043,.433,20,half);
      for(const s of [-1,1]) box(c,dark,.045,.274,.212,.262*s,0,-.019,.02);
      return c;
    }
    stage.scale.setScalar(.894);
    const single=group(stage,-.29,1.12,0);
    cam(single,2.846,0,-.17);
    wire(single,rubber,.062,[[1.102,.042,0],[1.54,.069,0],[2,-.041,0],[2.612,0,0]]);
    cyl(single,gun,.137,.282,.879,.04,0,32,0,0,half);
    cyl(single,gold,.082,.182,.703,.04,0,32,0,0,half);
    box(single,ink,.448,.321,.279,1.158,.04,0,.081);
    for(let i=0;i<4;i++) box(single,ink,.042,.339,.301,1.068+.079*i,.04,0,.019);
    text(single,'SINGLE FEED',2.037,.439,-.792,.03,.15,charcoal);
    const four=group(stage);
    // Example 360 control box: black case, printed name only. Joying has not
    // confirmed this box, its plugs or any pin assignment.
    box(four,ink,.84,.89,.756,-2.386,-.33,0,.084);
    box(four,slate,.154,.807,.674,-2.834,-.33,0,.051);
    box(four,dark,.16,.952,.792,-2.642,-.33,0,.048);
    box(four,gun,.432,.126,.359,-2.305,.129,0,.052);
    for(let i=0;i<4;i++) box(four,dark,.041,.041,.316,-2.416+.071*i,.195,0,.019);
    for(const s of [-1,1]) box(four,dark,.651,.046,.789,-2.366,-.33+.334*s,0,.021);
    decal(four,.74,.5,(ctx,W,H)=>{
      ctx.fillStyle='#e9ebe7'; rounded(ctx,0,0,W,H,8); ctx.fill();
      ctx.fillStyle='#1c1f23'; ctx.textAlign='center'; ctx.textBaseline='middle';
      ctx.font='bold 54px Arial, sans-serif'; ctx.fillText('360°',W/2,50,W-16);
      ctx.font='bold 20px Arial, sans-serif'; ctx.fillText('EXAMPLE',W/2,100,W-16);
    },-2.36,-.33,.385,0,0,0,{roughness:.6,metalness:0});
    wire(four,rubber,.132,[[-2.137,-.33,0],[-1.49,-.33,0],[-1.296,-.33,0]]);
    cyl(four,slate,.25,.5,-1.224,-.33,0,24,0,0,half,.167);
    const tapeMat=plastic(0xeadfb8,.86);
    const leads=['FRONT','REAR','LEFT','RIGHT'].map((name,i)=>{
      const branch=group(four,-.986,-.33,0);
      const delta=(1.5-i)*.655;
      wire(branch,ink,.066,[[0,delta*.125,0],[.29,delta*.25,0],[.815,delta*.96,0],[1.043,delta,0],[1.881,delta,0]]);
      cyl(branch,rubber,.092,.149,1.836,delta,0,24,0,0,half);
      sleeve(branch,gun,.153,.11,.219,2.017,delta,0,0,half);
      // Tape wrapped round the lead; its flag stands clear above the cable.
      sleeve(branch,tapeMat,.084,.06,.15,1.304,delta,0,0,half,16);
      tape(branch,name,1.02,.34,1.304,delta+.24,0);
      for(let k=0;k<3;k++) sleeve(branch,rubber,.162,.14,.024,1.943+.047*k,delta,0,0,half,20);
      // Share batches across fixed branches. The movable coupling stays local.
      for(const piece of [...branch.children]){
        piece.position.add(branch.position);
        four.add(piece);
      }
      const camera=group(branch,2.127,delta,0);
      wire(camera,rubber,.062,[[.16,0,0],[.309,0,0],[.434,-.027,0],[.629,0,0]]);
      cyl(camera,ink,.128,.241,.121,0,0,26,0,0,half);
      cyl(camera,steel,.091,.166,-.081,0,0,26,0,0,half);
      const lock=group(camera,.148,0,0);
      sleeve(lock,satin,.159,.131,.124,0,0,0,0,half,10);
      box(lock,ink,.104,.055,.037,0,0,.154,.014);
      for(let k=0;k<3;k++) cyl(camera,rubber,.086,.027,.258+k*.05,0,0,18,0,0,half);
      const lens=cam(camera,.688,0,-.081);
      return {camera,lock,lens};
    });
    const dock=id==='layout'?null:group(stage);
    if(dock){
      // Schematic rear shell and keyed opening, with no electrical contacts.
      stage.scale.setScalar(.752);
      box(dock,gun,1.262,2.968,1.22,-3.723,-.318,0,.105);
      box(dock,dark,1.119,2.811,.095,-3.717,-.318,.628,.045);
      for(let i=0;i<5;i++) box(dock,ink,.742,.074,.05,-3.718,-1.487+i*.13,.679,.022);
      for(const s of [-1,1])fastener(dock,-3.71+s*.411,.924,.685);
      text(dock,'360°',1.003,.422,-3.71,-.472,.686,sea);
      const inlet=group(dock,-2.902,-.468,0,0,0,half);
      socketWalls(inlet,ink,1.123,.428,1.064,.085,.019,true);
      paddedRest(dock,2.696,-.469,-.214,1.704,3.28).rotation.x=half;
    }
    if(id==='layout') target(2,four,'Four camera leads',-1.226,-.33,.216);
    if(id==='avm'){
      target(1,leads[0].lens,'Camera lens',0,0,.438);
      target(2,four,'360° harness',-2.344,-.33,.415);
      target(3,single,'Single camera lead',.881,.04,.139);
    }
    if(id==='label'){
      target(1,four,'Branch label',.318,-.4175,.02);
      target(2,leads[2].lock,'Connector collar',0,0,.171);
    }
    pose=(t,inspect)=>{
      const focus=inspect?.39:t;
      stage.rotation.set(.084,.189-.328*soften(focus,0,1),0);
      single.position.y=1.301+.119*soften(focus,.038,.38);
      four.position.y=-.138;
      const dockGap=id==='avm'&&!inspect?(talking()?1-at(27.95,31.96):1-soften(t,.6,.728)):0;
      four.position.x=.687*dockGap;
      leads.forEach(({camera,lock,lens},i)=>{
        const moving=inspect?t:id==='layout'?t:1-t;
        const phase=inspect?moving:id==='avm'?1:id==='label'?
          (talking()?1-at(14.22+i*1.285,16.16+i*1.285):1-soften(t,.4+i*.028,.445+i*.028)):moving;
        const out=soften(phase,.159,.941);
        camera.position.x=2.129+.868*out-four.position.x;
        lock.position.x=.113+.055*soften(phase,.017,.156);
        lens.rotation.y=-.068-.133*out;
      });
    };
  } else if (id==='antenna') {
    // Compare fastening mechanisms without assigning either connector to a vehicle service.
    const a=group(stage,-1.398,0,0), b=group(stage,1.398,0,0);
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
    const push=group(stage,a.position.x,0,0), threaded=group(stage,b.position.x,0,0);
    sleeve(push,gun,.359,.284,1.005,0,.501,0);
    sleeve(push,bright,.389,.289,.161,0,.099,0);
    cyl(push,ink,.427,.206,0,1.086,0);
    cyl(push,steel,.293,.049,0,1.211,0);
    knurl(push,satin,.359,.238,5,44,0,.686,0);
    for(const y of [.544,.833]) sleeve(push,bezel,.369,.351,.033,0,y,0);
    const collar=group(threaded);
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
    text(stage,'PUSH-IN',1.494,.436,-1.398,-1.196,.597);
    text(stage,'THREADED',1.829,.436,1.398,-1.196,.597,sea);
    target(1,a,'Push-in example',0,.195,.345);
    target(2,push,'Mating sleeve',0,.498,.359);
    // Line 4: each supplied GPS, Wi-Fi, Bluetooth or cellular lead with its
    // own printed label. Shapes are illustrative, not Joying's actual leads.
    const pair=group(root), leadSet=group(root), leadRow=group(leadSet,0,-.12,0);
    pair.add(stage);
    const coax=plastic(0x17191c,.55);
    ['GPS','WiFi','BLUETOOTH','CELLULAR'].forEach((name,k)=>{
      const g=group(leadRow,(k-1.5)*1.42,0,0);
      cyl(g,ink,.12,.36,0,-1.12,0,24);
      sleeve(g,satin,.125,.085,.18,0,-1.38,0,0,0,24);
      wire(g,coax,.04,[[0,-.94,0],[0,-.5,.02],[.08,.1,.05],[0,.52,0]],24);
      if(k===0){ box(g,dark,.62,.62,.18,0,.82,0,.08); box(g,ink,.5,.5,.03,0,.82,.1,.04); }
      else if(k===3) box(g,dark,.46,.86,.07,0,.94,0,.03);
      else { cyl(g,ink,.06,.66,0,.86,0,16); sleeve(g,satin,.075,.055,.08,0,.56,0,0,0,16); }
      card(g,[name],.98,.32,0,-.42,.07,512);
    });
    batchRigid(leadSet);
    target(3,leadRow,'Lead labels',-2.13,-.42,.09);
    pose=(t,inspect)=>{
      const swap=inspect?0:talking()?at(25.95,26.7)*(1-at(37.95,38.7)):soften(t,.6,.64)*(1-soften(t,.8,.84));
      changeSubject(pair,1-swap,-1);
      changeSubject(leadSet,swap,1);
      const pushGap=inspect?sweep(t):talking()?1-at(16.24,19.63):1-soften(t,.4,.47);
      const p=inspect?t:talking()?1-at(20.3,25.4):1-soften(t,.47,.59);
      const twist=soften(p,.025,.712);
      const screwGap=.552*twist+.448*soften(p,.712,.965);
      a.position.y=-.244-.706*pushGap;
      b.position.y=-.218-.724*screwGap;
      push.position.y=a.position.y+.661+1.388*pushGap;
      threaded.position.y=b.position.y+.766+1.073*screwGap;
      collar.rotation.y=-pi*2*.592/.084*twist;
      stage.rotation.set(.117,inspect?.091:.204-.153*t,0);
      stage.position.y=-.082;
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
      const p=group(stage,x,.191,0);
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
        const port=group(stage,x,0,0);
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
        clip=group(p,.036,.043,-.402);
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
    const panel=group(stage,-.939,1.641,0);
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
    sleeve(panel,satin,.115,.062,.05,2.05,0,.555,half,0,32);
    cyl(panel,seam,.064,.02,2.05,0,.56,24,half);
    decal(panel,.42,.2,(ctx,W,H)=>{
      ctx.fillStyle='#d6d9dc'; ctx.font='bold 70px Arial, sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
      ctx.fillText('AUX',W/2,H/2+4,W-8);
    },1.62,0,.556,0,0,0,{roughness:.5,metalness:0});
    cyl(panel,gun,.2,.09,2.85,0,.565,40,half);
    cyl(panel,slate,.16,.03,2.85,0,.615,40,half);
    box(panel,gun,.12,.08,.1,2.85,.2,.56,.02);
    text(stage,'USB DATA',2.056,.443,-.943,-1.142,.542,sea);
    text(stage,'MIC',.994,.438,1.899,-1.142,.548);
    if(id==='usb'){
      target(1,tips[1],'USB-C data lead',0,.318,.241);
      target(2,tips[2],'External microphone',0,.598,.391);
      target(3,tips[1],'Cable strain relief',0,-.76,.171);
    } else {
      target(1,tips[2],'Mic for call test',0,.598,.391);
      target(2,tips[1],'USB-C data lead',0,.323,.24);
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
      const joy=group(list,1.2,.05,0);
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
        grow(offs[0],at(25.1,25.6)); grow(offs[1],at(26.8,27.3)); grow(joy,at(29.6,30.3));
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
      // Click-type torque wrench with newton-metre and inch-pound columns.
      // The barrel shows no setting: the value comes from the Nissan page.
      const holder=group(stage,0,.42,0,0,0,.14);
      const wrench=lay(holder,-2.55,0,0,[1,0,0],[0,-1,0]);
      wrench.scale.setScalar(1.72);
      torqueWrench(wrench,2.75,half);
      const socket=group(holder,-2.55,0,0,pi);
      socket.scale.setScalar(.8);
      driveSocket(socket,true);
      text(stage,'CHECK UNITS',2.056,.441,1.15,-1.55,.83,sea);
      target(1,wrench,'Wrench scale',.115,1.81,0);
      target(2,socket,'Drive socket',.41,.46,0);
      target(3,wrench,'Scale pointer',.11,2.26,0);
      pose=(t,inspect)=>{
        const separation=inspect?sweep(t):1-soften(t,.123,.779);
        const focus=inspect?.566:t;
        socket.position.y=-.17-1.1*separation;
        stage.rotation.set(.3-.2*soften(focus,.088,.899),-.22+.3*focus,0);
        stage.position.y=.2;
      };
    } else {
      // Ratchet, extension and a 10 mm socket on one drive line, with an
      // example 10 mm flange bolt for the fit check. Drive sizes match.
      const line=group(stage,0,0,0,0,0,.24), set=group(line);
      const wrench=lay(set,-2.25,0,0,[0,-1,.8],[1,0,0]);
      wrench.scale.setScalar(1.65);
      ratchet(wrench,1.5);
      const ext=group(set,0,0,0,0,0,-half), socket=group(set,0,0,0,0,0,-half);
      driveSocket(socket,true);
      ext.scale.setScalar(1.18);
      cyl(ext,bright,.167,.884,0,.778,0);
      sleeve(ext,steel,.299,.198,.475,0,.2375,0);
      cyl(ext,gun,.222,.095,0,.381,0);
      knurl(ext,satin,.299,.236,5,38,0,.232,0);
      for(const y of [.087,.376]) sleeve(ext,bezel,.305,.281,.031,0,y,0);
      sleeve(ext,nickel,.26,.166,.079,0,.488,0);
      for(const y of [.565,1.047]) sleeve(ext,gun,.171,.149,.021,0,y,0);
      cyl(ext,steel,.226,.237,0,1.215,0);
      box(ext,bright,.272,.392,.272,0,1.482,0,.031);
      cyl(ext,gun,.066,.02,.131,1.55,0,16,0,0,half);
      // Example flange bolt: hex head toward the socket, threads beyond.
      const bolt=group(line,1.08,0,0,0,0,-half);
      cyl(bolt,zinc,.26,.24,0,.12,0,6);
      cyl(bolt,zinc,.36,.05,0,.27,0,40);
      cyl(bolt,satin,.15,.75,0,.67,0,24);
      const helix=[];
      for(let i=0;i<=96;i++){const a=i*pi/8; helix.push([.152*Math.cos(a),.33+.7*i/96,.152*Math.sin(a)]);}
      wire(bolt,satin,.014,helix,96);
      const legend=group(stage);
      text(legend,'10 mm',1.168,.441,0,0,.53,sea);
      legend.legendMaterial=legend.children[0]?.material;
      target(1,socket,'10 mm socket',.41,.62,0);
      if(id==='tool-socket'){
        target(2,ext,'Square drive',.141,1.531,0);
        target(3,socket,'Socket joint',.41,.1,0);
      }
      if(id==='tools'){
        // The other items named in step 7: a nylon trim tool, a flashlight
        // and matching driver bits in a holder.
        const nylon=plastic(0xe1782f,.62);
        const lever=group(stage,-.25,-1.75,.25,0,0,.06);
        profile(lever,nylon,[[-1.05,-.12],[.55,-.15],[.95,-.05],[1.05,0],[.95,.05],[.55,.15],[-1.05,.12],[-1.12,0]],.09,.03);
        for(let i=0;i<6;i++) box(lever,nylon,.03,.2,.12,-.85+.11*i,0,.02,.01);
        flashlight(stage,1.55,-1.0,.2,0,0,.08);
        const bits=group(stage,3.0,-1.62,0);
        box(bits,ink,.9,.28,.36,0,0,0,.06);
        for(let i=0;i<4;i++){
          cyl(bits,satin,.06,.42,-.3+.2*i,.3,0,6);
          cyl(bits,steel,.035,.08,-.3+.2*i,.55,0,12,0,0,0,.06);
        }
      }
      pose=(t,inspect)=>{
        // Silent and spoken previews share one sequence: parts apart, the
        // drive joints seat, then the socket reaches the example bolt head.
        const join=inspect?1-sweep(t):soften(t,.36,.6);
        const reach=inspect?0:soften(t,.62,.76)*(1-soften(t,.9,.985));
        set.position.set(1.25*reach,0,0);
        line.position.set(-.3,1.0,0);
        ext.position.set(-2.06+.75*(1-join),.5*(1-join),0);
        socket.position.set(-.51+1.0*(1-join),.8*(1-join),0);
        const focus=inspect?.351:t;
        stage.rotation.set(.14+.12*focus,inspect?.12:.18-.3*focus,0);
        stage.position.set(id==='tools'?-.05:0,id==='tools'?.05:-.12,-.3);
        const fade=inspect?1:soften(t,.16,.24)*(1-soften(t,.56,.64))+soften(t,.84,.9);
        legend.visible=fade>0;
        if(legend.legendMaterial) legend.legendMaterial.opacity=fade;
        // Before the joints seat, the legend stands right of the socket, clear
        // of the bolt; later it sits under the seated socket.
        const early=!inspect&&t<.72;
        const lx=early?2.2:set.position.x+socket.position.x+.46, ly=early?.68:Math.min(socket.position.y,0)-.74, c=Math.cos(.24), sn=Math.sin(.24);
        legend.position.set(-.3+lx*c-ly*sn,1.0+lx*sn+ly*c,.5);
      };
    }
  } else if (id==='tool-bits') {
    const nylon=plastic(0xe1782f,.62), nylonLight=plastic(0xf0a060,.6);
    const driver=group(stage,0,.732,0,0,0,-half);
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
    cyl(driver,bright,.147,1.914,0,.218,0,6);
    sleeve(driver,bright,.212,.148,.501,0,1.361,0);
    sleeve(driver,gun,.223,.206,.109,0,1.494,0);
    knurl(driver,satin,.212,.238,5,26,0,1.299,0);
    sleeve(driver,ink,.226,.198,.039,0,1.547,0);
    // Fit a shoulder between the hex shank and the otherwise floating collar.
    cyl(driver,steel,.178,.075,0,1.126,0);
    const bit=group(driver);
    cyl(bit,satin,.143,.462,0,.194,0,6);
    cyl(bit,steel,.106,.127,0,.451,0);
    for(let i=0;i<2;i++) profile(bit,steel,[[-.117,.457],[.117,.457],[.046,.774],[-.046,.774]],.038,.007,0,0,0,0,i*half);
    const paddle=group(stage,0,-.561,0);
    profile(paddle,nylon,[[-2.651,.301],[-2.192,.339],[-1.394,.206],[1.088,.227],[1.892,.303],[2.468,.303],[2.468,-.312],[1.826,-.312],[1.062,-.231],[-1.394,-.206],[-2.187,-.336],[-2.651,-.308],[-2.183,0]],.081,.046);
    box(paddle,nylonLight,2.271,.316,.051,0,0,.095,.025);
    target(1,paddle,'Plastic trim lever',1.788,0,.083);
    target(2,paddle,'Forked end',-2.198,.166,.084);
    target(3,bit,'Driver tip',0,.573,.091);
    for(let i=0;i<9;i++) box(paddle,nylon,.061,.264,.058,-.732+.178*i,0,.139,.026,0,0,-.187);
    pose=(t,inspect)=>{
      const focus=inspect?.386:soften(t,0,1);
      const out=inspect?sweep(t):1-soften(t,.183,.826);
      driver.rotation.y=.212*soften(focus,.1,.85);
      bit.position.y=1.244+1.035*out;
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
    const timer=group(stage,2.85,.62,.1,-.15,-.35);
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
      const p=group(stage,i?1.769:-1.897,i?.613:-.679,i?-.188:.251,0,i?-.296:.163);
      box(p,rubber,1.397,1.393,.728,0,0,0,.258);
      box(p,i?caseYellow:orange,1.223,1.22,.777,0,0,0,.209);
      cyl(p,ink,.461,.122,0,0,.403,44,half);
      text(p,'METRIC',.842,.257,0,0,.474,null,frost);
      box(p,ink,.471,.144,.475,0,.681,0,.061);
      const strip=group(p,i?-.672:.672,-.484,0,0,i?pi:0);
      const tape=group(strip);
      box(tape,blade,1,.256,.089,.5,0,0,.018);
      const print=group(strip);
      for(let j=0;j<30;j++) box(print,ink,.012,j%5?.081:.172,.101,.105*j+.059,j%5?.073:.031,0,0);
      batchRigid(print);
      const ticks=print.children[0].geometry;
      const hook=group(strip);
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
    const spool=group(stage,2.95,-1.15,.2,.25); first.push(spool);
    for(const y of [-.33,.33]) cyl(spool,ink,.34,.07,0,y,0,36);
    cyl(spool,twine,.27,.6,0,0,0,36);
    knurl(spool,twine,.272,.56,9,40,0,0,0);
    wire(spool,twine,.018,[[.27,.1,.05],[.5,-.05,.2],[.75,-.25,.1]],10);
    const scope=group(stage,-3.0,1.25,.1,.3,0,-.5); first.push(scope);
    cyl(scope,satin,.05,1.1,0,-.55,0,16);
    cyl(scope,bright,.035,.7,0,-1.35,0,16);
    cyl(scope,rubber,.08,.4,0,-1.85,0,20);
    cyl(scope,mirror,.27,.025,0,.3,0,40,.5);
    sleeve(scope,satin,.29,.26,.045,0,.3,0,.5,0,40);
    const wipe=group(stage,-.25,-1.85,.35,.2); first.push(wipe);
    box(wipe,cloth,1.1,.07,.82,0,0,0,.03);
    box(wipe,cloth,1.1,.07,.4,0,.07,-.2,.03);
    const sheet=group(stage,-3.05,-1.65,.3,.4); first.push(sheet);
    box(sheet,white,1,.03,.7,0,0,0,.01);
    decal(sheet,.92,.62,(ctx,W,H)=>{
      ctx.fillStyle='#f4f4f1'; ctx.fillRect(0,0,W,H);
      for(let r=0;r<2;r++) for(let c=0;c<3;c++){
        ctx.fillStyle='#ffffff'; ctx.strokeStyle='#9aa1a8'; ctx.lineWidth=2;
        rounded(ctx,8+c*(W-16)/3,10+r*56,(W-16)/3-8,46,6); ctx.fill(); ctx.stroke();
      }
    },0,.02,0,-half,0,0,{roughness:.8,metalness:0});
    const sticks=group(stage,1.05,1.75,.2,.2,0,.3); later.push(sticks);
    for(const dz of [-.1,.1]) cyl(sticks,chalk,.06,.55,0,0,dz,16,0,0,half);
    const roll=group(stage,2.15,1.7,.1,.9); later.push(roll);
    sleeve(roll,painter,.4,.26,.24,0,0,0,0,0,40);
    sleeve(roll,core,.26,.22,.25,0,0,0,0,0,40);
    const card=group(stage,-.848,1.004,-.414,.051,-.204,.072);
    box(card,slate,1.846,1.112,.045,0,0,0,.021);
    text(card,'CARD',1.279,.418,0,0,.03,null,frost);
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
    const mount=group(stage,-1.235,-.266,0,.135);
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
      const pin=group(mount,s*.786,.117,0);
      pins.push(pin);
      cyl(pin,gun,.198,.069,.032*s,0,0,32,0,0,half);
      cyl(pin,bright,.138,.131,.122*s,0,0,6,0,0,half);
      cyl(pin,steel,.069,.231,-.112*s,0,0,24,0,0,half);
      for(let i=0;i<4;i++) cyl(pin,gun,.076,.012,-(.062+i*.041)*s,0,0,24,0,0,half);
    }
    const camera=group(mount,0,.119,0);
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
    const seal=group(stage,1.399,.201,0,half,.282);
    sleeve(seal,rubber,.662,.383,.579);
    for(const s of [-1,1]) sleeve(seal,ink,.804,.391,.218,0,s*.196,0);
    for(const y of [-.305,.305]) {
      sleeve(seal,rubber,.727,.689,.038,0,y,0);
      sleeve(seal,rubber,.561,.537,.021,0,y,0);
    }
    text(stage,'NO CUT YET',2.287,.495,.604,-1.29,.854,'#9e4024');
    // The kit's paper template behind the example bracket: compare first.
    decal(stage,2.5,1.9,(ctx,W,H)=>{
      ctx.fillStyle='#f3f1ea'; ctx.fillRect(0,0,W,H);
      ctx.strokeStyle='#2b3036'; ctx.lineWidth=2.5; ctx.setLineDash([9,7]);
      rounded(ctx,W*.2,H*.18,W*.6,H*.64,14); ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(W/2-16,H/2); ctx.lineTo(W/2+16,H/2); ctx.moveTo(W/2,H/2-16); ctx.lineTo(W/2,H/2+16); ctx.stroke();
      ctx.beginPath(); ctx.arc(W/2,H/2,10,0,2*pi); ctx.stroke();
      ctx.fillStyle='#2b3036'; ctx.font='bold 13px Arial, sans-serif'; ctx.textAlign='center'; ctx.fillText('TEMPLATE',W/2,H*.12);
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
    const glasses=group(stage,0,.693,0,.115);
    const clear=new T.MeshPhysicalMaterial({color:0xd4e4e8,roughness:.105,transparent:true,opacity:.36,depthWrite:false,clearcoat:.54,side:T.DoubleSide});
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
      const c=group(stage,1.17*s,-1.468,0);
      chocks.push(c);
      profile(c,rubber,[[-.874,0],[.869,0],[.869,1.037],[.532,1.011],[-.043,.478],[-.836,.211]],.847,.044);
      profile(c,orange,[[-.591,.111],[.708,.111],[.708,.866],[.568,.866],[.04,.366],[-.571,.166]],.033,.011,0,0,.471);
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
    const unit=group(parent);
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
      const pad=group(alt),radio=display(pad);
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
        const tray=group(gear,1.083*s,1.415,0,.48,0,.042*s);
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
      const phone=group(alt);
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
      const frame=group(packageSet);
      for(const s of [-1,1]){
        box(frame,dark,4.4,.282,.38,0,s*1.235,0,.093);
        box(frame,ink,.31,2.447,.378,s*2.038,0,0,.061);
        box(frame,slate,3.789,.038,.077,0,s*1.123,.171,.018);
        for(const u of [-1,1])fastener(frame,s*2.039,u*.93,.193);
      }
      const extras=group(alt);
      // Separate folded fabric without suggesting a calibration pattern.
      for(let j=0;j<4;j++){
        box(extras,j%2?white:ivory,2.381,1.65,.161,-1.295,.11,.159*j,.077,0,0,.018*j);
        box(extras,slate,.112,1.663,.174,-1.295-.917*Math.cos(.018*j),.11-.917*Math.sin(.018*j),.159*j,.035,0,0,.018*j);
      }
      const mic=group(extras,1.989,.657,0,0,0,-.22);
      cyl(mic,slate,.303,.72);
      cyl(mic,rubber,.371,.593,0,.24,0);
      for(let j=0;j<6;j++)sleeve(mic,ink,.378,.337,.044,0,.039+j*.091,0);
      box(mic,gun,.215,.718,.089,.305,-.35,0,.044);
      wire(mic,seam,.067,[[0,-.32,0],[.004,-.78,0],[.491,-.92,0],[.746,-.672,0]]);
      const usb=group(extras,.599,.27,0,.26,-.27,.138);
      box(usb,rubber,.865,.538,1.15,0,0,-.19,.101);
      box(usb,satin,.767,.349,.223,0,0,.446,.024);
      box(usb,seam,.679,.278,.036,0,0,.557,.016);
      box(usb,white,.597,.081,.044,0,.049,.575,.017);
      wire(usb,ink,.071,[[0,0,-.694],[0,-.427,-.971],[.372,-.814,-.826],[.674,-.709,-.766]]);
      const antenna=group(extras,1.19,-1.02,0,.12,-.36);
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
      const wheel=group(controls,-1.12,.08,0,.08);
      wheel.scale.setScalar(.86);
      srWheel(wheel);
      const port=group(controls,1.62,.74,0,.06,-.3);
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
      const reverseSignal=tile(controls,'reverse','AUTO REVERSE',2.16,-.58,.15,.72);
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
      target(3,rear,'Rear camera',0,0,.894);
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
  function seek(t,inspect,spoken) {
    seconds=inspect?undefined:spoken;
    if(!inspect&&!talking()&&Number.isFinite(t)){
      // The silent preview uses five equally weighted action beats.
      const cues={
        off:[0,7.9655,19.5804,28.1681,35.5066,43],
        reconnect:[0,6.4618,18.614,32.0629,46.8784,57],
        plugs:[0,6.2864,15.7401,24.1199,33.2433,42],
        main:[0,6.0156,17.7518,26.9647,38.544,48],
        label:[0,5.6653,14.2006,26.3725,37.8659,46],
        function:[0,12.6009,25.3935,39.7984,48.9374,62.7829],
        fault:[0,7.1385,21.4554,35.4055,49.0803,59.743],
        antenna:[0,5.5474,16.2381,25.9505,37.9448,48.4106]
      }[id];
      if(cues){
        const step=Math.max(0,Math.min(5,t*5)),i=Math.min(4,Math.floor(step));
        seconds=cues[i]+(step-i)*(cues[i+1]-cues[i]);
      }
    }
    pose(Number.isFinite(t)?Math.max(0,Math.min(1,t)):0,inspect);
    root.updateMatrixWorld(true);
  }
  const update=(_id,t,spoken)=>seek(t,false,spoken);
  const study=(_id,t)=>seek(t,true);
  batchRigid(stage);
  applyFinishes(root);
  cache.clear();
  moving.clear();
  update(id,0);
  return {root,update,study,focus,narrated:true};
}
