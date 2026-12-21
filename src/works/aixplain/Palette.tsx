import { luminance } from "~/components/figures/Swatches";
import { cx } from "~/lib/hooks";
import { brand, generic, scale } from "./colors";
import styles from "./Palette.module.css";

const ink = (hex: string) => (luminance(hex) > 0.4 ? "#1C2126" : "#FFFFFF");

/** aiXplain's colors (Ceren, Dec 16): the generic set and the gradient lead in a slim row; then the eight brand colors,
    each with its jobs; then the neutrals as one scale, dark to light. */
export function Palette() {
  return (
    <div className={`${styles.palette} type-caption tabular`}>
      <ul className={styles.generic}>
        {generic.map((color) => (
          <li key={color.name} style={{ background: color.hex, color: ink(color.hex) }}>
            <b>{color.name}</b>
            {color.hex}
          </li>
        ))}
        <li style={{ background: `linear-gradient(90deg, ${brand.map((c) => c.hex).join(",")})`, color: "#fff" }}>
          <b>Gradient</b>
        </li>
      </ul>
      {/* the second row runs right to left from 768px, so the eight colors read as one loop */}
      <ul className={styles.brand}>
        {brand.map((color) => (
          <li key={color.name} style={{ background: color.hex }}>
            <b>{color.name}</b>
            {color.hex}
            <dl className="type-micro">
              {color.roles.map((role) => (
                <div key={role.label}>
                  <dt>{role.label}</dt>
                  <dd>{role.value}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
      <ul className={cx(styles.scale)}>
        {scale.map((hex) => (
          <li key={hex} style={{ background: hex, color: ink(hex) }}>
            <span>{hex}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
