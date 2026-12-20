/* The printed guide, the reference image and the narrated motion all share one step ID. */
// Single timebase for the live model, audio and inspection scrubbers.
function srTimeline(input,callbacks){
 const box=document.createElement('div');box.className='srTimeline';
 box.innerHTML='<div class="srRead"><span><b>0:00.0</b> <em>/</em> <span class="srTotal">–:––</span></span><span class="srLeft"></span></div><div class="srTrack"><div class="srGroove"><i></i><span></span><b></b></div><output hidden></output></div>';
 input.before(box);
 const rail=box.lastElementChild,elapsed=box.querySelector('b'),total=box.querySelector('.srTotal'),left=box.querySelector('.srLeft'),marks=box.querySelector('.srGroove span'),bubble=rail.lastElementChild;
 rail.append(input);
 const fmt=v=>{const k=Math.round(Math.max(0,v)*10);return Math.floor(k/600)+':'+String(Math.floor(k/10)%60).padStart(2,'0')+'.'+k%10};
 let length=0,cues=[],drag=null,step=0;
 const limit=v=>Math.min(length,Math.max(0,v));
 function setup(times,sections=[]){
   box.classList.toggle('combined47',sections.length>1);
   cues=times;length=cues[cues.length-1];
   input.max=length;input.step=.01;input.min=0;
   total.textContent=fmt(length);marks.replaceChildren();
   for(const at of cues.slice(1,-1)){
     const mark=document.createElement('i');if(sections.includes(at))mark.className='sceneCut';mark.style.left=100*at/length+'%';marks.append(mark)
   }
 }
 function show(t,rate){
   if(!length)return;
   step=limit(t);
   const pos=(100*step/length).toFixed(3)+'%',stamp=fmt(step);
   if(elapsed.textContent!==stamp)elapsed.textContent=stamp;
   const pct=Math.min(step===length?100:99,Math.round(100*step/length));
   const lbl=(pct===100?'Complete':Math.max(0,Math.ceil((length-step)/rate-.004))+'s left')+'  ·  '+pct+'%';
   if(left.textContent!==lbl)left.textContent=lbl;
   if(Math.abs(input.valueAsNumber-step)>.004)input.value=step;
   box.style.setProperty('--playhead',pos);
   const spoken=stamp+' of '+total.textContent;
   if(input.getAttribute('aria-valuetext')!==spoken)input.setAttribute('aria-valuetext',spoken);
   if(drag)preview(step)
 }
 function preview(t){
   bubble.hidden=false;
   const index=cues.findLastIndex?cues.findLastIndex(k=>k<=t):cues.filter(k=>k<=t).length-1;
   const name=cues.length===6?['Intro','Action 1','Action 2','Action 3','Check'][Math.min(index,4)]:'';
   bubble.textContent=(drag?.fine?'Fine  ':name?name+'  ':'')+fmt(t);
   bubble.style.setProperty('--hoverTime',(100*t/length)+'%')
 }
 function target(e){
   const r=rail.getBoundingClientRect();return limit(length*(e.clientX-r.left-9)/Math.max(1,r.width-18))
 }
 function move(e){
   if(!drag){if(length&&e.pointerType==='mouse')preview(target(e));return}
   if(e.pointerId!==drag.id)return;
   drag.fine=Math.abs(e.clientY-drag.y)>48;
   const delta=(e.clientX-drag.x)*length/Math.max(1,rail.clientWidth-18);
   drag.t=limit(drag.t+delta*(drag.fine?.16:1));drag.x=e.clientX;
   callbacks.move(drag.t)
 }
 function finish(e){
   if(!drag||e.pointerId!==drag.id)return;
   const t=e.type==='pointerup'?drag.t:drag.start,was=drag.was;drag=null;
   box.classList.remove('seeking');bubble.hidden=true;
   callbacks.end(t,e.type==='pointerup'&&was);
 }
 input.title='Drag to seek. Move your finger above the line for finer control.';
 input.onpointerdown=e=>{
  if(drag||input.disabled||e.button!==0||!length)return;
  e.preventDefault();input.setPointerCapture(e.pointerId);input.focus({preventScroll:true});
  const t=target(e);drag={id:e.pointerId,t,start:step,x:e.clientX,y:e.clientY,was:callbacks.begin()};
  box.classList.add('seeking');callbacks.move(t)
 };
 input.onpointermove=move;input.onpointerleave=()=>{if(!drag)bubble.hidden=true};
 input.onpointerup=input.onlostpointercapture=input.onpointercancel=finish;
 input.oninput=()=>{if(!drag&&length){const t=limit(input.valueAsNumber);const was=callbacks.begin();callbacks.end(t,was)}};
 input.onkeydown=e=>{
   if(!length||drag)return;
   const d=e.shiftKey?.1:1;
   const t={ArrowLeft:step-d,ArrowRight:step+d,ArrowDown:step-d,ArrowUp:step+d,Home:0,End:length,PageUp:step+length*.1,PageDown:step-length*.1}[e.key];
   if(t===undefined)return;
   e.preventDefault();const was=callbacks.begin();callbacks.end(limit(t),was);
 };
 return {show,setup,dragging:()=>!!drag}
}

const narrationMute=(()=>{
 const key='altimaNarrationMuted';
 const listeners=new Set();
 const speaker='<path d="M3 9h4l6-5v16l-6-5H3z"/>';
 const icon=muted=>'<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+speaker+
  (muted?'<path d="m16 9 6 6m0-6-6 6"/>':'<path d="M16 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>')+'</svg>';
 let muted=false;
 try{muted=localStorage.getItem(key)==='1'}catch{}
 function setMuted(value){
  if(value===muted)return;
  muted=value;
  for(const update of listeners)update(muted);
 }
 function subscribe(update){
  listeners.add(update);update(muted);
  return ()=>listeners.delete(update);
 }
 window.addEventListener('storage',event=>{
  if(event.key===key||event.key===null)setMuted(event.newValue==='1');
 });
 function markup(){
  return '<button type="button" class="narrationMute" aria-label="Mute narration" aria-pressed="'+muted+'" title="'+(muted?'Unmute narration':'Mute narration')+'">'+icon(muted)+'</button>';
 }
 function attach(button,audio){
  button.onclick=()=>{
   setMuted(!muted);
   try{localStorage.setItem(key,muted?'1':'0')}catch{}
  };
  return subscribe(value=>{
   audio.muted=value;
   button.setAttribute('aria-pressed',String(value));
   button.title=value?'Unmute narration':'Mute narration';
   button.innerHTML=icon(value);
  });
 }
 return {markup,attach,subscribe,isMuted:()=>muted};
})();

