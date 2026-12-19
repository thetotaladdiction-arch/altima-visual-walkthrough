/* Interactive inspections. One normalized pose describes both directions. */
const inspections=(()=>{
 const names={
  look:['Separate','Reassemble'],baseline:['Separate','Reassemble'],
  plan:['Retract','Measure'],records:['Close book','Open book'],size:['Remove','Position'],
  layout:['Separate','Connect'],computer:['Unplug','Connect'],tools:['Take apart','Assemble'],
  kit:['Separate','Fit together'],park:['Inspect','Reset'],minus:['Inspect','Reset'],off:['Lift off','Seat clamp'],
  cover:['Lift cover','Refit cover'],screws:['Remove','Refit'],plugs:['Unplug','Connect'],
  mount:['Take apart','Reassemble'],trial:['Withdraw','Test fit'],main:['Unplug','Connect'],antenna:['Separate','Connect'],
  usb:['Unplug','Connect'],avm:['Separate','Connect'],label:['Separate','Connect'],reconnect:['Lift off','Seat clamp'],
  function:['Unplug','Connect'],activation:['Separate','Combine'],lens:['Cover lens','Uncover'],reverse:['Show rear','Show Park'],
  length:['Withdraw','Compare'],front:['See inside','Reset'],rear:['Open lid','Close lid'],door:['Separate','Reassemble'],
  boot:['Reveal','Reset'],mirror:['Take apart','Reassemble'],fix:['Clear away','Arrange'],
  permanent:['Take apart','Reassemble'],close:['Remove','Refit'],mounted:['Compare','Reset'],
  space:['Pack up','Arrange'],mats:['Roll up','Lay out'],dimensions:['Retract','Measure'],corners:['Offset','Align'],
  seams:['Roll up','Compare'],checkdrive:['Separate','Reassemble'],fault:['Unplug','Connect'],restore:['Take apart','Reassemble'],
  'tool-socket':['Take apart','Assemble'],'tool-bits':['Separate','Fit together'],'tool-torque':['Take apart','Assemble'],
  'tool-safegear':['Lay out','Pack up'],'tool-measurekit':['Extend','Retract'],'tool-holdtools':['Separate','Fit together']
 };
 function caution(id){
  if(['look','baseline'].includes(id))return "Exploded view only. The vent and climate layers separate here for visibility. Leave them installed for the radio swap.";
  if(['trial','close','checkdrive','restore'].includes(id))return "The vents and climate controls stay in place. Compare the screen and trim with your parked Altima and check that every control remains accessible.";
  if(['minus','park'].includes(id))return "Leave the clamp connected. Identify it only. The clock is an illustration. Use the full shutdown wait from Nissan before step 12.";
  if(['off','reconnect'].includes(id))return "Preview only. The animation is not a timer. Observe both Nissan waits and confirm the clamp torque before work.";
  if(id==='screws')return "Screw spots are drawn from Metra Figure B: two per side, and the lower pair hide behind brackets that angle inward. Not measured from your car. The animation does not set turns or torque.";
  if(id==='cover')return "Clip spots are drawn from Metra Figure A, not measured from your car. Lift close to each clip and never lever against the thin front edge.";
  if(id==='mirror')return "Illustration only. Keep the warning lamp at the inside corner of the door clear. Use Nissan’s instructions for access. Restore this door before starting the other side.";
  if(['door','boot','front','rear','permanent','length'].includes(id))return "Illustrative layers only. Use the correct service procedure. Do not cut, pry or drill from this view.";
  if(['corners','mats','space','fix','dimensions','seams'].includes(id))return "Example only. Get the actual pattern, placement and reference points from the matching calibration profile.";
  if(['avm','label','main','antenna','usb','fault','computer','plugs','layout','function'].includes(id))return "Example fittings. Check the labels and supplied diagram. Do not infer wiring or pin assignments from this view.";
  if(['mounted','reverse','lens','activation'].includes(id))return "Simulated screen. Keep the vehicle stationary and follow the parked test in the guide.";
  if(id==='size')return "Paper checks visibility and reach only. Remove it before driving. Never use this outline to drill.";
  if(id==='kit')return "Fit preview only. Leave the Nissan radio installed until Joying confirms the frame and wiring for your car.";
  if(id==='mount')return "Bare components. Verify actual support, lead clearance and access to the controls before fitting.";
  return "Illustrative movement. Follow the written checks before handling parts.";
 }
 const descriptions=fetch('inspect-voice/text.json').then(r=>r.json()).catch(()=>({}));
 const symbol=(path)=>'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>';
 const icons=[symbol('<path d="M3 8h4l6-5v18l-6-5H3zM17 8q4 4 0 8M20 5q6 7 0 14"/>'),symbol('<path d="M2 12h7M6 8l-4 4 4 4M22 12h-7m3-4 4 4-4 4M12 4v16" />'),symbol('<path d="M1 12h8M5 8l4 4-4 4M23 12h-8m4-4-4 4 4 4M12 4v16" />')];
 const playGlyph=symbol('<path d="M6 4v16l14-8z" fill="currentColor"/>');
 const pauseGlyph=symbol('<path stroke-width="5" d="M7 5v14M17 5v14"/>');
 const backGlyph=symbol('<path d="M4 10a8.5 8.5 0 1 1 1 7M4 4v6h6"/>');
 function markup(id){
  const labels=['Guided',...names[id]];
  return '<div class="modeChoices" role="group" aria-label="Choose an animation">'+labels.map((name,i)=>
   '<button type="button" data-study="'+i+'" aria-pressed="'+(!i)+'" '+(i?'disabled':'')+'>'+icons[i]+'<span>'+name+'</span></button>').join('')+'</div>'+
   '<div class="transport studyTools" hidden><div class="play-line">'+
   '<button type="button" class="run studyRun">'+playGlyph+'Play</button>'+
   '<button type="button" class="replay studyAgain" title="Restart motion" aria-label="Restart motion">'+backGlyph+'</button>'+
   '<span class="time studyClock"></span><select aria-label="Motion speed" class="speed studySpeed"><option value=".4">0.4×</option><option value=".65">0.65×</option><option value="1" selected>1×</option><option value="1.5">1.5×</option></select></div>'+
   '<input class="seek studySlide" type="range" aria-label="Move parts by hand" min="0" max="1000" value="0">'+
   '<div class="stageMarks" role="group" aria-label="Freeze the view"><button type="button" data-hold="0">Start</button><button type="button" data-hold=".5">Halfway</button><button type="button" data-hold="1">Finish</button></div>'+
   '<div class="speechline"><div class="studyCaption"><strong class="speaker studyTitle">Focus</strong><button type="button" class="hearDetail" disabled>'+icons[0]+' Listen</button></div><p class="subtitle studyNote"></p></div>'+
   '<p class="scopeHint">'+caution(id)+'</p></div>';
 }
 function attach(stage,id,api){
  const one=s=>stage.querySelector(s),all=s=>stage.querySelectorAll(s);
  const panel=one('.studyTools'),guided=one('.guideTools'),slide=one('.studySlide'),run=one('.studyRun'),voice=one('.hearDetail');
  const speed=one('.studySpeed'), clock=one('.studyClock'),heading=one('.studyTitle'),note=one('.studyNote');
  const buttons=[...all('[data-study]')], moves=[...all('[data-hold]')];
  const audio=new Audio();audio.preload="none";
  const detachMute=narrationMute.subscribe(muted=>{audio.muted=muted});
  let disposed=false,mode=0,lastInspection=0,playing=false,ready=false,at=0,raf=0,prev=0,lastFrame=-100,tip='';
  const duration=['screws','door','permanent','restore','mount','mirror','boot','cover'].includes(id)?10:8;
  const track=srTimeline(slide,{
   begin(){const was=playing;pause();return was},
   move(t){at=t/duration;repaint()},
   end(t,resume){at=t/duration;if(resume&&at<.9999)start();else repaint()}
  });
  track.setup([0,duration*.5,duration]);
  speed.addEventListener('change',()=>track.show(at*duration,Number(speed.value)));
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const speakerFlag=one('.model-flag');
  function displayVoice(on){
   voice.innerHTML=icons[0]+(on?' Stop':' Listen');
   voice.setAttribute('aria-label',on?'Stop the inspection tip':'Listen to the inspection tip');
  }
  function stopTip(){audio.pause();displayVoice(false)}
  function still(){playing=false;cancelAnimationFrame(raf);run.innerHTML=playGlyph+'<span>Play</span>';run.setAttribute('aria-label','Play motion')}
  function pause(){still();stopTip()}
  function repaint(){
   if(!mode||disposed)return;
   panel.classList.toggle('animating',playing);
   const actual=mode===1?at:1-at;
   api.render(actual,track.dragging());
   track.show(at*duration,Number(speed.value));
   for(const b of moves)b.setAttribute('aria-pressed',String(Math.abs(at-Number(b.dataset.hold))<.001));
   const state=at>=1?'Complete':playing?'Playing':at===0?'Ready':'Paused';
   if(heading.textContent!==state)heading.textContent=state;
  }
  function frame(ts){
   if(!playing||!mode||disposed)return;
   if(ts>lastFrame){
    at=Math.min(1,at+Math.max(0,Math.min(150,ts-prev))*Number(speed.value)/(duration*1000));
    prev=ts;lastFrame=ts;
    if(at>=1)still();
    repaint();
   }
   if(playing)raf=requestAnimationFrame(frame);
  }
  function start(){
   if(at>=.9999)at=0;
   playing=true;run.innerHTML=pauseGlyph+'<span>Pause</span>';run.setAttribute('aria-label','Pause motion');
   prev=performance.now();lastFrame=-100;cancelAnimationFrame(raf);repaint();raf=requestAnimationFrame(frame);
  }
  function frameStage(){
   if(disposed||stage.classList.contains('lesson')||stage.classList.contains('wide-view')||!stage.isConnected)return;
   const header=document.querySelector('.site-header')?.getBoundingClientRect().height||68;
   const top=stage.getBoundingClientRect().top;
   if(top<header+4||top>header+30)window.scrollBy({top:top-header-9,behavior:"instant"});
  }
  function choose(next,auto=true){
   if(disposed||next&&!ready)return;
   const last=mode;
   if(!last&&!next)return;
   const returning=!last&&lastInspection!==0;
   api.pauseGuide();pause();mode=next;
   if(mode){
    api.stopDevice();
    if(returning){
     if(lastInspection!==mode)at=1-at;
    }else{
     at=last&&last!==mode&&at>.001&&at<.999?1-at:0;
    }
    lastInspection=mode;
   }
   panel.hidden=!mode;guided.hidden=!!mode;stage.classList.toggle('inStudy',!!mode);
   stage.closest('.step-article')?.classList.toggle('viewingParts',!!mode);
   buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(mode===i)));
   stage.dispatchEvent(new CustomEvent('viewchange',{detail:mode}));
   speakerFlag.textContent=id==='kit'?'Fit preview · unverified':id==='screws'?'Figure B illustration':mode?'3D preview':'3D illustration';
   if(!mode){api.resumeGuide();return}
   note.textContent=tip||api.caption;
   if(auto&&!returning&&!reduced)start();else repaint();
   frameStage();
  }
  buttons.forEach((b,i)=>b.onclick=()=>{if(i&&mode===i){if(playing){pause();repaint()}else start()}else choose(i)});
  run.onclick=()=>{if(playing){pause();repaint()}else start()};
  one('.studyAgain').onclick=()=>{at=0;start();frameStage()};
  moves.forEach(b=>b.onclick=()=>{pause();at=Number(b.dataset.hold);repaint();frameStage()});
  voice.onclick=()=>{
   if(!audio.paused){stopTip();return}
   api.stopDevice();
   audio.currentTime=0;audio.play().catch(e=>{if(e.name!=="AbortError")displayVoice(false)});
  };
  audio.onplay=()=>displayVoice(true);
  audio.onended=audio.onpause=()=>displayVoice(false);
  audio.onerror=()=>{voice.disabled=true;voice.textContent='Text only'};
  descriptions.then(data=>{if(disposed||!data[id])return;tip=data[id];note.textContent=tip;
    voice.disabled=false;audio.src='inspect-voice/'+id+'.m4a';displayVoice(false)});
  return {active:()=>mode!==0,pause:()=>{pause();repaint()},guide:()=>choose(0),position:()=>({mode,at,lastInspection}),enable(saved){
    ready=true;buttons.forEach(b=>b.disabled=false);
    const picker=one('.viewSelect');if(picker)picker.disabled=false;
    if(saved&&[0,1,2].includes(saved.mode)){
     const savedAt=Number.isFinite(saved.at)?Math.max(0,Math.min(1,saved.at)):0;
     if(saved.mode){choose(saved.mode,false);at=savedAt;repaint()}
     else if([1,2].includes(saved.lastInspection)){lastInspection=saved.lastInspection;at=savedAt}
     return;
    }
    const hash=location.hash.split('/');
    if(hash[0]==='#motion'&&hash[1]===id)choose(hash[2]==='in'?2:1);
   },unavailable(){choose(0);ready=false;one('.modeChoices').hidden=true;one('.viewMenu')?.setAttribute('hidden','')},
   dispose(){disposed=true;detachMute();pause();audio.onplay=audio.onended=audio.onpause=audio.onerror=null;audio.removeAttribute('src');audio.load()}
  };
 }
 return {names,markup,attach};
})();

