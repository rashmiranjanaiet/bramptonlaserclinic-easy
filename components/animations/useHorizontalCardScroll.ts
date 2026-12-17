"use client";

import { useCallback, useEffect, useRef } from "react";

export default function useHorizontalCardScroll() {
  const rail = useRef<HTMLDivElement>(null);
  const move = useCallback((direction: number) => {
    const track = rail.current;
    const firstCard = track?.firstElementChild;
    if (!track || !firstCard) return;

    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = firstCard.getBoundingClientRect().width + gap;
    const next = (Math.round(track.scrollLeft / step) + direction) * step;
    track.scrollTo({
      left: Math.max(0, Math.min(next, track.scrollWidth - track.clientWidth)),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }, []);

  useEffect(() => {
    const track = rail.current;
    const imageFrame = track?.querySelector("[data-scroll-card-image]");
    if (!track || !imageFrame) return;

    const header = document.querySelector("header");
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let lastMove = -Infinity;

    const isPhotoCentered = () => {
      const viewportTop = Math.max(
        0,
        header?.getBoundingClientRect().bottom ?? 0,
      );
      const viewportHeight = window.innerHeight - viewportTop;
      const frame = imageFrame.getBoundingClientRect();
      const frameCenter = frame.top + frame.height / 2;
      const viewportCenter = viewportTop + viewportHeight / 2;
      const centerTolerance = Math.min(110, viewportHeight / 6);
      const fullyVisible =
        frame.top >= viewportTop && frame.bottom <= window.innerHeight;
      return (
        Math.abs(frameCenter - viewportCenter) <= centerTolerance &&
        (fullyVisible || frame.height > viewportHeight)
      );
    };

    const onWheel = (event: WheelEvent) => {
      if (
        !event.cancelable ||
        event.ctrlKey ||
        Math.abs(event.deltaY) <= Math.abs(event.deltaX)
      )
        return;

      const deltaMode = event.deltaMode;
      const direction = Math.sign(event.deltaY);
      const atStart = track.scrollLeft <= 1;
      const atEnd =
        track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
      if (
        (direction < 0 && atStart) ||
        (direction > 0 && atEnd) ||
        !isPhotoCentered()
      ) {
        // Forward page scroll directly when reduced motion disables Lenis.
        if (reducedMotion.matches) {
          event.preventDefault();
          const units =
            deltaMode === WheelEvent.DOM_DELTA_PAGE
              ? window.innerHeight
              : deltaMode === WheelEvent.DOM_DELTA_LINE
                ? 16
                : 1;
          window.scrollBy({ top: event.deltaY * units, behavior: "instant" });
        }
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      const now = performance.now();
      if (now - lastMove < 400) return;
      lastMove = now;
      move(direction);
    };

    let start: Touch | undefined;
    let captured = false;
    let advanced = false;
    let pageStart: number | undefined;
    const onTouchStart = (event: TouchEvent) => {
      start =
        event.touches.length === 1 && isPhotoCentered()
          ? event.touches[0]
          : undefined;
      captured = advanced = false;
      pageStart = undefined;
    };
    const onTouchMove = (event: TouchEvent) => {
      if (!start || event.touches.length !== 1 || !event.cancelable) {
        start = undefined;
        return;
      }
      const finger = event.touches[0];
      const dy = start.clientY - finger.clientY;
      if (!captured) {
        if (Math.abs(dy) <= Math.abs(start.clientX - finger.clientX)) {
          start = undefined;
          return;
        }
        // Some mobile browsers keep vertical gestures inside the last snap point.
        if (
          (dy < 0 && track.scrollLeft <= 1) ||
          (dy > 0 &&
            track.scrollLeft + track.clientWidth >= track.scrollWidth - 2)
        ) {
          pageStart = window.scrollY;
        }
        captured = true;
      }
      event.preventDefault();
      if (pageStart !== undefined) {
        window.scrollTo({ top: pageStart + dy, behavior: "instant" });
        return;
      }
      if (!advanced && Math.abs(dy) >= 28) {
        advanced = true;
        move(Math.sign(dy));
      }
    };

    track.addEventListener("touchstart", onTouchStart, { passive: true });
    track.addEventListener("touchmove", onTouchMove, { passive: false });
    track.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      track.removeEventListener("touchstart", onTouchStart);
      track.removeEventListener("touchmove", onTouchMove);
      track.removeEventListener("wheel", onWheel);
    };
  }, [move]);

  return { rail, move };
}
