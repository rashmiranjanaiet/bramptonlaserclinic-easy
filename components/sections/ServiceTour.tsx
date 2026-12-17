"use client";
import { useEffect, useRef, useState } from "react";
import { services, serviceHref } from "@/data/clinic";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

export default function ServiceTour() {
  const [index, change] = useState(0);
  const viewport = useRef<HTMLDivElement>(null);
  const start = useRef<number | null>(null);
  const target = useRef(0);
  function step(amount: number) {
    target.current += amount;
    change(
      ((target.current % services.length) + services.length) % services.length,
    );
  }
  useEffect(() => {
    const host = viewport.current!,
      prefs = matchMedia("(prefers-reduced-motion: reduce)");
    let cleanup: (() => void) | undefined,
      cancelled = false;
    async function init() {
      const { tour } = await import("../three/tour");
      if (!cancelled) cleanup = tour(host, () => target.current);
    }
    const view = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          view.disconnect();
          if (!prefs.matches) init();
        }
      },
      { rootMargin: "160px" },
    );
    view.observe(host);
    return () => {
      cancelled = true;
      view.disconnect();
      cleanup?.();
    };
  }, []);
  const item = services[index];
  return (
    <section
      data-live
      className="service-tour"
      aria-label="Explore treatments"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
    >
      <div
        ref={viewport}
        className="tour-photos"
        tabIndex={0}
        role="group"
        aria-label="Treatment photos. Swipe or use left and right arrow keys."
        onPointerDown={(e) => {
          start.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerCancel={() => {
          start.current = null;
        }}
        onPointerUp={(e) => {
          if (
            start.current !== null &&
            Math.abs(e.clientX - start.current) > 24
          )
            step(e.clientX < start.current ? 1 : -1);
          start.current = null;
        }}
      >
        <div
          className="tour-fallback"
          style={{
            backgroundImage: `url(/images/service-selector/0${index + 1}.webp)`,
          }}
        />
      </div>
      <div className="tour-copy">
        <div className="eyebrow">
          <span />
          Our services　0{index + 1} / 09
        </div>
        <div aria-live="polite" key={index} className="tour-label">
          <h2>{item.name}</h2>
          <p>{item.description}</p>
          <a className="textlink" href={serviceHref(index)}>
            Explore full details <ArrowUpRight size={20} />
          </a>
        </div>
        <div className="flight-controls">
          <button onClick={() => step(-1)} aria-label="Previous treatment">
            <ArrowLeft />
          </button>
          <button onClick={() => step(1)} aria-label="Next treatment">
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
