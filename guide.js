function altimaSymbol(name) {
  const accent = 'stroke="var(--accent,#d24638)"';
  const symbols = {
    prep: `<path d="M7 6.5h18v21H7zM12 4h8v5h-8zM12 21h8"/><path ${accent} d="m11.5 14.7 3 3 5.9-6"/>`,
    steps: `<path d="M13 8h14M13 16h14M13 24h14"/><path ${accent} d="M5 8h2M5 16h2M5 24h2"/>`,
    drawings: `<path d="M11 9l7-4 7 4v8l-7 4-7-4zM11 9l7 4 7-4M18 13v8"/>
      <path ${accent} d="M6 9v8M4 9h4M4 17h4M11 26h14M11 24v4M25 24v4"/>`,
    compare: `<rect x="4.5" y="7" width="23" height="18" rx="2"/>
      <path d="M16 7v18M20 16h3.5"/>
      <path ${accent} d="m8.5 16 1.7 1.8 2.4-3.6"/>`,
    gear: `<path d="M25.5 5a6.8 6.8 0 0 0-8.8 8.6L5.8 24.5a2.3 2.3 0 0 0 3.3 3.3L20 16.9a6.8 6.8 0 0 0 8-8.8l-4.5 4.5-2.5-2.5z"/>
      <path ${accent} d="m8.5 25 2.6-2.6"/>`,
    art: `<rect x="4.5" y="6" width="23" height="20" rx="2.2"/>
      <rect x="8" y="9.5" width="16" height="8.5" rx="1"/>
      <circle ${accent} cx="9.5" cy="22" r="1.25"/>
      <circle cx="22.5" cy="22" r="1.25"/>`,
    details: `<path d="M8 4.5h10.5L24 10v17.5H8zM18.5 4.5V10H24M12 18h8m-8 4h6"/>
      <path ${accent} d="M12 14h8"/>`,
    prefs: `<path d="M5 12.5h4l6.5-5.3v17.6L9 19.5H5zM20 12a5.7 5.7 0 0 1 0 8"/>
      <path ${accent} d="M23.4 8.8a10.2 10.2 0 0 1 0 14.4"/>`,
    toolbox: `<rect x="4.5" y="11" width="23" height="15" rx="2"/>
      <path d="M12 11V8a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3M4.5 17h9m5 0h9"/>
      <rect ${accent} x="13.5" y="15.5" width="5" height="4" rx=".7"/>`,
    parts: `<path d="M12 11H7v10h5a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2zM7 16H4m20-5h-3v10h3l2-2v-6zM26 16h1a2 2 0 0 0 2-2v-3"/>
      <path ${accent} d="M14 14h3m-3 4h3"/>`,
    ready: `<path ${accent} d="m5 8 2 2 3.5-4m-5.5 10 2 2 3.5-4m-5.5 10 2 2 3.5-4"/>
      <path d="M15 8.5h12m-12 8h12m-12 8h8"/>`,
    animations: `<path d="m5 10 11-5 11 5-11 5zM5 21l11 5 11-5"/>
      <path ${accent} d="m5 15.5 11 5 11-5"/>`,
    fault: `<path d="M14.6 5.5a1.6 1.6 0 0 1 2.8 0l10 18a1.6 1.6 0 0 1-1.4 2.4H6a1.6 1.6 0 0 1-1.4-2.4z"/>
      <path ${accent} d="M16 12v5.5m0 3.7v.2"/>`,
    home: `<path d="m6 14 2.8-5a2 2 0 0 1 1.7-1h11a2 2 0 0 1 1.7 1l2.8 5m-20 0-2 2.6V23h4m18-9 2 2.6V23h-4M6 14l5.5 1.8 1 3.7a1 1 0 0 0 1 .7h5a1 1 0 0 0 1-.7l1-3.7L26 14M11.5 15.8h9M8 23h16"/>
      <path ${accent} d="m6.4 17.5 3.2.9m12.8 0 3.2-.9"/>`,
  };

  if (!Object.hasOwn(symbols, name)) return '';

  return `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${symbols[name]}</svg>`;
}

(() => {
"use strict";
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,k=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[k]));
const all=guide.flatMap(ch=>ch.steps), steps=all.filter(s=>s.gate>=0), recovery=all.filter(s=>s.gate<0), pages=[...all,...tools];
for(const page of pages){
 const evidence=altimaEvidence.get(page.id);
 if(evidence.hold&&evidence.copy){
  page.caption=evidence.copy[0];page.actions=evidence.copy.slice(1,4);
  page.check=evidence.copy[4];page.tip=evidence.detail;page.stop=true;
 }
}
const prepSteps=steps.slice(0,12),installSteps=steps.slice(12);
// Stable scene IDs retain bookmarks, verified text, evidence and model poses.
// Installation navigation only targets complete jobs. Prep and recovery stay separate.
const jobs=[
 ['Remove the factory radio','Trim cover, four screws and plugs','cover screws plugs'],
 ['Fit the new screen','Frame, support and sightlines','mount trial'],
 ['Match the radio connections','Harness, antenna, USB and microphone','main antenna usb'],
 ['Label the camera leads','360° input and all four cables','avm label'],
 ['Test the radio and controls','Power, audio and steering buttons','reconnect function'],
 ['Test all four cameras','Activation, views and automatic Reverse','activation lens reverse'],
 ['Measure cable reach','Cable lengths, front grille and trunk','length front rear'],
 ['Check the mirrors and camera views','Door seals, mirror clearance and temporary views','door boot mirror fix'],
 ['Refit and check the trim','Mounts, screen, doors and trunk','permanent close mounted'],
 ['Calibrate the cameras','Cloths, measurements, targets and image seams','space mats dimensions corners seams'],
 ['Run the final parked checks','Warnings, controls and rear visibility','checkdrive']
].map(([title,summary,keys],i)=>({title,summary,ids:keys.split(' '),number:i+1}));
if(jobs.flatMap(j=>j.ids).join()!==installSteps.map(s=>s.id).join())throw Error('Installation scenes are out of order');
const jobStarts=jobs.map(j=>installSteps.find(s=>s.id===j.ids[0]));
for(const job of jobs)for(const id of job.ids){
 const scene=installSteps.find(s=>s.id===id);
 scene.tag='Step '+job.number;
 scene.job=job;
}
const checkable=steps.filter(s=>!altimaEvidence.get(s.id).hold);
const byId=new Map(pages.map(s=>[s.id,s])), groups=[...guide,{name:"Tool tray",steps:tools}];
const key="altimaSolo_2", state={done:[],proof:{},fields:{},voice:"",last:"look"};
let refFrom="",stored=true,current=null,audioRun=0,returnId="",interrupted=false;
try{
 const old=JSON.parse(localStorage.getItem(key)||'null');
 if(old) Object.assign(state,old);
 else {const oldPlace=JSON.parse(localStorage.getItem("altimaWalk_1")||'{}').last;if(steps.some(s=>s.id===oldPlace))state.last=oldPlace;}
}catch{stored=false}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(state));}catch{stored=false} };
const progress=()=>stored?"Saved in this browser on this device.":"Temporary only. Use the PDF to keep your notes.";
// Keep old evidence, but require fresh confirmation after a prerequisite changes.
state.review=state.review||{};
if(!state.reviewVersion&&state.proof["2-1"]){
 for(const k of Object.keys(state.proof))if(k[0]>="2"&&state.proof[k])state.review[k]=true;
}
// A saved factory-camera check cannot establish the new kit's Reverse behavior.
if((state.reviewVersion||0)<2){
 for(const k of Object.keys(state.proof))if((k==='0-1'||k[0]>='1')&&state.proof[k])state.review[k]=true;
 if(state.screenOnly){
  try{const p=JSON.parse(sessionStorage.getItem('altimaPlace14'));if(p?.id==='reverse')sessionStorage.removeItem('altimaPlace14')}catch{}
 }
 delete state.screenOnly;
 state.reviewVersion=2;
 save();
}
// Review saved wiring, mount and return assumptions after the supplier's USB update.
// Keep parked comparisons, notes, service records, saved routes and tool choices.
if((state.reviewVersion||0)<3){
 for(const k of Object.keys(state.proof)){
  if(state.proof[k] && (k==='0-0'||k==='0-1'||k==='0-3'||Number(k.split('-')[0])>0))state.review[k]=true;
 }
 state.reviewVersion=3;
 save();
}
const checked=k=>state.proof[k]===true&&!state.review[k];
const completed=i=>gates[i].items.every((_,j)=>checked(i+"-"+j));
const unmet=n=>gates.findIndex((g,i)=>i<n&&!completed(i));
const allowed=s=>s.gate<=0||unmet(s.gate)<0;
state.done=state.done.filter(id=>byId.has(id)&&!altimaEvidence.get(id).hold&&allowed(byId.get(id)));
const isStep=s=>steps.includes(s);
const itemHref=(id,title)=>'<a href="#'+id+'">'+esc(title)+'</a>';
const stepName=s=>isStep(s)?s.tag+" of "+(prepSteps.includes(s)?prepSteps.length:jobs.length):s.tag;
// A phase changes navigation only. Preserve canonical IDs, positions and all safety holds.
const phases={
 screen:{label:'Screen first',jobs:[0,1,2,'refit',4],checks:'screen-checks'},
 cameras:{label:'Four cameras',jobs:[3,5,6,7,8,9,10],checks:'camera-checks'}
};
const refitAudio={"lines":["Keep power isolated. Check the screen and the dashboard before restoring power.","Use the approved supports for the separate receiver and the screen. Stop if either can move.","Check the display cable and harness for trapped wires, sharp bends or blocked cooling space.","Match the original dash screws and clips to your record. Check that the hazard switch, passenger indicator and vents stay clear.","Stop for a missing clip or loose panel. Follow the exact tightening values and refit order. Never force the trim."],"times":[0.0,5.1765,10.5571,16.4859,24.257,31.7056]};
const refitProof={...altimaEvidence.get('close'),label:'Dashboard fit · confirm mounting',
 detail:'Use the exact support drawing for the screen and the separate receiver. Keep power isolated. Check the passenger airbag status light just above the hazard triangle between the vents on your car. The illustrated gap is for checking visibility. It gives no seating depth, bolt sequence, torque or cable route.',
 copy:refitAudio.lines,links:[['Nissan · dashboard parts','https://parts.nissanusa.com/v-2025-nissan-altima--sr--2-5l-l4-gas/body--dashboard?assembly=1'],['Metra · original 8-inch mounting points','https://metra-static.s3.amazonaws.com/documents/INST95-7637.pdf#page=2'],['Nissan service publications','https://www.nissan-techinfo.com/?tab=publications']]};
