import { useState } from "react";
import { Button } from "~/components/site/Button";
import styles from "./Share.module.css";

/** The share row at the end of a work, before previous and next (Ceren, Dec 21): a line on the left, a small button on
    the right. The button opens the device's own share sheet; where a browser has none, it copies the page's address
    and says so for two seconds. */
export function Share() {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const url = location.origin + location.pathname;
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, url });
        return;
      } catch (error) {
        if ((error as Error).name === "AbortError") return; // closed without sharing
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* no share sheet and no clipboard: nothing to do */
    }
  };
  return (
    <div className={styles.share}>
      <p className="type-body-lg weight-medium text-ink">Like this work? Share it.</p>
      <Button isSmall icon={<Glyph />} onClick={share} event="share_work">
        {/* both words share one cell, so the button keeps its width */}
        <span className={styles.words}>
          <span aria-hidden={copied} className={copied ? styles.off : undefined}>
            Share
          </span>
          <span aria-hidden={!copied} className={copied ? undefined : styles.off}>
            Copied
          </span>
        </span>
      </Button>
      <span role="status" className="visually-hidden">
        {copied ? "Link copied" : ""}
      </span>
    </div>
  );
}

const Glyph = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M8 10V1.5M4.75 4.5 8 1.25l3.25 3.25M3 8v5.25h10V8" />
  </svg>
);
