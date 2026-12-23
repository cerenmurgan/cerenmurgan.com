import { useEffect, useRef } from "react";
import { site } from "~/content/site";
import { Button } from "./Button";
import styles from "./Footer.module.css";

const CELL = 32; // the grid's cell, the same as --space-8 in Footer.module.css

/** The footer: the same on every page. It waits under the page sheet and is revealed as the sheet scrolls away.
    Its height is always a whole number of grid cells (Ceren, Dec 21): where the text wraps and the height falls
    between two cells, it grows to the next one, and the words stay in the middle. */
export function Footer() {
  const footer = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const fit = () => {
      const el = footer.current!,
        style = getComputedStyle(el);
      const natural = content.current!.offsetHeight + parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
      el.style.minHeight = Math.ceil(natural / CELL) * CELL + "px";
    };
    const observer = new ResizeObserver(fit);
    observer.observe(content.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <footer ref={footer} className={styles.footer}>
      <div ref={content} className={`${styles.content} container`}>
        <h2 className="type-display mb-title">Hiring a brand designer?</h2>
        <p className={`${styles.line} type-lede`}>
          If your brand has to grow faster than your design team, I'd love to talk.
        </p>
        <Button href={site.linkedin} isNewTab color="linkedin" event="contact_linkedin" icon={<LinkedIn />}>
          Contact on LinkedIn
        </Button>
      </div>
    </footer>
  );
}

const LinkedIn = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="1" fill="#fff" />
    <path
      fill="#0A66C2"
      d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"
    />
  </svg>
);
