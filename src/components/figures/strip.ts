import styles from "./Strip.module.css";

/** On phones, a row of three or more pieces becomes a strip to swipe sideways, with one and a half average pieces in view
    (Ceren, Dec 21): side by side they were too small to read, and the cut piece at the edge shows there is more. Rows of one or two stay as they are, and so does every row
    from 640px up. Give it each piece's share of the row (its ratio, or 1 for equal pieces); spread `row` on the row's
    element and `piece(i)` on each piece. */
export function strip(shares: number[]) {
  if (shares.length < 3) return { row: {}, piece: () => undefined };
  const total = shares.reduce((sum, share) => sum + share, 0);
  return {
    row: { className: styles.strip, style: { "--pieces": shares.length } as React.CSSProperties },
    piece: (i: number) => ({ "--share": shares[i] / total }) as React.CSSProperties,
  };
}
