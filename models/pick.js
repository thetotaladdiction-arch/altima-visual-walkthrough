// Pick the actual visible triangle. Shape batches can describe their parts
// with ranges in triangle units without breaking them into more draw calls.
export function createPicker(T,camera,onChange=()=>{}){
  const ray=new T.Raycaster(),point=new T.Vector2();
  const tint=new T.MeshBasicMaterial({color:0x49ead8,side:T.DoubleSide,transparent:true,opacity:.34,
    depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2,toneMapped:false});
  let roots=[],selection=null;
  const allVisible=object=>{
    for(let node=object;node;node=node.parent)if(!node.visible)return false;
    return true;
  };
  const forPart=(object,root,fn)=>{
    for(let node=object;node;node=node.parent){
      const value=fn(node);
      if(value)return value;
      if(node===root)break;
    }
    return null;
  };
  const quiet=(object,root)=>forPart(object,root,node=>node.userData.pickIgnore);
  const materialAt=({object,face})=>Array.isArray(object.material)?object.material[face?.materialIndex??0]:object.material;
  const visibleMaterial=mat=>mat?.visible!==false&&mat?.opacity>.06;
  function probe(x,y){
    if(!Number.isFinite(x)||!Number.isFinite(y)||Math.abs(x)>1||Math.abs(y)>1)return null;
    const candidates=[],owners=new Map();
    for(const root of roots){
      if(!allVisible(root))continue;
      root.updateWorldMatrix(true,true);
      root.traverseVisible(object=>{
        if(object.isMesh&&!quiet(object,root)&&!owners.has(object)&&camera.layers.test(object.layers)){
          candidates.push(object);owners.set(object,root);
        }
      });
    }
    camera.updateWorldMatrix(true,false);
    ray.layers.mask=camera.layers.mask;
    ray.setFromCamera(point.set(x,y),camera);
    // A renderer can cut away geometry closer than its near plane. Perspective
    // clip distance is along the view axis, not distance along this ray.
    const cameraPoint=new T.Vector3();
    for(const hit of ray.intersectObjects(candidates,false)){
      const mesh=hit.object,root=owners.get(mesh),material=materialAt(hit);
      if(!visibleMaterial(material))continue;
      const depth=-cameraPoint.copy(hit.point).applyMatrix4(camera.matrixWorldInverse).z;
      if(depth<camera.near||depth>camera.far)continue;
      const data=mesh.userData,face=hit.faceIndex;
      const range=data.pickFaceRanges?.find(item=>face>=item.start&&face<item.start+item.count);
      const tag=data.pickNameAt?.(face)??range?.label;
      if(tag===false)continue;
      if(typeof tag==='string'&&tag)return {label:tag,object:mesh,hit,root,ranged:true};
      const named=forPart(mesh,root,node=>typeof node.userData.pickLabel==='string'&&node.userData.pickLabel.trim()?node:null);
      if(named)return {label:named.userData.pickLabel.trim(),object:named,hit,root,ranged:false};
      // Never identify a part behind a real but unannotated face.
      return null;
    }
    return null;
  }
  function rangeGeometry(source,ranges){
    const position=source.getAttribute('position'),index=source.getIndex();
    if(!position)return null;
    const total=Math.floor((index?.count??position.count)/3);
    const faces=ranges.filter(({start,count})=>Number.isInteger(start)&&Number.isInteger(count)&&start>=0&&count>0&&start+count<=total);
    if(!faces.length)return null;
    const vertices=new Float32Array(faces.reduce((sum,range)=>sum+range.count*9,0));
    const vertex=new T.Vector3();
    let at=0;
    for(const {start,count} of faces)for(let i=start*3;i<(start+count)*3;i++){
      vertex.fromBufferAttribute(position,index?index.getX(i):i).toArray(vertices,at);at+=3;
    }
    return new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(vertices,3));
  }
  function overlay(source,geometry,owned=false,instanceId){
    const surface=new T.Mesh(geometry,tint);
    surface.name='Part selection highlight';surface.userData.pickIgnore=true;
    surface.layers.mask=source.layers.mask;
    surface.renderOrder=source.renderOrder+1;
    if(source.isInstancedMesh)source.getMatrixAt(instanceId,surface.matrix);
    surface.matrixAutoUpdate=false;
    source.add(surface);
    return {source,surface,owned};
  }
  function clear(notify=true){
    if(!selection)return false;
    for(const {surface,owned} of selection.overlays){
      surface.removeFromParent();
      if(owned)surface.geometry.dispose();
    }
    selection=null;
    if(notify)onChange('');
    return true;
  }
  function hit(x,y){
    const target=probe(x,y);
    const same=target&&selection&&target.root===selection.root&&target.label===selection.label&&
      (target.ranged&&selection.ranged||target.object===selection.object)&&target.hit.instanceId===selection.hit.instanceId;
    if(!target||same){clear();return null;}
    clear(false);
    const {object,root,label,ranged}=target,overlays=[];
    if(ranged){
      root.traverseVisible(mesh=>{
        if(!mesh.isMesh||quiet(mesh,root)||!camera.layers.test(mesh.layers)||mesh.isInstancedMesh&&mesh!==object)return;
        const ranges=mesh.userData.pickFaceRanges?.filter(range=>range.label===label);
        if(!ranges?.length&&mesh!==object)return;
        const geometry=rangeGeometry(mesh.geometry,ranges?.length?ranges:[{start:target.hit.faceIndex,count:1}]);
        if(geometry)overlays.push(overlay(mesh,geometry,true,target.hit.instanceId));
      });
    }else{
      const meshes=[];
      object.traverseVisible(mesh=>{
        if(!mesh.isMesh||quiet(mesh,root)||!camera.layers.test(mesh.layers)||mesh.isInstancedMesh&&mesh!==target.hit.object)return;
        if(forPart(mesh,object,node=>node!==object&&(node.userData.pickLabel||node.userData.pickFaceRanges)))return;
        meshes.push(mesh);
      });
      for(const mesh of meshes)overlays.push(overlay(mesh,mesh.geometry,false,target.hit.instanceId));
      if(!meshes.includes(target.hit.object)){
        const {object:surface,faceIndex,instanceId}=target.hit;
        const geometry=rangeGeometry(surface.geometry,[{start:faceIndex,count:1}]);
        if(geometry)overlays.push(overlay(surface,geometry,true,instanceId));
      }
    }
    selection={...target,overlays};onChange(label);
    return label;
  }
  function setRoots(next){
    const visible=next.filter(root=>root&&allVisible(root));
    if(visible.length===roots.length&&visible.every((root,i)=>root===roots[i]))return false;
    releaseFocus();clear();roots=visible;return true;
  }
  function refresh(){
    if(selection&&(!allVisible(selection.hit.object)||!visibleMaterial(materialAt(selection.hit))))clear();
  }
  // A guided highlight uses the same face ranges as a tap. Cache geometric
  // bounds in local space, then project them afresh as assemblies move.
  const light=new T.MeshBasicMaterial({color:0x35f4cf,side:T.DoubleSide,transparent:true,opacity:.285,
    depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-3,toneMapped:false});
  let groups=null,requested=null,shown=[];
  const proj=new T.Matrix4(),mvp=new T.Matrix4(),v=new T.Vector3();
  function releaseFocus(){
    for(const item of shown)item.surface.removeFromParent();
    if(groups)for(const group of groups)for(const item of group.items)if(item.owned)item.geometry.dispose();
    shown=[];groups=requested=null;
  }
  function targets(names){
    const result=names.map(label=>({label,items:[]}));
    if(!names.length)return result;
    const add=(object,name,ranges=null)=>{
      const group=result.find(g=>g.label===name);
      if(!group)return;
      const geometry=ranges?rangeGeometry(object.geometry,ranges):object.geometry;
      if(!geometry?.attributes.position)return;
      if(!geometry.boundingBox)geometry.computeBoundingBox();
      group.items.push({source:object,geometry,owned:!!ranges});
    };
    for(const root of roots)root.traverse(object=>{
      if(!object.isMesh||object.isInstancedMesh||quiet(object,root))return;
      const ranges=object.userData.pickFaceRanges;
      if(ranges?.length){
        for(const label of names){
          const match=ranges.filter(r=>r.label===label);
          if(match.length)add(object,label,match);
        }
      }else add(object,forPart(object,root,n=>n.userData.pickLabel||null));
    });
    return result;
  }
  function focus(names,all=false){
    if(names!==requested){releaseFocus();requested=names;groups=targets(names)}
    proj.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
    const picked=[],labels=[];
    for(const {items,label} of groups){
      const before=picked.length;
      for(const item of items){
        const {source,geometry}=item;
        if(!allVisible(source)||!camera.layers.test(source.layers))continue;
        const mat=source.material;
        if(!(Array.isArray(mat)?mat.some(visibleMaterial):visibleMaterial(mat)))continue;
        const {min,max}=geometry.boundingBox;
        mvp.multiplyMatrices(proj,source.matrixWorld);
        let left=Infinity,right=-Infinity,bottom=Infinity,top=-Infinity;
        for(let i=0;i<8;i++){
          v.set(i&1?max.x:min.x,i&2?max.y:min.y,i&4?max.z:min.z).applyMatrix4(mvp);
          if(v.z<=-1||v.z>=1)continue;
          left=Math.min(left,v.x);right=Math.max(right,v.x);
          bottom=Math.min(bottom,v.y);top=Math.max(top,v.y);
        }
        if(left>.99||right<-.99||top<-.99||bottom>.99)continue;
        x0=Math.min(x0,left);x1=Math.max(x1,right);y0=Math.min(y0,bottom);y1=Math.max(y1,top);
        picked.push(item);
      }
      if(picked.length>before){labels.push(label);if(!all)break}
    }
    if(shown.length!==picked.length||picked.some((o,i)=>o!==shown[i])){
      for(const item of shown)item.surface.removeFromParent();
      for(const item of picked){
        if(!item.surface){
          const o=new T.Mesh(item.geometry,light);
          o.name='Instruction highlight';o.userData.pickIgnore=true;o.layers.mask=item.source.layers.mask;
          o.renderOrder=item.source.renderOrder+1;o.castShadow=false;o.matrixAutoUpdate=false;
          item.surface=o;
        }
        item.source.add(item.surface);
      }
      shown=picked;
    }
    if(!picked.length)return null;
    const size=Math.max(x1-x0,y1-y0);
    const z=Math.min(2.2,Math.max(1.075,1.24/Math.max(.02,size)));
    return {label:labels.join(' / '),bounds:{l:x0/2,r:x1/2,t:-y1/2,b:-y0/2},z,x:-(Math.max(-1,x0)+Math.min(1,x1))*z/4,
      y:(Math.max(-1,y0)+Math.min(1,y1))*z/4-.037};
  }

  return {probe,hit,clear,setRoots,refresh,focus,releaseFocus,names:(id,i)=>focusNames[id]?.[i],dispose(){releaseFocus();light.dispose();clear(false);roots=[];tint.dispose();}};
}



