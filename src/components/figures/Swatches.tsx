import type { Swatch } from "~/content/types";
import { cx } from "~/lib/hooks";
import styles from "./Swatches.module.css";

interface Props {
  main: Swatch[];
  scale?: Swatch[];
  helpers?: Swatch[];
  gradients?: { name: string; from: string; to: string }[];
}

/** How light a color is, 0 (black) to 1 (white): decides whether its label is dark or white. */
export function luminance(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

interface ChipProps {
  /** the color's name, on its own line above the value */
  name?: string;
  /** the value shown: a hex code, or a few words */
  value?: string;
  /** any CSS background: a hex code or a gradient */
  background: string;
  /** the hex that decides whether the words are dark or white (the first color of a gradient) */
  tone: string;
  /** the words' color, when the brand sets it (aiXplain's eight are always white) */
  color?: string;
  /** more about the color, kept at the bottom of the chip */
  children?: React.ReactNode;
  className?: string;
}

/** One color chip. Its height comes from its words (Ceren, Dec 21): one line for a value, two when the color has a name.
    Chips in one row are as tall as the tallest of them. Every color row on the site is made of these. */
export function Chip({ name, value, background, tone, color, children, className }: ChipProps) {
  const light = luminance(tone);
  return (
    <li
      className={cx(styles.chip, light > 0.8 && styles.outlined, className)}
      style={{ background, color: color ?? (light > 0.45 ? "var(--color-ink)" : "#fff") }}
    >
      {name && <b>{name}</b>}
      {value && <span>{value}</span>}
      {children}
    </li>
  );
}

/* a color from a story, as a chip */
const chip = (s: Swatch) => ({
  name: s.name,
  value: s.hex,
  background: s.hex,
  tone: s.hex,
  color: s.white ? "#fff" : undefined,
});

/** A block of color rows. Its first set of colors is tall by itself (Ceren, Dec 21): the leading colors of a brand
    get tall bars, every row after them is as tall as its words. Put the rows (lists of Chips) inside it. */
export function ColorRows({ children }: { children: React.ReactNode }) {
  return <div className={`${styles.swatches} type-caption tabular`}>{children}</div>;
}

/** A brand's colors: the main colors lead (tall), then an optional scale, helper colors and gradients. */
export function Swatches({ main, scale, helpers, gradients }: Props) {
  return (
    <ColorRows>
      <ul className={styles.main} style={{ "--n": main.length } as React.CSSProperties}>
        {main.map((s) => (
          <Chip key={s.hex + s.name} {...chip(s)} />
        ))}
      </ul>
      {scale && (
        <ul className={styles.scale} style={{ "--n": scale.length } as React.CSSProperties}>
          {scale.map((s) => (
            <Chip key={s.hex + s.name} {...chip(s)} />
          ))}
        </ul>
      )}
      {helpers && (
        <ul className={styles.helpers} style={{ "--n": helpers.length } as React.CSSProperties}>
          {helpers.map((s) => (
            <Chip key={s.hex + s.name} {...chip(s)} />
          ))}
        </ul>
      )}
      {gradients && (
        <ul
          className={`${styles.helpers} ${styles.gradients}`}
          style={{ "--n": gradients.length } as React.CSSProperties}
        >
          {gradients.map((g) => (
            <Chip
              key={g.name}
              name={g.name}
              value={`${g.from} to ${g.to}`}
              background={`linear-gradient(${g.from}, ${g.to})`}
              tone={g.from}
            />
          ))}
        </ul>
      )}
    </ColorRows>
  );
}
