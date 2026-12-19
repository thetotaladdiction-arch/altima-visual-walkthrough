// One live model remains on screen through the entire narration.
const walkthrough=(()=>{
const factoryCues=[[[35.3542,"Repeat from the music screen, then after a fresh start."],[38.9305,"Return to Park and switch off before leaving your seat."],[42.3338,"Never override the shift lock."]],[[46.149,"Check the live view from the original camera."],[48.9807,"It must show the area behind the car without delay."],[52.3976,"If it fails, stay parked and have the factory setup restored."]]];
const factoryCheck=factoryCues.map(group=>group.map(pair=>pair[1]).join(' '));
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
    "For a later 360° kit, confirm support now. Price four matched cameras, mounts, extensions, harness, activation and seals separately.",
    "Only the 360° option needs a target drawing and separate cloth. Check the AM/FM adapter and antenna power, USB data adapter, microphone and any decoder.",
    "Get the part numbers, total and return terms in writing. Wait for a frame test on the matching dashboard before committing."
  ],
  computer: [
    "Find out how the original controls will work.",
    "Ask Joying whether the harness needs a decoder. If it does, match the label, plug and exact vehicle profile to the instructions.",
    "Make a list of steering audio, phone and voice buttons, each front USB data port, radio shutdown and automatic reverse. Record how the harness handles each.",
    "Confirm automatic factory rear view without the 360° kit. Preserve the Nissan camera and wiring.",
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
    "Get the shutdown, reconnect, radio, trim and reset procedures. Door, mirror and trunk work belongs to the optional camera project.",
    "Write down both wait times, clamp and radio fastener torques, and all required resets. Include the source page and units. Check the power-window reset procedure.",
    "Leave the battery connected if a required procedure, wait time or torque is missing."
  ],
  kit: [
    "Confirm fit and wiring before paying.",
    "Get in-car mounting details, the harness diagram, total and return terms in writing. Check screen support, cable space and access to controls.",
    "Match the Joying adapter diagram to the 2025 Altima with standard 8-inch audio. Check each factory function, especially the automatic rear view.",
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
  const reference=altimaEvidence.get(id).copy;
  const source=reference||installCopy[id]||cameraCopy[id]||[step.caption,...step.actions,step.check];
  const stock=id==='reverse'&&stage.dataset.factoryRear==='true';
  const copy=stock?['Check that Reverse automatically shows the original rear camera.',...source.slice(1,3),...factoryCheck]:source;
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
  const headings={park:'Complete power isolation and both waits before starting radio removal.',minus:'Leave the clamp connected for now.',cover:'Start with the trim behind the screen. Keep the screen attached to the radio. Leave the vents and hazard panel in place.',screws:'Two outer screws, two farther in.'};
  const intro=text(list,'div','sequenceLead',reference?copy[0]:headings[id]||copy[0]);
  if(kit)text(list,'div','sequenceKit',kit);
  const rows=[intro];
  for(let i=1;i<=3;i++){
   const row=document.createElement('button');
   row.className='sequenceLine';row.type='button';
   row.title='Show action '+i;
   text(row,'span','sequenceNo',String(i)).setAttribute('aria-hidden','true');
   text(row,'span','sequenceWords',copy[i]);
   row.onclick=()=>{setFull(false);seek(i)};
   list.append(row);rows.push(row);
  }
  const stop=text(list,'div','sequenceEnd','');
  text(stop,'strong','',step.stop?'Before moving on':'Check');
  text(stop,'div','',copy[4]);
  if(reminder)text(stop,'div','waitAdvice',reminder);
  rows.push(stop);
  let previous=-1,lastState='',scrollFrame;
  const full=document.createElement('button');full.type='button';full.className='stepClarity';
  tag.after(full);
  const kitLine=list.querySelector('.sequenceKit');
  box.classList.add('oneCue');
  function setFull(on){
   if(on)pause();
   collapseAnswer();
   box.classList.toggle('fullText',on);
   full.setAttribute('aria-expanded',String(on));
   full.textContent=on?'Close details':'Full step';
   full.title=on?'Show current instruction':'Actions, location, tools and help';
   if(kitLine){if(on)intro.after(kitLine);else medium.after(kitLine)}
   if(!on){const source=box.querySelector('.proofSource');if(source)source.open=false}
   box.scrollTop=0;
  }
  full.onclick=()=>setFull(!box.classList.contains('fullText'));
  setFull(false);
  function frame(i,playing){
   cancelAnimationFrame(scrollFrame);
   if(box.classList.contains('fullText'))return;
   scrollFrame=requestAnimationFrame(()=>{
    if(!box.isConnected||stage.classList.contains('wide-view')||box.classList.contains('fullText'))return;
    box.scrollTop=0;
   });
  }
  const watch=new ResizeObserver(()=>{if(previous>0)frame(previous,false)});
  watch.observe(box);
  follow.dispose=()=>{watch.disconnect();cancelAnimationFrame(scrollFrame)};
  function follow(t,i,original,playing){
   let words=stock&&i>=3?copy[i]:original||copy[i];
   const segments=stock&&i>=3?factoryCues[i-3]:phraseTiming[id]?.[i];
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
   tag.textContent=i===4?'Check':i===0?'Overview':'Action '+i+' of 3';
   medium.textContent=words.replace(/\bA M\b/g,'AM').replace(/\bF M\b/g,'FM');
   box.dataset.instruction=String(i);
  }
  return follow;
 }
 return {title,attach,hasPage,factoryCheck,chapters:()=>guide};
})();
