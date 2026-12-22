// SOCRadar: the content of the case study. Text, figures and their order.
import type { Story } from "~/content/types";
import { Marks } from "./Marks";

export const story: Story = {
  hero: {
    title: "The identity SOCRadar went to market with.",
    lede: "SOCRadar is a cyber threat intelligence company. In 2020 it was at the proof-of-concept stage, with an early logo and no website yet. I worked on the identity as a freelancer, then joined as the company's first designer. Over two years the work grew into a named family of three products, a first website of about 170 pages and about 30 whitepapers, briefs and reports.",
    meta: [
      { label: "Role", value: ["Brand Designer", "Marketing Designer"] },
      { label: "Years", value: ["2020–2022"] },
      { label: "Scope", value: ["Identity, product family, illustration, diagrams, website, documents"] },
    ],
  },
  opener: [
    {
      kind: "image",
      frame: "bleed",
      src: "/assets/soc/opener.jpg",
      alt: "The SOCRadar logo in white with its red radar arcs, on navy",
    },
    { kind: "custom", node: <Marks /> },
  ],
  chapters: [
    {
      name: "Identity",
      slug: "identity",
      title: "A radar inside the name.",
      text: "We started the redesign from the name: the O of SOC became a radar, sending its signal out in two arcs above and two below. Red is the signal and a deep navy is the name, with a warm and a cool set of tints beneath them. The typefaces are Isidora Sans and SF Pro Display.",
      figures: [
        {
          kind: "boxes",
          rows: [
            [
              { src: "/assets/soc/logo.png", alt: "The SOCRadar logo", ratio: 2.4, bg: "#FFFFFF", pad: "9% 12%" },
              {
                src: "/assets/soc/brandmark.png",
                alt: "The SOCRadar brandmark: two red rings",
                ratio: 1,
                bg: "#FFFFFF",
                pad: "22%",
              },
            ],
          ],
          caption: "The logo, and the radar on its own.",
        },
        {
          kind: "boxes",
          rows: [
            [
              {
                src: "/assets/soc/redesign.png",
                alt: "The SOCRadar logo before the redesign, in 2018, and after it, in 2020",
                ratio: 4.5,
                bg: "#FFFFFF",
                pad: "4% 16%",
              },
            ],
          ],
          caption: "The logo before and after: 2018 and 2020.",
        },
        {
          kind: "colors",
          rows: [
            {
              colors: [
                { name: "Signal red", hex: "#FF5462" },
                { name: "Surface blue", hex: "#424266" },
              ],
            },
            {
              colors: [
                { hex: "#FF6E7A" },
                { hex: "#FFE6E8" },
                { hex: "#F5F5F7" },
                { hex: "#D0D0D9" },
                { hex: "#828299" },
                { hex: "#606080" },
              ],
            },
            {
              colors: [
                { name: "ThreatFusion", hex: "#38FFF0" },
                { name: "RiskPrime", hex: "#AAFF4A" },
                { name: "AttackMapper", hex: "#FF72F0" },
              ],
              isPushed: true,
              labels: "dark",
            },
          ],
          caption:
            "The red of the signal and the navy of the name lead. Under them, their tints; set apart, the three product colors.",
        },
        {
          kind: "specimens",
          rows: [
            [{ src: "/assets/soc/specimen-isidora.png", alt: "Isidora Sans specimen, Bold" }],
            [{ src: "/assets/soc/specimen-sfpro.png", alt: "SF Pro Display specimen, Bold and Regular" }],
          ],
          caption: "Isidora Sans and SF Pro Display.",
        },
      ],
    },
    {
      name: "Illustration",
      slug: "illustration",
      title: "Drawing an attack surface.",
      text: "An attack surface is an abstract idea, so the illustrations show the ordinary things it is made of: mail, cloud, servers, passwords, cards and domains. We drew them twice, as flat pieces around the logo and as one isometric scene. The application icons follow the same thinking: a browser window with a red sign.",
      figures: [
        {
          kind: "boxes",
          rows: [
            [
              {
                src: "/assets/soc/illus-3d.png",
                alt: "An isometric illustration: a radar tower between a green shield and a blue eye, linked to cards of everyday assets",
                ratio: 1.63,
                bg: "#FFFFFF",
                pad: "5%",
              },
              {
                src: "/assets/soc/illus-2d.png",
                alt: "Flat illustrations of mail, cloud, servers, a fingerprint, passwords, cards and domains around the SOCRadar logo",
                ratio: 1.63,
                bg: "#FFFFFF",
                pad: "5%",
              },
            ],
          ],
          caption: "The same things, in 3D and flat.",
        },
        {
          kind: "boxes",
          rows: [
            [
              {
                images: [
                  { src: "/assets/soc/appicon-1.png", alt: "Application icon: a browser window with a padlock" },
                  { src: "/assets/soc/appicon-2.png", alt: "Application icon: a browser window with a shield" },
                  { src: "/assets/soc/appicon-3.png", alt: "Application icon: a browser window with a bug" },
                  { src: "/assets/soc/appicon-4.png", alt: "Application icon: a browser window with a cloud" },
                  {
                    src: "/assets/soc/appicon-5.png",
                    alt: "Application icon: a browser window with a group of people",
                  },
                ],
                ratio: 4.5,
                bg: "#FFFFFF",
                pad: "0 6%",
              },
            ],
          ],
          caption: "Application icons: a browser window with a red sign.",
        },
      ],
    },
    {
      name: "Products",
      slug: "products",
      title: "One construction for three products.",
      text: "Three product domains had to read as one family and still be told apart at a glance. I named them ThreatFusion, RiskPrime and AttackMapper. We built all three on one construction: the same rounded square and shield on a deep navy base, with one icon and one accent color each. ThreatFusion has an eye in cyan, RiskPrime a hand in green and AttackMapper brackets in magenta.",
      figures: [
        {
          kind: "grid",
          columns: 3,
          style: "cards",
          items: [
            {
              src: "/assets/soc/mark-threatfusion.png",
              alt: "The ThreatFusion icon: an eye in cyan inside a shield",
              name: "ThreatFusion",
              detail: "Cyber Threat Intelligence",
              bg: "#38FFF0",
            },
            {
              src: "/assets/soc/mark-riskprime.png",
              alt: "The RiskPrime icon: a hand with a green shield",
              name: "RiskPrime",
              detail: "Digital Risk Protection",
              bg: "#AAFF4A",
            },
            {
              src: "/assets/soc/mark-attackmapper.png",
              alt: "The AttackMapper icon: a shield inside magenta brackets",
              name: "AttackMapper",
              detail: "Attack Surface Management",
              bg: "#FF72F0",
            },
          ],
        },
        {
          kind: "grid",
          columns: 2,
          items: [
            { src: "/assets/soc/card-platform.jpg", alt: "The SOCRadar platform card" },
            { src: "/assets/soc/card-threatfusion.jpg", alt: "The ThreatFusion card in cyan" },
            { src: "/assets/soc/card-riskprime.jpg", alt: "The RiskPrime card in green" },
            { src: "/assets/soc/card-attackmapper.jpg", alt: "The AttackMapper card in magenta" },
          ],
          caption: "One card per product, and one for the platform.",
        },
        {
          kind: "boxes",
          rows: [
            [
              {
                src: "/assets/soc/marketecture.png",
                alt: "The SOCRadar marketecture: three products around one platform, each with its capabilities",
                ratio: 1.661,
                bg: "#FFFFFF",
                pad: "8%",
              },
            ],
          ],
          caption: "The marketecture.",
        },
      ],
    },
    {
      name: "Website",
      slug: "website",
      title: "The first website, about 170 pages.",
      text: "SOCRadar's first website had about 170 pages. I designed the layouts and built every page in WordPress with Elementor, illustrated with the attack-surface set.",
      figures: [
        {
          kind: "browser",
          url: "socradar.io",
          video: "/assets/soc/visit.mp4",
          poster: "/assets/soc/visit-poster.jpg",
          alt: "Screen recording of the SOCRadar website: the home, ThreatFusion, modules and resources pages, scrolled one after another",
          caption: "A visit to the site: Home, ThreatFusion, Modules and Resources.",
        },
        {
          kind: "phones",
          screens: [
            { src: "/assets/soc/phone-home.jpg", alt: "The SOCRadar homepage on a phone" },
            { src: "/assets/soc/phone-threatfusion.jpg", alt: "The ThreatFusion page on a phone" },
            { src: "/assets/soc/phone-resources.jpg", alt: "The resources page on a phone" },
          ],
          caption: "The same pages on a phone.",
        },
      ],
    },
    {
      name: "Resources",
      slug: "resources",
      title: "One document system for every PDF.",
      text: "Whitepapers, solution briefs, case studies and reports share one layout system in the site's navy and red. I designed about 30 of them.",
      figures: [
        {
          kind: "fades",
          sets: [
            {
              alt: "A white paper on why to run a proof of value, two pages",
              pages: ["/assets/soc/docs/white-1.jpg", "/assets/soc/docs/white-2.jpg"],
            },
            {
              alt: "The all-in-one solution brief, pages 4 and 9",
              pages: ["/assets/soc/docs/aio-4.jpg", "/assets/soc/docs/aio-9.jpg"],
            },
            {
              alt: "A solution brief, two pages",
              pages: ["/assets/soc/docs/brief-1.jpg", "/assets/soc/docs/brief-2.jpg"],
            },
            { alt: "A case study, two pages", pages: ["/assets/soc/docs/case-1.jpg", "/assets/soc/docs/case-2.jpg"] },
          ],
          caption:
            "A white paper on why to run a proof of value, then the all-in-one solution brief, a solution brief and a case study.",
        },
      ],
    },
    {
      name: "Marketing",
      slug: "marketing",
      title: "A map of the whole offering for sales.",
      text: "The same navy and red went into the material for marketing and sales: webinar banners for social, and one map of every product, service and integration for the sales team.",
      figures: [
        {
          kind: "image",
          frame: "bleed",
          src: "/assets/soc/webinar.jpg",
          alt: "A SOCRadar webinar banner with two speakers",
          caption: "A webinar banner, made for social sharing.",
        },
        {
          kind: "image",
          frame: "padded",
          isTight: true,
          src: "/assets/soc/products-services.png",
          alt: "The SOCRadar products and services map: products, services and add-ons, and integrations",
          caption: "The products and services map, made for sales.",
        },
      ],
    },
    {
      name: "Results",
      slug: "results",
      title: "Still in use, seven years on.",
      text: "SOCRadar still uses the brand, after raising over $30M and reaching over 25,000 customers in 150 countries.",
      figures: [],
      stats: [
        { value: "3", label: "products named and branded" },
        { value: "~170", spoken: "About 170", label: "pages in the first website" },
        { value: "~30", spoken: "About 30", label: "marketing resources" },
        { value: "7", label: "years on, still in use" },
      ],
    },
  ],
  tools: "Sketch, Procreate, Google Slides, WordPress, Elementor, Google Analytics",
  credit: "In collaboration with Ozan.",
};
