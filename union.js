window.unionCast={"julez":{"name":"Julez","booking":"Jules","n":"01","role":"Barber","colour":"#cf0629","d":-1,"mark":{"w":410,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"2460\" height=\"600\" viewBox=\"0 0 410 100\" fill=\"#f5f3ef\" fill-rule=\"evenodd\"><defs><mask id=\"cut2\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><path d=\"M0 84L410 33L0 89Z\"/></mask></defs><g mask=\"url(#cut2)\"><g transform=\"translate(33) skewX(-17)\"><path transform=\"translate(0)\" d=\"M42 0H70V84L54 100H11L0 89V59H26V77H42Z\"/><path transform=\"translate(75)\" d=\"M0 0H28V76H50V0H78V86L64 100H13L0 87Z\"/><path transform=\"translate(158)\" d=\"M0 0H28V76H69L59 100H0Z\"/><path transform=\"translate(227)\" d=\"M0 0H72L63 23H28V38H61V60H28V77H70L62 100H0Z\"/><path transform=\"translate(301)\" d=\"M0 0H75V20L34 77H76L69 100H-3V80L38 23H0Z\"/></g></g></svg>"}},"jamel":{"name":"Jamel","booking":"Jamel","n":"02","role":"Barber","colour":"#e31132","d":1,"mark":{"w":441,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"2646\" height=\"600\" viewBox=\"0 0 441 100\" fill=\"#f5f3ef\" fill-rule=\"evenodd\"><defs><mask id=\"cut4\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><path d=\"M0 84L441 33L0 89Z\"/></mask></defs><g mask=\"url(#cut4)\"><g transform=\"translate(33) skewX(-17)\"><path transform=\"translate(0)\" d=\"M42 0H70V84L54 100H11L0 89V59H26V77H42Z\"/><path transform=\"translate(75)\" d=\"M0 100L23 0H62L84 100H55L52 83H31L28 100ZM34 61H49L41 19Z\"/><path transform=\"translate(162)\" d=\"M0 100V0H34L51 49L68 0H101V100H75V41L58 91H42L26 42V100Z\"/><path transform=\"translate(268)\" d=\"M0 0H72L63 23H28V38H61V60H28V77H70L62 100H0Z\"/><path transform=\"translate(342)\" d=\"M0 0H28V76H69L59 100H0Z\"/></g></g></svg>"}},"rem":{"name":"Rem","booking":"Remy","n":"03","role":"Barber","colour":"#384864","d":1,"mark":{"w":296,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1776\" height=\"600\" viewBox=\"0 0 296 100\" fill=\"#f5f3ef\" fill-rule=\"evenodd\"><defs><mask id=\"cut6\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><path d=\"M0 84L296 33L0 89Z\"/></mask></defs><g mask=\"url(#cut6)\"><g transform=\"translate(33) skewX(-17)\"><path transform=\"translate(0)\" d=\"M0 0H64L77 13V49L64 62L82 100H51L36 66H28V100H0ZM28 23V44H49V23Z\"/><path transform=\"translate(86)\" d=\"M0 0H72L63 23H28V38H61V60H28V77H70L62 100H0Z\"/><path transform=\"translate(160)\" d=\"M0 100V0H34L51 49L68 0H101V100H75V41L58 91H42L26 42V100Z\"/></g></g></svg>"}}};window.unionHours=[{"days":["Monday","Tuesday","Wednesday","Thursday"],"opens":"10:00","closes":"18:00"},{"days":["Friday"],"opens":"10:00","closes":"21:00"},{"days":["Saturday"],"opens":"11:00","closes":"16:00"},{"days":["Sunday"],"closed":true}];
/* js/shots.js */
// Character direction, palette and shot durations in seconds.
window.unionShots = {
    jamel: {
      shots:['acting','steel','gaze','finish'], lengths:[1.32,1.46,1.16,1.38],
      angle:.38, colour:'#e31132', light:'#ffa164', nameRatio:4.41,
      strike:[.91,.866], lead:[0,0,0,-1,-1,-2,-2,-1,-1,0,0,0],
      finish:[-9,-8,-4,-3,-3,-1,0,0,0,1,0,0]
    },
    julez: {
      shots:['acting','gaze','steel','finish'], lengths:[1.35,1.29,1.48,1.34],
      angle:.29, colour:'#cf0629', light:'#ffd297', nameRatio:4.10,
      strike:[.138,.351], lead:[0,0,0,-1,-1,-1,0,0,1,1,1,1],
      finish:[0,0,1,1,0,0,0,-1,0,0,0,0]
    },
    rem: {
      shots:['steel','acting','gaze','finish'], lengths:[1.47,1.33,1.39,1.29],
      angle:-.098, colour:'#384864', light:'#cff4ff', nameRatio:2.96,
      strike:[.891,.603], lead:[-5,-4,-3,-3,-2,-2,-1,0,0,0,0,0],
      finish:[0,0,0,0,0,0,0,0,0,0,0,0]
    }
  };

/* js/gaze.js */
// Artwork coordinates in the 1536 x 1024 close-up sheet. Each eyelid opens
// along its own arc, with a second, shorter curve drawn for the lower lid.
(() => {
  const settings = {
    jamel: [0, 379,174, 661,205, 1163,174, 884,205, 84, '#a74314'],
    julez: [343,392,527, 670,562, 1161,524, 889,562, 87, '#c66924'],
    rem:   [685,387,856, 685,878, 1157,856, 865,878, 75, '#793718']
  };
  const ease = t => t < 0 ? 0 : t > 1 ? 1 : t*t*(3-2*t);
  const ramp = (t,a,b) => ease((t-a)/(b-a));
  const tau = Math.PI*2;
  function dot(g,x,y,r,color) {
    g.fillStyle=color; g.beginPath(); g.arc(x,y,r,0,tau); g.fill();
  }
  function eye(g,x,y,endX,endY,amount,shift,lift,height,irisColor,sweep) {
    if (amount <= .012) return;
    const d = Math.sign(endX-x), span = Math.abs(endX-x), rise = endY-y;
    const top = amount*height, bottom = amount*19;
    // Work in the local coordinates of the eyelid, mirrored at the bridge.
    g.save();
    g.translate(x,y);
    g.scale(d*span/280,1);
    const rim = () => {
      g.beginPath();
      g.moveTo(-3,0);
      g.bezierCurveTo(113,64-top*1.5, 184,rise-29-top*.45, 278,rise);
      g.bezierCurveTo(191,rise-23+bottom, 113,76+bottom, -3,0);
      g.closePath();
    };
    rim();
    g.fillStyle='#fff1d8'; g.fill();
    g.save();
    g.clip();
    g.fillStyle='#b08980';
    g.beginPath();
    g.moveTo(-3,0);
    g.bezierCurveTo(113,82-top*1.44, 184,rise-10-top*.35, 278,rise+4);
    g.lineTo(280,-140);g.lineTo(-4,-140);g.fill();
    // The upper lid occludes part of the iris. Keep the reflection fixed to
    // the key light while the pupil tracks toward the viewer.
    g.translate(143+shift*d,2+lift);
    g.scale(d,1);
    dot(g,0,0,45,'#10090e');
    dot(g,0,2,39,'#391318');
    dot(g,0,9,31,irisColor);
    dot(g,0,4,27,'#682712');
    dot(g,0,-1,23,'#09070c');
    g.beginPath();g.arc(0,0,34,.85,2.45);g.strokeStyle='#ffb75a';g.lineWidth=5;g.stroke();
    g.fillStyle='#fff3cc';
    g.beginPath();g.moveTo(-33,-13);g.lineTo(-14,-21);g.lineTo(-19,-9);g.lineTo(-36,-4);g.fill();
    dot(g,-23,-12,6,'#fff');dot(g,19,13,3.5,'#fff');
    if(sweep>0 && sweep<1) {
      const n = sweep*580-290;
      g.fillStyle='#fff4ccae';
      g.beginPath();g.moveTo(n,-75);g.lineTo(n+27,-75);g.lineTo(n-13,75);g.lineTo(n-35,75);g.fill();
    }
    g.restore();
    rim(); g.strokeStyle='#12070a';g.lineWidth=6;g.stroke();
    g.beginPath();g.moveTo(-16,-6);
    g.bezierCurveTo(104,63-top*1.55, 181,rise-33-top*.45, 287,rise+4);
    g.bezierCurveTo(193,rise-23-top*.46, 122,78-top*1.46, -16,-6);
    g.fillStyle='#08050a';g.fill();
    g.restore();
  }
  window.drawGaze = (g,w,h,id,t,image) => {
    const [source,x,y,x2,y2,rx,ry,rx2,ry2,height,color]=settings[id];
    const isJulez=id==='julez', isRem=id==='rem';
    const open = isRem ? ramp(t,.24,.52) : ramp(t,.16,.30);
    const settle = 1 - .15*ramp(t,.49,.87);
    const wink = isJulez ? 1-ramp(t,.4,.485)+ramp(t,.56,.69) : 1;
    const shift = (isJulez?30:isRem?-18:12)*(1-ramp(t,.3,.43));
    const lift = (isRem?38:14)*(1-ramp(t,.28,.52));
    const tilt = (isJulez ? .086 : isRem ? -.04 : -.104) * (1.25-.45*t);
    const push = ramp(t,.81,1);
    const size = Math.max(w*1.11, Math.min(h*1.44,w*1.82));
    const scale = size/1536 * (1.02+.10*t+.38*(1-ramp(t,0,.36))+.31*push);
    const glide = (isJulez?-1:1)*((.5-t)*.076*w + .12*w*push);
    g.save();
    g.translate(w*.5+glide,h*(isRem?.465:.49));
    g.rotate(tilt);g.scale(scale,scale);
    const border = 161 * (.46+.54*ramp(t,0,.185)-.19*push);
    g.fillStyle='#06060a';g.fillRect(-2400,-border-14,4800,border*2+28);
    g.fillStyle='#f52334';g.fillRect(-2400,-border-6,4800,border*2+15);
    g.fillStyle='#fdf3df';g.fillRect(-2400,-border-2,4800,border*2+5);
    g.beginPath();g.rect(-2400,-border,4800,border*2);g.clip();
    g.translate(-768,-source-169);
    g.fillStyle='#10090d';g.fillRect(-1600,source,4700,338);
    g.drawImage(image,0,source,1536,337,0,source,1536,337);
    eye(g,x,y,x2,y2,open*settle*wink,shift,lift,height,color,(t-.38)/.27);
    eye(g,rx,ry,rx2,ry2,open*settle,shift,lift,height,color,(t-.48)/.27);
    const glint = Math.sin(Math.PI*ramp(t,.34,.86));
    if(glint>.02) {
      const spot = (isRem||isJulez ? rx-143 : x+143)+shift;
      const cy = (isRem||isJulez ? ry : y)+2+lift;
      g.translate(spot-22,cy-12);g.rotate(-tilt-.05);
      g.globalAlpha = glint*.8;
      g.fillStyle = '#fff2b8';
      g.beginPath();g.moveTo(-510*glint,0);g.lineTo(-9,-3);g.lineTo(0,-26*glint);
      g.lineTo(5,-2);g.lineTo(340*glint,0);g.lineTo(4,3);g.lineTo(0,24*glint);g.lineTo(-7,3);g.fill();
      g.globalAlpha = 1;
    }
    g.restore();
  };
})();

