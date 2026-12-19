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
   rear:"The animation demonstrates slack at a moving joint. It cannot verify an opening in your trunk.",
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
 ["Select once","Four Joying cameras","Choose <strong>A complete set of 360 camera</strong> once on the receiver page. Confirm that the package includes four cameras including the rear one, all mounts and extensions, the connection harness and activation. Skip a duplicate camera set, extra AR cameras and a second display. The exact image sensor is unresolved.",
 [["Camera reference only",cams[1]],["Package checklist",bundle[1]],["Camera check","#avm"]]],
 ["Request from Joying","Frame and vehicle wiring","Ask for the mounted photos, part numbers, rear and side clearances, screw depth, decoder label and connector diagram. Confirm steering audio, phone and voice controls, both front data ports, automatic reverse, AM/FM power and normal shutdown. Keep the original speakers and factory camera wiring.",
 [["Trial position","#trial"],["Controls","#computer"]]],
 ["Sold separately","Printed calibration mats","<strong>SMARTY Trend is the mat supplier.</strong> Your receiver and four cameras are Joying. The mats provide a pattern for joining the four pictures. The L-023 drawing shows two 4.4 × 1.2 m pieces and two shorter 1.6 × 1.2 m pieces. The gallery also shows a pair with plain centers. Confirm the exact print and pieces included per order. Confirm the exact profile, number of mats and spacing in Joying’s app first.",
 [["Ready-made L-023",mats[1]],["Dimension drawing","https://smarty-trend.com/12627-large_default/calibration-cloth-for-installing-the-360-surround-view-system.jpg"],["Different print","https://smarty-trend.com/12625-large_default/calibration-cloth-for-installing-the-360-surround-view-system.jpg"],["Mat placement","#mats"]]],
 ["Verify first","Antenna, data and microphone","The 2025 Metra fit guide lists 40-NI13. Its 99-7637 instruction sheet lists 40-NI12. Match both connector faces and the antenna power lead before choosing. Confirm USB-A and USB-C data support and the microphone option. Joying lists the original microphone and factory GPS and Bluetooth antennas as unsupported.",
 [["Metra vehicle lookup",catalog],["Kit sheet",metra[1].replace("page=2","page=1")],["40-NI13 reference","https://www.crutchfield.com/p_12040NI13/Metra-40-NI13-Antenna-Adapter.html"],["40-NI12 reference","https://www.crutchfield.com/p_12040NI12/Metra-40-NI12-Antenna-Adapter.html"]]],
 ["Alternatives on hold","Earlier adapter options","Metra 99-7637 is a separate single-DIN kit. Its removal drawings are useful for the 8-inch dashboard. Its assembly steps apply only to that frame. Ask Joying whether its harness replaces Connects2. The generic Nissan 40-pin adapter has no confirmed fit here. Keep these out of the cart unless a matching diagram establishes a need.",
 [["Metra 99-7637",kit],["Frame retailer","https://www.crutchfield.com/p_120997637/Metra-99-7637-Dash-Kit-Black-silver.html"],["CTSNS027.2","https://connects2.com/Product/ProductItem/CTSNS027.2"],["CTMULTILEAD.2","https://www.connects2.com/Product/ProductItem/CTMULTILEAD.2"],["Earlier 40-pin adapter","https://www.joyingauto.eu/40pin-nissan-canbus-harness-for-joying-car-radio.html"]]],
 ["Workshop","Tools and protection","Check your six tool cards. Include supports for solo work, replacement clips, insulation, cable retention, edge protection and seals. Choose these from the actual connector sizes and mount directions. Hold cutting tools until both sides of each mounting surface are verified.",
 [["Work area","#tools"],["Wait before cutting","#tool-holdtools"]]],
 ["Vehicle evidence","Nissan service information","Find <strong>SM25EA0L34</strong> under Nissan, Altima, 2025, English service manual. Save the relevant procedures before touching the car. Full service access may require payment. Check for recalls privately through Nissan and verify the parts fitted to your car.",
 [["Nissan publications","https://www.nissan-techinfo.com/?tab=publications"],["Subscriptions",service[1]],["2025 manual",manual+"1"],["Nissan recall lookup","https://www.nissanusa.com/owners/recalls-vin.html"],["Mirror variants",catalogUrl("body--outside-mirrors")]]],
 ["Before payment","Coverage and returns","Request a frame test before paying. Joying’s posted terms mention a 30-day window, condition requirements and a limitation for previously owned cars. Get written confirmation of eligibility, powered trial, return shipping, refund terms and the order of photo approval before payment.",
 [["Joying terms",terms[1]],["Frame inspection","#mount"]]]
 ];
 function catalogUrl(x){return "https://parts.nissanusa.com/v-2025-nissan-altima--sr--2-5l-l4-gas/"+x}
 const pictures=['trial','avm','main','mats','antenna','plugs','tools','records','kit'];
 const tags=['JY-UTS23N12','360° option · one set','Fit check pending','Sold separately','Verify connectors','On hold','Workshop','Vehicle records','Order terms'];
 return '<div class="paymentNote"><strong>Wait for fit confirmation before paying.</strong> Get the frame test and harness details from Joying in writing.</div>'+
 '<div class="shelf">'+rows.map(([a,b,c,refs],i)=>'<details class="partRow" data-part="'+pictures[i]+'">'+
 '<summary>'+(altimaEvidence.get(pictures[i]).hold?'':'<img src="posters/'+pictures[i]+'.jpg" loading="lazy" alt="">')+'<span>'+b+'<small>'+tags[i]+'</small></span></summary>'+
 '<div class="partBody"><p>'+c+'</p>'+
 (i===0?'<p>The receiver was listed at $612 on promotion or $680 regular. The four-camera option was $110. Together they came to <strong>$722 or $790</strong>, before the frame, wiring, cloths, tools, tax or shipping. Recheck the current price.</p>':'')+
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
 if(['avm','main','antenna','usb','label','computer','fault'].includes(id))return box("Identify the rear panel","Looking at the receiver from behind, find the white <strong>AVM360</strong> socket near the upper left. It has two rows of six, above Radio-ANT and to the left of AR. Locate MIC, USB and the other ports by their own markings. Match the drawing to your actual revision. This is a location guide, never a pinout.",[["Joying rear panel",jy(10)],["Processor diagram",jy(8)],["Camera lead photo",cam(2)]]);
 if(['activation','lens','permanent','fix','tool-holdtools','tool-measurekit','mirror','length'].includes(id))return box("Identify the supplied parts","The kit photos show two cylindrical cameras, two squared housings, four extensions, a split lead and mounting accessories. Confirm the labels on the parts you receive. The photos cannot establish a hole diameter, cable length or safe mounting position.",[["Complete set",cam(1)],["Harness",cam(2)],["Packaging",cam(3)]]);
 if(['records','park','minus','off','reconnect','tool-torque','tool-socket'].includes(id))return box("Verify both waits before work","Use Nissan service manual SM25EA0L34 for your 2025 Altima. Record the full shutdown wait and the separate wait after battery isolation. Confirm the clamp tool, isolation method, reconnection sequence, torque and units. Accessory sheets give conflicting values. <strong>If anything is missing, leave the battery and plugs connected.</strong> Never disturb airbag wiring.",[["Nissan service manuals","https://www.nissan-techinfo.com/?tab=subscriptions"],["Nissan publications","https://www.nissan-techinfo.com/?tab=publications"],["Record the procedures","#records"]]);
 if(['mats','space','corners','dimensions'].includes(id))return box("Read the target drawing","The long L-023 target shown here is 4.4 × 1.2 m. Its two 1 m squares have a 10 cm margin. The central pattern has seven columns and five rows of 20 cm cells. These dimensions describe the print only. Use Joying’s actual diagram for placement and target count.",[["Mat supplier’s diagram","https://smarty-trend.com/12627-large_default/calibration-cloth-for-installing-the-360-surround-view-system.jpg"]]);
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
  const timing=hold?'Procedure required before use':when[s.id][index];
  const purpose=hold?'Verify whether the matching instructions call for this item.':why;
  if(to)used.add(to);
  return '<div class="tool-row"><div class="tool-thumb">'+img+'</div><div><strong>'+esc(name)+'</strong><span class="whenCue">'+esc(timing)+'</span><p>'+esc(purpose)+'</p>'+call+'</div></div>'
 }).join("");
 const help=ref!==s.id&&byId.has(ref)?{href:'#ref/'+s.id+'/'+ref,label:byId.get(ref).title}:null;
 const back=help&&!used.has(ref)?refLink(ref,help.label):'';
 target.innerHTML='<section class="what"><h3 tabindex="-1">'+(hold?'Equipment to verify':'Tools for this step')+'</h3><div class="tool-group">'+rows+'</div>'+(hold?'':'<div class="detailLinks"><a class="readLink" rel="noopener" href="posters/'+s.id+'.jpg">4K illustration</a></div>')+'</section>'+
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
 if(['front','permanent','checkdrive'].includes(id))out+=show("Keep the factory sensors undisturbed","Leave radar, sensor supports and wiring in their original positions. If a driver assistance component moves, is removed or shows a warning, stop and follow Nissan’s inspection and calibration instructions before driving. Joying’s target mats only align the new cameras.",[adas,["Nissan grille parts",n+"body--grille-and-components"]]);
 if(['door','boot','mirror'].includes(id))out+=show("Look behind the trim first","Check the parts drawing for the mirror actuator, glass, blind spot lamp and optional camera hardware. An optional factory camera opening does not establish a fit for Joying. Treat the door impact sensor and its wiring as restraint equipment. Stop if a path would interfere with either.",[["SR mirror assembly",n+"body--outside-mirrors"],["Door impact sensor",n+"electrical--sensors"],catalog]);
 if(['rear','reverse','mounted'].includes(id))out+=show("Protect the original rear view","Keep the original camera for restoration. Nissan lists 28442-6CA0B for cars without factory surround view. Confirm the part against your vehicle records. Leave the trunk emergency release, hinges, torsion hardware and switch free through the full range of motion. Confirm power and video compatibility separately.",[["Original camera","https://parts.nissanusa.com/parts/nissan-camera-284426ca0b"],["Trunk lid hardware",n+"body--trunk-lid-and-compartment"]]);
 if(['avm','lens','reverse','activation','label'].includes(id))out+=show("Watch the seller’s bench example","At 4 minutes 15 seconds, watch how the separate camera views appear. Follow the labels on your own kit. The example’s colors and reverse trigger connections can vary with the decoder. Have Joying confirm the trigger arrangement before connecting anything.",[["Joying bench demonstration","https://www.youtube.com/watch?v=lUZdvCqmFVs&t=255s"]]);
 if(id==="antenna")out+=show("Match your actual antenna plug","Nissan lists more than one cable arrangement. Compare your radio plug, SiriusXM equipment and Joying’s harness with the actual adapter drawing before ordering.",[["Factory radio and antenna",n+"electrical--antenna-and-radio"]]);
 return out;
}