for(const [name,phase] of Object.entries(phases)){
 phase.jobs=phase.jobs.map((item,index)=>({
   ...(item==='refit'?{ids:['close'],title:'Check the dashboard fit',summary:'Supports, cable space, trim and controls'}:jobs[item]),
   number:index+1,phase:name,count:phase.jobs.length
 }));
 phase.map=new Map(phase.jobs.flatMap(job=>job.ids.map(id=>[id,job])));
}
function jobAt(path){
 const a=path.split('/');
 return a.length===2&&Object.hasOwn(phases,a[0])?phases[a[0]].map.get(a[1]):null;
}
function savedRoute(){
 const id=state.last,branch=state.phase+'/'+id;
 return jobAt(branch)?branch:id;
}
function scopedLesson(s,job){
 const page={...s,job,tag:'Step '+job.number};
 if(job.phase==='screen'&&s.id==='close')Object.assign(page,{
   refit:true,proof:refitProof,title:job.title,caption:refitAudio.lines[0],actions:refitAudio.lines.slice(1,4),check:refitAudio.lines[4],
   tip:refitProof.detail,use:'Your fastener record and the confirmed kit and Nissan instructions.',refs:refitProof.links,
   voice:refitAudio
 });
 return page;
}
const techLink='https://www.nissan-techinfo.com/?tab=publications';
const nissanPage=p=>manual+p;
const radioSheet='https://metra-static.s3.amazonaws.com/documents/INST95-7637.pdf';
const catalog='https://parts.nissanusa.com/v-2025-nissan-altima--sr--2-5l-l4-gas/';
const oemRadio='https://lemon-manuals.la/Nissan-Datsun/2025/Altima%20SR%2C%20AWD/Repair%20and%20Diagnosis/Electrical/Wiring%20Diagrams/System%20Wiring%20Diagrams/Radio/';
const headUnit='https://www.joyingauto.com/13-3-inch-qualcomm-android-car-radio-with-coaxial-output-and-96khz-24bit-audio.html';
const avKit='https://www.joyingauto.com/a-complete-set-of-360-camera-with-4pcs-monitors-1080p-sony-imx307-sensor.html';
function source51(url,name){return '<a rel="noreferrer" href="'+esc(url)+'">'+esc(name)+'</a>'}
function sheet51(title,body,links=[]){
 return '<details class="sheet51"><summary>'+esc(title)+'</summary><div>'+body+(links.length?'<nav aria-label="Sources">'+links.map(pair=>source51(...pair)).join('')+'</nav>':'')+'</div></details>';
}
function screenChecks(){
 return `<p class="intro51">Joying showed a bench fit only. The separate receiver still needs a secure mount. Joying says the factory front USB-A and USB-C ports can charge but will not transfer data after the swap.</p>
 <p class="pause51"><b>Keep the factory radio connected.</b> Wait for matching instructions from Nissan and Joying before touching the battery or trim.</p>
 `+sheet51('What to get from Joying',`<p>Request one itemized package for the US 2025 SR AWD, 8″ non-Bose. Verify the screen frame, metal receiver support, hardware, display cable clearance, harness, decoder and profile if needed, AM/FM adapter and USB adapter.</p><p>Joying offered a harness preview after ordering and before shipping. No part numbers or confirmation of a no-cut fit came with the reply. Get both connector views, drawings and steering button and alert details before payment. Skip extra Connects2 parts.</p><p>Opening and testing are allowed. Confirm powered trial and return conditions in writing. <a href="#parts">Read the buying checklist</a></p>`,[[headUnit,'Receiver specifications']])+
 sheet51('Power and tools before removal',`<p>Record settings and warnings while parked, then switch off. Have a plastic panel tool, 10 mm socket and ratchet, padded support, light, eye protection, labels and screw tray. No drill or cutter is specified for stock removal. Never cut to make an unverified kit fit.</p>
 <p>Get the 2025 power and restraint precautions first. Confirm the shutdown wait, negative clamp procedure, wait after isolation, reconnection torque and reset sequence. Accessory sheets differ on torque. Never use an accessory value for this job.</p><p>Never connect or disconnect with ignition ON. Preserve the negative cable current sensor. Keep tools away from airbag wiring.</p>`,[[nissanPage(456),'Ignition precautions'],[nissanPage(469),'Current sensor'],['https://www.nissan-techinfo.com/asistgc_1/USENG/diskdocs/1/V/Z/1VZ40.PDF#page=5','Accessory example only']])+
 sheet51('1 · Remove the original unit',`<p>After verified isolation and both waits, locate the cover between the screen and windshield. Metra documents four clips. Protect the thin edge next to the screen. The lower two of the four 10 mm-head screws sit behind angled brackets.</p><p>Support the unit before the last screw. Stop at cable tension. Record each plug and lock while supported. Get the matching lock release before unplugging. Never pull a wire or pry against the screen.</p>`,[[radioSheet+'#page=2','Metra figures A and B'],[catalog+'body--dashboard?assembly=1','Nissan center trim']])+
 sheet51('2 · Check the two supports',`<p>Match the screen frame and the separate radio chassis to the approved hardware. Compare the driver’s view, gauges, passenger airbag area, hazard button, vents, shifter and climate controls. A paper outline checks visibility only.</p><p>Nissan lists original brackets 28039-6CA0A on the left and 28038-6CA0A on the right. These identify the factory location. Do not order them as Joying supports.</p>`,[[catalog+'entertainment-and-telematics--brackets-flanges-and-hangers','Nissan brackets'],[headUnit,'Joying mounting notes']])+
 sheet51('3 · Match the harness and antenna',`<p>On the unpowered bench, compare keys and pin diagrams at each end. Check power, ground, speakers, steering controls, parking alerts, Reverse and the parking brake input against the exact decoder instructions.</p>
 <p>Factory diagrams 14–16 identify M131 and M132 at the radio, M133 for the front input module and separate antenna connections. These labels identify Nissan circuits only. They cannot tell you how to release a latch or which Joying wire to connect.</p>
 <p>Metra’s 8″ sheet lists 40-NI12. Its 2025 picker lists 40-NI13. Hold both until the vehicle plug, radio input and amplifier turn-on match. Use Joying GPS and a compatible or built-in microphone. Keep wires clear of airbags, pedals and moving trim.</p>`,[[oemRadio,'2025 SR AWD diagrams 14–16'],[radioSheet+'#page=1','8″ adapter list'],['https://www.metraonline.com/vehicle-fit-guide/2025/Nissan/Altima','2025 fit guide'],[catalog+'electrical--antenna-and-radio','Nissan antenna variants']])+
 sheet51('4 · Secure the dash before power',`<p>While isolated, match the retained clips and screws to your records and the kit hardware to its drawing. Check plug locks, switch connections, cooling space and the display lead. Stop for a gap, trapped wire or unsupported receiver. Use the confirmed refit order and torque. Leave the doors and trunk intact.</p>`,[[radioSheet+'#page=2','Original screw locations'],[techLink,'Nissan service procedures']])+
 sheet51('5 · Restore power and check in Park',`<p>Restore power only by the matching Nissan procedure. Check the cluster airbag lamp at ignition ON. It should light and go out after about seven seconds. If absent, flashing or still on, stop and arrange service. Check the passenger indicator separately.</p><p>Check the required window safety functions, then audio, AM/FM, phone, steering controls and alerts. Log each factory USB port separately from the direct receiver connection. Charging alone fails the data requirement. Compare shutdown with the factory baseline. Keep parked until the new rear view and all safety functions pass.</p>`,[[nissanPage(85),'Restraint warning'],[nissanPage(75),'Passenger indicator'],[nissanPage(179),'AUTO window recovery'],[nissanPage(167),'USB ports']])+
 sheet51('Where to look for free service pages',`<p>Ask a library for 2025 Altima SR AWD repair data. Check the 8″ non-Bose AV control unit, Cluster Lid C, connector views, battery and restraint precautions, fastener values and resets. ALLDATA lists 2025 Altima coverage. A local library may use another database with different coverage.</p>`,[['https://www.alldata.com/us/en/support/repair-collision/article/vehicle-data-publishing','ALLDATA coverage'],['https://www.everettpubliclibraries.org/books-and-more/online-resources/','Everett library databases'],[techLink,'Nissan manual index']]);
}
function cameraChecks(){
 return `<p class="intro51">Plan one native kit with four new cameras, harness and activation. Targets are separate. Joying recommends a local car audio shop and supplied no vehicle-specific mounting, wiring or calibration plan.</p>
 <p class="pause51"><b>Wait on mounting and wiring.</b> Get the exact kit diagram, approved mounting and sealing instructions, actual lead lengths and app profile before altering the car.</p>`+
 sheet51('1 · Identify the four leads',`<p>With power isolated, compare the delivered receiver to Joying’s drawing. Look for the white 12-pin AVM360 socket beside AR. Match the keys and labels on the supplied harness before connecting anything. Never assume a pin voltage or use the AR socket.</p><p>Label both ends by the car’s side as seated facing forward. Use front, new rear, left (driver) and right (passenger). Keep the original wiring intact for recovery. Measure protected paths before choosing extensions.</p>`,[[headUnit,'Receiver and 360° option'],[avKit,'12-pin kit requirements']])+
 sheet51('2 · Prove all four views while parked',`<p>Get the kit revision, app and activation from Joying. Joying’s automatic Reverse claim covers the original camera only. Confirm the trigger for the new rear channel. Never apply voltage to a guessed wire. Have all four channels available. Rear-only operation is unconfirmed.</p><p>Once the installation and power checks pass, use secure temporary fixtures. With the vehicle stationary, verify each channel using a distinct stationary marker. Check the direct views and orientation before trusting a stitched image. Keep everyone clear during gear checks.</p>`,[[avKit,'Kit activation'],[nissanPage(227),'Original Reverse behavior']])+
 sheet51('3 · Front grille and trunk lid',`<p><b>Front.</b> Keep the distance sensor and its entire sensing area clear. Nissan warns against accessories near the radar. Get Nissan guidance before bumper changes. An open grille slot is not an approved mount.</p><p><b>Rear.</b> Plan for the new kit camera. Check clearance around the plate lamps, latch and release. Verify a sealed passage and slack through full hinge travel. Protect corner radar and sonar. No drilling location or wire passage is verified.</p>`,[[nissanPage(387),'Front radar'],[catalog+'body--grille-and-components','SR grille'],[catalog+'body--hardware-fasteners-and-fittings?assembly=15','Trunk liner and clips'],[nissanPage(331),'Rear radar']])+
 sheet51('4 · Left and right mirrors',`<p>The SR catalog shows housings without surround cameras. SL camera brackets do not establish a mounting point here. Check both glass travel and housing fold clearance. Keep the blind-spot indicators functional.</p><p>Both front doors have side-impact protection. Never probe or disturb restraint wiring. A rubber boot may contain a connector. Get the exact passage, sensor precautions and shield reseal procedure. No puncturing or drilling.</p>`,[[catalog+'body--outside-mirrors','SR mirrors'],[nissanPage(219),'Glass adjustment and folding'],[nissanPage(82),'Restraint precautions'],[catalog+'body--doors?assembly=6','Door shields']])+
 sheet51('5 · Secure, seal and retest',`<p>Get the exact brackets, templates, weather seals and fastening specifications. Isolate power again using Nissan’s procedure before work. Verify cable strain relief, latch travel, window clearance, drains and the water shields. Stop for leaks, wire tension or damaged seals. Choose cutting tools only if an approved template calls for them.</p>`,[[nissanPage(447),'Drain openings'],[techLink,'Nissan service information']])+
 sheet51('6 · Calibrate the overhead view',`<p>Joying accepted L-023 in principle. Confirm the print, number of cloths, orientation, offsets, measurement endpoints, lens profile and firmware instructions first. Cloth dimensions alone cannot locate targets. Do not copy dimensions from the illustration.</p><p>Use the matched procedure on flat ground. Compare stationary markers across each seam and the direct views. Stop for missing, bent, mirrored or duplicated objects. This cannot calibrate Nissan safety sensors.</p>`,[['https://smarty-trend.com/en/calibration-cloth-for-installing-the-360-surround-view-system','Cloth options'],[avKit,'Kit scope']])+
 sheet51('7 · Check automatic Reverse',`<p>With the new rear camera securely installed, trunk closed, brakes secured and everyone clear, verify while stationary that selecting Reverse opens its live rear image without tapping an app. Repeat after a cold start and wake. Check orientation, coverage, delays, warnings and parking alerts separately.</p><p>Keep parked for a blank, delayed, frozen or manual-only feed, unsafe coverage or any safety fault. Correct it or arrange verified factory restoration.</p>`,[[nissanPage(227),'Nissan rear view baseline'],[nissanPage(425),'Rear sonar']]);
}
function phasePage(path){
 const isScreen=path.startsWith('screen'),key=isScreen?'screen':'cameras',phase=phases[key];
 const label=isScreen?'Screen first':'Four new cameras';
 const checks=path===phase.checks,end=path.endsWith('-end');
 const top='<div class="over51">Altima SR &nbsp; / &nbsp; '+(isScreen?'01 &nbsp; Receiver':'02 &nbsp; Surround view')+'</div>';
 const startLink=(link,text)=>'<a class="next51" href="#'+link+'">'+text+'<span aria-hidden="true">→</span></a>';
 const rows=phase.jobs.map((job,i)=>'<a href="#'+key+'/'+job.ids[0]+'" class="line51"><span>0'+(i+1)+'</span><div><b>'+esc(job.title)+'</b><small>'+esc(job.summary)+'</small></div><i aria-hidden="true"></i></a>').join('');
 const title=checks?'Before you start':end?isScreen?'Stop here in Park':'Final safety review':label;
 let content;
 if(checks){
  content=(isScreen?screenChecks():cameraChecks())+
   '<p class="also51">'+itemHref(isScreen?'prep':'ready',isScreen?'Preparation and baseline':'Full safety checklists')+(isScreen?' '+itemHref('proof0','Full build requirements'):'')+'</p>'+startLink(key,'View '+label.toLowerCase()+' steps');
 }else if(end){
  content='<p class="pause51"><b>Keep the car parked.</b> A completed preview cannot confirm safe operation. The new rear camera must show a clear, live view automatically in Reverse. Resolve any warning, loose mount or missing safety function before driving.</p>'+
   (isScreen?'<p>Leave the original setup intact until the documentation is ready. If the screen is installed first, complete the new camera system before driving or arrange verified factory restoration.</p>'+startLink('cameras','Plan the four cameras'):startLink('ready','Review all safety checks'))+
   '<p class="also51">'+itemHref('compare','Compare with baseline')+' '+itemHref('restore','Factory recovery')+'</p>';
 }else{
  content='<p class="intro51">'+(isScreen?'Follow the 13.3″ screen and receiver through a parked test. Door and trunk work comes later.':'Plan the front, new rear and both mirror cameras as one Joying kit. Verify all four direct views before calibration.')+'</p>'+
   '<a class="pause51" href="#'+phase.checks+'"><b>Before you start</b><span>'+(isScreen?'USB data will be lost at both factory ports per Joying. Keep the original unit connected.':'Joying recommends a local installer. Verify mounting, wiring and calibration before work.')+'</span><i aria-hidden="true"></i></a>'+
   '<nav aria-label="'+label+' steps">'+rows+'</nav><div class="also51">'+itemHref(isScreen?'cameras':'screen',isScreen?'Four cameras':'Screen first')+itemHref('steps','All 11 steps')+'</div>';
 }
 return '<div class="screen51">'+top+'<h1>'+title+'</h1>'+content+'</div>';
}
function chargePanel(){
 return '<section class="screen51 charge51">'+sheet51('Optional · Wireless phone charging',`<p><b>Keep the console.</b> Measure the flat recess below the climate controls. Allow room for your phone in its case, the cable plug and an approximately 82 × 82 × 17 mm pad. Check shifter clearance. Do not block the USB ports or controls.</p>
 <p>For a compatible magnetic phone, consider the Belkin WIA009 Qi2 pad (up to 15 W) and CCA004 USB-C PD car adapter. Use the car’s 12 V outlet beside the front ports. Leave the Joying data USB free. Check Nissan’s outlet precautions first.</p>
 <p>Secure the phone, pad and lead away from the shifter, pedals and airbag areas. If they can slide, use only while parked. Keep keys, coins and cards off the pad. This is a size and power match to check, not a tested tray fit.</p>
 <p><b>Factory alternative.</b> Nissan lists different upper consoles for SR AWD with and without Premium. The factory charger needs matching trim, wiring and configuration. No plug-in conversion is confirmed for the 8″ car.</p>`,[['https://www.belkin.com/p/magnetic-wireless-charging-pad-with-qi2-15w/P-WIA009.html','Qi2 charging pad'],['https://www.belkin.com/p/30w-usb-c-car-charger/CCA004btBK.html','30 W car adapter'],[nissanPage(171),'Nissan outlet precautions'],[catalog+'body--console?assembly=1','Nissan console parts']])+'</section>';
}

