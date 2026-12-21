// aiXplain's Studio launch figures.
import { LOVE_LETTER } from "../content/aixplain";
import { reduce } from "../dom";
import { igCar, igImg } from "./social";

/* the Studio launch, split into three figures that sit in other chapters (Ceren, Dec 16) */
const LAUNCH_L = "assets/aix/launch/";
export const LAUNCH_FIGS = {
  letter: ()=>{ const L = LAUNCH_L; return `<figure class="cs-fig"><div class="cs-stage lv-stage"><div class="lv-row">${igImg(L+"letter.jpg","The love letter: Dear Agent Builder")}<div class="lv-side">${igImg(L+"poem-light.jpg","A Valentine's poem")}${igCar([2,3,4,5,6,7].map(n=>`${L}car-${n}.jpg`),"What makes aiXplain Studio different")}</div></div></div>
      <figcaption>The Studio launch: a love letter to agent builders, with the Valentine's poem and the launch carousel beside it.</figcaption>
      <details class="cs-letter"><summary>Read the love letter</summary><div>${LOVE_LETTER}</div></details></figure>`; },
  ph: ()=>{ const L = LAUNCH_L;
    const ph = Array.from({length:6},(_,i)=>`${L}ph-${i+1}.jpg`);
    const phAlt = ["An agent schema with its integrations","Design autonomous agents","Discover models","Connect assets","Validate agent runs","Analyze performance"];
    return `<figure class="cs-fig"><div class="cs-ph">
      <header><img src="${L}ph-avatar.gif" alt="Studio's animated avatar: the X cycling through the eight colors"><div><b>aiXplain Studio</b><span>Build AI agents from intent, not flowcharts</span></div></header>
      <p class="cs-ph-cats">AI Infrastructure Tools · AI Workflow Automation · No-Code AI Agent Builder</p>
      <div class="cs-ph-gal"><div class="cs-ph-track" tabindex="0" aria-label="Product Hunt gallery, 6 images">${ph.map((s,i)=>`<img src="${s}" alt="${phAlt[i]}" loading="lazy">`).join("")}</div>
        <button class="ig-nav ig-p" aria-label="Previous image">‹</button><button class="ig-nav ig-n" aria-label="Next image">›</button></div>
      <div class="cs-ph-dots" aria-hidden="true">${ph.map((_,i)=>`<i class="${i?"":"on"}"></i>`).join("")}</div></div>
      <figcaption>Studio on Product Hunt. In the gallery, the brand colors label agents, models, tasks, integrations and tools.</figcaption></figure>`; },
  site: ()=>{ const L = LAUNCH_L; return `<figure class="cs-fig"><div class="cs-browser"><div class="cs-bar-top" aria-hidden="true"><i></i><i></i><i></i><span>studio.aixplain.com</span></div>
      <div class="cs-vidbox"><video class="cs-vid" src="${L}landing.mp4" poster="${L}landing-poster.jpg" muted loop playsinline preload="metadata" ${reduce?"":"autoplay"} aria-label="Screen recording of the Studio landing page: the feature tabs play from Design to Monitor"></video></div></div>
      <figcaption>The Studio landing page as it ran, its tabs playing through Design, Browse, Connect, Govern, Deploy and Monitor.</figcaption></figure>`; }
};
export function launchHTML(){ return `<div class="cs-figs">${LAUNCH_FIGS.letter()}${LAUNCH_FIGS.ph()}${LAUNCH_FIGS.site()}</div>`; }
