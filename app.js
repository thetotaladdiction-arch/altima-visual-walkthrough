'use strict';
/* Altima SR guide, version 61. No libraries: CSS and the Web Animations API.
   All step text comes from content.js (GUIDE). All times come from voice/timing.json.
   1 helpers  2 guide data  3 memory  4 pages and addresses  5 voice  6 live 3D  7 flat pictures
   8 shared pieces  9 home  10 job  11 player  12 sheet  13 buy  14 finish  15 more pages  16 start */

/* ================= 1. HELPERS ================= */
const V='?v=68';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const beside=matchMedia('(orientation:landscape) and (max-height:560px),(min-width:900px) and (min-height:561px)'); // words beside the picture
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
/* running text: words with a hyphen stay on one line */
const txt=s=>esc(s).replace(/[\w.’]{1,12}-[\w’]{1,12}(?![\w-])/g,'<span class="nb">$&</span>');
const make=s=>{const t=document.createElement('template');t.innerHTML=s.trim();return t.content.firstElementChild};
const ico=(n,c='')=>`<svg class="i ${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const CHECK='<svg class="i chk" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="m5.600 12.600 4.200 4.200 8.800-9.400"/></svg>';
const mmss=t=>{t=Math.max(0,Math.floor(t+.02));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
const spoken=t=>{t=Math.round(t);const m=Math.floor(t/60),s=t%60;return (m?m+(m===1?' minute ':' minutes '):'')+s+(s===1?' second':' seconds')};
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40);
const say=t=>{const l=$('#live');l.textContent='';setTimeout(()=>l.textContent=t,40)};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
/* A real spring, sampled once. It settles without a visible bounce. */
const SPRING=(()=>{
 if(!CSS.supports('transition-timing-function','linear(0, 1)'))return 'cubic-bezier(.22,1,.36,1)';
 const z=.84,w=8.6,d=w*Math.sqrt(1-z*z),out=[];
 for(let i=0;i<=44;i++){const t=i/44,e=Math.exp(-z*w*t);out.push((1-e*(Math.cos(d*t)+z*w/d*Math.sin(d*t))).toFixed(4))}
 out[44]='1';return 'linear('+out.join(',')+')';
})();
const OUT='cubic-bezier(.22,1,.36,1)',GLIDE='cubic-bezier(.5,.04,.12,1)',IN='cubic-bezier(.5,0,.9,.4)';
/* Animate to a value from wherever the element is right now, so every motion can be interrupted. */
function to(el,props,{ms=460,ease=SPRING,delay=0}={}){
 const now=getComputedStyle(el),from={};
 for(const k in props)from[k]=now[k];
 el._to?.cancel();
 for(const k in props)el.style[k]=props[k];
 if(calm.matches||!ms)return Promise.resolve();
 el._to=el.animate([from,props],{duration:ms,easing:ease,delay,fill:'backwards'});
 return el._to.finished.catch(()=>{});
}
const anim=(el,frames,o)=>el&&!calm.matches?el.animate(frames,{fill:'backwards',easing:OUT,...o}):null;
const rise=(els,{y=16,gap=45,delay=120,ms=600}={})=>els.forEach((e,i)=>anim(e,[{opacity:0,transform:`translateY(${y}px)`},{opacity:1,transform:'none'}],{duration:ms,delay:delay+Math.min(i,9)*gap}));
/* thread: one path string of straight stitches along an arc */
function stitches(cx,cy,r,a0,a1,n,fill=.6,shift=0){
 let d='';const step=(a1-a0)/n,R=Math.PI/180,p=a=>`${(cx+r*Math.cos(a)).toFixed(2)} ${(cy+r*Math.sin(a)).toFixed(2)}`;
 for(let i=0;i<n;i++){const a=(a0+(i+shift)*step)*R,b=a+step*fill*R;if(b/R>a1+.01)continue;d+=`M${p(a)}L${p(b)}`}
 return d;
}
const arc=(cx,cy,r,a0,a1)=>{const R=Math.PI/180,p=a=>`${(cx+r*Math.cos(a*R)).toFixed(2)} ${(cy+r*Math.sin(a*R)).toFixed(2)}`;return `M${p(a0)}A${r} ${r} 0 ${a1-a0>180?1:0} 1 ${p(a1)}`};
/* small ring with one group of stitches for each step */
function ringSvg(done,total){
 const gap=total>1?Math.min(14,110/total):0,span=(360-gap*total)/total,n=Math.max(1,Math.round(span/13));let a='',b='';
 for(let i=0;i<total;i++){const s=-90+gap/2+i*(span+gap),p=stitches(33,33,30,s,s+span,n,.68);if(i<done)b+=p;else a+=p}
 return `<svg viewBox="0 0 66 66" aria-hidden="true"><path class="st todo" d="${a}"/><path class="st did" d="${b}"/></svg>`;
}
const ring=(done,total)=>`<div class="mini" role="img" aria-label="${done} of ${total} done">${ringSvg(done,total)}<b>${done}<span>/${total}</span></b></div>`;

/* ================= 2. GUIDE DATA ================= */
const LESSON=GUIDE.lessons,JOBS=GUIDE.jobs,BUY=GUIDE.buy;
const JOB={},STEP={},AT={}; // AT: lesson id to its step
JOBS.forEach(j=>{JOB[j.id]=j;j.steps.forEach((s,i)=>{s.lessons=s.lessons.filter(id=>LESSON[id]);s.job=j;s.n=i+1;STEP[s.id]=s;s.lessons.forEach(id=>AT[id]=s)})});
const ORDER=JOBS.flatMap(j=>j.steps);
const STAGES=[{id:'buy',name:BUY.name},...JOBS];
const TOOLLESSONS=Object.keys(LESSON).filter(id=>id.startsWith('tool-'));
const MORE=GUIDE.more||[];
let TIMES={},SCENE={}; // voice times of today, and the times the older scenes were drawn for
/* a lesson without a recording still has a clock: about 160 words a minute */
function timesOf(id){
 if(TIMES[id]?.length===6)return TIMES[id];
 let t=0;return TIMES[id]=[0,...LESSON[id].lines.map(x=>t+=1.4+(x.do+' '+(x.how||'')).trim().split(/\s+/).length*.36)].map(x=>+x.toFixed(2));
}
/* which scene shows a line: GUIDE.views[lesson][line] is "scene from to" in fifths of that scene, also backwards. A fourth word keeps the whole view instead of moving in on a part */
const VIEWS=GUIDE.views||{};
function shot(id,i,w=0){
 const v=GUIDE.modelViews?.[id]?.[i]||VIEWS[id]?.[i],[scene,a,b,far]=v?v.split(' '):[id,i,i+1],u=clamp(+a+(b-a)*w,0,5),k=Math.min(4,Math.floor(u+1e-6)),c=SCENE[scene]||timesOf(LESSON[scene]?scene:id);
 return {id:scene,wide:!!far,k:Math.min(4,Math.floor(Math.min(+a,+b)+.001)),p:u/5,t:c[k]+(u-k)*(c[k+1]-c[k])};
}
const linesOf=step=>{
 let at=0,n=0;const parts=step.lessons.map(id=>{const c=timesOf(id),p={id,lesson:LESSON[id],start:at,cut:c,end:at+c[5]};at+=c[5];return p});
 const lines=parts.flatMap(p=>p.lesson.lines.slice(0,5).map((x,i)=>({...x,part:p,i,n:n++,from:p.start+p.cut[i],to:p.start+p.cut[i+1]})));
 return {parts,lines,total:at};
};
const poster=view=>{const id=view==='mechanical-key'?'park':view;return `posters/${beside.matches?"w":"p"}/${id}.webp${V}`;};const thumb=id=>`posters/t/${id}.webp${V}`;
const picture=(id,cls='',lazy=true)=>`<img class="${cls}" src="${thumb(id)}" alt="" width="288" height="192"${lazy?' loading="lazy"':''} data-old="posters/${id}.jpg${V}">`;
document.addEventListener('error',e=>{const o=e.target?.dataset?.old;if(o){e.target.removeAttribute('data-old');e.target.src=o}},true); // no small picture yet: use the large one

/* ================= 3. MEMORY =================
   New progress lives in one new place. The old site's saved data is read once and never changed. */
const KEY='altima61';
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
let state=read(KEY);
const firstRun=!state;
state={done:{},own:{},ticks:{},have:{},extra:[],notes:{},pos:{},at:'',sound:true,begun:false,hinted:false,...state};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}};
const TOOLS=(BUY.folds||[]).find(f=>f.id==='tools')?.items||[];
if(firstRun){
 const old=read('altimaSolo_2')||{},walked=new Set(Array.isArray(old.done)?old.done:[]);
 for(const s of ORDER)if(s.lessons.length&&s.lessons.every(id=>walked.has(id)||id==='refit'&&walked.has('close')))state.done[s.id]=true;
 const last=old.visited?old.last:read('altimaWalk_1')?.last;
 if(AT[last]){state.at=last;state.begun=true;state.pos[AT[last].id]={n:AT[last].lessons.indexOf(last)*5}}
 if(walked.size)state.begun=true;
 if(old.fields)state.notes={...old.fields};
 try{if(localStorage.getItem('altimaNarrationMuted')==='1')state.sound=false}catch{}
 const ticked=read('altima-shopping-owned-tools'),mine=Array.isArray(ticked)?ticked:['drill'];
 for(const [k,test] of Object.entries({trim:/trim/i,socket:/socket/i,phillips:/phillips/i})){const t=TOOLS.find(x=>test.test(x.name));if(t&&mine.includes(k))state.have[slug(t.name)]=true}
 state.extra=[{name:'Drill',have:mine.includes('drill')}];
 save();
}
if(!state.shop62){
 for(const [name,targets] of Object.entries({"Phillips screwdriver and flashlight":[2,3],"Bendy magnet stick and small bags":[16,17],"Two thick towels, painter’s tape, marker, ruler":[9,10,15,11],"Safety glasses, dry rubber glove, strap, two wheel chocks":[5,6,7,8],"Small torque wrench in inch-pounds":[4]}))if(state.have[slug(name)])for(const n of targets)state.have[slug(TOOLS[n].name)]=true;
 state.shop62=true;save();
}
const tickCount=(key,n)=>(state.ticks[key]||[]).slice(0,n).filter(Boolean).length;
const count=g=>g.id==='buy'?[BUY.products.filter(p=>state.own[p.id]).length,BUY.products.length]:[g.steps.filter(s=>state.done[s.id]).length,g.steps.length];
const full=g=>{const [a,b]=count(g);return a===b};
const nextIn=j=>j.steps.find(s=>!state.done[s.id]);
/* where to go on: the step you were in, else the next open one after it */
function resume(){
 const s=AT[state.at];
 if(s&&!state.done[s.id])return s;
 const from=s?ORDER.indexOf(s)+1:0;
 return ORDER.slice(from).find(x=>!state.done[x.id])||ORDER.find(x=>!state.done[x.id])||null;
}
/* only the step you were last in opens in the middle. Any other starts at its first line, so nothing is skipped */
function placeIn(step){const p=state.done[step.id]||AT[state.at]!==step?null:state.pos[step.id];return p&&p.n>0&&p.n<step.lessons.length*5?p:null}
const PAGENAMES=['buy','more','steps','tools','drawings','gallery','sources','notes'];
const hashOf=id=>'#'+(PAGENAMES.includes(id)&&AT[id]?AT[id].job.id+'/'+id:id);
const stepHref=step=>hashOf(step.lessons[Math.floor((placeIn(step)?.n||0)/5)]||step.lessons[0]);

/* ================= 4. PAGES AND ADDRESSES =================
   Every page is built fresh, slides in, and is thrown away when you leave.
   What you leave behind (scroll place, line, open folds) is kept with the history entry, so Back lands exactly there. */
const app=$('#app');
const OLD={parts:'buy',toolbox:'tools',animations:'gallery',compare:'notes',ready:'prep',finished:'finish/cameras','screen-end':'finish/screen','cameras-end':'finish/cameras','screen-checks':'screen','camera-checks':'cameras',radioFit:'screen',proof0:'screen',proof1:'cameras',proof2:'cameras',proof3:'cameras',proof4:'cameras',watch:'look',details:'home',directory:'more','drawings/pdf':'drawings','drawings/car':'drawings/1'};
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function parse(hash){
 let h=hash.replace(/^#\/?/,'').replace(/\/+$/,'');try{h=decodeURIComponent(h)}catch{}
 if(own(OLD,h))h=OLD[h];
 const [a,b='',c='']=h.split('/');
 if(a==='zoom'){const i=DRAWINGS.findIndex(d=>h.slice(5).endsWith(d.src));return i<0?{page:'drawings'}:{page:'draw',i}}
 if((a==='demo'||a==='motion')&&own(LESSON,b))return {page:'play',id:b,solo:true};
 if(a==='ref'&&own(LESSON,c))return {page:'play',id:c,solo:true};
 if(own(JOB,a)&&b&&own(LESSON,b))return {page:'play',id:a==='screen'&&b==='close'&&LESSON.refit?'refit':b};
 if(own(JOB,a))return {page:'job',id:a};
 if(a==='drawings'&&DRAWINGS[b-1])return {page:'draw',i:b-1};
 if(PAGENAMES.includes(a))return {page:a};
 if(own(LESSON,a))return {page:'play',id:a,solo:!AT[a]};
 if(a==='finish'&&own(JOB,b))return {page:'finish',id:b};
 return {page:'home'};
}
let cur=null,places={},serial=0;
try{places=JSON.parse(sessionStorage.getItem('altima61.places'))||{}}catch{}
const newKey=()=>Date.now().toString(36)+(serial++).toString(36);
const focusMark=()=>{const e=document.activeElement?.closest?.('[data-key],a[href],[id]');return !e||e===app?'':e.dataset.key?`[data-key="${CSS.escape(e.dataset.key)}"]`:e.id?'#'+CSS.escape(e.id):`a[href="${CSS.escape(e.getAttribute('href'))}"]`};
function keepPlace(){
 if(!cur)return;
 const el=cur.page.el;
 places[cur.key]={...cur.page.keep?.(),y:$$('.scroll',el).concat(el).map(e=>Math.round(e.scrollTop)),folds:$$('.fold>button[aria-expanded=true]',el).map(b=>b.dataset.key),focus:focusMark()};
 const keys=Object.keys(places);if(keys.length>60)delete places[keys[0]];
 try{sessionStorage.setItem('altima61.places',JSON.stringify(places))}catch{}
}
function go(hash,{replace=false,place=null,dir=1}={}){
 if(!replace&&cur&&hash===cur.hash&&!place)return;
 keepPlace();
 const st=replace&&cur?{k:newKey(),i:cur.i,from:cur.from}:{k:newKey(),i:(cur?.i??-1)+1,from:cur?cur.page.name:''};
 history[replace?'replaceState':'pushState'](st,'',hash);
 show(hash,st,dir,place);
}
/* the control at the top left always returns to the page you came from */
function goBack(){if(cur.from&&history.state?.k===cur.key)history.back();else go(cur.page.up||'#home',{replace:true,dir:-1})}
addEventListener('popstate',()=>{
 const hash=location.hash||'#home';let st=history.state,dir=1;
 keepPlace();
 if(!st?.k){st={k:newKey(),i:(cur?.i??-1)+1,from:cur?cur.page.name:''};history.replaceState(st,'',hash)}
 else dir=st.i<=(cur?.i??0)?-1:1;
 show(hash,st,dir,places[st.k]);
});
addEventListener('pagehide',keepPlace);
function show(hash,st,dir,place){
 const old=cur,r=parse(hash);
 sheet.shut(true);
 old?.page.stop?.();
 const page=PAGES[r.page](r,place||{});
 cur={page,key:st.k,hash,i:st.i,from:st.from||''};
 const el=page.el;
 app.append(el);backName();
 document.title=(r.page==='home'?'':page.name+' | ')+'Altima SR install guide';
 if(place?.folds)$$('.fold>button',el).forEach(b=>{const o=place.folds.includes(b.dataset.key);if(o!==(b.getAttribute('aria-expanded')==='true'))fold(b,o,true)});
 page.start?.();
 if(place?.y)$$('.scroll',el).concat(el).forEach((e,i)=>{e.scrollTop=place.y[i]||0});
 watchTop(el);
 const target=place?.focus&&$(place.focus,el)||$('[data-focus]',el)||el;
 if(target===el)el.tabIndex=-1;
 if(old||place?.focus)target.focus({preventScroll:true});
 if(old)swap(old.page.el,el,dir);
}
/* the Back button names the page it leads to; where that name does not fit it just says Back */
function backName(){
 const name=cur.from||cur.page.upName||'Home';
 $$('.backto',cur.page.el).forEach(b=>{$('.sr',b).textContent='Back to '+name;const s=$('b',b);s.textContent=name==='More'&&cur.page.el.classList.contains('play')?'Back':name;if(s.scrollWidth>s.clientWidth)s.textContent='Back'});
}
addEventListener('resize',()=>cur&&backName());
document.fonts?.ready.then(()=>cur&&backName());
/* going forward moves into the car, going back moves out of it */
function swap(a,b,dir){
 a.inert=true;
 if(calm.matches){a.remove();return}
 a.style.zIndex=1;b.style.zIndex=2;
 a.animate([{opacity:1,transform:'none'},{opacity:0,transform:dir>0?'scale(1.05)':'scale(.97)'}],{duration:180,easing:'ease-out',fill:'forwards'}).finished.then(()=>a.remove(),()=>a.remove());
 b.animate(dir>0?[{opacity:0,transform:'scale(.955)'},{opacity:1,transform:'none'}]:[{opacity:0,transform:'scale(1.05)'},{opacity:1,transform:'none'}],{duration:540,delay:120,easing:OUT,fill:'backwards'});
}
/* the small title shows once the large one has scrolled away */
function watchTop(el){
 const fix=$('.fix',el),h=$('h1',el);if(!fix||!h)return;
 const set=()=>fix.classList.toggle('deep',!beside.matches&&h.getBoundingClientRect().bottom<fix.getBoundingClientRect().bottom-6);
 el.addEventListener('scroll',set,{passive:true});set();
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
 e.preventDefault();
 const step=STEP[a.dataset.step];
 if(step)flyFrom(a);
 go(a.getAttribute('href'),{place:step?placeIn(step):null});
});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b)return;
 const f=ACTS[b.dataset.act];if(f)f(b,e);
});
const ACTS={back:goBack};

/* ================= 5. VOICE ================= */
const voice=(()=>{
 const el=new Audio();el.preload='auto';el.setAttribute('playsinline','');
 const urls=new Map();
 let open=false,now='',requested='',epoch=0,stopMetadata=null,stopStart=null;

 function cancel(){
  epoch++;requested='';
  stopMetadata?.();stopStart?.();
  el.pause();
 }
 /* phones allow sound only after a touch, so the first touch plays a moment of silence */
 function unlock(){if(open)return;open=true;if(!now){el.src='data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';el.play().catch(()=>{})}}
 function load(id){
  if(!urls.has(id)){
   const recording=fetch('voice/'+id+'.m4a'+V)
    .then(r=>r.ok?r.blob():Promise.reject())
    .then(b=>URL.createObjectURL(b))
    .catch(()=>{if(urls.get(id)===recording)urls.delete(id);return ''});
   urls.set(id,recording);
   for(const k of urls.keys()){
    if(urls.size<=4)break;
    if(k===id||k===now||k===requested)continue;
    urls.get(k).then(u=>u&&URL.revokeObjectURL(u));urls.delete(k);
   }
  }
  return urls.get(id);
 }
 function metadata(id,url){
  const switchSource=now!==id||el.src!==url||!!el.error;
  if(!switchSource&&el.currentSrc===url&&el.readyState>=1)return Promise.resolve(true);
  return new Promise(resolve=>{
   const finish=ok=>{
    if(stopMetadata!==abort)return;
    stopMetadata=null;
    el.removeEventListener('loadedmetadata',loaded);
    el.removeEventListener('error',failed);
    resolve(ok);
   };
   const abort=()=>finish(false);
   const loaded=()=>{if(el.currentSrc===url&&el.readyState>=1)finish(true)};
   const failed=()=>{if(el.src===url&&el.error&&(!el.currentSrc||el.currentSrc===url))finish(false)};
   stopMetadata=abort;
   el.addEventListener('loadedmetadata',loaded);
   el.addEventListener('error',failed);
   if(switchSource){now=id;el.src=url}
   loaded();failed();
  });
 }

 /* A cancelled request may finish downloading, but may not select or seek the shared player. */
 async function cue(id,t){
  const mine=epoch;requested=id;
  const url=await load(id);
  if(mine!==epoch||!url)return false;
  const ready=await metadata(id,url);
  if(mine!==epoch||!ready)return false;
  if(Math.abs(el.currentTime-t)>.02)el.currentTime=t;
  return true;
 }

 function start(){
  return new Promise(resolve=>{
   let deadline;
   const finish=ok=>{
    if(stopStart!==abort)return;
    stopStart=null;clearTimeout(deadline);resolve(ok);
   };
   const abort=()=>finish(false);
   stopStart=abort;
   deadline=setTimeout(()=>{if(stopStart===abort)cancel()},7000);
   try{Promise.resolve(el.play()).then(()=>finish(true),()=>finish(false))}
   catch{finish(false)}
  });
 }
 return {el,unlock,load,cue,start,cancel};
})();
addEventListener('pointerup',voice.unlock,{once:true,capture:true});

/* ================= 6. LIVE 3D =================
   One model is alive at a time. studio.js owns the gestures: one finger turns, pinch or wheel zooms,
   two fingers move and twist. A still picture stands in while the model loads, or when 3D is missing. */
let engine=null;
const getEngine=()=>engine||=import('./studio.js'+V).catch(e=>{engine=null;throw e});
const viewHtml=(cls,inner='')=>`<div class="view studio ${cls}"><img class="poster" alt="" draggable="false"><div class="model-render"></div>${inner}<p class="part" hidden></p></div>`;
/* The models name their parts for builders. The guide calls them by the words of its steps. */
const PLAIN=[
 [/negative polarity mark/i,'Minus sign',/minus sign/i],
 [/negative battery (clamp|post).*/i,'Minus $1',/clamp|post\b/i],
 [/negative clamp pinch nut/i,'Minus clamp nut',/\bnut\b/i],
 [/^clamp nut$/i,'Clamp nut',/\bnut\b/i],
 [/positive (battery )?(clamp|post|terminal).*/i,'Plus side',/\bplus\b/i],
 [/insulating terminal cover/i,'Cover for the clamp',/clamp|cover/i],
 [/battery insulation flap/i,'Battery cover flap'],
 [/battery current sensor.*/i,'Battery sensor'],
 [/^(ratchet|screwdriver)$/i,'$1',/\btools?\b|ratchet|screwdriver/i],
 [/avm360 socket/i,'AVM360 socket',/avm360/i],
 [/original radio/i,'Factory radio',/radio|factory screen/i],
 [/13\.3-inch replacement display|joying display|radio display/i,'New screen',/\bscreen|picture|\bapp\b|\bpage\b|settings|menu|\bcode/i],
 [/(left|right|front|rear) (feed|view)$/i,'$1 picture',/picture/i],
 [/opaque (camera test )?card|direction card/i,'Card in front of a camera',/\blens|letters|\bcard/i],
 [/four-way camera breakout/i,'Four-camera harness',/harness|\bleads?\b/i],
 [/(left|right|front|rear) id tag/i,'$1 label',/\bwords?\b.*(cable|end)|label/i],
 [/(left|right) tag at (first|second) end/i,'$1 label, $2 end',/\bwords?\b|label/i],
 [/disconnected camera extension/i,'Camera extension cable',/\bcables?\b/i],
 [/gear selector boot/i,'Shifter cover'],
 [/automatic shift lever|gear selector/i,'Shifter',/\bshift|\b(to|in|out of) [PR]\b/],
 [/^park( indicator)?$/i,'Gear letter',/\b(to|in) P\b/],
 [/selector surround/i,'Shifter frame'],
 [/plastic trim lever/i,'Thin flat tool',/flat tool|plastic tool|trim tool/i],
 [/metric tape|tape hook/i,'$&',/25-foot|centimeters/i],
 [/instrument hood/i,'Gauge hood'],
 [/instrument cluster/i,'Gauges'],
 [/joying .*receiver case/i,'Radio box'],
 [/.*blind-spot indicator/i,'Blind spot light'],
 [/panel section/i,'Panel'],
 [/front lower valance/i,'Front lower trim'],
 [/(left|right) (front|rear) tire/i,'$&',/\b(wheel|tire)s?\b/i],
 [/electronic parking brake switch/i,'Parking brake switch',/parking brake/i],
 [/ignition start\/stop button|engine start\/stop button/i,'Start button',/start button|ignition|start the (car|engine)/i],
 [/^brake pedal$/i,'Brake pedal',/foot (on the )?brake|foot on the brake|pedal/i],
 [/hazard warning switch/i,'Hazard button',/hazard/i],
 [/passenger air bag status (indicator|light)/i,'Passenger air bag light',/air bag light/i],
 [/center dash trim|trim panel behind the radio/i,'Cover behind the screen',/close the dash|winged cover|cover behind/i],
 [/connector and strain relief/i,'Plug and cable end',/\bplugs?\b/i],
 [/route-measuring strings/i,'Measuring strings',/\bstrings?\b/i],
 [/square-housing kit camera (\d).*/i,'Square camera $1',/stick-on|loose camera/i],
 [/cylindrical kit camera (\d).*/i,'Round camera $1',/round camera/i],
 [/loose camera|^camera · loose$/i,'Loose camera',/\bcameras?\b/i],
 [/factory rear camera/i,'Factory rear camera',/(old|factory) camera/i],
 [/(front|rear) license plate/i,'$1 license plate',/license plate|the plate\b(?! light| screw| holder)/i],
 [/front nissan emblem/i,'Front badge',/badge/i],
 [/front radar/i,'Front sensor',/\bsensor/i],
 [/trunk opener switch/i,'Trunk button',/trunk (button|release|opener)/i],
 [/trunk lid liner/i,'Trunk lid lining',/\blining\b/i],
 [/trunk hinge arm/i,'Trunk hinge arm',/hinge arm/i],
 [/upper front door hinge/i,'Door hinge',/door hinge/i],
 [/door window (run channel|frame)/i,'Window channel',/window channel|window frame/i],
 [/door window switch panel/i,'Window buttons',/window (switch|button)/i],
 [/inner door trim panel/i,'Door panel',/\bpanel\b|bottom edge/i],
 [/door wiring boot sleeve/i,'Rubber sleeve',/rubber sleeve/i],
 [/(door|body)-side wiring boot seal/i,'Sleeve end, $1 side',/rubber sleeve/i],
 [/door check arm/i,'Door stop arm'],
 [/outside mirror housing/i,'Mirror housing',/\bmirrors?\b/i],
 [/(left|right) outside mirror/i,'$1 mirror',/\bmirrors\b/i],
 [/front door mirror corner/i,'Mirror corner',/corner cover/i],
 [/calibration cloth/i,'floor cloth',/\bcloths?\b/i],
 [/calibration target print comparison/i,'Two cloth prints',/\bcloths?\b/i],
 [/target corner visibility comparison/i,'Cloth corners',/\bcross(es)?\b|corners?\b|whole cloth/i],
 [/continuous line.*seam check/i,'One straight line',/\blines?\b/i],
 [/(body|wheelbase) ?(width|length)?\b.* mm/i,'$&',/(?!)/], // drawing sizes of the car, never what a line asks to measure
 [/(front|rear|passenger-side|driver-side|left|right) clearance reference/i,'Free space',/\b(feet|space|ground)\b/i]];
const bare=raw=>raw.replace(/[·,]?\s*verify label/i,' ').replace(/\b(examples?|illustrat(ions?|ed))\b\s*(only)?/gi,' ').replace(/\s{2,}/g,' ').replace(/\s*[·,-]\s*$/,'').trim()||raw;
/* A name helps only when the line is about that part. The models pair names with lines by number, and a line
   can change after its scene was made. So a name shows when the line's own words mean that part, else not. */
const LOOSE=new Set('left right front rear side upper lower center inner outer body door cover panel camera switch label part trim with line first second behind four free your example illustration'.split(' '));
function belongs(raw,x){
 const text=`${x.do} ${x.how||''}`;
 return raw.split(' / ').map(bare).some(one=>{
  const rule=PLAIN.find(([r])=>r.test(one));
  if(rule?.[2])return rule[2].test(text);
  return one.toLowerCase().split(/[^a-z0-9.]+/).some(w=>w.length>3&&!LOOSE.has(w)&&text.toLowerCase().includes(w));
 });
}
/* "Harness latch · example" becomes "Harness latch" with a small "example picture" beside it */
function partHtml(raw){
 const sample=/\b(example|illustration|simulat)/i.test(raw);
 const check=/verify label/i.test(raw),name=bare(raw);
 const rule=PLAIN.find(([r])=>r.test(name)),plain=rule?name.replace(...rule):name;
 return `<b>${esc(plain[0].toUpperCase()+plain.slice(1))}</b>${sample?'<small>example picture</small>':check?'<small>check the label</small>':''}`;
}
function firstPicture(canvas,valid){
    return new Promise(resolve=>{
     // A high refresh display can advance twice before the first texture
     // upload completes. Only start narration after that picture is ready.
     // Poll without blocking the browser, and bound even a lost GPU context.
     const surface=canvas,gl=surface?.getContext('webgl2')
     const fence=gl&&!gl.isContextLost()?gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0):null
     if(fence)gl.flush()
     let frame=0,checks=0
     const finish=()=>{
      clearTimeout(expiry);cancelAnimationFrame(frame)
      if(fence&&!gl.isContextLost())gl.deleteSync(fence)
      resolve()
     }
     const check=()=>{
      if(!valid())return finish()
      if(++checks<2||(fence&&!gl.isContextLost()&&gl.clientWaitSync(fence,0,0)===gl.TIMEOUT_EXPIRED)){
       frame=requestAnimationFrame(check)
      }else finish()
     }
     const expiry=setTimeout(finish,165)
     frame=requestAnimationFrame(check)
    });
}
function live3d(view,{onLive=()=>{},onFlat=()=>{},fits=()=>true}={}){
 const host=$('.model-render',view),img=$('.poster',view),tag=$('.part',view);
 let serial=0,model=null,retiring=null,retireAt=0,canvas=null,done=()=>{},wait=Promise.resolve();
 function name(){
  let lit=canvas?.dataset.focusPart||'';
  if(lit&&!fits(lit)){model.focusCue(null);delete canvas.dataset.focusPart;lit=''}
  const raw=canvas?.dataset.picked||lit.split(' / ')[0];
  if(raw!==tag.dataset.raw){tag.dataset.raw=raw;if(raw){tag.innerHTML=partHtml(raw);if(tag.hidden)anim(tag,[{opacity:0,transform:'translate(-50%,8px)'},{opacity:1,transform:'translate(-50%,0)'}],{duration:380,easing:SPRING})}}
  tag.hidden=!raw;
  // the engine frames its part clear of everything called viewMenu, so the name never lies on the part it names
  const room=!!lit&&!canvas.dataset.picked;
  if(room!==view.classList.contains('named')){view.classList.toggle('named',room);tag.classList.toggle('viewMenu',room);model?.control('recover')}
 }
 /* the ring the scene draws round a part follows the same rule as its name */
 let ringOn=null,ringKey='';
 function rings(line=''){
  if(!ringOn)return;const t=ringOn.hidden?'':ringOn.textContent.trim(),k=t+'|'+line;if(k===ringKey)return;ringKey=k;
  ringOn.classList.toggle('off',!!t&&!fits(t));
 }
 const eye=new MutationObserver(name),eye2=new MutationObserver(()=>{ringKey='';rings()});
 const lost=e=>{e.preventDefault();view.classList.remove('lit')};
 const found=()=>{model?.control('recover');view.classList.add('lit')};
 function detach(){
  eye.disconnect();eye2.disconnect();ringOn=null;canvas?.removeEventListener('webglcontextlost',lost);canvas?.removeEventListener('webglcontextrestored',found);
  model=canvas=null;name();
 }
 function drop(){
  const previous=model||retiring;
  retiring=null;retireAt=0;detach();previous?.dispose();
 }
 async function open(id,first,radioTail=false){
  const mine=++serial;done();wait=new Promise(r=>done=r);
  img.dataset.old=`posters/${id}.jpg${V}`;img.src=poster(id);view.classList.remove('flat');
  if(model){
   const fade=view.classList.contains('lit')&&!calm.matches?80:0;
   retiring=model;retireAt=performance.now()+fade;detach();view.classList.remove('lit');
  }
  // Fetch the chosen scene's modules during the existing fade. Release the
  // shared renderer before the incoming scene creates or attaches anything.
  const release=async()=>{
   const remaining=retireAt-performance.now();
   if(retiring&&remaining>0)await sleep(remaining);
   if(mine===serial&&retiring)drop();
  };
  try{
   const lib=await getEngine();if(mine!==serial)return;
   const m=await lib.buildModel(host,id,()=>mine===serial,release,SCENE[id]||TIMES[id],radioTail);
   if(mine!==serial){m?.dispose();return}
   if(!m)throw Error('no model');
   model=m;canvas=$('canvas',host);delete canvas.dataset.focusPart;delete canvas.dataset.picked; // the engine keeps one canvas for all scenes, with the last scene's names on it
   canvas.addEventListener('webglcontextlost',lost);canvas.addEventListener('webglcontextrestored',found);
   eye.observe(canvas,{attributes:true,attributeFilter:['data-picked','data-focus-part']});
   ringOn=$('.targetSpot',view);if(ringOn){eye2.observe(ringOn,{attributes:true,attributeFilter:['hidden'],childList:true,characterData:true,subtree:true});ringKey='';rings()}
   first?.(m);onLive(m);view.classList.add('lit');name();
   if(document.visibilityState==='visible'){
    await firstPicture(canvas,()=>mine===serial);
    if(mine!==serial)return
   }
  }catch(e){
   if(mine!==serial)return;
   console.warn('3D view: '+e.message);if(model||retiring)drop();view.classList.add('flat');onFlat();
  }
  done();
 }
 return {open,rings,get model(){return model},ready:()=>wait,close(){serial++;done();drop();view.classList.remove('lit')}};
}

/* ================= 7. FLAT PICTURES =================
   Drawings, and the still when there is no 3D, move like the models: drag moves, pinch or wheel zooms, a twist turns, all at once. */
function pad(box,img,moved=()=>{},most=12){
 let z=1,x=0,y=0,a=0,pair=null,tap=null,lastTap=0,twist=0,frame=0;const f=new Map();
 const base=()=>{const w=box.clientWidth,h=box.clientHeight,k=(img.naturalWidth||3)/(img.naturalHeight||2),W=img.classList.contains('poster')?Math.max(w,h*k):Math.min(w,h*k);return [w,h,W,W/k]};
 let dimensions=base();
 function boundPan(){
  const [w,h,W,H]=dimensions,mx=W*z/2+w*.3,my=H*z/2+h*.3;
  x=clamp(x,-mx,mx);y=clamp(y,-my,my);
 }
 function paint(){
  frame=0;dimensions=base();boundPan();
  const [,,W,H]=dimensions;
  // real size, not a scaled copy, so line work stays sharp however far you zoom
  Object.assign(img.style,{position:'absolute',left:'50%',top:'50%',width:W*z+'px',height:H*z+'px',maxWidth:'none',transform:`translate(-50%,-50%) translate(${x}px,${y}px) rotate(${a}rad)`});
  box.dataset.zoom=z.toFixed(2);moved(Math.abs(z-1)>.004||Math.abs(x)+Math.abs(y)>2||Math.abs(a)>.004);
 }
 function redraw(){if(!frame)frame=requestAnimationFrame(paint)}
 function move(r,da,px,py,dx=0,dy=0){
  const nz=clamp(z*r,.6,most);r=nz/z;const c=Math.cos(da),s=Math.sin(da),u=x-px,v=y-py;
  x=px+(u*c-v*s)*r+dx;y=py+(u*s+v*c)*r+dy;a+=da;z=nz;boundPan();redraw();
 }
 const at=e=>{const r=box.getBoundingClientRect();return [e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2]};
 const two=()=>{const [p,q]=[...f.values()];return {d:Math.max(1,Math.hypot(q[0]-p[0],q[1]-p[1])),x:(p[0]+q[0])/2,y:(p[1]+q[1])/2,a:Math.atan2(q[1]-p[1],q[0]-p[0])}};
 const reset=()=>{z=1;x=y=a=0;cancelAnimationFrame(frame);paint()};
 const on={
  pointerdown(e){if(f.size>1||e.button>2||e.target.closest('button,a'))return;box.setPointerCapture(e.pointerId);f.set(e.pointerId,at(e));tap=f.size===1?at(e):null;if(f.size===2){pair=two();twist=0}},
  pointermove(e){
   const p=f.get(e.pointerId);if(!p)return;const q=at(e);f.set(e.pointerId,q);
   if(f.size===2){const n=two();let t=n.a-pair.a;t=Math.atan2(Math.sin(t),Math.cos(t));twist+=t;move(n.d/pair.d,Math.abs(twist)>.07?t:0,pair.x,pair.y,n.x-pair.x,n.y-pair.y);pair=n;return}
   if(tap&&Math.hypot(q[0]-tap[0],q[1]-tap[1])<5)return;
   if(tap){p[0]=tap[0];p[1]=tap[1];tap=null}
   move(1,0,0,0,q[0]-p[0],q[1]-p[1]);
  },
  pointerup(e){if(!f.delete(e.pointerId))return;if(tap&&e.type==='pointerup'){const n=performance.now();if(n-lastTap<340){if(z!==1||x||y||a)reset();else move(2.4,0,...tap);lastTap=0}else lastTap=n}tap=null;if(f.size===2)pair=two()},
  wheel(e){e.preventDefault();const dy=e.deltaY*(e.deltaMode===1?14:e.deltaMode===2?box.clientHeight:1);move(Math.exp(clamp(-dy*(e.ctrlKey?.01:.0024),-.44,.44)),0,...at(e))},
  keydown(e){const m={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(m)move(1,0,0,0,m[0]*40,m[1]*40);else if(e.key==='+'||e.key==='=')move(1.3,0,0,0);else if(e.key==='-')move(1/1.3,0,0,0);else if(e.key==='Home'||e.key==='0')reset();else return;e.preventDefault()}
 };
 on.pointercancel=on.lostpointercapture=on.pointerup;
 for(const k in on)box.addEventListener(k,on[k],k==='wheel'?{passive:false}:undefined);
 const size=new ResizeObserver(redraw);size.observe(box);img.addEventListener('load',redraw);paint();
 return {reset,zoom:r=>move(r,0,0,0),stop(){
  size.disconnect();img.removeEventListener('load',redraw);cancelAnimationFrame(frame);
  for(const k in on)box.removeEventListener(k,on[k]);
  img.removeAttribute('style');
 }};
}

/* ================= 8. SHARED PIECES ================= */
const backHtml=`<button class="backto" data-act="back" data-key="back">${ico('back')}<i class="sr"></i><b aria-hidden="true"></b></button>`;
const barHtml=t=>`<header class="bar fix">${backHtml}<p class="small" aria-hidden="true">${esc(t)}</p></header>`;
const goHtml=(label,href,{icon='arrow',extra=''}={})=>`<a class="go" href="${esc(href)}" data-key="go" ${extra}><span>${esc(label)}</span>${icon?ico(icon,'nudge'):''}</a>`;
const linkHtml=([label,url])=>url[0]==='#'?`<a class="ext" href="${esc(url)}"><span>${esc(label)}</span>${ico('go')}</a>`:`<a class="ext" href="${esc(url)}" rel="noreferrer"><span>${esc(label)}</span>${ico('out')}</a>`;
/* a fold: opens in place, never a new window */
const foldHtml=(key,title,body,{meta='',open=false,lead=''}={})=>`<section class="fold"><button aria-expanded="${open}" data-key="f-${key}">${lead}<span>${esc(title)}</span><em>${meta}</em>${ico('down')}</button><div class="in"${open?' style="height:auto"':' inert'}><div>${body}</div></div></section>`;
function fold(b,open=b.getAttribute('aria-expanded')!=='true',quick=false){
 const box=b.nextElementSibling,h=box.firstElementChild.offsetHeight,was=box.offsetHeight;
 b.setAttribute('aria-expanded',open);box.inert=!open;box._x?.cancel();box.style.height=open?'auto':'0px';
 if(!quick&&!calm.matches)box._x=box.animate([{height:was+'px'},{height:(open?h:0)+'px'}],{duration:open?460:300,easing:open?SPRING:OUT});
}
document.addEventListener('click',e=>{const b=e.target.closest('.fold>button');if(b)fold(b)});
/* tick lists */
const ticksHtml=(key,list)=>`<ul class="ticks" data-ticks="${key}">${list.map((t,i)=>`<li><button class="tick" role="checkbox" aria-checked="${!!state.ticks[key]?.[i]}" data-tick="${i}" data-key="t-${key}-${i}"><span class="box">${CHECK}</span><span>${txt(t)}</span></button></li>`).join('')}</ul>`;
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-tick]');if(!b)return;
 const key=b.closest('[data-ticks]').dataset.ticks,on=b.getAttribute('aria-checked')!=='true';
 (state.ticks[key]||=[])[b.dataset.tick]=on;b.setAttribute('aria-checked',on);state.begun=true;save();cur.page.ticked?.(key,b);
});
const TOOLICON=[[/trim|plastic|lever|hook/i,'trim'],[/torque|socket|ratchet|extension|wrench/i,'ratchet'],[/screwdriver|phillips|driver bit|drill/i,'driver'],[/light/i,'light'],[/tape measure|measur|ruler|string/i,'measure'],[/magnet|tray|bag|box\b/i,'tray'],[/support|rest|stand|table/i,'rest'],[/chock/i,'chock'],[/glasses|glove|goggle/i,'glasses'],[/towel|sheet|blanket/i,'towel'],[/cloth|mat\b|mats|target/i,'target'],[/timer|clock/i,'timer'],[/tape|label|marker|tag|tie/i,'tag'],[/photo|phone|camera|picture/i,'phone'],[/key|remote/i,'key'],[/cable|cord|usb|harness|plug|lead/i,'cable'],[/./,'page']];
const toolIcon=n=>TOOLICON.find(([r])=>r.test(n))[1];
/* copy without leaving the page */
async function copyText(t){
 try{await navigator.clipboard.writeText(t);return true}catch{}
 const a=make('<textarea class="sr" readonly></textarea>');a.value=t;document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();return ok;
}

/* ================= 9. HOME ================= */
const A0=135,GAP=6,LEG=(270-GAP*(STAGES.length-1))/STAGES.length;
let dialAt=0,sewn=[]; // sewn: steps finished since the list was last on screen
function dialAngle(){let a=0;for(const g of STAGES){const [x,y]=count(g);if(x===y){a+=LEG+GAP;continue}a+=LEG*x/y;break}return clamp(a,0,270)}
function homePage(){
 const begun=state.begun||STAGES.some(g=>count(g)[0]),s=resume(),end=begun&&!s;
 const now=!begun?'buy':s?s.job.id:'';
 let todo='';for(let k=0;k<STAGES.length;k++){const a=A0+k*(LEG+GAP);todo+=stitches(200,190,150,a,a+LEG,15,.6)+stitches(200,190,144.5,a,a+LEG,15,.6,.5)}
 const el=make(`<section class="screen home" aria-label="Home">
  <header class="bar"><p class="mark">Altima <span>SR</span></p><a class="round" href="#more" data-key="more">More</a></header>
  <div class="dial"><div class="dialbox">
   <svg viewBox="0 0 400 352" class="gauge" aria-hidden="true"><defs>
    <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8f949c"/><stop offset=".34" stop-color="#33363c"/><stop offset=".62" stop-color="#5d6168"/><stop offset="1" stop-color="#191b1f"/></linearGradient>
    <mask id="sewn" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="352"><path class="sewnArc" d="${arc(200,190,147,A0,A0+270)}" fill="none" stroke="#fff" stroke-width="30" pathLength="270"/></mask></defs>
    <path class="bezel" d="${arc(200,190,161,A0-1,A0+271)}"/><path class="st todo" d="${todo}"/><g mask="url(#sewn)"><path class="st did" d="${todo}"/></g><g class="needle"><path d="M357 190h17"/></g></svg>
   ${viewHtml('hero-studio')}
   <p class="read"><b>0</b><span>% done</span></p></div></div>
  <div class="lead"><p class="where">${esc(end?'Every step is ticked.':!begun?GUIDE.car:`${s.job.name}, step ${s.n} of ${s.job.steps.length}`)}</p>
   <h1 data-focus tabindex="-1">${esc(end?'Your Altima is finished.':!begun?'A new screen and four cameras.':s.title)}</h1></div>
  <nav class="route" aria-label="The four stages">${STAGES.map((g,i)=>{const [a,b]=count(g),st=a===b?'done':g.id===now?'now':'';
   return `<a class="stop1 ${st}" href="#${g.id}" data-key="g-${g.id}"${st==='now'?' aria-current="step"':''}><span class="disc">${st==='done'?CHECK:ico(g.id)}</span><b>${esc(g.name)}</b><i class="sr">, ${a} of ${b} ${g.id==='buy'?'Joying items ordered':'done'}</i>${i<STAGES.length-1?`<span class="leg"><span class="seam dim"></span>${st==='done'?'<span class="seam"></span>':''}</span>`:''}</a>`}).join('')}</nav>
  <div class="dock">${end?goHtml('See all steps','#steps'):!begun?goHtml('Start','#buy'):goHtml('Resume',stepHref(s),{extra:`data-step="${s.id}"`})}</div>
 </section>`);
 const view=$('.view',el),scene=live3d(view);
 const all=STAGES.map(count),pc=Math.round(100*all.reduce((n,c)=>n+c[0],0)/all.reduce((n,c)=>n+c[1],0));
 return {el,name:'Home',scene,start(){
  scene.open('home',m=>m.render(0,false,0));
  view.style.setProperty('--touch',el.scrollHeight>el.clientHeight+4?'pan-y':'none');
  /* the dial fills up to where the work is */
  const a=dialAngle(),was=dialAt,mask=$('.sewnArc',el),needle=$('.needle',el),n=$('.read b',el);dialAt=a;
  mask.style.strokeDasharray='270 300';mask.style.strokeDashoffset=270-a+(a?0:1);needle.style.transform=`rotate(${A0+a}deg)`;n.textContent=pc;
  if(calm.matches)return;
  const first=!homePage.ran,o={duration:first?1700:900,easing:GLIDE,delay:first?260:380};homePage.ran=true;
  if(first||a!==was){anim(mask,[{strokeDashoffset:270-was+(was?0:1)},{strokeDashoffset:270-a+(a?0:1)}],o);anim(needle,[{transform:`rotate(${A0+was}deg)`},{transform:`rotate(${A0+a}deg)`}],o)}
  if(!first)return;
  const t0=performance.now()+260;n.textContent=0;(function roll(t){if(!n.isConnected)return;const p=clamp((t-t0)/1700,0,1);n.textContent=Math.round(pc*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(roll)})(performance.now());
  rise($$('.lead>*,.home>.dock',el),{delay:200,gap:50});rise($$('.stop1',el),{y:12,delay:300,gap:50});
  $$('.stop1',el).forEach((e,i)=>{anim($('.chk path',e),[{strokeDashoffset:1},{strokeDashoffset:0}],{duration:420,delay:700+i*130});anim($('.leg .seam+.seam',e),[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:480,delay:820+i*130,easing:'ease-in-out'})});
 },stop(){scene.close()}};
}

/* ================= 10. ONE JOB: ticks, note, steps ================= */
function jobPage(r){
 const j=JOB[r.id],key=j.id,n=j.ticks?.length||0,held=j.note?`<div class="note">${ico('wait')}<p>${txt(j.note)}</p></div>`:'';
 const el=make(`<section class="screen job" aria-label="${esc(j.name)}">${barHtml(j.name)}
  <div class="hero"><img class="shot" src="posters/h/${key}.webp${V}" alt="" data-old="posters/${j.steps[0].lessons[0]}.jpg${V}">
   <div class="cap"><div><h1 data-focus tabindex="-1">${esc(j.name)}</h1><p>${esc(`${j.steps.length} steps. ${j.time||''}`)}</p></div><div class="ringbox"></div></div></div>
  <div class="side scroll">${held}${n?foldHtml('ready-'+key,'Before you start',ticksHtml(key,j.ticks)+(/PDF/.test(j.ticks.join())?`<a class="quiet" href="Altima-Install-Guide.pdf${V}" data-key="pdfsave"><span>Open the PDF to save it</span>${ico('go')}</a>`:''),{open:tickCount(key,n)<n,meta:'<i class="cnt"></i>'}):''}<ol class="rows"></ol></div>
  <div class="dock"></div></section>`);
 function draw(){
  const [a,b]=count(j),now=nextIn(j),after=JOBS[JOBS.indexOf(j)+1];
  $('.ringbox',el).innerHTML=ring(a,b);
  $('.rows',el).innerHTML=j.steps.map((s,i)=>{const st=state.done[s.id]?'done':s===now?'now':'';
   return `<li class="row ${st}${i===j.steps.length-1?' end':''}" data-row="${s.id}"><button class="node" data-done="${s.id}" data-key="n-${s.id}" aria-pressed="${!!state.done[s.id]}" aria-label="Mark step ${s.n} as done"><span>${s.n}</span>${CHECK}</button><a class="link" href="${stepHref(s)}" data-step="${s.id}" data-key="s-${s.id}"${st==='now'?' aria-current="step"':''}><span><b>${esc(s.title)}</b><small>${esc(s.sub||'')}</small></span>${picture(s.lessons[0],'',i>4)}</a><span class="leg"><i></i><i></i></span></li>`}).join('');
  const f=j.finish&&tickCount('finish/'+key,j.finish.ticks.length)===j.finish.ticks.length;
  $('.dock',el).innerHTML=now?goHtml((placeIn(now)?.n>0?'Resume':'Start')+' step '+now.n,stepHref(now),{extra:`data-step="${now.id}"`}):!f||!after?goHtml('Last checks','#finish/'+key):goHtml('Next: '+after.name.toLowerCase(),'#'+after.id);
  cnt();
 }
 const cnt=()=>{const c=$('.cnt',el),k=tickCount(key,n);if(c){c.innerHTML=k===n?CHECK+'<i class="sr">all ticked</i>':`${k} of ${n}`;c.classList.toggle('all',k===n)}};
 el.addEventListener('click',e=>{const b=e.target.closest('[data-done]');if(!b)return;const id=b.dataset.done,on=!state.done[id];if(on)state.done[id]=true;else delete state.done[id];state.begun=true;save();const f=b.dataset.key;draw();if(on)sew(id);$(`[data-key="${f}"]`,el)?.focus({preventScroll:true})});
 /* the check draws, then the thread is sewn down to the next step */
 function sew(id,delay=0){
  const row=$(`[data-row="${id}"]`,el);if(!row)return;
  anim($('.node path',row),[{strokeDashoffset:1},{strokeDashoffset:0}],{duration:420,delay});
  anim($('.leg i+i',row),[{transform:'translateY(-101%)'},{transform:'none'}],{duration:640,delay:delay+300,easing:GLIDE});
 }
 draw();
 return {el,name:j.name,ticked(){cnt();const b=$('.fold>button',el);if(tickCount(key,n)===n&&b?.getAttribute('aria-expanded')==='true')setTimeout(()=>{if(b.isConnected&&tickCount(key,n)===n){fold(b,false);b.focus({preventScroll:true})}},700)},start(){
  anim($('.shot',el),[{transform:'scale(1.09)'},{transform:'none'}],{duration:1500});
  rise($$('.side>*:not(.rows),.row',el),{y:14,gap:36,delay:140,ms:520});
  sewn.filter(id=>STEP[id].job===j).forEach((id,i)=>sew(id,420+i*260));sewn=[];
 }};
}

/* ================= 11. THE PLAYER =================
   One instruction at a time. The whole step is one clock: its lessons follow each other on one bar. */
let lift=null; // the small picture that grows into the big view
function flyFrom(a){const img=$('img',a),r=img?.getBoundingClientRect();lift=img&&!calm.matches&&r.width&&r.bottom>0&&r.top<innerHeight?r:null}
function playPage(r,place){
 const inJob=!r.solo&&AT[r.id],step=inJob||{id:'',title:LESSON[r.id].title,lessons:[r.id],n:0},job=inJob?.job;
 const {parts,lines,total}=linesOf(step),last=lines.length-1;
 const follow=job&&(job.steps[step.n]||null),former=job&&job.steps[step.n-2]||null;
 const el=make(`<section class="screen play" aria-label="${esc(step.title)}">
  ${viewHtml('lesson',`<div class="shade" aria-hidden="true"></div><p class="cut" aria-hidden="true"></p><i class="viewMenu low" aria-hidden="true"></i>
   <header class="bar viewMenu">${backHtml}<p class="mid">${job?`Step ${step.n} of ${job.steps.length}`:''}</p><button class="round" data-act="more" data-key="more" aria-haspopup="dialog">More</button></header>
   <button class="reset" data-act="reset" data-key="reset" hidden>Reset</button>
   <div class="view-tools" role="group" aria-label="View"><button data-act="far" data-key="far" aria-label="Zoom out">${ico('minus')}</button><button data-act="near" data-key="near" aria-label="Zoom in">${ico('plus')}</button><button data-act="wide" data-key="wide" aria-label="Enlarge the view" aria-pressed="false">${ico('full')}</button><button data-act="sound" data-key="sound" aria-label="Voice" aria-pressed="true">${ico('sound')}</button></div>`)}
  <div class="panel">
   <div class="time"><span class="clock" aria-hidden="true">0:00</span>
    <div class="scrub"><div class="seam dim"></div><div class="seam sewed"></div><div class="nowseg"></div><div class="cuts" aria-hidden="true">${parts.slice(1).map(p=>`<i style="left:${100*p.start/total}%"></i>`).join('')}</div><div class="run"><i></i></div>
     <input type="range" min="0" max="${total.toFixed(1)}" step="0.1" value="0" data-key="range" aria-label="Move through this step"></div>
    <span class="clock end" aria-hidden="true">${mmss(total)}</span></div>
   <div class="head"><h1 data-focus tabindex="-1">${esc(step.title)}</h1><button class="count" data-act="all" data-key="all" aria-haspopup="dialog"><span></span>${ico('list')}</button></div>
   <div class="deck"><div class="track">${lines.map(x=>`<div class="card${x.stop?' s':''}" inert><button class="say" data-act="say">${x.stop?ico('stop','tri')+'<i class="sr">Stop. </i>':''}<span class="txt"><strong>${txt(x.do)}</strong>${x.how?` <span>${txt(x.how)}</span>`:''}</span></button>${x.confirm?`<p class="sure">${ico('look')}<span>Confirm on your car: ${esc(x.confirm)}</span></p>`:''}${x.i===0&&typeof x.part.lesson.hold==='string'?`<p class="wait">${ico('wait')}<span>${esc(x.part.lesson.hold)}</span></p>`:''}</div>`).join('')}</div>${state.hinted?'':'<p class="hint">Tap the words to replay. Swipe for next.</p>'}</div>
   <div class="dock"><button class="knob" data-act="run" data-key="run" aria-label="Play the whole step"><svg class="ring" viewBox="0 0 72 72" aria-hidden="true"><circle class="base" cx="36" cy="36" r="33.5"/><circle class="arc" cx="36" cy="36" r="33.5" pathLength="100"/></svg><span class="face">${ico('play','a')}${ico('pause','b')}</span></button>
    <button class="prev" data-act="prev" data-key="prev">${ico('back')}<span>Previous</span></button>
    <button class="go" data-act="next" data-key="next"><span>Next</span>${ico('arrow','nudge')}</button></div>
  </div></section>`);
 const view=$('.view',el),deck=$('.deck',el),track=$('.track',el),cards=$$('.card',el),range=$('input',el),clock=$('.clock',el),seg=$('.nowseg',el),sewed=$('.sewed',el),run=$('.run',el),knob=$('.knob',el),next=$('[data-act=next]',el),prev=$('.prev',el),resetB=$('.reset',el),cut=$('.cut',el),panel=$('.panel',el);
 /* n: line on screen, t: clock, mode: '' line all, focus: the camera is held on the part of this line */
 let last61='',n=-1,t=0,mode='',playing=false,turn=0,quiet=false,q0=0,frame=0,hand=false,focus=false,dragging=false,open='',flat=null,gone=false,lastSecond=-1;
 const now=()=>lines[n],shown=()=>shot(now().part.id,now().i),at=x=>lines[x].part;
 const clampLine=x=>clamp(x,0,last);
 // Put animated custom properties directly on the two elements that consume
 // them, so each update affects only the progress dot and ring arc.
 const dotStyle=$('i',run).style,arcStyle=$('.arc',knob).style,fillStyle=sewed.style;
 const thumbMax=+range.max,spokenTotal=spoken(total);
 let lastProgress=null,lastThumb=null;

 /* ---- the live view ---- */
 const scene=live3d(view,{fits:part=>belongs(part,now()),onLive:m=>{if(place.view&&place.view.lesson===open){m.restoreView(place.view);setHand(true);place.view=null}else if(focus)m.focusCue(shown().wide?null:shown().k)},onFlat(){flat=pad(view,$('.poster',view),setHand,6)}});
 function draw(){
  const m=scene.model,x=now(),v=shot(x.part.id,x.i,clamp((t-x.from)/(x.to-x.from),0,1));if(!m||v.id!==open)return;
  m.render(v.p,false,v.t,dragging);scene.rings(x.i);
 }
 function setHand(on){hand=on;resetB.hidden=!on}
 function openScene(id,title){
  if(open===id)return;
  const far=open;open=id;setHand(false);flat?.stop();flat=null;
  if(far&&title&&!calm.matches){cut.textContent=title;cut._x?.cancel();cut._x=cut.animate([{opacity:0,transform:'scale(.97)'},{opacity:1,transform:'scale(.99)',offset:.3},{opacity:1,transform:'scale(1.01)',offset:.68},{opacity:0,transform:'scale(1.03)'}],{duration:900,delay:120,easing:'ease-in-out'})}
  const radioTail=id==='restore'&&lines.every(({part,i})=>{
   const a=shot(part.id,i,0),b=shot(part.id,i,1);
   return a.id!==id||Math.min(a.p,b.p)>.91;
  });
  scene.open(id,()=>{const f=focus;focus=false;draw();focus=f},radioTail);
 }
 function setFocus(on){
  focus=on;const m=scene.model;if(!m||shown().id!==open)return;
  m.clearPick?.();setHand(false);m.focusCue(on&&!shown().wide?shown().k:null);
 }

 /* ---- the words ---- */
 function fit(){
  if(view.classList.contains('wide-view'))return;
  const [lo,hi]=beside.matches?innerWidth>=900&&innerHeight>560?[21,44]:[17,27]:innerWidth<360?[14,25]:[17,31];
  const key=deck.clientWidth+'x'+deck.clientHeight;
  for(const c of cards.slice(Math.max(0,n-1),n+2)){
   if(c._fit===key)continue;
   let a=lo,b=hi;while(a<b){const m=Math.ceil((a+b)/2);c.style.setProperty('--fs',m+'px');if(c.scrollHeight<=c.clientHeight)a=m;else b=m-1}
   c.style.setProperty('--fs',a+'px');c.classList.toggle('long',c.scrollHeight>c.clientHeight);c._fit=key;
  }
 }
 function setLine(x,quick){
  x=clampLine(x);if(x===n)return;
  const was=n;n=x;
  cards.forEach((c,i)=>{const on=i===n;c.classList.toggle('on',on);c.inert=!on;c.classList.toggle('near',Math.abs(i-n)<2||i===was)});
  fit();to(track,{transform:`translateX(${-100*n}%)`},{ms:quick||was<0?0:520});
  $('.count span',el).textContent=`${n+1} of ${lines.length}`;$('.count',el).setAttribute('aria-label',`Instruction ${n+1} of ${lines.length}. Show all`);
  const end=n===last;next.classList.toggle('fin',end);
  $('span',next).textContent=!end?'Next':follow?'Done, next step':'Done';
  prev.disabled=n===0&&!former;
  const p=now();seg.style.left=100*p.from/total+'%';seg.style.width=100*(p.to-p.from)/total+'%';
  voice.load(p.part.id);const after=p.i>2&&parts[parts.indexOf(p.part)+1];if(after){voice.load(after.id);new Image().src=poster(after.id)}
  if(job){state.at=p.part.id;state.pos[step.id]={n};state.begun=true;save()}
  const want=r.solo&&AT[r.id]?'#demo/'+p.part.id:hashOf(p.part.id);
  if(cur?.page===page&&cur.hash!==want){cur.hash=want;history.replaceState(history.state,'',want)}
 }
 /* ---- the clock: one place that moves everything ---- */
 function paint(v,quick){
  t=clamp(v,0,total);
  let x=n<0?0:n;while(x<last&&t>=lines[x+1].from-.0005)x++;while(x>0&&t<lines[x].from-.0005)x--;
  if(mode==='line'&&playing)x=n;
  setLine(x,quick);
  // Scene framing can read layout. Submit the picture before styling the
  // independent clock and progress controls so they can batch in this frame.
  draw();
  if(t!==lastProgress){
   const f=t/total,p=f*100;
   fillStyle.clipPath=`inset(0 ${100-p}% 0 0)`;
   dotStyle.setProperty('--f',f);arcStyle.setProperty('--p',p);
   lastProgress=t;
  }
  const s=Math.floor(t+.02);
  if(s!==lastSecond){lastSecond=s;clock.textContent=mmss(t);range.setAttribute('aria-valuetext',`${spoken(t)} of ${spokenTotal}, instruction ${n+1}`)}
  if(dragging)lastThumb=null;
  else{
   const thumb=Math.min(thumbMax,Math.round(t*10)/10);
   if(thumb!==lastThumb){
    // Native input owns this value while dragging. Reconcile it on release.
    if(range.valueAsNumber!==thumb)range.valueAsNumber=thumb;
    lastThumb=thumb;
   }
  }
 }
 function buttons(){
  knob.classList.toggle('on',playing);knob.classList.toggle('busy',!!mode&&!playing);el.classList.toggle('playing',playing);
  knob.setAttribute('aria-label',mode?'Pause':t>=total-.1?'Play the whole step again':'Play the whole step');
 }
 function halt(){turn++;cancelAnimationFrame(frame);voice.cancel();playing=false;mode='';buttons()}
 async function play(how,from){
  halt();const mine=turn;mode=how;if(from!=null)paint(from);buttons();
  const p=now().part;openScene(shown().id,p.id!==last61&&p.lesson.title);last61=p.id;
  // wait for the picture and the voice, but never for ever
  const [,ok]=await Promise.race([Promise.all([scene.ready(),voice.cue(p.id,t-p.start)]),sleep(7000).then(()=>[0,false])]);
  if(mine!==turn||gone)return;
  if(how==='line'){
   setFocus(true);
   // A replay can reuse a ready model. Submit its new focus first, then
   // check that picture rather than relying on the earlier scene fence.
   const current=scene.model
   if(current&&document.visibilityState==='visible'){
    await new Promise(resolve=>{
     let frame=0
     const finish=()=>{clearTimeout(expiry);cancelAnimationFrame(frame);resolve()}
     const expiry=setTimeout(finish,70)
     frame=requestAnimationFrame(finish)
    })
    if(mine!==turn||gone)return;
    await firstPicture(view.querySelector('.model-render canvas'),()=>mine===turn&&!gone&&current===scene.model)
    if(mine!==turn||gone)return;
   }
  }else if(focus)setFocus(false);
  let silent=true;
  if(ok){
   voice.el.muted=!state.sound;
   silent=!(await voice.start());
   if(mine!==turn||gone)return;
  }else voice.cancel(); // Discard any cue still pending when the readiness wait expires.
  quiet=silent;
  q0=performance.now()-(t-p.start)*1000;playing=true;buttons();
  let e=n;while(lines[e+1]?.part===p&&shot(p.id,lines[e+1].i).id===open)e++; // play on until another scene is needed
  const only=n,stop=how==='line'?lines[only].to-.03:lines[e].to-.03;
  let previous=null,visual=t
  function betweenSamples(v,stamp){
   const dt=previous===null?0:(stamp-previous)*.001
   previous=stamp
   const a=voice.el,line=now()
   if(quiet||dt<=0||dt>.09||a.seeking||a.paused||a.readyState<3||
      v<line.from||v>=line.to-.0005||visual<line.from||visual>line.to)return visual=v
   const step=dt*a.playbackRate,guess=visual+step,delta=v-guess
   const leash=.048*a.playbackRate
   if(Math.abs(delta)>leash*2)return visual=v
   const value=guess+clamp(delta*.16,-step*.4,step*.4)
   return visual=Math.min(line.to-.001,v+leash,Math.max(visual,value,v-leash))
  }
  (function tick(){
   frame=requestAnimationFrame(stamp=>{
    if(mine!==turn)return;
    const v=p.start+(quiet?(performance.now()-q0)/1000:voice.el.currentTime);
    if(v>=stop||!quiet&&voice.el.ended){
     paint(stop);
     const after=lines[e+1];
     if(how==='all'&&after){halt();play('all',after.from+.001)}else{halt();if(n===last)anim(next,[{transform:'none'},{transform:'scale(1.045)'},{transform:'none'}],{duration:620,easing:'ease-in-out'})}
     return;
    }
    paint(Math.max(betweenSamples(v,stamp),lines[only].from));tick();
   });
  })();
 }
 function playLine(x){
  x=clampLine(x);const go=lines[x].from+.001;
  if(mode==='all'){play('all',go);return} // Next while everything plays: skip on and keep playing
  setLine(x);play('line',go);if(!state.sound)say(`${lines[x].do} ${lines[x].how||''}`);
 }
 function stepOn(){
  if(n<last){if(calm.matches&&!playing){halt();paint(lines[n+1].from+.001);openScene(shown().id);setFocus(true)}else playLine(n+1);return}
  halt();
  if(!job){goBack();return}
  state.done[step.id]=true;delete state.pos[step.id];sewn.push(step.id);if(follow){state.at=follow.lessons[0];delete state.pos[follow.id]}save();
  const on=()=>go(follow?stepHref(follow):'#finish/'+job.id,{replace:true});
  if(calm.matches)return on();
  // the check draws, then the next step slides in
  next.classList.add('sewn');next.insertAdjacentHTML('beforeend',CHECK);anim($('.chk path',next),[{strokeDashoffset:1},{strokeDashoffset:0}],{duration:360});setTimeout(()=>!gone&&on(),440);
 }
 function stepBack(){
  if(n>0){if(calm.matches&&!playing){halt();paint(lines[n-1].from+.001);openScene(shown().id);setFocus(true)}else playLine(n-1);return}
  if(former){halt();const c=former.lessons.length*5-1;go(hashOf(former.lessons.at(-1)),{replace:true,dir:-1,place:{n:c}})}
 }
 /* ---- swipe the words ---- */
 {let s=null,skip=false;
  deck.addEventListener('pointerdown',e=>{if(e.button||!e.isPrimary)return;s={x:e.clientX,y:e.clientY,t:performance.now(),on:false,id:e.pointerId};skip=false});
  deck.addEventListener('pointermove',e=>{
   if(!s||e.pointerId!==s.id)return;const dx=e.clientX-s.x,dy=e.clientY-s.y;
   if(!s.on){if(Math.abs(dx)<9||Math.abs(dx)<Math.abs(dy)*1.2)return;s.on=true;deck.setPointerCapture(e.pointerId);track._to?.cancel()}
   const edge=dx>0&&n===0||dx<0&&n===last;track.style.transform=`translateX(calc(${-100*n}% + ${edge?dx*.28:dx}px))`;
  });
  const up=e=>{
   if(!s||e.pointerId!==s.id)return;const d=s;s=null;if(!d.on)return;skip=true;setTimeout(()=>skip=false,60);
   const dx=e.clientX-d.x,far=Math.abs(dx)>deck.clientWidth*.24||Math.abs(dx)>34&&performance.now()-d.t<260;
   if(e.type==='pointerup'&&far&&(dx<0?n<last:n>0)){hinted();const k=n+(dx<0?1:-1);n=k-Math.sign(-dx);playLine(k)}else to(track,{transform:`translateX(${-100*n}%)`},{ms:420});
  };
  deck.addEventListener('pointerup',up);deck.addEventListener('pointercancel',up);
  deck.addEventListener('click',e=>{if(skip){e.stopPropagation();e.preventDefault()}},true);
 }
 const hinted=()=>{const h=$('.hint',el);if(h){state.hinted=true;save();h.remove()}};
 /* ---- the bar ---- */
 let was='';
 const grab=()=>{if(dragging)return;dragging=true;was=mode;halt();if(focus)setFocus(false)};
 const drop=()=>{if(!dragging)return;dragging=false;paint(t);openScene(shown().id);if(was==='all'&&t<total-.1)play('all');was=''};
 range.addEventListener('pointerdown',grab);
 range.addEventListener('input',()=>{grab();paint(+range.value,true)});
 for(const k of ['pointerup','pointercancel','change'])range.addEventListener(k,()=>setTimeout(drop));
 range.addEventListener('keydown',e=>{
  const d={ArrowLeft:-2,ArrowDown:-2,ArrowRight:2,ArrowUp:2}[e.key];
  if(d||e.key==='Home'||e.key==='End'){e.preventDefault();halt();if(focus)setFocus(false);paint(d?t+d:e.key==='Home'?0:total-.03);openScene(shown().id)}
  else if(e.key==='PageUp'||e.key==='PageDown'){e.preventDefault();e.key==='PageUp'?stepOn():stepBack()}
 });
 /* ---- moved by hand: show Reset ---- */
 {const f=new Map();
  view.addEventListener('pointerdown',e=>{if(e.target.tagName==='CANVAS')f.set(e.pointerId,[e.clientX,e.clientY])},true);
  view.addEventListener('pointermove',e=>{const p=f.get(e.pointerId);if(p&&!hand&&Math.hypot(e.clientX-p[0],e.clientY-p[1])>6)setHand(true)},true);
  for(const k of ['pointerup','pointercancel'])view.addEventListener(k,e=>f.delete(e.pointerId),true);
  view.addEventListener('wheel',e=>{if(e.target.tagName==='CANVAS')setHand(true)},{passive:true,capture:true});
  view.addEventListener('dblclick',()=>{if(scene.model)setHand(false)});
  view.addEventListener('keydown',e=>{if(e.target.tagName==='CANVAS'){if(/^(Arrow|\+|=|-)/.test(e.key))setHand(true);else if(/^(Home|0)$/.test(e.key))setHand(false)}});
 }
 const zoom=(k,f)=>{if(scene.model){scene.model.control(k);setHand(true)}else flat?.zoom(f)};
 function wide(on=!view.classList.contains('wide-view')){
  view.classList.toggle('wide-view',on);el.classList.toggle('wide',on);
  const b=$('[data-act=wide]',el);b.innerHTML=ico(on?'unfull':'full');b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Back to the normal view':'Enlarge the view');
  cards.forEach(c=>c._fit='');if(!on)fit();view.style.setProperty('--low',panel.offsetHeight+'px');
  anim(view,[{opacity:.35},{opacity:1}],{duration:420});anim(panel,[{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:480});scene.model?.resize();
 }
 function sound(){const b=$('[data-act=sound]',el);b.innerHTML=ico(state.sound?'sound':'mute');b.setAttribute('aria-pressed',state.sound);voice.el.muted=!state.sound}
 const size=new ResizeObserver(()=>{fit();view.style.setProperty('--low',panel.offsetHeight+'px')});
 const hide=()=>{if(document.hidden)halt()};
 const keys=e=>{
  if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||sheet.on||/^(INPUT|TEXTAREA|CANVAS)$/.test(e.target.tagName))return;
  if(e.key==='ArrowRight')stepOn();else if(e.key==='ArrowLeft')stepBack();else if(e.key==='Escape'&&el.classList.contains('wide'))wide(false);else if(e.key===' '&&e.target.tagName!=='BUTTON'&&e.target.tagName!=='A')page.acts.run();else return;e.preventDefault();
 };
 /* a phone beside the dash should not go dark while the page is in use */
 let lock=null,idle=0;
 const awake=async()=>{clearTimeout(idle);idle=setTimeout(()=>{lock?.release?.();lock=null},6e5);if(lock&&!lock.released||document.hidden||!navigator.wakeLock)return;try{lock=await navigator.wakeLock.request('screen');if(gone)lock.release()}catch{}};

 const page={el,name:step.title,up:job?'#'+job.id:step.lessons[0].startsWith('tool-')?'#tools':'#more',upName:job?job.name:step.lessons[0].startsWith('tool-')?'My tools':'More',scene,
  acts:{say(){hinted();play('line',now().from+.001)},next:stepOn,prev:stepBack,run(){if(mode)halt();else play('all',t>=total-.1?0:t)},
   near:()=>zoom('near',1.32),far:()=>zoom('far',1/1.32),wide:()=>wide(),sound(){state.sound=!state.sound;save();sound()},
   reset(){if(scene.model){scene.model.control('reset');if(focus)scene.model.focusCue(shown().wide?null:shown().k)}else flat?.reset();setHand(false);$('.knob',el).focus({preventScroll:true})},
   more:()=>moreSheet('tools'),all:()=>moreSheet('all')},
  keep:()=>({n,t,view:hand&&scene.model?scene.model.view():null,wide:el.classList.contains('wide'),sheet:sheet.on?sheet.keep():null}),
  start(){
   const first=Math.max(0,parts.findIndex(p=>p.id===r.id))*5,k=Number.isInteger(place.n)?clampLine(place.n):first,x=lines[k];
   sound();paint(place.t>=x.from&&place.t<x.to?place.t:x.from+.001,true);buttons();
   size.observe(deck);if(place.wide)wide(true);
   openScene(shown().id);growIn();
   document.addEventListener('visibilitychange',hide);document.addEventListener('keydown',keys);el.addEventListener('pointerdown',awake);document.addEventListener('visibilitychange',awake);awake();
   document.fonts?.ready.then(()=>{if(!gone){cards.forEach(c=>c._fit='');fit()}});
   if(place.sheet)moreSheet(place.sheet.tab,place.sheet.y,true);
  },
  stop(){gone=true;halt();scene.close();flat?.stop();size.disconnect();clearTimeout(idle);lock?.release?.();document.removeEventListener('visibilitychange',hide);document.removeEventListener('visibilitychange',awake);document.removeEventListener('keydown',keys)}
 };
 /* the small picture from the list grows into the big view */
 function growIn(){
  const l=lift;lift=null;if(!l||calm.matches)return;
  const v=view.getBoundingClientRect(),s=l.width/v.width,y=l.top-v.top-(v.height*s-l.height)/2,crop=Math.max(0,(v.height-l.height/s)/2);
  view.animate([{transform:`translate(${l.left-v.left}px,${y}px) scale(${s})`,clipPath:`inset(${crop}px 0px round ${11/s}px)`,transformOrigin:'0 0'},{transform:'none',clipPath:'inset(0px 0px round 0px)',transformOrigin:'0 0'}],{duration:620,easing:'cubic-bezier(.3,.9,.3,1)',fill:'backwards'});
 }

 /* ---- More: everything else about this step ---- */
 function moreSheet(tab,y=0,quick=false){
  halt();
  const p=now().part,l=p.lesson,draws=DRAWINGS.map((d,i)=>({...d,i})).filter(d=>d.for.includes(p.id)),d=l.decision||[];
  const toolRow=x=>{const inner=`<span class="ico">${ico(toolIcon(x.name))}</span><span><b>${esc(x.name)}</b><small>${esc(x.why||'')}</small>${x.when?`<small class="when">${esc(x.when)}</small>`:''}</span>`;return LESSON[x.lesson]&&x.lesson!==p.id?`<li><a href="${hashOf(x.lesson)}" data-key="tool-${x.lesson}">${inner}${ico('go')}</a></li>`:`<li><div>${inner}</div></li>`};
  const others=parts.filter(q=>q!==p).flatMap(q=>q.lesson.tools||[]).filter((x,i,a)=>!(l.tools||[]).some(o=>o.name===x.name)&&a.findIndex(o=>o.name===x.name)===i);
  const tabs=[['all','All',()=>`<ol class="all">${parts.map(q=>`<li>${parts.length>1?`<h3>${esc(q.lesson.title)}</h3>`:''}<ol>${lines.filter(x=>x.part===q).map(x=>`<li class="${x.n===n?'on':''}${x.stop?' s':''}"><button data-line="${x.n}" data-key="l-${x.n}"${x.n===n?' aria-current="step"':''}><time>${mmss(x.from)}</time><span><b>${x.stop?ico('stop'):''}${esc(x.do)}</b> ${esc(x.how||'')}</span></button></li>`).join('')}</ol></li>`).join('')}</ol>`],
   ['tools','Tools',()=>`${parts.length>1?`<h3 class="for">${esc(l.title)}</h3>`:''}<ul class="tools">${(l.tools||[]).map(toolRow).join('')||'<li><div><span></span><span>No tools for this part.</span></div></li>'}</ul>${others.length?`<h3 class="for">Also in this step</h3><ul class="tools">${others.map(toolRow).join('')}</ul>`:''}`],
   ['why','Good to know',()=>`<div class="notes">${typeof l.hold==='string'?`<p class="wait">${ico('wait')}<span>${esc(l.hold)}</span></p>`:''}${l.tip?`<p>${esc(l.tip)}</p>`:''}${d[0]?`<h3>It is right when</h3><p>${esc(d[0])}</p>`:''}${d[1]?`<h3>Trouble looks like</h3><p>${esc(d[1])}</p>`:''}${d[2]?`<h3>Then</h3><p>${esc(d[2])}</p>`:''}${LESSON[d[3]]&&d[3]!==p.id?linkHtml([LESSON[d[3]].title,hashOf(d[3])]):''}${l.sources?.length?`<h3>Where this comes from</h3><div class="links">${l.sources.map(linkHtml).join('')}</div>`:''}</div>`]];
  if(draws.length)tabs.push(['draw','Drawing',()=>draws.map(x=>`<figure class="draw"><a href="#drawings/${x.i+1}" data-key="d-${x.i}"><img src="${x.src}${V}" alt="${esc(x.name)}" loading="lazy"></a><figcaption><b>${esc(x.name)}</b> ${esc(x.text)}</figcaption></figure>`).join('')]);
  sheet.open(step.title,tabs,tabs.some(x=>x[0]===tab)?tab:'all',{y,quick,click(e){const b=e.target.closest('[data-line]');if(b){sheet.shut();mode='';playLine(+b.dataset.line)}}});
 }
 return page;
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b)cur?.page.acts?.[b.dataset.act]?.(b,e)});

/* ================= 12. THE SHEET ================= */
const sheet=(()=>{
 const veil=make('<div class="veil" data-act="shut"></div>'),el=make(`<aside class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheetName" hidden><div class="grab" aria-hidden="true"><i></i></div><header><h2 id="sheetName"></h2><button class="round x" data-act="shut" data-key="shut" aria-label="Close">${ico('close')}</button></header><div class="tabs" role="tablist"></div><div class="pane" role="tabpanel" tabindex="0"></div></aside>`);
 let on=false,tab='',items=[],from=null,opt={};
 const pane=$('.pane',el),bar=$('.tabs',el),side=()=>beside.matches,away=()=>side()?'translateX(104%)':'translateY(104%)';
 function line(ms){const b=$('[aria-selected=true]',bar),l=$('.line',bar);if(!b||!l)return;const pad=parseFloat(getComputedStyle(b).paddingLeft);to(l,{transform:`translateX(${b.offsetLeft+pad}px) scaleX(${b.offsetWidth-2*pad})`},{ms});bar.scrollLeft=b.offsetLeft+b.offsetWidth/2-bar.clientWidth/2}
 function pick(id,ms=420){
  const dir=items.findIndex(x=>x[0]===id)-items.findIndex(x=>x[0]===tab);tab=id;
  $$('.tab',bar).forEach(b=>{const s=b.dataset.tab===id;b.setAttribute('aria-selected',s);b.tabIndex=s?0:-1});
  pane.innerHTML=items.find(x=>x[0]===id)[2]();pane.scrollTop=0;line(ms);
  if(ms)anim(pane,[{opacity:0,transform:`translateX(${Math.sign(dir)*22}px)`},{opacity:1,transform:'none'}],{duration:340});
  const now=$('.all .on',pane);if(now)pane.scrollTop=now.offsetTop-pane.offsetTop-pane.clientHeight*.3;
 }
 function open(title,tabs,start,o={}){
  opt=o;items=tabs;from=document.activeElement;app.append(veil,el);el.hidden=false;on=true;tab=start;
  $('h2',el).textContent=title;
  bar.innerHTML=tabs.map(([id,name])=>`<button class="tab" role="tab" data-tab="${id}" data-key="tab-${id}">${esc(name)}</button>`).join('')+'<i class="line"></i>';
  cur.page.el.inert=true;pick(start,0);if(o.y)pane.scrollTop=o.y;
  veil.classList.add('on');const ms=o.quick?0:620;
  el._to?.cancel();el.style.transform=away();to(el,{transform:'none'},{ms});to(veil,{opacity:1},{ms:ms&&300,ease:'ease-out'});
  $('.x',el).focus({preventScroll:true});
 }
 function shut(quick=false){
  if(!on)return;on=false;if(cur)cur.page.el.inert=false;veil.classList.remove('on');
  const end=()=>{if(!on)el.hidden=true};
  to(veil,{opacity:0},{ms:quick?0:220,ease:'ease-out'});to(el,{transform:away()},{ms:quick?0:280,ease:IN}).then(end);
  if(!quick&&from?.isConnected)from.focus({preventScroll:true});
 }
 bar.addEventListener('click',e=>{const b=e.target.closest('.tab');if(b)pick(b.dataset.tab)});
 bar.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;const i=items.findIndex(x=>x[0]===tab),x=items[(i+d+items.length)%items.length];pick(x[0]);$(`[data-tab="${x[0]}"]`,bar).focus()});
 pane.addEventListener('click',e=>opt.click?.(e));
 el.addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.stopPropagation();shut()}
  if(e.key==='Tab'){const f=$$('button,a[href],[tabindex="0"]',el).filter(x=>x.offsetParent&&x.tabIndex>=0),i=f.indexOf(document.activeElement);if(e.shiftKey?i<=0:i===f.length-1){e.preventDefault();f.at(e.shiftKey?-1:0).focus()}}
 });
 /* pull it down to close */
 let g=null;
 const down=e=>{if(side()||e.target.closest('button'))return;g={y:e.clientY,t:performance.now(),d:0};e.currentTarget.setPointerCapture(e.pointerId);el._to?.cancel()};
 const move=e=>{if(g){g.d=Math.max(0,e.clientY-g.y);el.style.transform=`translateY(${g.d}px)`}};
 const up=()=>{if(!g)return;const {d,t}=g;g=null;if(d>120||d>30&&performance.now()-t<240)shut();else to(el,{transform:'none'},{ms:420})};
 for(const h of [$('.grab',el),$('header',el)]){h.addEventListener('pointerdown',down);h.addEventListener('pointermove',move);h.addEventListener('pointerup',up);h.addEventListener('pointercancel',up)}
 addEventListener('resize',()=>on&&line(0));
 return {open,shut,get on(){return on},keep:()=>({tab,y:pane.scrollTop})};
})();
ACTS.shut=()=>sheet.shut();