function backTo(){return byId.has(returnId)&&returnId!==current?.id?returnId:state.last||"look"}
const labels=["Warnings & side indicators","Front USB-A wired data","Front USB-C wired data","Steering buttons & calls","AM/FM, speakers & shutoff","Automatic live rear view","Windows, locks & mirrors","Hazards, handles & trunk","AUX input, if fitted","Rear sonar tone and displays","Camera guide lines, if fitted","Factory settings and SiriusXM","NissanConnect status, if fitted"];
function reference(s,url){
 if(!url.startsWith('#')||!byId.has(url.slice(1))||!isStep(byId.get(url.slice(1))))return url;
 const owner=refFrom||s.id;
 return url==="#"+owner?url:"#ref/"+owner+"/"+url.slice(1);
}
function radioScope(){
 const radio=['off','plugs','main','antenna','reconnect','close','restore'];
 const held=pages.filter(s=>altimaEvidence.get(s.id).hold&&!tools.includes(s));
 const relevant=held.filter(s=>radio.includes(s.id));
 const added=held.length-relevant.length;
 return `<aside class="radioReview" aria-label="Radio installation requirements">
 <p><strong>One screen and four new cameras</strong><br>Leave the radio installed. Joying reports no data on either factory front USB port. The original camera claim does not verify automatic Reverse on the new kit. Wait to pay. <a href="#parts">Review the seller’s answers</a></p>

 <details><summary>Open items · ${relevant.length} radio &amp; shared · ${added} camera</summary>
 <p>Tap an instruction to see the part or a documented check. A moving example can show how the part works while the installation still needs a service procedure.</p>
 <dl><dt>What Joying offered</dt><dd>A harness preview after ordering, before shipment. No part numbers were supplied. The bench demo shows the display in its frame, leaving the metal receiver mount unverified. Steering buttons and alerts still need a working check.</dd>
 <dt>Before paying</dt><dd>Match the frame, receiver support, cable clearance, adapter ID and wiring diagram to the 8-inch standard system. Confirm the new rear camera opens automatically in Reverse using the included camera harness. Require a tested solution for both front data ports, antenna power and controls. Confirm the modification and refund terms. Permission to test alone does not guarantee a refund.</dd>
 <dt>Free Nissan references</dt><dd>Six accessory guides describe a delay after shutdown with doors closed and another after battery isolation. The seven guides disagree on clamp torque. Do not use them as the radio service procedure.
 <br><a href="https://www.nissan-techinfo.com/asistgc_1/USENG/diskdocs/1/W/X/1WX32.PDF#page=6" rel="noreferrer">Recorder · p. 6, 20</a> · <a href="https://www.nissan-techinfo.com/asistgc_1/USENG/diskdocs/1/X/K/1XK39.PDF#page=5" rel="noreferrer">USB · p. 5, 8</a> · <a href="https://www.nissan-techinfo.com/asistgc_1/USENG/diskdocs/1/W/Z/1WZ6.PDF#page=24" rel="noreferrer">Virtual key · p. 24</a></dd>
 <dt>Before removal</dt><dd>Get Nissan’s 2025 Altima <b>SM25EA0L34</b> and wiring diagrams for the 8-inch non-Bose system. In GI and PG, check both waits and the negative clamp procedure and torque. In IP and AV, match the trim, radio brackets and fasteners. Check the actual connector faces, locks and wiring against the adapter drawing. Leave unknown plugs connected.</dd>
 <dt>Where to look</dt><dd><a href="https://www.nissan-techinfo.com/help" rel="noreferrer">Nissan TechInfo</a> offers one-day access. A library with <a href="https://www.alldata.com/us/en/support/repair-collision/article/vehicle-data-publishing" rel="noreferrer">ALLDATA Repair</a> may have the same pages. Confirm coverage before visiting. These sources cover the factory vehicle. Joying must identify the specific kit.</dd>
 <dt>Before restoring power</dt><dd>Get the reconnection and reset list for this car. Check window initialization, idle learning and climate settings. Compare the <a href="https://lemon-manuals.la/Nissan-Datsun/2024/Altima%20S/Repair%20and%20Diagnosis/Electrical/Motors%2C%20Switches%2C%20Relays/Power%20Supply%2C%20Ground%20And%20Circuit%20Elements/Basic%20Inspection/Power%20Supply%2C%20Ground%20Circuit%20Elements/Additional%20Service%20When%20Removing%20Battery%20Negative%20Terminal/After%20Work%20Procedure/" rel="noreferrer">2024 reset list</a> and confirm which items apply to your 2025. Keep the original unit, brackets and wiring for a return to stock.</dd></dl>
 <p>${relevant.map(s=>itemHref(s.id,({off:'Isolation',plugs:'Factory plugs',main:'Adapter',antenna:'Antenna',reconnect:'Reconnect',close:'Refit',restore:'Recovery'})[s.id])).join(' · ')}</p>
 <p>Use checklists 2–5 for the four cameras, cable routes, mounts and calibration.</p>
 <p><a href="https://www.nissan-techinfo.com/?tab=publications" rel="noreferrer">Nissan publications</a> · <a href="https://rts.i-car.com/crn-1934.html" rel="noreferrer">Find Nissan’s eWD</a></p>
 </details>
 <a class="radioJump" href="#compare">Radio checks before and after →</a>
 ${altimaRadioMap()}
 </aside>`;
}
function altimaRadioMap(){
 const base='https://lemon-manuals.la/Nissan-Datsun/2025/Altima%20SR%2C%20AWD/Repair%20and%20Diagnosis/Electrical/Wiring%20Diagrams/System%20Wiring%20Diagrams/Radio/';
 const ref=(url,label)=>'<a rel="noreferrer" href="'+url+'">'+label+'</a>';
 return `<details class="srCircuit">
 <summary>Restoration only · original 8-inch system</summary>
 <p>On the factory radio, <b>M131</b> tells the screen when to switch. <b>M132</b> handles camera power and video. This drawing documents the original system for comparison and restoration. Obtain the separate Joying diagram for the new rear camera.</p>
 <figure class="jyRear srSignal">
 <div class="jyMapPan" tabindex="0" aria-label="Scrollable diagram of the original rear camera circuits">
 <svg role="img" aria-label="Reverse reaches the factory radio on M131 terminal 8. The radio supplies the original trunk camera via M132 terminals 28 and 29. Video returns on 49 with shield 48." viewBox="0 0 360 268" style="aspect-ratio:360/268" xmlns="http://www.w3.org/2000/svg" fill="none" font-family="system-ui,sans-serif">
 <g stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
 <path stroke="#ffca8c" d="M51 51l5 7 5-7"/>
 <path stroke="#84eedb" d="M56 137v23h248v-23m-5 6 5-6 5 6"/>
 <path stroke="#b8b0ff" d="M329 137v85H31v-85m-5 6 5-6 5 6"/>
 <g stroke="#53617d" fill="#1b2337"><rect x="13" y="58" width="92" height="79" rx="12"/><rect x="255" y="58" width="92" height="79" rx="12"/></g>
 <path d="M30 71h58l3 32H27zM38 107h42" stroke="#c2cedd" fill="#0e1322"/>
 <path d="M41 95l8-16h20l8 16m-31-9h25m-28 5h31" stroke="#84eedb"/>
 <g fill="#c2cedd"><circle cx="33" cy="97" r="2"/><circle cx="85" cy="97" r="2"/></g>
 <path d="M281 79h41l7 9v14h-55V88zM270 76h62" stroke="#bdcee4" fill="#0d1121"/>
 <circle cx="301" cy="92" r="12" fill="#1c2b45" stroke="#c2cedd"/><circle cx="301" cy="92" r="7" fill="#131524" stroke="#b8b0ff"/><circle cx="298" cy="89" r="2.7" fill="#e3e9ff"/>
 <path stroke="#ffca8c" d="M290 31H56v27"/><rect x="290" y="17" width="29" height="29" rx="6" stroke="#ffca8c"/><text x="304.5" y="37" text-anchor="middle" fill="#ffca8c" font-weight="700" font-size="16">R</text>
 </g>
 <g text-anchor="middle" font-weight="650" font-size="15">
 <rect x="81" y="14" width="198" height="32" rx="8" fill="#101524"/>
 <text fill="#ffd099" x="180" y="35">M131 · 8   Reverse</text>
 <text fill="#f1f6ff" x="59" y="125">Radio</text><text fill="#f1f6ff" x="301" y="125">Trunk lid</text>
 <text fill="#a7b3cc" x="180" y="86" font-size="12" letter-spacing="1.3">FACTORY</text>
 <text fill="#e9efff" x="180" y="108" font-size="18">8-inch</text>
 <rect x="81" y="147" width="198" height="27" rx="6" fill="#101524"/>
 <text fill="#8af4dd" x="180" y="165">M132 · Camera power</text>
 <text fill="#dae2f5" x="180" y="187" font-size="14" font-weight="500">28 supply  /  29 ground</text>
 <rect x="81" y="208" width="198" height="26" rx="6" fill="#101524"/>
 <text fill="#c1baff" x="180" y="227">M132 · Video return</text>
 <text fill="#dae2f5" x="180" y="249" font-size="14" font-weight="500">49 signal  /  48 shield</text></g>
 </svg></div><figcaption><span>Signal flow only · No plug orientation</span><button type="button" aria-pressed="false" class="jyZoom">Enlarge</button></figcaption></figure>
 <p><strong>For comparing diagrams only.</strong> The numbers identify factory circuits. They do not identify Joying pins. Never feed 12 V to the camera, probe the plugs or move terminals using this drawing.</p>
 <dl><dt>Both USB ports</dt><dd>The original Nissan front ports share a controller linked to M133. Joying reports no data transfer at either port after the swap. Charging or a separate receiver lead cannot prove retention.</dd>
 <dt>AM/FM reception</dt><dd>M134 includes a separate antenna amplifier feed. Match the plug and power lead before choosing an adapter.</dd>
 <dt>Steering controls</dt><dd>The switches connect through the instrument cluster. Check the decoder for volume, track, call and voice functions.</dd></dl>
 <p>2025 SR AWD · third-party wiring diagrams<br>${ref(base+'#S29367551872025062500000','14 · Radio')} · ${ref(base+'#S07051191382025062500000','15 · USB and antenna')} · ${ref(base+'#S30198130862025062500000','16 · Controls')} · ${ref('https://lemon-manuals.la/Nissan-Datsun/2025/Altima%20SR%2C%20AWD/Repair%20and%20Diagnosis/Electrical/Wiring%20Diagrams/System%20Wiring%20Diagrams/Navigation/#S04799181352025062500000','20 · Rear camera')}</p>
 </details>`;
}
function radioChecks(){
 return `<aside class="radioReview">
 <h3>Before and after the upgrade</h3>
 <p>Before removal, <a href="#baseline">record the Nissan baseline</a>. After documented refit, power restoration and resets, compare the new system. Reverse must automatically show the new Joying rear camera.</p>
 <details><summary>How to check the radio safely</summary>
 <p>Check secure mounting, clear vents, hazard access and unobstructed sight lines. Compare startup warnings, key detection, USB data, wheel buttons, calls, speakers and shutdown with the original radio.</p>
 <p>Use the <a href="#reverse">new rear camera test</a> in a clear, level outdoor area with the trunk shut and brakes secured. Do not move the car. The live rear image should appear automatically within two seconds of R, stay visible while in Reverse and reappear the next time you select Reverse. Compare the direction and coverage with the factory display. Check the rear sonar tone and each display separately. Have any uncertain safety function checked professionally. Never stage a hazard or place a test emergency call.</p>
 <p><strong>Keep the car parked</strong> if the image is delayed, frozen, missing or requires opening an app, or if a warning, missing alert or unsafe fit remains. Have the fault corrected or the original equipment restored before driving.</p>
 <p>This is a field check. The <a href="https://www.law.cornell.edu/cfr/text/49/571.111" rel="noreferrer">federal timing benchmark</a> has its own test conditions. See <a href="${manual}227" rel="noreferrer">Nissan RearView Monitor</a>.</p>
 </details></aside>`;
}
function radioRefit(){
 const fit=completed(0)
  ? 'Review your saved fit evidence. A checked box cannot verify the installation.'
  : 'Preview only. Leave the battery and radio connected until the fit and service checks pass.';
 return `<section class="radioReview srRadioFit">
  <h3>Screen and camera connections</h3>
  <p><strong>${fit}</strong> ${itemHref('proof0','Check fit and power')}</p>
  <p>Confirm the receiver mount, a solution for the lost factory USB data and the diagram for all four new cameras. Preserve the Nissan wiring for restoration.</p>
  <dl><dt>Receiver and display</dt><dd>Use the exact frame instructions and the Nissan radio procedure. Check the receiver mount, every fastener and the screen support. The bench demo does not establish how the metal case attaches.</dd>
  <dt>Wiring and trim</dt><dd>Follow the documented sequence for securing cables, brackets and trim. Verify connector locks, grounds, cable clearance and cooling space. Keep the hazard button, passenger indicator, air vents and sight lines clear.</dd>
  <dt>Stop if anything is uncertain</dt><dd>Do not energize loose or undocumented wiring. Keep the car parked and use the factory restoration procedure or qualified help if needed.</dd></dl>
  <a class="radioJump" href="#avm">Check the four-camera inputs</a>
 </section>`;
}
function readiness(){
 if(visiblePath==='radioFit'){$('recordsPanel').innerHTML=radioRefit();return}
 const saved=[...gates.keys()].filter(completed).length;
 if(visiblePath==='compare'){
  const field=(name,brand,label)=>'<label><span>'+brand+'</span><input type="text" aria-label="'+esc(label+' '+brand)+'" data-field="'+name+'" value="'+esc(state.fields[name]??'')+'" placeholder="Result" autocomplete="off"></label>';
  $('recordsPanel').innerHTML='<div class="comparisonPage">'+radioChecks()+'<p>Use the same phone and known data cables. Joying reports no wired data on either factory front port. Record charging separately. A direct receiver connection cannot count as a pass for either port.</p><p class="saveState" role="status">'+progress()+'</p>'+
   labels.map((name,i)=>'<fieldset><legend>'+esc(name)+'</legend><div>'+field('b'+i+'0','Nissan · Before',name)+field([5,10].includes(i)?'kitRear'+i:'b'+i+'1',i===5?'New rear · After':'Joying · After',name)+'</div></fieldset>').join('')+'</div>';
  return;
 }
 const only=visiblePath.startsWith('proof')?Number(visiblePath.slice(-1)):-1;
 const status='<p class="checkSummary">'+saved+' of '+gates.length+' checklists complete</p>';
 const hint='<p class="saveState" role="status">'+progress()+'</p>';
 if(only<0){
  $('recordsPanel').innerHTML=status+'<p>Start with the screen and wiring. Continue with the four cameras. Recheck any results marked for review.</p>'+hint+
   '<div class="checkMenu">'+gates.map((g,i)=>'<a href="#proof'+i+'"><b>'+String(i+1).padStart(2,'0')+'</b><span>'+esc(g.title)+'</span><small>'+g.items.filter((_,j)=>checked(i+'-'+j)).length+' / '+g.items.length+'</small></a>').join('')+'</div>'+
   '<div class="quick-links">'+itemHref('compare','Before & after')+'<a href="Altima-Joying-Installation.pdf" download>Save a blank PDF</a></div><p>The PDF has separate fields for your notes.</p>';
  return;
 }
 $('recordsPanel').innerHTML=status+hint+
 gates.map((g,i)=>only>=0&&i!==only?'':'<section class="proof" id="proof'+i+'"><h2><span>'+String(i+1).padStart(2,"0")+'</span>'+g.title+'</h2>'+(i===0?radioScope():'')+
 g.items.map((t,j)=>{let k=i+"-"+j;return '<label><input type="checkbox" data-confirm="'+k+'" '+(checked(k)?'checked':'')+'><span><strong class="recheck" '+(state.review[k]?'':'hidden')+'>Confirm again · </strong>'+esc(t)+'</span></label>'}).join('')+
 '<label class="notes">Evidence, measurements and source pages<textarea rows="2" data-field="gate'+i+'" placeholder="Record the exact part, value, unit and source here.">'+esc(state.fields["gate"+i])+'</textarea></label>'+
 (g.link===(taskPath||state.last)?'':'<div class="quick-links">'+itemHref(g.link,"Review "+byId.get(g.link).tag.toLowerCase())+'</div>')+'</section>').join("")+
 (parent()==='ready'?'':'<div class="quick-links">'+itemHref('ready','All checklists')+'</div>');
}
$("recordsPanel").addEventListener("input",e=>{
 const d=e.target.dataset;
 if(d.confirm){
 const section=Number(d.confirm.split('-')[0]);
 state.proof[d.confirm]=e.target.checked;
 delete state.review[d.confirm];
 e.target.closest('label').querySelector('.recheck').hidden=true;
 if(!e.target.checked){
  for(const k of Object.keys(state.proof))if(Number(k.split('-')[0])>section&&state.proof[k])state.review[k]=true;
  for(const item of $("recordsPanel").querySelectorAll('[data-confirm]')){
   const k=item.dataset.confirm;
   if(Number(k.split('-')[0])<=section||!state.proof[k])continue;
   state.review[k]=true;
   item.checked=false;
   item.closest('label').querySelector('.recheck').hidden=false;
  }
 }
 state.done=state.done.filter(id=>byId.has(id)&&!altimaEvidence.get(id).hold&&allowed(byId.get(id)));
 $("recordsPanel").firstChild.textContent=[...gates.keys()].filter(completed).length+" of "+gates.length+" checklists complete";
 }else if(d.field)state.fields[d.field]=e.target.value;
 save();const summary=$("recordsPanel").querySelector('.saveState'),text=progress();if(summary.textContent!==text)summary.textContent=text;
});
function refresh(){
 const first=steps[0];
 const last=byId.get(state.last)||first;
 const lastPath=savedRoute(),lastJob=jobAt(lastPath);
 const resume=steps.includes(last)&&(state.visited||state.done.length||places.has(lastPath));
 $("startBtn").href="#cover";
 $("startBtn").textContent="Full install";
 $("srResume").href="#"+lastPath;
 $("srResume").hidden=!resume;
 $("srResume").textContent=lastJob?'Resume '+(lastJob.phase==='screen'?'screen':'cameras')+' · '+lastJob.title:"Resume "+last.tag.toLowerCase()+" · "+walkthrough.title(last);
 $("srCount").textContent=state.done.length?checkable.filter(s=>state.done.includes(s.id)).length+' / '+checkable.length+' checks':jobs.length+' steps · Tap a part in 3D';
 $("srFit").textContent=completed(0)?'Review fit checks':'Check fit before buying';

}
function sourceLinks(s){
 return '<div class="step-sources"><strong>SOURCES AND RELATED STEPS</strong>'+s.refs.map(([name,url])=>'<a href="'+esc(reference(s,url))+'" '+(url.startsWith('#')?'':'rel="noopener noreferrer"')+'>'+esc(url===cams[1]?'Four-camera kit reference':name)+'</a>').join('')+'</div>';
}
function headerNotice(s){
 if(s.gate<0)return '<div class="caution">Recovery only · Do not repower damaged wiring. Use the correct vehicle procedure.</div>';
 if(altimaEvidence.get(s.id).hold)return '<div class="caution"><strong>Verification required</strong>'+esc(altimaEvidence.get(s.id).label)+'.</div>';
 if(s.id==='kit')return '<div class="caution"><strong>Two separate decisions</strong>Wait for fit and wiring evidence before paying. Inspect the delivered kit before you remove anything.</div>';
 if(s.gate===0)return '';
 let idx=unmet(s.gate);
 if(idx<0){
 const cold=["cover","screws","plugs","mount","trial","main","antenna","usb","avm","label","front","rear","door","boot","mirror","fix","permanent","close"].includes(s.id);
 return cold?'<div class="caution"><strong>Before touching parts</strong>Confirm the negative clamp is isolated and both Nissan waits are complete. <a href="'+reference(s,"#park")+'">Review power isolation</a></div>':'<div class="verified">Your checklist is marked complete. '+itemHref("ready","Review the evidence")+'</div>';
 }
 return '<div class="caution"><strong>Preview only · Stop before working</strong><span>'+esc(gates[idx].title)+', complete checklist '+(idx+1)+'.</span> '+itemHref("proof"+idx,"See what’s missing")+'</div>';
}

