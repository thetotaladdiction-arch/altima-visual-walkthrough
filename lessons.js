const lessons=(()=>{
 const names={"look":["Check your parked Altima","Find the screen and two knobs","Locate the vents and warning lights","Verify audio and photograph the dash","Stop if the dashboard differs"],"baseline":["Record what works before installation","Check airbag lights and radio shutdown","Test audio and both USB ports","Read the parked reverse test first","Record faults only when in Park"],"plan":["Plan the whole job in one spot","Allow room for every door","Measure the car and plan radio support","Fit all mats around the parked car","Arrange a backup ride"],"size":["Preview the screen with paper","Print and check both scale bars","Check paper placement with ignition off","Check your view and controls","Never drill from the paper preview"],"layout":["Check what the package includes","Confirm the exact radio and parts","Verify the complete four-camera set","Confirm the targets and adapters","Confirm prices and return terms"],"computer":["Learn what the decoder does","Confirm the exact decoder settings","List how factory features will work","Confirm which rear camera will display","Stay parked without automatic rear view"],"tools":["Set up hands-free radio support","Match the tools to the fasteners","Prepare safety gear and padded support","Save instructions and photograph parts","Use a solid radio support"],"records":["Find service instructions for your car","Check your VIN for recalls","Save the Nissan service procedures","Record both waits and tightening values","Stop if any value is missing"],"kit":["Confirm fit before disturbing the radio","Get written proof before paying","Match wiring to your Altima","Check delivered parts and radio support","Wait for proof before paying"],"park":["Confirm readiness for the first wait","Set parking brake and chock wheels","Prepare access and switch fully off","Time the full shutdown wait","Leave every plug connected"],"minus":["Identify the clamp without disconnecting","Wear glasses and remove metal jewelry","Find the minus sign and sensor","Prepare clamp tools and insulation","Stop for damage or unclear markings"],"off":["Confirm the first wait is complete","Follow Nissan’s negative clamp procedure","Insulate and secure the removed clamp","Time the full second wait","Stop if isolation is uncertain"],"cover":["Locate the trim panel behind the screen","Confirm isolation and protect the console","Check the clip release procedure","Protect the edge and count clips","Stop if the cover bends"],"screws":["Locate all four radio fasteners","Confirm isolation and find both pairs","Support the radio and check socket fit","Remove fasteners with the radio supported","Find all four before restoring power"],"plugs":["Protect the wiring from strain","Support the radio with power isolated","Photograph and label each plug","Release latches without pulling wires","Stop if any wire stretches"],"mount":["Match the screen to its support","Verify brackets and sort kit screws","Check screw depth and air openings","Check the display latch and adjustment","Stop if mounting holes differ"],"trial":["Test screen position with power isolated","Secure the unpowered trial assembly","Check your view and every control","Record position and support the assembly","Reject any position that blocks controls"],"main":["Identify the radio wiring harness","Check harness photos with power isolated","Verify decoder labels and safety controls","Leave the vehicle end disconnected","Stop for any unexplained connection"],"antenna":["Compare push-in and threaded connectors","Match both antenna adapter ends","Verify power needs before fitting adapter","Match wireless leads to their labels","Verify actual plugs before buying"],"usb":["Separate USB data from charging","Match the adapter with power isolated","Choose a safe microphone position","Secure cables clear of moving parts","Require a documented cable route"],"avm":["Identify the surround camera socket","Protect lenses with power isolated","Verify socket markings and key shape","Use only the matching camera harness","Never identify sockets by pin count"],"label":["Identify left on the driver’s side","Label every camera and matching lead","Match connections with power isolated","Verify required plugs against your photos","Never apply battery voltage to cameras"],"reconnect":["Review every check before restoring power","Secure every plug and clear tools","Follow Nissan’s clamp and torque steps","Stay parked through the required resets","Stop for smoke or safety warnings"],"function":["Empty the seat and check airbag lights","Check warnings before audio and controls","Test wired data with wireless off","Compare shutdown with the original radio","Stop for abnormal airbag lights"],"activation":["Check activation before mounting cameras","Use the supplied activation instructions","Switch off while awaiting support","Record camera profiles and target layouts","Require four live views before mounting"],"lens":["Identify each loose camera while parked","Shade only the left lens in Park","Match each lens to one image","Check image direction and switch off","Isolate power before changing plugs"],"reverse":["Read the entire stationary test first","Secure the car with engine off","Keep braking until back in Park","Recheck switching and return to Park","Require a live rear view before driving"],"length":["Check cable length and plug clearance","Trace four possible routes with string","Verify protected passages and cable reach","Isolate power before disconnecting cameras","Document every route before opening trim"],"front":["Leave the radar and bumper untouched","Locate hazards with power isolated","Check bracket and wiring clearances","Verify both sides of cabin entry","Keep bumper and firewall intact"],"rear":["Allow cable slack at the trunk hinge","Support the lid with power isolated","Check the route and factory equipment","Check hinge slack with hands clear","Stop if the lid resists"],"door":["Protect the door impact sensor","Check isolation and locate sensor wiring","Photograph and support the panel","Preserve seals and record handle cables","Stop before disturbing sensors or wiring"],"boot":["Inspect both ends of the door sleeve","Trace the passage with power isolated","Verify the entire plug fits safely","Reseat seals and check door travel","Stop without an approved passage"],"mirror":["Finish one door at a time","Match this mirror to Nissan’s drawing","Check mirror movement without forcing it","Restore this door before repeating","Keep the housing intact if unsure"],"fix":["Test removable mounts while parked","Secure mounts with power isolated","Position targets with the ignition off","Verify door movement and camera views","Never drive with temporary wiring"],"permanent":["Require successful trials and verified fit","Repeat isolation and inspect both sides","Follow mounting and sealing instructions","Secure all leads with power isolated","Stop before any undocumented cut"],"close":["Reassemble using the original photos","Restore door seals and verify handles","Recheck trunk wiring and display locks","Seat the radio without force","Check clearances and secure every part"],"mounted":["Verify the mounted rear camera","Check resets and warning lights first","Check for binding and live images","Repeat the parked reverse test","Stay parked if any view fails"],"space":["Prepare for camera alignment","Check parking position and normal load","Clean lenses with power off","Match target markings to the app","Confirm spacing and units before starting"],"mats":["Match the cloths to your screen","Verify target count and dimensions","Measure from the specified points","Check every marker in its view","Stop if markers are cropped"],"dimensions":["Identify both ends of each measurement","Record the app’s endpoints and units","Measure twice with the ignition off","Save settings and verify new entries","Stop for unclear units or endpoints"],"corners":["Match screen markers to ground points","Check each detected point in Park","Follow the app’s manual alignment order","Verify all four previews before accepting","Resolve hidden points or distorted views"],"seams":["Look for breaks between camera views","Place test lines with ignition off","Compare ground lines with the screen","Verify saved alignment and clear targets","Correct any breaks between views"],"checkdrive":["Stay parked for the final review","Compare controls with your original record","Retest shutdown and automatic rear view","Leave chocks until all checks pass","Stay parked for any safety fault"],"fault":["Stop at the first failed check","Keep power off after danger signs","Compare settings for simple faults only","Check the documented reverse signal","Stay parked until safety functions work"],"restore":["Check for damage before restoring parts","Isolate power before removing added parts","Match factory plugs to your photos","Require safe wiring before restoring power","Stay parked if restoration fails"],"tool-socket":["Identify both ends of a socket","Verify the radio fastener socket fits","Match the square drive sizes","Check seating and lower fastener reach","Keep socket size separate from torque"],"tool-bits":["Match tools to fasteners and clips","Verify clip position and release direction","Support the panel near each clip","Check the driver tip fits firmly","Stop if plastic bends or tools slip"],"tool-torque":["Identify the tightening value and unit","Record each specified torque separately","Match the calibrated wrench range","Recheck units before setting the wrench","Never confuse inch-pounds and foot-pounds"],"tool-safegear":["Arrange a stable work area","Prepare chocks and battery safety gear","Support the radio without blocking exits","Gather labels and separate parts trays","Stop if parts need extra hands"],"tool-measurekit":["Gather camera setup supplies","Pack measuring tapes and inspection tools","Prepare a lens card and targets","Verify cloth sizes and available space","Keep tape and chalk off targets"],"tool-holdtools":["Wait for verified mounting instructions","Compare the template with actual clearance","Verify cable protection and weather seals","Test temporary mounts and cable routes","Never drill connectors or unverified areas"]};
 const zones={
  look:['dash','From the driver’s seat, the screen is right of the steering wheel, above the center vents.'],
  baseline:['cabin','The shifter is to the driver’s right. Two cup holders sit beside it on the passenger side.'],
  plan:['around','Clear space around all four doors'],
  size:['dash','In front of the factory screen'],
  layout:['bench','Radio and camera kit on the table'],
  computer:['bench','Decoder and radio leads on the table'],
  tools:['bench','Tools and padded radio support'],
  records:['bench','Service records at your workbench'],
  kit:['bench','Radio and brackets on the table'],
  park:['park','START/STOP is ahead and left of the shifter. The (P) parking brake switch is behind it.'],
  minus:['hood','Battery label under the hood'],
  off:['hood','Negative clamp under the hood'],
  cover:['dash','Passenger side. Find the trim between screen and windshield. Clip positions are unverified.'],
  screws:['dash','Driver side first. The cutaway shows both brackets. Confirm angle and order on your car.'],
  plugs:['dash','Radio above the center vents. Use separate padded support clear of the shifter and brake.'],
  mount:['bench','Screen support on the workbench'],
  trial:['dash','View from the driver’s seat, facing the screen to the right of the steering wheel.'],
  main:['dash','Harness behind the radio'],
  antenna:['dash','Antenna lead behind the radio'],
  usb:['console','Front cubby ahead of the shifter. USB-C 1, USB-A 2 and AUX sit beside the covered 12 V outlet.'],
  avm:['bench','Back of the replacement radio on the workbench'],
  label:['bench','Four loose camera leads on the table'],
  reconnect:['power','Battery, then the driver’s seat'],
  function:['cabin','Airbag warning in the gauges. Passenger airbag status light between the center vents.'],
  activation:['dash','New screen above the vents'],
  lens:['dash','Loose cameras and center screen'],
  reverse:['reverse','From the driver’s seat, the rear view appears on the center screen.'],
  length:['four','Grille, trunk and both mirrors'],
  front:['nose','Front grille and bumper area'],
  rear:['back','Trunk lid, hinges and rear plate'],
  door:['doors','Inside each front door'],
  boot:['hinges','Hinge side of each front door'],
  mirror:['mirrors','Outside mirrors on the front doors'],
  fix:['four','Front, rear and both mirrors'],
  permanent:['four','Grille, mirrors and trunk lid'],
  close:['trim','Front doors, trunk lining and dash'],
  mounted:['reverse','Rear camera and center screen'],
  space:['around','Level ground around the car'],
  mats:['around','Ground around the parked car'],
  dimensions:['around','Ground points shown in the app'],
  corners:['align','Ground targets and center screen'],
  seams:['align','Ground lines and camera views'],
  checkdrive:['review','Driver’s seat and around the car'],
  fault:['all','Where the fault first appeared'],
  restore:['dash','Original radio opening and plugs'],
  'tool-socket':['bench','Socket and ratchet on the bench'],
  'tool-bits':['bench','Bits and trim tools on the bench'],
  'tool-torque':['bench','Torque wrench on the bench'],
  'tool-safegear':['bench','Safety gear at your workbench'],
  'tool-measurekit':['bench','Measuring supplies on the table'],
  'tool-holdtools':['bench','Mounting tools on the bench']
 };
 let locationMapSerial=0;
 function carLocation(id,enlarged=false){
  const [area,where]=zones[id] || ['all','At the parked car'];
  const figure=document.createElement('div');
  figure.className='carLocation'+(enlarged?' carLocationLarge':'');
  figure.dataset.zone=area;
  // The 4.9 m x 1.85 m body, glass and axle stations follow the sedan model.
  // The front faces left. The lower edge is the US driver's side.
  const uid='altimaMap'+(++locationMapSerial)+'-';
  const paint=name=>'url(#'+uid+name+')';
  const pair=art=>art+'<g transform="translate(0 116) scale(1 -1)">'+art+'</g>';
  const shell='M16 58Q16 40 22 32Q32 20 54 18Q68 17 88 18Q126 20 160 18Q189 16 209 19Q224 21 229 33Q232 42 232 58Q232 74 229 83Q224 95 209 97Q189 100 160 98Q126 96 88 98Q68 99 54 98Q32 96 22 84Q16 76 16 58Z';
  const fade=(name,stops,x=0,y=1)=>`<linearGradient id="${uid+name}" x2="${x}" y2="${y}">${stops.map(([offset,color])=>`<stop offset="${offset}" stop-color="${color}"/>`).join('')}</linearGradient>`;
  const side=pair(`
   <path d="M20 42Q28 23 60 20L87 20Q62 24 49 28L27 36Z" fill="${paint('edge')}"/>
   <path d="M27 39Q46 34 84 27L78 30Q46 36 30 42Z" fill="#05070c"/>
   <path d="M31 41L74 31M33 47L71 36" stroke="#8492a5" opacity=".65" fill="none"/>
   <path d="M21 42L24 33L45 25L40 31L28 36L25 43Z" fill="#080b12" stroke="#717b89"/>
   <path d="M24 39L26 34L43 26L38 31L28 36L26 41Z" fill="#f3f7ff"/>
   <path d="M37 28L44 25" stroke="#ffb55a" stroke-width="2"/>
   <path d="M76 20Q90 22 122 21T186 20L204 25Q178 26 151 26H99Z" fill="#03050a"/>
   <path d="M92 22L127 22L128 26L102 25ZM132 22L167 21L181 24L134 26Z" fill="#4c6072"/>
   <path d="M80 20Q120 23 179 20L191 21" stroke="#b3bfce" fill="none" stroke-width="1.15"/>
   <path d="M114 19h9M156 18h9" stroke="#06080e" stroke-width="2.4"/>
   <path d="M83 24L87 16L95 16L99 24Z" fill="#070910"/>
   <path d="M88 17Q87 9 93 10Q98 9 98 13L97 19L92 19Z" stroke="#abb4c0" stroke-width="1.3" fill="${paint('edge')}"/>
   <path d="M90 14Q92 11 95 12" stroke="#ebeff5" fill="none"/>
   <path d="M196 21Q216 22 225 32L210 31Z" fill="#535f6c"/>
   <path d="M204 23Q226 25 229 41L222 39L220 32Z" fill="#801727"/>
   <path d="M208 25L222 30Q226 33 227 39" stroke="#ff665c" stroke-width="2.25" fill="none"/>
   <path d="M204 31Q222 32 223 46" stroke="#747d8d" fill="none"/>
  `);
  // Broad strokes indicate the working area only. No pin, mounting hole,
  // guessed wiring route or target spacing is drawn.
  const stroke=(d,width=4)=>`<path d="${d}" stroke-width="${width}"/>`;
  const band=d=>`<path d="${d}" fill="currentColor" fill-opacity=".24" stroke-width="3.3"/>`;
  const dash=band('M87 45Q83 58 87 71H105V45Z');
  const driver=band('M93 68H114V85H93Z');
  const hood=band('M31 40Q48 33 73 31Q68 58 73 85Q48 83 31 76Q25 58 31 40Z');
  const nose=stroke('M14 32Q2 58 14 84',5);
  const back=stroke('M235 31Q245 58 235 85',5);
  const mirrors=pair(stroke('M82 13Q88 1 101 6',4.5));
  const doors=pair(stroke('M100 11L128 11L132 14',5));
  const around=pair(stroke('M21 9H11Q5 9 5 16V31M227 9H237Q243 9 243 16V31',4));
  const bench=`<g transform="translate(183 28)">
    <rect x="0" y="0" width="57" height="60" rx="7" stroke-width="3.5" fill="currentColor" fill-opacity=".09"/>
    <path d="M32 12Q26 16 28 24L12 40A6 6 0 0 0 21 49L37 32Q49 33 49 21L42 26L35 22L36 11Z" fill="currentColor" stroke="none"/>
    <circle cx="17" cy="44" r="2.6" fill="#101122" stroke="none"/>
    <path d="M13 10L19 13V20L13 23L7 20V13Z" stroke-width="3"/>
   </g>`;
  const active={
   dash,hood,nose,back,mirrors,doors,around,bench,
   cabin:band('M87 45H112V83H95Q84 74 87 45Z'),
   console:band('M101 51H128V65H101Z'),
   park:driver+pair(stroke('M53 11H71M175 11H193')),
   hinges:pair(stroke('M76 13L83 6H88',5)),
   power:hood+driver,reverse:dash+back,four:nose+back+mirrors,
   trim:doors+dash+back,align:around+dash,review:around+driver,
   all:stroke(shell,3.6)
  };
  figure.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="${enlarged?496:124}" height="${enlarged?232:58}" viewBox="0 0 248 116" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round">
   <defs>
    ${fade('paint',[[0,'#8490a0'],[.055,'#171b23'],[.18,'#3a414e'],[.34,'#12161f'],[.63,'#080a0e'],[.86,'#232b36'],[.95,'#090c11'],[1,'#727988']])}
    ${fade('roof',[[0,'#565f6e'],[.11,'#1d232b'],[.26,'#2f3440'],[.48,'#13161c'],[.81,'#08090d'],[1,'#373e48']],.32,1)}
    ${fade('window',[[0,'#283646'],[.29,'#668092'],[.49,'#2a4054'],[.75,'#1d2b3b'],[1,'#0c1422']],.75,.7)}
    ${fade('edge',[[0,'#c1c8cf'],[.4,'#515966'],[1,'#161a23']],.25,1)}
   </defs>
   <g transform="${area==='bench'?'translate(-4 14.5) scale(.75)':'translate(0 0)'}">
    <path d="${shell}" transform="translate(0 3)" fill="#000" opacity=".75" stroke="#010209" stroke-width="5"/>
    <path d="${shell}" stroke="#afb8c7" stroke-width="1.8" fill="${paint('paint')}"/>
    ${side}
    <path d="M20 42L24 47V69L20 74Q16 58 20 42Z" fill="#05070a" stroke="#59616f"/>
    <path d="M20 49L22 53V63L20 67" fill="none" stroke="#acb6c3"/>
    <circle cx="21" cy="58" r="2.5" fill="#080b0e" stroke="#a9b3bd"/>
    <path d="M77 56Q77 40 83 26Q125 22 168 25L201 28Q213 58 201 88L168 91Q125 94 83 90Q77 76 77 56Z" stroke="#07090d" stroke-width="2" fill="${paint('roof')}"/>
    <path d="M85 27L118 31Q122 58 118 85L85 89Q73 58 85 27Z" fill="${paint('window')}" stroke="#080d14" stroke-width="2.5"/>
    <path d="M86 30Q77 58 86 86L96 85Q88 58 96 31Z" fill="#0b121c" opacity=".88"/>
    <path d="M95 51H102L104 65H95Z" fill="#090d15" stroke="#a0acb8" stroke-width="1.1"/>
    <g transform="translate(102 76)" fill="none" stroke="#a0acb8" stroke-width="1.7">
     <circle r="8" fill="#0b111c"/><path d="M0 -7V7M0 0L6 0"/><circle r="3" fill="#141923"/>
    </g>
    <path d="M95 31L112 33L87 76L84 62Z" fill="#d4efff" opacity=".16"/>
    <path d="M118 54V62H114L112 58L114 54Z" fill="#080b11"/>
    <path d="M122 29Q143 27 165 28M122 87Q143 89 165 88" stroke="#6c7785" fill="none"/>
    <path d="M155 58L163 55Q165 58 163 61Z" fill="#080b0e" stroke="#808b9a"/>
    <path d="M168 31L198 28Q210 58 198 88L168 85Q164 58 168 31Z" fill="${paint('window')}" stroke="#080c13" stroke-width="2.6"/>
    <path d="M170 34L194 31L167 69Z" fill="#e8f7ff" opacity=".14"/>
    <path d="M174 35Q170 58 174 81M181 34Q178 58 181 82M188 34Q187 58 188 82M195 34Q197 58 195 82" stroke="#adbfcb" opacity=".35" fill="none"/>
    <path d="M211 33Q219 58 211 83M223 34Q229 58 223 82" fill="none" stroke="#050609" stroke-width="2"/>
    <path d="M225 38Q230 58 225 78" stroke="#a5adbc" stroke-width="1.4" fill="none"/>
   </g>
   <g color="#71fff3" stroke="currentColor" fill="none">${active[area]}</g>
  </svg><span></span>`;
  figure.lastElementChild.textContent=where;
  return figure;
 }

 let large=false,continuous=true;
 try{large=localStorage.getItem('altimaReadable')==='big'}catch{}
 const icon=(p)=>'<svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.1" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+p+'"/></svg>';
 const left=icon('M15 5l-7 7 7 7');
 function setup(stage,step,api){
  const id=step.id,one=q=>stage.querySelector(q),inside=q=>document.querySelector(q);
  const oldSlot=stage.parentElement;

  const head=document.createElement("div");head.className="lessonBar lessonOnly";
  head.innerHTML='<button class="overviewLink" type="button">'+left+'<span>Back</span></button><div class="lessonIndex lessonName"><b></b><span></span></div><button class="openSteps" type="button" hidden>'+icon('M4 6h1M9 6h11M4 12h1M9 12h11M4 18h1M9 18h11')+'Steps</button><button class="openPrefs" type="button" aria-label="Open step list"><svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="1.3" y="1.3" width="5" height="5" rx="1"/><rect x="9.7" y="1.3" width="5" height="5" rx="1"/><rect x="1.3" y="9.7" width="5" height="5" rx="1"/><rect x="9.7" y="9.7" width="5" height="5" rx="1"/></svg>Steps</button>';
  const signature=document.createElement('a');signature.className='srProfile';signature.href='#more';signature.setAttribute('aria-label','Tools and step options');signature.innerHTML='<span>Tools &amp; help</span>';
  head.prepend(signature);
  head.querySelector('b').textContent=step.tag;
  const num=Number(step.tag.match(/\d+/)?.[0]);
  const preparation=step.tag.startsWith('Prep');
  head.style.setProperty('--chapterPos',preparation||step.tag.startsWith('Step')?num*100/(preparation?12:11)+'%':'0%');
  head.querySelector('.lessonName span').textContent=step.job?.title||walkthrough.title(step);
  stage.prepend(head);
  let previous='',returnAtEnd=false;
  one('.openSteps').onclick=()=>api.navigate('steps');
  function syncLinks(hasParent,goBack,prevLabel,closes,target){
   const b=one('.overviewLink');
   b.hidden=false;
   b.onclick=goBack;
   const backLabel=target==='home'?'Overview':target==='steps'?'Steps':target==='prep'?'Prep':target==='toolbox'?'Tools':'Back';
   b.querySelector('span').textContent=backLabel;
   b.setAttribute('aria-label',backLabel);
   const headTag=inside('#stepCount').textContent;
   const fromPrep=headTag.startsWith('PREP ')&&target!=='prep';
   const jump=one('.openPrefs');
   jump.textContent=target==='steps'?'Overview':fromPrep?'Prep':'Steps';
   jump.setAttribute('aria-label',jump.textContent);
   jump.onclick=()=>api.navigate(target==='steps'?'home':fromPrep?'prep':'steps');
   one('.openSteps').hidden=true;

   one('.lessonName b').textContent=headTag.replace(/(PREP|STEP) (\d+) OF (\d+)/,(_,kind,x,y)=>kind+' '+x.padStart(2,'0')+' / '+y);
   previous=prevLabel;returnAtEnd=closes;
   studyPrevious.hidden=!previous;
   studyNext.hidden=returnAtEnd;
   studyBar.classList.toggle('noPrevious',studyPrevious.hidden);
   studyBar.classList.toggle('noNext',studyNext.hidden);
   const nextLabel=inside('#nextStep').textContent;
   studyNext.querySelector('span').textContent=nextLabel;
   studyNext.setAttribute('aria-label',nextLabel==='Next'?'Next step':nextLabel);
   update(last);
  }
  const guide=one('.guideTools'),locked=one('.previewAlert'),shell=one('.model-shell');
  if(locked&&!locked.dataset.prep)locked.textContent=locked.dataset.gate==='1'?'Stop before work · Verify fit':'Stop before work · Checklist '+locked.dataset.gate;
  const box=document.createElement('section');box.className='lessonText lessonOnly';
  box.innerHTML='<div class="lessonTag"><strong></strong><span class="autoFlag"><label><input type="checkbox"> Pause after each action</label></span></div><p class="spokenNow"></p><button class="reverseRead" type="button">Read the parked test</button><button type="button" class="viewResult reverseRead" hidden>What if something looks wrong?</button>';
  const evidence=altimaEvidence.get(id);
  const locationBar=carLocation(id),details=document.createElement('details');
  details.className='proofSource';
  const summary=document.createElement('summary');
  summary.textContent=evidence.hold?'Confirm on your car':'Sources & limits';
  details.append(summary,altimaEvidence.card(id));
  locationBar.lastElementChild.append(details);
  box.querySelector('.spokenNow').before(locationBar);
  const actions=document.createElement('div');actions.className='checkActions';actions.hidden=true;
  const mark=inside('#markComplete');
  if(mark){
    const copy=mark.parentElement.cloneNode(true),input=copy.querySelector('input');
    input.removeAttribute('id');input.onchange=()=>{if(mark.checked!==input.checked)mark.click();input.checked=mark.checked};
    mark.addEventListener('change',()=>{input.checked=mark.checked});
    actions.append(copy);
  }
  const addLink=(hash,label)=>{
   const link=document.createElement('a');link.href=hash;link.textContent=label;actions.append(link);
  };

  if(id==='kit')addLink('#proof0','Review checklist 1');
  if(['baseline','function','mounted','checkdrive'].includes(id))addLink('#compare','Compare before and after');
  box.querySelector('.viewResult').before(actions);
  const help=document.createElement('a');help.className='beginnerHelp';help.href='#more';help.textContent='Tools and settings for this step';box.append(help);
  const pace=guide.querySelector('.speed'),quickPace=pace.cloneNode(true);
  quickPace.className='quickPace';
  quickPace.value=pace.value;
  quickPace.onchange=()=>{pace.value=quickPace.value;pace.dispatchEvent(new Event('change'))};
  pace.addEventListener('change',()=>{quickPace.value=pace.value});
  const settings=document.createElement("div");settings.className="preferences";
  settings.innerHTML='<label>Large text<input type="checkbox" class="fontSwitch"></label><label>Voice speed</label>';
  settings.lastElementChild.append(quickPace);
  settings.append(box.querySelector('.autoFlag'));
  guide.prepend(box);
  const auto=settings.querySelector('.autoFlag input');auto.checked=!continuous;auto.onchange=()=>{continuous=!auto.checked};
  const bar=document.createElement('div');bar.className='lessonNav lessonOnly';
  bar.innerHTML='<button class="lessonPrev" type="button"><span>Previous</span></button><button class="lessonNext" type="button"><span>Next</span></button>';
  guide.append(bar);
  const prev=one('.lessonPrev'),next=one('.lessonNext');
  const run=one('.guideTools .run'),originalLine=run.parentElement;
  function arrange(){
   const docked=stage.classList.contains('lesson');
   if(docked&&run.parentElement!==bar)prev.after(run);
   if(!docked&&run.parentElement!==originalLine)originalLine.prepend(run);
  }
  const studyPanel=one('.studyTools'),studyBar=one('.studyTools .play-line');
  const studyPrevious=prev.cloneNode(true),studyNext=next.cloneNode(true);
  studyPrevious.querySelector('span').textContent='Previous';studyPrevious.setAttribute('aria-label','Previous step');
  studyNext.setAttribute('aria-label','Next step');
  studyPrevious.className='motionPrev lessonOnly';studyNext.className='motionNext lessonOnly';
  studyBar.prepend(studyPrevious);studyBar.append(studyNext);
  const modes=[...stage.querySelectorAll('[data-study]')],menu=document.createElement('label');
  menu.className='viewMenu lessonOnly';
  const view=document.createElement('select');view.className='viewSelect';view.setAttribute('aria-label','Animation view');
  modes.forEach((b,i)=>view.add(new Option(i?b.textContent.trim():'Guided',i)));
  view.disabled=modes[1].disabled;menu.append(view);one('.model-shell').append(menu);
  view.onchange=()=>modes[+view.value].click();
  const moveTo=path=>{
   if(!path||path===id)return;
   const direct=walkthrough.hasPage(path)&&!altimaEvidence.get(path).hold;
   api.navigate(+view.value&&direct?'motion/'+path+(view.value==='2'?'/in':''):path);
  };
  studyPrevious.onclick=()=>moveTo(inside('#previousStep').hash.slice(1));
  studyNext.onclick=()=>{
   const link=inside('#nextStep'),dest=link.hash.slice(1);
   if(link.textContent==='Return')api.navigate(dest);
   else moveTo(dest);
  };
  stage.addEventListener('viewchange',e=>{
   view.value=String(e.detail);

   stage.scrollTop=guide.scrollTop=studyPanel.scrollTop=0;
   requestAnimationFrame(()=>api.resize());
  });
  const sheet=document.createElement("section");sheet.className='quickView referencePage';sheet.hidden=true;
  sheet.innerHTML='<h2></h2><div class="quickBody"></div>';
  document.querySelector('main').append(sheet);
  const medium=one('.spokenNow'),tag=one('.lessonTag strong');
  const cues=[...stage.querySelectorAll('[data-cue]')];
  const normal=cues.map(b=>b.textContent);
  const active=()=>stage.classList.contains('lesson');
  const font=settings.querySelector('.fontSwitch');
  function setType(){
   stage.classList.toggle('largerType',large);sheet.classList.toggle('largerType',large);font.checked=large;
  }
  setType();font.onchange=()=>{
   large=!large;setType();
   try{localStorage.setItem('altimaReadable',large?'big':'regular')}catch{}
   if(active())guide.scrollTop=0;
  };
  const note=document.createElement('section');note.className='srAnswer';note.id='stepAnswer';note.hidden=true;
  const question=box.querySelector('.viewResult'),parked=box.querySelector('.reverseRead');
  function collapseAnswer(){
   note.hidden=true;
   for(const b of [question,parked])b.setAttribute('aria-expanded','false');
  }
  function toggleAnswer(b,kind){
   const open=b.getAttribute('aria-expanded')==='true';collapseAnswer();
   if(open)return;
   b.after(note);b.setAttribute('aria-expanded','true');note.hidden=false;note.dataset.answer=kind;
   showSheet(kind,note);
   requestAnimationFrame(()=>{
    if(note.hidden||!note.isConnected)return;
    const nav=bar.getBoundingClientRect(),rect=note.getBoundingClientRect();
    if(rect.bottom>nav.top&&nav.top>0)b.scrollIntoView({block:'start',behavior:'instant'})
   });
  }
  for(const b of [question,parked]){b.setAttribute('aria-controls',note.id);b.setAttribute('aria-expanded','false')}
  function showSheet(kind,inline=null){
   api.pause();
   const wrap=inline||sheet.querySelector('.quickBody');
   wrap.replaceChildren();
   const append=(tag,str)=>{const el=document.createElement(tag);el.textContent=str;wrap.append(el);return el};
   const detail=kind==='gear',test=kind==='test',result=kind==='result',photo=step.art==='dash';
   sheet.querySelector('h2').textContent=result?'Check your result':test?'Parked reverse check':detail?'Tools and precautions':photo?'Factory controls':'Step drawing';
   if(kind==='prefs'){
    sheet.querySelector('h2').textContent='Options';
    wrap.append(settings);
    if(stage.classList.contains('inStudy')){
     settings.hidden=true;
     const speed=one('.studySpeed'),change=speed.cloneNode(true);
     change.className='quickPace';change.value=speed.value;
     const row=append('label','Animation speed');row.className='jumpCue';row.append(change);
     change.onchange=()=>{speed.value=change.value};
     const restart=append('button','Replay animation');restart.type='button';
     restart.onclick=()=>{api.resume(()=>one('.studyAgain').click())};
    }else{
    settings.hidden=false;
    const jump=append('label','Jump to');jump.className='jumpCue';
    const select=document.createElement('select');jump.append(select);
    ['Start', 'Action 1','Action 2','Action 3','Check'].forEach((text,i)=>select.add(new Option(text,String(i))));
    for(const [i,opt] of Array.from(select.options).entries())opt.title=(evidence.copy||names[id])[i];
    select.value=String(last);
    select.onchange=()=>{api.resume(()=>api.goto(Number(select.value)))};
    if(!stage.classList.contains('inStudy')){
     const again=append('button','Replay this part');again.type='button';
     again.onclick=()=>{api.resume(()=>guide.querySelector('.replay').click())};
    }
    }
   }else if(result){
    const card=companionPage(id);
    if(card&&!card.unavailable){
     append('h3',evidence.hold?'Verification required':'Ready to continue');
     append('p',card.pass);
     append('h3',card.issue);
     append('p',card.remedy);
     if(card.help)append('a',card.help.label).href=card.help.href;
    }else{
     append('p',card?'Troubleshooting could not load. Reload the guide before continuing.':'Loading troubleshooting…').setAttribute('role','status');
     append('p',step.check);
    }
    if(step.tip)append('p',step.tip);
   }else if(test){
    append('p',step.tip.replace(/^Factory reverse check • /,''));
    append('p',step.check);
   }else if(detail){
    const card=companionPage(id);
    if(card?.tray){
     const copy=card.tray.cloneNode(true);
     copy.querySelectorAll('img').forEach(i=>i.loading='eager');
     wrap.append(copy);
    }else{
     append('p',card?'The tool list could not load. Reload the guide before continuing.':'Loading tools…').setAttribute('role','status');
     if(!evidence.hold&&step.use){append('h3','Have ready');append('p',step.use)}
    }
    append('h3','Before you continue');append('p',step.check);
    if(step.tip)append('p',step.tip);
    const trayLink=append('a','Browse the tool library');trayLink.href='#toolbox';

   }else if(evidence.hold){
    const message=altimaEvidence.card(id);wrap.append(message);
   }else{
    const img=append('img','');img.src='art/'+step.art+'.svg';img.alt=step.caption;
    append('p',step.caption);
    const out=append('a','Open full-size '+'drawing');out.href='#zoom/'+encodeURIComponent(img.getAttribute('src'));
    if(id==='size'){const a=append('a','Print the two-page template');a.href='Paper-Screen.pdf';a.download='Paper-Screen.pdf'}
    if(['screws','cover'].includes(id)){
     const source=step.refs.find(r=>r[0].includes('Metra'));
     if(source){const a=append('a','Open Metra figures A and B');a.href=source[1];a.rel='noopener'}
    }
    append('p',step.tip);
   }
   if(!inline){sheet.classList.toggle('largerType',large);sheet.hidden=false}
  }
  const closeSheet=()=>{sheet.hidden=true};
  question.onclick=()=>toggleAnswer(question,'result');
  parked.onclick=()=>toggleAnswer(parked,'test');


  let last=0;
  function update(i){
   if(i<0||i>4)return;
   if(i!==last)collapseAnswer();
   last=i;


   next.hidden=returnAtEnd;
   bar.classList.toggle('noNext',next.hidden);
   prev.hidden=!previous;
   prev.querySelector('span').textContent='Previous';
   prev.setAttribute('aria-label','Previous step');
   bar.classList.toggle('noPrevious',prev.hidden);

   one('.reverseRead').hidden=id!=='baseline';
   one('.viewResult').hidden=false;
   actions.hidden=!actions.childElementCount;
   guide.dataset.beat=String(i);
   const label=inside('#nextStep').textContent;
   next.querySelector('span').textContent=label;
   next.setAttribute('aria-label',label==='Next'?'Next step':label);
   // Keep the user's viewport stable while scrubbing or listening.
  }
  function enter(){
   if(active())return;

   api.collapse();api.stopVoice();
   document.body.append(stage);stage.classList.add('lesson');document.body.classList.add('lessonOn');document.body.classList.remove('detailsOn');
   arrange();
   cues.forEach((b,i)=>{b.textContent=['Start','1','2','3','Check'][i];b.title=(evidence.copy||names[id])[i]});
   stage.scrollTop=0;guide.scrollTop=0;
   requestAnimationFrame(()=>{if(active())api.resize()});
  }
  function exit(scroll=true){
   if(!active())return;

   api.pause();api.collapse();stage.classList.remove('lesson');document.body.classList.remove('lessonOn');
   document.body.classList.add('detailsOn');
   arrange();oldSlot.prepend(stage);cues.forEach((b,i)=>b.textContent=normal[i]);
   if(scroll){window.scrollTo({top:0,behavior:'instant'});inside('#returnTask').focus({preventScroll:true})}
   requestAnimationFrame(()=>api.resize());
  }

  next.onclick=()=>inside('#nextStep').click();
  prev.onclick=()=>{if(previous)inside('#previousStep').click()};
  const dispose=()=>{follow.dispose();sheet.remove();document.body.classList.remove('lessonOn','detailsOn');if(active())stage.remove()};
  const follow=walkthrough.attach({stage,box,medium,tag,step,guidePanel:guide,seek:api.goto,pause:api.pause,collapseAnswer});
  tag.textContent=step.gate===0?'Before you start':'Overview';
  medium.textContent=evidence.copy?.[0]||phraseTiming[id]?.[0]?.[0]?.[1]||step.caption;
  update(0);enter();
  return {dispose,update,follow,active,enter,exit,syncLinks,showSheet,readPosition:()=>box.scrollTop,restoreReading:y=>{if(Number.isFinite(y))requestAnimationFrame(()=>{if(active())box.scrollTop=y})},refreshAnswer(){if(!note.hidden)showSheet(note.dataset.answer,note)},closeSheet,arrange,byAction:()=>active()&&!continuous};
 }
 return {setup};
})();