/* ================= 13. BUY ================= */
const rowHtml=x=>{const t=`<span><b>${esc(x.name)}</b><small>${esc(x.text||'')}</small></span>`;return x.url?`<li><a href="${esc(x.url)}" rel="noreferrer">${t}${ico('out')}</a></li>`:LESSON[x.lesson]?`<li><a href="${hashOf(x.lesson)}">${t}${ico('go')}</a></li>`:`<li><div>${t}</div></li>`};
function buyPage(){
 const [screen,kit]=BUY.products,mat=BUY.mat;
 const owned=p=>`<button class="own" role="checkbox" aria-label="${esc(p.name)} ordered" aria-checked="${!!state.own[p.id]}" data-own="${p.id}" data-key="o-${p.id}"><span class="box">${CHECK}</span>Ordered</button>`;
 const shop=(x,i)=>{
  const k=slug(x.name);
  return `<li><button role="checkbox" aria-label="Have ${esc(x.name)}" aria-checked="${!!state.have[k]}" data-supply="${k}" data-key="s-${k}"><span class="box">${CHECK}</span></button><a href="${esc(x.url)}" data-key="shop-${k}" rel="noreferrer"><span><b>${esc(x.name)}</b><small>${esc(x.text)}</small></span>${x.price?`<em>$${x.price.toFixed(2)}</em>`:''}${ico('out')}</a></li>`
 };
 const el=make(`<section class="screen buy" aria-label="${esc(BUY.title)}">${barHtml(BUY.title)}
  <div class="buyhead"><h1 data-focus tabindex="-1">${esc(BUY.title)}</h1><p>${esc(BUY.lead)}</p><nav class="jumpShop" aria-label="Shopping list"><button data-shop="mat">Mats</button><button data-shop="screen">Screen tools</button><button data-shop="camera">Camera supplies</button></nav></div>
  <div class="flow scroll">
   <div class="bundle"><h2>Joying subtotal <strong>$${screen.price+kit.price}</strong></h2><p>${esc(BUY.order)}</p><p class="fine">${esc(BUY.priceNote)}</p><button class="do" data-act="copy" data-key="copy">${ico('copy')}<span>Copy Altima order note</span></button></div>
   <div class="folds">${foldHtml('message','Read order note',`<p class="msg">${esc(BUY.ask)}<br><br>${esc(BUY.message).replace(/\n/g,'<br>')}</p>`)}</div>
   <div class="goods">${BUY.products.map(p=>`<article class="good"><div class="pic"><img src="posters/h/buy-${p.id}.webp${V}" alt="" width="960" height="640"></div>
    <div class="txt"><h2>${esc(p.name)}</h2><span class="cost">$${esc(p.price)}</span><p>${esc(p.model+'. '+p.has)}</p>
    <div class="act"><a class="buylink" href="${esc(p.url)}" rel="noreferrer" data-key="b-${p.id}">${esc(p.action)}${ico('out')}</a>
    ${owned(p)}</div></div></article>`).join('')}</div>
   <p class="delivery"><b>At delivery</b> ${esc(BUY.delivery)}</p>
   <section class="mat" tabindex="-1" data-target="mat"><h2>${esc(mat.name)}</h2><div class="matChoice"><span>${esc(mat.model)}</span><strong>${esc(mat.price)}</strong></div><p>${esc(mat.text)}</p><p>${esc(mat.detail)}</p><p class="matCheck">${esc(mat.status)} · Sold separately</p>
    <div class="act"><a class="buylink" data-key="b-mats" href="${esc(mat.url)}" rel="noreferrer">${esc(mat.action)}${ico('out')}</a>${owned({...mat,id:'mats'})}</div></section>
   ${BUY.groups.map((group,i)=>`<section class="supply" tabindex="-1" data-target="${i===0?'screen':i===3?'camera':i}"><h2>${esc(group.name)}</h2><p>${esc(group.lead)}</p>
    <ul>${TOOLS.filter(x=>x.group===i).map(shop).join('')}</ul>
    ${i===2?`<p>${esc(BUY.home)}</p>${linkHtml(['Print screen template','Paper-Screen.pdf'+V])}`:i===3?`<p>${esc(BUY.cameraPrep)}</p>`:''}</section>`).join('')}
   <div class="folds">${BUY.folds.filter(f=>f.id!=='tools').map(f=>foldHtml(f.id,f.title,`${f.text?`<p>${esc(f.text)}</p>`:''}<ul class="lines">${(f.items||[]).map(rowHtml).join('')}</ul>${(f.links||[]).map(linkHtml).join('')}`)).join('')}</div>
  </div>
  <div class="dock">${goHtml('Next: '+JOBS[0].name.toLowerCase(),'#'+JOBS[0].id)}</div></section>`);
 el.addEventListener('click',e=>{
  const to=e.target.closest('[data-shop]');if(to){const section=$('[data-target='+to.dataset.shop+']',el);section.focus({preventScroll:true});section.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});return}
  const b=e.target.closest('[data-own],[data-supply]');if(!b)return;
  const {own,supply}=b.dataset,list=own?state.own:state.have,k=own||supply,on=!list[k];
  list[k]=on;if(own&&own!=='mats'&&on)state.begun=true;save();b.setAttribute('aria-checked',on);
  if(on&&own)say('Ordered')
 });
 return {el,name:BUY.title,start(){rise($$('.buyhead>*,.bundle,.good',el),{y:12,gap:32,delay:65})},
  acts:{async copy(b){
   const ok=await copyText(BUY.message),s=$('span',b);s.textContent=ok?'Copied. Paste into your order.':'Open the note below to copy it.';say(s.textContent);b.classList.toggle('good1',ok);
   if(!ok){const f=$('[data-key=f-message]',el);if(f.getAttribute('aria-expanded')!=='true')fold(f,true);f.scrollIntoView({block:'center'})}
   setTimeout(()=>{if(b.isConnected){s.textContent='Copy Altima order note';b.classList.remove('good1')}},5000);
  }}};
}

