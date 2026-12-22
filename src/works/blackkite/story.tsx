// Black Kite: the content of the case study. Text, figures and their order.
import type { Story } from "~/content/types";
import { Marks } from "./Marks";

export const story: Story = {
  hero: {
    title: "Cyber risk, made visible.",
    lede: "Black Kite rates the cyber risk of companies and their vendors from the outside, the way an attacker would see them, and gives each one a letter grade from A to F. I joined in November 2020 as the company's only designer, when it was still called NormShield, and stayed through its rebrand to Black Kite. My work was the visual language for those ratings: score graphics, charts, diagrams, icons, reports and most of the new website.",
    meta: [
      { label: "Role", value: ["Marketing Designer"] },
      { label: "Years", value: ["2020–2023"] },
      { label: "Scope", value: ["Website, reports, icons, diagrams, charts, motion"] },
    ],
  },
  opener: [
    {
      kind: "image",
      frame: "bleed",
      src: "/assets/bk/opener.svg",
      alt: "The Black Kite logo, the green bird and the light wordmark, on black",
    },
    { kind: "custom", node: <Marks /> },
  ],
  chapters: [
    {
      name: "Identity",
      slug: "identity",
      title: "The identity I worked within.",
      text: "The company is named after the black kite, a bird. Its logo combines three ideas: a cyber network, the bird in flight and an upward direction for growth. The bird is drawn as three chevrons, with every line ending in a node. The system runs on two dark greys with white text and one green, and five grade colors from deep green to dark red mark the ratings. Rift sets the headlines and Roboto everything else.",
      figures: [
        {
          kind: "boxes",
          rows: [
            [
              {
                src: "/assets/bk/logo-h-dark.svg",
                alt: "The Black Kite logo, horizontal, for dark backgrounds",
                ratio: 2.6667,
                bg: "#1A1A1A",
                pad: "6% 16%",
              },
              {
                src: "/assets/bk/logo-v-dark.svg",
                alt: "The Black Kite logo, vertical, for dark backgrounds",
                ratio: 1.3333,
                bg: "#1A1A1A",
                pad: "12%",
              },
              {
                src: "/assets/bk/symbol-dark.svg",
                alt: "The Black Kite symbol in green on black",
                ratio: 1.1667,
                bg: "#1A1A1A",
                pad: "16%",
              },
            ],
            [
              {
                src: "/assets/bk/logo-h-light.svg",
                alt: "The Black Kite logo, horizontal, for light backgrounds",
                ratio: 2.6667,
                bg: "#FFFFFF",
                pad: "6% 16%",
              },
              {
                src: "/assets/bk/logo-v-light.svg",
                alt: "The Black Kite logo, vertical, for light backgrounds",
                ratio: 1.3333,
                bg: "#FFFFFF",
                pad: "12%",
              },
              {
                src: "/assets/bk/symbol-light.svg",
                alt: "The Black Kite symbol in green on white",
                ratio: 1.1667,
                bg: "#FFFFFF",
                pad: "16%",
              },
            ],
          ],
          caption: "The logo, horizontal and vertical, and the bird on its own, each for dark and light grounds.",
        },
        {
          kind: "colors",
          rows: [
            {
              colors: [
                { name: "Green", hex: "#3DCC77", label: "white" },
                { name: "Base", hex: "#E6E6E6" },
              ],
            },
            {
              colors: [
                { name: "Grade A", hex: "#208541" },
                { name: "Grade B", hex: "#73AE42" },
                { name: "Grade C", hex: "#FBB415" },
                { name: "Grade D", hex: "#D14527" },
                { name: "Grade F", hex: "#800F15" },
              ],
              isPushed: true,
              labels: "white",
            },
            {
              colors: [
                { hex: "#101010" },
                { hex: "#212121" },
                { hex: "#343434" },
                { hex: "#606060" },
                { hex: "#8D8D8D" },
                { hex: "#B9B9B9" },
                { hex: "#E6E6E6" },
                { hex: "#FFFFFF" },
              ],
              isPushed: true,
            },
          ],
          caption:
            "Green and light, the colors of the logo on its usual dark ground. Under them, the neutrals from dark to light: the logo's dark, the website's two greys, three steps between, the logo's light and the white of the text. Then one color for each grade.",
        },
        {
          kind: "specimens",
          rows: [
            [{ src: "/assets/bk/specimen-rift.png", alt: "Rift specimen, Bold" }],
            [{ src: "/assets/bk/specimen-roboto.png", alt: "Roboto specimen, Bold, Medium and Regular" }],
          ],
          caption: "Rift for headlines, Roboto for everything else.",
        },
      ],
    },
    {
      name: "Scoring",
      slug: "scoring",
      title: "A visual for each kind of score.",
      text: "Black Kite reports risk as three scores, and I designed a visual for each in the five grade colors. Technical risk is a letter grade from A to F, shown inside a segmented ring and as bars that grow from A to F. Financial risk is a dollar range, with a marker that lands on the risk scale. Compliance is a percentage, shown as rings that fill to the level. The parser diagram shows step by step how a security questionnaire becomes a compliance rating, and the twenty risk categories each have a tile around the bird.",
      figures: [
        {
          kind: "boxes",
          rows: [
            [
              {
                src: "/assets/bk/ui-results.jpg",
                alt: "Technical cyber rating B-, probable financial impact with an annual risk of $12M most likely, and a 95% compliance rating",
                ratio: 2.6114,
                bg: "#0D0D0D",
                pad: "5%",
              },
            ],
          ],
          caption:
            "The three scores side by side: the technical rating, the financial impact and the compliance rating.",
        },
        {
          kind: "boxes",
          rows: [
            [
              {
                video: "/assets/bk/mo-risk.mp4",
                alt: "Grade bars grow from A to F: an F is eight times more likely to be breached",
                ratio: 1.4458,
                bg: "#111111",
              },
              {
                video: "/assets/bk/mo-annual-financial-risk.mp4",
                alt: "The annual financial risk scale: the most likely loss counts up to $31.1M as the marker moves",
                ratio: 2.6087,
                bg: "#0D0D0D",
              },
            ],
          ],
          isSeparate: true,
          caption: "The grade bars, from A to F, and the annual risk landing on its scale.",
        },
        {
          kind: "boxes",
          rows: [
            [
              {
                video: "/assets/bk/mo-triple-compliance-circle.mp4",
                alt: "Three compliance rings fill: NIST 800-53, GDPR and PCI-DSS",
                ratio: 1.6267,
                bg: "#0D0D0D",
              },
              {
                src: "/assets/bk/ui-cmmc.jpg",
                alt: "Compliance and completeness across frameworks, from NIST 800-53 to OTA 2017, beside a 97% compliance ring",
                ratio: 2.9628,
                bg: "#0D0D0D",
                pad: "5%",
              },
            ],
          ],
          isSeparate: true,
          caption: "Compliance rings for three frameworks, and compliance across all of them.",
        },
        {
          kind: "boxes",
          rows: [
            [
              {
                src: "/assets/bk/ui-parser.jpg",
                alt: "How the parser works: from a questionnaire or policy to the compliance rating, unique and with an analyst",
                ratio: 3.9316,
                bg: "#0D0D0D",
                pad: "5%",
              },
            ],
          ],
          caption: "The parser, step by step: from a questionnaire or policy to the compliance rating.",
        },
        {
          kind: "boxes",
          rows: [
            [
              {
                src: "/assets/bk/board.jpg",
                alt: "The twenty risk categories as icon tiles around the bird: patch management, application security, DNS health and more",
                ratio: 1,
                bg: "#0D0D0D",
              },
            ],
          ],
          caption: "The twenty risk categories around the bird, one tile each.",
        },
      ],
    },
    {
      name: "Industries",
      slug: "industries",
      title: "The same charts, at industry scale.",
      text: "For the website I reduced the dashboard to its findings and scores. The same chart vocabulary scales from one company to whole industries: the financial risk of each kind of vendor on one scale, and the Ransomware Susceptibility Index with one curve per industry.",
      figures: [
        {
          kind: "boxes",
          rows: [
            [
              {
                src: "/assets/bk/ui-dashboard.jpg",
                alt: "A simplified dashboard: critical findings, annualized risk, the B- score, the compliance level and the cyber breach index",
                ratio: 1.0435,
                bg: "#F4F6F5",
              },
            ],
          ],
          caption: "The dashboard, simplified for the website.",
        },
        {
          kind: "boxes",
          rows: [
            [
              {
                src: "/assets/bk/ui-financial.jpg",
                alt: "Financial risk for data management, IT solutions and software vendors, minimum to maximum",
                ratio: 2.4242,
                bg: "#FFFFFF",
                pad: "3%",
              },
            ],
          ],
          caption: "Financial risk by kind of vendor, from minimum to maximum.",
        },
        {
          kind: "grid",
          columns: 2,
          style: "padded",
          items: [
            { src: "/assets/bk/rsi-1.jpg", alt: "Ransomware Susceptibility Index, Fortune 100 companies" },
            { src: "/assets/bk/rsi-2.jpg", alt: "Ransomware Susceptibility Index, pharma companies" },
            { src: "/assets/bk/rsi-3.jpg", alt: "Ransomware Susceptibility Index, automotive companies" },
            { src: "/assets/bk/rsi-4.jpg", alt: "Ransomware Susceptibility Index, software vendors" },
          ],
          caption:
            "The Ransomware Susceptibility Index, one curve per industry, with the average and the critical threshold.",
        },
      ],
    },
    {
      name: "Diagrams",
      slug: "diagrams",
      title: "What sits behind a grade.",
      text: "The diagrams explain how a grade is produced: where the data comes from, how a domain's assets are discovered, and how risk is converted into dollars with the FAIR model. I drew them with one set of boxes, lines and colors, on the website's black.",
      figures: [
        {
          kind: "boxes",
          rows: [
            [
              {
                src: "/assets/bk/dg-architecture.jpg",
                alt: "The platform architecture: collectors and crawlers, databases, scanners, reports and analytics, and an example company scorecard",
                ratio: 1.2121,
                bg: "#0D0D0D",
              },
              {
                src: "/assets/bk/dg-asset-discovery.jpg",
                alt: "Asset discovery: from the main domain to DNS, subdomains, pages and IP assets, color-coded by type",
                ratio: 1.296,
                bg: "#0D0D0D",
                pad: "6%",
              },
            ],
            [
              {
                src: "/assets/bk/dg-fair.jpg",
                alt: "The FAIR map: annualized risk broken into loss event frequency and loss magnitude, down to the factors",
                ratio: 1.4599,
                bg: "#212121",
              },
            ],
          ],
          groups: [2],
          caption: "The architecture, asset discovery, and the FAIR map.",
        },
      ],
    },
    {
      name: "Motion",
      slug: "motion",
      title: "Explainers that build step by step.",
      text: "I designed the website's explainers as animations. The indicators circle ransomware, the Venn diagram of technical, financial and compliance risk forms around the bird, and the illustrations assemble piece by piece.",
      figures: [
        {
          kind: "boxes",
          rows: [
            [
              {
                video: "/assets/bk/mo-ransomware.mp4",
                alt: "Ransomware at the center, its indicators circling around it",
                ratio: 1,
                bg: "#0D0D0D",
              },
              {
                video: "/assets/bk/mo-venn.mp4",
                alt: "A green circle with the bird splits into three: technical, financial and compliance",
                ratio: 1,
                bg: "#1E1E1E",
              },
            ],
            [
              {
                video: "/assets/bk/mo-artificial-intelligence-network.mp4",
                alt: "A circuit board fills in: the world, the lock, the shield, the computer, then the AI core",
                ratio: 1,
                bg: "#0D0D0D",
              },
              {
                video: "/assets/bk/mo-overlapping-cross-correlation.mp4",
                alt: "Two squares overlap and their risk dials fill in around a green tick",
                ratio: 1,
                bg: "#0D0D0D",
              },
              {
                video: "/assets/bk/mo-sharing-with-trust.mp4",
                alt: "Users on a laptop, a handshake in a browser, and arrows that share between them",
                ratio: 1,
                bg: "#0D0D0D",
              },
              {
                video: "/assets/bk/mo-triple-security-bar.mp4",
                alt: "Three isometric bars rise along a green arrow and a shield lands on top",
                ratio: 1,
                bg: "#0D0D0D",
              },
            ],
          ],
          caption: "Ransomware indicators and the Venn diagram; then AI, correlation, trusted sharing and security.",
        },
      ],
    },
    {
      name: "Icons",
      slug: "icons",
      title: "About 50 icons in one line style.",
      text: "I drew about 50 icons for the website in one style: a white line with a green gradient, on black. Shown here are 28 of them, from shields and aircraft to people, documents and tools.",
      figures: [
        {
          kind: "iconGrid",
          icons: [
            { src: "/assets/bk/icon-shield.png", alt: "A shield with a dollar sign" },
            { src: "/assets/bk/icon-shield-credibility.png", alt: "A shield with a check" },
            { src: "/assets/bk/icon-shield-visibility.png", alt: "A shield with an eye" },
            { src: "/assets/bk/icon-shield-ransomware.png", alt: "A shield with an R" },
            { src: "/assets/bk/icon-shield-aviator.png", alt: "A shield with a plane" },
            { src: "/assets/bk/icon-risk-management.png", alt: "A browser with a shield" },
            { src: "/assets/bk/icon-unlock.png", alt: "An open lock" },
            { src: "/assets/bk/icon-flight-runway.png", alt: "A plane on a runway" },
            { src: "/assets/bk/icon-flight-swarm.png", alt: "Three planes" },
            { src: "/assets/bk/icon-road.png", alt: "A road between two pins" },
            { src: "/assets/bk/icon-steps.png", alt: "Steps along a path" },
            { src: "/assets/bk/icon-expand.png", alt: "A square expanding" },
            { src: "/assets/bk/icon-levels.png", alt: "Bars rising in levels" },
            { src: "/assets/bk/icon-competition.png", alt: "A flag on a mountain" },
            { src: "/assets/bk/icon-handshake.png", alt: "A handshake" },
            { src: "/assets/bk/icon-money.png", alt: "Coins over an open hand" },
            { src: "/assets/bk/icon-star.png", alt: "A star over an open hand" },
            { src: "/assets/bk/icon-3d-value.png", alt: "A box with a lid" },
            { src: "/assets/bk/icon-lightbulb.png", alt: "A lightbulb" },
            { src: "/assets/bk/icon-support.png", alt: "A head with a headset" },
            { src: "/assets/bk/icon-question.png", alt: "A question mark" },
            { src: "/assets/bk/icon-doc.png", alt: "A document" },
            { src: "/assets/bk/icon-contract.png", alt: "A contract with a check" },
            { src: "/assets/bk/icon-book-star.png", alt: "A book with a star" },
            { src: "/assets/bk/icon-news.png", alt: "A video camera" },
            { src: "/assets/bk/icon-press-release.png", alt: "A megaphone on a laptop" },
            { src: "/assets/bk/icon-domain.png", alt: "A globe with www" },
            { src: "/assets/bk/icon-tasks.png", alt: "A task list" },
          ],
          caption: "Shields; flight and progress; people and value; documents and media.",
        },
      ],
    },
    {
      name: "Website",
      slug: "website",
      title: "About 40 pages on one system.",
      text: "I designed most of the new website, about 40 pages, and kept them consistent through the rename: black pages, green accents and Rift headlines. The same system covers the mega menu, the about-page illustrations and the covers for research, product pages and case studies. I also ran the Lighthouse audits and fixes twice, on the old site and again on the new one, raising Performance, Accessibility, Best Practices and SEO from red and yellow to 95 or higher, and moved the site's analytics to the new domain.",
      figures: [
        {
          kind: "boxes",
          rows: [
            [
              {
                src: "/assets/bk/web-menu.jpg",
                alt: "The mega menu over the homepage hero: platform, solutions and industries",
                ratio: 2.097,
                bg: "#0D0D0D",
              },
              {
                src: "/assets/bk/popup.jpg",
                alt: "Pop-up card: uncover your susceptibility to ransomware, free RSI rating",
                ratio: 0.6667,
                bg: "#0D0D0D",
              },
            ],
          ],
          caption: "The mega menu, and the pop-up that offers a free ransomware rating.",
        },
        {
          kind: "beforeAfter",
          items: [
            {
              label: "Before",
              src: "/assets/bk/web-old.jpg",
              alt: "The platform overview page, before its redesign",
              ratio: 1.2308,
            },
            {
              label: "After",
              src: "/assets/bk/web-new.jpg",
              alt: "The platform overview page, after its redesign",
              ratio: 1.4739,
            },
          ],
          caption: "The platform overview, before and after its redesign.",
        },
        {
          kind: "grid",
          columns: 3,
          items: [
            {
              src: "/assets/bk/about-mission.jpg",
              alt: "Our mission: a hand reaching into green rings around the bird",
            },
            { src: "/assets/bk/about-strategy.jpg", alt: "Our strategy: a rising green chart over an open hand" },
            { src: "/assets/bk/about-vision.jpg", alt: "Our vision: a green ring of icons over an open hand" },
          ],
          caption: "Mission, strategy and vision, for the about page.",
        },
        {
          kind: "grid",
          columns: 4,
          style: "set",
          items: [
            { src: "/assets/bk/visual-1.jpg", alt: "A shield with a keyhole" },
            { src: "/assets/bk/visual-2.jpg", alt: "A circuit in a circle" },
            { src: "/assets/bk/visual-3.jpg", alt: "Two links of a chain" },
            { src: "/assets/bk/visual-4.jpg", alt: "A rising arrow over pixels" },
            { src: "/assets/bk/visual-5.jpg", alt: "A cloud forming from pixels" },
            { src: "/assets/bk/visual-6.jpg", alt: "The globe, with pixels streaming into it" },
            { src: "/assets/bk/visual-7.jpg", alt: "A dollar sign in a ring, from pixels" },
            { src: "/assets/bk/visual-8.jpg", alt: "Connected cubes over streams of code" },
          ],
          caption: "Website visuals: one subject each, lit in green on black.",
        },
        {
          kind: "boxes",
          rows: [
            [
              { src: "/assets/bk/cover-1.jpg", alt: "Black Kite Research cover", ratio: 2, bg: "#0D0D0D" },
              { src: "/assets/bk/cover-2.jpg", alt: "Cyber risk in financial terms cover", ratio: 2, bg: "#0D0D0D" },
            ],
            [
              {
                src: "/assets/bk/cover-3.jpg",
                alt: "Questionnaire and compliance correlation cover",
                ratio: 2,
                bg: "#0D0D0D",
              },
              { src: "/assets/bk/cover-4.jpg", alt: "Technical cyber risk score cover", ratio: 2, bg: "#0D0D0D" },
            ],
            [
              { src: "/assets/bk/cover-5.jpg", alt: "Carlsberg case study cover", ratio: 1.7778, bg: "#FFFFFF" },
              { src: "/assets/bk/cover-6.jpg", alt: "Ellie Mae case study cover", ratio: 1.7778, bg: "#FFFFFF" },
            ],
          ],
          groups: [2, 1],
          caption: "Covers for the website: research, product pages and case studies.",
        },
      ],
    },
    {
      name: "Reports",
      slug: "reports",
      title: "One template, about ten reports.",
      text: "I built one report template, and about ten technical research reports were produced from it, covering ransomware risk by industry and third-party risk for credit unions. Each has a black cover with a green bracket, the grade colors inside, and a data kit of charts for its launch.",
      figures: [
        {
          kind: "fades",
          columns: "0.7072fr 0.7072fr 0.7072fr 0.7728fr",
          sets: [
            {
              alt: "Ransomware risk in automotive manufacturing: the cover and a page of findings",
              pages: ["/assets/bk/rep-1-1.jpg", "/assets/bk/rep-1-5.jpg"],
            },
            {
              alt: "The ransomware risk pulse for pharmaceutical manufacturing: the cover and a page of findings",
              pages: ["/assets/bk/rep-2-1.jpg", "/assets/bk/rep-2-5.jpg"],
            },
            {
              alt: "Fortune 100 ransomware risk: the cover and a page of findings",
              pages: ["/assets/bk/rep-3-1.jpg", "/assets/bk/rep-3-4.jpg"],
            },
            {
              alt: "Third-party risk for credit unions and their vendors: the cover and the financial risk page",
              pages: ["/assets/bk/rep-4-1.jpg", "/assets/bk/rep-4-7.jpg"],
            },
          ],
          caption: "Automotive, pharmaceutical, Fortune 100 and credit unions: the cover, then a page inside.",
        },
        {
          kind: "boxes",
          rows: [
            [
              {
                src: "/assets/bk/cover-7.jpg",
                alt: "Whitepaper cover: ransomware risk in automotive manufacturing",
                ratio: 1.7795,
                bg: "#0D0D0D",
              },
              {
                src: "/assets/bk/cover-8.jpg",
                alt: "Whitepaper cover: the ransomware risk pulse for the energy sector",
                ratio: 1.7795,
                bg: "#0D0D0D",
              },
              {
                src: "/assets/bk/cover-9.jpg",
                alt: "Whitepaper cover: Fortune 100 ransomware risk revealed",
                ratio: 1.7795,
                bg: "#0D0D0D",
              },
            ],
          ],
          caption: "Whitepaper covers for the automotive, energy and Fortune 100 reports.",
        },
        {
          kind: "boxes",
          rows: [
            [
              { src: "/assets/bk/kit-1.jpg", alt: "Geographic hotspots of ransomware", ratio: 1.1797, bg: "#0D0D0D" },
              {
                src: "/assets/bk/kit-2.jpg",
                alt: "Ransomware perpetrators unmasked",
                ratio: 0.9984,
                bg: "#0D0D0D",
                pad: "6%",
              },
              { src: "/assets/bk/kit-3.jpg", alt: "Industry breakdown", ratio: 1.0145, bg: "#0D0D0D" },
              {
                src: "/assets/bk/kit-4.jpg",
                alt: "RSI breakdown for the IT industry",
                ratio: 0.9987,
                bg: "#0D0D0D",
                pad: "6%",
              },
            ],
            [
              { src: "/assets/bk/kit-5.jpg", alt: "Spotlight on ransomware indicators", ratio: 1.9347, bg: "#0D0D0D" },
              { src: "/assets/bk/kit-6.jpg", alt: "Ransomware strikes industry-wide", ratio: 1.9347, bg: "#0D0D0D" },
            ],
            [
              {
                src: "/assets/bk/kit-7.jpg",
                alt: "Geographical preferences of ransomware groups",
                ratio: 2.1333,
                bg: "#0D0D0D",
              },
              {
                src: "/assets/bk/kit-8.jpg",
                alt: "Industry-wide RSI breakdown",
                ratio: 2.108,
                bg: "#0D0D0D",
                pad: "2.4% 3%",
              },
            ],
          ],
          groups: [1, 2],
          caption: "The data kit: every chart of a report, on black, ready to share.",
        },
      ],
    },
    {
      name: "Results",
      slug: "results",
      title: "One designer, the whole rollout.",
      text: "From the website to the last report, the rollout of the new brand was designed by one person.",
      figures: [],
      stats: [
        { value: "~40", spoken: "About 40", label: "pages in the new website" },
        { value: "95+", spoken: "95 or higher", label: "score in all Lighthouse categories" },
        { value: "~10", spoken: "About 10", label: "reports from one template" },
        { value: "40+", spoken: "Over 40", label: "technical visuals" },
      ],
    },
  ],
  tools: "Sketch, Photoshop, Google Analytics, HubSpot, Semrush, Yoast SEO, HTML, CSS",
  credit: "Ozan wrote the code for the animations and transitions.",
};
