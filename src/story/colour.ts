// Colour chapters: swatches and the spectrum.

export function lum(h){ const n=parseInt(h.slice(1),16), c=[n>>16,(n>>8)&255,n&255].map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)}); return .2126*c[0]+.7152*c[1]+.0722*c[2]; }
function tile([n,hex],roles?){
  return `<div class="cs-tile" style="--c:${hex};--t:${lum(hex)>.4?"#1C2126":"#FFFFFF"}">${n?`<b>${n}</b>`:""}<span class="hx">${hex}</span>${roles?`<ul class="cs-roles">${roles.map(([k,v])=>`<li><span>${k}</span>${v}</li>`).join("")}</ul>`:""}</div>`;
}
export function spectrumHTML(A, cap){
  return `<div class="cs-figs"><figure class="cs-fig"><div class="cs-pal">
    <div class="cs-gen3">${A.generic.map(t=>tile(t)).join("")}${A.gradient?`<div class="cs-tile cs-grad" style="--c:linear-gradient(90deg,${A.gradient.map(n=>A.palette.find(p=>p[0]===n)[1]).join(",")});--t:#FFFFFF"><b>Gradient</b></div>`:""}</div>
    <div class="cs-brand8">${A.palette.map(([n,hex,roles])=>tile([n,hex],roles.filter(([k])=>k==="Product"||k==="Asset"))).join("")}</div>
    <div class="cs-scale">${A.scale.map(([,hex])=>tile(["",hex])).join("")}</div>
  </div><figcaption>${cap}</figcaption></figure></div>`;
}
