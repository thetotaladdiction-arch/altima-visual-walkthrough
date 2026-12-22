function drawingLibrary(back,tag,byId,topic=''){
 const car="https://parts.nissanusa.com/v-2025-nissan-altima--sr--2-5l-l4-gas/";
 const tech="https://www.nissan-techinfo.com/asistgc_1/USENG/diskdocs/1/";
 const dealer="https://www.joyingauto.com/media/wysiwyg/Joying/website/";
 const rear=i=>dealer+"JY-UTS23N12/13.3Inch%20Qualcomm%20Android%20Car%20Radio%20with%20Coaxial%20Output%20and%2096kHz%2024Bit%20Audio%20%28"+i+"%29.jpg";
 const av=i=>dealer+"360%20camera/360%20camera%20complete%20set%20%28"+i+"%29.JPG";
 const mat=i=>"https://smarty-trend.com/"+i+"-large_default/calibration-cloth-for-installing-the-360-surround-view-system.jpg";
 const nn="https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=";
 const man=["Nissan service manual lookup","https://www.nissan-techinfo.com/?tab=publications"];
 const metra=["Metra · Figures A and B","https://metraonline.nyc3.digitaloceanspaces.com/system-assets/485be005b594047a9a6ad2b7e1ad47cfe5f274557e4276e8c61a9843c78dbc6e.pdf#page=2"];
 const radio=["Joying receiver specifications","https://www.joyingauto.com/13-3-inch-qualcomm-android-car-radio-with-coaxial-output-and-96khz-24bit-audio.html"];
 const cameras=["Joying camera kit","https://www.joyingauto.com/a-complete-set-of-360-camera-with-4pcs-monitors-1080p-sony-imx307-sensor.html"];
 const info=[
 ["Vehicle size","sr-dimensions.svg","plan dimensions","Nissan lists the body dimensions for the U.S. SR AWD. Measure the space needed for mirrors and open doors on your car. Use the camera app’s own measurement points for calibration.",[["Nissan dimensions · pp. 518–519",nn+528],["VIN decoder","https://vpic.nhtsa.dot.gov/decoder/"]]],
 ["Display and case","joying-dimensions.svg","size mount trial","The 310 × 192 mm face and 166 × 50 × 94 mm case share a scale here. The drawing excludes the bracket and cables. Before buying, get proof of installed depth, mounting points and clearance for the vents and hazard switch.",[["Joying drawing",rear(19)],["Cooling fan",rear(9)],radio]],
 ["Calibration print","target-dimensions.svg","mats corners seams","The supplier shows several patterns. Compare the proposed L-023 print with the instructions for your exact kit and firmware. Confirm the pattern, number of mats, placement and app settings before ordering. Never use this drawing as a calibration target.",[["Long target drawing",mat(12627)],["Other pattern",mat(12625)],cameras]],
 ["Factory dash and brackets","art/dash.svg","look cover screws","Match the screen, two knobs and vents on your parked car. For the 8-inch system, Nissan labels the right bracket 12 and the left 13. Metra shows the four-clip panel in Figure A and the hidden lower fasteners in Figure B. Confirm release points on your car.",[["Nissan dash",car+"body--dashboard"],metra,man]],
 ["Battery and resets","art/plate-minus.svg","park minus off reconnect","Confirm the terminal markings on your car. Nissan’s accessory guides give different torque values. Before disconnecting or reconnecting, obtain the matching Nissan service procedure for the terminal, both waits, torque and window reset. Never select a torque from this sketch.",[man,["Nissan service information","https://www.nissan-techinfo.com/"],["Power window service","https://collision.nissanusa.com/nissan-position-statement-power-window-service-2016.pdf"]]],
 ["Radio, USB and antenna","art/plate-mount.svg","plugs main antenna usb","The shapes illustrate connector types. Confirm both ends against the actual labels and vendor wiring diagram. Wired data at both factory front USB ports is unconfirmed. Verify the harness, decoder and antenna adapter. Do not connect anything by shape alone.",[["Joying rear panel",rear(10)],["Nissan radio parts",car+"electrical--antenna-and-radio"],radio,man]],
 ["Camera system","art/plate-avm.svg","avm label activation lens","The four labels describe camera views. They cannot identify the supplied leads, socket orientation or pin assignments. Obtain the exact harness diagram and reverse signal instructions from Joying before connecting anything.",[cameras,radio,["Camera kit photo",av(3)],["Receiver processor diagram",rear(8)],["Vendor bench video","https://www.youtube.com/watch?v=lUZdvCqmFVs&t=255s"]]],
 ["Front camera","art/plate-front.svg","front length","The sketch identifies clearance concerns around the radar, grille shutters and hood latch. It gives no sensor boundary, mounting point or firewall passage. Leave the bumper and firewall intact until a vehicle-specific procedure and route are confirmed.",[["Grille assembly",car+"body--grille-and-components"],["Front bumper",car+"body--bumper-and-components-front"],man]],
 ["Rear camera and trunk","art/plate-rear.svg","rear reverse mounted","Preserve the Nissan camera and wiring for restoration. Use the new kit’s rear camera for Reverse. The hinge and loop illustrate lid movement only. Nissan identifies the liner and hardware. Confirm the trim release procedure and protected cable path on your car before removing trim or routing a lead.",[["Trunk lid",car+"body--trunk-lid-and-compartment"],["Trunk lid liner","https://parts.nissanusa.com/parts/nissan-trunk-trim-panel-849669hb1a"],["Original camera","https://parts.nissanusa.com/parts/nissan-camera-284426ca0b"],man]],
 ["Doors, sill and pillar","art/plate-boot.svg","door boot","The bellows sketch shows how a door moves. Confirm the connector, glass travel, impact sensors and airbag locations on your car. Obtain the matching Nissan procedure and an approved wire passage before opening trim. No path through the plug is established.",[["Front door trim",car+"body--interior-trim-front-door"],man,["Sill illustration · pp. 6–7",tech+"X/S/1XS39.PDF#page=6"],["Pillar illustration · p. 9",tech+"W/X/1WX32.PDF#page=9"]]],
 ["Mirror and side camera","art/plate-mirror.svg","mirror fix permanent","Nissan lists different mirror assemblies with and without a factory camera. The camera is drawn separately. Do not copy a hole position from this sketch or another mirror. Confirm the actual housing, template, mounting depth and internal clearance first.",[["SR mirror assembly",car+"body--outside-mirrors"],cameras,man]],
 ["Tools and restoration","art/plate-tools.svg","tool-socket tool-bits tool-torque tool-safegear tool-measurekit tool-holdtools restore","A socket size identifies the fastener head. Only the matching service procedure can give you the tightening value. Keep original parts in labeled groups and use your own photos to check reassembly.",[man]]
 ];
 const text=value=>String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
 const page=(title,body)=>'<section class="diagramPages"><h1>'+text(title)+'</h1>'+body+'</section>';
 const links=rows=>'<div class="diagramSources">'+rows.map(([label,url])=>'<a href="'+text(url)+'" rel="noreferrer">'+text(label)+'</a>').join('')+'</div>';
 const number=i=>String(i+1).padStart(2,'0');
 const kind=i=>i<3?'Dimensions':i===3?'Control drawing':'Schematic';
 const picture=(src,i,thumb=false)=>{
  const size=i===0?[1000,780]:i<3?[1000,730]:i===3?[1100,1220]:[1200,900];
  return '<img src="'+src+'" width="'+size[0]+'" height="'+size[1]+'" loading="'+(thumb&&i>3?'lazy':'eager')+'" alt="'+(thumb?'':text(info[i][0]))+'">';
 };
 if(topic==='pdf')return page('PDFs and downloads',
  '<div class="diagramPanel diagramFiles">'+
  '<a class="diagramFile" href="Altima-Joying-Installation.pdf"><strong>Printable installation guide</strong><span>Open the guide, checklists and blank worksheets.</span></a>'+
  '<a class="diagramFile" href="Altima-Joying-Installation.pdf#page=71"><strong>Printable model views</strong><span>Open the visual atlas on page 71. Use the pictures for orientation only.</span></a>'+
  '<a class="diagramFile" href="Paper-Screen.pdf"><strong>Letter-size paper screen test</strong><span>Print at 100% and check both scale bars. This outline checks reach and visibility only.</span></a>'+
  '<div class="masterPack"><button class="saveMaster" type="button" data-book="large">Prepare the large-print PDF</button><span class="saveStatus" role="status">Read each step on a tall page with larger text.</span></div>'+
  '<div class="masterPack"><button class="saveMaster" type="button">Prepare the full 4K PDF</button><span class="saveStatus" role="status">Includes the drawings, worksheets and full-size model illustrations.</span></div>'+
  '<a class="diagramFile" href="#animations"><strong>Current visual lessons</strong><span>Check what the sources confirm before working on the car.</span></a>'+
  '</div>');
 if(topic==='car')return page('Vehicle details',
  '<div class="diagramPanel"><h2>Vehicle configuration</h2><p>2025 Nissan Altima SR · 2.5 L · AWD sedan. This guide shows the 8-inch system with standard audio. Confirm the equipment before ordering the harness.</p>'+
  '<p>Use your own VIN to check Nissan’s current recalls and service campaigns before ordering.</p>'+
  links([['Recheck recalls before installation','https://www.nissanusa.com/owners/recalls-vin.html'],man,['Factory sensors for front and doors',car+'electrical--sensors']])+'</div>');
 if(/^(?:[1-9]|1[0-2])$/.test(topic)){
  const i=Number(topic)-1,[title,src,ids,note,refs]=info[i];
  const demos=ids.split(' ').map(id=>'<a href="#demo/'+id+'">'+text(byId.get(id).title)+'</a>').join('');
  const limit=['Body dimensions','Bare components only','Pattern example only','Control layout','Terminal example only','Connector examples only','Harness example only','Clearance example only','Lid movement only','Door movement only','Separate parts only','Tool examples'][i];
  return page(title,'<article class="diagramPanel diagramDetail">'+
   '<a class="diagramZoom" href="#zoom/'+encodeURIComponent(src)+'" aria-label="Enlarge '+text(title)+'. '+text(limit)+'"><span>'+text(limit)+'</span>'+picture(src,i)+'<span>Enlarge '+(i<4?'drawing':'schematic')+'</span></a>'+
   '<div class="diagramNotes"><p>'+text(note)+'</p>'+
   (i<3?'<a class="diagramPng" download href="'+src.replace('.svg','.png')+'">Download 4K PNG</a>':'')+
   (refs.length?'<h2>Source material</h2>'+links(refs):'')+
   '<h2>Related demonstrations</h2><nav class="diagramDemos" aria-label="Related demonstrations">'+demos+'</nav></div></article>');
 }
 return page('Diagrams and PDFs',
  '<nav class="diagramShortcuts" aria-label="Resources"><a href="#drawings/pdf">PDFs and downloads</a><a href="#drawings/car">Vehicle details</a></nav>'+
  '<nav class="diagramList" aria-label="Diagram topics">'+info.map(([title,src],i)=>
   '<a href="#drawings/'+(i+1)+'">'+picture(src,i,true)+'<span><small>'+number(i)+' · '+kind(i)+'</small><strong>'+text(title)+'</strong></span></a>'
  ).join('')+'</nav>');
}

