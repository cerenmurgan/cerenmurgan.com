// Writes src/styles/utilities.css: one class per spacing step for margins, paddings and gaps.
// Run it again only when a step is added to the space scale in tokens.css:  node scripts/make-utilities.ts
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const steps = [...readFileSync(join(root, "src/styles/tokens.css"), "utf8").matchAll(/--space-(\d+):/g)].map(
  (m) => m[1],
);
const groups: [string, string[]][] = [
  ["gap", ["gap"]],
  ["m", ["margin"]],
  ["mt", ["margin-top"]],
  ["mb", ["margin-bottom"]],
  ["my", ["margin-top", "margin-bottom"]],
  ["p", ["padding"]],
  ["px", ["padding-left", "padding-right"]],
  ["py", ["padding-top", "padding-bottom"]],
  ["pt", ["padding-top"]],
  ["pb", ["padding-bottom"]],
];
const rules = groups.map(([name, props]) =>
  steps.map((s) => `  .${name}-${s} { ${props.map((p) => `${p}: var(--space-${s});`).join(" ")} }`).join("\n"),
);
writeFileSync(
  join(root, "src/styles/utilities.css"),
  `/* Utilities: spacing classes on the 4px scale, and a few helpers. The number is the step in tokens.css (step x 4 = px).
   gap-6 = 24px gap · mt-10 = 40px above · mb-4 = 16px below · p-6 = 24px padding all round · px / py = sides / top and bottom.
   The spacing part of this file is written by scripts/make-utilities.ts; don't edit it by hand. */
@layer utilities {
${rules.join("\n\n")}

  .mx-auto { margin-left: auto; margin-right: auto; }

  /* spacing with a job: these sizes change with the screen (see tokens.css) */
  .mb-title { margin-bottom: var(--title-gap); }      /* under a page title */
  .mb-intro { margin-bottom: var(--intro-gap); }      /* from a page's intro to its content */
  .mt-figures { margin-top: var(--figures-top); }     /* from text to the figures under it */
  .mt-section { margin-top: var(--section-gap); }     /* between chapters */

  /* in the page for screen readers, not on screen */
  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  /* surfaces */
  .surface { background: var(--color-surface); }
  .rounded-xs { border-radius: var(--radius-xs); }
  .rounded-sm { border-radius: var(--radius-sm); }
  .rounded-md { border-radius: var(--radius-md); }
  .rounded-lg { border-radius: var(--radius-lg); }
  .rounded-xl { border-radius: var(--radius-xl); }
  .shadow-card { box-shadow: var(--shadow-card); }
  .clip { overflow: hidden; }
}
`,
);
