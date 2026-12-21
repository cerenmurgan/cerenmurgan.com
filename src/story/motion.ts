// What moves on a work page: browser mockups, carousels, fades, headline lighting, Black Kite's grade ring.
import { AG_SYMS, BK_GRADE } from "../content/artwork";
import { app, reduce } from "../dom";
import { pauseBtn } from "./social";
import { LSYMS, SOC_PRODS, SYMS } from "./symbols";

/* the browser mockup (SecFusion, Dec 15): a visit to the site, played like a screen recording. Each page holds at the top,
   scrolls to its end at an even reading pace, then the next page fades in and the tab label changes. No controls; only while on screen;
   reduced motion shows the home page, still. */
export function startBrowsers(){
  app.querySelectorAll(".g-browser,.g-laptop").forEach(br=>{
    const view = br.querySelector(".gb-view"), imgs = [...view.querySelectorAll("img")], label = br.querySelector<HTMLElement>(".gb-page"), nav = view.querySelector<HTMLElement>(".gb-nav");
    if(reduce || imgs.length < 2) return;
    let vis = false; new IntersectionObserver(es=>{ vis = es[0].isIntersecting; },{threshold:.35}).observe(br);
    const wait = ms=>new Promise(r=>setTimeout(r,ms));
    const ready = im=>im.complete && im.naturalWidth ? Promise.resolve() : new Promise(r=>{ im.loading="eager"; im.addEventListener("load",r,{once:true}); im.addEventListener("error",r,{once:true}); });
    (async()=>{
      let i = 0;
      while(document.body.contains(br)){
        if(!vis || document.hidden){ await wait(400); continue; }
        const im = imgs[i]; await ready(im);
        const travel = Math.max(0, im.getBoundingClientRect().height - view.clientHeight);
        await wait(900);
        if(travel > 0){
          const a = im.animate([{transform:"translateY(0)"},{transform:`translateY(${-travel}px)`}],{duration:Math.max(1400, travel/0.36), easing:"cubic-bezier(.45,0,.25,1)", fill:"forwards"});
          await a.finished.catch(()=>{});
          await wait(700);
        } else await wait(1400);
        const nx = imgs[(i+1) % imgs.length]; await ready(nx);
        nx.getAnimations().forEach(x=>x.cancel()); nx.style.transform = "translateY(0)";
        im.classList.remove("on"); if(label) label.style.opacity = "0";          // like following a link: the page clears, then the next one loads in
        await wait(260); if(label){ label.textContent = nx.dataset.label; label.style.opacity = "1"; }
        if(nav) nav.style.backgroundImage = `url('${nx.getAttribute("src")}')`;   // the same bar, with the new page's item active
        nx.classList.add("on"); await wait(300);
        im.getAnimations().forEach(x=>x.cancel()); im.style.transform = "";
        i = (i+1) % imgs.length;
      }
    })();
  });
}
export function wireCarousels(){
  const steps=[];   /* Ceren (Dec 16): every carousel moves on one shared beat, all at the same moment */
  document.querySelectorAll(".ig-car").forEach(car=>{
    const tr = car.querySelector(".ig-track"), dots=[...car.closest(".ig").querySelectorAll(".ig-dots i")], n = tr.children.length;
    const go = d=>tr.scrollBy({left:d*tr.clientWidth, behavior:reduce?"auto":"smooth"});
    /* a slide every 1.2s while on screen, back to the first after the last; all carousels step together */
    if(!reduce){ let vis=false;
      new IntersectionObserver(es=>{ vis=es[0].isIntersecting; },{threshold:.3}).observe(car);
      steps.push({car, step:()=>{ if(!vis) return;
        const k=Math.round(tr.scrollLeft/tr.clientWidth); if(k>=n-1) tr.scrollTo({left:0,behavior:"instant"}); else go(1); }}); }
    tr.addEventListener("scroll",()=>{ const k=Math.round(tr.scrollLeft/tr.clientWidth); dots.forEach((d,j)=>d.classList.toggle("on",j===k)); },{passive:true});
  });
  document.querySelectorAll<HTMLElement>(".lv-row").forEach(row=>{
    const [l,p] = row.querySelectorAll<HTMLImageElement>(".ig-media img"), c = row.querySelector<HTMLImageElement>(".ig-track img"), ims = [l,p,c];
    if(!ims.every(Boolean)) return;
    const set = ()=>{ if(!ims.every(im=>im.complete && im.naturalWidth)) return; const r = im=>im.naturalHeight/im.naturalWidth;
      row.style.setProperty("--rl",String(r(l))); row.style.setProperty("--rp",String(r(p))); row.style.setProperty("--rc",String(r(c))); row.classList.add("fit"); };
    ims.forEach(im=>{ if(!(im.complete && im.naturalWidth)){ im.loading="eager"; im.addEventListener("load",set,{once:true}); } });
    set();
  });
  if(steps.length){ const t=setInterval(()=>{ if(!steps.some(s=>document.body.contains(s.car))){ clearInterval(t); return; } if(document.hidden) return; steps.forEach(s=>s.step()); }, 1200); }
  document.querySelectorAll(".cs-ph").forEach(g=>{
    const tr=g.querySelector(".cs-ph-track"), dots=[...g.querySelectorAll(".cs-ph-dots i")], step=()=>tr.children[0].getBoundingClientRect().width+12;
    g.querySelector(".ig-p").addEventListener("click",()=>tr.scrollBy({left:-step(),behavior:reduce?"auto":"smooth"}));
    g.querySelector(".ig-n").addEventListener("click",()=>tr.scrollBy({left:step(),behavior:reduce?"auto":"smooth"}));
    tr.addEventListener("scroll",()=>{ const max=tr.scrollWidth-tr.clientWidth; const k=max<=0?0:Math.round(tr.scrollLeft/max*(dots.length-1)); dots.forEach((d,j)=>d.classList.toggle("on",j===k)); },{passive:true});
  });
  document.querySelectorAll<HTMLVideoElement>(".cs-vid").forEach(v=>{
    v.muted=true; let paused=reduce;
    pauseBtn(v.parentElement, "video", ()=>paused, x=>{ paused=x; x ? v.pause() : v.play().catch(()=>{}); });
    new IntersectionObserver(es=>{ if(es[0].isIntersecting && !paused) v.play().catch(()=>{}); else v.pause(); },{threshold:.2}).observe(v);
  });
  document.querySelectorAll(".cs-loop").forEach(lp=>{
    const imgs=[...lp.querySelectorAll("img")], D=1300;
    let i=0, vis=false, t=null;
    let paused=reduce;
    const show=k=>{ imgs.forEach(m=>m.classList.remove("was")); imgs[i].classList.remove("on"); imgs[i].classList.add("was"); i=k; imgs[i].classList.add("on"); };
    const tick=()=>{ if(!document.body.contains(lp)){ clearInterval(t); return; } if(vis&&!paused&&!document.hidden) show((i+1)%imgs.length); };
    lp.addEventListener("click",e=>{ if((e.target as Element).closest(".pause")) return; show((i+1)%imgs.length); });
    pauseBtn(lp.parentElement, "thumbnails", ()=>paused, v=>{ paused=v; });
    t=setInterval(tick,D);
    new IntersectionObserver(es=>{ vis=es[0].isIntersecting; }).observe(lp);
  });
  document.querySelectorAll(".so-anim.prods").forEach(cy=>{
    const els=[...cy.querySelectorAll(".so-s")], name=cy.querySelector(".cs-cyc-name"), tag=cy.querySelector(".cs-cyc-tag"), D=2400;
    let i=0, vis=false, t=null;
    const show = k=>{ const old=els[i]; old.classList.remove("on"); old.classList.add("off"); setTimeout(()=>old.classList.remove("off"),450);
      i=k; els[i].classList.add("on"); name.textContent=SOC_PRODS[i].name; tag.textContent=SOC_PRODS[i].full; };
    cy.addEventListener("click",()=>show((i+1)%els.length));
    if(reduce) return;
    new IntersectionObserver(es=>{ vis=es[0].isIntersecting; }).observe(cy);
    t=setInterval(()=>{ if(!document.body.contains(cy)){ clearInterval(t); return; } if(vis && !document.hidden) show((i+1)%els.length); }, D);
  });
  /* phones: every page scrolls at the same fixed speed (300px a second), holds briefly at the top, and scrolls back up 10x faster */
  /* in step: all start together; a phone that reaches its bottom waits there until the longest page is done, then all go back up */
  document.querySelectorAll(".g-phones").forEach(grp=>{
    const ims=[...grp.querySelectorAll<HTMLImageElement>(".g-phone img")];
    const set=()=>{ ims.forEach(im=>im.getAnimations().forEach(a=>a.cancel()));
      if(reduce || !ims.every(im=>im.complete && im.naturalWidth)) return;
      const tr=ims.map(im=>Math.max(0, im.getBoundingClientRect().height - im.parentElement.clientHeight));
      const hold=500, maxDown=Math.max(...tr)/300*1000, maxBack=maxDown/10, total=hold+maxDown+maxBack;
      if(!maxDown) return;
      ims.forEach((im,k)=>{ const t=tr[k]; if(!t) return; const down=t/300*1000, back=down/10, y=`translateY(${-t}px)`;
        im.animate([{transform:"translateY(0)",offset:0},{transform:"translateY(0)",offset:hold/total},{transform:y,offset:(hold+down)/total},{transform:y,offset:(hold+maxDown)/total},{transform:"translateY(0)",offset:(hold+maxDown+back)/total},{transform:"translateY(0)",offset:1}],
          {duration:total,iterations:Infinity,easing:"linear"}); }); };
    ims.forEach(im=>{ if(!(im.complete && im.naturalWidth)){ im.loading="eager"; im.addEventListener("load",set,{once:true}); } });
    set(); addEventListener("resize",set);
  });
  document.querySelectorAll(".ag-anim.syms").forEach(cy=>{
    const els=[...cy.querySelectorAll(".ag-s")], name=cy.querySelector(".cs-cyc-name"), tag=cy.querySelector(".cs-cyc-tag"), D=2600;
    let i=0, vis=false, t=null;
    const show = k=>{ const old=els[i]; old.classList.remove("on"); old.classList.add("off"); setTimeout(()=>old.classList.remove("off"),700);
      i=k; els[i].classList.add("on"); name.textContent=AG_SYMS[i].name; tag.textContent=AG_SYMS[i].full; };
    cy.addEventListener("click",()=>show((i+1)%els.length));
    if(reduce) return;
    new IntersectionObserver(es=>{ vis=es[0].isIntersecting; }).observe(cy);
    t=setInterval(()=>{ if(!document.body.contains(cy)){ clearInterval(t); return; } if(vis && !document.hidden) show((i+1)%els.length); }, D);
  });
  document.querySelectorAll(".cs-cycler").forEach((cy,ci)=>{
    const isNew=cy.classList.contains("new"), list=isNew?SYMS:LSYMS, els=[...cy.querySelectorAll(isNew?".cs-sym":".cs-lsym")], name=cy.querySelector(".cs-cyc-name");
    let i=0, vis=false, t=null, paused=reduce; const D=2600;
    const show = k=>{ if(k===i) return; const old=els[i]; old.classList.remove("on"); old.classList.add("off"); setTimeout(()=>old.classList.remove("off"),900);
      i=k; els[i].classList.add("on"); name.textContent=list[i][0] as string; };
    const tick = ()=>{ if(!document.body.contains(cy)){ clearInterval(t); return; } if(vis && !paused && !document.hidden) show((i+1)%els.length); };
    cy.addEventListener("click",e=>{ if((e.target as Element).closest(".pause")) return; show((i+1)%els.length); });
    pauseBtn(cy, isNew?"new symbols":"legacy symbols", ()=>paused, v=>{ paused=v; });
    new IntersectionObserver(es=>{ vis=es[0].isIntersecting; }).observe(cy);
    setTimeout(()=>{ t=setInterval(tick,D); }, ci%2 ? D/2 : 0);
  });
}

