import styles from "./Strip.module.css";

/** On phones, a row of three or more pieces becomes a strip to swipe sideways, with one and a half average pieces in view
    (Ceren, Dec 21): side by side they were too small to read, and the cut piece at the edge shows there is more. Rows of one or two stay as they are, and so does every row
    from 640px up. Give it each piece's share of the row (its ratio, or 1 for equal pieces); spread `row` on the row's
    element and `piece(i)` on each piece. */
export function strip(shares: number[]) {
  if (shares.length < 3) return { row: {}, piece: () => undefined };
  const total = shares.reduce((sum, share) => sum + share, 0);
  // no piece is wider than three quarters of the screen's row, so the next one always shows: where one piece is much
  // wider than the others, more of the strip is in view
  const inView = (shares.length * Math.max(...shares)) / total / 0.75;
  return {
    row: {
      className: styles.strip,
      style: {
        "--pieces": shares.length,
        ...(inView > 1.5 && { "--in-view": +inView.toFixed(3) }),
      } as React.CSSProperties,
    },
    piece: (i: number) => ({ "--share": shares[i] / total }) as React.CSSProperties,
  };
}

/** A piece's padding, written in percent of its own width ("9% 12%"). In a wrapping row or a strip a plain percent
    would be measured on the whole row, so it is written against --box-width, which the row (Boxes) and the strip set
    on each piece; where neither is set it falls back to the piece's cell. */
export const ownPadding = (pad?: string) =>
  pad
    ?.split(" ")
    .map((value) => (value.endsWith("%") ? `calc(var(--box-width, 100%) * ${parseFloat(value) / 100})` : value))
    .join(" ");
