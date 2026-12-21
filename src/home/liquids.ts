// Card hover: the liquid in the card.
import { reduce } from "../dom";

/* card hover: the card is a glass of brand-coloured water.
   A small particle fluid (Clavet et al., double density relaxation): a few hundred droplets that push apart
   when crowded and pull together at the surface, so the whole body moves like water: it springs up out of
   the strip, sloshes when the card swings like a hanging badge, folds the colours into each other, and
   follows your hand through it. Each colour is drawn on its own goo-filtered layer, so the surfaces are
   smooth and colours stay pure. On leave it drains out through the bottom and the strip returns. */
const LIQ = {aixplain:["#17CF54","#00BBCC","#5C7CFF","#A164F7","#EF4EA3","#FF5C5C","#F99848","#D0BC25"],
  socradar:["#FF5462","#424266"], argosai:["#4D76FF","#FF4C4C","#00CC70","#FFA71A"], secfusion:["#FF2000","#797D86"]};
const FL = {h:22, rho0:2, k:.25, kn:.35, kx:.35, g:.28, visc:.1, per:55, fill:.25};  // lighter colours float: top layer weighs less
const liquids = new Map(); let liqRaf = 0, liqLast = 0, liqAcc = 0;
const SPEED = .85;
function setupLiquids(){
  liquids.clear();
  document.querySelectorAll<HTMLElement>(".card").forEach(card=>{
    const wrap = document.createElement("div"); wrap.className = "liquid"; wrap.setAttribute("aria-hidden","true");
    const colors = LIQ[card.dataset.brand];
    // a back layer holds the whole body of liquid (so no white seams between colours), each colour sits on top of it
    const layers = [-1].map(i=>{ const cv = document.createElement("canvas"); wrap.appendChild(cv); return {i,cv,ctx:cv.getContext("2d")}; });
    const snake = document.createElement("canvas"); snake.className = "snake"; wrap.appendChild(snake);
    card.insertBefore(wrap, card.querySelector(".logo"));
    liquids.set(card,{card,layers,colors,snake,sctx:snake.getContext("2d"),intro:null,ps:[],floor:true,on:false,rot:0,rv:0,rotT:0,lift:0,liv:0,w:0,h:0,mx:-999,my:-999,mvx:0,mvy:0,lastX:null,lastY:null,lastT:0});
  });
  sizeLiquids();
}
function sizeLiquids(){
  const dpr = Math.min(1.5, devicePixelRatio||1);
  liquids.forEach(st=>{ st.w = st.card.offsetWidth; st.h = st.card.offsetHeight;
    st.layers.forEach(l=>{ l.cv.width = Math.round(st.w*dpr); l.cv.height = Math.round(st.h*dpr); l.ctx.setTransform(dpr,0,0,dpr,0,0); });
    st.snake.width = Math.round(st.w*dpr); st.snake.height = Math.round(st.h*dpr); st.sctx.setTransform(dpr,0,0,dpr,0,0);
    drawLiquid(st); drawStain(st); });
}
function drawStain(st){
  // a few overlapping circles in the brand colours, merged by the same goo filter as the liquid, sitting in the bottom-right corner
  const cv = st.card.querySelector(".stain"); if(!cv) return;
  const dpr = Math.min(1.5, devicePixelRatio||1), {w,h,colors} = st;
  cv.width = Math.round(w*dpr); cv.height = Math.round(h*dpr); const ctx = cv.getContext("2d"); ctx.setTransform(dpr,0,0,dpr,0,0);
  let seed = [...st.card.dataset.brand].reduce((a,c)=>a*31 + c.charCodeAt(0), 7) >>> 0;
  const rnd = ()=>((seed = (seed*1664525 + 1013904223) >>> 0) / 4294967296);
  const n = Math.max(5, colors.length + 2);
  for(let i=0;i<n;i++){
    const a = Math.PI*(1.0 + .5*rnd()), d = h*(.08 + .32*rnd());
    const x = w*1.0 + Math.cos(a)*d*1.5, y = h*1.04 + Math.sin(a)*d, r = h*(.12 + .1*rnd());
    ctx.fillStyle = colors[i % colors.length]; ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
  }
}
/* Intro: the strip splits in the middle, each half runs along the bottom, up the sides and across the top;
   they meet at the top centre and pour down into the middle; the stream hits the floor and splashes. */
