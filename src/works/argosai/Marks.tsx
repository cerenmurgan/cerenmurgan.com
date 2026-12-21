import { useRef } from "react";
import { MarkPair, MarkTile } from "~/components/figures/MarkTile";
import { cx, useCycler } from "~/lib/hooks";
import { AG_EYE, AG_SYMS } from "./artwork";
import styles from "./Marks.module.css";

const BG = "#1A1A1A"; // ArgosAI's black

/** ArgosAI's pair (Dec 16). The eye opens and looks left and right; the product symbols follow one another,
    each ring turning into place and its sign popping in its product's gradient. A click steps to the next symbol. */
export function Marks() {
  const tile = useRef<HTMLDivElement>(null);
  const { at, leaving, next } = useCycler(tile, AG_SYMS.length, 2600, 700);
  return (
    <MarkPair>
      <MarkTile bg={BG} className={styles.eye} label="The ArgosAI eye opens, looks left and right, and comes back to the middle">
        <svg viewBox="0 0 1020 695" aria-hidden="true">
          <path className={styles.lids} d={AG_EYE.lids} fill="#fff" />
          <path className={styles.pupil} d={AG_EYE.pupil} fill="#fff" />
        </svg>
      </MarkTile>
      <MarkTile
          ref={tile}
          bg={BG}
          className={styles.symbols}
          label={`The product symbols: ${AG_SYMS.map((s) => s.name).join(", ")}`}
          name={AG_SYMS[at].name}
          tag={AG_SYMS[at].full}
          onClick={next}
        >
          <svg viewBox="0 0 480 480" aria-hidden="true">
            <defs>
              {AG_SYMS.map((s, i) => (
                <linearGradient key={s.name} id={`argos-gradient-${i}`} x1={s.diag ? 1 : 0} y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor={s.g[0]} />
                  <stop offset="1" stopColor={s.g[1]} />
                </linearGradient>
              ))}
            </defs>
            {AG_SYMS.map((s, i) => (
              <g key={s.name} className={cx(styles.symbol, i === at && styles.on, i === leaving && styles.off)}>
                <path className={styles.ring} d={s.ring} fill="#fff" />
                <path className={styles.sign} d={s.sign} fill={`url(#argos-gradient-${i})`} />
              </g>
            ))}
          </svg>
      </MarkTile>
    </MarkPair>
  );
}
