import { Image } from "~/components/media/Image";
import type { Picture } from "~/content/types";
import { cx } from "~/lib/hooks";
import { sizes } from "~/lib/media";
import styles from "./Row.module.css";

/** Printed pages side by side, straight on the page ground (Ceren, Dec 15). Cut-out pieces (PNG) cast their own shadow.
    `columns` is a CSS column list ("1fr 1fr"); four equal columns if not given. */
export function Row({ columns, images }: { columns?: string; images: Picture[] }) {
  return (
    <div className={styles.row} style={{ "--columns": columns } as React.CSSProperties}>
      {images.map((image) => (
        <Image
          key={image.src}
          {...image}
          sizes={sizes(1 / images.length)}
          className={cx(/\.png$/.test(image.src) && styles.cutout)}
        />
      ))}
    </div>
  );
}
