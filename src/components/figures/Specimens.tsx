import { Image } from "~/components/media/Image";
import type { Picture } from "~/content/types";
import { sizes } from "~/lib/media";
import styles from "./Specimens.module.css";

/** Type specimens. Always images, white type on the brand's dark, rendered from the real font files (Ceren's rule).
    Always one group (Ceren, Dec 21): one box that wraps. Each inner list is a row from 768px (one image, or two side
    by side); on smaller screens every specimen is a row of its own, so the type stays large enough to read. */
export function Specimens({ rows }: { rows: Picture[][] }) {
  return (
    <div className={styles.specimens}>
      {rows.map((row) =>
        row.map((spec) => (
          <Image
            key={spec.src}
            {...spec}
            sizes={sizes({ base: 1, md: 1 / row.length })}
            className="rounded-xl"
            style={{ "--in-row": row.length } as React.CSSProperties}
          />
        )),
      )}
    </div>
  );
}
