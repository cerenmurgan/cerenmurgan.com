import { useRef, useState } from "react";
import { Image } from "~/components/media/Image";
import { cx, useReducedMotion } from "~/lib/hooks";
import { sizes } from "~/lib/media";
import styles from "./ProductHunt.module.css";

const GALLERY = [
  "An agent schema with its integrations",
  "Design autonomous agents",
  "Discover models",
  "Connect assets",
  "Validate agent runs",
  "Analyze performance",
].map((alt, i) => ({ src: `/assets/aix/launch/ph-${i + 1}.jpg`, alt }));

/** Studio's Product Hunt listing: the avatar, the name and tagline, and the gallery, which can be swiped or stepped. */
export function ProductHunt() {
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [at, setAt] = useState(0);
  const step = (by: number) => {
    const el = track.current!;
    el.scrollBy({
      left: by * (el.children[0].getBoundingClientRect().width + 12),
      behavior: reduce ? "auto" : "smooth",
    });
  };
  const onScroll = () => {
    const el = track.current!,
      max = el.scrollWidth - el.clientWidth;
    setAt(max <= 0 ? 0 : Math.round((el.scrollLeft / max) * (GALLERY.length - 1)));
  };
  return (
    <div className={`${styles.listing} surface rounded-lg shadow-card`}>
      <header>
        <Image
          src="/assets/aix/launch/ph-avatar.gif"
          alt="Studio's animated avatar: the X cycling through the eight colors"
        />
        <p>
          <b className="type-heading">aiXplain Studio</b>
          <span className="type-small">Build AI agents from intent, not flowcharts</span>
        </p>
      </header>
      <p className={`${styles.categories} type-small`}>
        AI Infrastructure Tools · AI Workflow Automation · No-Code AI Agent Builder
      </p>
      <div className={styles.gallery}>
        <div
          ref={track}
          className={styles.track}
          tabIndex={0}
          role="group"
          aria-label={`Product Hunt gallery, ${GALLERY.length} images`}
          onScroll={onScroll}
        >
          {GALLERY.map((image) => (
            <Image key={image.src} {...image} sizes={sizes({ base: 0.86, md: 0.48 })} />
          ))}
        </div>
        <button type="button" className={styles.previous} aria-label="Previous image" onClick={() => step(-1)}>
          ‹
        </button>
        <button type="button" className={styles.next} aria-label="Next image" onClick={() => step(1)}>
          ›
        </button>
      </div>
      <div className={styles.dots} aria-hidden="true">
        {GALLERY.map((image, i) => (
          <i key={image.src} className={cx(i === at && styles.on)} />
        ))}
      </div>
    </div>
  );
}