function edgePath(w,h){   // left half of the card's inner edge, from bottom centre to top centre
  const r = 14, m = 7, pts = [];
  const push = (x,y)=>pts.push([x,y]);
  push(w/2, h-m); push(r+m, h-m);
  for(let a=0;a<=8;a++){ const t = Math.PI/2 + a/8*Math.PI/2; push(r+m + r*Math.cos(t), h-r-m + r*Math.sin(t)); }
  push(m, r+m);
  for(let a=0;a<=8;a++){ const t = Math.PI + a/8*Math.PI/2; push(r+m + r*Math.cos(t), r+m + r*Math.sin(t)); }
  push(w/2, m);
  const len = [0]; for(let i=1;i<pts.length;i++) len.push(len[i-1] + Math.hypot(pts[i][0]-pts[i-1][0], pts[i][1]-pts[i-1][1]));
  return {pts,len,total:len[len.length-1]};
}
function pointAt(path,s){ const {pts,len} = path; s = Math.max(0, Math.min(path.total, s));
  let i = 1; while(i < len.length-1 && len[i] < s) i++; const t = (s-len[i-1])/((len[i]-len[i-1])||1);
  return [pts[i-1][0] + (pts[i][0]-pts[i-1][0])*t, pts[i-1][1] + (pts[i][1]-pts[i-1][1])*t]; }
