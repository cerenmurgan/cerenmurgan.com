import { cx } from "~/lib/hooks";
import styles from "./Button.module.css";

interface ButtonProps {
  /** the glyph in the square cell at the start; an svg */
  icon: React.ReactNode;
  children: React.ReactNode;
  /** ink (the default), Ceren's pink, or LinkedIn's blue */
  color?: "ink" | "pink" | "linkedin";
  /** 40px tall with small text, instead of 48px */
  isSmall?: boolean;
  /** with an address it is a link; without one, a button */
  href?: string;
  /** the link opens in a new tab. A button carries no arrow for it (Ceren, Dec 21) */
  isNewTab?: boolean;
  onClick?: () => void;
  /** the name analytics counts a click under */
  event?: string;
}

/** The site's button: a glyph in its own square cell, a line, then the words (Ceren, Dec 19, for the LinkedIn button).
    Only the words' side darkens on hover. */
export function Button({ icon, children, color = "ink", isSmall, href, isNewTab, onClick, event }: ButtonProps) {
  const className = cx(
    styles.button,
    styles[color],
    isSmall ? `${styles.small} type-small` : "type-body",
    "weight-medium",
  );
  return href ? (
    <a className={className} href={href} data-event={event} {...(isNewTab && { target: "_blank", rel: "noopener" })}>
      {icon}
      {children}
    </a>
  ) : (
    <button type="button" className={className} onClick={onClick} data-event={event}>
      {icon}
      {children}
    </button>
  );
}