/* ================= 14. FINISH ================= */
function finishPage(r){
 const j=JOB[r.id],f=j.finish,key='finish/'+j.id,n=f.ticks.length,open=j.steps.filter(s=>!state.done[s.id]);
 const main=f.next.find(x=>JOB[x[1].slice(1)])||['Home','#home'],rest=f.next.filter(x=>x!==main);
 const el=make(`<section class="screen finish" aria-label="${esc(f.title)}">${barHtml(f.title)}
  <div class="badge" aria-hidden="true"><div class="big"></div></div>
  <div class="words scroll"><h1 data-focus tabindex="-1">${esc(f.title)}</h1><p class="leadline">${esc(f.lead)}</p>${ticksHtml(key,f.ticks)}
   <p class="endline">${esc(f.end)}</p>
   ${open.length?`<div class="note">${ico('list')}<p>Not ticked yet: ${open.map(s=>`<a href="${stepHref(s)}" data-step="${s.id}">step ${s.n}</a>`).join(', ')}</p></div>`:''}
   ${rest.map(([t,u])=>`<a class="quiet" href="${esc(u)}" data-key="${esc(u)}"><span>${esc(t)}</span>${ico('go')}</a>`).join('')}</div>
  <div class="dock">${goHtml(main[0],main[1])}</div></section>`);
 const draw=was=>{const k=tickCount(key,n);$('.big',el).innerHTML=ringSvg(k,n)+(k===n?CHECK:`<b>${k}<span>/${n}</span></b>`);el.classList.toggle('full',k===n);if(k===n&&was===n-1){anim($('.big .chk path',el),[{strokeDashoffset:1},{strokeDashoffset:0}],{duration:520,delay:60});anim($('.big',el),[{transform:'scale(1)'},{transform:'scale(1.07)'},{transform:'scale(1)'}],{duration:760,easing:'ease-in-out'});anim($('.endline',el),[{opacity:.2,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:620,delay:160})}};
 draw();
 return {el,name:f.title,up:'#'+j.id,upName:j.name,ticked:(k,b)=>draw(tickCount(key,n)-(b.getAttribute('aria-checked')==='true'?1:-1)),start(){rise($$('.big,.words>*',el),{y:16,gap:55,delay:120})}};
}

/* ================= 15. MORE ================= */
/* The twelve drawings of the guide. [name, file, lessons it helps with, what it shows, where it comes from] */
const JOY='https://www.joyingauto.com/',PARTS='https://parts.nissanusa.com/v-2025-nissan-altima--sr--2-5l-l4-gas/',MANUAL='https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf';
const JOYPIC=JOY+'media/wysiwyg/Joying/website/',METRA='https://metraonline.nyc3.digitaloceanspaces.com/system-assets/485be005b594047a9a6ad2b7e1ad47cfe5f274557e4276e8c61a9843c78dbc6e.pdf#page=2';
const SCREENPAGE=JOY+'13-3-inch-qualcomm-android-car-radio-with-coaxial-output-and-96khz-24bit-audio.html',CAMPAGE=JOY+'a-complete-set-of-360-camera-with-4pcs-monitors-1080p-sony-imx307-sensor.html';
const joyRear=i=>JOYPIC+'JY-UTS23N12/13.3Inch%20Qualcomm%20Android%20Car%20Radio%20with%20Coaxial%20Output%20and%2096kHz%2024Bit%20Audio%20%28'+i+'%29.jpg';
const DRAWINGS=[
 ['Your car’s size','sr-dimensions.svg','plan dimensions space','Nissan’s numbers for the US SR with all-wheel drive, in millimeters. The width is without the mirrors.',[['Nissan owner’s manual, pages 518 and 519',MANUAL+'#page=528'],['Check your car for recalls','https://www.nissanusa.com/owners/recalls-vin.html']]],
 ['Screen and radio box','joying-dimensions.svg','size mount trial','Joying’s numbers. The frame, the plugs and the cables need extra room.',[['Joying’s drawing',joyRear(19)],['The cooling fan',joyRear(9)],['Joying screen page',SCREENPAGE]]],
 ['Floor cloth, one example','target-dimensions.svg','mats corners seams','One of several patterns. Buy cloths after your new screen shows the pattern it knows. Never print this as a target.',[['Joying camera page',CAMPAGE],['Floor cloths','https://smarty-trend.com/en/calibration-cloth-for-installing-the-360-surround-view-system']]],
 ['Dash and controls','art/dash.svg','look baseline cover screws','The 8-inch radio with two knobs, the vents, the hazard button and the climate controls.',[['Nissan’s dash parts',PARTS+'body--dashboard'],['Metra drawing of this dash',METRA]]],
 ['Battery','art/plate-minus.svg','park minus off reconnect','The minus clamp and its nut, the sensor and the red plus cover. Shapes can differ on your car.',[['Nissan battery steps, page 6','https://www.nissan-techinfo.com/asistgc_1/USENG/diskdocs/1/W/X/1WX32.PDF#page=6']]],
 ['Screen, radio box and plugs','art/plate-mount.svg','plugs main antenna usb','A USB plug is flat, an antenna plug is round. Go by the labels on your parts.',[['The back of the Joying box',joyRear(10)],['Nissan’s radio parts',PARTS+'electrical--antenna-and-radio']]],
 ['Four-camera harness','art/plate-avm.svg','avm label activation lens','Each lead carries the name of its view: front, rear, left or right.',[['Joying camera page',CAMPAGE],['Joying’s test on a bench, video','https://www.youtube.com/watch?v=lUZdvCqmFVs&t=255s']]],
 ['Front of the car','art/plate-front.svg','front length','Keep the radar area, the hood latch and the grille shutters clear. No drill spot is shown.',[['Nissan’s grille parts',PARTS+'body--grille-and-components'],['Nissan’s front bumper parts',PARTS+'body--bumper-and-components-front']]],
 ['Trunk lid','art/plate-rear.svg','rear reverse mounted','How the lid moves, and why the cable needs a loose loop.',[['Nissan’s trunk lid parts',PARTS+'body--trunk-lid-and-compartment'],['Nissan’s trunk lining','https://parts.nissanusa.com/parts/nissan-trunk-trim-panel-849669hb1a']]],
 ['Rubber sleeve at the door','art/plate-boot.svg','door boot','How the sleeve bends when the door opens and closes.',[['Nissan’s front door trim',PARTS+'body--interior-trim-front-door']]],
 ['Mirror and side camera','art/plate-mirror.svg','mirror fix permanent','The mirror and a side camera, drawn apart. It does not show where a hole goes.',[['Nissan’s mirror parts',PARTS+'body--outside-mirrors'],['Joying camera page',CAMPAGE]]],
 ['Tools','art/plate-tools.svg','tools restore '+TOOLLESSONS.join(' '),'Ratchet, extension, 10 mm socket, plastic lever, tape and labeled bags.',[]]
].map(([name,src,ids,text,links])=>({name,src,for:ids.split(' '),text,links}));
const PDFS=[['The whole guide','Altima-Install-Guide.pdf','Every step on paper'],['Paper screen','Paper-Screen.pdf','Print at 100 percent and hold it on your dash']];

const pageHtml=(cls,title,sub,body,dock='')=>`<section class="screen page ${cls}" aria-label="${esc(title)}">${barHtml(title)}<div class="top"><h1 data-focus tabindex="-1">${esc(title)}</h1>${sub?`<p>${esc(sub)}</p>`:''}</div>${body}${dock}</section>`;
const riser=el=>()=>rise($$('.top>*,.menu>li,.tile,.tools>li,.block,.find',el),{y:14,gap:30,delay:110,ms:520});
function morePage(){
 const rows=[['#steps','list','All steps','On one page, with search'],['#tools','ratchet','My tools','Tick what you have'],['#drawings','page','Drawings and PDFs','Twelve drawings, two files to print'],
  ...MORE.map(([id,name])=>['#'+id,id==='fault'?'find':'back2',name,id==='fault'?'What to check first':'If you want to go back']),['#gallery','cube','3D gallery','Every scene, to turn and zoom'],['#notes','pen','My notes','Before and after'],['#sources','link','Sources','Where the facts come from']];
 const el=make(pageHtml('morepage','More','',`<ul class="menu">${rows.map(([u,i,t,s])=>`<li><a href="${u}" data-key="${u}"><span class="ico">${ico(i)}</span><span><b>${esc(t)}</b><small>${esc(s)}</small></span>${ico('go')}</a></li>`).join('')}</ul>`));
 return {el,name:'More',start:riser(el)};
}
function stepsPage(r,place){
 const el=make(pageHtml('stepspage','All steps','',`<label class="find">${ico('find')}<input type="search" placeholder="Find a word, like fuse" aria-label="Find a word in the steps" autocomplete="off" enterkeyhint="search" data-key="find"></label><div class="found" aria-live="polite"></div>
  <div class="blocks">${JOBS.map(j=>`<section class="block"><h2><a href="#${j.id}">${esc(j.name)}${ico('go')}</a></h2><ol>${j.steps.map(s=>`<li class="${state.done[s.id]?'done':''}"><a class="big1" href="${stepHref(s)}" data-step="${s.id}" data-key="s-${s.id}"><i>${state.done[s.id]?CHECK+'<span class="sr">Done, </span>':s.n}</i><b>${esc(s.title)}</b></a><p>${s.lessons.length>1?s.lessons.map(id=>`<a href="${hashOf(id)}" data-key="x-${id}">${esc(LESSON[id].title)}</a>`).join(''):''}</p></li>`).join('')}</ol></section>`).join('')}</div>`));
 const input=$('input',el),found=$('.found',el);
 function find(){
  const q=input.value.trim().toLowerCase(),w=q.split(/\s+/);el.classList.toggle('finding',q.length>1);if(q.length<2){found.innerHTML='';return}
  const hits=Object.entries(LESSON).flatMap(([id,l])=>{const i=l.lines.findIndex(x=>w.every(k=>(x.do+' '+x.how).toLowerCase().includes(k)));return i>=0?[[id,l,i,1]]:w.every(k=>l.title.toLowerCase().includes(k))?[[id,l,0,0]]:l.tools?.some(t=>w.every(k=>(t.name+' '+t.why).toLowerCase().includes(k)))?[[id,l,0,2]]:[]}).sort((a,b)=>a[3]-b[3]);
  found.innerHTML=hits.length?`<ul class="menu">${hits.slice(0,30).map(([id,l,i])=>`<li><a href="${hashOf(id)}" data-hit="${i}" data-id="${id}" data-key="h-${id}"><span class="pic">${picture(id)}</span><span><b>${esc(l.title)}</b><small>${esc(l.lines[i].do)}</small></span>${ico('go')}</a></li>`).join('')}</ul>`:'<p class="none">Nothing found. Try a shorter word.</p>';
 }
 input.addEventListener('input',find);
 found.addEventListener('click',e=>{const a=e.target.closest('[data-hit]');if(!a)return;e.preventDefault();e.stopPropagation();const s=AT[a.dataset.id];go(hashOf(a.dataset.id),{place:{n:(s?s.lessons.indexOf(a.dataset.id)*5:0)+ +a.dataset.hit}})});
 if(place.q){input.value=place.q;find()}
 return {el,name:'All steps',keep:()=>({q:input.value}),start:riser(el)};
}
function toolsPage(){
 const base=TOOLS.map(t=>({...t,id:slug(t.name)}));
 const el=make(pageHtml('toolspage','My tools','Tick what you have. The list stays on this device.',`<ul class="tools mine"></ul><form class="add"><input type="text" maxlength="60" placeholder="Add something" aria-label="Add your own tool" autocomplete="off" enterkeyhint="done" data-key="add"><button class="round" data-key="addb">Add</button></form>
  ${TOOLLESSONS.length?`<h2 class="for">How to use them</h2><div class="tiles">${(LESSON.tools?['tools']:[]).concat(TOOLLESSONS).map(id=>tile(hashOf(id),id,LESSON[id].title)).join('')}</div>`:''}`));
 const list=$('.mine',el);
 const row=(name,text,on,attr,lesson,mine)=>`<li><button class="tick" role="checkbox" aria-checked="${on}" ${attr} aria-label="${esc(name)}"><span class="box">${CHECK}</span><span><b>${esc(name)}</b>${text?`<small>${esc(text)}</small>`:''}</span></button>${LESSON[lesson]?`<a class="round x" href="${hashOf(lesson)}" aria-label="How to use: ${esc(name)}">${ico('go')}</a>`:mine?`<button class="round x" data-drop="${mine-1}" aria-label="Remove ${esc(name)}">${ico('close')}</button>`:''}</li>`;
 function draw(){list.innerHTML=base.map(t=>row(t.name,t.text,!!state.have[t.id],`data-have="${esc(t.id)}" data-key="v-${esc(t.id)}"`,t.lesson)).join('')+state.extra.map((t,i)=>row(t.name,'',!!t.have,`data-extra="${i}" data-key="e-${i}"`,'',i+1)).join('')}
 draw();
 list.addEventListener('click',e=>{
  const b=e.target.closest('[data-have],[data-extra],[data-drop]');if(!b)return;const d=b.dataset;
  if(d.drop){state.extra.splice(d.drop,1);save();draw();return}
  const on=b.getAttribute('aria-checked')!=='true';if(d.have)state.have[d.have]=on;else state.extra[d.extra].have=on;save();b.setAttribute('aria-checked',on);
 });
 $('form',el).addEventListener('submit',e=>{e.preventDefault();const i=$('.add input',el),v=i.value.trim();if(!v)return;state.extra.push({name:v,have:true});i.value='';save();draw();anim(list.lastElementChild,[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:420});say(v+' added')});
 return {el,name:'My tools',up:'#more',upName:'More',start:riser(el)};
}
const tile=(href,id,title)=>`<a class="tile" href="${href}" data-key="${href}"><span class="pic">${picture(id)}</span><b>${esc(title)}</b></a>`;
function drawingsPage(){
 const el=make(pageHtml('drawpage','Drawings and PDFs','',`<ul class="menu files">${PDFS.map(([t,f,s])=>`<li><a href="${f}${V}" data-key="${f}"><span class="ico">${ico('page')}</span><span><b>${esc(t)}</b><small>${esc(s)}</small></span><em>PDF</em></a></li>`).join('')}</ul>
  <div class="tiles">${DRAWINGS.map((d,i)=>`<a class="tile" href="#drawings/${i+1}" data-key="d-${i+1}"><span class="pic sheetpic${/^art/.test(d.src)?'':' white'}"><img src="${d.src}${V}" alt="" loading="lazy"></span><b>${esc(d.name)}</b></a>`).join('')}</div>`));
 return {el,name:'Drawings and PDFs',up:'#more',upName:'More',start:riser(el)};
}
function drawPage(r){
 const d=DRAWINGS[r.i],links=d.for.filter(id=>LESSON[id]);
 const el=make(`<section class="screen drawone" aria-label="${esc(d.name)}"><header class="bar">${backHtml}<div class="view-tools" role="group" aria-label="View"><button data-act="far" data-key="far" aria-label="Zoom out">${ico('minus')}</button><button data-act="near" data-key="near" aria-label="Zoom in">${ico('plus')}</button></div></header>
  <div class="board" tabindex="0" role="img" aria-label="${esc(d.name)}. Drag to move, pinch or scroll to zoom, twist to turn."><img src="${d.src}${V}" alt="" draggable="false"></div>
  <button class="reset" data-act="reset" data-key="reset" hidden>Reset</button>
  <div class="words scroll"><h1 data-focus tabindex="-1">${esc(d.name)}</h1><p>${esc(d.text)}</p>${links.length?`<nav class="chips" aria-label="Steps that use this drawing">${links.slice(0,6).map(id=>`<a href="${hashOf(id)}">${esc(LESSON[id].title)}</a>`).join('')}</nav>`:''}${d.links.length?`<div class="links">${d.links.map(linkHtml).join('')}</div>`:''}</div></section>`);
 let p=null;
 return {el,name:d.name,up:'#drawings',upName:'Drawings and PDFs',start(){p=pad($('.board',el),$('.board img',el),on=>$('.reset',el).hidden=!on);rise($$('.words>*',el),{y:14})},stop(){p?.stop()},acts:{reset(){p.reset();$('.board',el).focus({preventScroll:true})},near:()=>p.zoom(1.4),far:()=>p.zoom(1/1.4)}};
}
function galleryPage(){
 const block=(t,ids)=>ids.length?`<section class="block"><h2>${esc(t)}</h2><div class="tiles">${ids.map(id=>tile('#demo/'+id,id,LESSON[id].title)).join('')}</div></section>`:'';
 const el=make(pageHtml('gallery','3D gallery','Open a scene. Drag to turn, pinch to zoom, tap a part for its name.',JOBS.map(j=>block(j.name,j.steps.flatMap(s=>s.lessons))).join('')+block('Tools',TOOLLESSONS)+block('Help',MORE.map(x=>x[0]).filter(id=>LESSON[id]))));
 return {el,name:'3D gallery',up:'#more',upName:'More',start:riser(el)};
}
function sourcesPage(){
 const site=u=>/youtube|youtu\.be/.test(u)?'Videos':/nhtsa/.test(u)?'US safety agency':/nissan/.test(u)?'Nissan':/joying/.test(u)?'Joying':/metra/.test(u)?'Metra':'Others',groups={},seen=new Set();
 const add=([t,u])=>{if(!/^https?:/.test(u)||seen.has(u))return;seen.add(u);(groups[site(u)]||=[]).push([t,u])};
 for(const s of ORDER)s.lessons.forEach(id=>LESSON[id].sources?.forEach(add));for(const id in LESSON)LESSON[id].sources?.forEach(add);
 BUY.folds.forEach(f=>f.links?.forEach(add));DRAWINGS.forEach(d=>d.links.forEach(add));
 const names=['Nissan','US safety agency','Metra','Joying','Videos','Others'].filter(k=>groups[k]);
 const el=make(pageHtml('sources','Sources','The facts in this guide come from these pages.',`<div class="folds">${names.map(k=>foldHtml('src-'+slug(k),k,`<div class="links">${groups[k].map(linkHtml).join('')}</div>`,{meta:groups[k].length})).join('')}</div>`));
 return {el,name:'Sources',up:'#more',upName:'More',start:riser(el)};
}
/* before and after, with the old site's notes in the same places */
const CHECKS=['Warning lights','Front USB-A','Front USB-C','Wheel buttons and calls','AM, FM and speakers','Rear view in R','Windows, locks and mirrors','Hazards, handles and trunk','AUX input, if there is one','Parking sounds','Camera guide lines','Factory settings and SiriusXM','NissanConnect'];
function notesPage(){
 const area=(k,label,rows)=>`<label class="area"><span>${label}</span><textarea rows="${rows}" data-note="${k}" data-key="note-${k}">${esc(state.notes[k]||'')}</textarea></label>`;
 const old=[0,1,2,3,4].filter(i=>state.notes['gate'+i]);
 const el=make(pageHtml('notespage','My notes','They stay on this device.',`<div class="block">${area('own','Notes',4)}${old.map(i=>area('gate'+i,'From the old checklist '+(i+1),2)).join('')}</div>
  <h2 class="for">Before and after</h2><ol class="pairs">${CHECKS.map((c,i)=>{const b='b'+i+'0',a=[5,10].includes(i)?'kitRear'+i:'b'+i+'1',f=(k,t)=>`<input type="text" data-note="${k}" data-key="note-${k}" value="${esc(state.notes[k]||'')}" placeholder="${t}" aria-label="${esc(c)}, ${t.toLowerCase()}" autocomplete="off">`;return `<li class="block"><b>${esc(c)}</b><span>${f(b,'Before')}${f(a,'After')}</span></li>`}).join('')}</ol>`));
 el.addEventListener('input',e=>{const k=e.target.dataset.note;if(k){state.notes[k]=e.target.value;save()}});
 return {el,name:'My notes',up:'#more',upName:'More',start:riser(el)};
}

/* ================= 16. START ================= */
const PAGES={home:homePage,job:jobPage,play:playPage,buy:buyPage,finish:finishPage,more:morePage,steps:stepsPage,tools:toolsPage,drawings:drawingsPage,draw:drawPage,gallery:galleryPage,sources:sourcesPage,notes:notesPage};
const json=f=>fetch(f+V).then(r=>r.ok?r.json():{}).catch(()=>({}));
if('scrollRestoration' in history)history.scrollRestoration='manual';
Promise.race([Promise.all([json('voice/timing.json'),json('voice/scene-timing.json')]),sleep(5000).then(()=>[{},{}])]).then(([a,b])=>{
 TIMES=a;SCENE=b;
 const st=history.state?.k?history.state:{k:newKey(),i:0,from:''};
 history.replaceState(st,'',location.href);
 show(location.hash||'#home',st,1,places[st.k]);
});