/* js/steel.js */
// Union Barbers • the folding shavette insert. All geometry is local to the pin.
(() => {
  'use strict';
  const { sin, cos, min, max, PI } = Math;
  const ink = '#08070c', white = '#fffdf9';
  const jamel = { edge:'#ff191e', rim:'#ff7350', bloom:'#ff4926', flash:'#ffe5bb', dark:'#44121b' };
  const julez = { edge:'#eb0031', rim:'#ff6079', bloom:'#ff3155', flash:'#fff3ce', dark:'#421024' };
  const rem = { edge:'#e70020', rim:'#ff7385', bloom:'#addeff', flash:'#dbf2ff', dark:'#271224' };

  const clamp = x => min(1, max(0, x));
  function ease(a,b,t) {
    const q = clamp((t-a)/(b-a));
    return q*q*(3-2*q);
  }
  // Plane rotation at the hinge, followed by pitch, yaw, bank and perspective.
  // Keep scratch coordinates mutable so drawing paths doesn't create point objects.
  let g, pal, pitch, cp, yaw, cy, bank, cb, turn, ct, px, py, z;
  function hinge(a) { turn = sin(a); ct = cos(a); }
  function project(x,y) {
    const u = x*ct - y*turn, v = x*turn + y*ct;
    const d = v*pitch + z*cp;
    const a = u*cy + d*yaw, b = v*cp - z*pitch;
    const lens = 660/(660 + u*yaw - d*cy);
    px = (a*cb-b*bank)*lens;
    py = (a*bank+b*cb)*lens;
  }
  function start(x,y) { g.beginPath(); project(x,y); g.moveTo(px,py); }
  function line(x,y) { project(x,y); g.lineTo(px,py); }
  function q(x,y,u,v) {
    project(x,y);
    const a=px, b=py;
    project(u,v); g.quadraticCurveTo(a,b,px,py);
  }
  function fill(c) { g.fillStyle=c; g.fill(); }
  function stroke(c,w) { g.strokeStyle=c; g.lineWidth=w; g.stroke(); }
  function outline(c,w) { g.closePath(); fill(c); stroke(ink,w); }
  function gradient(x,y,u,v) {
    project(x,y);
    const a=px, b=py;
    project(u,v);
    return g.createLinearGradient(a,b,px,py);
  }
  // Curved end on Julez's design, bevelled corners on Rem's.
  function profile() {
    start(-5,-11);
    q(18,-14,42,-15);
    if (pal===julez) {
      q(118,-19,182,-16); q(202,-16,202,4);
      q(202,25,181,25); q(111,27,47,22);
    } else {
      line(195,-15); q(201,-15,201,-9);
      line(201,21); q(201,24,198,24); line(48,24);
    }
    q(44,24,41,19); q(35,8,22,8); line(-5,10); g.closePath();
  }
  function steel(t, light) {
    z=-4; profile(); outline(pal.dark,4);
    z=3;
    const metal=gradient(105,-16,105,25);
    metal.addColorStop(0,'#fefcfa');
    metal.addColorStop(.09,'#99969c');
    metal.addColorStop(.13,'#393940');
    metal.addColorStop(.35,pal===rem?'#737789':'#79757a');
    metal.addColorStop(.74,'#c7c6c9');
    metal.addColorStop(.95,'#fffdf7');
    metal.addColorStop(1,'#6a686e');
    profile(); outline(metal,3.1);
    g.save(); g.clip();
    // Broken strips reflected in the brushed face.
    const x=light, slope=pal===julez ? -16 : 23+sin(t*6)*10;
    start(x-126,-16); line(x-64,-16); line(x-88-slope,25); line(x-168-slope,25); fill('#14122252');
    start(x-57,-16); line(x-49,-16); line(x-49-slope,24); line(x-57-slope,24); fill('#ffffff66');
    start(x-41,-16); line(x+28,-16); line(x+28-slope,24); line(x-41-slope,24); fill('#ffffff9a');
    start(x-28,-16); line(x+6,-16); line(x-4-slope,24); line(x-31-slope,24); fill('#fffcfbee');
    start(x+43,-16); line(x+50,-16); line(x+48-slope,24); line(x+43-slope,24); fill(white);
    start(x+66,-16); line(x+166,-16); line(x+129-slope,24); line(x+66-slope,24); fill('#160d205a');
    start(5,-12); line(52,-12); q(37,-6,44,20); q(35,5,0,7); fill('#2d252b74');
    start(39,16); q(32,-10,53,-11); line(191,-12); q(197,-11,198,-5); stroke('#19151d',1.05);
    start(42,12); q(39,-9,56,-9); line(148,-10); stroke('#ffffffbd',1.35);
    start(49,20); line(193,19); line(181,22); line(46,22); fill(white);
    start(193,-11); q(201,-7,198,17); stroke(white,1.7);
    start(17,-13); line(81,-14); line(38,-11); fill(pal.rim);
    for (let i=0;i<9;i++) {
      const a=47+(i*23)%110, b=-5+(i*13)%24;
      start(a,b); line(a+9+i*2,b-.2); line(a+1,b+.45);
      fill(i%3===0?'#1514206b':'#ffffff95');
    }
    g.restore();
    start(17,-14); line(61,-15.7); line(184,-15.3); stroke(white,1.1);
    start(47,24); line(167,24); stroke(pal.rim,.85);
  }

  function grip() {
    start(17,1); q(17,-18,0,-19);
    q(-76,-23,-192,-25); q(-221,-26,-221,-1);
    q(-222,23,-198,23); q(-112,21,-1,18); q(16,18,17,1); g.closePath();
  }
  function circle(x,y,r) {
    start(x+r,y);
    for (let i=1;i<=24;i++) line(x+r*cos(i*PI/12),y+r*sin(i*PI/12));
    g.closePath();
  }
  function rivet(x,r) {
    circle(x,0,r+2.2); outline('#28262e',1.6);
    circle(x,0,r); outline('#a8a6ad',1.2);
    start(x-r*.95,-r*.2); q(x-r*.55,-r*1.34,x+r*.58,-r*.72);
    line(x+r*.78,-r*.42); line(x-r*.8,r*.36); fill(white);
    start(x-r*.55,r*.69); line(x+r*.88,-r*.02); q(x+r*.45,r*1.32,x-r*.55,r*.69); fill('#4b454c');
    start(x+r*.12,r*.84); line(x+r*.8,r*.06); line(x+r*.61,r*.6); fill(pal.flash);
  }
  function handle(t) {
    z=-8; grip(); outline(pal.edge,5);
    z=1; grip(); outline('#1a161f',4);
    z=10;
    const enamel=gradient(-100,-23,-100,22);
    enamel.addColorStop(0,'#5a4d51'); enamel.addColorStop(.13,'#242126');
    enamel.addColorStop(.47,'#13131a'); enamel.addColorStop(.83,'#070609');
    enamel.addColorStop(.95,'#2a252d'); enamel.addColorStop(1,'#100e11');
    grip(); outline(enamel,3.5);
    g.save(); g.clip();
    start(-212,-8); q(-211,-23,-189,-21); line(-16,-16); line(-113,-16); q(-207,-22,-212,-8);
    fill('#d7cfd0');
    start(-219,5); q(-216,23,-188,18); line(-35,15); line(-82,13); line(-158,13);
    q(-209,16,-219,5); fill(pal.dark);
    start(-221,0); q(-220,27,-183,21); line(-113,18); line(-181,18); q(-212,19,-221,0); fill(pal.edge);
    const a=-233+224*ease(.15,.98,t);
    start(a,-26); line(a+75,-26); line(a+22,3); line(a-35,11); fill('#f8ecf214');
    start(a+81,-23); line(a+87,-23); line(a+54,-5); fill('#fff2fa38');
    start(-188,-10); line(-147,-9); line(-181,-8); fill('#e9d1d550');
    start(-83,10); line(-34,8); line(-61,11); fill('#eadeee20');
    start(-17,-12); q(2,-25,13,-7); q(5,-18,-17,-12); fill('#ededef');
    start(-119,14); line(-172,16); line(-155,14); fill(pal.rim);
    g.restore();
    rivet(-199,6.2); rivet(0,8.25);
  }

  // Tapered arcs follow the projected hinge, never the screen axes.
  function sweep(angle, length, radius, width, colour) {
    z=-12; hinge(angle); start(radius,0);
    for (let i=1;i<=18;i++) {
      const u=i/18;
      hinge(angle+length*u); line(radius+width*sin(PI*u)*u,0);
    }
    for (let i=17;i>=0;i--) {
      const u=i/18;
      hinge(angle+length*u); line(radius-width*sin(PI*u),0);
    }
    fill(colour);
  }
  function gleam(t,x) {
    const intensity = ease(.54,.79,t)*(1-ease(.8,.94,t)) + ease(.905,1,t);
    if (intensity<.002) return;
    project(min(184,x),-12);
    g.save(); g.translate(px,py);
    const r=54*intensity;
    const halo=g.createRadialGradient(0,0,0,0,0,r);
    halo.addColorStop(0,white); halo.addColorStop(.15,pal.flash+'de');
    halo.addColorStop(.38,pal.bloom+'54'); halo.addColorStop(1,pal.bloom+'00');
    g.fillStyle=halo; g.fillRect(-r,-r,r*2,r*2);
    g.rotate(.38-t*.67);
    for(let i=0;i<2;i++){
      g.beginPath(); g.moveTo(-r*1.65,0); g.lineTo(-r*.072,-r*.043);
      g.lineTo(0,-r*.89); g.lineTo(r*.07,-r*.043); g.lineTo(r*1.65,0);
      g.lineTo(r*.07,r*.043); g.lineTo(0,r*.89); g.lineTo(-r*.072,r*.043);
      fill(i?pal.flash:white); g.rotate(PI*.25); g.scale(.36,.44);
    }
    g.restore();
  }

  // A smooth envelope around the two ends and hinge keeps the framing fluid
  // through the flip, including when one end passes directly above the other.
  function high(a,b) { const d=a-b; return (a+b+Math.sqrt(d*d+500))*.5; }
  function low(a,b) { return -high(-a,-b); }

  window.drawSteel = function drawSteel(ctx,w,h,id,t) {
    if (w<=0 || h<=0) return;
    g=ctx;
    const reverse=id==='julez', calm=id==='rem', phone=clamp((h/w-.7)*1.1);
    pal=reverse?julez:calm?rem:jamel;
    const opening=ease(calm ? .035 : .09, calm ? .63 : .555, t);
    const spin=ease(0, reverse ? .61 : .71, t);
    const snap = sin(clamp((t-.48)/.23)*2*PI)*(1-ease(.48,.71,t));
    const exit=clamp((t-.895)/.105)**3;
    const lean=reverse ? .89-3.21*spin-.62*t+.23*phone*spin :
      calm ? -.39+.4*spin-.19*t-.09*phone :
      -1.41+.74*spin+.41*t-.37*phone*spin;
    const tilt=reverse ? .8*cos(7*t+.9) : calm ? .58*cos(5*t+.45) : .91*cos(6.2*t+.55);
    const swivel=reverse ? .48*sin(7*t) : calm ? .26*sin(6*t-.6) : .57*sin(6.4*t-.95);
    const rotation=lean+(calm ? .025 : .09)*snap;
    pitch=sin(tilt); cp=cos(tilt); yaw=sin(swivel); cy=cos(swivel);
    bank=sin(rotation); cb=cos(rotation);
    const angle=(reverse?1:-1)*(3.085*(1-opening)+.055+.085*snap+.035*sin(9*t));
    hinge(0); z=0; project(-200,0); const hx=px, hy=py;
    hinge(angle); project(192,3);
    const left=low(low(hx,0),px), right=high(high(hx,0),px);
    const top=low(low(hy,0),py), bottom=high(high(hy,0),py);
    const sx=w/(right-left+67), sy=h/(bottom-top+75);
    const fit = 1/((sx**-8+sy**-8+(min(w,h)/249)**-8)**.125);
    const startScale=1.03-.14*ease(0,.33,t)+.085*ease(.33,.9,t);
    const light=6+197*ease(.38,.91,t);
    project(161,0);
    const midX=(left+right)*.5, midY=(top+bottom)*.5;
    const focusX=midX+(px-midX)*exit, focusY=midY+(py-midY)*exit;
    const size=fit*startScale*(1+6.8*exit);
    g.save();
    g.translate(w*.5,h*(.506+.045*cos(6*t)));
    g.scale(size,size); g.translate(-focusX,-focusY);
    g.lineJoin='round'; g.lineCap='round';
    const arc=(reverse ? 1 : -1)*sin(opening*PI)*(calm ? .97 : 1.45);
    if (Math.abs(arc)>.015) {
      g.save(); g.globalAlpha*=min(1,Math.abs(arc)*1.9);
      sweep(angle,arc,197,13,pal.dark);
      sweep(angle,arc*.97,200,6,pal.edge);
      sweep(angle,arc*.74,202,1.5,white);
      sweep(angle+arc*.15,arc*.60,210,1.1,pal.rim);
      sweep(angle+arc*.25,arc*.41,221,.75,pal.edge);
      g.restore();
    }
    hinge(angle); steel(t,light);
    hinge(0); handle(t);
    hinge(angle); z=4; gleam(t,light);
    g.restore();
    g=null;
  };
})();

