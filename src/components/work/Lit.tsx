import { cloneElement, useEffect, useRef, useState } from "react";
import styles from "./WorkPage.module.css";

/** A chapter headline starts dimmed and comes up to full once it is 12.5% up from the bottom of the screen,
    and dims again below that line (Ceren, Dec 15). Wraps one element and adds the classes to it. */
export function Lit({
  children,
}: {
  children: React.ReactElement<{ className?: string; ref?: React.Ref<HTMLElement> }>;
}) {
  const ref = useRef<HTMLElement>(null);
  const [lit, setLit] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setLit(entry.isIntersecting || entry.boundingClientRect.top < 0),
      { rootMargin: "0px 0px -12.5% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return cloneElement(children, {
    ref,
    className: `${children.props.className ?? ""} ${styles.dim} ${lit ? styles.lit : ""}`,
  });
}
