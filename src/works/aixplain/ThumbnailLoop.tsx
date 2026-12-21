import { useRef } from "react";
import { Image } from "~/components/media/Image";
import { cx, useCycler } from "~/lib/hooks";
import styles from "./ThumbnailLoop.module.css";

const yt = (file: string) => `/assets/aix/yt/${file}.jpg`;
const THUMBNAILS = [
  { src: yt("01-sample"), alt: "How to Use Discover" },
  { src: yt("02-sample"), alt: "Corpus Publishing" },
  { src: yt("03-sample"), alt: "How to Build a Game with ChatGPT and Godot" },
  { src: yt("course"), alt: "aiXpert Training Course: Platform, Design overview" },
  { src: yt("demo-tag"), alt: "Demo: How to Create Agents" },
  { src: yt("demo-with-photo"), alt: "Use AI models in your Swift application" },
  { src: yt("podcast"), alt: "aiXplain'd podcast: AI, startups, and corporate innovation" },
  { src: yt("anniversary-01"), alt: "5 Years, 5 Milestones" },
  { src: "/assets/aix/v3/yt-agentoclock.jpg", alt: "Agent O'Clock: aiXplain's Agentic Framework" },
];

/** YouTube thumbnails, one after another on the same spot (they share one layout). A click steps to the next. */
export function ThumbnailLoop() {
  const ref = useRef<HTMLDivElement>(null);
  const { at, leaving, next } = useCycler(ref, THUMBNAILS.length, 1300, 400);
  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- a click only steps a decorative loop forward
    <div ref={ref} className={`${styles.loop} rounded-xl clip`} onClick={next}>
      {THUMBNAILS.map((thumbnail, i) => (
        <Image key={thumbnail.src} {...thumbnail} className={cx(i === at && styles.on, i === leaving && styles.was)} />
      ))}
    </div>
  );
}
