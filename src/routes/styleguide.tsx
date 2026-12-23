// The style guide: every predefined value, class and component of the site on one page.
// It is for Ceren and Claude (not linked from the site, hidden from search engines). When a token, a class or a component
// is added or changed, this page should show it.
import { Figure } from "~/components/figures/Figure";
import { Prose } from "~/components/site/Prose";
import { Tag } from "~/components/site/Tag";
import { Button } from "~/components/site/Button";
import { Share, ShareGlyph } from "~/components/work/Share";
import { WorkGrid } from "~/components/work/WorkGrid";
import type { Figure as FigureData } from "~/content/types";
import { works } from "~/content/works";
import { breakpoints } from "~/lib/breakpoints";
import { pageMeta } from "~/lib/meta";
import { story as aixplain } from "~/works/aixplain/story";
import { story as argosai } from "~/works/argosai/story";
import { story as blackkite } from "~/works/blackkite/story";
import { story as secfusion } from "~/works/secfusion/story";
import { story as socradar } from "~/works/socradar/story";
import styles from "./styleguide.module.css";

export const meta = () => [
  ...pageMeta({
    title: "Style guide",
    description: "The site's predefined styles and components.",
    path: "/styleguide",
  }),
  { name: "robots", content: "noindex" },
];

const COLORS = [
  ["--color-ground", "the page"],
  ["--color-surface", "cards, the nav pill, the footer"],
  ["--color-ink", "headings, strong text · .text-ink"],
  ["--color-text", "body text · .text-default"],
  ["--color-text-weak", "captions, meta · .text-weak"],
  ["--color-faint", "separators inside text"],
  ["--color-line", "hairlines"],
  ["--color-pink", "her pink: a link under the pointer · .link, the pink button"],
  ["--color-pink-hover", "the pink button under the pointer"],
  ["--color-linkedin", "the contact button"],
];
const SPACE = [1, 2, 3, 4, 5, 6, 8, 10, 12, 14, 16, 18, 20, 24, 32, 40];
const JOBS = [
  ["--page-margin", "16 / 24 / 32", "between the column and the screen edge (phones / from 640 / from 768)"],
  ["--grid-gap", "24", "between columns, between cards"],
  ["--page-top", "120 / 152", "where a page's content starts (.. / from 768)"],
  ["--page-bottom", "128 / 160", "from the end of the content to the edge of the page sheet"],
  ["--section-gap · .mt-section", "96 / 128", "between the chapters of a work"],
  ["--figures-top · .mt-figures", "32 / 40", "from a chapter's text to its first figure"],
  ["--figure-gap", "24", "between figures"],
  ["--title-gap · .mb-title", "16 / 24", "under a page title"],
  ["--intro-gap · .mb-intro", "40 / 56", "from a page's intro to its content"],
  ["--button-gap", "32 / 48", "from a message to the button under it (twice the title gap)"],
  ["--gap-1x", "8 / 12", "the gap unit: between the small pieces of a set (--set-gap)"],
  ["--gap-2x", "16 / 24", "twice the unit: between columns and the pieces of a row (--grid-gap)"],
  ["--stage-pad", "24 / 32 / 40 / 48", "the padding of a stage (phones / 640 / 768 / 1024)"],
  ["--frame-pad", "32 / 48 / 72", "the whitespace around a piece centred on a card (phones / 640 / 1024)"],
  ["--set-gap", "8 / 12", "between the small pieces of a set"],
  ["--color-row-tall", "160", "a tall color row (the first row of a color block)"],
];
const TYPE = [
  [
    "type-display",
    "32/36, from 640px 40/44, from 768px 48/52, from 1024px 56/60 · semibold",
    "I design brands that scale.",
  ],
  [
    "type-title",
    "24/28, from 640px 28/32, from 768px 32/36 · semibold",
    "Eight colors for everyone who builds with AI.",
  ],
  ["type-heading", "20/24 · semibold", "aiXplain Studio"],
  [
    "type-lede",
    "18/24, from 640px 20/28, from 768px 24/32",
    "I give companies a brand built as a system, so it gets clearer as they grow.",
  ],
  [
    "type-body-lg",
    "16/24, from 640px 18/28",
    "The identity I joined with went public in May 2023 with one mission: AI for everyone.",
  ],
  ["type-body", "16/24", "If your brand has to grow faster than your design team, I'd love to talk."],
  ["type-small", "14/20", "The logo and the brandmark in four versions. Dark leads."],
  ["type-caption", "12/16", "Role · Years · Scope · #1C2126"],
  ["type-micro", "11/16", "Product · Asset"],
  ["type-label", "11 · semibold · uppercase", "Identity"],
  ["type-stat", "40, from 768px 48 · semibold", "~2,000"],
];
const RADII = [
  ["xs", "4px", "printed pages"],
  ["sm", "8px", "small pieces in a set, menu items"],
  ["md", "12px", "swatches, pieces inside a stage, buttons"],
  ["lg", "16px", "image cards"],
  ["xl", "20px", "stages, work cards, mark tiles"],
];

