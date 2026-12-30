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
    reverse:(withBox=false)=>texture(withBox?'reverse-box':'reverse',c=>street(c,withBox)),
    road:()=>texture('road',ahead),
  };
  function renderNeighborhood(c, rear, W, H) {
    const center = rear ? W * .506 : W * .477;
    const horizon = H * (rear ? .326 : .588);
    const pavement = H - horizon;
    let seed = rear ? 95127 : 49801;
    const random = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const box = (x, y, w, h, color) => {
      c.fillStyle = color;
      c.fillRect(x, y, w, h);
    };
    const oval = (x, y, rx, ry, color) => {
      c.fillStyle = color;
      c.beginPath();
      c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
      c.fill();
    };
    const polygon = (points, color) => {
      c.beginPath();
      c.moveTo(...points[0]);
      for (const point of points.slice(1)) c.lineTo(...point);
      c.closePath();
      c.fillStyle = color;
      c.fill();
    };
    const line = (x, y, bx, by, color, width = 1) => {
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(bx, by);
      c.strokeStyle = color;
      c.lineWidth = width;
      c.stroke();
    };
    const gradient = (x, y, bx, by, stops) => {
      const paint = c.createLinearGradient(x, y, bx, by);
      for (const [at, color] of stops) paint.addColorStop(at, color);
      return paint;
    };
    const shadow = (x, y, rx, ry, color) => {
      c.save();
      c.translate(x, y);
      c.scale(1, ry / rx);
      const paint = c.createRadialGradient(0, 0, 0, 0, 0, rx);
      paint.addColorStop(0, color);
      paint.addColorStop(1, '#00000000');
      oval(0, 0, rx, rx, paint);
      c.restore();
    };
    const roadEdge = (side, depth) => center + side * (17 + (rear ? 790 : 930) * depth) + depth * depth * (rear ? 7 : -142);
    const ribbon = (side, inner, outer, color) => {
      const edge = (depth, offset) => [roadEdge(side, depth) + side * offset * (.06 + depth), horizon + pavement * depth];
      polygon([edge(0, inner), edge(.45, inner), edge(1, inner), edge(1, outer), edge(.45, outer), edge(0, outer)], color);
    };
  
    // Clear daylight, soft cloud layers, then trees receding in the haze.
    box(0, 0, W, H, gradient(0, 0, 0, horizon, [[0, '#7299b2'], [.6, '#adc4cf'], [1, '#dce1d8']]));
    for (let n = 0; n < 24; n++) {
      const x = 30 + random() * W;
      const y = horizon * (.08 + .61 * random());
      shadow(x, y, 70 + 230 * random(), 6 + 17 * random(), '#fcfbf260');
    }
    box(0, horizon, W, H - horizon, gradient(0, horizon, 0, H, [[0, '#82906c'], [.58, '#65754b'], [1, '#45563c']]));
    for (let n = 0; n < 3200; n++) {
      const x = random() * W;
      const y = horizon + random() * pavement;
      const scale = .6 + (y - horizon) / pavement * 3.4;
      box(x, y, scale * (1 + random()), scale * .63, n % 2 ? '#d9ca8f24' : '#172d2338');
    }
    function tree(x, y, size, distant) {
      const width = size * .46;
      const palette = distant
        ? ['#829385', '#abba9c', '#788b78']
        : ['#344f43', '#577052', '#718361', '#8e9768', '#496454'];
      if (!distant) shadow(x + size * .23, y, width * 1.55, size * .09, '#1d292b92');
      polygon([[x - size * .025, y], [x - size * .013, y - size * .64], [x + size * .017, y - size * .67], [x + size * .025, y]], distant ? '#869087' : '#515248');
      for (let n = 0; n < (distant ? 22 : 108); n++) {
        const angle = random() * Math.PI * 2;
        const radius = Math.sqrt(random());
        const dx = Math.cos(angle) * width * radius;
        const dy = Math.sin(angle) * size * .41 * radius;
        const leaf = size * ((distant ? .053 : .024) + random() * .09);
        const color = palette[(n + (dx < 0 ? 1 : 0)) % palette.length];
        oval(x + dx, y - size * .58 + dy, leaf, leaf * (.57 + random() * .29), color);
      }
    }
    for (let x = -25; x < W + 30; x += 23 + random() * 18) {
      tree(x, horizon + 3, 24 + random() * 48, true);
    }
  
    // Lawn margins, curb face, textured road and worn, unmeasured road paint.
    for (const side of [-1, 1]) {
      ribbon(side, 11, 156, gradient(0, horizon, 0, H, [[0, '#b7b5a7'], [1, '#888c81']]));
      ribbon(side, 0, 22, gradient(0, horizon, 0, H, [[0, '#bbb9ae'], [1, '#a9a598']]));
      ribbon(side, -4, 7, '#4e555baa');
      for (let i = 1; i < 13; i++) {
        const depth = (i / 12) ** 2.5;
        const edge = roadEdge(side, depth);
        const y = horizon + depth * pavement;
        line(edge + side * (14 * depth + 2), y, edge + side * (140 * depth + 9), y + 2.1 * depth, '#51575483', .55 + depth * 1.6);
      }
    }
    const road = gradient(0, horizon, 0, H, [[0, '#959b9a'], [.34, '#777d7c'], [1, '#454d53']]);
    const roadShape = [[roadEdge(-1, 0), horizon], [roadEdge(1, 0), horizon], [roadEdge(1, .45), horizon + pavement * .45], [roadEdge(1, 1), H], [roadEdge(-1, 1), H], [roadEdge(-1, .45), horizon + pavement * .45]];
    c.save();
    polygon(roadShape, road);
    c.clip();
    shadow(center - 230, H * .7, 435, pavement * .58, '#abc6ce37');
    shadow(center + 470, H * .73, 430, pavement * .36, '#1a272e74');
    for (let i = 0; i < 11500; i++) {
      const x = random() * W;
      const depth = random();
      const y = horizon + depth * pavement;
      const scale = .32 + depth * 2.25;
      box(x, y, scale * (.65 + 1.1 * random()), scale * (.33 + .27 * random()), i % 3 ? '#deddd33a' : '#1d272b68');
    }
    for (const side of [-1, 1]) {
      const x = center + side * 84;
      c.beginPath();
      c.moveTo(x + side * 133, H);
      c.bezierCurveTo(x + side * 114, H * .79, center + side * 44, H * .6, center + side * 25, horizon + 48);
      c.strokeStyle = '#2b363b55';
      c.lineWidth = 1.6;
      c.stroke();
    }
    for (let n = 0; n < 8; n++) {
      const a = (n / 8 + .028) ** 2;
      const b = (n / 8 + .094) ** 2;
      const at = depth => center + depth * depth * (rear ? 7 : -142);
      const width = depth => (rear ? 1.2 : .75) + depth * 5;
      polygon([[at(a) - width(a), horizon + pavement * a], [at(a) + width(a), horizon + pavement * a],
        [at(b) + width(b), horizon + pavement * b], [at(b) - width(b), horizon + pavement * b]], '#e5e2d1ba');
    }
    c.restore();
  
    // Facades have separate sunward planes, roof courses and inset frames.
    function house(x, y, w, h, face, side, roof, flip) {
      const sideX = flip * w * .29;
      const end = flip < 0 ? x : x + w;
      const cornice = y - h;
      const roofY = cornice - h * .56;
      shadow(x + w * .55, y + 3, w * .64, h * .13, '#2631269e');
      polygon([[end, y], [end + sideX, y - h * .11], [end + sideX, cornice - h * .17], [end, cornice]], side);
      box(x, cornice, w, h, gradient(x, cornice, x + w, y, [[0, face], [1, side]]));
      polygon([[x - .07 * w, cornice], [x + w * .49, roofY], [x + w * 1.06, cornice]], roof);
      polygon([[x + w * .49, roofY], [x + w * .54 + sideX, roofY - h * .12], [end + sideX, cornice - h * .19], [flip < 0 ? x - .07 * w : x + w * 1.06, cornice]], '#4d5150');
      for (let k = 1; k <= 11; k++) {
        const depth = k / 11;
        const tileY = roofY + depth * (cornice - roofY);
        line(x + w * (.49 - .56 * depth), tileY, x + w * (.49 + .57 * depth), tileY, k % 2 ? '#aab4b43b' : '#222a2a49', .55 + w / 255);
      }
      box(x - .045 * w, cornice, w * 1.09, h * .044, '#d4d0be');
      box(x, cornice + h * .041, w, h * .036, '#3b443f6a');
      for (let k = 2; k < 14; k++) line(x + 1, cornice + k * h / 14, x + w - 1, cornice + k * h / 14, '#4c524841', .6);
      const view = gradient(0, cornice, 0, y, [[0, '#8ea6af'], [.51, '#496572'], [1, '#2b464d']]);
      for (const u of [.13, .63]) {
        const left = x + u * w;
        const top = cornice + h * .21;
        const tall = h * .36;
        const wide = w * .23;
        box(left + 2, top + 2, wide, tall, '#26383db0');
        box(left, top, wide, tall, '#d5d2c4');
        box(left + 2, top + 2, wide - 4, tall - 4, view);
        line(left + wide * .48, top + 1, left + wide * .48, top + tall - 1, '#dadbd0', Math.max(1, w * .009));
        line(left + 1, top + tall * .55, left + wide - 1, top + tall * .55, '#c6cbc4', Math.max(1, w * .006));
        line(left - 2, top + tall, left + wide + 2, top + tall, '#e2ddcc', Math.max(1, w * .016));
      }
      box(x + w * .405, y - h * .44, w * .157, h * .44, '#4a5350');
      box(x + w * .424, y - h * .41, w * .123, h * .41, '#71766b');
      oval(x + w * .523, y - h * .19, Math.max(1, w * .010), Math.max(1, w * .012), '#ccc6a4');
      line(x - 1, y, x + w + 2, y, '#646a60', Math.max(1, w * .012));
    }
    house(center - 231, horizon + 25, 125, 68, '#d1cbbb', '#aead9f', '#666f70', -1);
    house(center + 98, horizon + 19, 101, 57, '#c1c8c1', '#a1aaa3', '#646968', 1);
    house(center - 573, horizon + 90, 224, 121, '#d1c0ac', '#aa9d8d', '#59605e', -1);
    house(center + 326, horizon + 86, 219, 116, '#b7b7a9', '#95998e', '#61665e', 1);
    for (const [offset, depth, size] of [[-305, 41, 121], [257, 51, 168], [-139, 14, 68], [500, 102, 226], [-606, 132, 246]]) {
      tree(center + offset, horizon + depth, size, false);
    }
  
    if (rear) {
      // Stable left/right landmarks only. These are part of the illustration.
      c.save();
      c.translate(W * .724, horizon + pavement * .31);
      shadow(4, 35, 118, 26, '#14222ad1');
      for (const x of [-76, 59]) {
        oval(x, 25, 17, 24, '#182023');
        oval(x + 2, 24, 11, 14, '#525b60');
        oval(x + 2, 24, 6, 8, '#252f34');
      }
      const paint = gradient(-94, -41, 95, 31, [[0, '#53292a'], [.28, '#89504a'], [.54, '#b87265'], [.75, '#7c443d'], [1, '#4d2726']]);
      c.beginPath();
      c.moveTo(-94, 11);
      c.quadraticCurveTo(-95, -21, -69, -36);
      c.lineTo(-39, -64);
      c.quadraticCurveTo(-9, -76, 49, -60);
      c.lineTo(76, -38);
      c.quadraticCurveTo(102, -33, 96, 19);
      c.quadraticCurveTo(61, 36, -75, 29);
      c.quadraticCurveTo(-92, 25, -94, 11);
      c.fillStyle = paint;
      c.fill();
      polygon([[-62, -36], [-37, -60], [-3, -63], [-7, -35]], '#2a3d44');
      polygon([[0, -63], [45, -57], [66, -37], [-2, -35]], gradient(0, -63, 0, -32, [[0, '#9bb0b2'], [1, '#2e4852']]));
      line(-92, -3, 85, -17, '#eed2b472', 3);
      line(-70, 21, 65, 16, '#4e312f', 3);
      box(-85, -8, 20, 9, '#e0d7b9');
      box(73, -23, 16, 8, '#9b4539');
      box(-45, -23, 12, 3, '#3c2e2e');
      box(3, -27, 11, 3, '#3c2e2e');
      c.restore();
  
      c.save();
      c.translate(W * .224, horizon + pavement * .39);
      shadow(8, 43, 49, 12, '#17252dcb');
      polygon([[-25, -38], [26, -42], [21, 38], [-18, 38]], gradient(-25, 0, 27, 7, [[0, '#293e40'], [.52, '#51676a'], [1, '#293c41']]));
      oval(-16, 39, 6, 8, '#1a2427');
      oval(16, 39, 6, 8, '#1a2427');
      polygon([[-29, -45], [17, -51], [30, -46], [27, -36], [-27, -33]], '#607474');
      line(-19, -29, -15, 32, '#9cafaa5c', 2);
      c.restore();
    }
  }
  function drawTestBox(c, width, height) {
    const fill = (points, color) => {
      c.fillStyle = color;
      c.beginPath();
      c.moveTo(...points[0]);
      for (const point of points.slice(1)) c.lineTo(...point);
      c.closePath();
      c.fill();
    };
    const paint = (x, y, bx, by, light, dark) => {
      const color = c.createLinearGradient(x, y, bx, by);
      color.addColorStop(0, light);
      color.addColorStop(1, dark);
      return color;
    };
    c.save();
    c.translate(width * .342, height * .815);
    c.save();
    c.translate(16, 1);
    c.rotate(-.12);
    c.scale(1, .23);
    const shadow = c.createRadialGradient(0, 0, 9, 0, 0, 100);
    shadow.addColorStop(0, '#0b1419cf');
    shadow.addColorStop(.57, '#101b22a0');
    shadow.addColorStop(1, '#101b2200');
    c.fillStyle = shadow;
    c.beginPath();
    c.ellipse(0, 0, 100, 100, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();
    const front = [[-66, -98], [57, -86], [57, 6], [-66, -5]];
    const side = [[57, -86], [92, -109], [92, -23], [57, 6]];
    const top = [[-66, -98], [-29, -122], [92, -109], [57, -86]];
    fill(front, paint(-74, -99, 65, 24, '#cea16a', '#a37849'));
    fill(side, paint(52, -91, 97, 9, '#a37647', '#6b482d'));
    fill(top, paint(-55, -135, 76, -80, '#e0b882', '#bd935c'));
    fill([[-47, -110], [76, -98], [70, -93], [-52, -105]], '#795c42');
    fill([[-53, -113], [81, -100], [74, -95], [-59, -107]], '#b99768c9');
    fill([[-66, -97], [57, -86], [57, -84], [-66, -95]], '#ebc28d9b');
    fill([[56, -86], [59, -87], [59, 4], [56, 6]], '#704d2e84');
    fill([[-66, -8], [57, 2], [57, 6], [-66, -5]], '#704d2eb0');
    c.save();
    c.beginPath();
    c.moveTo(...front[0]);
    for (const point of front.slice(1)) c.lineTo(...point);
    c.closePath();
    c.clip();
    for (let i = 0; i < 420; i++) {
      const x = -65 + (i * 313 % 433) / 433 * 122;
      const y = -98 + (i * 173 % 439) / 439 * 104;
      c.fillStyle = i % 3 ? '#573a2828' : '#ffdf992c';
      c.fillRect(x, y, 1.2 + i % 3 * .7, .65);
    }
    c.restore();
    c.restore();
  }
  function ahead(c){ renderNeighborhood(c, false, W, H); }
  function street(c, withBox=false){
    renderNeighborhood(c, true, W, H);
    if(withBox)drawTestBox(c,W,H);
    const shade=c.createRadialGradient(W*.5,H*.46,H*.29,W*.5,H*.46,W*.61);
    shade.addColorStop(0,'#00000000');shade.addColorStop(1,'#131d2559');
    c.fillStyle=shade;c.fillRect(0,0,W,H);
    const bumper=c.createLinearGradient(0,610,0,H);
    bumper.addColorStop(0,'#58656a');bumper.addColorStop(.28,'#262e35');bumper.addColorStop(1,'#0b1216');
    c.beginPath();c.moveTo(0,H);c.lineTo(0,637);c.quadraticCurveTo(W*.5,592,W,637);c.lineTo(W,H);
    c.closePath();c.fillStyle=bumper;c.fill();
    c.beginPath();c.moveTo(0,637);c.quadraticCurveTo(W*.5,592,W,637);c.strokeStyle='#c8d7d178';c.lineWidth=2;c.stroke();
    // No distances or measured image boundary are implied by these guide lines.
    c.lineCap="round";
    for (const [from,to,color,rung] of [[302,374,"#65dc78",40],[386,462,"#ffdb5e",56],[477,582,"#ff6654",87]]) {
      for (const side of [-1,1]) {
        const x=y=>W*.506+side*(94+(y-214)*.92);
        c.beginPath();c.moveTo(x(from)-side*rung,from);c.lineTo(x(from),from);c.lineTo(x(to),to);
        c.lineJoin="round";c.strokeStyle="#172325c7";c.lineWidth=15;c.stroke();
        c.strokeStyle=color;c.lineWidth=8;c.stroke();
      }
    }
    rr(c,24,23,447,59,15);c.fillStyle='#142127dd';c.fill();
    type(c,'ILLUSTRATIVE REAR VIEW',45,55,30,'#f4f7f4',700);
  }
  return {pages,W,H,cache};
}
