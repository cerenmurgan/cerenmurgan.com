import { Image } from "~/components/media/Image";
import { Video } from "~/components/media/Video";
import type { Box } from "~/content/types";
import { cx } from "~/lib/hooks";
import { sizes } from "~/lib/media";
import styles from "./Boxes.module.css";
import { strip } from "./strip";

/** Rows of boxes. Each row's columns are in proportion to the boxes' ratios, so every box in a row is exactly the same height.
    A box is its image or video itself: the card color and the whitespace are the element's own background and padding.
    On phones a row of three or more boxes is a strip to swipe (see strip.ts). */
export function Boxes({ rows }: { rows: Box[][] }) {
  const all = rows.map((row, r) => {
    const total = row.reduce((sum, box) => sum + box.ratio, 0);
    const swipe = strip(row.map((box) => box.ratio));
    return (
      <div
        key={r}
        className={cx(styles.row, swipe.row.className)}
        style={{ gridTemplateColumns: row.map((box) => `minmax(0, ${box.ratio}fr)`).join(" "), ...swipe.row.style }}
      >
        {row.map((box, i) => {
          const style = { aspectRatio: box.ratio, background: box.bg, padding: box.pad, ...swipe.piece(i) };
          const share = sizes(box.ratio / total);
          if ("video" in box)
            return (
              <Video key={i} src={box.video} poster={box.poster} label={box.alt} className={styles.box} style={style} />
            );
          if ("images" in box)
            return (
              <div key={i} className={`${styles.box} ${styles.set}`} style={style}>
                {box.images.map((image) => (
                  <Image key={image.src} {...image} sizes={sizes(box.ratio / total / box.images.length)} />
                ))}
              </div>
            );
          return <Image key={i} src={box.src} alt={box.alt} sizes={share} className={styles.box} style={style} />;
        })}
      </div>
    );
  });
  return rows.length > 1 ? <div className="stack">{all}</div> : all[0];
}