/* document bundles: each shows its pages in turn, a 1s crossfade every 3s, the bundles a little out of step */
export function startFades(){
  if(reduce) return;
  app.querySelectorAll(".g-fade").forEach((box,k)=>{
    const imgs = [...box.children]; if(imgs.length < 2) return; let i = 0;
    setTimeout(()=>{ const t = setInterval(()=>{
      if(!document.body.contains(box)){ clearInterval(t); return; }
      if(document.hidden) return;
      imgs[i].classList.remove("on"); i = (i+1) % imgs.length; imgs[i].classList.add("on");
    }, 3000); }, k*300);
  });
}

/* headlines come up to full when they pass the line 25% up from the bottom of the viewport, and dim again below it.
   A scroll check, not an IntersectionObserver: inside an embedded (cross-origin) frame the observer ignores rootMargin. */
export function lightLabels(){
  const line = innerHeight * .875;   /* 12.5% up from the bottom of the screen */
  app.querySelectorAll(".cs-ch .cs-title").forEach(t=>t.classList.toggle("lit", t.getBoundingClientRect().top < line));
}
let labelTick = 0;
const lightSoon = ()=>{ if(!labelTick) labelTick = requestAnimationFrame(()=>{ labelTick = 0; lightLabels(); }); };

export function watchLabels(){
  addEventListener("scroll", lightSoon, {passive:true});
  addEventListener("resize", lightSoon);
}

