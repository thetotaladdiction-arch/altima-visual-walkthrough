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
 // Enrich each existing rule without changing its release status. The first
 // reference also appears in compact cards. Page numbers are PDF positions.
 {
  const page=(n,title)=>['Nissan · '+title+' · PDF p. '+n,nissan[1]+'#page='+n];
  const parts=(path,title)=>['Nissan SR · '+title,'https://parts.nissanusa.com/v-2025-nissan-altima--sr--2-5l-l4-gas/'+path];
  const product='https://www.joyingauto.com/media/wysiwyg/Joying/website/';
  const receiver=(n,title)=>['Joying · '+title,product+'JY-UTS23N12/13.3Inch%20Qualcomm%20Android%20Car%20Radio%20with%20Coaxial%20Output%20and%2096kHz%2024Bit%20Audio%20%28'+n+'%29.jpg'];
  const cloth=(n,title)=>['SMARTY Trend · '+title,'https://smarty-trend.com/'+n+'-large_default/calibration-cloth-for-installing-the-360-surround-view-system.jpg'];
  const controls=page(16,'Instrument panel and controls');
  const lights=page(98,'Airbag warning light');
  const passenger=page(75,'Passenger airbag status');
  const sensor=page(72,'Side-impact pressure sensors');
  const restraint=page(82,'Airbag precautions');
  const radar=page(387,'Front radar and bumper precautions');
  const corners=page(331,'Rear corner radar');
  const sonar=page(425,'Rear sonar precautions');
  const glass=page(179,'Power window initialization');
  const indicator=page(311,'Blind-spot indicator');
  const dimensions=page(528,'Vehicle dimensions');
  const ports=page(167,'USB data and charging');
  const battery=page(469,'Negative cable and current sensor');
  const precautions=page(456,'Maintenance precautions');
  const manualLookup=['Nissan · look up SM25EA0L34','https://www.nissan-techinfo.com/?tab=publications'];
  const audio=parts('electrical--antenna-and-radio','Radio and antenna assemblies');
  const grille=parts('body--grille-and-components','Grille and shutter');
  const trunk=parts('body--trunk-lid-and-compartment','Lid hinges, release and switch');
  const face=receiver(19,'Screen and case dimensions');
  const sockets=receiver(10,'Rear sockets and AVM360 marking');
  const kitPhoto=['Joying · four-camera kit contents',product+'360%20camera/360%20camera%20complete%20set%20%283%29.JPG'];
  const target=cloth(12627,'Long target drawing');
  const otherPrint=cloth(12625,'Alternate target photo');
  const returns=['Joying · returns and warranty','https://www.joyingauto.com/return-and-warranty'];
  const cite=(id,detail,...links)=>{
   const rule=rules[id];
   rule.detail=detail;
   // Retain earlier sources, replacing a general manual link with specific pages.
   const all=[...links,...rule.links.filter(ref=>ref!==nissan)];
   rule.links=all.filter((ref,i)=>all.findIndex(row=>row[1]===ref[1])===i);
  };

  cite('look','Match the 8-inch screen, two knobs and button strip to your car. Stop if the layout differs. The separated layers show how the parts relate.',controls,dash);
  cite('baseline','Record the factory reverse image, parking alerts, steering buttons and USB data separately. Use stationary objects for the camera check. Keep people clear.',rearManual,ports,sonar);
  cite('plan','Nissan lists body dimensions. Measure the extra space for open doors, the raised trunk lid and an unobstructed exit.',dimensions,page(212,'Trunk opening'));
  cite('size','The paper outline checks reach and sight lines. Allow for the bracket, plugs and cable bends before judging the installed depth.',face,controls);
  cite('layout','Compare the receiver model and every supplied camera, extension and adapter with the written packing list before opening trim.',kitPhoto,radio,camera);
  cite('computer','Record the original button functions and radio shutoff behavior. Ask for the exact decoder model and profile before changing settings.',controls,audio,radio);
  cite('tools','Set up eye protection, a padded support and labeled fastener trays. Check the tool sizes against the procedure for each part.',precautions,metra);
  cite('records','Look up the 2025 U.S. Altima manual SM25EA0L34. Save the applicable isolation, torque, trim and reset pages before starting. Access may require a subscription.',manualLookup,restraint,glass);
  cite('kit','The bench photos leave fit in the 2025 dash unresolved. Hold payment and disassembly until the frame, fasteners, harness and retained functions are documented.',face,audio,returns);

  cite('park','Set the windows to the required position while power is available. Use the matching service procedure for shutdown and the first wait.',precautions,page(279,'Ignition positions'),manualLookup);
  cite('minus','Match the molded minus sign on the battery. Nissan shows a current sensor along the negative cable. Confirm the clamp and sensor on your car.',battery,page(457,'Engine compartment'));
  cite('off','Keep power connected until you have the applicable isolation procedure, both wait times and the correct clamp torque. The animation cannot time either wait.',manualLookup,restraint,battery);
  cite('cover','Metra Figure A identifies the trim panel and four clips. Confirm the panel on your car before lifting. The drawing gives no precise pry point.',metra,dash);
  cite('screws','Figure B shows four 10 mm screw heads. Look inward for the lower pair. The order shown is illustrative. Follow Nissan’s sequence and torque. Keep the parts tray off the dash, away from airbags.',metra,dash,manualLookup,restraint);
  cite('plugs','Use a separate, stable padded support within cable reach, clear of the shifter, brake pedal and airbags. Keep power isolated. Support the radio before inspecting plugs. Verify each lock before release.',metra,audio,restraint);
  cite('mount','Check the actual support, hole pattern and fasteners against the supplied frame instructions. The case dimensions alone cannot establish support.',face,receiver(9,'Cooling fan'));
  cite('trial','From the parked driving position, check the hazard button, airbag status light, vents, climate controls and sight lines with the actual frame in place.',controls,face,page(387,'Forward camera precautions'));
  cite('main','Work on a separate, stable padded surface away from the shifter and pedals. Use the Altima harness diagram and matching decoder instructions. Plug shape alone cannot verify the wiring.',audio,sockets);
  cite('antenna','Identify the AM/FM lead separately from GPS and wireless leads. Confirm the adapter, power requirements and cable routing with the supplier.',audio,sockets);
  cite('usb','Test USB-C 1 and USB-A 2 separately with a known data cable. Charging or wireless projection can mask a failed data link. Test the microphone separately.',ports,usbVideo,sockets);
  cite('avm','Compare the AVM360 marking and keying with the supplied harness. A 12-position socket alone cannot verify the pinout or insertion direction.',sockets,kitPhoto);
  cite('label','Label each end from the driver’s perspective. Isolate power before changing plugs. Verify the diagram and supply voltage. Never feed battery voltage directly to a camera or combine trigger sources.',kitPhoto,sockets);
  cite('reconnect','Use the matching Nissan procedure for reconnection, clamp torque and resets. Confirm all required connections before restoring power.',manualLookup,battery,precautions,glass);
  cite('function','Check the instrument-cluster airbag warning separately from the passenger status light. Compare each control, audio source and USB port with your original record.',lights,passenger,ports);
  cite('activation','Confirm the software version and activation steps with Joying. Keep codes and QR images private. The product listing cannot verify your installed menus.',radio,camera);
  cite('lens','Identify one live feed at a time with the car parked. Verify all four views before routing any extension. A menu label alone cannot identify the lens.',kitPhoto,camera);
  cite('reverse','Stay seated and keep the brake pressed until back in Park. Check automatic switching in both directions. Test parking alerts separately with everyone clear. Never use a person as a target.',rearManual,page(278,'Ignition and shift lock'),page(285,'Shifting'),sonar);

  cite('length','Measure each protected run around bends and moving joints. Check the molded plug at the narrowest opening. Stop if the route enters a restraint area.',sensor,restraint,kitPhoto);
  cite('front','Facing the hood, look right of the Nissan emblem for the SR badge. The plate, if fitted, sits below. Hidden parts in the cutaway are approximate. Keep tape, brackets and wiring away from the radar, shutters, fan, latch and heat. Never remove, alter or paint the bumper. No mount or sealed entry is verified.',radar,grille,precautions);
  cite('rear','Keep the plate, lamps, lens and releases clear. Keep tape and accessories away from rear radar and sonar. Confirm the sealed route and hinge slack on your car. Stop if the cable pulls or pinches.',trunk,page(212,'Opener beside the camera'),page(213,'Inside release'),rearManual,corners,sonar);
  cite('door','The trim photo identifies the handle recess and pull cup. The 2019–24 example cannot establish 2025 pry points, fasteners or clip positions. Confirm on your car and obtain the matching procedure.',sensor,door,manualLookup);
  cite('boot','The connector is an example. Use only an approved passage that fits the intact plug. Reseat both seals. Keep clear of the window mechanism, hinges, drains and restraint wiring.',sensor,restraint,manualLookup);
  cite('mirror','Keep the blind-spot lamp inside the front corner visible. The housing folds by hand. The glass adjusts electrically at ON. Never force it. Leave power isolated until reassembly. No cutout or cable path is verified.',indicator,mirror,page(219,'Mirror adjustment'),page(220,'Manual folding'));
  cite('fix','Stay parked. Keep temporary mounts and tape away from sensors. After reassembly, check folding and glass adjustment separately. Stop at any binding or wire tension. Unfold both mirrors before checking views.',radar,indicator,corners,page(219,'Mirror adjustment'),page(220,'Manual folding'));
  cite('permanent','Isolate power. Keep mounts clear of sensors. Plate holes do not prove fit. Check both sides of each site against the template. Verify fasteners, strain relief, corrosion protection, seals and cure time. Keep drains open.',mirror,radar,trunk,corners,sonar);
  cite('close','Keep power isolated. Check both moisture barriers, seals, latches and cable slack. Keep drains and airbag paths clear. Use the specified reassembly order and torque. Stop for pinched wiring or binding.',manualLookup,door,trunk,metra,restraint);
  cite('mounted','Close the trunk. Verify the live rear image and parking alerts separately with everyone clear. Compare both blind-spot lamps with your baseline. A lamp check cannot verify radar alignment.',rearManual,sonar,indicator,glass,corners);

  cite('space','Keep the car stationary on level ground with mirrors unfolded. Verify the target count, clearances and layout for your exact app profile. Switch off before placing or moving targets.',dimensions,target,page(220,'Manual folding'));
  cite('mats','Compare the entire print with the target in your installed app. L-023 has variants. Confirm the pattern, dimensions and quantity before ordering.',target,otherPrint,mat);
  cite('dimensions','Use the endpoints and units shown in the matching app instructions. Body length, wheelbase and lens spacing are different measurements. Never substitute one for another.',dimensions,target);
  cite('corners','Match each requested corner to the exact printed edge intersection. Stop if orientation or marker order is unclear. The supplier drawing gives no app selection sequence.',target,otherPrint);
  cite('seams','Compare each join with a straight ground line and the individual feeds. Check again after restarting. A smooth preview alone cannot verify real distances.',camera,target);
  cite('checkdrive','Finish the parked checks first. If a warning persists, the rear feed fails or a control is missing, keep the car parked and resolve the fault.',lights,rearManual,indicator);
  cite('fault','Record the failing function and the last known working setup. Follow the matching Nissan procedure for a warning or lost window function. Avoid guessing at wiring.',lights,glass,manualLookup);
  cite('restore','Match the original plugs and fasteners to your records. Verify factory operation again. Restoring the radio cannot repair a damaged cable, seal or panel.',manualLookup,metra,rearManual);

  cite('tool-socket','Metra specifies a 10 mm socket for the factory radio screws. Verify the fit on each head. Other fasteners can require a different size.',metra);
  cite('tool-bits','Match the bit to the actual screw recess. Identify the panel retainers before using a trim lever. Figure A gives no exact tool insertion point.',metra,manualLookup);
  cite('tool-torque','Find the specified torque and units for this fastener in the matching service procedure. Choose a calibrated wrench that covers that value.',manualLookup);
  cite('tool-safegear','Use eye protection and check the work area for moving parts. The cooling fan can start even with the ignition off.',precautions);
  cite('tool-measurekit','Match the tape units and target pattern to the app. Verify the actual print dimensions before marking any ground positions.',target,otherPrint,mat);
  cite('tool-holdtools','Wait for the actual mount, cutting template and clearance check before choosing any cutting tool. No opening size is confirmed.',mirror,kitPhoto,radar);
 }

 // Keep the same five spoken cues in the guide, detail view and accessibility output.
 const locationLines={
 "off": [
  "Under the hood, find the battery behind the air cleaner on the driver's side.",
  "Find the minus mark on the battery case. Follow that cable to the current sensor. Leave the positive cover closed.",
  "Confirm the shutdown wait, clamp release and insulation method in the Nissan service procedure. Never twist the sensor or pull the lead.",
  "The second wait starts only after proper isolation. Use a separate timer and the Nissan value.",
  "Without both waits and the exact clamp instructions, leave everything connected. Keep away from air bag wiring."
 ],
 "reconnect": [
  "Start at the battery. Keep the key away while you review the power restoration procedure.",
  "Confirm every required plug, switch, warning light circuit and ground is restored. Clear the battery area of tools.",
  "Find the exact clamp torque and tightening sequence in Nissan service information. Never estimate by feel.",
  "Check which systems need initialization. Use Nissan's procedure before testing any powered feature.",
  "If the connection is loose, damaged or uncertain, leave the car off and get qualified help."
 ],
 "plugs": [
  "The connections are on the back of the original radio, above the two center vents.",
  "After both waits and all four screws, the radio comes toward the seats. Stop at the first sign of wire tension.",
  "Plan a padded support for the radio. You need both hands free to photograph the plugs and their matching sockets.",
  "Match each lock to its actual release drawing. A radio plug, an antenna lead and a data plug can release differently.",
  "If you cannot see the lock or support the radio, stop. Never pull on wires, force a plug or probe a terminal."
 ],
 "main": [
  "The adapter harness connects the factory radio plugs to the replacement receiver.",
  "Lay the loose adapter beside the receiver on the workbench. Keep it unpowered.",
  "Compare the connector keys, labels and pin diagrams at both ends. Colors alone cannot identify the circuits.",
  "Confirm power, ground, speakers, steering controls, reverse and the parking brake interlock with the supplier.",
  "Missing a pin diagram, a decoder setting or a destination for any plug? Stop before connecting power."
 ],
 "antenna": [
  "Look at the antenna connections on the back of the receiver.",
  "Identify the factory radio antenna lead from its plug and the vehicle diagram. Keep it separate from the satellite navigation lead.",
  "Compare the actual adapter key and any amplifier power requirement with the supplier's diagram.",
  "Confirm which navigation antenna the receiver uses and where its cable may safely run, clear of air bags.",
  "If any plug or power lead is uncertain, leave it disconnected. Never force an adapter."
 ],
 "avm": [
  "On the workbench, look for the surround camera input on the replacement receiver.",
  "Use the port label and the exact receiver diagram. A similar socket may serve a different function.",
  "The supplier describes a twelve pin input on supported units. The pin count alone cannot establish compatibility.",
  "Verify the four camera cable, power requirements and activation support for this receiver.",
  "Leave the camera plugs out until the socket and connections are confirmed."
 ],
 "label": [
  "Keep the four camera leads separate on a clear table.",
  "Compare the breakout labels to the kit diagram. Identify the front and rear branches.",
  "Left means the driver's side on this car. Right means the passenger side, even when you face the grille.",
  "Plan matching labels at both ends of each cable. Verify each view in a stationary test before permanent mounting.",
  "If an image is reversed or appears on the wrong channel, stop. Check the supplier's channel map."
 ],
 "front": [
  "Face the grille from outside the parked car. This view identifies the area only.",
  "Find the center emblem, lower opening and bumper. Treat the radar area and its surroundings as protected.",
  "Compare both sides of any proposed location with the Nissan sensor diagram and camera bracket instructions.",
  "Check for wiring, cooling airflow, sharp edges, moving parts and a sealed route into the cabin.",
  "Without a verified mount and passage, leave the grille and bumper intact. Never drill near a sensor."
 ],
 "rear": [
  "Stand behind the car. The original rear camera sits just above the license plate.",
  "Locate the trunk release, plate lamps and factory lens. Keep them all clear.",
  "Look up at the liner on the underside of the open trunk lid. Compare it to the matching trim and clip diagram.",
  "Check the hinge area for pinch points. A safe route needs clearance through the entire arc of the lid.",
  "If the entry, seal or cable slack is unconfirmed, leave the liner and wiring untouched."
 ],
 "door": [
  "At the inside of a front door, locate the handle, window switches and the corner by the mirror.",
  "Check the required glass position before isolating power. Never try to move a power window with the battery disconnected.",
  "The door contains a side impact pressure sensor. Find its position and the wiring precautions in the service manual.",
  "Compare each cover and fastener with the exact door trim drawing. A similar model year can have different parts.",
  "Keep the door assembled until you can verify the release sequence, sensor precautions and cable path."
 ],
 "boot": [
  "With the front door open, look between its hinge edge and the body.",
  "The flexible rubber sleeve protects the factory wiring. Trace it visually from one end to the other.",
  "Check the vehicle diagram for a connector block. An intact sleeve does not prove there is room for an extra cable.",
  "A proposed path must preserve both seals and clear the hinge, door check and restraint wiring.",
  "Never pierce the sleeve or push a tool through a connector. Stop without an approved passage."
 ],
 "mirror": [
  "Find the mirror housing on the outside of the front door.",
  "Compare its underside and base to the exact mirror parts diagram. Factory camera and standard housings can differ.",
  "Confirm clearance for glass adjustment and folding, the signal light and the wiring inside.",
  "Check how the proposed cable would enter the door while protecting the seals, window and blind spot indicator.",
  "Do not pry the glass or drill the housing without the matching procedure and template."
 ],
 "permanent": [
  "Review the four candidate areas from outside the car.",
  "At the grille and trunk, check sensor clearance, plate visibility and access to the factory lens and release.",
  "At both mirrors, confirm the glass and housing can move freely. Verify cable slack at each hinge.",
  "Match the supplied bracket and seal to a verified template. Review the temporary image test for every position.",
  "An example camera position is never a drill mark. Stop if any template, clearance or sealing detail is missing."
 ],
 "close": [
  "Check the dashboard, doors and trunk against your original photos.",
  "At the dash, account for plugs, screws and clips. Check that the air vents, hazard switch and warning lights stay clear.",
  "At both doors, verify the barriers, seals, handles, switches and sensor wiring with the service instructions.",
  "At the trunk, check the liner, latch, release and hinge clearance. Use the documented reassembly order and fastener values.",
  "Stop for a missing clip, trapped wire, loose panel or blocked exit. Never force trim into place."
 ],
 "restore": [
  "A return to the factory setup needs the original radio, plugs, fasteners and photos.",
  "Start with the fault record. If wiring is damaged or a safety system has a fault, arrange qualified service.",
  "Verify the isolation procedure and both waits before touching wiring. Match each factory plug to its original socket record.",
  "Check the original rear camera path, trim, switches, seals and every required reset against Nissan instructions.",
  "Keep the vehicle parked until all original safety functions and the rear view have been verified."
 ],
 "space": [
  "Calibration starts with the area around the whole car.",
  "Find a level, evenly lit site with clearance in front, behind and beside both doors.",
  "Check the kit instructions for the required ground area, tire conditions and vehicle loading.",
  "Confirm the exact calibration profile in the receiver before planning any target locations.",
  "If the profile or required clearances are missing, do not start calibration."
 ],
 "mats": [
  "The targets belong on the ground around the parked car.",
  "Identify the exact cloth pattern, quantity and size required by your receiver's profile.",
  "Compare the orientation marks and measurement points with the supplied calibration drawing.",
  "Check for folds, uneven ground, shadows or obstructions in any camera view.",
  "A product drawing cannot set the spacing. Leave the settings unchanged until the matching instructions are available."
 ],
 "dimensions": [
  "The calibration app needs distances between specific points on the ground.",
  "Read both ends of each measurement arrow in the receiver's own drawing.",
  "Check the units and the reference edges. Body length, wheelbase and camera spacing are different measurements.",
  "Record the actual values twice and compare them before entering any number.",
  "Never substitute the car's published dimensions for measurements between targets or camera lenses."
 ],
 "corners": [
  "The corner marks on the screen correspond to specific points on the physical targets.",
  "Compare the selected camera view with the matching side of the car.",
  "Check the target orientation, corner order and exact intersections in the instructions for that software version.",
  "If a corner is hidden or distorted, check the physical setup and the lens view before changing anything.",
  "Do not guess a corner or save an alignment from an example picture."
 ],
 "seams": [
  "A seam is where two camera pictures meet in the overhead view.",
  "With the car stationary, compare a continuous line on the ground across each image boundary.",
  "Look for a jump, double image or missing section. Check the individual views against the actual surroundings.",
  "Review any discrepancy against the kit's alignment and validation procedure.",
  "If a view is missing, reversed or misleading, keep the car parked. Never rely on the stitched view alone."
 ]
};
 for(const [id,copy] of Object.entries(locationLines)){
  if(!rules[id]?.hold||copy.length!==5)throw Error('Unmatched location chapter '+id);
  rules[id].copy=copy;
 }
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
   const refs=data.links;
   for(const [label,href] of refs){
    const row=document.createElement('li'),link=document.createElement('a');
    link.textContent=label;link.href=href;link.rel='noopener noreferrer';row.append(link);list.append(row);
   }
   wrap.append(list);
  }
  return wrap;
 }
 return {get,card,ids:Object.keys(rules)};
})();
