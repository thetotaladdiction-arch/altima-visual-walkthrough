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
    clear();roots=visible;return true;
  }
  function refresh(){
    if(selection&&(!allVisible(selection.hit.object)||!visibleMaterial(materialAt(selection.hit))))clear();
  }
  return {probe,hit,clear,setRoots,refresh,dispose(){clear(false);roots=[];tint.dispose();}};
}
