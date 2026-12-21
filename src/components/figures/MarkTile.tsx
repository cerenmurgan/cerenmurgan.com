import { cx } from "~/lib/hooks";
import styles from "./MarkTile.module.css";

interface Props {
  /** the brand's dark: the tile's ground, and the color its edges fade into */
  bg: string;
  /** what the animation shows, for screen readers */
  label: string;
  /** a name and a tag at the bottom of the tile (for tiles that show several things in turn) */
  name?: string;
  tag?: string;
  /** a class that sets the tile's own grid: --unit (the grid's step), and --dx / --dy to shift it onto the mark */
  className?: string;
  onClick?: () => void;
  ref?: React.Ref<HTMLDivElement>;
  children: React.ReactNode;
}

/** A square dark tile for an animated mark: a faint construction grid fitted to the mark, and a vignette.
    Every work's opener uses two of them side by side (MarkPair). */
export function MarkTile({ bg, label, name, tag, className, onClick, ref, children }: Props) {
  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions -- a click only steps a decorative loop forward
    <div ref={ref} className={cx(styles.tile, className)} role="img" aria-label={label} style={{ "--tile-bg": bg, cursor: onClick ? "pointer" : undefined } as React.CSSProperties} onClick={onClick}>
      {children}
      {name && (
        <p className={styles.caption} aria-hidden="true">
          <b>{name}</b>
          <span className="type-caption">{tag}</span>
        </p>
      )}
    </div>
  );
}

/** Two mark tiles side by side; one under the other below 768px. */
export function MarkPair({ children }: { children: React.ReactNode }) {
  return <div className="columns-1 md:columns-2">{children}</div>;
}
