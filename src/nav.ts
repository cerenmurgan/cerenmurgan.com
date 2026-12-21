// The nav pill and its section list.
import { MANIFEST } from "./content/brands";
import { pill, reduce, secMenu, wSec, wSep, wWork } from "./dom";

export let currentSection = -1, navBrand = null, io = null;

/* The nav pill: circle on Home, "Work" on a work page, "Work / Section" once the reader is past the work's header. */
export function fitPill(){
  if(!navBrand){ pill.style.width = "48px"; return; }
  const sec = currentSection >= 0 ? wSep.offsetWidth + wSec.offsetWidth : 0;
  pill.style.width = Math.ceil(48 + 2 + wWork.offsetWidth + sec + 18) + "px";
}
function secState(on){ wSec.tabIndex = on ? 0 : -1; on ? wSec.removeAttribute("aria-hidden") : wSec.setAttribute("aria-hidden","true"); }
export function setNav(b){
  closeMenu(); navBrand = b; currentSection = -1; secState(false);
  pill.classList.toggle("has-work", !!b); pill.classList.remove("has-sec");
  if(b){ wWork.textContent = b.name; wWork.href = "#" + b.id; wWork.setAttribute("aria-current","page"); wWork.tabIndex = 0; }
  else { wWork.removeAttribute("aria-current"); wWork.tabIndex = -1; }
  fitPill();
}
let swapT;
function setSection(k){
  if(!navBrand || k===currentSection) return;
  const was = currentSection; currentSection = k; closeMenu();
  const label = k >= 0 ? MANIFEST[navBrand.id][k].name : "";
  const txt = wSec.querySelector("span");
  const name = ()=>{ txt.textContent = label; wSec.setAttribute("aria-label", "Section: " + label + ". Show all sections"); };
  clearTimeout(swapT);
  if(k < 0){ pill.classList.remove("has-sec"); secState(false); fitPill(); return; }
  secState(true);
  if(was < 0 || reduce){ name(); pill.classList.add("has-sec"); wSec.classList.remove("swap"); fitPill(); return; }
  wSec.classList.add("swap");                       // old name fades down, the pill resizes, the new name rises in
  swapT = setTimeout(()=>{ name(); fitPill(); requestAnimationFrame(()=>wSec.classList.remove("swap")); }, 160);
}
/* section list: a disclosure (button + list of links), placed right after the pill in the DOM */
export function closeMenu(){ secMenu.hidden = true; wSec.setAttribute("aria-expanded","false"); }
function openMenu(){
  if(!navBrand) return;
  if(!secMenu.hidden){ closeMenu(); return }
  const list = MANIFEST[navBrand.id];
  secMenu.innerHTML = `<ul>${list.map((s,k)=>`<li><a href="#${navBrand.id}/${s.slug}" data-sec="${s.slug}" ${k===currentSection?'aria-current="location"':""}>${s.name}</a></li>`).join("")}</ul>`;
  const r = wSec.getBoundingClientRect(), wr = pill.parentElement.getBoundingClientRect();
  secMenu.style.left = Math.max(0, Math.min(r.left - wr.left - 10, innerWidth - 200 - wr.left)) + "px";
  secMenu.hidden = false; wSec.setAttribute("aria-expanded","true");
  (secMenu.querySelector<HTMLElement>('[aria-current]') || secMenu.querySelector("a")).focus();
}
export function jumpTo(slug){
  const el = document.getElementById(slug); if(!el) return;
  history.replaceState(null, "", "#" + navBrand.id + "/" + slug);
  el.scrollIntoView({behavior:reduce?"auto":"smooth"});
  const h = el.querySelector("h2"); if(h) h.focus({preventScroll:true});
}

export function wireNav(){
  document.addEventListener("click",e=>{
    if((e.target as Element).closest("#wSec")){ openMenu(); return }
    if((e.target as Element).closest("#wWork")){ e.preventDefault(); closeMenu(); history.replaceState(null,"","#"+navBrand.id); scrollTo({top:0,behavior:reduce?"auto":"smooth"}); return }
    const t = (e.target as Element).closest<HTMLElement>("[data-sec]");
    if(t){ e.preventDefault(); closeMenu(); jumpTo(t.dataset.sec); return }
    if(!(e.target as Element).closest("#secMenu")) closeMenu();
  });
  document.addEventListener("keydown",e=>{ if(e.key==="Escape" && !secMenu.hidden){ closeMenu(); wSec.focus(); } });
}
export function onScroll(){
  document.body.classList.toggle("scrolled", scrollY > 8);
  const b = navBrand; if(!b) return;
  // the section shows once its top passes just under the pill; above the first section (the work's header) only the work's name shows
  let k = -1; document.querySelectorAll<HTMLElement>(".sec").forEach(sec=>{ if(sec.getBoundingClientRect().top < 112) k = +sec.dataset.k; });
  if(k >= 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4) k = MANIFEST[b.id].length-1;
  setSection(k);
}
