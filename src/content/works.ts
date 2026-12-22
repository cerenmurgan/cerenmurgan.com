// The works, in Ceren's order. Home shows them as cards in this order; "Next work" follows it too.
import type { Work } from "./types.ts";

export const works: Work[] = [
  {
    id: "aixplain",
    name: "aiXplain",
    summary: "Enterprise AI platform",
    info: "Identity and brand system",
    years: "2022–2026",
    card: { bg: "#7B8C9D", logo: "/assets/logo-aixplain.png", logoWidth: 69, logoLarge: "/assets/aix/v-logo-dark.png" },
    showcase: {
      bg: "#262D33",
      slides: [
        "/assets/aix/showcase/slide-1.webp",
        "/assets/aix/showcase/slide-2.webp",
        "/assets/aix/showcase/slide-3.webp",
        "/assets/aix/showcase/slide-4.webp",
        "/assets/aix/showcase/slide-5.webp",
        "/assets/aix/showcase/slide-6.webp",
      ],
    },
  },
  {
    id: "argosai",
    name: "ArgosAI",
    summary: "AI inspection for airports",
    info: "Identity and product family",
    years: "2021",
    card: { bg: "#444444", logo: "/assets/logo-argosai.png", logoWidth: 55, logoLarge: "/assets/ag/logo-h.png" },
  },
  {
    id: "socradar",
    name: "SOCRadar",
    summary: "Cyber threat intelligence",
    info: "Identity and product family",
    years: "2020–2022",
    card: { bg: "#434260", logo: "/assets/logo-socradar.png", logoWidth: 54, logoLarge: "/assets/soc/logo.png" },
  },
  {
    id: "secfusion",
    name: "SecFusion",
    summary: "Unified vulnerability management",
    info: "Identity and print",
    years: "2020",
    card: { bg: "#FF2101", logo: "/assets/logo-secfusion.png", logoWidth: 59, logoLarge: "/assets/sf/logo.png" },
  },
  {
    id: "blackkite",
    name: "Black Kite",
    summary: "Cyber risk ratings",
    info: "Brand system and web",
    years: "2020–2023",
    card: { bg: "#3DCC77", logo: "/assets/bk/logo-white.svg", logoWidth: 79, logoIsWhite: true },
  },
  {
    id: "go4",
    name: "GO4",
    summary: "Pilates + workout studio",
    info: "Identity and socials",
    years: "2020–2022",
    card: { bg: "#BFFF23", logo: "/assets/go4/logo-white.svg", logoWidth: 40, logoIsWhite: true },
  },
];
