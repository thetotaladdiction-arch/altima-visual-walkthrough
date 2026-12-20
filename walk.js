// One live model remains on screen through the entire narration.
const walkthrough=(()=>{
const installCopy = {
  look: [
    "Identify the factory radio and trim.",
    "Park the car with the original radio installed. Look for an 8-inch screen with one round knob on each side.",
    "Find both vent tabs, the hazard button, the passenger airbag OFF light and the climate controls.",
    "Confirm 2025 SR AWD and standard six-speaker audio on your equipment list. Take a straight-on photo of your dash.",
    "Stop here if the layout differs or the car has Bose audio or the 12.3-inch screen."
  ],
  baseline: [
    "Record what works before removal.",
    "Park on level ground outdoors. Select Park, set the parking brake and clear the passenger seat. At ignition ON, check both airbag lights. Record settings and when the radio shuts off after you switch off and open the driver’s door.",
    "Test all four speaker positions, AM/FM, steering buttons, calls and voice. Disconnect wireless projection and Bluetooth audio. Check charging and wired data separately at both front USB ports.",
    "Check windows, locks, handles, mirrors, hazards and trunk. Follow the parked reverse procedure for the factory rear view. Keep the phone put away while in gear.",
    "Return to Park before recording faults. Stop for abnormal safety lights. Save these results for the final comparison."
  ],
  plan: [
    "Make room to work and stop safely.",
    "Choose dry, level ground away from traffic. Leave an exit and enough room to open the hood, doors and trunk.",
    "Mark each side on the ground. Measure across the mirrors and through the door swing. Set aside a stable, padded place to support the radio.",
    "Check whether the calibration targets fit around that same spot on flat, evenly lit ground. Choose a better site now if needed so the car can stay put.",
    "Arrange another ride. If the car cannot stay safely parked overnight, have a plan to restore it in one session."
  ],
  size: [
    "Check what the paper screen would block.",
    "Print both Letter pages at 100%. Check both 100 mm bars, join the sheets and verify the outline measures 310 × 192 mm.",
    "Sit in your normal driving position with the car off. Hold the matte paper by the edge where the screen would sit, clear of the windshield and passenger airbag.",
    "Check the road view, warning lights, both vents, hazards, shifter and climate controls. Remove the paper.",
    "Reject the position if it blocks anything. Verify the actual bezel, bracket, angle and plug clearance separately. Keep the paper out while driving and away from any drilling work."
  ],
  layout: [
    "Check what the quote includes.",
    "List the JY-UTS23N12, 13.3-inch screen, support, fixings, display lead, Altima frame and matching harness. Ask whether the display lead reaches the proposed position.",
    "Match all four new cameras to the kit. Check the mounts, cable lengths, harness, activation and seals.",
    "Get the target diagram before ordering the separate cloth. Check the AM/FM adapter and antenna power, USB data adapter, microphone and any decoder.",
    "Get the part numbers, total and return terms in writing. Wait for a frame test on the matching dashboard before committing."
  ],
  computer: [
    "Find out how the original controls will work.",
    "Ask Joying whether the harness needs a decoder. If it does, match the label, plug and exact vehicle profile to the instructions.",
    "Make a list of steering audio, phone and voice buttons, each front USB data port, radio shutdown and automatic reverse. Record how the harness handles each.",
    "Check that Reverse automatically shows the new rear camera. Keep the Nissan parts for restoration.",
    "Keep the factory setup for driving if the screen swap loses the automatic rear view. Use only a documented vehicle profile and leave the car software alone."
  ],
  tools: [
    "Set out the tools and a safe radio rest.",
    "Lay out a plastic trim tool, light, 10 mm socket, extension, ratchet, matched bits and a torque wrench that covers the verified values.",
    "Set out glasses, chocks, a stable padded support, towels and labeled trays. Add a phone, timer, metric tape, string, opaque card and soft targets.",
    "Save the guide and matching Nissan and kit instructions offline. Keep the key and an exit accessible. Photograph assemblies before taking them apart.",
    "Check the actual fasteners, spare clips, cable protection and seals against the instructions before buying cutting tools."
  ],
  records: [
    "Get the Nissan procedures for this car.",
    "Check recalls privately through Nissan. Resolve relevant door or airbag issues before disturbing them. Record the normal warning lights and both blind spot indicators.",
    "Get the shutdown, reconnect, radio, trim and reset procedures. Get door, mirror and trunk instructions before camera work.",
    "Write down both wait times, clamp and radio fastener torques, and all required resets. Include the source page and units. Check the power-window reset procedure.",
    "Leave the battery connected if a required procedure, wait time or torque is missing."
  ],
  kit: [
    "Confirm fit and wiring before paying.",
    "Get in-car mounting details, the harness diagram, total and return terms in writing. Check screen support, cable space and access to controls.",
    "Match the Joying adapter diagram to the 2025 Altima with standard 8-inch audio. Check the controls and confirm Reverse selects the new rear camera.",
    "After delivery, compare the parts and labels with the photos and diagram on a padded table. Verify that the radio rest holds it hands-free. Keep original hardware and arrange backup transport.",
    "Hold payment until fit and wiring are documented. After delivery, leave the Nissan radio installed until Checklist 1 passes."
  ],

  park: [
    "Make the car safe for the first wait.",
    "On dry, level ground, select Park. Set the parking brake, chock the wheels and let the car cool.",
    "Before disconnecting power, set both front windows as Nissan directs. For door work, lower them fully only if the procedure agrees. Keep an exit clear. Switch off, move the key away and secure the hood with the rod in the passenger-side slot.",
    "Set doors and switches as Nissan specifies. Time the entire documented shutdown wait. Restart the wait if anything wakes the car.",
    "Leave all plugs connected. If you don’t have Nissan’s wait times, stop here."
  ],
  minus: [
    "Identify the negative clamp before touching it.",
    "Wear safety glasses and remove metal jewelry. Keep sparks and flames away. Stay clear of the cooling fan even with ignition off.",
    "Facing the engine from the front bumper, look to your right behind the air cleaner. Find the minus sign on the battery and follow it to the post. Identify the clamp nut separately from the sensor on the negative cable.",
    "Check the tool fits the nut. Set out an insulating cover and restraint for the loose clamp. Leave the positive cover in place.",
    "Stop for damage, corrosion, leakage, an unclear marking or a mismatch with Nissan’s procedure. Keep accessory grounds off the negative battery post."
  ],
  cover: [
    "The screen comes out with the radio. Start with the trim panel behind the screen. Leave the glass attached.",
    "Keep power isolated. Protect the console and screen. From the passenger seat, look between the windshield and the back of the screen for the trim panel.",
    "Match Metra Figure A. At a confirmed release point, use a plastic trim tool. Support the plastic beside the clip.",
    "Protect the thin front edge. Free one clip at a time. Lift the panel clear and count all four clips.",
    "Stop if the trim bends, turns white or differs from the drawing."
  ],
  screws: [
    "Remove all four radio fasteners with the radio supported.",
    "With power still isolated, find the two outer screws. Follow the angled brackets inward to the lower pair in Metra Figure B.",
    "Prepare a padded support clear of the screen and shifter. Seat the 10 mm socket fully on each head.",
    "Support the radio while removing the screws. Hold it steady as the last one comes free. Put all four in the Nissan tray.",
    "Stop if the radio shifts. Recover any dropped hardware before restoring power."
  ],

  mount: [
    "Assemble the frame that matches your kit.",
    "With power isolated, match the frame, bracket and radio case to the exact kit photos. Sort its screws by length and position.",
    "Follow the supplied assembly order. Verify allowable screw depth and tightening instructions. Keep the cooling openings clear.",
    "Check the display lead’s orientation and latch. Confirm whether the support provides vertical adjustment.",
    "Stop for missing dimensions, unmatched holes or screws that bottom out. Leave the radio and brackets unmodified."
  ],
  trial: [
    "Check the real screen from your seat.",
    "With power isolated, connect and latch the display lead. Secure the trial assembly at approved points and leave slack behind the connector.",
    "Sit normally. Check the road view, warning lights, passenger airbag area, moving vents, hazards, screen controls, shifter and climate panel.",
    "Record the approved position that clears everything. Keep power isolated, support the assembly during removal and note which leads came off.",
    "Refit the Nissan radio if no approved position clears the road view and every control or leaves space for the plug and cable bend."
  ],
  usb: [
    "Keep a way to check wired USB and the microphone.",
    "With power isolated, match the factory USB adapter to the specified data lead. Keep Joying’s direct data port accessible for comparison.",
    "Use the built-in microphone or the specified external one. Keep an external cable away from airbags, windshield pillars and the driver’s view.",
    "Secure all leads clear of pedals, steering, shifter and seat tracks. Keep the factory microphone connector intact and protected.",
    "Use the built-in microphone if available and no safe external route is documented. Check wired data, charging and wireless projection separately."
  ],

  function: [
    "Compare the new radio with your factory notes.",
    "At ignition ON, check both airbag lights first. The gauge warning should go out after about seven seconds. The separate passenger airbag OFF light by the vents should stay lit with the seat clear and empty. Stop for abnormal lights.",
    "Use only the documented decoder profile. Check each speaker at low volume, AM/FM, navigation, steering buttons, voice and calls. Disconnect wireless projection and Bluetooth, then test wired data first at Joying and then at each front port below the climate controls. Rear ports charge only. Unplug to verify the session ends.",
    "Stay in Park. Switch off and open the driver’s door. Compare radio shutdown with the factory setup and record each difference.",
    "Keep a result for each control and each port. Stop for a new safety warning and get service."
  ],
  activation: [
    "Activate the app and confirm four live feeds.",
    "While safely parked, open the panoramic or 360° app for a brief session. Follow the supplied activation steps. Use a trusted network if required.",
    "If activation is requested, record only what Joying needs. Keep codes and QR images private. Switch off while waiting for support.",
    "After activation, open each raw camera feed. Privately record the app version, available camera profiles and target layouts.",
    "Require all four live feeds before permanent mounting. Leave bird’s-eye alignment until the cameras are mounted and calibrated."
  ],
  lens: [
    "Confirm each feed matches its camera and direction.",
    "In Park with parking brake set and engine off, secure the cameras. Choose LEFT and hold an opaque card in front of that lens without touching it.",
    "Check that only the expected image darkens and returns promptly. Repeat for RIGHT, FRONT and REAR.",
    "Move a small labeled card through each view. Check the direction of movement. Record swapped, frozen or inverted images and switch off.",
    "Require all four labels to match. Isolate power before changing any connector, then follow the full reconnect checklist."
  ],
  reverse: [
    "Check that Reverse brings up a live rear view.",
    "Park outdoors on clear, level ground. Close the trunk, chock the wheels and set the parking brake. Stay seated in Park with the engine off and phone put away. From OFF, press ignition once without pressing the brake for ON.",
    "Hold the foot brake firmly. At a full stop, select R only if permitted. Check for the rear picture without touching the screen. Keep braking until back in Park. If Park fails, stay seated, keep both brakes applied and call for help.",
    "Repeat from music and a side view if available, then after a fresh startup. Return to Park and switch off before leaving the seat. Leave the shift lock alone.",
    "A loose camera confirms switching only. Before driving, require a prompt, stable live view of the actual area behind the car. Restore the factory setup if that fails."
  ]
};
const cameraCopy={
  length:[
    "Check cable reach and plug size before opening trim.",
    "Use string and the service drawings to trace all four routes. Allow for bends, plug bodies, door and trunk movement, and slack for servicing.",
    "Compare each string with its labeled cable. Verify the firewall and door openings, seals and supports. Keep clear of airbags, seat belts, pedals and sensor wiring.",
    "Before isolating power, confirm the required window positions. If Nissan specifies fully down, lower both front windows now. Complete power isolation and both waits before unplugging cameras. Label and protect each end.",
    "Stop if any passage is uncertain. Keep plugs intact and verify actual clearance as each panel opens."
  ],
  fix:[
    "Check all four views with temporary mounts.",
    "With power isolated, secure the mounts. Connect all four cameras, harness and display. Restore switches, seals and panels. Check latches and cable slack.",
    "With ignition off, match the cloths to the saved app diagram. Follow its reference points and gaps. Compare both sides and smooth out folds.",
    "Clear the area. Follow the reconnection procedure. In Park, engine off, check windows, locks, mirrors and both blind-spot lamps at the inside front corners of the doors. Verify the view and markers in each feed. Switch off before adjustments.",
    "Stop for binding, cable tension or missing markers or views. Never drive with temporary wiring or loose mounts."
  ],
  mounted:[
    "Check the doors and rear view with the trunk closed.",
    "In Park, follow the reconnection procedure. Check the airbag warning light, passenger status light and both blind-spot lamps at ignition on. Test handles, locks, mirrors, windows and trunk release.",
    "Keep openings clear. Watch for binding or cable tension. Check that all four views are live and face the right way. Switch off before placing a soft target.",
    "Close the trunk, clear the area and repeat the parked reverse test. Check for a centered live picture. Repeat after restarting. Switch off and remove the target.",
    "Stay parked if a view freezes, a lens is blocked, reverse fails to switch automatically or any fault appears."
  ],
  checkdrive:[
    "Stay parked for the final checks.",
    "Check pedals, vents, hood, trunk, fasteners and latches. Outdoors in Park, compare warning lights, hazards, windows, locks, mirrors, side indicators, radio and USB with your original notes.",
    "Check shutdown at the driver’s door. Restart and verify settings and the overhead view. Return to Park and switch off. Repeat the parked reverse test from startup, music and a side view.",
    "Return to Park and switch off. Remove loose items, tape and tools. Look around the car. Keep the brake set and remove chocks only after all checks pass, just before leaving.",
    "Stay parked for any missing rear view, warning, faulty latch, leak, loose part, blocked control or electrical fault."
  ],
  fault:[
    "Stop at the first failed check.",
    "For smoke, heat, repeated blown fuses, damaged wiring, leaks or an airbag warning, switch off if safe. Leave the car if hazardous, get help and keep power off.",
    "For a simple fault, compare direct USB data with each adapter. Check the documented decoder profile for sound or control issues. Check camera activation and labels for missing views.",
    "If the rear view works only manually, verify the reverse signal on the diagram. Isolate power before touching installation plugs. Never tap unknown wires or bypass a fuse.",
    "Never clear safety codes as a test. Don’t drive with faulty safety functions. Arrange qualified diagnosis or transport if unresolved."
  ],
};
 const title=s=>s.title;
 const hasPage=id=>tools.some(s=>s.id===id)||guide.some(g=>g.steps.some(s=>s.id===id));
 function attach({stage,box,medium,tag,step,seek,pause,collapseAnswer}){
  const id=step.id;
  const reference=step.proof?.copy||altimaEvidence.get(id).copy;
  const source=reference||installCopy[id]||cameraCopy[id]||[step.caption,...step.actions,step.check];
  const copy=source;
  box.classList.add('readThrough');
  box.tabIndex=0;
  box.setAttribute('aria-label','Instructions for '+title(step));
  const list=document.createElement('div');
  list.className='sequence';
  medium.after(list);
  function text(parent,kind,cls,str){
   const node=document.createElement(kind);
   node.className=cls;node.textContent=str;parent.append(node);return node;
  }
  const kit=reference?null:step.use?.trim();
  const reminder=id==='park'||id==='off'?'Use a separate timer for the Nissan wait.':'';
  // Timed, continuous transcript. The clock and model use the same five boundaries.
  list.className='guideSequence';
  list.setAttribute('aria-label','Jump to a moment in this lesson');
  const rows=[], clocks=[];
  let firstRow=true;
  for(let i=0;i<5;i++){
   const row=document.createElement('button');
   row.type='button';row.className='guideMoment';row.disabled=true;
   const rail=text(row,'span','momentStamp','');
   text(rail,'span','momentIndex',i===0?'Start':i===4?'Check':String(i).padStart(2,'0'));
   clocks.push(text(rail,'span','momentClock',''));
   text(row,'span','momentWords',copy[i]);
   row.onclick=()=>{if(box.classList.contains('fullText'))setFull(false);seek(i);frame(i,false)};
   list.append(row);rows.push(row);
  }
  if(reminder)text(list,'p','waitAdvice',reminder);
  if(kit)list.before(text(document.createDocumentFragment(),'div','sequenceKit',kit));
  let previous=-1,lastState='',scrollFrame;
  const full=document.createElement('button');full.type='button';full.className='stepClarity';
  tag.after(full);
  if(step.job){
   const name=document.createElement('span');
   name.className='cueSubject';name.hidden=true;
   tag.after(name);
  }
  box.classList.add('oneCue','timedInstructions');
  function setFull(on){
   if(on)pause();
   collapseAnswer();
   box.classList.toggle('fullText',on);
   full.setAttribute('aria-expanded',String(on));
   full.textContent=on?'Instructions':'Details';
   full.title=on?'Show timed instructions':'Show tools, location and sources';
   if(!on){const source=box.querySelector('.proofSource');if(source)source.open=false}
   box.scrollTop=0;
   if(!on&&previous>=0)frame(previous,false);
  }
  full.onclick=()=>setFull(!box.classList.contains('fullText'));
  setFull(false);
  function frame(i,playing){
   cancelAnimationFrame(scrollFrame);
   scrollFrame=requestAnimationFrame(()=>{
    if(!box.isConnected||stage.classList.contains('wide-view')||box.classList.contains('fullText'))return;
    const bar=box.querySelector('.lessonTag').getBoundingClientRect();
    const panel=box.getBoundingClientRect(),hit=rows[i].getBoundingClientRect();
    const top=panel.top+bar.height+3;
    if(i===0&&firstRow)box.scrollTop=0;
    else if(hit.top<top-3||hit.bottom>panel.bottom-5||(!playing&&hit.top>top+6))
      box.scrollTo({top:box.scrollTop+hit.top-top,behavior:playing&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant'});
   });
  }
  const watch=new ResizeObserver(()=>{if(previous>=0)frame(previous,false)});
  watch.observe(box);
  follow.dispose=()=>{watch.disconnect();cancelAnimationFrame(scrollFrame)};
  follow.setTimeline=(times,lines,parts,go)=>{
   const combined=parts.length>1;
   firstRow=parts[0].id===id;
   let number=0;
   const contents=document.createDocumentFragment();
   for(const part of parts){
    const here=part.id===id;
    for(let i=0;i<5;i++){
     const row=here?rows[i]:rows[i].cloneNode(true);
     row.dataset.scene=part.id;
     row.dataset.cueNumber=i;
     row.classList.toggle('otherScene',!here);
     const time=Math.round(10*(part.start+part.times[i]));
     const stamp=Math.floor(time/600)+':'+String(Math.floor(time/10)%60).padStart(2,'0')+'.'+time%10;
     row.querySelector('.momentClock').textContent=stamp;
     row.querySelector('.momentIndex').textContent=i===0?(number===0?'Start':'Then'):i===4?'Check':String(++number).padStart(2,'0');
     if(part.lines?.[i])row.querySelector('.momentWords').textContent=part.lines[i];
     if(i===0&&combined&&altimaEvidence.get(part.id).hold){
      const el=document.createElement('small');el.className='verify47';el.textContent='Confirm on your car';
      row.querySelector('.momentWords').append(el);
     }
     if(step.job){
      const referenceOnly=altimaEvidence.get(part.id).hold;
      const demo=altimaEvidence.demo(part.id,i);
      if(demo){
       const el=document.createElement('small');
       el.className='verify47 cueLimit';el.textContent=demo[1];
       row.querySelector('.momentWords').append(el);
      }
      row.title=demo?'Show '+demo[0]:referenceOnly?'Play this reference only':'Play this instruction';
      row.setAttribute('aria-label',row.title+' · '+stamp+' · '+row.querySelector('.momentWords').textContent);
      row.dataset.demo=demo?'example':referenceOnly?'reference':'action';
      row.onclick=()=>{
       if(box.classList.contains('fullText'))setFull(false);
       if(here){seek(i);frame(i,false)}
       else go(part.id,part.times[i]+.01,i);
      };
     }else if(!here)row.onclick=()=>go(part.id,part.times[i]+.01);
     row.disabled=false;
     contents.append(row);
    }
   }
   list.replaceChildren(contents);
   box.classList.toggle('combined47',combined);
  };
  function follow(t,i,original,playing){
   let words=original||copy[i];
   const segments=phraseTiming[id]?.[i];
   if(playing&&!reference)for(const [when,line] of segments||[]){if(when>t+.015)break;words=line}
   if(playing&&box.classList.contains('fullText'))setFull(false);
   const state=i+' '+playing+' '+words;
   if(state===lastState)return;
   lastState=state;
   stage.classList.toggle('following',playing);
   if(i!==previous){
    if(rows[previous])rows[previous].removeAttribute('aria-current');
    rows[i].setAttribute('aria-current','step');
    previous=i;
    frame(i,playing);
   }
   const part=step.job?.ids.indexOf(id)??0;
   tag.textContent=i===4?(part===step.job?.ids.length-1?'Final check':'Check'):i===0?'Instructions':'Action '+(3*part+i)+' of '+(3*(step.job?.ids.length||1));
   medium.textContent=words.replace(/\bA M\b/g,'AM').replace(/\bF M\b/g,'FM');
   box.dataset.instruction=String(i);
  }
  return follow;
 }
 return {title,attach,hasPage,chapters:()=>guide};
})();
