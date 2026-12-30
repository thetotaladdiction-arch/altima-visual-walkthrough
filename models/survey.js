// Calibration space, measuring and records illustrations for the parked
// 2025 Altima SR AWD. Car numbers come only from Nissan's specification
// table (owner's manual pp. 528-529): length 4,900 mm, width without mirrors
// 1,852 mm, wheelbase 2,825 mm, track 1,595 mm. Width with mirrors is not
// published, so no number is ever printed for it. The four cloths are an
// EXAMPLE of the usual two-long, two-short layout drawn with the proposed
// VseeKan Auto 3D 4Cloth example dimensions. Joying has not supplied a matched profile or placement,
// so every gap, position and pattern stays illustrative and is labelled so.
// Rail entries: seconds, azimuth, elevation, target XYZ, min frame height, width.
const overview=[74,29,0,.61,0,4.35,6.97];
const layout=[90,78,0,.16,0,6.38,10.98];
const frontMat=[90,84,0,.14,3.36,5.61,3.48];
const notebook=[68,21,1.59,1.101,.66,1.93,2.51];
const journal=[68,21,1.73,1.128,.307,1.43,1.51];
// Ground color stays fixed in world space. A small mipmapped tile replaces
// per-pixel procedural noise; the scene owns and disposes the texture.
let concretePixels;
const concreteSize=128;
function concreteTexture(T){
  if(!concretePixels){
    const pixels=new Uint8Array(concreteSize*concreteSize*4);
    function grain(x,y,seed){
      const v=Math.imul(x+seed,374761393)+Math.imul(y+seed,668265263);
      const bits=Math.imul(v^(v>>>13),1274126177);
      return ((bits^(bits>>>16))>>>0)/4294967296;
    }
    function tileNoise(u,v,nx,ny,seed){
      const x=u*nx,y=v*ny,i=Math.floor(x),j=Math.floor(y);
      const fx=x-i,fy=y-j;
      const ax=fx*fx*(3-2*fx),ay=fy*fy*(3-2*fy);
      const left=grain(i,j,seed)*(1-ay)+grain(i,(j+1)%ny,seed)*ay;
      const right=grain((i+1)%nx,j,seed)*(1-ay)+grain((i+1)%nx,(j+1)%ny,seed)*ay;
      return left*(1-ax)+right*ax;
    }
    for(let y=0;y<concreteSize;y++)for(let x=0;x<concreteSize;x++){
      const u=x/concreteSize,v=y/concreteSize,o=(y*concreteSize+x)*4;
      pixels[o]=255*(.65*tileNoise(u,v,4,4,11)+.35*tileNoise(u,v,11,11,23));
      pixels[o+1]=255*(.72*tileNoise(u,v,34,34,41)+.28*grain(x,y,53));
      pixels[o+2]=255*tileNoise(u,v,12,3,37);
      pixels[o+3]=255;
    }
    concretePixels=pixels;
  }
  const tex=new T.DataTexture(concretePixels,concreteSize,concreteSize,T.RGBAFormat);
  tex.wrapS=tex.wrapT=T.RepeatWrapping;
  tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;
  tex.generateMipmaps=true;tex.needsUpdate=true;
  return tex;
}

