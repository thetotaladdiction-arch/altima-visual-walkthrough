// Illustrative parts. Dimensions below are model coordinates, never vehicle specifications.
// The guides use +Z for the inspection view. Every pose is a pure function of playback time.
export function makeDetail(T, id) {
  const root = new T.Group();
  root.name = 'Clearance study · ' + id;
  const pi = Math.PI, half = pi / 2;
  const soften = (t, a, b) => {
    const v = Math.min(1, Math.max(0, (t-a)/(b-a)));
    return v*v*(3-2*v);
  };
  const inspectDuring=(t,start,open,close,finish)=>soften(t,start,open)-soften(t,close,finish);
  const plastic = (color, roughness=.47, metalness=0) =>
    new T.MeshStandardMaterial({color, metalness, roughness});
  const ink=plastic(0x112b3b), rubber=plastic(0x19242c,.72), slate=plastic(0x405969),
        dark=plastic(0x273c49), white=plastic(0xe1e9e6), ivory=plastic(0xf2ede0),
        teal=plastic(0x078675,.37), orange=plastic(0xea883c),
        gun=plastic(0x667989,.39,.68),
        steel=plastic(0xc0d1da,.26,.69), bright=plastic(0xd8e4e7,.18,.77),
        glass=plastic(0x244361,.13,.42);
  const midnight=plastic(0x21262b,.265,.46);
  const brushed=plastic(0x9aa6aa,.36,.74);
  const graphiteTrim=plastic(0x25292d,.425,.035);
  const glossTrim=plastic(0x171b1f,.225,.11);
  const stitching=plastic(0xc88859,.67,.04);
  const charcoal='#122e3e', sea='#056d5e', frost='#f6faf9';
  function put(p,obj,x=0,y=0,z=0,rx=0,ry=0,rz=0) {
    obj.position.set(x,y,z);
    obj.rotation.set(rx,ry,rz,'YXZ');
    p.add(obj);
    return obj;
  }
  const group=(p,...a)=>put(p,new T.Group(),...a);
  const mesh=(p,geo,m,...a)=>put(p,new T.Mesh(geo,m),...a);
  const stage=group(root);
  const cache = new Map();
  function reuse(key, build) {
    if (!cache.has(key)) cache.set(key,build());
    return cache.get(key);
  }
  // Procedural relief shared by each piece of a given finish.
  function grain(material, strength, pitch, fuzzy=false) {
    const pixelCount=64;
    const values=new Uint8Array(pixelCount*pixelCount*4);
    let seed=7247;
    for(let y=0;y<pixelCount;y++)for(let x=0;x<pixelCount;x++){
      seed=(Math.imul(1664525,seed)+1013904223)>>>0;
      const speckle=seed/4294967296;
      const weave=Math.sin(half*x+pi*y)*Math.sin(half*y);
      const value=Math.round(fuzzy ? 126+60*weave+56*(speckle-.5) : 115+96*speckle);
      const index=4*(y*pixelCount+x);
      values.set([value,value,value,255],index);
    }
    const tex=new T.DataTexture(values,pixelCount,pixelCount);
    tex.wrapS=tex.wrapT=T.RepeatWrapping;
    tex.generateMipmaps=true;
    tex.magFilter=T.LinearFilter;
    tex.minFilter=T.LinearMipmapLinearFilter;
    tex.repeat.set(pitch,pitch);
    tex.needsUpdate=true;
    const finish=material.clone();
    finish.bumpMap=tex;
    finish.bumpScale=strength;
    return finish;
  }
  // Recesses in one continuous molding remain shaded as the piece moves.
  // Store the ambient tint in the existing vertices, without decal textures.
  const shaded=new Map();
  function recess(part,brightness){
    const g=part.geometry, pos=g.attributes.position, rgb=new Uint8Array(pos.count*3);
    for(let i=0;i<pos.count;i++){
      const v=Math.round(255*brightness(pos.getX(i),pos.getY(i),pos.getZ(i),i));
      rgb.fill(v,3*i,3*i+3);
    }
    g.setAttribute('color',new T.BufferAttribute(rgb,3,true));
    const m=part.material;
    if(!shaded.has(m)){
      const lined=m.clone();
      lined.vertexColors=true;
      shaded.set(m,lined);
    }
    part.material=shaded.get(m);
  }
  // Lay the grid lines along the edge fillets, preserving flat planes even on thin shells.
  function box(p,m,w,h,d,x=0,y=0,z=0,r=.028,...rot) {
    return mesh(p,boxShape(w,h,d,r),m,x,y,z,...rot);
  }
  function boxShape(w,h,d,r){
    const R = Math.min(r,w*.499,h*.499,d*.499);
    const geo = reuse([w,h,d,R].join('/'),()=>{
      if (!R) return new T.BoxGeometry(w,h,d);
      const n=5, g=new T.BoxGeometry(w,h,d,n,n,n);
      const {position:v,normal:q}=g.attributes;
      const pos=new T.Vector3(),flat=new T.Vector3();
      const inner=new T.Vector3(w/2-R,h/2-R,d/2-R),low=inner.clone().negate();
      const edge=(a,b)=>Math.sign(a)*(b/2-R+R*(Math.abs(a/b)*n-.5)/2);
      for(let i=0;i<v.count;i++) {
        pos.set(edge(v.getX(i),w),edge(v.getY(i),h),edge(v.getZ(i),d));
        flat.copy(pos).clamp(low,inner);
        pos.sub(flat).normalize();
        q.setXYZ(i,pos.x,pos.y,pos.z);
        pos.multiplyScalar(R).add(flat);
        v.setXYZ(i,pos.x,pos.y,pos.z);
      }
      return g;
    });
    return geo;
  }
  // Cylinders and revolved sections share a local Y axis.
  function cyl(p,m,r,h,x=0,y=0,z=0,n=32,rx=0,ry=0,rz=0,bottom=r) {
    const k=['c',r,h,n,bottom].join('/');
    return mesh(p,reuse(k,()=>new T.CylinderGeometry(r,bottom,h,n)),m,x,y,z,rx,ry,rz);
  }
  function sleeve(p,m,outer,inner,h,x=0,y=0,z=0,rx=0,rz=0,n=40) {
    const r=Math.min(.022,(outer-inner)*.33,h*.2), a=h/2;
    const pts=[[outer,-a+r],[outer,a-r],[outer-r,a],[inner+r,a],[inner,a-r],
      [inner,-a+r],[inner+r,-a],[outer-r,-a],[outer,-a+r]];
    const geo=reuse(['s',outer,inner,h,n].join('/'),()=>
      new T.LatheGeometry(pts.map(v=>new T.Vector2(...v)),n));
    return mesh(p,geo,m,x,y,z,rx,0,rz);
  }
  function wire(p,m,r,points,n=36) {
    const path=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)));
    return mesh(p,new T.TubeGeometry(path,n,r,12,false),m);
  }
  function text(p,str,w,h,x,y,z,bg=charcoal,fg=frost,rx=0,ry=0,rz=0) {
    if (typeof document==='undefined') return;
    const c=document.createElement('canvas');
    c.height=256; c.width=Math.ceil(256*w/h);
    const ctx=c.getContext('2d');
    if (!ctx) return;
    ctx.scale(2,2);
    if(bg) {
      ctx.fillStyle=bg;
      if(ctx.roundRect) { ctx.beginPath(); ctx.roundRect(0,0,c.width/2,128,17); ctx.fill(); }
      else ctx.fillRect(0,0,c.width/2,128);
    }
    ctx.fillStyle=fg; ctx.font='bold 88px Arial, sans-serif';
    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText(str,c.width/4,69,c.width*.45);
    const tex=new T.CanvasTexture(c);
    tex.colorSpace=T.SRGBColorSpace; tex.anisotropy=4;
    const mat=new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,toneMapped:false});
    const tag=mesh(p,new T.PlaneGeometry(w,h),mat,x,y,z,rx,ry,rz);
    tag.name=str;
    return tag;
  }
  function boot(p,x,y,z,size=1) {
    const g=group(p,x,y,z); g.scale.setScalar(size);
    const flare=[[.078,-.202],[.092,-.21]];
    for(let j=0;j<5;j++){
      const x=.096+j*.011,y=-.193+j*.075;
      flare.push([x,y],[x+.013,y+.009],[x+.015,y+.028],[x+.01,y+.041],[x,y+.047],[x+.002,y+.069]);
    }
    flare.push([.147,.19],[.079,.193],[.078,-.202]);
    const relief=turn(g,soft,flare,0,0,0,0,0,28);
    recess(relief,(x,y,z,i)=>{
      const k=i%flare.length;
      return k<2||k>=32 ? .67 : [.57,.89,1,.91,.66,.59][(k-2)%6];
    });
    return g;
  }

  
  const enamel=plastic(0x426983,.245,.54), polished=plastic(0xabc9d3,.107,.865);
  const smoke=plastic(0x567f92,.135,.43);
  const satin=plastic(0x697e88,.32,.61), graphite=plastic(0x334b55,.354,.26);
  const soft=plastic(0x2a3941,.59,.035), obsidian=plastic(0x101d24,.28,.14);
  const brightEdge=plastic(0xb9d0d2,.235,.74), accent=plastic(0x138777,.285,.28);
  const materials={rubber,slate,steel,smoke,glass,gun,bright,ivory,ink,teal,polished,
    enamel,satin,graphite,soft,obsidian,brightEdge,accent};
  for(const [key,mat] of Object.entries(materials)) mat.name='Detail · '+key;
  rubber.roughness=.625;
  enamel.color.setHex(0x3b647b);
  polished.color.setHex(0xbad3da);
  // v25 true-colour finishes, matched privately to photos of the owner's black SR
  // with its black interior and orange stitching. Shared by every lesson.
  function lacquer(name,color,roughness,metalness,clearcoat=.6,clearcoatRoughness=.12){
    const m=new T.MeshPhysicalMaterial({name:'Car · '+name,color,roughness,metalness,clearcoat,clearcoatRoughness});
    // Cel bands only. The satin grit would dull a clear coat.
    m.userData.nativeFinish=true;
    return m;
  }
  function tone(name,color,roughness,metalness=0,emissive=0){
    return new T.MeshStandardMaterial({name:'Car · '+name,color,roughness,metalness,emissive});
  }
  // Paint matches the context sedan once the studio converts its clear coat.
  const paint=lacquer('Black paint',0x202128,.315,.62,.78,.115);
  const piano=lacquer('Piano black',0x101318,.2,.3,.72,.08);
  const chrome=tone('Satin chrome',0xc7ccd1,.24,.92);
  const darkChrome=tone('Dark satin chrome',0x868e96,.28,.86);
  const trimBlack=grain(tone('Grained black trim',0x1d1f22,.64,.02),.008,30);
  const softBlack=grain(tone('Soft-touch black',0x232528,.5,.02),.005,44);
  const rubberBlack=tone('Black rubber',0x17191c,.84);
  const charcoal2=tone('Charcoal plastic',0x2d2f33,.7,.02);
  const thread=tone('Orange stitching',0xd2693a,.6);
  const tint=lacquer('Tinted glass',0x1e2a33,.08,.5,.9,.04);
  const redLens=tone('Red lens',0x9d1420,.22,.26,0x3e0003);
  const amberLens=tone('Amber lens',0xd17a1f,.24,.22,0x3a1800);
  const clearLens=tone('Clear lens',0xbfc7ce,.12,.45);
  const greyCarpet=grain(tone('Grey carpet',0x55575a,.97),.032,22,true);
  const blackFelt=grain(tone('Black felt',0x26272a,.96),.026,26,true);
  // Crisp printed marks (switch icons, badges, lettering). Power-of-two canvases
  // keep a full mip chain, so the art stays sharp when zoomed and calm when small.
  function printed(width,height,draw){
    if(typeof document==='undefined')return null;
    const c=document.createElement('canvas');
    c.width=width;c.height=height;
    const g=c.getContext('2d');
    if(!g)return null;
    draw(g,width,height);
    const tex=new T.CanvasTexture(c);
    tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
    tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;
    return tex;
  }
  function decalMaterial(tex,roughness=.5,metalness=0){
    const m=new T.MeshStandardMaterial({map:tex,transparent:true,depthWrite:false,roughness,metalness,
      polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
    m.name='Car · printed detail';
    return m;
  }
  // All marks of one part share a draw call. Each mark is
  // [x,y,z,width,height,u0,v0,u1,v1,rz] in the part's local frame, facing +z.
  function decals(p,mat,marks){
    if(!mat?.map)return null;
    const pos=[],uv=[],nrm=[],idx=[];
    for(const [x,y,z,w,h,u0,v0,u1,v1,rz=0] of marks){
      const c=Math.cos(rz),s=Math.sin(rz),base=pos.length/3;
      for(const [a,b,u,v] of [[-.5,-.5,u0,v0],[.5,-.5,u1,v0],[.5,.5,u1,v1],[-.5,.5,u0,v1]]){
        pos.push(x+a*w*c-b*h*s,y+a*w*s+b*h*c,z);uv.push(u,v);nrm.push(0,0,1);
      }
      idx.push(base,base+1,base+2,base,base+2,base+3);
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setAttribute('normal',new T.Float32BufferAttribute(nrm,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setIndex(idx);
    const d=mesh(p,g,mat);d.renderOrder=2;
    return d;
  }
  // Parametric skin f(u,v,target) for sculpted trim, lofted lips and lenses.
  // Faces point along du x dv. closeU wraps the u direction into a ring.
  function surface(p,m,nu,nv,f,closeU=false){
    const cols=closeU?nu:nu+1,v=new T.Vector3();
    const pos=new Float32Array(cols*(nv+1)*3),uv=new Float32Array(cols*(nv+1)*2),idx=[];
    for(let j=0;j<=nv;j++)for(let i=0;i<cols;i++){
      f(i/nu,j/nv,v);const k=j*cols+i;
      pos[3*k]=v.x;pos[3*k+1]=v.y;pos[3*k+2]=v.z;uv[2*k]=i/nu;uv[2*k+1]=j/nv;
    }
    for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){
      const a=j*cols+i,b=j*cols+(closeU?(i+1)%nu:i+1),c=a+cols,d=b+cols;
      idx.push(a,b,d,a,d,c);
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.BufferAttribute(pos,3));
    g.setAttribute('uv',new T.BufferAttribute(uv,2));
    g.setIndex(idx);g.computeVertexNormals();
    return mesh(p,g,m);
  }
  // Fuse rotated copies (stitches, ribs, perforations) into one static mesh.
  // Each placement is [x,y,z,rx,ry,rz,scale] with Euler order YXZ.
  function place(p,m,shape,list){
    const src=shape.index?shape:shape.setIndex([...Array(shape.attributes.position.count).keys()]);
    const a=src.attributes.position,n=src.attributes.normal,t=src.attributes.uv,tri=src.index.array;
    const pos=[],nrm=[],uv=[],idx=[],o=new T.Object3D(),v=new T.Vector3(),q=new T.Matrix3();
    for(const [x,y,z,rx=0,ry=0,rz=0,s=1] of list){
      o.position.set(x,y,z);o.rotation.set(rx,ry,rz,'YXZ');o.scale.setScalar(s);o.updateMatrix();
      q.getNormalMatrix(o.matrix);
      const base=pos.length/3;
      for(let i=0;i<a.count;i++){
        v.fromBufferAttribute(a,i).applyMatrix4(o.matrix);pos.push(v.x,v.y,v.z);
        v.fromBufferAttribute(n,i).applyMatrix3(q).normalize();nrm.push(v.x,v.y,v.z);
        uv.push(t?t.getX(i):0,t?t.getY(i):0);
      }
      for(let k=0;k<tri.length;k++)idx.push(base+tri[k]);
    }
    shape.dispose();
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setAttribute('normal',new T.Float32BufferAttribute(nrm,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setIndex(idx);
    return mesh(p,g,m);
  }
  // Side blind spot indicator, drawn as a small car with radar arcs.
  function blindSpotIcon(g,x,y,s,color){
    g.save();g.translate(x,y);g.scale(s,s);
    g.strokeStyle=g.fillStyle=color;g.lineWidth=.07;g.lineCap='round';g.lineJoin='round';
    g.beginPath();g.moveTo(-.18,.32);g.lineTo(-.18,-.12);g.quadraticCurveTo(-.18,-.3,0,-.3);
    g.quadraticCurveTo(.18,-.3,.18,-.12);g.lineTo(.18,.32);g.closePath();g.stroke();
    g.fillRect(-.12,-.18,.24,.1);
    for(const r of [.3,.42]){g.beginPath();g.arc(.06,.06,r,-.5,.5);g.stroke();}
    g.restore();
  }
  // Shared local profiles and a few fused repeats instead of a draw call per rib.
  function turn(p,m,points,x,y,z,rx=half,rz=0,count=44) {
    const key='lathe/'+count+'/'+points.flat().join(',');
    const geo=reuse(key,()=>new T.LatheGeometry(points.map(v=>new T.Vector2(...v)),count));
    return mesh(p,geo,m,x,y,z,rx,0,rz);
  }
  function repeats(p,m,shape,centers) {
    const positions=[],normals=[],idx=[],uv=[];
    const a=shape.attributes.position,b=shape.attributes.normal;
    for(const [dx,dy,dz] of centers){
      const base=positions.length/3;
      for(let i=0;i<a.count;i++){
        positions.push(a.getX(i)+dx,a.getY(i)+dy,a.getZ(i)+dz);
        normals.push(b.getX(i),b.getY(i),b.getZ(i));
        uv.push(shape.attributes.uv.getX(i),shape.attributes.uv.getY(i));
      }
      const triangles=shape.index?.array;
      for(let k=0;k<(triangles?.length??a.count);k++)idx.push(base+(triangles?triangles[k]:k));
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    geo.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    geo.setIndex(idx);
    shape.dispose();
    return mesh(p,geo,m);
  }
  // Closed outlines retain a continuous feathered lip at corners and through bevels.
  function edgeLine(p,m,edge,r,scale,z) {
    const path=new T.CatmullRomCurve3(edge.slice(0,-1).map(v=>new T.Vector3(v.x*scale,v.y*scale,z)),true);
    return mesh(p,new T.TubeGeometry(path,88,r,7,true),m);
  }
  function glaze(p,m,edge,scale,z,height) {
    // Smooth, shallow optical face. Reflections follow the glass instead of painted streaks.
    const vertices=[0,0,z+height],uv=[.5,.5],indices=[],normals=[0,0,1];
    const axisX=Math.max(...edge.map(v=>Math.abs(v.x)))*scale;
    const axisY=Math.max(...edge.map(v=>Math.abs(v.y)))*scale;
    const n=new T.Vector3();
    const count=edge.length-1;
    for(let j=1;j<=8;j++){
      const u=j/8;
      for(let i=0;i<count;i++){
        const x=edge[i].x*scale*u,y=edge[i].y*scale*u;
        vertices.push(x,y,z+height*(1-u*u));
        uv.push(.5+x*.278,.5+y*.433);
        // One continuous optical normal field, independent of the asymmetric rim.
        n.set(2*height*x/(axisX*axisX),2*height*y/(axisY*axisY),1).normalize();
        normals.push(n.x,n.y,n.z);
        const a=1+(j-1)*count+i,b=1+(j-1)*count+(i+1)%count;
        if(j===1)indices.push(0,b,a);
        else indices.push(a-count,b-count,a,a,b-count,b);
      }
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    geo.setIndex(indices);
    geo.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
    return mesh(p,geo,m);
  }
  function cut(p,m,outline,depth,bevel,...pose) {
    const s=new T.Shape();
    s.moveTo(...outline[0]);
    for (const point of outline.slice(1)) {
      if (point.length===2) s.lineTo(...point);
      else s.bezierCurveTo(...point);
    }
    s.closePath();
    const geo=new T.ExtrudeGeometry(s,{depth,bevelSegments:4,bevelSize:bevel,bevelThickness:bevel,curveSegments:16});
    geo.translate(0,0,-depth/2);
    return mesh(p,geo,m,...pose);
  }
  // Flexible leads follow their moving endpoints. Attribute buffers stay allocated.
  function flex(p,m,r,n=36) {
    const g=wire(p,m,r,[[0,0,0],[1,0,0],[2,0,0]],n);
    const geo=g.geometry, {position,normal}=geo.attributes;
    const v=new T.Vector3(),q=new T.Vector3();
    // Corrugated loom guard moves with the cable at fixed arc length. Profile and
    // radial samples are allocated once, so playback does not rebuild its geometry.
    const radii=Array.from({length:n+1},(_,j)=>{
      const u=j/n;
      const coverage=soften(u,.205,.262)*(1-soften(u,.72,.766));
      return r+coverage*(.017+.009*Math.cos(u*74*pi));
    });
    return curve=>{
      const f=curve.computeFrenetFrames(n,false), inverseStep=n/(2*curve.getLength());
      for(let j=0;j<=n;j++) {
        curve.getPointAt(j/n,v);
        const slope=(radii[Math.min(j+1,n)]-radii[Math.max(0,j-1)])*inverseStep;
        for(let k=0;k<=12;k++) {
          const a=pi*k/6,i=j*13+k;
          q.copy(f.normals[j]).multiplyScalar(-Math.cos(a)).addScaledVector(f.binormals[j],Math.sin(a));
          const radius=radii[j];
          position.setXYZ(i,v.x+q.x*radius,v.y+q.y*radius,v.z+q.z*radius);
          q.addScaledVector(f.tangents[j],-slope).normalize();
          normal.setXYZ(i,q.x,q.y,q.z);
        }
      }
      normal.needsUpdate=position.needsUpdate=true;
      geo.computeBoundingSphere();
    };
  }
  function moldedPlug(p) {
    const c=group(p);
    box(c,rubber,.835,.629,.664,-.424,0,0,.102);
    const grip=box(c,dark,.621,.594,.707,-.372,0,0,.071);
    recess(grip,(x,y,z)=>.62+.23*soften(Math.abs(y),.21,.29)+.15*soften(-x,.16,.3));
    const ribs=repeats(c,graphite,boxShape(.044,.497,.746,.019),
      Array.from({length:4},(_,i)=>[-.563+i*.126,0,0]));
    recess(ribs,(x,y,z)=>.62+.38*soften(Math.abs(z),.343,.373));
    box(c,teal,.219,.684,.756,-.064,0,0,.081);
    box(c,ink,.194,.521,.532,.104,0,0,.031);
    box(c,slate,.023,.363,.409,.2,0,0,.011);
    box(c,teal,.391,.102,.223,-.264,.322,0,.044);
    for(const sign of [-1,1]){
      box(c,soft,.338,.078,.614,-.651,sign*.253,0,.037);
      box(c,obsidian,.545,.044,.631,-.446,sign*.28,0,.017);
    }
    box(c,graphite,.06,.598,.664,.026,0,0,.029);
    box(c,obsidian,.038,.401,.461,.195,0,0,.016);
    box(c,slate,.027,.326,.368,.215,0,0,.011);
    sleeve(c,graphite,.26,.172,.076,-.816,0,0,0,half,30);
    boot(c,-1.003,0,0,1.563).rotation.z=-half;
    wire(c,rubber,.103,[[-1.203,0,0],[-1.499,-.04,0],[-1.66,-.241,.036],[-1.75,-.593,.113],[-1.851,-.834,.191]]);
    return c;
  }
  // A study is a section view, not a removal procedure. Its slider is a pure pose,
  // independent of the last guided frame. Labels live outside moving layers.
  let pose;
  // Focus belongs to the illustrated assembly, never to a guessed fastener or
  // vehicle coordinate. Group transforms survive batching of their child meshes.
  let locate;
  // The studio reads a focus mark every frame and keeps none, so each label
  // reuses one mark object instead of allocating per frame.
  const marks=new Map();
  function at(parent,label,x=0,y=0,z=0){
    for(let o=parent;o;o=o.parent)if(!o.visible)return null;
    let mark=marks.get(label);
    if(!mark)marks.set(label,mark={point:new T.Vector3(),label});
    mark.point.set(x,y,z).applyMatrix4(parent.matrixWorld);
    return mark;
  }
  function focus(which,index){
    if(which!==id||!Number.isInteger(index)||index<1||index>3)return null;
    return locate(index);
  }
  const note = (str,w,x,y,bg=charcoal) => text(root,str,w,.397,x,y,.21,bg);
  const amber = '#924021';
  const linen = plastic(0xaed6d4,.29,.14);
  const amberMetal=plastic(0xeeb14e,.34,.16);
  const section=plastic(0x71cabb,.34,.18);
  function markLayer(p, name) { p.name=name; return p; }
  // Faint witness lines connect illustrative layers only while they separate.
  function witness(p) {
    const dots=Array.from({length:8},()=>cyl(p,teal,.017,.11,0,0,0,8));
    const axis=new T.Vector3(0,1,0), line=new T.Vector3();
    return (a,b)=>{
      line.subVectors(b,a);
      const len=line.length();
      line.normalize();
      for(let i=0;i<dots.length;i++){
        const m=dots[i];
        m.visible=len>.45;
        m.scale.y=len*.68;
        m.position.lerpVectors(a,b,(i+.5)/dots.length);
        m.quaternion.setFromUnitVectors(axis,line);
      }
    };
  }
  if (id==='boot') {
    // v25: the black rubber boot of the owner's front door, between the black-paint
    // door front face and the hinge pillar. It follows the usual Nissan form: a
    // flattened oval accordion with molded flanges. Type illustration, never a
    // measured part, a confirmed route or a pass-through.
    const bellows=group(stage,.41,.07,0);
    const oval=.64;
    const bootRubber=grain(tone('Door boot rubber',0x313337,.72),.012,10);
    bootRubber.side=T.DoubleSide;
    const flangeRubber=grain(tone('Boot flange rubber',0x2a2c2f,.62),.009,18);
    const cutRubber=tone('Rubber section',0x686c72,.86);
    cutRubber.side=T.DoubleSide;
    const cutMetal=tone('Cut sheet metal',0xb3b8bd,.55,.15);
    // Same black paint, carrying a vertical sky reflection in its vertex colours.
    const wallPaint=paint.clone();
    wallPaint.name='Car · Black paint, section';
    wallPaint.color.setHex(0x36383f);
    wallPaint.vertexColors=true;
    const nylon=grain(tone('Natural connector housing',0xb7b8b3,.52),.004,26);
    const blackPlastic=tone('Black connector housing',0x1e2023,.5);
    const bodyHalf=tone('Dark grey connector housing',0x393c41,.55);
    const lever=tone('Gloss black lever',0x141518,.3,.05);
    const tape=tone('Black harness tape',0x191a1d,.4);
    const insulation=[0x1c1d20,0x3e4145,0x5f6368,0x8f9398].map((c,i)=>tone('Wire insulation '+(i+1),c,.48));
    // A rounded square wave (valley arcs, straight flanks, crest arcs) with a
    // constant wall, so the cut faces read as one molded rubber skin.
    const cuffs=[-.7,1.62], first=-.6, last=1.5, folds=12, pitch=(last-first)/folds;
    const valley=.45, crest=.64, skinWall=.028, bead=pitch/4;
    const outer=[[cuffs[0],valley]], inner=[[cuffs[0],valley-skinWall]];
    const arc=(list,cx,cy,r,a0,a1,n)=>{
      for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;list.push([cx+r*Math.cos(a),cy+r*Math.sin(a)]);}
    };
    for(let j=0;j<=folds;j++){
      const xv=first+j*pitch, endFold=j===0||j===folds;
      const a0=j===0?-half:-pi, a1=j===folds?-half:0;
      arc(outer,xv,valley+bead,bead,a0,a1,endFold?3:6);
      arc(inner,xv,valley+bead,bead+skinWall,a0,a1,endFold?3:6);
      if(j<folds){
        // The end folds taper slightly into the cuffs.
        const top=crest-(j===0||j===folds-1?.035:0);
        arc(outer,xv+2*bead,top-bead,bead,pi,0,6);
        arc(inner,xv+2*bead,top-bead,bead-skinWall,pi,0,6);
      }
    }
    outer.push([cuffs[1],valley]);
    inner.push([cuffs[1],valley-skinWall]);
    const profile=outer.concat(inner.reverse());
    profile.push(profile[0]);
    const cutFace=new T.ShapeGeometry(new T.Shape(profile.map(([x,y])=>new T.Vector2(x,y))));
    const sectionFaces=[];
    const movingSleeves=[];
    const movingWires=[];
    const bundleRings=[];
    // The door moves the free end by at most this much; bounds are sized once.
    const reach=.31;
    const halves=[-1,1].map(sign=>{
      const halfSleeve=markLayer(group(bellows),sign===1?'Sleeve · upper section':'Sleeve · lower section');
      halfSleeve.scale.z=oval;
      const start=sign===1 ? pi : 0;
      const surface=new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(y,x)),24,start,pi);
      surface.computeVertexNormals();
      surface.computeBoundingSphere();
      surface.boundingSphere.radius+=reach;
      const molded=mesh(halfSleeve,surface,bootRubber,0,0,0,0,0,-half);
      movingSleeves.push({surface,base:surface.attributes.position.array.slice()});
      // Crests catch the light, valleys stay in shadow.
      recess(molded,(x,y,z)=>.5+.5*soften(Math.hypot(x,z),valley+.02,crest-.03));
      for(const a of [start,start+pi]){
        // The two faces occupy the same plane when the teaching section closes.
        sectionFaces.push(mesh(halfSleeve,cutFace,cutRubber,0,0,0,half-a,0,0));
      }
      return halfSleeve;
    });
    // Thirteen conductors with a slight natural lay, held by black tape wraps.
    const conductors=markLayer(group(bellows),'Protected factory bundle');
    const lanes=[];
    for(const [dz,ys] of [[.075,[-.135,-.045,.045,.135]],[0,[-.18,-.09,0,.09,.18]],[-.075,[-.135,-.045,.045,.135]]])
      for(const y of ys)lanes.push([y,.1+dz]);
    lanes.forEach(([y,z],i)=>{
      const lay=k=>.008*Math.sin(1.7*i+2.3*k);
      const tube=wire(conductors,insulation[(i*3)%4],.036,[[-.94,y*.92,z],[-.45,y+lay(1),z+lay(2)],
        [.2,y+lay(3),z-lay(4)],[.85,y-lay(5),z+lay(6)],[1.5,y+lay(7),z-lay(8)],[2.16,y*.92,z]],40);
      const g=tube.geometry;
      g.computeBoundingSphere();
      g.boundingSphere.radius+=reach;
      movingWires.push({surface:g,base:g.attributes.position.array.slice()});
    });
    for(const x of [-.36,.33,1.045]){
      const wrap=sleeve(conductors,tape,.262,.23,.11,x,0,.1,0,half,32);
      wrap.scale.z=.6;
      bundleRings.push(wrap);
    }
    // Rounded rectangles for the molded flanges.
    function rounded(hw,hh,r,n=9){
      r=Math.min(r,hw-.001,hh-.001);
      const pts=[];
      for(const [cx,cy,a] of [[hw-r,hh-r,0],[-hw+r,hh-r,half],[-hw+r,-hh+r,pi],[hw-r,-hh+r,1.5*pi]])
        for(let i=0;i<=n;i++){const b=a+half*i/n;pts.push(new T.Vector2(cx+r*Math.cos(b),cy+r*Math.sin(b)));}
      return pts;
    }
    // Width runs along z, height along y and depth along the boot axis.
    function flange(p,m,[ow,oh,or],[iw,ih,ir],depth,bevel,x){
      const s=new T.Shape(rounded(ow,oh,or));
      s.holes.push(new T.Path(rounded(iw,ih,ir)));
      const g=new T.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel,
        bevelSegments:4,curveSegments:4});
      g.translate(0,0,-depth/2);
      return mesh(p,g,m,x,0,0,0,half,0);
    }
    const seats=[];
    for(const x of [-.783,1.624]) {
      const door=x>0;
      const seat=markLayer(group(bellows,x,0,0),door?'Door-side seal':'Body-side seal');
      seats.push(seat);
      // Molded neck around the cuff, the sealing lip on the paint and, on the
      // body side, the retaining lip behind the pillar wall.
      flange(seat,flangeRubber,[.405,.565,.3],[.285,.445,.27],.17,.012,door?.03:0);
      flange(seat,flangeRubber,[.5,.7,.34],[.3,.46,.27],.03,.012,door?-.011:.027);
      if(!door)flange(seat,flangeRubber,[.46,.63,.32],[.3,.46,.27],.022,.008,-.055);
    }
    // Pressed sheet metal: one face with rounded bends into two returns, cut off
    // top and bottom. Cut faces take the light section colour.
    function sheet(p,f,s,lenIn,lenOut,hw,height,rIn=.075,rOut=.075){
      const t=.036,pts=[];
      const face=s>0?pi:0, low=s>0?-pi:0;
      const bendTo=(cx,cy,rad,a0,a1)=>{
        for(let i=0;i<=6;i++){const a=a0+(a1-a0)*i/6;pts.push(new T.Vector2(cx+rad*Math.cos(a),cy+rad*Math.sin(a)));}
      };
      const ci=f+s*rIn, co=f+s*rOut;
      pts.push(new T.Vector2(f+s*lenIn,-hw));
      bendTo(ci,-hw+rIn,rIn,-half,low);
      bendTo(co,hw-rOut,rOut,face,half);
      pts.push(new T.Vector2(f+s*lenOut,hw),new T.Vector2(f+s*lenOut,hw-t));
      bendTo(co,hw-rOut,rOut-t,half,face);
      bendTo(ci,-hw+rIn,rIn-t,low,-half);
      pts.push(new T.Vector2(f+s*lenIn,-hw+t));
      const g=new T.ExtrudeGeometry(new T.Shape(pts),{depth:height,bevelEnabled:false});
      g.translate(0,0,-height/2);
      // The paint lightens toward the top edge, like black paint under a bright sky.
      const pos=g.attributes.position, rgb=new Float32Array(pos.count*3);
      for(let i=0;i<pos.count;i++)rgb.fill(.42+.58*soften(-pos.getZ(i),-height/2,height/2),3*i,3*i+3);
      g.setAttribute('color',new T.BufferAttribute(rgb,3));
      const part=mesh(p,g,[cutMetal,wallPaint],0,0,0,half,0,0);
      part.castShadow=part.receiveShadow=true;
      // Light cut lines on the free ends of both returns.
      for(const [len,v] of [[lenIn,-hw+t/2],[lenOut,hw-t/2]])
        box(p,cutMetal,.006,height,t,f+s*(len+.003),0,v,.002);
      return part;
    }
    // Hinge pillar: we look at its inner side, where the body connector sits.
    // Its outer skin is cut away. The door face returns into the outer skin and
    // the inner panel, so the wiring disappears into the door as on the car.
    const pillar=markLayer(group(bellows),'Hinge pillar · black paint section');
    sheet(pillar,-.782,-1,.77,.14,.62,1.9);
    const doorFace=markLayer(group(bellows),'Door front face · black paint section');
    sheet(doorFace,1.642,1,.62,.62,.62,1.9,.06,.12);
    let lastBend=0;
    const along=x=>soften(x,-.58,1.55);
    function poseBoot(bend){
      if(bend===lastBend)return;
      lastBend=bend;
      // The intact sheath and bundle flex after both seals are seated. Normals and
      // bounds were set once, so playback only moves existing vertices.
      for(let k=0;k<movingSleeves.length;k++){
        const {surface,base}=movingSleeves[k], p=surface.attributes.position;
        for(let i=0;i<p.count;i++)p.setX(i,base[i*3]-bend*along(base[i*3+1]));
        p.needsUpdate=true;
      }
      for(let k=0;k<movingWires.length;k++){
        const {surface,base}=movingWires[k], p=surface.attributes.position;
        for(let i=0;i<p.count;i++)p.setY(i,base[i*3+1]+bend*along(base[i*3]));
        p.needsUpdate=true;
      }
      for(const band of bundleRings)band.position.y=bend*along(band.position.x);
      seats[1].position.y=bend;
      doorFace.position.y=bend;
    }
    // Example connector: a natural nylon door-harness half mated to a black body
    // harness half with a mate-assist lever. Not the owner's part or pin count.
    const block=markLayer(group(bellows),'Solid interface · example only');
    box(block,nylon,.46,.98,.92,-1.1,0,0,.05);
    box(block,charcoal2,.05,.9,.84,-.88,0,0,.02);
    repeats(block,nylon,new T.BoxGeometry(.022,.72,.024),[[-1.25,0,.465],[-1.19,0,.465],[-1.13,0,.465]]);
    box(block,blackPlastic,.13,.045,.34,-1.17,.505,0,.015);
    box(block,bodyHalf,.27,1.02,.96,-1.455,0,0,.04);
    cyl(block,lever,.075,.05,-1.455,-.18,.49,20,half);
    box(block,lever,.085,.74,.03,-1.42,.16,.505,.015,0,0,-.11);
    box(block,lever,.11,.06,1.04,-1.385,.53,0,.025);
    wire(block,tape,.085,[[-1.47,-.45,.1],[-1.55,-.66,.08],[-1.68,-.86,-.04],[-1.9,-.98,-.3]],24);
    // The body-harness lead ends in its own molded plug body, never a cut stub.
    const tail=group(block,-1.9,-.98,-.3);
    tail.quaternion.setFromUnitVectors(new T.Vector3(0,0,-1),new T.Vector3(-.22,-.12,-.26).normalize());
    box(tail,bodyHalf,.25,.2,.32,0,0,-.13,.035);
    box(tail,lever,.11,.04,.17,0,.115,-.12,.012);
    box(tail,charcoal2,.21,.16,.02,0,0,-.292,.006);
    // The loose camera lead keeps the shared example plug, recoloured black.
    function restyle(obj,pairs){
      const lined=new Map();
      obj.traverse(o=>{
        if(!o.isMesh)return;
        for(const [from,to] of pairs){
          if(o.material===from){o.material=to;return;}
          if(o.material===shaded.get(from)){
            if(!lined.has(to)){const c=to.clone();c.vertexColors=true;lined.set(to,c);}
            o.material=lined.get(to);return;
          }
        }
      });
    }
    const end=markLayer(moldedPlug(stage),'Loose camera plug');
    restyle(end,[[rubber,tone('Camera lead',0x1f2124,.5)],[dark,tone('Camera plug body',0x27292d,.55)],
      [graphite,tone('Camera plug grip',0x36393e,.6)],[teal,tone('Camera plug latch',0x7b8087,.45)],
      [ink,tone('Camera plug face',0x141518,.5)],[slate,tone('Camera plug contacts',0xa4a9af,.3,.7)],
      [soft,tone('Camera strain relief',0x1f2124,.7)],[obsidian,tone('Camera plug trim',0x121315,.4)]]);
    end.scale.setScalar(.777);
    stage.position.set(.246,.09,0);
    note('Solid connector',2.61,-1.42,-1.382,amber);
    note('Do not drill',2.28,1.37,-1.382);
    // Line 2 asks what sits behind each end, so both ends are named.
    note('Body side',1.8,-.52,1.32);
    note('Door side',1.8,1.68,1.32);
    locate=i=>{
      if(i===1)return at(block,'Solid connector',-1.105,0,.532);
      if(i===2)return at(end,'Molded plug',-.376,0,.345);
      return at(seats[1],'Seated door-side seal',-.04,.58,.1);
    };
    pose=(q,t,study)=>{
      // The loose plug stops in front of the block. It never penetrates the seal.
      const open=study?soften(q,.09,.92):inspectDuring(t,.279,.401,.552,.627);
      const back=study?soften(q,.14,.69):1-inspectDuring(t,.408,.467,.557,.607);
      const bend=study?0:.19*soften(t,.657,.685)+.115*soften(t,.717,.746)
        -.305*soften(t,.771,.801);
      poseBoot(bend);
      end.position.set(-1.424-.61*back,.07+.076*back,.028);
      end.rotation.set(.032,-.135*back,.13*back);
      halves[0].position.y=-.475*open;
      halves[1].position.y=.565*open;
      for(const face of sectionFaces)face.visible=open>.004;
      stage.rotation.set(.091+.051*open,.327+.109*open,-.012-.026*open);
      stage.scale.setScalar(.936);
    };
  } else if (id==='length') {
    // v25 true colours for the owner's black SR. A black-paint body panel sample
    // with a stamped grommet hole and a folded flange, the one-piece black rubber
    // grommet, a black camera-lead plug with its strain relief, a steel caliper
    // across the whole plug, four planning strings with tape tabs and a paper
    // cable label. A size comparison only: the plug never enters the opening, and
    // no length, hole or route here is a measured fit.
    const sectionCut=tone('Section cut',0xaab1b8,.55,.12);
    const stainless=tone('Stainless steel',0xb9c0c6,.3,.86);
    const shell=tone('Black connector plastic',0x27292d,.55,.02);
    const overmold=grain(tone('Black overmold',0x1c1e21,.76),.006,40);
    const grommetRubber=grain(tone('Grommet rubber',0x191b1e,.8),.008,18);
    const jacket=tone('Black cable jacket',0x1b1d20,.48);
    const tape=tone('Masking tape',0xdacdaa,.88);
    // One printed sheet: caliper scale, vernier window, plug face, label, tab
    // letters and a spot-weld dimple. Transparent gaps keep the mips apart.
    const rr=(g,x,y,w,h,r)=>{
      g.beginPath();g.moveTo(x+r,y);g.lineTo(x+w-r,y);g.quadraticCurveTo(x+w,y,x+w,y+r);
      g.lineTo(x+w,y+h-r);g.quadraticCurveTo(x+w,y+h,x+w-r,y+h);g.lineTo(x+r,y+h);
      g.quadraticCurveTo(x,y+h,x,y+h-r);g.lineTo(x,y+r);g.quadraticCurveTo(x,y,x+r,y);g.closePath();
    };
    const hand='"Segoe Print","Bradley Hand","Comic Sans MS",cursive,sans-serif';
    const sheet=printed(512,1024,g=>{
      // Caliper rule, zero at the fixed jaw face. Ticks only, no reading implied.
      g.fillStyle='#1a1f23';
      const zero=947,step=16;
      for(let k=0;zero-k*step>=10;k++){
        const y=zero-k*step,len=k%10===0?52:k%5===0?38:24;
        g.fillRect(92-len,y-1.6,len,3.2);
      }
      g.font='bold 30px Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';
      for(let n=0;zero-n*160>=40;n++){
        g.save();g.translate(24,zero-n*160-26);g.rotate(-half);g.fillText(String(n),0,0);g.restore();
      }
      g.save();g.translate(24,zero-5.5*160);g.rotate(-half);g.font='bold 21px Arial, sans-serif';
      g.fillText('mm',0,0);g.restore();
      // Slider face: window, vernier edge and two screws.
      g.strokeStyle='#283036';g.lineWidth=5;rr(g,108,22,58,180,8);g.stroke();
      g.fillStyle='rgba(30,36,41,.28)';rr(g,110,24,54,176,7);g.fill();
      g.fillStyle='#1a1f23';
      for(let k=0;k<=10;k++)g.fillRect(166,30+k*16.4,k%5===0?24:14,3);
      for(const y of [44,182]){
        g.fillStyle='#5d666e';g.beginPath();g.arc(204,y,10,0,2*pi);g.fill();
        g.strokeStyle='#22282d';g.lineWidth=3;g.beginPath();g.moveTo(197,y+4);g.lineTo(211,y-4);g.stroke();
      }
      // Plug mating face: four sockets with silver pins and a keyway.
      g.fillStyle='#0c0d0f';rr(g,250,22,204,180,36);g.fill();
      g.strokeStyle='#3a3e44';g.lineWidth=6;rr(g,250,22,204,180,36);g.stroke();
      g.fillStyle='#2b2e33';g.fillRect(334,22,36,22);
      for(const [x,y] of [[310,84],[394,84],[310,150],[394,150]]){
        g.fillStyle='#030304';g.beginPath();g.arc(x,y,27,0,2*pi);g.fill();
        g.strokeStyle='#2c3035';g.lineWidth=4;g.beginPath();g.arc(x,y,27,0,2*pi);g.stroke();
        g.fillStyle='#c5cbd1';g.beginPath();g.arc(x,y,11,0,2*pi);g.fill();
        g.fillStyle='#f4f6f8';g.beginPath();g.arc(x-3.5,y-3.5,4,0,2*pi);g.fill();
      }
      // Masking-tape cable flag: marker letter matching string A, and the route.
      g.fillStyle=g.strokeStyle='#15171a';g.lineWidth=6;g.lineCap='round';
      g.beginPath();g.arc(166,310,52,0,2*pi);g.stroke();
      g.font='bold 88px '+hand;g.fillText('A',166,316);
      g.font='bold 50px '+hand;g.fillText('FRONT',318,290);
      g.font='bold 40px '+hand;g.fillText('CAM',318,346);
      g.fillRect(262,372,118,4);
      // Tape tab letters A to D.
      g.font='bold 50px '+hand;
      for(let k=0;k<4;k++)g.fillText('ABCD'[k],128+64*k,514);
      // Spot-weld dimple on paint.
      const dimple=g.createRadialGradient(384,512,1,384,512,30);
      dimple.addColorStop(0,'rgba(6,7,9,.9)');dimple.addColorStop(.5,'rgba(16,17,20,.75)');
      dimple.addColorStop(.78,'rgba(128,134,142,.42)');dimple.addColorStop(1,'rgba(128,134,142,0)');
      g.fillStyle=dimple;g.fillRect(352,480,64,64);
    });
    const printMat=decalMaterial(sheet,.48,.12);
    const uvBox=(x0,y0,x1,y1)=>[x0/512,1-y1/1024,x1/512,1-y0/1024];

    // Body panel sample: black paint both sides, light-grey section lines where
    // it is cut from the body, a stamped boss with a rolled grommet lip and a
    // folded flange with spot welds on the right edge.
    const ring=markLayer(group(stage,1.376,.265,0),'Protected panel section');
    const W=1.13,H=1.12,R=.3,t=.034,boss=.98;
    const outline=new T.Shape();
    outline.moveTo(-W+R,-H);outline.lineTo(W,-H);outline.lineTo(W,H);outline.lineTo(-W+R,H);
    outline.absarc(-W+R,H-R,R,half,pi,false);outline.lineTo(-W,-H+R);
    outline.absarc(-W+R,-H+R,R,pi,1.5*pi,false);
    const opening=new T.Path();opening.absarc(0,0,boss,0,2*pi,true);outline.holes.push(opening);
    const slab=new T.ExtrudeGeometry(outline,{depth:t,bevelEnabled:false,curveSegments:28});
    slab.translate(0,0,-t/2);
    const [lids,walls]=slab.groups,edges=slab.clone();
    slab.clearGroups();slab.setDrawRange(lids.start,lids.count);
    edges.clearGroups();edges.setDrawRange(walls.start,walls.count);
    mesh(ring,slab,paint);mesh(ring,edges,sectionCut);
    // Stamped boss and rolled lip, lathe profile (radius, depth). Its 56 sides
    // share the vertices of the sheet's 56-sided opening, so the seam is closed.
    turn(ring,paint,[[.98,.017],[.955,.0185],[.93,.024],[.905,.034],[.88,.045],[.855,.053],[.83,.0575],
      [.8,.059],[.72,.059],[.68,.0585],[.655,.0555],[.635,.049],[.62,.039],[.609,.024],[.603,.005],[.6,-.02],
      [.6,-.058],[.602,-.068],[.608,-.075],[.617,-.078],[.626,-.075],[.632,-.068],[.634,-.058],[.634,-.03],
      [.637,-.012],[.645,.002],[.658,.013],[.675,.02],[.7,.024],[.72,.025],[.8,.025],[.83,.0235],[.855,.019],
      [.88,.011],[.905,0],[.93,-.01],[.955,-.0155],[.98,-.017]],0,0,0,half,0,56);
    const rim=new T.Path();
    rim.moveTo(W,H);rim.lineTo(-W+R,H);rim.absarc(-W+R,H-R,R,half,pi,false);
    rim.lineTo(-W,-H+R);rim.absarc(-W+R,-H+R,R,pi,1.5*pi,false);rim.lineTo(W,-H);
    const rimLine=new T.CatmullRomCurve3(rim.getSpacedPoints(150).map(p=>new T.Vector3(p.x,p.y,t/2)));
    mesh(ring,new T.TubeGeometry(rimLine,190,.0075,6,false),sectionCut);
    // Folded flange: bend radius Rc, running back to depth L.
    const Rc=.055,L=.2,arc=half*Rc,total=arc+L-Rc,bendAt=new T.Vector2();
    const bend=(s,off)=>{
      const d=s*total;
      if(d<arc){const f=d/Rc;return bendAt.set(W+(Rc+off)*Math.sin(f),-Rc+(Rc+off)*Math.cos(f));}
      return bendAt.set(W+Rc+off,-d+arc-Rc);
    };
    surface(ring,paint,20,1,(u,v,P)=>{const b=bend(u,t/2);P.set(b.x,-H+2*H*v,b.y);});
    surface(ring,paint,20,1,(u,v,P)=>{const b=bend(u,-t/2);P.set(b.x,H-2*H*v,b.y);});
    surface(ring,sectionCut,1,1,(u,v,P)=>P.set(W+Rc-t/2+t*u,H-2*H*v,-L));
    surface(ring,sectionCut,20,1,(u,v,P)=>{const b=bend(u,t/2-t*v);P.set(b.x,H,b.y);});
    surface(ring,sectionCut,20,1,(u,v,P)=>{const b=bend(u,-t/2+t*v);P.set(b.x,-H,b.y);});
    // Section line around the flange: top profile, cut back edge, bottom profile.
    const flangeEdge=new T.CurvePath(),corners=[];
    for(let i=0;i<=12;i++){const b=bend(i/12,t/2);corners.push(new T.Vector3(b.x,H,b.y));}
    for(let i=12;i>=0;i--){const b=bend(i/12,t/2);corners.push(new T.Vector3(b.x,-H,b.y));}
    for(let i=0;i<corners.length-1;i++)flangeEdge.add(new T.LineCurve3(corners[i],corners[i+1]));
    mesh(ring,new T.TubeGeometry(flangeEdge,140,.0075,6,false),sectionCut);
    const welds=group(ring,W+Rc+t/2+.0008,0,-(Rc+L)/2,0,half,0);
    decals(welds,printMat,[-.78,-.26,.26,.78].map(y=>[0,y,0,.07,.07,...uvBox(352,480,416,544)]));

    // One-piece grommet: sealing lip on the boss, groove on the rolled lip,
    // retaining lip behind the panel and a ribbed nipple sized for the cable,
    // not for the plug.
    const seal=markLayer(group(ring),'One-piece rubber grommet');
    const profile=[[.105,.575],[.118,.592],[.14,.598],[.162,.592],[.175,.572],
      [.175,.535],[.192,.522],[.192,.502],[.175,.49],[.175,.455],[.192,.442],[.192,.422],[.175,.41],
      [.175,.375],[.192,.362],[.192,.342],[.175,.33],[.177,.285],[.19,.258],[.215,.24],
      [.33,.205],[.45,.176],[.52,.165],[.56,.162],[.7,.158],[.745,.156],[.778,.15],[.803,.138],
      [.825,.118],[.842,.094],[.853,.074],[.856,.066],[.846,.063],[.83,.068],[.8,.083],[.76,.096],
      [.7,.102],[.66,.1],[.625,.09],[.603,.07],[.59,.045],[.59,0],[.59,-.07],[.6,-.085],[.632,-.092],
      [.665,-.1],[.68,-.11],[.678,-.122],[.66,-.13],[.57,-.13],[.548,-.122],[.54,-.105],[.54,.03],
      [.53,.07],[.5,.095],[.4,.12],[.3,.15],[.22,.175],[.17,.19],[.13,.2],[.105,.205],[.105,.575]];
    let area=0;
    for(let i=0;i<profile.length-1;i++)area+=profile[i][0]*profile[i+1][1]-profile[i+1][0]*profile[i][1];
    if(area<0)profile.reverse();
    turn(seal,grommetRubber,profile,0,0,0,half,0,72);
    place(seal,grommetRubber,boxShape(.2,.022,.03,.008).clone().rotateY(.245),
      Array.from({length:8},(_,k)=>{const a=(k+.5)*pi/4;return [.36*Math.cos(a),.36*Math.sin(a),.2,0,0,a];}));
    const guide=witness(ring),lineA=new T.Vector3(0,.61,.05),lineB=lineA.clone();

    // Camera-lead plug: soft overmolded grip, hard nose with a latch, sockets.
    const plug=markLayer(group(stage),'Molded connector and strain relief');
    plug.scale.setScalar(1.115);
    const squircle=(a,hy,hz,e,P)=>{
      const s=Math.sin(a),c=Math.cos(a);
      P.y=hy*Math.sign(s)*Math.abs(s)**e;P.z=hz*Math.sign(c)*Math.abs(c)**e;
    };
    const loft=(m,rows,e)=>surface(plug,m,48,rows.length-1,(u,v,P)=>{
      const r=rows[Math.round(v*(rows.length-1))];squircle(-2*pi*u,r[1],r[2],e,P);P.x=r[0];
    },true);
    const lid=(m,x,hy,hz,e,dir)=>surface(plug,m,48,3,(u,v,P)=>{squircle(dir*2*pi*u,hy*v,hz*v,e,P);P.x=x;},true);
    loft(overmold,[[-.8,.17,.2],[-.796,.222,.258],[-.783,.258,.298],[-.762,.283,.323],[-.73,.299,.339],
      [-.67,.307,.347],[-.4,.31,.35],[-.11,.31,.35],[-.065,.307,.347],[-.04,.298,.338],[-.024,.278,.316],
      [-.016,.25,.287]],.4);
    lid(overmold,-.8,.17,.2,.4,-1);
    loft(shell,[[-.05,.245,.282],[.2,.245,.282],[.224,.241,.278],[.238,.231,.267],[.245,.215,.25]],.45);
    lid(shell,.245,.215,.25,.45,1);
    const face=group(plug,.2462,0,0,0,half,0);
    decals(face,printMat,[[0,0,0,.5,.43,...uvBox(246,18,458,206)]]);
    box(plug,shell,.25,.034,.15,.075,.276,0,.012);
    box(plug,shell,.035,.03,.13,.185,.258,0,.01);
    box(plug,shell,.07,.028,.17,-.03,.291,0,.01);
    cut(plug,shell,[[.12,0],[.2,0],[.2,.016]],.13,.003,0,.293,0);
    place(plug,overmold,boxShape(.036,.3,.03,.012).clone(),
      [-.6,-.52,-.44,-.36,-.28].flatMap(x=>[[x,0,.346],[x,0,-.346]]));
    cut(plug,overmold,[[-.17,-.055],[-.17,.055],[-.06,0]],.012,.002,0,.308,0,-half,0,0);
    turn(plug,overmold,[[.165,0],[.172,.04],[.172,.06],[.16,.075],[.157,.09],[.163,.1],[.163,.12],
      [.15,.135],[.147,.15],[.152,.16],[.152,.18],[.14,.195],[.137,.21],[.141,.22],[.141,.24],[.13,.255],
      [.127,.27],[.13,.28],[.13,.3],[.12,.315],[.115,.33],[.112,.36],[.105,.4],[.1,.43]],-.765,0,0,0,half,40);
    wire(plug,jacket,.088,[[-1.15,0,0],[-1.5,-.04,0],[-1.66,-.241,.036],[-1.75,-.593,.113],[-1.851,-.834,.191]],44);
    mesh(plug,new T.SphereGeometry(.088,18,12),jacket,-1.851,-.834,.191);

    // Stainless vernier caliper: outside jaws close on the grip's top and bottom.
    const caliper=group(plug,-.92,0,.2);
    box(caliper,stainless,.15,1.6,.035,0,.37,0,.006);
    cut(caliper,stainless,[[.05,-.43],[.6,-.43],[.735,-.37],[.75,-.325],[.75,-.31],[.06,-.31]],.024,.003);
    cut(caliper,stainless,[[.06,.31],[.75,.31],[.75,.325],[.735,.37],[.6,.43],[.08,.43]],.024,.003);
    cut(caliper,stainless,[[-.06,-.43],[-.06,-.335],[-.17,-.352],[-.2,-.39],[-.2,-.43]],.024,.003);
    cut(caliper,stainless,[[-.06,.326],[-.2,.326],[-.2,.366],[-.17,.404],[-.06,.42]],.024,.003);
    box(caliper,stainless,.2,.32,.06,.005,.486,0,.012);
    cyl(caliper,stainless,.034,.028,-.112,.37,0,14,half);
    cyl(caliper,stainless,.026,.05,.03,.67,0,14);
    decals(caliper,printMat,[[0,.37,.0185,.15,1.6,...uvBox(0,0,96,1024)],
      [.005,.486,.0308,.2,.32,...uvBox(100,8,220,216)]]);

    // Removable masking-tape flag wrapped on the lead, lettered to match string A.
    const tag=markLayer(group(plug,-1.709,-.4145,.072),'Removable cable label');
    const wrap=mesh(tag,new T.CylinderGeometry(.099,.099,.12,22,1,true),tape);
    wrap.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(-.09,-.352,.077).normalize());
    // The pinched ends stand out from the lead toward the viewer.
    const flag=group(tag,-.217,-.012,.125,0,.524,0);
    box(flag,tape,.3,.16,.014,0,0,0,.005);
    decals(flag,printMat,[[0,0,.0075,.3,.16,...uvBox(96,224,416,395)]]);

    // Four plain planning strings of different reach, laid beside the cable (never
    // joined to it), tied together at the start and ending in lettered tape tabs.
    const strings=markLayer(group(stage,-.5,-.92,.28),'Four route-planning string samples');
    const twist=printed(64,64,(g,w,h)=>{
      g.fillStyle='#d4d4d4';g.fillRect(0,0,w,h);
      for(let k=-3;k<=3;k++){
        g.strokeStyle='#ffffff';g.lineWidth=9;g.beginPath();g.moveTo(k*32-8,-8);g.lineTo(k*32+72,72);g.stroke();
        g.strokeStyle='#8e8e8e';g.lineWidth=3;g.beginPath();g.moveTo(k*32+9,-8);g.lineTo(k*32+89,72);g.stroke();
      }
    });
    if(twist){twist.wrapS=twist.wrapT=T.RepeatWrapping;twist.repeat.set(40,1);}
    const reach=[.5,.68,.58,.792];
    // One natural cotton twine for all four: string, not wire colours.
    const twine=new T.MeshStandardMaterial({name:'Detail · planning string',color:0xd9ccae,roughness:.9,map:twist});
    const stringMeshes=[],tabs=[];
    // A paper-tape band ties the four starts together, so no end reads as a cut cable.
    const tie=sleeve(strings,tape,.165,.135,.1,-1.15,0,.012,0,half,20);
    tie.scale.z=.45;
    for(let i=0;i<4;i++){
      const y=(i-1.5)*.068,k=(reach[i]+1.211)/2.003,letter=3-i;
      const xs=[-1.211,-.664,-.139,.454,.992].map(x=>-1.211+(x+1.211)*k);
      stringMeshes.push(wire(strings,twine,.021,[[xs[0],y,.012],[xs[1],y+.024,.098],
        [xs[2],y-.021,.065],[xs[3],y+.004,.063],[xs[4],y-.022,.057]],40));
      const tab=group(strings,xs[4],y-.022,.057);
      box(tab,tape,.13,.06,.014,.058,0,0,.005);
      decals(tab,printMat,[[.07,0,.0075,.054,.054,...uvBox(96+64*letter,482,160+64*letter,546)]]);
      tabs.push(tab);
    }
    note('Entire plug',2.13,-1.777,-1.345,sea);
    note('Rubber seal',2.196,1.313,-1.345);
    locate=i=>{
      if(i===1)return at(strings,'Route-planning strings',-.18,0,.10);
      if(i===2)return at(seal,'Rubber seal',0,.66,.17);
      return tag.visible?at(flag,'Cable label',0,0,.01):at(plug,'Disconnected plug',-.362,0,.354);
    };
    pose=(q,t,study)=>{
      const rise=study?soften(q,.27,1):0;
      const compare=study?0:inspectDuring(t,.426,.515,.563,.604);
      const away=study?soften(q,0,.571):1-.58*compare;
      const label=study?1:soften(t,.719,.789);
      plug.position.set(-.106-.917*away,.155+.049*away,.157);
      plug.rotation.set(.1*away,-.249-.125*away,.107*away);
      // Line 2 (progress .2) is where the voice first names the strings: all four are down by then.
      strings.visible=study||t>.168;
      for(let i=0;i<stringMeshes.length;i++){
        const geometry=stringMeshes[i].geometry;
        const trace=study?1:soften(t,.168+i*.006,.2);
        const segments=geometry.parameters.tubularSegments;
        const count=Math.round(segments*trace)*geometry.index.count/segments;
        geometry.setDrawRange(0,count);
        const shown=soften(trace,.86,1);
        tabs[i].visible=shown>.001;
        tabs[i].scale.setScalar(Math.max(.001,shown));
      }
      tag.visible=label>.01;
      tag.scale.setScalar(.4+.6*label);
      tag.rotation.z=.42*(1-label);
      ring.position.x=1.218+.915*rise;
      ring.rotation.set(.103*rise,.46*compare-.693-.14*rise,0);
      seal.position.z=2.012*rise;
      lineB.z=Math.max(.1,seal.position.z-.212);
      guide(lineA,lineB);
      stage.rotation.set(.052*rise,-.055,-.023*rise);
      stage.scale.setScalar(.935);
    };
  } else if (id==='door') {
    // v25: the owner's driver door seen from the cabin, car front at +x. The trim card
    // follows a private photo of this SR's door; the layers behind it stay illustrative.
    const metal=group(stage,.942,0,-.939);
    const inner=group(stage,.213,0,-.046);
    const trim=group(stage,-.371,0,.863);
    const contour=[[-1.791,.732],[-1.657,-.911],[-1.614,-1.12,-1.523,-1.243,-1.281,-1.237],
      [1.136,-1.213],[1.309,-1.18,1.442,-1.017,1.488,-.826],[1.812,.827],[.044,.772]];
    const window=[[ -1.747,.712],[-1.337,1.437],[-1.154,1.68,-.963,1.713,-.609,1.719],
      [.561,1.719],[1.019,1.635,1.462,1.243,1.774,.773]];
    // Outlines use the cut() format: [x,y] lines and [c1x,c1y,c2x,c2y,x,y] curves.
    const trace=(s,pts,close=true)=>{
      s.moveTo(...pts[0]);
      for(const q of pts.slice(1)){if(q.length===2)s.lineTo(...q);else s.bezierCurveTo(...q);}
      if(close)s.closePath();
      return s;
    };
    function ring(p,m,pts,holes,depth,bevel,...pose){
      const s=trace(new T.Shape(),pts);
      for(const h of holes)s.holes.push(trace(new T.Path(),h));
      const geo=new T.ExtrudeGeometry(s,{depth,bevelSegments:3,bevelSize:bevel,bevelThickness:bevel,curveSegments:12});
      geo.translate(0,0,-depth/2);
      return mesh(p,geo,m,...pose);
    }
    const rounded=(cx,cy,w,h,r)=>{
      const a=w/2,b=h/2,k=r*.448;
      return [[cx-a+r,cy-b],[cx+a-r,cy-b],[cx+a-k,cy-b,cx+a,cy-b+k,cx+a,cy-b+r],[cx+a,cy+b-r],
        [cx+a,cy+b-k,cx+a-k,cy+b,cx+a-r,cy+b],[cx-a+r,cy+b],[cx-a+k,cy+b,cx-a,cy+b-k,cx-a,cy+b-r],
        [cx-a,cy-b+r],[cx-a,cy-b+k,cx-a+k,cy-b,cx-a+r,cy-b]];
    };
    // Model-scale UVs keep one grain pitch across lofted and extruded panels.
    function spanUV(part,su,sv){
      const uv=part.geometry.attributes.uv;
      for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*su,uv.getY(i)*sv);
      return part;
    }
    const profile=pts=>new T.SplineCurve(pts.map(([a,b])=>new T.Vector2(a,b)));
    const pt=new T.Vector2();
    const capBlack=tone('Satin switch grey',0x4d5157,.4,.08);
    const seamDark=tone('Seam shadow',0x08090b,.9);
    const cavity=tone('Recess black',0x0b0c0e,.5,.05);
    const filmGrey=tone('Barrier film',0xb9c1c5,.44);
    const filmFold=tone('Barrier fold',0xdce2e4,.4);
    const filmShade=tone('Barrier shade',0x7b858b,.5);
    const railSteel=tone('Galvanized rail',0x7f878e,.42,.6);
    const padGrey=tone('Support pad',0x4a5056,.82);
    const glassEdgeTone=tone('Glass edge',0x93a6b2,.2,.3);

    // Printed switch marks: one mipmapped atlas, eight 256 px cells.
    const icons=printed(1024,512,(g,W,H)=>{
      g.clearRect(0,0,W,H);
      const ink='#e9edf0';
      g.lineCap='round';g.lineJoin='round';
      const cell=(i,draw)=>{g.save();g.translate((i%4)*256+128,Math.floor(i/4)*256+128);draw();g.restore();};
      const box2=(x,y,w,h,r)=>{
        g.beginPath();g.moveTo(x+r,y);g.lineTo(x+w-r,y);g.quadraticCurveTo(x+w,y,x+w,y+r);
        g.lineTo(x+w,y+h-r);g.quadraticCurveTo(x+w,y+h,x+w-r,y+h);g.lineTo(x+r,y+h);
        g.quadraticCurveTo(x,y+h,x,y+h-r);g.lineTo(x,y+r);g.quadraticCurveTo(x,y,x+r,y);g.closePath();
      };
      const tri=(x,y,s,dir)=>{
        g.save();g.translate(x,y);g.rotate(dir);g.beginPath();
        g.moveTo(0,-s);g.lineTo(s*.95,s*.62);g.lineTo(-s*.95,s*.62);g.closePath();g.fill();g.restore();
      };
      // 0: AUTO mark on the driver's window switch.
      cell(0,()=>{
        g.strokeStyle=ink;g.lineWidth=13;box2(-78,-78,156,156,22);g.stroke();
        g.fillStyle=ink;g.beginPath();
        g.moveTo(-50,52);g.lineTo(-12,-52);g.lineTo(12,-52);g.lineTo(50,52);g.lineTo(28,52);
        g.lineTo(18,24);g.lineTo(-18,24);g.lineTo(-28,52);g.closePath();g.fill();
        g.fillStyle='#000';g.globalCompositeOperation='destination-out';
        g.beginPath();g.moveTo(-11,6);g.lineTo(0,-26);g.lineTo(11,6);g.closePath();g.fill();
        g.globalCompositeOperation='source-over';
      });
      // 1: window lock, a side window crossed out.
      cell(1,()=>{
        g.strokeStyle=ink;g.lineWidth=12;
        g.beginPath();g.moveTo(-74,58);g.lineTo(74,58);g.lineTo(74,-58);g.lineTo(-20,-58);g.lineTo(-74,-6);g.closePath();g.stroke();
        g.lineWidth=11;g.beginPath();g.moveTo(-50,44);g.lineTo(58,-44);g.moveTo(-34,-30);g.lineTo(58,44);g.stroke();
      });
      // 2 and 3: unlock and lock padlocks.
      for(const [i,open] of [[2,true],[3,false]])cell(i,()=>{
        g.fillStyle=ink;box2(-58,-8,116,86,14);g.fill();
        g.strokeStyle=ink;g.lineWidth=16;g.beginPath();
        if(open){g.moveTo(-34,-8);g.lineTo(-34,-44);g.arc(-2,-44,32,pi,0);g.lineTo(30,-34);}
        else{g.moveTo(-32,-8);g.lineTo(-32,-40);g.arc(0,-40,32,pi,0);g.lineTo(32,-8);}
        g.stroke();
        g.fillStyle='#000';g.globalCompositeOperation='destination-out';
        g.beginPath();g.arc(0,26,12,0,2*pi);g.fill();g.fillRect(-5,30,10,26);
        g.globalCompositeOperation='source-over';
      });
      // 4: mirror control arrows.
      cell(4,()=>{g.fillStyle=ink;for(let k=0;k<4;k++)tri(Math.sin(k*half)*78,-Math.cos(k*half)*78,22,k*half);});
      // 5 and 6: the small rocker's up and down marks.
      cell(5,()=>{g.fillStyle=ink;tri(0,8,70,0);});
      cell(6,()=>{g.fillStyle=ink;tri(0,-8,70,pi);});
      // 7: Side BSW/RCTA indicator symbol, dark on the amber lens.
      cell(7,()=>blindSpotIcon(g,-8,6,210,'#2c1300'));
    });
    const iconMat=icons?decalMaterial(icons,.42,0):null;
    if(iconMat){iconMat.emissive.setHex(0x3d4145);iconMat.emissiveMap=icons;}
    const uvCell=i=>{const u0=(i%4)/4,v1=1-Math.floor(i/4)/2;return [u0,v1-.5,u0+.25,v1];};

    // ---- Door shell, painted black like the body. ----
    cut(metal,paint,contour,.36,.09,0,0,-.124);
    markLayer(metal,'Closed outer door and protected components');
    markLayer(inner,'Unbroken moisture barrier');
    markLayer(trim,'Interior trim section');
    const pane=markLayer(group(metal,0,0,.13),'Moving glass envelope');
    // The glass stops at the front division channel. The fixed corner ahead of it
    // carries the outside mirror outside and the corner finisher inside.
    const lerp2=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
    const [a0,a1,a2,a3]=[[.561,1.719],[1.019,1.635],[1.462,1.243],[1.774,.773]],cutAt=.664;
    const b01=lerp2(a0,a1,cutAt),b12=lerp2(a1,a2,cutAt),b23=lerp2(a2,a3,cutAt);
    const b012=lerp2(b01,b12,cutAt),b123=lerp2(b12,b23,cutAt),corner=lerp2(b012,b123,cutAt);
    const channel=corner[0];
    const glassLine=[...window.slice(0,4),[...b01,...b012,...corner],[channel,.745]];
    cut(pane,tint,glassLine,.052,.018,0,0,-.059).scale.set(.954,.959,1);
    // A single fixed window frame. No exposed wiring, fasteners, or impact sensors.
    const arch=trace(new T.Shape(),window,false);
    const rail=arch.getPoints(32).map(v=>[v.x,v.y,-.141]);
    wire(metal,rubberBlack,.078,rail,64);
    wire(metal,paint,.042,rail.map(([x,y])=>[x,y+.044,-.081]),64);
    wire(metal,charcoal2,.018,rail.map(([x,y])=>[x*1.022,y*1.024,-.091]),56);
    const glassEdge=trace(new T.Path(),glassLine,false).getSpacedPoints(70)
      .map(v=>[v.x*.938,v.y*.944,.001]);
    wire(pane,charcoal2,.017,glassEdge,70);
    wire(pane,glassEdgeTone,.006,glassEdge.map(([x,y,z])=>[x*.99,y*.992,z+.012]),70);
    box(metal,rubberBlack,.07,corner[1]-.72,.12,channel+.012,(corner[1]+.72)/2,-.1,.022);
    box(metal,rubberBlack,3.616,.117,.334,0,.799,0,.055,0,0,.024);
    box(metal,charcoal2,3.624,.06,.169,0,.855,.068,.026,0,0,.024);
    const stamp=trace(new T.Shape(),contour);
    const doorEdge=stamp.getSpacedPoints(76);
    // Door-side weatherstrip around the shell, as on any closed door.
    edgeLine(metal,rubberBlack,doorEdge,.03,.952,.168);
    // Generic stamped beads only: no holes, clips or sensors are marked.
    for(const run of [[[-1.42,.5],[-.5,.57],[.6,.56],[1.42,.48]],[[-1.35,-.78],[-.4,-.9],[.55,-.9],[1.18,-.74]],
      [[-1.2,.02],[-1.05,-.38],[-1.1,-.62]]])
      wire(metal,paint,.024,run.map(([x,y])=>[x,y,.152]),36);
    // Cabin-side corner finisher with the Side BSW/RCTA indicator light, located from the
    // owner's manual figure. Context only: nothing is mounted or routed on this corner.
    const finisher=group(metal);
    cut(finisher,trimBlack,[[channel-.03,.75],[a3[0]-.02,.775],[...b23,...b123,channel+.005,corner[1]-.02],
      [channel-.03,corner[1]-.03]],.05,.028,0,0,.14);
    const lamp=group(finisher,channel+.15,.93,.205,.12,-.3,0);
    box(lamp,piano,.13,.09,.04,0,0,0,.018);
    box(lamp,amberLens,.104,.066,.02,0,0,.017,.01);
    if(iconMat)decals(lamp,iconMat,[[0,0,.0285,.07,.07,...uvCell(7)]]);
    // Line 2 names the blind spot indicator: a soft amber halo lights it then.
    const glowMat=new T.MeshBasicMaterial({color:0xffb24a,transparent:true,opacity:0,depthWrite:false,toneMapped:false});
    const halo=group(lamp,0,0,.036);
    mesh(halo,new T.RingGeometry(.1,.13,40),glowMat);
    mesh(halo,new T.RingGeometry(.165,.182,40),glowMat);
    const travel=markLayer(group(metal),'Window sweep · conceptual envelope');
    for(const x of [-.953,.922]){
      box(travel,railSteel,.125,1.465,.078,x,-.149,.172,.029);
      box(travel,charcoal2,.041,1.367,.036,x,-.149,.217,.017);
    }
    const carrier=group(travel);
    box(carrier,teal,2.248,.168,.116,0,0,.255,.049);
    for(const x of [-.953,.922])box(carrier,section,.256,.23,.149,x,0,.257,.042);
    // Glass travel is represented on a covered section, not a regulator layout.
    for(const x of [-.5,.5]){
      box(travel,amberMetal,.043,.581,.038,x,-.39,.192,.01);
      for(const s of [-1,1])box(travel,amberMetal,.041,.248,.031,x+s*.073,-.621,.194,.012,0,0,-s*.632);
    }

    // ---- Moisture barrier: milky polyethylene film on a black butyl bead. ----
    // The sensor stays concealed. Nothing here marks a physical sensor or clip position.
    // The film is see-through, so the stamped inner panel shows faintly behind it.
    const filmArt=printed(256,256,(g,w,h)=>{
      g.fillStyle='#e3e8ea';g.fillRect(0,0,w,h);
      let s=11;const rnd=()=>(s=s*16807%2147483647)/2147483647;
      g.lineCap='round';
      for(let k=0;k<80;k++){
        const x=rnd()*w,y=rnd()*h,a=rnd()*Math.PI,l=10+rnd()*48,light=rnd()>.45;
        g.strokeStyle=light?'rgba(255,255,255,.8)':'rgba(112,126,134,.5)';
        g.lineWidth=.8+rnd()*1.8;
        // Wrapped copies keep the tile seamless.
        for(const [ox,oy] of [[0,0],[w,0],[-w,0],[0,h],[0,-h]]){
          g.beginPath();g.moveTo(x+ox,y+oy);g.lineTo(x+ox+Math.cos(a)*l,y+oy+Math.sin(a)*l);g.stroke();
        }
      }
    });
    if(filmArt){filmArt.wrapS=filmArt.wrapT=T.RepeatWrapping;filmArt.repeat.set(1.3,1.3);}
    const film=new T.MeshStandardMaterial({name:'Car · barrier film',color:0xf4f7f8,map:filmArt,
      transparent:true,opacity:.72,roughness:.3,metalness:0,depthWrite:false,side:T.DoubleSide});
    cut(inner,film,contour,.006,.002,0,0,.05).scale.setScalar(.88);
    for(const [x,y] of [[-.811,.151],[-.662,-.343],[-.207,-.611],[.344,.164],[.621,-.439]]) {
      wire(inner,filmFold,.01,[[x-.13,y-.119,.098],[x-.032,y-.042,.105],[x,y,.11],[x+.244,y+.157,.096]],12);
      wire(inner,filmShade,.006,[[x-.129,y-.147,.095],[x,y-.019,.105],[x+.26,y+.142,.098]],12);
    }
    // Rounded closed perimeter emphasizes keeping the seal continuous.
    const lip=[[-1.505,.59,.107],[-1.411,-.684,.107],[-1.305,-.959,.107],[-.757,-1.024,.107],[.859,-1.002,.107],[1.162,-.872,.107],[1.483,.632,.107],[0,.627,.107],[-1.505,.59,.107]];
    wire(inner,rubberBlack,.027,lip,72);
    wire(inner,filmFold,.021,[[-1.226,-.69,.116],[-1.157,-.803,.126],[-.798,-.833,.129],[.574,-.826,.121],[.971,-.722,.123]],32);
    wire(inner,filmFold,.015,[[-1.297,.274,.101],[-.991,.393,.119],[-.36,.415,.121],[.481,.377,.121],[1.281,.427,.109]],34);
    edgeLine(inner,rubberBlack,doorEdge,.023,.902,.067);

    // ---- Trim card: grained black hard trim, soft insert and armrest, orange stitching. ----
    const card=.08;
    const rearX=y=>-1.791+(.732-y)*.0816, frontX=y=>1.488+(y+.826)*.196;
    const topY=x=>.7795+.0261*x;
    cut(trim,trimBlack,contour,.1,.03,0,0,0);
    // Grained hard trim from under the upper lip down to the map pocket opening.
    cut(trim,trimBlack,[[rearX(.3)+.03,.3],[frontX(.3)-.03,.3],[frontX(-.5)-.03,-.5],[1.45,-.5],
      [1.33,-.5,1.22,-.6,1.14,-.655],[1.1,-.664,1.03,-.664,.95,-.662],[rearX(-.66)+.03,-.66]],.05,.025,0,0,.135);
    // Upper trim: rolled sill at the glass, broad face, overhanging lower lip.
    const upperRun=profile([[.262,.198],[.268,.255],[.29,.285],[.36,.297],[.47,.302],[.58,.297],[.66,.281],
      [.722,.248],[.765,.195],[.792,.13],[.803,.06],[.79,0],[.76,-.03]]);
    spanUV(surface(trim,trimBlack,84,30,(u,v,out)=>{
      upperRun.getPoint(v,pt);
      const y0=pt.x, x=rearX(y0)+.025+(frontX(y0)-rearX(y0)-.05)*u;
      const fall=soften(u,0,.03)*soften(u,1,.972);
      out.set(x,y0+(topY(x)-.8)*soften(v,.45,.8),card+(pt.y-card)*fall);
    }),3.55,.6);
    // Satin spear from the rear of the door into the handle lever.
    // Flat-topped satin band, about as tall as the lever's rear end, standing just proud of the face.
    surface(trim,chrome,64,8,(u,v,out)=>{
      const x=-1.63+u*2.02, tip=soften(u,0,.02), w=2*v-1;
      out.set(x,.423-.042*u+w*.043*(.6+.4*tip),.295+.023*(1-w**6)*tip);
    });
    // Handle: gloss bezel around a dark recess, satin lever, black lock knob at its rear.
    const bezel=[[.381,.326],[1.04,.322],[1.07,.322,1.087,.335,1.097,.355],[1.18,.545],
      [1.195,.576,1.175,.598,1.14,.598],[.565,.593],[.53,.593,.51,.58,.497,.556],[.381,.34]];
    const recessLine=[[.418,.347],[1.03,.344],[1.052,.344,1.064,.352,1.071,.366],[1.148,.54],
      [1.156,.562,1.142,.574,1.12,.574],[.575,.57],[.552,.57,.538,.562,.53,.548],[.418,.358]];
    ring(trim,piano,bezel,[recessLine],.03,.01,0,0,.312);
    cut(trim,cavity,recessLine,.012,.006,0,0,.298);
    cut(trim,chrome,[[.405,.336],[.985,.336],[1.025,.336,1.056,.352,1.076,.388],[1.082,.404],
      [.98,.388,.86,.378,.76,.378],[.66,.378,.58,.4,.5,.41],[.405,.412]],.022,.012,0,0,.323);
    box(trim,piano,.1,.15,.06,.572,.481,.33,.035);
    // Soft insert, slightly proud of the band.
    cut(trim,softBlack,[[-1.54,.135],[1.09,.135],[1.21,.135,1.3,.07,1.3,-.04],[1.3,-.3],[-1.6,-.3],
      [-1.63,.06],[-1.635,.12,-1.6,.135,-1.54,.135]],.02,.016,0,0,.2);
    // Padded armrest with its pull cup. Profile runs underside to top so faces point out.
    // Heights are corrected for the reference photo looking down on the door.
    const armRun=profile([[.15,-.56],[.24,-.555],[.33,-.545],[.43,-.525],[.475,-.5],[.498,-.465],[.505,-.42],
      [.505,-.36],[.5,-.325],[.485,-.295],[.45,-.27],[.4,-.255],[.3,-.24],[.2,-.235]]);
    const armX0=-1.66, armX1=.34;
    function armPoint(x,z,y,v,out){
      const taper=soften(x,armX0,armX0+.16)*soften(x,armX1,armX1-.14);
      const cup=soften(x,-.53,-.47)*soften(x,.06,0)*(1-soften(z,.41,.465))*soften(v,.7,.77);
      const k=.35+.65*Math.sqrt(taper), sink=-.018*(x-armX0)/(armX1-armX0);
      return out.set(x,-.4+(y-.11*cup+.4)*k+sink,.2+(z-.2)*taper);
    }
    spanUV(surface(trim,softBlack,96,30,(u,v,out)=>{
      armRun.getPoint(v,pt);
      armPoint(armX0+(armX1-armX0)*u,pt.x,pt.y,v,out);
    }),2,.6);
    // Orange double stitching on the armrest's top inboard edge, with its seam between.
    const stitchRows=[[.503,-.345],[.505,-.378]], stitches=[], seam=[], at3=new T.Vector3();
    for(let x=-1.47;x<=.235;x+=.022){
      for(const [z,y] of stitchRows){armPoint(x,z+.003,y,.5,at3);stitches.push([at3.x,at3.y,at3.z,0,0,half]);}
    }
    for(let x=-1.47;x<=.25;x+=.05){armPoint(x,.508,-.3615,.5,at3);seam.push([at3.x,at3.y,at3.z]);}
    place(trim,thread,new T.CylinderGeometry(.0038,.0038,.014,6,1),stitches);
    wire(trim,seamDark,.003,seam,48);
    // Gloss switch pod sloping up toward the front: 2 x 2 window switches, window lock,
    // lock and unlock, round mirror control and the small rocker (left unlabelled).
    const podY=x=>-.229+(x-.29)*.141;
    const pod=group(trim,.7,podY(.7),.371);
    pod.rotation.set(-1.12,0,.14,'ZXY');
    // Hard chin under the pod, using the armrest section and rising with the pod.
    const chinX0=.05, chinX1=1.56;
    spanUV(surface(trim,trimBlack,64,26,(u,v,out)=>{
      armRun.getPoint(v,pt);
      const x=chinX0+(chinX1-chinX0)*u, f=(pt.y+.56)/.325;
      const top=podY(x)-.07, low=-.52+.22*soften(x,.3,1.45);
      const taper=soften(x,chinX1,chinX1-.14), yc=(top+low)/2, k=.45+.55*Math.sqrt(taper);
      out.set(x,yc+(low+(top-low)*f-yc)*k,.2+(pt.x-.2)*.975*taper);
    }),1.5,.6);
    const well=rounded(-.14,.005,.66,.165,.035);
    ring(pod,piano,[[-.64,-.12],[.6,-.14],[.67,-.14,.7,-.11,.7,-.05],[.7,.07],[.7,.12,.67,.14,.6,.14],
      [-.56,.12],[-.65,.12,-.7,.09,-.7,.03],[-.7,-.05],[-.7,-.1,-.68,-.12,-.64,-.12]],[well],.06,.022,0,0,0);
    cut(pod,cavity,well,.01,.004,0,0,-.02);
    for(const [u,v,w,h,d,z] of [[-.385,-.02,.135,.092,.06,.035],[-.145,-.02,.15,.1,.065,.038],
      [-.265,.048,.1,.068,.05,.02],[-.03,.048,.1,.068,.05,.02]]){
      box(pod,capBlack,w,h,d,u,v,z,.024);
      box(pod,seamDark,w*.78,.004,.004,u,v-.006,z+d/2,.002);
    }
    box(pod,piano,.165,.155,.07,.1,.005,.025,.02);
    box(pod,capBlack,.14,.055,.03,.1,.048,.062,.012);
    for(const u of [.065,.135])box(pod,capBlack,.062,.07,.03,u,-.035,.062,.014);
    sleeve(pod,darkChrome,.072,.057,.024,.27,0,.062,half,0,40);
    cyl(pod,capBlack,.058,.034,.27,0,.066,40,half);
    box(pod,piano,.088,.125,.03,.39,.045,.06,.014);
    box(pod,capBlack,.062,.1,.03,.39,.045,.07,.012);
    box(pod,seamDark,.05,.004,.004,.39,.045,.085,.002);
    if(iconMat)decals(pod,iconMat,[
      [-.145,.008,.0712,.04,.04,...uvCell(0)],
      [.1,.048,.0776,.046,.04,...uvCell(1)],
      [.065,-.035,.0776,.034,.034,...uvCell(2)],[.135,-.035,.0776,.034,.034,...uvCell(3)],
      [.27,0,.0836,.096,.096,...uvCell(4)],
      [.39,.077,.0856,.024,.024,...uvCell(5)],[.39,.013,.0856,.024,.024,...uvCell(6)]]);
    // Map pocket: dark opening under the armrest, bin wall and lip, bottle holder in front.
    const hole=tone('Hole black',0x040405,.96);
    cut(trim,hole,[[-.52,-.66],[.95,-.664],[1.1,-.668,1.16,-.7,1.17,-.75],[1.17,-.86],[-.52,-.86]],.008,.004,0,0,.092);
    const lipY=x=>x<1.1?-.7-.085*soften(x,-.56,.4)-.005*soften(x,.4,1.1):-.79+.75*(x-1.1)*soften(x,1.1,1.22);
    const binRun=[[.085,0,0],[.23,.03,0],[.315,.1,0],[.347,.3,0],[.352,.7,0],[.348,.92,0],[.338,1,0],
      [.322,1,.004],[.305,1,-.012],[.295,1,-.05]];
    const binX0=-.56, binX1=1.45;
    spanUV(surface(trim,trimBlack,90,binRun.length-1,(u,v,out)=>{
      const x=binX0+(binX1-binX0)*u, j=Math.round(v*(binRun.length-1)), [z,f,dy]=binRun[j];
      const top=lipY(x), floor=-1.15+(top-.14+1.15)*soften(x,1.06,1.24);
      const ends=soften(x,binX0,binX0+.07)*soften(x,binX1,binX1-.05);
      const bottle=.035*Math.exp(-(((x-.98)/.13)**2))*soften(f,.05,.3);
      out.set(x,floor+(top-floor)*f+dy,card+(z+bottle-card)*ends);
    }),2,1);
    const cupY=lipY(.98);
    sleeve(trim,trimBlack,.128,.108,.016,.98,cupY-.026,.213,0,0,36);
    cyl(trim,hole,.108,.01,.98,cupY-.09,.213,32);
    // Perforated speaker grille in the lower front corner.
    const perforation=printed(256,256,(g,W,H)=>{
      g.fillStyle='#2f3236';g.fillRect(0,0,W,H);g.fillStyle='#050607';
      for(let j=0;j<16;j++)for(let i=0;i<=16;i++){g.beginPath();g.arc((i+(j%2)*.5)*16,j*16+8,4.8,0,2*pi);g.fill();}
    });
    let grilleMat=trimBlack;
    if(perforation){
      perforation.wrapS=perforation.wrapT=T.RepeatWrapping;perforation.repeat.set(4.4,4.4);
      grilleMat=new T.MeshStandardMaterial({name:'Car · speaker grille',map:perforation,roughness:.72,metalness:.04});
    }
    const grille=[[1.1,-1.135],[1.3,-1.152],[1.39,-1.13,1.442,-1.06,1.456,-.97],[1.49,-.74],[1.45,-.71],
      [1.3,-.818],[1.2,-.945],[1.13,-1.07]];
    cut(trim,grilleMat,grille,.02,.01,0,0,.118);
    edgeLine(trim,trimBlack,trace(new T.Shape(),grille).getSpacedPoints(56),.012,1,.14);
    const support=markLayer(group(trim,.06,-1.263,.051),'Independent padded trim support');
    box(support,padGrey,1.006,.14,.32,0,0,.04,.042);
    box(support,charcoal2,.191,.263,.228,0,-.155,.03,.038);
    box(support,rubberBlack,.862,.072,.431,0,-.285,.04,.024);
    note('Keep airbags and sensors intact',4.989,-.174,1.782);
    // Each layer tag lights only while the voice is on that layer.
    const tags=[['Trim',1.17,-2.203],['Barrier',1.652,-.108],['Glass travel',2.104,2.024]]
      .map(([s,w,x])=>[note(s,w,x,-1.47),note(s,w,x,-1.47,sea)]);
    const bswTag=text(root,'Blind spot light',2.05,.31,0,0,.21,sea);
    locate=i=>{
      if(i===1)return at(pane,'Window glass',-.142,1.414,.006);
      if(i===2)return at(trim,'Door trim',-.146,.009,.156);
      // The intact trim hides the barrier when the layers overlap again.
      if(trim.position.x>-.98)return null;
      return at(inner,'Moisture barrier',.23,-.102,.101);
    };
    pose=(q,t,study)=>{
      // Move intact layers laterally; the orange marks describe motion, not an access point.
      // Line 5 (from progress .8) says stop and reassemble: barrier, then trim, are back by .875.
      const spread=study?soften(q,.025,.88):inspectDuring(t,.508,.626,.8,.875);
      const liner=study?soften(q,.245,1):inspectDuring(t,.598,.689,.8,.85);
      // Guided inspection keeps the window stationary once the vehicle is isolated.
      const slide=study?soften(q,.39,.978):0;
      // Glass travel lights in line 2, trim in lines 3 and 5, barrier in line 4.
      const lit=study||t<.2?-1:t<.4?2:t<.6?0:t<.8?1:0;
      for(let k=0;k<3;k++){
        const [dim,on]=tags[k];
        if(dim)dim.visible=lit!==k;
        if(on)on.visible=lit===k;
      }
      const glow=study?0:inspectDuring(t,.215,.235,.385,.405);
      halo.visible=glow>.002;
      glowMat.opacity=glow*(.7+.3*Math.sin(t*240));
      if(bswTag)bswTag.visible=glow>.002;
      support.visible=spread>.005;
      support.scale.y=.54+.46*spread;
      pane.position.y=-.587*slide;
      carrier.position.y=.433-.587*slide;
      trim.position.set(-2.537*spread,.01+.133*spread,.563+.62*spread);
      trim.rotation.y=.151*spread;
      inner.position.set(-.027*spread,.052*liner,.423);
      inner.rotation.y=-.647*liner;
      metal.position.set(2.544*liner,0,-.572*liner);
      stage.rotation.set(.016+.060*liner,-.117+.081*liner,-.026*liner);
      stage.position.y=.039;
      stage.scale.setScalar(.716);
    };
    // The blind spot tag sits in clear space just above and ahead of the lamp.
    if(bswTag){
      pose(0,.3,false);root.updateMatrixWorld(true);
      const spot=root.worldToLocal(lamp.getWorldPosition(new T.Vector3()));
      bswTag.position.set(spot.x+.95,spot.y+.42,.21);
    }
  } else if (id==='mirror') {
    // Driver mirror of the owner's black SR, seen from behind the glass: +x runs
    // inboard to the door, -x to the outboard tip, +z toward the rear of the car.
    // Outlines are traced from private photo crops (rear, front-driver, side).
    // The door corner and its blind spot lamp follow MAN p.311 (figure LSD3313).
    const shell=group(stage), glassPart=group(stage);
    const zr=.5, N=144;
    const housing=piano.clone();
    housing.name='Car · Mirror housing';housing.color.setHex(0x1b1e23);housing.vertexColors=true;
    const nylon=tone('Nylon',0xe3ddcf,.55), seamShade=tone('Seam shadow',0x07080a,.75);
    const edgeGlass=tone('Glass edge',0x4f5d5b,.3,.15), cutFace=tone('Cut section',0x232528,.85);
    const windowGlass=new T.MeshPhysicalMaterial({name:'Car · Window glass',color:0x2a3a44,roughness:.06,metalness:.1,
      clearcoat:1,clearcoatRoughness:.05,transparent:true,opacity:.5,depthWrite:false});
    // Rounded polygon, then a plate extruded along z (or along x for the door corner).
    const rounded=(pts,r)=>{
      const s=new T.Shape(), n=pts.length;
      for(let i=0;i<n;i++){
        const [px,py]=pts[(i+n-1)%n],[x,y,k=r]=pts[i],[nx,ny]=pts[(i+1)%n];
        const la=Math.hypot(px-x,py-y),lb=Math.hypot(nx-x,ny-y),q=Math.min(k,la*.45,lb*.45);
        const ax=x+(px-x)*q/la,ay=y+(py-y)*q/la,bx=x+(nx-x)*q/lb,by=y+(ny-y)*q/lb;
        if(i)s.lineTo(ax,ay);else s.moveTo(ax,ay);
        s.quadraticCurveTo(x,y,bx,by);
      }
      s.closePath();
      return s;
    };
    function plate(p,m,pts,depth,bevel,r,...where){
      const g=new T.ExtrudeGeometry(rounded(pts,r),{depth,bevelSegments:2,bevelSize:bevel,bevelThickness:bevel,curveSegments:5});
      g.translate(0,0,-depth/2);
      return mesh(p,g,m,...where);
    }
    // Door-corner pieces are drawn in (z,y) and fill x0..x1 of the door frame.
    const side=(p,m,zy,x0,x1,bevel,r)=>plate(p,m,zy.map(([z,y,k])=>k===undefined?[-z,y]:[-z,y,k]),
      x1-x0-2*bevel,bevel,r,(x0+x1)/2,0,0,0,half,0);
    // Rings of matching points; faces point out of the material.
    function skin(p,m,rows,shade){
      const n=rows[0].length,pos=new Float32Array(rows.length*n*3),idx=[];
      const col=shade?new Float32Array(pos.length):null;
      rows.forEach((row,j)=>row.forEach((v,i)=>{
        const k=3*(j*n+i);pos[k]=v.x;pos[k+1]=v.y;pos[k+2]=v.z;
        if(col)col[k]=col[k+1]=col[k+2]=shade(j,v);
      }));
      for(let j=0;j<rows.length-1;j++)for(let i=0;i<n;i++){
        const a=j*n+i,b=j*n+(i+1)%n;
        idx.push(a,a+n,b,b,a+n,b+n);
      }
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.BufferAttribute(pos,3));
      if(col)g.setAttribute('color',new T.BufferAttribute(col,3));
      g.setIndex(idx);g.computeVertexNormals();
      return mesh(p,g,m);
    }
    const loop=(pts,n)=>new T.CatmullRomCurve3(pts.map(([x,y])=>new T.Vector3(x,y,0)),true,'centripetal')
      .getSpacedPoints(n).slice(0,-1).map(v=>new T.Vector2(v.x,v.y));
    // Housing face: tall inboard end, top edge falling to a rounded outboard tip.
    const rim=loop([[-1.581,.023],[-1.54,.253],[-1.438,.428],[-1.275,.566],[-.995,.713],[-.561,.874],
      [-.051,.989],[.459,1.063],[.918,1.099],[1.224,1.104],[1.428,1.063],[1.52,.952],[1.55,.782],
      [1.571,.437],[1.571,.069],[1.55,-.299],[1.51,-.621],[1.428,-.888],[1.285,-1.044],[1.071,-1.104],
      [.663,-1.109],[.153,-1.081],[-.357,-1.026],[-.74,-.952],[-1.02,-.851],[-1.25,-.69],[-1.428,-.483],
      [-1.53,-.253]],N).reverse();
    // Glass: rounded outboard end, near-vertical inboard edge, thin rim below.
    const traced=loop([[-1.224,.115],[-1.214,.299],[-1.122,.46],[-.893,.612],[-.561,.736],[-.051,.851],
      [.459,.915],[.918,.943],[1.173,.938],[1.275,.897],[1.311,.782],[1.301,.253],[1.265,-.345],
      [1.224,-.759],[1.148,-.897],[.969,-.947],[.459,-.947],[-.153,-.911],[-.612,-.879],[-.867,-.819],
      [-1.046,-.699],[-1.148,-.483],[-1.214,-.207]],720);
    const reach=(dx,dy)=>{
      let best=Infinity;
      for(let i=0;i<traced.length;i++){
        const a=traced[i],b=traced[(i+1)%traced.length],ex=b.x-a.x,ey=b.y-a.y,den=dx*ey-dy*ex;
        if(Math.abs(den)<1e-12)continue;
        const t=(a.x*ey-a.y*ex)/den,s=(a.x*dy-a.y*dx)/den;
        if(t>0&&s>=0&&s<=1&&t<best)best=t;
      }
      return best;
    };
    const pane=rim.map(v=>v.clone().multiplyScalar(reach(v.x,v.y)));
    const mouth=pane.map(v=>v.clone().multiplyScalar(1+.03/v.length()));
    // One gloss shell: inner wall, rounded lip, then a deep wedge back that
    // narrows toward the outboard tip. The cap is the upper half of the back.
    const rows=[[0,.1],[0,zr-.03],[.1,zr+.002],[.32,zr+.014],[.62,zr+.014],[.88,zr],[1.04,zr-.045],[1.03,zr-.12]]
      .map(([f,z])=>mouth.map((g,i)=>new T.Vector3(g.x+(rim[i].x-g.x)*f,g.y+(rim[i].y-g.y)*f,z)));
    const lip=rows.at(-1), cx=.75, cy=.25, capLine=.02;
    for(let m=1;m<=16;m++){
      const a=m/16*half, s=Math.cos(a)**.77, d=Math.sin(a)**.77;
      rows.push(lip.map(b=>{
        const x=cx+(b.x-cx)*s;
        return new T.Vector3(x,cy+(b.y-cy)*s,zr-.12-2.1*d*(.8+.2*soften(x,-1.6,1.1)));
      }));
    }
    const hull=skin(shell,housing,rows,(j,v)=>j<2?.45:j<6?.86:.72+.28*soften(v.y,capLine-.035,capLine+.035)).geometry;
    // The cap joint: slice the shell at the joint height, behind the lip, and
    // draw a dark groove with the lower housing's lip just under it.
    const hp=hull.attributes.position, hn=hull.attributes.normal, hx=hull.index.array;
    const cuts=new Map(), links=new Map();
    const crossing=(a,b)=>{
      const key=Math.min(a,b)+'_'+Math.max(a,b);
      if(!cuts.has(key)){
        const da=hp.getY(a)-capLine, f=da/(da-hp.getY(b)+capLine);
        const o=new T.Vector3().fromBufferAttribute(hp,a).lerp(new T.Vector3().fromBufferAttribute(hp,b),f);
        const w=new T.Vector3().fromBufferAttribute(hn,a).lerp(new T.Vector3().fromBufferAttribute(hn,b),f).normalize();
        cuts.set(key,[o,w]);links.set(key,[]);
      }
      return key;
    };
    for(let t=6*N*6;t<hx.length;t+=3){
      const ends=[];
      for(let e=0;e<3;e++){
        const a=hx[t+e],b=hx[t+(e+1)%3];
        if((hp.getY(a)<capLine)!==(hp.getY(b)<capLine))ends.push(crossing(a,b));
      }
      if(ends.length===2){links.get(ends[0]).push(ends[1]);links.get(ends[1]).push(ends[0]);}
    }
    const joint=[];
    for(let key=[...links.keys()].find(k=>links.get(k).length===1),prior=null;key&&joint.length<=cuts.size;){
      joint.push(cuts.get(key));
      const next=links.get(key).find(k=>k!==prior);
      prior=key;key=next;
    }
    wire(shell,seamShade,.011,joint.map(([o,w])=>[o.x-w.x*.004,o.y-w.y*.004,o.z-w.z*.004]),160);
    wire(shell,piano,.016,joint.map(([o,w])=>[o.x+w.x*.006,o.y-.03+w.y*.006,o.z+w.z*.006]),160);
    const floor=new T.ShapeGeometry(new T.Shape(mouth));floor.translate(0,0,.095);
    mesh(shell,floor,charcoal2);
    // Adjuster motor on the inner frame: flange, body, pivot cup and two push rods.
    const motor=group(shell,0,.05,.09);
    plate(motor,trimBlack,[[-.84,-.6],[.84,-.6],[.92,-.34],[.92,.42],[.66,.66],[-.66,.66],[-.92,.42],[-.92,-.34]],.03,.01,.1,0,0,.025);
    plate(motor,charcoal2,[[-.6,-.47],[.6,-.47],[.6,.47],[-.6,.47]],.1,.016,.16,0,0,.115);
    turn(motor,softBlack,[[0,0],[.2,0],[.2,.035],[.165,.062],[.09,.074],[0,.076]],0,0,.16,half,0,32);
    const ball=new T.SphereGeometry(.035,12,8);
    for(const [x,y] of [[-.42,0],[0,.33]]){
      cyl(motor,nylon,.04,.06,x,y,.205,14,half);
      mesh(motor,ball,nylon,x,y,.225);
    }
    const screw=new T.CylinderGeometry(.055,.055,.03,16);screw.rotateX(half);
    repeats(motor,darkChrome,screw,[[-.74,-.48,.06],[.74,-.48,.06],[0,.54,.06]]);
    box(motor,charcoal2,.32,.17,.1,.36,-.6,.12,.025);
    wire(shell,rubberBlack,.028,[[.36,-.6,.21],[.6,-.74,.19],[.86,-.83,.16],[1.04,-.86,.13]],24);
    markLayer(shell,'Mirror housing · motor and pivot retained');
    // Flat driver-side glass with a printed reflection, its ground edge and carrier.
    const paneGeo=new T.ShapeGeometry(new T.Shape(pane));
    paneGeo.translate(0,0,.016);
    let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
    for(const v of pane){x0=Math.min(x0,v.x);x1=Math.max(x1,v.x);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y);}
    const pp=paneGeo.attributes.position, pu=paneGeo.attributes.uv;
    for(let i=0;i<pp.count;i++)pu.setXY(i,(pp.getX(i)-x0)/(x1-x0),(pp.getY(i)-y0)/(y1-y0));
    const art=printed(512,384,(g,w,h)=>{
      const sky=g.createLinearGradient(0,0,0,h);
      sky.addColorStop(0,'#f3f6f8');sky.addColorStop(.5,'#dde4e9');sky.addColorStop(.655,'#c3ccd3');
      sky.addColorStop(.665,'#6b757d');sky.addColorStop(.8,'#4c545b');sky.addColorStop(1,'#394046');
      g.fillStyle=sky;g.fillRect(0,0,w,h);
      g.fillStyle='rgba(24,27,31,.55)';
      g.beginPath();g.moveTo(0,h*.72);g.lineTo(w,h*.69);g.lineTo(w,h*.76);g.lineTo(0,h*.8);g.closePath();g.fill();
      g.fillStyle='rgba(255,255,255,.34)';
      g.beginPath();g.moveTo(w*.16,0);g.lineTo(w*.3,0);g.lineTo(w*.1,h*.66);g.lineTo(-w*.04,h*.66);g.closePath();g.fill();
      g.fillStyle='rgba(255,255,255,.2)';
      g.beginPath();g.moveTo(w*.36,0);g.lineTo(w*.4,0);g.lineTo(w*.2,h*.66);g.lineTo(w*.16,h*.66);g.closePath();g.fill();
    });
    const silvered=new T.MeshStandardMaterial({name:'Car · Mirror glass',color:0x101214,map:art,
      emissive:art?0xffffff:0,emissiveMap:art,emissiveIntensity:.8,roughness:.06,metalness:.5});
    mesh(glassPart,paneGeo,silvered);
    skin(glassPart,edgeGlass,[.016,-.022].map(z=>pane.map(v=>new T.Vector3(v.x,v.y,z))));
    cut(glassPart,charcoal2,pane.map(v=>[v.x*.985,v.y*.985]),.022,.004,0,0,-.037);
    markLayer(glassPart,'Mirror face and retaining edge');
    // Backing plate with its clip ring. Heated glass is unconfirmed on this car (the
    // manual says "if so equipped"), so the heater pad is only a ghosted, dashed outline.
    const back=markLayer(group(stage),'Illustrative backing layer');
    cut(back,charcoal2,pane.map(v=>[v.x*.965,v.y*.965]),.04,.005,0,0,-.067);
    const ghost=new T.MeshBasicMaterial({name:'Detail · possible heater outline',color:0xd6e7ee,
      transparent:true,opacity:.62,depthWrite:false,toneMapped:false});
    {
      // Dashes walk the pad outline at an even pitch, whatever the polygon spacing.
      const dashes=[];let carry=0;
      for(let i=0;i<N;i++){
        const a=pane[i],b=pane[(i+1)%N],len=Math.hypot(b.x-a.x,b.y-a.y)*.9,rz=Math.atan2(b.y-a.y,b.x-a.x);
        for(let s=carry;s<len;s+=.09){
          const u=s/len;
          dashes.push([(a.x+(b.x-a.x)*u)*.9,(a.y+(b.y-a.y)*u)*.9,-.034,0,0,rz]);
        }
        carry=(carry-len)%.09;if(carry<0)carry+=.09;
      }
      place(back,ghost,new T.BoxGeometry(.045,.02,.006),dashes);
    }
    text(back,'Heater, if fitted',1.2,.21,-.05,.25,-.024,'rgba(12,22,28,.8)','#d6e7ee');
    const across=y=>{
      const Y=y/.9;let lo=Infinity,hi=-Infinity;
      for(let i=0;i<N;i++){
        const a=pane[i],b=pane[(i+1)%N];
        if((a.y-Y)*(b.y-Y)>0||a.y===b.y)continue;
        const x=a.x+(b.x-a.x)*(Y-a.y)/(b.y-a.y);
        lo=Math.min(lo,x);hi=Math.max(hi,x);
      }
      return [lo*.9+.1,hi*.9-.1];
    };
    const trace=[];
    for(let j=0;j<9;j++){
      const y=-.66+j*.165,[lo,hi]=across(y),from=j%2?hi:lo,to=j%2?lo:hi;
      trace.push([from,y,-.034],[(from+to)/2,y,-.034],[to,y,-.034]);
      if(j<8)trace.push([to+(j%2?-.05:.05),y+.0825,-.034]);
    }
    wire(back,ghost,.0045,trace,260);
    for(const x of [.5,.66])box(back,ghost,.08,.11,.01,x,-.78,-.034,.004);
    sleeve(back,trimBlack,.27,.215,.046,0,.054,-.115,half,0,40);
    for(const [x,y] of [[-.42,.054],[0,.384]])cyl(back,trimBlack,.06,.05,x,y,-.117,16,half);
    // Door upper front corner, cut just behind the mirror. The cut shows the door's
    // section: painted outer skin, the window dropping into the hollow door, the
    // inner panel and the padded cabin trim rolling over the sill.
    const door=group(shell,2.12,-.84,-1,0,-.14,0);
    function section(p,capM,sideM,pts,z0,z1,bevel){
      const g=new T.ExtrudeGeometry(new T.Shape(pts.map(([x,y])=>new T.Vector2(x,y))),
        {depth:z1-z0-2*bevel,bevelSegments:2,bevelSize:bevel,bevelThickness:bevel,curveSegments:6});
      g.translate(0,0,z0+bevel);
      [capM,sideM].forEach((m,i)=>{
        const {start,count}=g.groups[i],h=new T.BufferGeometry();
        for(const k of ['position','normal','uv']){
          const a=g.attributes[k];
          h.setAttribute(k,new T.BufferAttribute(a.array.slice(start*a.itemSize,(start+count)*a.itemSize),a.itemSize));
        }
        mesh(p,h,m);
      });
      g.dispose();
    }
    const skinLine=[[0,-.01],[-.03,-.1],[-.06,-.24],[-.07,-.36],[-.06,-.5],[-.05,-.62]];
    section(door,paint,paint,[...skinLine,...skinLine.map(([x,y])=>[x+.04,y]).reverse(),[.03,.016],[.008,.012]],-.46,1.41,.004);
    section(door,charcoal2,charcoal2,[[.42,-.09],[.67,-.09],[.67,-.62],[.64,-.62],[.64,-.12],[.42,-.12]],-.45,1.4,.004);
    section(door,cutFace,softBlack,[[.5,-.02],[.52,.02],[.6,.035],[.69,.02],[.76,-.04],[.8,-.13],[.83,-.28],[.84,-.45],
      [.8,-.62],[.72,-.62],[.75,-.45],[.74,-.28],[.72,-.14],[.68,-.06],[.6,-.04],[.53,-.05]],-.45,1.4,.006);
    box(door,charcoal2,.58,.57,.03,.33,-.315,-.435,.005);
    box(door,darkChrome,.07,.04,1.86,.035,.04,.475,.015);
    box(door,rubberBlack,.205,.06,1.86,.1775,.02,.475,.02);
    box(door,rubberBlack,.14,.09,1.86,.41,-.04,.475,.02);
    // Above the belt line the window glass and the sail lean inboard.
    const upper=group(door,0,0,0,0,0,-.16);
    side(upper,windowGlass,[[.33,-.58],[1.4,-.58],[1.4,1],[.105,1],[.25,0]],.285,.335,.006,.02);
    side(upper,piano,[[.24,0],[.06,1.25,.06],[-.45,.62,.05],[-.45,0]],-.005,.07,.01,.03);
    side(upper,rubberBlack,[[.21,.02],[.05,1.19],[-.43,.62],[-.43,.02]],.06,.56,.008,.03);
    const corner=[[.2,.02],[.045,1.17,.08],[-.43,.63,.06],[-.43,.02]];
    side(upper,trimBlack,corner,.54,.84,.03,.04);
    wire(upper,rubberBlack,.04,[[.3,1.2,.07],[.3,.93,-.2],[.3,.66,-.43]],16);
    wire(upper,rubberBlack,.045,[[.3,.03,.27],[.3,.62,.18],[.3,1.17,.1]],16);
    // The cabin-side corner cover is molded, with the lamp pod in its middle.
    const ring=rounded(corner,.04).getSpacedPoints(96).slice(0,-1);
    const zc=ring.reduce((s,q)=>s+q.x,0)/ring.length, yc=ring.reduce((s,q)=>s+q.y,0)/ring.length;
    surface(upper,trimBlack,ring.length,10,(u,v,o)=>{
      const q=ring[Math.round(u*ring.length)%ring.length], k=.93*v;
      o.set(.842+.075*(1-v*v),yc+(q.y-yc)*k,zc+(q.x-zc)*k);
    },true);
    // Side BSW/RCTA indicator on the cabin side of the corner, angled to the driver.
    const lamp=group(upper,.9,yc,zc,0,half-.6,0);
    plate(lamp,trimBlack,[[-.27,-.2],[.27,-.2],[.27,.2],[-.27,.2]],.2,.02,.14,0,0,-.09);
    plate(lamp,softBlack,[[-.25,-.18],[.25,-.18],[.25,.18],[-.25,.18]],.07,.012,.12,0,0,.012);
    plate(lamp,amberLens,[[-.2,-.14],[.2,-.14],[.2,.14],[-.2,.14]],.03,.006,.09,0,0,.055);
    const lampArt=printed(256,192,(g,w,h)=>{
      g.beginPath();
      if(g.roundRect)g.roundRect(6,6,w-12,h-12,40);else g.rect(6,6,w-12,h-12);
      const glow=g.createLinearGradient(0,0,0,h);
      glow.addColorStop(0,'#ffcf7a');glow.addColorStop(.5,'#f29a32');glow.addColorStop(1,'#c9661a');
      g.fillStyle=glow;g.fill();
      g.lineWidth=8;g.strokeStyle='#5a2a08';g.stroke();
      blindSpotIcon(g,w*.43,h*.52,h*.6,'#2e1503');
      g.fillStyle='rgba(255,250,235,.5)';
      g.beginPath();g.ellipse(w*.32,h*.2,w*.2,h*.055,-.08,0,2*pi);g.fill();
    });
    decals(lamp,decalMaterial(lampArt,.35),[[0,0,.0795,.412,.292,0,0,1,1,0]]);
    // Door-mounted base, manual fold pivot and the stalk up into the housing.
    side(door,rubberBlack,[[-.55,-.04],[.47,-.04],[.43,-.48],[.24,-.6],[-.34,-.6],[-.55,-.39]],-.09,0,.005,.12);
    side(door,trimBlack,[[-.5,-.08],[.42,-.08],[.38,-.44],[.2,-.56],[-.3,-.56],[-.5,-.36]],-.36,-.06,.03,.12);
    cyl(door,piano,.28,.46,-.5,-.33,-.04,40);
    sleeve(door,seamShade,.286,.22,.022,-.5,-.32,-.04);
    turn(door,piano,[[0,0],[.28,0],[.25,.05],[.14,.08],[0,.09]],-.5,-.1,-.04,0,0,40);
    door.updateMatrix();
    const pivot=new T.Vector3(-.5,-.33,-.04).applyMatrix4(door.matrix);
    const baseAt=new T.Vector3(-.21,-.32,.44).applyMatrix4(door.matrix);
    const stalkEnd=new T.Vector3(.85,-.55,-1),bend=new T.Vector3(1.3,-1.08,-1.08);
    surface(shell,piano,28,14,(u,v,o)=>{
      const a=u*2*pi,c=Math.cos(a),s=Math.sin(a),w=1-v;
      o.set(0,0,0).addScaledVector(pivot,w*w).addScaledVector(bend,2*w*v).addScaledVector(stalkEnd,v*v);
      o.z+=(.27+.15*v)*Math.sign(c)*Math.abs(c)**.6;
      o.y+=(.21+.09*v)*Math.sign(s)*Math.abs(s)**.6;
    },true);
    // A loose sample of the planned camera, kept apart from any mounting point.
    const cam=group(stage,-1.677,-1.175,.177);
    box(cam,charcoal2,.644,.508,.54,0,0,0,.101);
    cyl(cam,darkChrome,.214,.159,0,0,.299,36,half);
    cyl(cam,rubberBlack,.165,.093,0,0,.417,36,half);
    cyl(cam,piano,.09,.019,0,0,.468,32,half);
    sleeve(cam,trimBlack,.242,.181,.054,0,0,.352,half,0,36);
    sleeve(cam,chrome,.183,.161,.023,0,0,.411,half,0,36);
    sleeve(cam,piano,.154,.107,.021,0,0,.463,half,0,36);
    const coating=plastic(0xffffff,.085,.165);
    coating.name='Optical glass';
    coating.vertexColors=true;
    const dome=new T.SphereGeometry(.103,24,12);
    const domePos=dome.attributes.position, tints=new Float32Array(domePos.count*3);
    const pupil=new T.Color(0x05070a),edgeTint=new T.Color(0x26343c),rimTint=new T.Color(0x0d1014),mix=new T.Color();
    for(let i=0;i<domePos.count;i++){
      const r=Math.hypot(domePos.getX(i),domePos.getY(i))/.103;
      mix.copy(pupil).lerp(edgeTint,soften(r,.24,.522)).lerp(rimTint,soften(r,.54,.91));
      mix.toArray(tints,i*3);
    }
    dome.setAttribute('color',new T.BufferAttribute(tints,3));
    mesh(cam,dome,coating,0,0,.47).scale.z=.42;
    repeats(cam,trimBlack,new T.BoxGeometry(.047,.024,.302),Array.from({length:6},(_,i)=>[-.225+i*.09,.246,-.046]));
    const relief=boot(cam,-.361,0,-.025,.525);
    relief.rotation.z=-half;
    const strain=rubberBlack.clone();strain.vertexColors=true;
    relief.children[0].material=strain;
    wire(cam,rubberBlack,.049,[[-.221,0,0],[-.506,0,-.079],[-.684,-.144,-.042],[-.833,-.264,.122]]);
    markLayer(cam,'Loose camera · no mounting point shown');
    cam.scale.setScalar(.812);
    note('Keep blind spot light visible',4.485,.455,-1.45);
    locate=i=>{
      if(i===1)return at(shell,'Mirror base',baseAt.x,baseAt.y,baseAt.z);
      if(i===2&&shell.position.x>1.33)return at(shell,'Mirror motor',0,.05,.33);
      if(i===3)return at(glassPart,'Mirror face',-.2,.15,.03);
      return null;
    };
    pose=(q,t,study)=>{
      const split=study?soften(q,.002,.87):inspectDuring(t,.399,.488,.638,.757);
      const backing=study?soften(q,.235,1):inspectDuring(t,.437,.527,.621,.731);
      const adjust=study?soften(q,.463,1):inspectDuring(t,.508,.558,.605,.649);
      shell.position.set(2.081*backing,.273-.2*backing,-.428-.291*backing);
      back.position.set(-.128*split,.269,-.01+.3*backing);
      back.rotation.y=-.861*backing;
      glassPart.position.set(-2*split,.269+.25*split,.019+1.209*split);
      glassPart.rotation.set(.197*adjust,.313*split,-.022*split);
      cam.position.set(-2.684-.164*split,-1.447+.21*adjust,.342);
      cam.rotation.set(.037-.466*adjust,.137+.292*adjust,0);
      stage.rotation.set(.047+.04*split,-.126+.11*split,-.021*split);
      stage.position.set(-.55*backing,0,0);
      stage.scale.setScalar(.86-.16*backing);
    };
  } else if (id==='rear') {
    // v25 rear: the owner's black SR seen from its driver-side rear quarter. The near
    // quarter is cut away at the driver-side gooseneck. Lid, lamps, badges and trunk
    // trim follow private photos and the owner's manual; the camera-lead supports,
    // its route and the slack loop stay illustrative, never measured.
    const pivot=group(stage,-.73,.124,-.113);
    const shell=markLayer(group(stage),'Rear quarter and loading opening · section');
    const zc=-1.58, hw=1.98, lidL=zc+hw, lidR=zc-hw;
    // The rear face bows rearward at the centre line and the deck is crowned.
    const bow=z=>{const w=(z-zc)/hw;return .13*(1-w*w);};
    const crown=z=>{const w=Math.min(1,Math.abs(z-zc)/hw);return .05*(1-w*w);};
    const lean=y=>y>-.03?-.06*(y+.03)/.58:0;
    const pillow=s=>1-(2*s-1)**4;
    const eCoat=tone('Black e-coat steel',0x1c1e22,.46,.5);
    const edgeLight=tone('Stamped edge highlight',0x6c757d,.34,.62);
    const cutFace=tone('Section cut',0x8e989d,.55,.28);
    const glow=tone('Glow-in-the-dark release',0xd9efb2,.62,0,0x42591b);
    const webbing=grain(tone('Grey webbing',0x8d8c84,.92),.02,48);
    const plateBlank=tone('Blank plate',0xe7eaeb,.5,.03);
    const lens=lacquer('Camera lens',0x0b0e12,.06,.5,.9,.03);
    const strikerSteel=tone('Striker steel',0xb8bfc4,.3,.86);
    const reflector=tone('Red reflector',0xa8141f,.3,.2,0x2a0004);
    // Softer clear coat than the shared paint: broad decks stay black under the overhead cards.
    const body=lacquer('Black paint, rear',0x1c1d23,.5,.4,.26,.42);
    const outline=pts=>{
      const s=new T.Shape();s.moveTo(...pts[0]);
      for(const q of pts.slice(1)){if(q.length===2)s.lineTo(...q);else s.bezierCurveTo(...q);}
      s.closePath();return s;
    };
    // Bends a part in place; normals follow the local Jacobian so crowned panels shade true.
    const jac=new T.Matrix3(),base=new T.Vector3(),nrm=new T.Vector3(),hi=new T.Vector3(),lo=new T.Vector3();
    const axes=[new T.Vector3(),new T.Vector3(),new T.Vector3()];
    function bend(geo,move){
      const P=geo.attributes.position,N=geo.attributes.normal,e=.002;
      for(let i=0;i<P.count;i++){
        base.fromBufferAttribute(P,i);
        for(let k=0;k<3;k++){
          hi.copy(base);hi.setComponent(k,base.getComponent(k)+e);move(hi);
          lo.copy(base);lo.setComponent(k,base.getComponent(k)-e);move(lo);
          axes[k].subVectors(hi,lo).multiplyScalar(.5/e);
        }
        jac.set(axes[0].x,axes[1].x,axes[2].x,axes[0].y,axes[1].y,axes[2].y,
          axes[0].z,axes[1].z,axes[2].z).invert().transpose();
        nrm.fromBufferAttribute(N,i).applyMatrix3(jac).normalize();
        N.setXYZ(i,nrm.x,nrm.y,nrm.z);
        move(base);P.setXYZ(i,base.x,base.y,base.z);
      }
      geo.computeBoundingSphere();
      return geo;
    }
    // Extruded panel. Axis 'z': outline (x,y). Axis 'x': outline (z,y). Axis 'y': outline (x,z).
    function slab(p,m,pts,depth,bevel,axis,at,move,segments=10){
      const geo=new T.ExtrudeGeometry(outline(pts),{depth,bevelSegments:3,bevelSize:bevel,
        bevelThickness:bevel,curveSegments:segments});
      geo.translate(0,0,(axis==='z'?at:-at)-depth/2);
      if(axis==='x')geo.rotateY(-half);
      if(axis==='y')geo.rotateX(half);
      if(move)bend(geo,move);
      return mesh(p,geo,m);
    }
    // Plan curves (x,z) carry swept skins. Profiles give [outward offset, height].
    const plan=pts=>{
      const c=new T.CatmullRomCurve3(pts.map(([x,z])=>new T.Vector3(x,0,z)),false,'centripetal');
      c.arcLengthDivisions=600;return c;
    };
    const cp=new T.Vector3(),ct=new T.Vector3();
    function sweepAlong(p,m,curve,s0,s1,nu,nv,prof){
      return surface(p,m,nu,nv,(u,v,o)=>{
        const s=s0+(s1-s0)*u;curve.getPointAt(s,cp);curve.getTangentAt(s,ct);
        const [off,y]=prof(s,v);o.set(cp.x+ct.z*off,y,cp.z-ct.x*off);
      });
    }
    const along=list=>v=>{
      const f=v*(list.length-1),i=Math.min(list.length-2,Math.floor(f)),k=f-i,a=list[i],b=list[i+1];
      return [a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];
    };
    function sAt(curve,z){let a=0,b=1;for(let j=0;j<30;j++){const m=(a+b)/2;curve.getPointAt(m,cp);if(cp.z<z)a=m;else b=m;}return (a+b)/2;}
    // Ribbed loom: a tube whose radius ripples once per rib.
    function conduit(p,m,r,points,n,ribs){
      const tube=wire(p,m,r,points,n),P=tube.geometry.attributes.position,path=tube.geometry.parameters.path;
      const c=new T.Vector3(),d=new T.Vector3();
      for(let j=0;j<=n;j++){
        path.getPointAt(j/n,c);const k=1+.2*Math.max(0,Math.cos(2*pi*ribs*j/n));
        for(let i=0;i<=12;i++){d.fromBufferAttribute(P,j*13+i).sub(c).multiplyScalar(k).add(c);P.setXYZ(j*13+i,d.x,d.y,d.z);}
      }
      tube.geometry.computeVertexNormals();
      return tube;
    }
    // Crisp printed marks, drawn once: badges, emblem bar, plate, carpet badge and kit net.
    const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);
      g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();};
    const atlas=printed(1024,512,g=>{
      // Letters are spaced, then stretched to their badge width; caps centre on cy.
      const word=(str,cx,cy,size,gap,width,fill,line,lineW,weight='bold')=>{
        g.save();
        g.font=weight+' '+size+'px Arial, Helvetica, sans-serif';g.textBaseline='alphabetic';g.textAlign='left';
        const widths=[...str].map(ch=>g.measureText(ch).width),natural=widths.reduce((a,b)=>a+b,0)+gap*(str.length-1);
        g.translate(cx,cy+size*.358);g.scale(width/natural,1);
        let x=-natural/2;
        g.fillStyle=typeof fill==='function'?fill(size):fill;
        [...str].forEach((ch,i)=>{
          if(line){g.lineJoin='round';g.lineWidth=lineW;g.strokeStyle=line;g.strokeText(ch,x,0);}
          g.fillText(ch,x,0);x+=widths[i]+gap;
        });
        g.restore();
      };
      const chromeFill=size=>{const q=g.createLinearGradient(0,-size*.72,0,0);
        q.addColorStop(0,'#f8fafb');q.addColorStop(.43,'#b9c1c7');q.addColorStop(.52,'#6c757c');
        q.addColorStop(.64,'#c8ced2');q.addColorStop(1,'#f0f3f4');return q;};
      word('ALTIMA',512,64,136,30,940,chromeFill,'#23282d',5);
      word('SR',128,192,120,6,196,size=>{const q=g.createLinearGradient(0,-size*.72,0,0);
        q.addColorStop(0,'#ef3b46');q.addColorStop(1,'#8f0b17');return q;},'#d5dade',7,'italic bold');
      word('AWD',448,192,104,14,340,chromeFill,'#23282d',5);
      g.fillStyle='#0f1114';rr(g,660,168,344,48,24);g.fill();
      g.lineWidth=7;g.strokeStyle='#d3d8dc';rr(g,660,168,344,48,24);g.stroke();
      word('NISSAN',832,192,36,10,270,chromeFill,null,0);
      g.fillStyle='#0c0d0f';rr(g,8,264,496,112,12);g.fill();
      g.lineWidth=5;g.strokeStyle='#b4babe';rr(g,20,276,472,88,7);g.stroke();
      word('ALTIMA',256,320,62,16,380,'#d9dde0',null,0);
      g.save();g.beginPath();g.rect(512,256,512,128);g.clip();
      g.strokeStyle='rgba(66,69,74,.95)';g.lineWidth=2.2;
      for(let k=-160;k<520;k+=15){
        g.beginPath();g.moveTo(512+k,256);g.lineTo(640+k,384);g.stroke();
        g.beginPath();g.moveTo(512+k,384);g.lineTo(640+k,256);g.stroke();
      }
      g.lineWidth=7;g.strokeStyle='#202226';g.strokeRect(516,260,504,120);
      g.fillStyle='#141619';g.fillRect(560,288,168,62);g.fillRect(836,300,124,40);
      g.fillStyle='#d2d6d9';g.font='bold 16px Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';
      g.fillText('EMERGENCY',644,302);g.fillText('ROADSIDE KIT',644,320);g.fillText('NISSAN',644,338);
      g.fillText('NISSAN',898,320);
      g.restore();
      g.fillStyle='#eff1f2';rr(g,516,388,248,120,9);g.fill();
      g.lineWidth=3;g.strokeStyle='#a6acb1';rr(g,523,395,234,106,6);g.stroke();
      for(const bx of [584,696]){
        g.fillStyle='#868c92';g.beginPath();g.arc(bx,404,6,0,2*pi);g.fill();
        g.fillStyle='#f7f8f9';g.beginPath();g.arc(bx-2,402,2,0,2*pi);g.fill();
      }
    });
    const marks=decalMaterial(atlas,.34,.3);
    const region=(x0,y0,x1,y1)=>[x0/1024,1-y1/512,x1/1024,1-y0/512];
    const ALTIMA=region(0,0,1024,128), SR=region(0,128,256,256), AWD=region(256,128,640,256),
      BAR=region(656,164,1008,220), FLOOR=region(8,264,504,376), NET=region(512,256,1024,384),
      PLATE=region(516,388,764,508);
    // Lamp lenses are painted once and wrap their curved skins: red, amber turn band,
    // clear reverse wedge and the smoked housing around them.
    const lampMat=tex=>new T.MeshStandardMaterial({name:'Car · lamp lens',map:tex,emissiveMap:tex,
      emissive:tex?0x343434:0,roughness:.24,metalness:.06,side:T.DoubleSide,color:tex?0xffffff:0x9d1420});
    const redFill=(g,H)=>{const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#d63340');
      q.addColorStop(.45,'#a8131f');q.addColorStop(1,'#700a14');return q;};
    const outerLens=lampMat(printed(512,256,(g,W,H)=>{
      g.fillStyle='#1d0e12';g.fillRect(0,0,W,H);
      g.fillStyle=redFill(g,H*.5);g.fillRect(14,20,W-30,H*.42);
      g.fillStyle='#2c0b11';g.fillRect(14,H*.47,W-30,H*.05);
      const amber=g.createLinearGradient(0,H*.53,0,H*.84);amber.addColorStop(0,'#f6a73c');amber.addColorStop(1,'#b8620d');
      g.fillStyle=amber;g.fillRect(14,H*.53,W*.58,H*.3);
      g.fillStyle='#5a0811';g.fillRect(W*.58+8,H*.53,W*.42-24,H*.3);
      g.strokeStyle='rgba(255,150,150,.6)';g.lineWidth=3;g.beginPath();g.moveTo(22,30);g.lineTo(W-26,30);g.stroke();
    }));
    const innerLens=lampMat(printed(512,256,(g,W,H)=>{
      g.fillStyle='#1d0e12';g.fillRect(0,0,W,H);
      g.fillStyle=redFill(g,H);g.fillRect(12,18,W*.6,H-36);g.fillRect(12,18,W-34,H*.36);
      const clear=g.createLinearGradient(0,H*.42,0,H);clear.addColorStop(0,'#eef2f4');clear.addColorStop(1,'#98a1a7');
      g.fillStyle=clear;g.beginPath();g.moveTo(W*.5,H*.4);g.lineTo(W-26,H*.4);g.lineTo(W-26,H-20);g.lineTo(W*.55,H-20);g.closePath();g.fill();
      g.fillStyle='#7c858b';g.beginPath();g.arc(W*.76,H*.68,17,0,2*pi);g.fill();
      g.fillStyle='#d9dfe2';g.beginPath();g.arc(W*.755,H*.67,6,0,2*pi);g.fill();
      g.fillStyle='#380c13';g.fillRect(W*.08,H*.56,W*.36,H*.07);
      g.strokeStyle='rgba(255,150,150,.6)';g.lineWidth=3;g.beginPath();g.moveTo(20,26);g.lineTo(W-40,26);g.stroke();
    }));
    const hexTex=printed(256,96,(g,W,H)=>{
      g.fillStyle='#0b0c0e';g.fillRect(0,0,W,H);g.strokeStyle='#3a3e44';g.lineWidth=2.4;
      const r=8,dx=r*Math.sqrt(3);
      for(let row=-1;row<6;row++)for(let col=-1;col<17;col++){
        const cx=col*dx+(row&1?dx/2:0),cy=row*r*1.5;g.beginPath();
        for(let k=0;k<6;k++){const a=pi/6+k*pi/3;g.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a));}
        g.closePath();g.stroke();
      }
    });
    if(hexTex){hexTex.wrapS=hexTex.wrapT=T.RepeatWrapping;hexTex.repeat.set(17,1.4);}
    const honeycomb=new T.MeshStandardMaterial({name:'Car · honeycomb grille',map:hexTex,roughness:.42,metalness:.12,
      color:hexTex?0xffffff:0x131416});
    // ---- Trunk lid: deck with the integrated lip spoiler, rear face and plate recess ----
    const lid=group(pivot);
    lid.rotation.z=-.037;                 // authored in closed stage coordinates
    lid.position.set(.73,-.124,.113).applyAxisAngle(new T.Vector3(0,0,1),-.037);
    const deck=[[-.56,.4],[-.42,.45],[.6,.515],[1.6,.545],[2.25,.566],[2.47,.598],[2.6,.633],
      [2.645,.612],[2.628,.566],[2.633,.52],[2.687,0],[2.5,0],[2.47,.2],[2.3,.225],[1.2,.205],
      [.2,.222],[-.3,.3],[-.5,.36]];
    slab(lid,body,deck,2*hw-.06,.03,'z',zc,v=>{v.x+=bow(v.z);v.y+=crown(v.z)*soften(v.y,.3,.5);},14);
    const nz0=zc-.58,nz1=zc+.58;
    const lower=[[lidL,-.068],[lidL,-.36],[.02,-.8],[-.02,-.86,-.06,-.882,-.12,-.882],
      [2*zc+.12,-.882],[2*zc+.06,-.882,2*zc+.02,-.86,2*zc-.02,-.8],[lidR,-.36],[lidR,-.068],
      [nz0,-.068],[nz0,-.56],[nz0,-.6,nz0+.02,-.622,nz0+.08,-.622],[nz1-.08,-.622],
      [nz1-.02,-.622,nz1,-.6,nz1,-.56],[nz1,-.068]];
    slab(lid,body,lower,.13,.018,'x',2.72-.083,v=>{v.x+=bow(v.z);});
    slab(lid,piano,[[nz0-.04,-.04],[nz0-.04,-.66],[nz1+.04,-.66],[nz1+.04,-.04]],.02,.01,'x',2.655,v=>{v.x+=bow(v.z);});
    // Plain plate (no characters), its two bolts, the factory camera and plate lamps above it.
    const bc=bow(zc);
    box(lid,plateBlank,.016,.517,1.034,2.682+bc,-.345,zc,.012);
    decals(group(lid,2.691+bc,-.345,zc,0,half,0),marks,[[0,0,0,1.034,.5,...PLATE]]);
    box(lid,piano,.08,.036,.22,2.682+bc,-.049,zc,.014);
    cyl(lid,lens,.018,.022,2.724+bc,-.052,zc,20,0,0,-half);
    sleeve(lid,chrome,.026,.018,.012,2.728+bc,-.052,zc,0,-half,20);
    for(const dz of [-.3,.3])box(lid,clearLens,.03,.018,.12,2.69+bc,-.043,zc+dz,.006);
    wire(lid,chrome,.013,Array.from({length:9},(_,i)=>{const z=zc-1.18+2.36*i/8;return [2.728+bow(z),-.81,z];}),40);
    // Chrome emblem ring with the lettered bar, ALTIMA, red SR and AWD.
    const emblem=group(lid,2.72+bc+lean(.36)+.012,.36,zc,0,half,0);
    for(const start of [.36,pi+.36])mesh(emblem,new T.TorusGeometry(.165,.0135,8,28,pi-.72),chrome,0,0,.012,0,0,start);
    box(emblem,chrome,.4,.084,.022,0,0,.01,.03);
    decals(emblem,marks,[[0,0,.0225,.4,.0636,...BAR]]);
    function badge(z,y,w,h,uv){
      const slope=-.26*(z-zc)/(hw*hw);
      return decals(group(lid,2.72+bow(z)+lean(y),y,z,0,Math.atan2(1,-slope),0),marks,[[0,0,.007,w,h,...uv]]);
    }
    badge(.035,.248,.643,.0804,ALTIMA);
    badge(zc-1.722,.283,.257,.1286,SR);
    badge(zc-1.457,-.61,.307,.1024,AWD);
    // Inner lamps on the lid: red, a dark light guide and the clear reverse wedge.
    for(const sign of [1,-1]){
      surface(lid,innerLens,24,8,(u,v,o)=>{
        const dz=(1.98*(1-u)+1.124*u)*(1-v)+(1.98*(1-u)+.955*u)*v;
        const y=(-.34*(1-u)-.217*u)*(1-v)+(.093*(1-u)-.035*u)*v, z=zc+sign*dz;
        o.set(2.72+bow(z)+lean(y)-.004+.026*pillow(u)*pillow(v),y,z);
      });
    }
    // Inner skin underside: pressed ribs, the latch and the glow-in-the-dark release.
    for(const z of [-.75,zc,2*zc+.75])wire(lid,body,.022,[[.1,.175,z],[1,.16,z],[1.9,.165,z],[2.36,.2,z]].map(([x,y,zz])=>[x+bow(zz),y,zz]),20);
    box(lid,eCoat,.1,.1,.28,2.505+bc,-.82,zc,.016);
    box(lid,darkChrome,.05,.03,.1,2.49+bc,-.885,zc,.01);
    wire(lid,charcoal2,.008,[[2.48+bc,-.84,zc+.13],[2.34+bc,-.9,zc+.22],[2.15+bc,-.94,zc+.33]],16);
    cyl(lid,glow,.02,.08,2.12+bc,-.965,zc+.34,12);
    cyl(lid,glow,.028,.27,2.12+bc,-1.01,zc+.34,14,half);
    // ---- Rear corners. The driver corner is cut away on the section plane (z .62) so the hinge,
    // loom and sill stay in view; the passenger corner stays whole: quarter, wrap-around lamp,
    // bumper corner, reflector. farCorner mirrors driver-side coordinates about the centre line.
    const corner=[[2.72+bow(.46),.46],[2.72+bow(.62),.62],[2.655,.78],[2.6,.92],[2.5,1.04],[2.36,1.115],
      [2.18,1.15],[1.9,1.16],[1.62,1.16]];
    const bodyCurve=plan(corner);
    const farCorner=group(stage,0,0,2*zc);farCorner.scale.z=-1;
    const quarter=along([[-.12,.48],[-.08,.474],[-.058,.452],[-.046,.42],[-.044,.4],[-.034,.3],
      [-.0234,.2],[-.013,.1],[-.003,0],[0,-.1],[0,-.6],[-.004,-.8],[-.018,-.87],[-.05,-.9]]);
    sweepAlong(farCorner,body,bodyCurve,0,1,40,26,(s,v)=>quarter(v));
    const capPts=[];
    for(let i=0;i<=24;i++){
      bodyCurve.getPointAt(i/24,cp);bodyCurve.getTangentAt(i/24,ct);
      capPts.push([cp.x-ct.z*.12,-(cp.z+ct.x*.12)]);
    }
    capPts.push([1.62,-.47],[2.6,-.47]);
    mesh(farCorner,new T.ShapeGeometry(outline(capPts),6).rotateX(-half).translate(0,.48,0),body);
    const lampLayer=markLayer(group(farCorner),'Illustrated rear lamp return');
    // Outer lamp: rear face from the lid gap, round the corner, to a point on the flank.
    const sCorner=sAt(bodyCurve,.9), sSide=sAt(bodyCurve,1.159), sTip=sSide+.62*(1-sSide);
    const lampTop=s=>s<sCorner?.118+.16*soften(s,0,sCorner):.278+.035*soften(s,sCorner,sTip-.1)-.06*soften(s,sTip-.08,sTip);
    const lampLow=s=>s<sCorner?-.34-.035*s/sCorner:-.375+.62*soften(s,sCorner+.04,sTip);
    sweepAlong(lampLayer,outerLens,bodyCurve,0,sTip,48,10,(s,v)=>{
      const y=lampLow(s)+(lampTop(s)-lampLow(s))*v;
      return [lean(y)-.004+.026*pillow(s/sTip)*pillow(v),y];
    });
    // Body infill below the passenger lamp, beside the narrowing lid (the driver one is cut away).
    slab(shell,body,[[.47,-.34],[.072,-.795],[.04,-.905],[.47,-.905]].map(([z,y])=>[2*zc-z,y]),.1,.01,'x',2.715-.06,v=>{v.x+=bow(v.z);});
    const mirror=([x,z])=>[x,2*zc-z];
    const bumperCurve=plan([...corner.slice().reverse().map(mirror),[2.72+bow(-2.6),-2.6],[2.72+bow(zc),zc],
      [2.72+bow(-.56),-.56],[2.72+bow(.46),.46],[2.72+bow(.62),.62]]);
    const fasciaList=[[-.16,-.915],[-.05,-.92],[-.006,-.94],[.04,-1],[.075,-1.1],[.092,-1.24],[.085,-1.38],
      [.06,-1.5],[.025,-1.58],[0,-1.61]];
    const fascia=along(fasciaList);
    const valanceList=[[0,-1.61],[-.025,-1.65],[-.04,-1.72],[-.05,-1.86],[-.06,-1.97],[-.09,-2.03],[-.17,-2.055],[-.26,-2.06]];
    const valance=along(valanceList);
    const valanceAt=y=>{for(let i=0;i<valanceList.length-1;i++){const a=valanceList[i],b=valanceList[i+1];
      if(y<=a[1]&&y>=b[1])return a[0]+(b[0]-a[0])*(a[1]-y)/(a[1]-b[1]);}return valanceList.at(-1)[0];};
    sweepAlong(shell,body,bumperCurve,0,1,120,18,(s,v)=>fascia(v));
    sweepAlong(shell,piano,bumperCurve,0,1,120,14,(s,v)=>valance(v));
    // Section face where the bumper skin is cut, so the cut reads as a cut.
    const bumperProf=along([...fasciaList,...valanceList.slice(1)]);
    bumperCurve.getPointAt(1,cp);bumperCurve.getTangentAt(1,ct);
    const endX=cp.x,endZ=cp.z,nX=ct.z,nZ=-ct.x;
    surface(shell,cutFace,40,1,(u,v,o)=>{const [off,y]=bumperProf(u),d=off-.05*(1-v);o.set(endX+nX*d,y,endZ+nZ*d);});
    // Honeycomb band across the lower bumper, red reflectors at the corners (driver one cut).
    sweepAlong(shell,honeycomb,bumperCurve,sAt(bumperCurve,2*zc-1.04),1,120,4,(s,v)=>{const y=-1.73-.24*v;return [valanceAt(y)+.007,y];});
    for(const [ra,rb] of [[sAt(bumperCurve,2*zc-.96),sAt(bumperCurve,2*zc-.45)],[sAt(bumperCurve,.45),1]])
      sweepAlong(shell,reflector,bumperCurve,ra,rb,16,5,(s,v)=>{
        const y=-1.645-.06*v,u=(s-ra)/(rb-ra);return [valanceAt(y)+.004+.016*pillow(u)*pillow(v),y];
      });
    // Exhaust tips and diffuser strakes.
    for(const dz of [1.73,-1.73]){
      const z=zc+dz,x=2.72+bow(z)-.12;
      sleeve(shell,chrome,.14,.118,.15,x,-1.985,z,0,-half,28).scale.set(.7,1,1);
      cyl(shell,rubberBlack,.118,.02,x-.03,-1.985,z,24,0,0,-half).scale.set(.7,1,1);
    }
    place(shell,trimBlack,new T.BoxGeometry(.2,.17,.03),Array.from({length:8},(_,i)=>{
      const z=zc-1.2+2.4*i/7;return [2.72+bow(z)-.12,-1.98,z,0,0,.35];}));    // ---- Rear glass, its frit band, the ledge under it and the parcel shelf ----
    const glassAt=(u,v,o,lift=0)=>{
      const z=.62-(.62+3.94)*u,x=-.72+.8*bow(z)-1.15*v,y=.5+.42*v+.6*crown(z);
      o.set(x+.36*lift,y+.93*lift,z);
    };
    surface(shell,tint,30,6,(u,v,o)=>glassAt(u,v,o));
    surface(shell,piano,30,1,(u,v,o)=>glassAt(u,.15*v,o,.004));
    slab(shell,body,[[-1.06,.3],[-.8,.3],[-.8,.43],[-.9,.48],[-1.06,.48]],4.26,.012,'z',-1.53,v=>{v.x+=.8*bow(v.z);});
    // Far C-pillar (sail) beside the glass; the glass itself ends on the section plane.
    surface(farCorner,body,8,3,(u,v,o)=>{glassAt(1,u,o);o.z=2*zc-o.z;o.x-=.1*v;o.y-=.07*v*(1-.4*u);o.z+=(.3-.1*u)*v;});
    wire(shell,cutFace,.009,Array.from({length:9},(_,i)=>{glassAt(0,i/8,cp,.006);return [cp.x,cp.y,cp.z+.004];}),24);
    wire(shell,cutFace,.009,Array.from({length:17},(_,i)=>{glassAt(i/16,1,cp,.006);return cp.toArray();}),48);
    slab(shell,eCoat,[[-2.66,-3.5],[-.8,-3.5],[-.8,.6],[-2.66,.6]],.1,.01,'y',.25);
    box(shell,cutFace,1.86,.1,.012,-1.73,.25,.615,.004);
    // ---- Trunk interior: black felt walls, grey carpet with its badge, kit tray, sill ----
    slab(shell,blackFelt,[[-3.45,-1.25],[.56,-1.25],[.56,.2],[-3.45,.2]],.08,.01,'x',-2.66);
    box(shell,cutFace,.1,1.45,.012,-2.66,-.525,.585,.004);
    slab(shell,greyCarpet,[[-2.62,-3.45],[2.24,-3.45],[2.24,.56],[-2.62,.56]],.05,.01,'y',-1.28,
      v=>{v.x+=.9*bow(v.z)*soften(v.x,1.4,2.24);});
    box(shell,cutFace,4.86,.035,.012,-.19,-1.322,.575,.004);
    decals(group(shell,.35,-1.242,zc,-half,half,0),marks,[[0,0,0,.56,.125,...FLOOR]]);
    slab(shell,blackFelt,[[-2.62,-1.25],[2.2,-1.25],[2.3,-.95],[2.2,.12],[-2.62,.2]],.06,.01,'z',-3.48);
    mesh(shell,new T.SphereGeometry(1,24,10,0,2*pi,0,half),blackFelt,-.45,-1.25,-3.45).scale.set(1.25,.62,.5);
    const tray=group(shell,-2.27,-1.25,zc);
    box(tray,trimBlack,.62,.3,2.72,0,.15,0,.035);
    for(const dz of [-.78,.78])box(tray,charcoal2,.02,.1,.8,.31,.11,dz,.008);
    wire(tray,trimBlack,.022,[[.3,.21,-.22],[.4,.19,-.16],[.43,.17,0],[.4,.19,.16],[.3,.21,.22]],20);
    decals(group(tray,0,.304,0,-half,half,0),marks,[[0,0,0,2.62,.58,...NET]]);
    for(const dz of [-1.12,1.12]){
      box(shell,webbing,.012,.44,.056,-2.595,-.03,zc+dz,.004);
      mesh(shell,new T.TorusGeometry(.05,.012,6,18),webbing,-2.6,-.28,zc+dz,0,half,0);
    }
    const sill=[[2.2,-1.27],[2.27,-1.27],[2.31,-1],[2.37,-.975],[2.62,-.968],[2.66,-.935],[2.35,-.93],[2.27,-.955],[2.2,-1]];
    slab(shell,trimBlack,sill,3.24,.012,'z',zc,v=>{v.x+=bow(v.z);});
    place(shell,trimBlack,new T.BoxGeometry(.22,.012,.026),Array.from({length:32},(_,i)=>zc-1.55+i*.1)
      .filter(z=>Math.abs(z-zc)>.27).map(z=>[2.49+bow(z),-.912,z]));
    box(shell,charcoal2,.26,.016,.46,2.49+bc,-.917,zc,.006);
    box(shell,rubberBlack,.2,.016,.38,2.49+bc,-.914,zc,.005);
    wire(shell,strikerSteel,.014,[[2.42,-.91,zc],[2.43,-.85,zc],[2.49,-.825,zc],[2.55,-.85,zc],[2.56,-.91,zc]]
      .map(([x,y,z])=>[x+bc,y,z]),18);
    // ---- Gooseneck hinges on both sides, the fixed axis and the factory lid loom ----
    const cradle=[[-.764,-.418],[-.691,-.106],[-.281,.276],[-.096,.307],[.118,.211],[.19,.044],[.058,-.176],[-.371,-.506]];
    const cradleFace=[[-.666,-.413],[-.62,-.143],[-.256,.209],[-.071,.23],[.106,.144],[.16,-.01],[.039,-.155],[-.362,-.472]];
    const neck=[[-.157,.139],[.039,.18],[.135,.052],[.205,-.252,.326,-.364,.523,-.355],
      [.799,-.328,1.001,-.1,1.306,.074],[1.53,.173],[1.673,.09],[1.609,-.028],[1.375,-.123],
      [1.091,-.302,.792,-.549,.523,-.553],[.212,-.567,-.007,-.421,-.085,-.156]];
    const saddle=markLayer(group(stage,-.73,.124,-.113),'Hinge cradle · illustrative');
    const arm=markLayer(group(pivot),'Stamped gooseneck · moves with lid');
    const hinge=markLayer(group(stage,-.73,.124,-.113),'Fixed hinge axis');
    // Passenger side: the same cradle, gooseneck and axis, mirrored about the centre line.
    const farSaddle=group(stage,-.73,.124,2*zc+.113), farArm=group(pivot,0,0,2*zc+.226), farHinge=group(stage,-.73,.124,2*zc+.113);
    for(const g of [farSaddle,farArm,farHinge])g.scale.z=-1;
    for(const g of [saddle,farSaddle]){
      cut(g,eCoat,cradle,.495,.058,0,0,-.13);
      cut(g,charcoal2,cradleFace,.124,.037,0,0,.18);
      wire(g,edgeLight,.016,[[-.592,-.391,.248],[-.507,-.162,.257],[-.204,.15,.257],[-.059,.183,.253],[.077,.107,.251]],33);
    }
    for(const g of [arm,farArm]){
      cut(g,eCoat,neck,.29,.039,0,0,-.076);
      wire(g,edgeLight,.014,[[.006,.06,.088],[.146,-.263,.09],[.384,-.439,.087],[.704,-.426,.09],[1.118,-.188,.088],[1.53,.038,.088]],45);
      for(const side of [-1,1])cut(g,charcoal2,[[-.17,.122],[.118,.122],[.174,-.047],[.031,-.161],[-.161,-.12]],.037,.021,0,0,side*.14-.075);
    }
    for(const g of [hinge,farHinge]){
      cyl(g,eCoat,.236,.797,0,0,0,40,half);
      cyl(g,chrome,.14,.12,0,0,.423,30,half);
      cyl(g,darkChrome,.09,.04,0,0,.5,6,half);
      sleeve(g,trimBlack,.223,.186,.028,0,0,.451,half);
    }
    conduit(stage,rubberBlack,.033,[[-1.62,.24,.2],[-1.3,.2,.13],[-1,.16,.07],[-.73,.15,.047]],56,17);
    conduit(pivot,rubberBlack,.033,[[0,.03,.16],[.13,-.2,.17],[.34,-.4,.17],[.64,-.43,.17],[.98,-.29,.17],
      [1.3,-.07,.16],[1.55,.12,.14],[1.72,.27,.1]],150,46);
    // ---- Illustrated camera lead: supports, slack loop and wraps (never measured) ----
    const fixed=new T.Vector3(-1.588,-.609,.46);
    const upper=new T.Vector3(1.616,.001,.573);
    const bodyExit=markLayer(group(stage,fixed.x,fixed.y,fixed.z),'Illustrated body-side cable support');
    const lidExit=markLayer(group(pivot,upper.x,upper.y,upper.z),'Illustrated lid-side cable support');
    for(const mount of [bodyExit,lidExit]){
      box(mount,graphite,.347,.271,.183,0,0,-.167,.064);
      box(mount,rubber,.294,.202,.155,0,0,-.093,.061);
      // Split overmolds illustrate supported ends without marking clip or hole positions.
      sleeve(mount,soft,.137,.078,.18,0,0,0,0,half,28);
      sleeve(mount,section,.129,.121,.04,0,0,0,0,half,28);
    }
    wire(stage,rubber,.08,[[-2.681,-.651,.34],[-2.368,-.596,.401],[-1.991,-.587,.454],fixed.toArray()]);
    wire(pivot,rubber,.08,[upper.toArray(),[1.919,.091,.566],[2.25,.12,.5],[2.55,.13,.4]]);
    const reshape=flex(stage,soft,.082,222);
    const wrap=[.222,.246,.731,.755].map((_,i)=>cyl(stage,i%2?accent:graphite,.109,.059,0,0,0,24));
    const Y=new T.Vector3(0,1,0);
    // A cutaway of the lid liner sits behind the cable; no attachment points are depicted.
    const lining=markLayer(group(pivot),'Inner skin · sectional view');
    const strip=[[.5,.052],[1.2,.076],[2.5,.08],[2.8,.072,2.95,.035,2.95,-.015],[2.9,-.066],[2.5,-.08],
      [1.2,-.086],[.56,-.062],[.48,-.018]];
    cut(lining,blackFelt,strip,.56,.02,0,0,.1);
    wire(lining,charcoal2,.012,[[.56,.0,.405],[1.2,.002,.41],[2.2,.004,.41],[2.86,.0,.402]],28);
    const witnessEdge=witness(pivot), witnessStart=new T.Vector3(2.677,.038,.292);
    const witnessEnd=new T.Vector3();
    const hingeRing=sleeve(hinge,amberMetal,.249,.216,.033,0,0,.429,half);
    hingeRing.name='Keep clear of pivot';
    const centre=new T.Vector3(),tangent=new T.Vector3();
    const curve=new T.CubicBezierCurve3(fixed,fixed.clone(),upper.clone(),upper.clone());
    curve.arcLengthDivisions=68;
    // Labels sit in clear space beside the three-quarter view (moved with the new stage framing).
    note('Fixed pivot',1.997,-2,1.45);
    note('Illustrative slack loop',2.856,-1,-.95,sea);
    const slack=new T.Vector3();
    // ---- Line 2: the lid stands supported while the liner is released; its clips are
    // marked to photograph first. Clip and prop positions are illustrative only.
    const clipAt=[.85,1.45,2.05,2.6];
    place(lining,tone('Liner push clip',0x2a2c30,.5),new T.CylinderGeometry(.032,.036,.016,14),
      clipAt.flatMap(x=>[[x,.108,.1],[x,-.114,.1]]));
    const clipGlow=new T.MeshBasicMaterial({color:0xffb24a,transparent:true,opacity:0,depthWrite:false,toneMapped:false});
    const clipRings=place(lining,clipGlow,new T.TorusGeometry(.064,.011,6,24),
      clipAt.flatMap(x=>[[x,.12,.1,half],[x,-.126,.1,half]]));
    const prop=markLayer(group(stage),'Lid support · example');
    // ---- Line 3: each part the voice names gets a tag as it is named. The corner radar
    // sits hidden behind the bumper corner (MAN p.310); rear sonar is unconfirmed here.
    const ghostMat=new T.MeshBasicMaterial({name:'Detail · hidden radar',color:0xcfe3ec,transparent:true,
      opacity:.34,depthWrite:false,toneMapped:false});
    const radar=markLayer(group(stage,2.36,-1.22,2*zc-.98,0,-.8,0),'Corner radar · hidden behind the bumper');
    box(radar,ghostMat,.1,.3,.4,0,0,0,.03);
    const named=[[lid,2.724+bc,-.052,zc,'Factory camera',2.1,.405,-1.72,.86],
      [lid,2.69+bc,-.043,zc+.3,'Plate lamps',1.7,.42,-1.45,.59],
      [lid,2.72+bow(zc-1.5),-.1,zc-1.5,'Tail lamps',1.6,.435,-.2,.62],
      [lid,2.505+bc,-.82,zc,'Latch',1,.45,-1.43,.07],
      [lid,2.12+bc,-1.01,zc+.34,'Emergency release',2.5,.465,-1.47,-.05],
      [radar,0,0,0,'Corner radar (hidden)',2.6,.48,-.75,-.62],
      [shell,2.9,-1.3,zc-.9,'Sonar, if fitted',2.1,.495,-.9,-.77]];
    let callouts=[],clipTag=null,propTag=null,archTag=null;
    locate=i=>{
      if(i===1)return at(lining,'Lid liner',1.859,-.017,.354);
      if(i===3){
        const p=curve.getPointAt(.491,slack);
        return at(stage,'Slack loop',p.x,p.y,p.z);
      }
      return null;
    };
    pose=(q,t,study)=>{
      // The lid is fully up by line 2 (progress .2) and stays up through line 3.
      const open=study?soften(q,.008,.641):soften(t,.1,.19)
        -.27*soften(t,.635,.671)-.32*soften(t,.698,.732)
        -.23*soften(t,.765,.794)-.18*soften(t,.851,.933);
      const part=study?soften(q,.42,1):inspectDuring(t,.292,.406,.769,.833);
      pivot.rotation.z=.037+.362*open;
      prop.visible=open>.995&&(study||t<.62);
      if(propTag)propTag.visible=!study&&t>=.2&&t<.4;
      const clips=study?0:inspectDuring(t,.25,.28,.39,.41);
      clipRings.visible=clips>.002;
      clipGlow.opacity=clips*(.7+.3*Math.sin(t*240));
      if(clipTag)clipTag.visible=clips>.002;
      for(const c of callouts){const on=!study&&t>=c.from&&t<.6;if(c.tag)c.tag.visible=on;c.line.visible=on;}
      if(archTag)archTag.visible=open>.5;
      // Section drops away as the lid rises; it is never shown crossing the lead.
      lining.position.set(.087+.36*part,-.094-.584*part,-.151-.358*part);
      witnessEnd.copy(lining.position).add(centre.set(2.677,.113,.301));
      witnessEdge(witnessStart,witnessEnd);
      const end=curve.v3.copy(upper).applyQuaternion(pivot.quaternion).add(pivot.position);
      // Solve for sag at a fixed arc length, avoiding a visibly stretching cable.
      let low=0,high=2.3;
      for(let j=0;j<13;j++) {
        const d=(low+high)/2;
        curve.v1.set(fixed.x+.859,fixed.y-.459*d,.57);
        curve.v2.set(end.x-.444,end.y-d,.611);
        curve.updateArcLengths();
        if(curve.getLength()>2.93) high=d; else low=d;
      }
      reshape(curve);
      wrap.forEach((w,i)=>{
        const u=i<2?.222+.024*i:.731+.024*(i-2);
        curve.getPointAt(u,w.position);
        w.quaternion.setFromUnitVectors(Y,curve.getTangentAt(u,tangent));
      });
        // Three-quarter view: the hinge section and the rear face share the frame.
      stage.position.set(-.15,.3,0); stage.scale.setScalar(.78);
      stage.rotation.set(.2+.03*open,-.45+.009*open,.004);
    };
    {
      // Built once on the open-lid pose that lines 2 and 3 share.
      pose(0,.5,false);root.updateMatrixWorld(true);
      const v=new T.Vector3();
      const inStage=(o,x,y,z)=>stage.worldToLocal(o.localToWorld(v.set(x,y,z))).clone();
      const inRoot=(o,x,y,z)=>root.worldToLocal(o.localToWorld(v.set(x,y,z))).clone();
      // Telescopic support from the floor to the lid underside, beside the latch.
      const foot=inStage(shell,1.85,-1.24,zc-.9), top=inStage(lid,1.95+bow(zc-.9),.14,zc-.9);
      const dir=top.clone().sub(foot), len=dir.length();
      prop.position.copy(foot);prop.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());
      cyl(prop,charcoal2,.045,len*.56,0,len*.28,0,16);
      cyl(prop,chrome,.027,len*.48,0,len*.74,0,14);
      cyl(prop,rubberBlack,.07,.05,0,.025,0,16);
      cyl(prop,rubberBlack,.06,.05,0,len-.025,0,16);
      const leaderMat=new T.MeshBasicMaterial({color:0xe8eef2,transparent:true,opacity:.9,depthWrite:false,
        depthTest:false,toneMapped:false});
      const tag=(label,w,a,dx,dy,bg=charcoal)=>{
        const x=a.x+dx,y=a.y+dy,z=Math.max(a.z,.4)+.2;
        const t=text(root,label,w,.27,x,y,z,bg);
        if(t){t.material.depthTest=false;t.renderOrder=31;}
        const line=wire(root,leaderMat,.007,[[a.x,a.y,a.z],[x-Math.sign(dx)*Math.min(Math.abs(dx),w*.42),y,z]],1);
        line.renderOrder=30;
        return {tag:t,line};
      };
      callouts=named.map(([o,x,y,z,label,w,from,dx,dy])=>({...tag(label,w,inRoot(o,x,y,z),dx,dy),from}));
      const clip=tag('Photograph clips',2.3,inRoot(lining,clipAt[2],.12,.1),-.83,.44,sea);
      clipTag=clip.tag;clip.line.visible=false;
      const held=tag('Lid supported',1.9,inRoot(prop,0,len*.8,0),.15,.67,sea);
      propTag=held.tag;held.line.visible=false;
      // The grey dome on the far wall is the felt-covered wheel arch.
      const arch=tag('Wheel arch',1.5,inRoot(shell,-.45,-.7,-3.45),-1.9,-.3);
      archTag=arch.tag;arch.line.visible=false;
    }
  } else if(id==='front') {
    // The owner's black 2025 Altima SR front end, drawn from private reference photos.
    // Only the grille insert, the shutter blades, the cooling pack and the latch claw
    // move, and only to show what sits behind the grille. The bumper skin, the radar
    // sample and every mount stay put. The radar's real spot behind the front is
    // unconfirmed, so it stays a separate sample: no position, mount or range is implied.
    const blades=[];
    const edgeX=2.5;
    const wrap=x=>-.15*(x/edgeX)**2, wrapSlope=x=>-.3*x/(edgeX*edgeX);
    // The fascia wraps rearward toward its cut edges. Normals follow the wrap.
    function bend(geo){
      const p=geo.attributes.position,n=geo.attributes.normal;
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),k=wrapSlope(x);
        p.setZ(i,p.getZ(i)+wrap(x));
        const nx=n.getX(i),ny=n.getY(i),nz=n.getZ(i),ax=nx-k*nz,az=nz+k*nx,l=Math.hypot(ax,ny,az)||1;
        n.setXYZ(i,ax/l,ny/l,az/l);
      }
      geo.computeBoundingBox();geo.computeBoundingSphere();
      return geo;
    }
    function trace(points,path=new T.Shape()){
      path.moveTo(...points[0]);
      for(const q of points.slice(1)){ if(q.length===2)path.lineTo(...q); else path.bezierCurveTo(...q); }
      path.closePath();
      return path;
    }
    // Several outlines share one extrusion; holes belong to the first outline.
    function solid(outlines,depth,bevel,z=0,holes=[],segments=2){
      const shapes=outlines.map(o=>trace(o));
      for(const h of holes)shapes[0].holes.push(trace(h,new T.Path()));
      const g=new T.ExtrudeGeometry(shapes,{depth,bevelEnabled:bevel>0,bevelSegments:segments,
        bevelSize:bevel,bevelThickness:bevel,curveSegments:12});
      g.translate(0,0,z-depth/2);
      return g;
    }
    const strip=(w,h,d,x,y,z,n=24)=>bend(new T.BoxGeometry(w,h,d,n,1,1).translate(x,y,z));
    // Boxes of different sizes fused into one draw call.
    function boxes(p,m,list){
      const pos=[],nrm=[],uv=[],idx=[];
      for(const [w,h,d,x,y,z] of list){
        const g=new T.BoxGeometry(w,h,d).translate(x,y,z),base=pos.length/3;
        pos.push(...g.attributes.position.array);nrm.push(...g.attributes.normal.array);uv.push(...g.attributes.uv.array);
        for(const i of g.index.array)idx.push(base+i);
        g.dispose();
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      geo.setAttribute('normal',new T.Float32BufferAttribute(nrm,3));
      geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      geo.setIndex(idx);
      return mesh(p,geo,m);
    }
    // Straight ribs swept along 2D segments with a shared cross-section [across, depth],
    // fused into one mesh. Flat faces keep the illustrated cut look.
    function ribs(p,m,segs,profile,ext=.006){
      const pos=[],nrm=[],idx=[],k=profile.length;
      const vert=(x,y,z,a,b,c)=>{pos.push(x,y,z);nrm.push(a,b,c);return pos.length/3-1;};
      for(const [sx,sy,ex,ey] of segs){
        const len=Math.hypot(ex-sx,ey-sy),dx=(ex-sx)/len,dy=(ey-sy)/len,nx=-dy,ny=dx;
        const x0=sx-dx*ext,y0=sy-dy*ext,x1=ex+dx*ext,y1=ey+dy*ext;
        const pt=(x,y,[a,z])=>[x+nx*a,y+ny*a,z];
        for(let e=0;e<k;e++){
          const A=profile[e],B=profile[(e+1)%k],da=B[0]-A[0],dz=B[1]-A[1],l=Math.hypot(da,dz);
          const oa=dz/l,oz=-da/l;
          const q=[pt(x0,y0,A),pt(x0,y0,B),pt(x1,y1,B),pt(x1,y1,A)].map(v=>vert(...v,nx*oa,ny*oa,oz));
          idx.push(q[0],q[1],q[2],q[0],q[2],q[3]);
        }
        for(const [cx,cy,s] of [[x0,y0,-1],[x1,y1,1]]){
          const base=pos.length/3;
          for(const P of profile)vert(...pt(cx,cy,P),dx*s,dy*s,0);
          for(let e=1;e<k-1;e++)idx.push(...(s>0?[base,base+e,base+e+1]:[base,base+e+1,base+e]));
        }
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      geo.setAttribute('normal',new T.Float32BufferAttribute(nrm,3));
      geo.setIndex(idx);
      return mesh(p,bend(geo),m);
    }
    // Convex outline tools for the grille: inset, segment clipping and corner rounding.
    function inset(poly,d){
      const n=poly.length,lines=poly.map(([x,y],i)=>{
        const [u,v]=poly[(i+1)%n],dx=u-x,dy=v-y,l=Math.hypot(dx,dy)||1;
        return [x-dy/l*d,y+dx/l*d,dx,dy];
      });
      return lines.map(([bx,by,bdx,bdy],i)=>{
        const [ax,ay,adx,ady]=lines[(i+n-1)%n],den=adx*bdy-ady*bdx;
        if(Math.abs(den)<1e-9)return [bx,by];
        const k=((bx-ax)*bdy-(by-ay)*bdx)/den;
        return [ax+adx*k,ay+ady*k];
      });
    }
    function clipSegment(x0,y0,x1,y1,region){
      let t0=0,t1=1;
      const dx=x1-x0,dy=y1-y0;
      for(let i=0;i<region.length;i++){
        const [ax,ay]=region[i],[bx,by]=region[(i+1)%region.length],ex=bx-ax,ey=by-ay;
        const f0=ex*(y0-ay)-ey*(x0-ax),fd=ex*dy-ey*dx;
        if(Math.abs(fd)<1e-12){if(f0<0)return null;continue;}
        if(fd>0)t0=Math.max(t0,-f0/fd);else t1=Math.min(t1,-f0/fd);
        if(t1-t0<1e-6)return null;
      }
      return [x0+dx*t0,y0+dy*t0,x0+dx*t1,y0+dy*t1];
    }
    function rounded(corners,cuts,steps=6){
      const out=[],n=corners.length;
      corners.forEach((v,i)=>{
        const r=cuts[i];
        if(!r){out.push(v);return;}
        const a=corners[(i+n-1)%n],b=corners[(i+1)%n];
        const la=Math.hypot(a[0]-v[0],a[1]-v[1]),lb=Math.hypot(b[0]-v[0],b[1]-v[1]);
        const s=[v[0]+(a[0]-v[0])*r/la,v[1]+(a[1]-v[1])*r/la],e=[v[0]+(b[0]-v[0])*r/lb,v[1]+(b[1]-v[1])*r/lb];
        for(let k=0;k<=steps;k++){const t=k/steps,u=1-t;out.push([u*u*s[0]+2*u*t*v[0]+t*t*e[0],u*u*s[1]+2*u*t*v[1]+t*t*e[1]]);}
      });
      return out;
    }
    // True finishes for the parts behind the fascia.
    const eCoat=tone('Black e-coat steel',0x1b1d21,.46,.42);
    const zinc=tone('Zinc plate',0xa9aea7,.38,.8);
    const darkSteel=tone('Dark steel',0x555c63,.34,.78);
    const alloy=tone('Aluminium fins',0x8b949a,.44,.7);
    const tube=tone('Aluminium tubes',0x596168,.4,.68);
    const vaneMat=tone('Black shutter plastic',0x17191c,.48,.08);
    const deep=tone('Black air guide',0x131417,.74,.02);
    const radome=tone('Radar cover',0x191b1f,.34,.04);

    const front=group(stage,-1.2,-.45,0);
    // Left-hand pieces are built once; the right side is their mirror image.
    const sides=[group(front),group(front)];
    sides[1].scale.x=-1;
    const pair=(geo,m)=>sides.map(s=>mesh(s,geo,m));
    const hoodEdge=x=>.69+.5*Math.max(0,Math.abs(x)-1.55)**2;

    // Painted bumper skin beside the grille, with the corner air intake opening.
    const intake=rounded([[-2.455,.14],[-2.455,-.6],[-1.565,-.6],[-1.93,.1]],[.03,.05,.06,.05],4);
    // Its top edge follows the long, swept lamp: low at the grille, rising outward (front.jpg).
    pair(bend(solid([[[-2.5,.746],[-2.5,-.745],[-1.255,-.745],[-1.306,-.687],[-1.783,.23],
      [-1.87,.335],[-2.05,.465],[-2.3,.626]]],.05,.012,-.037,[intake])),paint);
    // Black honeycomb behind each intake, with the gloss black blade across it.
    const honey=printed(512,512,(g,w,h)=>{
      g.fillStyle='#0b0c0e';g.fillRect(0,0,w,h);
      g.strokeStyle='#373a40';g.lineWidth=7;g.lineJoin='round';
      const r=20,dx=r*1.5,dy=r*Math.sqrt(3);
      for(let i=-1;i<w/dx+1;i++)for(let j=-1;j<h/dy+1;j++){
        const cx=i*dx,cy=j*dy+(i&1?dy/2:0);
        g.beginPath();
        for(let k=0;k<6;k++)g[k?'lineTo':'moveTo'](cx+r*Math.cos(k*pi/3),cy+r*Math.sin(k*pi/3));
        g.closePath();g.stroke();
      }
    });
    const honeyMat=new T.MeshStandardMaterial({color:honey?0xffffff:0x16181b,map:honey,roughness:.62,metalness:.05});
    honeyMat.name='Car · intake honeycomb';
    pair(bend(new T.PlaneGeometry(1,.82,10,1).translate(-2,-.24,-.12)),honeyMat);
    pair(strip(.79,.045,.09,-2.06,-.4,-.06,8),piano);
    // Dark satin chrome V-motion bar, running under the headlamp and down to the lower bumper.
    pair(bend(solid([[[-1.672,.283],[-1.738,.292],[-1.86,.37],[-2.05,.5],[-2.3,.66],[-2.5,.78],[-2.5,.746],
      [-2.3,.626],[-2.05,.465],[-1.87,.335],[-1.8,.255],[-1.324,-.696],[-1.262,-.677]]],.03,.012,.025)),darkChrome);
    // Each LED headlamp: a long, thin unit sweeping up and out from the grille corner,
    // with its boomerang running light.
    const lampTop=Array.from({length:11},(_,k)=>{const x=-1.7-.8*k/10;return [x,hoodEdge(x)-.016];});
    const lamp=[[-2.5,.78],[-2.3,.66],[-2.05,.5],[-1.86,.37],[-1.738,.292],[-1.722,.322],[-1.703,.5],[-1.688,.64],...lampTop];
    const lampBox=[-2.5,.29,.82,.86];
    const lampArt=glow=>printed(512,512,(g,w,h)=>{
      const X=x=>(x-lampBox[0])/lampBox[2]*w, Y=y=>(1-(y-lampBox[1])/lampBox[3])*h, S=d=>d/lampBox[2]*w;
      g.fillStyle='#000';g.fillRect(0,0,w,h);
      g.lineCap='round';g.lineJoin='round';
      if(!glow){
        const bg=g.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#2e353d');bg.addColorStop(.6,'#181c21');bg.addColorStop(1,'#0f1216');
        g.fillStyle=bg;g.fillRect(0,0,w,h);
        // Smoked chrome bezels sweeping with the lamp.
        g.strokeStyle='#7b858f';g.lineWidth=4;
        g.beginPath();g.moveTo(X(-2.5),Y(1.02));g.quadraticCurveTo(X(-2.05),Y(.8),X(-1.71),Y(.66));g.stroke();
        g.strokeStyle='#525b64';g.lineWidth=3;
        g.beginPath();g.moveTo(X(-2.5),Y(.88));g.quadraticCurveTo(X(-2.1),Y(.66),X(-1.75),Y(.44));g.stroke();
        // Fine dark chrome fins in the housing.
        g.strokeStyle='#3a424a';g.lineWidth=2;
        for(let k=0;k<4;k++){g.beginPath();g.moveTo(X(-2.48),Y(.93-.06*k));g.quadraticCurveTo(X(-2.1),Y(.78-.06*k),X(-1.76),Y(.6-.05*k));g.stroke();}
        // Projector capsule and its smoked chrome surround.
        const cx=X(-2.29),cy=Y(.83),rw=S(.15),rh=S(.06);
        g.fillStyle='#5d6771';g.beginPath();g.ellipse(cx,cy,rw*1.2,rh*1.5,-.32,0,2*pi);g.fill();
        g.fillStyle='#252b31';g.beginPath();g.ellipse(cx,cy,rw*1.08,rh*1.3,-.32,0,2*pi);g.fill();
        const lens=g.createLinearGradient(cx,cy-rh*1.2,cx,cy+rh*1.2);
        lens.addColorStop(0,'#26313b');lens.addColorStop(.5,'#0c1116');lens.addColorStop(1,'#151c23');
        g.fillStyle=lens;g.beginPath();g.ellipse(cx,cy,rw,rh*1.15,-.32,0,2*pi);g.fill();
        // A thin crescent of reflected sky on the lens, not a glossy ball.
        g.strokeStyle='rgba(205,225,240,.55)';g.lineWidth=S(.008);
        g.beginPath();g.ellipse(cx,cy,rw*.82,rh*.9,-.32,pi*1.08,pi*1.62);g.stroke();
        // Second LED module, a low rounded slot.
        g.save();g.translate(X(-1.97),Y(.665));g.rotate(-.3);
        g.fillStyle='#4f5861';g.beginPath();g.roundRect?g.roundRect(-S(.085),-S(.034),S(.17),S(.068),S(.03)):g.rect(-S(.085),-S(.034),S(.17),S(.068));g.fill();
        g.fillStyle='#0b0f13';g.beginPath();g.roundRect?g.roundRect(-S(.07),-S(.022),S(.14),S(.044),S(.02)):g.rect(-S(.07),-S(.022),S(.14),S(.044));g.fill();
        g.restore();
      }
      // Boomerang running light along the lower edge and up the inner tip.
      g.shadowColor='#bfe9ff';g.shadowBlur=glow?28:12;
      g.strokeStyle=glow?'#ffffff':'#eef9ff';
      g.lineWidth=S(.03);
      g.beginPath();g.moveTo(X(-2.45),Y(.8));g.lineTo(X(-2.25),Y(.685));g.lineTo(X(-2.04),Y(.54));
      g.lineTo(X(-1.86),Y(.412));g.lineTo(X(-1.762),Y(.338));g.lineTo(X(-1.742),Y(.37));g.lineTo(X(-1.726),Y(.52));g.lineTo(X(-1.714),Y(.61));g.stroke();
      g.lineWidth=S(.011);
      g.beginPath();g.moveTo(X(-2.4),Y(.86));g.lineTo(X(-2.05),Y(.6));g.lineTo(X(-1.82),Y(.47));g.stroke();
      g.shadowBlur=0;
    });
    const lampTex=lampArt(false),lampGlow=lampArt(true);
    for(const t of [lampTex,lampGlow])if(t){t.repeat.set(1/lampBox[2],1/lampBox[3]);t.offset.set(-lampBox[0]/lampBox[2],-lampBox[1]/lampBox[3]);}
    const lampMat=new T.MeshStandardMaterial({color:lampTex?0xffffff:0x20262c,map:lampTex,emissive:lampGlow?0xffffff:0,
      emissiveMap:lampGlow,emissiveIntensity:1.15,roughness:.16,metalness:.12});
    lampMat.name='Car · LED headlamp';
    pair(bend(solid([lamp],.04,.01,.008)),lampMat);

    // Gloss black grille surround, its satin top edge, the hood nose and the lower lip.
    const corners=[[-1.545,.605],[-1.17,-.69],[1.17,-.69],[1.545,.605]];
    const opening=rounded(corners,[.04,.13,.13,.04]);
    const ring=[[0,.675],[-1.6,.675],[-1.7,.672],[-1.735,.6],[-1.745,.31],[-1.697,.27],[-1.274,-.673],[-1.262,-.745],[0,-.745]];
    mesh(front,bend(solid([[...ring,...ring.slice(1,-1).reverse().map(([x,y])=>[-x,y])]],.05,.012,-.017,[opening])),piano);
    mesh(front,strip(3,.012,.012,0,.616,.024),darkChrome);
    // Hood front: a crisp leading edge right above the grille, then a flat panel running
    // back with a soft central bulge (front.jpg), not a rounded cap over the lamps.
    surface(front,paint,50,12,(u,v,o)=>{
      const x=-edgeX+2*edgeX*u,e=hoodEdge(x)-.018,rise=.28-.16*soften(Math.abs(x),1.3,edgeX);
      o.set(x,e+(rise+.06*(1-(x/edgeX)**2))*v,wrap(x)-.014-1.7*v);
    });
    // Sharp crease highlight along the leading edge.
    wire(front,tone('Hood crease highlight',0x7b828c,.22,.55),.006,
      Array.from({length:26},(_,i)=>{const x=-edgeX+2*edgeX*i/25;return [x,hoodEdge(x)-.012,wrap(x)-.03];}),70);
    wire(front,rubberBlack,.007,Array.from({length:26},(_,i)=>{const x=-edgeX+2*edgeX*i/25;return [x,hoodEdge(x)+.002,wrap(x)+.004];}),70);
    mesh(front,bend(solid([[[-2.5,-.745],[-2.5,-.865],[-1.9,-.9],[-1,-.925],[0,-.932],[1,-.925],[1.9,-.9],[2.5,-.865],[2.5,-.745]]],.09,.028,0)),piano);

    // Grille insert: staggered stretched-hexagon mesh, emblem, SR badge and a blank plate holder.
    const insert=markLayer(group(front),'SR grille finish sample');
    const field=inset(rounded(corners,[0,.13,.13,0]),.05);
    mesh(insert,bend(solid([inset(opening,.008)],.05,.005,-.042,[field],1)),piano);
    // The whole mesh is gloss black (only the V-bars are chrome): the long ribs' upper
    // chamfer is gloss black too, catching only reflections.
    const ribL=.22,run=.05,cellH=.236,pitch=ribL+run,flat=[],slant=[];
    const keep=(list,s)=>{const c=clipSegment(...s,field);if(c&&Math.hypot(c[2]-c[0],c[3]-c[1])>.02)list.push(c);};
    for(let i=-7;i<=7;i++)for(let j=-5;j<=5;j++){
      const cx=i*pitch,cy=-.05+j*cellH+(i&1?cellH/2:0),top=cy+cellH/2,low=cy-cellH/2;
      keep(flat,[cx-ribL/2,top,cx+ribL/2,top]);
      keep(slant,[cx+ribL/2,top,cx+ribL/2+run,cy]);
      keep(slant,[cx+ribL/2+run,cy,cx+ribL/2,low]);
    }
    ribs(insert,piano,flat,[[-.012,-.016],[-.012,-.076],[.012,-.076],[.012,-.03],[-.001,-.016]]);
    ribs(insert,tone('Gloss black rib chamfer',0x23272d,.14,.35),flat,[[.001,-.013],[.003,-.024],[.0135,-.032],[.0145,-.024]],0);
    ribs(insert,trimBlack,slant,[[-.01,-.018],[-.01,-.07],[.01,-.07],[.01,-.018]]);
    // Flat Nissan emblem: satin ring split by the name bar over a gloss black disc.
    const badge=group(insert,0,.262,0);
    cyl(badge,piano,.2,.03,0,0,0,48,half);
    const ringR=.236,ringr=.178,gap=.062;
    const arcs=[1,-1].map(sg=>{
      const a0=Math.asin(gap/ringR),a1=Math.asin(gap/ringr),pts=[];
      for(let k=0;k<=24;k++){const a=a0+(pi-2*a0)*k/24;pts.push([Math.cos(a)*ringR,sg*Math.sin(a)*ringR]);}
      for(let k=24;k>=0;k--){const a=a1+(pi-2*a1)*k/24;pts.push([Math.cos(a)*ringr,sg*Math.sin(a)*ringr]);}
      return pts;
    });
    mesh(badge,solid(arcs,.022,.008,.022,[],3),chrome);
    box(badge,darkChrome,.56,.104,.028,0,0,.026,.01);
    const nameArt=printed(1024,256,(g,w,h)=>{
      g.clearRect(0,0,w,h);
      g.font='700 150px Arial, Helvetica, sans-serif';g.textBaseline='middle';g.textAlign='center';g.lineJoin='round';
      for(let k=0;k<6;k++){
        g.save();g.translate(w/2+(k-2.5)*w/6.55,h/2+8);g.scale(1.16,1);
        g.lineWidth=6;g.strokeStyle='#262a30';g.strokeText('NISSAN'[k],0,0);
        g.fillStyle='#f4f6f8';g.fillText('NISSAN'[k],0,0);
        g.restore();
      }
    });
    decals(badge,decalMaterial(nameArt,.3,.55),[[0,0,.0415,.55,.1375,0,0,1,1]]);
    const srArt=printed(256,128,(g,w,h)=>{
      g.clearRect(0,0,w,h);
      g.font='italic 900 104px "Arial Black", Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';
      g.lineJoin='round';g.lineWidth=8;g.strokeStyle='#22050a';g.strokeText('SR',w/2,h/2+6);
      const red=g.createLinearGradient(0,18,0,h-12);
      red.addColorStop(0,'#ff4d55');red.addColorStop(.5,'#d11d29');red.addColorStop(1,'#8c0f18');
      g.fillStyle=red;g.fillText('SR',w/2,h/2+6);
    });
    decals(group(insert,1.03,.31,-.016+wrap(1.03)+.006,0,-wrapSlope(1.03),0),decalMaterial(srArt,.3,.2),[[0,0,0,.3,.15,0,0,1,1]]);
    const plate=group(insert,0,-.33,0);
    box(plate,trimBlack,1.06,.5,.02,0,0,0,.009);
    for(const y of [-.235,.235])box(plate,trimBlack,1.06,.032,.032,0,y,.012,.01);
    for(const x of [-.514,.514])box(plate,trimBlack,.032,.5,.032,x,0,.012,.01);
    place(plate,darkChrome,new T.CylinderGeometry(.024,.024,.014,18).rotateX(half),
      [[-.29,.198,.014],[.29,.198,.014],[-.29,-.198,.014],[.29,-.198,.014]]);

    // Shutter bank right behind the grille. Its frame sits wider than the grille opening,
    // so only overlapping blades show through the mesh. Only the blades rotate.
    const vanes=markLayer(group(front,0,-.04,-.24),'Air shutters · clearance example');
    mesh(vanes,solid([rounded([[-1.85,.84],[-1.85,-.84],[1.85,-.84],[1.85,.84]],[.06,.06,.06,.06],3)],.07,.01,0,
      [[[-1.66,.68],[-1.66,-.68],[1.66,-.68],[1.66,.68]]],1),vaneMat);
    const slat=[[0,-.135],[-.011,-.1],[-.015,0],[-.011,.1],[0,.135],[.007,.1],[.009,0],[.007,-.1]];
    for(let i=0;i<5;i++){
      const blade=group(vanes,0,(i-2)*.26,0);
      blades.push(blade);
      cut(blade,vaneMat,slat,3.3,.005,0,0,0,0,half);
      cyl(blade,darkSteel,.016,3.36,0,0,0,12,0,0,half);
    }

    // Cooling pack: radiator core cut away over the fan, shroud and fan behind it.
    const core=markLayer(group(front,0,0,-.5),'Cooling pack section');
    const win=[.62,-.06,.31],fins=[],tubes=[];
    for(let k=0;k<=54;k++){
      const x=-1.215+k*.045,dx=x-win[0];
      if(Math.abs(dx)<win[2]){
        const h=Math.sqrt(win[2]**2-dx*dx),a0=win[1]-h,b0=win[1]+h;
        fins.push([.008,a0+.62,.05,x,(a0-.62)/2,0],[.008,.62-b0,.05,x,(b0+.62)/2,0]);
      } else fins.push([.008,1.24,.05,x,0,0]);
    }
    for(let k=0;k<17;k++){
      const y=-.6+k*.075,dy=y-win[1];
      if(Math.abs(dy)<win[2]){
        const h=Math.sqrt(win[2]**2-dy*dy),a0=win[0]-h,b0=win[0]+h;
        tubes.push([a0+1.24,.016,.066,(a0-1.24)/2,y,0],[1.24-b0,.016,.066,(b0+1.24)/2,y,0]);
      } else tubes.push([2.48,.016,.066,0,y,0]);
    }
    boxes(core,alloy,fins);
    boxes(core,tube,tubes);
    for(const s of [-1,1])box(core,charcoal2,.14,1.34,.16,s*1.31,0,-.01,.04);
    for(const y of [-.66,.66])box(core,charcoal2,2.76,.06,.12,0,y,-.01,.02);
    // Neutral cut edge on the radiator window; the fan sits behind the core, never in front.
    sleeve(core,charcoal2,.33,.305,.085,win[0],win[1],0,half);
    const shroudHole=Array.from({length:40},(_,k)=>[win[0]+.43*Math.cos(2*pi*k/40),win[1]+.43*Math.sin(2*pi*k/40)]);
    mesh(core,solid([rounded([[-1.2,.6],[-1.2,-.62],[1.2,-.62],[1.2,.6]],[.08,.08,.08,.08],3)],.04,.008,-.2,[shroudHole],1),charcoal2);
    sleeve(core,charcoal2,.445,.42,.13,win[0],win[1],-.24,half);
    const rotor=markLayer(group(core,win[0],win[1],-.25),'Cooling fan · fixed sample');
    const fanBlade=solid([[[.075,-.035],[.2,-.07],[.33,-.085],[.39,-.04],[.395,.035],[.34,.085],[.2,.07],[.075,.035]]],.012,.004,0,[],1).rotateX(.42);
    place(rotor,charcoal2,fanBlade,Array.from({length:7},(_,k)=>[0,0,0,0,0,2*pi*k/7]));
    cyl(rotor,charcoal2,.095,.07,0,0,0,28,half);
    cyl(rotor,darkSteel,.045,.05,0,0,.04,20,half);
    cyl(rotor,deep,.43,.02,0,0,-.1,40,half);

    // Hood latch sample: e-coated base, zinc mechanism, the claw that swings, safety catch and cable.
    const latch=group(stage,-2.65,1.62,-.11);
    latch.scale.setScalar(.78);
    box(latch,eCoat,1.447,.749,.08,0,0,-.3,.03);
    box(latch,zinc,1.1,.6,.12,0,-.04,-.2,.035);
    for(const s of [-1,1]) {
      box(latch,zinc,.461,.881,.07,.469*s,0,-.12,.025);
      cyl(latch,darkSteel,.085,.07,.483*s,-.25,-.05,6,half);
    }
    const claw=group(latch,-.213,-.065,.037);
    cut(claw,darkSteel,[[-.178,-.158],[-.244,.158],[-.138,.389],[.144,.487],[.452,.42],[.384,.223],[.104,.259],[.044,.185],[.223,.058],[.243,-.104],[.001,-.209]],.1,.02);
    cyl(claw,zinc,.101,.17,0,0,.02,28,half);
    cyl(claw,chrome,.067,.09,0,0,.09,24,half);
    cut(latch,eCoat,[[.12,-.05],[.42,-.12],[.5,-.3],[.44,-.33],[.36,-.2],[.1,-.14]],.05,.01,0,0,.02);
    wire(latch,rubberBlack,.032,[[.52,-.28,-.1],[.78,-.36,-.16],[.95,-.52,-.22]]);
    text(stage,'Latch',1.147,.419,-1.38,1.69,.123,charcoal);

    // Radar sample: black housing and cover, mounting tabs and connector, kept apart from the car.
    const radar=group(stage,2.5,.3,-.1);
    box(radar,charcoal2,1.22,1.14,.32,0,0,-.02,.1);
    box(radar,trimBlack,1.15,1.07,.07,0,0,.15,.05);
    box(radar,radome,1.03,.95,.03,0,0,.19,.014);
    for(const s of [-1,1]) {
      box(radar,eCoat,.15,.36,.05,s*.685,.18,-.06,.02);
      cyl(radar,zinc,.04,.03,s*.7,.24,-.02,20,half);
    }
    box(radar,charcoal2,.14,.24,.18,-.66,-.3,-.05,.03);
    wire(radar,rubberBlack,.028,[[-.72,-.3,-.1],[-.84,-.37,-.2],[-.9,-.55,-.32]]);
    text(radar,'RADAR',.86,.27,0,.02,.228,null,frost);
    // Open corner brackets mark the whole component, never a measured exclusion radius.
    const brackets=[];
    for(const x of [-1,1])for(const y of [-1,1])
      brackets.push([[.4,.6],[.63,.6],[.63,.4],[.67,.4],[.67,.64],[.4,.64]].map(([p,q])=>[p*x,q*y]));
    mesh(radar,solid(brackets,.03,.008,.235,[],1),orange);
    text(stage,'Keep clear',1.86,.384,2.5,1.3,.381,amber);
    markLayer(radar,'Radar · never moves');
    // Line 3: the proposed removable bracket, drawn only as an example. It clamps under the
    // plate's lower bolts (no drilling); the camera hangs below the plate, clear of the emblem.
    const bracket=markLayer(group(front,0,-.528,0),'Proposed removable bracket · example, fit not verified');
    // Drawn in the guide's teal so it reads as a proposal, not a factory part.
    const coated=tone('Example bracket (proposal colour)',0x2fa597,.42,.1);
    coated.emissive=new T.Color(0x0b3a34);
    box(bracket,coated,.7,.09,.02,0,0,.05,.008);
    box(bracket,coated,.12,.2,.02,0,-.1,.05,.008);
    box(bracket,coated,.2,.02,.12,0,-.2,.1,.006);
    for(const x of [-.29,.29])cyl(bracket,darkChrome,.03,.018,x,0,.068,18,half);
    box(bracket,tone('Camera body',0x202226,.45,.2),.16,.11,.12,0,-.265,.12,.025);
    cyl(bracket,lacquer('Camera lens, front',0x0b0e12,.06,.5,.9,.03),.032,.02,0,-.265,.185,20,half);
    wire(bracket,rubberBlack,.012,[[.06,-.26,.07],[.18,-.24,-.02],[.32,-.2,-.18]],16);
    const bracketTag=text(stage,'Example bracket · fit not verified',3.3,.33,-1.2,-1.62,.3,charcoal);
    const bracketLead=wire(stage,coated,.008,[[-1.2,-1.455,.3],[-1.2,-1.33,.2]],1);
    // See-through view, nothing removed: while lines 2 and 3 name the parts behind the grille,
    // the insert turns to a faint ghost so the shutters, radiator and fan show through.
    const ghosts=[];
    {
      const made=new Map();
      insert.traverse(o=>{
        if(!o.isMesh)return;
        let g=made.get(o.material);
        if(!g){g=o.material.clone();g.transparent=true;g.depthWrite=false;made.set(o.material,g);}
        ghosts.push({mesh:o,solid:null,cast:false,ghost:g,base:o.material.opacity});
      });
    }
    locate=i=>{
      if(i===1)return at(radar,'Radar unit',0,0,.23);
      if(i===2)return at(blades[2],'Grille shutters',.55,0,.02);
      return null;
    };
    pose=(q,t,study)=>{
      // Line 2 names the shutters and the fan: the grille turns see-through and the shutters
      // open just before it starts, so both show for the whole line and through line 3.
      const xray=study?soften(q,.241,.6):inspectDuring(t,.16,.185,.6,.66);
      const swing=study?soften(q,0,.692):inspectDuring(t,.175,.2,.552,.631);
      // No activity changes the radar's, the bumper's or the grille's transform.
      for(const g of ghosts){
        if(xray>.002){
          if(g.mesh.material!==g.ghost){g.solid=g.mesh.material;g.cast=g.mesh.castShadow;g.mesh.material=g.ghost;}
          g.ghost.opacity=g.base*(1-.82*xray);
          g.mesh.castShadow=g.cast&&xray<.3;
        } else if(g.solid&&g.mesh.material===g.ghost){g.mesh.material=g.solid;g.mesh.castShadow=g.cast;}
      }
      const shown=study?soften(q,.3,.4):soften(t,.4,.43);
      bracket.visible=shown>.002;
      bracket.scale.setScalar(Math.max(.001,shown));
      if(bracketTag)bracketTag.visible=shown>.002;
      bracketLead.visible=shown>.002;
      for(const blade of blades) blade.rotation.x=.061+1.0*swing;
      claw.rotation.z=.128-.753*(study?soften(q,.066,.733):inspectDuring(t,.323,.379,.449,.498));
      const lookFromSide=study?0:inspectDuring(t,.609,.692,.742,.814);
      const spread=xray;
      stage.rotation.set(.024+.051*spread+.092*lookFromSide,-.086-.058*spread-.19*lookFromSide,0);
      stage.scale.setScalar(.93);
      stage.position.set(.2,-.26,0);
    };
  } else {
    throw new RangeError('No clearance detail for '+id);
  }
  function animate(t,study) {
    t=Number.isFinite(t)?Math.max(0,Math.min(1,t)):0;
    // Guided actions follow their narrated beats. The inspection slider still
    // directly controls the clean, reversible section view.
    const q=study?t:0;
    pose(q,t,study);
    root.updateMatrixWorld(true);
  }
  const update=(_id,t)=>animate(t,false);
  const study=(_id,t)=>animate(t,true);
  // Fill the focus-mark cache for the guided and the inspection poses now, so playback never allocates one.
  for(const s of [false,true]){animate(0,s);for(let b=1;b<4;b++)focus(id,b);animate(1,s);for(let b=1;b<4;b++)focus(id,b);}
  update(id,0);
  return {root,update,study,focus};
}
