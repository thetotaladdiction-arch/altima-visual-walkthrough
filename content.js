const guide=[], tools=[];
const gates=[
 {title:"Before disconnecting the battery",link:"kit",items:[
 "I have the tested frame photos, fastening instructions, screen clearance and the correct parts in hand.",
 "I have the Altima harness diagram, any decoder profile, and written answers for steering buttons, USB, antenna and the automatic rear view.",
 "I have the Nissan procedures for my car, including both waits, torque values, reconnection and resets.",
 "I can support the radio securely alone. My original parts, backup transport and return plan are ready."]},
 {title:"Before opening trim for camera cables",link:"length",items:[
 "All four labeled cameras work. Activation, screen controls and automatic reverse switching passed while parked.",
 "I have matching service pages and a protected route for each plug, including both doors and the firewall. Cable lengths reach without tension."]},
 {title:"Before committing to any mount",link:"fix",items:[
 "The exact mounts, templates, clearances, corrosion protection and seals are documented. I checked both sides of each site.",
 "Temporary views, windows, locks, mirrors and indicators passed. All moving parts clear the cables. Sensor and airbag areas are clear."]},
 {title:"Before calibrating",link:"mounted",items:[
 "All cameras are secured. Both doors are assembled, sealed and tested. The mounted rear view switches automatically.",
 "The app profile, target pattern, sizes, distances, measurement endpoints and units match my kit."]},
 {title:"Before the final checks",link:"seams",items:[
 "The saved calibration passed all four ground joins and the individual views. I have a record of the results."]}
];
const manual="https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=";
// Manual links use PDF page numbers (the #page= index). The printed page number is 10 lower.
const om=(name,p)=>[name,manual+p], service=["Nissan service manuals","https://www.nissan-techinfo.com/?tab=subscriptions"],
metra=["Metra • 8-inch dash, p. 2","https://metraonline.nyc3.digitaloceanspaces.com/system-assets/485be005b594047a9a6ad2b7e1ad47cfe5f274557e4276e8c61a9843c78dbc6e.pdf#page=2"],
rec=["Joying • JY-UTS23N12","https://www.joyingauto.com/13-3-inch-qualcomm-android-car-radio-with-coaxial-output-and-96khz-24bit-audio.html"],
cams=["Joying • camera set","https://www.joyingauto.com/a-complete-set-of-360-camera-with-4pcs-monitors-1080p-sony-imx307-sensor.html"],
mats=["SMARTY Trend • mat options","https://smarty-trend.com/en/calibration-cloth-for-installing-the-360-surround-view-system"],
fit=["Frame and wiring checklist","#kit"],
bundle=["Package checklist","#layout"],
terms=["Joying • returns and warranty","https://www.joyingauto.com/return-and-warranty"],
off=["Power off safely","#park"],on=["Restore power","#reconnect"],restore=["Return to factory","#restore"],reverse=["Parked reverse check","#reverse"];
let count=0;
function phase(id,name,summary){guide.push({id,name,summary,steps:[]})}
function step(id,gate,title,art,caption,use,actions,check,tip,refs=[],kind='step'){
 const ch=guide[guide.length-1],tool=kind==='tool';
 const ordinal=tool||gate<0?0:++count;
 const tag=tool?'Tool '+(tools.length+1):gate<0?'Recovery':ordinal<=12?'Prep '+ordinal:'Step '+(ordinal-12);
 (tool?tools:ch.steps).push({id,gate,title,art,caption,use,actions,check,tip,refs,tag,stop:gate!==0||id==='kit',ch:tool?'Tool tray':ch.name});
}

