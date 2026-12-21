// Social chapters: Instagram frames, blog and slide walls, document walls, guidelines.

/* Ceren (Dec 5): no pause buttons. The site is for looking, not for using. Motion stops under prefers-reduced-motion,
   loops only run while on screen, and a click still steps a cycler forward. The function stays so the call sites read clearly. */
export function pauseBtn(host, what, get, set){
  return;
  const b = document.createElement("button"); b.className = "pause"; b.type = "button";
  const draw = ()=>{ const p = get(); b.setAttribute("aria-label", (p?"Play ":"Pause ") + what); b.innerHTML = p
    ? '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 2.2v7.6L9.8 6z" fill="currentColor"/></svg>'
    : '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="3" y="2.5" width="2" height="7" rx=".6" fill="currentColor"/><rect x="7" y="2.5" width="2" height="7" rx=".6" fill="currentColor"/></svg>'; };
  b.addEventListener("click",e=>{ e.stopPropagation(); set(!get()); draw(); });
  draw(); if(getComputedStyle(host).position==="static") host.style.position = "relative"; host.appendChild(b);
}
const ICON = {
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-9-9.3C2 7.4 4.2 4.5 7.3 4.5c2 0 3.6 1.1 4.7 2.8 1.1-1.7 2.7-2.8 4.7-2.8 3.1 0 5.3 2.9 4.3 6.2C19.5 15.4 12 20 12 20z"/></svg>',
  comment:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M20.5 11.5a8.5 8.5 0 1 1-4-7.2 8.5 8.5 0 0 1 4 7.2zM20.5 20.5l-2.6-3.3"/></svg>',
  send:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M21 3L3 10.5l7 2.5 2.5 7L21 3zM10 13l11-10"/></svg>',
  save:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6 3.5h12v17l-6-4.5-6 4.5z"/></svg>',
  reply:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 11a7 7 0 0 1 7-7h2a7 7 0 0 1 0 14h-1l-5 3v-4a7 7 0 0 1-3-6z"/></svg>',
  repost:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4L4 7l3 3M4 7h11a4 4 0 0 1 4 4v1M17 20l3-3-3-3M20 17H9a4 4 0 0 1-4-4v-1"/></svg>',
  views:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 20V12M10 20V5M15 20v-6M20 20V9"/></svg>'
};
function ig(media,dots=""){
  /* a generic social post (Ceren, Dec 4): reads as shared on social media without being any one platform */
  return `<article class="ig"><header><img src="assets/aix/social/avatar.png" alt=""><b>aiXplain</b></header>
    ${media}<div class="ig-acts" aria-hidden="true">${dots}${ICON.heart}${ICON.comment}${ICON.send}</div></article>`;
}
export const igImg = (src,alt)=>ig(`<div class="ig-media"><img src="${src}" alt="${alt}" loading="lazy"></div>`);
export function igCar(srcs,label){
  return ig(`<div class="ig-car"><div class="ig-track" tabindex="0" aria-label="${label}, ${srcs.length} slides">${srcs.map((s,i)=>`<img src="${s}" alt="${label}, slide ${i+1} of ${srcs.length}" loading="lazy">`).join("")}</div>
    </div>`);   /* Ceren (Dec 16): no arrows, no dots; the slides play by themselves */
}
const BLOGS = [
  ["Embodied and aiXplain Partner to Revolutionize Child Education with Advanced AI","January 9, 2024","5 min read","AI for Child Education, with Embodied"],
  ["Evolving Art: How Visual LLMs Are Autonomously Guiding Generative AI","April 28, 2025","11 min read","Evolving Art with Visual LLMs"],
  ["How to Automate Unit Tests and Documentation with AI Agents","November 13, 2024","24 min read","Automating Unit Tests with AI Agents"],
  ["A New Paradigm: AI Agents for Scientific Discoveries in Quantitative Finance","April 21, 2025","20 min read","AI Agents for Quantitative Finance"],
  ["How AI Agents Are Revolutionizing Scientific and Enterprise Innovation?","April 14, 2025","15 min read","AI Agents in Science and Enterprise"],
  ["The AI Advantage: How Smart Companies Are Outpacing the Competition","September 8, 2023","30 min read","The AI Advantage for Smart Companies"],
  ["The Rise of Enterprise AI: Transforming Industries and Fueling Their Growth","September 15, 2023","27 min read","The Rise of Enterprise AI"],
  ["10 Things You Did Not Know About the ACL Conference","June 10, 2022","12 min read","10 Things About the ACL Conference"]];
