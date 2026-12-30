// A gloved right hand that grips an edge, drawn from scratch: round bones,
// blended into one soft skin (surface nets), with a coated palm and a cuff.
// Units: 1 = 1 mm. The held part fills x < 0, its front face is z = 0 and its
// back is about z = -30. The arm leaves towards +z and down. Mirror x for left.
// Each size has identical skin in every scene. Keep only a bounded CPU
// template. Never keep a rendered material, transform, or GPU-side buffer.
const gloveSkins=new Map();
export function makeHand(T,{thick=30,pose='edge'}={}){
  const reach=30-thick;
  const V=(x,y,z)=>new T.Vector3(x,y,z);
  const fingers=[
    [[27,25,-4,10.4],[15,30,-43,9.2],[-5,29,-52,8.5],[-21,26,-40,7.6]],
    [[29,4,-7,10.6],[16,6,-50,9.5],[-5,6,-57,8.7],[-22,5,-42,7.8]],
    [[29,-16,-5,10.2],[17,-16,-46,9.1],[-3,-16,-54,8.4],[-19,-16,-40,7.6]],
    [[27,-34,2,9.4],[18,-36,-35,8.2],[1,-35,-45,7.6],[-13,-33,-36,6.9]]];
  for(const f of fingers)f.forEach((q,i)=>{if(i)q[2]+=reach*(i===1?.8:1);});
  const thumb=[[38,-28,42,14],[25,-13,36,12],[6,2,25,10.4],[-17,9,11,9]];
  const tray=pose==='tray',bench=pose==='bench',wrist=tray?[66,-56,14]:bench?[46,-18,70]:[46,-34,70],arm=tray?[92,-96,14]:bench?[56,-18,106]:pose==='support'?[48,-42,108]:[62,-66,108];
  const key=pose+'/'+thick;
  const skinForSize=()=>{
  const bones=[];
  const bone=(a,b,ra,rb)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];return {a,d,l:d[0]*d[0]+d[1]*d[1]+d[2]*d[2],ra,rb}};
  const dist=(o,x,y,z)=>{const px=x-o.a[0],py=y-o.a[1],pz=z-o.a[2],t=Math.max(0,Math.min(1,(px*o.d[0]+py*o.d[1]+pz*o.d[2])/o.l));
    // Distances are bounded by the glove's millimetre grid.
    const u=px-o.d[0]*t,v=py-o.d[1]*t,w=pz-o.d[2]*t;
    return Math.sqrt(u*u+v*v+w*w)-o.ra-(o.rb-o.ra)*t};
  const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
  const chains=fingers.map(f=>f.slice(1).map((q,i)=>bone(f[i],q,f[i][3],q[3])));
  const thumbs=thumb.slice(1).map((q,i)=>bone(thumb[i],q,thumb[i][3],q[3]));
  const palm=[...fingers.map((f,i)=>bone(tray?[wrist[0]+8-7*i,wrist[1]+5-3*i,wrist[2]-4]:[wrist[0]-2,wrist[1]+12-8*i,wrist[2]-8],f[0],14.5,12.6-i*.5)),tray?bone([62,-50,18],[37,-26,30],15,13):bone([44,-30,58],[34,-22,34],16,13)];
  const fore=bone(wrist,arm,21,23);
  const field=(x,y,z)=>{
    let d=1e9;
    for(const p of palm)d=smin(d,dist(p,x,y,z),9);
    d=smin(d,dist(fore,x,y,z),16);
    let t=1e9;for(const b of thumbs)t=smin(t,dist(b,x,y,z),4);d=smin(d,t,13);
    let all=1e9;for(const c of chains){let f=1e9;for(const b of c)f=smin(f,dist(b,x,y,z),3.5);all=smin(all,f,2.6);}
    return smin(d,all,8);
  };
  const S=2.6,min=[-36,-126,-72+Math.min(0,reach)],n=[Math.ceil(160/S),Math.ceil(180/S),Math.ceil(((tray?146:196)-Math.min(0,reach))/S)];
  const [nx,ny,nz]=n,at=(i,j,k)=>(k*ny+j)*nx+i,F=new Float32Array(nx*ny*nz);
  for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)F[at(i,j,k)]=field(min[0]+i*S,min[1]+j*S,min[2]+k*S);
  const pos=[],vert=new Int32Array(nx*ny*nz).fill(-1),idx=[];
  const E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
  for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
    const c=[];let neg=0;for(let q=0;q<8;q++){const v=F[at(i+(q&1),j+(q>>1&1),k+(q>>2))];c.push(v);if(v<0)neg++;}
    if(!neg||neg===8)continue;
    let x=0,y=0,z=0,m=0;
    for(const [a,b] of E)if((c[a]<0)!==(c[b]<0)){const t=c[a]/(c[a]-c[b]);x+=(a&1)+((b&1)-(a&1))*t;y+=(a>>1&1)+((b>>1&1)-(a>>1&1))*t;z+=(a>>2)+((b>>2)-(a>>2))*t;m++;}
    vert[at(i,j,k)]=pos.length/3;pos.push(min[0]+(i+x/m)*S,min[1]+(j+y/m)*S,min[2]+(k+z/m)*S);
  }
  const quad=(a,b,c,d,flip)=>{if(a<0||b<0||c<0||d<0)return;if(flip)idx.push(a,c,b,b,c,d);else idx.push(a,b,c,b,d,c);};
  for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){
    const s=F[at(i,j,k)]<0;
    if(s!==(F[at(i+1,j,k)]<0))quad(vert[at(i,j-1,k-1)],vert[at(i,j,k-1)],vert[at(i,j-1,k)],vert[at(i,j,k)],!s);
    if(s!==(F[at(i,j+1,k)]<0))quad(vert[at(i-1,j,k-1)],vert[at(i-1,j,k)],vert[at(i,j,k-1)],vert[at(i,j,k)],!s);
    if(s!==(F[at(i,j,k+1)]<0))quad(vert[at(i-1,j-1,k)],vert[at(i,j-1,k)],vert[at(i-1,j,k)],vert[at(i,j,k)],!s);
  }
  // Smooth shading straight from the field, and the coated side darker.
  const nor=new Float32Array(pos.length),col=new Float32Array(pos.length),e=1.2;
  const coat=new T.Color(0x17191c),knit=new T.Color(0x7c858c),c=new T.Color();
  for(let i=0;i<pos.length;i+=3){
    const x=pos[i],y=pos[i+1],z=pos[i+2];
    let a=field(x+e,y,z)-field(x-e,y,z),b=field(x,y+e,z)-field(x,y-e,z),g=field(x,y,z+e)-field(x,y,z-e);const l=Math.hypot(a,b,g)||1;
    a/=l;b/=l;g/=l;nor.set([a,b,g],i);
    let tip=1e9;for(const q of chains)tip=Math.min(tip,dist(q[1],x,y,z),dist(q[2],x,y,z));
    for(const q of thumbs.slice(1))tip=Math.min(tip,dist(q,x,y,z));
    const inner=-a*.9+(z<10?.25:0),k=Math.max(Math.min(1,Math.max(0,(3.4-tip)/3)),Math.min(1,Math.max(0,(inner+.1)*2.6)))*Math.min(1,Math.max(0,tray?(y+52)/7:(64-z)/7));
    c.copy(knit).lerp(coat,k);col.set([c.r,c.g,c.b],i);
  }

  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('normal',new T.BufferAttribute(nor,3));
  geo.setAttribute('color',new T.BufferAttribute(col,3));geo.setIndex(idx);
  return geo;
  };
  let template=gloveSkins.get(key);
  if(!template){
    template=skinForSize();
    if(gloveSkins.size>=6)gloveSkins.delete(gloveSkins.keys().next().value);
    gloveSkins.set(key,template);
  }
  const g=new T.Group();g.name='Gloved hand';g.userData.pickLabel='Your hand';
  const skin=new T.Mesh(template.clone(),new T.MeshStandardMaterial({vertexColors:true,roughness:.72,metalness:0}));g.add(skin);
  // Ribbed cuff and a dark sleeve along the arm.
  const axis=V(arm[0]-wrist[0],arm[1]-wrist[1],arm[2]-wrist[2]).normalize(),q=new T.Quaternion().setFromUnitVectors(V(0,1,0),axis);
  const limb=new T.Group();limb.position.set(...wrist);limb.quaternion.copy(q);limb.scale.x=1.12;g.add(limb);
  const lathe=(p,color,r)=>{const m=new T.Mesh(new T.LatheGeometry(p.map(([a,b])=>new T.Vector2(a,b)),48),new T.MeshStandardMaterial({color,roughness:r,metalness:0}));limb.add(m);return m;};
  const rib=[];for(let i=0;i<=26;i++)rib.push([23.6+i*.09+(i%2?.7:0),8+i*1.5]);
  lathe(rib,0x6b747b,.9);
  const sleeve=[[24,38],[29.5,36],[31,40]];for(let i=1;i<=40;i++)sleeve.push([31+i*.42+1.1*Math.sin(i*.9)*Math.max(0,1-i/26),40+i*6.4]);
  if(bench)sleeve.push([48,335],[47,376],[49,455],[50,650]);
  if(pose==='support')sleeve.push([47,346],[48,431],[50,560]);
  if(bench||pose==='support'){
    const [r,y]=sleeve[sleeve.length-1];sleeve.push([r-1,y+4],[r-5,y+7],[0,y+7])
  }
  lathe(sleeve,0x23303d,.94);
  g.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;}});
  return g;
}
