// Starts the site. The page markup is in index.html, the content in src/content, the look in src/styles.

// Styles. The order matters: a later file can override an earlier one. Don't reorder.
import "./styles/layout.css";
import "./styles/nav.css";
import "./styles/footer.css";
import "./styles/home.css";
import "./styles/work.css";
import "./styles/story.css";
import "./styles/colour-type.css";
import "./styles/marks.css";
import "./styles/social.css";
import "./styles/gallery.css";
import "./styles/home-grid.css";
import "./styles/figures.css";
import "./styles/mobile.css";

import { wireLiquids } from "./home/liquids";
import { centreLogos } from "./home/logos";
import { fitPill, onScroll, wireNav } from "./nav";
import { route } from "./router";
import { watchLabels } from "./story/motion";

// Listeners, in the order the page has always added them.
watchLabels();
wireNav();
wireLiquids();
addEventListener("resize", centreLogos);
addEventListener("scroll", onScroll, {passive:true});
addEventListener("hashchange",route);

addEventListener("resize", fitPill);
(document.fonts?document.fonts.ready:Promise.resolve()).then(fitPill);
route();