phase("prep","Start with your car","Keep the factory radio in place. These checks need no disassembly.");
step("look",0,"Match your dashboard","dash","Compare the center stack drawing with your own dash.","Phone camera and equipment list",[
"The 8-inch touchscreen stands above the dash: VOL knob left, TUNE·SCROLL knob right. Under it runs one button strip: display, skip back, skip forward, AUDIO, MENU, phone, CAMERA and back.",
"Below the strip: two center vents with the PASS AIR BAG lamp and red HAZARD triangle between them. Then the climate panel, fan knob left, temperature knob right. Lowest: a panel with USB-C 1, USB-A 2 and AUX, by a covered 12 V outlet.",
"Check your equipment list for a 2025 Altima SR AWD with the standard 8-inch screen and six speakers, not Bose. Take a straight-on photo of your own dash."],
"Stop if you have the 12.3-inch screen, Bose audio or a different layout. Metra’s removal steps and this wiring plan cover only the 8-inch standard radio.",
"The goal is a 13.3-inch Joying screen with four cameras. Keep the Nissan speakers, controls and original parts for a return to stock.",[metra,rec]);
step("baseline",0,"Make a before-and-after record","baseline","Use the same phone and cables before and after.","Wheel chocks, phone, USB-C and USB-A data cables, notebook",[
"Park outdoors on level ground in P with the parking brake on. Empty the passenger seat. At ON, check the airbag warning light and the passenger airbag status light against Nissan’s instructions. Write down your presets. Switch off and note when the radio stops, including when the driver’s door opens.",
"Check sound at each corner, AM, FM, SiriusXM, the wheel audio, phone and voice buttons, calls, the microphone and phone projection. With Bluetooth audio and wireless projection off, test charging and data at USB-C 1 and USB-A 2, and AUX if used.",
"Check each window (one-touch where marked A), locks, handles, both mirrors, hazards and trunk release. Note if the blind-spot lamps by the mirrors light at ON. Do the factory reverse check below. Write results only back in P."],
"Record existing faults. Put the phone away before shifting. Stay seated and stop for any abnormal warning light.",
"Clear the area, close the trunk, chock the wheels, set the parking brake. In P, engine off, press START/STOP once without the brake for ON. Hold the brake, select R and look for the rear view. Back to P before lifting your foot. If P fails, stay seated, keep braking, call for help. Switch off in P.",[["Airbag lights","#function"],om("Ignition and reverse",278),om("Nissan • rear view",227),om("Nissan • USB ports",167),om("Nissan • retained power",280)]);
step("plan",0,"Check your workspace and exits","measurekit","One flat spot must hold the car for the whole job, calibration included.","Metric tape measure, painter’s tape and chalk",[
"Choose dry, flat ground away from traffic. Leave a clear exit and room to open the hood, both front doors fully and the trunk lid.",
"Mark one edge at a time with tape. The body is 4,900 mm long and 1,852 mm wide without mirrors, so measure the real mirror-to-mirror span and each door’s swing yourself. Pick a padded, supported landing place for the radio.",
"Use the calibration drawing to check that every target fits around this same parking spot on flat, evenly lit ground. Choose another spot now if needed. Do not move the car mid-install."],
"If the car cannot stay parked safely overnight, plan to restore it in one session. Arrange another ride.",
"Nissan does not list the width with mirrors. Open doors, mirrors, target gaps and room to walk make the real footprint much bigger than the body.",[om("Nissan • dimensions",528),["Calibration space","#space"]]);
step("size",0,"Try a paper screen while parked","outline","310 × 192 mm is the size of the paper preview. Verify the actual outline with Joying.","Printer, matte Letter paper, metric ruler, scissors and tape",[
"Print both US Letter pages at 100% (actual size). Each page has a 100 mm bar that must measure exactly 100 mm. Cut at the dashed edges, tape the halves together and check the outline is 310 × 192 mm.",
"With the car off, sit in your normal driving position. Hold the paper by its edge where the 13.3-inch screen would sit, in front of the 8-inch screen. Keep it off the windshield and clear of the passenger air bag in the dash.",
"With your free hand, move both center vent tabs and reach the red HAZARD button. Check the PASS AIR BAG lamp stays visible, then your road view, the gauges, the shifter and both climate knobs. Remove the paper."],
"An obstruction rules out that position. A clear view cannot establish bracket depth, the actual angle or cable space.",
"Compare Joying’s drawing with the real bezel, knobs, bracket and display lead. Nissan warns against white paper on the dash because glare can upset the windshield camera. Never drive with the paper in place or use it to mark holes.",[["Print paper preview","Paper-Screen.pdf"],rec,om("Nissan • windshield camera",387)]);
step("layout",0,"Check the parts before ordering","four","Front, rear, left and right refer to the view from the driver’s seat.","Itemized quote and packing list",[
"Specify JY-UTS23N12 with its 13.3-inch screen, support, fixings, display lead, a frame for the Altima 8-inch standard-radio dash and matching vehicle wiring. Confirm the display lead reaches the proposed position.",
"Request one native 360° package. Verify four matched cameras, activation, mounts, extensions, the four-way harness, cable lengths and seals on your itemized quote.",
"Ask for the calibration diagram and matching targets. Confirm whether cloths are included. Check the AM/FM adapter, antenna power, USB data adapter, microphone and any decoder."],
"Get the exact part numbers, delivered price and return conditions in writing. Request a frame test for this dashboard. Fit remains unverified.",
"The receiver page showed a $110 add-on. Recheck the price. Avoid adding another four-camera set, AR pair, separate processor or second display for this plan. The exact Sony sensor remains unclear.",[rec,cams,fit,mats]);
step("computer",0,"Map the controls and computer settings","can","A decoder translates car messages for a compatible radio. Your harness determines whether you need one.","Harness diagram, decoder label and a function checklist",[
"Ask Joying which decoder, if any, is supplied and which vehicle profile to choose. Check the label, plug and instructions together.",
"List each job: wheel volume + and −, the speaker-icon button, skip back and forward, voice and phone buttons, USB-C 1 and USB-A 2 data, AUX, radio shutoff and automatic reverse. Record how the harness handles each. Both knobs and the button strip, CAMERA included, leave with the factory radio.",
"Confirm whether the factory rear camera, just above the license plate, will still show on the new screen or the new rear camera takes over. Preserve the Nissan camera and wiring either way."],
"An automatic rear view is essential. If the original feed will be lost, do not plan to drive after a screen-only swap.",
"No car programming or scan tool requirement is established for this kit. Never guess a vehicle profile or change the car software to make the radio work.",[fit,rec,["Reverse camera check","#reverse"]]);
step("tools",0,"Set up your work area","tools","Keep separate labeled trays for the Nissan parts, Joying frame and each door.","Open the tool tray for six illustrated cards",[
"Lay out a plastic panel removal tool, flashlight, 10 mm socket with a short extension and ratchet, a Phillips screwdriver and matched bits, and a torque wrench that reads low values in N·m. Metra lists the panel tool, Phillips driver and 10 mm socket for this dash.",
"Add glasses, chocks, padded supports, soft towels, tape labels, marker, trays and a phone. Pack a timer, metric tapes, string, an opaque card, soft targets and an insulating cover for the battery clamp.",
"Save this guide and the correct vehicle and kit instructions offline. Photograph each assembly before undoing it. Keep the car key and an exit accessible."],
"Check the actual fasteners, replacement clips, cable protection and seals against the instructions. Delay buying cutting tools.",
"Open the tray for the difference between a socket size and a torque value. A towel alone will not hold a radio safely.",[["Open tool tray","#tool-socket"],metra]);
step("records",0,"Collect the service procedures","safegear","Use the 2025 U.S. Altima service information for the equipment on your car.","Nissan service manual SM25EA0L34, recall lookup and offline copies",[
"Use Nissan’s private vehicle lookup to check for open recalls. Address relevant door or air bag issues before disturbing either area. Record the normal warning-light sequence at ON, including both blind-spot lamps by the mirrors.",
"Get the matching procedures for power isolation, battery connection, audio unit, trim, front doors, mirrors, trunk and resets from service manual SM25EA0L34. It may need a subscription.",
"Record the shutdown wait, the wait after disconnection, both clamp and radio screw torques, and required resets. Write down the source pages and units. Stop if the instructions conflict."],
"Stop before battery work if a value or procedure is missing. The owner’s manual describes the car but does not cover this conversion.",
"The owner’s manual gives the window reset only as the fix when one-touch closing stops working. Nissan recommends a dealer for electrical work near air bag systems.",[service,["Nissan recall lookup","https://www.nissanusa.com/owners/recalls-vin.html"],om("Nissan • airbag precautions",82),om("Nissan • side indicators",312)]);
step("kit",0,"Check before paying and before removal","pair","Frame fit and electrical compatibility are separate checks.","Written quote and fit evidence, then the delivered kit",[
"Before paying, get the frame test result, installed photos, harness diagram, itemized total and return terms in writing. Check support, cable space and access to the vents, hazard button and climate panel.",
"Confirm how each original function will work on the 2025 8-inch standard radio: wheel buttons, USB-C 1, USB-A 2, AUX, radio shutoff and the automatic rear view. A plug that fits cannot prove the wiring or the view from your seat.",
"After delivery, match the parts and labels to the photos and diagram on a padded table. Check the radio support holds it hands-free. Keep the hardware and a ride home."],
"Fit and wiring proof is still missing. Hold payment. After delivery, leave the radio installed until checklist 1 passes.",
"Joying says its plug-and-play adapter replaces Connects2. Get that, the photo approval process and refund conditions in writing before paying.",[rec,terms,bundle,["Decoder and controls","#computer"]]);
phase("radio","Remove the factory radio","Preview until your vehicle records, frame and wiring checks pass.");
step("park",1,"Park and power down","safegear","Every power-off starts here, even for one camera plug.","Wheel chocks, key, timer and Nissan procedure",[
"On dry, level ground at the final work site, select P, pull up the parking brake switch and chock the wheels. Let the car cool. Keep an exit clear.",
"Before isolating power, set the windows as Nissan specifies. For the door example, lower both front windows fully only if the 2025 procedure agrees. Switch OFF and move the key away. Secure the hood with the rod in the passenger-side slot.",
"Set doors and switches as Nissan specifies. Time the full shutdown wait in the matching service procedure. Restart the wait if anything wakes the car."],
"First wait only. Leave every plug connected until the negative clamp is off and the second wait is done.",
"Find the hood release low on the driver’s left. Opening a front door cuts retained window power. If the glass is in the wrong position, stop before opening trim.",[service,om("Power windows",176),om("Hood support",211),om("Under the hood",456),["Identify the clamp","#minus"]]);
step("minus",1,"Identify the negative battery clamp","battery","Use the mark molded into your battery case. Positions and colors can differ.","Glasses, flashlight, verified socket, insulating cover and the Nissan battery diagram",[
"Wear safety glasses. Remove rings, watches and other metal jewelry. Keep sparks, flames and smoking away, because the battery gives off explosive gas. Stay clear of the cooling fan, which can start even with the ignition OFF.",
"Facing the engine from the front bumper, look to your right, behind the air cleaner. Trace the minus mark on the battery case to its post. Identify the clamp nut separately from the current sensor on the negative cable.",
"Verify the socket against Nissan’s procedure and the nut itself. Check that it seats fully without turning it. Prepare an insulating cover and restraint. Leave the positive cover in place."],
"Stop for damaged cables, corrosion, leakage, an unclear symbol or any mismatch with the manual. Never open or tip the sealed battery.",
"Leave the negative cable sensor and its wiring intact. Never ground an accessory straight to the battery terminal. Nissan says that bypasses its voltage control. Ground to the body, such as the frame or engine block area.",[om("Battery location",457),om("Battery current sensor",469),om("Under the hood",456),service]);
step("off",1,"Isolate the battery and wait again","battery","The disconnected clamp must stay clear of its post throughout the job.","Safety glasses, verified socket and ratchet, insulating cover, restraint and timer",[
"With safety glasses on and the first wait complete, follow Nissan’s isolation procedure. Use the verified socket to loosen the negative clamp nut only enough to release the clamp. Keep tools clear of the positive terminal.",
"Lift the clamp off the post by its body. Never pry, twist the sensor or pull the wires. Cover the clamp and tie it back so it cannot spring onto the post.",
"Keep the ignition OFF and the key away. Time the full post-disconnection wait specified for this car before touching any connector. The animation does not time the wait."],
"Stop if the clamp can spring back or the wait is unknown. Leave air bag connectors and harnesses completely alone.",
"‘Isolate power’ means Park, shutdown wait, clamp off and secured, then the second wait. Repeat it before changing installation wiring, including camera or display harnesses.",[off,service,om("Airbag precautions",82)]);
step("cover",1,"Remove the factory screen","cap","The factory screen comes out with the radio. Start with the four-clip trim panel behind it. Leave the glass attached.","Plastic panel removal tool and two soft towels",[
"Keep power isolated after both Nissan waits. Protect the screen and console. From the passenger seat, look between the windshield and the back of the factory screen for the trim panel.",
"Compare the panel with Metra Figure A. Confirm the release points and direction on your car. Use the plastic panel tool only at a confirmed point and support the plastic beside the clip.",
"Release the clips one at a time. Lift the panel clear and lay it on a towel. Account for all four clips. Check Nissan’s instructions if a clip stays in the dash."],
"All four clips are released and the panel is off in one piece. Stop if the plastic bends, cracks or turns white, or if it differs from Figure A. Leave the vents and hazard panel in place.",
"Protect the thin front edge. Never lever against it. Before refitting, check for damaged clips and confirm which trim the replacement kit uses.",[metra,off]);
step("screws",1,"Remove the four 10 mm radio screws","bolts","Metra Figure B: two 10 mm screws on each side of the radio, one upper and one lower. The lower brackets angle inward, which hides the bottom two from easy view.","Flashlight, 10 mm socket on a short extension, ratchet, magnetic tray and padded support",[
"With power isolated and the cover off, shine a light down each side of the radio. Match the left and right brackets to Metra Figure B.",
"Follow the angled brackets inward to find the lower pair. Count all four fasteners. Test the 10 mm socket on each head and seat it fully before turning.",
"Support the radio throughout removal. Follow the service sequence and keep the unit steady as the last screw comes free. Put all four in the Nissan tray."],
"All four screws are in the tray and the radio is steady. Pick up anything you drop before power returns. Stop if a screw will not turn or the radio shifts.",
"10 mm is the socket size, not a tightening value. Look up the reinstall torque in the Nissan service manual, and start each screw by hand so it threads straight.",[metra,off,service]);
step("plugs",1,"Slide the radio out and unplug it","tab","Metra: slide the radio out, then unplug and remove it. The 3D shows typical plugs; confirm the number and latches on your car.","Padded support, phone camera, tape labels and a marker",[
"Draw the radio straight back toward the seats, a few inches at a time and only as far as the cables allow. Rest it on the padded support so no wire carries its weight.",
"Photograph the whole back of the radio. Put a matching letter (A, B, C and so on) on each plug and on the socket it came from, including the antenna lead. Note any empty sockets.",
"Follow the release instructions for each lock. Grip the connector housing and withdraw it without pulling the wires. Lift the radio out and box it with its screws and trim."],
"Every plug is labelled and photographed, and the radio is out. Stop if a cable is tight before the latch releases. Never pull on wires or put metal into the pins.",
"Preserve the original rear camera lead. Leave restraint wiring and yellow or orange connectors alone. Stop if you cannot identify a connector from the diagram.",[metra,restore]);
phase("fit","Fit and connect the screen","Work with power isolated. Match the actual diagrams on a padded surface.");
step("mount",1,"Assemble the matched frame","frame","Side view of the concept. Actual support and fixing holes depend on the frame.","Joying frame drawing, the supplied screws, a matching driver and a towel-covered table",[
"Match the frame, bracket and radio case to the photos for your exact kit. Separate the kit screws by length and position.",
"Assemble in the supplied order. Verify the permitted screw depth and tightening instructions. Keep cooling openings free, including the top fan shown in Joying’s pictures.",
"Check which way the display lead fits, how its latch closes and whether the support allows vertical adjustment."],
"Stop for missing dimensions, unmatched holes or screws that bottom out. Never drill the radio or bend brackets to make them fit.",
"Metra 99-7637 is a single-DIN pocket kit with its own housings, brackets and #4 and #6 screws. Its steps cannot be applied to a Joying frame.",[fit,["Metra frame details","https://www.metraonline.com/product/99-7637"]]);
step("trial",1,"Check the real screen from your seat","dash","Use the center stack drawing to identify the controls that must remain accessible.","Frame steps, padded support, kit screws",[
"With power isolated, fit and latch the display lead as specified. Use the approved mounting points to secure the trial assembly. Keep slack behind the connector.",
"Sit normally. Check the road view, gauges and warning lights, the PASS AIR BAG lamp, both vent tabs, the red HAZARD button, both climate knobs, the USB panel, shifter and START/STOP.",
"Record a position that clears everything. With power still isolated, support and remove the trial assembly as needed for wiring. Record which leads came off."],
"If no approved position clears every control and the road view, refit the Nissan radio.",
"Leave room for plug depth and cable bends. Cable pressure can damage the socket.",[restore,fit]);
step("main",1,"Match the vehicle harness on the table","harness","Read every label. A matching plug shape cannot verify the wiring.","Both wiring diagrams, your lettered plug photos and labels",[
"Start with power isolated. Compare your lettered Nissan plug photos with Joying’s vehicle diagram. Account for power, ground, speaker outputs, steering controls and the reverse source.",
"Match the decoder and its lead to their labels if required. Check any parking brake connection against the diagram. Keep safety interlocks working.",
"Connect the radio side as directed. Mark each remaining Nissan plug with its destination or documented unused status. Keep the vehicle end disconnected for now."],
"Stop for a missing diagram, open conductor or unexplained connection. No guessing by color, cutting factory wires or testing unknown pins. Never touch a yellow or orange air bag connector.",
"Joying says its plug-and-play adapter replaces Connects2, but the public listing describes a universal harness. Get the Altima harness part number, wiring diagram and list of kept functions in writing.",[rec,fit,["Decoder and controls","#computer"]]);
step("antenna",1,"Identify AM/FM, GPS and wireless leads","aerial","Push-in and threaded plugs use different fittings. Check the actual labels.","Connector photos, antenna instructions and the confirmed adapter",[
"Compare both ends of the AM/FM adapter with the Altima plug and Joying socket. Identify any powered antenna lead in the supplied diagram. Nissan says the radio antenna is printed inside the rear window.",
"With power isolated, fit the confirmed adapter. Follow the diagram for antenna power. Stop if its source or required connection is unknown.",
"Match each supplied GPS, Wi-Fi, Bluetooth or cellular lead to its own label. Mount them clear of air bags, controls and the windshield camera. Run any cellular antenna lead at least 8 in (20 cm) from the car’s wiring, never alongside it."],
"Metra’s dash kit sheet lists 40-NI12. Its vehicle lookup lists 40-NI13. Confirm actual connectors and power before buying either.",
"Joying says factory GPS and Bluetooth antennas are unsupported. Never twist the cable. Do not stick metal film or parts on the rear window, because Nissan says it spoils reception.",[om("Transmitting antennas",262),["Metra • kit sheet, p. 1","https://metraonline.nyc3.digitaloceanspaces.com/system-assets/485be005b594047a9a6ad2b7e1ad47cfe5f274557e4276e8c61a9843c78dbc6e.pdf#page=1"],["Metra • vehicle lookup","https://www.metraonline.com/vehicle-fit-guide/2025/Nissan/Altima"],rec]);
step("usb",1,"Connect USB and the microphone","phone","Only USB-C 1 and USB-A 2 under the climate panel carry data to the radio. Test each port on its own. Wireless projection can hide a failed USB link.","Known data cables for both port shapes, the supplied USB adapter and an approved microphone",[
"With power isolated, match the factory USB adapter to the indicated data lead for the USB-C 1 and USB-A 2 panel. Keep a direct Joying data connection accessible for comparison.",
"Use the built-in microphone or the specified external microphone. Keep its lead clear of the windshield pillars and the curtain air bags in the roof rails, and out of your view.",
"Secure the leads away from pedals, steering, shifter and seat tracks. Keep the factory microphone connector intact and protected."],
"Require a documented route for every cable. If no safe external microphone path is known, use the built-in option if available.",
"Joying lists the factory microphone as unsupported. The AUX jack beside the USB ports is a separate audio input. Charging, wired data and wireless projection are three separate tests.",[rec,om("Nissan • USB",167)]);
step("avm",1,"Find the 360° camera input","branches","One camera harness serves four labeled feeds. Confirm the correct 12-pin input.","Padded tray, Joying’s rear-panel diagram and the matching 360 harness",[
"Keep power isolated. Place the cameras on a stable padded tray clear of seats, controls and air bag areas. Protect each lens.",
"Match the actual 360 or AVM360 marking and key shape to the diagram. Joying’s kit calls for a compatible 12-pin 360 input.",
"Connect only the matching native harness in its specified orientation. Keep AR and single-camera inputs separate."],
"If the socket is absent or the labels differ, stop. Counting pins alone cannot identify the correct connection.",
"AVM means around-view monitoring. Your car has no factory around-view system, only the rear camera. A decoder patch cable can also have 12 pins and serves a different purpose.",[cams,rec]);
step("label",1,"Label and connect the four cameras","branches","Use the same name at each end of every extension.","Tape, marker, insulated end caps and kit diagram",[
"Label each camera, extension and matching branch FRONT, REAR, LEFT or RIGHT at both ends. Left is the driver’s side on this U.S. car.",
"With power isolated, align matching keys and lock each connection as directed. Use only the documented reverse source. Identify and separately protect unused leads.",
"Refit the display lead and its lock. Reconnect every required radio and vehicle plug in the specified order. Compare with your photo list, including all removed switches."],
"No exposed conductors, hanging parts or loose cables. Never feed battery voltage directly to cameras or combine trigger sources.",
"Automatic left and right switching is a separate feature. Leave it unconnected unless the harness diagram explicitly identifies how it works.",[fit,reverse,on]);
phase("test","Test before routing","Brief parked checks only. Keep cameras and wires secured clear of all controls.");
step("reconnect",1,"Reconnect for radio and camera checks","safegear","Repeat this checklist every time power returns.","Safety glasses, verified socket, torque wrench and the Nissan procedure",[
"Check the radio, vehicle plugs, door harnesses, switches and indicators. For Joying, include the display lead and all four camera feeds. Secure everything. Clear people and tools.",
"Wear safety glasses. With ignition OFF and the key away, reconnect the negative clamp in Nissan’s sequence. Use the exact torque and units from your matching procedure. Check seating and sensor clearance.",
"Clear tools. Stow the hood rod, lower the hood to about 30 cm above the latch, release it and verify it latched. Close the trunk. Outdoors in P with the parking brake set, switch ON without starting the engine. Check warning lights before the windows."],
"Stop for heat, smoke, battery distress, damaged wiring or a new safety warning. Switch off if safe. Never cycle power to clear a fault.",
"Keep openings clear. Check one-touch close where fitted and use the window reset only if it fails. Never test pinch protection with a hand. Switch off between checks to conserve the battery.",[service,om("Hood closing",211),om("Window reset",179),om("Battery precautions",456),om("Ignition positions",279),["New warning or fault","#fault"]]);
step("function",1,"Test the radio and factory controls","phone","Record a separate result for each button, port and data cable.","Baseline notes, phone and matching USB data leads",[
"Check warning lights first. Use only the documented decoder profile. Compare low-volume sound at each corner, AM and FM, navigation, the wheel audio buttons, voice and calls.",
"Turn off wireless projection and Bluetooth audio. Verify wired data directly at Joying, then at USB-C 1 and USB-A 2 with a known data lead. Unplug to confirm the wired session actually ends.",
"With the vehicle secured in P, switch off and open the driver’s door. Compare radio shutdown with your baseline. Write down each difference."],
"At ON the gauge air bag light glows about 7 seconds, then goes out. If it stays on, flashes or never lights, get dealer service. With the passenger seat empty, the PASS AIR BAG lamp stays lit. Stop for abnormal lights.",
"Check the air bag warning light in the gauges and the passenger status lamp between the center vents. Keep the passenger seat empty and the space underneath clear.",[om("Airbag warning",98),om("Passenger indicator",75),["USB help","#fault"]]);
step("activation",1,"Activate the 360° app","connect","Menu names and icons depend on the software version.","Trusted Wi-Fi or phone hotspot and the order details",[
"In a short parked session, open the panoramic or 360° app. Use the supplied activation instructions and connect to a trusted network if needed.",
"If activation is requested, record only what Joying needs. Switch off while you wait for support, because ON with the engine off drains the battery. Keep codes and QR images private.",
"After activation, open each raw camera feed. Save a private record of the app version, available camera profiles and target layouts."],
"All four feeds must be live before any permanent mounting. Loose cameras cannot produce a usable bird’s-eye view.",
"Joying says activation is included in the selected 360 option. Query any second charge before paying it.",[bundle,cams]);
step("lens",1,"Prove which camera is which","four","Keep all cameras secured within reach for this parked test.","Opaque card, tape labels and a checklist",[
"In P, parking brake set and engine off, choose LEFT (the driver’s side). Hold the card in front of just the loose left lens without touching it.",
"Check that only the expected image darkens and returns promptly when uncovered. Repeat for RIGHT, FRONT and REAR.",
"Place a small labeled card in view. Check which way each live image moves. Record any swapped, frozen or inverted feed. Switch off."],
"All four labels agree with what you see. If a plug needs changing, isolate power first, then restore it using the full checklist.",
"Use a fixed card in a holder if needed. Keep cables clear of the shifter and pedals. Never swap a live camera lead.",[off,on]);
step("reverse",1,"Check automatic reverse while parked","reverse","Use this for the original radio, loose feed switching and the final mounted rear view.","Clear level area outdoors, wheel chocks and an unobstructed rear view",[
"Close the trunk. Clear the area. In P with the parking brake set, wheels chocked and engine off, press START/STOP once without the brake for ON. Stay seated. Put the phone away.",
"Hold the brake firmly, press the shift lever button and select R (gate P R N D L) only if permitted. Look for the rear picture without touching the screen. Keep braking until back in P. If P fails, stay seated, keep both brakes on, call for help.",
"Repeat from music and a side view if available. Check again after a fresh startup. Return to P and switch off before leaving the seat. Never override the shift lock."],
"A loose camera proves switching only. Before driving require a stable, timely live rear view of the actual area behind the car. Restore the factory setup if this fails.",
"Use only a prompt, live picture. The factory view adds red, yellow and green lines at about 0.5, 1 and 2 m. Compare stationary objects with their real positions. Never rely on a camera alone.",[om("Nissan • ignition",278),om("Shifting",285),om("Rear view",227),restore]);
phase("route","Plan all four cable paths","Inspect the entire route before committing to any mount. Use the matching service pages at the car.");
step("length",1,"Check cable reach before opening trim","route","Measure around bends and moving joints. A cable can reach even when its plug will not fit.","String, tape, marker, service drawings and connector measurements",[
"While everything is intact, trace four candidate routes with string against the service diagrams. Include the connector bodies, bends, trunk and door movement, slack and access for service.",
"Confirm the documented firewall and door passages, protected attachment points and keep-out areas, including the curtain air bags in the roof rails. Compare each string with its labeled cable. Stop for any unknown passage.",
"Before isolating power, confirm the required window positions for both front doors. If Nissan specifies fully down, lower both now. Complete the full power isolation procedure, including both waits, before unplugging and labeling the cameras. Keep the ends clean and dry."],
"Do not enter trim or route cables until every path has a documented plan. Recheck actual clearances as panels open. Never disturb airbag paths, restraints, pedals or factory sensor wiring.",
"If a cable falls short, confirm a compatible extension. Keep molded ends intact. No holes, crushed seals or exposed metal edges.",[off,service,om("Power windows",176),om("Nissan • restraint systems",80)]);
step("front",2,"Inspect the front route and sensors","front","The sketch cannot define a safe sensor clearance or mounting site.","Service drawings, inspection light and mirror",[
"With power isolated, use Nissan’s diagrams to locate the front radar (on the front of the car, exact spot unconfirmed), the active grille shutters behind the grille, the hood latch and the cooling parts. The cooling fan can start even with the ignition OFF.",
"Compare the proposed removable bracket with the actual clearances. Keep the mount and wires away from the radar, NISSAN emblem, moving grille shutters, fan, belts, hot parts and latch travel.",
"Verify a permitted sealed cabin entry from both sides. Dry-route and support the lead only through a documented path that preserves the original seal."],
"Stop if the route would need bumper alteration, drilling a firewall, shifting a sensor or guessing a clearance. Do not remove or alter the front bumper.",
"Nissan says no stickers, accessories or metal parts near the radar. An unobstructed camera picture cannot show that the radar or the grille shutters still work.",[om("Radar precautions",386),om("Engine compartment",456),["Nissan • SR equipment","https://www.nissanusa.com/content/dam/Nissan/us/vehicle-brochures/2025/2025-nissan-altima-brochure-en.pdf#page=8"],service]);
step("rear",2,"Inspect the trunk lid and rear route","rear","Protect the moving loop where the trunk lid pivots.","Trunk service drawing, clip tool, lamp and removable tape",[
"With power isolated, support the open lid. Photograph the liner clips. Confirm the release order in Nissan’s service procedure before lifting the liner. Inspect both sides of the proposed mount.",
"Keep clear the factory camera just above the plate, the plate, lamps, latch, the glow-in-the-dark release handle inside the lid, both rear-corner radars and any sonar. Confirm a protected sealed entry and cabin path clear of seat belts and seat tracks.",
"At the moving hinge, follow the documented path and slack allowance. Keep hands clear. Move the lid in stages and check for pull or pinching after each movement."],
"Never close against resistance or trap the wire in weatherstripping. If the path cannot be verified alone, leave the cable out.",
"Do a final latch, release, lighting and seal check after the liner goes back. Keep the trunk closed for reverse checks.",[om("Factory camera",227),om("Rear corner radar",331),om("Rear sonar, if fitted",424),service]);
const catalog="https://parts.nissanusa.com/v-2025-nissan-altima--sr--2-5l-l4-gas/";
step("door",2,"Match the 2025 door panel before removal","safegear","The 2019–24 example cannot establish pry points on your 2025 panel. Check the Nissan procedure before removal.","Matching Nissan service procedure, a photo of the intact panel and independent panel support",[
"Open one front door. Confirm both waits are complete, the clamp is isolated and the glass is already in the required position. Leave power off. Locate the pressure sensor and restraint wiring in Nissan’s procedure.",
"Photograph the panel. The older guide shows covers behind the inside handle and in the armrest pull cup. Verify both covers, every fastener and the clip releases on your car before using a tool.",
"Follow the matching Nissan sequence. Support the panel independently. Record how the handle cables, switch plug and moisture barrier fit. Keep the sensor, restraint wiring, drains and seals intact."],
"Stop if the glass needs moving, a fastener is hidden, a clip resists or the procedure differs. Leave power isolated and get qualified help if the panel is already loose.",
"Keep a second exit clear. Use Nissan’s refit checks. Complete the boot and mirror checks on this door before starting the other side.",[om("Power windows",176),om("Side impact sensors",72),["Earlier door example (2019–24)","https://www.paulstravelpictures.com/2019-2024-Nissan-Altima-Interior-Door-Panel-Removal-Guide/"],["Front door trim",catalog+"body--interior-trim-front-door"],service]);
step("boot",2,"Check both ends of each door boot","boot","A flexible rubber sleeve can hide a solid multipin connector.","Inspection mirror, lamp, door wiring diagram and plug dimensions",[
"With power isolated, look in the hinge gap at the forward edge of the open door. Trace the factory sleeve to the body pillar. Identify what sits behind each end before releasing a seal.",
"Check that an approved passage fits the entire molded plug. If verified, route clear of window glass, regulator, hinges, locks, drains and sensors.",
"Seat both ends of the sleeve. Keep fingers clear. Move this door in stages and check for pull or pinching. Stay on this side for the mirror check."],
"A solid connector with no approved passage is a stop. Never drill it, cut off a plug or route a wire through a closing seam.",
"Keep connections dry and supported. Confirm cable length and how to restore the barrier before continuing.",[service,om("Airbag precautions",82)]);
step("mirror",2,"Check clearance under both mirrors","mirror","The mirror drawing illustrates clearance only. Confirm the housing and equipment on your car.","Actual mount, supplied template and mirror procedure",[
"Stay on this door with power isolated. Match its mirror, base and wiring to Nissan’s drawing. The blind-spot lamp is inside, on the door’s upper front corner by the mirror.",
"Check clearance for glass, motor, heater if fitted, pivot and wiring. Never force the glass or restore power while the panel is off. Check powered movement during the temporary camera test after reassembly.",
"Photograph the position and slack. Restore wiring, handle cables, seals and trim. Check the latch and handles. Repeat the panel, door boot and mirror checks on the other door before testing power."],
"Leave the glass and housing intact if access, clearances or a valid template are missing. Never drill from this sketch.",
"Check the actual view during the temporary camera test. A surround-view mirror drawing cannot prove clearance. Keep the inside blind-spot lamp visible.",[["Mirror variants",catalog+"body--outside-mirrors"],om("Mirror operation",219),om("Blind-spot lamp location",311),service]);
step("fix",2,"Test the temporary positions","four","Check all four views and target visibility while the mounts are reversible.","Secure temporary fixtures, approved targets and the kit layout",[
"With power isolated, secure the temporary mounts. Reconnect all four cameras, the harness and display. Restore switches, seals and panels. Check latches and cable slack.",
"With ignition off, match the target count and pattern to the saved app diagram. Use its specified axes, reference edges and gaps. Compare both sides and flatten folds.",
"Clear the area. Follow the reconnection procedure. In P, engine off, verify windows, locks, mirrors and both blind-spot lamps. Stop for tension or binding. Check orientation, coverage and markers in all feeds. Switch off before adjustments."],
"If a view or marker is missing, stay with temporary mounts. Never drive with loose fixtures or temporary wiring.",
"Mark the angles on tape. Repeat full isolation before touching plugs or trim. If a window’s one-touch close then fails, use the window reset under Troubleshoot. Never test auto-reverse with a hand.",[on,off,cams]);
phase("secure","Secure and reseal","Use the actual mounting specifications after temporary checks pass.");
step("permanent",3,"Install the proven mounts","holdtools","The lens diameter cannot tell you the opening the mount needs.","Actual template, fastener specifications, cable protection and seal instructions",[
"Repeat full isolation. Match the template and mounting method. Inspect both sides again. Prefer a documented removable mount where possible.",
"Follow each mount’s procedure for fasteners, torque, strain relief, edge protection, corrosion protection, seals and cure time. Keep drains clear.",
"Reconnect every labeled lead while isolated. Compare routes to your photos. Secure all four runs clear of heat, movement, air bags and sharp edges."],
"Stop if the mount calls for an undocumented cut, a blocked passage, changing safety equipment or a hole you cannot inspect from behind.",
"One changed angle can spoil the stitched view. Check each position against the marks before closing the trim.",[off,["Temporary test","#fix"],service]);
step("close",3,"Reassemble the doors, trunk and dash","frame","Close each area only after all its connections are accounted for.","Photos, torque values, service instructions and spare clips",[
"With power isolated, restore both moisture barriers, cables, connectors, indicators and trim per Nissan. Verify the latch and handle linkages and a safe exit before closing each door.",
"Secure trunk wiring, restore the liner and check hinge slack, release and latch. Recheck display, camera and harness locks. Keep ventilation paths clear.",
"Seat the radio without force. Start the correct fasteners by hand and tighten to the verified values. Fit only the trim and clips specified for this kit. Account for every clip and tool."],
"No part moves or pinches. The controls, sight lines, passenger airbag area and footwells remain clear.",
"Never pull the assembly into place with screws. Isolate power before reopening any panel or changing any connection.",[off,service,["Trunk trim",catalog+"body--interior-trim-trunk"]]);
step("mounted",3,"Check the installed rear view and doors","reverse","The screen must show the actual area behind the closed trunk.","Baseline notes, wheel chocks and a soft stationary target",[
"In P, follow the reconnection procedure, including the window check. Repeat the airbag warning and passenger status light checks. Both blind-spot lamps by the mirrors should light briefly at ON. Check handles, locks, mirrors, windows and trunk release.",
"Watch for binding or cable tension during window and mirror movement. Verify all four live views, including the direction each camera faces. Turn off before placing a target.",
"With the area clear, repeat the parked reverse test. Confirm a centered, usable live rear image. Recheck after a fresh startup. Switch off and remove the target."],
"Stop for any fault, frozen view, blocked lens or loss of the automatic rear picture. Keep the car parked.",
"The blind-spot lamps sit inside each door’s upper front corner, by the mirror. A lamp self-test cannot prove radar alignment. Check the openings are clear before operating windows.",[on,reverse,om("Passenger indicator",75),om("Airbag warning",98),om("Door lamps",312)]);
phase("align","Calibrate the overhead view","Use the exact pattern and measurements required by the installed app.");
step("space",4,"Prepare a flat calibration area","measurekit","Layout comes from the app and matching kit instructions.","Target diagram, metric tapes, cleaning cloth and chalk",[
"Use the space arranged while the car was intact. Wheels straight, both mirrors unfolded, tire pressures correct and normal load. Select P and pull the parking brake switch up.",
"With power off, clean the lenses and clear the ground. Use a level, dry area with even light and no shadows across the markers.",
"Compare the saved app profile and target graphic against the actual cloths. Locate every required edge, square and centerline before measuring."],
"Do not start calibration until the exact profile, layout, spacing and units agree. Keep the car stationary through all measurements.",
"Position and measure targets with the ignition off. Do not idle the engine or sit in ON to keep the screen awake. Nissan warns accessories used with the engine off can drain the battery.",[mats,cams,om("Battery precautions",468)]);
step("mats",4,"Position only the matching targets","measurekit","Check the target pattern and spacing against the installed app before buying cloths.","Kit drawing and the specified mats",[
"Use the exact target count and dimensions in the drawing. The proposed long L-023 cloth measures 4.4 × 1.2 m. Confirm the selected variant and black-square sizes before use.",
"If the app specifies front and rear mats, center them on the indicated axis and measure from its named reference points. Compare corresponding distances left and right.",
"Flatten folds and keep tape off the print. In a short parked session verify every required marker appears fully in the correct camera. Switch off before adjustments."],
"Stop if the app shows different mats, an unknown gap or cropped corners. Never infer a distance from an illustration.",
"Do not enter another brand’s calibration codes. A sedan-size cloth alone cannot determine a software pattern.",[rec,mats,cams]);
step("dimensions",4,"Record exactly what the arrows measure","measure","Wheelbase runs between wheel centers along one side. Lens height starts at the ground.","Metric tape, worksheet and app diagram",[
"Copy the exact endpoints and units from the app before measuring. Check whether a width includes the mirrors, body edges or wheel centers.",
"With ignition off, measure each distance twice. Record the starting point, ending point, number and unit together. Confirm both readings agree.",
"Photograph original settings. In a brief parked session, select the matching profile and enter only the requested values. Read them back."],
"Stop for ambiguous units or endpoints. Wheelbase, track, body width and camera spacing are different measurements.",
"For reference, Nissan lists 4,900 mm length without the plate bracket, 1,852 mm width without mirrors, 2,825 mm wheelbase and 1,595 mm track. U.S. AWD SR roof height is 1,458 mm at base curb weight. Use the app’s actual measurement points.",[["Target setup","#mats"],om("Body dimensions",528),om("AWD height and track",529)]);
step("corners",4,"Align the markers on the screen","corners","A target corner is the junction of edges, not the middle of a square.","Actual camera app instructions",[
"In P, start the approved alignment routine. Use automatic detection if supported. Check every point against the highlighted target.",
"If manual adjustment is supported, follow the app’s order and zoom where possible. Place each marker exactly on its indicated corner.",
"Inspect the preview for all four views. Check the left and right sides against the real car before accepting."],
"If a point is hidden or the preview twists, check cable labels, lens direction, lighting, folds and measurements before trying again.",
"Change one thing at a time. Do not interrupt a save. Repeat calibration after moving a camera or mount.",[["Identify the feeds","#lens"],["Measurement check","#dimensions"]]);
step("seams",4,"Test the four joins on the ground","seams","A straight line should remain continuous where two views meet.","Low-tack ground tape and soft targets",[
"Save a good alignment. In P, switch off, remove the mats and place short straight tape lines across the four ground areas where views meet.",
"In a short parked check, compare the actual lines against the overhead image. Look for gaps, doubled sections and sudden jumps at every corner.",
"Compare all individual camera views with real stationary objects. Restart and check that alignment was saved. Switch off and remove all test material. Keep the chocks in place."],
"Fix a bad join before relying on the stitched view. Recheck after a mirror folds back into position or a mount moves.",
"Stitching aligns the ground. Raised objects can stretch or disappear at an edge. Always check directly around the car.",[["Repeat alignment","#corners"]]);
phase("finish","Check before driving","Compare everything with the original car while still parked.");
step("checkdrive",5,"Run the final parked checks","baseline","Review every line of your original record. Save the results for later.","Before-and-after notes, wheel chocks and clear outdoor space",[
"Check the cabin, pedals, vents, hood, trunk, fasteners and all latches. In P outdoors, check warning lights, hazards, windows, locks, mirrors, blind-spot lamps, every recorded radio function and USB-C 1, USB-A 2 and AUX.",
"Verify shutdown at the driver’s door. After a fresh start, check saved settings and the overhead image. Return to P and switch off. Repeat the engine-off reverse test from a fresh power-up, music and a side view.",
"Return to P and switch off. Remove loose items, tape and tools. Check the area yourself. Keep the brake set and remove chocks only when all checks pass and you are ready to leave."],
"Stay parked for a missing rear view, safety warning, unreliable latch, leak, loose part, blocked control or electrical problem. Use troubleshooting or factory restoration.",
"After the first rain, look for moisture at doors and trunk. Recheck mounts, camera alignment and normal battery behavior after the car sits overnight.",[["Baseline","#baseline"],reverse,["Troubleshoot","#fault"],restore]);
phase("recovery","If a check fails","Use only the recovery section you need. Power and safety checks still apply.");
step("fault",-1,"Troubleshoot a failed check","harness","Start with the last known good state. Document one change at a time.","Baseline and photos of original wiring",[
"Smoke, heat, repeated blown fuses, damaged wiring, leaks or an airbag warning require a stop. Switch off if safe. Leave the car for a hazardous condition and get appropriate help. Do not reapply power.",
"For a USB issue compare direct wired data with each adapter. For sound or controls compare the documented decoder profile. For a missing view check activation and camera labels. If several items are dead, check the extended storage switch in the fuse panel left of the wheel is pushed fully in.",
"If manual rear view works but automatic switching fails, verify the specified reverse source on the diagram. Isolate power before touching any plug. Do not tap unknown wires or bypass a fuse."],
"Do not drive until safety functions work. For an unresolved fault, arrange qualified diagnosis or transport. Never erase safety codes as a test.",
"If one-touch close fails, clear the opening. At ON, open the window more than halfway. Hold the switch up through full closure and for more than 3 seconds afterward. Release and retest. Get service if it still fails.",[om("Window initialization",179),om("SRS warnings",98),off,restore]);
step("restore",-1,"Restore the original radio","tab","A radio swap alone cannot repair a hole, damaged seal or unsafe circuit.","Original unit, hardware, photos and Nissan procedures",[
"For a reversible fit or compatibility failure, isolate power through both waits. Support the new assembly. Disconnect only the added components using their release instructions.",
"Match every factory connector to its original photo, including the original camera path. Remove or safely secure and isolate added wiring. Restore all seals, switches, panels, the four 10 mm screws and the trim panel.",
"Only if the wiring is undamaged and safe, follow Nissan’s power restoration and reset procedures. Compare all baseline functions and the parked reverse test with the original results."],
"Keep the car parked if the rear view, warnings, normal door operation, sealing or secure mounting cannot be restored. Arrange qualified service.",
"After battery work the factory predicted lines may be inaccurate. Check directly. Complete all parked safety checks first. If the lines need correction, follow Nissan’s rear-view instructions only when safe to drive.",[off,on,om("Nissan • rear view lines",230),["Original checklist","#baseline"]]);
function card(id,title,art,caption,actions,check,refs=[]){step("tool-"+id,0,title,art,caption,"",actions,check,"",refs,"tool")}
card("socket","10 mm socket and ratchet","socket","The socket fits the fastener head. The square drive joins the tools.",[
"Metra lists a 10 mm socket for the four radio screws. Check full engagement on each head. Verify the battery clamp socket separately against the Nissan procedure and the actual nut.",
"Match the ratchet, extension and socket drive sizes. A quarter-inch drive is one option.",
"Seat both joints and check that the socket sits squarely and reaches the two lower radio screws on the inward-angled brackets."],
"Do not use socket size as a torque value. Check other fasteners individually.",[metra]);
card("bits","Trim lever and screwdriver","bits","Protect the finish and match the actual screw.",[
"Choose a smooth plastic trim lever, the panel removal tool Metra lists. Locate the clip and release direction from the correct drawing.",
"Use a fork tool only for a clip designed for it. Support the panel near the retainer.",
"Match the screwdriver to the actual head. Metra lists a Phillips driver. The tip should seat fully without rocking."],
"Stop when plastic bends or the driver slips. Get the correct tool and spare retainers first.",[metra,service]);
card("torque","Select the right torque wrench","tools","Use a calibrated torque wrench for final tightening. A ratchet alone cannot measure torque.",[
"Write down each exact torque and unit from the correct service or kit page. Keep battery, dash and mirror entries distinct.",
"Choose a wrench whose calibrated range covers the verified torque in the correct units. Match the drive and socket. Never copy a battery value from a different accessory installation.",
"Read the units again before setting the tool. Follow the wrench instructions for final tightening."],
"Never substitute foot-pounds for inch-pounds. An example from another assembly cannot set your wrench.",[service]);
card("safegear","Protect the car and yourself","safegear","Set up before touching the car.",[
"Prepare wheel chocks, safety glasses, a light, a timer and a nonconductive clamp cover and restraint. Remove rings and watches.",
"Use soft towels and a secure padded rest that can support the radio alone. Keep pedals, airbag areas and exits clear.",
"Bring labels, a marker, insulated caps, separate trays, a phone and the service instructions."],
"If the parts need a second pair of hands to stay supported, stop until you have a stable setup.",[off]);
card("measurekit","Camera test supplies","measurekit","Choose supplies for the actual camera pattern.",[
"Pack string, two metric tapes, an inspection mirror, cable labels and a clean lens cloth.",
"Use a card to identify one camera at a time. Bring secure temporary fixtures, chalk, soft targets and removable tape.",
"Check the specified cloth count, sizes, target pattern and working space. Confirm you can reach each reference with your tapes."],
"Keep tape and chalk off the printed targets.",[["Camera test","#lens"],["Target layout","#mats"]]);
card("holdtools","Wait before buying cutting tools","holdtools","Some mounts need no hole. No cut size has been confirmed for this project.",[
"Compare the supplied mount and exact template to the real surface and clearance behind it.",
"Verify protection, cable retention, grommets, seals and corrosion treatment for the material.",
"Try the temporary mount and test coverage first. Verify the entire cable route and all sensors."],
"Never drill a connector, radar area or unverified panel. The lens diameter cannot specify a cutter.",[["Mounting checks","#fix"]]);