const YT = [["01-sample","How to Use Discover"],["02-sample","Corpus Publishing"],["03-sample","How to Build a Game with ChatGPT and Godot"],["course","aiXpert Training Course: Platform, Design overview"],["demo-tag","Demo: How to Create Agents"],["demo-with-photo","Use AI models in your Swift application"],["podcast","aiXplain'd podcast: AI, startups, and corporate innovation"],["anniversary-01","5 Years, 5 Milestones"],["assets/aix/v3/yt-agentoclock.jpg","Agent O'Clock: aiXplain's Agentic Framework"]];
function wallCols(){
  const card = (img,t,full,meta,j?)=>`<article class="cs-wcard"${j==null?' aria-hidden="true"':` style="--o:${j}"`}><img src="${img}" alt="" loading="lazy"></article>`;
  const post = j=>{ const [t,d,r,sh]=BLOGS[j]; return card(`assets/aix/social/blog-${j+1}.jpg`,sh,t,`${d.replace(/^(\w{3})\w*/,"$1")} · ${r}`,j); };
  const web = (f,t,full,meta)=>card(`assets/aix/web/${f}.jpg`,t,full,meta);
  /* two rows of blog covers in brand color order (Ceren, Dec 16: the third row of product posts removed) */
  const cols = [0,1,2,3].map(k=>[post(k), post(k+4)]);
  return cols.slice(0,4).map(c=>`<div class="cs-wcol">${c.join("")}</div>`).join("");
}
const SLIDE_SETS: [string, string, string[][]][] = [
  ["External deck","The deck that left the building.",[
    ["ext-16-divider-orange","ext-06-thank-you","ext-08-title-speaker","ext-04-layout-singlerow-image-text","ext-13-divider-violet"],
    ["ext-12-divider-blue","ext-01-quote","ext-10-divider-green","ext-07-general-rules","ext-15-divider-red"]]]];
export function slideWallHTML(){
  return `<div class="cs-figs">${SLIDE_SETS.map(([name,what,rows])=>`<figure class="cs-fig"><div class="cs-swall" role="img" aria-label="${name}: a wall of its slide templates">
    ${rows.map(r=>`<div class="cs-srow">${r.map(f=>`<img src="assets/aix/slides/${f}.jpg" alt="" loading="lazy">`).join("")}</div>`).join("")}
  </div><figcaption>${what}</figcaption></figure>`).join("")}</div>`;
}
export function docWallHTML(){
  const D = "assets/aix/docs/", P = n=>`Technical_Proposal_Template-${String(n).padStart(2,"0")}`;
  const pg = (f,main)=>`<img src="${D}${f}.jpg" alt="" loading="lazy"${main?"":' aria-hidden="true"'}>`;
  /* CD (Dec 5): only pages with finished content: the cover, contents, tables and pricing, and the case study (no "Content goes here") */
  /* Dec 17: every page that looks good, each once: proposal cover, contents, tables, pricing, the generic doc template, case study, community story and PRFAQ */
  const cols = [[P(2),P(3)],["Community_story_template_1-1",P(5)],["Document_template_3-1",P(4)],["Case_study_content_template-1","PRFAQ_template_original-1"]].map(c=>c.map(f=>pg(f,false)));
  return `<div class="cs-figs"><figure class="cs-fig"><div class="cs-wallbox"><div class="cs-dwall" role="img" aria-label="Pages from the Docs templates: the proposal cover, contents, tables and pricing, and the case study template">
    <div class="cs-wall-in">${cols.map(c=>`<div class="cs-wcol">${c.join("")}</div>`).join("")}</div></div></div>
    <figcaption>The proposal template, from the cover to the pricing table, and the case study template.</figcaption></figure></div>`;
}
function guidelinesHTML(){
  return `<div class="cs-figs"><figure class="cs-fig"><div class="cs-scroll" tabindex="0" role="region" aria-label="The first aiXplain brand guidelines page, full length">
    <img src="assets/aix/guidelines-v1.jpg" alt="aiXplain's first brand guidelines page: the logo and its meaning, logo and brandmark versions, the brand and generic colors with their values, Inter type, and correct use next to what to avoid" width="1400" height="7672" loading="lazy"></div>
    <figcaption>The first brand guidelines page on aixplain.com, in full.</figcaption></figure></div>`;
}
export function socialHTML(){
  return `<div class="cs-figs">
    <figure class="cs-fig"><div class="cs-wallbox"><div class="cs-wall" role="img" aria-label="A wall of aiXplain blog covers"><div class="cs-wall-in">${wallCols()}</div></div></div>
      <figcaption>One duotone, one brand color per cover, in color order.</figcaption></figure>
    <figure class="cs-fig"><div class="cs-loop" aria-label="YouTube thumbnails">
      ${YT.map(([f,a],i)=>`<img class="${i?"":"on"}" src="${f.includes("/")?f:`assets/aix/yt/${f}.jpg`}" alt="${a.replace(/"/g,"&quot;")}" loading="lazy">`).join("")}</div>
      <figcaption>Tutorials, demos, a course, a podcast and a webinar, all on one layout.</figcaption></figure>
  </div>`;
}
