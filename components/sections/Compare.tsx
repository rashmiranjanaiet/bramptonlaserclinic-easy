"use client";
import { useState, useEffect, useRef } from "react";
import { MoveHorizontal } from "lucide-react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export function Compare() {
  const [value, setReveal] = useState(50),
    [pair, setPair] = useState(1);
  const imageFrame = useRef<HTMLDivElement>(null);
  const manuallyAdjusted = useRef(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const reveal = ScrollTrigger.create({
        trigger: imageFrame.current,
        start: "top 85%",
        end: "+=160",
        onUpdate: ({ progress }) => {
          if (!manuallyAdjusted.current)
            setReveal(Math.round(75 - 50 * progress));
        },
      });
      return () => reveal.kill();
    });
    return () => motion.revert();
  }, []);

  const photoHeight = pair === 1 ? 149 : 135;
  return (
    <div className="results">
      <h3>Before &amp; After</h3>

      <div
        ref={imageFrame}
        className="compare"
        style={{ aspectRatio: "200 / " + photoHeight }}
        role="group"
        aria-label={
          pair === 1
            ? "Cheek pigmentation comparison"
            : "Facial redness comparison"
        }
      >
        {[0, 1].map((i) => (
          <div
            key={i}
            style={{ clipPath: i ? "inset(0 0 0 " + value + "%)" : "none" }}
          >
            <Image
              unoptimized
              src={"/original-images/images/skin_rej" + pair + ".jpg"}
              width={409}
              height={photoHeight}
              alt=""
              style={{ left: i ? "-104.5%" : 0 }}
            />
          </div>
        ))}
        <MoveHorizontal aria-hidden style={{ left: value + "%" }} />
        <input
          type="range"
          aria-label="Reveal before photo on the left"
          value={value}
          onChange={(e) => {
            manuallyAdjusted.current = true;
            setReveal(e.target.valueAsNumber);
          }}
        />
      </div>
      <div className="flex justify-between">
        <small>Before</small>
        <small>After</small>
      </div>
      <p className="photo-credit">
        External clinical example courtesy of{" "}
        {pair === 1
          ? "Haneef Alibhai, MD"
          : "Sean Doherty, MD, Boston Plastic Surgery Associates"}
        .
      </p>
      <button className="textlink" onClick={() => setPair(3 - pair)}>
        Switch example →
      </button>
    </div>
  );
}
