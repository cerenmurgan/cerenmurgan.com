// Draws a work page from its story.
import { AG_EYE, AG_SYMS, BK_GRADE, BK_MARK, GO4_LOGO, SF_CF, SF_MARK, SOC_RADAR } from "../content/artwork";
import { BRANDS } from "../content/brands";
import { STORIES } from "../content/stories";
import { WORKS } from "../content/works";
import { app, reduce } from "../dom";
import { workCard } from "../home/home";
import { fitMedia } from "../media";
import { lum, spectrumHTML } from "./colour";
import { LAUNCH_FIGS, launchHTML } from "./launch";
import { docWallHTML, igCar, igImg, slideWallHTML, socialHTML } from "./social";
import { LSYMS, SOC_PRODS, SYMS, cyclerHTML } from "./symbols";
import { typeHTML } from "./type";

export function renderStory(b){
  const i = BRANDS.indexOf(b), nx = BRANDS[(i+1)%BRANDS.length], A = STORIES[b.id];
  const frame = (f,alt)=>{ const bg = f.bg || (/\.png$/.test(f.src) ? "dark" : "bleed");
    return `<div class="frame ${bg}"><img src="assets/aix/${f.src}" alt="${(alt||"").replace(/"/g,"&quot;")}" loading="lazy"></div>`; };
  const quad = k=>[["Dark","light"],["Common","light"],["Light","dark"],["Line","dark"]].map(([n,bg])=>
      `<div class="frame ${bg} cs-v ${k}"><span aria-hidden="true">${n}</span><img src="assets/aix/v-${k}-${n.toLowerCase()}.png" alt="aiXplain ${k}" loading="lazy"></div>`).join("");
  const pmCard = (h,list,dir,note)=>`<div class="pm-set"><div class="pm-card pm-${dir}"><ul class="pm-row" style="--n:${list.length}" aria-label="${h}">${list.map(x=>`<li class="pm-item"><img src="assets/aix/${dir}/sym-${x[1]}.png" alt="" loading="lazy"><span>${x[0]}</span></li>`).join("")}</ul></div><h3>${h}</h3>${note?`<p class="pm-note">${note}</p>`:""}</div>`;
  const fig = f=> f.marks
    ? `<figure class="cs-fig"><div class="pm-cards">${f.marks!=="new"?pmCard("Legacy product suite",[...LSYMS.filter(x=>x[1]==="dashboard"),...LSYMS.filter(x=>x[1]!=="dashboard")],"legacy",(f.notes||[])[0]):""}${f.marks!=="legacy"?pmCard("New product suite",SYMS,"launch",(f.notes||[])[f.marks==="new"?0:1]):""}</div>${f.cap?`<figcaption>${f.cap}</figcaption>`:""}</figure>`
    : f.grid   /* Ceren (Dec 16): each email in its own card, 2x2, no padding around it */
    ? `<figure class="cs-fig"><div class="g-grid${f.cols?"":" g-keep2"}" style="--cols:${f.cols||2}">${f.grid.map(([s,a])=>`<img src="${s.startsWith("assets/")?s:"assets/aix/"+s}" alt="${a.replace(/"/g,"&quot;")}" loading="lazy">`).join("")}</div><figcaption>${f.cap}</figcaption></figure>`
    : f.quads
    ? `<figure class="cs-fig"><div class="cs-quads">${f.quads.map(k=>`<div class="cs-quad">${quad(k)}</div>`).join("")}</div><figcaption>${f.cap}</figcaption></figure>`
    : `<figure class="cs-fig">${frame(f,f.alt||f.cap)}${f.cap?`<figcaption>${f.cap}</figcaption>`:""}</figure>`;
  /* generic figure kinds for every work: img (one image, original ratio), pair (two equal-height images),
     pages (tall website screenshots, each in its own scroll frame), icon (a small square shown small, never enlarged) */
  const gfig = f=>{ if(f.marks) return fig(f); if(f.kind==="launchfig") return LAUNCH_FIGS[f.part]();   /* a suite card can sit among the other figures (Ceren, Dec 16) */
    const fr = f.bleed ? "frame g-bleed" : "frame light";
    let body = f.kind==="bleed" ? `<div class="frame g-bleed"><img src="${f.src}" alt="${f.alt}" loading="lazy"></div>`
      : f.kind==="tiles" ? `<div class="g-tiles${f.cols===2?" two":""}">${f.tiles.map(t=>`<div class="g-tile${t.bleed?" bleed":""}" style="background:${t.bg}${t.pad?";padding:"+t.pad:""}"><img src="${t.src}" alt="${t.alt}" loading="lazy"></div>`).join("")}</div>`
      : f.kind==="swatches" ? (()=>{ const sw = e=>{ const [n,h] = Array.isArray(e) ? e : ["",e]; return `<div class="g-swatch${lum(h)>.8?" light":""}" role="listitem" style="background:${h};color:${lum(h)>.45?"#18181B":"#fff"}">${n?`<b>${n}</b>`:""}<span>${h}</span></div>`; };
          const gsw = ([n,a,b])=>`<div class="g-swatch" role="listitem" style="background:linear-gradient(${a},${b});color:${lum(a)>.45?"#1A1A1A":"#fff"}"><b>${n}</b><span>${a} to ${b}</span></div>`;
          return `<div class="g-pal2" role="list"><div class="g-pmain"${f.main.length!==2?` style="grid-template-columns:repeat(${f.main.length},minmax(0,1fr))"`:""}>${f.main.map(sw).join("")}</div>${f.scale?`<div class="g-pscale" style="--n:${f.scale.length}">${f.scale.map(sw).join("")}</div>`:""}</div>
            ${f.helpers?`<div class="g-phelp" role="list" style="--n:${f.helpers.length}">${f.helpers.map(sw).join("")}</div>`:""}${f.gradients?`<div class="g-phelp g-pgrad" role="list">${f.gradients.map(gsw).join("")}</div>`:""}`; })()
      : f.kind==="types" ? `<div class="cs-types">${f.specs.map(([s,a])=>`<img class="cs-spec" src="${s}" alt="${a}" loading="lazy">`).join("")}</div>`
      : f.kind==="browser" ? `<div class="g-browser" role="img" aria-label="${f.alt}"><div class="gb-bar" aria-hidden="true"><span class="gb-dots"><i></i><i></i><i></i></span><span class="gb-url"><svg viewBox="0 0 12 12"><path d="M3.5 5V3.8a2.5 2.5 0 0 1 5 0V5M3 5h6v4.5H3z" fill="none" stroke="currentColor" stroke-width="1.1"/></svg>${f.url}</span></div>
          <div class="gb-view">${f.nav?`<div class="gb-nav" style="aspect-ratio:${f.nav[0]}/${f.nav[1]};background-image:url('${f.pages[0][0]}')"></div>`:""}${f.pages.map(([s,l],k)=>`<img src="${s}" alt="" data-label="${l}" class="${k?"":"on"}" loading="${k?"lazy":"eager"}">`).join("")}</div></div>`
      : f.kind==="sfanim" ? `<div class="cs-cyc-pair">
          <div class="sf-anim mark" role="img" aria-label="The SecFusion beacon: the stem and head first, then the first and the second signal wave"><div class="cs-grid" aria-hidden="true"></div>
            <svg viewBox="0 0 512 512" aria-hidden="true" class="sf-mark"><path class="sf-g" d="${SF_MARK.grey}" fill="#797D86"/><path class="sf-a1" d="${SF_MARK.a1}" fill="#FF2000"/><path class="sf-a2" d="${SF_MARK.a2}" fill="#FF2000"/></svg></div>
          <div class="sf-anim cf" role="img" aria-label="The c of sec and the f of fusion slide in from both sides at once and click together"><div class="cs-grid" aria-hidden="true"></div>
            <svg viewBox="0 0 862 862" aria-hidden="true" class="sf-cf"><path class="sf-c" d="${SF_CF.c}" fill="#FF2000"/><path class="sf-f" d="${SF_CF.f}" fill="#797D86"/></svg></div></div>`
      : f.kind==="vbrowser" ? `<div class="cs-browser"><div class="cs-bar-top" aria-hidden="true"><i></i><i></i><i></i><span>${f.url}</span></div>
          <div class="cs-vidbox"><video class="cs-vid" src="${f.src}" poster="${f.poster}"${f.ratio?` style="aspect-ratio:${f.ratio};background:${f.vbg||"#fff"}"`:""} muted loop playsinline preload="metadata" ${reduce?"":"autoplay"} aria-label="${f.alt}"></video></div></div>`   /* the same browser as aiXplain's Studio recording */
      : f.kind==="laptop" ? `<div class="g-laptop" role="img" aria-label="${f.alt}"><div class="gl-lid"><div class="gl-screen"><span class="gl-notch" aria-hidden="true"></span>
          <div class="gb-view">${f.pages.map(([s,l],k)=>`<img src="${s}" alt="" data-label="${l}" class="${k?"":"on"}" loading="${k?"lazy":"eager"}">`).join("")}</div></div></div>
          <div class="gl-base" aria-hidden="true"><i></i></div></div>`
      : f.kind==="aganim" ? `<div class="cs-cyc-pair">
          <div class="ag-anim eye" role="img" aria-label="The ArgosAI eye opens, looks left and right, and comes back to the middle"><div class="cs-grid" aria-hidden="true"></div>
            <svg viewBox="0 0 1020 695" aria-hidden="true" class="ag-eye"><path class="ag-lids" d="${AG_EYE.lids}" fill="#fff"/><path class="ag-pupil" d="${AG_EYE.pupil}" fill="#fff"/></svg></div>
          <div class="ag-anim syms" role="img" aria-label="The product symbols: ${AG_SYMS.map(s=>s.name).join(", ")}"><div class="cs-grid" aria-hidden="true"></div>
            <svg viewBox="0 0 480 480" aria-hidden="true" class="ag-sym"><defs>${AG_SYMS.map((s,i)=>`<linearGradient id="agG${i}" x1="${s.diag?1:0}" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.g[0]}"/><stop offset="1" stop-color="${s.g[1]}"/></linearGradient>`).join("")}</defs>
            ${AG_SYMS.map((s,i)=>`<g class="ag-s${i?"":" on"}"><path class="ring" d="${s.ring}" fill="#fff"/><path class="sign" d="${s.sign}" fill="url(#agG${i})"/></g>`).join("")}</svg>
            <div class="cs-cyc-ui" aria-hidden="true"><span class="cs-cyc-name">${AG_SYMS[0].name}</span><span class="cs-cyc-tag">${AG_SYMS[0].full}</span></div></div></div>`
      : f.kind==="go4anim" ? `<div class="cs-cyc-pair">
          <div class="go-anim logo" role="img" aria-label="The GO4 logo: the G and the O roll in, then the electric green 4 springs up"><div class="cs-grid" aria-hidden="true"></div>
            <svg viewBox="430 1165 3200 1671" aria-hidden="true" class="go-logo"><g class="go-fade"><path class="go-g" d="${GO4_LOGO.g}" fill="#fff" fill-rule="evenodd"/><path class="go-o" d="${GO4_LOGO.o}" fill="#fff" fill-rule="evenodd"/><path class="go-4" d="${GO4_LOGO.four}" fill="#BFFF23"/></g></svg></div>
          <div class="go-anim pose" role="img" aria-label="The illustration of the studio's owner rises into the scorpion pose"><div class="cs-grid" aria-hidden="true"></div>
            <img class="go-pose" src="assets/go4/pose.png" alt=""></div></div>`
      : f.kind==="ig" ? `<div class="cs-stage"><div class="ig-row ${f.items.length===2?"duo":"stagger"}">${f.items.map(it=>it.car?igCar(it.car,it.label):igImg(it.src,it.alt)).join("")}</div></div>`
      : f.kind==="tops" ? `<div class="g-tops">${f.srcs.map(([s,a])=>`<div class="g-top"><img src="${s}" alt="${a}" loading="lazy"></div>`).join("")}</div>`
      : f.kind==="duo" ? `<div class="g-duo"><div class="g-duo-in"><div class="g-duo-l"><video src="${f.video}" poster="${f.poster}" muted loop playsinline preload="metadata" ${reduce?"":"autoplay"} aria-label="${f.alt}"></video></div><div class="g-duo-r">${f.srcs.map(([s,a])=>`<img src="${s}" alt="${a}" loading="lazy">`).join("")}</div></div></div>`
      : f.kind==="boxes" ? `<div class="g-boxes">${f.rows.map(r=>`<div class="g-brow" style="grid-template-columns:${r.map(b=>`minmax(0,${b.ar}fr)`).join(" ")}">${r.map(b=>`<div class="g-box${b.imgs?" g-boxset":""}" style="aspect-ratio:${b.ar};background:${b.bg}${b.pad?";padding:"+b.pad:""}">${b.video?`<video class="g-bvid" src="${b.video}"${b.poster?` poster="${b.poster}"`:""} muted loop playsinline preload="metadata" ${reduce?"":"autoplay"} aria-label="${b.alt}"></video>`:b.imgs?b.imgs.map(([s,a])=>`<img src="${s}" alt="${a}" loading="lazy">`).join(""):`<img src="${b.src}" alt="${b.alt}" loading="lazy">`}</div>`).join("")}</div>`).join("")}</div>`
      : f.kind==="bkanim" ? `<div class="cs-cyc-pair">
          <div class="bk-anim kite" role="img" aria-label="The Black Kite symbol builds itself: its three chevrons fly in one after the other and click into the kite"><div class="cs-grid" aria-hidden="true"></div>
            <svg viewBox="${BK_MARK.vb}" aria-hidden="true" class="bk-kite"><g class="bk-fade"><path class="bk-o" d="${BK_MARK.outer}" fill="#3DCC77"/><path class="bk-m" d="${BK_MARK.middle}" fill="#3DCC77"/><path class="bk-i" d="${BK_MARK.inner}" fill="#3DCC77"/></g></svg></div>
          <div class="bk-anim grade" role="img" aria-label="A C+ grade: the segmented ring of findings sweeps around it in the grade colors and closes"><div class="cs-grid" aria-hidden="true"></div>
            <svg viewBox="-400 -400 800 800" aria-hidden="true" class="bk-grade"><g class="bk-ring"></g><path d="${BK_GRADE.cplus}" fill="#FBB415"/></svg></div></div>`
      : f.kind==="ba" ? `<div class="g-ba" style="grid-template-columns:${f.items.map(b=>`minmax(0,${b.ar}fr)`).join(" ")}">${f.items.map(b=>`<div class="g-ba-i"><span class="g-ba-l">${b.label}</span><img src="${b.src}" alt="${b.alt}" style="aspect-ratio:${b.ar}" loading="lazy"></div>`).join("")}</div>`
      : f.kind==="bkicons" ? `<div class="bk-icons" role="list">${f.items.map(([src,a])=>`<div class="bk-icon" role="listitem"><img src="${src}" alt="${a}" loading="lazy"></div>`).join("")}</div>`
      : f.kind==="socanim" ? `<div class="cs-cyc-pair">
          <div class="so-anim radar" role="img" aria-label="The O of SOCRadar sends out its radar arcs, the inner pair, then the outer pair"><div class="cs-grid" aria-hidden="true"></div>
            <svg viewBox="0 0 1022 1240" aria-hidden="true" class="so-radar"><path d="${SOC_RADAR.o}" fill="#fff"/><path class="so-in" d="${SOC_RADAR["inner-top"]}" fill="#FF5462"/><path class="so-in" d="${SOC_RADAR["inner-bot"]}" fill="#FF5462"/><path class="so-out" d="${SOC_RADAR["outer-top"]}" fill="#FF5462"/><path class="so-out" d="${SOC_RADAR["outer-bot"]}" fill="#FF5462"/></svg></div>
          <div class="so-anim prods light" role="img" aria-label="The product icons: ${SOC_PRODS.map(p=>p.name).join(", ")}"><div class="cs-grid" aria-hidden="true"></div>
            <div class="so-icon" aria-hidden="true">${SOC_PRODS.map((p,i)=>`<img class="so-s${i?"":" on"}" src="assets/soc/anim/glyph-${p.id}.png" alt="">`).join("")}</div>
            <div class="cs-cyc-ui" aria-hidden="true"><span class="cs-cyc-name">${SOC_PRODS[0].name}</span><span class="cs-cyc-tag">${SOC_PRODS[0].full}</span></div></div></div>`
      : f.kind==="phones" ? `<div class="g-phones">${f.pages.map(([s,a],k)=>`<div class="g-phone"><div class="gp-view"><img src="${s}" alt="${a}" loading="lazy" style="--delay:${(k*1.3).toFixed(1)}s"></div></div>`).join("")}</div>`
      : f.kind==="stack" ? `<div class="g-stack">${f.srcs.map(([s,a,w])=>`<img src="${s}" alt="${a}" style="max-width:${w||100}%" loading="lazy">`).join("")}</div>`
      : f.kind==="grid" ? `<div class="g-grid${f.tile?" tile":""}${f.card?" g-gcard":""}${f.set?" g-set":""}${f.pad?" g-pad":""}" style="--cols:${f.cols||2}">${f.srcs.map(e=>!Array.isArray(e)?`<img class="g-span" src="${e.src}" alt="${e.alt}" style="grid-column:span ${e.span}" loading="lazy">`:e).map(e=>typeof e==="string"?e:(([s,a,n,full,bg])=>n?`<figure class="g-gitem"><img src="${s}" alt="${a}"${bg?` class="g-gbg" style="--bg:${bg}"`:""} loading="lazy"><figcaption><b>${n}</b> ${full}</figcaption></figure>`:`<img src="${s}" alt="${a}" loading="lazy">`)(e)).join("")}</div>`
      : f.kind==="symrows" ? `<div class="g-symrows">${f.rows.map(([l,syms])=>`<section class="g-symrow"><h3>${l}</h3><ul class="g-symset">${syms.map(([s,n,r])=>`<li><figure class="g-sym" style="--r:${r}"><img src="${s}" alt="" loading="lazy"><figcaption>${n}</figcaption></figure></li>`).join("")}</ul></section>`).join("")}</div>`
      : f.kind==="cardenv" ? `<div class="g-cardenv"><div class="g-ce"><div class="g-ce-cards">${f.cards.map((s,k)=>`<img src="${s}" alt="${k?"":f.alt}" loading="lazy">`).join("")}</div><img src="${f.env}" alt="" loading="lazy"></div></div>`
      : f.kind==="fades" ? `<div class="g-row" style="--cols:${f.cols||`repeat(${f.sets.length},minmax(0,1fr))`}">${f.sets.map((set,j)=>`<div class="g-fade" role="img" aria-label="${f.alts[j]}">${set.map((s,k)=>`<img src="${s}" alt="" class="${k?"":"on"}" loading="lazy">`).join("")}</div>`).join("")}</div>`
      : f.kind==="row" ? `<div class="g-row"${f.cols?` style="--cols:${f.cols}"`:""}>${f.srcs.map((s,k)=>`<img src="${s}" alt="${k?"":f.alt}" loading="lazy">`).join("")}</div>`
      : f.kind==="page" ? `<div class="g-page"><img src="${f.src}" alt="${f.alt}" loading="lazy"></div>`
      : f.kind==="pair" ? `<div class="g-pair">${f.srcs.map((s,k)=>`<div class="${fr}"><img src="${s}" alt="${k?"":f.alt}" loading="lazy"></div>`).join("")}</div>`
      : f.kind==="pages" ? `<div class="g-pages g-${f.srcs.length}">${f.srcs.map((s,k)=>`<div class="g-scroll" tabindex="0" role="region" aria-label="${f.alt}${f.srcs.length>1?", page "+(k+1):""}"><img src="${s}" alt="${k?"":f.alt}" loading="lazy"></div>`).join("")}</div>`
      : f.kind==="icon" ? `<div class="frame light g-icon"><img src="${f.src}" alt="${f.alt}" loading="lazy"></div>`
      : `<div class="${fr} g-img"><img src="${f.src}" alt="${f.alt}" loading="lazy"></div>`;
    if(f.stage) body = `<div class="g-stage" style="background:${f.stage}">${body}</div>`;   /* art-directed: the piece on a ground of the brand's own color */
    return `<figure class="cs-fig">${body}${f.cap?`<figcaption>${f.cap}</figcaption>`:""}</figure>`;
  };
  const last = A.chapters.length - 1;
  app.innerHTML = `<article class="cs">
    <header class="cs-hero">
      <h1>${A.hero.title}</h1>
      <p class="cs-lede">${A.hero.lede}</p>
      <dl class="cs-meta">${A.hero.meta.map(([k,v])=>`<div><dt>${k}</dt><dd>${Array.isArray(v)?v.map(l=>`<span>${l}</span>`).join(""):v}</dd></div>`).join("")}</dl>
    </header>
    ${A.opener?`<div class="cs-opener">${A.opener.map(o=>o.cycler?cyclerHTML(o.cap):`<div class="cs-figs">${o.kind?gfig(o):fig(o)}</div>`).join("")}</div>`:""}
    ${A.chapters.map((c,k)=>`<section class="cs-ch sec" id="${c.slug}" data-k="${k}" aria-labelledby="${c.slug}-h">
      <div class="cs-text">
        <h2 id="${c.slug}-h" tabindex="-1"><span class="cs-label">${c.name}</span><span class="vh">: </span><span class="cs-title">${c.title}</span></h2>
        ${c.text?`<p>${c.text}</p>`:""}
      </div>
      ${c.before?`<div class="cs-figs">${c.before.map(fig).join("")}</div>`:""}
      ${c.palette?spectrumHTML(A, c.caption):""}
      ${c.type?typeHTML(c.typeCap):""}
      ${c.slidewall?slideWallHTML():""}
      ${c.docwall?docWallHTML():""}
      ${c.figs?`<div class="cs-figs">${c.figs.map(fig).join("")}</div>`:""}
      ${c.gfigs?`<div class="cs-figs">${c.gfigs.map(gfig).join("")}</div>`:""}
      ${c.cycler?cyclerHTML(c.cycCap):""}
      ${c.social?socialHTML():""}
      ${c.launch?launchHTML():""}
      ${c.sets?`<div class="cs-figs">${c.sets.map(gfig).join("")}</div>`:""}
      ${c.stats?`<div class="cs-stats">${c.stats.map(([n,t])=>`<div class="cs-stat"><b>${n}</b><span>${t}</span></div>`).join("")}</div>
        <div class="cs-after"><h3>Next time</h3><p>${c.after}</p></div>
        <dl class="cs-colophon"><div><dt>Tools</dt><dd>${c.tools}</dd></div><div><dt>Credit</dt><dd>${c.credit}</dd></div><div><dt>Note</dt><dd>${c.note}</dd></div></dl>`:""}
      ${k===last && A.credit?`<dl class="cs-colophon"><div><dt>Credit</dt><dd>${A.credit}</dd></div></dl>`:""}
    </section>`).join("")}
    <nav class="cs-next" aria-label="Next work"><p class="cs-label">Next work</p><ul class="works" role="list">${[1,2].map(d=>BRANDS[(i+d)%BRANDS.length]).filter((n,j,a)=>n!==b && a.indexOf(n)===j).map(n=>WORKS.find(w=>w.id===n.id)).filter(Boolean).map(w=>`<li class="w-2">${workCard(w,2)}</li>`).join("")}</ul></nav>
  </article>`;
  fitMedia();
}
