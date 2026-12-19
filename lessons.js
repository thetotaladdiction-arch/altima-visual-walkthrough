const lessons=(()=>{
 const names={"look":["Check your parked Altima","Find the screen and two knobs","Locate the vents and warning lights","Verify audio and photograph the dash","Stop if the dashboard differs"],"baseline":["Record what works before installation","Check airbag lights and radio shutdown","Test audio and both USB ports","Read the parked reverse test first","Record faults only when in Park"],"plan":["Plan the whole job in one spot","Allow room for every door","Measure the car and plan radio support","Fit all mats around the parked car","Arrange a backup ride"],"size":["Preview the screen with paper","Print and check both scale bars","Check paper placement with ignition off","Check your view and controls","Never drill from the paper preview"],"layout":["Check what the package includes","Confirm the exact radio and parts","Verify the complete four-camera set","Confirm the targets and adapters","Confirm prices and return terms"],"computer":["Learn what the decoder does","Confirm the exact decoder settings","List how factory features will work","Confirm which rear camera will display","Stay parked without automatic rear view"],"tools":["Set up hands-free radio support","Match the tools to the fasteners","Prepare safety gear and padded support","Save instructions and photograph parts","Use a solid radio support"],"records":["Find service instructions for your car","Check your VIN for recalls","Save the Nissan service procedures","Record both waits and tightening values","Stop if any value is missing"],"kit":["Confirm fit before disturbing the radio","Get written proof before paying","Match wiring to your Altima","Check delivered parts and radio support","Wait for proof before paying"],"park":["Confirm readiness for the first wait","Set parking brake and chock wheels","Prepare access and switch fully off","Time the full shutdown wait","Leave every plug connected"],"minus":["Identify the clamp without disconnecting","Wear glasses and remove metal jewelry","Find the minus sign and sensor","Prepare clamp tools and insulation","Stop for damage or unclear markings"],"off":["Confirm the first wait is complete","Follow Nissan’s negative clamp procedure","Insulate and secure the removed clamp","Time the full second wait","Stop if isolation is uncertain"],"cover":["Locate the cover behind the screen","Confirm isolation and protect the console","Check the clip release procedure","Protect the edge and count clips","Stop if the cover bends"],"screws":["Locate all four radio fasteners","Confirm isolation and find both pairs","Support the radio and check socket fit","Remove fasteners with the radio supported","Find all four before restoring power"],"plugs":["Protect the wiring from strain","Support the radio with power isolated","Photograph and label each plug","Release latches without pulling wires","Stop if any wire stretches"],"mount":["Match the screen to its support","Verify brackets and sort kit screws","Check screw depth and air openings","Check the display latch and adjustment","Stop if mounting holes differ"],"trial":["Test screen position with power isolated","Secure the unpowered trial assembly","Check your view and every control","Record position and support the assembly","Reject any position that blocks controls"],"main":["Identify the radio wiring harness","Check harness photos with power isolated","Verify decoder labels and safety controls","Leave the vehicle end disconnected","Stop for any unexplained connection"],"antenna":["Compare push-in and threaded connectors","Match both antenna adapter ends","Verify power needs before fitting adapter","Match wireless leads to their labels","Verify actual plugs before buying"],"usb":["Separate USB data from charging","Match the adapter with power isolated","Choose a safe microphone position","Secure cables clear of moving parts","Require a documented cable route"],"avm":["Identify the surround camera socket","Protect lenses with power isolated","Verify socket markings and key shape","Use only the matching camera harness","Never identify sockets by pin count"],"label":["Identify left on the driver’s side","Label every camera and matching lead","Match connections with power isolated","Verify required plugs against your photos","Never apply battery voltage to cameras"],"reconnect":["Review every check before restoring power","Secure every plug and clear tools","Follow Nissan’s clamp and torque steps","Stay parked through the required resets","Stop for smoke or safety warnings"],"function":["Empty the seat and check airbag lights","Check warnings before audio and controls","Test wired data with wireless off","Compare shutdown with the original radio","Stop for abnormal airbag lights"],"activation":["Check activation before mounting cameras","Use the supplied activation instructions","Switch off while awaiting support","Record camera profiles and target layouts","Require four live views before mounting"],"lens":["Identify each loose camera while parked","Shade only the left lens in Park","Match each lens to one image","Check image direction and switch off","Isolate power before changing plugs"],"reverse":["Read the entire stationary test first","Secure the car with engine off","Keep braking until back in Park","Recheck switching and return to Park","Require a live rear view before driving"],"length":["Check cable length and plug clearance","Trace four possible routes with string","Verify protected passages and cable reach","Isolate power before disconnecting cameras","Document every route before opening trim"],"front":["Leave the radar and bumper untouched","Locate hazards with power isolated","Check bracket and wiring clearances","Verify both sides of cabin entry","Keep bumper and firewall intact"],"rear":["Allow cable slack at the trunk hinge","Support the lid with power isolated","Check the route and factory equipment","Check hinge slack with hands clear","Stop if the lid resists"],"door":["Protect the door impact sensor","Check isolation and locate sensor wiring","Photograph and support the panel","Preserve seals and record handle cables","Stop before disturbing sensors or wiring"],"boot":["Inspect both ends of the door sleeve","Trace the passage with power isolated","Verify the entire plug fits safely","Reseat seals and check door travel","Stop without an approved passage"],"mirror":["Finish one door at a time","Match this mirror to Nissan’s drawing","Check mirror movement without forcing it","Restore this door before repeating","Keep the housing intact if unsure"],"fix":["Test removable mounts while parked","Secure mounts with power isolated","Position targets with the ignition off","Verify door movement and camera views","Never drive with temporary wiring"],"permanent":["Require successful trials and verified fit","Repeat isolation and inspect both sides","Follow mounting and sealing instructions","Secure all leads with power isolated","Stop before any undocumented cut"],"close":["Reassemble using the original photos","Restore door seals and verify handles","Recheck trunk wiring and display locks","Seat the radio without force","Check clearances and secure every part"],"mounted":["Verify the mounted rear camera","Check resets and warning lights first","Check for binding and live images","Repeat the parked reverse test","Stay parked if any view fails"],"space":["Prepare for camera alignment","Check parking position and normal load","Clean lenses with power off","Match target markings to the app","Confirm spacing and units before starting"],"mats":["Match the cloths to your screen","Verify target count and dimensions","Measure from the specified points","Check every marker in its view","Stop if markers are cropped"],"dimensions":["Identify both ends of each measurement","Record the app’s endpoints and units","Measure twice with the ignition off","Save settings and verify new entries","Stop for unclear units or endpoints"],"corners":["Match screen markers to ground points","Check each detected point in Park","Follow the app’s manual alignment order","Verify all four previews before accepting","Resolve hidden points or distorted views"],"seams":["Look for breaks between camera views","Place test lines with ignition off","Compare ground lines with the screen","Verify saved alignment and clear targets","Correct any breaks between views"],"checkdrive":["Stay parked for the final review","Compare controls with your original record","Retest shutdown and automatic rear view","Leave chocks until all checks pass","Stay parked for any safety fault"],"fault":["Stop at the first failed check","Keep power off after danger signs","Compare settings for simple faults only","Check the documented reverse signal","Stay parked until safety functions work"],"restore":["Check for damage before restoring parts","Isolate power before removing added parts","Match factory plugs to your photos","Require safe wiring before restoring power","Stay parked if restoration fails"],"tool-socket":["Identify both ends of a socket","Verify the radio fastener socket fits","Match the square drive sizes","Check seating and lower fastener reach","Keep socket size separate from torque"],"tool-bits":["Match tools to fasteners and clips","Verify clip position and release direction","Support the panel near each clip","Check the driver tip fits firmly","Stop if plastic bends or tools slip"],"tool-torque":["Identify the tightening value and unit","Record each specified torque separately","Match the calibrated wrench range","Recheck units before setting the wrench","Never confuse inch-pounds and foot-pounds"],"tool-safegear":["Arrange a stable work area","Prepare chocks and battery safety gear","Support the radio without blocking exits","Gather labels and separate parts trays","Stop if parts need extra hands"],"tool-measurekit":["Gather camera setup supplies","Pack measuring tapes and inspection tools","Prepare a lens card and targets","Verify cloth sizes and available space","Keep tape and chalk off targets"],"tool-holdtools":["Wait for verified mounting instructions","Compare the template with actual clearance","Verify cable protection and weather seals","Test temporary mounts and cable routes","Never drill connectors or unverified areas"]};

 const zones={
  look:["dash","Inside the cabin, center dashboard"],baseline:["dash","Inside the cabin: center screen, steering wheel and front USB ports"],size:["dash","Inside the cabin, in front of the factory screen"],computer:["dash","Behind the screen and inside the dashboard"],kit:["dash","Center dashboard; compare the parts on a table first"],
  park:["hood","Engine compartment and driver seat"],minus:["hood","Under the hood: locate the battery label"],off:["hood","Under the hood: factory battery"],reconnect:["hood","Under the hood for power; inside for checks"],
  cover:["dash","Behind the screen, on top of the center dashboard"],screws:["dash","Behind the factory screen in the center dashboard"],plugs:["dash","Immediately behind the factory radio"],mount:["dash","Center dashboard; match brackets on the bench"],trial:["dash","Center dashboard, looking from the driver's seat"],main:["dash","Behind the radio in the center dashboard"],antenna:["dash","Behind the radio, at the antenna lead"],usb:["dash","Front console below the climate controls, then behind the radio"],avm:["dash","Behind the new radio: the camera-kit connector"],label:["all","Four camera positions around the car; label the loose leads on a table"],
  function:["dash","Driver seat: wheel buttons, front ports and center screen"],activation:["dash","Inside the cabin: on the new radio screen"],lens:["all","At the four loose cameras and on the center screen"],reverse:["back","Look at the center screen for the view behind the trunk"],
  length:["all","Trace a path for the front, rear and both side cameras"],
  front:["nose","Outside at the front grille and bumper area"],
  rear:["back","Outside at the trunk lid and rear plate"],
  door:["both","Inside the front doors, one side at a time"],
  boot:["both","Hinge edge of each front door, between the door and its frame"],
  mirror:["both","Outside at the side mirrors on the front doors"],
  fix:["all","Outside at the front, rear and both mirrors"],
  permanent:["all","The four positions around the car, once confirmed"],
  close:["all","Center dashboard, front doors and trunk lining"],
  mounted:["back","Check behind the trunk on the screen, then check the front doors"],
  space:["around","Level ground around the whole parked car"],mats:["around","On the floor around the car, following the exact kit layout"],dimensions:["around","On the ground and at the points named by the app"],corners:["around","Between the ground targets and the app on the center screen"],seams:["around","On the ground where camera views overlap"],
  checkdrive:["all","Driver seat, center screen and around the stationary car"],restore:["dash","Nissan radio opening and its original connectors"]
 };
 function carLocation(id){
  const [area,where]=zones[id]||(id.startsWith('tool-')?["bench","Start on the workbench; use only where your instructions say."]:["all","At your parked car or at the workbench, as this step explains."]);
  const mark={
   dash:'<rect x="65" y="20" width="15" height="37" rx="4"/>',
   hood:'<rect x="41" y="21" width="23" height="35" rx="6"/>',
   nose:'<rect x="30" y="21" width="15" height="35" rx="7"/>',
   back:'<rect x="147" y="21" width="18" height="35" rx="6"/>',
   both:'<path d="M66 15h53v8H66zM66 54h53v8H66z"/>',
   around:'<rect x="24" y="8" width="147" height="61" rx="20" fill="none" stroke-width="2" stroke-dasharray="5 4"/>',
   all:'<rect x="29" y="13" width="135" height="51" rx="16" fill="none" stroke-width="2"/>',
   bench:''
  };
  const figure=document.createElement('div');figure.className='carLocation';
  figure.innerHTML='<svg viewBox="0 0 194 78" aria-hidden="true"><path class="locWheels" d="M49 15h27m53 0h24M49 62h27m53 0h24"/><path class="locOutline" d="M47 18h89l16 4c9 2 11 8 11 17s-2 15-11 17l-16 4H47c-11 0-15-8-15-21s4-21 15-21Z"/><path class="locGlass" d="M76 22h44l14 9v16l-14 9H76L64 48V30Z"/><g class="locHighlight">'+mark[area]+'</g><text x="2" y="42">Front</text><text x="168" y="42">Rear</text></svg><p><strong>Where to look</strong><span></span><small>Location overview, not a mounting diagram</small></p>';
  figure.querySelector('span').textContent=where;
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
  const signature=document.createElement('a');signature.className='srProfile';signature.href='#home';signature.setAttribute('aria-label','Project overview');signature.innerHTML='<img src="art/sr-flash.svg" alt="">';
  head.prepend(signature);
  head.querySelector('b').textContent=step.tag;
  const num=Number(step.tag.match(/\d+/)?.[0]);
  head.style.setProperty('--chapterPos',step.gate>=0&&step.tag.startsWith('Step')?num*100/43+'%':'0%');
  head.querySelector('.lessonName span').textContent=walkthrough.title(step);
  const picker=document.createElement('select');picker.setAttribute('aria-label','Jump to any step');picker.className='stepJump';
  for(const ch of [...walkthrough.chapters(),{name:'Tools',steps:tools}]){
   const g=document.createElement('optgroup');g.label=ch.name;
   for(const s of ch.steps)g.append(new Option(s.tag+' · '+walkthrough.title(s),s.id,false,s.id===id));
   picker.append(g);
  }
  head.querySelector('.lessonName').append(picker);
  stage.prepend(head);
  let previous='',returnAtEnd=false;
  one('.openSteps').onclick=()=>api.navigate('steps');
  function syncLinks(hasParent,goBack,prevLabel,closes){
   const b=one('.overviewLink');
   b.hidden=false;
   b.onclick=goBack;
   one('.openSteps').hidden=true;
   const headTag=inside('#stepCount').textContent;
   one('.lessonName b').textContent=headTag.replace(/STEP (\d+) OF (\d+)/,(_,x,y)=>+x<=9?'PREP  '+x.padStart(2,'0')+' / 09':+x===10?'INSTALLATION START':(+x<=12?'POWER OFF':+x<=15?'RADIO':'STEP')+'  '+x.padStart(2,'0')+' / '+y);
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
  if(locked)locked.textContent=locked.dataset.gate==='1'?'Stop before work · Verify fit':'Stop before work · Checklist '+locked.dataset.gate;
  const box=document.createElement('section');box.className='lessonText lessonOnly';
  box.innerHTML='<div class="lessonTag"><strong></strong><span class="autoFlag"><label><input type="checkbox"> Pause after each action</label></span></div><p class="spokenNow"></p><button class="reverseRead" type="button">Read the parked test</button><button type="button" class="viewResult reverseRead" hidden>What if something looks wrong?</button>';
  const evidence=altimaEvidence.get(id);
  if(!evidence.hold)box.querySelector('.spokenNow').before(altimaEvidence.card(id));
  box.querySelector('.spokenNow').before(carLocation(id));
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
   const direct=walkthrough.hasPage(path);
   api.navigate(+view.value&&direct?'motion/'+path+(view.value==='2'?'/in':''):path);
  };
  picker.onchange=()=>moveTo(picker.value);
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
    for(const [i,opt] of Array.from(select.options).entries())opt.title=names[id][i];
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
     append('h3','Ready to continue');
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
     if(step.use){append('h3','Have ready');append('p',step.use)}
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
  one('.openPrefs').onclick=()=>api.navigate('steps');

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
   cues.forEach((b,i)=>{b.textContent=['Start','1','2','3','Check'][i];b.title=names[id][i]});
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
  const follow=walkthrough.attach({stage,box,medium,tag,step,guidePanel:guide,seek:api.goto});
  tag.textContent=step.gate===0?'Before you start':'Overview';
  medium.textContent=phraseTiming[id]?.[0]?.[0]?.[1]||step.caption;
  update(0);enter();
  return {dispose,update,follow,active,enter,exit,syncLinks,showSheet,readPosition:()=>box.scrollTop,restoreReading:y=>{if(Number.isFinite(y))requestAnimationFrame(()=>{if(active())box.scrollTop=y})},refreshAnswer(){if(!note.hidden)showSheet(note.dataset.answer,note)},closeSheet,arrange,byAction:()=>active()&&!continuous};
 }
 return {setup};
})();
