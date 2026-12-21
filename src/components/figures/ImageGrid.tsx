import { Image } from "~/components/media/Image";
import type { GridItem } from "~/content/types";
import { cx } from "~/lib/hooks";
import { sizes } from "~/lib/media";
import styles from "./ImageGrid.module.css";

interface Props {
  columns: number;
  style?: "set" | "padded" | "cards" | "pairs";
  items: GridItem[];
}

/** How many columns a grid has on phones, from 640px and from 768px.
    Sets of small pieces stay several a row; other grids of 2 or 4 go one a row on phones. */
function layout(columns: number, style: Props["style"]) {
  if (style === "set") return columns >= 5 ? { base: 3, sm: 3, md: columns } : { base: 2, sm: 2, md: columns };
  if (style === "pairs" || columns === 3) return { base: columns, sm: columns, md: columns };
  return { base: 1, sm: columns, md: columns };
}

/** Images in equal columns. */
export function ImageGrid({ columns, style, items }: Props) {
  const cols = layout(columns, style);
  const share = sizes({ base: 1 / cols.base, sm: 1 / cols.sm, md: 1 / cols.md });
  const named = items.some((item) => item.name);
  return (
    <div
      className={cx(
        styles.grid,
        `columns-${cols.base} sm:columns-${cols.sm} md:columns-${cols.md}`,
        style && styles[style],
        cols.base > 1 && styles.tight,
        named && styles.named,
      )}
    >
      {items.map((item) => {
        const image = (
          <Image
            key={item.src}
            src={item.src}
            alt={item.alt}
            sizes={share}
            className={item.span ? styles.span : undefined}
            style={item.span ? { gridColumn: `span ${item.span}` } : item.bg ? { background: item.bg } : undefined}
          />
        );
        return item.name ? (
          <figure key={item.src} className={styles.item}>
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
}
