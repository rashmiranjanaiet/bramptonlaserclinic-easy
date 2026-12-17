"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  MoveRight,
} from "lucide-react";
import { facialDetails, serviceHref, services } from "@/data/clinic";
import { priceSections } from "@/data/priceSections";

const concerns = [
  {
    label: "Uneven skin tone",
    icon: "M16 3C9 3 5 8 5 15c0 3-1 6-3 8m18-16c-4 0-8 2-9 7-1 5 2 12 8 14 3 0 4-3 4-6l3-1-3-5v-3M10 18c-1 4-2 6-4 8m9-10q2 2 4 0m1 7h3M25 2q0 5-4 5 4 0 4 5 0-5 4-5-4 0-4-5Z",
    service: 1,
    image: "hero-sequence/03-microblading",
    position: "21% center",
    alt: "Close-up portrait in soft light",
    copy: "Learn about photofacials for sun spots, uneven skin tone and other changes in pigmentation.",
    rate: "Full face · $" + priceSections[4].rows[0][1],
    pricing: "/price-list#photo-facials",
  },
  {
    label: "Unwanted hair",
    icon: "M3 27c3-5 9-7 15-7 2 0 3-2 4-4l4-11M7 30c3-3 6-4 11-4 5 0 8-3 9-7l3-11M10 3c0 6-2 8-7 8 5 0 7 2 7 8 0-6 2-8 7-8-5 0-7-2-7-8Z",
    service: 0,
    image: "service-selector/01",
    position: "42% center",
    alt: "Laser hair removal handpiece on a leg",
    copy: "Compare single sessions and packages for the areas you’d like to treat, from the upper lip to the legs.",
    rate:
      "From $" +
      Math.min(...priceSections[0].rows.map((row) => row[1])) +
      " per session",
    pricing: "/price-list#hair-removal",
  },
  {
    label: "Lashes & brows",
    icon: "M2 11C11 4 20 3 30 8M2 15C8 24 24 24 30 13M6 19l-3 3m7-1-2 4m7-3v5m5-6 2 5m2-7 4 4m-1-7 4 2",
    service: 2,
    image: "hero-sequence/04-lash-lift",
    position: "47% center",
    alt: "Detail of a curled lash line and eyebrow",
    copy: "Choose a length and curl for a subtle accent or a fuller lash line. You can also explore lifts and brow shaping.",
    related: [3, 4],
  },
  {
    label: "Dry or dull skin",
    icon: "M15 3C12 8 5 15 5 20a10 10 0 0 0 20 0c0-2-1-4-2-5M10 20q0 5 5 5M24 2q0 7-5 7 5 0 5 6 0-6 5-6-5 0-5-7Z",
    service: 8,
    image: "serene-spa-facial",
    position: "50% center",
    alt: "A facial mask applied with a soft brush",
    copy: "Compare five facials, including hydration and deep cleansing, with appointments of 60 or 75 minutes.",
    rate: "Facials from $" + Math.min(...facialDetails.map((row) => row.price)),
    pricing: "/dermaloca-facials#facial-1",
  },
  {
    label: "Visible veins",
    icon: "M16 29c0-9 3-15 10-22M15 25C12 19 7 17 3 16m15 2c-2-4-3-8-2-15M9 6l7 7m-5 8-7 2m17-10 8 1M16 27l7-6 6-1m-6 1 2-4",
    service: 5,
    image: "hero-sequence/08-facial-vessels",
    position: "50% center",
    alt: "Close-up of the cheek and forehead",
    copy: "See examples of visible facial vessels and find out what to ask about at your consultation.",
    related: [7],
  },
];

function ConcernIcon({ path }: { path: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  );
}

function DirectorySeal() {
  return (
    <a
      className="directory-seal"
      href="/treatments"
      aria-label="Explore all treatments"
    >
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <path id="seal-top" d="M14 60a46 46 0 1 1 92 0" />
          <path id="seal-base" d="M7 60a53 53 0 0 0 106 0" />
        </defs>
        <text textAnchor="middle" fill="currentColor">
          <textPath href="#seal-top" startOffset="50%">
            EXPLORE ALL
          </textPath>
        </text>
        <text textAnchor="middle" fill="currentColor">
          <textPath href="#seal-base" startOffset="50%">
            TREATMENTS
          </textPath>
        </text>
        <path
          fill="currentColor"
          d="M11 55q0 5 5 5-5 0-5 5 0-5-5-5 5 0 5-5M109 55q0 5 5 5-5 0-5 5 0-5-5-5 5 0 5-5"
        />
      </svg>
      <ArrowUpRight strokeWidth={1.25} />
    </a>
  );
}

