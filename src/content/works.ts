// The works on Home, in Ceren's order.

/* Home works, in Ceren's order. bg: one background color; lw: logo width as a share of the card (optical sizes from her mock);
   explain: the one line inside the card; line/years: the text under the card (or inside the featured panel).
   page:false = a card without a work page yet (layout demo only). */
export interface Work {
  id: string; name: string; bg: string; logo: string; lw: number; explain: string; info: string; years: string;
  white?: boolean; visual?: { bg: string; slides: string[] }; page?: boolean; demo?: boolean;
}
export const WORKS: Work[] = [
  {id:"aixplain", name:"aiXplain", bg:"#7B8C9D", logo:"assets/logo-aixplain.png", lw:.69, explain:"Enterprise AI platform",
   info:"Identity and brand system", years:"2022–2026", visual:{bg:"#262D33", slides:[1,2,3,4,5,6].map(n=>`assets/aix/showcase/slide-${n}.webp`)}},
  {id:"argosai", name:"ArgosAI", bg:"#444444", logo:"assets/logo-argosai.png", lw:.55, explain:"AI inspection for airports", info:"Identity and product family", years:"2021"},
  {id:"socradar", name:"SOCRadar", bg:"#434260", logo:"assets/logo-socradar.png", lw:.54, explain:"Cyber threat intelligence", info:"Identity and product family", years:"2020–2022"},
  {id:"secfusion", name:"SecFusion", bg:"#FF2101", logo:"assets/logo-secfusion.png", lw:.59, explain:"Unified vulnerability management", info:"Identity and print", years:"2020"},
  {id:"blackkite", name:"Black Kite", bg:"#3DCC77", logo:"assets/bk/logo-white.svg", white:true, lw:.79, explain:"Cyber risk ratings", info:"Brand system and web", years:"2020–2023"},
  {id:"go4", name:"GO4", bg:"#BFFF23", logo:"assets/logo-go4-white.png", white:true, lw:.40, explain:"Pilates studio", info:"Identity and socials", years:"2020–2022"}
];
