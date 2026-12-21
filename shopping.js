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
 'I am planning one JY-UTS23N12 and one complete native four-camera kit for a US 2025 Altima SR AWD with the factory 8-inch non-Bose radio. By screen first, I mean fitting the display and receiver before running any new camera cables.',
 'Before payment, could you document the frame, chassis support, fasteners, harness, decoder or profile, AM/FM adapter and USB interface? Please show both connector ends and the mounting and wiring drawings. Can the radio go in without cutting, drilling or splicing? Which controls, alerts and antenna functions will work?',
 'You advised that neither factory front port transfers data. Is there a tested way to retain wired data at both factory USB-A and USB-C? Please identify any direct radio data lead separately.',
 'Can you confirm automatic switching to the NEW kit rear camera in Reverse, independent of the original Nissan camera? Please send the exact kit and firmware instructions for triggering, mounting, routing, sealing and calibration, including the L-023 layout and measurements, for my installer.',
 'Please itemize the delivered price including activation and warranty. If the harness preview after ordering is wrong, can I cancel for a full refund before shipment? What happens if a powered bench test or temporary unmodified installation reveals a fit or function problem? Please confirm the deadline, approval process, return address, shipping costs and any fees in writing.'
 ].join('\n\n');

 const owned=shopping47OwnedTools();
 const toolChecks=[['trim','Non-marring trim tool'],['socket','10 mm socket and ratchet'],['phillips','Phillips screwdriver'],['drill','Drill']];
 const products=[
  {name:'Joying 13.3″ screen and receiver',model:'JY-UTS23N12',price:'$612 sale · $680 regular',art:'mount',url:rec[1]},
  {name:'Joying complete 360° kit',model:'Front, rear, left and right',price:'$110',art:'activation',url:cams[1]},
 ];
 const cards=products.map(product=>`<li><a class="shop47Product" href="${product.url}" rel="noopener noreferrer">
  <img src="posters/${product.art}.jpg" alt="" width="320" height="213">
  <span class="shop47ProductText"><strong>${product.name}</strong><span>${product.model}</span><b>${product.price}</b><span class="shop47Store">View on Joying <span aria-hidden="true">↗</span></span></span>
 </a></li>`).join('');
 return `<div class="shop41 shop47">
 <section class="order41">
 <div class="buy58Head">
  <h2>Buying list</h2>
  <button class="jump58" type="button" aria-controls="parts58">7 installation items <span aria-hidden="true">↓</span></button>
 </div>
 <p class="hold41"><b>Wait to pay.</b> Joying says neither factory front USB port will transfer data. The new rear camera still needs proof of automatic switching in Reverse.</p>
 <ul class="shop47Products" aria-label="Screen and four-camera kit">${cards}</ul>
 <div class="total58"><strong>$722</strong><span>Screen + one kit at the listed sale price. Installation parts, labor, tax and shipping are extra if applicable.</span></div>
 <section class="parts58" aria-labelledby="parts58">
  <h3 id="parts58" tabindex="-1">Installation parts</h3>
  <p>For the 2025 Altima SR with the 8-inch non-Bose radio. Check these seven items before buying extras.</p>
  <ul class="list58">
   <li><div><b>Dash frame &amp; mounting brackets</b><span>Fit unverified</span></div>
    <p>Ask Joying for the frame, support, fasteners and display cable. Confirm vent and hazard switch clearance and whether the dash needs cutting.</p></li>
   <li><div><b>Altima wiring harness</b><span>Confirm with Joying</span></div>
    <p>The receiver comes with a universal harness. Ask for photos of both ends of the Nissan adapter and written confirmation it plugs in without splicing.</p></li>
   <li><div><b>CAN bus decoder</b><span class="maybe58">If required</span></div>
    <p>Ask which decoder and settings retain the steering wheel buttons, parking alerts and automatic Reverse with the new rear camera.</p></li>
   <li><div><b>AM/FM antenna adapter</b><span class="maybe58">If required</span></div>
    <p>Match the Nissan antenna plug to the radio. Ask whether the antenna needs power and which lead supplies it.</p></li>
   <li><div><b>USB-A &amp; USB-C data adapter</b><span>Data unverified</span></div>
    <p>Expect charging only at the factory sockets. Get proof of data on each port before buying an adapter. A separate Joying cable serves a different socket.</p></li>
   <li><div><b>Camera mounts, cables &amp; seals</b><span>Check kit contents</span></div>
    <p>The four cameras and their harness come together. Check mounts, extension lengths, weather seals and templates for the grille, mirrors and trunk before ordering extras.</p></li>
   <li><div><b>360° calibration cloth</b><span class="extra58">Sold separately</span></div>
    <p>Ask if your installer supplies targets. Confirm the pattern, quantity, placement and measurements for your firmware before choosing an L-023 size.</p>
    <a class="mat58" href="${mats[1]}" rel="noopener noreferrer">Compare L-023 cloth options <span aria-hidden="true">↗</span></a></li>
  </ul>
 </section>
 <h3>How to order once fit is confirmed</h3>
 <p>Choose <b>A complete set of 360 camera</b> on the receiver listing or ask Joying to quote the kit once. Skip the separate AR cameras. Prices can change.</p>
 <details class="returns43"><summary>Camera kit contents and activation</summary><p>The matched kit includes the four new cameras and their harness. Joying confirmed activation is included. Contact Joying after delivery to enable it. The calibration cloth is sold separately.</p></details>
 <h3>What Joying confirmed</h3>
 <p><b>Harness preview after ordering.</b> Joying offered to show the harness before shipment. They supplied no part numbers for the frame, harness, decoder or USB adapter. Get written cancellation terms before placing an order.</p>
 <p><b>Two different rear cameras.</b> Joying says the original Nissan camera will appear automatically in Reverse. The new kit’s rear channel still needs its own test. Keep the original parts for restoration.</p>
 <p><b>360° installation.</b> Joying recommends a local car audio shop. They provided no mounting templates, cable routes or calibration layout for this car. Ask for the instructions and a written installation quote.</p>
 <section class="shop47Cut" aria-labelledby="shop47-cut-heading">
  <h3 id="shop47-cut-heading">Will I need cutting tools?</h3>
  <p><b>Factory screen removal uses hand tools.</b> Metra’s kit sheet lists a panel removal tool, Phillips screwdriver and 10 mm socket wrench. Its factory removal steps use the panel tool and socket. <a href="https://metra-static.s3.amazonaws.com/documents/INST95-7637.pdf#page=2" rel="noopener noreferrer">Metra removal drawings</a></p>
  <p><b>Hold the drill and hole saw.</b> Keep your drill aside. The Joying frame still needs a verified fit. Use the drill and the correctly sized hole saw only if the exact camera mount template calls for a hole and you verify the clearance and a safe route on both sides. Wait on any cutting tools, seals or extra cables until the matching instructions specify them.</p>
 </section>
 <details class="returns43 shop47Owned"><summary>Tools I have</summary><p>Check tools you already own. This list is saved on this device.</p>
  <div class="shop47Checks" aria-label="Tools I already own">${toolChecks.map(([key,name])=>`<label><input type="checkbox" data-shop47-tool="${key}"${owned.includes(key)?' checked':''}> ${name}</label>`).join('')}</div>
 </details>
 <details class="returns43"><summary>Trial fit and returns</summary><p>Joying says you may open and test the unit and should contact support about problems. For a personal return within one month, you pay return shipping.</p><p>The published direct-order policy specifies 30 days from signed delivery, prior approval and original condition. It excludes installation and removal costs. Confirm the exact deadline, return address, fees and refund eligibility after bench power or a temporary in-car fit test. Permission to test is not a refund guarantee. <a href="${terms[1]}" rel="noopener noreferrer">Joying’s return policy</a></p></details>
 <button type="button" class="copy41"><svg aria-hidden="true" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M5 16H4a1 1 0 0 1-1-1V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><span>Copy follow-up for Joying</span></button>
 <div role="status" class="copied41" aria-live="polite"></div><textarea readonly class="draft41" aria-label="Parts request for Joying" hidden>${quotes}</textarea>
 <div class="short41"><a href="#proof0">Fit checks</a><a href="#mats">Calibration targets</a><a href="#toolbox">Tool library</a></div>
 </section></div>`;
}

document.addEventListener('click',event=>{
 const button=event.target.closest?.('.jump58');
 if(!button)return;
 const heading=button.closest('.shop47')?.querySelector('#parts58');
 if(!heading)return;
 heading.focus({preventScroll:true});
 heading.scrollIntoView({block:'start',behavior:'instant'});
});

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