function startIntro(st){
  const {w,h,colors} = st, n = colors.length, half = Math.max(1, n/2|0);
  const N = Math.round(w*h*FL.fill/FL.per), L = w/2 - 28;     // each half of the strip is L long
  st.ps = []; st.floor = true;
  st.intro = {t:0, phase:"run", path:edgePath(w,h), L, N, sides:[
    {cols:colors.slice(0,half), mirror:false, emitted:0, total:Math.ceil(N/2)},
    {cols:colors.slice(half).length ? colors.slice(half) : colors.slice(0,half), mirror:true, emitted:0, total:Math.floor(N/2)} ]};
  // the right half of the strip is read from the centre outward, so reverse it to run head-first
  st.intro.sides[1].cols = st.intro.sides[1].cols.slice().reverse();
}
const RUN = .38, POUR = .8;
function introStep(st){
  const I = st.intro, {w,h} = st; I.t += 1/60;
  if(I.phase==="run" && I.t >= RUN){ I.phase = "pour"; I.t0 = I.t; }
  if(I.phase!=="pour") return;
  const k = Math.min(1, (I.t - I.t0)/POUR);
  I.sides.forEach((sd,si)=>{
    const want = Math.round(sd.total*k);
    const count = want - sd.emitted; let j = 0;
    while(sd.emitted < want){
      const f = sd.emitted/sd.total, ci = Math.min(sd.cols.length-1, Math.floor(f*sd.cols.length));
      const c = st.colors.indexOf(sd.cols[ci]);
      const x = w/2 + (si ? 1 : -1)*3 + (Math.random()-.5)*.4, y = 6 + 15*(j++/count);
      st.ps.push({x,y,px:x,py:y-15,vx:(Math.random()-.5)*.3,vy:15 + Math.random()*2,c,
        gs:.78 + .22*(st.colors.length>1 ? c/(st.colors.length-1) : 1),nb:null});
      sd.emitted++;
    }
  });
  if(k >= 1){ st.intro = null; st.sctx.clearRect(0,0,w,h); }
}
function drawSnake(st){
  // the strip travels as liquid: a rivulet drawn into each colour's goo layer, so it is the same water as the pour
  const {w,h} = st; st.sctx.clearRect(0,0,w,h); const I = st.intro; if(!I) return;
  const P = I.path, E = P.total;
  const run = Math.min(1, I.t/RUN), e = run<.5 ? 2*run*run : 1 - Math.pow(-2*run+2,2)/2;
  const swell = Math.min(1, I.t/.12);                       // the line swells into liquid right away
  const base = st.layers[0].ctx;
  I.sides.forEach(sd=>{
    // while pouring the whole rivulet keeps sliding into the spout: the colour arriving at the top is the colour that falls
    const head = I.L + (E - I.L)*e + (I.phase==="pour" ? I.L*sd.emitted/sd.total : 0);
    const tail = Math.max(0, head - I.L), segs = sd.cols.length;
    for(let k=0;k<segs;k++){
      const a = head - I.L*(k+1)/segs, b = head - I.L*k/segs;
      const s0 = Math.max(a, tail), s1 = Math.min(b, E); if(s1 <= s0) continue;
      const ctx = base; ctx.fillStyle = sd.cols[k];
      ctx.beginPath();
      for(let s=s0; s<=s1; s+=2.5){
        let [x,y] = pointAt(P,s); if(sd.mirror) x = w - x;
        const nearHead = Math.max(0, 1 - (head - s)/14);        // a drop gathers at the running front
        const r = (2.9 + 2.2*swell) * (1 + .18*Math.sin(s*.21 - I.t*18)) + nearHead*3.2*swell;
        ctx.moveTo(x+r,y); ctx.arc(x,y,r,0,Math.PI*2);
      }
      ctx.fill();
    }
  });
}
function fillGlass(st){
  // droplets start squeezed into the bottom strip; their own pressure makes them spring up
  const {w,h,colors} = st, n = Math.round(w*h*FL.fill/FL.per), cols = Math.round(w/Math.sqrt(w*h*FL.fill/n)), rows = Math.ceil(n/cols);
  const thick = h*FL.fill*.85, share = colors.length===2 ? [.3,.7] : colors.map(()=>1/colors.length);
  const edges = []; let acc = 0; share.forEach(t=>{ acc += t; edges.push(acc); });
  st.ps = [];
  for(let i=0;i<n;i++){
    const cx = i%cols, cy = Math.floor(i/cols), f = cy/(rows-1||1);   // f: 0 = top row
    const x = 4 + (cx+.5)*(w-8)/cols + (Math.random()-.5), y = h - 3 - (1-f)*thick + (Math.random()-.5);
    const c = edges.findIndex(e=>f <= e + 1e-6);
    st.ps.push({x,y,px:x,py:y,vx:(Math.random()-.5)*.4,vy:-Math.random()*.8,c,gs:.78 + .22*(colors.length>1 ? c/(colors.length-1) : 1),nb:null});
  }
}
function stepFluid(st){
  const {w,h} = st, ps = st.ps, H = FL.h, sub = 2, dt = 1/sub;
  const th = st.rot*Math.PI/180, gx = Math.sin(th), gy = Math.cos(th);   // gravity seen from inside the tilted card
  for(let s=0;s<sub;s++){
    const grid = new Map(), key = (x,y)=>((x/H)|0)*4096 + ((y/H + 64)|0);
    for(const p of ps){ p.vx += gx*FL.g*p.gs*dt; p.vy += gy*FL.g*p.gs*dt; const k = key(p.x,p.y); let a = grid.get(k); if(!a){ a=[]; grid.set(k,a); } a.push(p); }
    for(const p of ps){ const ix = (p.x/H)|0, iy = (p.y/H + 64)|0, nb = [];
      for(let x=ix-1;x<=ix+1;x++) for(let y=iy-1;y<=iy+1;y++){ const a = grid.get(x*4096+y); if(a) for(const q of a) if(q!==p) nb.push(q); }
      p.nb = nb; }
    // viscosity keeps it from fizzing
    for(const p of ps) for(const q of p.nb){ if(q.x<p.x) continue; const dx=q.x-p.x, dy=q.y-p.y, r=Math.hypot(dx,dy); if(r>=H||r<1e-4) continue;
      const ux=dx/r, uy=dy/r, u=(p.vx-q.vx)*ux+(p.vy-q.vy)*uy; if(u>0){ const I=dt*(1-r/H)*FL.visc*u*.5; p.vx-=I*ux; p.vy-=I*uy; q.vx+=I*ux; q.vy+=I*uy; } }
    // your hand in the water: droplets near the cursor are carried along with it
    if(st.mx > -900) for(const p of ps){ const dx=p.x-st.mx, dy=p.y-st.my, d2=dx*dx+dy*dy; if(d2<900){ const f=(1-Math.sqrt(d2)/30)*.25*dt; p.vx += (st.mvx-p.vx)*f; p.vy += (st.mvy-p.vy)*f; } }
    for(const p of ps){ p.px=p.x; p.py=p.y; p.x+=p.vx*dt; p.y+=p.vy*dt; }
    for(const p of ps){
      let rho=0, rhon=0;
      for(const q of p.nb){ const r=Math.hypot(q.x-p.x,q.y-p.y); if(r<H){ const q1=1-r/H; rho+=q1*q1; rhon+=q1*q1*q1; } }
      const P=FL.k*(rho-FL.rho0), Pn=FL.kn*rhon; let dx=0, dy=0;
      for(const q of p.nb){ const ex=q.x-p.x, ey=q.y-p.y, r=Math.hypot(ex,ey); if(r<H && r>1e-4){ const q1=1-r/H, D=dt*dt*(P*q1+Pn*q1*q1 + (q.c!==p.c ? FL.kx*q1 : 0))/2, ux=ex/r*D, uy=ey/r*D; q.x+=ux; q.y+=uy; dx-=ux; dy-=uy; } }
      p.x+=dx; p.y+=dy;
    }
    for(const p of ps){
      if(p.x<3) p.x=3; else if(p.x>w-3) p.x=w-3;
      if(st.floor && p.y>h-3) p.y=h-3;
      p.vx=(p.x-p.px)/dt; p.vy=(p.y-p.py)/dt;
    }
  }
  if(!st.floor) st.ps = ps.filter(p=>p.y < h + 24);
}
function drawLiquid(st){
  const {w,h} = st;
  st.layers.forEach(l=>{ const ctx = l.ctx; ctx.clearRect(0,0,w,h);
    if(l.i<0){ for(const p of st.ps){ ctx.fillStyle = st.colors[p.c]; ctx.beginPath(); ctx.arc(p.x,p.y,8.5,0,Math.PI*2); ctx.fill(); } return; }
    ctx.fillStyle = st.colors[l.i]; ctx.beginPath();
    for(const p of st.ps) if(p.c===l.i){ ctx.moveTo(p.x+7,p.y); ctx.arc(p.x,p.y,7,0,Math.PI*2); }
    ctx.fill(); });
}
function liqStep(now){
  const dt = Math.min(.05, (now-(liqLast||now))/1000); liqLast = now; liqAcc += dt; let alive = false;
  // SPEED slows the whole liquid scene evenly (run, pour, splash, swing); 1 = original
  const frames = Math.min(3, Math.floor(liqAcc*60*SPEED)); liqAcc -= frames/(60*SPEED);
  liquids.forEach(st=>{
    const idle = !st.on && !st.ps.length && !st.intro && Math.abs(st.rot)<.02 && Math.abs(st.rv)<.05 && Math.abs(st.lift)<.05;
    if(idle){ if(st.rot || st.lift){ st.rot=0; st.lift=0; st.card.style.removeProperty("--rot"); st.card.style.removeProperty("--lift"); } return; }
    alive = true;
    for(let f=0; f<frames; f++){
      const h = 1/60;
      st.rv += (60*(st.rotT-st.rot) - 4.5*st.rv)*h; st.rot += st.rv*h;            // badge swing
      st.liv += (220*((st.on?-3:0)-st.lift) - 22*st.liv)*h; st.lift += st.liv*h;
      if(st.intro) introStep(st);
      if(st.ps.length) stepFluid(st);
      st.mvx *= .85; st.mvy *= .85;
    }
    st.card.style.setProperty("--rot", st.rot.toFixed(3)+"deg"); st.card.style.setProperty("--lift", st.lift.toFixed(2)+"px");
    drawLiquid(st); drawSnake(st);
  });
  liqRaf = alive ? requestAnimationFrame(liqStep) : 0; if(!alive){ liqLast = 0; liqAcc = 0; }
}
function wake(){ if(!liqRaf) liqRaf = requestAnimationFrame(liqStep); }

