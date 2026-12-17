"use client";
import { serviceHref } from "@/data/clinic";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  Pause,
  Play,
  ArrowUpRight,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import Image, { getImageProps } from "next/image";
import { services } from "@/data/clinic";
import LightSweep from "../animations/LightSweep";
import Portrait from "../animations/Portrait";
const sizes = "(max-width:700px) 100vw, 60vw";
function letters(value: string, offset = 0) {
  return [...value].map((c, n) => (
    <span
      className="glyph"
      style={{ "--nth": n + offset } as CSSProperties}
      key={n}
    >
      {c}
    </span>
  ));
}

const slides = [
  {
    title: "Laser Hair Removal",
    image: "/images/portrait.jpg",
    focus: "50% 26%",
    mobileFocus: "50% 20%",
    description:
      "Precision laser hair removal for face and body in a private, relaxing atmosphere in Brampton.",
  },
  {
    title: "Lash Extensions",
    image: "/images/hero-sequence/02-lash-extensions.webp",
    focus: "84% 50%",
    mobileFocus: "88% 50%",
    description: "Explore lash extensions with a style suited to you.",
  },
  {
    title: "Microblading",
    image: "/images/hero-sequence/03-microblading.webp",
    focus: "55% 28%",
    mobileFocus: "52% 23%",
    description: "Explore eyebrow shaping and fine, hair-like strokes.",
  },
  {
    title: "Lash Lift",
    image: "/images/hero-sequence/04-lash-lift.webp",
    focus: "50% 45%",
    mobileFocus: "50% 48%",
    description: "Discover a lift for your natural lashes.",
  },
  {
    title: "Laser Hair Removal",
    image: "/images/hero-sequence/05-laser-hair-removal.webp",
    focus: "68% 50%",
    mobileFocus: "70% 50%",
    description: "Explore hair removal options for face and body.",
  },
  {
    title: "Skin Typing",
    image: "/images/hero-sequence/06-skin-typing.webp",
    focus: "52% 25%",
    mobileFocus: "52% 23%",
    description: "Ask how your skin type informs treatment choices.",
  },
  {
    title: "Skin Rejuvenation",
    image: "/images/hero-sequence/07-skin-rejuvenation.webp",
    focus: "62% 48%",
    mobileFocus: "62% 45%",
    description: "Discuss visible skin tone and pigmentation concerns.",
  },
  {
    title: "Facial Vessels",
    image: "/images/hero-sequence/08-facial-vessels.webp",
    focus: "50% 35%",
    mobileFocus: "50% 29%",
    description: "Explore options for visible facial vessels.",
  },
];

export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const [i, change] = useState(0);
  const [stopped, pause] = useState(false);
  const [visible, show] = useState(false);
  const [reduced, reduce] = useState(false);
  const [last, store] = useState<{
    url: string;
    focus: string;
    title: string;
  } | null>(null);
  const slide = slides[i];
  const next = (i + 1) % slides.length;
  function turn(index: number) {
    const img = section.current?.querySelector("img");
    if (img?.naturalWidth && !reduced)
      store({
        title: slide.title,
        url: img.currentSrc,
        focus: getComputedStyle(img).objectPosition,
      });
    change(index);
  }
  useEffect(() => {
    const pref = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => reduce(pref.matches);
    update();
    const obs = new IntersectionObserver(
      ([entry]) => show(entry.isIntersecting),
      { threshold: 0.22 },
    );
    obs.observe(section.current!);
    pref.addEventListener("change", update);
    return () => {
      obs.disconnect();
      pref.removeEventListener("change", update);
    };
  }, []);
  const playing = !stopped && visible && !reduced;
  useEffect(() => {
    if (!playing) return;
    const { props } = getImageProps({
      alt: "",
      src: slides[next].image,
      sizes,
      fill: true,
      quality: 90,
    });
    const img = new window.Image();
    img.sizes = sizes;
    img.srcset = props.srcSet || "";
    img.src = props.src;
  }, [playing, next]);

  const href = serviceHref([0, 2, 4, 3, 0, 6, 1, 5][i]);
  const words = slide.title.split(" ");
  return (
    <>
      <section
        ref={section}
        className="cover"
        aria-label="Featured treatments"
        data-play={playing}
        data-slide={i}
      >
        <div className="aurora" aria-hidden="true" />
        <div className="cover-photo" data-lens>
          {last && (
            <div
              key={last.url}
              className="outgoing"
              style={{
                backgroundImage: 'url("' + last.url + '")',
                backgroundPosition: last.focus,
              }}
            />
          )}
          <div className="portrait-frame" key={slide.image}>
            <Image
              src={slide.image}
              alt={slide.title + " editorial image"}
              fill
              priority
              sizes={sizes}
              quality={90}
              style={
                {
                  "--focus": slide.focus,
                  "--small-focus": slide.mobileFocus,
                } as CSSProperties
              }
            />
            <Portrait paused={!playing} />
          </div>
        </div>
        <LightSweep />
        <div className="cover-text">
          <div className="eyebrow">
            <span />
            Brampton Laser Clinic
          </div>
          <div
            key={i}
            aria-live={stopped ? "polite" : "off"}
            className="cover-type"
          >
            {last && !reduced && (
              <div className="old-title" aria-hidden="true">
                {last.title.split(" ").slice(0, -1).join(" ")}
                <em>{last.title.split(" ").at(-1)}</em>
              </div>
            )}
            <h1>
              <a href={href} aria-label={slide.title}>
                {words.length > 1 && (
                  <span className="title-line">
                    {letters(words.slice(0, -1).join(" "))}{" "}
                  </span>
                )}
                <em>{letters(words.at(-1)!, words.length > 1 ? 5 : 0)}</em>
              </a>
            </h1>
            <p aria-label={slide.description}>
              {slide.description.split(" ").map((word, n) => (
                <span
                  aria-hidden="true"
                  key={n}
                  style={{ animationDelay: 360 + n * 34 + "ms" }}
                >
                  {word}{" "}
                </span>
              ))}
            </p>
          </div>
          <div className="cover-actions">
            <a className="cta" href={href}>
              Explore treatment <ArrowRight size={19} />
            </a>
            <a href="/price-list">
              Price List <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
        <div className="pager">
          <button
            aria-label="Previous treatment"
            onClick={() => turn((i + 7) % 8)}
          >
            <ArrowLeft />
          </button>
          <button aria-label="Next treatment" onClick={() => turn(next)}>
            <ArrowRight />
          </button>
          {!reduced && (
            <button
              className="play-toggle"
              onClick={() => pause(!stopped)}
              aria-label={
                stopped
                  ? "Play featured treatments"
                  : "Pause featured treatments"
              }
            >
              {stopped ? <Play size={15} /> : <Pause size={15} />}
            </button>
          )}
          <b key={i}>0{i + 1}</b>
          <span>
            <i
              key={i}
              className="slide-clock"
              onAnimationEnd={() => {
                if (playing) turn(next);
              }}
              style={{ "--position": i * 12.5 + "%" } as CSSProperties}
            />
          </span>
          08
        </div>
        <a className="down" href="#welcome">
          <ArrowDown size={17} />
          Scroll to explore
        </a>
      </section>
      <div className="service-ribbon" aria-hidden="true" data-paused={stopped}>
        {[0, 1].map((row) => (
          <div key={row}>
            {services.map((s) => (
              <span key={s.name}>
                {s.name}
                <i>✧</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
