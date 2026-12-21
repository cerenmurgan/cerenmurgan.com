// Symbol families and the symbol cycler.

export const SOC_PRODS = [{id:"threatfusion",name:"ThreatFusion",full:"Cyber Threat Intelligence"},{id:"riskprime",name:"RiskPrime",full:"Digital Risk Protection"},{id:"attackmapper",name:"AttackMapper",full:"Attack Surface Management"}];
export const SYMS = [["Studio","studio",8,16],["Store","store",8,16],["Chat","chat",9,18],["Bel Esprit","bel-esprit",10,19.75],["Agents","agents",8,16],["SDK","sdk",8,16]];
/* Ceren (Dec 16): the legacy icons as she drew them, 512px squares on a 24-unit grid with their own whitespace, all placed the same way */
export const LSYMS = [["Dashboard","dashboard",24,12,12],["Discover","discover",24,12,12],["Benchmark","benchmark",24,12,12],["AutoMode","automode",24,12,12],["FineTune","finetune",24,12,12],["Design","design",24,12,12]];
export function cyclerHTML(cap){
  const ui = (list,label)=>`<div class="cs-cyc-ui" aria-hidden="true"><span class="cs-cyc-name">${list[0][0]}</span><span class="cs-cyc-tag">${label}</span></div>`;
  const legacy = `<div class="cs-cycler legacy" role="img" aria-label="The legacy product symbols: ${LSYMS.map(x=>x[0]).join(", ")}"><div class="cs-grid" aria-hidden="true"></div>
    ${LSYMS.map(([n,f,w,x,y],i)=>`<img class="cs-lsym${i?"":" on"}" style="--w:${w};--x:${x};--y:${y}" src="assets/aix/legacy/sym-${f}.png" alt="">`).join("")}${ui(LSYMS,"Legacy family")}</div>`;
  const fresh = `<div class="cs-cycler new" role="img" aria-label="The new product symbols: ${SYMS.map(x=>x[0]).join(", ")}"><div class="cs-grid" aria-hidden="true"></div>
    ${SYMS.map(([n,f,t,hu],i)=>`<div class="cs-sym${i?"":" on"}" style="--t:${t};--hu:${hu}">${Array.from({length:8},(_,k)=>`<span class="b" style="--k:${k};--from:${k%2?"55%":"-55%"}"><img src="assets/aix/launch/sym-${f}.png" alt=""></span>`).join("")}</div>`).join("")}${ui(SYMS,"New family")}</div>`;
  return `<div class="cs-figs"><figure class="cs-fig"><div class="cs-cyc-pair">${legacy}${fresh}</div>${cap?`<figcaption>${cap}</figcaption>`:""}</figure></div>`;
}
