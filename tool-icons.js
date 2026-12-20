// Original illustrations for supplies without a matching inspection model.
let toolIconInstance = 0;

function toolIcon(name) {
  const label = String(name || 'Tool').trim();
  const prefix = 'supply-finish-' + (++toolIconInstance) + '-';
  const ink = '#1b303c', teal = '#087e73', silver = '#a8bdca', white = '#ffffff', light = '#a3e5d7', bg = '#edf6f5';
  const finish = name => 'url(#' + prefix + name + ')';
  const gradient = (name, stops) => '<linearGradient id="'+prefix+name+'" x2="0%" y2="100%">'+
    stops.map(([offset,color])=>'<stop offset="'+offset+'" stop-color="'+color+'"/>').join('')+'</linearGradient>';
  const materials = {
    floor: [['0%','#fbfdfd'],['68%','#eef4f5'],['100%','#dbe6ea']],
    steel: [['0%','#687d89'],['23%','#e6edf0'],['48%','#a5b5bd'],['71%','#5d7482'],['100%','#8fa5b0']],
    rubber: [['0%','#455762'],['24%','#263943'],['82%','#15232b'],['100%','#23353e']],
    polymer: [['0%','#69beae'],['25%','#1f9d8c'],['74%','#09675e'],['100%','#074e48']],
    glass: [['0%','#e9fcf9'],['32%','#bddedc'],['50%','#e4f3f1'],['100%','#76aaa9']],
    paper: [['0%','#fff'],['73%','#f6f8f8'],['100%','#dce7eb']],
    amber: [['0%','#ffe1a1'],['22%','#faae51'],['74%','#c76725'],['100%','#99471e']],
  };
  const finishes = {[teal]:finish('polymer'),[silver]:finish('steel'),[ink]:finish('rubber'),[white]:finish('paper'),[light]:finish('glass')};
  const surface = fill => finishes[fill] ?? fill;
  const path = (d, fill='none', stroke=ink, w=1.6) => '<path d="'+d+'" fill="'+surface(fill)+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
  const rect = (x,y,w,h,fill=white,r=2) => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+surface(fill)+'"/>';
  const dot = (x,y,r,fill=white) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+surface(fill)+'"/>';
  const rot = (a,body) => '<g transform="rotate('+a+' 32 32)">'+body+'</g>';
  const page = rect(14,8,36,48)+path('M20 16h21', 'none', teal, 3);
  const lens = (x,y) => dot(x,y,9,teal)+dot(x,y,5,ink)+dot(x-2,y-2,1.5,white);
  const phone = rect(17,6,30,52,ink,6)+rect(19,9,26,44,white,4)+path('M28 12h8M30 55.5h4','none',silver);
  const pad = path('M7 36h50v12H7z',silver)+rect(6,31,52,9,light,4)+path('M13 35h38','none',teal,1.5)+path('M11 49v4h8v-4M45 49v4h8v-4',ink);
  const plug = rect(11,24,18,17,teal,3)+path('M4 30h7v5H4M29 27h9v11h-9M15 24v-4h10v4',silver);
  const lines = path('M21 25h22m-22 7h18m-18 7h22m-22 7h13','none',ink,1.75);
  function draw(n) {
    if (/phone camera/i.test(n)) return phone+rect(21,17,22,26,light)+lens(32,29)+dot(32,48,2.5,teal);
    if (/hotspot|wi-fi/i.test(n)) return phone+path('M23 26q9-8 18 0M26 31q6-5 12 0M29 36q3-3 6 0','none',teal,2.6)+dot(32,41,1.5,ink);
    if (/^phone$/i.test(n)) return phone+path('M25 19l5 6-3 4q3 6 8 8l4-3 4 5-4 5q-13-2-17-20z',teal)+path('M35 19q7 2 7 9M35 24q3 1 3 4','none',teal);
    if (/photos/i.test(n)) return rot(-12,rect(10,14,40,35,silver))+rot(8,rect(15,15,40,36)+rect(19,19,32,24,light)+path('M19 37l8-9 7 6 5-5 12 11v3H19z',teal)+dot(42,25,3));
    if (/^VIN$/i.test(n)) return path('M6 24l12-11h40v38H18L6 40z',white)+dot(14,32,3,silver)+path('M23 22v19m5-19v19m9-19v19m10-19v19m5-19v19')+path('M32 22v19m10-19v19','none',teal,4);
    if (/wheel chocks|safety glasses/i.test(n)) {
      const chock = (x,y) => '<g transform="translate('+x+' '+y+')">'+
        path('M0 16 11 14 21 1h5l2 15-5 6H0Z',ink)+path('M3 16h9L22 4h3v11l-5 4H3Z',finish('amber'), 'none')+
        path('m15 14 3-4 3 1-3 5z',ink,'none')+path('M0 21h22','none','#637c88',1)+'</g>';
      const glasses = path('m8 23-3-8 8 2 5 6m38 0 3-8-8 2-5 6',ink)+
        path('M7 24Q20 20 32 24q12-4 25 0l-2 13q-2 5-14 4-5-1-7-9h-4q-2 8-7 9-12 1-14-4Z',light)+
        path('M9 25q12-3 23 0 11-3 23 0M13 29l7-2m20 10 9-8','none','#fcffff',1.8);
      if (/glasses/i.test(n)) return /chocks/i.test(n) ? '<g transform="translate(0 -8)">'+glasses+'</g>'+chock(7,32)+chock(30,36) : glasses;
      return chock(6,24)+chock(30,28);
    }
    if (/vehicle key/i.test(n)) return rot(30,rect(20,6,24,38,ink,10)+rect(23,10,18,28,silver,7)+rect(26,14,12,7,teal)+rect(26,23,12,7)+dot(32,40,2,white)+path('M27 44v12l5 3 5-4v-4l-3-2 3-2v-3z',silver));
    if (/timer/i.test(n)) return rect(27,4,10,5,teal)+path('M32 9v4M47 18l5-5m-3-3 6 6')+dot(32,35,22,silver)+dot(32,35,18)+path('M32 18a17 17 0 0 1 15 25L32 35z',light,'none')+path('M32 20v3M47 35h-3M32 50v-3M17 35h3M32 35l10-8')+dot(32,35,2.6,teal);
    if (/flashlight|inspection light/i.test(n)) return rot(-36,rect(6,25,31,14,ink,3)+path('M33 25l10-6h9v26h-9l-10-6z',silver)+rect(48,18,5,28,ink)+rect(52,21,4,22,light)+path('M11 28v8m5-8v8m5-8v8m5-8v8M38 24v16','none','#718792',1.5)+path('M56 22l5-4m-4 14h6m-7 10 5 4','none','#c38239',1.5)+rect(24,22,7,4,light));
    if (/inspection mirror/i.test(n)) return path('M14 48l23-23 3 3-23 23z',silver)+path('M6 52l15-15 7 7-15 15z',teal)+dot(33,31,4,silver)+dot(42,21,15,silver)+dot(42,21,12,light)+path('M35 21l7-7m-4 12 9-9','none',white,3);
    if (/scissors/i.test(n)) return path('M27 42L15 8q8 3 18 22L42 44z',silver)+path('M37 42L49 8q-7 2-18 22L22 42z',white)+dot(32,33,3,ink)+dot(19,47,10,teal)+dot(45,47,10,teal)+dot(19,47,5,bg)+dot(45,47,5,bg);
    if (/ruler/i.test(n)) return rot(-40,rect(3,22,58,20,light)+path('M9 23v9m6-9v5m6-5v9m6-9v5m6-5v9m6-9v5m6-5v9m6-9v5m6-5v9')+dot(10,37,2));
    if (/chalk/i.test(n)) return rot(-36,rect(9,18,44,12,white,3)+rect(17,33,38,12,light,3)+path('M14 19v10M22 34v10M6 41h4m-1 5h4'));
    if (/string/i.test(n)) return path('M36 41q23-14 20 4t-15 9q-5-6 6-9')+rot(-20,rect(14,9,31,7,silver)+rect(14,45,31,7,silver)+rect(17,16,25,29,white)+path('M17 21l25-4m-25 9 25-4m-25 9 25-4m-25 9 25-4m-25 9 25-4m-17 8 17-3','none',teal,3));
    if (/tape measure/i.test(n)) return path('M25 35h32v9H25Z',finish('amber'))+
      path('M33 36v4m6-4v3m6-3v4m6-4v3','none',ink,1)+rect(56,32,4,14,silver,1)+
      path('M8 15q2-6 12-6h9l7 7v19l-6 7H13l-6-6V17Z',ink)+
      path('M11 17q3-5 10-5h7l5 5v17l-5 5H15l-5-5Z',finish('amber'))+
      dot(21,27,9,ink)+path('M16 27h10m-7-3v6m4-6v6','none','#dfe9eb',1.2)+rect(33,30,6,9,silver,1);
    if (/tape|marker/i.test(n)) {
      const tape = path('M8 34q0-12 14-18l19 21 16 7-5 8-20-7Q14 51 8 34Z',teal)+
        dot(28,28,18,teal)+dot(28,28,11,silver)+dot(29,27,8,bg)+path('M34 43l13-5 12 5-7 9Z',light);
      const marker = rot(-35,rect(10,25,32,13,ink,2)+rect(14,27,21,9,white,1)+rect(39,24,16,15,teal,2)+path('M42 26h10','none','#a6ddd5',1.5));
      if (/tape/i.test(n)) return /marker/i.test(n) ? '<g transform="translate(-1 0) scale(.77)">'+tape+'</g><g transform="translate(15 19) scale(.84)">'+marker+'</g>' : tape;
      return marker;
    }
    if (/towel|cloth/i.test(n)) return path('M6 40l14-22 27 1 11 27-11 7H17L6 48z',teal)+path('M6 40l12-27 26 2 10 25-9 6H12z',light)+path('M13 39l8-20 19 2 7 18H13z','none',teal,1.5)+path('M21 40l4-11m2 11 3-7');
    if (/tray/i.test(n)) return path('M5 39l7-22h40l7 22-3 11H8z',silver)+path('M5 39h54l-3 11H8z',teal)+path('M12 34l4-12h32l4 12z',light)+path('M25 44h14','none',white,2);
    if (/protective box/i.test(n)) return path('M12 23h40v31H12z',silver)+path('M12 23l6-13h28l6 13z',light)+path('M12 23L5 38h20l7-15 7 15h20l-7-15z',white)+rect(25,43,14,6,teal);
    if (/padded|panel support/i.test(n)) return pad+(/panel/i.test(n)?path('M16 31V11h19l13 8v12z',silver)+path('M21 19h12m-12 6h20'):rect(13,12,38,19,silver,3)+rect(18,15,28,12,ink)+path('M21 18h9','none',white));
    if (/fixture/i.test(n)) return path('M9 19h20v6H15v19h14v6H9z',silver)+path('M22 34v22m-6-1h12M18 33h8M29 22h16V10','none',ink,3)+dot(44,23,5,teal)+rect(34,9,22,19,teal,4)+dot(45,18,6)+dot(45,18,3,ink);
    if (/caps/i.test(n)) return rot(-14,path('M14 51V31h8v20M41 50V29h8v21',silver)+path('M10 32l3-19q6-7 12 0l2 19zM37 30l3-20q6-6 12 0l2 20z',teal)+path('M10 26h17m10-2h17'));
    if (/insulating cover|cover and restraint/i.test(n)) return path('M5 34h25v12H5z',silver)+path('M23 18q15-7 29 0l5 28-6 5H26l-5-5z',teal)+rect(18,26,8,22,light)+path('M32 22h15m-16 6h15','none',white);
    if (/retainers|restraint/i.test(n)) return dot(29,32,21,teal)+dot(29,32,16,bg)+path('M25 35L54 6l5 5-29 29z',silver)+rect(22,26,14,13,light)+path('M40 24l4-4m3-3 4-4');
    if (/replacement clips/i.test(n)) return path('M21 21l3 22 8 12 8-12 3-22z',silver)+rect(10,16,44,8,teal,4)+rect(20,10,24,6,silver)+path('M32 26v22m-13-9 6 5m20-5-6 5M26 13h12');
    if (/supplied screws/i.test(n)) return rot(34,rect(20,9,24,10,silver,3)+path('M27 19v28l5 8 5-8V19z',white)+path('M29 9v5h6V9M25 26l14-4m-14 10 14-4m-14 10 14-4m-14 10 14-4m-12 10 10-4'));
    if (/matching socket/i.test(n)) return path('M14 17v31c0 11 36 11 36 0V17',silver)+path('M14 17c0-14 36-14 36 0s-36 14-36 0z',white)+path('M21 17l5-6h12l5 6-5 6H26z',ink)+path('M14 35q18 11 36 0v7q-18 11-36 0z',teal)+path('M20 28v7','none',white,3);
    if (/coatings/i.test(n)) return rect(11,21,27,34,teal,4)+rect(14,10,21,12,silver)+rect(16,29,17,15,white)+path('M48 16q-1 12-7 19a9 9 0 1 0 17 0q-7-11-10-19z',light);
    if (/usb adapter/i.test(n)) return plug+path('M38 32h5v15h9V31','none',ink,4)+rect(44,13,15,19,silver)+rect(47,9,9,10,white)+path('M50 12v3m4-3v3');
    if (/template/i.test(n)) return rot(-9,rect(8,12,48,40,light)+dot(32,32,12,white)+dot(15,19,2)+dot(49,45,2)+path('M32 16v32M16 32h32','none',teal,1.5));
    if (/offline copies/i.test(n)) return rect(9,13,35,43,silver)+rect(16,7,37,44)+path('M35 15v20l-8-8m8 8 8-8M23 38v5h23v-5','none',teal,3);
    if (/wiring|harness|antenna|socket diagram|battery diagram/i.test(n)) return page+rect(19,22,10,8,silver)+rect(35,39,10,9,teal)+path('M29 26h11v13M24 30v13h11')+dot(40,26,2,light);
    if (/layout|drawing|diagram/i.test(n)) return page+rect(20,23,23,18,light)+dot(31.5,32,5)+path('M20 45v5m23-5v5M20 48h23M25 23v-4m13 4v-4');
    if (/record|worksheet|torque specifications|quote|order details/i.test(n)) return page+rect(19,22,26,26)+rect(19,22,26,6,light)+path('M32 28v20M19 34h26M19 41h26');
    if (/notebook|notes/i.test(n)) return rect(13,9,38,46,light,4)+rect(18,9,30,44)+path('M9 17h12M9 27h12M9 37h12M9 47h12M26 22h16M26 30h16M26 38h10');
    if (/list/i.test(n)) return rect(12,11,40,46,silver,4)+rect(16,15,32,38)+rect(24,7,16,11,teal,3)+path('M21 25l3 3 4-6m-7 13 3 3 4-6m-7 13 3 3 4-6','none',teal,2.5)+path('M33 26h10M33 36h10M33 46h10');
    if (/nissan|instructions|procedure/i.test(n)) return path('M5 15q14-6 27 1 14-7 27-1v37q-14-5-27 1-14-6-27-1z',white)+path('M32 16v37M10 22h15m-15 7h15m-15 7h15m-15 7h11')+path('M39 21h14v9H39z',light)+path('M39 36h14m-14 7h11');
    return page+lines;
  }
  const safe = label.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const gradients = Object.entries(materials).map(([name,stops])=>gradient(name,stops)).join('');
  const shadow = '<radialGradient id="'+prefix+'shadow"><stop stop-color="#344953" stop-opacity=".38"/><stop offset="1" stop-color="#344953" stop-opacity="0"/></radialGradient>';
  return '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+safe+'" viewBox="0 0 64 64" fill="none" stroke="'+ink+'" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"><title>'+safe+'</title><defs>'+gradients+shadow+'</defs><rect width="64" height="64" rx="11" stroke="none" fill="'+finish('floor')+'"/><ellipse cx="32" cy="53" rx="24" ry="7" stroke="none" fill="'+finish('shadow')+'"/>'+draw(label)+'</svg>';
}
