// Parts for the in-car lessons in cabin-jobs.js. Everything is drawn from
// scratch in the dash's own units (about 0.63 mm each): +x passenger side,
// +y up, +z towards the seats. Shapes follow the evidence notes for this car.
const TOWEL="-H-H-H-H-H-H-H-H-H-H-H-H-H-H-H-H-H-H-H-H-H-H-H-H-H-H-I-J-N-R-R-P-N-F-<-2-,-J-J-J-K-K-K-K-K-K-K-K-K-K-K-K-K-K-K-K-K-K-K-K-K-K-K-K-M-Q-Y-S-P-L-E-;-0-)-N-N-O-O-O-O-O-O-O-O-O-O-O-O-O-O-O-O-O-O-O-O-O-O-O-O-O-P-R-W-S-O-J-C-8-.-(-R-R-R-R-R-R-R-R-R-R-R-S-S-S-S-S-S-S-S-S-S-S-S-S-S-S-R-Q-S-V-S-O-H-@-6-,-&-M-M-N-O-O-P-P-P-P-P-P-P-P-P-P-P-P-P-P-P-P-P-P-P-P-P-O-P-R-V-U-O-G->-4-*-$-I-I-J-L-M-N-N-N-N-N-N-N-N-N-O-O-O-O-O-O-O-O-O-O-N-N-M-M-P-U-U-O-F-<-1-(,b-E-F-G-N-O-O-O-O-O-O-P-P-P-P-P-P-P-P-P-P-P-P-P-P-P-O-O-K-M-R-T-O-F-;-/-&,`-@-@-@-B-C-D-E-E-E-E-F-F-F-F-F-F-F-F-F-F-F-F-F-F-F-E-E-E-H-M-Q-N-E-:-.-#,]-5-4-3-4-6-9-;-<-<-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=->-B-G-K-J-C-9--,a,[-'-%-%-'-+-0-4-7-7-8-8-8-8-8-8-8-8-8-8-8-8-8-8-8-8-8-8-9-<-@-C-D-A-7-,,`,Y,Y,W,W,\\-$-,-2-5-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-7-8-:-<-=-:-5-*,_,X,M,L,M,U,`-*-1-4-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-7-8-7-4-.-&,\\,U,C,D,H,R,_-*-1-4-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-5-3-.-(,_,V,O,;,=,D,Q,_-*-1-4-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-4-1-+,b,X,N,G,2,7,A,P,_-*-1-4-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-5-4-0-),^,R,F,?,+,2,?,O,_-*-1-4-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-5-4-0-(,\\,N,A,9,',/,>,O,_-*-1-4-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-5-4-0-(,\\,M,>,6,%,.,>,O,_-*-1-4-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-5-4-0-(,\\,L,=,4,$,.,>,O,_-*-1-4-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-5-4-0-(,\\,L,=,4,$,.,>,O,_-*-1-4-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-5-4-0-(,\\,L,=,4,$,.,>,O,_-*-1-4-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-5-4-0-(,\\,L,=,4,$,.,>,O,_-*-1-4-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-5-4-0-(,\\,L,=,4,$,.,>,O,_-*-1-4-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-5-4-0-(,\\,L,=,4,$,.,>,O,_-*-1-4-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-5-4-0-(,\\,L,=,4,$,.,>,O,_-*-1-4-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-5-4-0-(,\\,L,=,4,$,.,>,O,_-*-1-4-6-6-6-6-7-7-7-7-7-6-6-6-6-6-6-6-6-6-6-6-6-5-4-0-(,\\,L,=,4,$,-,>,O,^-*-1-4-5-6-6-7-8-:-:-:-9-7-6-6-6-6-6-6-6-6-6-6-6-5-4-/-(,[,L,=,3,#,-,=,M,\\-(-0-4-5-5-6-9-<-=->->-<-9-7-5-5-5-5-5-5-5-5-5-5-5-4-/-&,Z,J,<,2+`,*,9,I,W,a-(-,-/-2-6-;-?-B-C-B-@-;-7-2-0-/-.-.-.-.-.-.-.-.-,-',`,T,F,8,/+[,$,2,@,M,V,\\,a-%-+-3-<-B-F-G-F-B-=-5-,-&-#,b,b,b,b,b,b,b,a,_,[,T,K,>,1,)+R+Z,',4,?,G,M,S,Z-$-0-<-D-I-K-H-D-=-2-&,\\,U,R,Q,Q,Q,Q,Q,Q,P,O,K,E,=,2,&+_+F+M+Y,$,.,6,=,E,P,^-,-9-D-H-I-H-C-;-/,`,S,H,B,?,>,>,>,>,>,>,<,9,3,,+b+X+R+7+>+H+S+\\,$,-,9,G,W-'-4-?-E-F-D-@-5-),Z,J,<,2,-,+,*,*,*,*,*,(,%+`+Z+Q+H+B+&+-+6+@+I+S+_,.,>,O,^-,-6-<-?-=-6--,`,Q,A,2,$+[+W+V+U+U+U+U+T+Q+L+F+>+6+1*T*Z+#+-+7+D+S,#,4,E,T,`-*-0-2-0-*,a,U,G,7,'+W+K+D+A+@+@+@+?+>+<+7+2+**b*]*@*F*O*Z+&+5+F+X,),8,F,R,[,`,b,`,[,R,G,:,++[+J+<+1+,+*+)+)+)+(+%*b*\\*U*N*I*+*1*;*G*V+'+9+K+[,*,7,B,J,N,P,O,J,B,8,++]+N+=+-*`*W*S*R*R*R*Q*N*K*E*?*8*4)V)\\*'*6*G*Y+++=+M+[,',0,7,;,=,<,8,1,'+[+N+?+/*^*O*C*=*;*:*:*9*7*3*.*()a)])@)G)T*%*8*J*\\+-+<+I+T+],#,',(,',$+^+U+J+=+/*_*N*>*0*'*#)b)a)`)^)Z)V)P)I)E)*)2)B)T*(*:*L*\\+*+7+A+I+O+R+S+S+O+J+B+7++*]*N*=*,)])Q)K)H)G)F)D)A)=)7)1)-(U(_)0)C)W*)*:*I*W+#+,+4+9+<+=+=+:+5+-+$*X*K*<*+)Z)I);)3)/)-),)*)')#(](W(T(B(L(^)1)E)V*'*5*B*N*W*^+#+&+'+&+#*_*X*O*D*7*()X)G)6)&([(U(S(Q(P(M(I(D(?(=(,(8(K(_)1)B)R)`*-*8*@*G*L*N*O*O*L*H*A*9*.)b)T)D)4(b(Q(D(=(:(8(7(5(3(/(,(+'Q'`(6(J(])-)=)J)V)a*)*/*3*6*7*6*4*0**)b)X)L)?)/(_(N(>(1()('(&(%(%($'b'a'a'+'?'\\(4(G(X)&)4)?)I)Q)W)[)])^)^)[)X)R)J)A)5))(Z(J(;(-(#'^']']'^'^'^'^'^'_&A&X'>'](3(D(R(_)*)4);)A)E)G)H)G)E)B)<)5)+(a(T(G(9(,'b']'['['\\']']'^'_'_'_&+&?'('M(&(8(F(S(^)').)4)8):);):)8)5)/)((_(T(H(<(/(%'^'['['\\']']'^'_'_'`'`";
export function makeParts(T,r){
  const {model,cap,capBody,capArm,capBase,mats,repeats,paint,block,slab,turned,round,fin,mesh,profile,identifyPart}=r;
  const PI=Math.PI,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
  const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
  const own=[];
  function group(name,parent=model,label=name){
    const g=new T.Group();g.name=name;parent.add(g);
    if(label!==null)identifyPart(g,label);
    if(parent===model)own.push(g);
    return g;
  }
  const M={
    tape:paint(0x2b6cc4,.82,0),red:paint(0xc8262b,.46,.02),steel:paint(0xb9bec2,.3,.82),
    black:paint(0x17181b,.62,.03),lock:paint(0x222327,.5,.03),paper:paint(0xf1eee5,.8,0),
    yellowTab:paint(0xd9d5c9,.5,0),pink:paint(0xe0498f,.48,0),gray:paint(0x8b8f94,.52,0),
    nylon:paint(0xe9e5da,.48,0),loom:paint(0x1a1b1e,.78,0),lampBody:paint(0x1d1f23,.34,.62),
    lampRing:paint(0x9aa0a6,.28,.8),foam:paint(0x868c92,.96,0),carton:paint(0xa57c4f,.86,0),
    cartonIn:paint(0xb98f61,.88,0),cloth:paint(0x7d7a70,.95,0),
  };
  const text=(w,h,draw)=>{
    const page=typeof document==='undefined'?null:document.createElement('canvas');
    if(!page)return new T.Texture();
    page.width=w;page.height=h;const c=page.getContext('2d');
    c.textAlign='center';c.textBaseline='middle';draw(c,w,h);
    const map=new T.CanvasTexture(page);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;return map;
  };
  const print=(w,h,W,H,draw,extra={})=>new T.Mesh(new T.PlaneGeometry(w,h),
    new T.MeshStandardMaterial({map:text(W,H,draw),roughness:.8,metalness:0,...extra}));
  // A bent strip: a centre line [x,y] with a thickness, extruded across z.
  function strip(g,line,thick,width,mat,bevel=.6){
    const n=line.length,L=[],R=[];
    for(let i=0;i<n;i++){
      const a=line[Math.max(0,i-1)],b=line[Math.min(n-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;
      const t=(typeof thick==='function'?thick(i/(n-1)):thick)/2,nx=-(b[1]-a[1])/l*t,ny=(b[0]-a[0])/l*t;
      L.push(new T.Vector2(line[i][0]+nx,line[i][1]+ny));R.unshift(new T.Vector2(line[i][0]-nx,line[i][1]-ny));
    }
    const s=new T.Shape([...L,...R]);
    const geo=new T.ExtrudeGeometry(s,{depth:width-2*bevel,bevelEnabled:bevel>0,bevelSize:bevel*.6,bevelThickness:bevel,bevelSegments:2,steps:1});
    geo.translate(0,0,bevel-width/2);
    return mesh(g,geo,mat);
  }
  const bend=(points,n=26)=>new T.CatmullRomCurve3(points.map(([x,y])=>V(x,y,0)),false,'centripetal').getPoints(n).map(p=>[p.x,p.y]);

  // ---- The dash behind the cover -------------------------------------------
  // Open pocket, the rail with three slots along the back, one upright slot at
  // each end, and the steel frame the four bolts thread into.
  const pocket=group('Opening behind the radio',model,'Opening behind the radio');
  block(pocket,0,14,-130,500,4,112,mats.dark,1,.3);
  block(pocket,0,92,-238,520,160,5,mats.dark,2,.4);
  for(const s of [-1,1])block(pocket,s*254,58,-133,6,92,106,mats.dark,1,.3);
  block(pocket,0,147,-136.5,560,46,4,mats.charcoal,1.5,.5);
  for(const x of [-168,-70,64,150])block(pocket,x,19,-40,3,9,170,mats.dark,1,.3);
  block(pocket,-8,27,-168,150,24,60,mats.dark,9,2).userData.hump=true;
  const RAIL=[],railY=124; // only documented features on this panel
  const rail=group('Rail with three clip slots',pocket,'Rail with three clip slots');
  for(const x of RAIL)block(rail,x,railY-3,-111,40,6,44,M.black,1.5,.5);
  block(rail,0,railY-13,-133,300,24,4,M.black,1.5,.5);
  for(const x of RAIL){
    block(rail,x,railY+.4,-110,30,1.6,16,M.lock,1.4,.4);
    block(rail,x,railY+.9,-112,24,1.2,11,mats.cavity,0);
  }
  // End slots: the driver's side sits on the shelf, the other on a small ledge.
  const LOCKS=[{s:-1,x:-257,z:-84,y:101},{s:1,x:236,z:-98,y:96}];
  for(const l of LOCKS){
    const g=group(l.s<0?'Left end slot':'Right end slot',pocket,l.s<0?'Slot for the left end lock':'Slot for the right end lock');
    if(l.s>0)block(g,l.x,l.y-3.5,l.z+17,28,7,36,M.black,1.5,.5);
    block(g,l.x,l.y+.9,l.z+15,17,1.8,31,M.lock,2,.5);
    block(g,l.x,l.y+1.5,l.z+12,10.5,1,25,mats.cavity,0);
  }
  for(const s of [-1,1]){
    const g=group(s<0?'Left steel frame':'Right steel frame',pocket,s<0?'Left steel frame in the dash':'Right steel frame in the dash');
    block(g,s*212,106.4,-55,30,11,32,mats.frameSteel,1.2,.5);
    block(g,s*226,58,-51.5,32,86,8,mats.frameSteel,1.2,.5);
    block(g,s*226,71,-49.6,17,17,2.4,mats.bracketSteel,8,.4);
  }

  // ---- The cover: clips, end locks and the bend of its two ends ------------
  const coverClips=RAIL.map((x,i)=>{
    const g=group('Metal clip '+(i+1),capBody,'Retainer illustration');
    g.position.set(x,railY,-118);
    block(g,0,24,4.5,20,38,3,M.lock,1,.3);block(g,0,24,-1.5,20,38,3,M.lock,1,.3);
    for(const s of [-1,1])block(g,s*8.6,24,3,3,38,6,M.lock,.8,.3);
    // Folded spring steel: down one side, round the nose, up the other, with
    // the shoulder that holds it under the edge of its slot.
    const line=bend([[-5.6,26],[-5.8,8],[-8.4,-2],[-3.6,-14],[0,-17],[3.6,-14],[8.4,-2],[5.8,8],[5.6,26]],34);
    const c=strip(g,line,1.5,13,M.steel,.35);c.rotation.y=PI/2;
    return g;
  });
  const coverLocks=LOCKS.map(l=>{
    const g=group(l.s<0?'Left end lock':'Right end lock',capBody,l.s<0?'Left end lock of the cover':'Right end lock of the cover');
    g.position.set(l.x,l.y,l.z);
    const top=l.s<0?30:18;
    // Upright tongue with a sprung centre leaf and its small hook.
    for(const s of [-1,1])block(g,0,top/2-8,s*8.2+3,3.6,top+20,6,M.lock,1,.35);
    block(g,0,-15,11,3.4,8,22,M.lock,1.2,.4);
    const leaf=fin(g,[[-4,top,.5],[4,top,.5],[4,-15,1],[-4,-15,1]],M.lock,2.2,0,1,.3);leaf.position.x=0;
    const hook=strip(g,[[0,8],[l.s*4.4,2.4],[l.s*4.2,.6],[0,-6]],2,8,M.lock,.3);hook.position.z=0;
    block(g,0,top+1,14,8,4,28,M.lock,1,.4);
    return g;
  });
  // Bend: raising one end leaves the clipped middle where it is.
  const END=277;
  const curl=x=>{const q=Math.max(0,(Math.abs(x)-36)/(END-36));return q*q};
  for(const part of [capArm,capBase])part.traverse(o=>{
    if(!o.isMesh||o.geometry.morphAttributes.position)return;
    const p=o.geometry.attributes.position,a=new Float32Array(p.count*3),b=new Float32Array(p.count*3);
    for(let i=0;i<p.count;i++){const x=p.getX(i);(x<0?a:b)[3*i+1]=curl(x);}
    o.geometry.morphAttributes.position=[new T.BufferAttribute(a,3),new T.BufferAttribute(b,3)];
    o.geometry.morphTargetsRelative=true;o.updateMorphTargets();
  });
  function bendCover(left,right){
    for(const part of [capArm,capBase])part.traverse(o=>{if(o.morphTargetInfluences){o.morphTargetInfluences[0]=left;o.morphTargetInfluences[1]=right;}});
    coverLocks.forEach((g,i)=>{const l=LOCKS[i],k=curl(l.x)*(l.s<0?left:right);
      g.position.y=l.y+k;g.rotation.z=l.s*Math.atan((l.s<0?left:right)*2*(Math.abs(l.x)-36)/(END-36)**2);});
    coverClips.forEach((g,i)=>{g.position.y=railY+curl(RAIL[i])*(RAIL[i]<0?left:right);});
  }

  // ---- Towel over shifter and console --------------------------------------
  const NX=37,NZ=47,X0=-190,Z0=24,ST=10,H=new Float32Array(NX*NZ);
  for(let i=0;i<H.length;i++)H[i]=(TOWEL.charCodeAt(2*i)-35)*64+TOWEL.charCodeAt(2*i+1)-35-900;
  const towelMean=new Float32Array(NZ);
  for(let j=0;j<NZ;j++){let s=0;for(let i=5;i<NX-8;i++)s=Math.max(s||-1e4,H[j*NX+i]);towelMean[j]=s;}
  const towel=group('Thick towel',model,'Thick towel');
  const TH=5.4,tp=new Float32Array(NX*NZ*2*3),tuv=new Float32Array(NX*NZ*2*2),tix=[];
  for(let k=0;k<2;k++)for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const q=2*((k*NZ+j)*NX+i);tuv[q]=i*ST/52;tuv[q+1]=j*ST/52;}
  {const at=(k,i,j)=>(k*NZ+j)*NX+i;
    for(let j=0;j<NZ-1;j++)for(let i=0;i<NX-1;i++){
      const a=at(0,i,j),b=at(0,i+1,j),c=at(0,i,j+1),d=at(0,i+1,j+1),o=NX*NZ;
      tix.push(a,c,b,b,c,d,a+o,b+o,c+o,b+o,d+o,c+o);
    }
    const edge=(a,b)=>{const o=NX*NZ;tix.push(a,b,a+o,b,b+o,a+o)};
    for(let i=0;i<NX-1;i++){edge(at(0,i+1,0),at(0,i,0));edge(at(0,i,NZ-1),at(0,i+1,NZ-1));}
    for(let j=0;j<NZ-1;j++){edge(at(0,0,j),at(0,0,j+1));edge(at(0,NX-1,j+1),at(0,NX-1,j));}
  }
  const tgeo=new T.BufferGeometry();
  tgeo.setAttribute('position',new T.BufferAttribute(tp,3));tgeo.setAttribute('uv',new T.BufferAttribute(tuv,2));tgeo.setIndex(tix);
  // Woven cotton: rows of small loops and two flat hem bands.
  const terry=new T.MeshStandardMaterial({roughness:.97,metalness:0});
  if(typeof document!=='undefined'){
    const weave=text(256,256,(c,w,h)=>{c.fillStyle='#808080';c.fillRect(0,0,w,h);
      for(let y=0;y<h;y+=8)for(let x=0;x<w;x+=8){const k=(x*13+y*7)%5,g=c.createRadialGradient(x+4,y+4,.5,x+4,y+4,4.6);g.addColorStop(0,'rgb('+(200+k*9)+','+(200+k*9)+','+(200+k*9)+')');g.addColorStop(1,'#4a4a4a');c.fillStyle=g;c.fillRect(x,y,8,8);}});
    weave.colorSpace=T.NoColorSpace;weave.wrapS=weave.wrapT=T.RepeatWrapping;
    terry.bumpMap=weave;terry.bumpScale=1.1;terry.color.set(0x54697b);terry.map=null;
  }else terry.color.set(0x54697b);
  mesh(towel,tgeo,terry).frustumCulled=false;
  let towelU=-1;
  // u: 0 = rolled up at the front of the console, 1 = laid out.
  function layTowel(u){
    u=clamp(u);if(u===towelU)return;towelU=u;
    const J=u*(NZ-1),left=(NZ-1-J)*ST,core=9,R=Math.sqrt(core*core+left*TH*1.25/PI);
    const j0=Math.min(NZ-1,Math.floor(J)),fj=J-j0;
    const mid=towelMean[j0]+(towelMean[Math.min(NZ-1,j0+1)]-towelMean[j0])*fj,zc=Z0+J*ST;
    for(let j=0;j<NZ;j++){
      const lam=(j-J)*ST;
      let py=0,pz=0,ny=1,nz=0,w=0;
      if(lam>0){
        // Spiral: outer turn first, each turn one towel thickness further in.
        let th=0,rest=lam;
        const rad=t=>Math.max(core*.55,R-TH*1.25*t/(2*PI));
        while(rest>0&&th<60){const st=Math.min(rest,4);th+=st/rad(th);rest-=st;}
        const q=rad(th);pz=zc+q*Math.sin(th);py=mid+R-q*Math.cos(th);nz=-Math.sin(th);ny=Math.cos(th);
      }else w=clamp(1-(-lam)/70);
      for(let i=0;i<NX;i++){
        const a=3*(j*NX+i),b=a+3*NX*NZ,x=X0+i*ST;
        let y,z;
        if(lam>0){y=py;z=pz;}else{const h=H[j*NX+i];y=h+(Math.max(h,mid)-h)*w*w*(3-2*w)*(u<1?1:0);z=Z0+j*ST;}
        tp[a]=x;tp[a+1]=y;tp[a+2]=z;
        tp[b]=x;tp[b+1]=y-TH*(lam>0?ny:1);tp[b+2]=z-TH*(lam>0?nz:0);
      }
    }
    tgeo.attributes.position.needsUpdate=true;tgeo.computeVertexNormals();tgeo.computeBoundingSphere();
  }
  // Highest towel point near a spot, for anything that rests on it.
  const towelAt=(x,z)=>{const i=clamp(Math.round((x-X0)/ST),0,NX-1),j=clamp(Math.round((z-Z0)/ST),0,NZ-1);return H[j*NX+i];};

  // ---- Painter's tape on the dash along the cover --------------------------
  const tapeSet=[];
  function tapeStrip(name,at,rot,length,width){
    const g=group(name,model,"Painter's tape");
    g.position.set(...at);g.rotation.set(...rot);
    const pts=[],n=9;
    for(let i=0;i<=n;i++)pts.push(new T.Vector2(-width/2+width*i/n,(i%2?1.3:0)));
    for(let i=n;i>=0;i--)pts.push(new T.Vector2(-width/2+width*i/n,length+(i%2?1.3:0)));
    const geo=new T.ExtrudeGeometry(new T.Shape(pts),{depth:.7,bevelEnabled:false});geo.rotateX(PI/2);
    const m=mesh(g,geo,M.tape);m.scale.z=1;
    tapeSet.push(g);return g;
  }
  tapeStrip('Tape left',[-292,102.2,-126],[0,0,0],104,20);
  tapeStrip('Tape right',[267,102.2,-126],[0,0,0],104,22);
  // The strip behind the cover follows the rounded lip of the dash top.
  {
    const g=group('Tape back',model,"Painter's tape");tapeSet.push(g);
    const ray=new T.Raycaster(),down=V(0,-1,0),N=30,R=4,p=[],ix=[];
    r.cabin.visible=true;model.updateMatrixWorld(true);
    const pad=[];r.cabin.traverse(o=>{if(!o.isMesh)return;if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
      const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);if(b.max.y>1.6&&b.min.z<-1.4&&b.max.x>-1&&b.min.x<1)pad.push(o)});
    for(let j=0;j<=R;j++)for(let i=0;i<=N;i++){const x=-262+500*i/N,z=-146-20*j/R;
      ray.set(model.localToWorld(V(x,320,z)),down);const h=ray.intersectObjects(pad,false)[0];
      p.push(x+262,(h?model.worldToLocal(h.point.clone()).y:178)+1.1,z);}
    for(let j=0;j<R;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i;ix.push(a,a+1,a+N+1,a+1,a+N+2,a+N+1);}
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setIndex(ix);
    geo.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(p.length/3*2),2));geo.computeVertexNormals();
    M.tape.side=T.DoubleSide;mesh(g,geo,M.tape);g.position.x=-262;
  }
  function layTape(i,u){
    const g=tapeSet[i];g.visible=u>.004;if(!g.visible)return;
    const m=g.children[0];m.scale[i===2?'x':'z']=clamp(u*1.15,.02,1);m.position.y=10*(1-clamp(u*1.3))**2;
  }

  // ---- Hand tools ----------------------------------------------------------
  // Hooked trim tool. Origin = tip, the foot points along +x, the handle goes up.
  const hook=group('Hooked plastic trim tool',model,'Hooked plastic trim tool');
  {
    const line=bend([[1,.4],[-14,0],[-22,2],[-27,10],[-29,26],[-31,60],[-33,120],[-34,190],[-32,262]],40);
    const body=strip(hook,line.slice(6),t=>4+3.4*Math.min(1,t*4),25,M.red,1.3);
    for(const s of [-1,1]){const f=strip(hook,line.slice(0,9),t=>2+2.2*t,9.4,M.red,.6);f.position.z=s*7.7;}
    body.position.set(0,0,0);
  }
  // Thin flat trim tool. Origin = tip, the blade runs back along -x.
  const flat=group('Thin flat plastic tool',model,'Thin flat plastic tool');
  {
    const line=bend([[0,0],[-60,1],[-120,5],[-250,16]],30);
    strip(flat,line,t=>1.7+4*Math.min(1,t*2.2),22,M.red,.6);
    for(let i=0;i<5;i++)block(flat,-176-i*11,15.2,9,3.4,2,18,M.red,.8,.3);
  }
  // Pocket flashlight. Origin = lens, the beam runs along +z.
  const lamp=group('Flashlight',model,'Flashlight');
  {
    const lathe=(p,m)=>{const o=turned(lamp,0,0,0,p,m,44);o.rotation.x=PI/2;return o};
    lathe([[0,-6],[15.5,-6],[18.6,-4],[19.4,0],[19.4,.6],[17.2,.6],[16.4,-2]],M.lampRing);
    lathe([[13.6,-196],[14.6,-193],[14.6,-120],[15.4,-117],[15.4,-52],[14.2,-48],[14.2,-40],[18.6,-30],[18.8,-6]],M.lampBody);
    lathe([[0,-198],[9,-198],[13.6,-196]],M.lampBody);
    for(let i=0;i<9;i++)lathe([[15.4,-58-i*6],[16.3,-59-i*6],[16.3,-61-i*6],[15.4,-62-i*6]],M.lampBody);
    const lens=round(lamp,0,0,-1.6,16.6,.6,new T.MeshBasicMaterial({color:0xfff6df}));lens.name='lens';
  }
  const beamMat=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
    uniforms:{strength:{value:.2}},
    vertexShader:'varying float t;varying vec3 n;varying vec3 e;void main(){t=uv.y;vec4 p=modelViewMatrix*vec4(position,1.);e=-p.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*p;}',
    fragmentShader:'uniform float strength;varying float t;varying vec3 n;varying vec3 e;void main(){float f=abs(dot(normalize(n),normalize(e)));float a=strength*pow(t,1.7)*smoothstep(0.,.85,f);gl_FragColor=vec4(1.,.95,.82,a);}'});
  const cone=new T.CylinderGeometry(15,64,230,40,1,true);cone.rotateX(-PI/2);cone.translate(0,0,115);
  const beam=new T.Mesh(cone,beamMat);beam.name='Beam';beam.userData.pickIgnore=true;beam.renderOrder=4;lamp.add(beam);
  const spot=new T.SpotLight(0xfff0d6,0,7,.36,.55,1.1),spotTo=new T.Object3D();
  spot.position.set(0,0,2);spotTo.position.set(0,0,200);lamp.add(spot,spotTo);spot.target=spotTo;
  const FWD=V(0,0,1),tmp=V(),tmpB=V();
  function aim(from,to,power=1){
    lamp.position.copy(from);
    lamp.quaternion.setFromUnitVectors(FWD,tmp.copy(to).sub(from).normalize());
    spot.intensity=9*power;beamMat.uniforms.strength.value=.24*power;beam.visible=power>.01;
  }

  // ---- Small cloth under a bolt --------------------------------------------
  function makeCloth(s){
    const g=group(s<0?'Cloth under the left bolts':'Cloth under the right bolts',model,'Small cloth');
    const nx=11,nz=23,p=new Float32Array(nx*nz*3),ix=[];
    const shape=[[26,3],[14,30],[6,43],[-4,44.5],[-16,41],[-28,38.5],[-40,38.5]];
    const c=new T.CatmullRomCurve3(shape.map(([z,y])=>V(0,y,z)),false,'centripetal').getSpacedPoints(nz-1);
    for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
      const u=i/(nx-1)-.5,k=3*(j*nx+i),wave=1.5*Math.sin(j*.9+u*7)+1.1*Math.sin(j*.35-u*11);
      p[k]=u*(s<0?46:46)+1.4*Math.sin(j*.5);p[k+1]=c[j].y+wave+5*Math.max(0,Math.abs(u)-.34)*4;p[k+2]=c[j].z;
    }
    for(let j=0;j<nz-1;j++)for(let i=0;i<nx-1;i++){const a=j*nx+i;ix.push(a,a+1,a+nx,a+1,a+nx+1,a+nx);}
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(p,3));geo.setIndex(ix);
    geo.setAttribute('uv',new T.BufferAttribute(new Float32Array(nx*nz*2),2));geo.computeVertexNormals();
    M.cloth.side=T.DoubleSide;mesh(g,geo,M.cloth);
    g.position.x=s*227;
    return g;
  }
  const cloths=[makeCloth(-1),makeCloth(1)];

  // ---- Zip bag for the four bolts ------------------------------------------
  const bag=group('Small bag for the bolts',model,'Small bag · radio bolts');
  const film=new T.MeshPhysicalMaterial({color:0xeaf2f6,roughness:.16,metalness:0,transparent:true,opacity:.2,side:T.DoubleSide,depthWrite:false,clearcoat:.6});
  {
    const W=112,HH=128,nx=16,ny=16;
    for(const f of [1,-1]){
      const p=[],ix=[];
      for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
        const u=i/nx*2-1,v=j/ny,belly=(1-u*u)**.6*(17*Math.sin(PI*Math.min(1,v*1.15+.02))**.7+9*v*v*v);
        p.push(u*W/2*(1-.03*Math.sin(v*PI)),v*HH,f*belly+.6*Math.sin(i*1.7+j*2.1));
      }
      for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i;ix.push(a,a+1,a+nx+1,a+1,a+nx+2,a+nx+1);}
      const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setIndex(ix);
      geo.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(p.length/3*2),2));geo.computeVertexNormals();
      const m=mesh(bag,geo,film);m.renderOrder=f>0?3:1;m.castShadow=false;
      // Zip line near the open mouth and the white panel to write on.
      const zip=new T.CatmullRomCurve3(Array.from({length:17},(_,i)=>{const u=i/8-1;return V(u*W/2*.985,HH-10,f*((1-u*u)**.6*(17*Math.sin(PI*Math.min(1,.92*1.15+.02))**.7+8)))}));
      mesh(bag,new T.TubeGeometry(zip,40,1.5,6),M.tape);
    }
    const label=print(66,30,528,240,(c,w,h)=>{c.fillStyle='#f7f7f3';c.fillRect(0,0,w,h);
      c.save();c.translate(w/2,h/2+8);c.rotate(-.04);c.fillStyle='#1d2430';c.font='600 150px "Segoe Print","Bradley Hand",cursive';c.fillText('Radio',0,0);c.restore();});
    const pos=label.geometry.attributes.position;
    label.geometry=new T.PlaneGeometry(66,30,12,1);
    {const q=label.geometry.attributes.position;for(let i=0;i<q.count;i++){const u=q.getX(i)/(W/2);q.setZ(i,(1-u*u)**.6*18.2);}label.geometry.computeVertexNormals();}
    label.position.set(0,82,1.2);label.renderOrder=4;label.castShadow=false;bag.add(label);identifyPart(label,'Bag label');
  }

  // ---- The factory radio's back and its five plugs -------------------------
  // Order and colours as noted for the 8-inch radio, seen from behind with the
  // radio upright: wide white above small white on the driver's side, then
  // gray, pink and black along the lower edge.
  const back=group('Back of the factory radio',r.mount,'Factory radio case');
  const BACK=-128;
  {
    block(back,0,58,BACK-.2,296,72,1.4,mats.zinc,4,.4);
    for(let i=0;i<9;i++)for(let j=0;j<3;j++)round(back,-22+i*9,62+j*9,BACK-1.5,2.7,.5,mats.cavity,16);
    // Fan grille and paper label on the case top, as on the real radio.
    const fan=group('Fan grille',back,'Fan grille of the factory radio');
    fan.position.set(-92,96.6,-84);fan.rotation.x=-PI/2;
    round(fan,0,0,.6,27,1,mats.zinc,40);round(fan,0,0,.9,6,.6,mats.zinc,24);
    for(let i=0;i<14;i++){const s=new T.Shape();s.moveTo(9,-1.5);s.lineTo(24,-3.6);s.lineTo(24.4,1.4);s.lineTo(9,1.2);
      const m=mesh(fan,new T.ShapeGeometry(s),mats.cavity,0,0,1.05);m.rotation.z=i*2*PI/14;}
    const tag=print(118,60,944,480,(c,w,h)=>{
      c.fillStyle='#eceae3';c.fillRect(0,0,w,h);c.strokeStyle='#8a8a86';c.lineWidth=4;c.strokeRect(10,10,w-20,h-20);
      c.fillStyle='#1c1d1f';c.textAlign='left';c.font='700 66px Arial';c.fillText('2591A-9HF0',34,66);
      c.font='500 28px Arial';c.fillText('DISPLAY AUDIO  12V',34,126);
      let x=34;for(let i=0;i<74&&x<w-250;i++){const b=2+(i*7919%5)*1.6;c.fillRect(x,164,b,110);x+=b+3+(i*104729%4)*1.7;}
      for(let i=0;i<5;i++)c.fillRect(34,306+i*30,[420,510,360,470,300][i],9);
      for(let a=0;a<17;a++)for(let b=0;b<17;b++)if((a*31+b*17+a*b*7)%5<2||a<4&&b<4||a>12&&b<4||a<4&&b>12)c.fillRect(w-216+a*10.6,164+b*10.6,10.6,10.6);
    });
    tag.rotation.set(-PI/2,0,PI);tag.position.set(46,97.1,-84);back.add(tag);identifyPart(tag,'Label of the factory radio');
  }
  const wireColors=[0x4b7d4a,0xb23a35,0xd9d4c6,0x3f66a3,0xc98a35,0x6b4a35,0x8b8f94,0x7a4a8a].map(c=>paint(c,.56,0));
  const PLUGS=[
    {name:'White plug 1, the wide one',short:'1',x:-92,y:73,w:80,h:22,mat:M.nylon,len:27,loom:6.6,wires:8},
    {name:'White plug 2',short:'2',x:-106,y:36,w:50,h:22,mat:M.nylon,len:27,loom:5.8,wires:7},
    {name:'Gray antenna plug',short:'3',x:106,y:34,w:21,h:18,mat:M.gray,len:30,loom:3.6},
    {name:'Pink plug',short:'4',x:62,y:34,w:17,h:17,round:true,mat:M.pink,len:30,loom:3.2},
    {name:'Black USB plug',short:'5',x:16,y:34,w:27,h:15,mat:M.black,len:29,loom:3.4}];
  const tapeText=n=>(c,w,h)=>{c.fillStyle='#4a90de';c.fillRect(0,0,w,h);
    for(let i=0;i<40;i++){c.fillStyle='rgba(255,255,255,'+(.03+.03*(i%3))+')';c.fillRect(0,i*h/40,w,1.5);}
    c.fillStyle='#101820';c.font='800 '+h*.86+'px Arial';c.fillText(n,w/2,h/2+h*.04);};
  const plugs=PLUGS.map((d,i)=>{
    const {x,y,w,h,mat,len}=d;
    // Socket on the case: a rim with a dark inside.
    const socket=group('Socket '+d.short,back,'Socket '+d.short);
    socket.position.set(x,y,BACK-1);
    if(d.round){const o=turned(socket,0,0,0,[[w/2+1.6,0],[w/2+3.6,0],[w/2+3.6,6],[w/2+1.6,6],[w/2+1.6,0]],M.lock,32);o.rotation.x=-PI/2;round(socket,0,0,-.4,w/2+1.6,.6,mats.cavity,32);round(socket,0,0,-1,1.6,6,M.steel,12);}
    else{
      const rim=profile([[-w/2-4,-h/2-4],[w/2+4,-h/2-4],[w/2+4,h/2+4],[-w/2-4,h/2+4]],2.4),hole=profile([[-w/2-.8,-h/2-.8],[w/2+.8,-h/2-.8],[w/2+.8,h/2+.8],[-w/2-.8,h/2+.8]],1.4);
      rim.holes.push(hole);slab(socket,rim,i<2?M.nylon:M.lock,0,7,0,.5);
      block(socket,0,0,-.4,w+1.4,h+1.4,.6,mats.cavity,0);
      const nx=Math.round(w/7),rows=h>17?2:1;
      if(i<2)for(let a=0;a<nx;a++)for(let b=0;b<rows;b++)block(socket,(a-(nx-1)/2)*6.8,(b-.5)*8.4,-1,1.5,1.5,5,M.steel,0);
    }
    // Plug: origin at its mating face, the body and the wires run along -z.
    const g=group('Plug '+d.short,model,d.name);
    if(d.round){
      const o=turned(g,0,0,0,[[0,3],[w/2-1,3],[w/2,1],[w/2,-len+7],[w/2-1.6,-len+4],[w/2-1.6,-len],[0,-len]],mat,36);o.rotation.x=PI/2;
      block(g,0,w/2-1,-3,7,4,len-8,mat,1,.4);
    }else{
      block(g,0,0,5,w,h,len+5,mat,1.8,.6);
      if(i<2){
        for(const s of [-1,1]){block(g,s*(w/2-.4),0,-3,2.6,h*.5,len-6,mat,.8,.3);block(g,s*w*.33,h/2+.6,-2,4,2.4,len-5,mat,.8,.3);}
        const n=Math.round(w/7);
        for(let a=0;a<n;a++)for(let b=0;b<2;b++)block(g,(a-(n-1)/2)*6.8,(b-.5)*9,-len+.2,4.8,5.4,.8,mats.cavity,0);
      }else if(i===4){block(g,0,0,13,16,5.6,10,M.steel,1.6,.4);block(g,0,0,-len+3,w-6,h-3,8,mat,2,.5);}
      else block(g,0,0,-len+4,w-6,h-6,7,mat,2,.5);
    }
    // Press tab on the wide side: hinged at the wire end, its hook at the socket.
    const tab=group('Press tab '+d.short,g,'Press tab');
    const tw=i<2?15:9,ty=(d.round?w/2+1.2:h/2)+3.4;
    tab.position.set(0,ty,-len+3);
    const tabMat=mat.clone();
    block(tab,0,0,len-3,tw,2.4,len-4,tabMat,.8,.35);block(tab,0,1.9,8,tw+2,2.8,8,tabMat,.9,.4);
    block(tab,0,-2,2,tw*.8,3.4,4,tabMat,.6,.2);
    if(i<2)for(const s of [-1,1])block(g,s*(tw/2+3.4),h/2+3,-2,2.4,5,len-5,mat,.6,.3);
    // The first centimetres: single wires that run together into the wrap.
    if(d.wires)for(let k=0;k<d.wires;k++){
      const a=(k/(d.wires-1)-.5)*w*.84,b=(k%2-.5)*h*.42;
      const c=new T.CatmullRomCurve3([V(a,b,-len),V(a*.94,b*.9,-len-9),V(a*.42,b*.5,-len-25),V(a*.1,b*.2,-len-40)]);
      mesh(g,new T.TubeGeometry(c,14,1.5,7),wireColors[(k*3+i*5)%wireColors.length]);
    }
    const flag=print(19,16,190,160,tapeText(d.short),{side:T.DoubleSide});
    const flagS=print(17,15,170,150,tapeText(d.short));
    // Read from the seats once the radio lies face down: the top of the number
    // points to the radio's lower edge.
    for(const f of [flag,flagS])f.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(V(1,0,0),V(0,-1,0),V(0,0,-1)));
    if(i<2){flag.position.set(-w/2+13,h/2-6.4,-len-1.4);flagS.position.set(w/2+16,0,-1.4);}
    else{flag.position.set(0,0,-len-6);flagS.position.set(0,d.y>60?0:21,-1.4);}
    g.add(flag);socket.add(flagS);identifyPart(flag,'Number '+d.short+' on the plug');identifyPart(flagS,'Number '+d.short+' on its socket');
    if(i>=2){flag.scale.setScalar(.92);}
    return {...d,g,tab,tabMat,flag,flagS,socket,out:0};
  });

  // ---- Cables --------------------------------------------------------------
  const RN=30,SN=9;
  const ring=Array.from({length:SN},(_,j)=>{const a=2*PI*j/SN;return [Math.cos(a),Math.sin(a)];});
  function cable(parent,mat,radius,label){
    const pos=new Float32Array(RN*SN*3),nor=new Float32Array(RN*SN*3),ix=[];
    for(let k=0;k<RN-1;k++)for(let j=0;j<SN;j++){const a=k*SN+j,b=a+SN,c=k*SN+(j+1)%SN,d=c+SN;ix.push(a,c,b,c,d,b);}
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage));
    geo.setAttribute('normal',new T.BufferAttribute(nor,3).setUsage(T.DynamicDrawUsage));
    geo.setAttribute('uv',new T.BufferAttribute(new Float32Array(RN*SN*2),2));geo.setIndex(ix);
    const m=mesh(parent,geo,mat);m.frustumCulled=false;if(label)identifyPart(m,label);
    const N=V(),B=V(),D=V(),previous=new Float64Array(RN*3);
    let laid=false;
    m.lay=pts=>{
      // Compare sample coordinates, not the mutable pts array identity.
      let changed=!laid;
      for(let k=0;k<RN;k++){
        const {x,y,z}=pts[k],i=3*k;
        if(x!==previous[i]||y!==previous[i+1]||z!==previous[i+2])changed=true;
        previous[i]=x;previous[i+1]=y;previous[i+2]=z;
      }
      if(!changed)return;
      N.set(1,0,0);
      for(let k=0;k<RN;k++){
        const p=pts[k];D.copy(pts[Math.min(RN-1,k+1)]).sub(pts[Math.max(0,k-1)]).normalize();
        N.addScaledVector(D,-N.dot(D));if(N.lengthSq()<1e-6)N.set(0,0,1).addScaledVector(D,-D.z);N.normalize();B.crossVectors(D,N);
        for(let j=0;j<SN;j++){const [c,s]=ring[j],o=3*(k*SN+j);
          nor[o]=c*N.x+s*B.x;nor[o+1]=c*N.y+s*B.y;nor[o+2]=c*N.z+s*B.z;
          pos[o]=p.x+radius*nor[o];pos[o+1]=p.y+radius*nor[o+1];pos[o+2]=p.z+radius*nor[o+2];}
      }
      geo.attributes.position.needsUpdate=geo.attributes.normal.needsUpdate=true;geo.computeBoundingSphere();laid=true;
    };
    m.pts=Array.from({length:RN},()=>V());
    return m;
  }
  const S0=V(),S1=V(),S2=V(),S3=V();
  // A cable between two ends that rests on `floor(x,z)` instead of cutting it.
  function drape(m,a,dirA,pullA,b,dirB,pullB,floor,sag=0){
    const P=m.pts;S0.copy(a);S1.copy(a).addScaledVector(dirA,pullA);S3.copy(b);S2.copy(b).addScaledVector(dirB,pullB);
    for(let k=0;k<RN;k++){
      const s=k/(RN-1),u=1-s;
      P[k].set(0,0,0).addScaledVector(S0,u*u*u).addScaledVector(S1,3*u*u*s).addScaledVector(S2,3*u*s*s).addScaledVector(S3,s*s*s);
      P[k].y-=sag*Math.sin(PI*s)**2;
    }
    if(floor)for(let pass=0;pass<4;pass++){
      for(let k=1;k<RN-1;k++){const f=floor(P[k].x,P[k].z);if(P[k].y<f)P[k].y=f;}
      if(pass<3)for(let k=2;k<RN-2;k++)P[k].y=P[k].y*.5+(P[k-1].y+P[k+1].y)*.25;
    }
    m.lay(P);
  }
  // Edge of the opening: pocket floor inside, the front lip, free air outside.
  const lipFloor=rad=>(x,z)=>z<-16?17+rad:z<9?interp(17,42,clamp((z+16)/14))+rad:z<16?42+rad-(z-9)*3:-1e4;
  const interp=(a,b,t)=>a+(b-a)*t;
  const looms=plugs.map(p=>cable(model,M.loom,p.loom,'Factory cable '+p.short));

  // ---- Padded box for the factory radio ------------------------------------
  const box=group('Padded box',model,'Padded box');
  {
    const W=590,D=360,H=214,t=6;
    const wall=(w,h,x,y,z,ry)=>{const b=block(box,0,0,t/2,w,h,t,M.carton,.8,.4);b.position.set(x,y,z);b.rotation.y=ry;return b;};
    const pan=new T.Mesh(new T.BoxGeometry(W,t,D),M.carton);pan.position.set(0,t/2,0);box.add(pan);
    for(const s of [-1,1]){
      const a=new T.Mesh(new T.BoxGeometry(W,H,t),M.carton);a.position.set(0,H/2,s*D/2);box.add(a);
      const b=new T.Mesh(new T.BoxGeometry(t,H,D),M.carton);b.position.set(s*W/2,H/2,0);box.add(b);
      // Open flaps, folded outwards.
      const f=new T.Mesh(new T.BoxGeometry(W-4,t*.7,D*.44),M.cartonIn);f.geometry.translate(0,0,s*D*.22);f.position.set(0,H,s*D/2);f.rotation.x=s*.95;box.add(f);
      const e=new T.Mesh(new T.BoxGeometry(D*.4,t*.7,D-4),M.cartonIn);e.geometry.translate(s*D*.2,0,0);e.position.set(s*W/2,H,0);e.rotation.z=-s*.85;box.add(e);
      // Soft lining.
      const l=new T.Mesh(new T.BoxGeometry(W-12,H-16,15),M.foam);l.position.set(0,H/2-2,s*(D/2-12));box.add(l);
      const k=new T.Mesh(new T.BoxGeometry(15,H-16,D-40),M.foam);k.position.set(s*(W/2-12),H/2-2,0);box.add(k);
    }
    const pad=new T.Mesh(new T.BoxGeometry(W-16,18,D-16),M.foam);pad.position.set(0,15,0);box.add(pad);
    box.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;}});
  }

  // Give the shared grained materials the right scale on these new shapes.
  function finishUV(){
    for(const g of [...own,...coverClips,...coverLocks,back])g.traverse(o=>{
      if(!o.isMesh||o.userData.uvDone)return;const period=repeats.get(o.material);if(!period)return;
      const {position:p,normal:n,uv}=o.geometry.attributes;if(!uv)return;o.userData.uvDone=true;
      for(let i=0;i<p.count;i++){const x=Math.abs(n.getX(i)),y=Math.abs(n.getY(i)),z=Math.abs(n.getZ(i));
        uv.setXY(i,(x>z&&x>y?p.getZ(i):p.getX(i))/period,(y>z&&y>x?p.getZ(i):p.getY(i))/period);}
    });
  }
  function hideAll(){for(const g of [towel,...tapeSet,hook,flat,lamp,...cloths,bag,box,...plugs.map(p=>p.g),...looms])g.visible=false;spot.intensity=0;}
  // A hidden light changes every shader. Keep the lamp's light in the scene.
  function restLamp(){lamp.visible=true;lamp.position.set(0,-4000,0);spot.intensity=0;beam.visible=false;}
  return {T,V,M,group,strip,bend,print,text,own,pocket,rail,RAIL,railY,LOCKS,coverClips,coverLocks,bendCover,curl,towel,layTowel,towelAt,tapeSet,layTape,
    hook,flat,lamp,spot,beam,aim,cloths,bag,back,BACK,plugs,looms,cable,drape,lipFloor,box,finishUV,hideAll,restLamp,wireColors};
}
