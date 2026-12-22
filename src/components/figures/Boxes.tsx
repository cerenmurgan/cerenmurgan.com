import { Image } from "~/components/media/Image";
import { Video } from "~/components/media/Video";
import type { Box } from "~/content/types";
import { cx } from "~/lib/hooks";
import { sizes } from "~/lib/media";
import styles from "./Boxes.module.css";
import { ownPadding, strip } from "./strip";

interface Props {
  /** the rows as they sit from 640px up */
  rows: Box[][];
  /** how many rows each group takes, from the top; if not given, every row is a group of its own */
  groups?: number[];
  /** the boxes are separate pieces, not a group: on phones each runs edge to edge, one under the other */
  isSeparate?: boolean;
}

/** Groups of boxes. A group is one box that wraps into its rows; a row's boxes are in proportion to their ratios, so
    every box in a row is exactly the same height. A box is its image or video itself: the card color and the whitespace
    are the element's own background and padding.
    On phones a group of three or more boxes is one strip to swipe (see strip.ts); a smaller group keeps its row.
    With `isSeparate` the boxes are not a group: on phones each runs edge to edge. */
export function Boxes({ rows, groups, isSeparate }: Props) {
  const sets: Box[][][] = [];
  let from = 0;
  for (const count of groups ?? rows.map(() => 1)) {
    sets.push(rows.slice(from, from + count));
    from += count;
  }
  const all = sets.map((set, g) => {
    const swipe = strip(set.flat().map((box) => box.ratio));
    let piece = 0;
    return (
      <div
        key={g}
        className={cx(styles.group, isSeparate ? styles.separate : swipe.row.className)}
        style={isSeparate ? undefined : swipe.row.style}
      >
        {set.map((row) => {
          const total = row.reduce((sum, box) => sum + box.ratio, 0);
          return row.map((box) => {
            const i = piece++;
            const style = {
              aspectRatio: box.ratio,
              background: box.bg,
              padding: ownPadding(box.pad),
              "--ratio": box.ratio,
              "--in-row": row.length,
              "--row-share": box.ratio / total,
              ...swipe.piece(i),
            } as React.CSSProperties;
            const share = sizes(box.ratio / total);
            if ("video" in box)
              return (
                <Video
                  key={i}
                  src={box.video}
                  poster={box.poster}
                  label={box.alt}
                  className={styles.box}
                  style={style}
                />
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
          });
        })}
      </div>
    );
  });
  return all.length > 1 ? <div className="stack">{all}</div> : all[0];
}
