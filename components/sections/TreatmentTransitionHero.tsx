"use client";
import { scatter } from "../animations/PhotoParticles";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";

const images = {
  "lash-lift": [
    "/images/lashes/lift-open.webp",
    "/images/lashes/lift-closed.webp",
  ],
  "lash-extensions": [
    "/images/lashes/extensions-before.webp",
    "/images/lashes/extensions-after.webp",
  ],
  microblading: [
    "/images/microblading/mirrored-blonde.webp",
    "/images/microblading/blue-eyes.webp",
  ],
} as const;

export default function TreatmentTransitionHero({
  kind,
}: {
  kind: keyof typeof images;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const stop = useRef<(() => void) | undefined>(undefined);
  useEffect(() => () => stop.current?.(), []);
  const [busy, loading] = useState(false);
  async function swap() {
    const surface = canvas.current!;
    const photos = Array.from(surface.parentElement!.querySelectorAll("img"));
    if (!photos.every((img) => img.naturalWidth)) {
      if (busy) return;
      loading(true);
      try {
        await Promise.all(photos.map((img) => img.decode()));
      } catch {
        return;
      } finally {
        loading(false);
      }
    }
    if (!surface.isConnected) return;
    stop.current?.();
    stop.current = scatter(surface, showAfter);
    setShowAfter(!showAfter);
  }
  const [showAfter, setShowAfter] = useState(false);
  const [before, after] = images[kind];
  const title =
    kind === "lash-lift"
      ? "Lash Lift"
      : kind === "lash-extensions"
        ? "Lash Extensions"
        : "Microblading";
  return (
    <button
      type="button"
      aria-pressed={showAfter}
      aria-busy={busy}
      onClick={swap}

      className="lash-transition-hero"
      aria-label={`${title} imagery`}
    >
      <canvas className="image-burst" aria-hidden="true" ref={canvas} />
      <span>{showAfter ? "View first image" : "View second image"} ↗</span>
      <Image
        src={before}
        alt={`${title} before treatment`}
        fill
        priority
        sizes="100vw"
      />
      <Image
        src={after}
        loading="eager"
        alt={`${title} after treatment`}
        fill
        sizes="100vw"
        className={showAfter ? "is-visible" : ""}
      />
    </button>
  );
}
