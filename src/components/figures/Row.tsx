import { Image } from "~/components/media/Image";
import type { Picture } from "~/content/types";
import { cx } from "~/lib/hooks";
import { sizes } from "~/lib/media";
import styles from "./Row.module.css";
import { strip } from "./strip";

/** Printed pages side by side, straight on the page ground (Ceren, Dec 15). Cut-out pieces (PNG) cast their own shadow.
    `columns` is a CSS column list ("1fr 1fr"); four equal columns if not given.
    On phones a row of three or more is a strip to swipe (see strip.ts). */
export function Row({ columns, images }: { columns?: string; images: Picture[] }) {
  const swipe = strip(shares(columns, images.length));
  return (
    <div
      className={cx(styles.row, swipe.row.className)}
      style={{ "--columns": columns, ...swipe.row.style } as React.CSSProperties}
    >
      {images.map((image, i) => (
        <Image
          key={image.src}
          {...image}
          sizes={sizes(1 / images.length)}
          className={cx(/\.png$/.test(image.src) && styles.cutout)}
          style={swipe.piece(i)}
        />
      ))}
    </div>
  );
}

/** Each piece's share of a row, read from its column list ("0.7fr 0.7fr 0.8fr"); equal shares if there is none. */
export function shares(columns: string | undefined, count: number): number[] {
  const parts = columns?.match(/[\d.]+(?=fr)/g)?.map(Number);
  return parts?.length === count ? parts : Array.from({ length: count }, () => 1);
}
