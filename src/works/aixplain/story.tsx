// aiXplain: the content of the case study. Text, figures and their order.
import type { Story } from "~/content/types";
import { BlogWall } from "./BlogWall";
import { DocWall } from "./DocWall";
import { LogoVersions } from "./LogoVersions";
import { LoveLetter } from "./LoveLetter";
import { rows as colorRows } from "./colors";
import { ProductHunt } from "./ProductHunt";
import { ProductMarks } from "./ProductMarks";
import { SlideWall } from "./SlideWall";
import { SymbolCycler } from "./SymbolCycler";
import { ThumbnailLoop } from "./ThumbnailLoop";

export const story: Story = {
  hero: {
    title: "What happens after the logo?",
    lede: "aiXplain promised enterprises freedom without chaos: any AI model or tool, without losing safety. I joined in December 2022, in the middle of its rebrand, as the only designer on a three-person marketing team. The new logo and palette were ready. Almost nothing that used them existed yet. By the time I left, about 2,000 pieces had shipped, and sales, product and executives were making their own decks.",
    meta: [
      { label: "Role", value: ["Brand Designer", "Marketing Designer"] },
      { label: "Years", value: ["2022–2026"] },
      { label: "Team", value: ["Three-person marketing team"] },
      {
        label: "Scope",
        value: ["Brand guidelines, product brands, audiences, launches, social, print, templates, diagrams"],
      },
    ],
  },
  opener: [
    {
      kind: "image",
      frame: "bleed",
      src: "/assets/aix/logo-pill.jpg",
      alt: "The new aiXplain logo in its eight-color pill",
    },
    { kind: "custom", node: <SymbolCycler /> },
  ],
  chapters: [
    {
      name: "Identity",
      slug: "identity",
      title: "Eight colors for everyone who builds with AI.",
      text: "The identity I joined with went public in May 2023 with one mission: AI for everyone. Its eight colors stand for the whole range of people building with AI, from no-code builders to AI scientists, and the X stretches because the field never sits still. Ozan and I gave every color a job and every typeface a role, and I designed and built the first brand guidelines page.",
      figures: [
        { kind: "custom", node: <LogoVersions />, caption: "The logo and the brandmark in four versions. Dark leads." },
        {
          kind: "image",
          frame: "bleed",
          src: "/assets/aix/logo-blueprint.jpg",
          alt: "The aiXplain logo on its construction grid",
        },
        {
          kind: "colors",
          rows: colorRows,
          caption:
            "Dark, common and light, the colors of every logo version, sit beside the gradient, the brand's most used color element. Then the eight colors that make it, each with a day job, one for a product, one for an asset. The neutrals run as one blue-grey scale from dark to light.",
        },
        {
          kind: "specimens",
          rows: [
            [{ src: "/assets/aix/type/specimen-gilroy.png", alt: "Gilroy specimen: Semibold, Medium and Regular" }],
            [
              { src: "/assets/aix/type/specimen-inter.png", alt: "Inter specimen, Regular" },
              { src: "/assets/aix/type/specimen-kufi.png", alt: "Noto Kufi Arabic specimen, Regular" },
            ],
          ],
          caption:
            "Three typefaces, one job each: Gilroy for the brand, Inter for the interface and Noto Kufi Arabic for Arabic.",
        },
      ],
    },
    {
      name: "Product brands",
      slug: "product-brands",
      title: "The palette followed the product.",
      text: "The first platform had six products, each with its own mark and its own color. When they merged into Studio, their colors merged too. Ozan and I drew the new family as vertical bars in all eight colors on one grid, one silhouette per product. Each mark then grew into a small brand of its own: a wallpaper, a card, a cover.",
      figures: [
        { kind: "custom", node: <ProductMarks suite="legacy" note="One color per product." /> },
        {
          kind: "grid",
          columns: 3,
          items: [
            {
              src: "/assets/aix/v3/wall-teaser.jpg",
              alt: "The aiXplain wallpaper: the logo in its pill, with the five marks",
            },
            {
              src: "/assets/aix/v3/wall-discover.jpg",
              alt: "Discover wallpaper: the mark over its product card, with one line on what it does",
            },
            {
              src: "/assets/aix/v3/wall-benchmark.jpg",
              alt: "Benchmark wallpaper: the mark over its product card, with one line on what it does",
            },
            {
              src: "/assets/aix/v3/wall-automode.jpg",
              alt: "AutoMode wallpaper: the mark over its product card, with one line on what it does",
            },
            {
              src: "/assets/aix/v3/wall-finetune.jpg",
              alt: "FineTune wallpaper: the mark over its product card, with one line on what it does",
            },
            {
              src: "/assets/aix/v3/wall-design.jpg",
              alt: "Design wallpaper: the mark over its product card, with one line on what it does",
            },
          ],
          caption:
            "Each product as a wallpaper: its mark and name in its color, a card from the product, one line on what it does.",
        },
        { kind: "custom", node: <ProductMarks suite="new" note="Every color in every symbol." /> },
        {
          kind: "boxes",
          rows: [
            [
              {
                src: "/assets/aix/v3/pp-studio.jpg",
                alt: "The Studio cover: its symbol on the striped bars",
                ratio: 2,
                bg: "#1C2126",
              },
              { src: "/assets/aix/v3/pp-chat.jpg", alt: "The Chat cover on the striped bars", ratio: 2, bg: "#1C2126" },
              {
                src: "/assets/aix/v3/pp-bel-esprit.jpg",
                alt: "The Bel Esprit cover on the striped bars",
                ratio: 2,
                bg: "#1C2126",
              },
            ],
          ],
          caption: "When the products merged into Studio, the stripes became every product's cover.",
        },
      ],
    },
    {
      name: "Audiences",
      slug: "audiences",
      title: "One platform, three people.",
      text: "aiXplain spoke to developers, AI scientists and executives at once, and each of them wanted something different. I gave each one a character, a color and the icon of their work: turquoise and code for the developer, coral and a chart for the scientist, orange and a briefcase for the executive. The three carried banners, teasers and a landing page each, and every landing page explained the product in the same dark diagram style.",
      figures: [
        {
          kind: "videoWithImages",
          video: "/assets/aix/v2/personas.mp4",
          poster: "/assets/aix/v2/personas-poster.jpg",
          alt: "Three personas take turns: I am a developer, I am an AI scientist, I am an executive",
          images: [
            {
              src: "/assets/aix/v3/persona-banner-developer.jpg",
              alt: "I am a developer: I want to design AI pipelines with no-code to generate AI-powered API endpoints for my app",
            },
            {
              src: "/assets/aix/v3/persona-banner-scientist.jpg",
              alt: "I am an AI scientist: I need to access advanced AI tools to evaluate, improve and scale my solution",
            },
            {
              src: "/assets/aix/v3/persona-banner-enterprise.jpg",
              alt: "I am an executive: I need a talented team of specialists who will build me AI business solutions",
            },
          ],
          caption: "The personas, and the line each one speaks.",
        },
        {
          kind: "grid",
          columns: 3,
          items: [
            { src: "/assets/aix/v3/persona-teaser-1.jpg", alt: "aiXplain for developers" },
            { src: "/assets/aix/v3/persona-teaser-2.jpg", alt: "aiXplain for AI scientists" },
            { src: "/assets/aix/v3/persona-teaser-3.jpg", alt: "aiXplain for enterprise" },
          ],
          caption: "One teaser per audience.",
        },
        {
          kind: "banners",
          images: [
            {
              src: "/assets/aix/v3/persona-hero-developers.jpg",
              alt: "The developer landing page hero: Turn your ideas into AI Agents",
            },
            {
              src: "/assets/aix/v3/persona-hero-scientists.jpg",
              alt: "The AI scientist landing page hero: Build, diagnose, and scale your own AI systems",
            },
            {
              src: "/assets/aix/v3/persona-hero-enterprise.jpg",
              alt: "The enterprise landing page hero: Don't miss the AI revolution",
            },
          ],
          caption: "A landing page for each audience.",
        },
        {
          kind: "grid",
          columns: 3,
          items: [
            {
              src: "/assets/aix/v3/persona-g1.jpg",
              alt: "Your AI solution, between high quality data, AI assets, agents, future-proofing, auto-deployment and experts on call",
            },
            {
              src: "/assets/aix/v3/persona-g2.jpg",
              alt: "Benchmark: fastest, most accurate, cheapest and overall best",
            },
            {
              src: "/assets/aix/v3/persona-g3.jpg",
              alt: "FineTune: your data trains a base model into a specialized new model",
            },
            {
              src: "/assets/aix/v3/persona-g4.jpg",
              alt: "A pipeline of three AI models: speech recognition, translation and voice cloning",
            },
            {
              src: "/assets/aix/v3/persona-g5.jpg",
              alt: "The functions: speech recognition, translation, OCR, voice cloning and more",
            },
            {
              src: "/assets/aix/v3/persona-g6.jpg",
              alt: "From idea to strategic plan, data updates, deployment and the next version",
            },
          ],
          caption: "The product, explained the same way on every page.",
        },
      ],
    },
    {
      name: "Studio",
      slug: "studio",
      title: "Dear Agent Builder,",
      text: "Marketing handed me a date and a promotion: Studio would launch around Valentine's Day 2026, with free credits to give away. I gave back an idea, a love letter to agent builders. It ran through everything: the launch logo, the animations, the landing page, six Product Hunt images and a LinkedIn carousel.",
      figures: [
        {
          kind: "browser",
          url: "studio.aixplain.com",
          video: "/assets/aix/launch/landing.mp4",
          poster: "/assets/aix/launch/landing-poster.jpg",
          alt: "Screen recording of the Studio landing page: the feature tabs play from Design to Monitor",
          caption:
            "The Studio landing page as it ran, its tabs playing through Design, Browse, Connect, Govern, Deploy and Monitor.",
        },
        {
          kind: "custom",
          node: <ProductHunt />,
          caption:
            "Studio on Product Hunt. In the gallery, the brand colors label agents, models, tasks, integrations and tools.",
        },
        { kind: "custom", bare: true, node: <LoveLetter /> },
      ],
    },
    {
      name: "Social",
      slug: "social",
      title: "More than 40 templates, one feed.",
      text: "I also ran aiXplain's social media, more than two thousand posts. More than 40 templates kept it in one piece: every kind of post had a frame of its own, so a set reads as a set and the whole feed still reads as one brand. The blog covers share one duotone and one brand color each, and the YouTube thumbnails share one layout with the X. On the blog and some of the posts, I worked with AI-generated imagery too.",
      figures: [
        { kind: "custom", node: <BlogWall />, caption: "One duotone, one brand color per cover, in color order." },
        {
          kind: "custom",
          node: <ThumbnailLoop />,
          caption: "Tutorials, demos, a course, a podcast and a webinar, all on one layout.",
        },
        {
          kind: "posts",
          account: { name: "aiXplain", avatar: "/assets/aix/social/avatar.png" },
          posts: [
            {
              label: "Why enterprises choose aiXplain",
              slides: [
                "/assets/aix/v3/car-why-1.jpg",
                "/assets/aix/v3/car-why-2.jpg",
                "/assets/aix/v3/car-why-3.jpg",
                "/assets/aix/v3/car-why-4.jpg",
              ],
            },
            {
              label: "Enterprise pain point: the problem, the obsolete way, the aiXplain way, the benefit",
              slides: [
                "/assets/aix/v3/car-pain-1.jpg",
                "/assets/aix/v3/car-pain-2.jpg",
                "/assets/aix/v3/car-pain-3.jpg",
                "/assets/aix/v3/car-pain-4.jpg",
              ],
            },
            {
              label: "Discover: the AI marketplace",
              slides: [
                "/assets/aix/v3/car-discover-1.jpg",
                "/assets/aix/v3/car-discover-2.jpg",
                "/assets/aix/v3/car-discover-3.jpg",
                "/assets/aix/v3/car-discover-4.jpg",
              ],
            },
          ],
          caption: "Carousels: one question, then the answer, a slide at a time.",
        },
        {
          kind: "grid",
          columns: 4,
          style: "set",
          items: [
            { src: "/assets/aix/v3/set-podcast-1.jpg", alt: "aiXplain'd: BI Analyst AI agent" },
            { src: "/assets/aix/v3/set-podcast-3.jpg", alt: "aiXplain'd: Incorta's AI utilization" },
            { src: "/assets/aix/v3/set-podcast-2.jpg", alt: "aiXplain'd: BloomPath's AI coaching for growth" },
            { src: "/assets/aix/v3/set-podcast-4.jpg", alt: "aiXplain'd: AI, startups and corporate innovation" },
          ],
          caption: "aiXplain'd, the podcast.",
        },
        {
          kind: "grid",
          columns: 4,
          style: "set",
          items: [
            { src: "/assets/aix/v2/pain-competitivepressure.jpg", alt: "Don't fall behind in the AI race" },
            {
              src: "/assets/aix/v2/pain-crossfunctionalmisalignment.jpg",
              alt: "Siloed teams silently kill your business",
            },
            { src: "/assets/aix/v2/pain-talentandcapacitygaps.jpg", alt: "Build with your team or ours" },
            { src: "/assets/aix/v2/pain-unclearroiandperformance.jpg", alt: "ROI isn't a black box anymore" },
          ],
          caption: "Enterprise pain points: one cover each, a 3D look built on AI-generated imagery.",
        },
        {
          kind: "grid",
          columns: 4,
          style: "set",
          items: [
            { src: "/assets/aix/v3/set-abw-1.jpg", alt: "Agent Building Week: XBRL Agent" },
            { src: "/assets/aix/v3/set-abw-2.jpg", alt: "XBRL Agent architecture" },
            { src: "/assets/aix/v3/set-abw-3.jpg", alt: "XBRL Agent workflow" },
            { src: "/assets/aix/v3/set-abw-4.jpg", alt: "Build your own: start today" },
          ],
          caption: "Agent Building Week: one agent in four cards.",
        },
        {
          kind: "grid",
          columns: 4,
          style: "set",
          items: [
            { src: "/assets/aix/social/sdk-1.jpg", alt: "Build an AI agent with the Python SDK, slide 1 of 8" },
            { src: "/assets/aix/social/sdk-2.jpg", alt: "Build an AI agent with the Python SDK, slide 2 of 8" },
            { src: "/assets/aix/social/sdk-3.jpg", alt: "Build an AI agent with the Python SDK, slide 3 of 8" },
            { src: "/assets/aix/social/sdk-4.jpg", alt: "Build an AI agent with the Python SDK, slide 4 of 8" },
            { src: "/assets/aix/social/sdk-5.jpg", alt: "Build an AI agent with the Python SDK, slide 5 of 8" },
            { src: "/assets/aix/social/sdk-6.jpg", alt: "Build an AI agent with the Python SDK, slide 6 of 8" },
            { src: "/assets/aix/social/sdk-7.jpg", alt: "Build an AI agent with the Python SDK, slide 7 of 8" },
            { src: "/assets/aix/social/sdk-8.jpg", alt: "Build an AI agent with the Python SDK, slide 8 of 8" },
          ],
          caption: "Build an AI agent with the Python SDK, step by step.",
        },
        {
          kind: "grid",
          columns: 4,
          style: "set",
          items: [
            { src: "/assets/aix/v3/set-meta-1.jpg", alt: "Evolver: how self-improving works" },
            {
              src: "/assets/aix/v3/set-meta-evolver-ba.jpg",
              alt: "Evolver, the meta-agent that makes AI self-improving: before and after",
            },
            { src: "/assets/aix/v3/set-meta-3.jpg", alt: "Inspector: how runtime governance works" },
            {
              src: "/assets/aix/v3/set-meta-inspector-ba.jpg",
              alt: "Inspector, the micro-agent that enforces AI governance at runtime: before and after",
            },
          ],
          caption: "Evolver and Inspector: how it works, before and after.",
        },
        {
          kind: "grid",
          columns: 5,
          style: "set",
          items: [
            {
              src: "/assets/aix/v3/set-aoc-4.jpg",
              alt: "Agent O'Clock miniseries: build AI agents under 30 minutes, with its four speakers",
            },
            {
              src: "/assets/aix/v3/set-aoc-s1.jpg",
              alt: "Session 1 invite: Kickoff, build your first AI agent, with Sonam",
            },
            { src: "/assets/aix/v3/set-aoc-s2.jpg", alt: "Session 2 invite: Building a RAG-based agent, with Asma" },
            {
              src: "/assets/aix/v3/set-aoc-s3.jpg",
              alt: "Session 3 invite: Building a lead generation agent, with Zaina",
            },
            {
              src: "/assets/aix/v3/set-aoc-s4.jpg",
              alt: "Session 4 invite: Building a stock market tracker agent, with João",
            },
          ],
          caption: "Agent O'Clock, the webinar miniseries: the series post, then one invite per session and speaker.",
        },
        {
          kind: "grid",
          columns: 5,
          style: "set",
          items: [
            { src: "/assets/aix/v3/car-talent-1.jpg", alt: "Why become a talent partner, slide 1 of 5" },
            { src: "/assets/aix/v3/car-talent-2.jpg", alt: "Why become a talent partner, slide 2 of 5" },
            { src: "/assets/aix/v3/car-talent-3.jpg", alt: "Why become a talent partner, slide 3 of 5" },
            { src: "/assets/aix/v3/car-talent-4.jpg", alt: "Why become a talent partner, slide 4 of 5" },
            { src: "/assets/aix/v3/car-talent-5.jpg", alt: "Why become a talent partner, slide 5 of 5" },
          ],
          caption: "Why become a talent partner: growth, enablement, credibility, visibility.",
        },
        {
          kind: "grid",
          columns: 5,
          style: "set",
          items: [
            { src: "/assets/aix/v3/set-brazil-1.jpg", alt: "aiXplain in Brazil: Democratizing AI" },
            { src: "/assets/aix/v3/set-brazil-2.jpg", alt: "aiXplain in Brazil: From Global to Local" },
            { src: "/assets/aix/v3/set-brazil-3.jpg", alt: "aiXplain in Brazil: Fostering Scientific Growth" },
            { src: "/assets/aix/v3/set-brazil-4.jpg", alt: "aiXplain in Brazil: The AI Revolution" },
            { src: "/assets/aix/v3/set-brazil-5.jpg", alt: "aiXplain in Brazil: The Legacy of PUC-Rio" },
          ],
          caption: "aiXplain in Brazil: one flag, one green, five messages.",
        },
        {
          kind: "grid",
          columns: 6,
          style: "set",
          items: [
            { src: "/assets/aix/v3/car-aos-1.jpg", alt: "The Agentic OS, layer by layer, slide 1 of 6" },
            { src: "/assets/aix/v3/car-aos-2.jpg", alt: "The Agentic OS, layer by layer, slide 2 of 6" },
            { src: "/assets/aix/v3/car-aos-3.jpg", alt: "The Agentic OS, layer by layer, slide 3 of 6" },
            { src: "/assets/aix/v3/car-aos-4.jpg", alt: "The Agentic OS, layer by layer, slide 4 of 6" },
            { src: "/assets/aix/v3/car-aos-5.jpg", alt: "The Agentic OS, layer by layer, slide 5 of 6" },
            { src: "/assets/aix/v3/car-aos-6.jpg", alt: "The Agentic OS, layer by layer, slide 6 of 6" },
          ],
          caption: "The Agentic OS, layer by layer.",
        },
        {
          kind: "grid",
          columns: 6,
          style: "set",
          items: [
            { src: "/assets/aix/v2/solution-bianalyst.jpg", alt: "BI Analyst" },
            { src: "/assets/aix/v2/solution-executiveassistant.jpg", alt: "Executive Assistant" },
            { src: "/assets/aix/v2/solution-hrmanager.jpg", alt: "HR Manager" },
            { src: "/assets/aix/v2/solution-mediamonitor.jpg", alt: "Media Monitor" },
            { src: "/assets/aix/v2/solution-rfpstreamliner.jpg", alt: "RFP Streamliner" },
            { src: "/assets/aix/v2/solution-tpmcopilot.jpg", alt: "TPM Co-Pilot" },
          ],
          caption: "Ready-made solutions: one coral icon each, on one cover.",
        },
        {
          kind: "grid",
          columns: 6,
          style: "set",
          items: [
            { src: "/assets/aix/v3/set-news-1.jpg", alt: "We reached 10,000 users" },
            { src: "/assets/aix/v3/set-news-2.jpg", alt: "We reached 5,000 followers" },
            { src: "/assets/aix/v3/set-news-3.jpg", alt: "Databricks' DBRX is on our platform" },
            { src: "/assets/aix/v3/set-news-4.jpg", alt: "Llama 3 is on our platform" },
            { src: "/assets/aix/v3/set-news-hiring.jpg", alt: "We are hiring. Join our team!" },
            { src: "/assets/aix/v3/set-news-6.jpg", alt: "Introducing aiXplainKit" },
          ],
          caption: "Announcements, in the frame with the gradient line.",
        },
        {
          kind: "grid",
          columns: 6,
          style: "set",
          items: [
            { src: "/assets/aix/v3/set-model-1.jpg", alt: "Claude, available on aiXplain" },
            { src: "/assets/aix/v3/set-model-2.jpg", alt: "Gemini, available on aiXplain" },
            { src: "/assets/aix/v3/set-model-3.jpg", alt: "DeepSeek, available on aiXplain" },
            { src: "/assets/aix/v3/set-model-4.jpg", alt: "Grok, available on aiXplain" },
            { src: "/assets/aix/v3/set-model-5.jpg", alt: "Mistral AI, available on aiXplain" },
            { src: "/assets/aix/v3/set-model-6.jpg", alt: "Llama, available on aiXplain" },
          ],
          caption: "New models on the platform: their logo, our name.",
        },
        {
          kind: "grid",
          columns: 6,
          style: "set",
          items: [
            { src: "/assets/aix/v3/set-paper-1.jpg", alt: "Paper: Agentic AI for human resources" },
            { src: "/assets/aix/v3/set-paper-2.jpg", alt: "Paper: AlphaQuant" },
            { src: "/assets/aix/v3/set-paper-3.jpg", alt: "Paper: AutoMode-ASR" },
            { src: "/assets/aix/v3/set-paper-4.jpg", alt: "Paper: ChameleonLLM" },
            { src: "/assets/aix/v3/set-paper-5.jpg", alt: "Paper: a multi-AI agent system" },
            { src: "/assets/aix/v3/set-paper-6.jpg", alt: "Paper: Bel Esprit" },
          ],
          caption: "Research papers, accepted.",
        },
        {
          kind: "grid",
          columns: 6,
          style: "set",
          items: [
            { src: "/assets/aix/v3/set-meet-1.jpg", alt: "Meet with aiXplain at CES 2025" },
            { src: "/assets/aix/v3/set-meet-2.jpg", alt: "Meet with aiXplain at LEAP 2025" },
            { src: "/assets/aix/v3/set-meet-3.jpg", alt: "Meet with aiXplain at TechCrunch Disrupt 2024" },
            { src: "/assets/aix/v3/set-meet-4.jpg", alt: "Meet with aiXplain at GITEX Global 2024" },
            { src: "/assets/aix/v3/set-meet-5.jpg", alt: "Meet with aiXplain at VB Transform 2023" },
            { src: "/assets/aix/v3/set-meet-6.jpg", alt: "Meet with aiXplain at Women Shaping AI" },
          ],
          caption: "Meet with aiXplain: the event's own artwork, framed in ours.",
        },
        {
          kind: "grid",
          columns: 6,
          style: "set",
          items: [
            { src: "/assets/aix/v3/set-ceo-1.jpg", alt: "Meet our CEO at GITEX Global 2023" },
            { src: "/assets/aix/v3/set-ceo-2.jpg", alt: "Meet our CEO at CES 2025" },
            { src: "/assets/aix/v3/set-ceo-3.jpg", alt: "Meet our CEO at EMNLP 2023" },
            { src: "/assets/aix/v3/set-ceo-4.jpg", alt: "Meet our CEO at No Limits" },
            { src: "/assets/aix/v3/set-ceo-5.jpg", alt: "Meet our CEO at the Mach49 webinar" },
            { src: "/assets/aix/v3/set-ceo-6.jpg", alt: "Meet our CEO at LEAP 2025" },
          ],
          caption: "Meet our CEO: one portrait, every stage.",
        },
        {
          kind: "grid",
          columns: 6,
          style: "set",
          items: [
            { src: "/assets/aix/v3/set-intern-1.jpg", alt: "Intern chronicles: Catherine" },
            { src: "/assets/aix/v3/set-intern-2.jpg", alt: "Intern chronicles: Dwaraknath" },
            { src: "/assets/aix/v3/set-intern-3.jpg", alt: "Intern chronicles: Jumana" },
            { src: "/assets/aix/v3/set-intern-4.jpg", alt: "Intern chronicles: Miqdad" },
            { src: "/assets/aix/v3/set-intern-5.jpg", alt: "Intern chronicles: Nikita" },
            { src: "/assets/aix/v3/set-intern-6.jpg", alt: "Intern chronicles: Salah" },
          ],
          caption: "Intern chronicles: one quote frame.",
        },
        {
          kind: "grid",
          columns: 6,
          style: "set",
          items: [
            { src: "/assets/aix/v3/set-day-indigenous.jpg", alt: "Happy Indigenous Peoples' Day" },
            { src: "/assets/aix/v3/set-day-thanksgiving.jpg", alt: "Happy Thanksgiving" },
            { src: "/assets/aix/v3/set-day-1.jpg", alt: "Happy New Year" },
            { src: "/assets/aix/v3/set-day-stpatricks.jpg", alt: "Happy St. Patrick's Day" },
            { src: "/assets/aix/v3/set-day-3.jpg", alt: "Ramadan Kareem" },
            { src: "/assets/aix/v3/set-day-memorial.jpg", alt: "Honoring Memorial Day" },
          ],
          caption: "Special days: one frame, one color each.",
        },
      ],
    },
    {
      name: "Print",
      slug: "print",
      title: "The brand in the room.",
      text: "Off the screen, the same parts went onto walls and desks: a reception desk in three panels, business cards, a brochure, a sticker set of the product symbols and a Bel Esprit T-shirt.",
      figures: [
        {
          kind: "boxes",
          rows: [
            [
              {
                src: "/assets/aix/v3/desk-left.jpg",
                alt: "Reception desk, left panel: the five product marks and a QR code",
                ratio: 0.3251,
                bg: "#1C2126",
              },
              {
                src: "/assets/aix/v3/desk-middle.jpg",
                alt: "Reception desk, middle panel: You have the idea. We have the AI.",
                ratio: 1.0013,
                bg: "#1C2126",
              },
              {
                src: "/assets/aix/v3/desk-right.jpg",
                alt: "Reception desk, right panel: Bel Esprit",
                ratio: 0.3251,
                bg: "#1C2126",
              },
            ],
          ],
          caption: "The reception desk, in three panels.",
        },
        {
          kind: "boxes",
          rows: [
            [
              { src: "/assets/aix/v3/card-front.jpg", alt: "Business card, front", ratio: 1.75, bg: "#FFFFFF" },
              { src: "/assets/aix/v3/card-back.jpg", alt: "Business card, back", ratio: 1.75, bg: "#1C2126" },
            ],
            [
              {
                src: "/assets/aix/v3/brochure-1.jpg",
                alt: "The brochure: aiXplain yourself, we are hiring",
                ratio: 0.7727,
                bg: "#1C2126",
              },
              {
                src: "/assets/aix/v3/stickers.jpg",
                alt: "The sticker set: the product symbols around the X",
                ratio: 0.6667,
                bg: "#1C2126",
              },
              {
                src: "/assets/aix/v3/tshirt.png",
                alt: "The Bel Esprit T-shirt in light and dark",
                ratio: 0.8333,
                bg: "#FFFFFF",
              },
            ],
          ],
          caption: "Business cards, a brochure, stickers and a T-shirt.",
        },
      ],
    },
    {
      name: "Templates",
      slug: "templates",
      title: "Made to work without me.",
      text: "Email got five intents, each with its own color and illustration, so transactional email could be automated and still feel designed. One whitepaper template became every whitepaper after it. One case study template became every case study. Sales, product and executives, and now and then engineering, science and ops, shipped their own decks and docs without waiting for a designer. The decks that mattered most still got a last look: I reviewed executive keynotes and external decks before they went out.",
      figures: [
        { kind: "custom", node: <SlideWall />, caption: "The deck that left the building." },
        {
          kind: "custom",
          node: <DocWall />,
          caption: "The proposal template, from the cover to the pricing table, and the case study template.",
        },
        {
          kind: "grid",
          columns: 2,
          style: "pairs",
          items: [
            { src: "/assets/aix/email-info.jpg", alt: "Info email: Hey! You're invited." },
            { src: "/assets/aix/email-success.jpg", alt: "Success email: Woo-hoo! Your Benchmark report is ready." },
            { src: "/assets/aix/email-warning.jpg", alt: "Warning email: Attention! Password reset request." },
            { src: "/assets/aix/email-fail.jpg", alt: "Fail email: Oh snap! Your FineTune job has failed to execute." },
          ],
          caption: "Four of the five intents. Same layout, different mood.",
        },
      ],
    },
    {
      name: "Diagrams",
      slug: "diagrams",
      title: "One language for how agents work.",
      text: "Agents are hard to picture, so the diagrams got a language of their own: the same boxes, lines and labels everywhere, blue for agents, color only where it means something. Every workflow came in dark and in light, one for decks and one for the blog.",
      figures: [
        {
          kind: "boxes",
          rows: [
            [
              {
                src: "/assets/aix/v3/dg-team-agent.png",
                alt: "A team agent: mentalist, orchestrator, inspector and bodyguard around shared memory",
                ratio: 2.093,
                bg: "#FFFFFF",
                pad: "5%",
              },
              {
                src: "/assets/aix/v3/dg-attio-agent.png",
                alt: "The Attio agent: a Slack bot, mentalist, orchestrator and inspector over three agents",
                ratio: 1.1,
                bg: "#FFFFFF",
                pad: "5%",
              },
            ],
          ],
          caption: "A team agent, and one built for a real tool.",
        },
        {
          kind: "boxes",
          rows: [
            [
              {
                src: "/assets/aix/v3/wf-ea-dark.jpg",
                alt: "Executive Assistant Agent workflow, dark",
                ratio: 1.6667,
                bg: "#1C2126",
              },
              {
                src: "/assets/aix/v3/wf-ea-light.jpg",
                alt: "Executive Assistant Agent workflow, light",
                ratio: 1.6667,
                bg: "#FFFFFF",
              },
            ],
            [
              {
                src: "/assets/aix/v3/wf-ir-dark.jpg",
                alt: "Invoice Reconciler Agent workflow, dark",
                ratio: 2.7481,
                bg: "#1C2126",
              },
              {
                src: "/assets/aix/v3/wf-ir-light.jpg",
                alt: "Invoice Reconciler Agent workflow, light",
                ratio: 2.7481,
                bg: "#FFFFFF",
              },
            ],
          ],
          caption: "Every workflow in dark and in light.",
        },
        {
          kind: "boxes",
          rows: [
            [
              {
                src: "/assets/aix/v3/dg-agentic-pipelines.png",
                alt: "Agentic pipelines: an LLM, a decision and assets",
                ratio: 2.3715,
                bg: "#FFFFFF",
                pad: "5%",
              },
              {
                src: "/assets/aix/v3/dg-bel-esprit.jpg",
                alt: "Bel Esprit: mentalist, inspector, pipeline builder and matchmaker over the marketplace",
                ratio: 1.7787,
                bg: "#FFFFFF",
              },
            ],
          ],
          caption: "Pipelines and Bel Esprit, in the same grammar.",
        },
        {
          kind: "boxes",
          rows: [
            [
              {
                src: "/assets/aix/v3/ig-genai-workflow.jpg",
                alt: "Your imagination turns into AI applications with aiXplain",
                ratio: 1.6,
                bg: "#1C2126",
              },
              {
                src: "/assets/aix/v3/ig-agent-ecosystem.jpg",
                alt: "The aiXplain agent ecosystem: the leaders transforming their industries with AI agents",
                ratio: 0.7726,
                bg: "#FFFFFF",
              },
              {
                src: "/assets/aix/v3/ig-discover.jpg",
                alt: "Discover: a one-stop shop for ready-to-use AI assets",
                ratio: 0.5225,
                bg: "#FFFFFF",
              },
            ],
          ],
          caption: "And the infographics that tie it all together.",
        },
      ],
    },
    {
      name: "Campaigns",
      slug: "campaigns",
      title: "A small brand for every launch.",
      text: "As the only designer on the team, I launched three products, and each one got an idea and a small brand of its own. RFP Streamliner answers a slow job buried in paper, so it got a condensed wordmark and an illustrated crowd drowning in documents, then the brand colors to show the way out, in English and in Arabic. Voice Translation became Clone Your Voice: one red microphone and the sound waves around it. The third was Studio.",
      figures: [
        {
          kind: "boxes",
          rows: [
            [
              {
                src: "/assets/aix/v3/rfp-infographic.jpg",
                alt: "The RFP Streamliner infographic",
                ratio: 0.5224,
                bg: "#FFFFFF",
              },
              { src: "/assets/aix/v3/rfp-post-10.jpg", alt: "RFP Streamliner: how it works", ratio: 1, bg: "#FFFFFF" },
              {
                src: "/assets/aix/v3/rfp-post-12.jpg",
                alt: "RFP Streamliner: built for teams with bigger goals",
                ratio: 1,
                bg: "#FFFFFF",
              },
            ],
          ],
          caption: "The crowd again, on the infographic and the posts.",
        },
        {
          kind: "boxes",
          rows: [
            [
              {
                src: "/assets/aix/v3/voice-ad-sq.jpg",
                alt: "Clone Your Voice, to hear yourself in another language",
                ratio: 1,
                bg: "#1C2126",
              },
              {
                src: "/assets/aix/v3/voice-ad-wide.jpg",
                alt: "Clone Your Voice: English to French",
                ratio: 2,
                bg: "#1C2126",
              },
            ],
          ],
          caption: "Voice Translation: one microphone, square and wide.",
        },
        {
          kind: "boxes",
          rows: [
            [
              {
                src: "/assets/aix/v2/chat-store-1.jpg",
                alt: "aiXplain Chat App Store screen 1",
                ratio: 0.4614,
                bg: "#FFFFFF",
              },
              {
                src: "/assets/aix/v2/chat-store-2.jpg",
                alt: "aiXplain Chat App Store screen 2",
                ratio: 0.4614,
                bg: "#FFFFFF",
              },
              {
                src: "/assets/aix/v2/chat-store-3.jpg",
                alt: "aiXplain Chat App Store screen 3",
                ratio: 0.4614,
                bg: "#FFFFFF",
              },
              {
                src: "/assets/aix/v2/chat-store-4.jpg",
                alt: "aiXplain Chat App Store screen 4",
                ratio: 0.4614,
                bg: "#FFFFFF",
              },
            ],
            [
              {
                src: "/assets/aix/v2/chat-store-5.jpg",
                alt: "aiXplain Chat App Store screen 5",
                ratio: 0.4614,
                bg: "#FFFFFF",
              },
              {
                src: "/assets/aix/v2/chat-store-6.jpg",
                alt: "aiXplain Chat App Store screen 6",
                ratio: 0.4614,
                bg: "#FFFFFF",
              },
              {
                src: "/assets/aix/v2/chat-store-7.jpg",
                alt: "aiXplain Chat App Store screen 7",
                ratio: 0.4614,
                bg: "#FFFFFF",
              },
              {
                src: "/assets/aix/v2/chat-store-8.jpg",
                alt: "aiXplain Chat App Store screen 8",
                ratio: 0.4614,
                bg: "#FFFFFF",
              },
            ],
          ],
          caption: "Chat on the App Store: one brand color per screen, eight screens.",
        },
      ],
    },
    {
      name: "Results",
      slug: "results",
      title: "When sales stopped waiting.",
      text: "The result that matters most has no number: teams outside design shipped decks and docs from my templates without a designer.",
      figures: [],
      stats: [
        {
          value: "3",
          label: "launches as the marketing team's only designer: Studio, RFP Streamliner and Voice Translation",
        },
        {
          value: "~2,000",
          spoken: "About 2,000",
          label: "pieces across social, web, product, documents, diagrams, campaigns, events and print",
        },
        { value: "4×", label: "LinkedIn followers, 3,000 to 12,000, with no ad budget" },
      ],
      after: {
        title: "Next time",
        text: "I'd build it in Figma from day one, so every component and color lives in one shared library. I worked mostly in Sketch.",
      },
      colophon: [
        { label: "Tools", text: "Sketch, Figma, Google Slides and Docs, Gamma, WordPress" },
        {
          label: "Credit",
          text: "Campaigns and social media are my own. The rest of the brand and its materials were shared work with Ozan, who led the aiXplain brand.",
        },
        {
          label: "Note",
          text: "aiXplain has a new brand now. I left in April 2026, and this page shows the system as it ran.",
        },
      ],
    },
  ],
};
