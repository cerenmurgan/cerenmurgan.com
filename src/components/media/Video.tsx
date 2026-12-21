import { type CSSProperties, useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "~/lib/hooks";
import { assetUrl, mediaInfo, videoSource } from "~/lib/media";

interface VideoProps {
  src: string;
  /** what the video shows, for screen readers */
  label: string;
  poster?: string;
  className?: string;
  style?: CSSProperties;
}

/** Every video on the site: muted, looping, inline, no controls (Ceren's video rule).
    It loads when it comes near the screen and plays only while it is on screen.
    With reduced motion it doesn't play. Through Cloudinary it takes a copy sized for its slot, and falls back to the original. */
export function Video({ src, label, poster, className, style }: VideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const near = useInView(ref, 0, "100% 0px");
  const inView = useInView(ref, 0.2);
  const info = mediaInfo(src);

  useEffect(() => {
    const video = ref.current;
    if (!video || !near || video.src) return;
    video.src = videoSource(src, video.getBoundingClientRect().width * devicePixelRatio) ?? assetUrl(src);
    if (reduce) video.load();
  }, [near, src, reduce]);

  useEffect(() => {
    const video = ref.current;
    if (!video || !video.src) return;
    if (inView && !reduce) video.play().catch(() => {});
    else video.pause();
  }, [inView, near, reduce]);

  return (
    <video
      ref={ref}
      data-original={assetUrl(src)}
      poster={poster && assetUrl(poster)}
      width={info?.width}
      height={info?.height}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
      className={className}
      style={style}
    />
  );
}
