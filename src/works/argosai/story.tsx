// ArgosAI: the content of the case study. Text, figures and their order.
import type { Story } from "~/content/types";
import { Marks } from "./Marks";

export const story: Story = {
  hero: {
    title: "The eye that never sleeps.",
    lede: "ArgosAI watches airport airsides with AI-powered cameras, looking for foreign objects and irregularities. It had a few very large customers, major-city airports, and no real brand or website. As a freelance brand designer, I worked with Ozan on the identity and the product family, and the identity carried into the website.",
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
      title: "A myth, a camera, one mark.",
      text: 'The name comes from Argos (most famously Argus Panoptes, "the all-seeing"), the watcher of Greek myth. So the logo is a camera and an eye at once, and the white inside it also reads as the body of a figure standing watch. ArgosAI works in airside inspection, a highly regulated vertical with no tolerance for risk: no room for error, everything ones and zeros. So the brand is black and white.',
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
      title: "Four names, one family.",
      text: "A-PASS, A-FOD, A-FOD+ and A-CAM were named before we arrived. We made them a family: one signal color per product, and lockups that carry the short names.",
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
      title: "One lens, many signs.",
      text: "Every product symbol is the lens with one sign inside it, in its product's color. The same rings, brackets and frames make the concept icons, the interface icons and the decorators.",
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
      title: "Black and white, all the way out.",
      text: "The website carries the system online: a black hero, the quote held between the frame decorators, and each product shown with its symbol in a frame and its lockup.",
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
      title: "Black and white, on paper.",
      text: "The corporate identity keeps to the two colors: a white letterhead and envelope, a black folder, and a business card that is white on one side and black on the other.",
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
