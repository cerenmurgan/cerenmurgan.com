import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation, useMatches } from "react-router";
import { Image } from "~/components/media/Image";
import { works } from "~/content/works";
import { cx, useReducedMotion } from "~/lib/hooks";
import styles from "./Nav.module.css";

/** What a work's route tells the nav about itself (its `handle` export). */
export interface WorkHandle {
  work: string;
  sections: { name: string; slug: string }[];
}

/** A section counts as current once its top passes this line, just under the pill. */
const SECTION_LINE = 112;
const SWAP_MS = 160;

/** The nav: one pill. Home: the avatar circle alone. Work page: the circle stretches into a pill and shows the work's name.
    Past the work's header the current section joins it ("aiXplain / Identity"), with a menu of all sections.
    The width eases to fit the words. */
export function Nav() {
  const handle = useMatches()
    .map((m) => m.handle as WorkHandle | undefined)
    .find((h) => h?.work);
  const work = handle && works.find((w) => w.id === handle.work);
  const sections = handle?.sections;
  // the last work stays in the pill while it closes on the way back to Home, so its name can fade out
  const [last, setLast] = useState(handle);
  if (handle && handle !== last) setLast(handle);
  const shownWork = work ?? (last && works.find((w) => w.id === last.work));
  const shownSections = sections ?? last?.sections;
  const { pathname } = useLocation();
  const reduce = useReducedMotion();

  const [current, setCurrent] = useState(-1); // the section the reader is in; -1 above the first one
  const [shown, setShown] = useState(-1); // the section named in the pill (follows `current` after the swap)
  const [swapping, setSwapping] = useState(false);
  const [menuAt, setMenuAt] = useState<number | null>(null); // the menu's left edge when open
  const [width, setWidth] = useState<number | null>(null);

  const pill = useRef<HTMLDivElement>(null);
  const workLink = useRef<HTMLAnchorElement>(null);
  const separator = useRef<HTMLSpanElement>(null);
  const sectionButton = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLUListElement>(null);

  // which section the reader is in
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      if (!sections) return setCurrent(-1);
      let k = -1;
      sections.forEach((s, i) => {
        const el = document.getElementById(s.slug);
        if (el && el.getBoundingClientRect().top < SECTION_LINE) k = i;
      });
      if (k >= 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4) k = sections.length - 1;
      setCurrent(k);
    };
    const soon = () => {
      frame ||= requestAnimationFrame(read);
    };
    read();
    addEventListener("scroll", soon, { passive: true });
    addEventListener("resize", soon);
    return () => {
      removeEventListener("scroll", soon);
      removeEventListener("resize", soon);
      cancelAnimationFrame(frame);
    };
  }, [sections, pathname]);

  // the section's name in the pill: the old name fades down, the pill resizes, the new name rises in
  useEffect(() => {
    if (current === shown) return;
    setMenuAt(null);
    if (current < 0 || shown < 0 || reduce) return setShown(current);
    setSwapping(true);
    const timer = setTimeout(() => {
      setShown(current);
      requestAnimationFrame(() => setSwapping(false));
    }, SWAP_MS);
    return () => clearTimeout(timer);
  }, [current, shown, reduce]);

  // the pill's width follows its words
  const fit = useCallback(() => {
    if (!work || !workLink.current) return setWidth(null);
    // exact widths (not rounded one by one), rounded up once at the end: the pill ends 20px after its last word, to the pixel
    const wide = (el: Element) => el.getBoundingClientRect().width;
    const section = shown >= 0 ? wide(separator.current!) + wide(sectionButton.current!) : 0;
    setWidth(Math.ceil(48 + 2 + wide(workLink.current) + section + 20));
  }, [work, shown]);
  useLayoutEffect(fit, [fit]);
  useEffect(() => {
    document.fonts?.ready.then(fit);
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, [fit]);

  // the menu closes on Escape, on a click outside it, and when the page changes
  useEffect(() => setMenuAt(null), [pathname]);
  useEffect(() => {
    if (menuAt === null) return;
    const links = menu.current!.querySelectorAll<HTMLAnchorElement>("a");
    (menu.current!.querySelector<HTMLAnchorElement>("[aria-current]") ?? links[0])?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuAt(null);
      sectionButton.current?.focus();
    };
    const onClick = (e: MouseEvent) => {
      if (!menu.current?.contains(e.target as Node) && !sectionButton.current?.contains(e.target as Node))
        setMenuAt(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [menuAt]);

  const toggleMenu = () => {
    if (menuAt !== null) return setMenuAt(null);
    const button = sectionButton.current!.getBoundingClientRect(),
      wrap = pill.current!.parentElement!.getBoundingClientRect();
    setMenuAt(Math.max(0, Math.min(button.left - wrap.left - 10, innerWidth - 200 - wrap.left)));
  };
  const jumpTo = (slug: string) => {
    setMenuAt(null);
    const el = document.getElementById(slug);
    if (!el) return;
    history.replaceState(history.state, "", "#" + slug);
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    el.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true });
  };
  const toTop = () => {
    setMenuAt(null);
    history.replaceState(history.state, "", location.pathname);
    scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  const hasSection = shown >= 0;
  return (
    <header className={styles.top}>
      <nav className={`${styles.wrap} container`} aria-label="Site">
        <div
          ref={pill}
          className={cx(
            styles.pill,
            "type-body weight-medium",
            work && styles.hasWork,
            hasSection && styles.hasSection,
          )}
          style={{ width: width ?? undefined }}
        >
          <Link className={styles.avatar} to="/" aria-label="Ceren Murgan, all work">
            <Image src="/assets/avatar.png" alt="" load="eager" />
          </Link>
          {shownWork && shownSections && (
            <div className={styles.where} inert={!work}>
              <a
                ref={workLink}
                href={"/" + shownWork.id}
                aria-current="page"
                onClick={(e) => {
                  e.preventDefault();
                  toTop();
                }}
              >
                {shownWork.name}
              </a>
              <span ref={separator} className={styles.separator} aria-hidden="true">
                /
              </span>
              <button
                ref={sectionButton}
                type="button"
                className={cx(styles.section, swapping && styles.swap)}
                aria-expanded={menuAt !== null}
                aria-controls="section-menu"
                aria-label={hasSection ? `Section: ${shownSections[shown]?.name}. Show all sections` : undefined}
                aria-hidden={!hasSection || undefined}
                tabIndex={hasSection ? 0 : -1}
                onClick={toggleMenu}
              >
                {hasSection && shownSections[shown]?.name}
                <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                  <path
                    d="M2 3.5 5 6.5 8 3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          )}
        </div>
        {sections && (
          <ul
            ref={menu}
            id="section-menu"
            className={`${styles.menu} type-small weight-medium`}
            hidden={menuAt === null}
            style={{ left: menuAt ?? 0 }}
          >
            {sections.map((s, k) => (
              <li key={s.slug}>
                <a
                  href={"#" + s.slug}
                  aria-current={k === current ? "location" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    jumpTo(s.slug);
                  }}
                >
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
