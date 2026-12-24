// Pictures for the new screen in the in-car lessons. All drawn here as our own
// art: plain, readable pages, not copies of the maker's software.
export function makeScreens(T){
  const W=1176,H=664,FONT='"DM Sans Var","Segoe UI",Arial,sans-serif';
  const cache=new Map();
  const doc=typeof document==='undefined'?null:document;
  function texture(key,draw){
    if(cache.has(key))return cache.get(key);
    let map;
    if(!doc)map=new T.Texture();
    else{
      const page=doc.createElement('canvas');page.width=W;page.height=H;const c=page.getContext('2d');
      c.textBaseline='middle';draw(c);map=new T.CanvasTexture(page);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
    }
    cache.set(key,map);return map;
  }
  const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r);};
  const type=(c,s,x,y,size,color='#fff',weight=600,align='left')=>{c.font=weight+' '+size+'px '+FONT;c.fillStyle=color;c.textAlign=align;c.fillText(s,x,y);};
  function ground(c,a='#141c2c',b='#0b0f18'){const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H);}
  function bar(c){type(c,'10:24',40,38,30,'#dfe8f2',600);type(c,'Wi-Fi',W-40,38,26,'#9fb0c4',600,'right');}
  function check(c,x,y,r=26){c.fillStyle='#37d3b8';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.strokeStyle='#06231f';c.lineWidth=r*.24;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(x-r*.42,y+r*.03);c.lineTo(x-r*.1,y+r*.36);c.lineTo(x+r*.46,y-r*.34);c.stroke();}
  // A page with a title and a list; `on` is the marked row.
  function list(c,title,rows,on,hint){
    ground(c);type(c,title,56,70,54,'#fff',700);if(hint)type(c,hint,W-56,72,32,'#93a6bd',500,'right');
    const top=132,h=(H-top-40)/rows.length;
    rows.forEach((r,i)=>{const y=top+i*h,sel=i===on;
      rr(c,44,y,W-88,h-16,20);c.fillStyle=sel?'#1f7f74':'#202b3f';c.fill();
      if(sel){c.strokeStyle='#5ff0d8';c.lineWidth=5;c.stroke();}
      type(c,r,84,y+(h-16)/2+2,46,sel?'#fff':'#c4d0de',sel?700:550);if(sel)check(c,W-104,y+(h-16)/2,30);});
  }
  const icon={
    radio(c){c.beginPath();c.arc(0,0,9,0,7);c.fill();for(const r of [24,40])for(const s of [0,1]){c.beginPath();c.arc(0,0,r,s*Math.PI-.8,s*Math.PI+.8);c.stroke();}},
    music(c){c.beginPath();c.ellipse(-18,26,13,10,-.3,0,7);c.ellipse(26,18,13,10,-.3,0,7);c.fill();c.beginPath();c.moveTo(-6,24);c.lineTo(-6,-26);c.lineTo(38,-36);c.lineTo(38,16);c.stroke();},
    phone(c){rr(c,-22,-38,44,76,10);c.stroke();c.beginPath();c.moveTo(-6,28);c.lineTo(6,28);c.stroke();},
    map(c){c.beginPath();c.arc(0,-10,24,Math.PI*.85,Math.PI*.15);c.lineTo(0,38);c.closePath();c.stroke();c.beginPath();c.arc(0,-10,8,0,7);c.fill();},
    gear(c){c.beginPath();c.arc(0,0,17,0,7);c.stroke();for(let i=0;i<8;i++){const a=i*Math.PI/4;c.beginPath();c.moveTo(Math.cos(a)*26,Math.sin(a)*26);c.lineTo(Math.cos(a)*37,Math.sin(a)*37);c.stroke();}},
    call(c){c.beginPath();c.arc(-2,2,30,2.2,4.6);c.stroke();c.beginPath();c.arc(-24,24,8,0,7);c.arc(0,-29,8,0,7);c.fill();},
  };
  const pages={
    start:()=>texture('start',c=>{ground(c,'#0a0f18','#05070b');type(c,'Starting',W/2,H*.62,62,'#e8f4fb',650,'center');}),
    car:n=>texture('car'+n,c=>{
      // Two lists side by side: first the small box, then the make of the car.
      ground(c);type(c,'Choose your car',56,70,54,'#fff',700);
      const col=(x,w,head,rows,on)=>{type(c,head,x+8,146,34,'#93a6bd',600);
        rows.forEach((r,i)=>{const y=182+i*112,sel=i===on;rr(c,x,y,w,96,18);c.fillStyle=sel?'#1f7f74':'#202b3f';c.fill();
          if(sel){c.strokeStyle='#5ff0d8';c.lineWidth=5;c.stroke();}
          if(typeof r==='number'){c.fillStyle='#3a4a63';rr(c,x+30,y+34,r,28,14);c.fill();}else type(c,r,x+30,y+50,42,sel?'#fff':'#c4d0de',sel?700:550);
          if(sel)check(c,x+w-50,y+48,26);});};
      col(48,520,'Small box',['Name on its label',250,310,200],n>=1?0:-1);
      if(n>=3)col(608,520,'Nissan',['Altima / Teana',300,220,270],n>=4?0:-1);
      else col(608,520,'Car',['Honda','Hyundai','Nissan','Toyota'],n>=2?2:-1);}),
    camera:on=>texture('camera'+on,c=>list(c,'Camera',['Normal reverse','AVM 360','AHD camera'],on?0:-1)),
    settings:on=>texture('settings'+on,c=>{
      ground(c);type(c,'Settings  \u203a  Display  \u203a  Reverse Camera',48,58,34,'#9fb0c4',600);
      type(c,'Camera Configuration',48,136,52,'#fff',700);
      ['Normal reverse','AVM 360','AHD camera'].forEach((r,i)=>{const y=196+i*146,sel=on&&i===0;rr(c,44,y,W-88,126,22);c.fillStyle=sel?'#1f7f74':'#202b3f';c.fill();
        if(sel){c.strokeStyle='#5ff0d8';c.lineWidth=5;c.stroke();}type(c,r,84,y+65,50,sel?'#fff':'#c4d0de',sel?700:550);
        c.lineWidth=5;c.strokeStyle=sel?'#5ff0d8':'#5b6b84';c.beginPath();c.arc(W-108,y+63,26,0,7);if(!sel)c.stroke();if(sel)check(c,W-108,y+63,30);});}),
    home:()=>texture('home',c=>{
      ground(c,'#1a2740','#0b1120');
      const g=c.createRadialGradient(W*.8,60,20,W*.8,60,620);g.addColorStop(0,'#3f7fa04a');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(0,0,W,H);bar(c);
      type(c,'10:24',64,190,150,'#fff',650);type(c,'Radio  98.1 FM',70,306,42,'#b7c6d8',550);
      const names=[['Radio','radio','#e0693f'],['Music','music','#8a5fd6'],['Phone','call','#33a866'],['Maps','map','#2f86d8'],['Phone link','phone','#2aa6a0'],['Settings','gear','#5d6b82']];
      names.forEach(([n,k,col],i)=>{const x=64+i*180;rr(c,x,404,148,148,34);const q=c.createLinearGradient(x,404,x,552);q.addColorStop(0,col);q.addColorStop(1,col+'b0');c.fillStyle=q;c.fill();
        c.save();c.translate(x+74,478);c.strokeStyle=c.fillStyle='#fff';c.lineWidth=7;c.lineCap=c.lineJoin='round';icon[k](c);c.restore();
        type(c,n,x+74,588,30,'#dbe5f0',550,'center');});}),
    radio:()=>texture('radio',c=>{
      ground(c,'#26304a','#0d1220');bar(c);type(c,'FM radio',W/2,120,40,'#a9bad0',600,'center');type(c,'98.1',W/2,262,190,'#fff',700,'center');
      c.strokeStyle='#54657f';c.lineWidth=4;for(let i=0;i<=60;i++){const x=100+i*16.2;c.beginPath();c.moveTo(x,412);c.lineTo(x,i%5?392:372);c.stroke();}
      c.fillStyle='#ff7a4d';rr(c,606,360,8,70,4);c.fill();
      ['88.5','91.7','94.9','98.1','102.3'].forEach((s,i)=>{rr(c,64+i*212,486,196,104,20);c.fillStyle=i===3?'#1f7f74':'#25324a';c.fill();type(c,s,162+i*212,540,44,'#fff',650,'center');});}),
    music:()=>texture('music',c=>{
      ground(c,'#33203f','#120d1c');bar(c);
      const g=c.createLinearGradient(80,120,460,500);g.addColorStop(0,'#ff9a62');g.addColorStop(.5,'#d8487a');g.addColorStop(1,'#5b3bb0');rr(c,80,120,400,400,30);c.fillStyle=g;c.fill();
      c.save();c.translate(280,320);c.scale(2.7,2.7);c.strokeStyle=c.fillStyle='#ffffffe0';c.lineWidth=7;c.lineCap=c.lineJoin='round';icon.music(c);c.restore();
      type(c,'Music is playing',540,210,60,'#fff',700);type(c,'Your phone',540,284,40,'#cdbfdc',550);
      c.fillStyle='#ffffff30';rr(c,540,370,560,12,6);c.fill();c.fillStyle='#ff8d64';rr(c,540,370,236,12,6);c.fill();c.beginPath();c.arc(776,376,17,0,7);c.fill();
      c.fillStyle='#fff';c.beginPath();c.moveTo(640,470);c.lineTo(690,440);c.lineTo(690,500);c.fill();c.fillRect(628,440,9,60);rr(c,792,436,18,68,5);c.fill();rr(c,824,436,18,68,5);c.fill();
      c.beginPath();c.moveTo(1000,470);c.lineTo(950,440);c.lineTo(950,500);c.fill();c.fillRect(1003,440,9,60);
      for(let i=0;i<46;i++){const h=10+44*Math.abs(Math.sin(i*1.9)*Math.cos(i*.7));c.fillStyle='#ffffff2c';c.fillRect(540+i*12.2,590-h/2,6,h);}}),
    reverse:()=>texture('reverse',street),
    road:()=>texture('road',ahead),
  };
  // The view ahead through the windshield, softly lit.
  function ahead(c){
    const hz=392,vx=560;
    let g=c.createLinearGradient(0,0,0,hz);g.addColorStop(0,'#a9c0d2');g.addColorStop(.75,'#dbe4e8');g.addColorStop(1,'#f1efe6');c.fillStyle=g;c.fillRect(0,0,W,H);
    for(let k=0;k<3;k++)for(let i=0;i<60;i++){const x=i*21-20+k*7,near=Math.abs(x-vx)/620,h=(16+near*150)*(1-.24*k)*(.7+.4*Math.abs(Math.sin(i*2.1+k*1.3)));c.fillStyle=['#8fa18f','#75907a','#5b7a63'][k];c.beginPath();c.ellipse(x,hz-h*.36,17+near*22,h*.66,0,0,7);c.fill();}
    g=c.createLinearGradient(0,hz,0,H);g.addColorStop(0,'#a5b28b');g.addColorStop(1,'#7f9368');c.fillStyle=g;c.fillRect(0,hz,W,H-hz);
    const lane=(l,r0,a)=>{c.beginPath();c.moveTo(vx+l[0],hz);c.lineTo(vx+r0[0],hz);c.lineTo(vx+r0[1],H);c.lineTo(vx+l[1],H);c.closePath();c.fillStyle=a;c.fill();};
    lane([-20,-900],[26,760],'#d3d1ca');const rd=c.createLinearGradient(0,hz,0,H);rd.addColorStop(0,'#a2a5a7');rd.addColorStop(1,'#6d7174');lane([-14,-760],[18,620],rd);
    c.fillStyle='#efe6c0';for(let i=0;i<7;i++){const a=(i+.1)/7,b=(i+.6)/7,y0=hz+a*a*(H-hz),y1=hz+b*b*(H-hz),X=y=>vx+2-(y-hz)*.26;c.beginPath();c.moveTo(X(y0)-1-3*a,y0);c.lineTo(X(y0)+1+3*a,y0);c.lineTo(X(y1)+2+8*b,y1);c.lineTo(X(y1)-2-8*b,y1);c.fill();}
  }
  // The picture behind the car: a quiet street in late light, seen low over
  // the bumper through a wide lens, with the usual distance lines.
  function street(c){
    const hz=214,vx=596;
    let g=c.createLinearGradient(0,0,0,hz);g.addColorStop(0,'#7fa9cf');g.addColorStop(.7,'#c4d7e4');g.addColorStop(1,'#ecebe0');c.fillStyle=g;c.fillRect(0,0,W,hz+4);
    for(let i=0;i<9;i++){const x=(i*173)%W,y=36+(i*47)%90;const q=c.createRadialGradient(x,y,4,x,y,90);q.addColorStop(0,'#ffffff80');q.addColorStop(1,'#ffffff00');c.fillStyle=q;c.save();c.translate(x,y);c.scale(2.1,.4);c.translate(-x,-y);c.fillRect(x-90,y-90,180,180);c.restore();}
    // Far trees and houses along both sides.
    for(let k=0;k<3;k++)for(let i=0;i<44;i++){const x=i*28-10+k*9,near=Math.abs(x-vx)/600,h=(18+near*78)*(1-.2*k)*(0.75+.35*Math.abs(Math.sin(i*2.3+k)));
      c.fillStyle=['#6f8a72','#54755b','#3f6149'][k];c.beginPath();c.ellipse(x,hz-h*.32,24+near*20,h*.62,0,0,7);c.fill();}
    const house=(x,w,h,wall,roof,s)=>{const y=hz+8+Math.abs(x+w/2-vx)*.05;c.fillStyle=wall;c.fillRect(x,y-h,w,h);
      c.fillStyle=roof;c.beginPath();c.moveTo(x-12,y-h);c.lineTo(x+w*.5,y-h*1.62);c.lineTo(x+w+12,y-h);c.fill();
      c.fillStyle='#ffffffd8';for(let i=0;i<2;i++){c.fillRect(x+w*(.14+.5*i),y-h*.76,w*.2,h*.3);}c.fillStyle='#4c6377';for(let i=0;i<2;i++)c.fillRect(x+w*(.16+.5*i),y-h*.73,w*.16,h*.24);
      c.fillStyle='#e7e3da';c.fillRect(x+w*(s?.1:.52),y-h*.38,w*.36,h*.38);c.strokeStyle='#bdb8ae';c.lineWidth=1.5;for(let i=1;i<4;i++){c.beginPath();c.moveTo(x+w*(s?.1:.52),y-h*.38+i*h*.095);c.lineTo(x+w*(s?.46:.88),y-h*.38+i*h*.095);c.stroke();}};
    house(20,226,104,'#d9c9b2','#6d5a50',0);house(286,128,62,'#c9d3d6','#59646d',1);house(774,134,64,'#e2d8c4','#7a5f52',0);house(944,226,108,'#c7b8a4','#54595f',1);
    // Ground: lawns, sidewalks and the road.
    g=c.createLinearGradient(0,hz,0,H);g.addColorStop(0,'#8ea56f');g.addColorStop(1,'#5f7d46');c.fillStyle=g;c.fillRect(0,hz+6,W,H-hz);
    const lane=(l,r,a)=>{c.beginPath();c.moveTo(vx+l[0],hz+6);c.lineTo(vx+r[0],hz+6);c.lineTo(vx+r[1],H);c.lineTo(vx+l[1],H);c.closePath();c.fillStyle=a;c.fill();};
    lane([-62,-1020],[62,1020],'#c9c7c0');
    const road=c.createLinearGradient(0,hz,0,H);road.addColorStop(0,'#8c8f91');road.addColorStop(.35,'#6c6f72');road.addColorStop(1,'#53565a');lane([-46,-780],[46,780],road);
    c.save();c.beginPath();c.moveTo(vx-46,hz+6);c.lineTo(vx+46,hz+6);c.lineTo(vx+780,H);c.lineTo(vx-780,H);c.clip();
    for(let i=0;i<2600;i++){const y=hz+8+((i*7919)%1000)/1000*(H-hz),k=(y-hz)/(H-hz),x=((i*104729)%1000)/1000*W;c.fillStyle=i%2?'rgba(255,255,255,'+.05*k+')':'rgba(0,0,0,'+.08*k+')';c.fillRect(x,y,1+3*k,1+1.4*k);}
    c.strokeStyle='#3c3f4266';c.lineWidth=3;c.beginPath();c.moveTo(vx+120,H);c.bezierCurveTo(vx+90,500,vx+130,400,vx+38,300);c.stroke();c.restore();
    c.fillStyle='#e9e6da';for(let i=0;i<7;i++){const a=(i+.15)/7,b=(i+.62)/7,y0=hz+6+a*a*(H-hz),y1=hz+6+b*b*(H-hz);c.beginPath();c.moveTo(vx-1-3*a,y0);c.lineTo(vx+1+3*a,y0);c.lineTo(vx+2+10*b,y1);c.lineTo(vx-2-10*b,y1);c.fill();}
    // A parked car on the right, a trash bin on the left, soft shadows.
    c.fillStyle='#00000040';c.beginPath();c.ellipse(858,372,118,16,0,0,7);c.fill();
    c.fillStyle='#8d2f33';rr(c,758,292,204,70,20);c.fill();c.fillStyle='#7a282c';c.beginPath();c.moveTo(790,296);c.quadraticCurveTo(806,244,836,242);c.lineTo(896,242);c.quadraticCurveTo(924,246,936,296);c.fill();
    c.fillStyle='#25323c';c.beginPath();c.moveTo(804,292);c.quadraticCurveTo(816,254,840,252);c.lineTo(892,252);c.quadraticCurveTo(914,256,922,292);c.fill();
    c.fillStyle='#ffe9b8';for(const x of [772,930]){rr(c,x,310,22,14,5);c.fill();}c.fillStyle='#1a1c1f';rr(c,790,330,140,16,6);c.fill();for(const x of [776,914]){c.beginPath();c.roundRect(x,346,30,28,8);c.fill();}
    c.fillStyle='#00000038';c.beginPath();c.ellipse(262,404,54,9,0,0,7);c.fill();c.fillStyle='#3c5f56';c.beginPath();c.moveTo(222,300);c.lineTo(300,300);c.lineTo(292,402);c.lineTo(232,402);c.fill();c.fillStyle='#4b776c';rr(c,216,288,90,18,7);c.fill();
    // Bumper edge at the bottom, as every rear camera shows it.
    c.fillStyle='#0b0c0e';c.beginPath();c.moveTo(0,H);c.lineTo(0,636);c.quadraticCurveTo(W/2,578,W,636);c.lineTo(W,H);c.fill();
    c.strokeStyle='#ffffff30';c.lineWidth=3;c.beginPath();c.moveTo(0,637);c.quadraticCurveTo(W/2,579,W,637);c.stroke();
    // Width lines with red, yellow and green distance marks.
    const X=(s,y)=>vx+s*(92+(y-hz)*.99),seg=(s,a,b,col)=>{c.strokeStyle='#00000066';c.lineWidth=13;c.beginPath();c.moveTo(X(s,a),a);c.lineTo(X(s,b),b);c.stroke();c.strokeStyle=col;c.lineWidth=8;c.stroke();};
    c.lineCap='round';
    for(const s of [-1,1]){seg(s,300,372,'#4bd65f');seg(s,384,470,'#ffd23c');seg(s,482,584,'#ff4238');}
    const rung=(y,col,w)=>{for(const s of [-1,1]){c.strokeStyle='#00000066';c.lineWidth=13;c.beginPath();c.moveTo(X(s,y),y);c.lineTo(X(s,y)-s*w,y);c.stroke();c.strokeStyle=col;c.lineWidth=8;c.stroke();}};
    rung(300,'#4bd65f',44);rung(384,'#ffd23c',58);rung(482,'#ff4238',92);
    const v=c.createRadialGradient(W/2,H/2,H*.5,W/2,H/2,W*.62);v.addColorStop(0,'#0000');v.addColorStop(1,'#00000066');c.fillStyle=v;c.fillRect(0,0,W,H);
  }
  return {pages,W,H};
}
