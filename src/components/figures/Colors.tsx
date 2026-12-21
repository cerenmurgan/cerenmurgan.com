import type { Color, ColorRow as ColorRowData } from "~/content/types";
import { cx } from "~/lib/hooks";
import styles from "./Colors.module.css";

/* The color system: a block of rows, a row of cells.

     <Colors rows={[...]} />            a block. Its first row is tall by itself
       <ColorRow colors={[...]} />      a row. Props: isTall, isPushed, isLooped, columns, labels
         <ColorCell color={...} />      a cell. Its own label color wins over its row's

   Label color: by default white on dark colors and dark on light ones. A row can set it for all its cells
   (labels="white" | "dark"), and one color can set its own (label: "white" | "dark" in the story). */

type Label = "dark" | "white";

/** How light a color is, 0 (black) to 1 (white). */
function luminance(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

interface ColorCellProps {
  color: Color;
  /** the label color the row asks for; the color's own `label` wins over it */
  label?: Label;
  /** the cell's place in a looped row (see ColorRow) */
  order?: number;
}

/** One color. It shows its name and its value, and any details at the bottom. It is as tall as its words. */
export function ColorCell({ color, label, order }: ColorCellProps) {
  const stops = "gradient" in color ? color.gradient : [color.hex];
  const resolved = color.label ?? label ?? (luminance(stops[0]) > 0.45 ? "dark" : "white");
  const background =
    "gradient" in color
      ? `linear-gradient(${color.gradientTo === "right" ? "90deg" : "180deg"}, ${stops.join(", ")})`
      : color.hex;
  const value = "gradient" in color ? (stops.length === 2 ? `${stops[0]} to ${stops[1]}` : undefined) : color.hex;
  return (
    <li className={cx(styles.cell, styles[resolved])} style={{ background, "--order": order } as React.CSSProperties}>
      {color.name && <b>{color.name}</b>}
      {value && <span>{value}</span>}
      {color.details && (
        <dl className="type-micro">
          {color.details.map((detail) => (
            <div key={detail.label}>
              <dt>{detail.label}</dt>
              <dd>{detail.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </li>
  );
}

interface ColorRowProps extends ColorRowData {
  /** tall cells. Colors sets it on the first row of a block by itself */
  isTall?: boolean;
}

/** A row of colors. Every cell in it is the same height.
    - columns: how many cells sit side by side from 768px (default: all of them, in one line)
    - isPushed: set apart from the row above by a larger margin
    - isLooped: with more than one line, every second line runs right to left, so the colors read as one loop
    - labels: the label color of every cell in the row ("white" or "dark"); otherwise each follows its color's lightness
    On phones a row of up to three stays one line; longer rows go four a line, or two a line when the colors have names. */
export function ColorRow({ colors, columns = colors.length, isTall, isPushed, isLooped, labels }: ColorRowProps) {
  const onPhones = colors.length <= 3 ? colors.length : colors.some((color) => color.name) ? 2 : 4;
  const looped = (i: number) => {
    const line = Math.floor(i / columns);
    return line % 2 ? line * columns + (columns - 1 - (i % columns)) : i;
  };
  return (
    <ul
      className={cx(styles.row, isTall && styles.tall, isPushed && styles.pushed, isLooped && styles.looped)}
      style={{ "--columns": columns, "--columns-phone": onPhones } as React.CSSProperties}
    >
      {colors.map((color, i) => (
        <ColorCell key={i} color={color} label={labels} order={isLooped ? looped(i) : undefined} />
      ))}
    </ul>
  );
}

/** A block of color rows: a brand's colors. The first row is tall (Ceren, Dec 21); the others are as tall as their words. */
export function Colors({ rows }: { rows: ColorRowData[] }) {
  return (
    <div className={`${styles.block} type-caption tabular`}>
      {rows.map((row, i) => (
        <ColorRow key={i} {...row} isTall={i === 0} />
      ))}
    </div>
  );
}