const shots={
  plan:[
    [0,...overview],[5.17,58,36,0,.52,0,5.27,7.12],
    [9.25,75,62,0,.3,0,6.91,7.71],[11.77,27,41,0,.49,1.06,4.56,5.01],
    [15.85,0,68,0,.26,1.52,4.16,4.58],[17.6,0,68,0,.26,1.52,4.16,4.58],
    [19.28,53,32,2.15,.75,1.75,2.03,2.7],[20.52,55,32,2.15,.75,1.75,2.03,2.7],
    [24.3,...layout],[28.5,...layout],[34,...overview]
  ],
  records:[
    [0,...overview],[4.74,...notebook],[9.28,...notebook],[13.36,67,24,1.57,1.12,.646,2.07,2.61],
    [18.76,...notebook],[22.32,...journal],[27.44,...journal],[30.01,...notebook],[35.9,...overview]
  ],
  fix:[
    [0,...overview],[4.2,61,18,1.021,.975,.66,1.15,1.75],
    [4.4,67,17,1.02,.52,.67,1.92,2.38],[7,74,15,1.03,.52,.67,1.92,2.38],[9.93,54,21,.82,.60,1.03,2.32,2.98],
    // Hold both side and end targets through the center-alignment cue.
    [13.5,...overview],[18.48,...layout],[22.46,90,84,0,.14,0,6.38,10.98],[24.6,90,84,0,.14,0,6.38,10.98],
    [29.6,...layout],[33.1,...overview],[38.8,73,16,.85,.912,.75,1.84,2.91],
    [41.16,70,51,0,.4,0,4.95,7.33],[44.88,...layout],[51,...overview]
  ],
  space:[
    [0,...layout],[3.6,...layout],[6.49,...overview],[10,86,16,.8,.429,1.42,2.18,2.7],
    [15,102,12,.77,.327,-1.385,1.82,2.22],[17.47,...overview],
    [21.04,86,51,1.51,.09,1.24,1.88,2.5],[24.63,90,70,2.16,.09,-1.04,2.32,2.51],
    [26.4,...layout],[30.55,...layout],[33.2,...frontMat],[35.17,...frontMat],[41,...layout]
  ],
  mats:[
    [0,...layout],[5.96,...layout],[10.2,...layout],[13.2,...layout],[21.32,...layout],
    [26.55,...layout],[28.6,90,66,0,.13,0,6.55,11.18],[31.95,90,66,0,.13,0,6.55,11.18],
    [33.55,...layout],[47.5,...layout]
  ],
  dimensions:[
    [0,...overview],[5.7,90,44,.832,.3,.0275,3.54,5.66],
    [10.41,18,50,0,.3,2.35,3.4,5.4],[14.85,90,58,.907,.2,0,3.66,5.97],
    [18.73,90,64,1.281,.21,.03,2.75,4.25],[22.76,90,39,1.075,.21,.03,2.76,4.48],
    [26.93,...overview],[34.75,90,73,0,.37,.03,4.05,6.61],
    [37.73,0,62,0,.2,.85,7.2,7.4],[42.4,0,62,0,.2,.85,7.2,7.4]
  ],
  corners:[
    [0,...layout],[4.94,...frontMat],[10.76,...frontMat],[13.55,90,86,-1.3,.1,3.57,1.64,2.13],
    [17.65,90,86,-1.3,.1,3.57,1.64,2.13],[19.02,90,86,1.3,.1,3.57,1.64,2.13],
    [22.38,90,86,1.3,.1,3.57,1.64,2.13],[25.1,...layout],[29.35,...layout],[36,...overview]
  ],
  seams:[
    [0,...layout],[8.64,...layout],[12.1,90,83,0,.19,0,5.53,7.11],
    [15.7,90,83,0,.19,0,5.53,7.11],[18.1,90,84,-1.55,.08,-2.95,2.94,3.41],
    [19.7,90,84,-1.55,.08,-2.95,2.94,3.41],[21.6,90,84,-1.55,.08,2.95,2.94,3.41],
    [23.2,90,84,-1.55,.08,2.95,2.94,3.41],[24.9,90,82,0,.1,0,5.21,7.27],
    [32.4,90,82,0,.1,0,5.21,7.27],[35.26,104,15,.77,.31,-1.385,1.78,2.3],
    [37.4,104,15,.77,.31,-1.385,1.78,2.3],[43,...overview]
  ]
};
export function surveyRail(id){return shots[id];}
export function makeSurvey(T,root,id) {
  const supported=['plan','records','fix','space','mats','dimensions','corners','seams'];
  if(!supported.includes(id)) return {update(){},study(){}};
  const pi=Math.PI,half=pi/2;
  const clamp=t=>Number.isFinite(t)?Math.min(1,Math.max(0,t)):0;
  const ease=(t,a,b)=>{const u=clamp((t-a)/(b-a));return u*u*(3-2*u);};
  const pulse=(t,a,b,c,d)=>ease(t,a,b)*(1-ease(t,c,d));
  const mix=(a,b,u)=>a+(b-a)*u;
  const material=(color,roughness=.45,metalness=.14)=>new T.MeshStandardMaterial({color,roughness,metalness});
  const flat=color=>new T.MeshBasicMaterial({color,side:T.DoubleSide,toneMapped:false});
  const navy=material(0x202931,.42,.26),rubber=material(0x171a1c,.79,.01),silver=material(0xd2d6d9,.26,.67);
  const amber=material(0xf68723,.38,.1),jade=material(0x128b7f,.49,.08),ivory=material(0xf6f2e7,.76,.01);
  const white=flat(0xf4fbfc),mint=flat(0x32f0ca),gold=flat(0xffaf32),ink=flat(0x102330);
  const steel=material(0x69757e,.28,.78),brass=material(0xce9c5b,.3,.61);
  // True-colour ground set. Cloth, tape and blade take the studio light; the
  // print, chalk and lettering keep their exact colours at every exposure.
  const cloth=material(0xf0f0e9,.96,0),hem=material(0xc2c1b9,.87,0),maskTape=material(0xe8dcc1,.82,0);
  const printedCloth=material(0x171919,.89,0),microfibre=material(0x4a86c6,.95,0);
  const blade=material(0xf6c41c,.4,.22),blueTape=material(0x3a83dc,.55,.04);
  const black=flat(0x0a0b0c),paper=flat(0xf4f6f6),slate=flat(0x15191c),caution=flat(0xf3a43b);
  const teal=flat(0x13b6a2),chalk=flat(0x86bfe9),chalkWhite=flat(0xe1e7ea),redInk=flat(0xd63a2f);
  const cube=new T.BoxGeometry(),disk=new T.CylinderGeometry(1,1,1,32),dome=new T.SphereGeometry(1,24,12);
  // Materials follow each piece through motion. Suppress subpixel texture
  // before it aliases on mobile and keep the printed markings separate.
  function surfaceGrain(mat,frequency,amount,crossGrain,weave=false){
    mat.onBeforeCompile=shader=>{
      shader.vertexShader='varying vec3 vSurveyFinish;\n'+shader.vertexShader.replace('#include <begin_vertex>',
        `#include <begin_vertex>
 vSurveyFinish=transformed*vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));`);
      shader.fragmentShader='varying vec3 vSurveyFinish;\n'+shader.fragmentShader.replace('#include <color_fragment>',
        `#include <color_fragment>
 vec2 surveyUV=vec2(vSurveyFinish.x+.317*vSurveyFinish.y,vSurveyFinish.z+.641*vSurveyFinish.y);
 surveyUV*=vec2(${frequency.toFixed(1)},${(frequency*crossGrain).toFixed(1)});
 vec2 surveyFilter=fwidth(surveyUV);
 float surveyDetail=(sin(surveyUV.x)*sin(surveyUV.y)+.45*sin(dot(surveyUV,vec2(1.83,2.17))))
   *(1.-smoothstep(.55,2.8,max(surveyFilter.x,surveyFilter.y)));
 diffuseColor.rgb*=1.+${amount.toFixed(3)}*surveyDetail${weave?
   "+.052*sin(vSurveyFinish.x*43.1+1.9*sin(vSurveyFinish.z*8.2))*sin(vSurveyFinish.z*31.3)" : ""};`);
    };
    mat.customProgramCacheKey=()=>`survey-finish-${frequency}-${amount}-${crossGrain}-${weave}`;
  }
  for(const m of [cloth,hem,printedCloth])surfaceGrain(m,1740,.138,1.16,true);
  surfaceGrain(microfibre,1450,.115,1.22,true);
  for(const m of [rubber,navy,amber,jade])surfaceGrain(m,3120,.045,.91);
  for(const m of [silver,steel,blade])surfaceGrain(m,1820,.056,.11);
  for(const m of [ivory,maskTape,blueTape])surfaceGrain(m,1570,.069,1.65);
  const put=(p,o,x=0,y=0,z=0)=>{o.position.set(x,y,z);p.add(o);return o;};
  const pickNames=new Map([
    ['Retractable tape','Metric tape measure'],['Hook','Tape end hook'],
    ['Cloth roll','Rolled example calibration cloth'],['Lens','Example camera lens'],
    ['Padded work surface','Padded work surface'],['Example target drawing','Example calibration target drawing'],
    ['Reference stand','Reference stand'],['Service notebook','Service notebook'],
    ['Pencil','Pencil'],['Tire gauge','Tire pressure gauge'],['Microfibre pad','Microfiber cleaning pad'],
    ['Loose camera illustration','Loose camera illustration'],['Ground tape','Ground marking tape'],
    ['Soft target','Soft cone test target'],
  ]);
  const group=(p,name,...xyz)=>{
    const g=put(p,new T.Group(),...xyz);g.name=name;
    const label=pickNames.get(name);
    if(label) g.userData.pickLabel=label;
    else if(name.endsWith(' example cloth')) g.userData.pickLabel=name.replace('example cloth','example calibration cloth');
    else if(name.startsWith('Loose kit example · confirm on your car · ')) g.userData.pickLabel='Loose camera example · '+name.split(' · ').at(-1);
    return g;
  };
  const mesh=(p,g,m,...xyz)=>put(p,new T.Mesh(g,m),...xyz);
  const box=(p,m,x,y,z,w,h,d)=>{
    const o=mesh(p,cube,m,x,y,z);o.scale.set(w,h,d);return o;
  };
  // Fillet the housing edges without changing any of the specified envelopes.
  // Keep the straight faces to a single span and share repeated profiles.
  const rounded=new Map();
  function casework(p,m,x,y,z,w,h,d,r){
    r=Math.min(r,w*.48,h*.48,d*.48);
    const key=[w,h,d,r].join('/');
    if(!rounded.has(key)){
      const g=new T.BoxGeometry(1,1,1,5,5,5),{position:pos,normal:norm}=g.attributes;
      const offset=new T.Vector3(),corner=new T.Vector3();
      for(let i=0;i<pos.count;i++){
        const side=(t,size)=>Math.sign(t)*(size/2-r);
        const a=pos.getX(i),b=pos.getY(i),c=pos.getZ(i);
        corner.set(side(a,w),side(b,h),side(c,d));
        const f=t=>Math.sign(t)*Math.max(0,Math.abs(t)-.10001);
        offset.set(f(a),f(b),f(c)).normalize();
        norm.setXYZ(i,offset.x,offset.y,offset.z);
        corner.addScaledVector(offset,r);
        pos.setXYZ(i,corner.x,corner.y,corner.z);
      }
      rounded.set(key,g);
    }
    return mesh(p,rounded.get(key),m,x,y,z);
  }
  const cyl=(p,m,x,y,z,r,h,axis='y')=>{
    const o=mesh(p,disk,m,x,y,z);o.scale.set(r,h,r);
    if(axis==='z')o.rotation.x=half;
    if(axis==='x')o.rotation.z=half;
    return o;
  };
  const tori=new Map();
  const ring=(p,m,x,y,z,r,line,axis='y')=>{
    const key=r+'/'+line;
    if(!tori.has(key))tori.set(key,new T.TorusGeometry(r,line,6,36));
    const o=mesh(p,tori.get(key),m,x,y,z);
    if(axis==='x')o.rotation.y=half;
    if(axis==='y')o.rotation.x=half;
    return o;
  };
  // Nissan specification table: the only dimensional authority for the car.
  // Front is +Z, the driver's (left) side is +X, the ground is Y=0.
  const CAR={half:1.852/2,end:4.9/2,rear:-1.385,front:1.44,track:1.595/2,wheel:.3353};
  root.updateMatrixWorld(true);
  // Mirror tips come from the drawn body and are used for position only.
  const mirror={x:1.085,y:1.036,z:.67};
  {
    const shell=root.getObjectByName('Piano black'),pos=shell?.geometry?.attributes?.position;
    if(pos){
      const v=new T.Vector3();let best=-1;
      for(let i=0;i<pos.count;i++){
        v.fromBufferAttribute(pos,i).applyMatrix4(shell.matrixWorld);
        if(v.x>best&&v.y>.75&&v.y<1.3&&v.z>.2&&v.z<1.3){best=v.x;mirror.x=v.x;mirror.y=v.y;mirror.z=v.z;}
      }
    }
  }
  // The host drew simple stand-ins for the cloths, joins and plan lines.
  // Replace them with the detailed versions below and free their buffers.
  const marks=root.children.filter(o=>o.geometry?.parameters?.outerRadius===.15);
  const stale=root.children.filter(o=>{
    const q=o.isMesh&&o.geometry?.type==='BoxGeometry'?o.geometry.parameters:null;
    return o.isGroup&&o.children.some(c=>c.geometry?.parameters?.width===4.4)||q&&(q.width===1.63||
      q.width===.029&&q.height===.016||q.width===.23&&q.height===.019);
  });
  for(const o of stale){root.remove(o);o.traverse(m=>{m.geometry?.dispose();m.material?.dispose?.();});}
  const g=group(root,'Inspection tools · '+id);
  const contactPlane=new T.PlaneGeometry(1,1);
  const contactMaterial=new T.ShaderMaterial({transparent:true,depthWrite:false,
    vertexShader:`varying vec2 vContact;
 void main(){vContact=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 vContact;
 void main(){vec2 q=(vContact-.5)*2.;float d=dot(q,q);
 gl_FragColor=vec4(.019,.023,.027,.4*exp(-3.8*d)*(1.-smoothstep(.52,1.,d)));}`});
  function contact(p,x,z,w,d,yaw=0,y=.0002){
    const o=mesh(p,contactPlane,contactMaterial,x,y,z);
    o.name='Close contact shadow';o.rotation.set(-half,0,yaw,'YXZ');o.scale.set(w,d,1);o.renderOrder=-1;
    return o;
  }
  function clothContact(holder,width){
    // Centered under the deployed rectangle. The shadow never changes mat
    // dimensions or becomes visible over the printed targets.
    const size=new T.Vector2(.104,width+.104);
    const material=new T.ShaderMaterial({
      transparent:true,depthWrite:false,uniforms:{span:{value:size}},
      vertexShader:`varying vec2 vClothContact;
        void main(){
          vClothContact=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
      fragmentShader:`varying vec2 vClothContact;
        uniform vec2 span;
        void main(){
          vec2 edge=abs((vClothContact-.5)*span)-(.5*span-vec2(.052));
          float d=length(max(edge,vec2(0.)))+min(max(edge.x,edge.y),0.);
          float alpha=.29*(1.-smoothstep(-.008,.052,d));
          gl_FragColor=vec4(.026,.023,.020,alpha);
        }`
    });
    const shadow=mesh(holder,contactPlane,material,0,.00022,0);
    shadow.name='Calibration cloth contact';
    shadow.rotation.x=-half;shadow.userData.pickIgnore=true;shadow.renderOrder=-1;
    return {shadow,size};
  }
  const steps=[],cues=[];
  let seconds=0;
  // Associate each narration interval with an actual feature of the model.
  function cue(start,end,parent,label,x=0,y=0,z=0){
    cues.push({start,end,parent,label,local:new T.Vector3(x,y,z)});
  }
  function walkFocus(chapter,sec){
    if(chapter!==id)return null;
    const c=cues.find(a=>sec>=a.start&&sec<a.end);
    if(!c)return null;
    for(let q=c.parent;q;q=q.parent)if(!q.visible)return null;
    return {point:c.local.clone().applyMatrix4(c.parent.matrixWorld),label:c.label};
  }

  // Flat vector sketches: strokes, rectangles and triangles merged into one
  // buffer. Text reads along +X with its top towards -Z.
  function sketch(){
    const v=[],ix=[];
    const quad=(ax,az,bx,bz,cx,cz,dx,dz)=>{
      const k=v.length/3;v.push(ax,0,az,bx,0,bz,cx,0,cz,dx,0,dz);ix.push(k,k+1,k+2,k,k+2,k+3);
    };
    const sk={
      get empty(){return !v.length;},
      get count(){return v.length/3;},
      seg(x1,z1,x2,z2,h,cap=h){
        let dx=x2-x1,dz=z2-z1;const n=Math.hypot(dx,dz);
        if(n<1e-9)return sk;
        dx/=n;dz/=n;
        const ox=-dz*h,oz=dx*h,ax=x1-dx*cap,az=z1-dz*cap,bx=x2+dx*cap,bz=z2+dz*cap;
        quad(ax+ox,az+oz,bx+ox,bz+oz,bx-ox,bz-oz,ax-ox,az-oz);return sk;
      },
      line(pts,h,cap=h){for(let i=1;i<pts.length;i++)sk.seg(...pts[i-1],...pts[i],h,cap);return sk;},
      rect(x1,z1,x2,z2){quad(x1,z1,x1,z2,x2,z2,x2,z1);return sk;},
      tri(ax,az,bx,bz,cx,cz){const k=v.length/3;v.push(ax,0,az,bx,0,bz,cx,0,cz);ix.push(k,k+1,k+2);return sk;},
      dash(x1,z1,x2,z2,h,on,off){
        const n=Math.hypot(x2-x1,z2-z1);
        for(let t=0;t<n-1e-6;t+=on+off){
          const a=t/n,b=Math.min(n,t+on)/n;
          sk.seg(mix(x1,x2,a),mix(z1,z2,a),mix(x1,x2,b),mix(z1,z2,b),h,0);
        }
        return sk;
      },
      outline(x1,z1,x2,z2,h,dash=0){
        const c=[[x1,z1],[x2,z1],[x2,z2],[x1,z2],[x1,z1]];
        for(let i=1;i<5;i++)dash?sk.dash(...c[i-1],...c[i],h,dash,dash*.6):sk.seg(...c[i-1],...c[i],h);
        return sk;
      },
      build(normals=false){
        const geo=new T.BufferGeometry();
        geo.setAttribute('position',new T.Float32BufferAttribute(v,3));
        if(normals)geo.setAttribute('normal',new T.Float32BufferAttribute(v.map((_,i)=>i%3===1?1:0),3));
        geo.setIndex(ix);geo.computeBoundingSphere();return geo;
      }
    };
    return sk;
  }
  // Monoline lettering on a 6-unit cap height. It is geometry, so labels and
  // tape numerals stay sharp at any zoom and cost one draw call per label.
  const arc=(cx,cy,rx,ry,a0,a1,n=10)=>Array.from({length:n+1},(_,i)=>{
    const a=(a0+(a1-a0)*i/n)*pi/180;return [cx+rx*Math.cos(a),cy+ry*Math.sin(a)];
  });
  const glyphs={
    ' ':[2.2,[]],
    '0':[4,[arc(2,3,2,3,0,360,20)]],
    '1':[3.2,[[[.6,4.7],[2,6],[2,0]]]],
    '2':[4,[[...arc(2,4.1,1.9,1.9,160,-28,10),[0,0],[4,0]]]],
    '3':[4,[arc(2,4.55,1.8,1.45,150,-90,9),arc(2,1.55,2,1.55,90,-150,10)]],
    '4':[4.2,[[[3.2,0],[3.2,6],[0,1.6],[4.2,1.6]]]],
    '5':[4,[[[3.7,6],[.5,6],[.25,3.3],...arc(1.95,1.95,2,1.95,128,-148,12)]]],
    '6':[4,[arc(2.15,3.1,1.85,2.9,72,196,8),arc(2,1.9,2,1.9,0,360,16)]],
    '7':[4,[[[0,6],[4,6],[1.3,0]]]],
    '8':[4,[arc(2,4.55,1.7,1.45,0,360,14),arc(2,1.55,2,1.55,0,360,16)]],
    '9':[4,[arc(2,4.1,2,1.9,0,360,16),arc(1.75,4.1,2.25,4.1,0,-106,10)]],
    A:[4.4,[[[0,0],[2.2,6],[4.4,0]],[[.75,2],[3.65,2]]]],
    B:[4,[[[0,0],[0,6],[2.4,6],...arc(2.4,4.5,1.35,1.5,90,-90,8),[0,3]],[[2.6,3],...arc(2.6,1.5,1.4,1.5,90,-90,8),[0,0]]]],
    C:[4.2,[arc(2.3,3,2.2,3,42,318,16)]],
    D:[4.2,[[[0,0],[0,6],[1.7,6],...arc(1.7,3,2.5,3,90,-90,12),[0,0]]]],
    E:[3.8,[[[3.8,6],[0,6],[0,0],[3.8,0]],[[0,3.1],[3.2,3.1]]]],
    F:[3.6,[[[3.6,6],[0,6],[0,0]],[[0,3.1],[3.1,3.1]]]],
    G:[4.4,[[...arc(2.3,3,2.2,3,42,330,16),[4.2,2.7],[2.5,2.7]]]],
    H:[4,[[[0,0],[0,6]],[[4,0],[4,6]],[[0,3.1],[4,3.1]]]],
    I:[.2,[[[.1,0],[.1,6]]]],
    J:[3.4,[[[3.4,6],[3.4,1.7],...arc(1.7,1.7,1.7,1.7,0,-180,10)]]],
    K:[4,[[[0,0],[0,6]],[[3.9,6],[0,2.1]],[[1.35,3.4],[4,0]]]],
    L:[3.5,[[[0,6],[0,0],[3.5,0]]]],
    M:[4.8,[[[0,0],[0,6],[2.4,1.4],[4.8,6],[4.8,0]]]],
    N:[4,[[[0,0],[0,6],[4,0],[4,6]]]],
    O:[4.8,[arc(2.4,3,2.4,3,0,360,22)]],
    P:[3.9,[[[0,0],[0,6],[2.3,6],...arc(2.3,4.35,1.6,1.65,90,-90,8),[0,2.7]]]],
    Q:[4.8,[arc(2.4,3,2.4,3,0,360,22),[[2.9,1.3],[4.9,-.3]]]],
    R:[4,[[[0,0],[0,6],[2.3,6],...arc(2.3,4.4,1.6,1.6,90,-90,8),[0,2.8]],[[2,2.8],[4,0]]]],
    S:[4,[[...arc(2,4.5,1.9,1.5,22,270,10),...arc(2,1.5,2,1.5,90,-158,10)]]],
    T:[4.4,[[[0,6],[4.4,6]],[[2.2,6],[2.2,0]]]],
    U:[4,[[[0,6],[0,1.9],...arc(2,1.9,2,1.9,180,360,10),[4,6]]]],
    V:[4.4,[[[0,6],[2.2,0],[4.4,6]]]],
    W:[5.8,[[[0,6],[1.45,0],[2.9,4.8],[4.35,0],[5.8,6]]]],
    X:[4.2,[[[0,0],[4.2,6]],[[0,6],[4.2,0]]]],
    Y:[4.2,[[[0,6],[2.1,3],[4.2,6]],[[2.1,3],[2.1,0]]]],
    Z:[4,[[[0,6],[4,6],[0,0],[4,0]]]],
    c:[3.4,[arc(1.95,2,1.85,2,40,320,12)]],
    m:[5.2,[[[0,0],[0,4]],[[0,2.9],...arc(1.3,2.9,1.3,1.1,180,0,6),[2.6,0]],[[2.6,2.9],...arc(3.9,2.9,1.3,1.1,180,0,6),[5.2,0]]]],
    p:[3.8,[[[0,4],[0,-2]],arc(1.9,2,1.9,2,0,360,14)]],
    '.':[.2,[[[.1,0],[.1,.1]]]],
    ',':[.6,[[[.4,.3],[.4,0],[0,-.9]]]],
    '-':[2.6,[[[.1,2.7],[2.5,2.7]]]],
    '×':[2.8,[[[.1,1.3],[2.7,3.9]],[[.1,3.9],[2.7,1.3]]]],
    '/':[2.6,[[[0,-.3],[2.6,6.3]]]],
    '?':[3.8,[[...arc(1.9,4.3,1.8,1.6,165,-62,10),[1.9,2.1],[1.9,1.4]],[[1.9,0],[1.9,.1]]]],
    '=':[3.4,[[[.1,1.9],[3.3,1.9]],[[.1,3.5],[3.3,3.5]]]],
    ':':[.2,[[[.1,0],[.1,.1]],[[.1,3.4],[.1,3.5]]]],
    '·':[.2,[[[.1,2.7],[.1,2.8]]]],
    '(':[1.6,[arc(2.5,3,2.2,3.5,124,236,8)]],
    ')':[1.6,[arc(-.9,3,2.2,3.5,56,-56,8)]],
    '+':[3.4,[[[.1,2.8],[3.3,2.8]],[[1.7,1.2],[1.7,4.4]]]],
    '→':[4.4,[[[0,2.8],[4.2,2.8]],[[2.8,4.2],[4.3,2.8],[2.8,1.4]]]],
    '✓':[4.4,[[[0,2.7],[1.5,.6],[4.4,5.4]]]],
    "'":[.2,[[[.1,6],[.1,4.6]]]]
  };
  function letter(sk,str,x,z,size,{align=0,weight=.8}={}){
    const s=size/6,gap=1.6,chars=[...str].map(c=>glyphs[c]||glyphs[c.toUpperCase()]||glyphs['?']);
    const width=(chars.reduce((a,[w])=>a+w+gap,0)-gap)*s,h=weight*s/2;
    let cx=x-align*width;
    for(const [w,lines] of chars){
      for(const line of lines)for(let i=1;i<line.length;i++)
        sk.seg(cx+line[i-1][0]*s,z-line[i-1][1]*s,cx+line[i][0]*s,z-line[i][1]*s,h);
      cx+=(w+gap)*s;
    }
    return width;
  }
  function plateGeo(w,d,r){
    const s=new T.Shape(),x=-w/2,y=-d/2;
    s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);
    s.lineTo(x+w,y+d-r);s.quadraticCurveTo(x+w,y+d,x+w-r,y+d);
    s.lineTo(x+r,y+d);s.quadraticCurveTo(x,y+d,x,y+d-r);
    s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);
    const geo=new T.ShapeGeometry(s,5);geo.rotateX(-half);return geo;
  }
  // A flat floor sign. The text reads along local +X; yaw turns it to the view.
  function tag(p,text,x,z,size,{yaw=half,ink=paper,plate=slate,y=.0042,weight=.82}={}){
    const holder=group(p,'Label · '+text,x,y,z);holder.rotation.y=yaw;
    holder.userData.pickIgnore=true;
    const sk=sketch(),w=letter(sk,text,0,size/2,size,{align:.5,weight});
    if(plate)mesh(holder,plateGeo(w+size*1.3,size*2.25,size*.55),plate);
    mesh(holder,sk.build(),ink,0,.0011,0);
    for(const o of holder.children)o.visible=false; // no painted signs on the ground
    holder.visible=false;
    return holder;
  }
  const vis=(o,v)=>{o.visible=v>.004;if(o.visible)o.scale.setScalar(.6+.4*Math.min(1,v));};
  const show=(o,v)=>{o.visible=v>.004;};
  // Dimension line with arrowheads that end exactly on the two points.
  function dims(sk,x1,z1,x2,z2,h,head=.07){
    let dx=x2-x1,dz=z2-z1;const n=Math.hypot(dx,dz);dx/=n;dz/=n;
    const ox=-dz*head*.36,oz=dx*head*.36,tx=-dz*head*.8,tz=dx*head*.8;
    sk.seg(x1+dx*head*.9,z1+dz*head*.9,x2-dx*head*.9,z2-dz*head*.9,h,0);
    sk.tri(x1,z1,x1+dx*head+ox,z1+dz*head+oz,x1+dx*head-ox,z1+dz*head-oz);
    sk.tri(x2,z2,x2-dx*head+ox,z2-dz*head+oz,x2-dx*head-ox,z2-dz*head-oz);
    sk.seg(x1+tx,z1+tz,x1-tx,z1-tz,h*.8,0);sk.seg(x2+tx,z2+tz,x2-tx,z2-tz,h*.8,0);
    return sk;
  }

  // An even reference surface. Texture adds scale without putting a seam or
  // a painted mark near any of the illustrative calibration targets.
  if(root.parent?.isScene){
    const ground=new T.MeshBasicMaterial({
      color:0x62615e,map:concreteTexture(T),transparent:true,depthWrite:false,toneMapped:false
    });
    ground.onBeforeCompile=shader=>{
      shader.vertexShader='varying vec2 vGround;\n'+shader.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\n vGround=(modelMatrix*vec4(transformed,1.)).xz;');
      shader.fragmentShader='varying vec2 vGround;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
        vec3 broad=texture2D(map,vGround*.31).rgb;
        float grit=texture2D(map,vGround*2.4).g;
        float fade=length(vGround/vec2(8.6,10.8));
        diffuseColor.rgb*=.99+.23*(broad.r-.5)+.10*(broad.b-.5)+.09*(grit-.5);
        diffuseColor.a*=1.-smoothstep(.56,1.,fade);`);
    };
    ground.customProgramCacheKey=()=>'survey-concrete-v66';
    const floor=mesh(root.parent,new T.PlaneGeometry(28,32),ground,0,-.009,0);
    floor.name='Workshop floor';floor.rotation.x=-half;floor.renderOrder=-3;
  }

  // Marks the owner tapes down while the car is intact: the four corners of
  // the parked footprint and both mirror tips, dropped to the ground.
  const corners=(()=>{
    const sk=sketch(),t=.024,cx=CAR.half+.07,cz=CAR.end+.07,leg=.3;
    for(const sx of [-1,1])for(const sz of [-1,1]){
      sk.seg(sx*cx,sz*cz,sx*cx,sz*(cz-leg),t);sk.seg(sx*cx,sz*cz,sx*(cx-leg),sz*cz,t);
    }
    const m=mesh(g,sk.build(true),maskTape,0,.0004,0);m.name='Parking spot corner marks';return m;
  })();
  const crosses=(()=>{
    const sk=sketch(),t=.024;
    for(const s of [-1,1]){const x=s*mirror.x,z=mirror.z;sk.seg(x-.11,z,x+.11,z,t,0);sk.seg(x,z-.11,x,z+.11,t,0);}
    const m=mesh(g,sk.build(true),maskTape,0,.0008,0);m.name='Mirror tip marks';return m;
  })();
  // The records step is about the notebook; the floor marks wait off camera.
  if(id==='records')corners.visible=crosses.visible=false;

  // The vehicle stays chocked for the parked camera exercises. Both faces
  // of the same wheel pair remain supported when test material comes away.
  const chocks=[];
  if(!['plan','records'].includes(id)){
    const chockShell=material(0xcc8c2e,.66,.04);
    surfaceGrain(chockShell,2670,.051,.92);
    const wedge=new T.Shape();
    wedge.moveTo(0,0);wedge.lineTo(.23,0);wedge.lineTo(.21,.12);
    wedge.lineTo(.17,.12);wedge.closePath();
    const geo=new T.ExtrudeGeometry(wedge,{depth:.174,bevelSegments:2,bevelThickness:.006,bevelSize:.006});
    for(const side of [-1,1])for(const end of [-1,1]){
      const pad=mesh(g,geo,chockShell,side*.7975+end*.087,.009,-1.385+end*.129);
      pad.rotation.y=-end*half;chocks.push(pad);
      contact(g,side*.7975,pad.position.z+end*.113,.25,.32);
      casework(pad,rubber,.115,-.003,.087,.222,.006,.166,.003);
      for(const x of [.063,.094,.125,.156]){
        const ridge=box(pad,navy,x,x*.12/.17+.0018,.087,.006,.003,.142);
        ridge.rotation.z=Math.atan2(.12,.17);
      }
      if(side===1&&end===-1){
        if(id==='seams')cue(35.26,36.93,pad,'Keep chocks in place',.195,.12,.087);
        if(id==='space')cue(14.74,15.86,pad,'Wheel chock',.195,.12,.087);
      }
    }
  }

  // Metric tape: blade along local +X from the hook. Ticks every 5 mm,
  // numbers every 10 cm (metres in red). Marks past the housing fold into
  // it, so the printed spacing never stretches as the blade runs out.
  const bladeW=.032,bladeY=.0042;
  function rule(x,z,angle,length,{numbered=true}={}){
    const frame=group(g,'Retractable tape',x,0,z);frame.rotation.y=angle;
    const strip=box(frame,blade,0,bladeY,0,length,.0011,bladeW);
    const marks=sketch(),reds=sketch(),edge=-bladeW/2+.0013;
    for(let j=1;j<=Math.floor(length*200);j++){
      const t=j*.005,reach=j%20===0?.0125:j%10===0?.009:j%2===0?.0065:.0038;
      marks.seg(t,edge,t,edge+reach,.00045,0);
      if(numbered&&j%20===0){const n=j/2;letter(n%100?marks:reds,String(n),t,.0122,.0104,{align:.5,weight:.95});}
    }
    // The printed tick positions stay fixed. Only the reel's edge changes.
    // Clip marks on the GPU instead of copying the entire vertex buffer at 60 fps.
    const tapeEnd={value:0};
    const clip=[[marks,black],[reds,redInk]].filter(([s])=>!s.empty).map(([s,m])=>{
      const printed=m.clone();
      printed.onBeforeCompile=shader=>{
        shader.uniforms.tapeEnd=tapeEnd;
        shader.vertexShader='varying float vTapeX;\n'+shader.vertexShader.replace('#include <begin_vertex>',
          '#include <begin_vertex>\n vTapeX=transformed.x;');
        shader.fragmentShader='varying float vTapeX;\n uniform float tapeEnd;\n'+
          shader.fragmentShader.replace('#include <clipping_planes_fragment>',
            '#include <clipping_planes_fragment>\n if(vTapeX>tapeEnd)discard;');
      };
      printed.customProgramCacheKey=()=>'survey-metric-tape-v66';
      return mesh(frame,s.build(),printed,0,bladeY+.0006,0);
    });
    const hook=group(frame,'Hook');
    box(hook,steel,-.0035,.0029,0,.0016,.0058,bladeW+.004);
    box(hook,steel,.007,bladeY+.0007,0,.021,.0012,bladeW+.002);
    for(const d of [-.008,.008])cyl(hook,silver,.009,bladeY+.0014,d,.0022,.0012);
    const reel=group(frame,'Reel');
    casework(reel,rubber,.046,.044,0,.092,.088,.044,.012);
    casework(reel,amber,.046,.044,0,.082,.078,.048,.011);
    for(const s of [-1,1]){
      casework(reel,navy,.06,.057,s*.0225,.037,.049,.004,.002);
      for(const y of [.044,.05,.056,.062,.068])box(reel,rubber,.068,y,s*.0248,.012,.0016,.001);
    }
    for(const s of [-1,1]){cyl(reel,steel,.046,.044,s*.025,.018,.003,'z');cyl(reel,silver,.046,.044,s*.0268,.006,.002,'z');}
    casework(reel,silver,.014,.086,0,.024,.01,.02,.003);
    box(reel,rubber,.002,bladeY+.004,0,.006,.009,bladeW+.006);
    contact(reel,.046,0,.136,.083);
    const set=u=>{
      const d=clamp(u)*length;
      strip.position.x=d*.5;strip.scale.x=Math.max(.0001,d);
      strip.visible=d>.002;reel.position.x=d;
      tapeEnd.value=d-.001;
      for(const printed of clip)printed.visible=d>.01;
    };
    set.frame=frame;
    return set;
  }

  // Example cloths, positions illustrative. Lengths run along local X so one
  // roller serves every piece. Long: 4.4 x 1.2 m, two 60 cm squares, a 7 x 5
  // checker of 20 cm cells and centre ticks. Short: 1.6 x 1.2 m, 7 x 5 checker.
  // The first illustrated preset puts the short cloths by the front doors.
  // Visual reference only. Enter distances from the matching app diagram.
  const sideCenter=.90;
  const LAYOUT=[
    {name:'Front example cloth',long:true,x:0,z:3.6,yaw:0,nudge:[.23,.2]},
    {name:'Rear example cloth',long:true,x:0,z:-3.6,yaw:pi,nudge:[-.23,-.2]},
    {name:'Left example cloth',long:false,x:2.05,z:sideCenter,yaw:half,nudge:[.16,.22]},
    {name:'Right example cloth',long:false,x:-2.05,z:sideCenter,yaw:-half,nudge:[-.16,-.22]}
  ];
  function makeCloth(spec){
    const len=spec.long?4.4:1.6,wid=1.2;
    const holder=group(g,spec.name,spec.x,0,spec.z);holder.rotation.y=spec.yaw;
    const base=mesh(holder,sketch().rect(-len/2,-wid/2,len/2,wid/2).build(true),cloth,0,.0012,0);
    const {shadow,size}=clothContact(holder,wid);
    const print=sketch();
    if(spec.long){
      for(const s of [-1,1])print.rect(Math.min(s*1.3,s*1.9),-.3,Math.max(s*1.3,s*1.9),.3); // both black squares face up
      for(const s of [-1,1])print.rect(-.005,Math.min(s*.545,s*.6),.005,Math.max(s*.545,s*.6));
    }
    for(let i=0;i<7;i++)for(let j=0;j<5;j++)if((i+j)%2===0)print.rect(-.7+i*.2,-.5+j*.2,-.5+i*.2,-.3+j*.2);
    const printed=mesh(holder,print.build(true),printedCloth,0,.0024,0);
    const edging=sketch().outline(-len/2+.003,-wid/2+.003,len/2-.003,wid/2-.003,.0045)
      .outline(-len/2+.012,-wid/2+.012,len/2-.012,wid/2-.012,.0016);
    const binding=mesh(holder,edging.build(true),hem,0,.0018,0);
    const guide=sketch(),hw=.0075;
    guide.outline(-len/2-.035,-wid/2-.035,len/2+.035,wid/2+.035,hw).outline(-.718,-.518,.718,.518,hw);
    if(spec.long)for(const s of [-1,1])guide.outline(Math.min(s*1.282,s*1.918),-.318,Math.max(s*1.282,s*1.918),.318,hw);
    const outline=mesh(holder,guide.build(),teal,0,.003,0);outline.visible=false;outline.userData.pickIgnore=true;
    const roll=group(holder,'Cloth roll');
    cyl(roll,cloth,0,0,0,1,wid+.008,'z');
    for(const s of [-1,1])cyl(roll,hem,0,0,s*(wid/2+.006),1,.004,'z');
    const clip=[base,printed,binding].map(m=>{const a=m.geometry.attributes.position;return {a,x0:Float32Array.from({length:a.count},(_,i)=>a.getX(i))};});
    const R0=spec.long?.05:.034,core=.015,out=new T.Vector2(spec.x,spec.z).normalize();
    let shown=-1;
    return {spec,holder,outline,len,wid,
      // u: share unrolled. ready: the roll is carried in just before it is
      // laid, so the ground stays clear until the cloth goes down.
      lay(u,ready=1){
        u=clamp(u);ready=clamp(ready);
        if(u!==shown){
          shown=u;const edge=-len/2+len*u;
          for(const {a,x0} of clip){for(let i=0;i<a.count;i++)a.array[3*i]=Math.min(x0[i],edge);a.needsUpdate=true;}
        }
        base.visible=printed.visible=binding.visible=u>.0005;
        shadow.visible=u>.018&&holder.position.y<.004;
        shadow.position.x=(u-1)*len*.5;
        size.x=u*len+.104;shadow.scale.set(size.x,size.y,1);
        const r=Math.sqrt(core*core+(R0*R0-core*core)*(1-u))*Math.max(.001,ready);
        roll.visible=u<.9995&&ready>.002;roll.scale.set(r,r,Math.max(.001,ready));
        roll.position.set(-len/2+len*u,r+.0012,0);roll.rotation.z=-len*u/R0*1.6;
      },
      place(adjust,lift=0){
        holder.position.set(spec.x+spec.nudge[0]*(1-adjust)+out.x*1.4*lift,.28*Math.sin(pi*lift),
          spec.z+spec.nudge[1]*(1-adjust)+out.y*1.4*lift);
        holder.visible=lift<.9999;holder.scale.setScalar(Math.max(.0001,1-lift));
        shadow.visible=shown>.018&&holder.position.y<.004;
      }
    };
  }
  const cloths=['fix','space','mats','corners','seams'].includes(id)?LAYOUT.map(makeCloth):[];
  if(cloths.length)cloths.forEach(c=>{c.lay(1);c.place(1);});
  const clothTags=['fix','space','mats'].includes(id)?cloths.map(({spec})=>spec.long?
    tag(g,'EXAMPLE CLOTH 4.4 × 1.2 m',2.5,spec.z,.085,{plate:caution,ink:slate}):
    tag(g,'EXAMPLE CLOTH 1.6 × 1.2 m',spec.x*1.45,spec.z,.085,{plate:caution,ink:slate})):[];
  // Floor rectangle [x1,z1,x2,z2] of an example cloth, whichever way it turns.
  const turned=yaw=>Math.abs(Math.sin(yaw))>.5;
  const span=({long,x,z,yaw})=>{
    const along=long?2.2:.8,hx=turned(yaw)?.6:along,hz=turned(yaw)?along:.6;
    return [x-hx,z-hz,x+hx,z+hz];
  };

  // Four camera pictures meet along lines from the body corners. Zones and
  // joins are illustrative; the app decides the real stitching.
  function views(){
    const set=group(g,'Four camera views (illustrative)');
    const R=2.5,w=CAR.half,e=CAR.end,zones={},labels={};
    const polys={
      front:[[-w,e],[w,e],[w+R,e+R],[-w-R,e+R]],rear:[[w,-e],[-w,-e],[-w-R,-e-R],[w+R,-e-R]],
      left:[[w,e],[w,-e],[w+R,-e-R],[w+R,e+R]],right:[[-w,-e],[-w,e],[-w-R,e+R],[-w-R,-e-R]]
    };
    const hues={front:0x1fc8b1,rear:0xf0a23c,left:0x4f8ff0,right:0xb877f2};
    const spots={front:[0,4.55],rear:[0,-4.55],left:[2.98,-2.75],right:[-2.98,2.75]};
    for(const [name,pts] of Object.entries(polys)){
      const c=new T.Color(hues[name]),geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(pts.flatMap(([x,z])=>[x,0,z]),3));
      geo.setAttribute('color',new T.Float32BufferAttribute(pts.flatMap((_,i)=>[c.r,c.g,c.b,i<2?.44:0]),4));
      geo.setIndex([0,1,2,0,2,3]);geo.computeBoundingSphere();
      zones[name]=mesh(set,geo,new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,
        side:T.DoubleSide,toneMapped:false}),0,.006,0);
      zones[name].renderOrder=1;zones[name].userData.pickIgnore=true;
      labels[name]=tag(set,name.toUpperCase()+' VIEW',...spots[name],.1,{plate:flat(hues[name]),ink:slate,y:.007});
    }
    const join=sketch();
    for(const sx of [-1,1])for(const sz of [-1,1])join.dash(sx*w,sz*e,sx*(w+R*.86),sz*(e+R*.86),.008,.09,.06);
    const joins=mesh(set,join.build(),paper,0,.0075,0);
    set.visible=false;
    return {set,zones,labels,joins,
      show(v,weights={}){
        set.visible=v>.004;if(!set.visible)return;
        for(const [k,m] of Object.entries(zones)){const w=weights[k]??1;m.material.opacity=v*w;vis(labels[k],v*w);}
        show(joins,v);
      }};
  }
  const zones=['space','fix','mats','corners','seams'].includes(id)?views():null;

  // Loose kit examples in open space. The original rear camera belongs
  // to the sedan itself and stays visible above the license plate.
  const examples=root.userData.locations;
  if(['space','mats','corners','seams'].includes(id)){
    const lens=material(0x0d1b26,.12,.5);
    for(const [name,yaw,tilt] of [['front',0,.35],['rear',pi,.5],['left',half,1.05],['right',-half,1.05]]){
      const loc=examples[name];
      const pod=group(g,'Loose kit example · confirm on your car · '+name,...loc);pod.rotation.y=yaw;
      const head=group(pod,'Lens',0,0,0);head.rotation.x=tilt;
      casework(head,rubber,0,0,-.012,.046,.034,.03,.008);
      cyl(head,steel,0,0,.004,.0135,.008,'z');
      ring(head,navy,0,0,.0082,.0118,.0013,'z');
      mesh(head,dome,lens,0,0,.008).scale.set(.0105,.0105,.004);
    }
  }
  // Chalk centreline snapped before the cloths go down; the cloths cover it.
  const centreline=['space','mats'].includes(id)?(()=>{
    const sk=sketch();for(const s of [-1,1])sk.dash(0,s*(CAR.end+.06),0,s*4.72,.0045,.16,.045);
    const m=mesh(g,sk.build(),chalk,0,.0003,0);m.visible=false;return m;
  })():null;

  if(id==='plan'||id==='dimensions'){
    const wheel=id==='dimensions';
    if(!wheel) {
      // 1. Car length beside the driver's side, hooked on the front bumper line.
      const length=rule(1.42,CAR.end,half,4.9+.26);
      const ends=sketch();
      for(const s of [-1,1])ends.dash(CAR.half+.05,s*CAR.end,1.5,s*CAR.end,.0045,.05,.03);
      const endLines=mesh(g,ends.build(),chalkWhite,0,.0016,0);
      const lengthTag=tag(g,'4,900 mm · NO PLATE BRACKET',2.5,-.1,.095);
      cue(6.4,11.2,lengthTag,'Car length 4,900 mm');
      // 2. Room to open the doors, hood and trunk. Arcs show the idea only.
      const room=sketch(),hw=.0045;
      for(const s of [-1,1]){
        for(const [hz,len] of [[1.05,1.08],[-.05,.9]]){
          const hx=s*CAR.half,pts=[];
          for(let k=0;k<=20;k++){const a=k/20*1.19;pts.push([hx+s*len*Math.sin(a),hz-len*Math.cos(a)]);}
          for(let k=1;k<pts.length;k+=2)room.seg(...pts[k-1],...pts[k],hw,0);
          room.seg(hx,hz,...pts[20],hw*1.4);
        }
        const z1=s*(CAR.end+.1),z2=s*(CAR.end+.95);
        room.dash(-.85,z1,-.85,z2,hw,.08,.05).dash(.85,z1,.85,z2,hw,.08,.05).dash(-.85,z2,.85,z2,hw,.08,.05);
      }
      const roomLines=mesh(g,room.build(),chalkWhite,0,.0016,0);
      const roomTags=[tag(g,'ROOM TO OPEN BOTH DOORS',2.42,.2,.09),
        tag(g,'HOOD',0,CAR.end+.6,.085),tag(g,'TRUNK',0,-CAR.end-.6,.085)];
      cue(8.54,11.77,roomTags[0],'Room for doors, hood and trunk');
      steps.push((p,study)=>{
        length(study?ease(p,.06,.36):ease(seconds,.9,6.4)*(1-ease(seconds,11.2,12.8)));
        show(endLines,study?ease(p,.02,.06):pulse(seconds,.4,1,11.4,12.4));
        vis(lengthTag,study?ease(p,.36,.4):pulse(seconds,6.2,6.9,11.1,11.8));
        const r=study?ease(p,.42,.5):pulse(seconds,8.4,9.2,13,13.9);
        show(roomLines,r);for(const t of roomTags)vis(t,r);
      });
      // 3. Mirror tips dropped to the ground, carried forward with chalk and
      // measured across. No mirror width number is supplied: measure the car.
      const zt=mirror.z+2.05,width=rule(-mirror.x,zt,0,2*mirror.x+.24,{numbered:false});
      const spanTag=tag(g,'MIRROR SPAN · MEASURE YOUR OWN CAR',0,zt+.3,.085,{yaw:0});
      cue(15.85,17.5,spanTag,'Mirror span');
      const chalkLead=sketch().seg(0,0,0,1,.0045,0).build();
      const cords=[];
      for(const s of [-1,1]){
        const drop=group(g,'Mirror projection',s*mirror.x,.002,mirror.z);
        const cord=cyl(drop,navy,0,.5,0,.0035,1);
        cyl(drop,brass,0,.03,0,.018,.04);
        mesh(drop,new T.ConeGeometry(.018,.03,20),brass,0,-.005,0).rotation.x=pi;
        cyl(drop,steel,0,.054,0,.006,.01);
        const lead=mesh(g,chalkLead,chalk,s*mirror.x,.0014,mirror.z);
        cords.push({drop,cord,lead});
        if(s===1)cue(11.77,14.65,g,'Outer mirror edge',mirror.x,mirror.y,mirror.z);
      }
      steps.push((p,study)=>{
        const u=study?ease(p,.16,.84):ease(seconds,14.65,16.89);
        const v=study?ease(p,.26,.4):ease(seconds,11.77,14.58);
        width(u*(study?1:1-ease(seconds,27.6,31.11)));
        // The label reads from the front view only; it leaves as the view turns.
        vis(spanTag,study?0:pulse(seconds,16.3,17,18.7,19.3));
        for(const {drop,cord,lead} of cords){
          drop.visible=study||(seconds>11.5&&seconds<17.6);
          drop.position.y=.002+(mirror.y-.05)*(1-v);
          // The string hangs from the held point at the mirror tip to the bob.
          const hang=Math.max(.001,(mirror.y-.05)*v);cord.scale.y=hang;cord.position.y=hang/2;
          lead.scale.z=Math.max(.001,(zt-mirror.z)*u);lead.visible=u>.002;
        }
        show(crosses,study?ease(p,.3,.34):ease(seconds,14.2,14.6));
        show(corners,study?ease(p,.3,.34):ease(seconds,12.2,12.6));
      });
      // 4. A separate padded surface: arrange support before disturbing the radio.
      const rest=group(g,'Padded work surface',2.15,0,1.75);
      contact(rest,0,0,.86,1.07);
      casework(rest,navy,0,.746,0,.694,.082,.996,.031);
      casework(rest,jade,0,.819,0,.687,.071,.991,.028);
      casework(rest,rubber,0,.858,0,.594,.011,.911,.004);
      for(const s of [-1,1]){
        for(const end of [-1,1]){
          box(rest,steel,s*.269,.354,end*.414,.036,.705,.036);
          casework(rest,rubber,s*.269,.031,end*.414,.069,.062,.069,.015);
        }
        box(rest,navy,s*.269,.216,0,.044,.038,.836);
      }
      cue(18.76,20.52,rest,'Padded support',0,.863,0);
      // The example target drawing on the stand, at 1:25. Not a template.
      const sheet=group(rest,'Example target drawing',0,.8655,0);
      box(sheet,ivory,0,0,0,.3,.002,.42);
      const art=sketch(),k=1/25;
      art.outline(-CAR.half*k,-CAR.end*k,CAR.half*k,CAR.end*k,.0009);
      for(const c of LAYOUT){
        const {long,x,z,yaw}=c,[x1,z1,x2,z2]=span(c);
        art.outline(x1*k,z1*k,x2*k,z2*k,.0007);
        if(long)for(const s of [-1,1])art.rect((x+s*1.6-.3)*k,(z-.3)*k,(x+s*1.6+.3)*k,(z+.3)*k);
        for(let i=0;i<7;i++)for(let j=0;j<5;j++)if((i+j)%2===0){
          const u=-.7+i*.2,w=-.5+j*.2;
          if(turned(yaw))art.rect((x+w)*k,(z+u)*k,(x+w+.2)*k,(z+u+.2)*k);
          else art.rect((x+u)*k,(z+w)*k,(x+u+.2)*k,(z+w+.2)*k);
        }
      }
      const caption=sketch();letter(caption,'EXAMPLE',0,-.165,.014,{align:.5,weight:1});
      const drawing=mesh(sheet,art.build(),black,0,.0012,0);
      mesh(drawing,caption.build(),redInk,0,0,0);
      drawing.rotation.y=half;
      // 5. The example footprint around the same parking spot.
      const foot=sketch();
      for(const c of LAYOUT)foot.outline(...span(c),.011,.16);
      const footprint=mesh(g,foot.build(),caution,0,.0018,0);
      const footTag=tag(g,'EXAMPLE LAYOUT · GAPS COME FROM YOUR APP',-2.98,0,.1,{plate:caution,ink:slate});
      const stayTag=tag(g,'SAME PARKING SPOT · CAR STAYS PUT',2.98,0,.1);
      cue(23.1,26.02,footprint,'Example footprint',0,0,3);
      steps.push((p,study)=>{
        const v=study?ease(p,.6,.87):pulse(seconds,20.52,23.11,28.48,31.2);
        show(footprint,v);vis(footTag,study?v:pulse(seconds,21.4,22.2,28.4,30.6));
        vis(stayTag,study?0:pulse(seconds,26,26.8,29.6,31));
        show(sheet,study?1:ease(seconds,19.2,19.7));
      });
    }else{
      // Wheelbase: hook on the front wheel centre, read at the rear one.
      const tape=rule(1.4,CAR.front,half,CAR.front-CAR.rear+.24);
      cue(15.62,18.63,g,'Measure between centers',1.4,.09,.0275);
      cue(19.83,22.74,g,'Repeat the measurement',1.4,.09,.0275);
      const points=[];
      for(const z of [CAR.rear,CAR.front]){
        const p=group(g,'Wheel center reference',.925,CAR.wheel,z);
        ring(p,gold,.006,0,0,.085,.017,'x');
        cyl(p,mint,.012,0,0,.036,.032,'x');
        // The arm stops at the blade's inner edge, so the reading is visible.
        box(p,silver,.235,0,0,.45,.022,.022);
        box(p,ink,.452,-.165,0,.012,.33,.012);
        mesh(p,new T.ConeGeometry(.014,.03,16),gold,.452,-.318,0).rotation.x=pi;
        points.push(p);
        if(z<0)cue(4.91,7.36,p,'Rear wheel center');
        else cue(7.39,9.84,p,'Front wheel center');
      }
      steps.push((p,study)=>{
        tape(study?ease(p,.07,.91):
          ease(seconds,15.31,17.66)-ease(seconds,17.84,19.21)+ease(seconds,19.46,22.35));
        for(const [i,pt] of points.entries()){
          const v=study?ease(p,i*.12,.22+i*.12):ease(seconds,[4.9,7.4][i],[5.9,8.4][i]);
          pt.scale.setScalar(.001+.999*v);
        }
      });
      // What each width includes. Body and track are Nissan's figures; the
      // mirror row has no number because the width with mirrors is unpublished.
      const rows=[[CAR.track,2.86,'TRACK 1,595 mm · WHEEL CENTERS',CAR.front,teal],
        [CAR.half,3.3,'BODY 1,852 mm · NO MIRRORS',1.9,teal],
        [mirror.x,3.74,'WITH MIRRORS · MEASURE YOUR CAR',mirror.z,caution]];
      const widths=rows.map(([x,z,text,from,m])=>{
        const sk=sketch();dims(sk,-x,z,x,z,.0065,.08);
        for(const s of [-1,1])sk.dash(s*x,from,s*x,z+.06,.003,.05,.035);
        const lines=mesh(g,sk.build(),m,0,.0035,0);
        return {lines,label:tag(g,text,0,z+.2,.08,{yaw:0,plate:m===caution?caution:slate,ink:m===caution?slate:paper})};
      });
      cue(10.41,15.31,widths[1].label,'Which width?');
      const record=tag(g,'FRONT CENTER → REAR CENTER = 2,825 mm',1.86,-.05,.075);
      const agree=tag(g,'READING 1 = READING 2  ✓',2.14,-.05,.075,{plate:teal,ink:slate});
      // Four different measurements, side by side, at the end.
      const sum=sketch();dims(sum,1.82,CAR.rear,1.82,CAR.front,.0065,.08);
      for(const z of [CAR.rear,CAR.front])sum.dash(1.5,z,1.88,z,.003,.04,.03);
      const wheelbase=mesh(g,sum.build(),teal,0,.0035,0);
      const wbTag=tag(g,'WHEELBASE 2,825 mm',2.12,.03,.085);
      // A dimension arrow here would turn the display positions into a
      // suggested measurement. Only the real kit can define that span.
      const camTag=tag(g,'KIT SPACING · UNCONFIRMED',-1.92,0,.085,{plate:caution,ink:slate});
      // Opening line: the two arrow ends are the points that matter.
      const ends=[CAR.rear,CAR.front].map(z=>ring(g,mint,1.82,.005,z,.075,.01,'y'));
      steps.push((p,study)=>{
        // The fixed side view used for inspection cannot frame the rows ahead
        // of the bumper, so they belong to the guided front views only.
        const w=study?0:pulse(seconds,10.3,11.1,14.2,14.9)+pulse(seconds,37.6,38.4,48,49);
        widths.forEach(({lines,label},i)=>{const v=study?w:Math.min(1,w*1.6-i*.3);show(lines,v);vis(label,v);});
        vis(record,study?ease(p,.5,.56):pulse(seconds,18.9,19.6,26.8,27.6));
        vis(agree,study?ease(p,.56,.62):pulse(seconds,22.8,23.4,26.8,27.6));
        const intro=study?0:pulse(seconds,.2,.9,6,6.7);
        const s=study?ease(p,.66,.76):ease(seconds,37.7,38.6);
        show(wheelbase,Math.max(s,intro));vis(wbTag,s);vis(camTag,s);
        for(const e of ends){show(e,intro);e.scale.setScalar(1+.3*Math.sin(seconds*3.1)**2);}
        // Labels face the side view when inspecting and the front view in
        // the guided summary, where all four measurements are in frame.
        wbTag.rotation.y=camTag.rotation.y=study?half:0;
        wbTag.position.x=study?2.12:2.62;camTag.position.x=study?-1.92:-2.75;
      });
    }
  }

  if(id==='records'){
    // A free-standing service notebook, printed field names and a moving
    // pencil. Scribbles stand in for values: none are simulated.
    const cart=group(g,'Reference stand',1.57,0,.67);
    cart.rotation.y=1.19;
    contact(cart,0,0,1.69,.69);
    casework(cart,navy,0,.595,0,1.801,.074,.54,.027);
    casework(cart,rubber,0,.633,0,1.55,.01,.485,.004);
    casework(cart,steel,0,.581,.269,1.529,.025,.009,.004);
    casework(cart,steel,0,.283,-.208,1.272,.051,.032,.009);
    const socketX=.823;
    cyl(cart,navy,socketX,.722,.19,.067,.187);
    ring(cart,silver,socketX,.815,.19,.061,.012);
    cyl(cart,rubber,socketX,.819,.19,.048,.009);
    for(const s of [-1,1]){
      box(cart,silver,s*.63,.30,0,.047,.59,.047);
      casework(cart,navy,s*.63,.047,0,.094,.094,.53,.019);
      for(const z of [-.18,.18]){
        contact(cart,s*.63,z,.21,.23);
        cyl(cart,rubber,s*.63,.049,z,.049,.12,'x');
        cyl(cart,steel,s*.691,.049,z,.034,.009,'x');
        cyl(cart,silver,s*.698,.049,z,.013,.009,'x');
      }
    }
    const book=group(cart,'Service notebook',0,.646,.117);
    book.rotation.x=-.31;
    const cover=group(book,'Hinged cover',0,0,.063);
    casework(book,navy,.386,.461,0,.772,.93,.043,.016);
    casework(book,ivory,.377,.464,.036,.715,.869,.042,.008);
    for(let i=0;i<7;i++)box(book,hem,.7346,.463,.022+i*.0048,.0008,.846,.00045);
    casework(cover,jade,.384,.461,.029,.768,.934,.048,.016);
    casework(cover,ivory,.382,.461,-.001,.716,.871,.022,.006);
    for(const y of [.155,.461,.767])ring(book,silver,.003,y,.068,.049,.012,'y');
    for(const [j,m] of [jade,amber,navy].entries())box(book,m,.745,.773-j*.135,.043,.139,.102,.035);
    for(const y of [.155,.461,.767]){
      ring(book,steel,.057,y,.059,.025,.003,'z');
      ring(cover,steel,.055,y,-.013,.025,.003,'z');
    }
    // Page print: authored in page units (x right, y up, origin at the
    // page centre) and stood up on the page face.
    const onPage=(parent,x,y,z,flip)=>{const h=group(parent,'Page print',x,y,z);if(flip)h.rotation.y=pi;return h;};
    const stand=(holder,sk,m,dz=0)=>{const o=mesh(holder,sk.build(),m,0,0,dz);o.rotation.x=half;return o;};
    const words=(sk,text,x,y,size,opts)=>letter(sk,text,x,-y,size,opts);
    casework(cover,navy,.396,.597,.058,.605,.211,.01,.004);
    casework(cover,amber,.396,.465,.058,.596,.018,.01,.004);
    {
      const face=onPage(cover,.396,.597,.0645),sk=sketch();
      words(sk,'ALTIMA SR',0,.012,.058,{align:.5,weight:1});
      words(sk,'2025 · AWD',0,-.062,.036,{align:.5,weight:.9});
      stand(face,sk,paper);
    }
    // Right page: SERVICE LOG with value, unit and source page columns.
    const log=onPage(book,.377,.464,.0585),rows=[.205,.075,-.055,-.185];
    {
      const dark=sketch(),light=sketch(),head=sketch();
      dark.rect(-.31,-.41,.31,-.355);
      words(head,'SERVICE LOG',-.29,.365,.03,{weight:1});
      for(const [x,t] of [[-.29,'ITEM'],[-.03,'VALUE'],[.135,'UNIT'],[.235,'PAGE']])words(dark,t,x,.295,.015,{weight:.9});
      dark.rect(-.31,-.285,.31,-.282);
      ['WAIT TIME 1','WAIT TIME 2','BATTERY CLAMP','RADIO SCREWS'].forEach((t,i)=>{
        words(dark,t,-.29,rows[i]+.004,.016,{weight:.85});
        light.rect(-.31,-(rows[i]-.032),.31,-(rows[i]-.0345));
        for(const x of [-.04,.125,.225])light.rect(x,-(rows[i]+.045),x+.002,-(rows[i]-.032));
      });
      words(dark,'SOURCE PAGE BESIDE EVERY ENTRY',-.29,-.31,.014,{weight:.85});
      stand(log,light,steel,-.0004);stand(log,dark,slate);stand(log,head,paper,.0004);
    }
    // Left page, on the inside of the cover: the Nissan procedures to collect.
    const refs=onPage(cover,.382,.461,-.0135,true),items=['RECALL CHECK (PRIVATE VIN)','BATTERY','RADIO','DOORS','MIRRORS','TRUNK','RESTORE AND RESET'];
    const ticks=[];
    {
      const dark=sketch(),head=sketch();
      dark.rect(-.31,-.41,.31,-.355);
      words(head,'NISSAN PROCEDURES',-.29,.366,.026,{weight:1});
      items.forEach((t,i)=>{
        const y=.29-i*.094;
        dark.outline(-.29,-(y+.022),-.246,-(y-.022),.0028);
        words(dark,t,-.215,y-.009,.018,{weight:.85});
        const tk=sketch();letter(tk,'✓',-.268,-(y-.013),.04,{align:.5,weight:1.15});
        ticks.push(stand(refs,tk,teal,.0008));
      });
      stand(refs,dark,slate);stand(refs,head,paper,.0004);
    }
    // Handwriting: wavy strokes written by the pencil, no legible values.
    const strokes=[];
    rows.forEach((y,i)=>{const t=22.42+i*1.22;strokes.push([-.03,.1,y,t,t+.78],[.135,.2,y,t+.84,t+1.12]);});
    rows.forEach((y,i)=>{const t=27.52+i*.48;strokes.push([.235,.295,y,t,t+.36]);});
    const scrawl=sketch(),owner=[];
    strokes.forEach(([x0,x1,y],k)=>{
      const pts=[];
      for(let x=x0;x<=x1+1e-6;x+=.003)pts.push([x,-(y+.012*Math.sin((x-x0)*170+k)+.006*Math.sin((x-x0)*61+2*k))]);
      const before=scrawl.count;
      scrawl.line(pts,.0019,.001);
      for(let i=before;i<scrawl.count;i++)owner.push(k);
    });
    const ink2=stand(log,scrawl,black,.0009),pos=ink2.geometry.attributes.position;
    const x0=Float32Array.from({length:pos.count},(_,i)=>pos.getX(i));
    const stop=group(log,'Missing value note',.17,-.33,.0012);
    {
      const sk=sketch();sk.rect(-.12,-.035,.12,.035);
      const red=stand(stop,sk,redInk),txt=sketch();
      words(txt,'MISSING VALUE? STOP',0,-.007,.017,{align:.5,weight:1});stand(stop,txt,paper,.0006);
      red.position.z=0;
    }
    const pencil=group(book,'Pencil');
    mesh(pencil,new T.CylinderGeometry(.034,.034,.416,6),amber,0,.232,0);
    cyl(pencil,rubber,0,.45,0,.037,.055);
    cyl(pencil,brass,0,.428,0,.037,.036);
    for(const y of [.418,.427,.436])ring(pencil,steel,0,y,0,.036,.002);
    mesh(pencil,new T.CylinderGeometry(.034,.011,.052,12),material(0xd4a771,.75),0,0,0);
    mesh(pencil,new T.CylinderGeometry(.011,.003,.019,12),rubber,0,-.035,0);
    pencil.scale.setScalar(.62);
    cue(4.75,8.87,cover,'Service references',.398,.58,.08);
    cue(14.18,18.65,cover,'Matching procedure',.374,.74,-.036);
    cue(22.32,29.36,pencil,'Value, units and page',0,-.0445,0);
    cue(30.2,33.8,stop,'Missing value: stop');
    const tip=new T.Vector3(),aim=new T.Vector3(),dock=new T.Vector3(socketX,.079,.117);
    const page=(x,y)=>aim.set(.377+x,.464+y,.0665);
    let written=-1;
    steps.push((p,study)=>{
      const s=study?p*37.4:seconds;
      cover.rotation.y=-pi*.984*ease(s,9.42,13.36);
      ticks.forEach((t,i)=>show(t,i?ease(s,13.6+i*.78,13.8+i*.78):ease(s,9.2,9.4)));
      if(s!==written){
        written=s;
        for(let i=0;i<pos.count;i++){
          const [a,b,,t0,t1]=strokes[owner[i]];
          pos.array[3*i]=Math.min(x0[i],mix(a,b,clamp((s-t0)/(t1-t0))));
        }
        pos.needsUpdate=true;
      }
      ink2.visible=s>22.4;
      vis(stop,ease(s,30.1,30.6));
      // Pencil: dock, then follow the active stroke, lifting between strokes.
      let k=strokes.length-1;
      for(let i=0;i<strokes.length;i++)if(s<strokes[i][4]+(strokes[i+1]?(strokes[i+1][3]-strokes[i][4]):.6)){k=i;break;}
      const [a,b,y,t0,t1]=strokes[k],next=strokes[k+1];
      let lift=0;
      if(s<=t1){page(mix(a,b,clamp((s-t0)/(t1-t0))),y);lift=s<t0?1:0;}
      else if(next){const q=clamp((s-t1)/(next[3]-t1));page(mix(b,next[0],q),mix(y,next[2],q));lift=Math.sin(pi*q);}
      else page(b,y);
      const away=Math.max(1-ease(s,20.4,22.3),ease(s,29.5,30.8));
      aim.z+=.03*lift;aim.lerp(dock,away);
      pencil.rotation.set(mix(.42,0,away),.08,mix(-.65,0,away));
      tip.set(0,-.0445*.62,0).applyQuaternion(pencil.quaternion);
      pencil.position.copy(aim).sub(tip);
    });
  }

  if(id==='seams'){
    // Each target winds onto its own core and leaves before the tape goes
    // down. Nothing gets pulled under a wheel.
    for(const [i,c] of cloths.entries())steps.push((p,study)=>{
      const q=study?1:ease(seconds,8.64+i*.32,10.3+i*.32);
      const lift=study?1:ease(seconds,10.3+i*.32,11.05+i*.32);
      c.lay(1-q);c.place(1,lift);
      if(i===1)cue(8.64,10.39,c.holder,'Remove the cloths',0,.06,0);
    });
  }
  const deploy={fix:[18.48,.45,2.9,22.6,24.6],space:[25.9,.5,2.9,30.3,31.7],mats:[5.66,.86,2.45,13.05,15.8]}[id];
  if(deploy){
    const [t0,step,dur,a0,a1]=deploy;
    for(const [i,c] of cloths.entries()){
      steps.push((p,study)=>{
        // The mats inspection replays the narration clock, so the cloths
        // are down and centred before any comparison marks appear.
        const timed=!study||id==='mats',s=study?mix(0,34.07,p):seconds,go=t0+i*step;
        c.lay(timed?ease(s,go,go+dur):ease(p,.14+i*.05,.62+i*.05),
          timed?ease(s,go-1.1,go-.1):ease(p,.09+i*.05,.14+i*.05));
        c.place(timed?ease(s,a0,a1):ease(p,.68,.86));
      });
    }
    if(id==='mats'){
      cue(10,14.72,cloths[0].holder,'Example cloth',-.04,.04,.54);
      cue(13.35,18,centreline,'Center reference',0,0,3.6);
    }
    if(id==='space')cue(31.7,34.54,cloths[0].holder,'Example centerline',0,.02,.62);
    if(id==='fix')cue(23.02,24.61,cloths[0].holder,'Match the center',0,.02,.62);
  }

  if(id==='space'){
    const level=group(g,'Ground check');
    cue(20.97,24.62,level,'Check the ground',0,.13,0);
    casework(level,amber,0,0,0,.235,.155,1.55,.014);
    casework(level,silver,0,-.072,0,.23,.018,1.539,.005);
    for(const s of [-1,1]){
      casework(level,rubber,0,0,s*.8,.241,.167,.087,.019);
      casework(level,navy,s*.119,0,0,.012,.057,1.38,.005);
      casework(level,steel,0,.078,s*.565,.147,.016,.294,.008);
      casework(level,rubber,0,.087,s*.565,.116,.009,.257,.004);
      for(const edge of [-1,1])box(level,silver,.104*edge,.078,s*.54,.011,.009,.41);
      for(const i of [-1,1])cyl(level,silver,i*.085,.094,s*.221,.009,.009);
    }
    casework(level,rubber,0,.08,0,.214,.021,.57,.01);
    const vial=material(0x91d944,.19,.1);
    vial.emissive.setHex(0x172808);
    const tube=cyl(level,vial,0,.091,0,.069,.487,'z');
    tube.scale.z=.028;
    for(const s of [-1,1]){
      const border=ring(level,ink,0,.091,s*.078,.07,.008,'z');
      border.scale.y=.42;
      const collar=cyl(level,steel,0,.091,s*.242,.072,.018,'z');
      collar.scale.z=.032;
    }
    const bubble=mesh(level,new T.SphereGeometry(1,20,12),white,0,.117,0);
    bubble.scale.set(.043,.009,.054);
    ring(level,steel,0,.117,0,.049,.003).scale.set(.9,1,1.15);
    steps.push((p,study)=>{
      const q=study?1-p:ease(seconds,21.04,24.6),v=pulse(q,0,.29,.72,1);
      level.position.set(1.51+.65*q,.09+.28*v,1.24-2.28*q);
      level.rotation.y=half*ease(q,.14,.84);
      level.rotation.z=.19*v;
      // Brought out for the ground check only, then put away.
      const kept=study?1:pulse(seconds,20.2,20.9,25.1,25.8);
      level.visible=kept>.002;level.scale.setScalar(Math.max(.001,kept));
    });
    // The marks laid while the car was intact, ringed when the words name them.
    const halo=sketch();
    for(const sx of [-1,1]){
      for(const sz of [-1,1]){const x=sx*(CAR.half+.07),z=sz*(CAR.end+.07);halo.line(arc(x,z,.24,.24,0,360,28),.008,0);}
      halo.line(arc(sx*mirror.x,mirror.z,.2,.2,0,360,28),.008,0);
    }
    const spot=mesh(g,halo.build(),teal,0,.0045,0);
    const spotTag=tag(g,'SPACE MARKED WHILE THE CAR WAS INTACT',-2.95,0,.1);
    cue(6.49,9.7,spot,'Marks from workspace preparation',CAR.half+.07,0,CAR.end+.07);
    // Tire pressure: a pencil gauge on the front valve (illustrative).
    const gauge=group(g,'Tire gauge',.94,CAR.wheel-.17,CAR.front+.1);
    gauge.rotation.set(0,0,-.5);
    cyl(gauge,silver,.07,0,0,.0075,.13,'x');
    cyl(gauge,rubber,.004,0,0,.009,.02,'x');
    for(const x of [.038,.041,.044,.047,.05])ring(gauge,steel,x,0,0,.0076,.0005,'x');
    const scale=cyl(gauge,paper,.17,0,0,.0045,.07,'x');
    cue(9.7,13.4,gauge,'Tire pressure',.06,0,0);
    // Lens cleaning on the loose left kit camera with a microfibre pad.
    const pad=group(g,'Microfibre pad',0,0,0);
    casework(pad,microfibre,0,0,0,.11,.012,.09,.005);
    cue(17.6,20.6,pad,'Clean every lens');
    const loc=examples.left;
    const tagA=tag(g,'CHECK: PROFILE · LAYOUT · SPACING · UNITS',-2.95,0,.1,{plate:caution,ink:slate});
    // Each gap between body and cloth is unknown here: arrows and a question
    // mark only. The numbers come from the app's own layout.
    const gapLines=sketch(),inner=.6;
    for(const s of [-1,1]){
      dims(gapLines,-.3,s*CAR.end,-.3,s*(3.6-inner),.0055,.06);
      dims(gapLines,s*CAR.half,sideCenter-.35,s*(2.05-inner),sideCenter-.35,.0055,.06);
    }
    const gapArrows=mesh(g,gapLines.build(),caution,0,.0045,0);
    const gaps=[[.12,2.725],[.12,-2.725],[1.19,sideCenter+.12],[-1.19,sideCenter+.12]].map(([x,z])=>
      tag(g,'GAP ?',x,z,.09,{plate:caution,ink:slate}));
    gaps.push(tag(g,'GAP SIZES: ONLY FROM YOUR APP',2.98,0,.1,{plate:caution,ink:slate}));
    const still=tag(g,'CAR STAYS STILL',1.3,-1.385,.085);
    steps.push((p,study)=>{
      zones.show(study?0:pulse(seconds,.2,1.1,3.5,4.4));
      const m=study?0:pulse(seconds,6.6,7.3,9.5,10.2);show(spot,m);vis(spotTag,m);
      const gv=study?0:pulse(seconds,9.7,10.3,13.4,14);
      show(gauge,gv);scale.scale.y=.07*(.25+.75*ease(seconds,10.4,11.6));scale.position.x=.135+.035*scale.scale.y/.07;
      const c=study?0:pulse(seconds,17.7,18.2,20.4,20.9);
      show(pad,c);
      const a=seconds*7.5;
      pad.position.set(loc[0]+.009+.007*Math.cos(a),loc[1]-.016+.004*Math.cos(a),loc[2]+.018*Math.sin(a));
      pad.rotation.set(0,0,.52);
      const e=study?ease(p,.9,.95):pulse(seconds,30.6,31.4,34.8,35.6);
      for(const c2 of cloths)show(c2.outline,e);
      show(centreline,study?ease(p,.86,.9):ease(seconds,30.8,31.6));
      vis(tagA,study?0:pulse(seconds,35.3,36,40.8,41.6));
      const gs=study?0:pulse(seconds,35.6,36.3,40.8,41.6);for(const t of gaps)vis(t,gs);show(gapArrows,gs);
      vis(still,study?0:ease(seconds,41.1,41.8));
      for(const t of clothTags)vis(t,study?ease(p,.8,.86):pulse(seconds,27.8,28.6,35,35.6));
    });
  }

  if(id==='mats'){
    // 1. The example footprint first: the app's own diagram decides.
    const foot=sketch();
    for(const c of LAYOUT)foot.outline(...span(c),.011,.16);
    const footprint=mesh(g,foot.build(),caution,0,.0005,0);
    const exTag=tag(g,"EXAMPLE LAYOUT · YOUR APP'S DIAGRAM DECIDES",-2.98,0,.1,{plate:caution,ink:slate});
    // 2. Print sizes of the example VseeKan four-piece set.
    // Measured on the cloth itself (its own frame, yaw 0), so the arrows
    // and the tape stay true while it is still being nudged into place.
    const front=cloths[0].holder,size=sketch();
    dims(size,-2.2,.82,2.2,.82,.0065,.09);
    dims(size,-2.46,-.6,-2.46,.6,.0065,.09);
    for(const s of [-1,1])size.seg(s*2.2,.64,s*2.2,.9,.003,0);
    for(const z of [-.6,.6])size.seg(-2.24,z,-2.54,z,.003,0);
    const sizeLines=mesh(front,size.build(),teal,0,.0045,0);
    const lengthTag=tag(front,'4.4 m',0,1.1,.12),widthTag=tag(front,'1.2 m',-2.76,0,.12);
    const square=rule(1.316,3.9,half,.6);
    front.add(square.frame);square.frame.position.set(1.316,0,.3);
    const cell=sketch();dims(cell,.5,.56,.7,.56,.004,.04);
    const cellLines=mesh(front,cell.build(),teal,0,.0045,0);
    const squareTag=tag(g,'EXAMPLE · 60 cm SQUARE',2.62,3.6,.085);
    cue(11,12.5,front,'Example end square',1.6,.01,0);
    // Compare the same wheel landmark to each near cloth corner in a pair.
    const cornersByAxle=[1,-1].map(direction=>{
      const pair=sketch(),z=direction>0?CAR.front:CAR.rear;
      for(const side of [-1,1])dims(pair,side*CAR.half,z,side*2.2,direction*3,.019,.095);
      return mesh(g,pair.build(),direction>0?teal:caution,0,.009,0);
    });
    // Straighten the fold, then weight only the white margin.
    const fold=group(cloths[0].holder,'Fold');
    {
      const geo=new T.BufferGeometry(),w=.05,h=1;
      geo.setAttribute('position',new T.Float32BufferAttribute([-w,0,-.6,0,h,-.6,w,0,-.6,-w,0,.6,0,h,.6,w,0,.6],3));
      geo.setIndex([0,1,4,0,4,3,1,2,5,1,5,4]);geo.computeVertexNormals();
      mesh(fold,geo,cloth,-.9,.0012,0);
    }
    // The printed corners stay unobstructed. Each long cloth has four weights.
    const bottleShape=new T.LatheGeometry([[0,0],[.022,0],[.032,.003],[.034,.012],[.033,.036],[.032,.044],[.033,.05],[.032,.117],[.034,.13],[.032,.146],[.028,.156],[.014,.173],[.013,.181],[0,.181]].map(([r,y])=>new T.Vector2(r,y)),32);
    const water=material(0x87c9df,.19,.06),caps=material(0x196393,.38,.06);
    const bottles=[],diagonals=[],readings=sketch(),lengthLine=sketch();
    for(const s of [-1,1]){
      const cross=sketch();
      cross.dash(s*2.2,4.2,-s*2.2,-4.2,.016,.115,.055);
      for(const end of [-1,1]){
        const x=end*s*2.2,z=end*4.2;
        const pin=ring(g,s<0?teal:caution,x,.012,z,.080,.014);
        pin.userData.pickLabel='Matching outside corner';
        diagonals.push({o:pin,side:s});
      }
      diagonals.push({o:mesh(g,cross.build(),s<0?teal:caution,0,.008,0),side:s});
      dims(readings,0,s*CAR.end,0,s*3,.018,.09);
      for(const end of [-1,1])for(const side of [-1,1]){
        const bottle=group(g,'Water bottle',side*2.117,0,s*3.6+end*.52);
        bottle.userData.pickLabel='Water bottle on the white edge';
        mesh(bottle,bottleShape,water,0,0,0);
        for(const y of [.025,.039,.122,.135])ring(bottle,ivory,0,y,0,.033,.0017);
        cyl(bottle,caps,0,.188,0,.0157,.016);
        cyl(bottle,ivory,0,.083,0,.0337,.045);
        cyl(bottle,blueTape,0,.094,0,.034,.014);
        const edge = ring(g, teal, bottle.position.x, .014, bottle.position.z, .061, .014);
        const foot=contact(g,bottle.position.x,bottle.position.z,.092,.092,0,.0028);
        foot.userData.pickIgnore=true;
        bottles.push({bottle, edge, foot});
      }
    }
    cue(29.15,33.4,bottles[0].bottle,"Weights on white edges",0,.19,0);
    dims(lengthLine,-1.233,-3,-1.233,3,.012,.1);
    const separation=mesh(g,lengthLine.build(),teal,0,.008,0);
    const gapCheck=mesh(g,readings.build(),teal,0,.008,0);
    // 5. Unknown gaps stop the job; the drawing is never a measurement.
    const unknown=[];
    for(const s of [-1,1])unknown.push(tag(g,'GAP ?',s*.62,2.73,.1,{plate:caution,ink:slate}));
    const never=tag(g,'EXAMPLE ONLY · DO NOT MEASURE FROM THIS DRAWING',-2.98,0,.1,{plate:caution,ink:slate});
    steps.push((p,study)=>{
      // Play in the order of the spoken lines. Marker locations are examples only.
      const s=study?mix(0,34.07,p):seconds;
      show(footprint,s<9.1);vis(exTag,0);
      const sz=pulse(s,10,10.4,12.35,13.1);
      show(sizeLines,sz);vis(lengthTag,sz);vis(widthTag,sz);
      square(pulse(s,10.1,11.25,12.2,12.9));square.frame.visible=s>10.1&&s<12.9;
      show(cellLines,0);vis(squareTag,0);
      show(centreline,pulse(s,12.5,13,21,21.3));
      show(cornersByAxle[0],s>=15.8&&s<21.3);show(cornersByAxle[1],s>=18.6&&s<21.3);
      show(separation,s>13&&s<16.3);show(gapCheck,(s>10&&s<13)||(s>16.4&&s<21.3));
      for(const t of [never,...unknown,...clothTags])vis(t,0);
      for(const d of diagonals)show(d.o,s>=(d.side<0?21.32:23.68)&&s<26.52);
      fold.scale.y=.032*(1-ease(s,26.65,28.26));fold.visible=s>9.9&&s<28.26;
      bottles.forEach(({bottle, edge, foot},i)=>{
        const t=28.32+.54*i;
        bottle.visible=s>=t;
        bottle.position.y=.002+.25*(1-ease(s,t,t+.47));
        foot.visible=edge.visible=s>=t+.47;
      });
      zones.show(0);
    });
  }

  if(id==='fix'){
    // Loose demonstration optics. No bracket or attachment point is known.
    const glass=material(0x13253a,.1,.38),coating=material(0x3a7079,.17,.45);
    const rim=new T.LatheGeometry([[.138,-.083],[.16,-.073],[.171,-.055],
      [.171,.037],[.167,.056],[.154,.074],[.144,.08]].map(([r,z])=>new T.Vector2(r,z)),32);
    for(const [j,name] of ['left','right','front','rear'].entries()){
      const loc=examples[name],yaw=[half,-half,0,pi][j];
      const holder=group(g,'Loose kit example · confirm on your car · '+name,...loc);holder.rotation.y=yaw;
      const head=group(holder,'Loose camera illustration');
      mesh(head,rim,navy).rotation.x=half;
      cyl(head,rubber,0,0,0,.143,.18,'z');
      cyl(head,amber,0,0,-.055,.182,.037,'z');
      ring(head,rubber,0,0,-.03,.17,.008,'z');
      cyl(head,steel,0,0,.09,.149,.057,'z');
      ring(head,silver,0,0,.113,.144,.005,'z');
      cyl(head,rubber,0,0,.13,.118,.053,'z');
      ring(head,steel,0,0,.147,.117,.007,'z');
      cyl(head,coating,0,0,.162,.088,.024,'z');
      ring(head,navy,0,0,.17,.083,.009,'z');
      const optic=mesh(head,dome,glass,0,0,.17);
      optic.scale.set(.072,.072,.022);
      const halo=ring(head,mint,0,0,.021,.222,.018,'z');
      const side=j<2;
      head.scale.setScalar(side?.197:.234);
      cyl(head,navy,0,0,-.089,.139,.016,'z');
      const height=j===0?group(g,'Example camera height'):null;
      let upper,rule;
      if(height){
        upper=box(height,mint,0,0,0,.14,.015,.017);
        rule=box(height,mint,0,.5,0,.018,1,.018);
        box(height,mint,0,.015,0,.16,.016,.022);
        cue(4.5,9.4,height,'Example height',0,.48,0);
        cue(38.85,40.95,head,'Check for binding',0,.12,0);
      }
      steps.push((p,study)=>{
        const bring=study?ease(p,.12,.91):ease(seconds,3+j*.82,7.47+j*.82);
        const check=study?0:pulse(seconds,41.16+j*.79,41.38+j*.79,41.7+j*.79,42.07+j*.79);
        // Keep an air gap, even at the end of the approach.
        head.position.z=.321*(1-bring);
        head.position.y=.071*(1-bring);
        head.rotation.x=(side?.14:.042)-.31*(1-bring);
        halo.visible=check>.0001;
        halo.scale.setScalar(Math.max(.001,ease(check,0,.26))*(1+.33*check));
        if(height){
          height.visible=!study&&seconds>=4.35&&seconds<9.8;
          if(height.visible){
            // Project the current illustrative lens center straight down to the ground.
            head.updateMatrix();holder.updateMatrix();
            const point=height.position.copy(optic.position).applyMatrix4(head.matrix).applyMatrix4(holder.matrix);
            const y=point.y;point.y=0;
            upper.position.y=y;
            rule.scale.y=y;rule.position.y=y*.5;
          }
        }
      });
    }
    const match=tag(g,'EXAMPLE CLOTHS · MATCH COUNT AND PATTERN TO YOUR APP',-2.98,0,.1,{plate:caution,ink:slate});
    steps.push((p,study)=>{
      vis(match,study?ease(p,.7,.76):pulse(seconds,18.7,19.4,29.6,30.4));
      const e=study?0:pulse(seconds,24.7,25.3,29.4,30);for(const c of cloths)show(c.outline,e);
      zones.show(study?0:pulse(seconds,41.2,42,44.6,45.4));
      for(const t of clothTags)vis(t,study?0:pulse(seconds,19.6,20.4,24.4,25));
    });
  }

  if(id==='corners'){
    // The reference coordinates come from the example cloth. The floating
    // crosshair is a screen cursor, not an object to put on the cloth.
    const eye=examples.front;
    const rays=[];
    for(const [j,mark] of marks.entries()){
      const x=mark.position.x,z=mark.position.z;
      const cursor=group(g,'Alignment cursor',x,.081,z);
      const aligned=gold.clone();
      cue(13.55+j*2.23,15.48+j*2.23,cursor,'Align the corner',0,.024,0);
      const arms=[];
      for(const angle of [0,half,pi,pi+half]){
        const arm=group(cursor,'Crosshair');arm.rotation.y=angle;
        box(arm,ink,.155,-.008,0,.193,.009,.066);
        box(arm,white,.155,0,0,.186,.011,.052);
        arms.push(box(arm,mint,.155,.012,0,.178,.012,.026));
      }
      cyl(cursor,ink,0,.002,0,.05,.022);
      const dot=cyl(cursor,mint,0,.021,0,.032,.024);
      // Sight line: a picture point tied to a known ground point.
      const from=new T.Vector3(...eye),to=new T.Vector3(x,.03,z),dir=to.clone().sub(from);
      const ray=mesh(g,disk,teal,...from.clone().addScaledVector(dir,.5).toArray());
      ray.scale.set(.0055,dir.length(),.0055);ray.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());
      rays.push(ray);
      steps.push((p,study)=>{
        const q=study?ease(p,.045,.951):ease(seconds,13.55+j*2.23,15.48+j*2.23);
        const xx=x+Math.sign(x)*.302*(1-q);
        const zz=z+Math.sign(3.6-z)*.302*(1-q);
        aligned.color.copy(gold.color).lerp(mint.color,ease(q,.92,1));
        cursor.position.set(xx,.081,zz);mark.position.set(xx,.063,zz);
        const found=study?0:pulse(seconds,8.1+j*.25,8.5+j*.25,10.4,10.9);
        const showTargets=study||seconds>=10.8;
        mark.visible=cursor.visible=showTargets;
        mark.material.color.copy(aligned.color);dot.material=aligned;
        for(const arm of arms)arm.material=aligned;
        const s=1+.22*Math.sin(pi*q)+.35*found;
        mark.scale.setScalar(s);cursor.scale.setScalar(1+.22*Math.sin(pi*q));
      });
    }
    const target=tag(g,'EXAMPLE TARGET · THE APP HIGHLIGHTS THE REAL ONE',-2.62,3.6,.085,{plate:caution,ink:slate});
    const auto=tag(g,'AUTOMATIC DETECTION (IF SUPPORTED)',2.62,3.6,.085);
    const sides=tag(g,'CHECK LEFT AND RIGHT AGAINST THE REAL CAR',-2.98,0,.085);
    steps.push((p,study)=>{
      const r=study?ease(p,.3,.4):pulse(seconds,19.1,19.7,22,22.6);
      for(const ray of rays)show(ray,r);
      vis(auto,study?0:pulse(seconds,8.1,8.7,10.6,11.2));
      vis(target,study?ease(p,.5,.6):pulse(seconds,10.8,11.4,13.4,14));

      zones.show(study?0:pulse(seconds,22.5,23.3,29.1,29.9),
        {front:1-.6*ease(seconds,25.1,25.8),rear:1-.6*ease(seconds,25.1,25.8)});
      vis(sides,study?0:pulse(seconds,25.2,25.9,29.1,29.8));
    });
  }

  if(id==='seams'){
    // Short straight tape lines across each join, laid from a roll.
    const R=CAR.half,E=CAR.end;
    const lathe=points=>new T.LatheGeometry(points.map(([r,y])=>new T.Vector2(r,y)),32);
    const winding=lathe([[.032,-.025],[.053,-.025],[.055,-.023],[.055,.023],[.053,.025],[.032,.025],[.032,-.025]]);
    const spool=lathe([[.029,-.0255],[.034,-.0255],[.034,.0255],[.029,.0255],[.029,-.0255]]);
    for(const [j,[sx,sz]] of [[1,1],[-1,1],[-1,-1],[1,-1]].entries()){
      const lane=group(g,'Tape check',sx*(R+.67),0,sz*(E+.67));lane.rotation.y=Math.atan2(sx,sz);
      const w=1.3,strip=box(lane,blueTape,0,.0012,0,w,.0009,.048);
      const roll=group(lane,'Ground tape');
      mesh(roll,winding,blueTape).rotation.x=half;
      mesh(roll,spool,ivory).rotation.x=half;
      const check=group(lane,'Compare across join',0,.012,0);
      ring(check,ink,0,.006,0,.2,.024);
      ring(check,gold,0,.019,0,.2,.016);
      for(const s of [-1,1]){
        box(check,navy,0,.009,s*.3,.028,.012,.11);
        box(check,white,0,.018,s*.3,.012,.006,.1);
      }
      if(j===2)cue(18.1,20.4,check,'Compare the join');
      if(j===1)cue(21.4,23.6,check,'Compare the join');
      steps.push((p,study)=>{
        const release=study?0:ease(seconds,32.39+j*.39,33.94+j*.39);
        const u=study?ease(p,.042+j*.04,.865+j*.04):
          ease(seconds,12.1+j*.85,13.5+j*.85)*(1-release);
        strip.visible=u>.001;strip.scale.x=Math.max(u*w,.001);strip.position.x=w*(u-1)/2;
        const end=13.5+j*.85,returnAt=32.39+j*.39;
        const stow=study?ease(u,.954,1):pulse(seconds,end,end+.5,returnAt-.5,returnAt);
        const ready=study?1:ease(seconds,11.6+j*.85,12.1+j*.85);
        const size=ready*(1-stow)*(1-ease(release,.89,1));
        roll.scale.setScalar(Math.max(.0001,size));
        roll.position.set((u-.5)*w,.055+.12*(study?1-ease(p,0,.042+j*.04):ease(release,.89,1))+.05*stow,0);
        roll.rotation.z=-w*u/.055;roll.visible=size>.0001;
        // Every join is checked: the rings stay while the view visits the
        // corners and leave before the stationary-object check.
        const inspect=study?ease(p,.71,.997):pulse(seconds,15.9+j*.3,16.4+j*.3,24.4,25);
        check.visible=inspect>.0001;check.scale.setScalar(Math.max(.0001,inspect));
      });
    }
    // A soft stationary target in the front-left overlap, then removed.
    const cone=group(g,'Soft target',1.95,0,3.35);
    const softCone=lathe([[.13,.01],[.126,.033],[.104,.103],[.087,.162],[.073,.216],[.054,.281],[.033,.345],[.025,.36],[0,.36]]);
    mesh(cone,softCone,amber);
    const reflect=lathe([[.0875,.161],[.0835,.178],[.076,.205]]);
    mesh(cone,reflect,ivory);
    casework(cone,rubber,0,.012,0,.3,.024,.3,.01);
    contact(cone,0,0,.42,.41);
    cue(24.9,29.4,cone,'Real stationary object',0,.36,0);
    const joinTag=tag(g,'VIEWS MEET HERE · A STRAIGHT LINE MUST STAY STRAIGHT',-2.98,0,.085);
    steps.push((p,study)=>{
      zones.show(study?0:pulse(seconds,3,3.8,6.6,7.4));
      vis(joinTag,study?0:pulse(seconds,3.3,4,6.6,7.3));
      const c=study?0:pulse(seconds,24.9,25.6,32.4,33.2);show(cone,c);cone.scale.setScalar(Math.max(.001,c));
    });
  }

  function render(t,study,time) {
    seconds=Number.isFinite(time)?time:clamp(t)*shots[id][shots[id].length-1][0];
    const p=study?1-clamp(t):clamp(t);
    for(const animate of steps) animate(p,study);
    root.updateMatrixWorld(true);
  }
  // Tape length, cloth travel and cursor movement each have a single owner
  // here so replay and inspection use the same geometry.
  render(0,false);
  return {update:(_,p,time)=>render(p,false,time),study:(_,t)=>render(t,true),
    focus:()=>null,walkFocus};
}