/* one real figure of every kind, taken from the works */
const all = [aixplain, argosai, socradar, secfusion, blackkite].flatMap((s) => [
  ...s.opener,
  ...s.chapters.flatMap((c) => c.figures),
]);
const KINDS: FigureData["kind"][] = [
  "image",
  "boxes",
  "grid",
  "tiles",
  "colors",
  "specimens",
  "browser",
  "row",
  "fades",
  "banners",
  "symbolRows",
  "phones",
  "posts",
  "videoWithImages",
  "cardEnvelope",
  "iconGrid",
  "beforeAfter",
  "custom",
];
const samples = KINDS.map((kind) => [kind, all.find((f) => f.kind === kind)] as const).filter(
  (s): s is [FigureData["kind"], FigureData] => !!s[1],
);
const gridStyles = (["set", "padded", "cards", "pairs"] as const).map(
  (style) => [style, all.find((f) => f.kind === "grid" && f.style === style)] as const,
);

function Part({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="mt-section" aria-label={title}>
      <h2 className="type-title mb-4">{title}</h2>
      {note && <p className="type-body-lg mb-6">{note}</p>}
      {children}
    </section>
  );
}
const Name = ({ children }: { children: React.ReactNode }) => (
  <code className={`${styles.name} type-caption`}>{children}</code>
);

