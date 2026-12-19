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
    // ---- Where it is: beside the open front door, between its front (hinge) edge and
    // the body's hinge pillar, with the hinges above and below. Generic placement; the
    // exact spot, shape and plug are unconfirmed for this car. ----
    const where=markLayer(group(root),'Hinge side · where the boot sits');
    const Zw=new T.Vector3(0,0,1);
    {
      // Faces: [centre, yaw, width]. Normal (sin yaw,0,cos yaw), in-face axis (cos yaw,0,-sin yaw).
      const pillar=[new T.Vector3(-1.15,0,-.55),.62,1.3], shut=[new T.Vector3(1.05,0,-.45),-.75,1.0];
      const onFace=([c,yaw],a,y,out)=>new T.Vector3(c.x+a*Math.cos(yaw)+out*Math.sin(yaw),y,c.z-a*Math.sin(yaw)+out*Math.cos(yaw));
      // Each face gets its own frame: x across the face, z out of the paint.
      const faceFrame=([c,yaw])=>group(where,c.x,c.y,c.z,0,yaw,0);
      // Pressed steel: a slight crown with both edges rolled back, never a flat slab.
      const pressed=(p,w,h,crown,rollL,rollR)=>surface(p,paint,32,6,(u,v,o)=>{
        const e=2*u-1;
        o.set(e*w/2,(v-.5)*h,crown*(1-e*e)-rollL*soften(-e,.82,1)-rollR*soften(e,.82,1));
      });
      const P=faceFrame(pillar), D=faceFrame(shut);
      pressed(P,1.3,4.3,.035,.1,.12);
      pressed(D,1.0,4.3,.03,.12,.05);
      // Fender's rear edge at the far left, the door's outer skin with its rolled front hem.
      pressed(group(where,-1.95,0,.1,0,-.25,0),.42,4.3,.02,.02,.14);
      pressed(group(where,2.25,0,.25,0,-1.05,0),2.2,4.3,.06,.16,.02);
      box(where,softBlack,.9,4.3,.16,1.32,0,-1.0,.06,0,-1.05-half,0);
      // Rubber seals: the body's door-opening weatherstrip on the pillar's inboard flange
      // and the door's own seal along its inboard edge.
      const straight=(x,z)=>[[x,-2.15,z],[x,-.7,z],[x,.7,z],[x,2.15,z]];
      wire(P,rubberBlack,.075,straight(.66,-.03),6);
      wire(D,rubberBlack,.052,straight(-.53,-.035),6);
      // Flanged hex bolts for the hinge leaves and the check-link bracket.
      const hex=new T.CylinderGeometry(.046,.046,.032,6);hex.rotateX(half);
      const washer=new T.CylinderGeometry(.06,.06,.01,24);washer.rotateX(half);
      const bolts=(p,list)=>{
        place(p,darkChrome,hex.clone(),list.map(([x,y])=>[x,y,.08]));
        place(p,darkChrome,washer.clone(),list.map(([x,y])=>[x,y,.065]));
      };
      // Hinges: each leaf is a bolted plate on its face, an arm to the pin and a
      // knuckle; the two knuckles stack on a steel pin with a domed head.
      const arm=(a,b,y,h,w)=>{
        const d=b.clone().sub(a), L=Math.hypot(d.x,d.z);
        box(where,paint,L,h,w,(a.x+b.x)/2,y,(a.z+b.z)/2,.03,0,Math.atan2(-d.z,d.x),0);
      };
      for(const y of [1.4,-1.45]){
        const pin=new T.Vector3(-.12,y,.12);
        box(P,paint,.42,.56,.06,-.3,y,.03,.026);
        box(D,paint,.38,.5,.06,.05,y,.03,.026);
        bolts(P,[[-.3,y+.16],[-.3,y-.16]]);
        bolts(D,[[.05,y+.14],[.05,y-.14]]);
        arm(onFace(pillar,-.16,y,.07),pin,y-.08,.26,.075);
        arm(onFace(shut,.0,y,.07),pin,y+.1,.24,.07);
        cyl(where,paint,.1,.22,pin.x,y-.11,pin.z,32);
        cyl(where,paint,.095,.2,pin.x,y+.105,pin.z,32);
        cyl(where,darkChrome,.045,.58,pin.x,y,pin.z,20);
        mesh(where,new T.SphereGeometry(.065,20,8,0,2*pi,0,half),darkChrome,pin.x,y+.29,pin.z).scale.y=.55;
      }
      // Door check link between the hinges: a strap from a pillar bracket into a
      // rubber-sleeved slot in the door face.
      const c0=onFace(pillar,.05,-.25,.07), c1=onFace(shut,-.15,-.25,-.08);
      arm(c0,c1,-.25,.16,.05);
      box(P,paint,.28,.38,.06,.05,-.25,.03,.024);
      bolts(P,[[.05,-.12],[.05,-.38]]);
      box(D,rubberBlack,.24,.28,.06,-.15,-.25,.025,.035);
      // The boot: corrugated rubber sleeve, molded oval flange on each face.
      const A=onFace(pillar,.3,.35,.07), B=onFace(shut,-.2,.35,.06);
      const path=new T.QuadraticBezierCurve3(A,new T.Vector3(.02,.14,-.28),B);
      mesh(where,new T.TubeGeometry(path,40,.13,16,false),bootRubber);
      const fold=new T.TorusGeometry(.148,.034,8,28);
      for(let i=1;i<10;i++){
        const u=.07+.86*i/10, o=path.getPoint(u);
        mesh(where,fold,bootRubber,o.x,o.y,o.z).quaternion.setFromUnitVectors(Zw,path.getTangent(u));
      }
      const oblong=(w,h,r)=>{
        const pts=[];
        for(const [cx,cy,a] of [[w/2-r,h/2-r,0],[r-w/2,h/2-r,half],[r-w/2,r-h/2,pi],[w/2-r,r-h/2,1.5*pi]])
          for(let i=0;i<=6;i++){const b=a+half*i/6;pts.push([cx+r*Math.cos(b),cy+r*Math.sin(b)]);}
        return pts;
      };
      cut(P,flangeRubber,oblong(.62,.44,.16),.05,.018,.3,.35,.04);
      cut(D,flangeRubber,oblong(.56,.42,.15),.05,.018,-.2,.35,.04);
    }
    const wherePt=new T.Vector3(.02,.28,-.42), aimPt=new T.Vector3(), restPos=new T.Vector3(.246,.09,0);
    // Root-space centre of the section's sleeve, where the overview hands over.
    stage.rotation.set(.091,.327,-.012);stage.scale.setScalar(.936);
    stage.updateMatrixWorld(true);
    bellows.localToWorld(aimPt.set(.45,0,0));
    const restDelta=new T.Vector3().subVectors(restPos,aimPt);

    // Small labels, kept inside the frame and drawn on top.
    function chip(lines){
      if(typeof document==='undefined')return null;
      const c=document.createElement('canvas'),g=c.getContext('2d');
      if(!g)return null;
      const fs=46,pad=22,lh=58,font=`bold ${fs}px Arial, sans-serif`;
      g.font=font;
      const wpx=Math.ceil(Math.max(...lines.map(s=>g.measureText(s.replace(/^!/,'')).width))+2*pad);
      c.width=wpx;c.height=lines.length*lh+2*pad-(lh-fs);
      g.font=font;g.textBaseline='alphabetic';
      const W=c.width,H=c.height,r=18;
      g.fillStyle='rgba(12,16,20,.86)';g.beginPath();g.moveTo(r,0);g.lineTo(W-r,0);g.quadraticCurveTo(W,0,W,r);
      g.lineTo(W,H-r);g.quadraticCurveTo(W,H,W-r,H);g.lineTo(r,H);g.quadraticCurveTo(0,H,0,H-r);
      g.lineTo(0,r);g.quadraticCurveTo(0,0,r,0);g.closePath();g.fill();
      lines.forEach((s,i)=>{const warn=s[0]==='!';g.fillStyle=warn?'#ffd27a':'#f3f5f6';g.fillText(warn?s.slice(1):s,pad,pad+fs*.8+i*lh);});
      const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
      const h=.23*lines.length+.07;
      // A sprite always faces the viewer, so the text never shears as the camera turns.
      const m=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,depthWrite:false,depthTest:false,toneMapped:false}));
      m.scale.set(h*W/H,h,1);root.add(m);
      m.renderOrder=30;m.visible=false;m.userData.size=[h*W/H,h];
      return m;
    }
    const tags={
      where:chip(['Door wiring boot: hinge side, door to body','!Its spot, shape and plug: confirm on your car']),
      body:chip(['Body side: hinge pillar']),
      door:chip(['Door side: front edge']),
      plug:chip(['Example connector: yours may differ','!Plug type and size: confirm on your car']),
      seat:chip(['Seat both ends, move the door in stages','!Stop at any pull or pinch']),
      stop:chip(['No approved passage: stop','!Never drill, cut a plug or use a closing seam'])
    };
    const toRootPt=new T.Vector3();
    function pin(tag,obj,x,y,z,dx,dy,show){
      if(!tag)return;
      tag.visible=show;
      if(!show)return;
      toRootPt.set(x,y,z);
      for(let o=obj;o&&o!==root;o=o.parent){o.updateMatrix();toRootPt.applyMatrix4(o.matrix);}
      const [w,h]=tag.userData.size;
      tag.position.set(Math.max(-3.62+w/2,Math.min(3.62-w/2,toRootPt.x+dx)),
        Math.max(-2.28+h/2,Math.min(2.28-h/2,toRootPt.y+dy)),toRootPt.z);
    }
    locate=i=>{
      if(i===1)return at(block,'Example connector',-1.105,0,.532);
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
      // Line 1 starts beside the open door, then moves in on the sleeve.
      const dive=study?1:soften(t,.185,.255), grow=study?1:soften(t,.2,.27);
      const g=Math.max(.001,grow);
      stage.scale.setScalar(.936*g);
      stage.position.copy(aimPt).addScaledVector(restDelta,g);
      where.visible=dive<.995;
      where.scale.setScalar(Math.max(.001,.88*(1-dive)));
      where.position.set(-.25-2.4*dive,-.05+1.1*dive,0);
      pin(tags.where,where,.02,.28,-.42,-.1,1.8,!study&&t<.185);
      const ends=study?q<.2:t>.275&&t<.4;
      pin(tags.body,seats[0],0,.72,0,-.35,.45,ends);
      pin(tags.door,seats[1],0,.72,0,.35,.45,ends);
      pin(tags.plug,block,-1.2,-.5,0,.1,-.75,study||t>.26&&t<.62);
      pin(tags.seat,seats[1],0,-.72,0,-.4,-.55,!study&&t>.62&&t<.8);
      pin(tags.stop,bellows,.45,0,0,0,-1.5,!study&&t>.83);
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
    // Driver door viewed from the cabin. Front is +x. Visible trim follows the SR photo.
    // Hidden hardware and removal are an illustration from the 2019–24 guide only.
    // Neither view identifies 2025 pry points, exact clip locations or a verified plug.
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
    // Polygon with filleted corners, in the cut() format.
    const roundPoly=(P,r)=>{
      const n=P.length,out=[];
      for(let i=0;i<n;i++){
        const [px,py]=P[(i+n-1)%n],[cx,cy]=P[i],[nx,ny]=P[(i+1)%n];
        const d1=Math.hypot(px-cx,py-cy),d2=Math.hypot(nx-cx,ny-cy),k=Math.min(r,d1*.45,d2*.45);
        const ax=cx+(px-cx)/d1*k,ay=cy+(py-cy)/d1*k,bx=cx+(nx-cx)/d2*k,by=cy+(ny-cy)/d2*k;
        out.push([ax,ay],[ax+(cx-ax)*.55,ay+(cy-ay)*.55,bx+(cx-bx)*.55,by+(cy-by)*.55,bx,by]);
      }
      return out;
    };
    const circle=(cx,cy,r)=>{const k=.5523*r;return [[cx+r,cy],[cx+r,cy+k,cx+k,cy+r,cx,cy+r],
      [cx-k,cy+r,cx-r,cy+k,cx-r,cy],[cx-r,cy-k,cx-k,cy-r,cx,cy-r],[cx+k,cy-r,cx+r,cy-k,cx+r,cy-.0001]];};
    const grow=(pts,sx,sy,cy=-.2)=>pts.map(q=>q.map((v,i)=>i%2?cy+(v-cy)*sy:v*sx));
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
        const glassEdgeTone=tone('Glass edge',0x93a6b2,.2,.3);
    const hole=tone('Hole black',0x040405,.96);
    const innerPaint=lacquer('Door inner paint',0x1b1c21,.42,.5,.4,.22);
    const ecoat=tone('Door cavity e-coat',0x2a2c30,.72,.12);
    // Smooth satin caps, lighter than the grained trim, as on the owner's door photo.
    const coverMat=grain(tone('Satin cover',0x393c42,.44,.03),.003,40);
    // Panel back, clips, collars and plug colours follow the 2019-2024 removal guide's
    // photos (natural cream panel back, yellow pop clips, white collars, blue plug lock).
    const ppBack=grain(tone('Panel back, natural plastic',0xd6cfbd,.8),.004,30);
    const housingBlack=tone('Handle housing',0x16171a,.55,.02);
    const clipNylon=tone('Yellow trim clip',0xe0b028,.5);
    const nylonWhite=tone('White connector',0xe6e3da,.48);
    const lockBlue=tone('Connector lock',0x2f62c8,.45);
    const collarGrey=tone('Cable collar, white nylon',0xe8e5dc,.45);
    const foamGrey=grain(tone('Foam cable sleeve',0x6e7176,.95),.02,40,true);
    const zinc=tone('Zinc fastener',0x9aa0a6,.34,.86);
    const cableSteel=tone('Braided cable',0xb5b9bd,.38,.85);
    const sheath=tone('Cable sheath',0x111214,.55);
    const srsYellow=tone('SRS yellow',0xe2b21c,.5);
    const sensorBlack=tone('Sensor housing',0x1c1d20,.55,.02);
    const butyl=tone('Butyl bead',0x0e0f10,.92);
    const tape=tone('Harness tape',0x101113,.74);
    const towelMat=grain(tone('Microfibre towel',0x5a6270,.97),.03,18,true);
    const coneMat=tone('Speaker cone',0x18191b,.82);coneMat.side=T.DoubleSide;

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
      // 5 and 6: the L/R mirror selector's marks (owner's manual p.209).
      cell(5,()=>{g.fillStyle=ink;tri(0,8,70,0);});
      cell(6,()=>{g.fillStyle=ink;tri(0,-8,70,pi);});
      // 7: Side BSW/RCTA indicator symbol, dark on the amber lens.
      cell(7,()=>blindSpotIcon(g,-8,6,210,'#2c1300'));
    });
    const iconMat=icons?decalMaterial(icons,.42,0):null;
    if(iconMat){iconMat.emissive.setHex(0x3d4145);iconMat.emissiveMap=icons;}
    const uvCell=i=>{const u0=(i%4)/4,v1=1-Math.floor(i/4)/2;return [u0,v1-.5,u0+.25,v1];};

    // ---- Groups. The panel pivots on its bottom edge; its traced relief is pressed to 60 %
    // depth so the card sits about 2.5 cm off the inner sheet, as on a real door. ----
    const zOff=.12, kz=.6, Z=z=>zOff+kz*z;
    const door=markLayer(group(stage),'Front door, cabin side');
    const rig=group(door,0,-1.22,.07);
    const panel=markLayer(group(rig,0,1.22,-.07),'Door trim panel');
    const card=group(panel,0,0,zOff);card.scale.z=kz;

    // ---- Door shell: perimeter walls, painted inner sheet with access holes, outer skin. ----
    const shell=grow(contour,1.045,1.06);
    // Access holes sit under the sealing screen traced below.
    const holeA=rounded(-.3,.04,1.3,.44,.12), holeB=rounded(-.575,-.68,.75,.4,.1),
      holeC=rounded(1.12,.1,.52,.4,.1), holeS=circle(1.12,-.86,.17);
    ring(door,paint,shell,[contour],.4,.02,0,0,-.23);
    ring(door,innerPaint,shell,[holeA,holeB,holeC,holeS],.024,.008,0,0,0);
    cut(door,ecoat,shell,.02,.006,0,0,-.42);
    // Pressed flanges around the access holes.
    for(const h of [holeA,holeB,holeC])
      edgeLine(door,innerPaint,trace(new T.Shape(),h).getSpacedPoints(64),.011,1,.012);
    // Window ledge: the inner sheet's top lip that the panel hooks over.
    box(door,innerPaint,3.56,.07,.07,.02,.79,-.01,.022,0,0,.024);
    box(door,rubberBlack,3.52,.04,.05,.02,.83,-.17,.016,0,0,.024);
    // Clip holes punched in the inner sheet (example spots, see clips below).
    const clips=[[-1.22,-1.12],[-.45,-1.14],[.3,-1.14],[.92,-1.12],[-1.6,-.55],[-1.66,.22],[1.47,-.42],[1.6,.25]];
    place(door,hole,new T.BoxGeometry(.046,.046,.004),clips.map(([x,y])=>[x,y,.0125]));
    // Stamped brackets with clip nuts that take the bolt and the screw.
    box(door,ecoat,.085,.085,.17,.8,.48,.085,.018);
    box(door,ecoat,.16,.14,.012,.8,.48,.014,.006);
    box(door,zinc,.055,.065,.012,.8,.48,.172,.004);
    box(door,ecoat,.08,.08,.15,-.21,-.37,.075,.018);
    box(door,ecoat,.15,.13,.012,-.21,-.37,.014,.006);
    box(door,zinc,.05,.06,.012,-.21,-.37,.152,.004);

    // ---- Window: glass inside the door, sash and glass run above the belt. ----
    // Both front windows are already down before power isolation.
    const pane=markLayer(group(door,0,-.97,-.22),'Window glass already down');
    const lerp2=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
    const [a0,a1,a2,a3]=[[.561,1.719],[1.019,1.635],[1.462,1.243],[1.774,.773]],cutAt=.664;
    const b01=lerp2(a0,a1,cutAt),b12=lerp2(a1,a2,cutAt),b23=lerp2(a2,a3,cutAt);
    const b012=lerp2(b01,b12,cutAt),b123=lerp2(b12,b23,cutAt),corner=lerp2(b012,b123,cutAt);
    const channel=corner[0];
    const glassLine=[...window.slice(0,4),[...b01,...b012,...corner],[channel,.745]];
    cut(pane,tint,glassLine,.014,.006,0,0,0).scale.set(.954,.959,1);
    const glassEdge=trace(new T.Path(),glassLine,false).getSpacedPoints(70).map(v=>[v.x*.938,v.y*.944,.012]);
    wire(pane,glassEdgeTone,.006,glassEdge,70);
    const arch=trace(new T.Shape(),window,false);
    const rail=arch.getPoints(32).map(v=>[v.x,v.y,-.2]);
    wire(door,paint,.05,rail,64);
    wire(door,rubberBlack,.032,rail.map(([x,y])=>[x*.985,y*.985,-.15]),64);
    wire(door,charcoal2,.016,rail.map(([x,y])=>[x*1.02,y*1.022,-.12]),56);
    box(door,rubberBlack,.07,corner[1]-.72,.1,channel+.012,(corner[1]+.72)/2,-.18,.022);
    // Cabin-side corner finisher with the Side BSW/RCTA indicator light (manual p.311).
    const finisher=group(door,0,0,-.06);
    cut(finisher,trimBlack,[[channel-.03,.75],[a3[0]-.02,.775],[...b23,...b123,channel+.005,corner[1]-.02],
      [channel-.03,corner[1]-.03]],.05,.028,0,0,0);
    const lamp=group(finisher,channel+.15,.93,.065,.12,-.3,0);
    box(lamp,piano,.13,.09,.04,0,0,0,.018);
    box(lamp,amberLens,.104,.066,.02,0,0,.017,.01);
    if(iconMat)decals(lamp,iconMat,[[0,0,.0285,.07,.07,...uvCell(7)]]);

    // ---- Speaker in the front lower corner: three 10 mm bolts and a white plug. ----
    const speaker=group(door,1.12,-.86,.012);
    turn(speaker,charcoal2,[[.16,-.004],[.205,-.004],[.212,.008],[.205,.026],[.162,.03],[.155,.016],[.16,-.004]],0,0,0,half,0,48);
    turn(speaker,coneMat,[[.03,-.04],[.07,-.022],[.115,-.002],[.147,.014]],0,0,0,half,0,48);
    mesh(speaker,new T.TorusGeometry(.147,.011,10,48),rubberBlack,0,0,.017);
    mesh(speaker,new T.SphereGeometry(.042,24,10,0,2*pi,0,half),coneMat,0,0,-.046,half,0,0).scale.y=.45;
    cyl(speaker,darkChrome,.07,.06,0,0,-.08,32,half);
    for(let k=0;k<3;k++){
      const a=half+k*2*pi/3, x=Math.cos(a)*.228, y=Math.sin(a)*.228;
      box(speaker,charcoal2,.06,.05,.014,x,y,.004,.01,0,0,a);
      cyl(speaker,zinc,.0173,.012,x,y,.017,6,half);
      cyl(speaker,zinc,.021,.004,x,y,.011,24,half);
    }
    box(speaker,nylonWhite,.06,.034,.03,.16,-.16,.03,.008,0,0,-.7);
    wire(speaker,tape,.009,[[.18,-.18,.03],[.22,-.22,.02],[.24,-.3,0],[.22,-.36,-.04]],12);

    // ---- Sealing screen over the access holes, held by a black butyl bead. The 2019-2024
    // removal guide's photo shows a black foam-like sheet with the speaker left outside it,
    // a grey plug near its middle and harness tape across its upper front. Its outline here
    // is an approximation of that photo, so the label says "confirm on your car". ----
    const film=grain(tone('Sealing screen, black foam sheet',0x1b1c1f,.93),.022,26,true);
    const barrierLine=roundPoly([[-1.38,.4],[-.2,.4],[-.05,.45],[1.5,.45],[1.5,-.3],
      [.98,-.5],[.66,-.98],[-1.38,-.98]],.07);
    const barrier=markLayer(group(door),'Moisture barrier');
    spanUV(cut(barrier,film,barrierLine,.004,.002,0,0,.03),.5,.5);
    edgeLine(barrier,butyl,trace(new T.Shape(),barrierLine).getSpacedPoints(110),.014,1,.03);
    // Grey service plug near the middle and the taped harness run at the upper front.
    turn(barrier,tone('Grey service plug',0x8a8d92,.62),[[0,-.006],[.06,-.006],[.068,.004],[.062,.014],[.04,.02],[0,.022]],-.25,-.05,.034,half,0,32);
    wire(barrier,tape,.012,[[1.45,.3,.04],[1.2,.26,.042],[.9,.33,.045],[.62,.36,.042]],20);

    // ---- Side-impact pressure sensor (manual p.72 shows one in each front door). The spot
    // drawn here, upper front behind the barrier, is approximate. ----
    const sensor=markLayer(group(door,1.2,.13,-.035),'Side-impact sensor, approximate spot');
    box(sensor,sensorBlack,.13,.1,.05,0,0,0,.014);
    box(sensor,sensorBlack,.06,.035,.014,.0,.07,-.012,.006);
    cyl(sensor,zinc,.0173,.012,0,.07,.0,6,half);
    box(sensor,srsYellow,.07,.05,.06,0,-.075,.004,.01);
    box(sensor,srsYellow,.03,.012,.012,0,-.075,.038,.004);
    wire(sensor,tape,.011,[[0,-.1,0],[0,-.15,-.02],[-.04,-.22,-.06],[-.1,-.3,-.1]],16);

    // ---- Trim card: grained black hard trim, soft insert and armrest, orange stitching. ----
    const face0=.08;
    const rearX=y=>-1.791+(.732-y)*.0816, frontX=y=>1.488+(y+.826)*.196;
    const topY=x=>.7795+.0261*x;
    cut(card,trimBlack,contour,.1,.03,0,0,0);
    // Grained hard trim from under the upper lip down to the map pocket opening.
    ring(card,trimBlack,[[rearX(.3)+.03,.3],[frontX(.3)-.03,.3],[frontX(-.5)-.03,-.5],[1.45,-.5],
      [1.33,-.5,1.22,-.6,1.14,-.655],[1.1,-.664,1.03,-.664,.95,-.662],[rearX(-.66)+.03,-.66]],
      [rounded(-.2175,-.3725,.4,.17,.03)],.05,.025,0,0,.135);
    // Upper trim: rolled sill at the glass, broad face, overhanging lower lip. The handle
    // pocket is pressed into it, so the cover behind the lever sits about 2.5 cm deep.
    const upperRun=profile([[.262,.198],[.268,.255],[.29,.285],[.36,.297],[.47,.302],[.58,.297],[.66,.281],
      [.722,.248],[.765,.195],[.792,.13],[.803,.06],[.79,0],[.76,-.03]]);
    const pocketIn=(x,y)=>Math.min(x-(.418+(y-.35)*.56),1.064+(y-.35)*.44-x,y-.347,.572-y);
    const openIn=(x,y)=>Math.min(x-.665,.995-x,y-.43,.535-y);
    spanUV(surface(card,trimBlack,170,56,(u,v,out)=>{
      upperRun.getPoint(v,pt);
      const y0=pt.x, x=rearX(y0)+.025+(frontX(y0)-rearX(y0)-.05)*u;
      const fall=soften(u,0,.03)*soften(u,1,.972);
      const y=y0+(topY(x)-.8)*soften(v,.45,.8), z=face0+(pt.y-face0)*fall;
      const dip=soften(pocketIn(x,y),-.006,.02), deep=soften(openIn(x,y),-.004,.014);
      out.set(x,y,z+(.16-z)*dip-.06*deep);
    }),3.55,.6);
    // Satin spear from the rear of the door into the handle lever.
    surface(card,chrome,64,8,(u,v,out)=>{
      const x=-1.63+u*2.02, tip=soften(u,0,.02), w=2*v-1;
      out.set(x,.423-.042*u+w*.043*(.6+.4*tip),.295+.023*(1-w**6)*tip);
    });
    // Handle: gloss bezel around the pocket, satin lever, black lock knob at its rear.
    const bezel=[[.381,.326],[1.04,.322],[1.07,.322,1.087,.335,1.097,.355],[1.18,.545],
      [1.195,.576,1.175,.598,1.14,.598],[.565,.593],[.53,.593,.51,.58,.497,.556],[.381,.34]];
    const recessLine=[[.418,.347],[1.03,.344],[1.052,.344,1.064,.352,1.071,.366],[1.148,.54],
      [1.156,.562,1.142,.574,1.12,.574],[.575,.57],[.552,.57,.538,.562,.53,.548],[.418,.358]];
    ring(card,piano,bezel,[recessLine],.03,.01,0,0,.312);
    cut(card,chrome,[[.405,.336],[.985,.336],[1.025,.336,1.056,.352,1.076,.388],[1.082,.404],
      [.98,.388,.86,.378,.76,.378],[.66,.378,.58,.4,.5,.41],[.405,.412]],.022,.012,0,0,.323);
    box(card,piano,.09,.13,.19,.535,.49,.245,.035);
    // Soft insert, slightly proud of the band.
    cut(card,softBlack,[[-1.54,.135],[1.09,.135],[1.21,.135,1.3,.07,1.3,-.04],[1.3,-.3],[-1.6,-.3],
      [-1.63,.06],[-1.635,.12,-1.6,.135,-1.54,.135]],.02,.016,0,0,.2);
    // Padded armrest with its pull cup. Profile runs underside to top so faces point out.
    const armRun=profile([[.15,-.56],[.24,-.555],[.33,-.545],[.43,-.525],[.475,-.5],[.498,-.465],[.505,-.42],
      [.505,-.36],[.5,-.325],[.485,-.295],[.45,-.27],[.4,-.255],[.3,-.24],[.2,-.235]]);
    const armX0=-1.66, armX1=.34;
    function armPoint(x,z,y,v,out){
      const taper=soften(x,armX0,armX0+.16)*soften(x,armX1,armX1-.14);
      const cup=soften(x,-.53,-.47)*soften(x,.06,0)*(1-soften(z,.41,.465))*soften(v,.7,.77);
      const k=.35+.65*Math.sqrt(taper), sink=-.018*(x-armX0)/(armX1-armX0);
      return out.set(x,-.4+(y-.2*cup+.4)*k+sink,.2+(z-.2)*taper);
    }
    spanUV(surface(card,softBlack,96,30,(u,v,out)=>{
      armRun.getPoint(v,pt);
      armPoint(armX0+(armX1-armX0)*u,pt.x,pt.y,v,out);
    }),2,.6);
    // Orange double stitching on the armrest's top inboard edge, with its seam between.
    const stitchRows=[[.503,-.345],[.505,-.378]], stitches=[], seam=[], at3=new T.Vector3();
    for(let x=-1.47;x<=.235;x+=.022){
      for(const [z,y] of stitchRows){armPoint(x,z+.003,y,.5,at3);stitches.push([at3.x,at3.y,at3.z,0,0,half]);}
    }
    for(let x=-1.47;x<=.25;x+=.05){armPoint(x,.508,-.3615,.5,at3);seam.push([at3.x,at3.y,at3.z]);}
    place(card,thread,new T.CylinderGeometry(.0038,.0038,.014,6,1),stitches);
    wire(card,seamDark,.003,seam,48);
    // Gloss switch pod sloping up toward the front: window switches, window lock,
    // lock and unlock, round mirror control and the L/R mirror selector.
    const podY=x=>-.229+(x-.29)*.141;
    const pod=group(card,.7,podY(.7),.371);
    pod.rotation.set(-1.12,0,.14,'ZXY');
    const chinX0=.05, chinX1=1.56;
    spanUV(surface(card,trimBlack,64,26,(u,v,out)=>{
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
    cut(card,hole,[[-.52,-.66],[.95,-.664],[1.1,-.668,1.16,-.7,1.17,-.75],[1.17,-.86],[-.52,-.86]],.008,.004,0,0,.092);
    const lipY=x=>x<1.1?-.7-.085*soften(x,-.56,.4)-.005*soften(x,.4,1.1):-.79+.75*(x-1.1)*soften(x,1.1,1.22);
    const binRun=[[.085,0,0],[.23,.03,0],[.315,.1,0],[.347,.3,0],[.352,.7,0],[.348,.92,0],[.338,1,0],
      [.322,1,.004],[.305,1,-.012],[.295,1,-.05]];
    const binX0=-.56, binX1=1.45;
    spanUV(surface(card,trimBlack,90,binRun.length-1,(u,v,out)=>{
      const x=binX0+(binX1-binX0)*u, j=Math.round(v*(binRun.length-1)), [z,f,dy]=binRun[j];
      const top=lipY(x), floor=-1.15+(top-.14+1.15)*soften(x,1.06,1.24);
      const ends=soften(x,binX0,binX0+.07)*soften(x,binX1,binX1-.05);
      const bottle=.035*Math.exp(-(((x-.98)/.13)**2))*soften(f,.05,.3);
      out.set(x,floor+(top-floor)*f+dy,face0+(z+bottle-face0)*ends);
    }),2,1);
    const cupY=lipY(.98);
    sleeve(card,trimBlack,.128,.108,.016,.98,cupY-.026,.213,0,0,36);
    cyl(card,hole,.108,.01,.98,cupY-.09,.213,32);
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
    cut(card,grilleMat,grille,.02,.01,0,0,.118);
    edgeLine(card,trimBlack,trace(new T.Shape(),grille).getSpacedPoints(56),.012,1,.14);

    // ---- Panel back (raw plastic): ribs, handle housing, cable bracket, switch socket, clips. ----
    const back=group(panel);
    // Cream carrier and stiffening ribs, as in the 2019-2024 guide's photos of the panel back.
    // They fade out completely while the cables and connector behind them are shown.
    const carrierMat=ppBack.clone(), carrier=group(back);
    cut(carrier,carrierMat,grow(contour,.985,.985),.01,.004,0,0,.062);
    for(const y of [.2,-.18,-.6])box(carrier,carrierMat,3.1,.022,.036,-.1,y,.05,.008);
    for(const x of [-1.2,-.55,.15])box(carrier,carrierMat,.022,1.3,.036,x,-.25,.05,.008);
    // Black inside-handle housing; the two cables enter its rear end (guide photo 17).
    // It ghosts with the panel, so the cable ends behind it stay visible.
    box(back,housingBlack,.82,.27,.036,.8,.47,.054,.012);
    // Cable bracket at the rear end of the handle housing: two slots, lock cable on top.
    box(panel,housingBlack,.035,.21,.05,.365,.485,.047,.008);
    const slotL=[.365,.535,.047], slotH=[.365,.44,.047];
    const peg=[.5,.535,.036], ball=[.49,.43,.036];
    for(const [x,y] of [[.5,.535],[.49,.43]])box(panel,housingBlack,.05,.042,.024,x,y,.05,.008);
    box(panel,ppBack,.13,.075,.05,.8,-.36,.047,.012);
    const socket=[.8,-.4225,.047];
    // Push clips: a tower on the card back and a fir-tree shank into each door hole.
    for(const [x,y] of clips)box(back,ppBack,.075,.075,.035,x,y,.0545,.01);
    const fir=new T.LatheGeometry([[0,-.006],[.028,-.006],[.028,0],[.016,0],[.016,.006],[.006,.012],[.015,.02],
      [.006,.028],[.013,.036],[.005,.046],[0,.05]].map(([r,h])=>new T.Vector2(r,h)),20);
    place(back,clipNylon,fir,clips.map(([x,y])=>[x,y,.037,-half,0,0]));

    // ---- The two covers and the two fasteners (10 mm hex head with a Phillips recess). ----
    const coverA=group(panel,1.012,.48,Z(.16)+.006);
    cut(coverA,coverMat,roundPoly([[-.392,-.075],[-.027,-.075],[.033,.072],[-.387,.08]],.022),.008,.004,0,0,0);
    const coverB=group(panel,-.032,-.36,Z(.13)+.006);
    cut(coverB,coverMat,roundPoly([[-.338,-.09],[-.003,-.09],[.002,.065],[-.373,.065]],.016),.008,.004,0,0,0);
    for(const [x,y,z] of [[.8,.48,Z(.1)+.001],[-.21,-.37,Z(.08)+.003]])cyl(panel,hole,.026,.004,x,y,z,28,half);
    function fastener(p,x,y,z){
      const f=group(p,x,y,z);
      cyl(f,zinc,.021,.006,0,0,.003,28,half);
      cyl(f,zinc,.0173,.016,0,0,.014,6,half);
      for(const r of [0,half])box(f,seamDark,.017,.0035,.004,0,0,.0215,.001,0,0,r);
      cyl(f,zinc,.0092,.07,0,0,-.035,16,half);
      place(f,zinc,new T.TorusGeometry(.0092,.0017,6,16),Array.from({length:9},(_,i)=>[0,0,-.006-i*.0068]));
      return f;
    }
    const bolt=fastener(panel,.8,.48,Z(.1)+.002);
    const screw=fastener(panel,-.21,-.37,Z(.08)+.004);
    const boltHome=bolt.position.clone(), screwHome=screw.position.clone();

    // ---- Door-side cables (upper: lock, metal peg; lower: handle, metal ball) and the switch
    // harness with its white connector. Routes are examples. ----
    function cord(p,m,r,n=24){
      const g=wire(p,m,r,[[0,0,0],[1,0,0],[2,0,0]],n);
      const geo=g.geometry,{position,normal}=geo.attributes,v=new T.Vector3(),q=new T.Vector3();
      return curve=>{
        const f=curve.computeFrenetFrames(n,false);
        for(let j=0;j<=n;j++){
          curve.getPointAt(j/n,v);
          for(let k=0;k<=12;k++){
            const a=pi*k/6,i=j*13+k;
            q.copy(f.normals[j]).multiplyScalar(-Math.cos(a)).addScaledVector(f.binormals[j],Math.sin(a));
            position.setXYZ(i,v.x+q.x*r,v.y+q.y*r,v.z+q.z*r);normal.setXYZ(i,q.x,q.y,q.z);
          }
        }
        normal.needsUpdate=position.needsUpdate=true;geo.computeBoundingSphere();
      };
    }
    const exitL=new T.Vector3(.2,.33,.04), exitH=new T.Vector3(.17,.28,.04), exitW=new T.Vector3(1.0,-.42,.035);
    box(door,tape,.09,.05,.01,.185,.305,.036,.008,0,0,.3);
    box(door,tape,.06,.03,.012,1.0,-.42,.036,.006);
    const cables=[[exitL,slotL,peg,true],[exitH,slotH,ball,false]].map(([exit,slot,end,isPeg])=>{
      const c={exit,slot:new T.Vector3(...slot),end:new T.Vector3(...end),isPeg,
        outer:cord(door,sheath,.0095,24),inner:cord(door,cableSteel,.0028,8),
        // Grey foam anti-rattle sleeve over the middle of each cable (guide photo 16).
        foam:cord(door,foamGrey,.021,14),
        collar:group(door),fit:group(door),pos:new T.Vector3(),tip:new T.Vector3(),dir:new T.Vector3()};
      cyl(c.collar,collarGrey,.016,.055,0,.0,0,20);
      cyl(c.collar,collarGrey,.022,.008,0,-.012,0,20);
      cyl(c.collar,collarGrey,.022,.008,0,.012,0,20);
      if(isPeg){cyl(c.fit,cableSteel,.0065,.034,0,0,0,14,0,0,half);cyl(c.fit,cableSteel,.009,.006,0,-.012,0,14);}
      else mesh(c.fit,new T.SphereGeometry(.0105,16,12),cableSteel);
      return c;
    });
    const harness=cord(door,tape,.014,28);
    const plug=group(door);
    box(plug,nylonWhite,.085,.05,.045,0,0,0,.008);
    // Blue lock tab on top, as in the guide's photo of this connector.
    box(plug,lockBlue,.028,.012,.026,0,.03,.006,.004);
    place(plug,seamDark,new T.BoxGeometry(.006,.003,.05),[-.03,-.015,0,.015,.03].map(x=>[x,-.026,0]));
    const plugPos=new T.Vector3();

    // ---- Socket and ratchet for the earlier model example. ----
    const ratchet=group(door);
    sleeve(ratchet,chrome,.021,.0175,.07,0,0,.035,half,0,24);
    cyl(ratchet,chrome,.012,.02,0,0,.078,16,half);
    const ext=cyl(ratchet,chrome,.008,.22,0,0,.19,16,half);
    const swing=group(ratchet,0,0,.094);
    cyl(swing,chrome,.034,.03,0,0,0,32,half);
    box(swing,chrome,.38,.042,.022,-.2,0,0,.01);
    box(swing,rubberBlack,.17,.05,.03,-.31,0,0,.014);
    const Yaxis=new T.Vector3(0,1,0);

    // ---- Towel on the floor in front of the door for the removed panel. ----
    const towel=group(door,0,-1.82,1.62);
    box(towel,towelMat,3.9,.03,2.1,0,0,0,.012);
    box(towel,towelMat,3.9,.026,.5,0,.024,-.88,.012);

    // ---- X-ray highlight for the approximate pressure sensor area. ----
    const xray=(color,opacity=.95)=>new T.MeshBasicMaterial({color,transparent:true,opacity,depthTest:false,depthWrite:false,toneMapped:false});
    const ringMat=xray(0xff5a36,.9);
    const sensorRing=group(sensor,0,0,.05);
    mesh(sensorRing,new T.RingGeometry(.15,.172,48),ringMat).renderOrder=24;
    mesh(sensorRing,new T.RingGeometry(.205,.214,48),ringMat).renderOrder=24;

    // Small labels, kept inside the frame and drawn on top.
    function chip(lines){
      if(typeof document==='undefined')return null;
      const c=document.createElement('canvas'),g=c.getContext('2d');
      if(!g)return null;
      const fs=46,pad=22,lh=58,font=`bold ${fs}px Arial, sans-serif`;
      g.font=font;
      const wpx=Math.ceil(Math.max(...lines.map(s=>g.measureText(s.replace(/^!/,'')).width))+2*pad);
      c.width=wpx;c.height=lines.length*lh+2*pad-(lh-fs);
      g.font=font;g.textBaseline='alphabetic';
      const W=c.width,H=c.height,r=18;
      g.fillStyle='rgba(12,16,20,.86)';g.beginPath();g.moveTo(r,0);g.lineTo(W-r,0);g.quadraticCurveTo(W,0,W,r);
      g.lineTo(W,H-r);g.quadraticCurveTo(W,H,W-r,H);g.lineTo(r,H);g.quadraticCurveTo(0,H,0,H-r);
      g.lineTo(0,r);g.quadraticCurveTo(0,0,r,0);g.closePath();g.fill();
      lines.forEach((s,i)=>{const warn=s[0]==='!';g.fillStyle=warn?'#ffd27a':'#f3f5f6';g.fillText(warn?s.slice(1):s,pad,pad+fs*.8+i*lh);});
      const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
      const h=.23*lines.length+.07;
      // A sprite always faces the viewer, so the text never shears as the camera turns.
      const m=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,depthWrite:false,depthTest:false,toneMapped:false}));
      m.scale.set(h*W/H,h,1);root.add(m);
      m.renderOrder=30;m.visible=false;m.userData.size=[h*W/H,h];
      return m;
    }
    const tags={
      example:chip(['Driver door example from 2019–24','!Confirm on your car before removal']),
      ghost:chip(['Side-impact pressure sensor','!Location approximate (PDF p. 72)']),
      check:chip(['Verify both covers and fasteners','!Stop if you cannot verify them']),
      clips:chip(['Check for more fasteners first','!Clip count and locations may vary']),
      cables:chip(['Support the panel. Check both cables.','!Confirm the ends and routing']),
      plug:chip(['Identify the switch plug and its latch','!Leave airbag wiring alone']),
      sensor:chip(['Keep clear of the pressure sensor','!Location approximate (PDF p. 72)']),
      barrier:chip(['Keep the moisture barrier sealed','!Shape may vary']),
      towel:chip(['Rest the panel on a towel'])
    };
    const toRootPt=new T.Vector3();
    function pin(tag,obj,x,y,z,dx,dy,show){
      if(!tag)return;
      tag.visible=show;
      if(!show)return;
      toRootPt.set(x,y,z);
      for(let o=obj;o&&o!==root;o=o.parent){o.updateMatrix();toRootPt.applyMatrix4(o.matrix);}
      const [w,h]=tag.userData.size;
      tag.position.set(Math.max(-3.62+w/2,Math.min(3.62-w/2,toRootPt.x+dx)),
        Math.max(-2.28+h/2,Math.min((tag===tags.example?2.28:1.62)-h/2,toRootPt.y+dy)),toRootPt.z);
    }

    // ---- Ghosting: while the connections behind the panel are shown, the card fades. ----
    const ghosts=new Map(), ghostParts=[];
    for(const part of [card,back])part.traverse(o=>{
      if(!o.isMesh)return;
      const solid=o.material;
      if(!ghosts.has(solid)){const g=solid.clone();g.transparent=true;g.depthWrite=false;ghosts.set(solid,g);}
      ghostParts.push([o,solid,ghosts.get(solid),!solid.transparent]);
    });

    // ---- Timeline. Guided progress p is seconds over the voice length. The spoken lines
    // start at p = 0, .18, .424, .619 and .829 (voice/timing.json), and the beats below sit
    // inside the sentences measured from the voice file. ----
    const S={};
    function steps(k){
      S.aOut=soften(k,.29,.325);
      S.bOut=soften(k,.345,.38);
      S.bolt=soften(k,.425,.46);S.boltAway=soften(k,.46,.475);
      S.screw=soften(k,.49,.52);S.screwAway=soften(k,.52,.533);
      S.bottom=soften(k,.548,.57);S.sides=soften(k,.572,.606);
      S.tilt=soften(k,.62,.65);
      S.collars=soften(k,.67,.688);S.ends=soften(k,.69,.715);
      S.plug=soften(k,.735,.765);S.free=soften(k,.77,.8);
      S.aside=soften(k,.8,.84);
    }
    const V0=[1.3,0,.24,0,0,0], V1=[2.6,.25,.02,.25,0,.5], V2=[2.95,.28,.0,.25,0,.38],
      V3=[1.26,0,.06,0,.5,0], V4=[3.2,.35,.4,.3,-.42,.55], V4b=[3.0,.85,-.4,.25,-.25,.45], V5=[.9,0,-.55,.72,-.16,.3];
    const view=[0,0,0,0,0,0], aim=new T.Vector3();
    function frame(v){
      stage.scale.setScalar(v[0]);
      stage.rotation.set(v[5],v[4],0);
      aim.set(v[1],v[2],v[3]).multiplyScalar(v[0]).applyEuler(stage.rotation).negate();
      stage.position.copy(aim);
    }
    const panelPt=(p,out)=>out.copy(p).applyMatrix4(panel.matrix).applyMatrix4(rig.matrix);
    const tmpA=new T.Vector3(), tmpB=new T.Vector3(), tmpC=new T.Vector3();
    const restL=new T.Vector3(.3,.38,.15), restH=new T.Vector3(.26,.31,.14), restPlug=new T.Vector3(1.0,-.6,.16);
    let cur=0;
    locate=i=>{
      if(i===1)return cur<.33?at(panel,'Check the handle recess',.82,.48,Z(.16)):at(panel,'Check the pull cup',-.21,-.36,Z(.13));
      if(i===2)return cur<.475?at(panel,'Example handle bolt',.8,.48,Z(.16)):cur<.535?at(panel,'Example pull-cup screw',-.21,-.36,Z(.13))
        :at(panel,'Check for remaining fasteners',-.45,-1.14,.05);
      return cur<.725?at(panel,'Example cable ends',.43,.48,.05):at(panel,'Confirm the switch connector',.8,-.36,.03);
    };
    pose=(q,t,study)=>{
      const k=study?.2+.66*q:t;
      cur=k;steps(k);
      if(study){for(let i=0;i<6;i++)view[i]=V0[i]+(V5[i]-V0[i])*soften(q,.55,.95);}
      else{
        for(let i=0;i<6;i++)view[i]=V0[i];
        for(const [W,a,b] of [[V1,.235,.27],[V2,.40,.415],[V3,.525,.548],[V4,.62,.655],[V4b,.716,.734],[V5,.79,.835]]){
          const w=soften(t,a,b);for(let i=0;i<6;i++)view[i]+=(W[i]-view[i])*w;
        }
      }
      frame(view);

      // Separate the two example covers without showing a release edge or tool.
      const fadeCover=a=>Math.max(.001,1-soften(a,.55,1));
      coverA.position.z=Z(.16)+.006+.15*S.aOut;
      coverA.scale.setScalar(fadeCover(S.aOut));
      coverB.position.z=Z(.13)+.006+.15*S.bOut;
      coverB.scale.setScalar(fadeCover(S.bOut));
      // Bolt and screw back out about three turns, then leave with the socket.
      const fade=a=>Math.max(.001,1-soften(a,.4,1));
      bolt.position.copy(boltHome);bolt.position.z+=.07*S.bolt+.4*S.boltAway;
      bolt.rotation.set(0,0,S.bolt*6*pi);bolt.scale.setScalar(fade(S.boltAway));
      screw.position.copy(screwHome);screw.position.z+=.07*S.screw+.4*S.screwAway;
      screw.rotation.set(0,0,S.screw*6*pi);screw.scale.setScalar(fade(S.screwAway));

      // Panel: bottom clips, side clips, then the top tilts toward you off the window ledge,
      // and finally it lies face down on the towel.
      const lean=.0248*S.bottom*(1-S.tilt), out=2.02*.0248*S.bottom+.035*S.sides+.1*S.tilt;
      const tiltRx=.2*S.tilt, ax=-.15, ay=-1.36, az=.62;
      const y0=-1.22+.05*S.tilt, z0=.07+out, move=soften(S.aside,0,.8), turnDown=soften(S.aside,.25,1);
      rig.position.set(ax*move,y0+(ay-y0)*move+.35*Math.sin(pi*S.aside),z0+(az-z0)*move+.25*Math.sin(pi*S.aside));
      rig.rotation.set(-lean+tiltRx+(half-tiltRx+lean)*turnDown,0,0);
      rig.updateMatrix();panel.updateMatrix();
      towel.visible=study?q>.9:k>.815;

      // Cables and connector follow the panel until released, then rest at the door.
      for(const c of cables){
        tmpA.copy(c.slot);tmpA.z-=.045*S.collars;tmpA.x-=.02*S.collars;panelPt(tmpA,c.pos);
        tmpB.copy(c.end);tmpB.z-=.04*S.ends;panelPt(tmpB,c.tip);
        const rest=c.isPeg?restL:restH;
        c.pos.lerp(rest,S.free);
        tmpC.set(.1,c.isPeg?-.02:-.05,0).add(rest);
        c.tip.lerp(tmpC,S.free);
        c.dir.copy(c.tip).sub(c.pos).normalize();
        const run=new T.CatmullRomCurve3([c.exit.clone(),c.exit.clone().add(tmpA.set(.02,-.06,.05)),
          c.pos.clone().addScaledVector(c.dir,-.05),c.pos.clone()]);
        c.outer(run);
        c.foam(new T.CatmullRomCurve3([.2,.36,.52,.68].map(u=>run.getPointAt(u))));
        c.inner(new T.LineCurve3(c.pos.clone(),c.tip.clone()));
        c.collar.position.copy(c.pos);c.collar.quaternion.setFromUnitVectors(Yaxis,c.dir);
        c.fit.position.copy(c.tip);c.fit.quaternion.setFromUnitVectors(Yaxis,c.dir);
      }
      tmpA.set(socket[0],socket[1]-.07*S.plug,socket[2]-.02*S.plug);panelPt(tmpA,plugPos);
      plugPos.lerp(restPlug,S.free);
      plug.position.copy(plugPos);plug.rotation.set(rig.rotation.x*(1-S.free),0,0);
      harness(new T.CatmullRomCurve3([exitW.clone(),exitW.clone().add(tmpC.set(-.05,-.06,.03)),
        plugPos.clone().add(tmpC.set(0,-.08,.0)),plugPos.clone().add(tmpC.set(0,-.025,0))]));
      // Illustrate the older fastener example without indicating a pry point.
      const tools=!study;
      const rA=inspectDuring(k,.41,.425,.46,.475), rB=inspectDuring(k,.475,.49,.52,.533);
      ratchet.visible=tools&&(rA>.001||rB>.001);
      const onScrew=rB>rA;
      ext.visible=onScrew;
      swing.position.z=onScrew?.31:.094;
      ratchet.position.copy(onScrew?screw.position:bolt.position).add(tmpA.set(0,0,.006+.5*(1-(onScrew?rB:rA))));
      swing.rotation.set(0,0,.5+.35*Math.sin((onScrew?S.screw:S.bolt)*pi*8));
      // The pressure sensor is a caution, never a locator or an access point.
      const ghostLine=study?0:inspectDuring(k,.012,.035,.16,.178);
      const stop=study?soften(q,.8,.95):soften(k,.83,.86);
      const ringOn=Math.max(ghostLine,stop);
      sensorRing.visible=ringOn>.002;
      ringMat.opacity=ringOn*(.62+.3*Math.sin(k*90));
      const see=inspectDuring(k,.64,.66,.77,.79);
      for(const [o,solid,ghost,opaque] of ghostParts){
        o.material=see>.002?ghost:solid;
        if(see>.002)ghost.opacity=solid.opacity*(1-(solid===carrierMat?1:.8)*see);
        if(opaque)o.castShadow=see<.5;
      }
      pin(tags.ghost,sensor,0,0,0,-1.25,.55,ghostLine>.5);
      // Reserve the top band for a warning in both guided and inspection views.
      pin(tags.example,root,0,2,0,0,0,true);
      pin(tags.check,panel,0,-.8,.05,0,-.5,k>=.18&&k<.535);
      pin(tags.clips,panel,-.45,-1.14,.05,.2,-.55,k>=.535&&k<.62);
      pin(tags.cables,panel,.37,.49,.05,-1.25,.55,see>.5&&k<.728);
      pin(tags.plug,panel,.8,-.36,.03,-.2,-.6,see>.5&&k>=.728);
      pin(tags.sensor,sensor,0,0,0,-.4,.85,stop>.5);
      pin(tags.barrier,barrier,-.6,-.3,.03,-.9,.15,stop>.5);
      pin(tags.towel,towel,-.8,0,.6,-.6,.25,study?q>.95:k>.84);
    };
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
        return new T.Vector3(x,cy+(b.y-cy)*s,zr-.12-2.7*d*(.8+.2*soften(x,-1.6,1.1)));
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
    // ---- Front door, upper front corner (driver side), built around the mirror. ----
    // Door frame: x inboard from the outer skin, y up from the belt line, z rearward
    // from the window's front edge. Proportions follow the owner's side photos: a black
    // corner ahead of the glass, the base low on the skin under it, a chrome belt
    // molding from the glass front edge back. The inside corner trim and its lamp
    // follow MAN p.311 (figure) and the parts catalog "Corner Cover, with blind spot warning".
    const door=markLayer(group(shell,2.15,-.5,.03),'Front door, upper front corner');
    const upper=group(door,0,0,0,0,0,-.18);
    // Outer skin below the belt, front edge to the door's rear edge: a gentle outward bow,
    // a soft crease and rolled edges.
    surface(door,paint,72,26,(u,v,o)=>{
      const z=-4.45+7.25*u, y=-1.6+1.6*v;
      let x=-.15*(1-(1+y/1.25)**2)-.05*soften(-y,.9,.97);
      x+=.24*soften(-z,4.2,4.45)+.14*soften(z,2.62,2.8)+.14*soften(-y,1.48,1.6);
      o.set(x,y,z);
    });
    // Belt: chrome molding from the window's front edge back to the door's rear edge,
    // rubber lips both sides.
    box(door,chrome,.075,.09,2.75,-.035,-.02,1.375,.035);
    box(door,rubberBlack,.05,.07,2.75,.075,.06,1.375,.02);
    box(door,rubberBlack,.06,.08,2.75,.18,.04,1.375,.02);
    // Cabin side below the belt: the door panel's padded top and upper band.
    box(door,softBlack,.66,.3,7.25,.66,-.16,-.825,.13);
    box(door,softBlack,.08,1.2,7.25,.95,-.9,-.825,.035);
    // Above the belt everything leans in. The glass front edge runs in a rubber channel.
    side(upper,windowGlass,[[0,-.35],[2.62,-.35],[2.62,2.64,.18],[.68,2.55],[0,2.2]],.1,.15,.004,.02);
    // Glass run under the upper frame, the frame itself, and the gloss black sash trim
    // that closes the door's rear edge.
    wire(upper,rubberBlack,.05,[[.125,2.58,.6],[.125,2.62,1.6],[.125,2.67,2.62]],24);
    box(upper,paint,.3,.2,2.15,.14,2.8,1.55,.08);
    side(upper,piano,[[2.58,-.32],[2.84,-.32],[2.84,2.88,.07],[2.58,2.88,.07]],-.02,.22,.012,.04);
    box(upper,rubberBlack,.26,2.3,.12,.125,1.03,-.05,.04);
    // Gloss black outer corner ahead of the glass, and the door frame above it.
    side(upper,piano,[[-.12,.02],[-.12,2.1,.18],[-4.3,.1,.12],[-4.32,.02,.05]],0,.1,.012,.06);
    box(upper,paint,.36,.24,5.27,.14,1.43,-1.9,.1,-.464,0,0);
    wire(upper,rubberBlack,.065,[[.42,.1,-4.3],[.42,1.35,-1.8],[.42,2.52,.55]],40);
    // Inside corner trim (the "corner cover"), domed toward the cabin.
    const coverPts=[[-.16,.04],[-.16,1.98,.2],[-4.05,.16,.14],[-4.1,.04,.06]];
    side(upper,trimBlack,coverPts,.46,.6,.02,.08);
    const coverRing=rounded(coverPts,.08).getSpacedPoints(120).slice(0,-1);
    const zc=coverRing.reduce((s,q)=>s+q.x,0)/coverRing.length, yc=coverRing.reduce((s,q)=>s+q.y,0)/coverRing.length;
    const domeMat=trimBlack.clone();domeMat.side=T.DoubleSide;
    surface(upper,domeMat,coverRing.length,10,(u,v,o)=>{
      const q=coverRing[Math.round(u*coverRing.length)%coverRing.length], k=.97*v;
      o.set(.6+.07*(1-v*v),yc+(q.y-yc)*k,zc+(q.x-zc)*k);
    },true);
    // Side blind spot indicator in the corner trim, angled toward the driver (p.311).
    const lamp=group(upper,.66,.78,-2.25,0,half-.45,-.12);
    const lampLens=amberLens.clone();lampLens.emissive.setHex(0xff8a1a);lampLens.emissiveIntensity=.12;
    plate(lamp,trimBlack,[[-.24,-.16],[.24,-.16],[.24,.16],[-.24,.16]],.1,.016,.11,0,0,-.03);
    plate(lamp,softBlack,[[-.21,-.135],[.21,-.135],[.21,.135],[-.21,.135]],.05,.01,.1,0,0,.03);
    plate(lamp,lampLens,[[-.17,-.105],[.17,-.105],[.17,.105],[-.17,.105]],.024,.005,.07,0,0,.06);
    const lampArt=printed(256,160,(g,w,h)=>{
      g.beginPath();
      if(g.roundRect)g.roundRect(6,6,w-12,h-12,34);else g.rect(6,6,w-12,h-12);
      const glow=g.createLinearGradient(0,0,0,h);
      glow.addColorStop(0,'#ffcf7a');glow.addColorStop(.5,'#f29a32');glow.addColorStop(1,'#c9661a');
      g.fillStyle=glow;g.fill();
      g.lineWidth=7;g.strokeStyle='#5a2a08';g.stroke();
      blindSpotIcon(g,w*.43,h*.52,h*.62,'#2e1503');
    });
    const iconMat=decalMaterial(lampArt,.35);
    if(iconMat){iconMat.emissive=new T.Color(0xffffff);iconMat.emissiveMap=lampArt;iconMat.emissiveIntensity=0;}
    decals(lamp,iconMat,[[0,0,.0785,.34,.21,0,0,1,1,0]]);
    // Base on the skin under the corner, a thin gasket line, the fold joint and the arm.
    const foot=[[-1.05,-.08,.14],[-2.3,-.08,.12],[-2.38,-.62,.2],[-1.95,-.92,.2],[-1.12,-.86,.16]];
    side(door,seamShade,foot.map(([z,y,k])=>[-1.71+(z+1.71)*1.04,-.5+(y+.5)*1.06,k]),-.12,.01,.006,.16);
    side(door,piano,foot,-.36,0,.06,.17);
    sleeve(door,seamShade,.235,.19,.025,-.37,-.45,-1.75,0,half,32);
    const armA=new T.Vector3(-.36,-.45,-1.75), armB=new T.Vector3(-.62,-.38,-1.66), armC=new T.Vector3(-1.02,-.3,-1.45);
    surface(door,piano,28,14,(u,v,o)=>{
      const a=u*2*pi,c=Math.cos(a),s=Math.sin(a),w=1-v;
      o.set(0,0,0).addScaledVector(armA,w*w).addScaledVector(armB,2*w*v).addScaledVector(armC,v*v);
      o.y+=(.21-.02*v)*Math.sign(s)*Math.abs(s)**.6;
      o.z+=(.16+.03*v)*Math.sign(c)*Math.abs(c)**.6;
    },true);
    // Wire path, drawn see-through: motor, arm, base, through the skin to a plug behind
    // the corner trim, then down into the door. Route and plug spot are examples.
    const xrayMat=new T.MeshBasicMaterial({name:'Detail · wire path',color:0x8fe8ff,transparent:true,opacity:0,
      depthTest:false,depthWrite:false,toneMapped:false});
    const route=group(door);
    wire(route,xrayMat,.024,[[-1.11,-.36,.1],[-1.02,-.32,-.6],[-.92,-.3,-1.3],[-.6,-.4,-1.65],[-.3,-.45,-1.75],
      [0,-.45,-1.78],[.22,-.3,-1.84],[.3,.08,-1.92],[.34,.26,-1.98]],90).renderOrder=24;
    box(route,xrayMat,.12,.17,.24,.35,.36,-2.0,.025).renderOrder=24;
    box(route,xrayMat,.07,.05,.1,.35,.47,-2.0,.012).renderOrder=24;
    wire(route,xrayMat,.03,[[.35,.27,-2.0],[.4,-.2,-1.7],[.42,-1.4,-1.1]],30).renderOrder=24;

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

    // Small labels, kept inside the frame and drawn on top.
    function chip(lines){
      if(typeof document==='undefined')return null;
      const c=document.createElement('canvas'),g=c.getContext('2d');
      if(!g)return null;
      const fs=46,pad=22,lh=58,font=`bold ${fs}px Arial, sans-serif`;
      g.font=font;
      const wpx=Math.ceil(Math.max(...lines.map(s=>g.measureText(s.replace(/^!/,'')).width))+2*pad);
      c.width=wpx;c.height=lines.length*lh+2*pad-(lh-fs);
      g.font=font;g.textBaseline='alphabetic';
      const W=c.width,H=c.height,r=18;
      g.fillStyle='rgba(12,16,20,.86)';g.beginPath();g.moveTo(r,0);g.lineTo(W-r,0);g.quadraticCurveTo(W,0,W,r);
      g.lineTo(W,H-r);g.quadraticCurveTo(W,H,W-r,H);g.lineTo(r,H);g.quadraticCurveTo(0,H,0,H-r);
      g.lineTo(0,r);g.quadraticCurveTo(0,0,r,0);g.closePath();g.fill();
      lines.forEach((s,i)=>{const warn=s[0]==='!';g.fillStyle=warn?'#ffd27a':'#f3f5f6';g.fillText(warn?s.slice(1):s,pad,pad+fs*.8+i*lh);});
      const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
      const h=.23*lines.length+.07;
      // A sprite always faces the viewer, so the text never shears as the camera turns.
      const m=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,depthWrite:false,depthTest:false,toneMapped:false}));
      m.scale.set(h*W/H,h,1);root.add(m);
      m.renderOrder=30;m.visible=false;m.userData.size=[h*W/H,h];
      return m;
    }
    const tags={
      base:chip(['Mirror base and arm on the door skin','!Wire path and plug spot: confirm on your car']),
      lamp:chip(['Blind-spot lamp in the inside corner','Nissan manual, p. 301 (PDF 311)','!Confirm the trim on your car']),
      room:chip(['Example only. Check clearance.','Glass, motor, pivot, wiring, heater if fitted','!Confirm on your car. Never force the glass.']),
      loose:chip(['Loose camera sample, no mount shown']),
      slack:chip(['Photograph wire position and slack','!Wire path: confirm on your car']),
      stop:chip(['No access, room or valid template?','Leave the glass and housing intact','!Never drill from this sketch'])
    };
    const toRootPt=new T.Vector3();
    function pin(tag,obj,x,y,z,dx,dy,show){
      if(!tag)return;
      tag.visible=show;
      if(!show)return;
      toRootPt.set(x,y,z);
      for(let o=obj;o&&o!==root;o=o.parent){o.updateMatrix();toRootPt.applyMatrix4(o.matrix);}
      const [w,h]=tag.userData.size;
      tag.position.set(Math.max(-3.62+w/2,Math.min(3.62-w/2,toRootPt.x+dx)),
        Math.max(-2.28+h/2,Math.min(2.28-h/2,toRootPt.y+dy)),toRootPt.z);
    }

    // ---- Views [scale, centre x,y,z, yaw, pitch] and timeline. p is seconds over the
    // voice length; each beat sits inside the sentence that names it, measured from the
    // voice file: base and wiring .165-.238, the inside lamp .252-.331, room for the
    // glass .34-.426, never force .438-.464, fixture and lead .473-.568, position and
    // slack .578-.614, restore wiring .624-.693, the other door .746-.832, stop .84 on. ----
    const V0=[.9,1.2,-.1,-1.5,2.0,.1], V1=[1.3,1.7,-.5,-2.0,1.85,.05], V2=[1.12,2.55,.42,-2.05,-.95,.22],
      V3=[.62,.3,.12,-.3,-.12,.04], V4=[1.15,1.6,-.45,-1.9,2.0,.1], V5=[.85,1.2,-.1,-1.5,2.25,.14];
    const view=[0,0,0,0,0,0], aim=new T.Vector3();
    function frame(v){
      stage.scale.setScalar(v[0]);
      stage.rotation.set(v[5],v[4],0);
      aim.set(v[1],v[2],v[3]).multiplyScalar(v[0]).applyEuler(stage.rotation).negate();
      stage.position.copy(aim);
    }
    let cur=0;
    // The focus mark follows what the voice is naming at that moment.
    locate=i=>{
      if(!(i>=1&&i<=3))return null;
      if(cur<.245)return at(door,'Mirror base · confirm wire entry',-.3,-.45,-1.75);
      if(cur<.335)return at(lamp,'Blind-spot lamp',0,0,.08);
      if(cur<.575)return at(shell,'Glass, motor and pivot',0,.05,.25);
      return at(door,'Example slack · verify the route',-.3,-.45,-1.75);
    };
    pose=(q,t,study)=>{
      cur=study?0:t;
      if(study){
        const w=soften(q,.05,.4);
        for(let i=0;i<6;i++)view[i]=V0[i]+(V3[i]-V0[i])*w;
      }else{
        for(let i=0;i<6;i++)view[i]=V0[i];
        for(const [W,a,b] of [[V1,.148,.178],[V2,.236,.264],[V3,.336,.37],[V4,.566,.594],[V5,.712,.76]]){
          const w=soften(t,a,b);for(let i=0;i<6;i++)view[i]+=(W[i]-view[i])*w;
        }
      }
      frame(view);
      const split=study?soften(q,.3,.75):inspectDuring(t,.35,.4,.556,.598);
      const backing=study?soften(q,.38,.85):inspectDuring(t,.362,.41,.548,.59);
      const adjust=study?soften(q,.6,.95):inspectDuring(t,.496,.52,.54,.564);
      const loose=study?soften(q,.5,.7):inspectDuring(t,.462,.49,.556,.585);
      const wireOn=study?1-soften(q,.15,.3):Math.max(inspectDuring(t,.165,.185,.238,.25),inspectDuring(t,.578,.598,.69,.71));
      const lampOn=study?0:inspectDuring(t,.254,.274,.33,.345);
      // Layers come apart only to show what needs room; the housing stays on the door.
      shell.position.set(1.6*backing,.273,-.428);
      glassPart.position.set(-1.9*split,.269+.12*split,.019+1.0*split);
      glassPart.rotation.set(.197*adjust,.3*split,-.02*split);
      back.position.set(-.13*split,.269+.04*backing,-.01+.3*backing);
      back.rotation.set(0,-.35*backing,0);
      cam.position.set(-2.684-.164*split,-1.447+.21*adjust,.342);
      cam.rotation.set(.037-.466*adjust,.137+.292*adjust,0);
      cam.scale.setScalar(.812*Math.max(.001,loose));
      cam.visible=loose>.002;
      xrayMat.opacity=.92*wireOn;
      route.visible=wireOn>.002;
      lampLens.emissiveIntensity=.12+2.3*lampOn;
      if(iconMat)iconMat.emissiveIntensity=1.05*lampOn;
      pin(tags.base,door,-.3,-.45,-1.75,-.4,-.75,route.visible&&(study||t<.5));
      pin(tags.lamp,lamp,0,0,0,-.2,.85,!study&&t>.262&&t<.336);
      pin(tags.room,shell,0,1.1,0,-.3,.75,split>.002);
      pin(tags.loose,cam,0,0,0,.6,-.55,cam.visible);
      pin(tags.slack,door,-.3,-.45,-1.75,-.3,-.75,!study&&route.visible&&t>=.5);
      pin(tags.stop,door,-.3,.5,-1.0,-.5,1.2,!study&&t>.845);
    };
  } else if (id==='rear') {
    // v26 rear: the owner's black 2025 Altima SR, built in metres (S model units per metre).
    // The rear face is scaled from the owner's photos (kept private, never in the site)
    // with the 12 x 6 in plate as the ruler. Factory camera just above the plate
    // (owner's manual p.227), glow-in-the-dark release inside the lid (p.213), two corner
    // radars behind the bumper corners (p.331), sonar spots on the bumper only if fitted
    // (p.424). Gooseneck hinges with torsion bars (Nissan parts catalog, trunk lid page).
    // Liner clip count, plate-lamp spots and the hinge side used by the lid harness are not
    // confirmed: the scene says so. The mount and the cable loop are examples only.
    const S=2.6;
    const car=group(stage,0,0,.4*S);car.scale.setScalar(S);  // the trunk's centre sits on the stage origin
    // ---- Plan of the rear face: a gentle bow that wraps round the corners to the sides ----
    const X0=.832,R0=.105,A0=.07/(X0*X0),T0=Math.atan(2*A0*X0),sT0=Math.sin(T0),cT0=Math.cos(T0);
    const pl={x:0,z:0,nx:0,nz:1};
    function plan(x){
      const s=x<0?-1:1,u=Math.abs(x);
      if(u<=X0){const k=2*A0*u,l=Math.hypot(k,1);pl.x=x;pl.z=-A0*u*u;pl.nx=s*k/l;pl.nz=1/l;}
      else{const a=T0+(u-X0)/R0;pl.x=s*(X0+R0*(Math.sin(a)-sT0));pl.z=-A0*X0*X0-R0*(cT0-Math.cos(a));pl.nx=s*Math.sin(a);pl.nz=Math.cos(a);}
      return pl;
    }
    // Section: upright plate area, an overhang above the plate (camera and plate lamps sit
    // under it), the upper face leaning in to the lip; the bumper bulges below the lid line
    // and tucks under at the diffuser.
    const prof=y=>y>.085?.035*soften(y,.085,.15)-.16*Math.max(0,y-.15):y<-.21?.055*soften(-y,.21,.30)-.075*soften(-y,.50,.64):0;
    const onFace=v=>{plan(v.x);const z=v.z+prof(v.y);return v.set(pl.x+pl.nx*z,v.y,pl.z+pl.nz*z);};
    const face=(x,y,z,o=new T.Vector3())=>onFace(o.set(x,y,z));
    const yawAt=x=>{plan(x);return Math.atan2(pl.nx,pl.nz);};
    const tiltAt=y=>Math.atan((prof(y+.002)-prof(y-.002))/.004);
    const jac=new T.Matrix3(),b0=new T.Vector3(),nv=new T.Vector3(),h1=new T.Vector3(),h2=new T.Vector3();
    const axes=[new T.Vector3(),new T.Vector3(),new T.Vector3()];
    function warp(geo,move=onFace){
      const P=geo.attributes.position,N=geo.attributes.normal,e=.0004;
      for(let i=0;i<P.count;i++){
        b0.fromBufferAttribute(P,i);
        for(let k=0;k<3;k++){
          h1.copy(b0);h1.setComponent(k,b0.getComponent(k)+e);move(h1);
          h2.copy(b0);h2.setComponent(k,b0.getComponent(k)-e);move(h2);
          axes[k].subVectors(h1,h2).multiplyScalar(.5/e);
        }
        jac.set(axes[0].x,axes[1].x,axes[2].x,axes[0].y,axes[1].y,axes[2].y,axes[0].z,axes[1].z,axes[2].z).invert().transpose();
        nv.fromBufferAttribute(N,i).applyMatrix3(jac).normalize();
        N.setXYZ(i,nv.x,nv.y,nv.z);
        move(b0);P.setXYZ(i,b0.x,b0.y,b0.z);
      }
      geo.computeBoundingSphere();
      return geo;
    }
    function refine(src,L){
      const g=src.index?src.toNonIndexed():src,keys=Object.keys(g.attributes);
      const size=keys.map(k=>g.attributes[k].itemSize),ip=keys.indexOf('position'),L2=L*L;
      let arr=keys.map(k=>Array.from(g.attributes[k].array));
      for(let pass=0;pass<12;pass++){
        const n=arr[ip].length/9,out=arr.map(()=>[]);let split=false;
        const vtx=(t,c)=>arr.map((a,j)=>a.slice((3*t+c)*size[j],(3*t+c+1)*size[j]));
        const mid=(A,B)=>A.map((a,j)=>a.map((v,k)=>(v+B[j][k])/2));
        const push=(...V)=>{for(const v of V)v.forEach((x,j)=>{for(const c of x)out[j].push(c);});};
        for(let t=0;t<n;t++){
          const V=[vtx(t,0),vtx(t,1),vtx(t,2)];
          const long=[0,1,2].map(e=>{const a=V[e][ip],b=V[(e+1)%3][ip];return (a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2>L2;});
          const k=long.filter(Boolean).length;
          if(!k){push(...V);continue;}
          split=true;
          const M=[0,1,2].map(e=>long[e]?mid(V[e],V[(e+1)%3]):null);
          if(k===3)push(V[0],M[0],M[2],M[0],V[1],M[1],M[2],M[1],V[2],M[0],M[1],M[2]);
          else if(k===1){const e=long.indexOf(true);push(V[e],M[e],V[(e+2)%3],M[e],V[(e+1)%3],V[(e+2)%3]);}
          else{const s=long.indexOf(false),a=V[s],b=V[(s+1)%3],c=V[(s+2)%3],mb=M[(s+1)%3],mc=M[(s+2)%3];push(mb,c,mc,a,b,mb,a,mb,mc);}
        }
        arr=out;if(!split)break;
      }
      const geo=new T.BufferGeometry();
      keys.forEach((k,j)=>geo.setAttribute(k,new T.Float32BufferAttribute(arr[j],size[j])));
      return geo;
    }
    const shapeOf=(pts,Kind=T.Shape)=>{const s=new Kind();s.moveTo(...pts[0]);for(const q of pts.slice(1))s.lineTo(...q);s.closePath();return s;};
    function rounded(corners,cuts,steps=5){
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
    const flipX=pts=>pts.map(([x,y])=>[-x,y]).reverse();
    function skin(p,m,outline,holes,depth,bevel,z,L=.03){
      const s=shapeOf(outline);for(const h of holes)s.holes.push(shapeOf(h,T.Path));
      const g=new T.ExtrudeGeometry(s,{depth,bevelEnabled:bevel>0,bevelSegments:3,bevelSize:bevel,bevelThickness:bevel,curveSegments:4});
      g.translate(0,0,z-depth);
      return mesh(p,warp(refine(g,L)),m);
    }
    // A flat badge or mark placed on the curved face, square to it.
    function onto(p,x,y,z=.0055){const g=group(p);face(x,y,z,g.position);g.rotation.set(tiltAt(y),yawAt(x),0,'YXZ');return g;}
    // ---- Finishes ----
    const eCoat=tone('Black e-coat steel',0x1d1f23,.48,.42);
    const zinc=tone('Zinc plate',0xaeb2ab,.36,.82);
    const springSteel=tone('Black spring steel',0x26292d,.42,.6);
    const armCoat=tone('Black hinge steel',0x2c2f34,.42,.5);
    const deep=tone('Black recess',0x0e0f11,.8,.02);
    const radome=tone('Radar cover',0x24272b,.42,.05);
    const redDeep=tone('Tail lamp red',0x8a1019,.2,.3,0x2a0004);
    const satinBlack=tone('Satin black diffuser',0x16171a,.5,.08);
    const linerBoard=grain(tone('Lid liner board',0x1e1f22,.9),.02,26,true);
    const clipBlack=tone('Push clip',0x0f1012,.45,.05);
    const plateWhite=tone('Blank plate',0xe8ebec,.48,.05);
    const screwBrass=tone('Plate screw',0xa8955f,.34,.82);
    const lensGlass=new T.MeshPhysicalMaterial({name:'Car · lamp lens',color:0x000000,roughness:.05,metalness:0,
      clearcoat:1,clearcoatRoughness:.03,transparent:true,blending:T.AdditiveBlending,depthWrite:false});
    const plateLight=new T.MeshStandardMaterial({name:'Car · plate lamp lens',color:0xf3f1ea,emissive:0xfff1d8,emissiveIntensity:.15,roughness:.2});
    const glow=new T.MeshStandardMaterial({name:'Car · glow-in-the-dark release',color:0xe1f4d2,emissive:0x93c47f,emissiveIntensity:.6,roughness:.55});
    const ringMat=new T.MeshStandardMaterial({name:'Car · clip marker',color:0x0f8f7d,emissive:0x1fd8bd,emissiveIntensity:1.2,roughness:.4,transparent:true,depthWrite:false});
    const fitMark=new T.MeshStandardMaterial({name:'Car · if-fitted marker',color:0xc77a2a,emissive:0xd9822b,emissiveIntensity:.9,roughness:.4,transparent:true,depthWrite:false});
    const coated=tone('Example parts (proposal colour)',0x2fa597,.42,.1);
    coated.emissive=new T.Color(0x0b3a34);
    const honey=printed(512,512,(g,w,h)=>{
      g.fillStyle='#0b0c0e';g.fillRect(0,0,w,h);
      g.strokeStyle='#2c2f35';g.lineWidth=6;g.lineJoin='round';
      const r=16,dx=r*1.5,dy=r*Math.sqrt(3);
      for(let i=-1;i<w/dx+1;i++)for(let j=-1;j<h/dy+1;j++){
        const cx=i*dx,cy=j*dy+(i&1?dy/2:0);
        g.beginPath();
        for(let k=0;k<6;k++)g[k?'lineTo':'moveTo'](cx+r*Math.cos(k*pi/3),cy+r*Math.sin(k*pi/3));
        g.closePath();g.stroke();
      }
    });
    if(honey){honey.wrapS=honey.wrapT=T.RepeatWrapping;honey.repeat.set(4,3);}
    const honeyMat=new T.MeshStandardMaterial({name:'Car · diffuser texture',map:honey,color:honey?0xffffff:0x16181b,roughness:.6,metalness:.05});
    // Badge lettering stretched to the badge's measured width and letter height.
    function badgeText(p,str,fill,edge,font,x,y,width,height){
      const wide=width/height>5,cw=wide?1024:512,ch=256,W=width/.92,H=W*ch/cw;
      const px=parseFloat(font.match(/(\d+)px/)[1]);
      const tex=printed(cw,ch,(g,w,h)=>{
        g.clearRect(0,0,w,h);g.font=font;g.textAlign='center';g.textBaseline='alphabetic';g.lineJoin='round';
        const kx=.92*w/(g.measureText(str).width||1),ky=(height/H*h)/(.72*px);
        g.translate(w/2,h/2+.36*px*ky);g.scale(kx,ky);
        g.lineWidth=8/Math.min(kx,ky);g.strokeStyle=edge;g.strokeText(str,0,0);g.fillStyle=fill;g.fillText(str,0,0);
      });
      return decals(onto(p,x,y),decalMaterial(tex,.3,.6),[[0,0,0,W,H,0,0,1,1]]);
    }

    // ================= Trunk lid (moves about the hinge axis) =================
    const pivot=group(car,0,.10,-.62);
    const lid=group(pivot,0,-.10,.62);
    const lidSkin=markLayer(group(lid),'Trunk lid outer panel · seen through, nothing removed');
    const lidFix=markLayer(group(lid),'On the trunk lid · camera, plate, plate lamps, latch, release');
    const lidR=[[.40,.275],[.55,.27],[.60,.258],[.615,.215],[.612,.15],[.60,.124],[.45,.122],[.36,.10],[.317,.063],
      [.40,.028],[.60,.025],[.585,-.05],[.56,-.13],[.538,-.195],[.52,-.207],[.30,-.208]];
    skin(lidSkin,paint,[[0,.276],...lidR,[0,-.208],...lidR.slice().reverse().map(([x,y])=>[-x,y])],[],.035,.004,0,.03);
    // Deck with its small lip, lofted as a closed slab.
    const deckW=v=>.598-.05*v,deckLen=.455;
    function deckTop(x,v,o){
      face(x,.275,0,o);
      const s=x/deckW(v);
      o.y+=.028*v-.007*soften(v,0,.1)+.013*(1-s*s)*soften(v,0,.3);
      o.z-=deckLen*v;
      return o;
    }
    function slabLoop(u,W,h,r,o2){
      const fw=2*W-2*r,fh=h-2*r,arc=half*r,P=2*fw+2*fh+4*arc;
      let d=u*P;
      if(d<fw){o2[0]=-W+r+d;o2[1]=0;return o2;} d-=fw;
      if(d<arc){const a=d/r;o2[0]=W-r+r*Math.sin(a);o2[1]=-r+r*Math.cos(a);return o2;} d-=arc;
      if(d<fh){o2[0]=W;o2[1]=-r-d;return o2;} d-=fh;
      if(d<arc){const a=d/r;o2[0]=W-r+r*Math.cos(a);o2[1]=-h+r-r*Math.sin(a);return o2;} d-=arc;
      if(d<fw){o2[0]=W-r-d;o2[1]=-h;return o2;} d-=fw;
      if(d<arc){const a=d/r;o2[0]=-W+r-r*Math.sin(a);o2[1]=-h+r-r*Math.cos(a);return o2;} d-=arc;
      if(d<fh){o2[0]=-W;o2[1]=-h+r+d;return o2;} d-=fh;
      const a=Math.min(d/r,half);o2[0]=-W+r-r*Math.cos(a);o2[1]=-r+r*Math.sin(a);return o2;
    }
    const ls=[0,0];
    surface(lidSkin,paint,140,26,(u,v,o)=>{slabLoop(u,deckW(v),.034,.009,ls);deckTop(ls[0],v,o);o.y+=ls[1];return o;},true);
    // Inner tail lamps on the lid, reverse lamps in their inner half (owner's photos).
    const lampInR=[[.60,.124],[.45,.122],[.36,.10],[.317,.063],[.40,.028],[.60,.025]];
    const reverseR=[[.335,.063],[.37,.092],[.455,.106],[.455,.035],[.40,.034]];
    for(const sg of [1,-1]){
      const f=o=>sg>0?o:flipX(o);
      skin(lidSkin,redDeep,f(lampInR),[],.03,.0015,.001,.015);
      skin(lidSkin,tone('Reverse lamp lens',0xc9ced3,.16,.4),f(reverseR),[],.004,.001,.0022,.012);
      skin(lidSkin,lensGlass,f(lampInR),[],.003,.0012,.0045,.015);
    }
    // NISSAN emblem, ALTIMA, SR and AWD where the photos show them; dark chrome strip low on the lid.
    const nameArt=printed(1024,256,(g,w,h)=>{
      g.clearRect(0,0,w,h);
      g.font='700 150px Arial, Helvetica, sans-serif';g.textBaseline='middle';g.textAlign='center';
      for(let k=0;k<6;k++){
        g.save();g.translate(w/2+(k-2.5)*w/6.55,h/2+8);g.scale(1.16,1);
        g.lineWidth=6;g.strokeStyle='#30353b';g.strokeText('NISSAN'[k],0,0);
        g.fillStyle='#e9edf0';g.fillText('NISSAN'[k],0,0);
        g.restore();
      }
    });
    {
      const k=.6,badge=onto(lidSkin,0,.20,.008);
      cyl(badge,piano,.061*k,.006,0,0,-.002,40,half);
      const rO=.075*k,rI=.062*k,gapY=.019*k;
      for(const sg of [1,-1]){
        const a0=Math.asin(gapY/rO),a1=Math.asin(gapY/rI),pts=[];
        for(let i=0;i<=24;i++){const a=a0+(pi-2*a0)*i/24;pts.push([Math.cos(a)*rO,sg*Math.sin(a)*rO]);}
        for(let i=24;i>=0;i--){const a=a1+(pi-2*a1)*i/24;pts.push([Math.cos(a)*rI,sg*Math.sin(a)*rI]);}
        mesh(badge,new T.ExtrudeGeometry(shapeOf(pts),{depth:.004,bevelEnabled:true,bevelSegments:3,bevelSize:.0015,bevelThickness:.002,curveSegments:4}),chrome);
      }
      box(badge,chrome,.157*k,.032*k,.007,0,0,.002,.0025);
      box(badge,tone('Emblem bar field',0x2b2f34,.34,.45),.147*k,.023*k,.003,0,0,.0052,.001);
      decals(badge,decalMaterial(nameArt,.3,.6),[[0,0,.0068,.134*k,.0335*k,0,0,1,1]]);
    }
    // Sizes from the owner's photos: ALTIMA about 176 x 19 mm, SR 66 x 21 mm, AWD 86 x 17 mm.
    const chromeLetters='700 168px Arial, Helvetica, sans-serif';
    badgeText(lidSkin,'A L T I M A','#e6eaee','#3a4047',chromeLetters,-.476,.165,.176,.019);
    badgeText(lidSkin,'SR','#d8262a','#c9ced2','italic 900 190px "Arial Black", Arial, sans-serif',.496,.177,.066,.021);
    badgeText(lidSkin,'AWD','#e6eaee','#3a4047',chromeLetters,.425,-.086,.086,.017);
    skin(lidSkin,darkChrome,rounded([[-.35,-.1365],[.35,-.1365],[.35,-.1455],[-.35,-.1455]],[.004,.004,.004,.004],2),[],.004,.0015,.0045,.03);
    // Plate on the upright lower face: two screws above, two holes below (owner's photos).
    const plate=group(lidFix);face(0,0,.0065,plate.position);
    box(plate,plateWhite,.305,.152,.002,0,0,0,.001);
    const plateArt=printed(512,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='rgba(120,128,134,.75)';g.lineWidth=5;g.strokeRect(14,14,w-28,h-28);});
    decals(plate,decalMaterial(plateArt,.5,0),[[0,0,.0012,.305,.152,0,0,1,1]]);
    place(plate,screwBrass,new T.CylinderGeometry(.0055,.0055,.004,16).rotateX(half),[[-.09,.063,.002],[.09,.063,.002]]);
    place(plate,deep,new T.CylinderGeometry(.003,.003,.002,12).rotateX(half),[[-.084,-.057,.0012],[.084,-.057,.0012]]);
    // Factory camera just above the plate, under the overhang (manual p.227).
    const camera=markLayer(onto(lidFix,0,.104,.0055),'Factory rear camera · just above the plate');
    box(camera,charcoal2,.034,.024,.022,0,0,-.006,.004);
    sleeve(camera,chrome,.0085,.0065,.003,0,0,.0055,half,0,24);
    cyl(camera,lacquer('Camera lens, rear',0x0b0e12,.06,.5,.9,.03),.0065,.006,0,0,.004,24,half);
    // Plate lamps on either side of it. Exact spots: confirm on your car.
    const plateLamps=[];
    for(const sx of [-1,1]){
      const g=onto(lidFix,sx*.125,.103,.0025);plateLamps.push(g);
      box(g,plateLight,.046,.015,.004,0,0,0,.0015);
      box(g,charcoal2,.052,.021,.024,0,0,-.0135,.004);
    }
    // Latch at the bottom centre inside the lid. The owner's manual drawing (p.213) puts the
    // glow-in-the-dark release on the lid's inner panel toward the driver's side of the latch,
    // its cable running to the latch. Exact spot: confirm on your car.
    const latch=markLayer(group(lidFix,0,-.192,-.052),'Trunk lid latch · inside, bottom centre');
    box(latch,eCoat,.09,.01,.05,0,.012,0,.003);
    box(latch,zinc,.058,.03,.036,0,-.006,0,.004);
    box(latch,deep,.012,.014,.03,0,-.016,.004,.002);
    const release=markLayer(group(lidFix),'Emergency release · glows in the dark · spot: confirm on your car');
    face(-.25,-.115,-.054,release.position);release.rotation.set(0,yawAt(-.25),0,'YXZ');
    box(release,charcoal2,.03,.022,.007,0,0,.0035,.003);
    box(release,glow,.007,.038,.005,0,-.022,0,.002);
    box(release,glow,.052,.012,.009,0,-.045,0,.004);
    wire(lidFix,tone('Release cable',0x3a3d42,.6,.2),.0018,[[-.248,-.11,-.061],[-.19,-.146,-.06],[-.1,-.176,-.058],[-.03,-.188,-.056]],16);
    // Trunk opener switch beside the camera, on the camera's right as seen from behind
    // (manual p.202 inset; this car has the lid request switch, manual p.17 and p.213).
    const opener=markLayer(onto(lidFix,.058,.104,.0055),'Trunk opener switch · beside the camera');
    box(opener,graphiteTrim,.062,.020,.008,0,0,-.004,.004);
    box(opener,rubberBlack,.056,.014,.012,0,0,-.003,.005);
    // Liner: deck underside and inside of the rear face, plastic push clips round the edges.
    const liner=markLayer(group(lid),'Lid liner · confirm clip count and positions on your car');
    surface(liner,linerBoard,40,22,(u,v,o)=>{const vv=.05+.87*v;deckTop((.9-1.8*u)*deckW(vv),vv,o);o.y-=.037;return o;});
    skin(liner,linerBoard,rounded([[-.50,.20],[.50,.20],[.50,-.172],[-.50,-.172]],[.03,.03,.03,.03],3),[],.006,.002,-.041,.03);
    const deckClips=[[.3,.07],[.75,.07],[-.3,.07],[-.75,.07],[.9,.35],[.9,.65],[-.9,.35],[-.9,.65],[.4,.9],[-.4,.9]].map(([s,v])=>{
      const p=deckTop(s*deckW(v),v,new T.Vector3());p.y-=.039;return p;});
    const faceClips=[[-.40,-.162],[-.18,-.162],[.18,-.162],[.40,-.162],[-.485,.03],[.485,.03]].map(([x,y])=>face(x,y,-.0505));
    place(liner,clipBlack,new T.CylinderGeometry(.0085,.0085,.004,16),deckClips.map(p=>[p.x,p.y,p.z]));
    place(liner,clipBlack,new T.CylinderGeometry(.0085,.0085,.004,16).rotateX(half),faceClips.map(p=>[p.x,p.y,p.z]));
    const clipRef=group(liner);clipRef.position.copy(deckClips[7]);
    const rings=markLayer(group(lid),'Clip markers');
    place(rings,ringMat,new T.TorusGeometry(.017,.0024,8,28).rotateX(half),deckClips.map(p=>[p.x,p.y-.003,p.z]));
    place(rings,ringMat,new T.TorusGeometry(.017,.0024,8,28),faceClips.map(p=>[p.x,p.y,p.z-.004]));
    // Gooseneck hinges (move with the lid) and the factory lid harness along one of them.
    const armPts=[[0,.10,-.62],[0,.07,-.56],[0,.072,-.47],[0,.11,-.385],[0,.19,-.32],[0,.25,-.297]];
    const arms=[];
    for(const sx of [-1,1]){
      const arm=group(lidFix,sx*.48,0,0);arms.push(arm);
      wire(arm,armCoat,.013,armPts,40).scale.x=.32;
      box(arm,armCoat,.05,.01,.075,0,.25,-.30,.003);
    }
    const harnessArm=[[-.461,.237,-.302],[-.461,.185,-.322],[-.461,.108,-.385],[-.461,.064,-.47],[-.461,.06,-.55]];
    wire(lidFix,rubberBlack,.0075,harnessArm,40);
    // Detached accessory study. The two lower holes in the plate do not establish attachment points.
    const mountBase=group(root,2.97,1.23,0,.20,-.32,-.1);mountBase.scale.setScalar(3.8);
    const mount=markLayer(group(mountBase),'Example rear camera · no mount or cable route verified');
    box(mount,coated,.22,.02,.003,0,-.057,-.003,.0012);
    box(mount,coated,.022,.045,.003,0,-.082,.004,.0012);
    box(mount,tone('Camera body',0x1f2125,.42,.2),.032,.024,.028,0,-.098,.017,.006);
    cyl(mount,lacquer('Camera lens, example',0x0b0e12,.06,.5,.9,.03),.007,.006,0,-.098,.032,24,half);

    // ================= Body (fixed) =================
    const body=markLayer(group(car),'Body · nothing removed');
    // Quarter panels round the outer tail lamps (red with an amber band low down).
    const qTopPts=[[.606,.276],[.70,.268],[.78,.245],[.85,.205],[.91,.15],[.95,.09],[.975,.04]];
    const qR=[...qTopPts,[.975,-.205],[.53,-.205],[.544,-.195],
      [.566,-.13],[.591,-.05],[.606,.025],[.606,.124],[.618,.15],[.621,.215],[.612,.255]];
    const lampOutR=[[.64,.148],[.80,.152],[.86,.13],[.875,.07],[.855,0],[.645,0],[.635,.07]];
    const amberR=[[.643,.02],[.859,.02],[.866,.052],[.638,.052]];
    const qTop=x=>{for(let i=1;i<qTopPts.length;i++)if(x<=qTopPts[i][0]){const a=qTopPts[i-1],b=qTopPts[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);}return .04;};
    // The driver's side (towards the camera in the side views) can turn see-through.
    const nearSide=markLayer(group(body),"Driver's side body and trunk trim · seen through, nothing removed");
    for(const sg of [1,-1]){
      const f=o=>sg>0?o:flipX(o),side=sg>0?body:nearSide;
      skin(side,paint,f(qR),[f(lampOutR)],.03,.004,0,.03);
      skin(side,redDeep,f(lampOutR),[],.03,.0015,.001,.015);
      skin(side,amberLens,f(amberR),[],.004,.001,.0025,.012);
      skin(side,lensGlass,f(lampOutR),[],.003,.0012,.0045,.015);
      // Top of the quarter beside the deck, and the body side going forward.
      surface(side,paint,34,12,(u,v,o)=>{const x=.606+.369*(sg>0?u:1-u);face(sg*x,qTop(x),0,o);o.y+=.03*v;o.z-=.9*v;return o;});
      surface(side,paint,16,12,(u,v,o)=>{const y=-.43+.47*(sg>0?1-u:u);face(sg*.975,y,0,o);o.z-=.9*v;return o;});
    }
    // Bumper: body colour above, satin black diffuser below with red reflectors, textured
    // corners, a bright line and one oval tip each side (owner's photos).
    const bumperShell=markLayer(group(body),'Rear bumper · seen through, nothing removed');
    skin(bumperShell,paint,[[-.975,-.209],[.975,-.209],[.975,-.38],[.86,-.38],[.70,-.40],[.55,-.43],[0,-.432],[-.55,-.43],[-.70,-.40],[-.86,-.38],[-.975,-.38]],[],.03,.004,0,.03);
    skin(bumperShell,satinBlack,[[-.975,-.378],[-.86,-.378],[-.70,-.398],[-.55,-.428],[0,-.43],[.55,-.428],[.70,-.398],[.86,-.378],
      [.975,-.378],[.975,-.55],[.90,-.62],[0,-.628],[-.90,-.62],[-.975,-.55]],[],.03,.004,.002,.03);
    for(const sg of [1,-1]){
      const f=o=>sg>0?o:flipX(o);
      skin(bumperShell,redLens,f(rounded([[.69,-.392],[.84,-.385],[.845,-.405],[.695,-.412]],[.006,.006,.006,.006],2)),[],.008,.0015,.007,.015);
      skin(bumperShell,honeyMat,f([[.70,-.43],[.90,-.415],[.905,-.52],[.76,-.555],[.69,-.50]]),[],.003,0,.0065,.02);
      const tip=onto(bumperShell,sg*.57,-.585,.0);
      const oval=(a,b)=>{const s=new T.Shape();s.absellipse(0,0,a,b,0,2*pi,false);return s;};
      const ring=oval(.048,.033);ring.holes.push(new T.Path().absellipse(0,0,.041,.026,0,2*pi,true));
      mesh(tip,new T.ExtrudeGeometry(ring,{depth:.05,bevelEnabled:true,bevelSegments:2,bevelSize:.0015,bevelThickness:.0015,curveSegments:24}).translate(0,0,-.04),chrome);
      mesh(tip,new T.ShapeGeometry(oval(.041,.026),24),deep,0,0,-.03);
    }
    skin(bumperShell,darkChrome,[[-.55,-.4265],[.55,-.4265],[.55,-.4325],[-.55,-.4325]],[],.003,.001,.0075,.03);
    // Corner radars behind both bumper corners (manual p.331): hidden, nothing to remove.
    const radars=[];
    for(const sg of [1,-1]){
      const r=markLayer(group(body),'Rear corner radar · behind the bumper');
      face(sg*.80,-.31,-.075,r.position);r.rotation.set(0,yawAt(sg*.80)+sg*.3,0,'YXZ');
      box(r,charcoal2,.085,.07,.03,0,0,0,.006);
      box(r,radome,.074,.058,.005,0,0,.016,.002);
      box(r,eCoat,.11,.012,.006,0,.04,-.01,.002);
      radars.push(r);
    }
    // Sonar spots along the bumper, only if your car has them (manual p.424).
    const sonar=markLayer(group(body),'Rear sonar spots · only if fitted');
    const sonarAt=[[-.58,-.36],[-.22,-.385],[.22,-.385],[.58,-.36]].map(([x,y])=>{const g=onto(sonar,x,y,.004);
      mesh(g,new T.TorusGeometry(.013,.0019,8,28),fitMark);return g;});
    // Trunk: carpet floor, felt sides with wheel-arch bulges, ribbed sill plate with the
    // striker in its centre pocket (owner's photos), weatherstrip on the opening flange.
    const trunk=markLayer(group(body),'Trunk opening and compartment');
    box(trunk,greyCarpet,1.12,.03,.88,0,-.415,-.51,.008);
    box(trunk,blackFelt,1.12,.2,.02,0,-.31,-.068,.006);
    for(const sg of [1,-1]){
      const side=sg>0?trunk:nearSide;
      box(side,blackFelt,.02,.58,.88,sg*.57,-.12,-.51,.006);
      mesh(side,new T.SphereGeometry(1,36,20),blackFelt,sg*.575,-.40,-.80).scale.set(.12,.2,.25);
    }
    const sill=group(trunk,0,-.205,-.042);
    box(sill,trimBlack,1.0,.012,.075,0,0,0,.004);
    repeats(sill,trimBlack,boxShape(.004,.004,.06,.0015),Array.from({length:44},(_,i)=>[-.47+i*.0218,.008,0]).filter(([x])=>Math.abs(x)>.05));
    box(sill,deep,.08,.006,.05,0,.004,0,.003);
    wire(sill,zinc,.0042,[[-.012,.004,-.012],[-.012,.02,-.01],[0,.026,-.008],[.012,.02,-.01],[.012,.004,-.012]],16);
    const seal=markLayer(group(trunk),'Weatherstrip · never trap the wire');
    const sealPts=[[-.55,-.203,-.09],[0,-.203,-.092],[.55,-.203,-.09],[.585,-.05,-.085],[.595,.18,-.09],[.575,.23,-.30],[.545,.255,-.47],
      [0,.262,-.485],[-.545,.255,-.47],[-.575,.23,-.30],[-.595,.18,-.09],[-.585,-.05,-.085]];
    mesh(seal,new T.TubeGeometry(new T.CatmullRomCurve3(sealPts.map(p=>new T.Vector3(...p)),true,'centripetal'),140,.0085,10,true),rubberBlack);
    const sealMark=mesh(seal,new T.TubeGeometry(new T.CatmullRomCurve3(sealPts.map(p=>new T.Vector3(...p)),true,'centripetal'),140,.0115,10,true),fitMark.clone());
    // Underside of the parcel shelf over the hinge pivots, and the two torsion bars.
    box(trunk,trimBlack,1.14,.018,.24,0,.252,-.59,.006);
    for(const sx of [-1,1]){
      box(trunk,eCoat,.012,.09,.08,sx*.50,.10,-.62,.003);
      cyl(trunk,zinc,.009,.03,sx*.49,.10,-.62,16,0,0,half);
    }
    for(const [y,z] of [[.13,-.66],[.11,-.68]])
      wire(trunk,springSteel,.0055,[[-.47,y-.005,-.585],[-.455,y,-.64],[-.42,y,z],[0,y,z],[.42,y,z],[.455,y,-.64],[.47,y-.005,-.585]],60);
    // ---- Moving leads: the factory harness end and the example cable with its slack loop ----
    function hose(p,m,r,n=28){
      const g=wire(p,m,r,[[0,0,0],[.1,0,0],[.2,0,0]],n);
      const geo=g.geometry,{position,normal}=geo.attributes,v=new T.Vector3(),q=new T.Vector3();
      const update=curve=>{
        curve.updateArcLengths();
        const f=curve.computeFrenetFrames(n,false);
        for(let j=0;j<=n;j++){
          curve.getPointAt(j/n,v);
          for(let k=0;k<=12;k++){
            const a=pi*k/6,i=j*13+k;
            q.copy(f.normals[j]).multiplyScalar(-Math.cos(a)).addScaledVector(f.binormals[j],Math.sin(a));
            position.setXYZ(i,v.x+q.x*r,v.y+q.y*r,v.z+q.z*r);normal.setXYZ(i,q.x,q.y,q.z);
          }
        }
        position.needsUpdate=normal.needsUpdate=true;geo.computeBoundingSphere();
      };
      return {mesh:g,update};
    }
    const hv=n=>Array.from({length:n},()=>new T.Vector3());
    const harnessPts=hv(4),harnessCurve=new T.CatmullRomCurve3(harnessPts,false,'centripetal');
    const loopPts=hv(6),loopCurve=new T.CatmullRomCurve3(loopPts,false,'centripetal');
    const harnessHose=hose(body,rubberBlack,.0075);
    const loopHose=hose(body,coated,.0034,36);
    const loopRef=group(body);
    const swing=(x,y,z,a,o)=>{const dy=y-.10,dz=z+.62,c=Math.cos(a),s=Math.sin(a);return o.set(x,.10+dy*c-dz*s,-.62+dy*s+dz*c);};
    // ---- Labels: legible, secondary, with leaders that follow their parts ----
    function plaque(lines,bg=charcoal,h=.2){
      if(typeof document==='undefined')return null;
      const c=document.createElement('canvas'),g=c.getContext('2d');
      if(!g)return null;
      const px=64,lh=80,pad=30,font='700 '+px+'px Arial, Helvetica, sans-serif';
      g.font=font;
      const tw=Math.max(...lines.map(s=>g.measureText(s).width));
      c.width=Math.ceil(tw+2*pad);c.height=Math.ceil(lines.length*lh+pad);
      g.font=font;g.fillStyle=bg;g.beginPath();
      if(g.roundRect)g.roundRect(0,0,c.width,c.height,24);else g.rect(0,0,c.width,c.height);
      g.fill();
      g.textAlign='center';g.textBaseline='middle';
      lines.forEach((s,i)=>{g.fillStyle=i?'#cfe0e4':frost;g.fillText(s,c.width/2,pad/2+lh*(i+.5));});
      const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
      const mat=new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,depthTest:false,toneMapped:false});
      const H=h*c.height/lh,W=H*c.width/c.height;
      const m=mesh(root,new T.PlaneGeometry(W,H),mat);
      m.renderOrder=31;m.userData.size=[W,H];m.name=lines.join(' · ');
      return m;
    }
    const leadMat=new T.MeshBasicMaterial({color:0xe6edf0,transparent:true,opacity:.9,depthWrite:false,depthTest:false,toneMapped:false});
    const rodGeo=new T.CylinderGeometry(.008,.008,1,6),dotGeo=new T.SphereGeometry(.03,14,10);
    function tag(lines,anchors,x,y,bg){
      const card=plaque(lines,bg);
      const legs=anchors.map(([obj,local])=>{
        const rod=mesh(root,rodGeo,leadMat),dot=mesh(root,dotGeo,leadMat);rod.renderOrder=dot.renderOrder=30;
        return {obj,local:new T.Vector3(...local),rod,dot};
      });
      const t={card,legs,at:new T.Vector3(x,y,0)};
      if(card)card.position.copy(t.at);
      return t;
    }
    const ta=new T.Vector3(),te=new T.Vector3(),Y=new T.Vector3(0,1,0);
    function showTag(t,on){
      const vis=on>.02;
      if(t.card){t.card.visible=vis;t.card.material.opacity=Math.min(1,on);}
      for(const g of t.legs){
        g.rod.visible=g.dot.visible=vis;
        if(!vis)continue;
        ta.copy(g.local);g.obj.localToWorld(ta);root.worldToLocal(ta);
        const [W,H]=t.card?t.card.userData.size:[1,.3];
        if(ta.y>t.at.y-H/2&&ta.y<t.at.y+H/2)te.set(t.at.x+(ta.x<t.at.x?-W/2:W/2),ta.y,t.at.z);
        else te.set(Math.max(t.at.x-W/2+.1,Math.min(t.at.x+W/2-.1,ta.x)),t.at.y+(ta.y<t.at.y?-H/2:H/2),t.at.z);
        g.dot.position.copy(ta);
        g.rod.position.addVectors(te,ta).multiplyScalar(.5);
        g.rod.scale.set(1,Math.max(te.distanceTo(ta),1e-4),1);
        g.rod.quaternion.setFromUnitVectors(Y,te.sub(ta).normalize());
      }
    }
    const tHinge=tag(['Gooseneck hinges','with torsion bars'],[[arms[0],[0,.11,-.385]]],-2.55,1.85);
    const tHarness=tag(['Example harness','confirm on your car'],[[lidFix,harnessArm[2]]],2.3,1.85);
    const tLiner=tag(['Clip layout','confirm on your car'],[[clipRef,[0,0,0]]],-2.65,.15);
    const tMount=tag(['Example only','No mount verified'],[[mount,[.075,-.057,.003]]],2.72,.22,sea);
    const tCam=tag(['Factory camera','just above the plate'],[[camera,[0,0,.01]]],-2.55,1.85);
    const tLatch=tag(['Latch and glow release','inside the lid'],[[latch,[0,-.01,.02]],[release,[0,-.045,0]]],2.3,1.85);
    const tPlate=tag(['Plate lamps (2)','spots: confirm on car'],plateLamps.map(g=>[g,[0,0,.004]]),-2.65,.15);
    const tOpener=tag(['Trunk opener','beside the camera'],[[opener,[0,0,.003]]],2.45,.15);
    const tSonar=tag(['Sonar spots','only if fitted'],[[sonarAt[1],[0,0,0]],[sonarAt[0],[0,0,0]]],-2.55,-1.72,amber);
    const tRadar=tag(['Corner radars (2)','behind the bumper'],radars.map(r=>[r,[0,0,.02]]),2.15,-1.72);
    const tLoop=tag(['Example slack loop','No route verified'],[[loopRef,[0,0,0]]],2.15,-1.72,sea);
    const tSeal=tag(['Never trap the wire','in the weatherstrip'],[[seal,sealPts[4]]],-2.55,-1.72,amber);
    const tOut=tag(['No route verified','Leave the cable out'],[],2.3,1.85,amber);
    // See-through view, nothing removed: lid skin, liner and bumper turn to a faint ghost.
    const ghosts=[];
    {
      const made=new Map();
      [[lidSkin,0],[liner,0],[bumperShell,0],[nearSide,1]].forEach(([layer,set])=>layer.traverse(o=>{
        if(!o.isMesh)return;
        const key=set+'/'+o.material.uuid;
        let g=made.get(key);
        if(!g){g=o.material.clone();g.transparent=true;g.depthWrite=false;made.set(key,g);}
        ghosts.push({mesh:o,set,solid:null,cast:false,ghost:g,base:o.material.opacity});
      }));
    }
    locate=i=>{
      if(i===1)return at(clipRef,'Liner clips · confirm count and positions on your car',0,0,0);
      if(i===2)return at(camera,'Factory camera · just above the plate',0,0,.01);
      if(i===3&&loopHose.mesh.visible)return at(loopRef,'Example slack loop · no route verified',0,0,0);
      return null;
    };
    const deg=pi/180,step=(t,a)=>soften(t,a,a+.025);
    pose=(q,t,study)=>{
      // Line 1 opens the lid through its arc; line 3 lowers it so the plate faces you;
      // line 4 raises it a step at a time; line 5 closes it slowly.
      const open=study?72*soften(q,0,.35)-34*soften(q,.55,.7)
        :72*soften(t,.06,.13)-34*soften(t,.35,.40)+12*step(t,.615)+11*step(t,.67)+11*step(t,.725)-72*soften(t,.84,.985);
      const a=-open*deg;
      pivot.rotation.x=a;
      const xray=study?soften(q,.62,.8):inspectDuring(t,.41,.44,.57,.60);
      const clipGlow=study?soften(q,.3,.4)*(1-soften(q,.55,.6)):inspectDuring(t,.17,.20,.33,.35);
      const shown=study?inspectDuring(q,.38,.42,.60,.65):inspectDuring(t,.245,.265,.33,.35);
      const loopGlow=study?inspectDuring(q,.20,.25,.55,.60):inspectDuring(t,.60,.62,.80,.82);
      const sealGlow=study?0:inspectDuring(t,.83,.86,.97,.99);
      const fitGlow=study?soften(q,.7,.8):inspectDuring(t,.455,.47,.57,.60);
      // Side views (lines 1 and 4) show the gooseneck in profile through the driver's side.
      const sideView=study?0:soften(t,.015,.06)*(1-soften(t,.135,.17))+inspectDuring(t,.60,.635,.79,.825);
      const low=study?soften(q,.3,.4)*(1-soften(q,.55,.6)):inspectDuring(t,.15,.19,.32,.355);
      for(const g of ghosts){
        const amount=g.set?sideView:xray;
        if(amount>.002){
          if(g.mesh.material!==g.ghost){g.solid=g.mesh.material;g.cast=g.mesh.castShadow;g.mesh.material=g.ghost;}
          g.ghost.opacity=g.base*(1-(g.set?.93:.86)*amount);
          g.mesh.castShadow=g.cast&&amount<.3;
        } else if(g.solid&&g.mesh.material===g.ghost){g.mesh.material=g.solid;g.mesh.castShadow=g.cast;}
      }
      rings.visible=clipGlow>.01;ringMat.opacity=clipGlow;
      sonar.visible=fitGlow>.01;fitMark.opacity=fitGlow;
      sealMark.visible=sealGlow>.01;sealMark.material.opacity=.85*sealGlow;
      mount.visible=shown>.02;
      loopHose.mesh.visible=loopGlow>.02;
      mount.scale.setScalar(Math.max(.001,shown));
      // Factory harness end and the example loop follow the lid about the hinge axis.
      swing(-.461,.06,-.55,a,harnessPts[0]);swing(-.461,.035,-.585,a,harnessPts[1]);
      harnessPts[2].set(-.53,.16,-.69);harnessPts[3].set(-.565,.21,-.70);
      harnessHose.update(harnessCurve);
      swing(-.446,.064,-.55,a,loopPts[0]);swing(-.446,.03,-.58,a,loopPts[1]);
      const sag=.07+.05*Math.cos(a);
      loopPts[2].set(-.47,.10-sag,-.62);loopPts[3].set(-.515,.14-.6*sag,-.675);
      loopPts[4].set(-.54,.185,-.70);loopPts[5].set(-.56,.205,-.705);
      loopHose.update(loopCurve);
      loopRef.position.copy(loopPts[2]);
      // The side views turn the driver's side towards the camera and step the model back
      // so the near bumper corner stays inside the frame.
      stage.rotation.set(.26-.36*low-.12*sideView,.24+.92*sideView,0,'YXZ');
      stage.position.set(-.05+.1*sideView,-.36+.22*low+.12*sideView,-1.6*sideView);
      stage.scale.setScalar(1);
      root.updateMatrixWorld(true);
      const named=(a0,b0,qa,qb)=>study?(qa===undefined?0:soften(q,qa,qa+.04)*(1-soften(q,qb,qb+.04))):soften(t,a0,a0+.02)*(1-soften(t,b0,b0+.02));
      showTag(tHinge,named(.03,.31,.12,.55));
      showTag(tHarness,Math.max(named(.08,.31,.16,.55),loopGlow));
      showTag(tLiner,named(.17,.33,.3,.55));
      showTag(tMount,mount.visible?1:0);
      showTag(tCam,named(.355,.58,.72,1.1));
      showTag(tPlate,named(.385,.58,.74,1.1));
      showTag(tLatch,named(.415,.58,.76,1.1));
      showTag(tRadar,named(.445,.58,.78,1.1));
      showTag(tSonar,named(.465,.58,.8,1.1));
      showTag(tOpener,named(.495,.58,.82,1.1));
      showTag(tLoop,loopHose.mesh.visible?1:0);
      showTag(tSeal,named(.835,.985));
      showTag(tOut,named(.895,.985));
    };
  } else if(id==='front') {
    // v26 front: the owner's black 2025 Altima SR (2023-2025 facelift), built in metres
    // (S model units per metre). Outline, grille blades, lamps, V-bars and badges are scaled
    // from the owner's private photos with the 12 x 6 in
    // plate as the ruler. Behind the grille, shown see-through with nothing removed: the
    // radar behind the emblem area (owner's manual p.386 drawing; exact spot: confirm on
    // your car), the grille shutters (position: confirm on your car), the cooling pack and
    // the hood latch at the centre of the core support, under the hood's front edge
    // (manual p.211). The bracket and its lead are examples only; their fit is not verified.
    const S=3.2;
    const car=group(stage,0,.32,.9);car.scale.setScalar(S);
    const blades=[];
    // ---- Plan of the face: a gentle bow that wraps hard round the corners ----
    const X0=.78,R0=.13,A0=.1/(X0*X0),T0=Math.atan(2*A0*X0),sT0=Math.sin(T0),cT0=Math.cos(T0);
    const pl={x:0,z:0,nx:0,nz:1};
    function plan(x){
      const s=x<0?-1:1,u=Math.abs(x);
      if(u<=X0){const k=2*A0*u,l=Math.hypot(k,1);pl.x=x;pl.z=-A0*u*u;pl.nx=s*k/l;pl.nz=1/l;}
      else{const a=T0+(u-X0)/R0;pl.x=s*(X0+R0*(Math.sin(a)-sT0));pl.z=-A0*X0*X0-R0*(cT0-Math.cos(a));pl.nx=s*Math.sin(a);pl.nz=Math.cos(a);}
      return pl;
    }
    // The nose leans back above the grille; the chin comes forward below it.
    const lean=y=>y>0?-.32*y:-.07*y;
    const onFace=v=>{plan(v.x);const z=v.z;return v.set(pl.x+pl.nx*z,v.y,pl.z+pl.nz*z+lean(v.y));};
    const face=(x,y,z,o=new T.Vector3())=>onFace(o.set(x,y,z));
    const yawAt=x=>{plan(x);return Math.atan2(pl.nx,pl.nz);};
    // Bend a flat part onto the face; normals follow the local Jacobian.
    const jac=new T.Matrix3(),b0=new T.Vector3(),nv=new T.Vector3(),h1=new T.Vector3(),h2=new T.Vector3();
    const axes=[new T.Vector3(),new T.Vector3(),new T.Vector3()];
    function warp(geo,move=onFace){
      const P=geo.attributes.position,N=geo.attributes.normal,e=.0004;
      for(let i=0;i<P.count;i++){
        b0.fromBufferAttribute(P,i);
        for(let k=0;k<3;k++){
          h1.copy(b0);h1.setComponent(k,b0.getComponent(k)+e);move(h1);
          h2.copy(b0);h2.setComponent(k,b0.getComponent(k)-e);move(h2);
          axes[k].subVectors(h1,h2).multiplyScalar(.5/e);
        }
        jac.set(axes[0].x,axes[1].x,axes[2].x,axes[0].y,axes[1].y,axes[2].y,axes[0].z,axes[1].z,axes[2].z).invert().transpose();
        nv.fromBufferAttribute(N,i).applyMatrix3(jac).normalize();
        N.setXYZ(i,nv.x,nv.y,nv.z);
        move(b0);P.setXYZ(i,b0.x,b0.y,b0.z);
      }
      geo.computeBoundingSphere();
      return geo;
    }
    // Split long edges (the same rule on both sides of an edge keeps the mesh closed),
    // so a flat cap follows the curved face instead of cutting across it.
    function refine(src,L){
      const g=src.index?src.toNonIndexed():src,keys=Object.keys(g.attributes);
      const size=keys.map(k=>g.attributes[k].itemSize),ip=keys.indexOf('position'),L2=L*L;
      let arr=keys.map(k=>Array.from(g.attributes[k].array));
      for(let pass=0;pass<12;pass++){
        const n=arr[ip].length/9,out=arr.map(()=>[]);let split=false;
        const vtx=(t,c)=>arr.map((a,j)=>a.slice((3*t+c)*size[j],(3*t+c+1)*size[j]));
        const mid=(A,B)=>A.map((a,j)=>a.map((v,k)=>(v+B[j][k])/2));
        const push=(...V)=>{for(const v of V)v.forEach((x,j)=>{for(const c of x)out[j].push(c);});};
        for(let t=0;t<n;t++){
          const V=[vtx(t,0),vtx(t,1),vtx(t,2)];
          const long=[0,1,2].map(e=>{const a=V[e][ip],b=V[(e+1)%3][ip];return (a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2>L2;});
          const k=long.filter(Boolean).length;
          if(!k){push(...V);continue;}
          split=true;
          const M=[0,1,2].map(e=>long[e]?mid(V[e],V[(e+1)%3]):null);
          if(k===3)push(V[0],M[0],M[2],M[0],V[1],M[1],M[2],M[1],V[2],M[0],M[1],M[2]);
          else if(k===1){const e=long.indexOf(true);push(V[e],M[e],V[(e+2)%3],M[e],V[(e+1)%3],V[(e+2)%3]);}
          else{const s=long.indexOf(false),a=V[s],b=V[(s+1)%3],c=V[(s+2)%3],mb=M[(s+1)%3],mc=M[(s+2)%3];push(mb,c,mc,a,b,mb,a,mb,mc);}
        }
        arr=out;if(!split)break;
      }
      const geo=new T.BufferGeometry();
      keys.forEach((k,j)=>geo.setAttribute(k,new T.Float32BufferAttribute(arr[j],size[j])));
      return geo;
    }
    const shapeOf=(pts,Kind=T.Shape)=>{const s=new Kind();s.moveTo(...pts[0]);for(const q of pts.slice(1))s.lineTo(...q);s.closePath();return s;};
    function rounded(corners,cuts,steps=5){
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
    const flipX=pts=>pts.map(([x,y])=>[-x,y]).reverse();
    // A flat outline extruded backwards from z, split finely and bent onto the face.
    function skin(p,m,outline,holes,depth,bevel,z,L=.03){
      const s=shapeOf(outline);for(const h of holes)s.holes.push(shapeOf(h,T.Path));
      const g=new T.ExtrudeGeometry(s,{depth,bevelEnabled:bevel>0,bevelSegments:3,bevelSize:bevel,bevelThickness:bevel,curveSegments:4});
      g.translate(0,0,z-depth);
      return mesh(p,warp(refine(g,L)),m);
    }
    // ---- Finishes ----
    const eCoat=tone('Black e-coat steel',0x1d1f23,.48,.42);
    const zinc=tone('Zinc plate',0xaeb2ab,.36,.82);
    const darkSteel=tone('Dark steel',0x50575e,.36,.78);
    const vaneMat=tone('Black shutter plastic',0x1a1c1f,.5,.06);
    const deep=tone('Black air guide',0x0e0f11,.8,.02);
    const radome=tone('Radar cover',0x24272b,.42,.05);
    const smoked=tone('Smoked lamp housing',0x2b3036,.3,.72);
    const drl=new T.MeshStandardMaterial({name:'Car · LED running light',color:0xf4fbff,emissive:0xeaf6ff,emissiveIntensity:2.6,roughness:.3});
    const amberMark=tone('Amber marker',0xd8781e,.28,.1,0x2a1200);
    const lensGlass=new T.MeshPhysicalMaterial({name:'Car · headlamp lens',color:0x000000,roughness:.05,metalness:0,
      clearcoat:1,clearcoatRoughness:.03,transparent:true,blending:T.AdditiveBlending,depthWrite:false});
    const plateWhite=tone('Blank plate',0xe8ebec,.48,.05);
    const finArt=printed(256,256,(g,w,h)=>{
      g.fillStyle='#8d969c';g.fillRect(0,0,w,h);
      for(let x=0;x<w;x+=8){g.fillStyle='#b7bfc4';g.fillRect(x,0,3,h);g.fillStyle='#5f676d';g.fillRect(x+5,0,2,h);}
      for(let y=0;y<h;y+=64){g.fillStyle='#4d5459';g.fillRect(0,y,w,9);g.fillStyle='#a3abb0';g.fillRect(0,y+2,w,2);}
    });
    if(finArt){finArt.wrapS=finArt.wrapT=T.RepeatWrapping;finArt.repeat.set(9,6);}
    const finMat=new T.MeshStandardMaterial({name:'Car · aluminium core',map:finArt,color:finArt?0xffffff:0x8b949a,roughness:.46,metalness:.62});
    const honey=printed(512,512,(g,w,h)=>{
      g.fillStyle='#0b0c0e';g.fillRect(0,0,w,h);
      g.strokeStyle='#30333a';g.lineWidth=6;g.lineJoin='round';
      const r=16,dx=r*1.5,dy=r*Math.sqrt(3);
      for(let i=-1;i<w/dx+1;i++)for(let j=-1;j<h/dy+1;j++){
        const cx=i*dx,cy=j*dy+(i&1?dy/2:0);
        g.beginPath();
        for(let k=0;k<6;k++)g[k?'lineTo':'moveTo'](cx+r*Math.cos(k*pi/3),cy+r*Math.sin(k*pi/3));
        g.closePath();g.stroke();
      }
    });
    if(honey){honey.wrapS=honey.wrapT=T.RepeatWrapping;honey.repeat.set(5,5);}
    const honeyMat=new T.MeshStandardMaterial({name:'Car · intake mesh',map:honey,color:honey?0xffffff:0x16181b,roughness:.6,metalness:.05});

    // ---- Shell: everything that turns see-through while the hidden parts are named ----
    const shell=markLayer(group(car),'Front bumper, grille, lamps and hood · seen through, nothing removed');
    // Painted fascia (body colour) with the grille opening and both corner intakes.
    const faceR=[[.30,.096],[.52,.099],[.606,.101],[.577,.080],[.523,.033],[.467,-.022],[.455,-.085],
      [.557,-.058],[.66,-.017],[.73,.02],[.80,.048],[.87,.07],[.905,.08],
      [.93,.05],[.948,-.10],[.948,-.30],[.93,-.40],[.90,-.44],[.80,-.455],[.55,-.462],[.30,-.465]];
    const faceOutline=[[0,.095],...faceR,[0,-.466],...faceR.slice().reverse().map(([x,y])=>[-x,y])];
    const grilleHole=rounded([[-.43,0],[.43,0],[.353,-.385],[.347,-.44],[-.347,-.44],[-.353,-.385]],[.02,.02,.012,.012,.012,.012],4);
    const intakeR=rounded([[.55,-.20],[.745,-.125],[.835,-.105],[.888,-.15],[.892,-.325],[.84,-.356],[.555,-.356]],[.02,.03,.03,.03,.03,.03,.02],4);
    skin(shell,paint,faceOutline,[grilleHole,intakeR,flipX(intakeR)],.012,.004,0,.028);
    // Gloss black lower lip under the whole nose.
    skin(shell,piano,rounded([[-.80,-.448],[.80,-.448],[.74,-.482],[-.74,-.482]],[.02,.02,.02,.02],3),[],.04,.005,.014,.04);
    // Corner intakes: black mesh in a recessed pocket and the gloss black blade across.
    const pocket=new T.MeshStandardMaterial({name:'Car · intake pocket',color:0x141518,roughness:.62,metalness:.04,side:T.DoubleSide});
    for(const sg of [1,-1]){
      const o=sg>0?intakeR:flipX(intakeR);
      skin(shell,honeyMat,o,[],.004,0,-.03,.03);
      // Pocket wall from the skin back to the mesh.
      const loop=new T.CatmullRomCurve3(o.map(([x,y])=>new T.Vector3(x,y,0)),true);
      surface(shell,pocket,60,2,(u,v,q)=>{loop.getPointAt(u,q);q.z=-.03*v;return onFace(q);},true);
      skin(shell,piano,rounded([[.565,-.318],[.86,-.318],[.87,-.338],[.575,-.34]].map(([x,y])=>[sg*x,y]),[.006,.006,.006,.006],2),[],.012,.003,.006,.03);
    }
    // Dark satin chrome V-motion bars: along the lamp's lower edge, then down beside the grille.
    const vbarR=[[.3586,-.372],[.3846,-.372],[.402,-.30],[.432,-.20],[.453,-.13],[.462,-.10],[.557,-.076],[.66,-.035],
      [.73,.002],[.80,.030],[.87,.052],[.905,.062],[.905,.074],[.87,.064],[.80,.042],[.73,.014],[.66,-.023],
      [.557,-.064],[.455,-.091],[.415,-.088]];
    for(const o of [vbarR,flipX(vbarR)])skin(shell,darkChrome,o,[],.008,.003,.008,.02);
    // Grille frame (gloss black) with the cross bar above the lower band.
    // Keep the openings 1 cm inside the outline (an opening that touches it breaks the triangulation).
    const upperField=[[-.412,-.016],[-.346,-.37],[.346,-.37],[.412,-.016]];
    const lowerField=[[-.343,-.392],[-.338,-.428],[.338,-.428],[.343,-.392]];
    skin(shell,piano,grilleHole,[upperField,lowerField],.035,.003,.004,.03);
    // Lower band: two gloss slats over a grained black backing.
    skin(shell,trimBlack,[[-.35,-.385],[.35,-.385],[.345,-.435],[-.345,-.435]],[],.004,0,-.03,.04);
    for(const y of [-.402,-.418])skin(shell,piano,[[-.336,y+.004],[.336,y+.004],[.336,y-.004],[-.336,y-.004]],[],.02,.002,-.004,.04);
    // Grille: thin horizontal blades that step forward and back (owner's photos, see below).
    function clipSeg(x0,y0,x1,y1,region){
      let t0=0,t1=1;const dx=x1-x0,dy=y1-y0;
      for(let i=0;i<region.length;i++){
        const [ax,ay]=region[i],[bx,by]=region[(i+1)%region.length],ex=bx-ax,ey=by-ay;
        const f0=ex*(y0-ay)-ey*(x0-ax),fd=ex*dy-ey*dx;
        if(Math.abs(fd)<1e-12){if(f0<0)return null;continue;}
        if(fd>0)t0=Math.max(t0,-f0/fd);else t1=Math.min(t1,-f0/fd);
        if(t1-t0<1e-6)return null;
      }
      return [x0+dx*t0,y0+dy*t0,x0+dx*t1,y0+dy*t1];
    }
    // Sweep a cross-section along each blade's path, then bend it onto the face. The section
    // runs top-back, top-front, front, bottom-back so every face points outwards; ends capped.
    function sweep(paths,section){
      const pos=[],idx=[],k=section.length;
      for(const path of paths){
        const n=path.length;
        for(let e=0;e<k;e++){
          const A=section[e],B=section[(e+1)%k],base=pos.length/3;
          for(const [x,y,z] of path)pos.push(x,y+A[0],z+A[1],x,y+B[0],z+B[1]);
          for(let i=0;i<n-1;i++){const a=base+2*i;idx.push(a,a+1,a+3,a,a+3,a+2);}
        }
        for(const [s,[x,y,z]] of [[-1,path[0]],[1,path[n-1]]]){
          const base=pos.length/3;
          for(const [a,d] of section)pos.push(x,y+a,z+d);
          for(let e=1;e<k-1;e++)idx.push(...(s>0?[base,base+e,base+e+1]:[base,base+e+1,base+e]));
        }
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      geo.setIndex(idx);geo.computeVertexNormals();
      return warp(geo);
    }
    // Ten blades 3.43 cm apart, measured on the owner's photos with the plate as the ruler.
    // Along each blade: a forward section 6.5 cm long whose lit top reads as a bright dash, a
    // short slanted step 7 mm up and about 1 cm back, a recessed section, then forward again
    // (one repeat every 15.9 cm). Neighbouring blades are half a repeat out of line, so the
    // dashes sit in a brick pattern, and the pattern narrows downwards as the photos show
    // (its columns aim at a point about 1 m below the top blade).
    const period=.1586,aim=-1,row0=-.0275,pitch=.0343,fore=.065,run=.007,lift=.007,back=.012,bladePaths=[];
    for(let j=0;j<10;j++){
      const y=row0-j*pitch,g=(y-aim)/(row0-aim),shift=j&1?0:period/2,c=clipSeg(-1,y,1,y,upperField);
      if(!c)continue;
      const xa=c[0]+.002,xb=c[2]-.002,xs=[xa,xb];
      for(let m=-4;m<=4;m++)for(const du of [-fore/2-run,-fore/2,fore/2,fore/2+run]){
        const x=(shift+m*period+du)*g;if(x>xa+1e-4&&x<xb-1e-4)xs.push(x);
      }
      xs.sort((p,q)=>p-q);
      bladePaths.push(xs.map(x=>{
        const d=x/g-shift,h=Math.abs(d-period*Math.round(d/period)),r=Math.min(1,Math.max(0,(h-fore/2)/run));
        return [x,y+lift*r,.002-back*r];
      }));
    }
    // Catalog: upper grille 62310-9HF8E, dark chrome; in the photos it reads near-black with
    // crisp highlights along the blade tops.
    const ribGloss=lacquer('Grille blades, dark chrome',0x1e2228,.26,.4,.65,.1);
    mesh(shell,sweep(bladePaths,[[.003,-.04],[.003,-.0018],[.0012,0],[-.003,0],[-.003,-.04]]),ribGloss);
    // Matte black air guide well behind the blades: the grille reads black until it turns see-through.
    skin(shell,tone('Grille backing',0x050506,.94),upperField,[],.004,0,-.09,.05);
    // NISSAN emblem: chrome split ring, gloss black disc and the lettered bar (owner's photos).
    const badge=group(shell);face(0,-.098,.006,badge.position);badge.rotation.set(-.07,0,0,'YXZ');
    cyl(badge,piano,.061,.008,0,0,-.002,48,half);
    const rO=.075,rI=.062,gapY=.019;
    for(const sg of [1,-1]){
      const a0=Math.asin(gapY/rO),a1=Math.asin(gapY/rI),pts=[];
      for(let k=0;k<=28;k++){const a=a0+(pi-2*a0)*k/28;pts.push([Math.cos(a)*rO,sg*Math.sin(a)*rO]);}
      for(let k=28;k>=0;k--){const a=a1+(pi-2*a1)*k/28;pts.push([Math.cos(a)*rI,sg*Math.sin(a)*rI]);}
      mesh(badge,new T.ExtrudeGeometry(shapeOf(pts),{depth:.005,bevelEnabled:true,bevelSegments:3,bevelSize:.002,bevelThickness:.0025,curveSegments:4}),chrome);
    }
    box(badge,chrome,.157,.032,.009,0,0,.0025,.0035);
    box(badge,tone('Emblem bar field',0x2b2f34,.34,.45),.147,.023,.004,0,0,.0065,.0015);
    const nameArt=printed(1024,256,(g,w,h)=>{
      g.clearRect(0,0,w,h);
      g.font='700 150px Arial, Helvetica, sans-serif';g.textBaseline='middle';g.textAlign='center';g.lineJoin='round';
      for(let k=0;k<6;k++){
        g.save();g.translate(w/2+(k-2.5)*w/6.55,h/2+8);g.scale(1.16,1);
        g.lineWidth=6;g.strokeStyle='#30353b';g.strokeText('NISSAN'[k],0,0);
        g.fillStyle='#e9edf0';g.fillText('NISSAN'[k],0,0);
        g.restore();
      }
    });
    decals(badge,decalMaterial(nameArt,.3,.6),[[0,0,.0088,.134,.0335,0,0,1,1]]);
    // Red SR badge on the driver's side of the grille (owner's photos).
    const srArt=printed(512,256,(g,w,h)=>{
      g.clearRect(0,0,w,h);
      g.font='italic 900 190px "Arial Black", Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';
      g.lineJoin='round';g.lineWidth=14;g.strokeStyle='#c9ced2';g.strokeText('SR',w/2,h/2+10);
      const red=g.createLinearGradient(0,40,0,h-30);
      red.addColorStop(0,'#ff5a50');red.addColorStop(.5,'#d8262a');red.addColorStop(1,'#8f1016');
      g.fillStyle=red;g.fillText('SR',w/2,h/2+10);
    });
    const sr=group(shell);face(.294,-.085,.0035,sr.position);sr.rotation.set(-.07,yawAt(.294),0,'YXZ');
    // The lettering fills about 59 % x 53 % of the art: this quad makes it about 71 x 22 mm.
    decals(sr,decalMaterial(srArt,.32,.25),[[0,0,0,.122,.042,0,0,1,1]]);
    // The reference shows two upper screws and two empty lower holes.
    const plate=group(shell);face(0,-.258,.006,plate.position);plate.rotation.set(-.07,0,0,'YXZ');
    box(plate,plateWhite,.305,.152,.002,0,0,0,.001);
    const plateArt=printed(512,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='rgba(120,128,134,.75)';g.lineWidth=5;g.strokeRect(14,14,w-28,h-28);});
    decals(plate,decalMaterial(plateArt,.5,0),[[0,0,.0012,.305,.152,0,0,1,1]]);
    place(plate,darkChrome,new T.CylinderGeometry(.0055,.0055,.004,16).rotateX(half),
      [[-.0889,.0633,.002],[.0889,.0633,.002]]);
    place(plate,ink,new T.CylinderGeometry(.003,.003,.002,12).rotateX(half),
      [[-.0889,-.0633,.0012],[.0889,-.0633,.0012]]);
    // Headlamps: thin units sweeping up and out from the grille corners, wrapping the
    // corner (owner's photos). Left-hand pieces mirror the right-hand ones.
    const lampR=[[.455,-.085],[.557,-.058],[.66,-.017],[.73,.02],[.80,.048],[.87,.07],[.905,.08],
      [.912,.10],[.905,.125],[.86,.138],[.78,.138],[.686,.128],[.632,.115],[.606,.101],[.577,.080],[.523,.033],[.467,-.022]];
    for(const sg of [1,-1]){
      const lampSide=group(shell);lampSide.scale.x=sg;
      skin(lampSide,smoked,lampR,[],.004,0,-.036,.02);
      const loop=new T.CatmullRomCurve3(lampR.map(([x,y])=>new T.Vector3(x,y,0)),true,'catmullrom',.1);
      surface(lampSide,smoked,90,2,(u,v,q)=>{loop.getPointAt(u,q);q.z=-.036*v;return onFace(q);},true);
      // Projector and the second LED module behind the lens.
      const proj=group(lampSide);face(.70,.088,-.027,proj.position);proj.rotation.set(-.12,yawAt(.70),0,'YXZ');
      sleeve(proj,chrome,.03,.024,.014,0,0,.004,half,0,40);
      cyl(proj,tone('Projector lens',0x0b1015,.05,.6),.024,.012,0,0,.006,40,half);
      mesh(proj,new T.SphereGeometry(.04,32,12,0,2*pi,0,.6435),tone('Projector glass',0x111a22,.04,.7),0,0,-.02,half,0,0);
      const lo=group(lampSide);face(.60,.055,-.022,lo.position);lo.rotation.set(-.15,yawAt(.6),.32,'YXZ');
      box(lo,chrome,.06,.024,.008,0,0,0,.004);box(lo,tone('LED reflector',0x161b20,.12,.8),.052,.017,.004,0,0,.004,.003);
      // Running light: a thick lit chevron at the inner end (upper stroke about 17 x 3 cm,
      // lower stroke about 8 x 2 cm, owner's photos), then a thin guide along the lower edge.
      skin(lampSide,drl,[[.4682,-.0337],[.4878,-.0563],[.6098,.0567],[.5902,.0793]],[],.003,.0015,-.012,.012);
      skin(lampSide,drl,[[.4754,-.0543],[.4806,-.0737],[.5586,-.0527],[.5534,-.0333]],[],.003,.0015,-.012,.012);
      wire(lampSide,drl,.0028,[[.56,-.062],[.64,-.034],[.72,.004],[.80,.036],[.875,.062]].map(([x,y])=>face(x,y,-.012).toArray()),24);
      // Amber side marker at the outer end; smoked chrome bezel lines in the housing.
      skin(lampSide,amberMark,[[.868,.085],[.905,.094],[.907,.122],[.872,.118]],[],.004,.001,-.012,.02);
      wire(lampSide,darkChrome,.002,[[.49,.0],[.58,.07],[.70,.118],[.84,.126]].map(([x,y])=>face(x,y,-.03).toArray()),30);
      skin(lampSide,lensGlass,lampR,[],.004,.0015,.004,.02);
    }
    // Hood front and the fender tops: crisp leading edge right above the grille, a short
    // roll under it, a gentle crown and two soft creases running back (owner's photos).
    const hoodLine=[[0,.098],[.40,.100],[.606,.104],[.632,.118],[.686,.131],[.78,.141],[.86,.141],[.905,.128],[.95,.112]];
    const hoodY=x=>{x=Math.abs(x);for(let i=1;i<hoodLine.length;i++)if(x<=hoodLine[i][0]){const a=hoodLine[i-1],b=hoodLine[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);}return hoodLine.at(-1)[1];};
    const hoodPivot=group(car,0,.27,-.80);
    const hoodSkin=markLayer(group(hoodPivot,0,-.27,.80),'Hood · seen through while the latch is named');
    const hp=new T.Vector3(),rr=.008,depthBack=.786;
    function hoodPoint(u,v,o){
      const x=-.95+1.9*u;face(x,hoodY(x)+.01,-.012,hp);
      let d,h;
      if(v<.03){d=0;h=-2*rr+rr*v/.03;}
      else if(v<.08){const a=(v-.03)/.05*half;d=rr-rr*Math.cos(a);h=-rr+rr*Math.sin(a);}
      else{const s=(v-.08)/.92,ax=Math.abs(x);d=rr+(depthBack-rr)*s;
        h=.15*s-.02*s*s+.026*(1-(x/.95)**2)*soften(s,0,.6)+.006*Math.exp(-(((ax-(.42+.16*s))/.035)**2))*soften(s,.02,.2)-.04*soften(ax,.88,.95)*s;}
      return o.set(hp.x,hp.y+h,hp.z-d);
    }
    surface(hoodSkin,paint,110,46,(u,v,o)=>hoodPoint(u,v,o));
    // Shut lines between the hood and the fenders, and the cut edge at the back.
    const hoodGap=tone('Panel gap',0x050607,.9);
    for(const sg of [1,-1])wire(hoodSkin,hoodGap,.0022,Array.from({length:12},(_,i)=>{const s=i/11,x=sg*(.86-.12*s);hoodPoint((x+.95)/1.9,.08+.92*s,hp);return [hp.x,hp.y+.0015,hp.z];}),40);
    wire(hoodSkin,tone('Section cut',0x8e989d,.55,.28),.003,Array.from({length:24},(_,i)=>{hoodPoint(i/23,1,hp);return hp.toArray();}),60);
    // ---- Behind the grille ----
    const inner=markLayer(group(car),'Behind the grille · nothing removed');
    // Radar behind the emblem area (manual p.386 drawing). Exact spot: confirm on your car.
    const radar=markLayer(group(inner),'Front radar · exact spot: confirm on your car');
    face(0,-.098,-.082,radar.position);
    box(radar,charcoal2,.105,.09,.034,0,0,0,.006);
    box(radar,radome,.092,.076,.006,0,0,.019,.003);
    for(const s of [-1,1]){box(radar,eCoat,.02,.034,.004,s*.064,.018,-.006,.0015);cyl(radar,zinc,.0045,.006,s*.066,.022,-.002,12,half);}
    box(radar,charcoal2,.026,.02,.02,-.026,-.052,-.006,.004);
    wire(radar,rubberBlack,.0038,[[-.026,-.062,-.01],[-.04,-.09,-.03],[-.08,-.12,-.07]],14);
    // Grille shutter: Nissan's parts catalog lists one for this car, 62330-9HF0A "Radiator
    // (lower) Shutter", so it is drawn behind the lower part of the grille: frame, three vanes
    // and the actuator. Size and exact spot: confirm on your car.
    const shutters=markLayer(group(inner,0,-.265,-.135),'Grille shutters · position: confirm on your car');
    mesh(shutters,new T.ExtrudeGeometry((()=>{const s=shapeOf(rounded([[-.42,.105],[-.42,-.105],[.42,-.105],[.42,.105]],[.02,.02,.02,.02],3));
      s.holes.push(shapeOf([[-.395,.083],[.395,.083],[.395,-.083],[-.395,-.083]],T.Path));return s;})(),
      {depth:.03,bevelEnabled:true,bevelSegments:2,bevelSize:.003,bevelThickness:.003,curveSegments:4}).translate(0,0,-.015),vaneMat);
    box(shutters,vaneMat,.012,.17,.026,0,0,0,.003);
    for(let i=0;i<3;i++){
      const v=group(shutters,0,.054-i*.054,0);blades.push(v);
      box(v,vaneMat,.78,.051,.004,0,0,0,.0016);
      cyl(v,darkSteel,.003,.795,0,0,0,8,0,0,half);
    }
    box(shutters,charcoal2,.05,.075,.045,.445,.02,-.01,.008);
    wire(shutters,rubberBlack,.0035,[[.46,.055,-.02],[.49,.10,-.06],[.52,.16,-.10]],12);
    // Cooling pack: condenser, radiator with end tanks, fan shroud and fan.
    const core=markLayer(group(inner,0,-.19,-.215),'Radiator and cooling fan');
    box(core,finMat,.78,.40,.014,0,0,.03,.002);
    box(core,finMat,.72,.40,.026,0,0,-.004,.002);
    for(const s of [-1,1])box(core,charcoal2,.05,.42,.04,s*.385,0,-.004,.008);
    mesh(core,new T.ExtrudeGeometry((()=>{const s=shapeOf(rounded([[-.39,.215],[-.39,-.215],[.39,-.215],[.39,.215]],[.03,.03,.03,.03],3));
      s.holes.push(new T.Path().absarc(0,-.005,.175,0,2*pi,true));return s;})(),
      {depth:.016,bevelEnabled:true,bevelSegments:2,bevelSize:.003,bevelThickness:.003,curveSegments:24}).translate(0,0,-.05),charcoal2);
    sleeve(core,charcoal2,.183,.175,.05,0,-.005,-.06,half,0,56);
    const fan=group(core,0,-.005,-.07);
    const fanBlade=new T.ExtrudeGeometry(shapeOf([[.045,-.022],[.10,-.042],[.16,-.05],[.172,-.02],[.17,.022],[.15,.048],[.10,.04],[.045,.022]]),
      {depth:.004,bevelEnabled:true,bevelSegments:1,bevelSize:.0015,bevelThickness:.0015,curveSegments:4}).rotateX(.38);
    place(fan,charcoal2,fanBlade,Array.from({length:7},(_,k)=>[0,0,0,0,0,2*pi*k/7]));
    cyl(fan,charcoal2,.046,.03,0,0,0,32,half);
    cyl(fan,darkSteel,.036,.05,0,0,-.04,28,half);
    // Core support upper member and the hood latch at its centre (manual p.211).
    const tie=markLayer(group(inner,0,.036,-.20),'Core support upper member');
    box(tie,eCoat,1.24,.042,.07,0,0,0,.006);
    place(tie,deep,new T.CylinderGeometry(.011,.011,.002,20),[-.48,-.33,.33,.48].map(x=>[x,.0215,0]));
    const latch=markLayer(group(inner,0,.02,-.161),'Hood latch · centre, under the hood front edge');
    box(latch,eCoat,.10,.092,.006,0,0,-.003,.002);
    box(latch,zinc,.064,.068,.022,0,-.006,.01,.004);
    box(latch,deep,.014,.03,.026,0,.026,.01,.002);
    const claw=group(latch,-.012,.016,.024);
    cut(claw,darkSteel,[[-.014,-.012],[-.019,.012],[-.011,.03],[.011,.037],[.034,.032],[.029,.017],[.008,.02],[.004,.014],[.017,.004],[.018,-.008],[0,-.016]],.007,.0012);
    cyl(claw,zinc,.007,.012,0,0,.002,16,half);
    // Secondary (safety) lever: pushed up with the fingertips under the hood's front edge.
    const lever=group(latch,.016,.012,.026);
    box(lever,zinc,.008,.05,.004,0,.016,0,.0015);
    box(lever,zinc,.032,.008,.016,.008,.042,.006,.002);
    // Release cable heads to the driver's side, where the pull handle is (manual p.211).
    wire(inner,rubberBlack,.0034,[[.03,.03,-.15],[.09,.062,-.16],[.22,.066,-.19],[.40,.066,-.2],[.53,.06,-.26],[.6,.05,-.33]],40);
    // Striker on the hood underside: rides with the hood when it pops.
    const striker=group(hoodPivot,0,-.27,.80);
    wire(striker,zinc,.0032,[[-.011,.098,-.168],[-.011,.05,-.163],[0,.042,-.162],[.011,.05,-.163],[.011,.098,-.168]],20);
    box(striker,eCoat,.05,.006,.04,0,.099,-.17,.002);
    // Keep the example and its short free lead off the car. No mounting or entry point is documented.
    const bracketBase=group(root,-.94,2.16,0,.18,-.30,-.08);bracketBase.scale.setScalar(3.6);
    const bracket=markLayer(group(bracketBase),'Example front camera · no mount or cable route verified');
    const coated=tone('Example bracket (proposal colour)',0x2fa597,.42,.1);
    coated.emissive=new T.Color(0x0b3a34);
    box(bracket,coated,.24,.022,.003,0,-.0633,-.003,.0012);
    box(bracket,coated,.024,.05,.003,0,-.09,.004,.0012);
    box(bracket,coated,.034,.004,.03,0,-.113,.016,.0012);
    box(bracket,tone('Camera body',0x1f2125,.42,.2),.034,.026,.03,0,-.1,.018,.006);
    cyl(bracket,lacquer('Camera lens, front',0x0b0e12,.06,.5,.9,.03),.0075,.006,0,-.1,.0345,24,half);
    sleeve(bracket,chrome,.0095,.0075,.003,0,-.1,.0355,half,0,24);
    const leadEnd=group(bracket,.10,-.102,-.024);
    wire(bracket,rubberBlack,.0032,[[0,-.1,.003],[.02,-.108,-.018],[.064,-.117,-.024],[.10,-.102,-.024]],20);
    box(leadEnd,charcoal2,.03,.012,.016,.012,0,0,.003);
    // ---- Labels: legible, secondary, with leaders that follow their parts ----
    function plaque(lines,bg=charcoal,h=.2){
      if(typeof document==='undefined')return null;
      const c=document.createElement('canvas'),g=c.getContext('2d');
      if(!g)return null;
      const px=64,lh=80,pad=30,font='700 '+px+'px Arial, Helvetica, sans-serif';
      g.font=font;
      const tw=Math.max(...lines.map(s=>g.measureText(s).width));
      c.width=Math.ceil(tw+2*pad);c.height=Math.ceil(lines.length*lh+pad);
      g.font=font;g.fillStyle=bg;g.beginPath();
      if(g.roundRect)g.roundRect(0,0,c.width,c.height,24);else g.rect(0,0,c.width,c.height);
      g.fill();
      g.textAlign='center';g.textBaseline='middle';
      lines.forEach((s,i)=>{g.fillStyle=i?'#cfe0e4':frost;g.fillText(s,c.width/2,pad/2+lh*(i+.5));});
      const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
      const mat=new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,depthTest:false,toneMapped:false});
      const H=h*c.height/lh,W=H*c.width/c.height;
      const m=mesh(root,new T.PlaneGeometry(W,H),mat);
      m.renderOrder=31;m.userData.size=[W,H];m.name=lines.join(' · ');
      return m;
    }
    const leadMat=new T.MeshBasicMaterial({color:0xe6edf0,transparent:true,opacity:.9,depthWrite:false,depthTest:false,toneMapped:false});
    const rodGeo=new T.CylinderGeometry(.008,.008,1,6),dotGeo=new T.SphereGeometry(.03,14,10);
    const tags=[];
    function tag(lines,anchor,local,x,y,bg){
      const plate=plaque(lines,bg);
      const rod=mesh(root,rodGeo,leadMat),dot=mesh(root,dotGeo,leadMat);
      rod.renderOrder=dot.renderOrder=30;
      const t={plate,rod,dot,anchor,local:new T.Vector3(...local),at:new T.Vector3(x,y,0)};
      if(plate)plate.position.copy(t.at);
      tags.push(t);
      return t;
    }
    const ta=new T.Vector3(),te=new T.Vector3(),Y=new T.Vector3(0,1,0);
    function showTag(t,on){
      const vis=on>.02;
      t.rod.visible=t.dot.visible=vis;
      if(t.plate){t.plate.visible=vis;t.plate.material.opacity=Math.min(1,on);}
      if(!vis)return;
      ta.copy(t.local);t.anchor.localToWorld(ta);root.worldToLocal(ta);
      const [W,H]=t.plate?t.plate.userData.size:[1,.3];
      if(ta.y>t.at.y-H/2&&ta.y<t.at.y+H/2)te.set(t.at.x+(ta.x<t.at.x?-W/2:W/2),ta.y,t.at.z);
      else te.set(Math.max(t.at.x-W/2+.1,Math.min(t.at.x+W/2-.1,ta.x)),t.at.y+(ta.y<t.at.y?-H/2:H/2),t.at.z);
      t.dot.position.copy(ta);
      t.rod.position.addVectors(te,ta).multiplyScalar(.5);
      const len=te.distanceTo(ta);
      t.rod.scale.set(1,Math.max(len,1e-4),1);
      t.rod.quaternion.setFromUnitVectors(Y,te.sub(ta).normalize());
    }
    const tRadar=tag(['Front radar, approx.','confirm on your car'],radar,[0,0,.03],-2.5,1.85);
    const tLatch=tag(['Hood latch, centre','under the hood edge'],latch,[0,.03,.02],2.25,1.85);
    const tShut=tag(['Grille shutters','confirm on your car'],blades[1],[-.26,0,0],-2.5,-1.72);
    const tFan=tag(['Radiator and fan','can run with key OFF'],core,[.385,.17,.02],2.15,-1.72);
    const tBracket=tag(['Example only','Fit, route unverified'],bracket,[.085,-.0633,.003],.40,1.85,sea);
    const tLead=tag(['Example only','No route verified'],leadEnd,[0,0,0],.40,1.85,sea);
    const tBumper=tag(['Do not remove or','alter the bumper'],shell,face(-.75,-.30,.01).toArray(),-2.5,1.85,amber);
    // See-through view, nothing removed: the shell turns to a faint ghost.
    const ghosts=[];
    {
      const made=new Map();
      for(const layer of [shell,hoodSkin])layer.traverse(o=>{
        if(!o.isMesh)return;
        let g=made.get(o.material);
        if(!g){g=o.material.clone();g.transparent=true;g.depthWrite=false;made.set(o.material,g);}
        ghosts.push({mesh:o,solid:null,cast:false,ghost:g,base:o.material.opacity});
      });
    }
    locate=i=>{
      if(i===1)return at(radar,'Front radar · confirm on your car',0,0,.02);
      if(i===2)return at(bracket,'Example only · no mount verified',0,-.1,.03);
      if(i===3)return at(leadEnd,'Example only · no cable route verified',0,0,0);
      return null;
    };
    pose=(q,t,study)=>{
      // Line 2 names the radar, shutters, latch and cooling parts: the shell turns
      // see-through just before it starts and stays so through line 3.
      const xray=study?soften(q,.12,.36):inspectDuring(t,.158,.19,.598,.64);
      const swing=study?soften(q,.42,.62):inspectDuring(t,.43,.47,.53,.57);
      const travel=study?soften(q,.66,.86):inspectDuring(t,.50,.525,.565,.592);
      const spin=study?0:soften(t,.30,.36);
      const side=study?0:inspectDuring(t,.62,.67,.76,.805);
      for(const g of ghosts){
        if(xray>.002){
          if(g.mesh.material!==g.ghost){g.solid=g.mesh.material;g.cast=g.mesh.castShadow;g.mesh.material=g.ghost;}
          g.ghost.opacity=g.base*(1-.86*xray);
          g.mesh.castShadow=g.cast&&xray<.3;
        } else if(g.solid&&g.mesh.material===g.ghost){g.mesh.material=g.solid;g.mesh.castShadow=g.cast;}
      }
      for(const b of blades)b.rotation.x=1.1*swing;
      claw.rotation.z=-.85*travel;
      lever.rotation.x=-.25*travel;
      hoodPivot.rotation.x=-.03*travel;
      fan.rotation.z=9*pi*spin;
      const shown=study?soften(q,.3,.4):soften(t,.37,.40);
      bracket.visible=shown>.02;
      bracket.scale.setScalar(Math.max(.001,shown));
      stage.rotation.set(.05+.15*xray,-.05-.2*xray-.28*side-(study?.08*q:0),0,'YXZ');
      stage.position.set(.1,-.06-.12*xray,0);
      stage.scale.setScalar(1);
      root.updateMatrixWorld(true);
      const named=(a,b)=>study?0:soften(t,a,a+.02)*(1-soften(t,b,b+.02));
      showTag(tRadar,study?soften(q,.3,.4):named(.085,.58));
      showTag(tShut,study?soften(q,.32,.42):named(.205,.58));
      showTag(tLatch,study?soften(q,.34,.44):named(.225,.58));
      showTag(tFan,study?soften(q,.36,.46):named(.245,.58));
      const showLead=!study&&t>=.63&&t<.81;
      showTag(tBracket,bracket.visible&&!showLead?1:0);
      showTag(tLead,bracket.visible&&showLead?1:0);
      showTag(tBumper,named(.81,.98));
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
