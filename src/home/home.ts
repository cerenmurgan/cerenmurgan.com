// Home: the grid of work cards and the featured showcase.
import { GO4_LOGO } from "../content/artwork";
import { WORKS } from "../content/works";
import { app, reduce } from "../dom";
import { fitMedia } from "../media";
import { io, setNav } from "../nav";

const stripHTML = (b,cls) => `<div class="${cls}" aria-hidden="true">${b.strip.map(c=>`<i style="background:${c}"></i>`).join("")}</div>`;
/* row sizes after the featured work: 2, 3, 2, 3 ... */
function workSizes(n){ const out=[1]; let k=0; while(out.length<n){ const per = k%2 ? 3 : 2; for(let j=0;j<per && out.length<n;j++) out.push(per); k++; } return out; }

/* one card component for Home and for the 'Next work' link at the end of every work */
export function workCard(w,size){
    const visual = size===1 && w.visual ? `<div class="wvisual${w.visual.slides?" wshow":""}" style="--pbg:${w.visual.bg}" aria-hidden="true">${(w.visual.slides||[]).map((src,i)=>
      i ? `<img data-src="${src}" alt="">` : `<img class="on" src="${src}" alt="" fetchpriority="high">`).join("")}</div>` : "";
    const inner = `<div class="wgrid">
      <div class="wlogo">${w.id==="go4" && typeof GO4_LOGO!=="undefined"
        ? `<svg viewBox="430 1165 3200 1671" aria-hidden="true" style="--lw:${(w.lw*100).toFixed(0)}%"><path d="${GO4_LOGO.g}" fill="#fff" fill-rule="evenodd"/><path d="${GO4_LOGO.o}" fill="#fff" fill-rule="evenodd"/><path d="${GO4_LOGO.four}" fill="#fff"/></svg>`
        : `<img class="${w.white?"":"force-white"}" src="${w.logo}" alt="" style="--lw:${(w.lw*100).toFixed(0)}%">`}</div>${visual}
      <div class="wband"><div class="wb-ex">${w.explain}</div><div class="wb-in" aria-hidden="true"><span>${w.info}</span><span>${w.years}</span></div></div></div>`;
    const label = `${w.name}: ${w.explain}. ${w.info}${w.years?", "+w.years:""}`;
    return w.page===false ? `<div class="wcard" style="--bg:${w.bg}" role="img" aria-label="${label}">${inner}</div>` : `<a class="wcard" style="--bg:${w.bg}" href="#${w.id}" aria-label="${label}">${inner}</a>`;
  }

export function renderHome(){
  document.body.classList.remove("on-brand");
  document.title = "Ceren Murgan | Brand designer";
  const demo = +new URLSearchParams(location.search).get("works") || 0;     // ?works=6 shows the layout with more works
  let list = WORKS.filter(w=>!w.demo);
  if(demo > list.length){ const extra = WORKS.filter(w=>w.demo); while(list.length < demo) list = list.concat(extra.map(w=>({...w}))); list = list.slice(0, demo); }
  const sizes = workSizes(list.length);
  app.innerHTML = `<section class="home" aria-labelledby="home-h">
    <div class="intro"><h1 id="home-h">I design brands that scale.</h1><p>I'm <span title="Ceren Murgan">Ceren</span>, a brand designer in San Francisco. I give companies a brand built as a system, so it gets clearer as they grow instead of noisier. Every team ships faster, and everything they ship feels like one company.</p></div>
    <ul class="works" role="list">${list.map((w,k)=>`<li class="w-${sizes[k]}">${workCard(w,sizes[k])}</li>`).join("")}</ul>
  </section>`;
  fitMedia();
  setNav(null);
  if(io) io.disconnect();
  startShowcase();
}

/* Featured showcase (Ceren, Dec 15): six composed slides, alternating dark and white, each held 1.5s, then the next pushes in (0.55s)
   from below. No controls. Desktop only (the phone card has no visual), only while on screen, still under reduced motion. */
function startShowcase(){
  const box = app.querySelector(".wshow"); if(!box || reduce || !matchMedia("(min-width:561px)").matches) return;
  const imgs = [...box.querySelectorAll("img")]; imgs.forEach(im=>{ if(im.dataset.src){ im.src = im.dataset.src; im.removeAttribute("data-src"); } });
  const HOLD = 1500, MOVE = 550; let i = 0, vis = false, t = null;
  const step = ()=>{
    if(!document.body.contains(box)){ clearTimeout(t); return; }
    if(!vis || document.hidden){ t = setTimeout(step, 400); return; }
    const cur = imgs[i], nxt = imgs[i = (i+1) % imgs.length];
    cur.classList.replace("on","out"); nxt.classList.add("on");
    setTimeout(()=>{ cur.classList.add("reset"); cur.classList.remove("out"); void cur.offsetWidth; cur.classList.remove("reset"); }, MOVE + 50);
    t = setTimeout(step, HOLD + MOVE);
  };
  new IntersectionObserver(es=>{ vis = es[0].isIntersecting; },{threshold:.4}).observe(box);
  t = setTimeout(step, HOLD);
}
