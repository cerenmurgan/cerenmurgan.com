import { Link } from "react-router";
import { works } from "~/content/works";
import { cx } from "~/lib/hooks";
import styles from "./WorkPager.module.css";

/** The end of a work page: the previous work on the left and the next one on the right, side by side at every width
    (Ceren, Dec 21). Each is plain text: a small label, then the work's name with an arrow; no card and no bordered label.
    The works are a loop: before the first comes the last, after the last comes the first. */
export function WorkPager({ id }: { id: string }) {
  const at = works.findIndex((work) => work.id === id);
  const previous = works[(at - 1 + works.length) % works.length];
  const next = works[(at + 1) % works.length];
  return (
    <nav className={styles.pager} aria-label="Previous and next work">
      <ul className="columns-2">
        <li>
          <PagerLink to={previous.id} rel="prev" label="Previous work">
            <span aria-hidden="true">← </span>
            {previous.name}
          </PagerLink>
        </li>
        <li>
          <PagerLink to={next.id} rel="next" label="Next work" isAtEnd>
            {next.name}
            <span aria-hidden="true"> →</span>
          </PagerLink>
        </li>
      </ul>
    </nav>
  );
}

interface PagerLinkProps {
  to: string;
  rel: "prev" | "next";
  /** the small line above the name */
  label: string;
  /** set against the right edge, text right-aligned */
  isAtEnd?: boolean;
  children: React.ReactNode;
}

function PagerLink({ to, rel, label, isAtEnd, children }: PagerLinkProps) {
  return (
    <Link className={cx(styles.link, isAtEnd && styles.atEnd)} to={"/" + to} rel={rel}>
      <span className="type-label text-weak">{label}</span>
      <span className="type-heading sm:type-title text-inherit">{children}</span>
    </Link>
  );
}
