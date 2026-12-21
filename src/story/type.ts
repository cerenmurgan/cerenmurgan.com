// Type chapters: the specimen card.

const GLYPHS = "AaBbCcDd01234567$&amp;?!%*";
export function typeHTML(cap){
  /* type specimens are images, rendered from Ceren's own font files (never a stand-in font) */
  const im = (n,alt)=>`<img class="cs-spec" src="assets/aix/type/specimen-${n}.png" alt="${alt}" loading="lazy">`;
  return `<div class="cs-figs"><figure class="cs-fig"><div class="cs-types">
    ${im("gilroy","Gilroy specimen: Semibold, Medium and Regular")}
    <div class="cs-types3 duo">${im("inter","Inter specimen, Regular")}${im("kufi","Noto Kufi Arabic specimen, Regular")}</div>
  </div><figcaption>${cap}</figcaption></figure></div>`;
}