const synth=window.speechSynthesis;
let voices=[];
function voiceOptions(){
 if(!$("voice")||!synth)return;
 voices=synth.getVoices().filter(v=>/^en[-_]/i.test(v.lang));
 const score=v=>(/Natural|Premium|Enhanced|Neural/i.test(v.name)?8:0)+(/en-US/i.test(v.lang)?4:0)+(v.localService?1:0);
 voices.sort((a,b)=>score(b)-score(a));
 $("voice").innerHTML='<option value="">'+(voices.length?'Preferred English voice':'Device voice')+'</option>'+voices.map(v=>'<option value="'+esc(v.voiceURI)+'">'+esc(v.name)+'</option>').join('');
 $("voice").value=voices.some(v=>v.voiceURI===state.voice)?state.voice:"";
}
function stopRead(){
 audioRun++;if(interrupted&&synth)synth.cancel();interrupted=false;
 document.body.classList.remove("reading");
 if($("read"))$("read").textContent="Use device voice";
 document.querySelectorAll('.speaking').forEach(el=>el.classList.remove("speaking"));
}
if(typeof narrationMute!=="undefined")narrationMute.subscribe(muted=>{
 if(muted&&interrupted)stopRead();
 const info=$("voiceInfo");if(info)info.textContent=muted?"Voice muted. Use the speaker on the model to unmute.":"";
});
function narrate(s){
 if(typeof narrationMute!=="undefined"&&narrationMute.isMuted()){
  const info=$("voiceInfo");if(info)info.textContent="Voice muted. Use the speaker on the model to unmute.";
  return;
 }
 studio.pause();
 if(interrupted){stopRead();return}
 if(!synth||!window.SpeechSynthesisUtterance)return;
 const run=++audioRun;interrupted=true;
 $("read").textContent="Stop reading";document.body.classList.add("reading");
 const queue=[...document.querySelectorAll('#stepHost [data-read]')].filter(e=>e.textContent.trim());
 const play=()=>{
  if(run!==audioRun)return;
  const el=queue.shift();
  if(!el){stopRead();return;}
  const utter=new SpeechSynthesisUtterance(el.textContent.trim().replace(/360°/g,"three sixty degree").replace(/\bmm\b/g,"millimeters").replace(/AM\/FM/g,"A M and F M").replace(/\bR\b/g,"reverse"));
  utter.lang="en-US";utter.rate=.96;
  if(voices.length)utter.voice=voices.find(v=>v.voiceURI===state.voice)||voices[0];
  el.classList.add("speaking");
  if(el.getBoundingClientRect().bottom>innerHeight-85||el.getBoundingClientRect().top<80)el.scrollIntoView({block:"center",behavior:"instant"});
  utter.onend=()=>{if(run!==audioRun)return;el.classList.remove("speaking");play()};
  utter.onerror=()=>{if(run===audioRun){stopRead();$("voiceInfo").textContent="Your device could not start this voice. Try another voice or read the steps below."}};
  synth.speak(utter);
 };
 play();
}
if(synth)synth.addEventListener("voiceschanged",voiceOptions);
window.addEventListener("pagehide",stopRead);
function imagePanel(s){
 const dash=s.art==="dash";
 return '<div class="visual-block"><div class="visual-frame '+(dash?'native':'')+'"><img src="art/'+s.art+'.svg'+'" alt="'+esc(s.caption)+'">'+'</div>'+
 '<span class="image-label">'+(dash?'Factory controls · illustration':'Illustration · no drilling dimensions')+'</span>'+
 '<p class="visual-caption">'+esc(s.caption)+'</p>'+
 '<div class="graphicLinks">'+(dash?'<a rel="noopener" href="art/dash.svg">Control drawing</a>':'<a rel="noopener" href="art/'+s.art+'.svg">Scalable drawing</a><a download href="art/'+s.art+'-4k.png">4K PNG</a>')+'<a href="#drawings">Diagram index</a><a href="#animations">All animations</a></div>'+
 (synth&&window.SpeechSynthesisUtterance?'<div class="listen"><button class="watch-button" id="read">Use device voice</button><label>Voice<select id="voice"></select></label><small id="voiceInfo">Uses voices available on this device.</small></div>':'')+'</div>';
}
function buildStep(s,expanded=false,demoCue=null){
 const scoped=jobAt(taskPath);
 const ix=steps.indexOf(s),inTray=tools.includes(s),locked=!!scoped||!allowed(s);
 const canonical=s;
 if(scoped)s=scopedLesson(s,scoped);
 const evidence=s.proof||altimaEvidence.get(s.id);
 const extra=["baseline","function","mounted","checkdrive"].includes(s.id)?itemHref("compare","Fill in the before and after record"):s.id==="kit"?itemHref("proof0","Review the four checks before disassembly"):"";
 $("stepHost").innerHTML='<article class="step-article"><h2 id="title" data-read tabindex="-1">'+esc(walkthrough.title(s))+'</h2>'+
 '<div '+(s.gate>0?'data-read':'')+'>'+(scoped?'<div class="caution">'+itemHref(phases[scoped.phase].checks,'Stop before work · Review '+scoped.phase+' requirements')+'</div>':headerNotice(s))+'</div>'+
 '<div class="prepLine">'+(!evidence.hold&&s.use?'<p class="supply" data-read><strong>Have ready</strong> '+esc(s.use)+'</p>':'')+'<button type="button" id="seeKit" class="readLink">'+(evidence.hold?'What to verify':'See tools &amp; uses')+'</button></div>'+
 '<div class="step-main">'+studio.markup(s)+'<div class="task-list"><p class="eyebrow actions-heading">THREE ACTIONS IN ORDER</p><ol class="action-list">'+
 s.actions.map((a,i)=>'<li><button type="button" aria-label="Listen from action '+(i+1)+'" title="Listen from here">'+(i+1)+'</button><p data-read>'+esc(a)+'</p></li>').join('')+
 '</ol><p class="action-note">Tap a number to play from that action.</p></div></div><div class="check-card '+(s.stop?"stop":"")+'"><strong>'+(s.stop?'Pause':'Check')+'</strong><p data-read>'+esc(s.check)+'</p></div>'+
 '<div id="companion"></div><section class="ref-layout">'+(!evidence.hold?imagePanel(s):'')+'<div class="help-copy"><p class="eyebrow">DETAILS &amp; PRECAUTIONS</p>'+(s.tip?'<p class="step-tip" data-read>'+esc(s.tip)+'</p>':'')+scopeNote(s)+sourceLinks(s)+'</div></section>'+(extra?'<div class="quick-links">'+extra+'</div>':'')+
 (evidence.hold?'<p class="locked">Location reference only. Confirm on your car before doing any work.</p>':refFrom||ix<0||entry.preview?'':
 locked?'<p class="locked">Preview only. Complete the missing checks to record this step.</p>':
 '<label class="complete-control"><input type="checkbox" id="markComplete" '+(state.done.includes(s.id)?'checked':'')+'>'+(s.id==="kit"?"I reviewed the current fit status":"I completed and checked this step")+'</label>')+'</article>';
 if(locked||s.id==='cover'){
  const gate=unmet(s.gate),alert=document.createElement('a');
  alert.className='previewAlert';alert.href='#proof'+gate;
  alert.textContent='Preview only · Review checklist '+(gate+1)+' before work';
  alert.dataset.gate=String(gate+1);
  if(s.id==='cover'){
   alert.href='#prep';
   alert.dataset.prep='true';
   alert.textContent=locked?'Preview only · Prep for fit & power':'Prep · Isolate power and verify both waits';
  }
  if(scoped){
    alert.href='#'+phases[scoped.phase].checks;alert.dataset.phase=scoped.phase;
    alert.textContent=scoped.phase==='screen'?'Stop before work · Screen checks':'Stop before work · Camera checks';
   }
   $("stepHost").querySelector('.studio').prepend(alert);
 }
 const lessonPath=taskPath;
 const sequence=!refFrom&&isStep(canonical)&&!taskPath.startsWith('demo/')&&!entry.preview;
 const nextLesson=steps[ix+1];
 const job=s.job&&!refFrom?s.job:null;
 const segment=job?.ids.indexOf(s.id);
 const after=job&&job.ids[segment+1];
 // New scene mounts always go through render/buildStep, including the safety banner.
 function cue(id,time=0,auto=false,demonstrate=null){
  if(!job?.ids.includes(id)||visiblePath!==lessonPath)return;
  visit(scoped?scoped.phase+'/'+id:id,{fresh:true,replace:true,auto,cueTime:time,demoCue:demonstrate});
 }
 const keepGoing=sequence&&s.gate===0&&!s.stop&&nextLesson?.gate===0;
 studio.launch(s,stopRead,places.get(lessonPath),{
  to:move,resume:resumeTask,
  auto:playOnEntry,expanded,job,cue,demoCue,
  // A demonstration can run across views in this job. Stop at every new safety gate.
  continueScene:after&&s.gate===nextLesson?.gate?()=>cue(after,0,true):null,
  advance:keepGoing?()=>{if(visiblePath===lessonPath&&!document.hidden)watch(nextLesson.id,true)}:null
 });
 playOnEntry=false;
 const host=$('stepHost').firstElementChild;
 companion(s,byId,esc).then(()=>{
  if(!host.isConnected||host!==$('stepHost').firstElementChild||mounted!==lessonPath)return;
  if(visiblePath==='gear'||visiblePath==='result')studio.session()?.book.showSheet(visiblePath);
  else studio.session()?.book.refreshAnswer();
  // Keep one link per destination, retaining the specific PDF page and the source text around it.
  const used=new Set(['#'+s.id]);
  for(const link of host.querySelectorAll('a[href]')){
   if(link.closest('.studio'))continue;
   const u=link.getAttribute('href');
   const key=u.startsWith('#ref/')?'#'+u.split('/')[2]:u;
   if(used.has(key))link.remove();else used.add(key);
  }
  for(const group of host.querySelectorAll('.buy-links,.step-sources,.quick-links'))if(!group.querySelector('a,button'))group.remove();
 });
 $("seeKit").onclick=()=>{studio.pause();$("companion").scrollIntoView({block:"start"});$("companion").querySelector("h3")?.focus({preventScroll:true})};
 if($("markComplete"))$("markComplete").onchange=e=>{
 state.done=e.target.checked?[...new Set([...state.done,s.id])]:state.done.filter(k=>k!==s.id);save();refresh();};
 if($("read")){$("read").onclick=()=>narrate(s);voiceOptions();$("voice").onchange=e=>{stopRead();state.voice=e.target.value;save();}}
  const list=scoped?phases[scoped.phase].jobs.map(j=>({id:scoped.phase+'/'+j.ids[0]})):inTray?tools:prepSteps.includes(s)?prepSteps:isStep(s)?jobStarts:recovery;
 const i=s.job?s.job.number-1:list.indexOf(s),prev=list[i-1],next=list[i+1];
 const end=scoped?scoped.phase+'-end':s.id==='off'?'cover':isStep(s)?"finished":backTo();
 if(evidence.hold||s.id==='baseline')$('stepHost').querySelector('.help-copy').prepend(altimaEvidence.card(s.id,false,s.proof));
 for(const k of ["previousStep"]){$(k).href="#"+(prev?.id||(isStep(s)?"home":backTo()));$(k).textContent=prev?"Previous":isStep(s)?"Home":"Return";}
 for(const k of ["nextStep"]){$(k).href="#"+(next?.id||end);$(k).textContent=next?"Next":s.id==='off'?'Step 1':(isStep(s)?"Review":"Return");}
 $("navPosition").textContent=(i+1)+" / "+list.length;
 if(refFrom){
 const chain={park:"minus",minus:"off"},follow=chain[s.id];
 for(const id of ["previousStep"]){$(id).href="#"+refFrom;$(id).textContent="Return";}
 for(const id of ["nextStep"]){$(id).href=follow&&refFrom!==follow?"#ref/"+refFrom+"/"+follow:"#"+refFrom;$(id).textContent=follow&&refFrom!==follow?"Continue":"Return";}
 $("navPosition").textContent="Reference";
 }
 if(scoped){
  if(!prev){$('previousStep').href='#home';$('previousStep').textContent='Overview'}
  if(!next)$('nextStep').textContent='Review';
 }
 $("stepCount").textContent=scoped?'STEP '+scoped.number+' OF '+scoped.count:stepName(s).toUpperCase();
 $("phaseLabel").textContent=s.ch.toUpperCase();
 $("headerPosition").textContent=stepName(s);
 $("readingBar").style.width=(i+1)*100/list.length+"%";

}

