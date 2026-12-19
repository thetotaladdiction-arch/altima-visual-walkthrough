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
 function setup(times){
   cues=times;length=cues[cues.length-1];
   input.max=length;input.step=.01;input.min=0;
   total.textContent=fmt(length);marks.replaceChildren();
   for(const at of cues.slice(1,-1)){
     const mark=document.createElement('i');mark.style.left=100*at/length+'%';marks.append(mark)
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
 const data=Promise.all([fetch("narration.json").then(r=>r.json()),fetch("voice/timing.json").then(r=>r.json())]).catch(()=>null);
 const names={near:"Zoom in",far:"Zoom out",reset:"Reset view",left:"Rotate left",right:"Rotate right",expand:"Enlarge model"};
 const tips={
  home:"Exterior study · SR AWD",
  look:"Match the two knobs, vent tabs and hazard switch to the model.",
  kit:"Compare the two screens, then check the fit preview. The frame and wiring still need verification.",
  mount:"The screen, support and case separate so you can see their relationship.",
  cover:"The gap identifies the small cover. Use Nissan’s release procedure.",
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
  return '<div class="view-tools">'+(home?['left','right','far','near','reset']:['left','right','far','near','reset','expand']).map(k=>'<button type="button" data-camera="'+k+'" aria-label="'+names[k]+'" title="'+names[k]+'">'+glyphs[k]+'</button>').join("")+'</div>';
 }
 function markup(step){
  const isHome=!step,id=step?.id||'home';
  return '<div class="studio'+(isHome?' hero-studio':'')+'">'+
   '<div class="model-shell"><div class="model-render"><div class="srLoading" role="status">Building 3D view</div></div>'+
   '<div class="model-flag">3D illustration</div>'+tools(isHome)+
   '<span class="rotate-hint">Drag to move</span>'+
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
  const badge=evidence?.label||'3D illustration';
  if(step)stage.dataset.evidence=hold?'hold':'reference';
  stage.querySelector('.model-flag').textContent=badge;
  let alive=true, model, study=null, frame=0, tick=0,progress=0, current=-1, lineData=null, times=null, length=0,manualTime=0,manual=false,playing=false, last=0,expanded=false;
  let queuedTime=Number.isFinite(place?.time)?place.time:0;
  let trackUrl=null;const trackLoad=new AbortController();
  const audio=home?null:voice, reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let syncTime=0;
  const one=k=>stage.querySelector(k), many=k=>stage.querySelectorAll(k);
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
   study?.unavailable();host.classList.remove("live");
   const still=new Image();still.className='poster';still.src='posters/'+id+'.jpg';still.alt='Rendered illustration. Live 3D is unavailable.';host.replaceChildren(still);
   stage.classList.add('static-view');one('.model-flag').textContent=evidence?badge+' - still':'Model still';
   one(".rotate-hint").textContent=home?"Exterior study":"Drag the timeline for narration";
  }
  if(hold){host.replaceChildren(altimaEvidence.card(id,true));stage.classList.add('static-view');}
  else import('./studio.js?v=26').then(async lib=>{
   if(!alive||serial!==version)return;
   const result=await lib.buildModel(host,id,()=>alive&&serial===version);
   if(!alive){result?.dispose();return;}
   model=result;displayLight();host.classList.add('live');model?.render(progress,false,syncTime);
   if(model?.hasStudy)study?.enable(place?.inspection);else if(study)study.unavailable();
   model?.restoreView(place?.view);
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
   if(k==="expand"){expanded=!expanded;detailed();return}
   model?.control(k);
  });
  const kill=()=>{
   alive=false;canvasRef?.removeEventListener('webglcontextlost',lostDisplay);canvasRef?.removeEventListener('webglcontextrestored',restoreDisplay);book?.dispose();releaseImage();cancelAnimationFrame(frame);study?.dispose();model?.dispose();model=null;host.classList.remove("live");
   document.removeEventListener("keydown",onKey);
   if(audio){audio.onpause=audio.onplay=audio.onended=audio.ontimeupdate=audio.onerror=audio.onloadedmetadata=null;audio.pause();audio.removeAttribute('src');audio.load();trackLoad.abort();if(trackUrl)URL.revokeObjectURL(trackUrl);}
  };
  teardown=kill;
  if(home)return;

  const guided=k=>one('.guideTools '+k);
  const run=guided('.run'),slider=guided('.seek'),subtitle=guided('.subtitle'),speed=guided('.speed');
  const track=srTimeline(slider,{
   begin(){const was=playing||waiting;held=false;pauseGuide();return was},
   move(t){update(t)},
   end(t,resume){seek(t);if(resume&&t<length-.04)play()}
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
     current=i;
     book?.update(i);
     many('[data-cue]').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
     actions.forEach((el,j)=>el.classList.toggle("in-focus",j===i-1));
     check?.classList.toggle("in-focus",i===4);
     guided('.speaker').textContent=i===0&&!playing&&t<.03?'What to see':titles[i];
     subtitle.textContent=i===0&&!playing&&t<.03?tips[id]||step.caption:lineData[i];
    }
    track.show(t,Number(speed.value));
    const within=Math.min(1,Math.max(0,(t-times[i])/(times[i+1]-times[i])));
    progress=(i+within)/5;
    if(id==='kit')one('.model-flag').textContent=badge;
    syncTime=t;
    book?.follow(t,i,lineData[i],playing,length);
    model?.render(progress,false,t,track.dragging());
  }
  function refreshButton(){
   const rest=waiting?'Loading':held?'Replay':manual?'Animate':id==='look'&&syncTime<.06?'Play guide':syncTime>=length-.04?'Replay':'Play';
   run.innerHTML=(playing||waiting?glyphs.pause:rest==='Replay'?glyphs.replay:glyphs.play)+'<span>'+(playing?'Pause':rest)+'</span>';
   run.setAttribute('aria-label',waiting?'Cancel pending playback':playing?'Pause demonstration':held?'Replay action':rest==='Replay'?'Replay lesson':manual?'Play animation':'Play narration');
  }
  function setPlaying(flag){
   if(!alive)return;
   playing=flag;refreshButton();
   if(length&&current>=0&&!study?.active())book?.follow(syncTime,current,lineData[current],playing,length);
   if(flag){current=-1;last=performance.now();cancelAnimationFrame(frame);frame=requestAnimationFrame(loop)}
   else cancelAnimationFrame(frame);
  }
  function loop(ts){
   if(!alive||!playing)return;
   if(ts>tick){
    tick=ts;
    if(manual)manualTime+=Math.min(.2,(ts-last)/1000)*Number(speed.value);
    const t=manual?manualTime:audio.currentTime;last=ts;
    if(!manual&&!audio.seeking&&t<length-.025)natural=true;
    if(book?.byAction()&&current>=0&&current<4&&t>=times[current+1]){
     const at=times[current+1]-.001;
     held=true;pauseGuide();seek(at);
     return;
    }
    update(t);
    if(manual&&t>=length){held=!!book?.byAction();setPlaying(false);return}
   }
   frame=requestAnimationFrame(loop);
  }
  const pauseGuide=()=>{waiting=false;natural=false;audio.pause();setPlaying(false)};
  study=inspections.attach(stage,id,{
    pauseGuide,caption:step.caption,stopDevice:()=>legacy?.(),render:(t,drag)=>model?.render(t,true,undefined,drag),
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
   if(held){held=false;seek(times[Math.max(0,current)]+.01)}
   else if((manual?manualTime:audio.currentTime)>=length-.05)seek(0);
   legacy?.();audio.playbackRate=Number(speed.value);
   if(manual){setPlaying(true);return}
   audio.play().catch(e=>{
    if(!alive||e.name==="AbortError")return;
    if(audio.error)fallback();else{guided('.speaker').textContent="Playback paused";subtitle.textContent="Press Play to resume.";}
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
   natural=false;held=!!book?.byAction();setPlaying(false);update(length);
   if(!held&&book?.active()&&!document.hidden&&!document.querySelector('dialog[open]'))flow.advance?.();
  };
  // A timeupdate from the old media position must never undo a gesture or a cue hold.
  audio.ontimeupdate=()=>{if(playing&&!manual&&document.hidden)pauseGuide()};
  audio.onerror=()=>{if(!alive||manual)return;
   if(trackUrl){waiting=playing||waiting;queuedTime=syncTime;URL.revokeObjectURL(trackUrl);trackUrl=null;audio.src="voice/"+id+".m4a"}
   else fallback()
  };
  run.onclick=()=>playing||waiting?pause():play();
  speed.onchange=()=>{audio.playbackRate=Number(speed.value);try{sessionStorage.setItem('altimaSpeed',speed.value)}catch{}};
  try{const saved=sessionStorage.getItem('altimaSpeed');if(['.8','1','1.15','1.3'].includes(saved))speed.value=saved}catch{}
  speed.addEventListener('change',()=>track.show(syncTime,Number(speed.value)));
  guided('.replay').onclick=()=>{if(times){held=false;seek(times[Math.max(0,current)]+.01);play()}};
  function jump(i,playIt=false){
   if(!times)return;
   playIt=playIt||(playing&&book?.active()&&!book?.byAction());
   held=false;
   if(book?.active())pauseGuide();
   study.guide();seek(times[i]+.01);
   if(playIt)play()
  }
  book=lessons.setup(stage,step,{
   navigate:flow.to,resume:flow.resume,pause:()=>pause(),goto:i=>jump(i),stopVoice:()=>legacy?.(),resize:()=>model?.resize(),
   collapse:()=>{if(expanded){expanded=false;detailed()}}
  });
  if(flow.expanded&&!hold){expanded=true;detailed()}
  many('[data-cue]').forEach(b=>b.onclick=()=>jump(Number(b.dataset.cue)));
  actions.forEach((li,i)=>{
    const button=li.querySelector('button');
    if(button)button.onclick=()=>flow.resume(()=>jump(i+1,true));
  });
  session={book,expand:()=>{if(!expanded&&!hold){expanded=true;detailed()}},remember:()=>({
    // Restore the check without firing a second audio-ended event.
    time:length?syncTime:queuedTime,held,reading:book?.readPosition(),
    view:model?.view()||place?.view,inspection:study.position()
   })};
  const navButtons=stage.querySelectorAll('.lessonNav button');
  navButtons.forEach(b=>b.disabled=true);
  data.then(d=>{
   if(!alive)return;
   lineData=d?.[0]?.[id]||[step.title,...step.actions,step.check];
   times=d?.[1]?.[id]||[0,5,13,21,29,36];length=times[5];
   track.setup(times);lockControls(false);
   audio.onloadedmetadata=()=>{if(alive&&!manual){
    if(queuedTime>0&&!track.dragging())seek(queuedTime);
    if(waiting&&!document.hidden&&!study?.active()&&!track.dragging())play();
    else{waiting=false;refreshButton()}
   }};
   one('.duration').textContent=fmt(length);
   held=!!place?.held&&!!book.byAction();
   manualTime=queuedTime=Math.max(0,Math.min(length,queuedTime));
   update(queuedTime);refreshButton();book.restoreReading(place?.reading);
   navButtons.forEach(b=>b.disabled=false);
   if(!d?.[1]?.[id])return fallback();
   if(flow.auto&&book.active()&&!study.active()&&!document.hidden)play();
   if(flow.auto&&(id==='look'||location.protocol==='file:')){
    audio.src='voice/'+id+'.m4a';return
   }
   const path="voice/"+id+".m4a";
   // Keep this chapter seekable even if a static host does not support byte ranges.
   fetch(path,{signal:trackLoad.signal}).then(res=>{
     if(!res.ok)throw Error("Audio unavailable");
     return res.arrayBuffer()
   }).then(buf=>{
     if(!alive)return;
     trackUrl=URL.createObjectURL(new Blob([buf],{type:"audio/mp4"}));
     audio.src=trackUrl;
   }).catch(()=>{
     if(!alive)return;
     audio.src=path;
   });
  });
 }
 return {markup,launch,stop,pause:()=>pause(),session:()=>session};
})();
