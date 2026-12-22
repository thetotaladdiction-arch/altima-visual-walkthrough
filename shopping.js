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
 const quotes=[
 'Thanks for confirming the frame, plug-in harness and automatic Reverse design for the JY-UTS23N12 and one complete four-camera kit. My car is a US 2025 Nissan Altima SR AWD 2.5L with the factory 8-inch non-Bose radio and one rear camera.',
 'For the radio-only stage, please identify the included frame, brackets, screws, harness and any decoder, profile or AM/FM adapter. Can you show the mounting drawing, both plug faces and pin diagram and confirm whether anything must be cut, drilled or spliced? Which controls and alerts stay functional? Which cable can you extend by 1 m and at what cost?',
 'Please identify the USB adapter and show a wired data test at both factory USB-A and USB-C ports individually, with wireless projection off. Which functions work on each? Please distinguish charging and a separate direct radio lead.',
 'For the second stage, please send the matching kit and firmware manual or video, including the approved reverse light signal connection for automatic switching to the NEW kit rear camera with the original camera disconnected. Please include mount templates, routing, weather sealing, calibration steps, target measurements and which supplies are extra. Is L-023 required, and if so, which size and quantity?',
 'Please itemize the delivered price for the unit and one complete kit including activation, any extras and warranty. If photos require an order, please record the hold for my written approval and full refund before shipment if the parts do not match. If a powered bench test or unmodified temporary fit reveals a problem, what are the return deadline, approval process, return address, refund amount, shipping costs and fees?'
 ].join('\n\n');

 const owned=shopping47OwnedTools();
 const toolChecks=[['trim','Non-marring trim tool'],['socket','10 mm socket and ratchet'],['phillips','Phillips screwdriver'],['drill','Drill']];
 const products=[
  {name:'13.3″ screen + receiver',stage:'Screen first',model:'Joying JY-UTS23N12',price:'$612',art:'mount',url:rec[1]},
  {name:'One 360° camera kit',stage:'Cameras later',model:'All four cameras',price:'$110',art:'activation',url:cams[1]},
 ];
 const cards=products.map(product=>`<li><a class="shop47Product" href="${product.url}" rel="noopener noreferrer">
  <img src="posters/${product.art}.jpg" alt="" width="320" height="213">
  <span class="shop47ProductText"><span class="time60">${product.stage}</span><strong>${product.name}</strong><span>${product.model}</span><b>${product.price}</b><span class="shop47Store">View on Joying <span aria-hidden="true">↗</span></span></span>
 </a></li>`).join('');
 return `<div class="shop41 shop47 simple60">
 <section class="order41">
 <h2>What to buy</h2>
 <p class="hint60">Joying includes the frame and plug-in wiring with the screen.</p>
 <ul class="shop47Products" aria-label="Screen first and camera kit later">${cards}</ul>
 <div class="total58"><strong>$722</strong><span>Example for both. Check the cart for today’s price.</span></div>
 <p class="hold41"><b>Before paying</b> Ask Joying to confirm the fit and show that both front USB ports work for data.</p>
 <a href="#look" class="go60">Start guided prep <span aria-hidden="true">→</span></a>
 <p class="note60">Park first. Leave the radio in place.</p>
 <details class="returns43 more60"><summary>Other parts to check (7)</summary>
 <section class="parts58" aria-labelledby="parts58">
  <h3 id="parts58">7 installation items</h3>
  <p>For the 2025 Altima SR with the 8-inch non-Bose radio. Check these seven items before buying extras.</p>
  <ul class="list58">
   <li><div><b>Dash frame &amp; mounting brackets</b><span class="included59">Frame included</span></div>
    <p>Joying will supply the frame. Verify brackets, fasteners, support and clearance around the vents and hazard switch. A no-cut fit is still a goal.</p></li>
   <li><div><b>Altima wiring harness</b><span class="included59">Included</span></div>
    <p>Joying will supply a plug-in harness. Get photos of both ends and the pin diagram. Ask which cable the optional 1 m extension fits and what it costs.</p></li>
   <li><div><b>CAN bus decoder</b><span class="maybe58">If required</span></div>
    <p>Confirm whether a decoder is needed for steering wheel buttons or parking alerts. Ask for its part number and the correct vehicle setting.</p></li>
   <li><div><b>AM/FM antenna adapter</b><span class="maybe58">If required</span></div>
    <p>Match the Nissan antenna plug to the radio. Ask whether the antenna needs power and which lead supplies it.</p></li>
   <li><div><b>USB-A &amp; USB-C data adapter</b><span>Data unverified</span></div>
    <p>Joying has seen one adapter and cannot confirm both ports work. Require a wired data test at each factory socket. Check charging and the separate receiver lead independently.</p></li>
   <li><div><b>Camera mounts, cables &amp; seals</b><span>Check kit contents</span></div>
    <p>The four cameras and their harness come together. Check mounts, extension lengths, weather seals and templates for the grille, mirrors and trunk before ordering extras.</p></li>
   <li><div><b>360° calibration cloth</b><span class="extra58">Sold separately</span></div>
    <p>Joying still needs to confirm whether L-023 is used. Wait for the exact target pattern, quantity, layout and measurements. Ask if your installer supplies them.</p>
    <a class="mat58" href="${mats[1]}" rel="noopener noreferrer">Compare L-023 cloth options <span aria-hidden="true">↗</span></a></li>
  </ul>
 </section>
 </details>
 <details class="returns43 more60"><summary>Ordering and returns</summary>
 <p>Choose <b>A complete set of 360 camera</b> on the receiver listing or ask Joying to quote the kit once. Skip the separate AR cameras. Prices can change.</p>
 <details class="returns43"><summary>Camera kit contents and activation</summary><p>The matched kit includes the four new cameras and their harness. Joying confirmed activation is included. Contact Joying after delivery to enable it. The calibration cloth is sold separately.</p></details>
 <p><b>Before shipping.</b> If harness photos require an order, Joying can wait for your approval. Agree to the hold in writing first. If the parts do not match, Joying will cancel for a full refund before shipment.</p><p><b>After delivery.</b> Joying accepts a return if a powered bench test or temporary installation without modifications reveals a fit or function problem. Confirm the refund amount, fees, return address and who pays shipping. For a change of mind, budget for return shipping.</p><p>Joying’s direct-order policy specifies 30 days from signed delivery, prior approval and original condition. Installation and removal costs are excluded. <a href="${terms[1]}" rel="noopener noreferrer">Joying’s return policy</a></p></details>
  <details class="returns43 more60"><summary>What did Joying confirm?</summary>
 <p><b>Screen first.</b> The receiver, matching frame and plug-in harness come together. The goal is to avoid cutting, drilling or splicing. Check actual fit and cable length before taking the dash apart.</p>
 <p><b>All four cameras connected.</b> Joying expects the reverse light signal to switch the display to the new rear camera automatically, even over music or navigation. No app or button should be needed. This still needs an in-car test. Get the exact wiring diagram before connecting anything and verify switching with the original camera disconnected.</p>
 <p><b>Camera instructions pending.</b> Joying can provide a manual or video for the kit and firmware. Wait for the mounting templates, routing, seals, calibration layout and list of extra supplies before buying targets or drilling.</p>
 </details>
 <details class="returns43 more60"><summary>Tools for the install</summary>
 <section class="shop47Cut" aria-labelledby="shop47-cut-heading">
  <h3 id="shop47-cut-heading">Will I need cutting tools?</h3>
  <p><b>Factory screen removal uses hand tools.</b> Metra’s kit sheet lists a panel removal tool, Phillips screwdriver and 10 mm socket wrench. Its factory removal steps use the panel tool and socket. <a href="https://metra-static.s3.amazonaws.com/documents/INST95-7637.pdf#page=2" rel="noopener noreferrer">Metra removal drawings</a></p>
  <p><b>Hold the drill and hole saw.</b> Keep your drill aside. The Joying frame still needs a verified fit. Use the drill and the correctly sized hole saw only if the exact camera mount template calls for a hole and you verify the clearance and a safe route on both sides. Wait on any cutting tools, seals or extra cables until the matching instructions specify them.</p>
 </section>
 <details class="returns43 shop47Owned"><summary>Tools I have</summary><p>Check tools you already own. This list is saved on this device.</p>
  <div class="shop47Checks" aria-label="Tools I already own">${toolChecks.map(([key,name])=>`<label><input type="checkbox" data-shop47-tool="${key}"${owned.includes(key)?' checked':''}> ${name}</label>`).join('')}</div>
 </details>
 </details>
 <details class="returns43 more60"><summary>Questions to send Joying</summary>
 <p>Copy a message asking about fit, USB and the camera instructions. You decide when to send it.</p>
 <button type="button" class="copy41"><svg aria-hidden="true" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M5 16H4a1 1 0 0 1-1-1V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><span>Copy follow-up for Joying</span></button>
 <div role="status" class="copied41" aria-live="polite"></div><textarea readonly class="draft41" aria-label="Parts request for Joying" hidden>${quotes}</textarea>
 </details>
 <div class="short41"><a href="#screen">Screen steps</a><a href="#cameras">Camera steps</a><a href="#proof0">Fit checks</a></div>
 </section></div>`;
}