export default function Styleguide() {
  return (
    <div className="container">
      <h1 className="type-display mb-title">Style guide</h1>
      <p className="type-lede">
        Every predefined value, class and component of the site. Values live in <Name>src/styles/tokens.css</Name>; a
        class name on an element applies them.
      </p>

      <Part
        title="Breakpoints"
        note="The layout changes at three widths. The column is 960px at most, so nothing changes above 1024px. A class with a prefix applies from that width up: sm:columns-2, md:span-6, lg:span-4."
      >
        <dl className={`${styles.table} type-small`}>
          {Object.entries(breakpoints).map(([name, px]) => (
            <div key={name}>
              <dt>
                <Name>{name}</Name>
              </dt>
              <dd>from {px}px</dd>
            </div>
          ))}
        </dl>
      </Part>

      <Part title="Color">
        <ul className="columns-2 md:columns-5 gap-4">
          {COLORS.map(([token, use]) => (
            <li key={token} className="stack gap-2">
              <span className={`${styles.chip} rounded-md`} style={{ background: `var(${token})` }} />
              <Name>{token}</Name>
              <span className="type-caption text-weak">{use}</span>
            </li>
          ))}
        </ul>
      </Part>

      <Part
        title="Space"
        note="One scale, in steps of 4px. The number in a class is the step: gap-6 is 24px, mt-10 is 40px above, p-4 is 16px padding. Classes: gap-, m-, mt-, mb-, my-, p-, px-, py-, pt-, pb-."
      >
        <ul className="stack gap-2">
          {SPACE.map((step) => (
            <li key={step} className={`${styles.step} type-caption`}>
              <Name>{step}</Name>
              <span className="text-weak tabular">{step * 4}px</span>
              <i style={{ width: `var(--space-${step})` }} />
            </li>
          ))}
        </ul>
        <h3 className="type-heading mt-10 mb-4">Spacing with a job</h3>
        <dl className={`${styles.table} type-small`}>
          {JOBS.map(([token, value, use]) => (
            <div key={token}>
              <dt>
                <Name>{token}</Name>
              </dt>
              <dd className="tabular">{value}</dd>
              <dd className="text-weak">{use}</dd>
            </div>
          ))}
        </dl>
      </Part>

      <Part
        title="Layout"
        note="One column, 960px wide at most (.container). Inside it, a 12-column grid with 24px gaps (.grid, with span-N on the children), equal columns for sets (columns-N), and stacks (.stack)."
      >
        <h3 className="type-heading mb-4">.grid with .span-N</h3>
        <div className={`${styles.demo} grid type-caption`}>
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className="span-1" style={{ gridColumn: "span 1" }}>
              1
            </span>
          ))}
          <span className="span-6">span-6</span>
          <span className="span-6">span-6</span>
          <span className="span-4">span-4</span>
          <span className="span-4">span-4</span>
          <span className="span-4">span-4</span>
          <span className="span-4">span-4</span>
          <span className="span-2">span-2</span>
          <span className="span-2">span-2</span>
          <span className="span-4">span-4</span>
          <span className="span-12 sm:span-6 lg:span-4">span-12 sm:span-6 lg:span-4</span>
          <span className="span-12 sm:span-6 lg:span-8">span-12 sm:span-6 lg:span-8</span>
        </div>
        <h3 className="type-heading mt-10 mb-4">.columns-N</h3>
        <div className="stack">
          {[2, 3, 4, 6].map((n) => (
            <div key={n} className={`${styles.demo} columns-${n} type-caption`}>
              {Array.from({ length: n }, (_, i) => (
                <span key={i}>columns-{n}</span>
              ))}
            </div>
          ))}
          <div className={`${styles.demo} columns-1 sm:columns-2 md:columns-4 type-caption`}>
            {Array.from({ length: 4 }, (_, i) => (
              <span key={i}>columns-1 sm:columns-2 md:columns-4</span>
            ))}
          </div>
        </div>
        <h3 className="type-heading mt-10 mb-4">.stack with gap-N</h3>
        <div className="columns-3">
          {[2, 4, 6].map((gap) => (
            <div key={gap} className={`${styles.demo} stack gap-${gap} type-caption`}>
              <span>stack gap-{gap}</span>
              <span>&nbsp;</span>
              <span>&nbsp;</span>
            </div>
          ))}
        </div>
      </Part>

      <Part
        title="Type"
        note="Inter. A text style is a class; the element (h1, h2, p) keeps its meaning separately. Modifiers: text-ink, text-default, text-weak · weight-regular, weight-medium, weight-semibold · tabular, balance, pretty, nowrap, text-center."
      >
        <div className="stack gap-8">
          {TYPE.map(([name, spec, sample]) => (
            <div key={name} className="stack gap-2">
              <p>
                <Name>.{name}</Name> <span className="type-caption text-weak">{spec}</span>
              </p>
              {name === "type-label" ? <Tag>{sample}</Tag> : <p className={`${name} text-ink`}>{sample}</p>}
            </div>
          ))}
          <div className="stack gap-2">
            <p>
              <Name>.link</Name>
            </p>
            <p className="type-body">
              <a className="link" href="#top">
                Read the love letter
              </a>
            </p>
            <p className="type-body">
              <a className="link" href="https://ozanilbey.com" target="_blank" rel="noopener">
                A link that opens in a new tab
              </a>
            </p>
            <p className="type-body">
              <Prose>A name from src/content/people.ts becomes a link by itself (the Prose component): Ozan.</Prose>
            </p>
          </div>
        </div>
      </Part>

      <Part title="Shape">
        <ul className="columns-2 md:columns-5 gap-4">
          {RADII.map(([name, px, use]) => (
            <li key={name} className="stack gap-2">
              <span className={`${styles.chip} surface shadow-card rounded-${name}`} />
              <Name>.rounded-{name}</Name>
              <span className="type-caption text-weak">
                {px} · {use}
              </span>
            </li>
          ))}
        </ul>
        <p className="type-small text-weak mt-6">
          The cards above also use <Name>.surface</Name> (white) and <Name>.shadow-card</Name>. <Name>.clip</Name> cuts
          what runs over an element's edge.
        </p>
      </Part>

      <Part
        title="Buttons"
        note="Button: a glyph in its own cell, then the words. Ink, pink or LinkedIn's blue; 48px, or 40px with isSmall. The share row (Share) sits at the end of every work, where the browser can share."
      >
        <div className="row gap-4">
          <Button icon={<ShareGlyph />}>Button</Button>
          <Button icon={<ShareGlyph />} isSmall>
            Small button
          </Button>
          <Button icon={<ShareGlyph />} color="pink">
            Pink button
          </Button>
        </div>
        <Share />
      </Part>

      <Part title="Work cards" note="WorkGrid and WorkCard. On Home the first card is the featured one.">
        <WorkGrid works={works.slice(0, 3)} hasFeatured />
      </Part>

      <Part
        title="Figures"
        note="One real figure of every kind (the kind names are the ones used in a work's story file)."
      >
        <div className="stack gap-14">
          {samples.map(([kind, figure]) => (
            <div key={kind} className="stack gap-3">
              <p>
                <Name>kind: "{kind}"</Name>
              </p>
              <Figure figure={figure} />
            </div>
          ))}
          {gridStyles.map(([style, figure]) =>
            figure ? (
              <div key={style} className="stack gap-3">
                <p>
                  <Name>kind: "grid", style: "{style}"</Name>
                </p>
                <Figure figure={figure} />
              </div>
            ) : null,
          )}
        </div>
      </Part>
    </div>
  );
}
