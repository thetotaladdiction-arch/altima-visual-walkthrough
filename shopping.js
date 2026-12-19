function scopeNote(step){
 const s=step.id;
 const notes={
   look:"Compare the center stack drawing with your dashboard. The 3D view illustrates the 8-inch layout and cannot confirm fit.",
   cover:"Metra confirms one trim panel held by four clips. Its figure does not show exact pry points, so confirm them on your car.",
   screws:"Metra confirms four fasteners with 10 mm heads. The model shows a count in a tray. Use Figure B to identify them.",
   size:"The printable preview is 310 × 192 mm. Its outline does not establish the offset of your bracket.",
   antenna:"Metra’s application list and the kit sheet disagree. Compare the actual plug faces and power lead.",
   mirror:"Nissan lists conventional SR mirrors separately from surround-camera versions. Verify the assemblies against the vehicle identification number privately. This cutaway shows the parts that need clearance.",
   door:"Nissan’s manual identifies side impact pressure sensors. The model deliberately leaves sensor positions concealed.",
   boot:"The blocked passage demonstrates one possible failure. Inspect your connector from both ends.",
   length:"Measure along each bend. The shapes in this illustration are examples.",
   front:"These parts are shown separately to identify hazards. There is no confirmed mounting zone here.",
   rear:"Identify the moving hinge and the factory camera above the plate. The route for the new camera is unverified.",
   permanent:"The seal and mount are examples. Only the actual mount and its instructions can establish a cut size.",
   corners:"The highlighted corners are examples. Follow the app’s exact sequence.",
   plan:"The model uses Nissan’s 4,900 mm body length, 1,852 mm width without mirrors, 1,458 mm SR AWD height and 2,825 mm wheelbase. Contours are approximate.",
   dimensions:"Nissan lists a 2,825 mm wheelbase for this car. Only use that number if the screen requests wheelbase. Check the actual measurements first."
 };
 const msg=notes[s]||(["space","mats","fix"].includes(s)?"The illustration uses the long cloth geometry from SMARTY Trend’s drawing. Cloth position is illustrative. Follow the actual Joying layout.": ["park","minus","off","reconnect","tool-torque","records"].includes(s)?"Use 2025 Nissan service manual SM25EA0L34 for the vehicle procedure. Identify the actual clamp and required timing before any work.":step.gate===0?"Use the real parts and their labels to confirm the illustration.": "Compare the model with your parts and the matching instructions. Hidden geometry, connector positions and app screens are illustrative.");
 return '<p class="evidence">'+msg+'</p>';
}
function shoppingMarkup(back,tag){
 const catalog='https://www.metraonline.com/vehicle-fit-guide/2025/Nissan/Altima';
 const kit="https://www.metraonline.com/product/99-7637";
 const paper="Paper-Screen.pdf";
 const source=(t,u)=>'<a href="'+u+'" '+(u.startsWith("#")?'':'rel="noopener noreferrer"')+'>'+t+'</a>';
 const rows=[
 ["Receiver","Joying 13.3-inch","Match the exact model <strong>JY-UTS23N12</strong>. The standard listing describes a universal harness. Get the 2025 Altima frame, support, display lead, screws, vehicle harness and any decoder listed explicitly on your quote.",
 [[ "Receiver and 360° option",rec[1]],["Paper preview",paper],["Fit checklist","#kit"]]],
 ["One set","Four Joying cameras","Ask Joying to quote one native 360° set with four cameras, their mounts and extensions, the matching harness and activation. The exact camera sensor and how the factory rear camera can be retained with this kit are unresolved.",
 [["Camera reference only",cams[1]],["Package checklist",bundle[1]],["Camera check","#avm"]]],
 ["Request from Joying","Frame and vehicle wiring","Ask for the mounted photos, part numbers, rear and side clearances, screw depth, decoder label and connector diagram. Confirm steering audio, phone and voice controls, both front data ports, automatic reverse, AM/FM power and normal shutdown. Keep the original speakers and factory camera wiring.",
 [["Trial position","#trial"],["Controls","#computer"]]],
 ["Sold separately","Calibration targets","Joying's four-camera listing excludes the cloth. SMARTY Trend shows 4.4 × 1.2 m and 1.6 × 1.2 m sizes for L-023. Get Joying’s required pattern, target count and layout for the supplied kit and firmware before choosing a print. Ask the mat vendor which pieces the listing includes.",
 [["SMARTY Trend L-023",mats[1]],["Long target drawing","https://smarty-trend.com/12627-large_default/calibration-cloth-for-installing-the-360-surround-view-system.jpg"],["Calibration checklist","#mats"]]],
 ["Verify first","Antenna, data and microphone","The 2025 Metra fit guide lists 40-NI13. Its 99-7637 instruction sheet lists 40-NI12. Match both connector faces and the antenna power lead before choosing. Confirm USB-A and USB-C data support and the microphone option. Joying lists the original microphone and factory GPS and Bluetooth antennas as unsupported.",
 [["Metra vehicle lookup",catalog],["Kit sheet",metra[1].replace("page=2","page=1")],["Metra 40-NI13","https://www.metraonline.com/product/40-NI13"],["Metra 40-NI12","https://www.metraonline.com/product/40-NI12"]]],
 ["Alternatives on hold","Other frames and interfaces","Metra 99-7637 supplies useful removal drawings for the 8-inch dash. Its assembly drawings apply to the Metra frame. Connects2 lists CTSNS027.2 for the Altima but leaves the head-unit field blank. Get written Joying compatibility and coverage for the exact receiver and vehicle before adding an interface. Joying’s generic N40-CAN application list omits this Altima.",
 [["Metra 99-7637",kit],["Connects2 CTSNS027.2","https://connects2.com/Product/ProductItem/CTSNS027.2"],["Connects2 wiring reference","https://downloads.connects2.com/C2/files/InstallationGuides/CTSNS027.2.pdf#page=4"],["Joying N40-CAN applications","https://www.joyingauto.eu/40pin-nissan-canbus-harness-for-joying-car-radio.html"]]],
 ["Workshop","Tools and protection","Set out a stable padded radio support and a labeled tray for the four original screws. Check Metra’s radio socket size and Nissan’s battery tool specifications separately. Confirm the exact retainer, edge protection and weather seal before selecting parts for a documented repair or mount.",
 [["Work area","#tools"],["Wait before cutting","#tool-holdtools"]]],
 ["Vehicle evidence","Nissan service information","Find <strong>SM25EA0L34</strong> under Nissan, Altima, 2025, English service manual. Save the relevant procedures before touching the car. Full service access may require payment. Check for recalls privately through Nissan and verify the parts fitted to your car.",
 [["Nissan publications","https://www.nissan-techinfo.com/?tab=publications"],["Subscriptions",service[1]],["2025 manual",manual+"1"],["Nissan recall lookup","https://www.nissanusa.com/owners/recalls-vin.html"],["Mirror variants",catalogUrl("body--outside-mirrors")]]],
 ["Before payment","Coverage and returns","Get the frame test and written return terms for this order. Confirm eligibility, what a powered trial permits, the return deadline, shipping costs and how to submit fit documentation.",
 [["Joying terms",terms[1]],["Frame inspection","#mount"]]]
 ];
 function catalogUrl(x){return "https://parts.nissanusa.com/v-2025-nissan-altima--sr--2-5l-l4-gas/"+x}
 const pictures=['trial','avm','main','mats','antenna','plugs','tools','records','kit'];
 const tags=['JY-UTS23N12','360° option · one set','Fit check pending','Sold separately','Verify connectors','On hold','Workshop','Vehicle records','Order terms'];
 return '<div class="paymentNote"><strong>Wait for fit confirmation before paying.</strong> Get the frame test and harness details from Joying in writing.</div>'+
 '<div class="shelf">'+rows.map(([a,b,c,refs],i)=>'<details class="partRow" data-part="'+pictures[i]+'">'+
 '<summary>'+(altimaEvidence.get(pictures[i]).hold?'':'<img src="posters/'+pictures[i]+'.jpg" loading="lazy" alt="">')+'<span>'+b+'<small>'+tags[i]+'</small></span></summary>'+
 '<div class="partBody"><p>'+c+'</p>'+
 (i===0?'<p>Joying’s U.S. listing showed $612 promotional or $680 regular, plus $110 for the four-camera option. That puts the receiver and cameras at <strong>$722 or $790</strong>. Confirm your itemized quote for the frame, wiring, targets, tools, tax and shipping.</p>':'')+
 '<div class="buy-links">'+refs.map(x=>source(...x)).join('')+'</div>'+(i===0?detailMarkup({id:"parts"}):'')+'</div></details>').join('')+'</div>'+
 '<div class="quick-links">'+source("Dimensions and drawings","#drawings")+source("Live lessons","#animations")+'</div>';
}