const shopping47ToolKeys=['trim','socket','phillips','drill'];
let shopping47ToolSelection=['drill'];
function shopping47OwnedTools(){
 try{
  const saved=localStorage.getItem('altima-shopping-owned-tools');
  if(saved!==null){
   const items=JSON.parse(saved);
   if(Array.isArray(items))shopping47ToolSelection=items.filter(key=>shopping47ToolKeys.includes(key));
  }
 }catch{}
 return shopping47ToolSelection;
}
document.addEventListener('change',event=>{
 const input=event.target;
 const key=input.dataset?.shop47Tool;
 if(!shopping47ToolKeys.includes(key))return;
 const selected=new Set(shopping47OwnedTools());
 if(input.checked)selected.add(key);
 else selected.delete(key);
 shopping47ToolSelection=[...selected];
 try{localStorage.setItem('altima-shopping-owned-tools',JSON.stringify(shopping47ToolSelection));}catch{}
});

function detailMarkup(s){
 const base="https://www.joyingauto.com/media/wysiwyg/Joying/website/JY-UTS23N12/13.3Inch%20Qualcomm%20Android%20Car%20Radio%20with%20Coaxial%20Output%20and%2096kHz%2024Bit%20Audio%20%28",jy=n=>base+n+"%29.jpg";
 const cam=n=>"https://www.joyingauto.com/media/wysiwyg/Joying/website/360%20camera/360%20camera%20complete%20set%20%28"+n+"%29.JPG";
 const link=(t,url)=>'<a href="'+url+'" rel="noopener noreferrer">'+t+'</a>';
 const box=(title,blurb,links)=>'<div class="proofNote"><h3>'+title+'</h3><p>'+blurb+'</p><div class="buy-links">'+links.map(x=>link(...x)).join("")+'</div></div>';
 const id=s.id;
 if(['layout','kit','size','trial','mount','close','parts'].includes(id))return box("Joying’s dimension drawing","The bare display measures <strong>310 mm wide × 192 mm high</strong>. The radio case measures <strong>166 mm wide × 50 mm high × 94 mm deep</strong>. Add space for plugs, cable bends, the support and the top cooling fan. These measurements alone cannot establish fit inside the dash.",[["Dimensioned parts",jy(19)],["Cooling fan",jy(9)],["Screen face",jy(1)]]);
 if(['avm','main','antenna','usb','label','computer','fault'].includes(id))return box("JY-UTS23N12 · Rear view",receiverMap(),[["Joying rear panel",jy(10)],["Processor diagram",jy(8)],["Camera lead photo",cam(2)]]);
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
 if(['rear','reverse','mounted'].includes(id))out+=show("Keep the original parts for restoration","The new kit supplies the rear image. For the factory system, Nissan lists 28442-6CA0B for cars without factory surround view. Confirm the part against your vehicle records. Leave the trunk emergency release, hinges, torsion hardware and switch free through the full range of motion. Verify the new camera’s wiring with Joying.",[["Original camera","https://parts.nissanusa.com/parts/nissan-camera-284426ca0b"],["Trunk lid hardware",n+"body--trunk-lid-and-compartment"]]);
 if(['avm','lens','reverse','activation','label'].includes(id))out+=show("Watch the seller’s bench example","At 4 minutes 15 seconds, watch how the separate camera views appear. Follow the labels on your own kit. The example’s colors and reverse trigger connections can vary with the decoder. Have Joying confirm the trigger arrangement before connecting anything.",[["Joying bench demonstration","https://www.youtube.com/watch?v=lUZdvCqmFVs&t=255s"]]);
 if(id==="antenna")out+=show("Match your actual antenna plug","Nissan lists more than one cable arrangement. Compare your radio plug, SiriusXM equipment and Joying’s harness with the actual adapter drawing before ordering.",[["Factory radio and antenna",n+"electrical--antenna-and-radio"]]);
 return out;
}

