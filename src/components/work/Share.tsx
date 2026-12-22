import { useEffect, useState } from "react";
import { Button } from "~/components/site/Button";
import styles from "./Share.module.css";

/** The share row at the end of a work, before previous and next (Ceren, Dec 21): one card, with a line on the left and
    a small pink button on the right
    ("Share" on phones, "Share this work" from 640px). The button opens the device's own share sheet. Where a browser has no share sheet,
    the row is not shown at all (Ceren: copying a link is not sharing). */
export function Share() {
  const [canShare, setCanShare] = useState(false);
  useEffect(() => setCanShare(typeof navigator.share === "function"), []);
  if (!canShare) return null;
  // a closed share sheet rejects the promise; there is nothing to do about it
  const share = () =>
    void navigator.share({ title: document.title, url: location.origin + location.pathname }).catch(() => {});
  return (
    <div className={`${styles.share} surface rounded-xl shadow-card`}>
      <p className="type-body-lg weight-medium text-ink">Like this work? Share it.</p>
      <Button isSmall color="pink" icon={<ShareGlyph />} onClick={share} event="share_work">
        {/* one piece of text: a button lays its pieces side by side, and a space between two pieces would be lost */}
        <span>
          Share<span className={styles.more}> this work</span>
        </span>
      </Button>
    </div>
  );
}

export const ShareGlyph = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M8 10V1.5M4.75 4.5 8 1.25l3.25 3.25M3 8v5.25h10V8" />
  </svg>
);