export function wireLiquids(){
  document.body.classList.add("bg-markfull");   // default background: brandmark at full card height
  document.addEventListener("pointerover",e=>{
    if(reduce) return;
    const c = (e.target as Element).closest(".card"); if(!c || c.contains(e.relatedTarget as Node)) return;
    const st = liquids.get(c); if(!st) return;
    const r = c.getBoundingClientRect(), fromLeft = e.clientX < r.left + r.width/2;
    st.on = true; st.floor = true; if(st.ps.length < 40 && !st.intro) startIntro(st);
    st.rv += fromLeft ? 16 : -16; st.lastX = e.clientX; st.lastY = e.clientY; st.lastT = performance.now(); wake();
  });
  document.addEventListener("pointerout",e=>{
    const c = (e.target as Element).closest(".card"); if(!c || c.contains(e.relatedTarget as Node)) return;
    const st = liquids.get(c); if(!st) return; st.on = false; st.floor = false; st.intro = null; st.sctx.clearRect(0,0,st.w,st.h); st.rotT = 0; st.rv -= st.rot*3; st.mx = st.my = -999; wake();
  });
  document.addEventListener("pointermove",e=>{
    if(reduce) return; const c = (e.target as Element).closest(".card"); const st = c && liquids.get(c); if(!st) return;
    const r = c.getBoundingClientRect(), now = performance.now();
    st.rotT = ((e.clientX - r.left)/r.width - .5) * 5;
    // cursor position inside the (rotated) card, close enough for a small tilt
    st.mx = (e.clientX - r.left) * st.w / r.width; st.my = (e.clientY - r.top) * st.h / r.height;
    if(st.lastX!==null && now>st.lastT){ const k = 16/(now-st.lastT);           // px per frame
      st.mvx = Math.max(-12, Math.min(12, (e.clientX-st.lastX)*k)); st.mvy = Math.max(-12, Math.min(12, (e.clientY-st.lastY)*k));
      st.rv += Math.max(-3, Math.min(3, (e.clientX-st.lastX)/(now-st.lastT)))*3; wake(); }
    st.lastX = e.clientX; st.lastY = e.clientY; st.lastT = now;
  });
  addEventListener("resize",()=>{ if(liquids.size) sizeLiquids(); });
}
