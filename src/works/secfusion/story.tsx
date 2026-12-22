// SecFusion: the content of the case study. Text, figures and their order.
import type { Story } from "~/content/types";
import { Marks } from "./Marks";

export const story: Story = {
  hero: {
    title: "Always alert, all in one.",
    lede: "SecFusion is a unified vulnerability management platform: it brings a company's security findings into one place and automates how they are handled. The identity had to hold two ideas at once, constant alertness and consolidation. We built the mark and the wordmark on those two ideas and extended the system to a responsive website and a printed brochure. The identity is still in use today.",
    meta: [
      { label: "Role", value: ["Brand Designer"] },
      { label: "Year", value: ["2020"] },
      { label: "Scope", value: ["Identity, website design, print"] },
    ],
  },
  opener: [
    {
      kind: "image",
      frame: "bleed",
      src: "/assets/secfusion-preview.jpg",
      alt: "The SecFusion beacon and logo on red",
    },
    { kind: "custom", node: <Marks /> },
  ],
  chapters: [
    {
      name: "Identity",
      slug: "identity",
      title: "A beacon in the mark, a join in the name.",
      text: "The mark is a beacon that is always transmitting. In the wordmark, the crossbar of the f extends into the c and ends in a dot: the beacon again, turned on its side, and the point where sec and fusion become one word. A single red signals the alert, and a restrained scale of greys does everything else. Cera Pro sets the name and the headlines, and Barlow Semi Condensed the rest.",
      figures: [
        {
          kind: "image",
          frame: "padded",
          src: "/assets/secfusion-logo.jpg",
          alt: "The SecFusion logo: sec in red, fusion in grey, joined at the c and the f",
        },
        {
          kind: "tiles",
          tiles: [
            { src: "/assets/sf/appicon.png", alt: "The SecFusion app icon", bg: "#FF2000", bleed: true },
            {
              src: "/assets/sf/brandmark.png",
              alt: "The SecFusion brandmark: a beacon sending two signal arcs",
              bg: "#FFFFFF",
            },
            {
              src: "/assets/sf/logo-join-trace.svg",
              alt: "The c and the f of the wordmark traced in dashed outlines, the c in red and the f in grey: the crossbar of the f reaches into the c and ends in a dot",
              bg: "#FFFFFF",
              pad: "14%",
            },
          ],
          caption: "The beacon as an app icon, the beacon on its own, and its head again as the dot in the name.",
        },
        {
          kind: "colors",
          rows: [
            {
              colors: [
                { name: "Alert red", hex: "#FF2000" },
                { name: "Quiet gray", hex: "#797D86" },
              ],
            },
            {
              colors: [
                { hex: "#FF7A66" },
                { hex: "#FFD3CC" },
                { hex: "#FFFFFF" },
                { hex: "#F2F2F3" },
                { hex: "#C9CBCF" },
                { hex: "#3D3F43" },
                { hex: "#242628" },
                { hex: "#18191B" },
              ],
            },
            {
              colors: [
                { name: "Information", hex: "#0095FF" },
                { name: "Success", hex: "#17CF63" },
                { name: "Warning", hex: "#FFB31A" },
                { name: "Error", hex: "#FF2000" },
              ],
              isPushed: true,
              labels: "white",
            },
          ],
          caption:
            "The two colors of the logo lead: the red of sec and the grey of fusion. Under them, the tints and neutrals; set apart, the helper colors.",
        },
        {
          kind: "specimens",
          rows: [
            [{ src: "/assets/sf/specimen-cera.png", alt: "Cera Pro specimen, Medium" }],
            [{ src: "/assets/sf/specimen-barlow.png", alt: "Barlow Semi Condensed specimen, Semibold and Regular" }],
          ],
          caption: "Cera Pro for the name and headlines, Barlow Semi Condensed for everything else.",
        },
      ],
    },
    {
      name: "Website",
      slug: "website",
      title: "Red only where it matters.",
      text: "The website keeps the product's promise of everything in one place: each page opens on a single idea, and red is reserved for what needs attention. We designed it to be responsive and multilingual from the start.",
      figures: [
        {
          kind: "browser",
          url: "secfusion.io",
          video: "/assets/sf/visit.mp4",
          poster: "/assets/sf/visit-poster.jpg",
          alt: "Screen recording of the SecFusion website: the home, platform, feature and contact pages, scrolled one after another",
          caption: "A visit to the site: Home, Platform, a feature page and Contact.",
        },
        {
          kind: "phones",
          screens: [
            { src: "/assets/sf/phone-home.webp", alt: "The SecFusion homepage on a phone" },
            { src: "/assets/sf/phone-platform.webp", alt: "The SecFusion platform page on a phone" },
            { src: "/assets/sf/phone-feature.webp", alt: "The workflow and ticket management page on a phone" },
          ],
          caption: "The same pages on a phone.",
        },
      ],
    },
    {
      name: "Print",
      slug: "print",
      title: "Process, technology, people.",
      text: "I took the system into print with a brochure in Turkish. The front states what SecFusion is and the problem it solves, the inside sets out every feature, and the back shows the whole workflow as one diagram, with a color for each stage. A banner reduces the pitch to one equation: process plus technology plus people equals SecFusion.",
      figures: [
        {
          kind: "image",
          frame: "bleed",
          src: "/assets/secfusion-banner.jpg",
          alt: "A banner: process plus technology plus people equals SecFusion",
          caption: "Süreç, Teknoloji, İnsan: process, technology, people.",
        },
        {
          kind: "row",
          images: [
            {
              src: "/assets/secfusion-brochure-front.jpg",
              alt: "The four pages of the SecFusion brochure: front, two inside pages and back",
            },
            { src: "/assets/secfusion-brochure-left.jpg", alt: "" },
            { src: "/assets/secfusion-brochure-right.jpg", alt: "" },
            { src: "/assets/secfusion-brochure-back.jpg", alt: "" },
          ],
          caption: "Front, inside and back.",
        },
        {
          kind: "image",
          frame: "padded",
          bg: "#18191B",
          width: 75,
          src: "/assets/secfusion-workflow.png",
          alt: "The workflow diagram from the back of the brochure",
          caption:
            "How SecFusion works: assets, scans, vulnerabilities and tickets, each stage in its own color, with a recheck loop back to the scan.",
        },
      ],
    },
  ],
  tools: "Sketch, HTML, CSS",
  credit: "In collaboration with Ozan.",
};