/* js/show.js */
// Union Barbers: the entrance.
// Played live in the page at the screen's own resolution. Lettering, the blade, the
// eyes and every effect are drawn fresh on each frame, so nothing is ever upscaled.
// One clock runs all eight beats. The two hand-drawn character shots are a short
// clip on flat colour and take over the clock while they play, so cuts land on the frame.
(() => {
  'use strict';
  const { min, max, sin, cos, PI, floor, hypot, tan, round, abs } = Math;
  const clamp = (x, a = 0, b = 1) => min(b, max(a, x));
  const ramp = (t, a, b) => clamp((t - a) / (b - a));
  const smooth = x => x * x * (3 - 2 * x);
  const out3 = x => 1 - (1 - x) ** 3;
  const out5 = x => 1 - (1 - x) ** 5;
  const in3 = x => x * x * x;
  const frac = n => n - floor(n);
  const mix = (a, b, t) => a + (b - a) * t;
  const films = window.unionShots, cast = window.unionCast;
  const root = document.body.dataset.root || '';
  const ink = '#09090e', bone = '#f4f2ed', red = '#fa1437';

  // Beats, in milliseconds.
  const T = { impact: 0, bands: 360, eyes: 1120, steel: 2380, act: 3440, fin: 4440, card: 5700, split: 7350, end: 8100 };
  const CUT = 1.0;            // the clip changes shot at one second
  const twos = t => floor(t / 83.34); // drawings are held for two frames, like the clip
  const highlights = [[0, 70], [T.eyes + 150, 130], [T.steel, 150], [T.act - 10, 170], [T.fin - 10, 150], [T.card - 30, 260]];

  // ---------- assets ----------
  let queued;
  function small(panel) {
    const flags = new URLSearchParams(location.search);
    if (flags.has('hd')) return false;
    return flags.has('lite') || navigator.connection?.saveData || devicePixelRatio * panel <= 780;
  }
  function release(item) {
    if (!item) return;
    const v = item.video;
    v.pause(); v.removeAttribute('src'); v.load(); v.remove();
  }
  function panelSize(w, h) { return w / h < .94 ? min(w * 1.04, h * .56) : min(h * .8, w * .52); }
  function prepare(id) {
    if (queued?.id === id) return queued;
    release(queued);
    const video = document.createElement('video');
    video.muted = true; video.defaultMuted = true; video.playsInline = true; video.preload = 'auto';
    video.disablePictureInPicture = true;
    video.setAttribute('playsinline', ''); video.setAttribute('aria-hidden', 'true');
    video.src = root + 'clips/' + id + (small(panelSize(innerWidth, innerHeight)) ? '-small' : '') + '.mp4';
    const load = file => { const image = new Image(); image.decoding = 'async'; image.src = root + file; image.decode?.().catch(() => {}); return image; };
    const name = new Image(); name.src = 'data:image/svg+xml,' + encodeURIComponent(cast[id].mark.svg);
    pace();
    const media = queued = { id, video, name, gaze: load('characters/gaze.webp'), face: load('characters/' + id + '.webp'), street: load('assets/street.webp') };
    // Paint what the canvas will need while the visitor is still choosing, so the hit lands clean.
    const warm = () => {
      if (queued !== media) return;
      try { outfit(media, innerWidth, innerHeight); } catch { /* retry on the first frame */ }
    };
    for (const image of [media.street, media.face, media.name]) { if (ready(image)) warm(); else image.addEventListener('load', warm, { once: true }); }
    return media;
  }

  // ---------- sound: synthesised, only if the visitor switched it on ----------
  function kit(audio) {
    if (!audio) return null;
    const dest = audio.createGain(); dest.gain.value = .9; dest.connect(audio.destination);
    const tone = (hz, len, gain, end = hz, type = 'sine', delay = 0) => {
      const t = audio.currentTime + delay, o = audio.createOscillator(), g = audio.createGain();
      o.type = type; o.frequency.setValueAtTime(hz, t); o.frequency.exponentialRampToValueAtTime(max(20, end), t + len);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + len);
      o.connect(g).connect(dest); o.start(t); o.stop(t + len + .02);
    };
    const noise = (len, from, to, gain, q = 1.2, delay = 0) => {
      const t = audio.currentTime + delay, n = round(len * audio.sampleRate);
      const buffer = audio.createBuffer(1, n, audio.sampleRate), data = buffer.getChannelData(0);
      for (let i = 0; i < n; i++) data[i] = (Math.random() * 2 - 1) * sin(PI * (i / n) ** .6);
      const src = audio.createBufferSource(), band = audio.createBiquadFilter(), g = audio.createGain();
      src.buffer = buffer; band.type = 'bandpass'; band.Q.value = q;
      band.frequency.setValueAtTime(from, t); band.frequency.exponentialRampToValueAtTime(to, t + len);
      g.gain.value = gain; src.connect(band).connect(g).connect(dest); src.start(t);
    };
    return {
      hit() { tone(150, .5, .5, 36); noise(.18, 900, 120, .5, .7); tone(2400, .25, .05, 1800, 'triangle'); },
      band(i) { noise(.26, 300 + i * 200, 5200, .16, 1.4); },
      eyes() { tone(1180, .5, .05, 1760, 'triangle'); tone(88, .7, .22, 60); noise(.5, 7000, 2400, .04, 3); },
      steel() { noise(.34, 6800, 600, .2, 1.1); tone(2890, .55, .06, 2740, 'triangle', .14); tone(4335, .4, .025, 4200, 'sine', .14); },
      cutTo() { tone(120, .3, .4, 44); noise(.12, 2400, 300, .3, .8); },
      strike() { noise(.3, 8000, 400, .32, .9); tone(196, .5, .34, 40); tone(3120, .7, .05, 2600, 'triangle', .05); },
      slam() { tone(98, .9, .6, 30); noise(.5, 500, 60, .5, .6); tone(1568, .9, .04, 1560, 'triangle', .02); tone(2349, .9, .03, 2340, 'triangle', .02); },
      open() { noise(.6, 400, 5600, .2, .9); tone(70, .6, .3, 34); }
    };
  }
  const buzz = pattern => { try { navigator.vibrate?.(pattern); } catch { /* not available */ } };

  // ---------- drawn effects ----------
  // Speed lines, streaks and sparks are stamped from small pre-drawn shapes. A stamp costs a
  // browser almost nothing; filling a fresh triangle for each one costs a slow phone or laptop
  // most of a frame.
  const stamps = new Map();
  function shape(kind, colour, wide, tall, points) {
    const key = kind + colour;
    let c = stamps.get(key);
    if (!c) {
      c = document.createElement('canvas'); c.width = wide; c.height = tall;
      const x = c.getContext('2d');
      x.fillStyle = colour; x.beginPath();
      points.forEach(([px, py], i) => x[i ? 'lineTo' : 'moveTo'](px * wide, py * tall));
      x.fill();
      stamps.set(key, c);
    }
    return c;
  }
  const wedge = colour => shape('w', colour, 256, 48, [[0, .5], [1, .02], [1, .98]]);   // point on the left
  const sliver = colour => shape('s', colour, 192, 16, [[1, .3], [0, 1], [.7, 0]]);      // point on the right
  function rays(g, w, h, t, x, y, amount, colour, dark) {
    if (amount < .01) return;
    const lit = wedge(colour), shade = wedge(dark);
    for (let i = 0; i < 64; i++) {
      const a = i * 2.4, dx = cos(a) * w, dy = sin(a) * h, len = hypot(dx, dy);
      const r = .2 + .38 * frac(i * .661 + t * (.7 + frac(i * .795))) + .2 * (1 - amount);
      const half = (.002 + .018 * frac(i * .7001)) * len;
      g.save(); g.translate(x + dx * r, y + dy * r); g.rotate(Math.atan2(dy, dx));
      g.globalAlpha = (i % 3 ? .55 : .85) * amount;
      g.drawImage(i % 5 ? shade : lit, 0, -half, len * (1 - r), half * 2);
      g.restore();
    }
  }
  function streaks(g, w, h, t, d, amount) {
    if (amount < .01) return;
    const pale = sliver('#fff9ec'), hot = sliver(red);
    g.save(); g.translate(w * .5, h * .5); g.rotate(-.135 * d); g.scale(d, 1);
    for (let i = 0; i < 28; i++) {
      const rate = frac(i * .381966), j = frac(i * .6753 + .21);
      const x = (frac(t * (.65 + rate * .8) + i * .2953) * 2.32 - 1.23) * w, y = (j - .5) * h * 1.3;
      const len = (.09 + .53 * rate * rate) * max(w, h * .6);
      g.globalAlpha = amount * (.25 + .6 * rate);
      g.drawImage(i % 4 ? pale : hot, x - len, y - .7, len, 1.5 + rate * 2.6);
    }
    g.restore();
  }
  function sparks(g, w, h, t, colour, d, level) {
    if (level < .01) return;
    const unit = min(w, h) / 400, own = wedge(colour), hot = wedge(red);
    for (let i = 0; i < 34; i++) {
      const depth = frac(i * .68146), p = frac(i * .4399 + t * (.12 + .25 * depth));
      const x = w * frac(i * .7823 + p * .27 * d + .031 * sin(t + i)), y = (1 - p) * h;
      const n = (.7 + 3 * depth * depth) * unit;
      // a shard: its tip leans the way the barber faces, its foot sits below
      const tx = x + n * (d * 2 + cos(t * 3 + i)), ty = y - n * 2.5, fx = x + n * .5 - tx, fy = y + n - ty;
      g.save(); g.translate(tx, ty); g.rotate(Math.atan2(fy, fx));
      g.globalAlpha = sin(PI * p) * (.5 + .45 * depth) * level;
      g.drawImage(i % 3 ? hot : own, 0, -n * .62, hypot(fx, fy), n * 1.24);
      g.restore();
    }
  }
  function flare(g, x, y, r, angle, colour) {
    if (r < 1) return;
    g.save(); g.translate(x, y); g.rotate(angle);
    for (let i = 0; i < 3; i++) {
      g.fillStyle = i === 0 ? colour : '#fff9ec'; g.globalAlpha = i === 0 ? .34 : 1;
      g.beginPath(); g.moveTo(-r, 0); g.lineTo(0, -r * (i === 0 ? .1 : .034)); g.lineTo(r, 0); g.lineTo(0, r * (i === 0 ? .1 : .034)); g.fill();
      if (i) { g.rotate(PI * .5); r *= .31; }
    }
    g.restore(); g.globalAlpha = 1;
  }

  // ---------- the stage ----------
  // One opaque canvas carries everything large: the street, the ghost lettering, the hit,
  // the name slabs, the eyes, the blade and the frame behind the drawn shots. Only the clip,
  // the portrait and the lettering that must stay razor sharp are page elements, so a screen
  // of any size has a single full layer to draw.
  // Canvas pixels. Phones get their full sharpness; big windows start lower because a laptop's
  // built-in graphics has four times the screen to fill. If a device still cannot keep up, the
  // budget steps down at the next cut and stays down for the visit.
  const FLOOR = 900000;
  let budget = 0;
  function allowance() {
    if (!budget) {
      let kept = 0;
      try { kept = +sessionStorage.getItem('union-budget') || 0; } catch { /* private mode */ }
      budget = kept >= FLOOR ? kept : (innerWidth * innerHeight <= 600000 ? 3000000 : 2200000);
    }
    return budget;
  }
  // How often this screen hands out frames when little is going on. A phone saving power gives
  // 30 a second however light the work is, and that must not be read as struggling.
  let cadence = 0, pacing = false;
  function pace() {
    if (pacing) return;
    pacing = true;
    const gaps = [];
    let last = 0;
    requestAnimationFrame(function step(now) {
      if (last) gaps.push(now - last);
      last = now;
      if (gaps.length < 24) requestAnimationFrame(step);
      else cadence = gaps.sort((a, b) => a - b)[6]; // a quick one, so a busy moment does not count
    });
  }
  function tighten(by) {
    budget = max(FLOOR, round(allowance() * by));
    try { sessionStorage.setItem('union-budget', budget); } catch { /* private mode */ }
  }
  function build(id) {
    const who = cast[id], part = films[id];
    const name = '<img src="' + root + 'brand/' + id + '.svg" alt="">';
    const el = document.createElement('div');
    el.className = 'show show-' + id;
    el.setAttribute('aria-hidden', 'true');
    el.style.setProperty('--tone', part.colour);
    el.innerHTML =
      '<div class="show-all">' +
        '<canvas class="show-fx"></canvas>' +
        '<div class="show-reel"></div>' +
        '<img class="show-hero" alt="" src="' + root + 'characters/' + id + '.webp">' +
        '<div class="show-plate"><b>' + who.n + '</b>' + name + '<span>' + who.role + '</span></div>' +
        '<div class="show-title"><i></i>' + name + '<span><b>' + who.role + '</b> Union Barbers, Hyde Park, Leeds</span></div>' +
        '<div class="show-hud"><img src="' + root + 'brand/union.svg" alt=""></div>' +
        '<div class="show-slash"><i></i></div>' +
        '<div class="show-flash"></div>' +
      '</div>';
    return el;
  }
  // A picture drawn once at the size it is needed, optionally filled with one colour.
  function stamp(image, height, ratio, colour) {
    const c = document.createElement('canvas');
    c.height = max(2, round(height)); c.width = max(2, round(height * ratio));
    const x = c.getContext('2d');
    x.drawImage(image, 0, 0, c.width, c.height);
    if (colour) { x.globalCompositeOperation = 'source-in'; x.fillStyle = colour; x.fillRect(0, 0, c.width, c.height); }
    return c;
  }
  const ready = image => image.complete && image.naturalWidth > 0;

  // The pictures the canvas stamps, made once per barber and screen: the tinted street with its
  // vignette and dot screen, the barber as a solid black shape, and the name at two sizes.
  function outfit(media, w, h) {
    if (!w || !h) return {};
    let kit = media.kit;
    if (!kit || kit.w !== w || abs(kit.h - h) > h * .08) kit = media.kit = { w, h };
    const part = films[media.id], ratio = cast[media.id].mark.w / 100;
    const px = min(devicePixelRatio || 1, 3, Math.sqrt(allowance() / (w * h)));
    if (!kit.street && ready(media.street)) {
      const image = media.street, scale = min(px, 1.5), W = round(w * 1.1 * scale), H = round(h * 1.1 * scale);
      const street = document.createElement('canvas');
      street.width = W; street.height = H;
      const c = street.getContext('2d', { alpha: false });
      c.fillStyle = part.colour; c.fillRect(0, 0, W, H);
      c.globalCompositeOperation = 'multiply';
      const fit = max(W / image.naturalWidth, H / image.naturalHeight), iw = image.naturalWidth * fit, ih = image.naturalHeight * fit;
      c.drawImage(image, (W - iw) * .42, (H - ih) * .5, iw, ih);
      c.globalCompositeOperation = 'source-over';
      const shade = c.createRadialGradient(W * .5, H * .42, min(W, H) * .22, W * .5, H * .42, max(W, H) * .72);
      shade.addColorStop(0, '#09090e00'); shade.addColorStop(1, '#09090ee6');
      c.fillStyle = shade; c.fillRect(0, 0, W, H);
      const tile = document.createElement('canvas'), n = max(3, round(4 * scale)), tc = tile.getContext('2d');
      tile.width = tile.height = n;
      tc.fillStyle = '#0000006e'; tc.beginPath(); tc.arc(n / 2, n / 2, n * .23, 0, PI * 2); tc.fill();
      c.fillStyle = c.createPattern(tile, 'repeat'); c.fillRect(0, 0, W, H);
      kit.street = street;
    }
    if (!kit.cut && ready(media.face)) kit.cut = stamp(media.face, media.face.naturalHeight, media.face.naturalWidth / media.face.naturalHeight, '#000');
    if (!kit.rowName && ready(media.name)) {
      const band = hypot(w, h) * 1.06 / 3 * .62 * px;
      kit.rowName = stamp(media.name, h * .15 * px, ratio);
      kit.bandLight = stamp(media.name, band, ratio);
      kit.bandDark = stamp(media.name, band, ratio, '#000');
    }
    return kit;
  }

  function stage(host, id, media) {
    const part = films[id], who = cast[id], d = who.d, ratio = who.mark.w / 100;
    const el = build(id);
    const q = s => el.querySelector(s);
    const all = q('.show-all'), fx = q('.show-fx'), hero = q('.show-hero'), plate = q('.show-plate'), video = media.video;
    const title = q('.show-title'), hud = q('.show-hud'), slash = q('.show-slash'), flash = q('.show-flash');
    q('.show-reel').append(video);
    // decode the title card's pictures now, so the card does not stall when it lands
    for (const image of el.querySelectorAll('.show-hero, .show-title img')) image.decode?.().catch(() => {});
    const g = fx.getContext('2d', { alpha: false });
    let w = 0, h = 0, P = 0, px = 1, diag = 0, phone = 1, titleY = 0;
    let kit = {}, refreshKit = false;
    const layer = document.createElement('canvas'), lg = layer.getContext('2d');
    let layerKey = '', dim = null, dimFor = '', dimFrom = null, dots = null;
    // The clip is copied into its own picture once per drawing (twelve times a second, as it was
    // animated) and stamped from there. Copying a video frame is the dearest thing a browser does
    // on a canvas, Safari most of all, so it must not happen on every frame.
    const reel = document.createElement('canvas'), rg = reel.getContext('2d', { alpha: false });
    let reelKey = null;

    // The street as one beat needs it: dimmed to that beat's level, and on the title card with
    // the dark foot the lettering sits on. Made at the cut, then drawn as a single opaque picture.
    function dress(beat, level) {
      const street = kit.street;
      if (!street) return false;
      if (dimFor === beat && dimFrom === street) return true;
      dimFor = beat; dimFrom = street;
      if (!dim) dim = document.createElement('canvas');
      if (dim.width !== street.width || dim.height !== street.height) { dim.width = street.width; dim.height = street.height; }
      const c = dim.getContext('2d', { alpha: false }), W = dim.width, H = dim.height;
      c.globalAlpha = 1; c.drawImage(street, 0, 0);
      if (level < 1) { c.globalAlpha = 1 - level; c.fillStyle = ink; c.fillRect(0, 0, W, H); c.globalAlpha = 1; }
      if (beat === 'card') {
        const foot = c.createLinearGradient(0, H * .386, 0, H * .906);
        foot.addColorStop(0, '#09090e00'); foot.addColorStop(.44, '#09090ecc'); foot.addColorStop(.86, '#09090e');
        c.fillStyle = foot; c.fillRect(0, H * .386, W, H);
      }
      return true;
    }
    function measure() {
      w = el.clientWidth; h = el.clientHeight;
      if (!w || !h) return;
      phone = w / h < .94 ? 1 : 0;
      P = panelSize(w, h); diag = hypot(w, h);
      px = min(devicePixelRatio || 1, 3, Math.sqrt(allowance() / (w * h)));
      fx.width = layer.width = round(w * px); fx.height = layer.height = round(h * px); layerKey = '';
      reel.width = reel.height = min(1080, round(P * px)); reelKey = null;
      slash.style.width = diag * 1.3 + 'px'; slash.style.left = (w - diag * 1.3) / 2 + 'px';
      el.style.setProperty('--p', P + 'px');
      // the title card never runs off the bottom of a short screen
      titleY = min(h * (phone ? .615 : .57), h * .94 - title.offsetHeight);
      const tile = document.createElement('canvas'), tc = tile.getContext('2d');
      tile.width = tile.height = 5;
      tc.fillStyle = ink; tc.beginPath(); tc.arc(2.5, 2.5, 1.1, 0, PI * 2); tc.fill();
      dots = g.createPattern(tile, 'repeat');
      kit = outfit(media, w, h);
      refreshKit = false;
    }
    // Decode and resize events only invalidate the cache. All drawing happens in the guarded frame.
    function invalidate() { w = 0; }
    for (const image of [media.street, media.face, media.name]) {
      if (!ready(image)) image.addEventListener('load', () => { refreshKit = true; }, { once: true });
    }
    { const name = title.querySelector('img'); if (name && !name.complete) name.addEventListener('load', invalidate, { once: true }); }
    // Styles are written only when they change. The record is kept per element.
    const last = new WeakMap();
    const set = (node, prop, value) => {
      let seen = last.get(node);
      if (!seen) last.set(node, seen = {});
      if (seen[prop] !== value) { seen[prop] = value; node.style[prop] = value; }
    };
    const show = (node, on) => set(node, 'visibility', on ? 'visible' : 'hidden');
    const slabs = [part.colour, bone, '#101117'];
    // Cache the close-ups between drawings. The camera and particles can still move every frame.
    function held(key, draw, top = 0, foot = 1) {
      const y = round(top * layer.height), n = round((foot - top) * layer.height);
      if (key !== layerKey) {
        layerKey = key;
        lg.setTransform(1, 0, 0, 1, 0, 0); lg.clearRect(0, y, layer.width, n);
        lg.setTransform(px, 0, 0, px, 0, 0);
        draw(lg);
      }
      g.drawImage(layer, 0, y, layer.width, n, 0, y / px, w, n / px);
    }

    // One frame of the whole sequence at time t. vt is the clip's own time in seconds.
    function frame(t, vt) {
      if (!w || !h) measure();
      if (!w || !h) return;
      if (refreshKit) { kit = outfit(media, w, h); refreshKit = false; }
      const beat = t < T.bands ? 'impact' : t < T.eyes ? 'bands' : t < T.steel ? 'eyes' : t < T.act ? 'steel' : t < T.fin ? 'act' : t < T.card ? 'fin' : 'card';
      const sec = t / 1000, k = twos(t);
      // Draw the eyes and steel on ones at 24 fps. Keep twos on slower devices and in the clip.
      const step = allowance() <= FLOOR || cadence > 1000 / 24 ? 1000 / 12 : 1000 / 24;
      const insert = floor(t / step) * step;
      const jit = (n, amp) => (frac(sin(k * 12.9898 + n * 78.233) * 43758.5453) - .5) * 2 * amp;
      if (el.dataset.beat !== beat) el.dataset.beat = beat;
      const panelOn = beat === 'act' || beat === 'fin';

      // A brief wash of light at each cut keeps the lettering and art visible.
      let fl = 0;
      for (const [at, len] of highlights) {
        if (t >= at && t < at + len) fl = .22 * (1 - (t - at) / len) ** 2;
      }
      set(flash, 'opacity', fl.toFixed(3));

      // ---- the canvas, back to front ----
      g.setTransform(px, 0, 0, px, 0, 0);
      g.globalAlpha = 1;
      // the tinted street, or flat colour for the hit
      const level = { impact: 0, bands: 0, eyes: .2, steel: .62, act: .3, fin: .42, card: 1 }[beat];
      if (level && dress(beat, level)) {
        const drift = sec / 7.7, zoom = 1.2 - .1 * drift + (beat === 'card' ? .06 * (1 - out3(ramp(t, T.card, T.card + 700))) : 0);
        const bw = w * 1.1 * zoom, bh = h * 1.1 * zoom;
        g.drawImage(dim, w / 2 + d * (1.5 - 3 * drift) / 100 * w * 1.1 - bw / 2, (h - bh) / 2, bw, bh);
      } else {
        g.fillStyle = beat === 'impact' ? (t < 190 ? part.colour : bone) : ink;
        g.fillRect(0, 0, w, h);
      }

      // ghost rows of the name drift behind the action
      if ((panelOn || beat === 'eyes' || beat === 'steel') && kit.rowName) {
        const nh = h * .15, nw = nh * ratio, period = nw + w * .07;
        g.save(); g.translate(w / 2, h / 2); g.rotate(-8 * PI / 180); g.scale(1.25, 1.25); g.translate(-w / 2, -h / 2);
        g.globalAlpha = .2;
        for (let i = 0; i < 2; i++) {
          const dir = (i ? -1 : 1) * d, y = i ? h * .73 : h * .07;
          for (let x = (dir * frac(sec * .35) - 2) * period; x < w * 1.2; x += period) g.drawImage(kit.rowName, x, y, nw, nh);
        }
        g.restore(); g.globalAlpha = 1;
      }

      if (beat === 'impact' && t > 55) {
        rays(g, w, h, k * .37, w * .5, h * .44, 1, t < 190 ? ink : part.colour, ink);
        if (kit.cut) {
          const cut = kit.cut;
          const W = (phone ? max(w * 1.75, h * .95) : max(w * .64, h * 1.3)) * (1.08 - .08 * out3(ramp(t, 55, 360)));
          g.drawImage(cut, (w - W) / 2 + d * w * .02 + jit(1, w * .012), h * .46 - W * 1.5 * .245 + jit(2, w * .012), W, W * cut.height / cut.width);
        }
      } else if (beat === 'eyes' || (beat === 'bands' && t > T.eyes - 60)) {
        streaks(g, w, h, sec, d, .5);
        if (ready(media.gaze)) held('gaze' + insert, c => {
          const zoom = 1 + .34 * phone;
          c.save(); c.translate(w * .5, h * .49); c.scale(zoom, zoom); c.translate(-w * .5, -h * .49);
          window.drawGaze(c, w, h, id, ramp(insert, T.eyes, T.steel), media.gaze);
          c.restore();
        }, phone ? .2 : 0, phone ? .8 : 1);
        sparks(g, w, h, sec, part.light, d, .6);
      } else if (beat === 'steel') {
        const u = ramp(t, T.steel, T.act);
        rays(g, w, h, sec, w * .5, h * .48, sin(u * PI), part.light, ink);
        streaks(g, w, h, sec, d, .45);
        held('steel' + insert, c => window.drawSteel(c, w, h, id, ramp(insert, T.steel, T.act)));
        sparks(g, w, h, sec, part.light, d, 1);
        // a red slab crosses to hide the cut into the drawn shot
        if (u > .86) {
          const sweep = (u - .86) / .14 * 1.5 - .45, span = max(w * .3, h * .16);
          g.save(); g.translate(w * (d > 0 ? sweep : 1 - sweep), h * .5); g.rotate(.17 * d);
          g.fillStyle = red; g.fillRect(-span, -h, span * 2, h * 2);
          g.fillStyle = '#fff9ec'; g.fillRect(d * span * .93, -h, span * .044, h * 2);
          g.restore();
        }
      } else if (beat === 'act') {
        rays(g, w, h, k * .21, w * .5, h * .42, .34, part.light, '#000');
        sparks(g, w, h, sec, part.light, d, .9);
      } else if (beat === 'fin') {
        const energy = smooth(ramp(vt, CUT + .45, CUT + .95));
        rays(g, w, h, k * .43, w * .5, h * .42, .45 + .55 * energy, part.light, '#000');
        streaks(g, w, h, sec * 1.4, d, .2 + .6 * energy);
        sparks(g, w, h, sec, part.light, d, 1);
        const glint = sin(PI * ramp(vt, CUT + .92, CUT + 1.3));
        flare(g, w * (.5 + d * .2), h * .42 + P * .22, glint * min(w, h) * .5, part.angle, part.light);
      } else if (beat === 'card') {
        const burst = 1 - out3(ramp(t, T.card, T.card + 520));
        rays(g, w, h, k * .31, w * .5, h * .4, .25 + .75 * burst, part.light, ink);
        sparks(g, w, h, sec, part.light, d, 1);
      }

      // the drawn shots: the clip sits in a tilted panel with a hard offset shadow
      show(plate, panelOn);
      if (panelOn) {
        const fin = beat === 'fin';
        const enter = fin ? out5(ramp(t, T.fin, T.fin + 170)) : out5(ramp(t, T.act, T.act + 200));
        const lunge = fin ? smooth(ramp(vt, CUT + .55, CUT + 1.05)) : 0;
        const scale = (fin ? 1.13 - .13 * enter + .09 * lunge : 1.32 - .32 * enter) + .035 * ramp(t, fin ? T.fin : T.act, fin ? T.card : T.fin);
        const turn = (fin ? 2.4 : -3.2) * d;
        const shake = fin && lunge > .2 ? w * .006 : (enter < 1 ? w * .012 * (1 - enter) : 0);
        const cx = (w - P) / 2 + jit(3, shake), cy = h * (phone ? .42 : .47) - P / 2 + jit(4, shake);
        const slab = (x, y, colour) => {
          g.save(); g.translate(x + P / 2, y + P / 2); g.rotate(turn * PI / 180); g.scale(scale, scale); g.translate(-P / 2, -P / 2);
          g.fillStyle = colour; g.beginPath(); g.moveTo(P * .09, 0); g.lineTo(P, 0); g.lineTo(P * .91, P); g.lineTo(0, P); g.fill();
          g.restore();
        };
        slab(cx + d * P * .03, cy + P * .035, fin ? '#fff' : red);
        slab(cx, cy, ink);
        // the clip plays inside the slanted window
        g.save(); g.translate(cx + P / 2, cy + P / 2); g.rotate(turn * PI / 180); g.scale(scale, scale); g.translate(-P / 2, -P / 2);
        g.beginPath(); g.moveTo(P * .1023, P * .013); g.lineTo(P * .985, P * .013); g.lineTo(P * .8977, P * .987); g.lineTo(P * .015, P * .987); g.closePath(); g.clip();
        if (video.readyState >= 2) {
          // taken halfway through each drawing, so a frame that arrives a little late is never missed
          const key = floor(video.currentTime * 12 - .5);
          if (key !== reelKey) { try { rg.drawImage(video, 0, 0, reel.width, reel.height); reelKey = key; } catch { /* not decodable yet */ } }
        }
        if (reelKey !== null) g.drawImage(reel, 0, 0, P, P);
        else { g.fillStyle = fin ? part.colour : '#f2eee6'; g.fillRect(0, 0, P, P); }
        if (dots) { g.globalAlpha = .15; g.fillStyle = dots; g.beginPath(); g.moveTo(0, 0); g.lineTo(P * .56, 0); g.lineTo(0, P * .6); g.fill(); }
        g.restore();
        // name plate slides under the panel
        const pIn = out5(ramp(t, T.act + 140, T.act + 430)), pOut = in3(ramp(t, T.card - 170, T.card - 20));
        set(plate, 'transform', 'translate3d(' + ((1 - pIn) * -d * w * 1.1 + pOut * d * w * 1.2).toFixed(1) + 'px,' + (h * (phone ? .42 : .47) + P * .485).toFixed(1) + 'px,0) rotate(-4deg)');
      }

      // name slabs: three cross the screen and cover it
      if (t >= T.bands - 20 && t < T.eyes + 340) {
        const S = diag * 1.06, bh = S / 3, nh = bh * .62, nw = nh * ratio, period = nw + P * .16;
        g.save(); g.translate(w / 2, h / 2); g.rotate(-11 * d * PI / 180); g.translate(-S / 2, -S / 2);
        for (let i = 0; i < 3; i++) {
          const dir = (i % 2 ? -1 : 1) * d;
          const enter = out5(ramp(t, T.bands + i * 70, T.bands + 300 + i * 70));
          const exit = in3(ramp(t, T.eyes + (2 - i) * 50, T.eyes + 240 + (2 - i) * 50));
          const x0 = (1 - enter - exit) * dir * 1.04 * S, y0 = i * bh - 1;
          if (abs(x0) >= S) continue;
          g.save(); g.beginPath(); g.rect(x0, y0, S, bh + 2); g.clip();
          g.fillStyle = slabs[i]; g.fillRect(x0, y0, S, bh + 2);
          const name = i === 1 ? kit.bandDark : kit.bandLight;
          if (name) for (let x = x0 + (dir * frac(sec * 1.82) - 2) * period; x < x0 + S; x += period) g.drawImage(name, x, y0 + 1 + (bh - nh) / 2, nw, nh);
          g.restore();
        }
        g.restore();
      }

      // ---- page elements ----
      // the portrait on the title card
      show(hero, beat === 'card');
      if (beat === 'card') {
        const p = out5(ramp(t, T.card, T.card + 420)), hold = ramp(t, T.card + 420, T.split);
        const base = phone ? min(w * 1.22, h * .6) : min(h * .62, w * .5), s = 1.1 - .1 * p + .025 * hold, W = base * s;
        const y = h * (phone ? .065 : .04) + (1 - p) * h * .16 - hold * h * .008;
        set(hero, 'width', base.toFixed(1) + 'px');
        set(hero, 'transform', 'translate3d(' + ((w - W) / 2 + d * w * .015).toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scale(' + s.toFixed(4) + ')');
      }

      // the slash that ends the drawn shots
      const sl = ramp(t, T.card - 150, T.card - 40), slOut = ramp(t, T.card - 40, T.card + 240);
      show(slash, sl > 0 && slOut < 1);
      if (sl > 0 && slOut < 1) {
        set(slash, 'transform', 'translate3d(0,' + (h * .44).toFixed(1) + 'px,0) rotate(' + (part.angle * 180 / PI).toFixed(2) + 'deg) scaleX(' + out3(sl).toFixed(3) + ') scaleY(' + (1 - slOut).toFixed(3) + ')');
        set(slash, 'transformOrigin', (d > 0 ? '0' : '100%') + ' 50%');
      }

      // title card
      const titleOn = beat === 'card';
      show(title, titleOn); show(hud, beat === 'steel' || (beat === 'eyes' && t > T.eyes + 300));
      if (titleOn) {
        const p = out5(ramp(t, T.card + 90, T.card + 330));
        const s = 2.4 - 1.4 * p, a = ramp(t, T.card + 90, T.card + 170);
        const rumble = p < 1 ? 0 : max(0, 1 - ramp(t, T.card + 330, T.card + 560)) * w * .008;
        set(title, 'opacity', a.toFixed(3));
        set(title, 'transform', 'translate3d(' + jit(5, rumble).toFixed(1) + 'px,' + (titleY + jit(6, rumble)).toFixed(1) + 'px,0) rotate(-4deg) scale(' + s.toFixed(4) + ')');
        set(title.firstChild, 'transform', 'scaleX(' + out5(ramp(t, T.card + 300, T.card + 520)).toFixed(3) + ')');
        set(title.children[2], 'opacity', ramp(t, T.card + 380, T.card + 560).toFixed(3));
      }
    }

    // The screen splits along the blade's line and the shop is underneath.
    function split() {
      const slope = tan(part.angle), centre = h * .44;
      const seam = '100% ' + ((centre + w * slope / 2) / h * 100).toFixed(2) + '%,0 ' + ((centre - w * slope / 2) / h * 100).toFixed(2) + '%';
      media.video.remove();
      const lower = all.cloneNode(true);
      try { lower.querySelector('.show-fx').getContext('2d', { alpha: false }).drawImage(fx, 0, 0); } catch { /* blank is fine */ }
      el.append(lower);
      all.style.clipPath = 'polygon(0 0,100% 0,' + seam + ')';
      lower.style.clipPath = 'polygon(0 100%,100% 100%,' + seam + ')';
      return [all, lower].map((piece, i) => {
        const v = i ? 1 : -1, dx = -v * Math.sign(part.angle);
        return piece.animate([
          { transform: 'translate(0,0)' },
          { transform: 'translate(' + dx * 3 + '%,' + v * 2.5 + '%)', offset: .22 },
          { transform: 'translate(' + dx * 38 + '%,' + v * 118 + '%) rotate(' + v * 4 + 'deg)' }
        ], { duration: T.end - T.split, easing: 'cubic-bezier(.55,0,.24,1)', fill: 'forwards' });
      });
    }
    // First frame measures the mounted stage. Its caller can remove it even if measuring fails.
    host.append(el);
    return { el, frame, split, invalidate };
  }

  // ---------- playback ----------
  // Always release the stage and let the caller open the shop, including on skip or render failure.
  function play(host, id, { signal, audio, onSplit } = {}) {
    return new Promise(resolve => {
      if (signal?.aborted) { resolve(); return; }
      let media, video, sfx, st;
      let t = 0, lastNow = performance.now(), raf, done = false, clipStarted = false, stalledFor = 0, clipFailed = false, opened = false;
      const cues = [[0, 'hit'], [T.bands, 'band'], [T.bands + 90, 'band'], [T.bands + 180, 'band'], [T.eyes + 180, 'eyes'], [T.steel + 60, 'steel'], [T.act, 'cutTo'], [T.fin, 'cutTo'], [T.card - 150, 'strike'], [T.card + 90, 'slam'], [T.split, 'open']];
      let cue = 0, beatNow = '', paces = [], eased = 0;
      const onResize = () => st.invalidate();
      function finish() {
        if (done) return;
        done = true;
        cancelAnimationFrame(raf);
        removeEventListener('resize', onResize);
        document.removeEventListener('visibilitychange', onVisible);
        signal?.removeEventListener('abort', finish);
        host.classList.remove('projecting');
        st?.el.remove();
        try { release(media); } catch { /* the media player may already be unavailable */ }
        resolve();
      }
      function failed(error) {
        finish();
        console.warn('The entrance could not finish. Opening the shop.', error);
      }
      function onVisible() { lastNow = performance.now(); if (document.hidden) video.pause(); else if (clipStarted && t < T.card) video.play().catch(() => {}); }
      function tick(now) {
        if (done) return;
        try { advance(now); } catch (error) { failed(error); }
      }
      function advance(now) {
        const gap = now - lastNow, dt = clamp(gap, 0, 250); lastNow = now;
        // At each cut, look at how the last beat ran. A device that could not hold pace gets a
        // lighter canvas from here on, at most twice.
        const beat = st.el.dataset.beat;
        if (beat !== beatNow) {
          if (paces.length > 8 && eased < 2 && !document.hidden) {
            const typical = paces.slice(3).sort((a, b) => a - b)[(paces.length - 3) >> 1];
            const fair = max(24, (cadence || 16.7) * 1.45);
            if (typical > fair && allowance() > FLOOR) { tighten(typical > fair * 1.4 ? .5 : .7); eased++; st.invalidate(); }
          }
          beatNow = beat; paces = [];
        } else paces.push(gap);
        let vt = 0;
        if (!document.hidden) {
          if (t >= T.act && t < T.card && !clipFailed) {
            // the clip is the clock for the drawn shots
            if (!clipStarted) {
              clipStarted = true;
              try { video.currentTime = 0; } catch { clipFailed = true; }
              video.play().catch(() => { clipFailed = true; });
            }
            vt = video.currentTime;
            const want = T.act + vt * 1000;
            if (video.readyState >= 2 && !video.paused && want > t) { t = min(want, T.card); stalledFor = 0; }
            else if (video.ended) t = T.card;
            else { stalledFor += dt; if (stalledFor > 900) clipFailed = true; }
          } else {
            t += dt;
            // no clip: go straight to the slash and the title card, once, and keep the clock running
            if (clipFailed && t >= T.act && t < T.card) t = max(t, T.card - 160);
          }
          if (t >= T.card && clipStarted) { video.pause(); vt = 2.3; }
        }
        while (cue < cues.length && t >= cues[cue][0]) {
          const name = cues[cue++][1];
          sfx?.[name](cue);
          if (name === 'hit' || name === 'slam') buzz(name === 'slam' ? [18, 40, 30] : 14);
        }
        if (t >= T.split && !opened) {
          opened = true;
          st.frame(T.split, vt);
          host.classList.remove('projecting');
          onSplit?.();
          const parts = st.split();
          Promise.all(parts.map(a => a.finished)).then(finish, finish);
          return;
        }
        st.frame(t, vt);
        raf = requestAnimationFrame(tick);
      }
      try {
        media = prepare(id); queued = null;
        video = media.video;
        sfx = kit(audio);
        st = stage(host, id, media);
        host.classList.add('projecting');
        st.frame(0, 0);
        // Start and pause inside the tap so phones allow playback later in the sequence.
        video.currentTime = 0;
        const unlock = video.play();
        if (unlock) unlock.then(() => setTimeout(() => { if (!clipStarted && !done) video.pause(); }, 260)).catch(() => {});
        video.addEventListener('error', () => { clipFailed = true; });
        addEventListener('resize', onResize);
        document.addEventListener('visibilitychange', onVisible);
        signal?.addEventListener('abort', finish);
        lastNow = performance.now();
        raf = requestAnimationFrame(tick);
      } catch (error) { failed(error); }
    });
  }

  // Freeze one moment for checking: ?show=jamel&at=4200
  function still(host, id, at) {
    const media = prepare(id); queued = null;
    const st = stage(host, id, media);
    const vt = clamp((at - T.act) / 1000, 0, 2.3);
    const draw = () => st.frame(at, vt);
    media.video.addEventListener('seeked', draw);
    media.video.addEventListener('loadeddata', () => { media.video.currentTime = vt; });
    for (const image of [media.gaze, media.street, media.face, media.name]) image.addEventListener('load', () => setTimeout(draw, 30));
    try { media.video.currentTime = vt; } catch { /* not loaded yet */ }
    draw();
    return st;
  }

  window.unionShow = { play, prepare, still, T };
})();

