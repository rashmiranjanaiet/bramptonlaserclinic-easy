"use client";
import { useEffect } from "react";
import { animateContent, interactiveLight } from "./Choreography";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.matchMedia();
    ctx.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.14 });
      lenis.on("scroll", ScrollTrigger.update);
      const cleanUp = animateContent(),
        removeLights = interactiveLight();
      if (document.querySelector(".cover")) {
        gsap.to(".cover-photo", {
          yPercent: 14,
          scale: 1.15,
          scrollTrigger: {
            trigger: ".cover",
            scrub: true,
            start: "top top",
            end: "bottom top",
          },
        });
        gsap.to(".cover-text", {
          yPercent: -13,
          opacity: 0.25,
          scrollTrigger: {
            trigger: ".cover",
            scrub: true,
            start: "top top",
            end: "bottom top",
          },
        });
      }
      gsap.utils
        .toArray<HTMLElement>(".plate,.price-feature-image,.photo-story")
        .forEach((el) => {
          const img = el.querySelector("img");
          if (!img) return;
          gsap.fromTo(
            img,
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                scrub: 0.4,
                start: "top bottom",
                end: "bottom top",
              },
            },
          );
        });
      function magnet(e: PointerEvent) {
        if (e.pointerType !== "mouse") return;
        document.querySelectorAll<HTMLElement>(".cta").forEach((el) => {
          const r = el.getBoundingClientRect(),
            x = e.clientX - r.x - r.width / 2,
            y = e.clientY - r.y - r.height / 2,
            near = Math.abs(x) < r.width * 0.6 && Math.abs(y) < r.height * 0.7;
          el.style.translate = near
            ? x * 0.06 + "px " + y * 0.1 + "px"
            : "0px 0px";
        });
      }
      function ripple(e: PointerEvent) {
        const button = (e.target as Element).closest(
          "header .cta,.cover .cta,.filters button",
        );
        if (!button) return;
        const box = button.getBoundingClientRect();
        const ink = document.createElement("i");
        ink.className = "ink-drop";
        ink.style.left = e.clientX - box.left - 9 + "px";
        ink.style.top = e.clientY - box.top - 9 + "px";
        button.append(ink);
        ink.onanimationend = () => ink.remove();
      }
      window.addEventListener("pointerdown", ripple);
      window.addEventListener("pointermove", magnet);
      return () => {
        window.removeEventListener("pointerdown", ripple);
        cleanUp();
        removeLights();
        lenis.destroy();
        window.removeEventListener("pointermove", magnet);
      };
    });
    return () => ctx.revert();
  }, []);
  return null;
}