function motionIndex(groups,back,tag,escape){
 const chapter=(g,k)=>'<section class="motionGroup"><h2><small>'+String(k+1).padStart(2,"0")+'</small>'+escape(g.name)+'</h2><div class="motionGrid">'+g.steps.map(s=>{
  const thumb=s.id==='look'?'art/dash.svg':s.id==='park'?'art/sr-flash.svg':["minus","mount","avm","front","rear","boot","mirror","tools"].includes(s.id)?'art/plate-'+s.id+'.svg':'posters/'+s.id+'.jpg';
  const proof=altimaEvidence.get(s.id);
  if(proof.hold)return '<article class="motionCard"><a class="motionLead" href="#demo/'+s.id+'"><span><span class="eyebrow">'+escape(s.tag)+'</span><b>'+escape(s.title)+'</b><span class="motionGuided">Reference needed</span></span></a></article>';
  const [out,inside]=inspections.names[s.id];
  return '<article class="motionCard"><a class="motionLead" href="#demo/'+s.id+'"><img src="'+thumb+'" loading="lazy" alt=""><span><span class="eyebrow">'+escape(s.tag)+'</span><b>'+escape(s.title)+'</b><span class="motionGuided">Guided</span></span></a>'+
    '<div class="motionLinks"><a href="#motion/'+s.id+'">'+out+'</a><a href="#motion/'+s.id+'/in">'+inside+'</a></div></article>';
 }).join('')+'</div></section>';
 return '<div class="sceneTop"><label class="motionSearch"><input type="search" id="sceneQuery" aria-label="Find an animation" placeholder="Search animations"></label><a href="#drawings">Diagrams</a></div>'+
  '<div class="scopeHint"><b>Preview only until your checks pass.</b> Finish the fit and power checks in Prep before touching the radio. Use the matching service procedure for work order, fastener locations and torque.</div>'+
  '<p id="sceneCount" role="status">51 lessons and references</p>'+
  groups.map(chapter).join('');
}
function enableMotionSearch(groups){
 const input=document.getElementById('sceneQuery'),count=document.getElementById('sceneCount');
 const list=[...document.querySelectorAll('.motionCard')],sections=[...document.querySelectorAll('.motionGroup')];
 const index=groups.flatMap(g=>g.steps.map(s=>[g.name,s.tag,s.title,s.id,s.use,s.caption,s.actions.join(' '),inspections.names[s.id].join(' ')].join(' ').toLowerCase()));
 input.oninput=()=>{
   const words=input.value.toLowerCase().trim().split(/\s+/);
   let found=0;
   list.forEach((card,i)=>{card.hidden=!words.every(w=>index[i].includes(w));if(!card.hidden)found++});
   sections.forEach(el=>el.hidden=!el.querySelector('article:not([hidden])'));
   count.textContent=found?found+(found===1?' lesson or reference':' lessons or references'):'No matches. Try a shorter name.';
 };
}
