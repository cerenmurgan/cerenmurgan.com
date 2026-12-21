// Which page is shown: Home or a work.
import { byId } from "./content/brands";
import { renderHome } from "./home/home";
import { closeMenu, jumpTo, onScroll, setNav } from "./nav";
import { lightLabels, startBK, startBrowsers, startFades, wireCarousels } from "./story/motion";
import { renderStory } from "./story/render";

function renderBrand(id, sec){
  const b = byId[id];
  document.body.classList.add("on-brand");
  document.title = (id==="aixplain" ? "aiXplain" : b.name) + " | Ceren Murgan";
  renderStory(b); wireCarousels(); startBrowsers(); startFades(); startBK(); lightLabels();
  setNav(b);
  const target = sec && document.getElementById(sec);
  if(target){ requestAnimationFrame(()=>{ target.scrollIntoView({behavior:"instant"}); onScroll(); }); }
  else scrollTo({top:0,behavior:"instant"});
}

let lastPage = null;
export function route(){
  closeMenu();
  const [id, sec] = location.hash.slice(1).split("/");
  if(!byId[id]){ lastPage = null; renderHome(); return; }
  if(lastPage === id && sec){ jumpTo(sec); return; }
  lastPage = id; renderBrand(id, sec);
}