function ConcernPicker({
  selected,
  onSelect,
}: {
  selected: number;
  onSelect: (index: number) => void;
}) {
  const [active, setActive] = useState<number | null>(null);
  const open = active !== null;
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const choice = concerns[selected];

  useEffect(() => {
    if (!open) return;
    list.current?.scrollIntoView({ block: "nearest" });
    function dismiss(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setActive(null);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  useEffect(() => {
    if (active !== null) {
      list.current?.children[active]?.scrollIntoView({ block: "nearest" });
    }
  }, [active]);

  function choose(index: number) {
    onSelect(index);
    setActive(null);
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>) {
    const { key } = event;
    if (event.ctrlKey || event.metaKey) return;
    if (key === "ArrowDown" || key === "ArrowUp") {
      const step = key === "ArrowDown" ? 1 : -1;
      setActive(
        active === null
          ? selected
          : (active + step + concerns.length) % concerns.length,
      );
    } else if (key === "Home" || key === "End") {
      setActive(key === "Home" ? 0 : concerns.length - 1);
    } else if (open && (key === "Enter" || key === " ")) {
      choose(active);
    } else if (open && key === "Escape") {
      setActive(null);
    } else if (/^[a-z]$/i.test(key)) {
      const index = concerns.findIndex((item) =>
        item.label.toLowerCase().startsWith(key.toLowerCase()),
      );
      if (index >= 0) setActive(index);
    } else {
      return;
    }
    event.preventDefault();
  }

  return (
    <div ref={root} className="concern-select">
      <button
        type="button"
        role="combobox"
        aria-label="Choose a concern"
        aria-expanded={open}
        aria-controls="concern-options"
        aria-activedescendant={open ? "concern-option-" + active : undefined}
        onClick={() => setActive(open ? null : selected)}
        onKeyDown={navigate}
        onBlur={() => setActive(null)}
      >
        <ConcernIcon path={choice.icon} />
        {choice.label}
        <ChevronDown size={20} aria-hidden="true" />
      </button>
      <ul
        ref={list}
        id="concern-options"
        role="listbox"
        aria-label="Concerns"
        hidden={!open}
        data-lenis-prevent
        onMouseDown={(event) => event.preventDefault()}
      >
        {concerns.map((option, i) => (
          <li
            key={option.label}
            id={"concern-option-" + i}
            role="option"
            aria-selected={selected === i}
            data-active={i === active}
            onClick={() => choose(i)}
          >
            <ConcernIcon path={option.icon} />
            {option.label}
            {selected === i && <Check size={18} aria-hidden="true" />}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function TreatmentFinder() {
  const [selected, select] = useState(0);
  const choice = concerns[selected];
  const service = services[choice.service];
  return (
    <section
      id="treatments"
      className="finder"
      aria-labelledby="finder-question"
      data-live
    >
      <div className="finder-grid">
        <div className="finder-entry">
          <div className="clinic-label finder-label">
            <svg width="41" height="16" viewBox="0 0 41 16" aria-hidden="true">
              <path stroke="currentColor" d="M0 8h33" />
              <path
                fill="currentColor"
                d="M33 0q0 8 8 8-8 0-8 8 0-8-8-8 8 0 8-8Z"
              />
            </svg>
            Treatment finder
          </div>
          <h1 id="finder-question">
            What brings <em>you in?</em>
          </h1>
          <div
            className="concern-list"
            role="group"
            aria-labelledby="finder-question"
          >
            {concerns.map((option, i) => (
              <button
                type="button"
                key={option.label}
                aria-pressed={selected === i}
                aria-controls="finder-result"
                onClick={() => select(i)}
              >
                <ConcernIcon path={option.icon} />
                {option.label}
                {i === selected ? (
                  <MoveRight aria-hidden="true" size={24} />
                ) : (
                  <ArrowUpRight aria-hidden="true" size={17} />
                )}
              </button>
            ))}
          </div>
          <ConcernPicker selected={selected} onSelect={select} />
        </div>
        <div className="finder-art">
          <div className="finder-frame">
            <Image
              key={choice.image}
              src={"/images/" + choice.image + ".webp"}
              alt={choice.alt}
              fill
              sizes="(max-width: 680px) 83vw, (max-width: 980px) 43vw, 36vw"
              quality={90}
              loading="eager"
              fetchPriority="high"
              style={{ objectPosition: choice.position }}
            />
          </div>
          <svg
            className="finder-glint"
            viewBox="0 0 62 70"
            aria-hidden="true"
            fill="currentColor"
          >
            <path d="M26 10Q27 41 51 41 27 41 26 70 24 41 1 41 24 41 26 10M50 0Q50 13 62 14 50 14 50 28 49 14 38 14 50 13 50 0" />
          </svg>
          <DirectorySeal />
        </div>
        <div id="finder-result" aria-live="polite" aria-atomic="true">
          <div key={choice.service} className="finder-detail">
            <div className="finder-count" aria-hidden="true">
              <span>0{selected + 1}</span>
              <i>
                <i
                  style={{
                    width: ((selected + 1) / concerns.length) * 100 + "%",
                  }}
                />
              </i>
              0{concerns.length}
            </div>
            <h2>
              {service.first} <em>{service.last}</em>
            </h2>
            <p>{choice.copy}</p>
            <a className="finder-action" href={serviceHref(choice.service)}>
              {choice.service === 8 ? "Explore facials" : "Explore treatment"}
              <ArrowRight size={20} aria-hidden="true" />
            </a>
            <div className="finder-related">
              {choice.pricing && (
                <a href={choice.pricing}>
                  {choice.rate}
                  <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              )}
              {choice.related?.map((i) => (
                <a key={i} href={serviceHref(i)}>
                  {services[i].name}
                  <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