/* Black Kite's grade ring, rebuilt from the website's C+ animation: the arc's trailing end (T) and length (L) per frame at 60fps were
   measured from the original; the pattern runs at full size for its first 34 degrees and the rest is packed in, unpacking as the arc grows */
export function startBK(){
  document.querySelectorAll(".bk-anim.grade").forEach(tile=>{
    const g=tile.querySelector<SVGGElement>(".bk-ring"), C={g:"#208541",l:"#73AE42",y:"#FBB415",r:"#D14527",d:"#800F15"}, R1=204, R2=262;
    const seg=[]; let p=0; (BK_GRADE.seg as [string, number][]).forEach(([c,w])=>{ seg.push([c,p,p+w]); p+=w; });
    const pt=(r,a)=>{ const t=a*Math.PI/180; return (r*Math.sin(t)).toFixed(2)+" "+(-r*Math.cos(t)).toFixed(2); };
    const arc=(a0,a1)=>{ const big=(a1-a0)>180?1:0; return `M${pt(R2,a0)}A${R2} ${R2} 0 ${big} 1 ${pt(R2,a1)}L${pt(R1,a1)}A${R1} ${R1} 0 ${big} 0 ${pt(R1,a0)}Z`; };
    const paths=seg.map(([c])=>{ const e=document.createElementNS("http://www.w3.org/2000/svg","path"); e.setAttribute("fill",C[c]); g.appendChild(e); return e; });
    const N=BK_GRADE.T.length, CYC=4.2, D=2.05, T0=BK_GRADE.T[0], T1=BK_GRADE.T[N-1];
    /* one continuous curve instead of the measured frames (the recording had hitches): a gentle start, a smooth middle, a soft stop */
    const ease=u=>{ const io=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2; return .3*(1-Math.pow(1-u,3))+.7*io; };
    const draw=(T,L)=>{ const c=Math.max(0,Math.min(1,(L-34)/326)), a=c<1?(L-360*c)/(1-c):360;
      const s=q=> q<a ? Math.min(q,L) : a+(q-a)*c;
      seg.forEach(([k,p0,p1],i)=>{ const s0=s(p0), s1=s(p1); if(s1-s0<.05){ paths[i].setAttribute("d",""); return; }
        paths[i].setAttribute("d",arc(T-s1-.15,T-s0+.15)); }); };
    const at=t=>{ const e=ease(Math.min(1,t/D));
      draw(T0+(T1-T0)*e, 360*e); g.style.opacity = String(t<3.4?1:Math.max(0,1-(t-3.4)/.35)); };
    if(reduce){ draw(BK_GRADE.T[N-1],360); return; }
    let vis=false, t0=null, raf=0;
    const loop=now=>{ if(!document.body.contains(tile)) return; if(t0===null) t0=now; at(((now-t0)/1000)%CYC); raf=requestAnimationFrame(loop); };
    new IntersectionObserver(es=>{ vis=es[0].isIntersecting; if(vis&&!raf){ t0=null; raf=requestAnimationFrame(loop); } else if(!vis&&raf){ cancelAnimationFrame(raf); raf=0; } }).observe(tile);
    at(0);
  });
}