// Each page owns its browser entry and the location of the step it came from.
let visiblePath='',taskPath='',mounted='',entry=null,playOnEntry=false,afterResume=null;
const places=new Map(),views=new Map(),find=$('stepSearch'),results=$('routeResults');
let expanded=null;
const localPages=new Set(['art','gear','prefs','result','test','details','more']);
const titles={screen:'Screen first',cameras:'Four cameras','screen-checks':'Screen checks','camera-checks':'Camera checks','screen-end':'Parked test','cameras-end':'Safety review',home:'Project overview',steps:'Installation',prep:'Prep',toolbox:'Tool library',drawings:'Diagrams',animations:'3D animations',ready:'Checks',parts:'Buying guide',radioFit:'Screen and cameras',finished:'Final review',compare:'Before & after',more:'More',art:'Step visual',gear:'Tools',prefs:'Playback',result:'Check result',test:'Parked test',details:'Instructions'};
function pageStep(path){
 const p=path.split('/');
 if(p.length===1)return byId.get(path);
 if(jobAt(path))return byId.get(p[1]);
 if(p[0]==='ref'&&p.length===3&&byId.has(p[1]))return byId.get(p[2]);
 if((p[0]==='demo'||p[0]==='motion')&&(p.length===2||p.length===3&&p[2]==='in'))return byId.get(p[1]);
}
function imageSource(path){
 if(!path.startsWith('zoom/'))return '';
 try{
  const file=decodeURIComponent(path.slice(5));
  return /^(?:(?:art|posters)\/)?[a-z0-9_-]+\.(?:jpg|png|svg)$/i.test(file)?file:'';
 }catch{return ''}
}
const isDrawing=p=>/^drawings(?:\/(?:[1-9]|1[0-2]|car|pdf))?$/.test(p);
const valid=p=>pageStep(p)||Object.hasOwn(titles,p)||/^proof[0-4]$/.test(p)||isDrawing(p)||imageSource(p);
const start=()=>isStep(byId.get(state.last))?savedRoute():'look';
function describe(path){
 if(jobAt(path))return 'Step '+jobAt(path).number;
 if(pageStep(path))return pageStep(path).tag;
 if(path.startsWith('drawings/'))return path.endsWith('/pdf')?'Downloads':path.endsWith('/car')?'Vehicle':'Altima SR';
 if(path.startsWith('zoom/'))return 'Diagram';
 if(path.startsWith('proof'))return 'Checklist '+(+path.slice(-1)+1);
 return titles[path]||'Guide';
}
const keyFor=()=>Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10);
const readCache=key=>{try{return JSON.parse(sessionStorage.getItem(key))}catch{return null}};
const writeCache=(key,value)=>{try{sessionStorage.setItem(key,JSON.stringify(value))}catch{}};
const oldPlace=readCache('altimaPlace14');
if(oldPlace?.id===savedRoute()&&oldPlace.place)places.set(savedRoute(),oldPlace.place);
if('scrollRestoration' in history)history.scrollRestoration='manual';
function remember(){
 if(!entry)return;
 if(mounted&&studio.session()){
  const place=studio.session().remember();
  const wide=document.body.classList.contains('big-model');
  if(visiblePath===mounted)place.enlarged=wide;
  else place.enlarged=places.get(mounted)?.enlarged;
  places.set(mounted,place);
  if(mounted===savedRoute())writeCache('altimaPlace14',{id:mounted,place});
 }
 const row=(visiblePath==='steps'||visiblePath==='prep')?[...document.querySelectorAll('#routeResults .indexRow[href]')].find(x=>x.getClientRects().length&&x.getBoundingClientRect().bottom>125):null;
 const snapshot={
  row:row?{hash:row.hash,offset:row.getBoundingClientRect().top,width:window.innerWidth}:null,
  focus:document.activeElement?.closest('a[href^="#"]')?.hash,notes:$('welcome').querySelector('.srNotes').open,sources:$('welcome').querySelector('.sourceShelf').open,menuOpen:$('directory').querySelector('.more43')?.open,
  y:window.scrollY,place:places.get(taskPath),chapter:expanded,
  query:visiblePath==='steps'||visiblePath==='prep'?find.value:$('sceneQuery')?.value||'',
  returnsOpen:[...$('shoppingPanel').querySelectorAll('.returns43')].map(el=>el.open),parts:[...$('shoppingPanel').querySelectorAll('details.partRow[open]')].map(x=>x.dataset.part)
 };
 views.set(entry.id,snapshot);
 writeCache('altima-view-'+entry.id,snapshot);
}
function pauseAndSave(){studio.pause();stopRead();remember()}
window.addEventListener('pagehide',pauseAndSave);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseAndSave()});
function fallback(){
 if(jobAt(visiblePath))return jobAt(visiblePath).phase;
 if(['screen-end','screen-checks'].includes(visiblePath))return 'screen';
 if(['cameras-end','camera-checks'].includes(visiblePath))return 'cameras';
 if(visiblePath.startsWith('drawings/'))return 'drawings';
 if(imageSource(visiblePath))return 'drawings';
 if(visiblePath==='radioFit')return 'usb';
 if(visiblePath.startsWith('proof'))return 'ready';
 if(['more','steps','prep','toolbox','animations','drawings','parts','ready','compare'].includes(visiblePath))return 'home';
 if(pageStep(visiblePath))return visiblePath.startsWith('ref/')?visiblePath.split('/')[1]:/^(demo|motion)\//.test(visiblePath)?'animations':tools.includes(current)?'toolbox':'home';
 return 'home';
}
const parent=()=>entry.trail.at(-1)||fallback();
function back(){if(entry.trail.length)history.back();else if(visiblePath!=='home')visit(fallback(),{replace:true})}
function resumeTask(action){
 afterResume=typeof action==='function'?{task:taskPath,run:action}:null;
 const i=entry.trail.lastIndexOf(taskPath);
 if(i>=0)history.go(i-entry.trail.length);
 else visit(taskPath,{replace:true,root:true});
}
function watch(id,replace=false){visit(id,{auto:true,replace,fresh:true})}
function move(path){visit(path)}
function visit(path,{replace=false,auto=false,fresh=false,root=false,cueTime=null,demoCue=null}={}){
 if(path==='watch'){path='look';fresh=true}
 // The final link of an isolation reference returns to the exact entry that opened the chain.
 if(visiblePath.startsWith('ref/')&&path===refFrom){
  const origin=entry.trail.findLastIndex(p=>!p.startsWith('ref/'));
  if(origin>=0){history.go(origin-entry.trail.length);return}
  replace=true;
 }
 if(!valid(path))return;
 if(path==='compare'&&visiblePath==='reverse'&&entry.trail.at(-1)==='compare'){history.back();return}
 if(path===visiblePath&&!fresh){window.scrollTo({top:0,behavior:'instant'});return}
 const dest=pageStep(path);
 const switching=dest&&pageStep(visiblePath)&&!path.startsWith('ref/')&&!visiblePath.startsWith('ref/')&&(isStep(current)===isStep(dest)&&tools.includes(current)===tools.includes(dest));
 if(switching)replace=true;
 // Returning to a repeated page is safe only inside this lesson's branch.
 const scopeStart=Math.max(-1,entry.trail.lastIndexOf(taskPath));
 if(!replace&&!fresh&&!pageStep(visiblePath)&&entry.trail.lastIndexOf(path)>scopeStart){
  history.go(entry.trail.lastIndexOf(path)-entry.trail.length);return
 }
 remember();
 const trail=root?[]:replace?entry.trail:[...entry.trail,visiblePath];
 const task=dest?path:taskPath;
 const preview=!!(dest&&((visiblePath==='radioFit'&&entry.preview)||path.startsWith('ref/')||path.startsWith('demo/')||switching&&entry.preview||!switching&&/^(parts|compare|toolbox|drawings|animations|proof\d)/.test(visiblePath)));
 if(fresh||dest&&!switching&&/^(motion|demo)\//.test(path))places.delete(path);
 else if(dest&&switching){
  const old=places.get(path)||{},mode=path.startsWith('motion/')&&!altimaEvidence.get(dest?.id).hold?path.endsWith('/in')?2:1:0;
  places.set(path,{...old,inspection:old.inspection?.mode===mode?old.inspection:undefined,enlarged:places.get(taskPath)?.enlarged});
 }
 // Keep the selected branch with this history entry, including its animation view.
 if(Number.isFinite(cueTime))places.set(path,{time:cueTime,enlarged:places.get(taskPath)?.enlarged});
 const next={altima18:true,path,trail,task,id:keyFor(),preview:dest?preview:entry.preview};
 history[replace?'replaceState':'pushState'](next,'','#'+path);
 render(next,auto,false,fresh,demoCue);
}
const topics=[
 ['Prep','exterior'],['Factory screen removal','factory-radio'],['Fit and wire the screen','dash'],
 ['Test the connections','front-usb'],['Plan the camera cables','driver-door'],['Secure and seal','trunk'],
 ['Calibrate the cameras','factory-reverse'],['Final checks','steering-controls'],['Troubleshooting','climate']
];
const chapterItems=(g,i)=>i===0?prepSteps:i===1?g.steps.filter(s=>installSteps.includes(s)):g.steps;
const sceneGroups=groups.map((g,i)=>({name:topics[i]?.[0]||g.name,steps:chapterItems(g,i).map(s=>({...s,title:walkthrough.title(s)}))}));
function stepLink(s,active){
 const selected=s===active&&state.visited,done=state.done.includes(s.id),n=parseInt(s.tag.split(' ')[1],10);
 const number=n?(prepSteps.includes(s)&&visiblePath!=='prep'?'P':'')+String(n).padStart(2,'0'):'!';
 return '<a class="indexRow" href="#'+s.id+'"'+(selected?' aria-current="step"':'')+'><span class="indexNum">'+number+'</span><span>'+esc(walkthrough.title(s))+'</span>'+(done?'<span class="doneTick" aria-label="Checked">✓</span>':'')+'</a>';
}
function jobLink(job,anchor,id=job.ids[0]){
 const here=state.visited&&job.ids.includes(anchor.id);
 const done=job.ids.every(k=>state.done.includes(k));
 return '<a class="indexRow job47" href="#'+id+'"'+(here?' aria-current="step"':'')+'><span class="indexNum">'+String(job.number).padStart(2,'0')+'</span><span><strong>'+esc(job.title)+'</strong><small>'+esc(job.summary)+'</small></span><span aria-hidden="true">'+(done?'✓':'›')+'</span></a>';
}
const indexTerms=text=>text.toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]+/g,' ').trim();
function installationLinks(active){
 const prep=prepSteps.includes(active);
 const current=state.visited&&(installSteps.includes(active)||recovery.includes(active)||prep);
 const other=current?'<a class="steps45Resume" href="#'+active.id+'"><small>Continue · '+esc(active.tag)+'</small><strong>'+esc(walkthrough.title(active))+'</strong><span aria-hidden="true">›</span></a>':'';
 return '<div class="steps45Links"><a class="steps45Prep" href="#prep"><small>Before installation</small><strong>Prep checks</strong><span aria-hidden="true">›</span></a>'+other+'</div>';
}
function showIndex(focus=false){
 const toolPage=visiblePath==='toolbox',target=pageStep(taskPath),anchor=all.includes(target)?target:byId.get(state.last)||steps[0];
 const q=find.value.trim().toLowerCase();
 const tray=$('toolResults');
 find.parentElement.hidden=toolPage;
 results.hidden=toolPage;tray.hidden=!toolPage;
 results.replaceChildren();tray.replaceChildren();
 if(toolPage){
  tray.innerHTML='<div class="shelf">'+tools.map(t=>'<a class="toolChoice" href="#'+t.id+'"><img src="art/'+t.id+'.svg" alt="" width="320" height="190"><span>'+esc(t.title)+'</span></a>').join('')+'</div>';
  return;
 }
 if(q){
  const specials={baseline:'shifter clutch gear lever shift park center console',fault:"fuse window reset troubleshooting",reverse:"rear back up camera reverse",boot:"door jamb grommet connector",minus:"battery terminal clamp",kit:"order shopping fitment",layout:"parts price cost supplies",records:"recall vin nissan techinfo",checkdrive:"finish test"};
  const num=q.match(/^(?:(prep|p|step)\s*)?0*(\d+)$/);
  const keys=indexTerms(q).split(/\s+/).filter(Boolean);
  const pool=num?.[1]==='step'?jobStarts:visiblePath==='prep'||num?.[1]?prepSteps:jobStarts;
  const rawHits=num?pool.slice(+num[2]-1,+num[2]):(visiblePath==='prep'?prepSteps:[...installSteps,...recovery,...prepSteps]).filter(s=>{
   const body=indexTerms([s.title,s.job?.title,s.job?.summary,s.ch,s.id,...s.actions,s.caption,s.check,s.tip,s.use,s.tag,specials[s.id],altimaEvidence.get(s.id).detail].join(' '));
   return keys.length>0&&keys.every(k=>body.includes(k));
  }).sort((a,b)=>Number(indexTerms(walkthrough.title(b)).includes(indexTerms(q)))-Number(indexTerms(walkthrough.title(a)).includes(indexTerms(q))));
  const hits=rawHits.filter((s,i)=>!s.job||rawHits.findIndex(t=>t.job===s.job)===i);
  const status='<p role="status">'+(hits.length?hits.length+(hits.length===1?' match':' matches'):'No matches. Try a step number or a shorter name.')+'</p>';
  if(visiblePath==='prep')results.innerHTML='<div class="hits chapterList">'+status+hits.map(s=>stepLink(s,anchor)).join('')+'</div>';
  else{
   const sets=[['Installation',hits.filter(s=>installSteps.includes(s))],['Prep',hits.filter(s=>prepSteps.includes(s))],['Troubleshooting',hits.filter(s=>recovery.includes(s))]];
   results.innerHTML='<div class="hits chapterList steps45Hits">'+status+sets.filter(([,items])=>items.length).map(([name,items])=>'<section><h2>'+name+'</h2>'+items.map(s=>s.job?jobLink(s.job,anchor,s.id):stepLink(s,anchor)).join('')+'</section>').join('')+'</div>';
  }
  return;
 }
 // One vertical index works by touch, keyboard and search. Preserve the exact
 // open chapter when returning from a lesson, including native browser Back.
 if(visiblePath==='prep'){
  const section=(title,items)=>'<section class="prepSet"><h2>'+title+'</h2>'+items.map(s=>stepLink(s,anchor)).join('')+'</section>';
  results.innerHTML='<div class="chapterList prepList"><div class="prepLead"><b>Before removing the screen</b><p>Keep the radio in place until the kit fits and you have the Nissan service procedure.</p><a href="#proof0">Check fit and wiring</a></div>'+
   section('Car & workspace',prepSteps.slice(0,4))+section('Parts & tools',prepSteps.slice(4,9))+
   '<div class="powerNote">Park, set the brake and chock the wheels. Turn the ignition off and move the key away. Confirm both Nissan wait times and the isolation method before touching any trim. If you can’t verify them, stop.</div>'+
   section('Power isolation',prepSteps.slice(9))+
   '<a class="sectionJump" href="#cover">Step 1 · Remove the factory radio</a></div>';
  return;
 }
 results.innerHTML=installationLinks(anchor)+'<div class="chapterList jobs47">'+jobs.map(j=>jobLink(j,anchor)).join('')+
  '<section class="recovery47"><h2>Help</h2>'+recovery.map(s=>stepLink(s,anchor)).join('')+'</section></div>';
}
function accordions(root,selector){
 root.addEventListener('click',e=>{
  const title=e.target.closest('summary'),item=title?.parentElement;
  if(!item||!item.matches(selector))return;
  e.preventDefault();
  const opening=!item.open;
  for(const section of root.querySelectorAll(selector))section.open=opening&&item===section;
  const top=title.getBoundingClientRect().top,bar=document.querySelector('.site-header').getBoundingClientRect().bottom+9;
  if(top<bar||opening&&top>innerHeight*.42)window.scrollBy({top:top-bar,behavior:'instant'});
 });
}
accordions($('shoppingPanel'),'details.partRow');
$('shoppingPanel').addEventListener('click',async event=>{
 const b=event.target.closest?.('.copy41'); if(!b)return;
 const box=b.closest('.order41'),note=box.querySelector('.copied41'),draft=box.querySelector('.draft41');
 try{
  await navigator.clipboard.writeText(draft.value);
  draft.hidden=true;note.textContent='Copied. Paste into your Joying conversation when ready.';
 }catch{
  draft.hidden=false;draft.focus();draft.select();draft.setSelectionRange(0,draft.value.length);
  note.textContent='Select and copy the request below. Nothing was sent.';
 }
});
document.addEventListener('click',event=>{
 const button=event.target.closest?.('button.jyZoom');
 if(!button)return;
 const figure=button.closest('.jyRear'),pan=figure.querySelector('.jyMapPan');
 const zoom=figure.classList.toggle('magnified');
 button.setAttribute('aria-pressed',String(zoom));
 button.textContent=zoom?'Fit view':'Enlarge';
 pan.scrollLeft=0;
});
find.oninput=()=>{if(!find.value.trim())expanded=visiblePath==='steps'?1:null;showIndex();window.scrollTo({top:0,behavior:'instant'})};
find.onkeydown=e=>{if(e.key==='Enter'){
 e.preventDefault();find.blur();
 const links=results.querySelectorAll('a');
 if(links.length===1)links[0].click()
}};
const destinations=[['steps','All steps'],['toolbox','Tool library'],['parts','Buying guide'],['drawings','Diagrams & PDFs'],['animations','3D views'],['compare','Before & after'],['ready','Safety checks'],['fault','Troubleshooting']];
const hubLink=([path,label])=>'<a href="#'+path+'">'+altimaSymbol(path)+'<span>'+esc(label)+'</span></a>';
$('srHub').innerHTML=[['parts','Buying guide'],['steps','All steps'],['toolbox','Tools']].map(hubLink).join('');
$('extra43').innerHTML=[destinations[6],destinations[5],destinations[3],destinations[4],destinations[7],['restore','Restore original radio']].map(hubLink).join('');
function menu(s){
 const link=([path,label])=>'<a href="#'+path+'">'+altimaSymbol(path)+'<span>'+label+'</span><i aria-hidden="true"></i></a>';
 const group=(title,items)=>'<section><h2>'+esc(title)+'</h2>'+items.map(link).join('')+'</section>';
 const task=[['details','Written instructions'],['gear','Tools & precautions'],['art',s.art==='dash'?'Control drawing':'Step drawing'],['prefs','Playback & text']];
 const library=[['prep','Prep'],...destinations];
 $('directory').innerHTML='<a class="profileLink" href="#home"><img src="art/sr-flash.svg" alt=""><span><b>Altima <em>SR</em></b><small>Project overview</small></span><i aria-hidden="true"></i></a><div class="menuGroups">'+group(s.tag+' · '+walkthrough.title(s),task)+'<details class="more43"><summary>Guide sections</summary>'+library.map(link).join('')+'</details>'+'</div>';
}
function positionHeader(s){
 const target=parent(),hasParent=entry.trail.length>0;
 const backLink=$('returnTask'),direct=$('backGuide');
 backLink.hidden=visiblePath==='home';backLink.classList.toggle('noTrail',!hasParent);
 backLink.href='#'+target;backLink.textContent=target==='home'?'Overview':hasParent?'Back':describe(target);
 backLink.onclick=e=>{e.preventDefault();back()};
 direct.hidden=['screen','cameras','screen-end','cameras-end','charge'].includes(visiblePath)||visiblePath==='parts'||visiblePath==='home'||target===taskPath||visiblePath===taskPath||(!state.visited&&!state.done.length&&taskPath==='look');
 direct.href='#'+taskPath;direct.textContent=jobAt(taskPath)?'Step '+jobAt(taskPath).number:pageStep(taskPath).tag;
 direct.setAttribute('aria-label',direct.textContent+' · Resume guide');
 direct.onclick=e=>{e.preventDefault();if(entry.trail.includes(taskPath))resumeTask();else visit(taskPath)};
 $('pageName').textContent=({screen:'Installation',cameras:'Installation','screen-checks':'Screen first','camera-checks':'Four cameras','screen-end':'Screen first','cameras-end':'Four cameras'})[visiblePath]||describe(visiblePath);
 if(!s)return;
 const prevLink=$('previousStep'),nextLink=$('nextStep');
 prevLink.hidden=prevLink.textContent==='Return'||['#home','#parts','#toolbox','#ready','#steps'].includes(prevLink.hash)||prevLink.hash===nextLink.hash;
 nextLink.hidden=false;
 const closes=hasParent&&(nextLink.hash==='#'+target||nextLink.textContent==='Return'&&!refFrom);
 studio.session().book.syncLinks(hasParent,back,prevLink.hidden?'':describe(prevLink.hash.slice(1)),closes,target);
}
function showImage(src){
 const root=$('imageView');
 root.innerHTML='<div class="drawingSurface"><img alt="Enlarged reference" draggable="false"></div><div class="drawingControls" role="group" aria-label="Drawing zoom"><button aria-label="Zoom out" type="button">−</button><button type="button" aria-label="Fit to screen">Fit</button><button type="button" aria-label="Zoom in">+</button></div>';
 const surface=root.firstElementChild,img=surface.firstElementChild,[out,fit,plus]=root.querySelectorAll('button');
 const touches=new Map(),limit=src.endsWith('.svg')?14:5;
 let scale=1,panX=0,panY=0,didMove=false,begin,oldDistance,priorW=0,priorH=0;
 function bounds(){
  const w=surface.clientWidth,h=surface.clientHeight;
  const ratio=(img.naturalWidth||w)/(img.naturalHeight||h);
  const width=Math.min(w,h*ratio);
  return [w,h,width,width/ratio]
 }
 function paint(){
  const [w,h,W,H]=bounds();
  if(!w||!h||!W||!H)return;
  if(priorW&&priorH&&(W!==priorW||H!==priorH)){
   panX*=W/priorW;panY*=H/priorH;
  }
  priorW=W;priorH=H;
  const dx=Math.max(0,(W*scale-w)/2)+Math.min(w,W*scale)*.37,dy=Math.max(0,(H*scale-h)/2)+Math.min(h,H*scale)*.37;
  panX=Math.min(dx,Math.max(-dx,panX));panY=Math.min(dy,Math.max(-dy,panY));
  // Ask the browser to paint the vector at the requested pixel dimensions.
  // Enlarging a transformed bitmap would blur the measured line work.
  img.style.width=(W*scale)+'px';img.style.height=(H*scale)+'px';
  img.style.left=((w-W*scale)*.5+panX)+'px';img.style.top=((h-H*scale)*.5+panY)+'px';
  surface.style.cursor=touches.size?'grabbing':'grab';
  fit.textContent=scale===1?'Fit':(Math.round(scale*100)/100)+'×';
  out.disabled=scale<=.52;plus.disabled=scale>=limit;
 }
 function set(k,x=0,y=0,dx=0,dy=0){
   const v=Math.max(.52,Math.min(limit,k)),r=v/scale;
   panX=x+(panX-x)*r+dx;panY=y+(panY-y)*r+dy;scale=v;paint()
 }
 function pos(e){const r=surface.getBoundingClientRect();return [e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2]}
 function pair(){const [a,b]=touches.values();return [Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1])),(a[0]+b[0])/2,(a[1]+b[1])/2]}
 surface.onpointerdown=e=>{
  if(touches.size>=2||e.button!==0)return;
  surface.setPointerCapture(e.pointerId);const p=pos(e);touches.set(e.pointerId,p);
  if(touches.size===1){begin=p;didMove=false}
  else{oldDistance=pair();didMove=true}
 };
 surface.onpointermove=e=>{
  const a=touches.get(e.pointerId);if(!a)return;
  const p=pos(e);touches.set(e.pointerId,p);
  if(touches.size===2){
   const next=pair(),[old,x,y]=oldDistance;
   set(scale*next[0]/old,x,y,next[1]-x,next[2]-y);oldDistance=next;
  }else{
   if(Math.hypot(p[0]-begin[0],p[1]-begin[1])>4)didMove=true;
   if(didMove)set(scale,0,0,p[0]-a[0],p[1]-a[1])
  }
 };
 surface.onlostpointercapture=surface.onpointerup=surface.onpointercancel=e=>{
  if(!touches.delete(e.pointerId))return;
  if(!touches.size&&!didMove&&e.type==='pointerup'){if(scale>1)reset();else set(2.6,...pos(e))}
  if(!touches.size)surface.style.cursor='grab'
 };
 surface.onwheel=e=>{e.preventDefault();set(scale*Math.exp(Math.max(-.45,Math.min(.45,-e.deltaY*(e.ctrlKey?.01:.003)))),...pos(e))};
 plus.onclick=()=>set(scale*1.5);out.onclick=()=>set(scale/1.5);fit.onclick=reset;
 function reset(){panX=panY=0;set(1)}
 surface.tabIndex=0;surface.setAttribute('aria-label','Diagram. Drag or use the arrow keys to pan. Home to fit.');
 surface.onkeydown=e=>{
  const shift={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(shift){e.preventDefault();set(scale,0,0,shift[0]*26,shift[1]*26)}
  if(e.key==='Home'){e.preventDefault();reset()}
 };
 img.onload=paint;img.src=src;
 if(root._sizeObserver)root._sizeObserver.disconnect();
 root._sizeObserver=new ResizeObserver(paint);root._sizeObserver.observe(surface);paint();
}
function render(next,auto=false,restore=false,fresh=false,demoCue=null){
 const hash=next.path,lesson=pageStep(hash),local=localPages.has(hash);
 const fromHome=next.trail.at(-1)==='home'||!next.trail.length;
 const task=lesson?hash:fromHome&&!local&&isStep(byId.get(state.last))?savedRoute():next.task;
 const snap=restore&&(views.get(next.id)||readCache('altima-view-'+next.id));
 const context=local?pageStep(task):lesson;
 const same=context&&mounted===task&&!fresh&&!auto&&studio.session();
 if(!same){studio.stop();mounted=''}
 stopRead();
 entry=next;visiblePath=hash;taskPath=task;current=context||null;
 refFrom=task.startsWith('ref/')?task.split('/')[1]:'';
 returnId=state.last;
 const id=hash,draw=isDrawing(id),gallery=id==='animations',shop=id==='parts'||draw||gallery;
 const lib=id==='steps'||id==='prep'||id==='toolbox',proof=/^(ready|compare|radioFit|proof[0-4])$/.test(id),finish=id==='finished',image=imageSource(hash);
 const branch=['screen','cameras','screen-checks','camera-checks','screen-end','cameras-end'].includes(id);
 const targets={welcome:id==='home',directory:id==='more',imageView:image,library:lib,shoppingPanel:shop,recordsPanel:proof||branch,finishPanel:finish,guideArea:lesson||id==='details'};
 for(const k of Object.keys(targets))$(k).hidden=!targets[k];
 document.body.dataset.page=draw?'drawings':image?'image':lesson?'guide':id;
 document.body.classList.toggle('inSteps',id==='steps'||id==='prep');
 document.body.classList.toggle('inLibrary',lib||id==='parts');
 $('shoppingPanel').classList.toggle('partList',id==='parts');
 if(snap?.place&&!same)places.set(task,snap.place);
 if(context){
  if(lesson&&isStep(lesson)&&!refFrom&&!next.preview){state.last=lesson.id;state.phase=jobAt(hash)?.phase||'';state.visited=true;save()}
  if(!same){
   mounted=task;playOnEntry=auto;
   buildStep(context,!!places.get(task)?.enlarged&&!local,demoCue);
  }
  const book=studio.session().book;
  book.closeSheet();
  if(local){
   book.exit(false);
   document.body.classList.toggle('detailsOn',id==='details');
   if(id==='more'){menu(context);$('directory').querySelector('.more43').open=!!snap?.menuOpen}
   else if(id!=='details')book.showSheet(id);
  }else{
   book.enter();
   if(same&&snap?.place?.enlarged)studio.session().expand();
  }
 }
 if(gallery){$('shoppingPanel').innerHTML=motionIndex(sceneGroups,backTo(),byId.get(backTo()).tag,esc);enableMotionSearch(sceneGroups)}
 else if(shop)$('shoppingPanel').innerHTML=draw?drawingLibrary(backTo(),byId.get(backTo()).tag,byId,id.split('/')[1]):shoppingMarkup(backTo(),byId.get(backTo()).tag);
 if(id==='parts'&&Array.isArray(snap?.returnsOpen))$('shoppingPanel').querySelectorAll('.returns43').forEach((el,i)=>el.open=!!snap.returnsOpen[i]);
 if(image)showImage(image);
 if(id==='home'){
  $('welcome').querySelector('.srNotes').open=!!snap?.notes;
  $('welcome').querySelector('.sourceShelf').open=!!snap?.sources;
  const hero=$('heroStudio');
  hero.innerHTML=studio.markup(null);studio.launch(null);
 }
 positionHeader(context);
 if(proof)readiness();
 if(branch)$('recordsPanel').innerHTML=phasePage(id);
 if(id==='parts')$('shoppingPanel').insertAdjacentHTML('beforeend',chargePanel());
 if(lib){
  expanded=snap?.chapter??(id==='steps'&&!snap?1:null);
  find.value=(id==='steps'||id==='prep')&&snap?snap.query:'';
  find.placeholder=id==='prep'?'Find a prep check':'Find a step or part';
  find.setAttribute('aria-label',find.placeholder);
  showIndex(false);
 }
 if(finish){
 let remaining=checkable.filter(a=>!state.done.includes(a.id)),idx=unmet(gates.length);
 $("finishPanel").innerHTML='<p class="eyebrow">END OF THE GUIDE</p><h1>'+checkable.filter(s=>state.done.includes(s.id)).length+' of '+checkable.length+' checks recorded</h1><p>'+
 (idx>=0?"Checklist "+(idx+1)+" is incomplete. Keep the car parked if work has begun and safety checks are outstanding.":remaining.length?"Review the remaining steps and compare the car with your baseline.":"Review the car again after the first rain and overnight. A completed checklist cannot verify physical safety.")+
 '</p><div class="quick-links">'+(remaining.length?itemHref(remaining[0].id,"First unchecked step"):"")+(remaining[0]?.id==="checkdrive"?"":itemHref("checkdrive","Final parked test"))+itemHref("fault","Troubleshooting")+'</div>';
 }
 refresh();
 document.title=(lesson?walkthrough.title(lesson):draw?$('shoppingPanel').querySelector('h1')?.textContent||'Diagrams':describe(hash))+' | Altima SR';
 if(id==='parts'&&snap?.parts)for(const el of $('shoppingPanel').querySelectorAll('.partRow'))el.open=snap.parts.includes(el.dataset.part);
 if(gallery&&snap&&$('sceneQuery')){$('sceneQuery').value=snap.query;$('sceneQuery').oninput()}
 const y=lesson?0:snap?.y||0;
 if(id==='steps'&&!snap&&!find.value&&installSteps.includes(pageStep(entry.trail.at(-1)||'')))requestAnimationFrame(()=>{
  if(entry!==next)return;
  const row=results.querySelector('.job47[aria-current]');
  if(row&&row.getBoundingClientRect().bottom>innerHeight-20)row.scrollIntoView({block:'center'});
 });
  window.scrollTo({top:y,behavior:'instant'});
 if(!lesson&&snap?.focus)requestAnimationFrame(()=>{if(entry===next)[...document.querySelectorAll('main a[href^="#"]')].find(a=>a.hash===snap.focus&&a.getClientRects().length)?.focus({preventScroll:true})});
 if(!lesson&&y)requestAnimationFrame(()=>{
   if(entry!==next)return;
   const restored=snap?.row;
   const row=(id==='steps'||id==='prep')&&restored&&restored.width!==window.innerWidth?[...document.querySelectorAll('#routeResults .indexRow[href]')].find(x=>x.hash===restored.hash&&x.getClientRects().length):null;
   window.scrollTo({top:row?window.scrollY+row.getBoundingClientRect().top-Math.min(Math.max(96,restored.offset),window.innerHeight*.65):y,behavior:'instant'});
 });
 if(afterResume){const done=afterResume;afterResume=null;if(lesson&&done.task===task)done.run()}
}
function loadPage(){
 const hash=location.hash.slice(1),fresh=hash==='watch';
 const path=fresh?'look':valid(hash)?hash:'home';
 if(entry&&history.state?.id===entry.id&&path===visiblePath&&!fresh)return;
 remember();
 let next=history.state;
 const restored=!!(next?.altima18&&next.path===path&&pageStep(next.task)&&!fresh);
 if(!restored){
  next={altima18:true,id:keyFor(),path,task:pageStep(path)?path:start(),trail:[],preview:/^(ref|demo|motion)\//.test(path)};
  if(fresh)places.delete('look');
  history.replaceState(next,'','#'+path);
 }
 render(next,false,restored,fresh);
}
window.addEventListener('popstate',loadPage);
window.addEventListener('hashchange',loadPage);
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]');
 if(!a||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 const href=a.getAttribute('href');
 if(a.hasAttribute('download'))return;
 if(href.startsWith('#')){
  e.preventDefault();
  const dest=href.slice(1);
  if(a.id==='startBtn')visit('cover',{fresh:true});
  else if(a.dataset.watch)watch(a.dataset.watch);
  else if(a.matches('.job47,.line51,#nextStep,#previousStep')&&pageStep(dest)?.job)visit(dest,{fresh:true});
  else if(dest===taskPath&&visiblePath!==taskPath&&entry.trail.includes(taskPath))resumeTask();
  else visit(dest);
 }else if(imageSource('zoom/'+href)){
  e.preventDefault();visit('zoom/'+encodeURIComponent(href));
 }else remember();
});
loadPage();
})();

