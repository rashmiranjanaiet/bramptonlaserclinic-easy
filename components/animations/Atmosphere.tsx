"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
const Scene = dynamic(() => import("../three/SceneEffects"), { ssr: false });

// Mount GPU scenes only while their host is near the viewport. Never cover a link.
export default function Atmosphere({
  effect,
  variant = "wash",
}: {
  effect: number;
  variant?: string;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [active, set] = useState(false);
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let near = false;
    function sync() {
      set(near && !reduce.matches && !document.hidden);
    }
    const watch = new IntersectionObserver(
      ([e]) => {
        near = e.isIntersecting;
        sync();
      },
      { rootMargin: "75px" },
    );
    watch.observe(host.current!);
    reduce.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      watch.disconnect();
      reduce.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  return (
    <div
      ref={host}
      className={"atmosphere " + variant}
      data-scene={effect}
      aria-hidden={variant === "wash" || undefined}
    >
      {active && <Scene id={effect} inline />}
    </div>
  );
}
