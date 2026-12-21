import { Image } from "~/components/media/Image";
import type { Picture } from "~/content/types";
import { sizes } from "~/lib/media";
import styles from "./BeforeAfter.module.css";

/** Before and after, a label over each (Ceren, Dec 19). The columns follow the images' ratios, so both end on one line. */
export function BeforeAfter({ items }: { items: (Picture & { label: string; ratio: number })[] }) {
  const total = items.reduce((sum, item) => sum + item.ratio, 0);
  return (
    <div
      className={styles.pair}
      style={{ "--columns": items.map((item) => `minmax(0, ${item.ratio}fr)`).join(" ") } as React.CSSProperties}
    >
      {items.map((item) => (
        <div key={item.src} className="stack gap-3">
          <span className="type-small weight-medium text-weak">{item.label}</span>
          <Image
            src={item.src}
            alt={item.alt}
            sizes={sizes({ base: 1, sm: item.ratio / total })}
            className="rounded-md shadow-card"
            style={{ aspectRatio: item.ratio }}
          />
        </div>
      ))}
    </div>
  );
}