const studio=(()=>{
 const $=s=>document.querySelector(s);
 const fmt=t=>Math.floor(t/60)+":"+String(Math.floor(t%60)).padStart(2,"0");
 const titles=["Intro","Action 1","Action 2","Action 3","Check"];
 const svg=(p)=>'<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">'+p+'</svg>';
 const glyphs={
  play:svg('<path fill="currentColor" d="m7 4 12 8-12 8z"/>'),pause:svg('<path stroke-width="4" d="M8 5v14m8-14v14"/>'),
  near:svg('<path d="M12 5v14M5 12h14"/>'),far:svg('<path d="M5 12h14"/>'),
  reset:svg('<path d="M3 10a9 9 0 1 1 2 8M3 4v6h6"/>'),
  left:svg('<path d="M15 5 8 12l7 7"/>'),right:svg('<path d="m9 5 7 7-7 7"/>'),
  replay:svg('<path d="M3 12a9 9 0 1 0 3-7L3 8M3 3v5h5"/><path d="M10 9v6l5-3z"/>'),
  expand:svg('<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>'),
  normal:svg('<path d="M9 3v6H3m18 0h-6V3m0 18v-6h6m-18 0h6v6"/>')
 };
 let brightRig=false;
 let teardown=()=>{}, pause=()=>{},version=0;
 const data=Promise.all([fetch("narration.json",{cache:"no-cache"}).then(r=>r.json()),fetch("voice/timing.json",{cache:"no-cache"}).then(r=>r.json())]).catch(()=>null);
 const names={near:"Zoom in",far:"Zoom out",reset:"Reset view",left:"Rotate left",right:"Rotate right",expand:"Enlarge model"};
 const tips={
  home:"Exterior study · SR AWD",
  look:"Match the two knobs, vent tabs and hazard switch to the model.",
  kit:"Compare the two screens, then check the fit preview. The frame and wiring still need verification.",
  mount:"The screen, support and case separate so you can see their relationship.",
  cover:"The seam at each shoulder marks the trim panel. Confirm each clip on your car before prying.",
  screws:"The four fasteners are shown in a tray for counting. See Figure B for the locations.",
  trial:"Use the view from your own seat to judge clearance.",
  mirror:"Separate the glass, motor and housing in this example. Verify your own internal clearances.",
  front:"Identify the moving shutters and latch. The model cannot establish radar clearance.",
  rear:"Check the plate, factory camera, hinge and sensors on the actual car.",
  boot:"A solid plug can block a door passage. Never drill through it.",
  door:"The front door contains a pressure sensor. See Nissan’s diagram below.",
  fix:"Example targets only. Compare them with the exact app layout.",
  plan:"Overall body length is 4.90 m. Allow extra room for mirrors and open doors.",
  dimensions:"Wheelbase runs between the front and rear wheel centers on one side.",
  space:"The illustrated gaps are examples. Placement comes from the camera app.",
  mats:"Example pattern only. Use your kit’s target count, distances and reference points.",
  corners:"The rings illustrate edge intersections. Use the points highlighted in your own app.",
  seams:"Check that each line stays continuous in the stitched view.",
  lens:"Cover one loose lens at a time. Only the matching view should go dark.",
  length:"Compare the entire molded plug with the passage before planning your route.",
  mounted:"Confirm a clear, live rear image with the trunk closed.",
  permanent:"Example camera, retention ring and seal. Verify your exact parts before making any opening.",
  activation:"Four feeds must work before calibration.",
  reverse:"Check the actual image behind the car with the trunk closed."
 };
 function tools(home){
  const actions=home?['left','right','far','near','reset']:['left','right','far','near','reset','expand'];
  const controls=actions.map(k=>'<button type="button" data-camera="'+k+'" aria-label="'+names[k]+'" title="'+names[k]+'">'+glyphs[k]+'</button>').join('');
  return '<div class="view-tools">'+(home?'':narrationMute.markup())+controls+'</div>';
 }
 function markup(step){
  const isHome=!step,id=step?.id||'home';
  return '<div class="studio'+(isHome?' hero-studio':'')+'">'+
   '<div class="model-shell"><div class="model-render"><div class="srLoading" role="status">Building 3D view</div></div>'+
   '<div class="model-flag">3D illustration</div>'+tools(isHome)+
   '<span class="rotate-hint">Drag to turn</span>'+
   '<div class="rigTools"><button type="button" class="lampBtn" aria-label="Bright inspection lighting" aria-pressed="false"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3"/></svg><span>Bright</span></button><button type="button" class="stillBtn" aria-label="Render this angle in 4K" title="Save this angle as a 4K PNG">4K</button></div></div>'+
   '<dialog class="stillView" aria-label="4K rendering"><div><strong class="stillStatus"></strong><a class="saveView" download>Save PNG</a><button type="button" class="closeView">Close</button></div><img alt="Current model angle rendered at high resolution. Illustration only."></dialog>'+
   (isHome?'':
    inspections.markup(id)+'<div class="transport guideTools"><div class="play-line"><button type="button" class="run" aria-label="Play narration">'+glyphs.play+'<span>Play</span></button>'+
    '<button type="button" class="replay" title="Replay this section" aria-label="Replay this section">'+glyphs.replay+'</button>'+
    '<div class="time"><span class="elapsed">0:00</span> / <span class="duration">–:–</span></div>'+
    '<select class="speed" aria-label="Narration speed"><option value=".8">0.8×</option><option value="1" selected>1×</option><option value="1.15">1.15×</option><option value="1.3">1.3×</option></select></div>'+
    '<input type="range" min="0" max="1000" value="0" class="seek" aria-label="Animation and narration position">'+
    '<div class="cues">'+titles.map((x,i)=>'<button type="button" data-cue="'+i+'" aria-label="Go to '+x+'">'+x+'</button>').join("")+'</div>'+
    '<div class="speechline"><strong class="speaker">Narration</strong><p class="subtitle"></p></div></div>')+'</div>';
 }
 const voice=new Audio();
 let session=null;
 function stop(){session=null;version++;teardown();teardown=()=>{};pause=()=>{};document.body.classList.remove("big-model")}
 function launch(step,legacy,place=null,flow={}){
  const player=$(".studio:not(.hero-studio)"),inside=player||$(".hero-studio");
  const home=!step;
  const stage=home?$(".hero-studio"):inside;
  if(!stage)return;
  const serial=++version, id=step?.id||'home',host=stage.querySelector(".model-render");
  let book=null,held=false,canvasRef=null,waiting=false,natural=false;
  const evidence=step?altimaEvidence.get(id):null;
  const hold=!!evidence?.hold;
  const voicePath='voice/'+(step?.refit?'refit':id)+'.m4a';
  const badge=id==='trial'?'Display preview · Fit unverified':id==='screws'?'Example order · Verify first':id==='reverse'?'Simulation':id==='door'?'Driver door · 2019–24 example':hold?(['main','antenna','avm','label'].includes(id)?'Example only · Confirm plugs':(['off','reconnect'].includes(id)?'Location only':'Location only · Verify first')):id==='fix'?'Loose cameras · Verify mounts':(evidence?.label||'3D illustration');
  if(step?.refit)stage.dataset.refit='dash';
  if(step){stage.dataset.evidence=hold?'hold':'reference';stage.dataset.subject=id}
  stage.querySelector('.model-flag').textContent=badge;
  let alive=true, model, study=null, frame=0, tick=0,progress=0, current=-1, lineData=null, times=null, length=0,manualTime=0,manual=false,playing=false, last=0,expanded=false;
  let queuedTime=Number.isFinite(place?.time)?place.time:0;
  let trackUrl=null;const trackLoad=new AbortController();
  const audio=home?null:voice, reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let syncTime=0,demo=null,sceneReady=false,mediaIntent=0;
  function clearDemo(){
   if(!demo)return;
   demo=null;
   delete stage.dataset.demoCue;
   model?.focusCue?.(null);
  }
  function readyForCue(){
   sceneReady=true;
   if(!alive||!demo||!demo.pending)return;
   demo.pending=false;
   model?.focusCue?.(demo.index);
   if(!document.hidden&&!study?.active()&&!track.dragging())play()
  }
  const one=k=>stage.querySelector(k), many=k=>stage.querySelectorAll(k);
  const detachMute=home?null:narrationMute.attach(one('.narrationMute'),audio);
  const lens=home||id==='reverse'?null:actionLens.attach(stage,id);
  function detailed(){
   if(!alive)return;
   const x=expanded;
   stage.classList.toggle("wide-view",x);document.body.classList.toggle("big-model",x);book?.arrange();
   const b=one('[data-camera="expand"]');
   if(b){b.innerHTML=x?glyphs.normal:glyphs.expand;b.title=x?"Return to guide":"Enlarge model";b.setAttribute("aria-label",b.title)}
   requestAnimationFrame(()=>model?.resize());
  }
  function onKey(e){if(e.key==="Escape"&&expanded){expanded=false;detailed()}}
  document.addEventListener('keydown',onKey);
  function unavailable(){
   if(!alive)return;
   readyForCue();study?.unavailable();host.classList.remove("live");
   if(hold){host.replaceChildren(altimaEvidence.card(id,true));stage.classList.add("static-view");return}
   const still=new Image();still.className='poster';still.src='posters/'+id+'.jpg';still.alt='Rendered illustration. Live 3D is unavailable.';host.replaceChildren(still);
   stage.classList.add('static-view');one('.model-flag').textContent=evidence?badge+' - still':'Model still';
   one(".rotate-hint").textContent=home?"Exterior study":"Drag the timeline for narration";
  }
  if(hold&&!evidence.copy){host.replaceChildren(altimaEvidence.card(id,true));stage.classList.add('static-view');}
  else import('./studio.js?v=56').then(async lib=>{
   if(!alive||serial!==version)return;
   const result=await lib.buildModel(host,id,()=>alive&&serial===version);
   if(!alive){result?.dispose();return;}
   if(hold&&!result?.locationOnly){result?.dispose();host.replaceChildren(altimaEvidence.card(id,true));stage.classList.add('static-view');return}
   model=result;displayLight();host.classList.add('live');model?.render(progress,false,syncTime);
   if(!hold&&model?.hasStudy)study?.enable(place?.inspection);else if(study)study.unavailable();
   model?.restoreView(place?.view);readyForCue();
   canvasRef=host.querySelector('canvas');
   canvasRef?.addEventListener('webglcontextlost',lostDisplay);
   canvasRef?.addEventListener('webglcontextrestored',restoreDisplay);
  }).catch(err=>{console.error("Model load",id,err.message);unavailable()});
  function lostDisplay(e){e.preventDefault();if(!alive)return;pause();stage.classList.add('recovering');one('.model-flag').textContent='Restoring 3D…'}
  function restoreDisplay(){if(!alive)return;stage.classList.remove('recovering');one('.model-flag').textContent=badge;model?.control('recover')}
  const light=one('.lampBtn'),photo=one('.stillBtn');
  function displayLight(){
   stage.classList.toggle('light-rig',brightRig);
   light.setAttribute('aria-pressed',String(brightRig));
   light.title=brightRig?'Return to studio lighting':'Brighten for inspection';
   light.querySelector('span').textContent=brightRig?'Studio':'Bright';
   model?.control(brightRig?'bright':'studio');
  }
  light.onclick=()=>{brightRig=!brightRig;displayLight()};
  let photoLink=null;
  function releaseImage(){
   if(photoLink)URL.revokeObjectURL(photoLink);
   photoLink=null;
  }
  photo.onclick=async()=>{
   if(!model?.snapshot||photo.disabled)return;
   pause();
   const dialog=one('.stillView'),save=one('.saveView'),status=one('.stillStatus'),img=one('.stillView img');
   dialog.onclose=()=>{releaseImage();img.removeAttribute('src')};
   one('.closeView').onclick=()=>dialog.close();
   save.hidden=true;img.hidden=true;status.textContent='Rendering selected angle…';
   dialog.showModal();photo.disabled=true;
   try{
    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    if(!alive||!dialog.open)return;
    const blob=await model.snapshot();
    if(!alive||!dialog.open)return;
    releaseImage();
    photoLink=URL.createObjectURL(blob);img.src=save.href=photoLink;
    save.download='Altima-SR-'+id+'-3840.png';
    img.hidden=save.hidden=false;status.textContent='3,840 × 2,560';
   }catch(e){status.textContent='This view could not render. Try the still in the guide.'}
   finally{photo.disabled=false}
  };
  many('[data-camera]').forEach(b=>b.onclick=()=>{
   const k=b.dataset.camera;
   if(lens?.control(k))return;
   if(k==="expand"){expanded=!expanded;detailed();return}
   model?.control(k);
  });
  const kill=()=>{
   alive=false;canvasRef?.removeEventListener('webglcontextlost',lostDisplay);canvasRef?.removeEventListener('webglcontextrestored',restoreDisplay);book?.dispose();releaseImage();cancelAnimationFrame(frame);study?.dispose();model?.dispose();model=null;host.classList.remove("live");
   detachMute?.();
   document.removeEventListener("keydown",onKey);
   if(audio){audio.onpause=audio.onplay=audio.onended=audio.ontimeupdate=audio.onerror=audio.onloadedmetadata=null;audio.pause();audio.removeAttribute('src');audio.load();trackLoad.abort();if(trackUrl)URL.revokeObjectURL(trackUrl);}
  };
  teardown=kill;
  if(home)return;

  const guided=k=>one('.guideTools '+k);
  const run=guided('.run'),slider=guided('.seek'),subtitle=guided('.subtitle'),speed=guided('.speed');
  // One scrubber and one transcript span all of a job's models and audio files.
  let offset=0,parts=[],totalLength=0;
  const segmentAt=t=>parts.reduce((prev,part)=>part.start<=t?part:prev,parts[0]);
  function jobTimeline(d){
   let clock=0;
   const ids=flow.job&&flow.job.ids.every(k=>d?.[1]?.[k]?.length===6)?flow.job.ids:[id];
   parts=ids.map(k=>{
    const at=step.voice?.times||d?.[1]?.[k]||times;
    const seg={id:k,start:clock,times:at,lines:step.voice?.lines||altimaEvidence.get(k).copy||d?.[0]?.[k]||lineData};
    clock+=at[5];return seg;
   });
   offset=parts.find(s=>s.id===id).start;totalLength=clock;
   track.setup([...parts.flatMap(s=>s.times.slice(0,5).map(t=>t+s.start)),clock],parts.map(s=>s.start));
   book?.follow?.setTimeline?.(times,lineData,parts,(key,local,demonstrate)=>flow.cue(key,local,false,demonstrate));
  }
  function finishScene(){
   if(demo||held||!alive||!book?.active()||document.hidden||document.querySelector('dialog[open]'))return;
   if(flow.continueScene)flow.continueScene();
   else if(!hold)flow.advance?.();
  }
  const track=srTimeline(slider,{
   begin(){clearDemo();model?.clearPick?.();const was=playing||waiting;held=false;pauseGuide();return was},
   move(t){
    if(segmentAt(t)?.id===id)update(t-offset);
    else track.show(t,Number(speed.value));
   },
   end(t,resume){
    const target=segmentAt(t);
    if(!target||!alive)return;
    if(target.id!==id)return flow.cue(target.id,Math.max(0,t-target.start),resume&&t<totalLength-.04);
    seek(t-offset);if(resume&&t-offset<length-.04)play();
   }
  });
  const actions=[...document.querySelectorAll('#stepHost .action-list li')];
  const check=$('#stepHost .check-card');
  subtitle.textContent=tips[id]||step.caption;
  audio.preload="auto";audio.setAttribute("playsinline","");
  const lockControls=x=>[run,slider,guided('.replay'),...many('[data-cue]'),...actions.map(a=>a.querySelector('button'))].forEach(b=>{if(b)b.disabled=x});
  lockControls(true);
  function update(t){
    if(!alive||!length||study?.active())return;
    t=Math.max(0,Math.min(length,t));
    let i=0;
    while(i<4&&t>=times[i+1])i++;
    if(current!==i){
     if(current>=0)model?.clearPick?.();
     current=i;
     book?.update(i);
     many('[data-cue]').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
     actions.forEach((el,j)=>el.classList.toggle("in-focus",j===i-1));
     check?.classList.toggle("in-focus",i===4);
     guided('.speaker').textContent=i===0&&!playing&&t<.03?'What to see':titles[i];
     subtitle.textContent=i===0&&!playing&&t<.03?hold?step.caption:tips[id]||step.caption:lineData[i];
    }
    track.show(t+offset,Number(speed.value));
    const within=Math.min(1,Math.max(0,(t-times[i])/(times[i+1]-times[i])));
    progress=(i+within)/5;
    if(current!==Number(stage.dataset.focusCue??-1)){
      stage.dataset.focusCue=String(current);
      const zone=step.refit?['Illustrative fit','Support unverified','Cable path unverified','Verify on car','Illustrative fit']:{
       plugs:['Radio stays seated','Radio stays seated','Padded support','Rear plug examples','Rear plug examples'],
       close:['New screen · fit unverified','Check vent clearance','Door · verify seals','Trunk cutaway','New screen · fit unverified'],
       main:['Receiver · power off','One adapter system','Compare the keys','Diagram required','Power off'],
       antenna:['Radio ANT','Compare the key','Verify amplifier power','GPS and mic','Radio ANT']
      }[id];
      const demo=altimaEvidence.demo(id,current);
      one('.model-flag').textContent=demo?.[0]||zone?.[current]||badge;
    }
    syncTime=t;
    book?.follow(t,i,lineData[i],playing,length);
    lens?.update(i,within);
    model?.render(progress,false,t,track.dragging());
  }
  function refreshButton(){
   const more=parts.length>1&&syncTime>=length-.04&&id!==parts.at(-1).id;
   const rest=waiting?'Loading':held?'Replay':more?'Continue':manual?'Animate':id==='look'&&syncTime<.06?'Play guide':syncTime>=length-.04?'Replay':'Play';
   run.innerHTML=(playing||waiting?glyphs.pause:rest==='Replay'?glyphs.replay:glyphs.play)+'<span>'+(playing?'Pause':rest)+'</span>';
   run.setAttribute('aria-label',waiting?'Cancel pending playback':playing?'Pause demonstration':held?'Replay action':more?'Continue this step':rest==='Replay'?'Replay lesson':manual?'Play animation':'Play narration');
  }
  function setPlaying(flag){
   if(!alive)return;
   playing=flag;refreshButton();
   if(length&&current>=0&&!study?.active())book?.follow(syncTime,current,lineData[current],playing,length);
   if(flag){current=-1;last=performance.now();cancelAnimationFrame(frame);frame=requestAnimationFrame(loop)}
   else cancelAnimationFrame(frame);
  }
  // One tap plays exactly the selected interval. Keep its final frame and
  // never hand a tapped Check to the next scene, even on a delayed RAF.
  function landCue(){
   if(!demo)return false;
   const end=times[demo.index+1]-.015;
   held=true;pauseGuide();seek(end);
   return true;
  }
  function loop(ts){
   if(!alive||!playing)return;
   if(ts>tick){
    tick=ts;
    if(manual)manualTime+=Math.min(.2,(ts-last)/1000)*Number(speed.value);
    const t=manual?manualTime:audio.currentTime;last=ts;
    if(!manual&&!audio.seeking&&t<length-.025)natural=true;
    if(demo&&t>=times[demo.index+1]-.012){landCue();return;}
    if(book?.byAction()&&current>=0&&current<4&&t>=times[current+1]){
     const at=times[current+1]-.001;
     held=true;pauseGuide();seek(at);
     return;
    }
    update(t);
    if(manual&&t>=length){held=!!book?.byAction();setPlaying(false);finishScene();return}
   }
   frame=requestAnimationFrame(loop);
  }
  const pauseGuide=()=>{mediaIntent++;if(demo)demo.pending=false;waiting=false;natural=false;audio.pause();setPlaying(false)};
  study=inspections.attach(stage,id,{
    pauseGuide,caption:step.caption,stopDevice:()=>legacy?.(),render:(t,drag)=>{clearDemo();model?.render(t,true,undefined,drag)},
    resumeGuide:()=>{current=-1;update(syncTime);refreshButton()}
  });
  if(hold)study.unavailable();
  pause=()=>{pauseGuide();study.pause()};
  function seek(t){
   if(!length)return;
   t=Math.min(length,Math.max(0,t));manualTime=t;
   queuedTime=t;natural=false;
   if(!manual&&audio.readyState&&Math.abs(audio.currentTime-t)>.0005)audio.currentTime=t;
   update(t);
   if(!playing)refreshButton();
  }
  function play(){
   if(!length||document.hidden||study?.active()||!alive)return;
   if(!manual&&!audio.readyState){waiting=true;refreshButton();return}
   waiting=false;
   if(held){held=false;seek(times[demo?.index??Math.max(0,current)]+.01);if(demo)model?.focusCue?.(demo.index)}
   else if((manual?manualTime:audio.currentTime)>=length-.05){
    const next=parts[parts.findIndex(s=>s.id===id)+1];
    if(next)return flow.cue(next.id,0,true);
    if(parts.length>1)return flow.cue(parts[0].id,0,true);
    seek(0);
   }
   legacy?.();audio.playbackRate=Number(speed.value);
   if(manual){setPlaying(true);return}
   const intent=++mediaIntent;
   audio.play().catch(e=>{
    if(!alive||intent!==mediaIntent||e.name==="AbortError")return;
    if(audio.error||demo&&e.name==='NotAllowedError'){waiting=true;fallback()}else{guided('.speaker').textContent="Playback paused";subtitle.textContent="Press Play to resume.";}
   });
  }
  function fallback(){
   if(!alive||manual)return;
   const retry=waiting||playing;waiting=false;manual=true;manualTime=syncTime;setPlaying(false);lockControls(false);update(syncTime);if(retry)play();
   guided('.speaker').textContent="Animation only";
   subtitle.textContent="The audio could not load. Read the captions or use the device voice below.";
  }
  audio.onplay=()=>{if(audio.paused)return;if(study?.active()||document.hidden||track.dragging())pauseGuide();else{natural=true;setPlaying(true)}};
  audio.onpause=()=>{if(audio.paused&&!manual)setPlaying(false)};
  audio.onended=()=>{
   if(!alive||!audio.ended||study.active()||!natural||track.dragging())return;
   if(landCue())return;
   natural=false;held=!!book?.byAction();setPlaying(false);update(length);
   finishScene();
  };
  // A timeupdate from the old media position must never undo a gesture or a cue hold.
  audio.ontimeupdate=()=>{if(playing&&!manual&&document.hidden)pauseGuide()};
  audio.onerror=()=>{if(!alive||manual)return;
   if(trackUrl){waiting=playing||waiting;queuedTime=syncTime;URL.revokeObjectURL(trackUrl);trackUrl=null;audio.src=voicePath+(location.protocol==="file:"?"":"?v=56")}
   else fallback()
  };
  run.onclick=()=>playing||waiting?pause():play();
  speed.onchange=()=>{audio.playbackRate=Number(speed.value);try{sessionStorage.setItem('altimaSpeed',speed.value)}catch{}};
  try{const saved=sessionStorage.getItem('altimaSpeed');if(['.8','1','1.15','1.3'].includes(saved))speed.value=saved}catch{}
  speed.addEventListener('change',()=>track.show(offset+syncTime,Number(speed.value)));
  guided('.replay').onclick=()=>{if(times){held=false;seek(times[Math.max(0,current)]+.01);play()}};
  function jump(i,playIt=false){
   clearDemo();model?.clearPick?.();
   if(!times)return;
   playIt=playIt||(playing&&book?.active()&&!book?.byAction());
   held=false;
   if(book?.active())pauseGuide();
   study.guide();seek(times[i]+.01);
   if(playIt)play()
  }
  function demonstrate(i){
   if(!flow.job&&!step.job)return jump(i);
   if(!alive||!times||!Number.isInteger(i)||i<0||i>4)return;
   pauseGuide();clearDemo();held=false;study.guide();model?.clearPick?.();
   demo={index:i,pending:true};
   stage.dataset.demoCue=String(i);
   seek(times[i]+.01);
   if(sceneReady||stage.classList.contains('static-view'))readyForCue();
  }
  book=lessons.setup(stage,step,{
   navigate:flow.to,resume:flow.resume,pause:()=>pause(),goto:demonstrate,stopVoice:()=>legacy?.(),resize:()=>model?.resize(),
   collapse:()=>{if(expanded){expanded=false;detailed()}}
  });
  if(flow.expanded&&(!hold||evidence.copy)){expanded=true;detailed()}
  many('[data-cue]').forEach(b=>b.onclick=()=>demonstrate(Number(b.dataset.cue)));
  actions.forEach((li,i)=>{
    const button=li.querySelector('button');
    if(button)button.onclick=()=>flow.resume(()=>step.job?demonstrate(i+1):jump(i+1,true));
  });
  session={book,expand:()=>{if(!expanded&&(!hold||evidence.copy)){expanded=true;detailed()}},remember:()=>({
    // Restore the check without firing a second audio-ended event.
    time:length?syncTime:queuedTime,held,reading:book?.readPosition(),
    view:model?.view()||place?.view,inspection:study.position()
   })};
  data.then(d=>{
   if(!alive)return;
   lineData=step.voice?.lines||evidence?.copy||d?.[0]?.[id]||[step.title,...step.actions,step.check];
   times=step.voice?.times||d?.[1]?.[id]||[0,5,13,21,29,36];length=times[5];
   jobTimeline(d);lockControls(false);
   audio.onloadedmetadata=()=>{if(alive&&!manual){
    if(queuedTime>0&&!track.dragging())seek(queuedTime);
    if(waiting&&!document.hidden&&!study?.active()&&!track.dragging())play();
    else{waiting=false;refreshButton()}
   }};
   one('.duration').textContent=fmt(length);
   held=!!place?.held&&!!book.byAction();
   manualTime=queuedTime=Math.max(0,Math.min(length,queuedTime));
   update(queuedTime);refreshButton();book.restoreReading(place?.reading);
   if(Number.isInteger(flow.demoCue))demonstrate(flow.demoCue);
   if(!d?.[1]?.[id])return fallback();
   if(flow.auto&&book.active()&&!study.active()&&!document.hidden)play();
   if(flow.auto&&(id==='look'||location.protocol==='file:')){
    audio.src=voicePath;return
   }
   const path=voicePath;
   // Keep this chapter seekable even if a static host does not support byte ranges.
   fetch(path,{signal:trackLoad.signal,cache:"no-cache"}).then(res=>{
     if(!res.ok)throw Error("Audio unavailable");
     return res.arrayBuffer()
   }).then(buf=>{
     if(!alive)return;
     trackUrl=URL.createObjectURL(new Blob([buf],{type:"audio/mp4"}));
     audio.src=trackUrl;
   }).catch(()=>{
     if(!alive)return;
     audio.src=path+(location.protocol==="file:"?"":"?v=56");
   });
  });
 }
 return {markup,launch,stop,pause:()=>pause(),session:()=>session};
})();
// Close-up artwork — v32
function bodyDetail(id,beat){
 const k='#080e1c',g='#68f6e0',a='#ffc077',w='#e6eff9',d='#73879d',s='url(#steel)',p='url(#poly)',v='url(#glass)',n='none',
 P=(path,f=n,c=d,t=2)=>`<path d="${path}" fill="${f}" stroke="${c}" stroke-width="${t}"/>`,
 L=(path,c=w,t=2)=>P(path,n,c,t),
 R=(x,y,b,h,r=4,f=p,c=d,t=2)=>`<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${r}" fill="${f}" stroke="${c}" stroke-width="${t}"/>`,
 C=(x,y,r,f=p,c=d,t=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${c}" stroke-width="${t}"/>`,
 G=(attr,q)=>`<g ${attr}>${q}</g>`,T=(x,y,q,z=1)=>G(`transform="translate(${x} ${y}) scale(${z})"`,q),
 M=(x,y,q)=>G(`data-move="${x} ${y}"`,q),A=(angle,x,y,q)=>G(`data-turn="${angle} ${x} ${y}"`,q),
 F=q=>G('data-fade="0 1"',q),N=(m,f)=>Array.from({length:m},(_,i)=>f(i)).join(''),
 mark=(x,y,z=1,c=g)=>T(x,y,L('M-22-11V-21H-12M12-21H22V-11M22 11V21H12M-12 21H-22V11',c,3.5),z),
 scan=(x,y,h,dx)=>M(dx,0,R(x-6,y,12,h,4,'#68f6e022',n)+L(`M${x} ${y}v${h}`,g,3)),
 lens=(x,y,z=1)=>T(x,y,C(0,0,20,k,w)+C(0,0,15,v,d,3)+C(0,0,8,k,g,1.5)+C(-5,-6,3,w,n),z),
 dot=(x,y)=>C(x,y,5,s,k,1.5),
 plug=T(0,0,R(-44,-8,29,16,3,p)+N(4,i=>L('M'+(-40+6*i)+' -7v14',k,3))+R(-17,-15,43,30,5,p,w)+R(-9,-19,23,9,3,s,d)+R(22,-12,16,24,2,s,w)+L('M25-6h11M25 0h11M25 6h11',k,3)),
 ruler=R(22,119,276,23,3,s,w)+N(28,i=>L('M'+(25+10*i)+' 120v'+(i%5?8:15),k,2)),
 bracket=P('M-47-14H47V2H14V13H-14V2H-47Z',s,w)+C(-36,-6,4,k,d)+C(36,-6,4,k,d)+R(-16,7,32,24,5,p)+lens(0,19,.58),
 grille=P('M9 28Q160 17 311 28L258 135Q160 146 62 135Z',k,d,3)+
 N(7,i=>T(30+6*i,38+13*i,L('M0 0'+('h17l4 4h20l4-4').repeat(5)+'h24',d,3),1-i*.044))+
 L('M12 31L64 133M308 31L256 133',w,5)+L('M66 134H254',d,3)+C(160,54,27,p,w,4)+R(129,47,62,14,3,s,w)+
 R(110,88,100,43,3,w,d)+dot(124,95)+dot(196,95),
 plate=P('M10 28Q160 7 310 28L282 128Q160 149 38 128Z',p,d)+R(54,32,212,36,10,k,d)+
 R(69,46,34,11,3,s,w)+R(217,46,34,11,3,s,w)+lens(147,50,.72)+R(172,43,28,14,4,p,w)+
 R(97,75,126,57,5,w,d)+dot(118,84)+dot(202,84)+L('M13 39L49 54M307 39L271 54','#ff937c',7),
 lid=P('M23 42Q31 15 70 15H250Q289 15 297 42L278 115H42Z',p,d)+
 P('M39 43Q41 27 72 27H248Q279 27 281 43L268 103H52Z',k,d)+
 L('M62 87V148M258 87V148',d,10)+L('M59 87V148M255 87V148',w)+
 R(141,12,38,22,5,s,w)+R(153,10,14,15,3,k,d)+L('M95 52l-9 9m-6-4 12 12',g,5)+
 L('M77 87H243M44 46H78M242 46H276',d),
 hinge=L('M30 133H133L160 114H292',d,9)+L('M30 129H133L160 110H292',w)+
 P('M87 135V94H146V135Z',p,d)+L('M112 112C62 84 92 30 153 38H230',k,24)+L('M112 112C62 84 92 30 153 38H230',d,18)+L('M112 108C67 80 96 26 151 33H229',w,3)+C(112,111,14,s,k)+C(112,111,6,k,w),
 door=P('M20 16H153Q218 21 297 64L281 142H28Z',p,d)+P('M32 24H152Q218 31 269 62H35Z',v,w)+
 L('M35 68H282M49 123H219L257 107',d,3)+L('M45 83H199L220 74H244',w,4)+
 P('M38 105L145 99L216 90L230 101L161 116H41Z',k,d)+N(4,i=>R(159+13*i,99-i*1.7,10,8,2,s,d,1)),
 sleeve=R(13,13,31,133,6,p,d)+R(276,13,31,133,6,p,d)+R(43,58,234,47,13,k,d)+
 N(11,i=>T(73+16*i,81,R(0,-30,15,60,7,p,k)+L('M4-21v42',d,2)))+
 [47,253].map(x=>R(x,41,19,79,9,k,w)+L('M'+(x+6)+' 49v61',d,3)).join(''),
 mirror=P('M-85 13Q-103-31-56-45Q-10-56 58-22Q76-9 71 26L53 43H-45Q-73 40-85 13Z',p,d,3)+
 P('M-79 10Q-93-24-52-37Q0-45 55-16Q66-5 61 23L48 32H-43Q-68 30-79 10Z',v,w)+
 L('M-55-21Q-29-32 9-24',w,3)+P('M55 37L87 40L106 15L121 20V57H70L42 44Z',p,d)+L('M65 41L87 44L105 22',w),
 display=R(19,17,282,126,14,p,w)+R(31,26,258,108,6,k,d)+C(25,80,2,g,n);
 let q='';
 switch(id){
 case 'length':
  if(beat===1)q=ruler+N(4,i=>T(32,24+22*i,L('M0 0H56C92-16 91 17 128 0H'+(165+i*24),i===2?w:d,4)+C(0,0,5,s,k)))+M(205,0,L('M61 10V112',g,3)+P('M55 106L61 116L67 106Z',g,n));
  if(beat===2)q=ruler+L('M29 34H283',w,3)+L('M29 74H198',k,14)+L('M29 70H198',d,3)+T(237,74,plug)+M(-37,0,L('M311 19V113',g,3))+F(L('M276 22V109',a,3));
  if(beat===3)q=L('M17 79H115',d,11)+T(139,79,plug,1.4)+R(46,64,27,31,4,s,w)+L('M51 67V91M62 67V91',g,4)+M(-63,0,P('M228 51H275Q286 51 286 62V96Q286 107 275 107H228Z','#68f6e038',g,3)+L('M238 52V106',g,4));
  break;
 case 'front':
  if(beat===1)q=grille+A(82,160,54,L('M112 54A48 48 0 0 1 160 6M208 54A48 48 0 0 1 160 102',a,5))+F(mark(160,54,1.5,a));
  if(beat===2)q=T(0,33,grille,.56)+T(251,69,bracket,1.08)+L('M183 26V132',d)+M(0,38,L('M191 30H303',g,3))+F(mark(90,63,1,a));
  if(beat===3)q=R(20,22,152,116,7,p)+N(12,i=>L('M'+(32+i*12)+' 31v98',d))+C(97,80,52,k,w)+N(6,i=>G('transform="rotate('+i*60+' 97 80)"',P('M98 69Q88 51 104 35L123 45Q109 57 108 75Z',s,d)))+C(97,80,13,p,w)+N(3,i=>M(37,0,L('M186 '+(48+31*i)+'h59l-10-8m10 8-10 8',g,4)))+F(mark(97,80,2.8,a));
  break;
 case 'rear':
  if(beat===1)q=plate+M(148,0,mark(85,51,.85))+F(C(147,50,19,n,g,3));
  if(beat===2)q=lid+M(129,0,mark(92,86,.75))+F(L('M70 96H249',g,3));
  if(beat===3)q=hinge+L('M112 18A93 93 0 0 1 205 111',a,3)+A(78,112,111,C(112,18,7,g,k))+F(mark(112,111,1.25,a));
  break;
 case 'door':
  if(beat===1)q=door+M(0,25,L('M43 31H146',g,4)+P('M16 25L26 31L16 37Z',g,n))+F(L('M36 64H267',a,3));
  if(beat===2)q=T(0,32,door,.57)+R(193,16,103,128,5,k,w)+L('M209 33H278M209 42H260M209 125H278',d,3)+R(220,61,45,40,7,p,w)+C(241,81,12,v,a)+L('M265 77H282V108',a,4)+M(38,0,mark(206,82,1.3,a));
  if(beat===3)q=R(21,22,278,116,12,p,d)+P('M121 73L153 37H271L249 77H134Z',k,w)+P('M40 62H157L225 50L213 67L158 75H40Z',s,w)+R(56,92,117,32,9,k,d)+N(4,i=>R(185+22*i,96,16,17,3,s,d))+M(-90,54,mark(206,53,.94));
  break;
 case 'boot':
  if(beat===1)q=sleeve+scan(53,34,94,211);
  // Compare the outside of the housing with the service drawing. No pin face or passage is established.
  if(beat===2)q=T(0,37,sleeve,.53)+P('M184 14H274L303 43V145H184Z',k,w)+P('M274 14V43H303Z',p,d)+L('M197 31H256M197 40H238M197 128H286',d,3)+L('M192 84H294',d,10)+R(207,57,72,54,8,p,w)+R(237,57,12,54,3,s,k)+L('M215 66H229M257 66H271',w,2)+M(0,48,L('M196 57H288',a,3));
  if(beat===3)q=sleeve+L('M42 29H119L154 19H279M42 132H279',d,8)+C(151,23,11,p,w)+A(42,151,23,L('M190 14A40 40 0 0 1 178 52',a,4))+F(R(43,35,27,92,10,n,g,3)+R(249,35,27,92,10,n,g,3));
  break;
 case 'mirror':
  if(beat===1)q=T(135,70,mirror,1.2)+M(147,15,mark(87,110,.99))+F(L('M72 122L169 125',a,3));
  if(beat===2)q=T(135,72,mirror,1.17)+A(-22,138,72,L('M46 95Q84 143 187 130',a,4))+F(mark(241,122,1,a));
  if(beat===3)q=T(82,69,mirror,.76)+P('M183 30Q244 46 293 109H182Z',p,w)+L('M179 25V129H292',d,6)+R(204,70,31,14,6,a,k)+M(56,-25,mark(163,102,.87))+F(L('M176 31V123',a,3));
  break;
 case 'fix':
  if(beat===1)q=R(190,35,111,90,10,p,w)+R(201,46,89,68,4,v)+N(4,i=>T(51+i%2*75,35+68*Math.floor(i/2),bracket,.65))+M(0,67,L('M18 31H157',g,3))+F(mark(244,81,1.28));
  // Compare the rolled cloth with its drawing without suggesting a target pattern or app match.
  if(beat===2)q=P('M29 58H131L154 117H37Z',w,d)+L('M39 86L47 109H141',d,2)+P('M31 36H130V86H31C6 86 6 36 31 36Z',s,w)+L('M24 47H119M24 76H119',d,2)+C(130,61,25,p,w,3)+L('M134 79A18 18 0 1 1 147 60Q147 74 131 74Q118 74 118 61Q118 51 129 51Q139 51 139 60Q139 67 130 65',w,3)+P('M177 15H271L301 45V145H177Z',k,w)+P('M271 15V45H301Z',p,d)+L('M191 31H254M191 40H231',d,3)+R(194,57,88,45,2,p,w)+L('M194 111V124M282 111V124M194 117H282M201 112L194 117L201 122M275 112L282 117L275 122',a,2)+M(161,0,mark(56,61,.8));
  if(beat===3)q=display+N(4,i=>T(42+i%2*120,32+50*Math.floor(i/2),R(0,0,115,45,4,v,d)+L('M16 39L41 10H73L97 39',w)+L('M30 24H83',g)))+M(120,50,R(42,32,115,45,4,n,g,4));
  break;
 case 'permanent':
  if(beat===1)q=T(6,39,grille,.47)+T(165,39,plate,.47)+L('M160 24V136',d)+M(152,-2,mark(82,64,.92,a))+F(R(209,72,64,32,4,n,g,3));
  if(beat===2)q=T(70,70,mirror,.69)+G('transform="translate(320 0) scale(-1 1)"',T(70,70,mirror,.69))+N(2,i=>T(70+i*180,70,A(i?-20:20,0,0,L('M-46 41Q-6 66 46 41',a,4))))+F(L('M139 98L148 122H172L181 98',d,3));
  if(beat===3)q=T(80,67,bracket,1.2)+R(164,22,136,116,6,k,w)+L('M177 39H269M177 48H250',d,3)+T(233,88,bracket,1.06)+M(151,0,mark(82,72,1.48))+F(C(233,108,19,n,g,3));
  break;
 case 'close':
  if(beat===1)q=R(65,4,190,86,6,k,w)+R(71,9,178,76,3,'url(#glass)')+P('M72 10H170L120 84H72Z','#ffffff0f',n)+R(22,94,276,50,9,k,w)+N(4,i=>L('M37 '+(102+i*11)+'h95m56 0h95',d,4))+P('M160 102L146 128H174Z',n,'#ff9276',4)+M(201,0,mark(60,118,1.08))+F(C(160,118,22,n,a));
  if(beat===2)q=door+F(L('M30 69V134H273L288 68',g,3))+M(-65,24,mark(229,78,.81,a));
  if(beat===3)q=T(6,29,lid,.68)+T(190,47,hinge,.4)+M(131,49,mark(105,46,.92))+F(C(73,69,15,n,g,3));
  break;
 }
 return G('stroke-linejoin="round" stroke-linecap="round"',q);
}

function cabinDetail(id,beat){
 const S='url(#steel)',P='url(#poly)',G='url(#glass)',I='#080e1c',L='#c4d1e2',A='#68f6e0',Y='#ffc077',N='none';
 const path=(d,f=N,s=L,w=2)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
 const box=(x,y,w,h,r=4,f=P,s=L,b=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${b}"/>`;
 const disc=(x,y,r,f=P,s=L,w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
 const at=(x,y,s,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
 const anim=(k,d,s)=>`<g data-${k}="${d}">${s}</g>`;
 const move=(d,s)=>anim('move',d,s),fade=(s,v='0 1')=>anim('fade',v,s);
 const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const pair=s=>s+'<g transform="translate(320 0) scale(-1 1)">'+s+'</g>';
 const knob=disc(0,0,12,S)+disc(0,0,9,I,'#68788b')+path('M-5 -6Q0 -9 6 -5',N,L,1);
 const radio=path('M100 5H220Q226 5 226 12L231 77Q231 82 224 84L217 91H103L96 84Q89 82 89 77L94 12Q94 5 100 5Z',P)+box(111,11,98,62,2,G,I,2)+path('M114 68V14H187L135 68Z','#abcad420',N)+pair(at(101,64,knob,.68))+many(7,i=>box(108+i*15,78,14,8,2,I,'#657084',1));
 const air=(x,y,c)=>at(x,y,disc(-5,-7,2,c,c)+disc(6,-1,4,c,c)+path('M-6 -1L-4 5H2L4 9M-10 -2L-8 7',N,c,3));
 const vents=path('M74 94H246L231 119Q227 123 220 123H100Q93 123 89 119Z',I)+pair(path('M82 100H143M86 108H144M92 116H144',N,'#7a8899')+box(100,105,26,6,3,S))+
 path('M144 95H176L173 122H147Z',S)+box(148,96,24,11,1,I,N)+at(160,101,air(0,0,Y),.42)+box(149,108,22,12,1,P,N)+path('M155 117L160 109L165 117Z',N,'#ff665b',2.5);
 const climate=box(70,128,180,29,14,I)+pair(at(86,142,knob))+many(5,i=>box(105+i*22,132,20,9,2,P,'#677485',1)+box(105+i*22,144,20,8,2,P,'#677485',1));
 const dash=radio+vents+climate;
 const view=box(0,0,134,84,9,I)+box(6,6,122,72,4,G,'#64778a')+
 path('M7 41L27 27L52 40L76 20L96 36L112 29L127 40V51H7Z','#597887',N)+path('M7 50H127V77H7Z','#334455',N)+path('M7 51H127M49 54L29 76M85 54L105 76',N,L,3);
 const lens=disc(0,0,28,P)+disc(0,0,22,I,'#758699',3)+disc(0,0,16,G,'#afbcca')+disc(0,0,10,I,N)+disc(-5,-6,4,'#c3fff7',N)+path('M2 12Q10 11 12 3',N,A,2.5);
 const ports=box(0,0,112,48,7,I)+box(9,17,28,15,7,P,L,3)+box(45,14,34,21,2,I,L,3)+box(49,17,26,6,1,S,N)+disc(95,24,7,I,L,3);
 const portLead=box(-12,0,24,18,3,S)+box(-17,15,34,26,6,P)+path('M0 40v14q0 12 20 12h28',N,'#667787',8);
 const door=path('M27 77L61 35Q70 26 90 26H146L154 77V134L24 139Z',P)+path('M40 75L68 39Q73 34 85 34H139L142 75Z',I)+box(104,84,32,8,4,S)+path('M31 124L145 118M30 81H149',N,'#8597a9')+path('M37 67Q11 61 11 78L38 81Z',P);
 const glass=path('M43 73L69 41Q75 35 87 35H137L140 73Z',G,A)+path('M73 68L96 39M94 68L114 39',N,'#91aabd',3);
 const paper=box(0,0,145,90,2,'#dce5ed',L)+path('M5 5H140V85H5Z',N,'#586870')+'<path d="M72 3V87" stroke="#607381" stroke-width="2" stroke-dasharray="4 4"/>';
 const ticks=many(11,i=>path('M'+(i*5)+' 0v'+(i%5?5:11),N,I,1.75));
 const car=path('M73 80Q73 51 100 48H224Q244 48 247 80Q244 112 224 112H100Q73 109 73 80Z',P)+path('M123 56H205Q217 80 205 104H123Q113 80 123 56Z',G)+box(147,57,39,46,7,P)+path('M134 46V41M134 114V119',N,S,8)+path('M79 68L85 57L95 54M79 92L85 103L95 106',N,L,3);
 const screen=(lit=true)=>box(0,0,142,88,7,P)+box(5,5,132,78,3,lit?G:I,I);
 const doc=box(0,0,76,101,5,'#cfdbe5')+box(15,-4,46,11,3,P)+many(4,i=>box(10,18+i*20,10,10,1,N,I)+path('M27 '+(23+i*20)+'h38',N,'#516073',3));
 const lock=path('M-15 3V-9A15 15 0 0 1 15 -9V3',N,L,7)+box(-24,0,48,36,6,P,Y,3)+disc(0,14,5,Y,N)+path('M0 17v8',N,Y,4);
 const feed=i=>at(17+(i%2)*148,5+Math.floor(i/2)*77,view,.82);
 const timer=disc(0,0,48,I)+many(17,i=>`<path transform="rotate(${-132+i*16.5})" d="M0 -40v${i%4?5:9}" stroke="${L}" stroke-width="2.5"/>`)+path('M-26 21L0 0',N,L,3)+disc(0,0,5,P);
 const pedal=box(0,0,103,54,9,P,L,3)+many(9,i=>path('M'+(10+i*10)+' 9v36',N,'#77879c',4));
 const active=beat===1,next=beat===2;
 switch(id){
 case 'look':
  if(active)return at(-99,2,radio,1.62)+pair(move('22 0',disc(43,106,20,N,A,4)));
  if(next)return at(-110,-132,vents+climate,1.69)+pair(move('0 -21',path('M60 72h42',N,A,5)))+fade(box(134,27,52,24,4,N,Y,3));
  return at(30,13,dash,.81)+pair(move('19 0',path('M46 5H15V35M15 125V155H46',N,A,5)))+fade(disc(160,75,29,N,A,3));
 case 'baseline':
 case 'function':
  if(active){
   const lamps=at(68,76,timer,1.13)+fade(at(68,52,air(0,0,'#ff665b'),1.1),'1 0')+at(65,-27,vents)+box(212,68,26,13,4,N,Y,2)+path('M229 60V37L244 25',N,Y)+at(264,26,air(0,0,Y),1.31);
   if(id==='baseline')return lamps+at(185,129,path('M-16 -14Q-11 -20 -6 -11L-2 5H20Q28 6 25 14H-7Z',P,L,2)+box(-20,-24,13,10,4,S))+at(246,110,screen(false),.42)+fade(at(246,110,screen(),.42),'1 0');
   return lamps+at(219,126,path('M-26 -8H-15L1 -19V19L-15 8H-26Z',S)+fade(path('M10 -8Q17 0 10 8M18 -14Q32 0 18 14',N,A,3)));
  }
  if(next)return at(174,22,ports,1.15)+move(id==='function'?'0 27':'0 -18',at(245,id==='function'?64:84,portLead))+
   disc(84,81,56,I,S,9)+disc(84,81,20,P)+box(36,63,27,36,6,P)+box(108,69,24,23,6,P)+path('M37 81H62M53 64V98M110 80H130',N,'#77879c',1.5)+path('M39 72h10M44 67v10M39 90h10',N,A,3)+fade(path('M76 47Q85 42 94 47M70 39Q85 30 100 39',N,A,3));
  if(id==='baseline')return door+move('0 -30',at(0,30,glass))+path('M27 76H154V134L24 139Z',P)+box(104,84,32,8,4,S)+path('M31 124L145 118',N,'#8597a9')+at(164,44,view)+fade(box(164,44,134,84,7,N,A,3));
  return at(-53,0,car,.91)+anim('turn','46 67 101',path('M67 101H107',N,A,6))+at(180,33,screen(false),.92)+fade(at(180,33,screen(),.92),'1 0');
 case 'plan':
  if(active)return car+anim('turn','44 130 111',path('M130 111H179',N,A,6))+anim('turn','-44 130 49',path('M130 49H179',N,A,6))+fade(pair(path('M65 40Q39 79 65 120',N,A,4)));
  if(next)return car+path('M35 39H137M35 121H137',N,Y,3)+box(15,24,31,26,6,P)+move('0 55',box(23,51,15,16,1,S)+path('M19 67H42',N,A,4))+fade(path('M30 50V120',N,A,7)+many(7,i=>path('M25 '+(54+i*10)+'h5',N,I,1.5)));
  return car+pair(move('12 0',path('M47 30H22V130H47',N,A,5)))+fade(path('M85 14H235M85 146H235',N,A,5));
 case 'size':
  if(active)return pair(move('21 0',box(33,18,106,124,2,'#f3f6f8',L)+path('M51 50H122V121H51Z',N,'#7d8a96')+'<path d="M135 20V139" stroke="#55717e" stroke-dasharray="5 4" stroke-width="2"/>'+path('M59 39V33H109V39',N,I,3)))+fade(pair(box(72,8,66,20,2,S)+at(80,8,ticks)));
  if(next)return dash+move('0 -34',at(80,36,paper,1.10));
  return dash+move('0 -101',at(80,2,paper,1.10))+fade(pair(box(96,102,34,12,5,N,A,3))+box(147,106,26,18,4,N,Y,3));
 case 'layout':
  if(active)return at(219,30,doc)+at(19,10,screen())+box(31,112,115,34,3,P)+many(7,i=>path('M'+(40+7*i)+' 121v16',N,I,3))+path('M147 128Q189 141 189 106T161 73',N,'#798698',5)+move('0 44',path('M208 51H229',N,A,6)+disc(234,51,5,I,A,3));
  if(next)return many(4,i=>at(49+i*74,59,box(-31,-31,62,62,13,P)+lens))+
   move('216 0',path('M23 102H73L68 108H28Z',A,A))+fade(path('M25 123V132H295V123',N,A,3));
  return at(19,26,doc)+move('0 -15',at(45,66,box(0,0,99,78,3,'#dce6ed',L)+many(12,i=>box(6+(i%4)*22,6+Math.floor(i/4)*22,22,22,0,(i+Math.floor(i/4))%2?I:L,N))))+
   at(188,51,portLead)+disc(255,47,15,S)+disc(255,47,9,I)+disc(255,47,2,L)+path('M255 63V109Q255 126 269 126T285 108',N,'#8d9eb0',4)+box(276,73,18,35,9,P)+many(4,i=>path('M280 '+(81+i*5)+'h10',N,L));
 case 'activation':
  if(active)return at(29,13,screen(),1.52)+at(136,79,lens,1.28)+
   anim('turn','165 136 79',path('M86 79A50 50 0 0 1 181 57L184 44M181 57L168 56',N,A,5))+
   at(224,83,path('M-21 -17Q0 -36 21 -17M-13 -7Q0 -18 13 -7',N,A,5)+disc(0,3,4,A,N));
  if(next)return at(22,39,screen(false))+fade(at(22,39,screen()),'1 0')+
   at(202,24,doc)+move('0 -22',at(238,108,lock,1.04));
  return many(4,feed)+move('0 77',box(15,3,114,73,7,N,A,4))+at(146,71,lock,.57);
 case 'lens':
  if(active)return at(81,80,lens,1.72)+path('M33 139H129',N,'#7b8b99',5)+
   many(3,i=>at(278,30+i*50,lens,.69))+move('-111 0',box(150,26,84,108,5,P,A,4)+path('M164 43H202L220 62',N,'#8393a5',3));
  if(next)return many(4,feed)+fade(box(22,10,100,58,4,I,N),'1 0')+box(15,3,114,73,7,N,A,3);
  return at(57,81,lens,1.37)+at(167,38,view)+move('35 0',box(70,52,49,62,3,L,A)+path('M77 63H110L77 95Z',I,N)+disc(107,102,4,I,N)+box(190,62,24,31,2,L,A)+path('M193 68H210L193 84Z',I,N)+disc(208,87,2,I,N));
 case 'reverse':
  if(active)return path('M10 131H162',N,L,3)+disc(86,77,53,I,'#738497',4)+disc(86,77,39,S)+disc(86,77,32,I)+many(5,i=>`<g transform="rotate(${i*72} 86 77)">${path('M80 75L73 48L81 45L92 75L86 55L97 45L91 78Z',S,L,1)}</g>`)+disc(86,77,10,P)+path('M25 131L34 104L54 131ZM118 131L138 104L147 131Z',P,Y,3)+move('0 44',box(214,6,47,76,8,I)+box(218,13,39,58,4,G)+disc(237,77,1,L))+path('M181 70L206 70Q231 95 268 70H292L286 142H187Z',P,L,3)+path('M194 129H278',N,'#8597a9');
  if(next)return path('M71 7V68',N,'#747f8c',12)+move('0 14',at(21,33,pedal)+path('M36 48Q36 17 66 17Q85 17 88 46L104 114Q108 138 77 138L55 130Z',P,A,3)+path('M42 42L78 35M46 54L82 47M50 66L86 59',N,L,3))+
   at(155,34,screen(false))+fade(at(159,36,view));
  return at(53,13,screen(false),1.5)+fade(path('M147 93V49L191 40V82',N,L,6)+disc(136,96,10,S)+disc(181,86,10,S),'1 0')+fade(at(59,16,view,1.5));
 }
 return '';
}

function checkDetail(id,beat){
 const a='#ffc077',t='#68f6e0',k='#080e1c',s='#d5dfed',b='#52667b',m='url(#steel)',p='url(#poly)',v='url(#glass)',n='none';
 const path=(d,f=n,o=n,w=2)=>`<path d="${d}" fill="${f}" stroke="${o}" stroke-width="${w}"/>`,
 line=(d,o=s,w=2)=>path(d,n,o,w),
 rect=(x,y,w,h,r,f,o=n,z=1.6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${o}" stroke-width="${z}"/>`,
 dot=(x,y,r,f,o=n,w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${o}" stroke-width="${w}"/>`,
 at=(x,y,h,z=1)=>`<g transform="translate(${x} ${y}) scale(${z})">${h}</g>`,
 move=(x,y,h)=>`<g data-move="${x} ${y}">${h}</g>`,
 fade=h=>`<g data-fade="0 1">${h}</g>`,
 turn=(deg,x,y,h)=>`<g data-turn="${deg} ${x} ${y}">${h}</g>`,
 rep=(q,fn)=>Array.from({length:q},(_,i)=>fn(i)).join(''),
 warn=(x,y,z=1)=>at(x,y,path('M-23 17L-3 -19Q0 -24 3 -19L23 17Q24 20 20 20H-20Q-24 20 -23 17Z',k,a,3)+line('M0 -7V5',a,4)+dot(0,12,2.6,a),z),
 search=(x,y,dx,dy,z=1)=>move(dx,dy,at(x,y,line('M15 16L36 37',k,14)+line('M15 16L36 37',m,9)+dot(0,0,26,'#68f6e021',k,7)+dot(0,0,26,n,t,4)+line('M-17 -6Q-14 -15 -5 -17',s,3),z)),
 panel=(x,y,h,z=1)=>at(x,y,rect(-68,-50,136,103,10,p,s)+rect(-63,-45,126,92,7,k)+rect(-58,-40,116,80,4,v,b)+dot(0,49,1.3,t)+h,z),
 doc=(x,y,h,z=1)=>at(x,y,rect(-49,-58,100,122,7,p,b)+rect(-44,-53,88,111,3,'#c5d4df',s)+rect(-22,-60,44,13,3,m,k)+rect(-12,-58,24,6,3,k)+line('M-33 -36H17M-33 -29H30M-33 49H17',b,3)+h,z),
 rows=(x,y,count=3)=>at(x,y,rep(count,i=>at(0,19*i,rect(0,0,10,10,1,n,b,2)+line('M17 2H59M17 9H44',b,3)))),
 lens=(x,y,z=1)=>at(x,y,dot(0,0,33,p,s)+dot(0,0,27,k,b,3)+dot(0,0,21,v,m,3)+dot(0,0,14,'#133447',k,2)+dot(0,0,9,k,b)+dot(-6,-8,5,'#c9f6ff')+dot(7,6,2,t)+line('M-19 15Q-7 27 10 21',b,2),z),
 tire=(x,y,z=1)=>at(x,y,dot(0,0,35,k,b,3)+dot(0,0,30,n,'#2a3745')+dot(0,0,25,p,s)+rep(5,i=>`<g transform="rotate(${72*i})">${path('M-3 -5L-11 -16L-9 -22Q-3 -25 5 -23L8 -18L4 -21H-6L-7 -17L0 -4Z',m)}</g>`)+dot(0,0,6,k,s),z),
 car=(x,y,z=1)=>at(x,y,path('M-95 13L-93 -2Q-91 -11 -47 -15L-18 -31Q-4 -38 34 -32L67 -17L91 -14Q98 -11 95 11L83 16H-84Z',p,s)+path('M-39 -15L-13 -30Q5 -34 33 -29L57 -17L41 -13L-40 -10Z',v,b)+line('M6 -31L1 -12M38 -27L39 -14',k,4)+line('M-41 -9L41 -12L54 -17M-31 11H35',m,2)+line('M-89 -4L-78 -5L-72 -8',s,3)+line('M80 -10L94 -7','#ef5960',3)+tire(-57,13,.55)+tire(58,13,.55),z),
 swatch=(x,y,z=1)=>at(x,y,rect(-46,-29,92,58,2,s,b)+path('M-46 -29H-14V-3H-46ZM-14 -3H18V29H-14ZM18 -29H46V-3H18Z',k)+line('M-42 23H-26M-34 16V23',b,2),z),
 rear=path('M-57 3L-30 -9H28L57 3V39H-57Z','#495969')+line('M-55 -12H55M-39 -22V-5M36 -22V-5',b,3)+line('M-40 12L-56 28M40 12L56 28',s,3)+path('M-11 25L-3 -9H3L11 25Z','#ee9137')+path('M-6 3H6L8 10H-8Z',s)+rect(-15,24,30,5,2,k),
 angle=(x,y,z=1)=>at(x,y,line('M-42 -14V-27H-29M29 -27H42V-14M42 14V27H29M-29 27H-42V14',t,3),z),
 clocks=(x,y)=>at(x,y,rep(2,i=>at(i*49,0,dot(0,0,21,k,m,3)+line('M0 -17V-14M0 14V17M-17 0H-14M14 0H17',s)+line('M0 0L-7 6',s,3)+turn(54,0,0,line('M0 0V-12',t,3))+dot(0,0,2,s)))),
 glow=(x,y,r)=>fade(dot(x,y,r,'#68f6e018',t,3)),
 lamp=(x,y)=>at(x,y,rect(-15,-15,30,30,6,k,b)+line('M-10 8L0 -10L10 8Z','#ff6267',3)+fade(path('M-5 5L0 -4L5 5Z','#ff6267'))),
 bars=(x,y)=>at(x,y,rep(3,i=>at(0,i*18,line('M0 0H69',b,4)+dot([18,56,35][i],0,5,m,t)))),
 mirror=(x,y,z=1)=>at(x,y,path('M-36 16L-28 12Q-36 -12 -26 -20Q-14 -26 19 -19Q38 -15 28 11Q24 20 -20 18L-35 26Z',p,m,3)+path('M-23 11Q-29 -12 -20 -16Q-3 -20 21 -12Q29 -7 21 9Q13 14 -23 11Z',v,b)+line('M-17 1L-7 -11M-8 3L-1 -5',s,2),z),
 plug=(x,y,z=1)=>at(x,y,path('M-38 -18H-4V18H-38Q-46 18 -46 9V-9Q-46 -18 -38 -18Z',p,b)+rect(-5,-14,32,28,2,m,b)+rect(3,-8,8,5,1,k)+rect(3,4,8,5,1,k)+path('M-46 -8H-62V8H-46Z',k,b)+line('M-35 -11V11M-29 -11V11',b,3),z);
 let h='';
 switch(id+beat){
 case 'space1':
  h=line('M17 114H303',b,4)+car(158,77,1.07)+rect(104,121,112,22,6,m,b)+rect(127,124,66,16,6,'#173e43')+line('M149 123V141M171 123V141',s)+move(21,0,dot(139,132,6,t))+dot(42,37,11,a)+rep(8,i=>`<g transform="rotate(${45*i} 42 37)">${line('M42 18V11',a,3)}</g>`)+fade(line('M23 78V99H45M273 99H295V78',t,4));break;
 case 'space2':
  h=tire(72,83,1.53)+doc(237,78,rows(-31,-16))+search(77,74,93,5,.96);break;
 case 'space3':
  h=panel(94,79,bars(-35,-19),1.18)+doc(249,79,swatch(0,10,.78))+search(214,70,-90,14);break;
 case 'mats1':
  h=swatch(91,79,1.45)+path('M24 37V63L51 37Z',b)+path('M51 37V63H24Z',m,s)+doc(242,77,swatch(0,9,.8))+search(81,69,121,7);break;
 case 'mats2':
  h=panel(86,78,swatch(0,0)+angle(0,0,1.19))+doc(239,78,swatch(0,7,.8))+search(57,94,157,6,.88);break;
 case 'mats3':
  h=panel(127,80,swatch(0,0,1.17)+path('M-28 -34L-4 34H10L-9 -34Z','#4a556fcc')+line('M-28 -34L-4 34',a,3),1.4)+lens(269,65)+move(-26,9,warn(235,110,.98));break;
 case 'dimensions1':
  h=panel(156,79,line('M-40 -25V25M40 -25V25M-39 0H39',s,3)+line('M-29 -9L-39 0L-29 9M29 -9L39 0L29 9',t,3),1.36)+search(101,80,110,0);break;
 case 'dimensions2':
  h=car(102,58,.84)+rect(19,100,168,26,4,m,b)+rep(16,i=>line('M'+(26+i*10)+' 101v'+(i%5?8:17),k,2))+doc(252,78,rows(-32,-13))+search(70,103,70,-4,.89);break;
 case 'dimensions3':
  h=doc(85,78,rows(-31,-15))+doc(235,78,rows(-31,-15))+move(0,38,rect(48,57,76,21,4,'#68f6e044','#117e78',3)+rect(198,57,76,21,4,'#68f6e044','#117e78',3)+line('M141 64H179M141 73H179',t,4));break;
 case 'corners1':
  h=mirror(71,76,1.55)+panel(221,78,path('M-57 0L-17 -16L57 -9V39H-57Z',b)+line('M-57 24L23 -8',s,4)+path('M-57 -34L-37 -40Q-18 -22 -27 39H-57Z',p,m))+search(85,72,111,12,.96);break;
 case 'corners2':
  h=doc(77,76,swatch(0,8,.79))+panel(225,79,swatch(0,0,1.18))+search(105,77,127,1,1.14);break;
 case 'corners3':
  h=panel(98,80,swatch(0,0,1.19)+path('M-57 -39H10Q-20 -20 -10 14L-57 26Z','#080e1ce6')+warn(-23,-10,.76),1.18)+lens(238,79,1.28)+search(147,66,95,16,1.14);break;
 case 'seams1':
 case 'seams2':
 case 'seams3':{
  const split=beat==1?0:15;
  const view=rect(-55,-36,55,72,2,'#344355')+rect(0,-36,55,72,2,'#455565')+line('M-55 -8H0M0 '+(split-8)+'H55',s,8)+line('M0 -37V37',t,2)+line('M-40 27L-27 17M40 -29L27 -19',b,2);
  h=beat==3?panel(88,80,view)+doc(240,78,rows(-31,-14))+search(98,79,127,7):panel(150,80,view,1.36)+search(91,74,96,0,1.07)+(split?fade(warn(267,51)):fade(line('M38 136H263',t,4)));
  break;
 }
 case 'mounted1':{
  const corner=path('M9 30Q63 49 94 106V133H9Z',v,b)+mirror(39,68,.74)+path('M57 65Q83 81 94 107V115H57Z',p,s)+line('M9 115H94V131H9',m,4)+rect(63,94,21,10,5,k,b)+fade(rect(65,96,17,6,3,a)+line('M65 88L62 84M73 87V81M81 88L84 84',a,2));
  h=corner+'<g transform="translate(320 0) scale(-1 1)">'+corner+'</g>'+path('M103 109Q102 29 160 29Q219 29 217 109Z',p,b)+dot(160,77,37,k,m,3)+line('M133 83A28 28 0 1 1 187 83',s,4)+turn(65,160,77,line('M160 77L136 70',t,3))+dot(160,77,5,m)+fade(dot(162,96,4,a));break;
 }
 case 'mounted2':{
  const front=path('M-57 1H57V39H-57Z','#405268')+line('M-50 32L-23 0M50 32L23 0M-50 15H50',s,5)+path('M-57 39Q0 20 57 39Z',p,b);
  const side=path('M-57 -39H57V39H-57Z','#39475b')+path('M-57 -39H-31Q-15 -11 -25 39H-57Z',p,s)+line('M-6 39L40 -39',s,6);
  const views=at(-28,-19,front,.44)+at(28,-19,rear,.44)+at(-28,19,side,.44)+at(28,19,'<g transform="scale(-1 1)">'+side+'</g>',.44);
  h=path('M19 111L24 73Q38 43 76 33L132 30V129H19Z',p,b)+path('M29 93L32 74Q50 45 83 41L121 39V93Z',k,s)+move(0,-28,path('M29 93L44 77L121 67V94Z',v,t))+rect(17,95,118,38,7,p,b)+line('M26 104H124',m,3)+mirror(46,86,.77)+panel(229,78,views+move(0,38,rect(-55,-37,53,36,2,n,t,3)));break;
 }
 case 'mounted3':
  h=lens(55,75,1.05)+panel(200,77,rear+move(0,-11,angle(0,11)),1.31)+glow(55,75,41);break;
 case 'checkdrive1':
  h=rect(18,25,146,50,9,p,b)+rect(25,31,132,36,4,k)+rep(4,i=>line('M32 '+(38+i*7)+'H151',b,3))+lamp(91,50)+rep(2,i=>at(60+i*69,109,rect(-22,-21,44,45,6,p,s)+rep(4,j=>line('M-14 '+(-13+8*j)+'H14',b,4)),i?.78:1))+doc(243,78,rows(-32,-17))+search(61,95,65,-50,.92);break;
 case 'checkdrive2':
  h=dot(64,78,41,p,m,3)+dot(64,78,32,k,b)+line('M64 55V76M53 65A18 18 0 1 0 75 65',t,4)+panel(209,78,bars(-34,-18)+fade(rect(-57,-39,114,78,4,v)+rear),1.28)+turn(130,64,78,line('M64 29A49 49 0 0 1 113 78',t,4));break;
 case 'checkdrive3':
  h=car(151,65,1.04)+line('M23 103H290',b,3)+path('M176 102L194 86V102ZM244 102L228 86V102Z',a)+move(108,-9,at(67,132,path('M-34 -4L-47 -11Q-50 6 -33 9L-24 5H22L32 11Q49 9 47 -9L34 -3L26 -10H-25Z',m,b)+dot(24,-1,3,k)+dot(72,-2,16,p,s)+dot(72,-2,9,k,b)));break;
 case 'fault1':
  h=rect(24,83,113,53,8,p,b)+rect(17,77,127,12,4,m,k)+rect(32,65,21,12,2,b)+rect(108,65,21,12,2,b)+line('M37 103H54M103 103H120M112 95V111',s,3)+move(0,-23,line('M52 63Q34 57 49 45T45 26M79 63Q59 57 75 45T78 27M102 63Q87 57 100 45T98 26',a,4))+warn(226,81,2.04);break;
 case 'fault2':
  h=plug(94,72,1.23)+panel(229,78,bars(-36,-19))+search(85,76,126,2)+lens(35,117,.54);break;
 case 'fault3':
  h=panel(82,76,rear)+doc(237,78,rows(-31,-14))+warn(143,115,.96)+search(190,60,62,37,.98);break;
 case 'restore1':
  h=doc(78,78,rows(-31,-16)+warn(19,16,.82))+car(222,75,.83)+search(59,69,51,25,.92)+fade(warn(233,112,1.12));break;
 case 'restore2':
  h=clocks(56,52)+rect(40,91,81,31,5,p,s)+line('M51 106H63M96 106H108M102 100V112',s,3)+doc(226,77,rect(-33,-18,67,56,5,v,b)+path('M-33 3H-16L-9 -4H7V23H-9L-16 15H-33Z',p,s)+rect(15,-5,11,30,1,k,m)+line('M-14 1V17',b,3))+search(197,63,45,25,.84);break;
 case 'restore3':
  h=panel(89,68,rear,1.02)+rect(28,118,123,24,4,p,b)+dot(45,130,8,k,m)+dot(134,130,8,k,m)+line('M63 129H116',b,4)+doc(239,78,rows(-32,-15))+search(82,72,133,11,.91);break;
 default:return '';
 }
 return '<g stroke-linecap="round" stroke-linejoin="round">'+h+'</g>';
}

function kitDetail(id,beat){
 const a='#68f6e0',w='#ffc077',i='#080e1c',s='#d8e6ef',m='#7792a6',p='url(#poly)',b='url(#steel)',v='url(#glass)',
 R=(x,y,d,h,c=p,r=4,l=m)=>`<rect x="${x}" y="${y}" width="${d}" height="${h}" rx="${r}" fill="${c}" stroke="${l}"/>`,
 C=(x,y,r,c=p,l=m)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${l}"/>`,
 D=(d,c=s,t=2,f='none')=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${t}"/>`,
 G=(x,y,z,k=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${z}</g>`,
 M=(x,y,z)=>`<g data-move="${x} ${y}">${z}</g>`,
 F=z=>`<g data-fade="0 1">${z}</g>`,
 N=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join(''),
 cable=d=>D(d,i,12)+D(d,'#465e72',8)+D(d,'#192634',4),
 lens=(x,y,dx,dy=0)=>G(x,y,M(dx,dy,D('M15 15l19 19',i,12)+D('M15 15l18 18',b,8)+C(0,0,22,'#68f6e016',a)+D('M-14 -6Q-11 -15 -3 -15',s,3)+D('M-6 0h12M0 -6v12',a,1.5))),
 flag=(x,y,c=a)=>G(x,y,D('M-23 -11H15L24 0 15 11H-23Z',c,1.4,i)+C(13,0,3,c,c)+D('M-16 -4h16M-16 3h11',c,2.6)),
 photo=R(-56,-40,112,80,b,4)+R(-50,-34,100,63,v)+D('M-40 18l18 -26 12 14 13 -17 30 29Z',m,1.5,p)+C(30,-16,6,s)+D('M-11 34H11',i),
 paper=R(-49,-58,98,116,i,5)+R(-44,-61,92,115,'#bfd1db',4,s)+D('M-30 -45h43M-30 -36h63',i,4)+N(4,j=>G(0,-17+j*19,R(-31,-5,10,10,p,1)+D('M-13 0h42','#38546b',4)+D('M-13 6h28',m,1.8))),
 bolt=h=>R(-5,0,10,h,b,1)+N(Math.floor(h/5),j=>D('M-5 '+(4+j*5)+'l10 -3',i,1))+R(-13,-9,26,13,b,3)+D('M-7 -3H7M0 -8V2',i,2.4),
 frame=R(-67,-47,134,94,p,9,s)+R(-56,-37,112,74,i,6)+D('M-57 -31V-38H57V-31',b,3),
 disp=R(-65,-41,130,82,p,8,s)+R(-60,-36,120,72,v,5,i)+D('M-55 26L-13 -31H7L-34 26Z','none',0,'#ddf9ff1a')+D('M-28 27L15 -31',m,1.5)+C(0,38,1.4,m),
 radio=R(-65,-36,130,86,p,5)+D('M-65 -36l14 -17h102l14 17Z',m,1.6,b)+R(-60,-34,120,81,b,4)+R(-53,-27,106,67,p,3,i)+N(7,j=>R(-45+j*14,-19,7,30,i,3)),
 // Loose labels and records only. Connector faces and keying are unknown.
 lead=cable('M-48 3Q-24 -9 0 0T48 -4')+flag(0,0,s),
 harness=cable('M-54 0C-65 39 57 39 54 0S-53 -36 -54 -7Q-54 5 -34 0H49')+flag(5,0),
 cam=R(-23,-18,46,36,p,8)+C(0,0,16,b)+C(0,0,12,v,i)+C(0,0,7,i,m)+C(-4,-5,3,s,s),
 wheel=C(0,0,44,i,s)+C(0,0,38,p,m)+D('M-36 -9H36Q11 2 8 36H-8Q-9 3 -36 -9Z',s,2,b)+C(0,0,17,p,i)+N(2,j=>R(j?20:-31,-7,11,10,i,2)),
 ports=R(-56,-20,112,40,p,6)+R(-49,-8,28,16,i,8,s)+R(-44,-1,18,3,b,1)+R(-14,-11,34,22,i,2,s)+R(-10,-7,26,7,b,1)+C(37,0,9,b)+C(37,0,6,i),
 // A floating outline for clearance review. It has no mounting points.
 vents=R(-70,14,140,28,i,3)+N(4,j=>D('M-65 '+(19+j*6)+'h49m32 0h49',m,2))+D('M0 19l9 16h-18Z',w,2),
 dash=R(-81,-52,162,100,p,9)+R(-69,-48,138,56,i,6,s)+R(-47,-44,94,44,v,4)+N(2,j=>C(j?59:-59,-9,10,b,i)+C(j?59:-59,-9,7,p))+vents,
 power=C(0,0,21,p,w)+D('M-7 -11A13 13 0 1 0 7 -11M0 -16V0',w,3),
 car=D('M-36 -41Q-35 -60 0 -61T36 -41V47Q32 59 0 59T-36 47Z',s,2,p)+D('M-28 -29Q0 -40 28 -29L23 -9H-23ZM-21 20H21L28 39Q0 44 -28 39Z',m,2,v)+D('M-34 -22h-10M34 -22h10M-30 48h12M18 48h12',b,5)+D('M-20 -49H20',s,4)+G(-18,-14,wheel,.19),
 leads=N(4,j=>G(0,j*31,lead)),
 scan=(x,y,delta)=>M(0,delta,G(x,y,D('M-47 -6v12M47 -6v12M-47 0H47',a,3))),
 pairs=(l,r)=>G(83,79,l)+G(236,79,r),
 view=z=>`<g stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">${z}</g>`;
 let z='';
 switch(id+beat){
 case 'mount1':
  z=G(72,76,photo,.98,-9)+G(82,82,frame,.85)+G(231,85,R(-66,-49,132,98,p,9)+D('M0 -46V47',m,3))+M(-17,20,G(219,45,bolt(33)))+M(17,20,G(242,45,bolt(53)));break;
 case 'mount2':
  z=G(77,78,radio,.87)+G(165,50,bolt(54))+G(250,80,paper)+scan(77,55,34)+lens(164,85,79);break;
 case 'mount3':
  z=G(82,58,disp,.81)+G(79,116,lead)+G(232,82,paper)+lens(67,107,151,-50);break;
 case 'trial1':
  z=G(83,77,radio)+M(0,16,G(79,52,disp,.94))+cable('M186 61C298 60 305 142 235 133Q200 133 199 106')+flag(224,62)+M(0,15,D('M193 87Q228 126 265 103',a,3));break;
 case 'trial2':
  z=D('M14 104L38 31Q150 7 282 31L307 104Z',m,3,v)+D('M32 67H288',s,2)+G(202,91,vents)+G(72,98,wheel,.98)+R(128,26,148,74,'#080e1cba',6,m)+'<rect x="128" y="26" width="148" height="74" rx="6" fill="none" stroke="#ffc077" stroke-dasharray="8 6" stroke-width="3"/>'+lens(164,44,37,71);break;
 case 'trial3':
  z=G(155,82,frame)+G(258,79,paper,.92)+R(23,128,117,15,p)+R(25,122,113,9,b)+M(-77,13,G(155,72,disp,.87))+F(flag(262,79));break;
 case 'main1':
  z=R(9,122,302,11,p)+G(231,79,radio,.88)+G(290,33,power,.8)+M(0,39,G(82,55,harness,.8));break;
 case 'main2':
  z=G(160,81,paper,.99)+G(56,83,lead,1,90)+G(265,83,lead,1,90)+lens(57,83,196);break;
 case 'main3':
  z=G(165,84,paper,1.04)+G(62,53,wheel,.74)+G(64,115,power,.86)+G(262,113,cam,1.14)+G(260,49,C(0,0,26,p,s)+C(0,0,18,i,w)+D('M-30 -17Q-41 0 -30 17M30 -17Q41 0 30 17M0 -10v11M0 8v1',w,3))+scan(168,59,81);break;
 case 'antenna1':
  z=G(234,80,paper)+G(88,43,lead,1.28)+cable('M105 117H157')+G(80,117,R(-39,-22,78,44,p,11,s)+R(-30,-14,60,28,v,8))+lens(54,43,153,20);break;
 case 'antenna2':
  z=pairs(harness,paper)+G(277,112,power)+lens(74,75,144,-16);break;
 case 'antenna3':
  z=G(68,73,R(-42,-30,84,60,p,11,s)+R(-34,-24,68,48,v,9)+cable('M0 32Q-9 62 35 59'))+G(219,78,D('M-80 40L-55 -42Q0 -51 55 -42L80 40Z',m,5,v)+D('M-77 39L-52 -40M77 39L52 -40',w,9)+G(-46,45,wheel,.55))+lens(165,42,106,43);break;
 case 'usb1':
  z=G(77,77,ports,1.17)+G(222,77,G(0,-25,lead)+G(0,25,lead))+lens(44,77,59);break;
 case 'usb2':
  z=G(81,83,dash,.84)+G(226,73,R(-22,-45,44,69,p,21,s)+N(6,j=>D('M-13 '+(j*8-33)+'h26',m,3))+D('M-32 1Q-32 36 0 36T32 1M0 36V56H24',b,6))+lens(206,50,43,23);break;
 case 'usb3':
  z=cable('M14 86Q45 52 88 86T146 86')+flag(128,82,s)+R(177,22,4,116,w,2,w)+N(2,j=>G(218+j*55,75,D('M0 -48V-5',b,10)+R(-17,-11,34,60,p,5)+N(6,k=>D('M-11 '+(k*9-4)+'h22',m,3))))+M(0,37,G(64,40,D('M-15 -8V12H15V-8',a,6)));break;
 case 'avm1':
  z=pairs(harness,paper)+lens(81,80,152,-21);break;
 case 'avm2':
  z=G(77,80,lead,1.16)+G(237,82,paper)+G(239,81,C(0,0,33,i,w)+'<text y="12" fill="#ffc077" font-size="34" font-weight="700" text-anchor="middle">12</text>')+lens(75,80,130);break;
 case 'avm3':
  z=G(75,33,leads)+G(191,80,paper,.94)+G(279,47,power)+G(275,103,R(-18,0,36,32,p,4,a)+D('M-12 -1v-7a12 12 0 0 1 24 0v7M0 12v8',s,4))+scan(193,53,67);break;
 case 'label1':
  z=G(75,33,leads)+G(232,80,paper)+lens(77,31,0,84)+F(flag(233,65))+F(flag(233,119));break;
 case 'label2':
  z=G(160,84,car,1.08)+D('M160 17V4M153 11l7 -7 7 7',a,3)+G(47,79,cam)+G(272,79,cam)+M(29,0,flag(62,38))+M(-29,0,flag(257,38,w));break;
 case 'label3':
  z=cable('M61 77C91 15 225 144 261 77')+G(48,79,cam)+M(0,38,flag(90,26))+M(0,-37,flag(224,134));break;
 case 'computer1':
  z=pairs(R(-57,-39,114,78,p,7,s)+R(-41,-24,82,48,b)+N(12,j=>D('M'+(-32+j*5)+' -13v22',i,j%3+1))+D('M-32 15H24',i,2),paper)+lens(47,80,165,-19);break;
 case 'computer2':
  z=G(53,56,wheel,.88)+G(57,122,ports,.93)+G(158,50,power)+G(158,112,cam)+G(252,80,paper)+scan(254,57,78);break;
 case 'computer3':
  z=G(65,82,cam,1.55)+cable('M33 99Q30 142 93 135')+G(227,77,disp,1.15)+F(G(227,77,D('M-48 30L-25 -14H25L48 30',w,4,v)+D('M-38 14H38M-31 -1H31',a,3)))+lens(40,73,49);break;
 case 'kit1':
  z=G(85,77,photo,1,-8)+G(85,73,dash,.55,-8)+G(234,80,paper)+M(0,18,G(257,56,flag(0,0)));break;
 case 'kit2':
  z=G(88,79,dash)+G(247,81,paper)+lens(27,69,110,31);break;
 case 'kit3':
  z=G(72,82,photo,.93,-7)+G(72,81,radio,.52,-7)+G(227,72,radio)+R(146,128,163,15,p)+R(151,120,153,10,b)+lens(173,113,96);break;
 }
 return view(z);
}

function powerDetail(id,beat){
  const a='#68f6e0',w='#ffc077',k='#080e1c',s='#dfebfa',b='#7f93aa',m='url(#steel)',d='url(#poly)',g='url(#glass)',n='none';
  const p=(v,f=n,e=s,h=3)=>'<path d="'+v+'" fill="'+f+'" stroke="'+e+'" stroke-width="'+h+'"/>',
    r=(x,y,l,h,f=d,e=b,z=5)=>'<rect x="'+x+'" y="'+y+'" width="'+l+'" height="'+h+'" rx="'+z+'" fill="'+f+'" stroke="'+e+'" stroke-width="2.5"/>',
    c=(x,y,l,f=k,e=s,h=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+l+'" fill="'+f+'" stroke="'+e+'" stroke-width="'+h+'"/>',
    at=(x,y,v,t=1)=>'<g transform="translate('+x+' '+y+') scale('+t+')">'+v+'</g>',
    go=(q,v)=>'<g data-'+q+'">'+v+'</g>',
    move=(x,y,v)=>go('move="'+x+' '+y,v),fade=v=>go('fade="0 1',v),
    series=(l,fn)=>Array.from({length:l},(_,i)=>fn(i)).join(''),
    glow=(x,y,l,e=a)=>c(x,y,l,n,e,4)+p('M'+x+' '+(y-l-6)+'v12M'+(x+l-6)+' '+y+'h12',n,e),
    point=(x,y)=>at(x,y,p('M0 0l9 16 4-7 9-4Z',a,k,2)),
    scan=(x,y,l)=>move(0,-12,glow(x,y+12,l)),
    bolt=(x,y,t=1)=>at(x,y,c(0,0,15,b,k)+p('M-12 0l6-10H6L12 0 6 10H-6Z',m,k,2)+p('M-7-2l3-5h9',n,s,2),t),
    book=at(17,21,p('M0 6Q38-4 65 9Q98-4 130 6V109Q95 100 65 113Q34 101 0 109Z',d,b)+
      p('M65 9V111M12 21h38M12 32h29M12 79h36M12 90h25M80 21h38M80 32h32M80 45h38M80 84h33',n,s)+r(12,44,38,23,g,b,2)+r(78,55,40,16,k,w,2)),
    dial=(x,y)=>at(x,y,r(-11,-62,22,12,m,b,3)+c(0,0,53,d,b,4)+c(0,0,45,k,m,4)+
      series(12,i=>'<g transform="rotate('+i*30+')">'+p('M0-38v'+(i%3?5:9),n,b)+'</g>')+
      go('turn="110 0 0',p('M0 8V-33',n,a,5))+c(0,0,5,m,k,2)),
    key=at(0,0,r(-16,-31,32,62,m,k,14)+r(-12,-27,24,45,d,k,10)+p('M-7-12H7M-7 0H7',n,s)+c(0,23,4,k,b,1)),
    cell=at(32,26,r(0,0,254,114,k,b,12)+r(6,6,242,99,d,b,8)+r(85,15,68,80,k,b)+
      p('M95 28h46M95 39h31M95 73h46M95 84h34',n,b)+
      r(12,13,58,69,'#8f3034','#ed8780',9)+r(18,19,46,56,'#bb4146','#ff9284',7)+p('M28 47h26M41 34v26',n,s,6)+
      p('M202 34V-10H152V-17',n,k,13)+r(167,-10,60,24,d,s)+r(177,-15,28,10,k,b,2)+
      c(202,45,21,m,k)+c(202,45,12,b,s)+p('M215 57l14 15M209 62l14 15',n,m,6)+bolt(226,72,.7)+p('M178 87h28',n,s,6)),
    specs=at(14,34,p('M0 20Q38 5 79 16Q116 5 158 20L148 63Q145 78 105 73L88 50H70L54 73Q14 78 10 63Z',g,m,5)+
      p('M16 27Q40 19 66 24M95 24Q119 19 141 27M22 51l20-19M112 52l19-18',n,s,4)),
    radio=at(103,24,r(0,0,114,102,d,m,10)+r(8,8,98,59,g,k,4)+p('M19 52l31-31M29 54l19-19',n,b,2)+
      c(18,84,11,d,m)+c(96,84,11,d,m)+r(36,78,42,11,k,b,3)+p('M49 80v7M64 80v7',n,b,2)),
    panel=p('M27 111L50 52Q53 43 66 43H254Q267 43 270 52L293 111H228L217 70H103L92 111Z',d,s)+
      p('M34 105H85L97 62H223L235 105H285',n,b,4)+p('M65 49H255',n,a,4),
    batteryArea=at(177,30,r(0,0,121,101,d,b,10)+r(21,22,79,57,k,s,7)+
      p('M41 34h39M41 45h39M41 56h26',n,b)),
    back=at(174,27,r(0,0,125,99,d,s,8)+r(9,10,107,79,k,b,5)),
    sourceCard=at(167,40,r(0,0,127,90,d,b,8)+p('M17 18h93M17 36h76M17 54h93M17 72h68',n,s)),
    pad=p('M83 125h196l17 17H66Z',g,a)+p('M66 142h230v9H66Z',d,b)+series(10,i=>p('M'+(89+19*i)+' 129l-7 9',n,b,2));
  let v='';
  switch(id+beat){
    case 'park1':
      v=p('M12 139H308',n,b,5)+c(109,74,62,k,b,5)+c(109,74,42,d,m,6)+
        series(5,i=>'<g transform="rotate('+i*72+' 109 74)">'+p('M103 65L98 36H118L115 65Z',m,k,2)+'</g>')+
        c(109,74,12,d,s)+move(-33,0,p('M176 136L208 101H219V136Z',w,k)+p('M193 130l15-16',n,k))+
        c(259,59,28,d,w)+p('M251 74V44h10a9 9 0 0 1 0 18h-10M231 34q-19 25 0 50M287 34q19 25 0 50',n,w,5);break;
    case 'park2':
      v=p('M18 129H218L176 112H54ZM24 28L210 100L211 112L19 39Z',d,m,4)+p('M45 47l109 42M66 120h92',n,b,4)+
        p('M49 116L82 63',n,m,7)+c(82,63,6,k,s)+scan(82,63,17)+move(48,-19,at(227,75,key))+
        p('M226 120h66l-12-11M292 120l-12 11',n,a,4);break;
    case 'park3':v=book+dial(233,86)+fade(r(91,71,48,25,n,a));break;
    case 'minus1':
      v=move(0,13,specs)+at(246,79,c(0,0,53,k,w,4)+series(5,i=>'<g transform="rotate('+72*i+')">'+
        p('M-5-9Q-23-29-6-43Q17-40 10-33L6-9Z',d,b,2)+'</g>')+c(0,0,12,m,k)+p('M-37-37L37 37',n,w,6));break;
    case 'minus2':v=cell+glow(224,113,22)+move(12,-40,point(220,115))+fade(glow(234,71,26));break;
    case 'minus3':
      v=cell+scan(258,98,17)+fade(glow(73,73,36,w))+
        at(8,91,r(0,0,61,46,'#c87932',k,9)+r(7,4,47,28,'#fcab53',w,6)+c(51,28,24,n,w,5));break;
    case 'off1':v=book+batteryArea+fade(r(194,48,87,65,n,a,6));break;
    case 'off2':v=book+sourceCard+move(0,18,r(179,48,102,19,n,a,3));break;
    case 'off3':v=book+sourceCard+fade(r(179,84,102,19,n,w,3));break;
    case 'reconnect1':v=book+back+fade(r(179,32,115,89,n,a,6));break;
    case 'reconnect2':v=book+batteryArea+fade(r(91,71,48,25,n,w,3));break;
    case 'reconnect3':v=book+sourceCard+move(0,18,r(179,84,102,19,n,a,3));break;
    case 'cover1':v=p('M35 37L74 9H246L285 37Z',g,b)+panel+at(0,26,radio)+move(116,0,point(104,42));break;
    case 'cover2':
      v=at(0,33,panel,.68)+at(95,5,book,.6)+fade(r(152,23,27,12,n,w,2))+
        p('M227 115l36-68q10-18 26-7l10 7-44 70Z',a,k)+p('M246 102l36-57',n,s);break;
    case 'cover3':
      v=move(0,-30,at(0,0,panel,.99))+fade(series(4,i=>at(64+i*64,106,p('M-14 0H14V8H10L8 28L0 35L-8 28L-10 8H-14Z',m,k)+p('M-3 11v14l3 4 3-4V11',n,a,3))));break;
    case 'screws1':
      v=radio+[-1,1].map(i=>'<g transform="translate(160 0) scale('+i+' 1)">'+
        p('M58 46H113V69H97L78 115H58V86L72 65H58Z',m,k)+bolt(95,51)+bolt(72,104)+move(-23,53,glow(95,51,21))+'</g>').join('');break;
    case 'screws2':
      v=r(40,119,236,22,d,b)+r(129,99,62,20,m,k)+p('M139 100V84H181V100',m,k)+
        move(0,29,at(160,8,r(-15,0,30,22,b,k,3)+r(-31,15,62,48,m,k,6)+r(-32,22,64,8,d,k,2)+
          p('M-27 29h54M-23 34v23M24 34v23',n,s,2)+p('M-20 63V48H20V63',k,b)))+fade(p('M117 101h86',n,a,4));break;
    case 'screws3':
      v=at(-25,28,pad,.69)+at(-30,26,radio,.69)+r(186,19,113,123,d,m,10)+r(193,26,99,109,k,b,6)+
        bolt(218,55,1.25)+bolt(267,55,1.25)+bolt(218,106,1.25)+move(0,-32,bolt(267,138,1.25))+fade(glow(267,106,24));break;
    case 'plugs1':
      v=pad+back+fade(r(179,32,115,89,n,a,6));break;
    case 'plugs2':
      v=pad+back+
        at(15,40,r(0,9,91,59,d,s,9)+r(20,0,38,14,d,b)+c(48,39,21,g,m,5)+c(48,39,11,k,a)+c(43,35,3,s,s))+
        fade(p('M180 54V33H201M180 99V120H201M272 33H293V54M272 120H293V99',n,a,5));break;
    case 'plugs3':v=book+back+fade(r(91,71,48,25,n,w,3))+fade(r(179,32,115,89,n,a,6));break;
  }
  return '<g stroke-linecap="round" stroke-linejoin="round">'+v+'</g>';
}

function toolDetail(id,beat) {
  const ink='#080e1c', edge='#a9bdd1', jade='#68f6e0', amber='#ffc077';
  const steel='url(#steel)', poly='url(#poly)', glass='url(#glass)';
  const path=(d,fill='none',stroke=edge,width=2)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const rect=(x,y,w,h,r,fill=poly,stroke=edge)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
  const ring=(x,y,r,fill='none',stroke=edge,width=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const group=(x,y,body)=>`<g transform="translate(${x} ${y})">${body}</g>`;
  const move=(x,y,body)=>`<g data-move="${x} ${y}">${body}</g>`;
  const turn=(a,x,y,body)=>`<g data-turn="${a} ${x} ${y}">${body}</g>`;
  const fade=(body,range='0 1')=>`<g data-fade="${range}">${body}</g>`;
  const line=(d,c=jade,w=2)=>path(d,'none',c,w);
  const arrow=(x,y,len)=>line(`M${x} ${y}h${len}m-5 -4 5 4-5 4`);
  const check=(x,y)=>line(`M${x} ${y}l4 4 8-9`);
  const shadow=path('M24 137q136-15 272 0q-136 15-272 0Z','#080e1c','none');
  const paper=(x,y,body='')=>group(x,y,
    path('M0 0h41l12 13v57H0Z','#243447',edge)+line('M41 0v13h12 M9 54h34 M9 62h24','#60768a',1.3)+body);
  const phone=(x,y,body)=>group(x,y,rect(0,0,51,79,7,poly)+
    rect(5,6,41,65,4,glass,ink)+line('M20 4h11 M21 75h9',edge,1.4)+body);
  const shield=(x,y,c=jade)=>group(x,y,
    path('M15 1 28 6v11q-2 10-13 16Q4 27 2 17V6Z','#163d48',c)+line('M8 16l5 5 9-10',c,2.2));
  const socket=(x,y)=>group(x,y,
    path('M0 5 12 0h27q8 0 8 8v17q0 7-8 7H12L0 27Z',steel,ink)+
    path('M7 6 13 3h25l5 4-5 4H13Z','#dae7f3','none')+
    path('M12 2v28m6-27v26m18-26v26','none','#8999ab',1)+
    path('M47 7v18l-4 6V1Z','#526778',ink)+
    path('M44 7l-4 4v9l4 5 3-4V11Z','#111b28','#c0ccdb',1.2));
  const fastener=(x,y)=>group(x,y,
    path('M0 0h13l4 6v18l-4 6H0l-4-6V6Z',steel,ink)+
    rect(15,11,25,8,1,steel,ink)+line('M20 11l3 8m3-8 3 8m3-8 3 8',ink,1));
  const extension=(x,y)=>group(x,y,rect(0,8,9,14,1,steel,ink)+
    rect(8,6,58,18,5,steel,ink)+rect(65,9,10,12,1,steel,ink)+line('M13 10h45 M65 8v13',edge,1));
  const ratchet=(x,y)=>group(x,y,
    path('M-1 11q0-8 9-8h58l13-3h10q12 0 12 14 0 13-12 13H78l-12-3H8q-9 0-9-8Z',steel,ink)+
    rect(0,4,46,19,6,poly,ink)+line('M7 9h30m-26 5h22m-25 4h29','#596a78',1.2)+
    ring(86,13,9,steel,ink)+rect(82,9,8,8,1,ink,edge)+line('M96 14h9',edge,3));
  const pry=(x,y)=>group(x,y,
    path('M0 12q1-4 13-5L77 3l21-3-6 11-17 1-64 9Q0 23 0 12Z','#127d82',ink)+
    line('M7 11 70 8l20-5','#a4fff1',2)+line('M12 16l52-4','#135258',1.4));
  const goggles=(x,y)=>group(x,y,
    path('M1 17 8 5q45-9 90 0l8 12-7 26q-14 8-32 1L53 30 39 44q-18 8-32-1Z',glass,edge)+
    line('M12 17q17-5 32-1 M61 16q15-4 32 1 M13 32l13-7m44 6 13-7',jade,2)+
    line('M3 24-5 10m110 14 8-14','#6c7e90',3));
  const chock=(x,y)=>group(x,y,
    path('M0 30 31 4l13 2 13 24Z','#af722f',ink)+path('M0 30h57v7H0Z',poly,ink)+
    line('M9 25 34 10m-17 17 21-13m-10 14 14-9',amber,1.5));
  const tray=(x,y)=>group(x,y,rect(0,0,83,50,7,poly,edge)+
    rect(5,5,73,39,4,'#101d2a','#5e7586')+line('M31 6v38 M54 6v38','#6e8396',1.5)+
    rect(12,33,12,9,1,'#456275',ink)+rect(35,33,13,9,1,'#456275',ink)+
    rect(60,33,12,9,1,'#456275',ink));
  const timer=(x,y)=>group(x,y,ring(20,23,19,poly,edge)+ring(20,23,14,glass,ink)+
    rect(15,0,10,5,1,steel,ink)+line('M20 12v11l8 5 M20 8v3 M35 23h-3 M20 38v-3 M5 23h3',jade,1.5));
  const lamp=(x,y)=>group(x,y,rect(0,8,46,16,6,poly,ink)+
    path('M44 5h21v22H44l-5-6V11Z',steel,ink)+line('M65 8v16',jade,3)+
    line('M10 13h23m-23 6h23','#637789',1.3));
  const pad=(x,y)=>group(x,y,
    path('M0 20 10 4h91l13 15-12 13H9Z','#355260',ink)+
    line('M7 21 15 9h81l9 11 M17 13h76',jade,1.4)+line('M12 29h90','#72899b',1.7));
  const radio=(x,y)=>group(x,y,rect(0,0,82,44,4,poly,edge)+
    rect(4,5,74,31,2,glass,ink)+line('M11 13h55 M11 17h22',jade,1.4)+
    ring(71,39,3,steel,ink)+line('M7 39h23','#8195a6',1.4));
  const pen=(x,y)=>group(x,y,
    path('M0 35 4 25 40 1l6 8L10 34Z',steel,ink)+
    path('M0 35 3 29l5 5Z',jade,ink,1)+line('M12 29 41 8',ink,1));
  const wrench=(x,y)=>group(x,y,
    path('M1 9 12 1h19l13 8v5h106v15H44v5l-13 8H12L1 33Z',steel,ink)+
    ring(23,21,13,poly,ink)+rect(19,17,8,8,1,steel,ink)+
    rect(113,13,44,17,4,poly,ink)+line('M122 16v11m5-11v11m5-11v11m5-11v11m5-11v11m5-11v11',edge,1)+
    rect(150,15,12,13,3,steel,ink)+line('M50 18h58',edge,1.3));
  const tape=(x,y)=>group(x,y,
    path('M0 7q0-7 8-7h29q12 0 12 12v17q0 10-9 10H7q-7 0-7-8Z','#167c82',ink)+
    rect(9,7,27,24,5,poly,ink)+rect(17,0,15,6,2,steel,ink)+
    path('M40 24h59v10H40Z','#d4aa5a',ink)+
    line('M51 25v7m8-7v4m8-4v7m8-7v4m8-4v7m8-7v4',ink,1.3)+line('M98 22v14',steel,3));
  const camera=(x,y)=>group(x,y,rect(0,0,49,34,7,poly,edge)+
    ring(23,17,12,steel,ink)+ring(23,17,8,glass,ink)+ring(23,17,4,ink,'#45828b')+
    line('M21 13h3m28 4h14q7 0 7 7v11','#7d99ab',2.4));
  const cap=(x,y)=>group(x,y,rect(0,7,29,17,4,'#78472f',amber)+line('M6 10v11m5-11v11m5-11v11',amber,1));
  const cloth=(x,y)=>group(x,y,path('M0 6 56 0l9 25-37 9L0 25Z','#304f5c',edge)+
    line('M6 10 55 5m-45 9 47-5m-43 10 44-5 m-39 10 42-6','#7baabd',1));
  const section=(x,y)=>group(x,y,rect(0,0,122,15,4,poly,edge)+
    path('M19 15h11v31h26v12H19Zm82 0h-9v26h-8v11h17Z',steel,ink)+
    line('M3 5h115','#82a4b8',1.5));
  const sheet=(x,y)=>group(x,y,rect(0,0,73,49,4,'#283c4d',edge)+
    line('M9 10h55m-55 7h38m-38 7h51m-51 7h42m-42 8h31','#71879a',1.5));
  const hex=(x,y,c=edge)=>group(x,y,path('M0-12h13l7 12-7 12H0L-7 0Z',steel,c)+
    line('M2-8h9l5 8-5 8H2l-5-8Z',ink,1.2));
  const lit=(x,y,body)=>group(x,y,fade(body));
  let scene;
  switch (`${id}:${beat}`) {
    case 'tools:1':
      scene=rect(22,27,278,103,10,'#152132','#465b6c')+
        ratchet(38,47)+extension(150,47)+wrench(42,79)+
        group(179,26,move(21,-7,pry(0,0)))+
        group(252,82,move(-16,5,socket(0,0)))+lit(226,116,check(0,0));
      break;
    case 'tools:2':
      scene=tray(207,72)+goggles(26,30)+chock(48,91)+pad(113,104)+
        group(128,39,move(0,22,radio(0,0)))+lit(208,65,line('M0 0h75',jade,1.5));
      break;
    case 'tools:3':
      scene=paper(52,45,shield(9,10))+sheet(126,75)+
        group(218,36,turn(-9,25,39,phone(0,0,
          line('M12 25v-7h7m19 7v-7h-7m-19 20v7h7m19-7v7h-7')+ring(25,32,5))))+
        group(115,41,move(61,0,fade(arrow(0,0,31))))+
        line('M114 118h82');
      break;
    case 'records:1':
      scene=phone(47,28,rect(11,27,29,8,3,'#24384a',ink)+
        ring(18,31,1.3,jade,jade)+ring(26,31,1.3,jade,jade)+ring(33,31,1.3,jade,jade)+
        group(12,42,move(0,-21,shield(0,0))))+
        rect(151,58,109,48,11,poly,edge)+ring(174,82,8,glass,jade)+ring(237,82,8,glass,jade)+
        lit(196,67,shield(0,0,amber));
      break;
    case 'records:2':
      scene=path('M119 79h170l-10 52H129Z','#1e3344',edge)+
        group(149,22,move(0,22,paper(0,0,rect(11,20,31,15,3,poly,edge)+line('M17 17v4 M37 17v4 M20 28h9m-4-4v8'))))+
        group(210,16,move(0,29,paper(0,0,rect(8,20,36,23,3,glass,edge)+line('M11 15h29 M14 34h21'))))+
        paper(46,46,line('M10 23h32 M10 34h32 M10 44h23'))+arrow(104,98,24);
      break;
    case 'records:3':
      scene=timer(33,52)+timer(78,54)+sheet(130,50)+sheet(188,64)+
        group(252,33,move(-24,16,turn(-8,12,22,pen(0,0))))+
        lit(200,89,line('M0 0h42m-42 7h26',jade,2));
      break;
    case 'tool-socket:1':
      scene=fastener(218,77)+hex(232,47)+line('M171 93h65',jade,1.5)+
        group(103,76,move(85,0,socket(0,0)))+socket(43,66)+
        `<text x="107" y="65" fill="${jade}" font-size="17" font-weight="700">10</text>`+
        lit(242,53,check(0,0));
      break;
    case 'tool-socket:2':
      scene=ratchet(25,63)+line('M109 112h161','#4b697b',1.5)+
        group(142,62,move(-13,0,extension(0,0)))+
        group(243,62,move(-40,0,socket(0,0)))+
        lit(128,67,line('M0 0v26'))+lit(202,67,line('M0 0v26'));
      break;
    case 'tool-socket:3':
      scene=path('M230 44h43v80h-48v-9h24V57h-19Z',poly,edge)+fastener(231,86)+
        line('M94 101h169',jade,1.5)+
        group(45,85,move(80,0,extension(0,0)+socket(76,0)))+
        lit(248,88,line('M0 0v26',jade,1.5));
      break;
    case 'tool-bits:1':
      scene=paper(212,41,rect(10,19,33,17,2,poly,edge)+line('M11 15h21 m-8 29h15'))+
        group(47,77,move(37,-5,turn(-10,55,14,pry(0,0))))+
        lit(177,86,arrow(0,0,23));
      break;
    case 'tool-bits:2': {
      const fork=path('M0 17q0-7 9-7h65l19-10h18v6H94l-7 6 7 6h17v6H90l-16-5H12q-12 2-12-2Z','#127d82',ink)+line('M9 13h61l19-8','#9afff0');
      scene=section(158,37)+pad(124,112)+
        rect(208,51,12,39,3,poly,edge)+ring(214,92,10,steel,ink)+
        group(54,82,move(52,0,fork))+lit(219,79,ring(0,0,17,'none',jade));
      break;
    }
    case 'tool-bits:3': {
      const cross=(x,y,c)=>group(x,y,ring(0,0,16,steel,c)+
        path('M-3-9h6v6h6v6H3v6h-6V3h-6v-6h6Z','#162232',ink,1));
      scene=cross(222,91,jade)+hex(249,41,amber)+
        group(45,74,move(69,0,rect(0,3,41,27,9,poly,edge)+
          line('M9 9h23m-23 8h23','#617d90',1.3)+rect(40,12,49,9,2,steel,ink)+
          path('M89 10h14l10 7-10 7H89Z',steel,ink)))+
        lit(244,97,check(0,0));
      break;
    }
    case 'tool-torque:1': {
      const rows=rect(12,15,127,75,5,'#25384a',edge)+
        rect(23,24,13,8,1,steel,ink)+rect(23,49,14,8,2,glass,ink)+
        path('M23 72h12q6 4 0 10H23Z',glass,edge,1)+
        line('M47 29h74m-74 24h74m-74 24h74 M101 19v63','#72889a',1.5);
      scene=paper(48,48,line('M11 21h32m-32 9h32m-32 8h24'))+
        group(117,24,rows)+group(213,35,move(0,47,pen(0,0)))+
        lit(223,101,line('M0 0h12',jade,2));
      break;
    }
    case 'tool-torque:2':
      scene=wrench(52,82)+rect(130,37,114,23,6,poly,edge)+
        line('M143 50h88m-76-4v8m14-8v8m14-8v8m14-8v8m14-8v8',edge,1.4)+
        line('M163 50h53',jade,2.3)+group(149,40,move(43,0,line('M0 0v16',amber,2.5)))+
        group(75,39,move(0,64,ring(0,0,17,steel,ink)+
          path('M-12 0l6-10H6l6 10-6 10H-6Z',poly,edge)+rect(-4,-4,8,8,1,ink,edge)))+
        lit(75,103,ring(0,0,19,'none',jade,2));
      break;
    case 'tool-torque:3':
      scene=paper(43,43,line('M11 22h30m-30 9h27m-27 9h25'))+wrench(108,78)+
        group(239,72,move(5,0,rect(0,0,20,12,2,steel,ink)))+
        group(232,63,turn(39,18,27,line('M8 12q12-8 23 0l-4-7',jade)))+
        lit(128,56,line('M0 0h51'));
      break;
    case 'tool-safegear:1':
      scene=goggles(24,37)+chock(44,102)+timer(150,43)+lamp(204,54)+
        group(228,87,move(-31,8,cap(0,0)+line('M29 16c20-14 31 0 15 14-9 7-23 3-19-3',jade)))+
        lit(139,111,line('M0 0h48',jade,2));
      break;
    case 'tool-safegear:2':
      scene=cloth(32,111)+pad(104,107)+
        group(119,48,move(0,21,radio(0,0)))+
        path('M109 106h-9v15m109-15h9v15','none',edge,4)+
        lit(233,111,line('M0 0h49m-7-5 7 5-7 5'));
      break;
    case 'tool-safegear:3':
      scene=tray(35,68)+cap(143,82)+cap(173,90)+phone(234,35,
        line('M12 20h24m-24 9h24m-24 9h17'))+
        group(131,38,move(-46,32,pen(0,0)))+lit(56,106,line('M0 0h9',jade,2));
      break;
    case 'tool-measurekit:1':
      scene=tape(39,88)+cloth(218,85)+
        line('M62 64c-45-16-28-42 3-32 22 7 29 34 50 12 15-17-18-24-28-12','#e2d2a7',2.2)+
        group(151,36,turn(13,9,53,line('M9 53l41-34','#c2d7e7',5)+
          path('M37 17q-2-11 12-16 16-4 19 7 2 12-12 16-15 3-19-7Z',glass,edge)+
          line('M45 16l14-9',jade,1.6)))+rect(185,103,19,9,2,'#668798',ink);
      break;
    case 'tool-measurekit:2':
      scene=camera(46,57)+camera(158,57)+
        group(64,23,move(88,30,rect(0,0,58,42,3,'#314254',edge)))+
        rect(220,98,42,20,7,'#3f675e',edge)+ring(242,108,5,glass,edge)+
        rect(121,109,33,8,3,'#dedbc9',ink)+lit(181,74,ring(0,0,16,'none',jade,2));
      break;
    case 'tool-measurekit:3':
      scene=paper(43,39,line('M10 20h31m-31 8h28m-28 7h31'))+
        rect(126,38,141,18,2,'#343b49',edge)+rect(151,65,97,18,2,'#343b49',edge)+
        line('M135 43h123m-98 27h79','#8798a5',1.2)+
        group(110,91,move(32,0,tape(0,0)))+lit(259,71,check(0,0));
      break;
    case 'tool-holdtools:1':
      scene=section(132,78)+paper(31,58,line('M9 19h33m-33 12h33'))+
        group(137,30,move(0,22,rect(0,0,64,15,3,steel,ink)+
          path('M9 15v11h43V15',poly,edge)))+
        line('M225 94v24m-5-19 5-5 5 5m-10 14 5 5 5-5',amber,1.8);
      break;
    case 'tool-holdtools:2':
      scene=rect(31,92,115,16,4,poly,edge)+line('M41 101h92',jade,1.8)+
        ring(179,75,27,poly,edge)+ring(179,75,15,ink,'#71899c')+
        group(142,58,move(32,0,line('M-16 17h24c18 0 20-17 34-17h26','#829dad',6)))+
        cap(241,80)+cloth(209,103)+lit(178,75,ring(0,0,20,'none',jade,2));
      break;
    case 'tool-holdtools:3':
      scene=path('M33 100h210v16H33Z',poly,edge)+
        path('M77 92h22v26H77l-12 14H49l16-24h12Z',poly,edge)+
        group(58,46,move(0,13,camera(0,0)))+
        line('M117 81h20q17 0 20 15t19 15h53','#86a0b2',2.7)+
        ring(248,93,9,steel,amber)+group(136,94,move(98,0,fade(ring(0,0,14,'none',jade,2))));
      break;
    default:
      return '';
  }
  return shadow+scene;
}

// Artwork and timing share the same action index. The SVG is only rebuilt at
// a cue boundary, so scrubbing never queues a second clock or stale animation.
const actionLens=(()=>{
 const artists=[
  ['park minus off reconnect cover screws plugs',powerDetail],
  ['length front rear door boot mirror fix permanent close',bodyDetail],
  ['mount trial main antenna usb avm label computer kit',kitDetail],
  ['space mats dimensions corners seams mounted checkdrive fault restore',checkDetail],
  ['tools records tool-socket tool-bits tool-torque tool-safegear tool-measurekit tool-holdtools',toolDetail],
  ['look baseline plan size layout function activation lens reverse',cabinDetail]
 ];
 const draw=new Map(artists.flatMap(([keys,fn])=>keys.split(' ').map(k=>[k,fn])));
 const defs='<defs>'+
  '<linearGradient id="steel" x2="0" y2="1"><stop stop-color="#f5fbff"/><stop offset=".22" stop-color="#a8b0bd"/><stop offset=".47" stop-color="#575f6c"/><stop offset=".58" stop-color="#e9f6ff"/><stop offset="1" stop-color="#656d77"/></linearGradient>'+
  '<linearGradient id="poly" x2=".18" y2="1"><stop stop-color="#4d5663"/><stop offset=".38" stop-color="#262d36"/><stop offset="1" stop-color="#0b1220"/></linearGradient>'+
  '<linearGradient id="glass" x2=".95" y2=".7"><stop stop-color="#414f65"/><stop offset=".45" stop-color="#19293c"/><stop offset=".47" stop-color="#07101b"/><stop offset="1" stop-color="#070c17"/></linearGradient></defs>';
 function art(id,beat){
  const render=draw.get(id);
  if(!render||beat<1||beat>3)throw Error('Action outside guide');
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -4 332 168" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+defs+render(id,beat)+'</svg>';
 }
 function pose(node,f){
  const numbers=key=>(node.dataset[key]||'').trim().split(/[ ,]+/).map(Number);
  let value=node.dataset.base||'';
  if(node.dataset.move){const [x,y]=numbers('move');value+=' translate('+x*f+' '+y*f+')'}
  if(node.dataset.turn){const [angle,x,y]=numbers('turn');value+=' rotate('+angle*f+' '+x+' '+y+')'}
  if(node.dataset.fade){const [a,b]=numbers('fade');node.setAttribute('opacity',String(a+(b-a)*f))}
  if(value)node.setAttribute('transform',value);
 }
 function attach(stage,id){
  const shell=stage.querySelector('.model-shell');
  const button=document.createElement('button');
  button.type='button';button.className='actionLens';button.hidden=true;
  button.setAttribute('aria-expanded','false');shell.append(button);
  const openDrawing=document.createElement('button');
  openDrawing.type='button';openDrawing.className='showDrawing';
  openDrawing.hidden=true;openDrawing.setAttribute('aria-expanded','false');
  openDrawing.onclick=()=>{
   if(beat<1||beat>3)return;
   if(!expanded)drawDetail();
   expand(!expanded);
   if(expanded)button.focus({preventScroll:true});
  };
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let expanded=false,beat=0,shapes=[],svg=null,zoom=1,cx=160,cy=80,wasDragged=false;
  const pointers=new Map(),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function fit(){
   if(!svg)return;
   const w=332/zoom,h=168/zoom;
   cx=clamp(cx,-6+w*.24,326-w*.24);cy=clamp(cy,-4+h*.24,164-h*.24);
   svg.setAttribute('viewBox',[cx-w/2,cy-h/2,w,h].join(' '));
  }
  const reset=()=>{zoom=1;cx=160;cy=80;pointers.clear();fit()};
  function expand(yes){
   expanded=yes;button.hidden=!yes;button.classList.toggle('focusLens',yes);
   openDrawing.setAttribute('aria-expanded',String(yes));
   openDrawing.textContent=yes?'Close drawing':'View action '+beat+' drawing';
   button.setAttribute('aria-expanded',String(yes));
   button.setAttribute('aria-label',yes?'Return to 3D model':'Enlarge action '+beat+' detail');
   button.title=yes?'Return to 3D model':'Enlarge detail';
   shell.classList.toggle('readingDetail',yes);reset();
  }
  button.onclick=e=>{if(wasDragged&&e.detail){wasDragged=false;return}expand(!expanded)};
  button.onkeydown=e=>{
   if(!expanded)return;
   if(e.key==='Escape')expand(false);
   else if(e.key==='Home')reset();
   else if(e.key==='+'||e.key==='=')control('near');
   else if(e.key==='-')control('far');
   else if(e.key.startsWith('Arrow')){
    cx+=(e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0)*20/zoom;
    cy+=(e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0)*20/zoom;fit()
   }else return;
   e.preventDefault();e.stopPropagation()
  };
  const magnify=f=>{zoom=clamp(zoom*f,.6,12);fit()};
  const measure=()=>{
   const [p,q]=[...pointers.values()];return q?[(p[0]+q[0])/2,(p[1]+q[1])/2,Math.hypot(p[0]-q[0],p[1]-q[1])]:[...p,0]
  };
  button.onwheel=e=>{if(expanded){e.preventDefault();magnify(Math.exp(clamp(-e.deltaY*.002,-.4,.4)))}};
  button.onpointerdown=e=>{
   if(pointers.size===0)wasDragged=false;
   if(!expanded)return;
   button.setPointerCapture(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY]);
   if(pointers.size>1)wasDragged=true
  };
  button.onpointermove=e=>{
   if(!expanded||!pointers.has(e.pointerId))return;
   const [x,y,d]=measure(),a=svg.getBoundingClientRect();
   pointers.set(e.pointerId,[e.clientX,e.clientY]);const [xx,yy,dd]=measure();
   if(!wasDragged&&Math.hypot(xx-x,yy-y)<1)return;
   wasDragged=true;
   const units=1/(svg.getScreenCTM()?.a||Math.min(a.width/332,a.height/168)*zoom);
   cx-=(xx-x)*units;cy-=(yy-y)*units;
   if(dd>12&&d>12)magnify(dd/d);else fit();
  };
  button.onpointerup=button.onlostpointercapture=button.onpointercancel=e=>pointers.delete(e.pointerId);
  function control(k){
   if(!expanded)return false;
   if(k==='expand'){expand(false);return false}
   if(k==='reset')reset();
   if(k==='near'||k==='far')magnify(k==='near'?1.25:.8);
   return true;
  }
  let phase=0;
  function drawDetail(){
   button.innerHTML=art(id,beat);
   svg=button.querySelector('svg');
   shapes=[...button.querySelectorAll('[data-move],[data-turn],[data-fade]')];
   for(const element of shapes){element.dataset.base=element.getAttribute('transform')||'';pose(element,phase)}
  }
  function update(index,within){
   if(index!==beat){
    beat=index;
    expand(false);button.replaceChildren();shapes=[];svg=null;
    openDrawing.hidden=beat<1||beat>3;
    const location=stage.querySelector('.lessonText .carLocation');
    if(location&&!openDrawing.isConnected)location.before(openDrawing);
   }
   const t=reduced.matches?1:clamp((within-.045)/.79,0,1),f=t*t*(3-2*t);
   phase=f;
   if(!expanded)return;
   for(const element of shapes)pose(element,f);
  }
  stage.addEventListener('viewchange',()=>expand(false));
  return {update,control};
 }
 return {attach,art,pose};
})();