function detailMarkup(s){
 const base="https://www.joyingauto.com/media/wysiwyg/Joying/website/JY-UTS23N12/13.3Inch%20Qualcomm%20Android%20Car%20Radio%20with%20Coaxial%20Output%20and%2096kHz%2024Bit%20Audio%20%28",jy=n=>base+n+"%29.jpg";
 const cam=n=>"https://www.joyingauto.com/media/wysiwyg/Joying/website/360%20camera/360%20camera%20complete%20set%20%28"+n+"%29.JPG";
 const link=(t,url)=>'<a href="'+url+'" rel="noopener noreferrer">'+t+'</a>';
 const box=(title,blurb,links)=>'<div class="proofNote"><h3>'+title+'</h3><p>'+blurb+'</p><div class="buy-links">'+links.map(x=>link(...x)).join("")+'</div></div>';
 const id=s.id;
 if(['layout','kit','size','trial','mount','close','parts'].includes(id))return box("Joying’s dimension drawing","The bare display measures <strong>310 mm wide × 192 mm high</strong>. The radio case measures <strong>166 mm wide × 50 mm high × 94 mm deep</strong>. Add space for plugs, cable bends, the support and the top cooling fan. These measurements alone cannot establish fit inside the dash.",[["Dimensioned parts",jy(19)],["Cooling fan",jy(9)],["Screen face",jy(1)]]);
 if(['avm','main','antenna','usb','label','computer','fault'].includes(id))return box("Compare the receiver’s rear panel","Joying’s product drawing labels <strong>AVM360</strong> above Radio-ANT and left of AR. Match the markings and keyed shapes against your receiver and the wiring diagram for its revision before identifying any connection.",[["Joying rear panel",jy(10)],["Processor diagram",jy(8)],["Camera lead photo",cam(2)]]);
 if(['activation','lens','permanent','fix','tool-holdtools','tool-measurekit','mirror','length'].includes(id))return box("Identify the supplied parts","The kit photos show two cylindrical cameras, two squared housings, four extensions, a split lead and mounting accessories. Confirm the labels on the parts you receive. The photos cannot establish a hole diameter, cable length or safe mounting position.",[["Complete set",cam(1)],["Harness",cam(2)],["Packaging",cam(3)]]);
 if(['records','park','minus','off','reconnect','tool-torque','tool-socket'].includes(id))return box("Verify both waits before work","Use Nissan service manual SM25EA0L34 for your 2025 Altima. Record the full shutdown wait and the separate wait after battery isolation. Confirm the clamp tool, isolation method, reconnection sequence, torque and units. Accessory sheets give conflicting values. <strong>If anything is missing, leave the battery and plugs connected.</strong> Never disturb airbag wiring.",[["Nissan service manuals","https://www.nissan-techinfo.com/?tab=subscriptions"],["Nissan publications","https://www.nissan-techinfo.com/?tab=publications"],["Record the procedures","#records"]]);
 if(['mats','space','corners','dimensions'].includes(id))return box("Compare the target pattern","SMARTY Trend’s long L-023 drawing measures 4.4 × 1.2 m. Check the actual print against Joying’s instructions for this firmware and kit. Those instructions determine target layout, count and alignment.",[["Mat supplier’s diagram","https://smarty-trend.com/12627-large_default/calibration-cloth-for-installing-the-360-surround-view-system.jpg"]]);
 return "";
}


