import { cloneElement, useEffect, useRef, useState } from "react";
import styles from "./WorkPage.module.css";

/** A page title or a chapter headline is at full strength only in the middle of the screen: it comes up once it is 12.5% up from the
    bottom, and dims again when it reaches 12.5% from the top on its way out (Ceren, Dec 15 for the bottom, Dec 21 for
    the top). Wraps one element and adds the classes to it. */
export function Lit({
  children,
  isLitAtStart,
}: {
  children: React.ReactElement<{ className?: string; ref?: React.Ref<HTMLElement> }>;
  /** a page title: it is on screen when the page opens, so it starts at full strength */
  isLitAtStart?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const [lit, setLit] = useState(!!isLitAtStart);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setLit(entry.isIntersecting), {
      rootMargin: "-12.5% 0px -12.5% 0px",
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return cloneElement(children, {
    ref,
    className: `${children.props.className ?? ""} ${styles.dim} ${lit ? styles.lit : ""}`,
  });
}
