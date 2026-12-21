import { Chip, luminance } from "~/components/figures/Swatches";
import { brand, generic, scale } from "./colors";
import styles from "./Palette.module.css";

/* words on aiXplain's neutrals: its own dark on the light ones, white on the rest */
const words = (hex: string) => (luminance(hex) > 0.4 ? "#1C2126" : "#fff");

/** aiXplain's colors (Ceren, Dec 16): the generic set and the gradient lead; then the eight brand colors, each with its
    jobs; then the neutrals as one scale, dark to light. The rows are made of the same chips as every other work's colors. */
export function Palette() {
  return (
    <div className={`${styles.palette} type-caption tabular`}>
      <ul className={styles.four}>
        {generic.map((color) => (
          <Chip
            key={color.name}
            name={color.name}
            value={color.hex}
            background={color.hex}
            tone={color.hex}
            color={words(color.hex)}
          />
        ))}
        <Chip
          name="Gradient"
          background={`linear-gradient(90deg, ${brand.map((c) => c.hex).join(",")})`}
          tone={brand[0].hex}
          color="#fff"
        />
      </ul>
      {/* the second row runs right to left from 768px, so the eight colors read as one loop */}
      <ul className={`${styles.four} ${styles.loop}`}>
        {brand.map((color) => (
          <Chip
            key={color.name}
            name={color.name}
            value={color.hex}
            background={color.hex}
            tone={color.hex}
            color="#fff"
          >
            {/* the color's jobs, always visible: touch and keyboard readers see them too */}
            <dl className={`${styles.jobs} type-micro`}>
              {color.roles.map((role) => (
                <div key={role.label}>
                  <dt>{role.label}</dt>
                  <dd>{role.value}</dd>
                </div>
              ))}
            </dl>
          </Chip>
        ))}
      </ul>
      <ul className={styles.scale}>
        {scale.map((hex) => (
          <Chip key={hex} value={hex} background={hex} tone={hex} color={words(hex)} />
        ))}
      </ul>
    </div>
  );
}