const resources=Promise.all(['decisions.json','toolmap.json','when.json'].map(p=>fetch(p).then(r=>r.json()))).catch(()=>null);
// The written instructions remove repeated links. Keep each standalone page independent.
const companionPages=new WeakMap();
function companionPage(id){
 const saved=companionPages.get(document.getElementById('companion'));
 return saved?.id===id?saved:null;
}
async function companion(s,byId,esc){
 const target=document.getElementById("companion");
 const data=await resources;
 if(!target?.isConnected)return;
 if(!data){
  companionPages.set(target,{id:s.id,unavailable:true});
  target.innerHTML='<p role="status">Tools and troubleshooting could not load. Reload the guide before continuing.</p>';
  return;
 }
 const [decisions,equipment,when]=data;
 const hold=altimaEvidence.get(s.id).hold;
 const [pass,issue,remedy,ref]=decisions[s.id];
 const refLink=(id,label)=>'<a href="#ref/'+s.id+'/'+id+'">'+esc(label)+'</a>';
 const used=new Set();
 const rows=equipment[s.id].map(([name,why,to],index)=>{
  const img=to&&!altimaEvidence.get(to).hold?'<img alt="" loading="lazy" src="posters/'+to+'.jpg">':typeof toolIcon==="function"?toolIcon(name):'';
  const target=byId.get(to);
  const call=target&&to!==s.id&&!used.has(to)?refLink(to,hold?'Review '+target.tag.toLowerCase():to.startsWith('tool-')?'Watch '+target.tag.toLowerCase()+' in 3D':'See '+target.tag.toLowerCase()):"";
  const timing=when[s.id][index];
  if(to)used.add(to);
  return '<div class="tool-row"><div class="tool-thumb">'+img+'</div><div><strong>'+esc(name)+'</strong>'+(timing?'<span class="whenCue">'+esc(timing)+'</span>':'')+'<p>'+esc(why)+'</p>'+call+'</div></div>'
 }).join("");
 const help=ref!==s.id&&byId.has(ref)?{href:'#ref/'+s.id+'/'+ref,label:byId.get(ref).title}:null;
 const back=help&&!used.has(ref)?refLink(ref,help.label):'';
 target.innerHTML='<section class="what"><h3 tabindex="-1">'+(hold?'Equipment to verify':'Tools for this step')+'</h3><div class="tool-group">'+(hold?'<p class="holdToolNote">Procedure required before use. Check these items against the matching instructions.</p>':'')+rows+'</div>'+(hold?'':'<div class="detailLinks"><a class="readLink" rel="noopener" href="posters/'+s.id+'.jpg">4K illustration</a></div>')+'</section>'+
 '<section class="outcome"><h3>'+(hold?'Review the hold':'Check your result')+'</h3><div class="split"><div><strong>'+(hold?'Verification required':'Ready to continue')+'</strong><p>'+esc(pass)+'</p></div><div><strong>'+esc(issue)+'</strong><p>'+esc(remedy)+'</p>'+back+'</div></div></section>'+detailMarkup(s)+serviceNotes(s.id);
 companionPages.set(target,{id:s.id,pass,issue,remedy,help,tray:target.querySelector('.tool-group').cloneNode(true)});

}