// Narration targets in spoken order. Names refer only to illustrated surfaces.
const focusNames={
 cover: [
  ["Trim panel behind the radio"],
  ["Trim panel behind the radio"],
  ["Trim panel behind the radio"],
  ["Trim panel behind the radio"],
  ["Trim panel behind the radio", "Factory radio", "Factory radio screen"],
 ],
 screws: [
  ["Left upper radio bolt · 10 mm head", "Right upper radio bolt · 10 mm head", "Left lower radio bolt · 10 mm head", "Right lower radio bolt · 10 mm head"],
  ["Right upper radio bolt · 10 mm head", "Left upper radio bolt · 10 mm head", "Right lower radio bolt · 10 mm head", "Left lower radio bolt · 10 mm head"],
  ["10 mm socket", "Padded radio support · example", "Right upper radio bolt · 10 mm head", "Left upper radio bolt · 10 mm head"],
  ["10 mm socket", "Ratchet", "Factory radio", "Padded radio support · example"],
  ["Factory radio", "Padded radio support · example"],
 ],
 plugs: [
  ["Factory radio", "Factory radio screen"],
  ["Factory radio"],
  ["Separate padded support · example"],
  ["Main harness plug · example", "Antenna plug · example"],
  ["Harness latch · example", "Antenna latch · example"],
 ],
 mount: [
  ["Display support · example", "13.3-inch replacement display", "Joying JY-UTS23N12 receiver case"],
  ["Joying JY-UTS23N12 receiver case", "Display support · example"],
  ["Receiver cooling grille"],
  ["Display support · example"],
  ["Joying JY-UTS23N12 receiver case"],
 ],
 trial: [
  ["13.3-inch replacement display"],
  ["13.3-inch replacement display"],
  ["Hazard warning switch", "Left center air vent", "Right center air vent"],
  ["13.3-inch replacement display"],
  ["13.3-inch replacement display"],
 ],
 main: [
  ["POWER harness socket"],
  ["Vehicle-side connector example", "Receiver-side connector example", "Example decoder, if required"],
  ["Receiver-side connector example", "Vehicle-side connector example"],
  ["Functions to verify with Joying"],
  ["Functions to verify with Joying"],
 ],
 antenna: [
  ["Radio-ANT socket"],
  ["Push-in antenna fitting example", "Threaded antenna fitting example"],
  ["Threaded coupling collar example", "Push-in socket example"],
  ["GPS antenna example", "External microphone example"],
  ["Radio-ANT socket"],
 ],
 usb: [
  ["Front USB and AUX panel"],
  ["USB-C lead example", "USB-A lead example"],
  ["External microphone example"],
  ["USB-C lead example", "USB-A lead example"],
  ["Front USB and AUX panel", "USB-C 1", "USB-A 2"],
 ],
 avm: [
  ["AVM360 socket"],
  ["AVM360 socket"],
  ["AVM360 socket"],
  ["AVM360 socket"],
  ["AVM360 socket"],
 ],
 label: [
  ["Example four-way camera breakout"],
  ["REAR example ID tag", "FRONT example ID tag"],
  ["LEFT example ID tag", "RIGHT example ID tag"],
  ["Disconnected camera extension example", "LEFT tag at first end", "LEFT tag at second end"],
  ["Example four-way camera breakout", "REAR example ID tag"],
 ],
 reconnect: [
  ["Negative battery clamp", "12 V battery case"],
  ["Battery current sensor and connector", "Negative battery clamp"],
  ["Negative clamp pinch nut", "Negative battery clamp"],
  ["Window switch", "Door switches"],
  ["Negative battery clamp"],
 ],
 function: [
  ["Air bag warning light · example", "Passenger air bag status indicator"],
  ["Steering wheel controls", "13.3-inch replacement display", "Steering wheel", "Air bag warning light · example"],
  ["Front USB and AUX panel", "Joying USB direct test", "Bluetooth audio off", "Projection off"],
  ["Gear selector", "Shutdown comparison", "Driver door open", "Switch off", "Park"],
  ["Air bag warning light · example", "Passenger air bag status indicator"],
 ],
 activation: [
  ["Padded camera tray"],
  ["Joying display illustration"],
  ["Joying display illustration", "Setup notebook"],
  ["Setup notebook", "LEFT feed illustration", "Joying display illustration"],
  ["Joying display illustration", "Padded camera tray"],
 ],
 lens: [
  ["Padded camera tray"],
  ["Opaque camera test card", "LEFT feed illustration"],
  ["Opaque camera test card", "LEFT feed illustration"],
  ["Opaque camera test card", "LEFT feed illustration"],
  ["Padded camera tray"],
 ],
 reverse: [
  ["Automatic shift lever", "Electronic parking brake switch", "Brake pedal"],
  ["Ignition START/STOP button", "Electronic parking brake switch"],
  ["Brake pedal", "Automatic shift lever", "Joying display illustration"],
  ["Automatic shift lever", "Joying display illustration"],
  ["Joying display illustration", "Automatic shift lever"],
 ],
 length: [
  ["Connector and strain relief illustration", "Measuring caliper"],
  ["Route-measuring strings", "Connector and strain relief illustration"],
  ["Route-measuring strings", "Connector and strain relief illustration"],
  ["Connector and strain relief illustration"],
  ["Route-measuring strings", "Connector and strain relief illustration"],
 ],
 front: [
  ["Front Nissan emblem", "Front SR badge", "Front grille"],
  ["Front radar illustration", "Grille shutter illustration"],
  ["Front license plate"],
  ["Grille shutter illustration"],
  ["Front grille", "Front license plate"],
 ],
 rear: [
  ["Factory rear camera", "Rear license plate"],
  ["Factory rear camera", "Trunk opener switch"],
  ["Trunk lid liner"],
  ["Trunk hinge arm", "Trunk lid liner"],
  ["Trunk lid liner", "Factory rear camera", "Rear license plate"],
 ],
 door: [
  ["Interior door release handle", "Door window switch panel", "Left front exterior door handle", "Left body side"],
  ["Door window run channel", "Door window frame"],
  ["Inner door trim panel illustration"],
  ["Inner door trim panel illustration"],
  ["Inner door trim panel illustration"],
 ],
 boot: [
  ["Upper front door hinge illustration", "Door wiring boot sleeve", "Left front exterior door handle", "Left body side"],
  ["Door wiring boot sleeve", "Door hinge pillar", "Door-side wiring boot seal"],
  ["Door wiring boot sleeve", "Door hinge pillar", "Door-side wiring boot seal"],
  ["Door check arm illustration", "Upper front door hinge illustration"],
  ["Door wiring boot sleeve", "Door-side wiring boot seal", "Body-side wiring boot seal"],
 ],
 mirror: [
  ["Outside mirror housing", "Left outside mirror"],
  ["Outside mirror housing", "Front door mirror corner"],
  ["Outside mirror housing"],
  ["Front door mirror corner", "Outside mirror housing"],
  ["Outside mirror glass", "Outside mirror housing"],
 ],
 fix: [
  ["Loose camera illustration"],
  ["Square-housing kit camera 1 · loose example", "Square-housing kit camera 2 · loose example", "Cylindrical kit camera 1 · loose example", "Cylindrical kit camera 2 · loose example"],
  ["Front example calibration cloth", "Left example calibration cloth", "Right example calibration cloth"],
  ["Left outside mirror"],
  ["Loose camera illustration", "Left outside mirror"],
 ],
 permanent: [
  ["Square-housing kit camera 1 · loose example", "Square-housing kit camera 2 · loose example", "Cylindrical kit camera 1 · loose example", "Cylindrical kit camera 2 · loose example"],
  ["Front grille"],
  ["Left outside mirror", "Right outside mirror"],
  ["Square-housing kit camera 1 · loose example", "Square-housing kit camera 2 · loose example", "Cylindrical kit camera 1 · loose example", "Cylindrical kit camera 2 · loose example"],
  ["Square-housing kit camera 1 · loose example", "Square-housing kit camera 2 · loose example", "Cylindrical kit camera 1 · loose example", "Cylindrical kit camera 2 · loose example"],
 ],
 close: [
  ["Center dash trim"],
  ["Hazard warning switch", "Passenger air bag status indicator", "Left center air vent", "Right center air vent"],
  ["Inner door trim panel illustration"],
  ["Trunk lid liner", "Trunk lid latch", "Trunk opener switch"],
  ["Center dash trim", "13.3-inch replacement display"],
 ],
 mounted: [
  ["Joying display illustration"],
  ["Passenger air bag status light"],
  ["Joying display illustration"],
  ["Joying display illustration", "Soft cone test target", "Foam block test target"],
  ["Joying display illustration"],
 ],
 space: [
  ["Rear clearance reference", "Passenger-side clearance reference"],
  ["Passenger-side clearance reference", "Rear clearance reference"],
  ["Left front tire", "Left body side"],
  ["Rear clearance reference", "Passenger-side clearance reference"],
  ["Rear clearance reference", "Passenger-side clearance reference"],
 ],
 mats: [
  ["Calibration target print comparison"],
  ["Calibration target print comparison"],
  ["Calibration target print comparison"],
  ["Calibration target print comparison"],
  ["Calibration target print comparison"],
 ],
 dimensions: [
  ["Body width · 1,852 mm", "Body length · 4,900 mm"],
  ["Wheelbase · 2,825 mm"],
  ["Body width · 1,852 mm", "Body length · 4,900 mm", "Wheelbase · 2,825 mm"],
  ["Body width · 1,852 mm", "Body length · 4,900 mm", "Wheelbase · 2,825 mm"],
  ["Body width · 1,852 mm", "Body length · 4,900 mm", "Wheelbase · 2,825 mm"],
 ],
 corners: [
  ["Example target corner visibility comparison"],
  ["Example target corner visibility comparison"],
  ["Example target corner visibility comparison"],
  ["Example target corner visibility comparison"],
  ["Example target corner visibility comparison"],
 ],
 seams: [
  ["Continuous example line · seam check"],
  ["Continuous example line · seam check"],
  ["Continuous example line · seam check"],
  ["Continuous example line · seam check"],
  ["Continuous example line · seam check"],
 ],
 checkdrive: [
  ["Gear selector"],
  ["Hazard warning switch", "Center air vents", "USB-C 1", "USB-A 2"],
  ["13.3-inch replacement display", "Engine Start/Stop button"],
  ["Gear selector"],
  ["Gear selector", "13.3-inch replacement display"],
 ],
};
