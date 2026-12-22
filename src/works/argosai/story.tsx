// ArgosAI: the content of the case study. Text, figures and their order.
import type { Story } from "~/content/types";
import { Marks } from "./Marks";

export const story: Story = {
  hero: {
    title: "A black and white identity for a field with no room for error.",
    lede: "ArgosAI inspects airport airsides with AI-powered cameras, detecting foreign objects and irregularities. Its customers were major-city airports, and it needed an identity and a website of the same standing. As a freelance brand designer I worked on the identity, a family of four products, an icon system, stationery and the website. The identity is still in use five years on.",
    meta: [
      { label: "Role", value: ["Brand Designer"] },
      { label: "Year", value: ["2021"] },
      { label: "Scope", value: ["Identity, product family, symbols, stationery, website"] },
    ],
  },
  opener: [
    { kind: "image", frame: "bleed", src: "/assets/ag/opener.jpg", alt: "The ArgosAI logo in white on black" },
    { kind: "custom", node: <Marks /> },
  ],
  chapters: [
    {
      name: "Identity",
      slug: "identity",
      title: "A lens that is also an eye.",
      text: "The name comes from Argus Panoptes, the all-seeing watcher of Greek myth, so the mark is a camera lens and an eye at once. The white inside it also reads as a figure standing watch. Airside inspection is a regulated field with no tolerance for error, where a result is either right or wrong. We made the palette binary to match: black and white, named Zero and One. All text is set in Barlow Semi Condensed.",
      figures: [
        {
          kind: "tiles",
          layout: "wide",
          tiles: [
            { src: "/assets/ag/logo-v.png", alt: "The ArgosAI logo, vertical", bg: "#FFFFFF", pad: "18%" },
            { src: "/assets/ag/logo-h.png", alt: "The ArgosAI logo, horizontal", bg: "#FFFFFF", pad: "13% 9%" },
          ],
          caption: "The logo, vertical and horizontal.",
        },
        {
          kind: "colors",
          rows: [
            {
              colors: [
                { name: "Zero", hex: "#1A1A1A" },
                { name: "One", hex: "#FFFFFF" },
              ],
            },
            {
              colors: [
                { name: "A-CAM", gradient: ["#4D5EFF", "#4D8CFF"] },
                { name: "A-FOD", gradient: ["#FF3365", "#FF6533"] },
                { name: "A-FOD+", gradient: ["#FF941A", "#FFBA1A"] },
                { name: "A-PASS", gradient: ["#00CC3D", "#00CCA2"] },
              ],
              isPushed: true,
            },
          ],
          caption: "Black and white for the brand. Under them, one gradient for each product.",
        },
        {
          kind: "specimens",
          rows: [
            [
              {
                src: "/assets/ag/specimen-barlow.png",
                alt: "Barlow Semi Condensed specimen, Semibold, Medium and Regular",
              },
            ],
          ],
          caption: "Barlow Semi Condensed, in Semibold, Medium and Regular.",
        },
      ],
    },
    {
      name: "Products",
      slug: "products",
      title: "A lockup system for four products.",
      text: "A-PASS, A-FOD, A-FOD+ and A-CAM already had their names. We built the family around them: each product has a symbol and a color, and the lockups use the short names.",
      figures: [
        {
          kind: "image",
          frame: "bleed",
          src: "/assets/ag/lockup-platform.jpg",
          alt: "The ArgosAI logo above a bar in the four product colors",
          caption:
            "The platform: the logo over all four product colors. A-CAM, A-FOD, A-FOD+ and A-PASS: a symbol, a short name and a color each.",
        },
        {
          kind: "grid",
          columns: 2,
          items: [
            {
              src: "/assets/ag/lockup-acam.jpg",
              alt: "The A-CAM lockup in blue",
              name: "A-CAM",
              detail: "Continuous Airside Monitoring",
            },
            {
              src: "/assets/ag/lockup-afod.jpg",
              alt: "The A-FOD lockup in red",
              name: "A-FOD",
              detail: "Foreign Object Detection",
            },
            {
              src: "/assets/ag/lockup-afodplus.jpg",
              alt: "The A-FOD+ lockup in orange",
              name: "A-FOD+",
              detail: "Foreign Object Detection Plus",
            },
            {
              src: "/assets/ag/lockup-apass.jpg",
              alt: "The A-PASS lockup in green",
              name: "A-PASS",
              detail: "Preventive Airside Supervisory System",
            },
          ],
        },
      ],
    },
    {
      name: "Symbols",
      slug: "symbols",
      title: "An icon system built from the lens.",
      text: "Each product symbol is the lens with one sign inside it, in the product's color. We used the same rings, brackets and frames to build the rest of the set: concept icons, interface icons and decorators.",
      figures: [
        {
          kind: "symbolRows",
          rows: [
            {
              label: "Products",
              symbols: [
                { src: "/assets/ag/sym/products-1.png", name: "A-CAM", scale: 1 },
                { src: "/assets/ag/sym/products-2.png", name: "A-FOD", scale: 1 },
                { src: "/assets/ag/sym/products-3.png", name: "A-FOD+", scale: 1 },
                { src: "/assets/ag/sym/products-4.png", name: "A-PASS", scale: 1 },
              ],
            },
            {
              label: "Concepts",
              symbols: [
                { src: "/assets/ag/sym/concepts-1.png", name: "AI", scale: 1.008 },
                { src: "/assets/ag/sym/concepts-2.png", name: "Monitoring", scale: 1.008 },
                { src: "/assets/ag/sym/concepts-3.png", name: "Detection", scale: 1.008 },
                { src: "/assets/ag/sym/concepts-4.png", name: "Customer", scale: 1.008 },
              ],
            },
            {
              label: "Icons",
              symbols: [
                { src: "/assets/ag/sym/icons-1.png", name: "Location", scale: 1.208 },
                { src: "/assets/ag/sym/icons-2.png", name: "Target", scale: 1.208 },
                { src: "/assets/ag/sym/icons-3.png", name: "Pointer", scale: 1.208 },
              ],
            },
            {
              label: "Decorators",
              symbols: [
                { src: "/assets/ag/sym/decorators-1.png", name: "Frame", scale: 1 },
                { src: "/assets/ag/sym/decorators-2.png", name: "Quotation", scale: 1 },
                { src: "/assets/ag/sym/decorators-3.png", name: "Carousel", scale: 1 },
              ],
            },
          ],
          caption:
            "Products; AI, monitoring, detection and customer; location, target and pointer; frame, quotation and carousel.",
        },
      ],
    },
    {
      name: "Website",
      slug: "website",
      title: "A homepage that opens on a runway scan.",
      text: "The website opens on the product at work: a scan marks foreign objects, birds and water on the runway before a plane takes off. Below it, a quote sits between the frame decorators, and each product appears with its framed symbol and its lockup.",
      figures: [
        {
          kind: "browser",
          url: "argosai.com",
          video: "/assets/ag/visit.mp4",
          poster: "/assets/ag/visit-poster.jpg",
          alt: "Screen recording of the ArgosAI homepage, scrolled from the hero to the footer",
          caption: "A visit to the homepage, from the hero to the footer.",
        },
        {
          kind: "browser",
          url: "argosai.com",
          video: "/assets/ag/hero.mp4",
          poster: "/assets/ag/hero-poster.jpg",
          alt: "Screen recording of the ArgosAI website hero: a scanning circle marks a foreign object, a bird and water on a runway, then a plane crosses",
          ratio: "2880/1520",
          bg: "#181818",
          caption:
            "The hero in motion: the scan finds foreign objects, birds and water on the runway, then a plane takes off.",
        },
      ],
    },
    {
      name: "Stationery",
      slug: "stationery",
      title: "Zero and One on paper.",
      text: "The stationery keeps to the two colors: a white letterhead and envelope, a black folder, and a business card that is white on one side and black on the other.",
      figures: [
        {
          kind: "row",
          columns: "1fr 1fr",
          images: [
            { src: "/assets/ag/letterhead.jpg", alt: "The ArgosAI letterhead and folder" },
            { src: "/assets/ag/folder.jpg", alt: "" },
          ],
        },
        {
          kind: "cardEnvelope",
          cards: ["/assets/ag/card-front.jpg", "/assets/ag/card-back.jpg"],
          envelope: "/assets/ag/envelope.jpg",
          alt: "The ArgosAI business card, front and back, and the envelope",
          caption: "Letterhead, folder, business card and envelope.",
        },
      ],
    },
  ],
  tools: "Sketch, WordPress, Underscores (_s)",
  credit: "In collaboration with Ozan.",
};
