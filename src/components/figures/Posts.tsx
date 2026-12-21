import { useEffect, useRef } from "react";
import { Image } from "~/components/media/Image";
import type { Picture, Post } from "~/content/types";
import { cx, useReducedMotion } from "~/lib/hooks";
import { sizes } from "~/lib/media";
import styles from "./Posts.module.css";

interface Account {
  name: string;
  avatar: string;
}

/** Social posts on a dark stage. Three stand in a staggered row; two stand as a centred pair. */
export function Posts({ account, posts }: { account: Account; posts: Post[] }) {
  return (
    <Stage>
      <div className={cx(styles.posts, posts.length === 2 ? styles.pair : styles.stagger)}>
        {posts.map((post) =>
          "slides" in post ? (
            <PostCarousel key={post.label} account={account} {...post} />
          ) : (
            <PostImage key={post.src} account={account} {...post} />
          ),
        )}
      </div>
    </Stage>
  );
}

/** The dark ground that posts stand on. */
export function Stage({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cx(styles.stage, "rounded-xl clip", className)}>{children}</div>;
}

/* A generic social post (Ceren, Dec 4): reads as shared on social media without being any one platform. */
function PostFrame({ account, bare, children }: { account: Account; bare?: boolean; children: React.ReactNode }) {
  return (
    <article className={`${styles.post} rounded-md clip`}>
      {!bare && (
        <header className="type-small">
          <Image src={account.avatar} alt="" sizes="28px" />
          <b>{account.name}</b>
        </header>
      )}
      {children}
      {!bare && (
        <div className={styles.actions} aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M12 20s-7.5-4.6-9-9.3C2 7.4 4.2 4.5 7.3 4.5c2 0 3.6 1.1 4.7 2.8 1.1-1.7 2.7-2.8 4.7-2.8 3.1 0 5.3 2.9 4.3 6.2C19.5 15.4 12 20 12 20z" />
          </svg>
          <svg viewBox="0 0 24 24">
            <path d="M20.5 11.5a8.5 8.5 0 1 1-4-7.2 8.5 8.5 0 0 1 4 7.2zM20.5 20.5l-2.6-3.3" />
          </svg>
          <svg viewBox="0 0 24 24">
            <path d="M21 3L3 10.5l7 2.5 2.5 7L21 3zM10 13l11-10" />
          </svg>
        </div>
      )}
    </article>
  );
}

const postSizes = sizes({ base: 1, md: 1 / 3 });

/** A post with one image. `bare`: the image alone on its card, without the account row and the icons. */
export function PostImage({ account, bare, src, alt }: Picture & { account: Account; bare?: boolean }) {
  return (
    <PostFrame account={account} bare={bare}>
      <Image src={src} alt={alt} sizes={postSizes} className={styles.media} />
    </PostFrame>
  );
}

/* Every carousel on a page moves on one shared beat, all at the same moment (Ceren, Dec 16). */
const BEAT = 1200;
const steppers = new Set<() => void>();
let beat = 0;
function onBeat(step: () => void) {
  steppers.add(step);
  beat ||= window.setInterval(() => !document.hidden && steppers.forEach((s) => s()), BEAT);
  return () => {
    steppers.delete(step);
    if (!steppers.size) {
      clearInterval(beat);
      beat = 0;
    }
  };
}

/** A post with several slides. No arrows, dots or counters: the slides play by themselves, a slide every 1.2s while on screen,
    and from the last slide straight back to the first (Ceren, Dec 16). It can also be swiped. Still under reduced motion. */
export function PostCarousel({
  account,
  bare,
  label,
  slides,
}: {
  account: Account;
  bare?: boolean;
  label: string;
  slides: string[];
}) {
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = track.current;
    if (!el || reduce) return;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { threshold: 0.3 });
    observer.observe(el);
    const off = onBeat(() => {
      if (!visible) return;
      const at = Math.round(el.scrollLeft / el.clientWidth);
      if (at >= slides.length - 1) el.scrollTo({ left: 0, behavior: "instant" });
      else el.scrollBy({ left: el.clientWidth, behavior: "smooth" });
    });
    return () => {
      observer.disconnect();
      off();
    };
  }, [reduce, slides.length]);
  return (
    <PostFrame account={account} bare={bare}>
      <div
        ref={track}
        className={styles.track}
        tabIndex={0}
        role="group"
        aria-label={`${label}, ${slides.length} slides`}
      >
        {slides.map((src, i) => (
          <Image key={src} src={src} alt={`${label}, slide ${i + 1} of ${slides.length}`} sizes={postSizes} />
        ))}
      </div>
    </PostFrame>
  );
}
