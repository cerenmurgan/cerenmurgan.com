import { useEffect, useRef } from "react";
import { MarkPair, MarkTile } from "~/components/figures/MarkTile";
import { useReducedMotion } from "~/lib/hooks";
import { BK_GRADE, BK_MARK } from "./artwork";
import styles from "./Marks.module.css";

const BG = "#0D0D0D"; // Black Kite's black

/** Black Kite's pair (Dec 19). The kite: its three chevrons fly in one after the other and click into the symbol.
    The grade: the C+ ring from the website, drawn in code. */
export function Marks() {
  return (
    <MarkPair>
      <MarkTile
        bg={BG}
        className={styles.kite}
        label="The Black Kite symbol builds itself: its three chevrons fly in one after the other and click into the kite"
      >
        <svg viewBox={BK_MARK.vb} aria-hidden="true">
          {/* hidden at both ends of the loop, so the finished kite never shows for a frame while the pieces reset */}
          <g className={styles.fade}>
            <path className={styles.outer} d={BK_MARK.outer} fill="#3DCC77" />
            <path className={styles.middle} d={BK_MARK.middle} fill="#3DCC77" />
            <path className={styles.inner} d={BK_MARK.inner} fill="#3DCC77" />
          </g>
        </svg>
      </MarkTile>
      <GradeRing />
    </MarkPair>
  );
}

const COLORS: Record<string, string> = { g: "#208541", l: "#73AE42", y: "#FBB415", r: "#D14527", d: "#800F15" };
const INNER = 204,
  OUTER = 262; // the ring's radii
const CYCLE = 4.2,
  SWEEP = 2.05; // seconds
const SEGMENTS = (() => {
  let at = 0;
  return (BK_GRADE.seg as [string, number][]).map(([color, width]) => ({ color, from: at, to: (at += width) }));
})();
const START = BK_GRADE.T[0],
  END = BK_GRADE.T[BK_GRADE.T.length - 1];

const point = (r: number, angle: number) => {
  const t = (angle * Math.PI) / 180;
  return (r * Math.sin(t)).toFixed(2) + " " + (-r * Math.cos(t)).toFixed(2);
};
const arc = (a0: number, a1: number) => {
  const big = a1 - a0 > 180 ? 1 : 0;
  return `M${point(OUTER, a0)}A${OUTER} ${OUTER} 0 ${big} 1 ${point(OUTER, a1)}L${point(INNER, a1)}A${INNER} ${INNER} 0 ${big} 0 ${point(INNER, a0)}Z`;
};
/* one continuous curve instead of the measured frames (the recording had hitches): a gentle start, a smooth middle, a soft stop */
const ease = (u: number) => {
  const inOut = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
  return 0.3 * (1 - Math.pow(1 - u, 3)) + 0.7 * inOut;
};
/** The path of every segment when the arc's trailing end is at `tail` degrees and the arc is `length` degrees long.
    The pattern runs at full size for its first 34 degrees and the rest is packed in, unpacking as the arc grows. */
function segmentPaths(tail: number, length: number): string[] {
  const c = Math.max(0, Math.min(1, (length - 34) / 326)),
    a = c < 1 ? (length - 360 * c) / (1 - c) : 360;
  const place = (q: number) => (q < a ? Math.min(q, length) : a + (q - a) * c);
  return SEGMENTS.map(({ from, to }) => {
    const s0 = place(from),
      s1 = place(to);
    return s1 - s0 < 0.05 ? "" : arc(tail - s1 - 0.15, tail - s0 + 0.15);
  });
}

/** Black Kite's grade ring, rebuilt from the website's C+ animation: the segmented ring sweeps around the grade and closes.
    It runs only while on screen. Under reduced motion it shows the closed ring. */
function GradeRing() {
  const ring = useRef<SVGGElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const group = ring.current!,
      paths = [...group.children];
    const draw = (time: number) => {
      const e = ease(Math.min(1, time / SWEEP));
      segmentPaths(START + (END - START) * e, 360 * e).forEach((d, i) => paths[i].setAttribute("d", d));
      group.style.opacity = String(time < 3.4 ? 1 : Math.max(0, 1 - (time - 3.4) / 0.35));
    };
    if (reduce) return draw(SWEEP);
    let frame = 0,
      began: number | null = null;
    const loop = (now: number) => {
      began ??= now;
      draw(((now - began) / 1000) % CYCLE);
      frame = requestAnimationFrame(loop);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      frame = 0;
      began = null;
      if (entry.isIntersecting) frame = requestAnimationFrame(loop);
    });
    observer.observe(group.ownerSVGElement!);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [reduce]);

  return (
    <MarkTile
      bg={BG}
      className={styles.grade}
      label="A C+ grade: the segmented ring of findings sweeps around it in the grade colors and closes"
    >
      <svg viewBox="-400 -400 800 800" aria-hidden="true">
        <g ref={ring}>
          {SEGMENTS.map((segment, i) => (
            <path key={i} fill={COLORS[segment.color]} />
          ))}
        </g>
        <path d={BK_GRADE.cplus} fill="#FBB415" />
      </svg>
    </MarkTile>
  );
}
