import { useRef } from "react";
import { Image } from "~/components/media/Image";
import { useInView, useReducedMotion, useTicker } from "~/lib/hooks";
import { sizes } from "~/lib/media";
import row from "./Row.module.css";
import styles from "./Fades.module.css";

interface Props {
  columns?: string;
  sets: { alt: string; pages: string[] }[];
}

/** Documents side by side. Each shows its pages in turn: a 1s crossfade every 3s, the documents a little out of step.
    Still under reduced motion. */
export function Fades({ columns, sets }: Props) {
  return (
    <div
      className={row.row}
      style={{ "--columns": columns ?? `repeat(${sets.length}, minmax(0, 1fr))` } as React.CSSProperties}
    >
      {sets.map((set, i) => (
        <Fade key={set.pages[0]} {...set} delay={i * 300} share={1 / sets.length} />
      ))}
    </div>
  );
}

function Fade({ alt, pages, delay, share }: { alt: string; pages: string[]; delay: number; share: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref);
  const at = useTicker(3000, inView && !reduce && pages.length > 1, delay) % pages.length;
  return (
    <div ref={ref} className={styles.fade} role="img" aria-label={alt}>
      {pages.map((src, i) => (
        <Image key={src} src={src} alt="" sizes={sizes(share)} className={i === at ? styles.on : undefined} />
      ))}
    </div>
  );
}
