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
    "Specify one native 360° kit. Confirm four matched cameras, mounts, extensions, the four-feed harness, activation, cable lengths and seals.",
    "Ask for the calibration drawing and matching cloth, which Joying lists separately. Check the AM/FM adapter and antenna power, USB data adapter, microphone and any decoder.",
    "Get the part numbers, total and return terms in writing. Wait for a frame test on the matching dashboard before committing."
  ],
  computer: [
    "Find out how the original controls will work.",
    "Ask Joying whether the harness needs a decoder. If it does, match the label, plug and exact vehicle profile to the instructions.",
    "Make a list of steering audio, phone and voice buttons, each front USB data port, radio shutdown and automatic reverse. Record how the harness handles each.",
    "Confirm which rear camera will appear automatically. Preserve the Nissan camera and its wiring either way.",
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
    "Get the matching procedures for power isolation and reconnection, radio, trim, doors, mirrors, trunk and resets.",
    "Write down both wait times, clamp and radio fastener torques, and all required resets. Include the source page and units. Check the power-window reset procedure.",
    "Leave the battery connected if a required procedure, wait time or torque is missing."
  ],
  kit: [
    "Confirm fit and wiring before paying.",
    "Get the frame test, installed photos, harness diagram, total and return terms in writing. Check screen support, cable space and access to controls.",
    "Confirm the Altima harness and how it retains each factory function on the 2025 8-inch standard system. Ask whether it replaces Connects2.",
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
  off: [
    "Isolate the battery and complete the second wait.",
    "After the first wait, wear eye protection. Loosen the negative clamp nut per Nissan’s procedure. Keep tools clear of other terminals.",
    "Lift by the clamp body. Keep the sensor and wires undisturbed. Insulate and restrain the clamp clear of its post.",
    "Keep ignition OFF and the key away. Time the full documented wait after disconnecting before disturbing any permitted connectors.",
    "Stop if the clamp can spring back or the wait is unknown. Leave airbag connectors and wiring alone."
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
  plugs: [
    "Move the radio onto a padded support before unplugging it.",
    "With power isolated, slide the radio toward the seats. Stop before any wire pulls tight. Rest it on a stable padded support.",
    "Photograph the back. Match each plug to its socket with paired labels. Photograph the labels and empty sockets.",
    "Release each lock as specified for that plug. Grip the plastic housing and pull straight out. Leave the wires and pins alone.",
    "If a plug resists, stop and check its lock. Once every lead is free, lift out the radio and box it with its hardware."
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
  main: [
    "Match the harness before connecting it to the car.",
    "Isolate power. Compare your Nissan connector photos with Joying’s wiring diagram. Account for power, ground, speakers, controls and the reverse source.",
    "If required, match the decoder and its lead by label. Check any parking brake lead in the diagram and preserve the safety interlocks.",
    "Connect the radio side as directed. Label each remaining Nissan plug with its destination or documented unused status. Leave the vehicle end disconnected.",
    "Stop for a missing diagram, exposed conductor or unexplained connection. Leave factory wires intact and unknown pins untested."
  ],
  antenna: [
    "Match each antenna lead and its power source.",
    "Compare both ends of the AM/FM adapter with the Altima plug and Joying socket. Check the supplied diagram for any antenna power lead.",
    "With power isolated, fit the confirmed adapter. Follow the diagram for power and stop if the source or connection is unclear.",
    "Match each supplied GPS, Wi-Fi, Bluetooth or cellular lead to its label. Use only approved locations clear of airbags, controls and windshield sensors.",
    "Resolve the conflicting Metra 40-NI12 and 40-NI13 listings against both actual connectors and the power requirement before buying either adapter."
  ],
  usb: [
    "Keep a way to check wired USB and the microphone.",
    "With power isolated, match the factory USB adapter to the specified data lead. Keep Joying’s direct data port accessible for comparison.",
    "Use the built-in microphone or the specified external one. Keep an external cable away from airbags, windshield pillars and the driver’s view.",
    "Secure all leads clear of pedals, steering, shifter and seat tracks. Keep the factory microphone connector intact and protected.",
    "Use the built-in microphone if available and no safe external route is documented. Check wired data, charging and wireless projection separately."
  ],
  avm: [
    "Identify the labeled input for the four-camera harness.",
    "Keep power isolated. Protect the lenses and secure the cameras on a padded tray clear of seats, controls and airbags.",
    "Match the 360 or AVM360 marking and keyed shape to the supplied diagram for the compatible 12-pin 360 input.",
    "Fit only the matching native camera harness in the specified orientation. Leave separate AR and single-camera inputs alone.",
    "Stop if the socket is missing or its label differs. A decoder lead can also have 12 pins."
  ],
  label: [
    "Keep all four camera feeds traceable end to end.",
    "Label each camera, both ends of its extension and its matching branch FRONT, REAR, LEFT or RIGHT. LEFT means the driver’s side.",
    "With power isolated, align and lock the keyed connectors. Use only the documented reverse source. Label and separately insulate unused leads.",
    "Refit and lock the display lead. Reconnect every required radio and vehicle plug in the specified order. Check your photos for any removed switches.",
    "Secure every part and cover exposed conductors before power returns. Keep battery voltage off the cameras and the trigger sources separate."
  ],

  reconnect: [
    "Restore power only after everything is secure.",
    "Check the radio and vehicle plugs, door harnesses, switches and indicators. Check Joying’s display lead and all four feeds. Secure parts and clear people and tools.",
    "Wear safety glasses. With ignition OFF and key away, reconnect the negative clamp in Nissan’s sequence. Use the verified torque and units. Check seating and sensor clearance.",
    "Clear tools. Stow the hood rod, close the hood and trunk, and verify both latches. Stay outdoors in Park with the parking brake set. Switch on briefly with the engine off. Check the warning lights first. Keep openings clear and reset one-touch close only if it fails.",
    "Stop if you see heat, smoke, battery trouble, damaged wiring or a new safety warning. Switch off if safe and leave power off until the fault is addressed."
  ],
  function: [
    "Compare the new radio with your factory notes.",
    "At ignition ON, check both airbag lights first. The gauge warning should go out after about seven seconds. The separate passenger airbag OFF light by the vents should stay lit with the seat clear and empty. Stop for abnormal lights.",
    "Use only the documented decoder profile. Check each speaker at low volume, AM/FM, navigation, steering buttons, voice and calls. Disconnect wireless projection and Bluetooth, then test wired data first at Joying and then at each factory USB port. Unplug to verify the session ends.",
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
  front:[
    "Find a front route clear of sensors and moving parts.",
    "With power isolated, use Nissan’s diagrams to locate the radar, grille shutters, hood latch and cooling system. The fan can start unexpectedly.",
    "Check the removable bracket and wire against the car. Keep both clear of the radar, emblem, shutters, fan, belts, heat and latch travel.",
    "Inspect the approved cabin opening from both sides. Trial-fit and support the cable without disturbing the seal.",
    "Stop if clearance is uncertain. Never drill the firewall, move a sensor or remove or alter the bumper."
  ],
  rear:[
    "Leave enough slack for the trunk lid to move.",
    "With power isolated, support the open lid. Photograph the liner clips. Confirm the release order in Nissan’s service procedure. Check both sides of the proposed mount.",
    "Keep clear of the camera above the plate, lights, latch and emergency release inside the lid. Avoid the rear corner radars and any sonar. Verify a sealed path away from seat belts and tracks.",
    "Allow the specified slack at the hinge. With hands clear, move the lid in stages. Check for pull or pinching at each stop.",
    "Never force the lid or trap wiring in a seal. Leave the cable out if you can’t verify the path."
  ],
  door:[
    "Keep the panel in place until you have Nissan’s 2025 procedure. The 2019 to 2024 example does not establish pry points.",
    "Open one door. Verify both waits, the isolated clamp and the window position. Leave power off. Find the pressure sensor, blind-spot lamp and airbag wiring in the service drawings.",
    "Photograph the panel. Check behind the inside handle and in the armrest pull cup. Verify both covers and all fasteners against the procedure before touching trim.",
    "Support the panel independently. Follow Nissan’s sequence. Record the handle cables, switch plug and moisture barrier. Keep sensors, drains and restraint wiring intact.",
    "Stop if the window needs moving, a clip resists or the procedure differs. Leave power off and get qualified help if the panel is loose."
  ],
  boot:[
    "Check whether the plug fits through the door’s rubber sleeve.",
    "With power isolated, look in the hinge gap at the front edge of the door. Trace the factory sleeve to the body pillar. Inspect both ends before releasing a seal.",
    "Use only an approved opening that fits the whole plug. Keep the cable clear of glass, the window mechanism, hinges, locks, drains and sensors.",
    "Seat both ends of the sleeve. Keep fingers clear and move the door in stages. Check for pulling or pinching before inspecting this mirror.",
    "Stop if a solid connector blocks the path. Never drill it, cut off the plug or run wire through the closing seam."
  ],
  mirror:[
    "Finish this mirror before changing sides.",
    "Keep power isolated. Match the mirror, base and wiring to Nissan’s drawing. Keep the blind spot light at the door’s inside front corner visible.",
    "Check clearance for the glass, motor, heater if fitted, pivot and wiring. Never force the glass. Check powered movement during the temporary camera test after reassembly.",
    "Photograph the position and slack. Refit wiring, handle cables, seals and trim. Check the latch and handles. Repeat the panel, door boot and mirror checks on the other door before restoring power.",
    "Leave the housing and glass intact if access, clearance or the template is uncertain. Never drill from the sketch."
  ],
  fix:[
    "Check all four views with temporary mounts.",
    "With power isolated, secure the mounts. Connect all four cameras, harness and display. Restore switches, seals and panels. Check latches and cable slack.",
    "With ignition off, match the cloths to the saved app diagram. Follow its reference points and gaps. Compare both sides and smooth out folds.",
    "Clear the area. Follow the reconnection procedure. In Park, engine off, check windows, locks, mirrors and both blind-spot lamps at the inside front corners of the doors. Verify the view and markers in each feed. Switch off before adjustments.",
    "Stop for binding, cable tension or missing markers or views. Never drive with temporary wiring or loose mounts."
  ],
  permanent:[
    "Install only mounts that passed the temporary test.",
    "Repeat the power isolation procedure, including both waits. Verify the exact template and mounting method. Inspect both sides of every mounting point again.",
    "Follow the mount instructions for fasteners, torque, cable support, edge and corrosion protection, seals and curing time. Keep drains clear.",
    "With power still isolated, reconnect the labeled leads. Compare all four routes with your photos. Secure them away from heat, moving parts, airbags and sharp edges.",
    "Stop for a blocked route, an undocumented cut, a hidden drilling area or any change to safety equipment."
  ],
  close:[
    "Refit one area at a time using your photos.",
    "Keep power isolated. Restore both door barriers, cables, plugs, indicators and trim. Check handles, latches and a safe exit before closing each door.",
    "Secure the trunk cable and refit the liner. Check hinge slack, release and latch. Verify the display, camera and harness plugs lock. Keep vents clear.",
    "Seat the radio without force. Start the correct screws by hand and tighten to verified values. Refit the screen and the trim panel as directed. Count clips and tools.",
    "Stop for loose or pinched parts or blocked controls, sight lines, footwells or airbag space. Never pull the radio into place with screws."
  ],
  mounted:[
    "Check the doors and rear view with the trunk closed.",
    "In Park, follow the reconnection procedure. Check the airbag warning light, passenger status light and both blind-spot lamps at ignition on. Test handles, locks, mirrors, windows and trunk release.",
    "Keep openings clear. Watch for binding or cable tension. Check that all four views are live and face the right way. Switch off before placing a soft target.",
    "Close the trunk, clear the area and repeat the parked reverse test. Check for a centered live picture. Repeat after restarting. Switch off and remove the target.",
    "Stay parked if a view freezes, a lens is blocked, reverse fails to switch automatically or any fault appears."
  ],
  space:[
    "Prepare a level, evenly lit area for calibration.",
    "Keep the wheels straight and mirrors unfolded. Check tire pressures and normal load. Select Park and set the parking brake.",
    "Switch off. Clean the lenses and clear the ground. Check that the surface is dry and no shadows cross the markers.",
    "Compare the saved app profile and target drawing with the cloths. Locate each reference edge, square and centerline before measuring.",
    "Keep the car stationary. Wait until the profile, layout, spacing and units all match."
  ],
  mats:[
    "Use the targets shown in your app.",
    "Verify the count, dimensions and black square sizes. The 4.4 × 1.2 m L-023 cloth is only an example.",
    "With ignition off, center any required front and rear mats on the specified axis. Measure from the named points and compare left with right.",
    "Flatten folds and keep tape off the print. In a brief parked check, verify each marker is fully visible in the correct camera. Switch off before adjusting.",
    "Stop for different targets, an unknown gap or a cropped corner. Never estimate spacing from this drawing."
  ],
  dimensions:[
    "Measure between the exact points the app shows.",
    "Copy both ends of each arrow and its units. Check whether width means mirrors, body edges or wheel centers.",
    "With ignition off, measure twice. Record both endpoints, the value and its unit together. Check that the readings agree.",
    "Photograph the original settings. While parked, select the matching profile, enter only the requested values and read them back.",
    "Stop if either endpoint or the unit is unclear. Wheelbase, track, body width and camera spacing differ."
  ],
  corners:[
    "Match each marker to its target corner.",
    "In Park, start the app’s alignment routine. Use automatic detection if available. Check each point against the highlighted target.",
    "If manual adjustment is supported, follow the app’s order. Zoom in and place each marker where the indicated edges meet.",
    "Preview all four views. Compare left and right with the actual car before accepting. Let the save finish.",
    "If a point is hidden or the image twists, recheck cable labels, lens direction, lighting, folds and measurements."
  ],
  seams:[
    "Check that straight lines stay straight between views.",
    "Save the alignment. In Park, switch off and remove the mats. Place a short straight tape line across each of the four joins on the ground.",
    "While parked, compare each real line with the overhead image. Look for gaps, doubled lines or sudden jumps at every corner.",
    "Compare each camera view with stationary objects. Restart and check the saved alignment. Switch off and remove test materials. Leave the chocks in place.",
    "Correct any broken join. Recheck after a mirror folds or a mount moves. Always look around the car yourself."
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
  restore:[
    "Restore the factory radio only for a reversible fit or compatibility problem.",
    "Complete power isolation, including both waits. Support the new unit and release only the added parts as instructed.",
    "Match each factory plug and camera connection to your photos. Remove added wiring or secure and isolate it. Restore seals, switches, panels, original fasteners and cover.",
    "Only if wiring is safe and undamaged, follow Nissan’s power and reset procedures. Repeat the original checks, including the parked reverse test.",
    "Stay parked and get qualified help if the rear view, warning lights, doors, seals or mounting don’t work as before."
  ]
};
 const labels={look:'Identify the factory radio',baseline:'Record the original settings',plan:'Measure the work area',size:'Test the screen outline',layout:'Confirm the parts list',computer:'Check controls and data',tools:'Lay out your tools',records:'Get Nissan’s procedures',kit:'Verify the frame and wiring',park:'Secure the car and shut down',minus:'Identify the negative clamp',off:'Disconnect and secure the clamp',reconnect:'Reconnect for radio and camera checks',cover:'Remove the factory screen',screws:'Remove the four radio screws',plugs:'Slide out and unplug the radio'};
 const identify={off:'Verify battery isolation',reconnect:'Check the power-up procedure',plugs:'Find the radio connections',main:'Compare the radio harnesses',antenna:'Match the antenna sockets',avm:'Identify the camera input',label:'Trace each camera lead',front:'Locate the front sensors',rear:'Inspect the trunk and camera',door:'Find the door trim and switches',boot:'Inspect the door wiring boot',mirror:'Identify the mirror assembly',permanent:'Review mounting clearances',close:'Check trim and cable clearance',restore:'Plan a return to factory equipment',space:'Check the calibration space',mats:'Identify the required targets',dimensions:'Find the measuring points',corners:'Compare the target corners',seams:'Inspect the camera seams'};
 const title=s=>identify[s.id]||labels[s.id]||s.title;
 const hasPage=id=>tools.some(s=>s.id===id)||guide.some(g=>g.steps.some(s=>s.id===id));
 function attach({stage,box,medium,tag,step,seek,pause,collapseAnswer}){
  const id=step.id;
  const reference=altimaEvidence.get(id).copy;
  const copy=reference||installCopy[id]||cameraCopy[id]||[step.caption,...step.actions,step.check];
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
  const headings={park:'Complete power isolation and both waits before starting radio removal.',minus:'Leave the clamp connected for now.',off:'Complete the second wait before touching the radio.',cover:'Start with the trim behind the screen. Keep the screen attached to the radio. Leave the vents and hazard panel in place.',screws:'Two outer screws, two farther in.',plugs:'Keep slack in the wires.'};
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
   let words=original||copy[i];
   if(playing&&!reference)for(const [when,line] of phraseTiming[id]?.[i]||[]){if(when>t+.015)break;words=line}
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
 return {title,attach,hasPage,chapters:()=>guide};
})();