/* js/site.js */
// Union Barbers: the shop pages. Opening status, the price filter, reviews, the chosen
// barber, the booking dock and replaying an entrance from anywhere.
(() => {
  'use strict';
  const one = (s, r = document) => r.querySelector(s);
  const all = (s, r = document) => [...r.querySelectorAll(s)];
  const html = document.documentElement;
  const cast = window.unionCast, hours = window.unionHours;
  const root = document.body.dataset.root || '';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const flags = new URLSearchParams(location.search);
  const still = flags.has('still');
  if (still) html.classList.add('still');
  const storage = {
    read(key) { try { return sessionStorage.getItem('union-' + key); } catch { return null; } },
    write(key, value) { try { sessionStorage.setItem('union-' + key, value); } catch { /* private mode */ } }
  };

  // ---------- sound, shared with the select screen. Off until the visitor asks. ----------
  const sound = {
    ctx: null, on: false,
    toggle() {
      this.ctx ||= new (window.AudioContext || window.webkitAudioContext)();
      if (this.ctx.state === 'suspended') this.ctx.resume();
      this.on = !this.on;
      return this.on;
    },
    ping(hz, length, gain = .04, end = hz) {
      if (!this.on || !this.ctx) return;
      const t = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.frequency.setValueAtTime(hz, t);
      o.frequency.exponentialRampToValueAtTime(end, t + length);
      g.gain.setValueAtTime(.0001, t);
      g.gain.exponentialRampToValueAtTime(gain, t + .007);
      g.gain.exponentialRampToValueAtTime(.0001, t + length);
      o.connect(g).connect(this.ctx.destination);
      o.start(t); o.stop(t + length);
    }
  };

  // ---------- sections arrive as you reach them ----------
  const waiting = all('[data-reveal]');
  if ('IntersectionObserver' in window && !still && !reduce.matches) {
    const seen = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add('in'); seen.unobserve(entry.target); }
    }, { rootMargin: '0px 0px -7% 0px', threshold: .06 });
    for (const el of waiting) {
      const place = [...el.parentElement.children].filter(c => c.hasAttribute('data-reveal')).indexOf(el);
      if (place > 0) el.style.transitionDelay = Math.min(place, 4) * 70 + 'ms';
      seen.observe(el);
    }
  } else waiting.forEach(el => el.classList.add('in'));

  // ---------- open or closed, in Leeds time whatever the visitor's clock says ----------
  const week = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const minutes = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
  const clock = s => { const [h, m] = s.split(':').map(Number); return ((h + 11) % 12 + 1) + (m ? ':' + String(m).padStart(2, '0') : '') + (h < 12 ? 'am' : 'pm'); };
  function leeds() {
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'long', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
    const get = type => parts.find(p => p.type === type).value;
    return { day: get('weekday'), now: Number(get('hour')) * 60 + Number(get('minute')) };
  }
  function status() {
    let open = false, text = '', day;
    try {
      const at = leeds(); day = at.day;
      const today = hours.find(h => h.days.includes(day));
      if (today && !today.closed && at.now >= minutes(today.opens) && at.now < minutes(today.closes)) {
        open = true;
        text = (minutes(today.closes) - at.now <= 45 ? 'Open now. Closes at ' : 'Open now until ') + clock(today.closes);
      } else if (today && !today.closed && at.now < minutes(today.opens)) {
        text = 'Closed now. Opens at ' + clock(today.opens);
      } else {
        const i = week.indexOf(day);
        for (let k = 1; k <= 7; k++) {
          const name = week[(i + k) % 7], next = hours.find(h => h.days.includes(name));
          if (next && !next.closed) { text = 'Closed now. Opens ' + (k === 1 ? 'tomorrow' : name) + ' at ' + clock(next.opens); break; }
        }
      }
    } catch { return; }
    for (const el of all('[data-status]')) {
      el.classList.toggle('open', open);
      one('span', el).textContent = el.closest('.hero') ? text.replace('Closed now. ', '') : text;
    }
    for (const row of all('[data-hours] > div')) row.classList.toggle('today', row.dataset.days.split(' ').includes(day));
  }
  if (hours) { status(); setInterval(status, 30000); document.addEventListener('visibilitychange', () => { if (!document.hidden) status(); }); }

  // The section links stay visible when the bundle isn't available.
  const nav = one('.topbar'), menu = one('.menu-toggle'), links = one('#sections');
  if (menu && links) {
    function toggleMenu(open) {
      nav.classList.toggle('expanded', open);
      menu.setAttribute('aria-expanded', String(open));
      menu.textContent = open ? 'Close' : 'Menu';
    }
    menu.addEventListener('click', () => {
      toggleMenu(menu.getAttribute('aria-expanded') !== 'true');
      if (nav.classList.contains('expanded')) one('a', links).focus({ preventScroll: true });
    });
    document.addEventListener('click', e => {
      if (nav.classList.contains('expanded') && !menu.contains(e.target)) toggleMenu(false);
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('expanded')) {
        toggleMenu(false);
        menu.focus();
      }
    });
    nav.addEventListener('focusout', e => { if (e.relatedTarget && !nav.contains(e.relatedTarget)) toggleMenu(false); });
    matchMedia('(min-width:960px)').addEventListener('change', () => toggleMenu(false));
  }

  // ---------- price filter ----------
  const tabs = all('.move-tabs button'), groups = all('.move-group');
  for (const tab of tabs) tab.addEventListener('click', () => {
    const filter = tab.dataset.filter;
    for (const t of tabs) t.setAttribute('aria-pressed', String(t === tab));
    for (const g of groups) { g.hidden = filter !== 'all' && g.dataset.group !== filter; g.classList.add('in'); }
    sound.ping(620, .06, .03, 420);
  });

  // ---------- reviews: one at a time, the chosen barber's first ----------
  const reviews = (() => {
    const quotes = one('.quotes'), selection = quotes && one('.selection', quotes);
    const items = selection ? all('figure[data-review]', selection) : [];
    if (items.length < 2) return { start() {} };
    const controls = one('.quote-controls', quotes), rotation = one('.rotation', controls), count = one('.count', controls);
    const readingTime = 7000, two = n => String(n).padStart(2, '0');
    let first = 0, index = 0, timer, swipe, paused = still || reduce.matches, inView = false, hovering = false;
    for (const item of items) item.classList.toggle('long', one('blockquote', item).textContent.trim().length > 60);
    function showAt(i) {
      index = (i + items.length) % items.length;
      const current = (first + index) % items.length;
      items.forEach((item, n) => item.setAttribute('aria-hidden', String(n !== current)));
      count.textContent = two(index + 1) + ' / ' + two(items.length);
    }
    function sync() {
      clearInterval(timer);
      const active = inView && !document.hidden && !paused && !hovering && !swipe;
      rotation.classList.toggle('playing', active);
      if (active) timer = setInterval(() => showAt(index + 1), readingTime);
    }
    function pause(stop) {
      paused = stop;
      rotation.textContent = paused ? 'Play' : 'Pause';
      rotation.setAttribute('aria-label', rotation.textContent + ' reviews');
      selection.setAttribute('aria-live', paused ? 'polite' : 'off');
      sync();
    }
    function move(step) { pause(true); showAt(index + step); }
    selection.classList.add('review-stack');
    controls.hidden = false;
    rotation.style.setProperty('--reading-time', readingTime + 'ms');
    showAt(0); pause(paused);
    rotation.addEventListener('click', () => pause(!paused));
    one('[aria-label="Previous review"]', controls).addEventListener('click', () => move(-1));
    one('[aria-label="Next review"]', controls).addEventListener('click', () => move(1));
    controls.addEventListener('keydown', e => {
      if (e.altKey || e.ctrlKey || e.metaKey || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      e.preventDefault(); move(e.key === 'ArrowLeft' ? -1 : 1);
    });
    controls.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) pause(true); });
    selection.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { hovering = true; sync(); } });
    selection.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { hovering = false; sync(); } });
    selection.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'touch' || !e.isPrimary) return;
      swipe = { id: e.pointerId, x: e.clientX, y: e.clientY };
      sync();
    });
    function endSwipe(e) {
      if (e.pointerId !== swipe?.id) return;
      const dx = e.clientX - swipe.x, dy = e.clientY - swipe.y;
      swipe = null;
      if (e.type === 'pointerup' && Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.4)) move(dx < 0 ? 1 : -1); else sync();
    }
    selection.addEventListener('pointerup', endSwipe);
    selection.addEventListener('pointercancel', endSwipe);
    document.addEventListener('visibilitychange', sync);
    reduce.addEventListener('change', () => { if (reduce.matches) pause(true); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => { inView = entry.intersectionRatio >= .5; sync(); }, { threshold: .5 }).observe(selection);
    } else { inView = true; sync(); }
    return { start(id) { first = Math.max(0, items.findIndex(item => item.dataset.review === id)); showAt(0); } };
  })();

  // ---------- the chosen barber shapes the page ----------
  const hero = one('.hero');
  let selected = one('#shop')?.dataset.entrance || null;
  function setBarber(id) {
    selected = Object.prototype.hasOwnProperty.call(cast, id) ? id : null;
    const who = cast[selected];
    html.style.setProperty('--tone', who ? who.colour : '#e31132');
    if (hero) {
      const portrait = one('.hero-portrait', hero);
      if (who) {
        hero.dataset.barber = id;
        portrait.src = root + 'characters/' + id + '.webp';
        portrait.alt = who.name + ', drawn in Union’s anime style';
      } else delete hero.dataset.barber;
      portrait.hidden = !who;
      one('.hero-crew', hero).hidden = !!who;
      one('.hero-who', hero).hidden = !who;
      for (const name of all('.hero-name', hero)) name.hidden = name.dataset.name !== id;
      const note = one('[data-handoff]', hero);
      note.hidden = !who;
      note.textContent = who ? 'Choose ' + who.booking + ' on Booksy after picking your cut.' : '';
      const change = one('.change');
      if (change) change.textContent = who ? 'Change barber' : 'Choose barber';
    }
    for (const card of all('.bcard[data-barber]')) card.classList.toggle('chosen', card.dataset.barber === id);
    reviews.start(who ? id : null);
  }

  // Booksy opens on the shop listing. Match its actual labels and let the
  // visitor choose again there. Without dialog support the links go straight on.
  const slip = one('.slip');
  if (slip?.showModal) {
    for (const row of all('a[data-service]')) {
      row.setAttribute('aria-haspopup', 'dialog');
      row.addEventListener('click', e => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        const name = row.dataset.id === 'trainee' ? 'Tyreese' : cast[selected]?.booking;
        one('#slip-heading', slip).textContent = one('.move-name', row).firstChild.textContent;
        one('[data-minutes]', slip).textContent = one('.move-time', row).textContent;
        one('[data-cost]', slip).textContent = one('.move-price', row).textContent;
        one('[data-booksy]', slip).textContent = row.dataset.service;
        one('[data-next]', slip).textContent = name
          ? ', then look for ' + name + ' and choose an available time.'
          : ', then pick your barber and an available time.';
        slip.showModal();
        e.preventDefault();
      });
    }
    slip.addEventListener('click', e => {
      if (e.target !== slip) return;
      const rect = slip.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) slip.close();
    });
    one('a', slip).addEventListener('click', () => slip.close());
  }

  // Measure the whole hero, so a direct jump past it also activates quick actions.
  const anchor = hero || one('.phero');
  if (one('.dock') && anchor && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      html.classList.toggle('dock-on', !entry.isIntersecting && entry.boundingClientRect.top < 0);
    }, { rootMargin: '-88px 0px 0px' }).observe(anchor);
  }

  // ---------- play an entrance over the page ----------
  let playing = null;
  async function playEntrance(id, from) {
    if (playing || !cast?.[id]) return;
    if (!window.unionShow || reduce.matches || still) return;
    const host = document.createElement('div');
    host.className = 'show-host';
    const skip = document.createElement('button');
    skip.type = 'button'; skip.className = 'jump utility'; skip.textContent = 'Skip';
    host.append(skip);
    document.body.append(host);
    const stop = new AbortController();
    playing = stop;
    const onKey = e => { if (e.key === 'Escape') stop.abort(); };
    skip.addEventListener('click', () => stop.abort());
    document.addEventListener('keydown', onKey);
    html.classList.add('showing');
    const behind = all('#shop, #intro, .dock').filter(el => !el.inert);
    behind.forEach(el => { el.inert = true; });
    skip.focus({ preventScroll: true });
    try {
      await window.unionShow.play(host, id, {
        signal: stop.signal, audio: sound.on ? sound.ctx : null,
        onSplit() { skip.hidden = true; }
      });
    } catch (err) {
      console.warn('The entrance could not finish.', err);
    } finally {
      document.removeEventListener('keydown', onKey);
      behind.forEach(el => { el.inert = false; });
      html.classList.remove('showing');
      host.remove();
      playing = null;
      from?.focus({ preventScroll: true });
    }
  }
  document.addEventListener('click', e => {
    const button = e.target.closest('[data-play]');
    if (button) playEntrance(button.dataset.play, button);
  });
  for (const button of all('[data-play]')) {
    button.addEventListener('pointerenter', e => {
      if (e.pointerType === 'mouse' && !reduce.matches && !still && !navigator.connection?.saveData) {
        window.unionShow?.prepare(button.dataset.play);
      }
    }, { once: true });
  }
  reduce.addEventListener('change', () => { if (reduce.matches) playing?.abort(); });

  html.classList.add('js');
  window.unionSite = { setBarber, playEntrance, sound, storage };

  // An inner page can be asked to open with its entrance: /jamel/?play
  const own = one('#shop')?.dataset.entrance;
  if (own && flags.has('play')) playEntrance(own);
})();

