import { Image } from "~/components/media/Image";
import { Video } from "~/components/media/Video";
import type { Box } from "~/content/types";
import { sizes } from "~/lib/media";
import styles from "./Boxes.module.css";

/** Rows of boxes. Each row's columns are in proportion to the boxes' ratios, so every box in a row is exactly the same height.
    A box is its image or video itself: the card color and the whitespace are the element's own background and padding. */
export function Boxes({ rows }: { rows: Box[][] }) {
  const all = rows.map((row, r) => {
    const total = row.reduce((sum, box) => sum + box.ratio, 0);
    return (
      <div
        key={r}
        className={styles.row}
        style={{ gridTemplateColumns: row.map((box) => `minmax(0, ${box.ratio}fr)`).join(" ") }}
      >
        {row.map((box, i) => {
          const style = { aspectRatio: box.ratio, background: box.bg, padding: box.pad };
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
