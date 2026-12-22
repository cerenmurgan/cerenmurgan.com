import { useEffect, useRef } from "react";
import { Image } from "~/components/media/Image";
import type { Picture } from "~/content/types";
import { cx, useReducedMotion } from "~/lib/hooks";
import { sizes } from "~/lib/media";
import styles from "./Phones.module.css";
import { strip } from "./strip";

const SPEED = 300; // px a second on the way down
const HOLD = 500; // ms at the top

/** Phone screens, each scrolling down its page and back. In step: all start together; a phone that reaches its bottom waits
    there until the longest page is done, then all go back up, ten times faster. Still under reduced motion.
    The phones run from edge to edge of the column (Ceren, Dec 21); on a phone they are a strip to swipe. */
export function Phones({ screens }: { screens: Picture[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const swipe = strip(screens.map(() => 1));

  useEffect(() => {
    const images = [...ref.current!.querySelectorAll("img")];
    const start = () => {
      images.forEach((image) => image.getAnimations().forEach((a) => a.cancel()));
      if (reduce || !images.every((image) => image.complete && image.naturalWidth)) return;
      const travel = images.map((image) =>
        Math.max(0, image.getBoundingClientRect().height - image.parentElement!.clientHeight),
      );
      const longest = (Math.max(...travel) / SPEED) * 1000;
      if (!longest) return;
      const total = HOLD + longest + longest / 10;
      images.forEach((image, i) => {
        if (!travel[i]) return;
        const down = (travel[i] / SPEED) * 1000,
          end = `translateY(${-travel[i]}px)`;
        image.animate(
          [
            { transform: "translateY(0)", offset: 0 },
            { transform: "translateY(0)", offset: HOLD / total },
            { transform: end, offset: (HOLD + down) / total },
            { transform: end, offset: (HOLD + longest) / total },
            { transform: "translateY(0)", offset: (HOLD + longest + down / 10) / total },
            { transform: "translateY(0)", offset: 1 },
          ],
          { duration: total, iterations: Infinity, easing: "linear" },
        );
      });
    };
    images.forEach((image) => {
      if (image.complete && image.naturalWidth) return;
      image.loading = "eager";
      image.addEventListener("load", start, { once: true });
    });
    start();
    addEventListener("resize", start);
    return () => {
      removeEventListener("resize", start);
      images.forEach((image) => {
        image.removeEventListener("load", start);
        image.getAnimations().forEach((a) => a.cancel());
      });
    };
  }, [reduce]);

  return (
    <div ref={ref} className={cx(styles.phones, "columns-3", swipe.row.className)} style={swipe.row.style}>
      {screens.map((screen, i) => (
        <div key={screen.src} className={styles.phone} style={swipe.piece(i)}>
          <Image {...screen} sizes={sizes(1 / 3)} />
        </div>
      ))}
    </div>
  );
}
