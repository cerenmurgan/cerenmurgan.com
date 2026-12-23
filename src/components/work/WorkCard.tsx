import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { Image } from "~/components/media/Image";
import type { Work } from "~/content/types";
import { breakpoints } from "~/lib/breakpoints";
import { cx, useInView, useReducedMotion, useTicker } from "~/lib/hooks";
import { sizes } from "~/lib/media";
import styles from "./WorkCard.module.css";

interface WorkCardProps {
  work: Work;
  /** the wide first card on Home, with the slides beside the logo */
  isFeatured?: boolean;
}

/** One work as a card: its logo on its color, one line about it, and its details (on hover). On touch screens the line shows the details only.
    Used on Home. */
export function WorkCard({ work, isFeatured }: WorkCardProps) {
  const { card } = work;
  return (
    <Link
      className={cx(styles.card, isFeatured && styles.featured)}
      to={"/" + work.id}
      style={{ "--card-bg": card.bg, "--logo-width": card.logoWidth + "%" } as React.CSSProperties}
      aria-label={`${work.name}: ${work.summary}. ${work.info}, ${work.years}`}
    >
      <span className={styles.logo}>
        <Image
          src={card.logo}
          alt=""
          load="eager"
          className={card.logoIsWhite ? undefined : styles.whiten}
          sizes={sizes({ base: 1, sm: 1 / 2, md: 1 / 3 })}
        />
      </span>
      {isFeatured && work.showcase && <Showcase bg={work.showcase.bg} slides={work.showcase.slides} />}
      <span className={`${styles.band} type-small weight-medium`}>
        <span className={styles.summary}>{work.summary}</span>
        <span className={styles.details} aria-hidden="true">
          {work.info}
          <span className={`${styles.years} tabular`}>{work.years}</span>
        </span>
      </span>
    </Link>
  );
}

const HOLD = 1500;
const MOVE = 550;

/** The featured card's slides (Ceren, Dec 15): each held 1.5s, then the next pushes in from below (0.55s). No controls.
    From 640px only (the phone card has no visual), only while on screen, still under reduced motion. */
function Showcase({ bg, slides }: { bg: string; slides: string[] }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, 0.4);
  const [playing, setPlaying] = useState(false); // the other slides load only once the show can run
  useEffect(() => setPlaying(!reduce && matchMedia(`(min-width: ${breakpoints.sm}px)`).matches), [reduce]);
  const step = useTicker(HOLD + MOVE, playing && inView);
  const at = step % slides.length;
  const leaving = step === 0 ? -1 : (step - 1) % slides.length;

  return (
    <span ref={ref} className={styles.visual} style={{ background: bg }} aria-hidden="true">
      {slides.map((src, i) =>
        i === 0 || playing ? (
          <Image
            key={src}
            src={src}
            alt=""
            sizes={sizes({ base: 1, sm: 1 / 2 })}
            className={i === at ? styles.on : i === leaving ? styles.out : undefined}
          />
        ) : null,
      )}
    </span>
  );
}
