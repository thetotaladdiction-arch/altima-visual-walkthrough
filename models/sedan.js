// Original, dimensioned illustration for orientation. Coordinates in metres.
// Nissan's SR AWD spec table supplies the envelope, wheelbase, tracks and tires.
// Contours and reference points are illustrative, never a mounting template.
export function makeSedan(THREE) {
  const car = new THREE.Group();
  car.name = 'SR AWD • exterior';
  // Display positions for loose kit optics only. Keep them in open space,
  // clear of the car and its factory rear camera. No mounting dimensions.
  car.userData.locations = {
    front: [0, .5, 2.62], rear: [.36, .79, -2.65],
    left: [1.165, .936, .596], right: [-1.165, .936, .596]
  };
  // Every surface shares a buffer with the other parts of the same finish.
  const patches = [];
  function finish(name, color, metalness, roughness, emissive = 0) {
    const bin = { name, color, metalness, roughness, emissive, p: [], i: [], pickStart: 0, pickFaceRanges: [] };
    patches.push(bin);
    return bin;
  }
  // The renderer receives exactly the same material batches. Store labels
  // for the triangle intervals appended between named modeling operations.
  let pickLabel;
  function pickPart(label) {
    for (const bin of patches) {
      const end = bin.i.length / 3;
      if (pickLabel && end > bin.pickStart) {
        bin.pickFaceRanges.push({start:bin.pickStart,count:end-bin.pickStart,label:pickLabel});
      }
      bin.pickStart = end;
    }
    pickLabel = label;
  }
  // Preserve the finish identifier consumed by the studio's clearcoat pass.
  // Reference photographs show a very dark neutral body and black mirror caps.
  // The exact paint code is unknown. Keep the base neutral so the studio's
  // clearcoat reflections, not the paint itself, carry any colour.
  const paint = finish('Graphite metallic', 0x191a1b, .49, .235);
  const crease = finish('Panel gaps', 0x111214, .10, .56);
  const dark = finish('Piano black', 0x11151c, .36, .23);
  // Exterior reflectance calibrated to the side references in v67.
  const glass = finish('Smoked glazing', 0x31373a, 0, .15);
  // Machined faces read near-white in every reference photograph.
  const silver = finish('Machined alloy', 0xd8dbdb, .75, .32);
  const chrome = finish('Gunmetal brightwork', 0x6c7377, .75, .29);
  const black = finish('Wheel wells and trim', 0x101214, .015, .81);
  const rubber = finish('Sidewalls', 0x191a1c, .015, .77);
  const red = finish('Tail lenses', 0x831620, .12, .245);
  const ruby = finish('Red optical guides', 0xa8262b, .10, .27);
  const white = finish('Headlight guides', 0xecf3f6, 0, .24, 0xb5c8d3);
  const amber = finish('Amber reflectors', 0xd78122, 0, .27);
  const smokedAmber = finish('Unlit rear indicators', 0x603a19, .10, .32);
  const amberRibs = finish('Rear indicator lens ribs', 0x82501f, .10, .35);
  const valance = finish('Molded rear valance', 0x151618, 0, .65);
  const plate = finish('Plate', 0xd5dae0, .14, .43);
  const {abs, cos, sin, sqrt, PI, max, min} = Math, TAU = PI * 2;
  const mix = (a,b,t) => a + (b-a)*t;
  const lerp = (a,b,t) => a.map((x,i)=>mix(x,b[i],t));
  const clamp = t => min(1,max(0,t));
  const ease = t => (t=clamp(t), t*t*(3-2*t));
  // Cubic Hermite profile with monotone slopes at each station.
  function profile(rows) {
    const slopes = rows.slice(1).map(([x,y],i)=>(y-rows[i][1])/(x-rows[i][0]));
    const m = rows.map((_,i)=>{
      const a = slopes[i-1] ?? slopes[i], b = slopes[i] ?? a;
      return a*b>0 ? 2*a*b/(a+b) : 0;
    });
    return x=>{
      let j=0;
      while(j<rows.length-2 && x>rows[j+1][0]) j++;
      const [x0,y0]=rows[j], [x1,y1]=rows[j+1], d=x1-x0, t=clamp((x-x0)/d);
      return mix(y0,y1,ease(t))+d*t*(1-t)*((1-t)*m[j]-t*m[j+1]);
    };
  }
  function grid(mat,nu,nv,f) {
    const start=mat.p.length/3, stride=nu+1;
    for(let j=0;j<=nv;j++) for(let i=0;i<=nu;i++) {
      mat.p.push(...f(i/nu,j/nv,i,j));
      if(i<nu && j<nv) {
        const a=start+j*stride+i, b=a+stride;
        mat.i.push(a,a+1,b,b,a+1,b+1);
      }
    }
  }
  const across = (mat,n,a,b) => grid(mat,n,1,(u,v)=>v ? b(u) : a(u));
  // Give recessed trim a reveal all the way back to the body. The edges
  // of an isolated surface would otherwise hang in air at a grazing angle.
  function reveal(mat,n,m,shape,outer,inner=0) {
    for(const edge of [0,1]){
      across(mat,n,u=>shape(u,edge,inner),u=>shape(u,edge,outer));
      across(mat,m,v=>shape(edge,v,inner),v=>shape(edge,v,outer));
    }
  }
  function path(mat,r,n,f,k=5) {
    const p=Array.from({length:n+1},(_,i)=>new THREE.Vector3(...f(i/n)));
    let ref = new THREE.Vector3(0,1,0);
    const basis=p.map((q,i)=>{
      const axis=p[min(n,i+1)].clone().sub(p[max(i-1,0)]).normalize();
      if(abs(axis.dot(ref))>.98) ref.set(1,0,0);
      const b = axis.clone().cross(ref).normalize();
      ref = b.clone().cross(axis).normalize();
      return [ref,b];
    });
    grid(mat,k,n,(u,v,i,j)=>{
      const [a,b]=basis[j];
      return p[j].clone().addScaledVector(a,r*cos(u*TAU)).addScaledVector(b,r*sin(u*TAU)).toArray();
    });
  }
  function oval(mat,x,y,z,rx,ry,rz,n=16,m=8) {
    grid(mat,n,m,(u,v)=>[x+rx*cos(TAU*u)*sin(PI*v), y+ry*cos(PI*v), z+rz*sin(TAU*u)*sin(PI*v)]);
  }
  // A turned profile in local elliptical coordinates. Follow the actual
  // fascia depth on each ring, including the outer corners of both lamps.
  function bezel(mat,surface,profile,n=20) {
    grid(mat,n,profile.length-1,(u,v,i,j)=>{
      const [r,d]=profile[j];
      return surface(r*cos(TAU*u),r*sin(TAU*u),d);
    });
  }
  // Brightwork is modeled directly on the curved panel. A common stroke
  // alphabet keeps the small raised letters independent of fonts or textures.
  const letters={
    N:[1,[[0,0],[0,1],[1,0],[1,1]]],
    I:[.12,[[.06,0],[.06,1]]],
    S:[1,[[1,1],[.16,1],[0,.86],[0,.63],[.15,.5],[.85,.5],[1,.37],[1,.14],[.84,0],[0,0]]],
    A:[1.16,[[0,0],[.53,1],[.63,1],[1.16,0]],[[.24,.35],[.93,.35]]],
    L:[.87,[[0,1],[0,0],[.87,0]]],
    T:[1,[[0,1],[1,1]],[[.5,1],[.5,0]]],
    M:[1.38,[[0,0],[.12,1],[.2,1],[.68,.19],[1.19,1],[1.26,1],[1.38,0]]],
    R:[1,[[0,0],[0,1],[.86,1],[1,.86],[1,.65],[.86,.51],[.14,.51]],[[.44,.51],[1,0]]],
    W:[1.44,[[0,1],[.19,0],[.29,0],[.72,.84],[1.15,0],[1.25,0],[1.44,1]]],
    D:[1.04,[[0,0],[0,1],[.77,1],[1.04,.78],[1.04,.23],[.77,0],[0,0]]]
  };
  function script(text,width,height,spacing,slant,stroke,material,place) {
    const glyphs=Array.from(text,k=>letters[k]);
    const units=glyphs.reduce((sum,g)=>sum+g[0]+spacing,-spacing);
    let origin=-width/2;
    for(const [w,...pieces] of glyphs) {
      for(const piece of pieces) {
        const pts=piece.map(([x,y])=>[origin+width*x/units+slant*(y-.5)*height,(y-.5)*height]);
        const norms=pts.slice(1).map(([x,y],i)=>{
          const [a,b]=pts[i], mag=Math.hypot(x-a,y-b);
          return [(b-y)/mag,(x-a)/mag];
        });
        grid(material,pts.length-1,1,(u,v,i)=>{
          const a=norms[Math.max(0,i-1)],b=norms[Math.min(i,norms.length-1)];
          const size=(v-.5)*stroke/Math.max(.55,1+a[0]*b[0]+a[1]*b[1]);
          return place(pts[i][0]+(a[0]+b[0])*size,pts[i][1]+(a[1]+b[1])*size);
        });
      }
      origin+=width*(w+spacing)/units;
    }
  }
  function roundel(place,small=false) {
    bezel(black,place,[[1.08,.05],[1.02,.26],[.05,.31]],small?14:32);
    bezel(dark,place,[[.95,.32],[.77,.39],[0,.39]],small?14:32);
    for(const s of [-1,1]){
      const arc=(u,v,d)=>{
        const r=.877+.093*v, angle=mix(.238,PI-.238,u);
        return place(r*cos(angle),s*r*sin(angle),d);
      };
      grid(chrome,small?9:24,1,(u,v)=>arc(u,1-v*.9,.39+v*.21));
      grid(plate,small?9:24,1,(u,v)=>arc(u,.13+v*.87,.64));
    }
    grid(chrome,6,2,(u,v)=>place((2*u-1)*1.195,(2*v-1)*.234,.59));
    grid(dark,6,1,(u,v)=>place((2*u-1)*1.177,(2*v-1)*.206,.714));
    script('NISSAN',2.191,.237,.38,0,.053,plate,(x,y)=>place(x,y,.96));
  }

  const axles=[-1.385,1.44], radius=.3353;
  const deck = profile([[-2.45,1.061],[-2.397,1.095],[-2.32,1.103],[-2.06,1.108],[-1.54,1.093],
    [-.45,1.048],[.68,1.002],[1.13,.978],[1.71,.932],[2.07,.872],[2.31,.795],[2.45,.745]]);
  const width = profile([[-2.45,.865],[-2.14,.899],[-1.38,.922],[-.57,.907],
    [.63,.905],[1.46,.922],[2.02,.905],[2.45,.862]]);
  const sill = z=>.182+.093*ease((-z-1.58)/.98)+.032*ease((z-1.92)/.53);
  const dx = z=>min(...axles.map(a=>abs(z-a)));
  const well = z=>dx(z)<.3870001 ? radius+sqrt(max(0,.387**2-dx(z)**2)) : sill(z);
  const sideShape = profile([[0,-.059],[.057,-.024],[.12,-.025],[.195,-.036],
    [.39,-.023],[.65,-.008],[.766,-.012],[.825,-.005],[.867,0],[.923,-.006],[1,-.051]]);
  function flank(z,y) {
    const d=dx(z), h=(y-sill(z))/(deck(z)-.029-sill(z));
    const arch = ease((Math.hypot(d,max(0,y-radius))-.403)/.113);
    const flute = .009*Math.exp(-(((h-.726)/.061)**2))*ease((d-.265)/.245);
    // Carry the rear quarter around the shoulder and under the bumper.
    // Leave the arch stations and the wheel/tire envelope untouched.
    const back=clamp((-z-1.8)/.65);
    const turn=.026*ease(back)+.033*back**8;
    const roll=turn*(.70+.72*ease((h-.79)/.21)+.85*ease((.28-h)/.28));
    return width(z)-roll+(sideShape(h)-flute)*(.16+.84*arch)*(1-.58*ease((abs(z)-1.83)/.59));
  }
  // Pull the chin and rear valance under the bumper. Roll the hood edge
  // forward just over the grille, then blend into the corner return. Above
  // the bumper the nose leans back about 6 cm by the hood edge, as in both
  // side photographs of the owner's car.
  function endSetback(x,y,e) {
    const q=abs(x)/.86;
    return e>0 ? .107*q*q+.155*q**7+(y>.435?.5:.24)*(y-.435)**2+.032*ease((.403-y)/.172)
                   -.009*ease((y-.66)/.084)
               : .128*q*q+.049*q**5+.068*q**11+.19*(y-.556)**2
                   +.094*ease((.53-y)/.27)+.022*ease((.628-y)/.085)*q*q
                   +.028*ease((y-.925)/.144)
                   +.031*ease((y-.57)/.072)*(1-ease((y-.874)/.071))*(1-ease((q-.45)/.33))
                   -.012*ease((y-.902)/.048)*(1-ease((y-.949)/.037))*(1-ease((q-.31)/.5));
  }
  const wrap = (x,y,z)=>[x,y,z-Math.sign(z)*ease((abs(z)-1.76)/.69)*endSetback(x,y,Math.sign(z))];
  const side = (s,z,y,d=0)=>wrap(s*(flank(z,y)+d),y,z);
  const top = (z,u,h=0)=>{
    const v=abs(u), y=deck(z), f= ease((z-.72)/.6);
    // Stamp the character lines directly into the skin to keep the reflected
    // studio lights continuous over the crown, hood ribs and fenders.
    const shoulder = .016*Math.exp(-(((v-.858)/.112)**2))*(1+.56*f);
    const rib = .016*Math.exp(-(((v-mix(.689,.49,clamp((z-1.05)/1.37)))/.061)**2))
                  *ease((z-1.012)/.38)*ease((2.445-z)/.237);
    // Integrated lip spoiler: the deck lid kicks up just before its
    // trailing edge and breaks sharply into the rear face.
    const spoiler = (.006*Math.exp(-(((z+2.334)/.079)**2))
      +.014*ease((-z-2.27)/.14)*(1-ease((-z-2.42)/.028)))*(1-v**5);
    return wrap(u*flank(z,y-.029),y+h-.029*v**2.8+(shoulder+rib)*(1-v**12)+spoiler,z);
  };
  // The wheel openings use angular stations so the arch lands vertically.
  const zs=[];
  let prev=-2.45;
  for(const a of [...axles,2.45+.387]) {
    const count=Math.ceil((a-.387-prev)/.058);
    // The preceding opening already ends with a full-height station past
    // the arch. Do not double back to the radius station at the next run.
    for(let j=prev===-2.45?0:1;j<count;j++) zs.push(mix(prev,a-.387,j/count));
    if(a<2.45) {
      zs.push(a-.3871);
      for(let j=0;j<=36;j++) zs.push(a-.387*cos(PI*j/36));
      zs.push(a+.3871);
    }
    prev=a+.387;
  }
  zs.push(2.45);
  // Extra stations resolve the crisp trailing edge of the lip spoiler.
  zs.splice(1,0,-2.447,-2.442,-2.434,-2.425,-2.415,-2.403);
  for(let i=zs.length-2;i>=0;i--)if(zs[i]<-1.81&&zs[i+1]-zs[i]>.023)zs.splice(i+1,0,mix(zs[i],zs[i+1],.5));
  const rows=[0,.02,.042,.085,.12,.17,.207,.262,.32,.38,.41,.425,.448,.472,.5,.55,.65,.685,.714,.758,.784,.815,.832,.847,.857,.871,.887,.905,.923,.938,.955,.972,.986,1];
  for(const s of [-1,1]) {
    pickPart(s>0?'Left body side':'Right body side');
    grid(paint,zs.length-1,rows.length-1,(u,v,i,j)=>{
      const z=zs[i], floor=well(z);
      return side(s,z,mix(floor,deck(z)-.029,rows[j]));
    });
    pickPart('Upper body sheet metal');
    grid(paint,zs.length-1,36,(u,v,i)=>top(zs[i],v*s));
    pickPart('Wheel opening and liner');
    // Painted arch return, inner lip and recessed wheelhouse.
    for(const a of axles) {
      const lip = (u,d=0,off=0)=>{
        const t=PI*u, z=a+(.387+d)*cos(t), y=radius+(.387+d)*sin(t);
        return side(s,z,y,off);
      };
      across(paint,36,u=>lip(u,0,.001),u=>lip(u,.02,.002));
      across(black,36,u=>lip(u),u=>[s*.625,radius+.387*sin(PI*u),a+.387*cos(PI*u)]);
      across(black,36,u=>[s*.625,radius+.387*sin(PI*u),a+.387*cos(PI*u)],
        u=>[s*.625,sill(a+.387*cos(PI*u)),a+.387*cos(PI*u)]);
      path(crease,.0035,36,u=>lip(u));
      for(const dir of [-1,1]){
        const z=a+dir*.387;
        across(black,3,u=>side(s,z,mix(sill(z),radius,u)),u=>[s*.625,mix(sill(z),radius,u),z]);
      }
    }
    pickPart('Rocker panel and lower trim');
    // Undertray and rocker panels.
    // Reuse the arch breakpoints so the undertray cannot interpolate
    // diagonally through a tire or leave a triangular hole at the rocker.
    grid(black,zs.length-1,1,(u,v,i)=>{
      const z=zs[i], y=sill(z);
      return wrap(s*v*(dx(z)<.3870001?.625:flank(z,y)),y,z);
    });
    across(dark,34,u=>side(s,mix(-.99,1.045,u),.192,.002),u=>side(s,mix(-.99,1.045,u),.225,.008));
    path(crease,.0036,28,u=>side(s,mix(-.947,.954,u),.254+.027*(1-u)**6,.005));
    pickPart('Body side crease');
    // Fine upper crease runs to the tail. It dies away over each wheel arch.
    // It runs through both door handles, rising from 0.79 m at the front
    // door to 0.96 m at the rear door, then stays level (both side photos).
    const charY=profile([[-1.65,.962],[-1.4,.959],[-1.15,.963],[-.9,.9575],[-.7,.938],[-.5,.9135],
      [-.3,.889],[-.1,.864],[.1,.8385],[.3,.8195],[.5,.8085],[.7,.7985],[.95,.788]]);
    path(paint,.0028,40,u=>{
      const z=mix(-1.65,.95,u);
      return side(s,z,charY(z),.0009);
    });
    pickPart('Door panel seam');
    // Door shut lines, traced on both side photographs and averaged (about
    // 1.5 cm uncertainty). The front door's leading edge bows forward and
    // turns back under the mirror; the rear door's trailing edge sweeps down
    // from the base of the C-pillar and meets the wheel-arch lip 0.58 m up.
    for(const [y0,pts] of [
      [.226,[[0,.879],[.15,.912],[.44,.946],[.6,.951],[.77,.9435],[.95,.922],[1,.897]]],
      [.226,[[0,-.235],[.35,-.221],[.66,-.2265],[1,-.258]]],
      [.575,[[0,-1.081],[.16,-1.1205],[.33,-1.1915],[.47,-1.2575],[.64,-1.327],[.87,-1.376],[1,-1.395]]]]) {
      const seam=profile(pts);
      path(crease,.0048,32,u=>{
        const z=seam(u);
        return side(s,z,mix(y0,deck(z)-.022,u),.002);
      });
    }
    // Handle centres measured on both side photographs (grips about 25 cm
    // long, sitting on the character line).
    for(const [z,y] of [[-1.107,.933],[-.064,.846]]) {
      pickPart((s>0?'Left ':'Right ')+(z<-.5?'rear':'front')+' exterior door handle');
      // Oval pocket and a body-colored grip with a separate cap. The grip is
      // seated in its pocket and stands about 10 mm proud of the door, so
      // like the real handles it stays inside the 1,852 mm body width. Its
      // section is an arc whose edges stay below the skin.
      const pocket=(u,v,d)=>side(s,z+u*.061,y+v*.051,d);
      bezel(crease,pocket,[[1.04,.001],[.97,.003],[0,.003]],24);
      bezel(dark,pocket,[[.94,.0033],[.7,.0037],[0,.004]],20);
      function pull(u,v,h=0) {
        const a=2.55*(2*v-1), t=2*u-1, f=Math.pow(max(0,1-t**6),.36);
        return side(s,z+t*.119,y+.009-.006*t+.019*f*sin(a),.003+.0074*f*cos(a)+h);
      }
      grid(paint,18,10,(u,v)=>pull(u,v,-.006*(2*u-1)**8));
      path(crease,.002,10,u=>pull(.143,u,-.0013));
      if(z>-.5) {
        const [x,dy,dz]=pull(.209,.5,.001);
        oval(chrome,x,dy,dz,.003,.006,.006,10,5);
      }
    }
    pickPart('Hood and trunk panel seams');
    path(crease,.0047,28,u=>top(mix(1.015,2.44,u),s*mix(.817,.698,u),.002));
    path(crease,.003,22,u=>top(mix(-2.45,-1.635,u),s*mix(.78,.798,u),.002));
    path(crease,.0037,14,u=>top(2.357-.047*u*u,s*u*.715,.0035));
    pickPart('Bumper seams and rocker trim');
    // Bumper-to-quarter joints and outer return on each rocker.
    path(crease,.003,16,u=>side(s,mix(-1.679,-2.01,u),.596+.302*u**1.45,.0019),4);
    path(crease,.003,12,u=>side(s,mix(1.749,1.999,u),.573+.193*u,.0025),4);
    grid(paint,28,4,(u,v)=>side(s,mix(-.963,1.01,u),.24+.054*v+.03*(1-u)**6,.001+.009*sin(PI*v)*sin(PI*u)));
    pickPart('Fuel filler door');
    // Flush fuel filler flap on the driver's rear quarter, sized and placed
    // from the owner's driver-side photograph (about 20 x 17 cm, its top
    // just under the upper character line).
    if(s>0) path(crease,.0032,36,u=>{
      const rounded=t=>Math.sign(t)*abs(t)**.595;
      return side(s,-1.69+.1*rounded(cos(TAU*u)),.865+.086*rounded(sin(TAU*u)),.0021);
    },4);
  }

  // Greenhouse. Shared splines carry the windshield, side glass, roof and backlight.
  const crown = profile([[-1.921,1.097],[-1.59,1.193],[-1.125,1.356],[-.834,1.421],
    [-.424,1.458],[-.112,1.452],[.111,1.419],[.326,1.343],[.834,1.081],[1.093,.974]]);
  const rail = profile([[-1.921,.797],[-1.56,.75],[-.9,.69],[-.29,.674],[.19,.687],[.695,.746],[1.093,.795]]);
  function canopy(z,u,s,h=0) {
    const c=crown(z), w=rail(z), b=deck(z)-.027, rise=c-b;
    const shoulder=min(.072,rise*.33), q=min(1,u), t=max(0,u-1);
    const y=c-shoulder*(.48*q*q+.52*q**7)-(rise-shoulder)*t;
    const x=w*q+(.852-w)*t+.016*sin(t*PI);
    return [s*(x+h*min(u,1)),y+h*(1-.47*t),z];
  }
  for(const s of [-1,1]) {
    pickPart('Roof and pillar sheet metal');
    grid(paint,52,25,(u,v)=>canopy(mix(-1.921,1.093,u),2*v,s));
    for(const e of [-1,1]) {
      pickPart(e>0?'Windshield':'Rear window');
      const shield=(u,v,h=.005)=>{
        const t=u*.914, a=e===1 ? .105+.046*u*u : -.949-.045*u*u;
        const end=e===1 ? 1.045-.125*u*u : -1.828+.128*u*u;
        return canopy(mix(a,end,v),t,s,h);
      };
      grid(glass,18,15,(u,v)=>shield(u,v));
      for(const y of [0,1]) path(crease,.009,18,u=>shield(u,y,.007));
      path(crease,.01,15,u=>shield(1,u,.007));
      // Bonded glass edge, lower frit and wiper blades seated at the cowl.
      grid(dark,18,2,(u,v)=>shield(u,.963+.037*v-.012*(1-v)*cos(PI*u),.009));
      grid(dark,1,15,(u,v)=>shield(.977+.023*u,v,.008));
      grid(dark,18,1,(u,v)=>shield(u,.029*v,.008));
      if(e>0){
        pickPart('Windshield wiper');
        const blade=u=>.913-.033*cos(PI*.5*u)+.029*u;
        path(black,.0063,18,u=>shield(.041+.874*u,blade(u),.012));
        path(dark,.0051,12,u=>shield(.131+.375*u,.959-.062*u,.017));
        path(chrome,.0018,16,u=>shield(.068+.788*u,blade(u)-.003,.018),3);
        grid(crease,8,3,(u,v)=>shield((.117+.052*v)*u,.127*v,.009));
        pickPart('Factory forward camera housing');
        // Factory forward camera housing above the inside mirror, seen
        // through the glass. The stock car has no other exterior cameras.
        grid(black,6,4,(u,v)=>shield(.066*u*(1-.22*v),.016+.088*v,.0104));
        if(s>0) bezel(glass,(x,y,d)=>shield(.011*x,.06+.012*y,d),[[1,.0114],[.01,.0117]],12);
        grid(dark,8,3,(u,v)=>shield(.142*u*(1-.08*v*v),.116+.055*v,.0102));
      } else {
        pickPart('Rear window defroster grid');
        // Defroster grid: fine dark lines, barely visible in the photographs.
        for(let j=0;j<12;j++) grid(crease,18,1,(u,v)=>shield(.958*u,.125+.061*j+.0016*v,.0084));
        pickPart('High-mounted brake lamp');
        // High-mounted stop lamp inside, at the base of the backlight (owner's
        // manual). Unlit, as in the photographs: a dark housing and lens.
        grid(black,7,3,(u,v)=>shield(u*(.241+.061*v),.812+.117*v,.009));
        grid(red,7,2,(u,v)=>shield(u*.199,.856+.024*v,.012));
      }
    }
    const edgeA=profile([[-1.585,1.147],[-1.38,1.083],[-1.095,1.06],[-.34,1.032],[.19,1.061],[.527,1.12],[.92,1.56]]);
    pickPart(s>0?'Left side windows':'Right side windows');
    // Lower glass edge. Along both doors it follows the belt moulding measured
    // on the owner's two side photographs (0.99 m at the front door rising to
    // 1.05 m at the rear door), then kicks up steeply to 1.19 m at z -1.33,
    // where the chrome ends at the black C-pillar.
    const edgeB=profile([[-1.585,1.147],[-1.45,1.13],[-1.33,1.17],[-1.25,1.483],[-1.15,1.797],[-1.1,1.909],
      [-1,1.958],[-.9,1.964],[-.5,1.964],[-.1,1.965],[.3,1.96],[.5,1.951],[.62,1.916],[.83,1.768],[.92,1.56]]);
    const pane=(u,v,h=.006)=>{const z=mix(-1.585,.92,u);return canopy(z,mix(edgeA(z),edgeB(z),v),s,h)};
    grid(glass,47,9,(u,v)=>pane(u,v));
    // Run channels: a full seal along the top, a slim one under the moulding.
    path(dark,.0135,48,u=>pane(u,0,.007));
    path(dark,.006,48,u=>pane(u,0,.018));
    path(dark,.006,48,u=>pane(u,1,.006));
    // The rear door glass ends at a slim black divider near z -1.0 (photos).
    // The black B-pillar runs from the raked rear edge of the front glass to
    // the upright front edge of the rear glass: 11 cm wide at the top and
    // 16 cm at the belt (both side photographs agree within 1 cm).
    for(const [a,b,w,wb=w] of [[-.2995,-.254,.111,.16],[-.982,-1.026,.024],[.723,.683,.046]]) {
      grid(dark,4,9,(u,v)=>{
        const z=mix(a,b,v)+mix(w,wb,v)*(u-.5);
        return canopy(z,mix(edgeA(z),edgeB(z),v),s,.012);
      });
      for(const off of [-.5,.5]) path(crease,.0037,11,v=>{
        const z=mix(a,b,v)+mix(w,wb,v)*off;
        return canopy(z,mix(edgeA(z),edgeB(z),v),s,.014);
      },4);
    }
    pickPart('C-pillar trim');
    // Black floating C-pillar extension and black mirror caps.
    grid(dark,14,4,(u,v)=>canopy(mix(-1.893,-1.44,u),mix(1.27,1.134,u)+v*(.107+.308*u),s,.011));
    pickPart('Side window molding');
    // A single bright moulding runs under the glass from the mirror to the
    // top of the C-pillar kick-up, about 1 cm tall, a little wider where it
    // climbs the kick-up.
    const strip=(u,v,d)=>{
      const z=mix(-1.33,.813,u),k=ease((z+1.33)/.3);
      return canopy(z,edgeB(z)+mix(.09,.05,k)*v,s,d);
    };
    grid(silver,64,2,(u,v)=>strip(u,v,.013));
    across(dark,64,u=>strip(u,1,.001),u=>strip(u,1,.013));
    pickPart(s>0?'Left outside mirror':'Right outside mirror');
    // The housing has a flat inboard wall, tucked lower shell and rounded
    // outer shoulder. Keep the mirror target below the shell as before.
    // Along the car it runs from about z 0.51 to 0.71 with the stalk under
    // its front end (owner's driver-side photograph, perspective corrected).
    const cap=(a,r,d)=>{
      const p=Math.sign(cos(a))*abs(cos(a))**.693;
      const q=Math.sign(sin(a))*abs(sin(a))**.727;
      return [s*(.977+.108*r*p),1.047+.066*q*r-.011*p*r,.611+1.15*d-.023*p*r];
    };
    grid(dark,20,7,(u,v)=>{
      const t=TAU*u;
      return [s*(.815+.15*v),.995+.021*cos(t)+.019*v,.729+.047*sin(t)-.08*v];
    });
    const capSkin=(mat,profile)=>grid(mat,28,profile.length-1,(u,v,i,j)=>cap(TAU*u,...profile[j]));
    capSkin(dark,[[.001,.086],[.46,.08],[.74,.061],[.932,.028],[1,-.018],[.984,-.057],[.923,-.068],[.879,-.067]]);
    capSkin(black,[[.889,-.068],[.858,-.06],[.782,-.057]]);
    capSkin(glass,[[.826,-.061],[.51,-.064],[.001,-.066]]);
    path(crease,.0027,6,u=>cap(-.116,.984+.016*u,-.057+.039*u));
    path(black,.0028,22,u=>{
      const t=PI*u;
      return [s*(.977+.106*cos(t)),1.039-.01*cos(t),.601+.109*sin(t)-.023*cos(t)];
    });
    pickPart('Roof panel seam');
    path(crease,.003,30,u=>canopy(mix(-.941,.135,u),.928,s,.002));
  }

  pickPart('Roof antenna');
  // Shark-fin aerial at the rear of the roof, just ahead of the backlight.
  // A long raked nose, rounded crest and steep tail; the crest stays at the
  // published roof height so the dimensioned envelope does not change.
  const fin=(t,v,grow=0)=>{
    const z=-.702-.19*t;
    const h=.0398*t**.62*(1-t)**.2/.6341+grow;
    const w=.029*min(1,t/.4)**.55*(1-.2*t)+grow;
    const a=PI*v, c=cos(a), q=sin(a);
    return [w*Math.sign(c)*abs(c)**.72*(1-.3*q), crown(z)-.004+h*q**1.1, z];
  };
  grid(paint,18,12,(u,v)=>fin(u,v));
  for(const v of [0,1]) path(black,.0018,18,u=>fin(u,v,.0008),4);
  // Fascias share a parameterization with the bumper crease and all trim.
  const face=(e,x,y,d=0)=>[x,y,e*(2.45-endSetback(x,y,e)+d)];
  const F=(x,y,d=.008)=>face(1,x,y,d);
  const R=(x,y,d=.008)=>face(-1,x,y,d);
  for(const e of [-1,1]) {
    pickPart(e>0?'Front bumper and fascia':'Rear bumper and trunk face');
    const z=e*2.45;
    grid(paint,72,rows.length-1,(u,v,i,j)=>{
      const y=mix(sill(z),deck(z)-.029,rows[j]);
      return face(e,(2*u-1)*flank(z,y),y);
    });
    if(e>0)across(paint,72,u=>top(z,2*u-1),u=>face(e,(2*u-1)*flank(z,deck(z)-.029),deck(z)-.029));
    else grid(paint,72,8,(u,v)=>{
      const a=top(z,2*u-1),b=face(e,(2*u-1)*flank(z,deck(z)-.029),deck(z)-.029);
      const p=lerp(a,b,v);
      p[2]-=.006*sin(PI*v)*(1-(2*u-1)**4);
      return p;
    });
  }
  pickPart('Front grille');
  // Grille outline measured on the front photograph against the 12 x 6 in
  // plate: a straight top just under the hood line, widest where the V-bars
  // meet the headlamps, tapering to a bottom edge well above the chin.
  const gTop=.686, gBot=.318;
  const span=profile([[gBot,.338],[.42,.385],[.52,.432],[.595,.47],[.64,.462],[gTop,.42]]);
  const backing=(u,v,d)=>{
    const y=mix(gBot,gTop,v);
    return F((u*2-1)*span(y),y,d);
  };
  grid(crease,38,12,(u,v)=>backing(u,v,.005));
  reveal(crease,38,12,backing,.005);
  // The grille is a staggered field of stretched hexagons (about 0.15 m by
  // 0.034 m rows). Bevel each horizontal facet and set its connecting webs a
  // little deeper in shadow.
  for(let j=0;j<10;j++) {
    const y=gBot+.008+.034*j;
    for(let i=-4;i<=4;i++){
      const center=(i+.5*(j%2))*.15;
      if(abs(center)-.08>span(y)) continue;
      const cell=(x,h,d)=>{
        const yy=y+h*.85, xx=center+x;
        return F(max(-span(yy),min(span(yy),xx)),yy,d);
      };
      if(abs(center)<.08&&abs(y-.602)<.068)continue;
      grid(dark,4,2,(u,v)=>cell(.082*(u-.5),.008*v,.011+.004*sin(PI*v)));
      grid(chrome,3,1,(u,v)=>cell(.078*(u-.5),.005+.0017*v,.015-.002*v));
      for(const side of [-1,1]){
        grid(dark,2,1,(u,v)=>cell(side*(.04+.015*u),.006+.009*u+.005*v,.0145-.003*v));
        grid(dark,2,2,(u,v)=>cell(side*(.054+.005*v),.015+.017*u,.013+.002*sin(PI*v)));
        grid(dark,2,1,(u,v)=>cell(side*(.056-.023*u),.029+.012*u+.005*v,.014-.003*v));
      }
    }
  }
  pickPart('Front SR badge');
  // Inset backing keeps the red lettering legible at thumbnail scale.
  const emblemPlate=(u,v,d)=>F(.232+.12*u,.58+.046*v,d);
  grid(black,6,1,(u,v)=>emblemPlate(u,v,.017));
  reveal(black,6,1,emblemPlate,.017,.004);
  // Nissan rings, letter bars and SR scripts. Coordinates follow the panel
  // in each viewing direction, including the reversed rear-facing X axis.
  pickPart('Front Nissan emblem');
  roundel((x,y,d)=>[.07*x,.602+.07*y,2.4517+.006*d-.001*x*x]);
  pickPart('Front SR badge');
  const frontSR=(x,y,d)=>F(.292+.78*x,.603+.78*y,d);
  for(const [material,depth,t] of [[crease,.019,.012],[chrome,.021,.0086],[ruby,.024,.0063]]){
    script('SR',.092,.026,.26,.21,t,material,(x,y)=>frontSR(x,y,depth));
  }
  pickPart('Front license plate');
  // Blank front plate as fitted in the reference. The rigid face is
  // supported at the grille, with two fasteners and two unused lower holes.
  // This locates an existing part only. No accessory attachment is shown.
  const frontPad=(u,v,t)=>{const x=(u-.5)*.311,y=.442+.157*(v-.5);
    return [x,y,mix(F(x,y,.004)[2],2.467,t)];};
  grid(black,12,6,(u,v)=>frontPad(u,v,1));
  reveal(black,12,6,frontPad,1);
  const frontPlate=(u,v,d)=>[(u-.5)*.305,.442+(v-.5)*.1524,2.467+d];
  grid(plate,1,1,(u,v)=>frontPlate(u,v,.002));
  reveal(plate,1,1,frontPlate,.002);
  for(const s of [-1,1]){
    oval(crease,s*.089,.502,2.4695,.005,.005,.0014,18,7);
    oval(silver,s*.089,.502,2.4706,.0036,.0036,.0014,16,7);
    oval(crease,s*.089,.382,2.4692,.0043,.0036,.0005,18,6);
  }
  pickPart('Trunk lid badges');
  const rearFinish={alloy:finish('Satin trunk chrome',0xdee0e0,.77,.29),red:finish('SR enamel',0xb12924,0,.29),black:dark};
  makeTrunkBadges(THREE,(x,y,d)=>R(-x,.793+y,d),(name,geo)=>{
    const bin=rearFinish[name],a=geo.getAttribute('position'),start=bin.p.length/3;
    for(let i=0;i<a.count;i++){bin.p.push(a.getX(i),a.getY(i),a.getZ(i));bin.i.push(start+i)}
    geo.dispose();
  });
  for(const s of [-1,1]) {
    pickPart('Grille surround trim');
    const vTrim=(u,v,h=0)=>{
      const y=mix(gBot,gTop,u);
      return F(s*(span(y)+v*(.036+.03*u)),y,.013+.008*sin(PI*v)+h);
    };
    grid(dark,20,4,(u,v)=>vTrim(u,v));
    // Continuous satin V: up each side of the grille from its bottom corner
    // to the inner tip of the headlamp, then out along the lamp's lower edge.
    const sweep=profile([[0,.352],[.25,.392],[.5,.44],[.66,.474],[.74,.55],[.82,.63],[.9,.707],[1,.8]]);
    const height=profile([[0,.318],[.25,.4],[.5,.5],[.66,.582],[.74,.591],[.82,.601],[.9,.614],[1,.63]]);
    const trim=(u,v)=>F(s*(sweep(u)+(.039-.034*ease((u-.68)/.28))*v),height(u)+.009*v+.011*v*ease((u-.62)/.25),.025+.006*sin(PI*v));
    grid(chrome,26,4,trim);
    path(silver,.0026,26,u=>trim(u,.23),4);
    path(dark,.008,17,u=>F(s*.425*u,.689-.002*u*u,.012));
    pickPart('Lower front bumper trim');
    // Recessed lower corner, stepped trim and a fine inner lattice. Its
    // inner edge follows the lower V-bar.
    const inlet=(u,v,d=.016)=>F(s*mix(.405+.075*v**1.2,.803-.011*v,u),.274+v*(.177+.093*u),d);
    grid(black,16,6,(u,v)=>inlet(u,v,.012));
    reveal(black,16,6,inlet,.012);
    grid(dark,11,2,(u,v)=>inlet(u,.864+.136*v,.017+.005*v));
    grid(dark,2,8,(u,v)=>inlet(.88+.12*u,v,.018+.005*u));
    for(let j=0;j<6;j++) grid(dark,7,1,(u,v)=>inlet(.11+.738*u,.237+j*.104+.032*v,.016+.004*v));
    grid(paint,12,3,(u,v)=>inlet(.9*u,.057+.115*v+.036*u,.015+.012*sin(v*PI)));
    path(chrome,.0035,13,u=>inlet(.89*u,.173+.036*u,.025),4);
    pickPart(s>0?'Left headlamp assembly':'Right headlamp assembly');
    // Swept headlamps: the outer edges continue around the corners. The
    // inner end is a slim tip that reaches in to the grille's top corner.
    const lamp=(u,v,d=.014)=>{
      const lo=mix(.588,.652,u)-.008*sin(PI*u);
      const hi=.716-.066*(1-ease(u/.42));
      const y=mix(lo,hi,v);
      const x=mix(.478+.022*v,flank(2.45,y),u);
      return F(s*x,y,d);
    };
    grid(dark,22,5,(u,v)=>lamp(u,v));
    reveal(crease,22,5,lamp,.014);
    for(const v of [0,1]) path(crease,.007,20,u=>lamp(u,v,.017));
    // Faceted reflector tray behind the LED optics and swept light pipe.
    grid(black,18,4,(u,v)=>lamp(.21+.747*u,.129+(.524+.203*u)*v,.019));
    grid(silver,14,2,(u,v)=>lamp(.103+.87*u,.087+.067*v,.023));
    for(let i=0;i<11;i++){
      grid(dark,1,2,(u,v)=>lamp(.29+i*.039+.006*u+.033*v,.19+.42*v,.022));
    }
    // One projector shows in the outer half of the lens (photographs).
    for(const [offset,r] of [[.735,.84]]){
      const optic=(x,y,d)=>lamp(offset+x*.106*r,.481+.315*y*r+.12*(offset-.4),d);
      bezel(crease,optic,[[1.09,.019],[1.04,.024],[.68,.028],[0,.028]]);
      bezel(dark,optic,[[1.012,.024],[.905,.031],[.776,.029],[.69,.026]]);
      bezel(dark,optic,[[.748,.027],[.62,.033],[.01,.036]]);
      bezel(dark,optic,[[.578,.034],[.376,.038],[.01,.04]]);
      bezel(silver,optic,[[.225,.039],[.002,.041]],16);
      grid(silver,8,1,(u,v)=>optic(.67*cos(PI*(.12+.735*u)),(.63+.076*v)*sin(PI*(.12+.735*u)),.037));
    }
    // LED signature from the owner's photographs (lamps lit): a bold "<" in
    // the inner third. The upper arm climbs along the top of the lens, the
    // short lower arm runs out along its lower edge. A fine bright line
    // finishes the top edge; the outer half stays dark around the projector.
    grid(white,12,3,(u,v)=>lamp(.03+.5*u,.3+.42*u+.22*v,.042+.004*sin(PI*v)));
    grid(white,9,3,(u,v)=>lamp(.03+.32*u,.12+.18*(1-u)+.17*v,.043+.003*sin(PI*v)));
    path(silver,.0022,13,u=>lamp(.53+.36*u,.9,.031),4);
    // Narrow light return beneath the boomerang. Cut prisms carry the
    // highlight around the corner without covering the projector lenses.
    grid(silver,12,2,(u,v)=>lamp(.106+.712*u,.055+.036*v,.027));
    for(let j=0;j<6;j++)grid(chrome,1,2,(u,v)=>lamp(.822+.018*j+.013*u,.259+.352*v,.024+.002*v));
    path(chrome,.0034,13,u=>lamp(.785+.188*u,.874+.022*u,.024),4);
    grid(dark,7,3,(u,v)=>lamp(.899+.092*u,.159+.65*v,.021));
    // The lamp runs well back along the fender (side photographs): its rear
    // end is raked, upper corner furthest back, amber marker at the tail.
    const corner=(u,v,d=.008)=>side(s,2.45-(.6+.07*v)*u+.065*sin(PI*v)*u**3,mix(.652+.05*u,.714+.125*u,v),d);
    grid(dark,16,4,(u,v)=>corner(u,v));
    reveal(crease,16,4,corner,.008);
    grid(dark,2,4,(u,v)=>lerp(lamp(1,v),corner(0,v),u));
    path(chrome,.0044,14,u=>corner(.781*u,.87,.012),4);
    grid(glass,10,3,(u,v)=>corner(.653*u,.21+.475*v,.012));
    // The white DRL wraps around the corner along the lamp's lower edge.
    grid(white,10,2,(u,v)=>corner(.015+.31*u,.12+.2*v-.05*u,.0136));
    grid(amber,7,4,(u,v)=>corner(.543+.199*u+.179*v,.073+.745*v,.015));
    for(let j=0;j<7;j++)grid(dark,1,1,(u,v)=>corner(.574+.024*j+.006*u+.127*v,.126+.607*v,.017));
    path(crease,.004,18,u=>corner(u,1,.011));
    path(crease,.0037,18,u=>corner(u,0,.011));
    pickPart(s>0?'Left tail lamp assembly':'Right tail lamp assembly');
    // Rear lenses are split at the trunk opening.
    // The outer lamp is about 16 cm tall at the corner (rear photographs).
    const tail=(u,v,d=.01)=>{
      const y=mix(.811-.019*u+.035*(1-u)**5,.902+.062*u+.006*sin(PI*u),v);
      return R(s*mix(.286+.103*(1-v),flank(-2.45,y),u),y,d);
    };
    grid(dark,23,6,(u,v)=>tail(u,v));
    reveal(crease,23,6,tail,.01);
    grid(red,23,5,(u,v)=>tail(.036+.935*u,.073+.786*v,.015+.003*sin(PI*v)));
    for(const v of [0,1]) path(crease,.0055,20,u=>tail(u,v,.015),4);
    // Dark wraparound bezel, separate reflector chambers and a faceted clear
    // inner lens. The two housings meet along the actual deck lid parting line.
    // Outer (quarter-panel) section: red over a narrow amber band with a
    // dark divider. Inner (lid) section: red with a dark slit, clear reverse
    // lamp at its inboard tip.
    grid(smokedAmber,16,3,(u,v)=>tail(.545+.425*u,.144+.20*v,.022+.002*sin(PI*v)));
    for(let j=0;j<5;j++)grid(amberRibs,16,1,(u,v)=>tail(.558+.405*u,.167+.033*j+.006*v,.0246));
    grid(crease,12,1,(u,v)=>tail(.542+.428*u,.376+.071*v,.024));
    grid(crease,8,1,(u,v)=>tail(.205+.19*u,.415+.032*v,.022));
    grid(ruby,22,3,(u,v)=>tail(.075+.873*u,.784+.066*v+.034*u,.025+.002*sin(PI*v)));
    path(crease,.0048,16,u=>tail(.216+.192*u,.441+.021*u,.025),4);
    // A tapered clear reverse chamber with molded, mostly vertical facets.
    const reversePrism=(u,v,d)=>tail(.056+.022*v+(.158-.039*v)*u,.159+.487*v,d);
    grid(silver,9,4,(u,v)=>reversePrism(u,v,.023+.002*sin(PI*v)));
    for(let j=0;j<6;j++)grid(plate,1,3,(u,v)=>reversePrism(.11+.125*j+.050*u,.08+.84*v,.0258));
    path(dark,.0038,8,u=>reversePrism(1,u,.0254),4);
    // Quarter-panel part of the lamp, measured on both side photographs:
    // red from about 0.87 m to 0.98 m at the corner, tapering to a thin
    // tip near z -1.87, with the amber band low at the rear corner.
    const lens=(u,v,d=.008)=>{
      const z=-2.45+.578*u-.135*ease(u/.75)*ease((.677-v)/.338);
      return side(s,z,mix(.792+.163*u,.964+.019*u,v),d);
    };
    grid(dark,20,10,(u,v)=>lens(u,v));
    reveal(crease,20,10,lens,.008);
    // One continuous light with a rounded optical return at the corner.
    // The back and side surfaces carry separate normal offsets. Join each
    // reflector to its matching reflector instead of stretching black trim.
    const bridge=(u,a,b)=>{
      const mid=[b[0],(a[1]+b[1])*.5,a[2]];
      return lerp(lerp(a,mid,u),lerp(mid,b,u),u);
    };
    grid(dark,7,10,(u,v)=>bridge(u,tail(1,v),lens(0,v)));
    grid(red,10,7,(u,v)=>bridge(u,tail(.9708,.073+.786*v,.015+.003*sin(PI*v)),lens(0,.148+.772*v,.012+.003*sin(PI*v))));
    grid(ruby,9,3,(u,v)=>bridge(u,tail(.9479,.818+.066*v,.025+.002*sin(PI*v)),lens(0,.683+.108*v,.017)));
    grid(smokedAmber,9,3,(u,v)=>bridge(u,tail(.9699,.144+.20*v,.022+.002*sin(PI*v)),lens(0,.176+.193*v,.0168)));
    grid(crease,9,2,(u,v)=>bridge(u,tail(.9699,.376+.071*v,.024),lens(0,.394+.042*v,.017)));
    grid(red,16,4,(u,v)=>lens(u*.878,.418+.502*v+.102*u*(1-v),.012+.003*sin(v*PI)));
    grid(ruby,13,2,(u,v)=>lens(u*.819,.683+.108*v+.035*u,.017));
    grid(smokedAmber,6,2,(u,v)=>lens(.22*u,.176+.193*v+u*(.221-.13*v),.0168));
    path(crease,.004,20,u=>lens(u,1,.012));
    pickPart('Trunk lid seam');
    // Follow the painted trunk surface below and above the lamp. Only the
    // section crossing the lens needs to rise above its embossed light guides.
    const lip=top(-2.45,.78);
    const parting=u=>{
      const y=mix(.613,lip[1],u);
      const x=.47+(lip[0]-.47)*(.70*u+.30*ease(u))+.015*sin(PI*u);
      const height=.0035+.027*ease((y-.786)/.02)*(1-ease((y-.925)/.024));
      return R(s*x,y,height);
    };
    path(crease,.004,48,parting,6);
    path(crease,.003,6,u=>lerp(parting(1),top(-2.45,s*.78,.002),u),6);
    pickPart('Trunk lid lower trim');
    // Lid lower edge and the slim, dark lid accent with a reflective rim.
    path(crease,.0048,15,u=>R(s*.47*u,.6+.013*u**8,.003),4);
    const lidAccent=(u,v,d)=>R(s*.352*u,.640+.004*u**6+.0031*v*sqrt(1-u*u),d);
    grid(chrome,26,4,(u,v)=>lidAccent(u,2*v-1,.0026+.0011*sin(PI*v)));
    grid(dark,26,4,(u,v)=>lidAccent(u,.69*(2*v-1),.004));
    pickPart('Rear bumper reflector');
    // Beveled reflector pocket in each corner of the rear bumper.
    const pocket=(u,v,d)=>R(s*mix(.536+.063*(1-v),.768,u),.347+.133*v+.006*u,d);
    grid(dark,12,5,(u,v)=>pocket(u,v,.014));
    reveal(crease,12,5,pocket,.014);
    grid(black,10,3,(u,v)=>pocket(.045+.928*u,.113+.806*v,.02));
    grid(red,10,3,(u,v)=>pocket(.154+.673*u,.565+.207*v,.025+.004*sin(v*PI)));
    path(ruby,.0025,10,u=>pocket(.184+.57*u,.675,.03),4);
    for(let j=0;j<4;j++)grid(dark,6,1,(u,v)=>pocket(.111+.75*u,.14+.082*j+.022*v,.024));
    pickPart(s>0?'Left exhaust outlet':'Right exhaust outlet');
    // One round chrome tip per side, tucked under the diffuser at the outer
    // quarter of the bumper. The end is cut on a slant (top edge furthest
    // back) with a rolled lip and a dark bore, as in the rear photographs.
    const tip=(a,t,r=.037)=>[s*(.505+r*cos(a)),.266+r*sin(a),mix(-2.20,-2.335-.011*sin(a),t)];
    grid(black,38,4,(u,v)=>{
      const a=TAU*u,r=.047+.026*v;
      return [s*(.505+r*cos(a)),.266+r*sin(a)*.81,mix(-2.318,-2.224,v)-.017*sin(a)];
    });
    grid(chrome,40,3,(u,v)=>tip(TAU*u,v));
    grid(silver,40,3,(u,v)=>{
      const a=TAU*u, [x,y,q]=tip(a,1,.037-.004*v);
      return [x,y,q-.0016*sin(PI*v)];
    });
    grid(crease,40,2,(u,v)=>tip(TAU*u,1-.55*v,.033-.0015*v));
    grid(crease,40,1,(u,v)=>tip(TAU*u,.45,.0315*(1-v)));
  }
  pickPart('Front lower valance');
  path(dark,.022,40,u=>F((2*u-1)*.742,.224+.026*(2*u-1)**4,.004),7);
  pickPart('Rear lower valance');
  // The center valance has a shallow molded lip that turns down near the
  // reflectors. The ribs roll into the lower face between the exhaust tips.
  const valanceEdge=x=>.405-.061*ease((abs(x)-.53)/.234);
  const valanceRibs=[-.31,-.157,0,.157,.31];
  grid(valance,120,18,(u,v)=>{
    const x=(2*u-1)*mix(.71,.764,v);
    const y=mix(.262,valanceEdge(x),v);
    let rib=0;
    for(const center of valanceRibs) rib=max(rib,Math.exp(-(((x-center)/.023)**4)));
    const depth=.012+.004*sin(PI*v)+.016*rib*(1-ease(v/.46));
    return R(x,y,depth);
  });
  path(dark,.003,46,u=>{
    const x=(2*u-1)*.758;
    return R(x,valanceEdge(x),.013);
  },5);
  pickPart('Trunk lid');
  // The upper lid face overhangs a shallow step just above the plate. The
  // plate is screwed flat to the lid: the rear photographs show no recess
  // or frame. Its top sits about 8 cm below the top of the tail lamps.
  grid(paint,18,6,(u,v)=>R(.631*(u-.5),.9+.03*v+.008*sin(PI*u),
    .001+.012*sin(PI*v)*sin(PI*u)));
  pickPart('Rear license plate');
  // A rigid blank plate sits on a support shaped to the curved lid.
  const plane=R(0,.793,.013)[2],pw=.312,ph=.157;
  const pad=(u,v,t)=>{const p=R((u-.5)*(pw+.005),.793+(v-.5)*(ph+.005),-.001);p[2]=mix(p[2],plane,t);return p};
  grid(dark,16,6,(u,v)=>pad(u,v,1));
  reveal(dark,16,6,pad,1);
  const flat=(u,v,d)=>[(u-.5)*pw,.793+(v-.5)*ph,plane-d];
  grid(plate,1,1,(u,v)=>flat(u,v,.002));
  reveal(plate,1,1,flat,.002);
  for(const s of [-1,1]) oval(crease,s*.096,.856,plane-.003,.005,.005,.002,12,6);
  pickPart('Factory rear camera');
  // Factory rear camera above the plate (2025 manual, PDF page 227).
  // Lateral position and lamp spacing are illustrative. Confirm on your car.
  const lidCam=(u,v,d)=>R(.024*u,.8985+.0085*v,d);
  bezel(dark,lidCam,[[1.08,.0105],[1.0,.0175],[.82,.0215],[0,.0215]],20);
  const camLens=(u,v,d)=>lidCam(.25*u,.706*v,d);
  bezel(chrome,camLens,[[1.36,.0218],[1.12,.0226]],16);
  bezel(glass,camLens,[[1.0,.0228],[.01,.0236]],14);
  pickPart('Rear license plate lamps');
  for(const s of [-1,1]) grid(glass,4,1,(u,v)=>R(s*(.092+.05*u),.9005+.007*v,.0128));

  // Build a half-profile around the axle. Rim face and tire have independent
  // contours, so the dark sidewall and polished lip catch separate highlights.
  for(const s of [-1,1]) for(const z of axles) {
    const side=(s>0?'Left ':'Right ')+(z>0?'front ':'rear ');
    pickPart(side+'tire');
    const wheel=(a,r,d)=>[s*(.7975+d), radius+r*cos(a), z+r*sin(a)];
    function lathe(mat,contour,n=52) {
      grid(mat,n,contour.length-1,(u,v,i,j)=>wheel(TAU*u,...contour[j]));
    }
    lathe(rubber,[[.233,-.104],[.281,-.1175],[.313,-.11],[.333,-.085],
      [radius,-.06],[radius,.06],[.333,.085],[.313,.11],[.284,.1175],[.25,.11],[.237,.1]],56);
    for(const d of [-.054,-.022,.022,.054]) lathe(black,[[radius+.0001,d-.004],[radius+.0001,d+.004]],56);
    // Fine shoulder sipes and molded sidewall ribs. These follow the tire's
    // existing round-over, leaving its diameter and section width unchanged.
    for(let j=0;j<56;j++) {
      const xyz=[[.312,.111],[.3323,.087],[.3341,.076],[.33535,.057]];
      grid(black,1,3,(u,v,i,k)=>wheel((j+.29+.12*u+.33*v)*TAU/56,...xyz[k]));
    }
    lathe(black,[[.258,.1134],[.261,.1138],[.263,.1133]],56);
    lathe(black,[[.299,.1147],[.302,.1143]],56);
    pickPart(side+'alloy wheel');
    lathe(black,[[.001,-.091],[.249,-.09],[.249,.099],[.216,.099],[.216,.043],[.001,.043]]);
    pickPart(side+'brake rotor');
    // US SR AWD: vented 11.65 in front rotor, solid 11.02 in rear.
    const rotor=(z>0?11.65:11.02)*.0127;
    const thickness=(z>0?1.02:.38)*.0254;
    lathe(rubber,[[.078,.066-thickness],[rotor-.002,.066-thickness],[rotor,.063],[rotor-.003,.066],[.078,.066]],40);
    if(z>0)lathe(crease,[[rotor+.0001,.047],[rotor+.0001,.057]],40);
    lathe(silver,[[rotor-.009,.0661],[rotor-.007,.0661]],40);
    lathe(dark,[[.051,.066],[.082,.066],[.079,.075],[.059,.078]],32);
    for(const r of [.088,.095,rotor-.016])lathe(chrome,[[r,.0661],[r+.0015,.0664]],36);
    pickPart(side+'brake caliper');
    // Cast caliper body behind the wheel face, without added sports trim.
    const caliper=(u,v,h)=>wheel((z>0?-1:1)*(1.04+.846*u),.107+v*.067-.013*(2*u-1)**4,h);
    grid(chrome,9,4,(u,v)=>caliper(u,v,.068+.011*sin(v*PI)*sin(u*PI)));
    for(const edge of [0,1])grid(dark,8,1,(u,v)=>caliper(u,edge,.047+.021*v));
    for(const q of [.18,.57])grid(chrome,3,2,(u,v)=>caliper(q+.13*u,.309+.541*v,.08));
    pickPart(side+'alloy wheel');
    lathe(dark,[[.201,.084],[.222,.102],[.245,.106],[.249,.103]]);
    lathe(black,[[.231,.106],[.238,.109],[.246,.108],[.249,.105]],70);
    lathe(black,[[.068,.054],[.082,.09],[.075,.109],[.001,.109]],30);
    lathe(silver,[[.029,.109],[.031,.114],[.035,.114],[.037,.11]],30);
    lathe(dark,[[.001,.113],[.029,.112]],30);
    pickPart(side+'wheel center emblem');
    roundel((u,v,d)=>[s*(.9107+.0029*d),radius+.028*v,z-s*.028*u],true);
    for(let i=0;i<5;i++) {
      pickPart(side+'wheel lug nut');
      // Nissan 5 x 114.3 mm bolt circle.
      const angle=TAU*i/5+(z>0?.823:.407);
      const [x,y,q]=wheel(angle,.057,.109);
      const lug=(u,v,d)=>[x+s*d,y+.012*u,q+.012*v];
      bezel(chrome,lug,[[1.19,.001],[1.09,.003],[.85,.002]],10);
      bezel(silver,lug,[[.879,.001],[.851,.006],[.692,.0075],[.001,.0075]],6);
      pickPart(side+'alloy wheel');
      // Spoke pattern traced from close crops of the owner's side photographs.
      // It is one casting, so it reads the same from outside on both sides.
      // Local X runs clockwise as seen from outside, local Y outward through
      // this wheel nut. The machined strip bends near the rim, an arc
      // follows the rim clockwise and
      // hooks inward to a point, a gloss-black spoke body fills from that
      // point to the next strip, and two thin black blades cross each window.
      const at=(X,Y,h)=>wheel(angle-s*Math.atan2(X,Y),Math.hypot(X,Y),h);
      const level=.1125, rim=.2368;
      // Recessed castings and rounded machined spoke faces.
      const faceDepth=(x,y)=>level-.0055*(1-ease((Math.hypot(x,y)-.049)/.182));
      const ribbon=(mat,pts,w,wall)=>{
        const n=pts.length-1;
        const nrm=pts.map((p,k)=>{
          const a=pts[max(0,k-1)],b=pts[min(n,k+1)],dx=b[0]-a[0],dy=b[1]-a[1],m=Math.hypot(dx,dy);
          return [dy/m,-dx/m];
        });
        const edge=(k,e)=>[pts[k][0]+nrm[k][0]*(e-.5)*w[k],pts[k][1]+nrm[k][1]*(e-.5)*w[k]];
        const bevel=[[0,-.00125],[.17,-.0003],[.83,-.0003],[1,-.00125]];
        grid(mat,n,bevel.length-1,(u,v,k,j)=>{
          const [across,drop]=bevel[j];
          const [x,y]=edge(k,across);
          return at(x,y,faceDepth(x,y)+drop);
        });
        for(const e of [0,1]) grid(black,n,1,(u,v,k)=>{
          const [x,y]=edge(k,e);
          return at(x,y,faceDepth(x,y)-.00125-wall*v);
        });
      };
      const P1=[-.00574,.02843], K=[.171*sin(-.733),.171*cos(-.733)], P2=[rim*sin(-.628),rim*cos(-.628)];
      const strip=Array.from({length:11},(_,k)=>k<=7?lerp(P1,K,.04+.96*k/7):lerp(K,P2,(k-7)/3));
      ribbon(silver,strip,strip.map((_,k)=>.008+.011*k/10),.02);
      const arc=[], lip=rim-.0072;
      for(let k=0;k<=14;k++){const t=mix(-.662,.02,k/14);arc.push([lip*sin(t),lip*cos(t)]);}
      const A=arc[14], C=[lip*sin(.12),lip*cos(.12)], T=[.1965*sin(.227),.1965*cos(.227)];
      for(let k=1;k<=6;k++){const t=k/6;arc.push([0,1].map(j=>(1-t)**2*A[j]+2*t*(1-t)*C[j]+t*t*T[j]));}
      ribbon(silver,arc,arc.map((_,k)=>k<=14?.0144:.0144*(1-(k-14)/6)**.8),.02);
      // Black body: from the hook back to the centre of the next strip.
      // The casting meets the back of both legs of the machined face.
      const stripAt=r=>{
        const [start,end]=r<=.171?[P1,K]:[K,P2];
        const D=[end[0]-start[0],end[1]-start[1]], DD=D[0]**2+D[1]**2;
        const PD=start[0]*D[0]+start[1]*D[1], PP=start[0]**2+start[1]**2;
        const t=(-PD+sqrt(max(0,PD*PD-DD*(PP-r*r))))/DD;
        return Math.atan2(start[0]+t*D[0],start[1]+t*D[1]);
      };
      const left=profile([[.075,.3],[.1965,.227],[.2085,.19],[.22,.13],[.2296,.06],[.2362,.03]]);
      const body=(u,v,h)=>{
        const r=mix(.075,.2362,u), t=mix(left(r),TAU/5+stripAt(r),v);
        const x=r*sin(t),y=r*cos(t);
        return at(x,y,faceDepth(x,y)-.003+h);
      };
      grid(dark,12,8,(u,v)=>body(u,v,0));
      grid(black,12,1,(u,v)=>body(u,0,-.02*v));
      for(const [t0,t1] of [[-.22,-.17],[.1,0]]) {
        const vane=(u,v,h)=>{
          const r=mix(.08,.224,u), t=mix(t0,t1,u)+(2*v-1)*(.0037+.0012*u)/r;
          return at(r*sin(t),r*cos(t),h+.003*sin(PI*u));
        };
        grid(dark,8,1,(u,v)=>vane(u,v,.1035));
        for(const e of [0,1]) grid(black,8,1,(u,v)=>vane(u,e,.1035-.016*v));
      }
    }
  }
  pickPart();
  for(const {name,color,metalness,roughness,emissive,p,i,pickFaceRanges} of patches) {
    // Keep the bumper trim inside the dimensioned envelope without changing
    // wheelbase, windshield angle or the overhang of the mirrors.
    for(let k=2;k<p.length;k+=3) {
      const z=p[k];
      // Leaves the body 4,900 mm long, as in the owner's manual.
      p[k]-=ease((abs(z)-1.88)/.56)*(z>0?.01278:-.01241);
      p[k-1]=max(0,p[k-1]);
      const x=p[k-2], a=abs(x);
      if(a>.92) p[k-2]-=Math.sign(x)*(a-.92)*.396*(1-ease((a-.93)/.035));
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
    geo.setIndex(i);
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    // Existing material uniforms separate the tinted glazing's reflected light and the white lamp guides.
    const mat=new THREE.MeshStandardMaterial({name,color,metalness,roughness,emissive,side:THREE.DoubleSide,
      envMapIntensity:name===glass.name?.84:1,emissiveIntensity:name===white.name?.6:1});
    const mesh=new THREE.Mesh(geo,mat);
    mesh.castShadow=true;
    mesh.name=name;
    mesh.userData.pickFaceRanges=pickFaceRanges;
    car.add(mesh);
  }
  return car;
}

// The same die-cut artwork fits the lid in both the car and hinge views.
// Local right/up axes face a person standing behind the car. Widths are
// reference proportions relative to the plate, never installation dimensions.
export function makeTrunkBadges(T, surface, add){
  const paths = {
   A:[1.48,'0,0 .58,1 .90,1 1.48,0 1.14,0 1.04,.19 .44,.19 .34,0','.55,.39 .93,.39 .74,.78'],
   L:[1.17,'0,1 .29,1 .29,.22 1.17,.22 1.17,0 0,0'],
   T:[1.34,'0,1 1.34,1 1.34,.8 .81,.8 .81,0 .53,0 .53,.8 0,.8'],
   I:[.29,'0,0 0,1 .29,1 .29,0'],
   M:[1.79,'0,0 .18,1 .54,1 .895,.36 1.25,1 1.61,1 1.79,0 1.48,0 1.37,.68 1.02,0 .77,0 .42,.68 .31,0'],
   W:[1.82,'0,1 .32,1 .51,.30 .76,1 1.06,1 1.31,.30 1.50,1 1.82,1 1.51,0 1.15,0 .91,.63 .67,0 .31,0'],
   D:[1.31,'0,0 0,1 .88,1 1.11,.96 1.26,.82 1.31,.62 1.31,.38 1.26,.18 1.11,.04 .88,0','.31,.22 .84,.22 .95,.26 1,.37 1,.63 .95,.74 .84,.78 .31,.78'],
   S:[1.4,'1.4,1 1.4,.78 .33,.78 .27,.72 .27,.66 .34,.60 1.19,.60 1.4,.44 1.4,.16 1.20,0 0,0 0,.22 1.06,.22 1.13,.28 1.13,.34 1.07,.4 .21,.4 0,.56 0,.83 .2,1'],
   R:[1.47,'0,0 0,1 1.24,1 1.42,.85 1.42,.56 1.24,.39 .97,.39 1.47,0 1.02,0 .53,.41 .53,.6 1.06,.6 1.13,.66 1.13,.74 1.08,.78 .30,.78 .30,0'],
   N:[1.3,'0,0 0,1 .23,1 1.07,.31 1.07,1 1.3,1 1.3,0 1.07,0 .23,.69 .23,0']
  };
  const sets=new Map();
  function solid(shape,finish,base,h,b){
    const geo=new T.ExtrudeGeometry(shape,{depth:h-2*b,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:16});
    const a=geo.getAttribute('position'), arr=sets.get(finish)||[];
    for(let i=0;i<a.count;i++)arr.push(...surface(a.getX(i),a.getY(i),a.getZ(i)+base+b));
    sets.set(finish,arr);
    geo.dispose();
  }
  function word(name,cx,cy,w,h,space,finish='alloy',base=-.00085,depth=.0046,b=.00034){
    const sl=name==='SR'?.18:0, units=Array.from(name).reduce((n,c)=>n+paths[c][0]+space,-space);
    const k=(w-2*b-sl*h)/units;
    let left=cx-(w-sl*h)/2+b;
    for(const c of name){
      const [width,outer,...holes]=paths[c];
      const contour=str=>str.split(' ').map(pt=>{
        const [x,y]=pt.split(',').map(Number);
        return new T.Vector2(left+x*k+(y-.5)*sl*h,cy+(y-.5)*(h-2*b));
      });
      const outline=new T.Shape(contour(outer));
      holes.forEach(hole=>outline.holes.push(new T.Path(contour(hole))));
      solid(outline,finish,base,depth,b);
      left+=(width+space)*k;
    }
  }
  const cap=.171;
  word('ALTIMA',-.474,cap,.177,.019,.173);
  word('AWD',.425,-.086,.086,.017,.15);
  word('SR',.496,cap,.066,.021,.14,'red');
  const y=.202;
  const block=(w,h)=>new T.Shape([[-1,-1],[-1,1],[1,1],[1,-1]].map(([i,j])=>new T.Vector2(.5*w*i,y+.5*h*j)));
  for(const side of [-1,1]){
    const arc=[];
    for(const r of [.038,.0336]){
      for(let i=0;i<=40;i++){
        const a=.196+(Math.PI-.392)*(r>.036?i:40-i)/40;
        arc.push(new T.Vector2(Math.cos(a)*r,y+side*Math.sin(a)*r));
      }
    }
    solid(new T.Shape(arc),'alloy',-.001,.006,.00053);
  }
  solid(block(.098,.016),'alloy',-.001,.007,.00055);
  solid(block(.096,.0145),'black',.0057,.00085,.00015);
  word('NISSAN',0,y,.087,.009,.32,'alloy',.0064,.001,.0001);
  for(const [finish,vertices] of sets){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
    g.computeVertexNormals();
    g.computeBoundingSphere();
    add(finish,g);
  }
}