;(() => {
  'use strict';

  if (document.getElementById('v22-choice-sheet')) return;
  const native = 'select:not([multiple]):not([size]), select[size="1"]:not([multiple])';
  const bindings = new WeakMap();
  const make = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  };
  const normalize = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const icon = path => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const line = document.createElementNS(svg.namespaceURI, 'path');
    line.setAttribute('d', path);
    svg.append(line);
    return svg;
  };
  const dialog = make('dialog', 'v22-choice-sheet');
  const header = make('div', 'v22-choice-header');
  const title = make('h2', 'v22-choice-title');
  const close = make('button', 'v22-choice-close');
  const searchRow = make('label', 'v22-choice-search');
  const search = make('input');
  const list = make('div', 'v22-choice-list');
  const empty = make('p', 'v22-choice-empty', 'No matches');
  const status = make('span', 'v22-choice-live');
  let active = null;
  let rows = [];
  let cursor = -1;
  let prefix = '';
  let prefixTime = 0;

  dialog.id = 'v22-choice-sheet';
  title.id = 'v22-choice-title';
  dialog.setAttribute('aria-labelledby', title.id);
  close.type = 'button';
  close.setAttribute('aria-label', 'Close choices');
  close.append(icon('M6 6l12 12M18 6L6 18'));
  search.type = 'search';
  search.autocomplete = 'off';
  search.setAttribute('aria-label', 'Filter choices');
  searchRow.append(icon('M20 20l-4.25-4.25M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z'), search);
  list.tabIndex = 0;
  list.setAttribute('role', 'listbox');
  list.setAttribute('aria-labelledby', title.id);
  status.setAttribute('role', 'status');
  header.append(title, close);
  dialog.append(header, searchRow, list, empty, status);
  document.body.append(dialog);

  function nameFor(select) {
    if (select.getAttribute('aria-label')) return select.getAttribute('aria-label');
    const ids = select.getAttribute('aria-labelledby')?.trim().split(/\s+/) || [];
    const named = ids.map(id => document.getElementById(id)?.textContent.trim()).filter(Boolean).join(' ');
    if (named) return named;
    if (select.id === 'voice') return 'Device voice';
    const label = select.labels?.[0];
    if (label) {
      const text = [...label.childNodes].filter(node => node.nodeType === Node.TEXT_NODE)
        .map(node => node.textContent.trim()).filter(Boolean).join(' ');
      if (text) return text;
    }
    return 'Choose an option';
  }

  function kindFor(select) {
    if (select.matches('.stepJump')) return 'step';
    if (select.matches('.viewSelect')) return 'view';
    if (select.matches('.studySpeed')) return 'study-speed';
    if (select.matches('.speed')) return 'guide-speed';
    if (select.matches('.quickPace')) return 'pace';
    if (select.matches('#voice')) return 'voice';
    if (select.closest('.pickTopic')) return 'topic';
    return 'standard';
  }

  function sync(select) {
    const binding = bindings.get(select);
    if (!binding) return;
    const { trigger, value } = binding;
    const wording = select.selectedOptions[0]?.label || 'Choose';
    const title = nameFor(select);
    const label = `${title}, ${wording}`;
    if (value.textContent !== wording) value.textContent = wording;
    if (trigger.getAttribute('aria-label') !== label) trigger.setAttribute('aria-label', label);
    const disabled = select.matches(':disabled');
    if (trigger.disabled !== disabled) trigger.disabled = disabled;
    if (trigger.hidden !== select.hidden) trigger.hidden = select.hidden;
  }

  function enhance(select) {
    if (bindings.has(select)) {
      sync(select);
      return;
    }
    const trigger = make('button', 'v22-choice-trigger');
    const value = make('span', 'v22-choice-value');
    trigger.type = 'button';
    trigger.dataset.choiceKind = kindFor(select);
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-controls', dialog.id);
    trigger.setAttribute('aria-expanded', 'false');
    trigger.append(value, icon('m6 9 6 6 6-6'));
    select.classList.add('v22-choice-native');
    select.tabIndex = -1;
    select.setAttribute('aria-hidden', 'true');
    select.after(trigger);
    bindings.set(select, { trigger, value });
    sync(select);
    trigger.addEventListener('click', e=>{e.preventDefault();if(active===select)dismiss();else open(select)});
    trigger.addEventListener('keydown', event => {
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      event.preventDefault();
      open(select, event.key === 'ArrowUp');
    });
  }

  function choices() {
    const terms = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
    return [...active.options].map((option, index) => {
      const group = option.parentElement instanceof HTMLOptGroupElement ? option.parentElement : null;
      const text = option.label;
      const hint = option.title && option.title !== text ? option.title : '';
      return { index, group, text, hint, disabled: option.disabled || !!group?.disabled,
        tokens: normalize([text, hint, group?.label].filter(Boolean).join(' ')) };
    }).filter(row => terms.every(term => row.tokens.includes(term)));
  }

  function point(index, scroll = false) {
    cursor = index;
    for (const row of rows) row.el.classList.toggle('is-pointed', row.index === cursor);
    const row = rows.find(candidate => candidate.index === cursor);
    if (!row) {
      list.removeAttribute('aria-activedescendant');
      return;
    }
    list.setAttribute('aria-activedescendant', row.el.id);
    if (scroll) {
      const { top, bottom } = row.el.getBoundingClientRect();
      const edge = list.getBoundingClientRect();
      if (top < edge.top || bottom > edge.bottom) row.el.scrollIntoView({ block: 'nearest' });
    }
  }

  function showRows(prefer = active.selectedIndex, fromEnd = false) {
    list.replaceChildren();
    let lastGroup = null;
    let target = list;
    rows = choices().map(row => {
      if (row.group !== lastGroup) {
        target = list;
        if (row.group) {
          target = make('div', 'v22-choice-group');
          target.setAttribute('role', 'group');
          target.setAttribute('aria-label', row.group.label);
          const label = make('div', 'v22-choice-group-name', row.group.label);
          label.setAttribute('aria-hidden', 'true');
          target.append(label);
          list.append(target);
        }
        lastGroup = row.group;
      }
      const el = make('div', 'v22-choice-option');
      el.id = `v22-choice-option-${row.index}`;
      el.dataset.option = row.index;
      el.setAttribute('role', 'option');
      el.setAttribute('aria-selected', String(row.index === active.selectedIndex));
      if (row.disabled) el.setAttribute('aria-disabled', 'true');
      const copy = make('span', 'v22-choice-option-copy');
      const text = row.text.match(/^(.+?) · (.+)$/);
      if (text) copy.append(make('small', 'v22-choice-step-number', text[1]));
      copy.append(make('span', 'v22-choice-option-name', text ? text[2] : row.text));
      if (row.hint) copy.append(make('small', 'v22-choice-hint', row.hint));
      el.append(copy, icon('m5 12 4 4 10-10'));
      target.append(el);
      return { ...row, el };
    });
    empty.hidden = rows.length > 0;
    status.textContent = search.value ? `${rows.length} ${rows.length === 1 ? 'match' : 'matches'}` : '';
    const enabled = rows.filter(row => !row.disabled);
    const selected = enabled.find(row => row.index === prefer);
    point((selected || (fromEnd ? enabled.at(-1) : enabled[0]))?.index ?? -1, true);
  }

  function open(select, fromEnd = false) {
    if (select.matches(':disabled') || !select.options.length || dialog.open) return;
    sync(select);
    active = select;
    const { trigger } = bindings.get(select);
    title.textContent = nameFor(select);
    dialog.dataset.choiceKind = trigger.dataset.choiceKind;
    search.value = '';
    search.placeholder = trigger.dataset.choiceKind === 'step' ? 'Find a step' : 'Filter choices';
    searchRow.hidden = select.options.length < 9;
    prefix = '';
    trigger.setAttribute('aria-expanded', 'true');
    showRows(select.selectedIndex, fromEnd);
    dialog.show();
    placeMenu();
    if (!dialog.open) return;
    list.focus({ preventScroll: true });
    point(cursor, true);
  }

  let placementFrame = 0;
  function placeMenu() {
    if (!active || !dialog.open) return;
    const trigger = bindings.get(active).trigger;
    const anchor = trigger.getBoundingClientRect();
    const viewport = window.visualViewport;
    const width = viewport?.width ?? innerWidth;
    const height = viewport?.height ?? innerHeight;
    const left = (viewport?.offsetLeft ?? 0) + 10;
    const top = (viewport?.offsetTop ?? 0) + 10;
    const right = left + width - 20;
    const bottom = top + height - 20;
    const anchorVisible = anchor.right > left && anchor.left < right &&
      anchor.bottom > top && anchor.top < bottom;
    if (!anchorVisible && document.activeElement !== search) {
      dismiss(false);
      return;
    }

    const below = Math.max(0, bottom - anchor.bottom - 5);
    const above = Math.max(0, anchor.top - top - 5);
    const preferredHeight = searchRow.hidden ? 240 : 395;
    const down = below >= Math.min(preferredHeight, above);
    const room = down ? below : above;
    const overlayAnchor = !anchorVisible || room < Math.min(195, bottom - top);
    const menuWidth = Math.max(1, Math.min(right - left, searchRow.hidden ? 276 : 476));
    const maxHeight = Math.max(1, Math.min(overlayAnchor ? bottom - top : room, 480));
    const x = Math.max(left, Math.min(right - menuWidth, anchor.left));
    Object.assign(dialog.style, {
      margin: '0', inset: 'auto', inlineSize: menuWidth + 'px',
      maxBlockSize: maxHeight + 'px', left: x + 'px'
    });
    const dialogHeight = dialog.offsetHeight;
    const y = overlayAnchor ? bottom - dialogHeight : down ? anchor.bottom + 5 : anchor.top - dialogHeight - 5;
    dialog.style.top = Math.max(top, Math.min(bottom - dialogHeight, y)) + 'px';
  }

  function schedulePlacement() {
    if (!active || placementFrame) return;
    placementFrame = requestAnimationFrame(() => {
      placementFrame = 0;
      placeMenu();
    });
  }

  window.addEventListener('resize', schedulePlacement);
  window.visualViewport?.addEventListener('resize', schedulePlacement);
  window.visualViewport?.addEventListener('scroll', schedulePlacement);
  window.addEventListener('popstate', () => dismiss(false));
  window.addEventListener('hashchange', () => dismiss(false));
  document.addEventListener('pointerdown', event => {
    if (active && !dialog.contains(event.target) && !bindings.get(active).trigger.contains(event.target)) dismiss(false);
  }, true);
  document.addEventListener('keydown', event => {
    if (active && event.key === 'Escape') {
      event.stopImmediatePropagation();
      event.preventDefault();
      dismiss();
    }
  }, true);
  document.addEventListener('scroll', event => {
    if (active && !dialog.contains(event.target)) schedulePlacement();
  }, true);
  document.addEventListener('focusin', event => {
    if (!active) return;
    if (dialog.contains(event.target)) schedulePlacement();
    else if (event.target !== bindings.get(active).trigger) dismiss(false);
  });

  function dismiss(restoreFocus = true) {
    if (!active) return;
    const { trigger } = bindings.get(active);
    active = null;
    cancelAnimationFrame(placementFrame);
    placementFrame = 0;
    trigger.setAttribute('aria-expanded', 'false');
    if (dialog.open) dialog.close();
    if (restoreFocus && trigger.isConnected && trigger.getClientRects().length) trigger.focus({ preventScroll: true });
  }

  function choose(index) {
    if (!active || !rows.some(row => row.index === index && !row.disabled)) return;
    const select = active;
    const changed = select.selectedIndex !== index;
    dismiss();
    if (!changed) return;
    select.selectedIndex = index;
    sync(select);
    select.dispatchEvent(new Event('input', { bubbles: true }));
    select.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function move(key) {
    const enabled = rows.filter(row => !row.disabled);
    if (!enabled.length) return;
    const current = enabled.findIndex(row => row.index === cursor);
    const jump = Math.max(1, Math.floor(list.clientHeight / 58) - 1);
    const index = key === 'Home' ? 0 : key === 'End' ? enabled.length - 1
      : Math.max(0, Math.min(enabled.length - 1, current + ({
        ArrowDown: 1, ArrowUp: -1, PageDown: jump, PageUp: -jump
      })[key]));
    point(enabled[index].index, true);
  }

  dialog.addEventListener('keydown', event => {
    if (!active || event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
    if (event.key === 'Tab' && (event.shiftKey ? event.target === close : event.target === list)) {
      // Resume native tab order from the trigger instead of the dialog's position at the end of the document.
      dismiss();
      return;
    }
    const inSearch = event.target === search;
    const inList = event.target === list;
    if ((event.key === 'Enter' && (inSearch || inList)) || (event.key === ' ' && inList)) {
      event.preventDefault();
      choose(cursor);
    } else if (inList && ['ArrowDown', 'ArrowUp', 'Home', 'End', 'PageDown', 'PageUp'].includes(event.key)) {
      event.preventDefault();
      move(event.key);
    } else if (inSearch && ['ArrowDown', 'ArrowUp'].includes(event.key)) {
      event.preventDefault();
      list.focus({ preventScroll: true });
      if (event.key === 'ArrowUp') move('End');
    } else if (inList && event.key.length === 1) {
      event.preventDefault();
      if (!searchRow.hidden) {
        search.focus();
        search.value += event.key;
        showRows();
        return;
      }
      const now = performance.now();
      prefix = (now - prefixTime < 600 ? prefix : '') + normalize(event.key);
      prefixTime = now;
      const row = rows.find(candidate => !candidate.disabled && candidate.tokens.startsWith(prefix));
      if (row) point(row.index, true);
    }
  });
  dialog.addEventListener('cancel', event => { event.preventDefault(); dismiss(); });
  let backdrop = false;
  dialog.addEventListener('pointerdown', event => { backdrop = event.target === dialog; });
  dialog.addEventListener('click', event => {
    if (backdrop && event.target === dialog) {
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dismiss();
    }
    backdrop = false;
  });
  close.addEventListener('click', dismiss);
  search.addEventListener('input', () => { if (active) showRows(); });
  list.addEventListener('click', event => {
    const option = event.target.closest('[data-option]');
    if (option) choose(Number(option.dataset.option));
  });

  for (const select of document.querySelectorAll(native)) enhance(select);
  // Programmatic changes update the form element first. Its existing handlers remain in control.
  const syncChoices = () => document.querySelectorAll('select.v22-choice-native').forEach(sync);
  document.addEventListener('change', event => {
    if (bindings.has(event.target)) queueMicrotask(syncChoices);
  }, true);
  document.addEventListener('input', event => {
    if (bindings.has(event.target)) queueMicrotask(syncChoices);
  }, true);
  document.addEventListener('viewchange', () => queueMicrotask(syncChoices), true);
  new MutationObserver(records => {
    const dirty = new Set();
    for (const record of records) {
      const owner = record.target.closest?.('select.v22-choice-native');
      if (owner) dirty.add(owner);
      for (const node of record.addedNodes) {
        if (node.nodeType !== Node.ELEMENT_NODE || dialog.contains(node)) continue;
        if (node.matches(native)) enhance(node);
        node.querySelectorAll(native).forEach(enhance);
      }
    }
    for (const select of dirty) sync(select);
    if (!active) return;
    if (!active.isConnected || active.matches(':disabled') || !bindings.get(active).trigger.getClientRects().length) dismiss(false);
    else if (dirty.has(active)) showRows(cursor);
  }).observe(document.body, {
    childList: true, subtree: true, attributes: true,
    attributeFilter: ['disabled', 'selected', 'label', 'aria-label', 'aria-labelledby', 'hidden'],
  });
})();
