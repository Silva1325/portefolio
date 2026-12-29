"use client";

import { useEffect, useRef } from "react";

type DemoVideoProps = { webm: string; mp4: string; poster: string; label: string };

/** Silent looping product demo. Click to pause; stays on the poster under reduced motion. */
export function DemoVideo({ webm, mp4, poster, label }: DemoVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  function play() {
    // Browsers may refuse autoplay (e.g. low power mode); the poster stays up.
    ref.current?.play().catch(() => {});
  }

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) play();
  }, []);

  function toggle() {
    if (ref.current?.paused) play();
    else ref.current?.pause();
  }

  return (
    <button type="button" onClick={toggle} className="demo" aria-label={`${label}. Play or pause`}>
      <video ref={ref} poster={poster} width={1280} height={800} loop muted playsInline preload="metadata">
        <source src={webm} type="video/webm" />
        <source src={mp4} type="video/mp4" />
      </video>
    </button>
  );
}
