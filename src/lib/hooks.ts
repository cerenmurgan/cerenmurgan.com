// Small hooks shared by the things that move.
import { type RefObject, useCallback, useEffect, useState, useSyncExternalStore } from "react";

const REDUCE = "(prefers-reduced-motion: reduce)";
const subscribeReduce = (notify: () => void) => {
  const query = matchMedia(REDUCE);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};

/** true when the visitor asked for less motion: show the final state instead of the animation. */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReduce,
    () => matchMedia(REDUCE).matches,
    () => false,
  );
}

/** true while the element is on screen (by `threshold`, the share of it that must be visible). */
export function useInView(ref: RefObject<Element | null>, threshold = 0, rootMargin = "0px"): boolean {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold, rootMargin });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold, rootMargin]);
  return inView;
}

/** A counter that goes up by one every `ms` while `running` is true and the tab is visible. */
export function useTicker(ms: number, running: boolean, delay = 0): number {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!running) return;
    let interval = 0;
    const start = window.setTimeout(() => {
      interval = window.setInterval(() => {
        if (!document.hidden) setTick((t) => t + 1);
      }, ms);
    }, delay);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [ms, running, delay]);
  return tick;
}

/** For things that show one item at a time (symbols, slides): which item is shown (`at`), which one is on its way out
    (`leaving`, for `leaveMs`), and `next()` to step by hand. It steps by itself every `interval` ms while on screen;
    under reduced motion it only steps by hand. */
export function useCycler(ref: RefObject<Element | null>, count: number, interval: number, leaveMs: number, delay = 0) {
  const reduce = useReducedMotion();
  const inView = useInView(ref);
  const [state, setState] = useState({ at: 0, leaving: -1 });
  const next = useCallback(() => setState((s) => ({ at: (s.at + 1) % count, leaving: s.at })), [count]);
  useEffect(() => {
    if (state.leaving < 0) return;
    const timer = setTimeout(() => setState((s) => ({ ...s, leaving: -1 })), leaveMs);
    return () => clearTimeout(timer);
  }, [state.at, state.leaving, leaveMs]);
  const tick = useTicker(interval, inView && !reduce, delay);
  useEffect(() => {
    if (tick) next();
  }, [tick, next]);
  return { ...state, next };
}

/** Joins class names, skipping the empty ones. */
export function cx(...names: (string | false | null | undefined)[]): string {
  return names.filter(Boolean).join(" ");
}