let preparedManual=null;
async function prepareManual(btn){
 const large=btn.dataset.book==="large", book=large?"large":"manual";
 if(!preparedManual)preparedManual={manual:null,large:null};
 const wrap=btn.parentElement, label=wrap.querySelector('.saveStatus');
 const ready=({url,bytes})=>{
   const a=document.createElement("a");
   a.href=url;a.className="saveMaster";a.rel="noopener";
   a.textContent=large?"Save the large-print PDF":"Save the full 4K PDF";
   a.download=large?"Altima-Large-Print.pdf":"Altima-Joying-4K.pdf";
   btn.replaceWith(a);label.textContent="Verified and ready to save. "+(bytes/1000000).toFixed(1)+" MB.";
 };
 btn.disabled=true;btn.textContent="Preparing PDF…";
 const get=async url=>{const r=await fetch(url);if(!r.ok)throw Error("Unavailable");return r};
 async function assemble(){
  const index=await (await get(book+"-index.json")).json();
  if(![51,52].includes(index.pages.length))throw Error("Incomplete index");
  const data=new Uint8Array(await (await get(book+"-pages.bin")).arrayBuffer());
  const views=Array(index.pages.length);let next=0,done=0;
  async function load(){
   while(next<views.length){
    const i=next++, n=index.pages[i][1];
    if(!/^[a-z-]+\.jpg$/.test(n))throw Error("Unknown model");
    const file=await (await get("posters/"+n)).arrayBuffer();
    views[i]=new Uint8Array(file);
    if(btn.isConnected)label.textContent="Loaded "+(++done)+" of "+views.length+" illustrations.";
   }
  }
  await Promise.all(Array.from({length:5},load));
  let cursor=0;const parts=[];
  for(const [i,[end]] of index.pages.entries()){
    if(!Number.isSafeInteger(end)||end<cursor||end>data.length)throw Error("Invalid image offset");
    parts.push(data.subarray(cursor,end),views[i]);cursor=end;
  }
  const blob=new Blob([...parts,data.subarray(cursor)],{type:'application/pdf'});
  if(blob.size!==index.size)throw Error('Incomplete');
  const digest=await crypto.subtle.digest("SHA-256",await blob.arrayBuffer());
  if(Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('')!==index.sha256)throw Error('Mismatch');
  return {url:URL.createObjectURL(blob),bytes:blob.size};
 }
 // A second button can share a pending request when the reader changes pages.
 const request=preparedManual[book]||(preparedManual[book]=assemble());
 try{
  ready(await request);
 }catch{
   if(preparedManual[book]===request)preparedManual[book]=null;
   label.textContent="Could not verify every page. Check your connection or use the print PDF.";
   btn.disabled=false;btn.textContent="Try again";
 }
}
document.addEventListener('click',e=>{const btn=e.target.closest('button.saveMaster');if(btn)prepareManual(btn)});