// Vehicle references identify original equipment. The kit remains subject to a physical fit check.
function serviceNotes(id){
 const n="https://parts.nissanusa.com/v-2025-nissan-altima--sr--2-5l-l4-gas/";
 const p="https://epsilondigitalone.com/assets/NNA-Collision/Nissan/pdf/nissan-position-statement-";
 const show=(title,blurb,links)=>'<section class="proofNote"><h3>'+title+'</h3><p>'+blurb+'</p><div class="buy-links">'+links.map(([label,url])=>'<a href="'+url+'" rel="noopener noreferrer">'+label+'</a>').join('')+'</div></section>';
 const adas=["Nissan driver assistance statement",p+"Nissan-ADAS-Statement-NPSB-26-971.pdf"];
 const pw=["Nissan power window service",p+"power-window-service-2016.pdf"];
 const catalog=["2025 factory service manual lookup","https://www.nissan-techinfo.com/?tab=publications"];
 let out="";
 if(['look','kit'].includes(id))out+=show("Check for open recalls","Use Nissan’s private lookup before installation. Resolve relevant recalls first. A recall check cannot confirm accessory fit.",[["Nissan recall lookup","https://www.nissanusa.com/owners/recalls-vin.html"]]);
 if(['look','plan','dimensions','space','mats'].includes(id)){
  out+=show("2025 Altima SR AWD · U.S. model","This guide illustrates the 2.5 L sedan with the 8-inch screen and standard six-speaker audio. Confirm the trim, dashboard and speaker package on your own car before purchase.",[["NHTSA vehicle decoder","https://vpic.nhtsa.dot.gov/decoder/"]]);
  out+='<section class="proofNote"><h3>Factory dimensions in millimeters</h3><dl class="specSizes">'+[["Length without front plate bracket","4,900"],["Body width without mirrors","1,852"],["Height to roof metal at base curb weight","1,458"],["Wheelbase · axle center to axle center","2,825"],["Front and rear track · each axle","1,595"],["Factory tire size","235/40R19"]].map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join("")+'</dl><p>The 3D body dimensions and axle spacing match these figures to the nearest millimeter. Mirror shapes, panel contours and camera locations are illustrative. Measure your actual mirrors, door swing and any endpoints named in the calibration app before using a value.</p><div class="buy-links"><a rel="noopener noreferrer" href="https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=528">Nissan · manual pages 518–519</a></div></section>';
 }
 if(['cover','screws','mount','trial','kit'].includes(id))out+=show("Compare the original brackets","For the smaller factory display, look at callout 12 on the right (28038-6CA0A) and 13 on the left (28039-6CA0A). Match the mounting points to the seller’s test pictures. These are factory reference numbers. Joying still needs to confirm the support it will supply.",[["Nissan dash and bracket drawing",n+"body--dashboard"],["Metra 8-inch radio removal · page 2","https://metraonline.nyc3.digitaloceanspaces.com/system-assets/485be005b594047a9a6ad2b7e1ad47cfe5f274557e4276e8c61a9843c78dbc6e.pdf#page=2"]]);
 if(['records','park','minus','reconnect','checkdrive','door','restore'].includes(id))out+=show("Plan for the automatic windows","Before disconnecting the battery or master window switch, save the power window procedure in the PWC section of Nissan manual SM25EA0L34 for this car. After power returns, check the warning lights first. Follow any required initialization steps. If one-touch closing fails, use Nissan’s reset procedure. Keep everyone clear of the glass. Never test reversal with a hand.",[pw,catalog]);
 if(['front','permanent','checkdrive'].includes(id))out+=show("Keep the factory sensors undisturbed","Leave radar, sensor supports and wiring in their original positions. If a driver assistance component moves, is removed or shows a warning, stop and follow Nissan’s inspection and calibration instructions before driving. The aftermarket 360° calibration applies to the added cameras.",[adas,["Nissan grille parts",n+"body--grille-and-components"]]);
 if(['door','boot','mirror'].includes(id))out+=show("Look behind the trim first","Check the parts drawing for the mirror actuator, glass, blind spot lamp and optional camera hardware. An optional factory camera opening does not establish a fit for Joying. Treat the door impact sensor and its wiring as restraint equipment. Stop if a path would interfere with either.",[["SR mirror assembly",n+"body--outside-mirrors"],["Door impact sensor",n+"electrical--sensors"],catalog]);
 if(['rear','reverse','mounted'].includes(id))out+=show("Protect the original rear view","Keep the original camera for restoration. Nissan lists 28442-6CA0B for cars without factory surround view. Confirm the part against your vehicle records. Leave the trunk emergency release, hinges, torsion hardware and switch free through the full range of motion. Confirm power and video compatibility separately.",[["Original camera","https://parts.nissanusa.com/parts/nissan-camera-284426ca0b"],["Trunk lid hardware",n+"body--trunk-lid-and-compartment"]]);
 if(['avm','lens','reverse','activation','label'].includes(id))out+=show("Watch the seller’s bench example","At 4 minutes 15 seconds, watch how the separate camera views appear. Follow the labels on your own kit. The example’s colors and reverse trigger connections can vary with the decoder. Have Joying confirm the trigger arrangement before connecting anything.",[["Joying bench demonstration","https://www.youtube.com/watch?v=lUZdvCqmFVs&t=255s"]]);
 if(id==="antenna")out+=show("Match your actual antenna plug","Nissan lists more than one cable arrangement. Compare your radio plug, SiriusXM equipment and Joying’s harness with the actual adapter drawing before ordering.",[["Factory radio and antenna",n+"electrical--antenna-and-radio"]]);
 return out;
}
