"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

// A short pinned editorial sequence. Each image is a real clinic photograph.
export default function WelcomeMosaic({
  children,
}: {
  children: React.ReactNode;
}) {
  const section = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = section.current!,
      pref = matchMedia("(prefers-reduced-motion: reduce)");
    function update() {
      const box = el.getBoundingClientRect();
      if (box.bottom < 0 || box.top > innerHeight) return;
      const start = innerHeight * 0.67;
      const p = pref.matches
        ? 1
        : Math.min(
            1,
            Math.max(0, (start - box.top) / (start + box.height * 0.36)),
          );
      el.style.setProperty("--story", String(p));
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    pref.addEventListener("change", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
      pref.removeEventListener("change", update);
    };
  }, []);
  return (
    <div id="welcome" className="story" ref={section}>
      <section
        className="blockpad split welcome-mosaic"
        aria-label="Welcome to Brampton Laser Clinic"
      >
        <div className="editorial editorial-mosaic">
          <Image
            src="/images/glossy-chocolate-mask.webp"
            fill
            alt="Chocolate facial mask treatment"
            sizes="(max-width:760px) 100vw, 43vw"
          />
          <Image
            src="/images/serene-spa-facial.webp"
            fill
            alt="Facial mask application"
            sizes="(max-width:760px) 100vw, 43vw"
          />
          <Image
            src="/images/service-selector/09.webp"
            fill
            alt="Dermaloca Facials"
            sizes="(max-width:760px) 100vw, 43vw"
          />
        </div>
        {children}
      </section>
    </div>
  );
}
