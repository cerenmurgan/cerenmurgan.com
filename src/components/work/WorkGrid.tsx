import type { Work } from "~/content/types";
import { WorkCard } from "./WorkCard";

/** Row sizes on the 12-column grid: the featured work alone, then rows of two, then rows of three, repeating 2, 3, 2, 3.
    A short last row keeps its size, left aligned. Phones: one card a row. From 640px: two a row. From 1024px: as above. */
function spans(count: number, hasFeatured: boolean): string[] {
  const out = hasFeatured ? ["span-12"] : [];
  for (let row = 0; out.length < count; row++) {
    const perRow = hasFeatured && row % 2 ? 3 : 2;
    for (let i = 0; i < perRow && out.length < count; i++) out.push(perRow === 3 ? "sm:span-6 lg:span-4" : "sm:span-6");
  }
  return out;
}

/** A grid of work cards. `hasFeatured` makes the first card the wide one (Home). */
export function WorkGrid({ works, hasFeatured }: { works: Work[]; hasFeatured?: boolean }) {
  const classes = spans(works.length, !!hasFeatured);
  return (
    <ul className="grid">
      {works.map((work, i) => (
        <li key={work.id} className={classes[i]}>
          <WorkCard work={work} isFeatured={hasFeatured && i === 0} />
        </li>
      ))}
    </ul>
  );
}
