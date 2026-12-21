/* Evidence on the published guide. A source identifies a part or procedure;
   it does not validate the drawn geometry, connector pinout or fitted system. */
const altimaEvidence=(()=>{
 const nissan=['2025 Nissan Altima owner manual','https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf'];
 const rearManual=['Nissan factory rear view baseline · PDF p. 227','https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=227'];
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
 put('baseline','Factory baseline before installation','Use the factory screen, instrument cluster and front USB ports while parked. Record the Nissan rear view and parking alerts separately. Keep people clear.',[rearManual,usbVideo,sonarVideo]);
 put('plan tools records','Preparation example','This is a workspace and tool example, not a vehicle disassembly sequence.',[service]);
 put('size','Paper outline only','Check reach and visibility with the car parked. The outline does not show the bracket, actual depth or approved mounting points.',[radio]);
 put('layout','Parts checklist','Match the new JY-UTS23N12 and one native Joying kit with front, left, right and rear cameras to the order and box labels. The illustration cannot confirm what ships.',[radio,camera]);
 put('computer','Control-mapping example','Record what each factory control does first. The decoder model and behavior are not confirmed for your car.',[nissan,service]);
 put('kit mount trial','Bench reference only','Joying showed the screen and trim on a workbench. In-car fit, attachment, cable clearance and access to the vents and hazard switch are not verified.',[radio,dash]);
 put('park minus','Parked preparation','Use the exact Nissan service instructions for window position, battery identification and wait times. The illustration is not a timer.',[service,nissan]);
 put('off reconnect','Exact battery procedure needed','Use the battery terminal, wait times and torque specified in the matching Nissan service procedure. A generic clamp drawing is not a guide.',[service],true);
 put('cover','Metra Figure A reference','Use the Metra drawing for the four-clip cover behind the stock 8-inch screen. The 3D view does not locate exact pry points.',[metra,dash]);
 put('screws','Metra Figure B reference','Metra documents four 10 mm fasteners, two on each side. Confirm each on your car; the 3D model does not establish location tolerance or torque.',[metra,dash]);
 put('plugs main antenna','Exact connector reference needed','Match the actual connectors and vendor wiring diagram. No pin, latch, adapter or cable route is identified by this guide.',[service,radio],true);
 put('usb','Visible ports only','Front USB-A and USB-C are shown for identification. Joying reports no data at either original port after the swap. Test the microphone separately.',[nissan,radio]);
 put('avm label','Exact camera harness needed','Match the new four-camera kit to the delivered receiver and AVM360 harness. A generic picture cannot identify sockets, connector orientation or cable labels.',[camera,radio],true);
 put('function activation lens reverse mounted checkdrive','Simulated screen or test view','Use the actual screen while parked. The illustration does not prove menu labels, automatic reverse, rear alerts, sound or a successful camera test.',[nissan,radio,camera]);
 put('length','Measurement example','Measure the protected route and connector clearance on your car. The illustrated lines are not usable cable routes.',[service,camera]);
 put('front','Front camera mounting and wire route not verified','Nissan identifies the front bumper parts. Neither the diagram nor the camera listing shows an approved Joying mounting point or cable path on this car.',[bumper,service,camera],true);
 put('rear','Trunk trim identified, Joying rear route unverified','Nissan identifies the factory liner and trunk hardware. Confirm the trim release, mount and sealed cable route for the new Joying rear camera.',[deckTrim,deckClips,service,camera],true);
 put('door boot','Exact door procedure needed','Use a matching 2025 service procedure and approved wire passage. The parts diagram identifies assemblies; it does not establish release points or a path through the connector.',[door,service],true);
 put('mirror permanent','Exact mount and template needed','The stock non-camera mirrors and factory camera variants are different. Do not drill, cut or copy a hole position without the actual mount, template and confirmed clearance.',[mirror,service,camera],true);
 put('fix','Temporary-position example','Camera positions are only examples. Use approved temporary fixtures and check the actual views before committing to a mount.',[camera,service]);
 put('close restore','Exact reassembly procedure needed','Use the matching service procedure, your own baseline records and verified fasteners. The model cannot identify what to reconnect or how to set torque.',[service,dash],true);
 put('space mats dimensions corners seams','Exact calibration instructions needed','Joying recommended a local installer and sent no matching layout. The mat listing shows the available sizes. It does not establish where to place them, which corners to select, or which measurements to enter in the Joying app. Use the instructions for the exact firmware and camera kit, not the illustrated measurements.',[camera,mat],true);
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
  const spec35=['Nissan · 2025 SR equipment by trim','https://usa.nissannews.com/en-US/releases/2025-nissan-altima-specifications'];
  const batteryParts=parts('electrical--battery-and-related-components','Negative cable and sensor');
  const windowNotice=['Nissan · power window service bulletin','https://collision.nissanusa.com/nissan-position-statement-power-window-service-2016.pdf'];
  const bracketL=['Nissan · left radio bracket','https://parts.nissanusa.com/parts/nissan-radio-bracket-280396ca0a'];
  const bracketR=['Nissan · right radio bracket','https://parts.nissanusa.com/parts/nissan-radio-bracket-280386ca0a'];
  const retention=['Connects2 · alternative only','https://connects2.com/Product/ProductItem/CTSNS027.2'];
  const metraCar=['Metra · 2025 vehicle lookup','https://www.metraonline.com/vehicle-fit-guide/2025/Nissan/Altima'];
  const shield=parts('body--doors?assembly=6','Door water shield');
  const factoryRear=['Nissan · original rear camera reference','https://parts.nissanusa.com/parts/nissan-camera-284426ca0b'];
  const cite=(id,detail,...links)=>{
   const rule=rules[id];
   rule.detail=detail;
   // Retain earlier sources, replacing a general manual link with specific pages.
   const all=[...links,...rule.links.filter(ref=>ref!==nissan)];
   rule.links=all.filter((ref,i)=>all.findIndex(row=>row[1]===ref[1])===i);
  };

  cite('look','Match the 8-inch screen, two knobs and button strip to your car. Stop if the layout differs. The separated layers show how the parts relate.',controls,dash);
  cite('baseline','Record the factory reverse image, parking alerts, steering buttons and USB data before changing the radio. Use stationary objects and keep people clear. The original camera is a baseline and stays available for restoration.',rearManual,ports,sonar);
  cite('plan','Nissan lists body dimensions. Measure the extra space for open doors, the raised trunk lid and an unobstructed exit.',dimensions,page(212,'Trunk opening'));
  cite('size','The paper outline checks reach and sight lines. Allow for the bracket, plugs and cable bends before judging the installed depth.',face,controls);
  cite('layout','Check the new JY-UTS23N12 and one native four-camera kit, including its rear camera. Match every camera, extension, mount and adapter to the written packing list before opening trim.',kitPhoto,radio,camera);
  cite('computer','Record steering controls and audio shutdown. Accessory power can continue until a door opens or the delay expires. Match that behavior after testing the decoder.',page(280,'Accessory power'),controls,audio,radio);
  cite('tools','Set up eye protection, a padded support and labeled fastener trays. Check the tool sizes against the procedure for each part.',precautions,metra);
  cite('records','Look up the 2025 U.S. Altima manual SM25EA0L34. Save the applicable isolation, torque, trim and reset pages before starting. Access may require a subscription.',manualLookup,restraint,glass);
  cite('kit','Hold payment and disassembly until the 2025 dash fit, frame, fasteners and adapter are documented. Get written confirmation that the kit’s rear camera switches on automatically in Reverse and confirm which vehicle functions the adapter keeps.',face,audio,returns,camera);

  cite('park','Set the windows to the required position while power is available. Use the matching service procedure for shutdown and the first wait.',precautions,page(279,'Ignition positions'),manualLookup);
  cite('minus','Match the molded minus sign on the battery. Nissan shows a current sensor along the negative cable. Confirm the clamp and sensor on your car.',battery,page(457,'Engine compartment'));
  cite('off','Leave ignition OFF. Get both wait intervals and the clamp procedure from the 2025 service manual. Accessory sheets disagree on clamp torque. Keep tools off the sensor and wash hands after handling the battery.',page(468,'Eye protection and battery precautions'),precautions,battery,batteryParts,manualLookup,restraint);
  cite('cover','Metra Figure A identifies the trim panel and four clips. Confirm the panel on your car before lifting. The drawing gives no precise pry point.',metra,dash);
  cite('screws','Figure B shows four 10 mm screw heads. Look inward for the lower pair. The order shown is illustrative. Follow Nissan’s sequence and torque. Keep the parts tray off the dash, away from airbags.',metra,dash,manualLookup,restraint);
  cite('plugs','The original 8-inch radio uses a pair of side brackets. Support it on a separate padded rest away from the shifter, pedals and airbags. The bracket drawings do not show connector locks. Stop before unplugging without a matching release diagram.',metra,bracketL,bracketR,audio,restraint);
  cite('mount','Check the actual support, hole pattern and fasteners against the supplied frame instructions. The case dimensions alone cannot establish support.',face,receiver(9,'Cooling fan'));
  cite('trial','From the parked driving position, check the hazard button, airbag status light, vents, climate controls and sight lines with the actual frame in place.',controls,face,page(387,'Forward camera precautions'));
  cite('main','Joying lists a universal harness and separately offered a plug-in Altima adapter. Joying gave no part numbers and offered to show the harness after ordering. Request both connector faces and a matching pin diagram before payment. Verify the decoder and vehicle profile or written confirmation that none is needed. Confirm the new rear camera switches on automatically in Reverse. Use only one adapter system.',radio,audio,sockets,retention);
  cite('antenna','Metra’s vehicle lookup and kit sheet name different antenna adapters. Match the actual plug and amplifier feed before purchase. Joying excludes the factory microphone and GPS and Bluetooth antennas. Verify the supplied replacements and protected routes.',radio,metraCar,metra,audio,sockets);
  cite('usb','Nissan’s manual describes the original radio. With the replacement, Joying reports charging but no factory front data. Verify the receiver lead separately, with wireless off. A charging icon proves power only.',ports,spec35,radio);
  cite('avm','Use the JY-UTS23N12 drawing to identify AVM360. AR is a separate input. Joying specifies a compatible 12-pin 360 port and activation after delivery. Match the revision, socket key and breakout diagram before connecting anything. Verify automatic Reverse on the new kit’s rear channel.',sockets,camera);
  cite('label','Mark both ends only after matching the supplied channel diagram. Verify each feed and its voltage separately. Never supply battery voltage directly to a camera or combine trigger sources.',camera,kitPhoto,sockets);
  cite('reconnect','Get the clamp and power restoration procedure first. Nissan requires the service checks for auto-up and anti-reverse after battery or master-switch work. The switch example covers failed AUTO closing only. With ignition ON and the opening clear, lower the glass past halfway. Pull and hold through full closure, then keep holding for over 3 seconds. Release, check automatic operation and repeat for other equipped windows. Seek service if the fault remains. Never test with a body part.',glass,page(178,'Automatic operation and safety'),windowNotice,manualLookup,battery);
  cite('function','Check the instrument-cluster airbag warning separately from the passenger status light. Compare each control, audio source and USB port with your original record.',lights,passenger,ports);
  cite('activation','Confirm the software version and activation steps with Joying. Keep codes and QR images private. The product listing cannot verify your installed menus.',radio,camera);
  cite('lens','Identify one live feed at a time with the car parked. Verify all four views before routing any extension. A menu label alone cannot identify the lens.',kitPhoto,camera);
  cite('reverse','Stay seated and keep the brake pressed until back in Park. The seller described the original camera only. Test automatic switching to the new Joying REAR channel and back. A loose camera only checks switching. Before driving, verify the mounted camera shows the actual area behind the car. Check parking alerts separately. Never use a person as a target.',page(278,'Ignition and shift lock'),page(285,'Shifting'),camera,sonar,rearManual);

  cite('length','Measure each protected run around bends and moving joints. Check the molded plug at the narrowest opening. Stop if the route enters a restraint area.',sensor,restraint,kitPhoto);
  cite('front','Keep the radar area and moving grille shutters clear. Nissan lists a dark chrome SR grille and a separate lower shutter. The license plate bracket does not establish a camera mounting point. Never modify the bumper or place a camera or sticker in the radar area.',radar,bumper,grille,page(533,'Plate bracket only'));
  cite('rear','Identify the factory lens above the plate for comparison and restoration. Leave it and its wiring intact. Confirm a separate mount and protected route for the Joying rear camera through the full hinge arc. Keep both releases, lamps, sonar and rear radar clear.',rearManual,factoryRear,page(212,'Opener and camera'),page(213,'Inside release'),page(232,'Factory camera precautions'),trunk,corners,sonar,camera);
  cite('door','Match the door side, trim package and switch pack to the car. Nissan lists different standard and premium panels. The front door contains a side-impact pressure sensor. Keep the trim and moisture barrier intact until the matching procedure identifies the releases and wiring precautions.',sensor,parts('electrical--air-bag-components','Front door sensor'),parts('electrical--front-door','Panel variants'),door,shield,restraint,manualLookup);
  cite('boot','Inspect both ends of the rubber sleeve without lifting its seals. No spare connector passage is confirmed. Do not push a tool through. Keep all wiring clear of the check arm, window travel, drains and restraint harness.',shield,page(447,'Lower door drains'),sensor,restraint,manualLookup);
  cite('mirror','While parked before isolation, turn the ignition ON. Select the left or right mirror with the small switch, adjust the glass with the large switch, then center the selector. Fold the housing by pulling it toward the door. Return it to driving position. The blind-spot indicator is inside the cabin. Nissan shows no approved camera opening in this housing.',page(219,'Mirror controls'),page(220,'Manual fold'),spec35,indicator,mirror);
  cite('fix','Stay parked. Keep temporary mounts and tape away from sensors. After reassembly, check folding and glass adjustment separately. Stop at any binding or wire tension. Unfold both mirrors before checking views.',radar,indicator,corners,page(219,'Mirror adjustment'),page(220,'Manual folding'));
  cite('permanent','Test powered glass movement and manual folding separately with the vehicle parked. The example shows direction only. Require the mount template, safe clearance, fasteners and sealing specification before making holes. Keep the original camera, front radar, rear corner radars and sonar clear.',page(219,'Mirror adjustment'),page(220,'Manual fold'),radar,corners,sonar,page(232,'Rear lens precautions'),mirror,trunk);
  cite('close','Keep power isolated. Check the original screws and trim separately from any kit clips. Preserve the door water shields, seals and lower drains. Confirm latch travel and trunk release access. Use the matching order and torque.',manualLookup,shield,page(447,'Door drains'),page(213,'Trunk release'),metra,restraint);
  cite('mounted','Close the trunk. Check that Reverse automatically shows a prompt, stable live image from the mounted Joying rear camera. Compare coverage with your baseline. Check parking alerts separately with everyone clear. Compare the blind-spot lamps. Their operation cannot verify radar alignment.',camera,rearManual,sonar,indicator,glass,corners);

  cite('space','Use a level, evenly lit area with the mirrors unfolded. The lighted edges only illustrate where to check clearance. Confirm the vehicle loading and target distances in the installed profile. Switch off before moving targets.',dimensions,page(220,'Mirror position'),camera);
  cite('mats','The supplier shows 4,400 × 1,200 mm long targets with different center prints. Joying excludes the cloth. Get the print and count for the installed profile before ordering. Neither print proves spacing.',target,otherPrint,mat,camera);
  cite('dimensions','The SR AWD is 4,900 mm long without a front plate bracket and 1,852 mm wide without mirrors. Wheelbase is 2,825 mm. These are body references. Use only the installed profile’s measurement endpoints and units.',dimensions,page(529,'Wheelbase and track'),camera);
  cite('corners','Compare the full grid with the partially shaded example. If a required intersection is hidden, fix the view first. Only the matching app instructions can identify which corners to select or the tapping order.',target,otherPrint,camera);
  cite('seams','Use a real straight line across adjacent views. Compare each individual feed. Stop for a gap, duplicate or shift. Recheck after restart. The stripe illustrates continuity only. Use the kit’s acceptance criteria.',camera,page(232,'Rear visibility limits'));
  cite('checkdrive','Finish the parked checks first. Keep the car parked if the mounted Joying rear view is missing, delayed, frozen or manual only, or if any warning or lost safety function remains.',lights,rearManual,indicator,camera);
  cite('fault','Record the failing function and the last known working setup. Follow the matching Nissan procedure for a warning or lost window function. Avoid guessing at wiring.',lights,glass,manualLookup);
  cite('restore','Match plugs, brackets and fasteners to the original records. Battery loss can throw off factory predicted lines. Do not rely on them. Complete parked safety checks before any driving-based correction. Joying calibration is separate.',page(230,'Factory predicted lines after power loss'),windowNotice,glass,bracketL,bracketR,manualLookup);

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
  "Leave the ignition off and the battery connected. Find the battery behind the air cleaner on the driver's side.",
  "Wear eye protection and remove jewelry. Match the minus sign and the sensor on that cable. Keep the positive cover closed.",
  "Nissan accessory sheets disagree on clamp torque. Get the exact shutdown wait, release method and torque before touching the clamp.",
  "The second wait starts only after proper isolation. Use a separate timer and the Nissan value.",
  "If either wait is unknown, stop. Keep clear of air bag wiring. Wash your hands after handling the battery."
 ],
 "reconnect": [
  "Keep the ignition off and the key away. Leave the clamp alone until the restoration procedure is in hand.",
  "Confirm every required plug, switch, warning light circuit and ground is restored. Clear the battery area of tools.",
  "Find the exact clamp torque and tightening sequence in Nissan service information. Never estimate by feel.",
  "After reconnection, follow Nissan's power window initialization and anti-reverse checks. Keep hands clear of the glass.",
  "If the connection is loose, damaged or uncertain, leave the car off and get qualified help."
 ],
 "plugs": [
  "The connections are on the back of the original radio, above the two center vents.",
  "Only after isolation, both waits and removal of all four fasteners, check how far the radio can move without tension.",
  "Plan a padded support for the radio. You need both hands free to photograph the plugs and their matching sockets.",
  "Identify the main harness and antenna separately. Photograph each lock. Match its release method to the connector drawing.",
  "If you cannot see the lock or support the radio, stop. Never pull on wires, force a plug or probe a terminal."
 ],
 "main": [
  "Joying lists a universal harness. Verify a separate adapter for the eight inch Altima radio.",
  "On the unpowered bench, identify the vehicle end, receiver end and decoder. Use only one approved adapter system.",
  "Compare the connector keys, labels and pin diagrams at both ends. Colors alone cannot identify the circuits.",
  "Confirm power, ground, speakers, steering controls, reverse and the parking brake interlock with the supplier.",
  "Missing a pin diagram, a decoder setting or a destination for any plug? Stop before connecting power."
 ],
 "antenna": [
  "Look at the antenna connections on the back of the receiver.",
  "Identify the factory radio lead by its key. Two Metra references name different adapters. Do not order by year alone.",
  "Compare the actual adapter key and any amplifier power requirement with the supplier's diagram.",
  "This receiver needs its own navigation antenna and compatible microphone. Keep their cables out of air bag paths.",
  "If any plug or power lead is uncertain, leave it disconnected. Never force an adapter."
 ],
 "avm": [
  "On the workbench, look for the surround camera input on the replacement receiver.",
  "Match the port label to the diagram for your delivered receiver. This kit uses four new cameras.",
  "The supplier describes a twelve pin input on supported units. The pin count alone cannot establish compatibility.",
  "Get the breakout diagram and activation instructions. Confirm the new Joying rear camera appears automatically in Reverse.",
  "Leave the camera plugs out until the socket and connections are confirmed."
 ],
 "label": [
  "Keep the four camera leads separate on a clear table.",
  "Use the labels on the supplied breakout, never the cable colors. Separate front and rear from the two mirror channels.",
  "Left means the driver's side on this car. Right means the passenger side, even when you face the grille.",
  "Plan matching labels at both ends of each cable. Verify each view in a stationary test before permanent mounting.",
  "If an image is reversed or appears on the wrong channel, stop. Check the supplier's channel map."
 ],
 "front": [
  "Face the grille. Find the Nissan emblem and the S R badge. Leave the bumper intact.",
  "Find the center emblem, lower opening and bumper. Treat the radar area and its surroundings as protected.",
  "The front plate bracket holds a license plate. Its screws are not verified camera mounts. Camera and standard bumper covers differ.",
  "Check for wiring, cooling airflow, sharp edges, moving parts and a sealed route into the cabin.",
  "Without a verified mount and passage, leave the grille and bumper intact. Never drill near a sensor."
 ],
 "rear": [
  "Stand behind the parked car. Find the factory lens above the plate, beside the trunk opener.",
  "Keep the lens, release and lamps clear. Do not cover the rear corner radar or bumper sensors, even with clear tape.",
  "Look up at the liner on the underside of the open trunk lid. Compare it to the matching trim and clip diagram.",
  "Check the hinge area for pinch points. A safe route needs clearance through the entire arc of the lid.",
  "If the entry, seal or cable slack is unconfirmed, leave the liner and wiring untouched."
 ],
 "door": [
  "Find the inner handle, pull cup and window switch panel. Compare the driver and passenger controls separately.",
  "Check the required glass position before isolating power. Never try to move a power window with the battery disconnected.",
  "The door contains a side impact pressure sensor. Find its position and the wiring precautions in the service manual.",
  "Check the trim drawing for the correct side and package. Preserve the water shield and its seal. Keep the lower drain holes open.",
  "Keep the door assembled until you can verify the release sequence, sensor precautions and cable path."
 ],
 "boot": [
  "With the front door open, look between its hinge edge and the body.",
  "Follow the rubber sleeve visually from the door to the body. Leave both sealing lips seated.",
  "Check the vehicle diagram for a connector block. An intact sleeve does not prove there is room for an extra cable.",
  "Check the proposed path against the hinge, door check, glass travel and side impact wiring. Protect the water shield.",
  "Never pierce the sleeve or push a tool through a connector. Stop without an approved passage."
 ],
 "mirror": [
  "At the front corner of the door, distinguish the outside mirror from the blind spot light inside the cabin.",
  "The standard S R mirror and factory surround camera mirror are different assemblies. Do not assume a spare opening.",
  "Check the glass adjustment range and manual folding arc separately. This trim does not use a mirror turn repeater.",
  "Check how the proposed cable would enter the door while protecting the seals, window and blind spot indicator.",
  "Do not pry the glass or drill the housing without the matching procedure and template."
 ],
 "permanent": [
  "Review the four candidate areas from outside the car.",
  "Keep the front radar area clear. Leave the original rear lens, plate, trunk release and parking sensors unobstructed.",
  "At both mirrors, confirm the glass and housing can move freely. Verify cable slack at each hinge.",
  "Check the actual bracket, seal and template against both sides of the panel. A clear test picture does not prove a safe mount.",
  "An example camera position is never a drill mark. Stop if any template, clearance or sealing detail is missing."
 ],
 "close": [
  "Check the dashboard, doors and trunk against your original photos.",
  "Match the original dash screws and clips to your record. Check that the hazard switch, passenger indicator and vents stay clear.",
  "At each door, verify water shield seals, lower drains, latch travel and sensor wiring against the service instructions.",
  "At the trunk, check the liner, latch, release and hinge clearance. Use the documented reassembly order and fastener values.",
  "Stop for a missing clip, trapped wire, loose panel or blocked exit. Never force trim into place."
 ],
 "restore": [
  "A return to the factory setup needs the original radio, plugs, fasteners and photos.",
  "Start with the fault record. If wiring is damaged or a safety system has a fault, arrange qualified service.",
  "Verify the isolation procedure and both waits before touching wiring. Match each factory plug to its original socket record.",
  "After power loss the factory rear guide lines can be wrong. Keep parked. Follow Nissan's correction procedure only when safe.",
  "Keep the vehicle parked until all original safety functions and the rear view have been verified."
 ],
 "space": [
  "Look around the parked car with both mirrors unfolded. The shaded area shows where to inspect, without setting a distance.",
  "Find a level, evenly lit site with clearance in front, behind and beside both doors.",
  "Check the kit requirements for floor clearance, tire pressure and vehicle loading. Body width excludes the mirrors.",
  "Confirm the exact calibration profile in the receiver before planning any target locations.",
  "If the profile or required clearances are missing, do not start calibration."
 ],
 "mats": [
  "Compare the two supplier prints. The panels shown here are samples, not a placement plan.",
  "One has a checkerboard center. The other has a plain center. The outer dimensions alone cannot identify a match.",
  "The kit excludes the cloth. Confirm the print, quantity, orientation and measuring points with your installed software profile.",
  "Check for folds, uneven ground, shadows or obstructions in any camera view.",
  "A product drawing cannot set the spacing. Leave the settings unchanged until the matching instructions are available."
 ],
 "dimensions": [
  "Start with the car's outer edges. Nissan measures the body without mirrors and the length without the front plate bracket.",
  "The wheelbase runs between the axles. It does not measure the distance between the camera lenses.",
  "Use the units and both arrow endpoints shown by the installed calibration profile.",
  "Record the actual values twice and compare them before entering any number.",
  "Never substitute the car's published dimensions for measurements between targets or camera lenses."
 ],
 "corners": [
  "The sample grid shows why every required intersection must be visible. It does not give a tapping order.",
  "Match the selected feed to the correct side of the parked car. Check for shadows or folds across the pattern.",
  "Check the target orientation, corner order and exact intersections in the instructions for that software version.",
  "If a corner is hidden or distorted, check the physical setup and the lens view before changing anything.",
  "Do not guess a corner or save an alignment from an example picture."
 ],
 "seams": [
  "A seam is where two camera pictures meet. The straight stripe is a visual check, not a calibration target.",
  "With the car stationary, compare a continuous line on the ground across each image boundary.",
  "Look for a jump, double image or missing section. Check the individual views against the actual surroundings.",
  "Compare all four views again after restarting. Follow the kit's validation procedure for any discrepancy.",
  "If a view is missing, reversed or misleading, keep the car parked. Never rely on the stitched view alone."
 ]
};
 for(const [id,copy] of Object.entries(locationLines)){
  if(!rules[id]?.hold||copy.length!==5)throw Error('Unmatched location chapter '+id);
  rules[id].copy=copy;
 }
 // A demonstrated check can sit inside a job that still needs its service procedure.
 // These records change the cue description only. They cannot unlock the job.
 const demos={
  'plugs-2':['Pad the support','Separate stand only. Leave the radio plugged in.'],
  'label-3':['Tag both ends','Example lead only. Match the channel to the supplier’s diagram first.'],
  'reconnect-3':['AUTO close','Only if AUTO closing fails after power is safely restored. Ignition ON, opening clear. Hold up for over 3 seconds after the glass closes.'],
  'mirror-2':['Mirror travel','Park first. With ignition ON, select a mirror, adjust the glass, then center the selector. Pull the housing toward the door to fold it.'],
  'permanent-2':['Mirror travel','Glass and housing move separately. Check the actual travel on both sides. Stop at any wire tension.'],
  'rear-2':['Trunk lid','With the car parked and doors unlocked, use the trunk release. Keep the liner in place.'],
  'dimensions-1':['Wheelbase','Nissan lists 2,825 mm between axles. The app may ask for different endpoints.']
 };
 function demo(id,i){return demos[id+'-'+i]}
 function get(id){return rules[id]||{label:'Unverified reference',detail:'Compare with the manufacturer procedure before working.',links:[],hold:true}}
 function card(id,replaceModel=false,override){
  const data=override||get(id),wrap=document.createElement('aside');
  wrap.className=replaceModel?'evidenceHold':'evidenceNote';
  wrap.setAttribute('aria-label','What this demonstration verifies');
  const title=document.createElement('strong');title.textContent=data.label;
  const body=document.createElement('p');body.textContent=data.detail;
  wrap.append(title,body);
  if(data.hold){
   const reviewed=document.createElement('small');
   reviewed.textContent='Source review · 19 Dec 2026';
   wrap.append(reviewed);
  }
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
 return {get,card,demo,ids:Object.keys(rules)};
})();
