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

function Chip({ hex, name }: Swatch) {
  const light = luminance(hex);
  return (
    <li
      className={cx(styles.chip, light > 0.8 && styles.outlined)}
      style={{ background: hex, color: light > 0.45 ? "var(--color-ink)" : "#fff" }}
    >
      {name && <b>{name}</b>}
      {hex}
    </li>
  );
}

/** A brand's colors: the main colors large, then an optional scale, helper colors and gradients. */
export function Swatches({ main, scale, helpers, gradients }: Props) {
  return (
    <div className={`${styles.swatches} type-caption tabular`}>
      <ul className={styles.main} style={{ "--n": main.length } as React.CSSProperties}>
        {main.map((s) => (
          <Chip key={s.hex + s.name} {...s} />
        ))}
      </ul>
      {scale && (
        <ul className={styles.scale} style={{ "--n": scale.length } as React.CSSProperties}>
          {scale.map((s) => (
            <Chip key={s.hex} {...s} />
          ))}
        </ul>
      )}
      {helpers && (
        <ul className={styles.helpers} style={{ "--n": helpers.length } as React.CSSProperties}>
          {helpers.map((s) => (
            <Chip key={s.hex + s.name} {...s} />
          ))}
        </ul>
      )}
      {gradients && (
        <ul
          className={`${styles.helpers} ${styles.gradients}`}
          style={{ "--n": gradients.length } as React.CSSProperties}
        >
          {gradients.map((g) => (
            <li
              key={g.name}
              className={styles.chip}
              style={{
                background: `linear-gradient(${g.from}, ${g.to})`,
                color: luminance(g.from) > 0.45 ? "var(--color-ink)" : "#fff",
              }}
            >
              <b>{g.name}</b>
              {g.from} to {g.to}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
