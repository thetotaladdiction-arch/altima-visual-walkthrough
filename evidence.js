/* Evidence on the published guide. A source identifies a part or procedure;
   it does not validate the drawn geometry, connector pinout or fitted system. */
const altimaEvidence=(()=>{
 const nissan=['2025 Nissan Altima owner manual','https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf'];
 const rearManual=['Nissan rear-camera diagram and operation, PDF page 227','https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=227'];
 const usbVideo=['Nissan 2025 Altima USB ports video','https://www.youtube.com/watch?v=_IL6WSR1UJE'];
 const sonarVideo=['Nissan 2025 Altima rear-sonar video','https://www.youtube.com/watch?v=NWoyXH5N8Zg'];
 const service=['Nissan factory service information','https://www.nissan-techinfo.com/'];
 const dash=['Nissan 2025 SR instrument-panel diagram','https://parts.nissanusa.com/v-2025-nissan-altima--sr--2-5l-l4-gas/body--instrument-panel'];
 const door=['Nissan 2025 SR front-door parts diagram','https://parts.nissanusa.com/v-2025-nissan-altima--sr--2-5l-l4-gas/body--interior-trim-front-door'];
 const bumper=['Nissan 2025 SR front bumper parts','https://parts.nissanusa.com/v-2025-nissan-altima--sr--2-5l-l4-gas/body--bumper-and-components-front'];
 const deckTrim=['Nissan trunk-lid trim 84966-9HB1A','https://parts.nissanusa.com/parts/nissan-trunk-trim-panel-849669hb1a'];
 const deckClips=['Nissan 2025 SR trunk-lid hardware diagram','https://parts.nissanusa.com/v-2025-nissan-altima--sr--2-5l-l4-gas/body--hardware-fasteners-and-fittings?assembly=15'];
 const mirror=['Nissan 2025 SR outside-mirror variants','https://parts.nissanusa.com/v-2025-nissan-altima--sr--2-5l-l4-gas/body--outside-mirrors'];
 const radio=['Joying JY-UTS23N12 product reference','https://www.joyingauto.com/13-3-inch-qualcomm-android-car-radio-with-coaxial-output-and-96khz-24bit-audio.html'];
 const camera=['Joying four-camera kit and connection reference','https://www.joyingauto.com/a-complete-set-of-360-camera-with-4pcs-monitors-1080p-sony-imx307-sensor.html'];
 const mat=['SMARTY Trend L-023 variants','https://smarty-trend.com/en/calibration-cloth-for-installing-the-360-surround-view-system'];
 const metra=['Metra instructions, Figures A and B','https://metraonline.nyc3.digitaloceanspaces.com/system-assets/485be005b594047a9a6ad2b7e1ad47cfe5f274557e4276e8c61a9843c78dbc6e.pdf#page=2'];
 const rules={};
 const put=(ids,label,detail,links=[],hold=false)=>ids.split(' ').forEach(id=>{
  if(rules[id])throw Error('Duplicate evidence step '+id);
  rules[id]={label,detail,links,hold};
 });
 put('look','Factory layout reference','Compare the visible controls to your parked car. Any separated layers are for viewing only, not for removal.',[nissan,dash]);
 put('baseline','Factory checks: actual Nissan references','Use the factory screen, instrument cluster and front USB ports in your parked car. The rear image and parking-sensor alerts are separate checks. Do not use anyone as a target.',[rearManual,usbVideo,sonarVideo]);
 put('plan tools records','Preparation example','This is a workspace and tool example, not a vehicle disassembly sequence.',[service]);
 put('size','Paper outline only','Check reach and visibility with the car parked. The outline does not show the bracket, actual depth or approved mounting points.',[radio]);
 put('layout','Parts checklist','Match the actual box labels and part numbers. Equipment in this illustration does not prove what will ship.',[radio,camera]);
 put('computer','Control-mapping example','Record what each factory control does first. The decoder model and behavior are not confirmed for your car.',[nissan,service]);
 put('kit mount trial','Bench reference only','Joying showed the screen and trim on a workbench. In-car fit, attachment, cable clearance and access to the vents and hazard switch are not verified.',[radio,dash]);
 put('park minus','Parked preparation','Use the exact Nissan service instructions for window position, battery identification and wait times. The illustration is not a timer.',[service,nissan]);
 put('off reconnect','Exact battery procedure needed','Use the battery terminal, wait times and torque specified in the matching Nissan service procedure. A generic clamp drawing is not a guide.',[service],true);
 put('cover','Metra Figure A reference','Use the Metra drawing for the four-clip cover behind the stock 8-inch screen. The 3D view does not locate exact pry points.',[metra,dash]);
 put('screws','Metra Figure B reference','Metra documents four 10 mm fasteners, two on each side. Confirm each on your car; the 3D model does not establish location tolerance or torque.',[metra,dash]);
 put('plugs main antenna','Exact connector reference needed','Match the actual connectors and vendor wiring diagram. No pin, latch, adapter or cable route is identified by this guide.',[service,radio],true);
 put('usb','Visible ports only','Front USB-A and USB-C are shown for identification. Retained USB data and the replacement microphone require a working test.',[nissan,radio]);
 put('avm label','Exact camera harness needed','The vendor lists a 12-pin input on supported radios and a four-camera kit. Do not identify sockets, connector orientation or cable labels from a generic picture.',[camera,radio],true);
 put('function activation lens reverse mounted checkdrive','Simulated screen or test view','Use the actual screen while parked. The illustration does not prove menu labels, automatic reverse, rear alerts, sound or a successful camera test.',[nissan,radio,camera]);
 put('length','Measurement example','Measure the protected route and connector clearance on your car. The illustrated lines are not usable cable routes.',[service,camera]);
 put('front','Front camera mounting and wire route not verified','Nissan identifies the front bumper parts. Neither the diagram nor the camera listing shows an approved Joying mounting point or cable path on this car.',[bumper,service,camera],true);
 put('rear','Trunk-lid trim identified; rear camera route not verified','Nissan lists the factory deck-lid liner and trunk hardware. Those drawings do not show the clip-release order or a safe route for the new camera cable.',[deckTrim,deckClips,service,camera],true);
 put('door boot','Exact door procedure needed','Use a matching 2025 service procedure and approved wire passage. The parts diagram identifies assemblies; it does not establish release points or a path through the connector.',[door,service],true);
 put('mirror permanent','Exact mount and template needed','The stock non-camera mirrors and factory camera variants are different. Do not drill, cut or copy a hole position without the actual mount, template and confirmed clearance.',[mirror,service,camera],true);
 put('fix','Temporary-position example','Camera positions are only examples. Use approved temporary fixtures and check the actual views before committing to a mount.',[camera,service]);
 put('close restore','Exact reassembly procedure needed','Use the matching service procedure, your own baseline records and verified fasteners. The model cannot identify what to reconnect or how to set torque.',[service,dash],true);
 put('space mats dimensions corners seams','Exact calibration instructions needed','The mat listing shows the available sizes. It does not establish where to place them, which corners to select, or which measurements to enter in the Joying app. Use the instructions for the exact firmware and camera kit, not the illustrated measurements.',[camera,mat],true);
 put('fault','Troubleshooting concept','Use the last known working state. A schematic picture is not a diagnosis or wiring map.',[service]);
 put('tool-socket tool-bits tool-torque tool-safegear tool-measurekit tool-holdtools','Tool demonstration','Confirm the actual tool and the manufacturer instruction before using it on your car.');
 function get(id){return rules[id]||{label:'Unverified reference',detail:'Compare with the manufacturer procedure before working.',links:[],hold:true}}
 function card(id,replaceModel=false){
  const data=get(id),wrap=document.createElement('aside');
  wrap.className=replaceModel?'evidenceHold':'evidenceNote';
  wrap.setAttribute('aria-label','What this demonstration verifies');
  const title=document.createElement('strong');title.textContent=data.label;
  const body=document.createElement('p');body.textContent=data.detail;
  wrap.append(title,body);
  if(data.links.length){
   const list=document.createElement('ul');
   const refs=replaceModel||id==='baseline'?data.links:data.links.slice(0,1);
   for(const [label,href] of refs){
    const row=document.createElement('li'),link=document.createElement('a');
    link.textContent=label;link.href=href;link.target='_blank';link.rel='noopener noreferrer';row.append(link);list.append(row);
   }
   wrap.append(list);
  }
  return wrap;
 }
 return {get,card,ids:Object.keys(rules)};
})();
