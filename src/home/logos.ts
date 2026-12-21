// Card logos: sizing and centring.

/* card hover: the logo grows 10% and moves to the vertical middle of the card */
function sizeMarks(){
  const marks = [...document.querySelectorAll<HTMLImageElement>(".card .wm")].filter(m=>m.naturalWidth);
  const ink = marks.map(m=>{                       // share of the mark's box that is actually ink
    try{ const c = document.createElement("canvas"), W = 64, H = Math.max(1, Math.round(64*m.naturalHeight/m.naturalWidth));
      c.width = W; c.height = H; const x = c.getContext("2d"); x.drawImage(m,0,0,W,H);
      const d = x.getImageData(0,0,W,H).data; let a = 0; for(let i=3;i<d.length;i+=4) a += d[i]; return a/(255*W*H);
    }catch(e){ return .35; } });
  const ref = .35;
  marks.forEach((m,i)=>{
    const ar = m.naturalWidth/m.naturalHeight;
    m.style.setProperty("--wmh", Math.min(84, 84/Math.sqrt(ar)).toFixed(1)+"%");     // equal optical size, capped at 84% of the card height
    m.style.setProperty("--wmo", (.05*Math.sqrt(ref/Math.max(.08, ink[i]))).toFixed(3));
  });
}
export function centreLogos(){
  document.querySelectorAll<HTMLElement>(".card").forEach(c=>{
    const img = c.querySelector<HTMLImageElement>(".logo img"), span = img.parentElement;
    const mid = span.offsetTop + img.offsetTop + img.offsetHeight/2;
    c.style.setProperty("--cy", (c.offsetHeight/2 - mid).toFixed(1)+"px");
  });
}
