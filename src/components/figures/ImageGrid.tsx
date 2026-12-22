import { Image } from "~/components/media/Image";
import type { GridItem } from "~/content/types";
import { cx } from "~/lib/hooks";
import { sizes } from "~/lib/media";
import styles from "./ImageGrid.module.css";
import { strip } from "./strip";

interface Props {
  columns: number;
  style?: "set" | "padded" | "cards" | "pairs";
  items: GridItem[];
  /** how many items each group takes, in order; if not given, all items are one group */
  groups?: number[];
}

/** How many columns a grid has on phones, from 640px and from 768px.
    Sets of small pieces stay several a row; other grids of 2 or 4 go one a row on phones. */
function layout(columns: number, style: Props["style"]) {
  if (style === "set") return columns >= 5 ? { base: 3, sm: 3, md: columns } : { base: 2, sm: 2, md: columns };
  if (style === "pairs" || columns === 3) return { base: columns, sm: columns, md: columns };
  return { base: 1, sm: columns, md: columns };
}

/** Images in equal columns. One group, or several with `groups` (how many items each takes, in order).
    On phones a group of three or more that sits several a row is one strip to swipe (see strip.ts); in a smaller group
    each piece runs edge to edge. "pairs" and "cards" are read as one piece and stay whole. */
export function ImageGrid({ columns, style, items, groups }: Props) {
  const cols = layout(columns, style);
  const share = sizes({ base: 1 / cols.base, sm: 1 / cols.sm, md: 1 / cols.md });
  const named = items.some((item) => item.name);
  const swipes = cols.base > 1 && style !== "pairs" && style !== "cards";
  const sets: GridItem[][] = [];
  let from = 0;
  for (const count of groups ?? [items.length]) {
    sets.push(items.slice(from, from + count));
    from += count;
  }
  const all = sets.map((set, g) => {
    const swipe = strip(swipes ? set.map((item) => item.span ?? 1) : []);
    // a group too small to swipe is not a row on phones: each piece runs edge to edge, one under the other (Ceren, Dec 21)
    const isWrapped = swipes && set.length < 3;
    const base = isWrapped ? 1 : cols.base;
    return (
      <div
        key={g}
        className={cx(
          styles.grid,
          `columns-${base} sm:columns-${cols.sm} md:columns-${cols.md}`,
          style && styles[style],
          cols.base > 1 && !swipe.row.className && !isWrapped && styles.tight,
          isWrapped && styles.wrapped,
          named && styles.named,
          swipe.row.className,
        )}
        style={swipe.row.style}
      >
        {set.map((item, i) => {
          const image = (
            <Image
              key={item.src}
              src={item.src}
              alt={item.alt}
              sizes={share}
              className={item.span ? styles.span : undefined}
              style={{
                ...(item.span ? { "--span": item.span } : item.bg ? { background: item.bg } : undefined),
                ...(item.name ? undefined : swipe.piece(i)),
              }}
            />
          );
          return item.name ? (
            <figure key={item.src} className={styles.item} style={swipe.piece(i)}>
              {image}
              <figcaption className="type-small text-weak">
                <b className="text-ink">{item.name}</b> {item.detail}
              </figcaption>
            </figure>
          ) : (
            image
          );
        })}
      </div>
    );
  });
  return all.length > 1 ? <div className="stack">{all}</div> : all[0];
}