/* js/select.js */
// Union Barbers: barber select. Tap a barber, or use the arrow keys, 1 to 3 and Enter.
(() => {
  'use strict';
  const one = (s, r = document) => r.querySelector(s);
  const intro = one('#intro');
  const html = document.documentElement;
  if (!intro) { html.classList.remove('intro-first'); return; }
  const site = window.unionSite, show = window.unionShow, cast = window.unionCast;
  const { storage, sound } = site;
  const scene = one('.scene', intro), shop = one('#shop'), heading = one('#shop-heading');
  const confirm = one('.confirm', intro), soundButton = one('.sound', intro), jump = one('.jump', intro), change = one('.change');
  const panels = [...intro.querySelectorAll('.panel')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const stacked = matchMedia('(max-aspect-ratio: 1/1)');
  const flags = new URLSearchParams(location.search);
  const still = flags.has('still');
  if (still) intro.classList.add('still');
  function syncSound() { soundButton.hidden = still || reduce.matches; }
  syncSound();
  reduce.addEventListener('change', syncSound);

  const valid = id => Object.prototype.hasOwnProperty.call(cast, id);
  const asked = valid(flags.get('barber')) ? flags.get('barber') : null, stored = storage.read('choice'), entered = storage.read('entered');
  let choice = asked || (valid(stored) ? stored : 'jamel');
  let running = false, runNumber = 0, playback = null, preloadTimer, tapped = null;

  function warm(id) {
    clearTimeout(preloadTimer);
    if (still || reduce.matches || navigator.connection?.saveData) return;
    preloadTimer = setTimeout(() => { if (!running && !intro.hidden) show.prepare(id); }, 260);
  }
  function choose(id, eager = true, quiet = false) {
    if (running) return;
    if (choice !== id && !quiet) sound.ping(580, .07, .038, 340);
    choice = id;
    scene.dataset.choice = id;
    if (eager) warm(id);
    for (const panel of panels) panel.setAttribute('aria-pressed', String(panel.dataset.id === id));
    one('span', confirm).textContent = 'Select ' + cast[id].name;
  }

  for (const panel of panels) {
    const id = panel.dataset.id;
    panel.addEventListener('pointermove', e => {
      if (e.movementX === 0 && e.movementY === 0) return;
      if (choice !== id && !stacked.matches && e.pointerType === 'mouse' && matchMedia('(hover:hover)').matches) choose(id);
    });
    panel.addEventListener('focus', () => { if (panel.matches(':focus-visible')) choose(id); });
    panel.addEventListener('click', e => {
      const touch = e.pointerType === 'touch' || (e.detail > 0 && (stacked.matches || matchMedia('(hover:none)').matches));
      const already = tapped === id && choice === id;
      tapped = touch ? id : null;
      choose(id);
      // On a phone the first tap picks, a second tap on the lit barber goes.
      if (!touch || already) enter(id);
    });
  }
  confirm.addEventListener('click', () => enter(choice));
  one('.skip', intro).addEventListener('click', () => {
    enter(null);
    const prices = one('#services');
    prices.scrollIntoView({ behavior: 'instant' });
    prices.focus({ preventScroll: true });
  });
  one('.place', intro).addEventListener('click', () => enter(null));
  jump.addEventListener('click', () => { if (running) finish(); });
  change?.addEventListener('click', backToSelect);

  soundButton.addEventListener('click', () => {
    try {
      const on = sound.toggle();
      soundButton.setAttribute('aria-pressed', String(on));
      one('.sound-text', soundButton).textContent = on ? 'Sound on' : 'Sound off';
      sound.ping(810, .105, .035, 1220);
    } catch { soundButton.hidden = true; }
  });

  const embers = one('.embers', intro);
  for (let i = 0; i < 12; i++) {
    const ember = document.createElement('i');
    ember.style.cssText = 'left:' + (Math.random() * 120 - 20) + '%;animation-duration:' + (6 + Math.random() * 11) +
      's;animation-delay:-' + (Math.random() * 18) + 's;height:' + (2 + Math.random() * 6) + 'px';
    embers.append(ember);
  }

  document.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'Escape') { if (running) finish(); return; }
    if (intro.hidden || running || e.repeat || scrollY > intro.offsetHeight / 2 || shop.contains(e.target)) return;
    const direction = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    const number = /^[123]$/.test(e.key) ? Number(e.key) : 0;
    if (direction || number) {
      e.preventDefault();
      const i = panels.findIndex(p => p.dataset.id === choice);
      const next = number ? panels[number - 1] : panels[(i + direction + panels.length) % panels.length];
      choose(next.dataset.id);
      next.focus({ preventScroll: true });
    } else if (e.key === 'Enter' && (!e.target.closest('button,a') || e.target.closest('.panel'))) {
      e.preventDefault();
      enter(choice);
    }
  });

  function finish() {
    if (!running) return;
    runNumber++;
    playback?.abort();
    playback = null;
    intro.hidden = true;
    intro.classList.remove('running', 'screened');
    html.classList.remove('entering');
    jump.hidden = true;
    scene.inert = false;
    shop.inert = false;
    if (change) change.hidden = false;
    window.scrollTo({ top: 0, behavior: 'instant' });
    heading?.focus({ preventScroll: true });
    running = false;
  }

  function openSelect(first) {
    intro.hidden = false;
    html.classList.remove('intro-first');
    intro.classList.remove('screened', 'running');
    scene.inert = false;
    if (first && !still && !reduce.matches) {
      intro.classList.add('boot');
      setTimeout(() => intro.classList.remove('boot'), 1500);
    }
    choose(choice, false, true);
    warm(choice);
    tapped = null;
    if (change) change.hidden = true;
  }
  function backToSelect() {
    if (running) return;
    if (location.hash) { try { history.replaceState(null, '', location.pathname + location.search); } catch { /* file preview */ } }
    openSelect(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
    one('.panel[aria-pressed=true]', intro).focus({ preventScroll: true });
  }

  async function enter(id) {
    if (running || intro.hidden) return;
    running = true;
    clearTimeout(preloadTimer);
    const token = ++runNumber;
    storage.write('entered', id || 'none');
    if (id) storage.write('choice', id);
    if (asked || location.hash === '#intro') {
      try {
        flags.delete('barber');
        history.replaceState(null, '', location.pathname + (flags.size ? '?' + flags : ''));
      } catch { /* file preview */ }
    }
    site.setBarber(id);
    shop.inert = true;
    html.classList.add('entering');
    window.scrollTo({ top: 0, behavior: 'instant' });
    intro.classList.add('running');
    scene.inert = true;
    const perform = id && !still && !reduce.matches;
    if (perform) { jump.hidden = false; jump.focus({ preventScroll: true }); }
    try {
      if (perform) {
        playback = new AbortController();
        sound.ping(160, .46, .11, 38);
        await show.play(intro, id, {
          signal: playback.signal, audio: sound.on ? sound.ctx : null,
          onSplit() { intro.classList.add('screened'); jump.hidden = true; }
        });
      }
    } catch (err) {
      console.warn('The entrance could not finish. Opening the shop.', err);
    } finally {
      if (runNumber === token) finish();
    }
  }
  reduce.addEventListener('change', () => { if (running && reduce.matches) finish(); });
  addEventListener('hashchange', () => {
    if (location.hash === '#intro') backToSelect();
    else if (location.hash && !intro.hidden && !running) { intro.hidden = true; if (change) change.hidden = false; }
  });
  // Links inside the shop close the select screen so the jump lands where it should.
  shop.addEventListener('click', e => {
    if (!running && !intro.hidden && e.target.closest('a[href^="#"]')) { intro.hidden = true; if (change) change.hidden = false; }
  });

  // ---------- how the page opens ----------
  const check = flags.get('show');
  if (valid(check)) {
    // Frozen frame for checking the entrance: ?show=jamel&at=4200
    intro.hidden = false;
    html.classList.remove('intro-first');
    intro.classList.add('screened', 'still');
    site.setBarber(check);
    show.still(intro, check, Number(flags.get('at')) || 0);
  } else if (location.hash ? location.hash !== '#intro' : !asked && entered) {
    html.classList.remove('intro-first');
    site.setBarber(asked || (valid(entered) ? entered : null));
    if (change) change.hidden = false;
  } else {
    openSelect(true);
  }
})();
