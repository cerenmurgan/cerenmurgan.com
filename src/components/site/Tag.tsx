import { cx } from "~/lib/hooks";
import styles from "./Tag.module.css";

/** The tag (Ceren, Dec 15): an uppercase word in a thin bordered box. It marks each chapter; it is always faint.
    `as` is the element it should be (a paragraph by default). */
export function Tag({
  as: Element = "p",
  className,
  children,
}: {
  as?: "p" | "h2" | "span";
  className?: string;
  children: React.ReactNode;
}) {
  return <Element className={cx(styles.tag, "type-label", className)}>{children}</Element>;
}
