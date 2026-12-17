"use client";
import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import Header from "@/components/layout/Header";
import { services } from "@/data/clinic";
import "./studio.css";
const Scene = dynamic(() => import("@/components/three/SceneEffects"), {
  ssr: false,
  loading: () => <div className="skeleton" />,
});
const categories = [
  "Essentials",
  "Scroll",
  "Typography",
  "Pointer",
  "3D",
  "Atmosphere",
  "Transitions",
  "Controls",
  "Optics",
  "Character & sound",
];
const effects = [
  "Fade in|Fade out|Slide in|Slide out|Zoom in|Zoom out|Bounce|Rotate|Flip|Scale",
  "Parallax|Reveal|Horizontal scroll|Pinning|Scrubbing|Progress|Snap|Image sequence|Zoom|Cinematic story",
  "Typewriter|Scramble|Split text|Glitch|Wave|Morph|Marquee|Gradient|Kinetic type|3D type",
  "Custom cursor|Trail|Magnet|Parallax|Spotlight|Ripple|Particles|Image reveal|Elastic cursor|Distortion",
  "Object rotation|Camera|Character|Avatar tracking|Product showcase|Explosion|Object morph|Navigation|Physics|Portal",
  "Floating particles|Gradient|Aurora|Fluid|Starfield|Digital rain|Grid|Waves|Grain|Neural network",
  "Curtain|Liquid|Circular reveal|Mask|Page flip|Crossfade|Shared element|Pixel dissolve|Glitch|Cinematic",
  "Button ripple|Card tilt|Card flip|Navigation bar|Menu|Accordion|Skeleton|Counter|Notification|Drag and drop",
  "GPU shader|Liquid distortion|Chromatic aberration|Hologram|Glass refraction|Smoke|Fire|Water|Bloom|Mesh deformation",
  "Walking|Running|Expression|Eye tracking|Head tracking|Lip sync|Motion capture|Flythrough|Interactive environment|Audio reactive|Reconstruction",
].flatMap((s) => s.split("|"));
export default function Studio() {
  const [id, set] = useState(1),
    [replay, reset] = useState(0);
  const group = Math.min(9, Math.floor((id - 1) / 10));
  const pick = (n: number) => {
    set(n);
    reset((x) => x + 1);
    history.replaceState(null, "", "#" + n);
  };
  useEffect(() => {
    function syncHash() {
      const n = Number(location.hash.slice(1));
      if (Number.isInteger(n) && n > 0 && n <= 101) set(n);
    }
    syncHash();
    addEventListener("hashchange", syncHash);
    return () => removeEventListener("hashchange", syncHash);
  }, []);
  return (
    <>
      <Header />
      <main id="main" className="studio">
        <div className="eyebrow">
          <span />
          Brampton Laser Clinic
        </div>
        <h1>
          Motion <em>Studio</em>
        </h1>
        <div className="playground">
          <div className="chooser">
            <select
              aria-label="Animation category"
              value={group}
              onChange={(e) => pick(+e.target.value * 10 + 1)}
            >
              {categories.map((c, i) => (
                <option key={c} value={i}>
                  {c}
                </option>
              ))}
            </select>
            <div>
              {effects.map(
                (effect, i) =>
                  Math.min(9, Math.floor(i / 10)) === group && (
                    <button
                      key={effect}
                      aria-pressed={id === i + 1}
                      onClick={() => pick(i + 1)}
                    >
                      <small>{String(i + 1).padStart(2, "0")}</small>
                      {effect}
                    </button>
                  ),
              )}
            </div>
          </div>
          <div>
            <div className="stage" key={id + "-" + replay} data-effect={id}>
              {group === 1 ? (
                <ScrollShow id={id} />
              ) : group === 3 ? (
                <Pointer id={id} />
              ) : group === 7 ? (
                <Controls id={id} />
              ) : group === 4 || group === 5 || group >= 8 ? (
                <Scene id={id} />
              ) : (
                <Print id={id} />
              )}
            </div>
            <div className="transport">
              <button
                aria-label="Previous effect"
                onClick={() => pick(id === 1 ? 101 : id - 1)}
              >
                <ArrowLeft />
              </button>
              <button
                aria-label="Next effect"
                onClick={() => pick((id % 101) + 1)}
              >
                <ArrowRight />
              </button>
              <strong aria-live="polite">
                {id} / 101 · {effects[id - 1]}
              </strong>
              <button aria-label="Replay" onClick={() => pick(id)}>
                <RotateCcw />
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
const photo = (i: number) =>
  `url("/images/service-selector/0${(i % 9) + 1}.webp")`;
function Print({ id }: { id: number }) {
  const [word, set] = useState("Brampton");
  useEffect(() => {
    if (id !== 22 && id !== 26) return;
    let frame = 0;
    const t = setInterval(
      () => {
        frame++;
        set(
          id === 22
            ? "Brampton"
                .split("")
                .map((c, i) =>
                  i < frame / 2
                    ? c
                    : String.fromCharCode(65 + Math.floor(Math.random() * 26)),
                )
                .join("")
            : frame % 2
              ? "Laser Clinic"
              : "Brampton",
        );
        if (frame > 16) clearInterval(t);
      },
      id === 22 ? 65 : 1750,
    );
    return () => clearInterval(t);
  }, [id]);
  if (id <= 10)
    return (
      <div
        className="print"
        style={{
          backgroundImage: photo(4),
          animationName: [
            "appear",
            "vanish",
            "slideOn",
            "slideOff",
            "closer",
            "further",
            "spring",
            "turn",
            "flip",
            "grow",
          ][id - 1],
        }}
      />
    );
  if (id >= 61)
    return (
      <div className="spread">
        <div className="sheet">
          {id === 68
            ? Array.from({ length: 80 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    backgroundPosition:
                      ((i % 10) * 100) / 9 +
                      "% " +
                      (Math.floor(i / 10) * 100) / 7 +
                      "%",
                    animationDelay: Math.random() * 0.9 + "s",
                  }}
                />
              ))
            : null}
        </div>
        {id === 67 && <b>Brampton</b>}
      </div>
    );
  return (
    <div className="lettering">
      {id === 27
        ? "Brampton Laser Clinic  ✧  ".repeat(6)
        : word.split("").map((c, i) => (
            <span key={i} style={{ animationDelay: i * 0.08 + "s" }}>
              {c}
            </span>
          ))}
    </div>
  );
}
function ScrollShow({ id }: { id: number }) {
  const [p, set] = useState(0);
  const index = Math.min(5, Math.floor(p * 6));
  return (
    <div
      data-lenis-prevent
      className="scrollDemo"
      onScroll={(e) => {
        const d = e.currentTarget;
        set(d.scrollTop / (d.scrollHeight - d.clientHeight));
      }}
    >
      {[13, 17].includes(id) ? (
        services.map((s, i) => (
          <div
            className="snapShot"
            key={s.name}
            style={{ backgroundImage: photo(i) }}
          >
            {s.name}
          </div>
        ))
      ) : (
        <div style={{ height: "400%" }}>
          <div
            className="pinned"
            style={{
              backgroundImage: photo(id === 18 || id === 20 ? index : 1),
              backgroundPosition: "50% " + (id === 11 ? p * 100 : 50) + "%",
              backgroundSize: id === 11 ? "auto 160%" : "cover",
              scale: id === 19 ? 1 + p : 1,
              clipPath:
                id === 12 ? "inset(0 " + (85 - p * 85) + "% 0 0)" : undefined,
            }}
          >
            <span
              style={{
                transform:
                  id === 15
                    ? "rotate(" + p * 360 + "deg)"
                    : id === 11
                      ? "translateY(" + (p - 0.5) * 200 + "px)"
                      : undefined,
              }}
            >
              {id === 20 || id === 14 ? services[index].name : "Brampton"}
            </span>
            {id === 16 && <i style={{ width: p * 100 + "%" }} />}
          </div>
        </div>
      )}
    </div>
  );
}
function Pointer({ id }: { id: number }) {
  const area = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={area}
      className="pointerDemo"
      onPointerMove={(e) => {
        const host = area.current!,
          r = host.getBoundingClientRect(),
          x = e.clientX - r.left,
          y = e.clientY - r.top;
        host.style.setProperty("--x", x + "px");
        host.style.setProperty("--y", y + "px");
        if ([32, 36, 37].includes(id) && host.childElementCount < 55) {
          const el = document.createElement("i");
          host.append(el);
          el.style.cssText = `left:${x}px;top:${y}px`;
          el.animate(
            [
              { transform: "scale(1)" },
              {
                transform:
                  id === 37
                    ? `translate(${Math.random() * 120 - 60}px,90px) scale(0)`
                    : id === 36
                      ? "scale(9)"
                      : "scale(0)",
                opacity: 0,
              },
            ],
            600,
          ).onfinish = () => el.remove();
        }
      }}
    >
      <div />
      <b>{id === 33 ? "Brampton" : "✧"}</b>
    </div>
  );
}
function Controls({ id }: { id: number }) {
  const [on, toggle] = useState(false),
    [count, set] = useState(0);
  useEffect(() => {
    if (id !== 78) return;
    let n = 0;
    const t = setInterval(() => {
      set(++n);
      if (n === 101) clearInterval(t);
    }, 17);
    return () => clearInterval(t);
  }, [id]);
  if (id === 77) return <div className="skeleton" />;
  if (id === 78) return <div className="lettering">{count}</div>;
  return (
    <div className="controlDemo" data-on={on}>
      <button
        onClick={(e) => {
          toggle(!on);
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty("--px", e.clientX - r.left + "px");
          e.currentTarget.style.setProperty("--py", e.clientY - r.top + "px");
        }}
        onPointerMove={(e) => {
          if (id !== 72 && (id !== 80 || !e.buttons)) return;
          const d = e.currentTarget,
            r = d.parentElement!.getBoundingClientRect(),
            x = e.clientX - r.left - r.width / 2,
            y = e.clientY - r.top - r.height / 2;
          d.style.transform =
            id === 72
              ? `perspective(700px) rotateX(${-y / 8}deg) rotateY(${x / 9}deg)`
              : `translate(${x}px,${y}px)`;
        }}
        onPointerDown={(e) => {
          if (id === 80) e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerLeave={(e) => {
          if (id === 72) e.currentTarget.style.transform = "";
        }}
      >
        {id === 75 ? (
          <>
            <i />
            <i />
          </>
        ) : id === 74 ? (
          "Home　　 Treatments"
        ) : id === 76 ? (
          "Microblading　 +"
        ) : id === 80 ? (
          "Drag me"
        ) : id === 73 ? (
          <>
            <span>Brampton</span>
            <span>Laser Clinic</span>
          </>
        ) : id === 72 ? (
          "Move over me"
        ) : (
          "Tap me"
        )}
        {id === 71 && <i key={String(on)} />}
      </button>
      {id === 76 && (
        <div>
          <p>{services[4].description}</p>
        </div>
      )}
      {id === 79 && on && <output>✧　Brampton Laser Clinic</output>}
    </div>
  );
}
