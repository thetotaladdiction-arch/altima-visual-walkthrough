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
state.reviewVersion=1;
const checked=k=>state.proof[k]===true&&!state.review[k];
const completed=i=>gates[i].items.every((_,j)=>checked(i+"-"+j));
const unmet=n=>gates.findIndex((g,i)=>i<n&&!completed(i));
const allowed=s=>s.gate<=0||unmet(s.gate)<0;
const isStep=s=>steps.includes(s);
const itemHref=(id,title)=>'<a href="#'+id+'">'+esc(title)+'</a>';
const stepName=s=>isStep(s)?s.tag+" of "+(prepSteps.includes(s)?prepSteps.length:installSteps.length):s.tag;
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
 <p><strong>Screen first · fit pending</strong><br>Leave the 360° kit for later. Joying says its Altima adapter replaces Connects2. Keep the original radio installed until all four checks pass.</p>
 ${altimaRadioMap()}
 <details><summary>Open items · ${relevant.length} radio &amp; shared · ${added} camera</summary>
 <p>The counts refer to lessons. The 13 camera lessons can wait. Automatic factory rear view in Reverse still needs confirmation for the screen alone.</p>
 <dl><dt>What Joying confirmed</dt><dd>Joying expects the steering buttons and parking alerts to work and offers a USB adapter. The bench demo shows the screen in the frame. The metal receiver is separate. It does not show where the receiver mounts in the Altima.</dd>
 <dt>Before paying</dt><dd>Match the frame, receiver support, cable clearance, adapter ID and wiring diagram to the 8-inch standard system. Confirm the factory camera supply, video and Reverse signal with the 360° kit unplugged. Check phone and voice controls, data on both USB ports, antenna power and return terms.</dd>
 <dt>Free Nissan references</dt><dd>Six accessory guides describe a delay after shutdown with doors closed and another after battery isolation. The seven guides disagree on clamp torque. Do not use them as the radio service procedure.
 <br><a href="https://www.nissan-techinfo.com/asistgc_1/USENG/diskdocs/1/W/X/1WX32.PDF#page=6" rel="noreferrer">Recorder · p. 6, 20</a> · <a href="https://www.nissan-techinfo.com/asistgc_1/USENG/diskdocs/1/X/K/1XK39.PDF#page=5" rel="noreferrer">USB · p. 5, 8</a> · <a href="https://www.nissan-techinfo.com/asistgc_1/USENG/diskdocs/1/W/Z/1WZ6.PDF#page=24" rel="noreferrer">Virtual key · p. 24</a></dd>
 <dt>Before removal</dt><dd>In Nissan’s 2025 Altima <b>SM25EA0L34</b> or equivalent service data, verify battery timing and clamp torque, the 8-inch radio connector locks and the bracket refit. Check the adapter against the factory diagrams. Leave unknown plugs connected.</dd>
 <dt>Before restoring power</dt><dd>Get the reconnection and reset list for this car. Check window initialization, idle learning and climate settings. Compare the <a href="https://lemon-manuals.la/Nissan-Datsun/2024/Altima%20S/Repair%20and%20Diagnosis/Electrical/Motors%2C%20Switches%2C%20Relays/Power%20Supply%2C%20Ground%20And%20Circuit%20Elements/Basic%20Inspection/Power%20Supply%2C%20Ground%20Circuit%20Elements/Additional%20Service%20When%20Removing%20Battery%20Negative%20Terminal/After%20Work%20Procedure/" rel="noreferrer">2024 reset list</a> and confirm which items apply to your 2025. Keep the original unit, brackets and wiring for a return to stock.</dd></dl>
 <p>${relevant.map(s=>itemHref(s.id,({off:'Isolation',plugs:'Factory plugs',main:'Adapter',antenna:'Antenna',reconnect:'Reconnect',close:'Refit',restore:'Recovery'})[s.id])).join(' · ')}</p>
 <p>The added cameras have separate checks for inputs, routing, mounts and calibration. Those checks still apply if you install the kit.</p>
 <p><a href="https://www.nissan-techinfo.com/?tab=publications" rel="noreferrer">Nissan publications</a> · <a href="https://rts.i-car.com/crn-1934.html" rel="noreferrer">Find Nissan’s eWD</a></p>
 </details>
 <a class="radioJump" href="#compare">Radio checks before and after →</a>
 </aside>`;
}
function altimaRadioMap(){
 const base='https://lemon-manuals.la/Nissan-Datsun/2025/Altima%20SR%2C%20AWD/Repair%20and%20Diagnosis/Electrical/Wiring%20Diagrams/System%20Wiring%20Diagrams/Radio/';
 const ref=(url,label)=>'<a rel="noreferrer" href="'+url+'">'+label+'</a>';
 return `<details class="srCircuit">
 <summary>Factory wiring · 8-inch, non-Bose</summary>
 <p>On the factory radio, <b>M131</b> tells the screen when to switch. <b>M132</b> handles camera power and video. The adapter must handle both with the 360° kit unplugged.</p>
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
 <dl><dt>Both USB ports</dt><dd>The front USB ports share a controller with a data link to M133. Confirm data on both ports. Charging alone cannot verify this.</dd>
 <dt>AM/FM reception</dt><dd>M134 includes a separate antenna amplifier feed. Match the plug and power lead before choosing an adapter.</dd>
 <dt>Steering controls</dt><dd>The switches connect through the instrument cluster. Check the decoder for volume, track, call and voice functions.</dd></dl>
 <p>2025 SR AWD · third-party wiring diagrams<br>${ref(base+'#S29367551872025062500000','14 · Radio')} · ${ref(base+'#S07051191382025062500000','15 · USB and antenna')} · ${ref(base+'#S30198130862025062500000','16 · Controls')} · ${ref('https://lemon-manuals.la/Nissan-Datsun/2025/Altima%20SR%2C%20AWD/Repair%20and%20Diagnosis/Electrical/Wiring%20Diagrams/System%20Wiring%20Diagrams/Navigation/#S04799181352025062500000','20 · Rear camera')}</p>
 </details>`;
}
function radioChecks(){
 return `<aside class="radioReview">
 <h3>Radio only · final parked checks</h3>
 <p>First, record whether the factory screen switches to the rear camera automatically in Reverse. That gives you a baseline. It does not establish what the new receiver will do. Repeat only after documented refit, power restoration and resets. Leave the 360° work for the separate camera checklists.</p>
 <details><summary>How to check the radio safely</summary>
 <p>Check secure mounting, clear vents, hazard access and unobstructed sight lines. Compare startup warnings, key detection, USB data, wheel buttons, calls, speakers and shutdown with the original radio.</p>
 <p>Use the <a href="#reverse">parked Reverse procedure</a> in a clear, level outdoor area with the trunk shut and brakes secured. Do not move the car. The live rear image should appear automatically within two seconds of R, stay visible while in Reverse and reappear the next time you select Reverse. Compare the direction and coverage with the factory display. Check the rear sonar tone and each display separately. Have any uncertain safety function checked professionally. Never stage a hazard or place a test emergency call.</p>
 <p><strong>Keep the car parked</strong> if the image is delayed, frozen, missing or requires opening an app, or if a warning, missing alert or unsafe fit remains. Have the fault corrected or the original equipment restored before driving.</p>
 <p>This is a field check. The <a href="https://www.law.cornell.edu/cfr/text/49/571.111" rel="noreferrer">federal timing benchmark</a> has its own test conditions. See <a href="${manual}227" rel="noreferrer">Nissan RearView Monitor</a>.</p>
 </details></aside>`;
}
function radioRefit(){
 const fit=completed(0)
  ? 'Review your saved fit evidence. A checked box cannot verify the installation.'
  : 'Preview only. Leave the battery and radio connected until the fit and service checks pass.';
 return `<section class="radioReview srRadioFit">
  <h3>Screen only · before power</h3>
  <p><strong>${fit}</strong> ${itemHref('proof0','Check fit and power')}</p>
  <p>Leave the four-camera harness out. Keep the original rear camera connected through the verified Altima adapter.</p>
  <dl><dt>Receiver and display</dt><dd>Use the exact frame instructions and the Nissan radio procedure. Check the receiver mount, every fastener and the screen support. The bench demo does not establish how the metal case attaches.</dd>
  <dt>Wiring and trim</dt><dd>Follow the documented sequence for securing cables, brackets and trim. Verify connector locks, grounds, cable clearance and cooling space. Keep the hazard button, passenger indicator, air vents and sight lines clear.</dd>
  <dt>Stop if anything is uncertain</dt><dd>Do not energize loose or undocumented wiring. Keep the car parked and use the factory restoration procedure or qualified help if needed.</dd></dl>
  <a class="radioJump" href="#reconnect">Screen only · review power checks →</a>
  <details><summary>Installing the 360° kit now?</summary><p>Continue on the full camera path only with the matching kit and documentation. All camera checklists still apply.</p><a class="radioJump" href="#avm">Review camera inputs →</a></details>
 </section>`;
}
function readiness(){
 if(visiblePath==='radioFit'){$('recordsPanel').innerHTML=radioRefit();return}
 const saved=[...gates.keys()].filter(completed).length;
 if(visiblePath==='compare'){
  const field=(name,brand,label)=>'<label><span>'+brand+'</span><input type="text" aria-label="'+esc(label+' '+brand)+'" data-field="'+name+'" value="'+esc(state.fields[name]??'')+'" placeholder="Result" autocomplete="off"></label>';
  $('recordsPanel').innerHTML='<div class="comparisonPage">'+radioChecks()+'<p>Use the same phone and data leads for both tests.</p><p class="saveState" role="status">'+progress()+'</p>'+
   labels.map((name,i)=>'<fieldset><legend>'+esc(name)+'</legend><div>'+field('b'+i+'0','Nissan · Before',name)+field('b'+i+'1','Joying · After',name)+'</div></fieldset>').join('')+'</div>';
  return;
 }
 const only=visiblePath.startsWith('proof')?Number(visiblePath.slice(-1)):-1;
 const status='<p class="checkSummary">'+saved+' of '+gates.length+' checklists complete</p>';
 const hint='<p class="saveState" role="status">'+progress()+'</p>';
 if(only<0){
  $('recordsPanel').innerHTML=status+'<p>Start with checklist 1 for the radio. Use 2–5 for the added 360° cameras. Confirm later checks again if an earlier result changes.</p>'+hint+
   '<div class="checkMenu">'+gates.map((g,i)=>'<a href="#proof'+i+'"><b>'+String(i+1).padStart(2,'0')+'</b><span>'+esc(g.title)+'</span><small>'+g.items.filter((_,j)=>checked(i+'-'+j)).length+' / '+g.items.length+'</small></a>').join('')+'</div>'+
   '<div class="quick-links">'+itemHref('compare','Radio · before & after')+'<a href="Altima-Joying-Installation.pdf" download>Save a blank PDF</a></div><p>The PDF has separate fields for your notes.</p>';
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
 const resume=steps.includes(last)&&(state.visited||state.done.length||places.has(last.id));
 $("startBtn").href="#cover";
 $("startBtn").textContent="Start installation";
 $("srResume").href="#"+last.id;
 $("srResume").hidden=!resume;
 $("srResume").textContent="Resume "+last.tag.toLowerCase()+" · "+walkthrough.title(last);
 $("srCount").textContent=checkable.filter(s=>state.done.includes(s.id)).length+' / '+checkable.length+' checks';
 $("srContinue").textContent=resume?walkthrough.title(last):'Start parked with the factory radio still installed.';
 $("srFit").textContent=completed(0)?'Review fit record':'Fit pending';
  $('welcome').querySelector('.status-card a[href="#layout"]').hidden=(resume&&last.id==='layout')||(!$('backGuide').hidden&&taskPath==='layout');
 $("gateTitle").textContent=completed(0)?"Your fit record":"Preview only · Fit unconfirmed";
 $("homeGate").textContent=completed(0)?"You marked the first checklist complete. Review the recorded evidence before touching the car.":"In-car mounting and the exact harness are still unverified. Keep the Nissan radio installed until the first checklist passes.";
}
function sourceLinks(s){
 return '<div class="step-sources"><strong>SOURCES AND RELATED STEPS</strong>'+s.refs.map(([name,url])=>'<a href="'+esc(reference(s,url))+'" '+(url.startsWith('#')?'':'rel="noopener noreferrer"')+'>'+esc(url===cams[1]?'Camera reference · included in the 360° option':name)+'</a>').join('')+'</div>';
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
function buildStep(s,expanded=false){
 const ix=steps.indexOf(s),inTray=tools.includes(s),locked=!allowed(s);
 const evidence=altimaEvidence.get(s.id);
 const extra=["baseline","function","mounted","checkdrive"].includes(s.id)?itemHref("compare","Fill in the before and after record"):s.id==="kit"?itemHref("proof0","Review the four checks before disassembly"):"";
 $("stepHost").innerHTML='<article class="step-article"><h2 id="title" data-read tabindex="-1">'+esc(walkthrough.title(s))+'</h2>'+
 '<div '+(s.gate>0?'data-read':'')+'>'+headerNotice(s)+'</div>'+
 '<div class="prepLine">'+(!evidence.hold&&s.use?'<p class="supply" data-read><strong>Have ready</strong> '+esc(s.use)+'</p>':'')+'<button type="button" id="seeKit" class="readLink">'+(evidence.hold?'What to verify':'See tools &amp; uses')+'</button></div>'+
 '<div class="step-main">'+studio.markup(s)+'<div class="task-list"><p class="eyebrow actions-heading">THREE ACTIONS IN ORDER</p><ol class="action-list">'+
 s.actions.map((a,i)=>'<li><button type="button" aria-label="Listen from action '+(i+1)+'" title="Listen from here">'+(i+1)+'</button><p data-read>'+esc(a)+'</p></li>').join('')+
 '</ol><p class="action-note">Tap a number to play from that action.</p></div></div><div class="check-card '+(s.stop?"stop":"")+'"><strong>'+(s.stop?'Pause':'Check')+'</strong><p data-read>'+esc(s.check)+'</p></div>'+
 '<div id="companion"></div><section class="ref-layout">'+(!evidence.hold?imagePanel(s):'')+'<div class="help-copy"><p class="eyebrow">DETAILS &amp; PRECAUTIONS</p>'+(s.tip?'<p class="step-tip" data-read>'+esc(s.tip)+'</p>':'')+scopeNote(s)+sourceLinks(s)+'</div></section>'+(extra?'<div class="quick-links">'+extra+'</div>':'')+
 (evidence.hold?'<p class="locked">Location reference only. Confirm on your car before doing any work.</p>':refFrom||ix<0||entry.preview?'':
 entry.screenOnly&&s.id==='reverse'?'<p>Record the factory rear view in <a href="#compare">Before &amp; after</a>. Check the four-camera system separately if added.</p>':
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
  $("stepHost").querySelector('.studio').prepend(alert);
 }
 if(entry.screenOnly&&s.id==='reverse'){
  const host=$('stepHost');
  host.querySelector('.studio').dataset.factoryRear='true';
  host.querySelector('#title').textContent='Check the factory rear camera';
  host.querySelector('.visual-caption').textContent='Keep the 360° harness out. Look for automatic switching to the original camera and a live image of the area behind the closed trunk.';
  host.querySelector('.action-list li:last-child p').textContent=walkthrough.factoryCheck[0];
  host.querySelector('.check-card p').textContent=walkthrough.factoryCheck[1];
 }
 const lessonPath=taskPath;
 const sequence=!refFrom&&isStep(s)&&!taskPath.startsWith('demo/')&&!entry.preview;
 const nextLesson=steps[ix+1];
 const keepGoing=sequence&&s.gate===0&&!s.stop&&nextLesson?.gate===0;
 studio.launch(s,stopRead,places.get(lessonPath),{
  to:move,resume:resumeTask,
  auto:playOnEntry,expanded,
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
  const list=inTray?tools:prepSteps.includes(s)?prepSteps:isStep(s)?installSteps:recovery;
 const i=list.indexOf(s),prev=list[i-1],next=list[i+1];
 const end=s.id==='off'?'cover':isStep(s)?"finished":backTo();
 if(evidence.hold||s.id==='baseline')$('stepHost').querySelector('.help-copy').prepend(altimaEvidence.card(s.id));
 for(const k of ["previousStep"]){$(k).href="#"+(prev?.id||(isStep(s)?"home":backTo()));$(k).textContent=prev?"Previous":isStep(s)?"Home":"Return";}
 for(const k of ["nextStep"]){$(k).href="#"+(next?.id||end);$(k).textContent=next?"Next":s.id==='off'?'Step 1':(isStep(s)?"Review":"Return");}
 $("navPosition").textContent=(i+1)+" / "+list.length;
 if(!refFrom){
   if(s.id==='usb') $('nextStep').href='#radioFit';
   if(entry.screenOnly){
    const flow={reconnect:['radioFit','function'],function:['reconnect','reverse'],reverse:['function','compare']};
    if(flow[s.id]){
     $('previousStep').href='#'+flow[s.id][0];
     $('nextStep').href='#'+flow[s.id][1];
     if(s.id==='reverse')$('nextStep').textContent='Compare';
    }
   }
 }
 if(refFrom){
 const chain={park:"minus",minus:"off"},follow=chain[s.id];
 for(const id of ["previousStep"]){$(id).href="#"+refFrom;$(id).textContent="Return";}
 for(const id of ["nextStep"]){$(id).href=follow&&refFrom!==follow?"#ref/"+refFrom+"/"+follow:"#"+refFrom;$(id).textContent=follow&&refFrom!==follow?"Continue":"Return";}
 $("navPosition").textContent="Reference";
 }
 $("stepCount").textContent=stepName(s).toUpperCase();
 $("phaseLabel").textContent=s.ch.toUpperCase();
 $("headerPosition").textContent=stepName(s);
 $("readingBar").style.width=(i+1)*100/list.length+"%";

}

// Each page owns its browser entry and the location of the step it came from.
let visiblePath='',taskPath='',mounted='',entry=null,playOnEntry=false,afterResume=null;
const places=new Map(),views=new Map(),find=$('stepSearch'),results=$('routeResults');
let expanded=null;
const localPages=new Set(['art','gear','prefs','result','test','details','more']);
const titles={home:'Project overview',steps:'Installation',prep:'Prep',toolbox:'Tool library',drawings:'Diagrams',animations:'3D animations',ready:'Checks',parts:'Buying guide',radioFit:'Screen refit',finished:'Final review',compare:'Before & after',more:'More',art:'Step visual',gear:'Tools',prefs:'Playback',result:'Check result',test:'Parked test',details:'Instructions'};
function pageStep(path){
 const p=path.split('/');
 if(p.length===1)return byId.get(path);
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
const start=()=>isStep(byId.get(state.last))?state.last:'look';
function describe(path){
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
if(oldPlace?.id===state.last&&oldPlace.place)places.set(state.last,oldPlace.place);
if('scrollRestoration' in history)history.scrollRestoration='manual';
function remember(){
 if(!entry)return;
 if(mounted&&studio.session()){
  const place=studio.session().remember();
  const wide=document.body.classList.contains('big-model');
  if(visiblePath===mounted)place.enlarged=wide;
  else place.enlarged=places.get(mounted)?.enlarged;
  places.set(mounted,place);
  if(mounted===state.last)writeCache('altimaPlace14',{id:state.last,place});
 }
 const row=(visiblePath==='steps'||visiblePath==='prep')?[...document.querySelectorAll('#routeResults .indexRow[href]')].find(x=>x.getClientRects().length&&x.getBoundingClientRect().bottom>125):null;
 const snapshot={
  row:row?{hash:row.hash,offset:row.getBoundingClientRect().top,width:window.innerWidth}:null,
  focus:document.activeElement?.closest('a[href^="#"]')?.hash,notes:$('welcome').querySelector('.srNotes').open,
  y:window.scrollY,place:places.get(taskPath),chapter:expanded,
  query:visiblePath==='steps'||visiblePath==='prep'?find.value:$('sceneQuery')?.value||'',
  parts:[...$('shoppingPanel').querySelectorAll('details.partRow[open]')].map(x=>x.dataset.part)
 };
 views.set(entry.id,snapshot);
 writeCache('altima-view-'+entry.id,snapshot);
}
function pauseAndSave(){studio.pause();stopRead();remember()}
window.addEventListener('pagehide',pauseAndSave);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseAndSave()});
function fallback(){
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
function visit(path,{replace=false,auto=false,fresh=false,root=false}={}){
 if(path==='watch'){path='look';fresh=true}
 // The final link of an isolation reference returns to the exact entry that opened the chain.
 if(visiblePath.startsWith('ref/')&&path===refFrom){
  const origin=entry.trail.findLastIndex(p=>!p.startsWith('ref/'));
  if(origin>=0){history.go(origin-entry.trail.length);return}
  replace=true;
 }
 if(!valid(path))return;
 if(path==='compare'&&visiblePath==='reverse'&&entry.trail.at(-1)==='compare'){history.back();return}
 if(path==='radioFit'&&visiblePath==='reconnect'&&entry.screenOnly&&entry.trail.at(-1)==='radioFit'){history.back();return}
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
 const scoped=dest&&['reconnect','function','reverse'].includes(dest.id);
 const screenOnly=!!(scoped&&(visiblePath==='radioFit' || (dest.id==='reverse'&&visiblePath==='compare') || switching&&entry.screenOnly || (!switching&&state.screenOnly&&dest.id===state.last&&visiblePath==='home')));
 const next={altima18:true,path,trail,task,id:keyFor(),preview:dest?preview:entry.preview,screenOnly:dest?screenOnly:entry.screenOnly};
 history[replace?'replaceState':'pushState'](next,'','#'+path);
 render(next,auto,false,fresh);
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
  const keys=q.split(/\s+/);
  const pool=num?.[1]==='step'?installSteps:visiblePath==='prep'||num?.[1]?prepSteps:installSteps;
  const hits=num?pool.slice(+num[2]-1,+num[2]):(visiblePath==='prep'?prepSteps:[...installSteps,...recovery,...prepSteps]).filter(s=>{
   const body=[s.title,walkthrough.title(s),s.ch,s.id,...s.actions,s.caption,s.check,s.tip,s.use,s.tag,specials[s.id],altimaEvidence.get(s.id).detail].join(' ').toLowerCase();
   return keys.every(k=>body.includes(k))
  }).sort((a,b)=>Number(b.title.toLowerCase().includes(q))-Number(a.title.toLowerCase().includes(q)));
  results.innerHTML='<div class="hits chapterList"><p role="status">'+(hits.length?hits.length+(hits.length===1?' match':' matches'):'No matches. Try a step number or a shorter name.')+'</p>'+hits.map(s=>stepLink(s,anchor)).join('')+'</div>';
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
   '<a class="sectionJump" href="#cover">Step 1 · Remove the factory screen</a></div>';
  return;
 }
 const names=['Prep','Factory radio','Fit the screen','Test the screen','Camera locations','Mounts & reassembly','Calibration','Final checks','Troubleshooting'];
 results.innerHTML='<div class="chapterList">'+guide.map((g,i)=>{
  if(!i)return '';
  const items=chapterItems(g,i),ns=items.map(s=>installSteps.indexOf(s)+1);
  const span=ns[0]?(ns.length>1?String(ns[0]).padStart(2,'0')+'–'+String(ns.at(-1)).padStart(2,'0'):String(ns[0])):'Help';
  const open=expanded===i;
  return '<section data-section="'+i+'"><h2><button type="button" data-route="'+i+'" aria-expanded="'+open+'" aria-controls="chapter-'+i+'"><span>'+span+'</span><b>'+esc(names[i])+'</b><i aria-hidden="true"></i></button></h2>'+
   '<div id="chapter-'+i+'"'+(open?'':' hidden')+'>'+items.map(s=>stepLink(s,anchor)).join('')+'</div></section>';
 }).join('')+'<a class="sectionJump" href="#prep">Prep · Fit, tools and power</a></div>';
}
function jumpToGroup(i,current=false){
 const section=results.querySelector('[data-section="'+i+'"]');
 if(!section)return;
 expanded=expanded===i&&!current?null:i;
 for(const button of results.querySelectorAll('button[data-route]')){
  const show=Number(button.dataset.route)===expanded;
  button.setAttribute('aria-expanded',String(show));
  $(button.getAttribute('aria-controls')).hidden=!show;
 }
 const position=current?section.querySelector('[aria-current="step"]'):null;
 const pad=find.parentElement.getBoundingClientRect().bottom+6;
 const sectionTop=section.getBoundingClientRect().top;
 const focusTop=position?.getBoundingClientRect().top||0;
 if(expanded!==null||sectionTop<pad||sectionTop>innerHeight-56)
  window.scrollBy({top:Math.max(sectionTop-pad,focusTop-Math.max(pad+10,innerHeight*.4)),behavior:'instant'});
}
results.addEventListener('click',e=>{
 const b=e.target.closest('button[data-route]');
 if(b){jumpToGroup(+b.dataset.route);b.focus({preventScroll:true})}
});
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
$('srHub').innerHTML=destinations.map(([path,label])=>'<a href="#'+path+'">'+altimaSymbol(path)+'<span>'+esc(label)+'</span></a>').join('');
function menu(s){
 const link=([path,label])=>'<a href="#'+path+'">'+altimaSymbol(path)+'<span>'+label+'</span><i aria-hidden="true"></i></a>';
 const group=(title,items)=>'<section><h2>'+esc(title)+'</h2>'+items.map(link).join('')+'</section>';
 const task=[['details','Written instructions'],['gear','Tools & precautions'],['art',s.art==='dash'?'Control drawing':'Step drawing'],['prefs','Playback & text']];
 const library=[['prep','Prep'],...destinations];
 $('directory').innerHTML='<a class="profileLink" href="#home"><img src="art/sr-flash.svg" alt=""><span><b>Altima <em>SR</em></b><small>Project overview</small></span><i aria-hidden="true"></i></a><div class="menuGroups">'+group('Reference',library)+group(s.tag+' · '+walkthrough.title(s),task)+'</div>';
}
function positionHeader(s){
 const target=parent(),hasParent=entry.trail.length>0;
 const backLink=$('returnTask'),direct=$('backGuide');
 backLink.hidden=visiblePath==='home';backLink.classList.toggle('noTrail',!hasParent);
 backLink.href='#'+target;backLink.textContent=target==='home'?'Overview':hasParent?'Back':describe(target);
 backLink.onclick=e=>{e.preventDefault();back()};
 direct.hidden=visiblePath==='home'||target===taskPath||visiblePath===taskPath||(!state.visited&&!state.done.length&&taskPath==='look');
 direct.href='#'+taskPath;direct.textContent=pageStep(taskPath).tag;
 direct.setAttribute('aria-label',direct.textContent+' · Resume guide');
 direct.onclick=e=>{e.preventDefault();if(entry.trail.includes(taskPath))resumeTask();else visit(taskPath)};
 $('pageName').textContent=describe(visiblePath);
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
function render(next,auto=false,restore=false,fresh=false){
 const hash=next.path,lesson=pageStep(hash),local=localPages.has(hash);
 const fromHome=next.trail.at(-1)==='home'||!next.trail.length;
 const task=lesson?hash:fromHome&&!local&&isStep(byId.get(state.last))?state.last:next.task;
 const snap=restore&&(views.get(next.id)||readCache('altima-view-'+next.id));
 const context=local?pageStep(task):lesson;
 const same=context&&mounted===task&&!fresh&&!auto&&!!entry?.screenOnly===!!next.screenOnly&&studio.session();
 if(!same){studio.stop();mounted=''}
 stopRead();
 entry=next;visiblePath=hash;taskPath=task;current=context||null;
 refFrom=task.startsWith('ref/')?task.split('/')[1]:'';
 returnId=state.last;
 const id=hash,draw=isDrawing(id),gallery=id==='animations',shop=id==='parts'||draw||gallery;
 const lib=id==='steps'||id==='prep'||id==='toolbox',proof=/^(ready|compare|radioFit|proof[0-4])$/.test(id),finish=id==='finished',image=imageSource(hash);
 const targets={welcome:id==='home',directory:id==='more',imageView:image,library:lib,shoppingPanel:shop,recordsPanel:proof,finishPanel:finish,guideArea:lesson||id==='details'};
 for(const k of Object.keys(targets))$(k).hidden=!targets[k];
 document.body.dataset.page=draw?'drawings':image?'image':lesson?'guide':id;
 document.body.classList.toggle('inSteps',id==='steps'||id==='prep');
 document.body.classList.toggle('inLibrary',lib||id==='parts');
 $('shoppingPanel').classList.toggle('partList',id==='parts');
 if(snap?.place&&!same)places.set(task,snap.place);
 if(context){
  if(lesson&&isStep(lesson)&&!refFrom&&!next.preview){state.last=lesson.id;state.screenOnly=!!next.screenOnly;state.visited=true;save()}
  if(!same){
   mounted=task;playOnEntry=auto;
   buildStep(context,!!places.get(task)?.enlarged&&!local);
  }
  const book=studio.session().book;
  book.closeSheet();
  if(local){
   book.exit(false);
   document.body.classList.toggle('detailsOn',id==='details');
   if(id==='more')menu(context);
   else if(id!=='details')book.showSheet(id);
  }else{
   book.enter();
   if(same&&snap?.place?.enlarged)studio.session().expand();
  }
 }
 if(gallery){$('shoppingPanel').innerHTML=motionIndex(sceneGroups,backTo(),byId.get(backTo()).tag,esc);enableMotionSearch(sceneGroups)}
 else if(shop)$('shoppingPanel').innerHTML=draw?drawingLibrary(backTo(),byId.get(backTo()).tag,byId,id.split('/')[1]):shoppingMarkup(backTo(),byId.get(backTo()).tag);
 if(image)showImage(image);
 if(id==='home'){
  $('welcome').querySelector('.srNotes').open=!!snap?.notes;
  const hero=$('heroStudio');
  hero.innerHTML=studio.markup(null);studio.launch(null);
 }
 positionHeader(context);
 if(proof)readiness();
 if(lib){
  expanded=snap?.chapter??(id==='steps'&&!snap?1:null);
  find.value=(id==='steps'||id==='prep')&&snap?snap.query:'';
  find.placeholder=id==='prep'?'Find a prep check':'Find an installation step';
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
 if(id==='steps'&&!snap&&!find.value&&installSteps.includes(pageStep(entry.trail.at(-1)||'')))requestAnimationFrame(()=>{if(entry===next)jumpToGroup(guide.findIndex(g=>g.steps.includes(pageStep(taskPath))),true)});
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
  next={altima18:true,id:keyFor(),path,task:pageStep(path)?path:start(),trail:[],preview:/^(ref|demo|motion)\//.test(path),screenOnly:!!(state.screenOnly&&path===state.last&&['reconnect','function','reverse'].includes(path))};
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
  else if(dest===taskPath&&visiblePath!==taskPath&&entry.trail.includes(taskPath))resumeTask();
  else visit(dest);
 }else if(imageSource('zoom/'+href)){
  e.preventDefault();visit('zoom/'+encodeURIComponent(href));
 }else remember();
});
loadPage();
})();

function srChapterArt(index) {
  // Flat planes of light keep small illustrations crisp in the chapter rail.
  const ink='#0a0a21',night='#262243',blue='#454573',shadow='#8278c7',
        lilac='#c3b5ff',ice='#b2ebff',white='#fbfeff',jade='#1cb699',
        mint='#62ffd0',pink='#ff537b',none='none';
  const p=(d,f=none,s=ink,w=2.6)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const oval=(x,y,r,h,f,s=ink,w=2.4)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const line=(d,s=white,w=2)=>p(d,none,s,w);
  const cut=(d,f)=>p(d,f,none);
  const body=(d,f)=>p(d,f,ice,4.8)+p(d,f,ink,2.8);
  const spark=(x,y)=>cut(`M${x} ${y-8}l2 6 5 2-5 2-2 6-2-6-5-2 5-2z`,white);
  const check=(x,y)=>`<g transform="translate(${x} ${y}) rotate(-8)">`+
      oval(0,0,17,17,white,ink,3)+oval(0,1,14,14,mint,none)+
      cut('M-11 0l4-4 5 5 9-10 5 4L-2 10z',ink)+'</g>';
  const lens=(x,y,r)=>`<g transform="translate(${x} ${y}) scale(${r/16})">`+
      oval(0,0,16,16,blue)+oval(0,0,12,12,ink,ice,1.6)+
      cut('M-9 2Q0 9 9-2C8 9-3 13-9 2',jade)+oval(-4,-4,4,3,white,none)+
      oval(6,4,2,2,mint,none)+'</g>';
  let a='';
  switch(index) {
    case 1: // Two-knob factory receiver, removed from its opening.
      a=body('M24 22L61 7 109 14 111 51 81 77 19 60Z',lilac)+
        p('M79 33L109 14 111 51 81 77Z',shadow)+
        cut('M33 22L62 9 91 13 63 27Z',white)+
        line('M52 20l17-8m-9 10 17-9m-9 11 16-10',blue,2.5)+
        p('M13 15Q13 11 18 12L82 23Q86 24 86 28L83 72Q83 79 77 77L17 61Q12 60 12 55Z',blue)+
        p('M16 15L82 26 79 72 16 57Z',night)+
        p('M23 21L76 30 74 55 23 44Z',ice)+
        cut('M32 44L58 28 68 30 42 47ZM49 48L75 33 73 50 68 52Z',white)+
        line('M35 53l25 6M35 58l20 5',lilac,2.5)+
        [ [24,51],[70,61] ].map(([x,y])=>oval(x,y,6.7,7,white)+oval(x-1,y+1,3.6,4,mint,ink,1.5)).join('')+
        line('M93 36l10-8M93 42l10-8M93 48l10-8',ink)+
        p('M91 56l11-8 8 2-1 11-16 11Z',ice)+oval(102,57,3,4,night,ink,1.5)+spark(116,17);
      break;
    case 2: // Floating glass and keyed harness.
      a=line('M84 38C122 27 121 58 103 61Q95 62 88 68',ink,11)+
        line('M84 38C122 27 121 58 103 61Q95 62 88 68',mint,5)+
        body('M14 24Q14 21 19 20L88 6Q94 5 98 10L101 53Q101 58 96 60L24 76Q18 77 16 72Z',shadow)+
        p('M14 23L92 7 96 55 17 73Z',night)+
        p('M20 27L87 13 90 50 23 66Z',ice)+
        cut('M23 59L65 19 74 17 27 63ZM39 61L84 17 85 22 47 59Z',white)+
        cut('M51 58L86 24 88 49Z',lilac)+
        line('M24 34l12-2M24 39l6-1',blue,2.5)+
        p('M81 57l15-3 8 8-11 12-13 1-6-7Z',jade)+
        p('M65 62l14-5 9 9-8 11-14-2Z',mint)+
        p('M65 62l13 5 2 10-14-2Z',white)+
        line('M69 68v3m5-2v3',ink,2)+spark(105,16);
      break;
    case 3: // Data plug and live signal.
      a=line('M7 71Q23 72 36 60',ink,15)+line('M7 71Q23 72 36 60',lilac,8)+
        body('M21 53L69 13 85 12 103 32 55 73 39 73Z',blue)+
        p('M49 32L76 9 96 29 69 53Z',ice)+
        p('M96 29l7 4-26 23-8-3Z',shadow)+
        cut('M57 28l18-15 6 6-18 15Z',white)+
        p('M21 50L49 27 75 55 46 78 32 72Z',shadow)+
        p('M16 49Q14 46 18 43L44 24Q48 21 52 26L71 48Q74 51 70 55L43 76Z',lilac)+
        cut('M18 46L47 25 52 30 22 51Z',white)+
        line('M69 25l4-3m3 11 4-3',ink,4)+
        line('M30 54l8-6 5 2-1-13 8 14 1-7 6-5',ink,4)+
        line('M30 54l8-6 5 2-1-13 8 14 1-7 6-5',mint,2)+
        line('M30 21l-7-9m-1 16-12-4m30-10-2-9',mint,3)+check(99,59);
      break;
    case 4: // Mirror pod, loose lead and camera.
      a=line('M46 48C2 58 25 83 53 73Q71 68 76 51',ink,10)+
        line('M46 48C2 58 25 83 53 73Q71 68 76 51',mint,4.5)+
        body('M8 46L13 20 26 36Q34 17 54 12Q91 2 113 20Q121 26 112 39L100 51Q90 60 53 54L25 48 15 54Z',blue)+
        p('M28 39Q35 17 60 12Q93 5 112 20L102 39 52 44Z',lilac)+
        cut('M40 30Q54 7 99 15L71 20 55 30Z',white)+
        cut('M61 41L100 16 109 22 99 37Z',shadow)+
        p('M33 37Q80 46 114 25L109 37Q81 54 33 43Z',ice)+
        line('M64 45Q88 44 103 36',mint,3)+
        p('M67 53l28-1-5 16-21-2Z',shadow)+lens(78,63,13)+spark(111,56);
      break;
    case 5: // Secured camera and flanged rubber seal.
      a=line('M63 29Q99 0 103 48',ink,10)+line('M63 29Q99 0 103 48',mint,4)+
        body('M14 19L54 8 84 19 84 29 76 31 76 57 56 72 17 64Z',shadow)+
        p('M13 19L54 8 84 19 47 32Z',ice)+
        cut('M21 19L53 10 65 15 37 24Z',white)+
        oval(53,18,7,3,blue)+
        p('M15 24L53 33 55 72 16 65Z',lilac)+
        p('M55 32L80 23 80 55 55 72Z',blue)+
        p('M20 29L50 37 50 68 20 61Z',night)+
        lens(34,49,19)+
        p('M61 39l8-6 7 4 1 11-9 6-6-4Z',white)+line('M65 46l7-6',blue,3)+
        oval(99,49,17,12,shadow)+p('M82 49v12c1 17 34 16 34-1V49Z',night)+
        oval(99,49,17,11,blue,ice,2)+oval(99,49,10,6,ink)+
        line('M84 57Q99 67 114 57',mint,3)+spark(91,13);
      break;
    case 6: // Top-down vehicle framed by schematic registration targets.
      a=p('M46 8H82L102 77H26Z',night,shadow,1.8)+
        line('M64 5v76M7 42h114',blue,1.8);
      for(const side of [1,-1]){
        a+=`<g transform="translate(${side===1?0:128} 0) scale(${side} 1)">`+
           body('M26 16h15L27 69H6Z',white)+
           cut('M26 17h7L29 30h-8ZM29 30h8L33 43h-9ZM16 43h8L20 56H11ZM20 56h10L26 68H16Z',ink)+
           line('M22 10h-8v9M5 70v7h10',mint,3)+'</g>';
      }
      a+=body('M49 18Q51 10 64 10Q77 10 79 18L80 66Q80 75 64 75Q48 75 48 66Z',lilac)+
        cut('M54 16Q64 11 74 16L74 25H53Z',white)+
        p('M51 27Q64 23 77 27L73 39H55Z',blue)+
        cut('M54 28L66 26 57 35Z',ice)+
        p('M55 55H73L77 64H51Z',blue)+
        line('M50 36h-7m35 0h7M52 44v10m24-10v10',ink,3)+
        line('M52 68h5m14 0h5',pink,3)+
        line('M57 44v7h14v-7',white,2.5);
      break;
    case 7: // Steering controls checked while parked.
      a=oval(60,43,39,36,night,ice,2.4)+oval(60,43,32,29,ink,shadow,3)+
        p('M26 34L59 39 92 32V45L75 50 66 73 53 73 45 51 27 46Z',lilac)+
        p('M28 36L48 40 45 48 28 44ZM73 39L89 36V44L73 48Z',blue)+
        line('M33 40l7 2m39 0 6-1',white,2.4)+
        p('M45 38Q60 29 75 37L73 50Q60 64 47 51Z',blue)+
        cut('M51 38L68 36 56 42 49 42Z',shadow)+
        line('M55 46h10',ice,3)+
        oval(60,43,38,34,none,ink,12)+oval(60,43,38,34,none,lilac,7)+
        line('M24 34Q35 7 66 10',white,3.5)+
        line('M24 56Q30 70 47 74',shadow,4)+
        line('M54 9h11',mint,6)+check(95,60)+spark(106,23);
      break;
    case 8: // Inspect a wrench under a magnifying lens.
      a=body('M20 14L34 28 44 25 47 15 36 5Q57 6 60 24L59 34 96 62Q105 73 91 79L82 76 48 46Q30 47 22 36Q16 27 20 14Z',lilac)+
        cut('M52 14L56 24 54 35 90 65 86 68 42 34 49 31Z',white)+
        oval(90,70,4,4,night)+
        line('M32 72L76 38',ink,16)+line('M32 72L76 38',blue,10)+
        p('M18 69L43 49 55 62 31 81Q20 82 18 69Z',jade)+
        cut('M21 70L43 52 47 57 24 75Z',mint)+
        oval(81,33,27,26,ice,ink,3)+oval(81,33,21,20,night)+
        cut('M63 31Q65 18 81 16L71 29 65 39Z',blue)+
        p('M76 21H86L84 36H78Z',pink,none)+oval(81,43,3.5,3.5,pink,none)+
        line('M58 29Q64 9 85 10',white,3)+spark(111,16);
      break;
    default:return '';
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 86" width="128" height="86" aria-hidden="true" focusable="false" fill="none" stroke-linecap="round" stroke-linejoin="round">${a}</svg>`;
}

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
