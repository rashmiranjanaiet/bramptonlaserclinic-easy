"use client";

import { useEffect, useState } from "react";

export default function OneShotImage({
  initial,
  animation,
  final,
  delay = 0,
  duration,
  alt,
  className,
}: {
  initial?: string;
  animation?: string;
  final: string;
  delay?: number;
  duration?: number;
  alt: string;
  className?: string;
}) {
  const [src, setSrc] = useState(initial ?? animation ?? final);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSrc(final);
      return;
    }
    if (!animation && !initial) return;
    const start = window.setTimeout(() => setSrc(animation ?? final), delay);
    const end =
      animation && duration != null
        ? window.setTimeout(() => setSrc(final), delay + duration)
        : undefined;
    return () => {
      window.clearTimeout(start);
      if (end) window.clearTimeout(end);
    };
  }, [initial, animation, final, delay, duration]);

  // The animation is removed after its first run, so a looping GIF cannot replay.
  return <img className={className} src={src} alt={alt} />;
}