// Rear orientation from Joying JY-UTS23N12, drawing 10. Illustrate socket positions only.
function receiverMap(){
 // Lines terminate at the rendered case landmarks. No inferred terminal map.
 return `AVM360 sits above Radio-ANT, with AR immediately to its right. Find the black power connector above the blue fuse.</p>
 <figure class="jyRear">
 <div class="jyMapPan" tabindex="0" aria-label="Scrollable receiver render"><svg viewBox="0 0 1080 720" style="aspect-ratio:3/2" role="img" aria-label="Rear of the JY-UTS23N12. AVM360 above the antenna jack, AR just to its right. Power at far right above the fuse. Socket locations only.">
 <image href="posters/avm.jpg" width="1080" height="720" />
 <defs><linearGradient id="avmFalloff" x2="0" y2="1"><stop stop-color="#070d14" stop-opacity=".68"/><stop offset=".18" stop-color="#070d14" stop-opacity="0"/><stop offset=".83" stop-color="#070d14" stop-opacity="0"/><stop offset="1" stop-color="#070d14" stop-opacity=".86"/></linearGradient></defs>
 <rect width="1080" height="720" fill="url(#avmFalloff)"/>
 ${[['AVM360','#71ffe0',143,74,'M143 94V269L296 451',296,451],['AR','#dfd5ff',379,74,'M379 94V442',379,442],['Radio-ANT','#fff',249,681,'M249 636L295 578',295,578],['POWER','#ffdc9e',895,681,'M895 636H991V441L951 380',951,380]].map(([name,col,x,y,line,tx,ty])=>`
 <g fill="none" stroke-linejoin="round" stroke-linecap="round">
 <path d="${line}" stroke="#101519" stroke-width="9"/><path d="${line}" stroke="${col}" stroke-width="4"/>
 <circle cx="${tx}" cy="${ty}" r="8" fill="${col}" stroke="#0a1019" stroke-width="4"/>
 <text x="${x}" y="${y}" text-anchor="middle" font-family="Arial,sans-serif" font-size="46" font-weight="700" fill="${col}">${name}</text></g>`).join('')}
 </svg></div>
 <figcaption><span>Socket locations only · No pinout</span><button type="button" aria-pressed="false" class="jyZoom">Enlarge</button></figcaption>
 </figure>
 <p><strong>AVM360</strong> is the input for the matched four-camera system. <strong>AR</strong> is a separate input. Use the kit’s wiring diagram to confirm how the new rear camera is powered and selected in Reverse. Leave the Nissan camera wiring intact for restoration. Stop if any plug or label differs.`;
}
