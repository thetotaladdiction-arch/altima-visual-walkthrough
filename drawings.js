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
 const info=[
 ["Vehicle size","sr-dimensions.svg","plan dimensions","Nissan’s U.S. SR AWD dimensions match the model to the nearest millimeter. Check mirror span and open-door clearance separately. The actual car and app determine your measurement endpoints.",[["Factory dimensions",nn+528],["VIN decoder","https://vpic.nhtsa.dot.gov/decoder/"]]],
 ["Display and case","joying-dimensions.svg","size mount trial","The 310 × 192 mm outer face and 166 × 50 × 94 mm box share a scale here. Ask for bracket offset, mounting points and installed depth with all cables connected.",[["Joying drawing",rear(19)],["Cooling fan",rear(9)]]],
 ["Calibration print","target-dimensions.svg","mats corners seams","Joying accepted the proposed drawing. The supplier’s photos show different patterns. Confirm the print, count, positions and app profile before buying. The vehicle-to-mat gap in the animation is illustrative.",[["Long target drawing",mat(12627)],["Other photo",mat(12625)]]],
 ["Factory dash and brackets","art/dash.svg","look cover screws","Match these controls on the parked car. For the 8-inch layout, compare right bracket 12 and left bracket 13 in Nissan’s diagram. Metra Figure B locates the hidden pair. The animated tray shows the count.",[["Nissan dash",car+"body--dashboard"],metra]],
 ["Battery and resets","art/plate-minus.svg","park minus off reconnect","Nissan’s two accessory guides agree on both waits. They give different clamp torques. Obtain the matching procedure in SM25EA0L34 before disconnecting. Save the PWC window reset procedure too.",[["Battery picture · p. 6",tech+"W/X/1WX32.PDF#page=6"],["Recorder · p. 20",tech+"W/X/1WX32.PDF#page=20"],["USB · p. 8",tech+"X/K/1XK39.PDF#page=8"]]],
 ["Radio, USB and antenna","art/plate-mount.svg","plugs main antenna usb","Compare the panel from behind. Check the printed socket labels on your receiver. The factory diagram identifies cable variants. The exact harness, decoder, USB retention and antenna adapter still need confirmation.",[["Joying rear panel and AVM360 socket",rear(10)],["Nissan radio parts",car+"electrical--antenna-and-radio"]]],
 ["Camera system","art/plate-avm.svg","avm label activation lens","Follow the four labeled branches to the 12-position AVM360 connection. Confirm the harness and reverse signal with Joying. The public drawing does not establish a pin assignment.",[["Camera kit photo",av(3)],["Receiver processor diagram",rear(8)],["Vendor bench video","https://www.youtube.com/watch?v=lUZdvCqmFVs&t=255s"]]],
 ["Front camera","art/plate-front.svg","front length","Locate the radar, shutters, radiator and hood latch first. No location in the model authorizes a hole. A clear path through the firewall needs inspection on the car.",[["Grille assembly",car+"body--grille-and-components"]]],
 ["Rear camera and trunk","art/plate-rear.svg","rear reverse mounted","Keep the original camera. Nissan’s trunk diagram shows emergency release parts 10–12, hinge 13, torsion hardware 19–21 and switch 24. Check both open and closed positions.",[["Trunk lid",car+"body--trunk-lid-and-compartment"],["Original camera","https://parts.nissanusa.com/parts/nissan-camera-284426ca0b"]]],
 ["Doors, sill and pillar","art/plate-boot.svg","door boot","Sill illustrations identify trim only. Find the side impact sensors, door connector, moving glass and curtain airbag. No complete cable route is established by these drawings.",[["Sill · pp. 6–7",tech+"X/S/1XS39.PDF#page=6"],["Pillar · p. 9",tech+"W/X/1WX32.PDF#page=9"]]],
 ["Mirror and camera seat","art/plate-mirror.svg","mirror fix permanent","The Nissan parts diagram shows the glass, actuator, optional camera and blind spot lamp. Check the inside of both housings. Only the supplied camera’s drawing and measured components can establish the cutout and clamping depth.",[["SR mirror assembly",car+"body--outside-mirrors"]]],
 ["Tools and restoration","art/plate-tools.svg","tool-socket tool-bits tool-torque tool-safegear tool-measurekit tool-holdtools restore","Each demonstration has a tool list with timing, location and purpose. A socket size identifies the head only. Look up the torque for each fastener. Retain all original parts in labeled groups.",[]]
 ];
 const text=value=>String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
 const page=(title,body)=>'<section class="diagramPages"><h1>'+text(title)+'</h1>'+body+'</section>';
 const links=rows=>'<div class="diagramSources">'+rows.map(([label,url])=>'<a href="'+text(url)+'" rel="noreferrer">'+text(label)+'</a>').join('')+'</div>';
 const number=i=>String(i+1).padStart(2,'0');
 const kind=i=>i<3?'Dimensions':i===3?'Control drawing':'Illustration';
 const picture=(src,i,thumb=false)=>{
  const size=i===0?[1000,780]:i<3?[1000,730]:i===3?[1100,1220]:[1200,900];
  return '<img src="'+src+'" width="'+size[0]+'" height="'+size[1]+'" loading="'+(thumb&&i>3?'lazy':'eager')+'" alt="'+(thumb?'':text(info[i][0]))+'">';
 };
 if(topic==='pdf')return page('PDFs and downloads',
  '<div class="diagramPanel diagramFiles">'+
  '<a class="diagramFile" href="Altima-Joying-Installation.pdf#page=71"><strong>Printable model views</strong><span>Open the installation guide at page 71</span></a>'+
  '<a class="diagramFile" href="Paper-Screen.pdf"><strong>Letter-size paper screen test</strong><span>Only this preview prints at actual size. Print at 100% and check both scale bars.</span></a>'+
  '<div class="masterPack"><button class="saveMaster" type="button" data-book="large">Prepare the large-print PDF</button><span class="saveStatus" role="status">One tall page per step, with bigger text and 51 full-size pictures.</span></div>'+
  '<div class="masterPack"><button class="saveMaster" type="button">Prepare the full 4K PDF</button><span class="saveStatus" role="status">Includes the drawings, worksheets and all 51 full-size model illustrations.</span></div></div>');
 if(topic==='car')return page('Vehicle details',
  '<div class="diagramPanel"><h2>Vehicle configuration</h2><p>2025 Nissan Altima SR · 2.5 L · AWD sedan. This guide shows the 8-inch system with standard audio. Confirm the equipment before ordering the harness.</p>'+
  '<p>Use your own VIN to check Nissan’s current recalls and service campaigns before ordering.</p>'+
  links([['Recheck recalls before installation','https://www.nissanusa.com/owners/recalls-vin.html'],man,['Factory sensors for front and doors',car+'electrical--sensors']])+'</div>');
 if(/^(?:[1-9]|1[0-2])$/.test(topic)){
  const i=Number(topic)-1,[title,src,ids,note,refs]=info[i];
  const demos=ids.split(' ').map(id=>'<a href="#demo/'+id+'">'+text(byId.get(id).title)+'</a>').join('');
  return page(title,'<article class="diagramPanel diagramDetail">'+
   '<a class="diagramZoom" href="#zoom/'+encodeURIComponent(src)+'" aria-label="Enlarge '+text(title)+'">'+picture(src,i)+'<span>Enlarge '+(i<3?'drawing':i===3?'drawing':'illustration')+'</span></a>'+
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
