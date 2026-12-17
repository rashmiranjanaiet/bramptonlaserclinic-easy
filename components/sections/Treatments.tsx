"use client";
import { useState } from "react";
import { services, serviceHref } from "@/data/clinic";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
const groups = ["All treatments", "Laser & skin", "Brows & lashes", "Facials"];
export function Treatments() {
  const [group, select] = useState(0);
  const [dragging, drag] = useState<number | null>(null);
  const [over, highlight] = useState(false);
  const [choice, choose] = useState<number | null>(null);
  function finish() {
    drag(null);
    highlight(false);
  }
  return (
    <section className="directory" id="treatments">
      <div className="filters" role="group" aria-label="Filter treatments">
        {groups.map((g, i) => (
          <button key={g} aria-pressed={group === i} onClick={() => select(i)}>
            {g}
          </button>
        ))}
        <a href="/treatments/overview">
          Overview <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="catalog" key={group} aria-live="polite">
        {services.map((s, i) =>
          group && group !== [1, 1, 2, 2, 2, 1, 1, 1, 3][i] ? null : (
            <a
              key={s.name}
              href={serviceHref(i)}
              className="entry"
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData("text/plain", s.name);
                e.dataTransfer.effectAllowed = "copy";
                drag(i);
              }}
              onDragEnd={finish}
              style={{ viewTransitionName: "service-" + i }}
            >
              <div>
                <Image
                  src={`/images/service-selector/0${i + 1}.webp`}
                  fill
                  sizes="(max-width:650px) 90vw, 31vw"
                  alt={s.name}
                  draggable={false}
                  priority={i < 3}
                />
                <i className="image-loupe" aria-hidden="true" />
                <span>
                  <ArrowUpRight size={22} />
                </span>
                <h2>{s.name}</h2>
              </div>
              <p>{s.description}</p>
              <span className="sr-only">
                View treatment details ↗ Explore full details →
              </span>
            </a>
          ),
        )}
      </div>
      {dragging !== null && (
        <div
          className="drop-service"
          data-over={over}
          onDragOver={(e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = "copy";
            highlight(true);
          }}
          onDragLeave={() => highlight(false)}
          onDrop={(e) => {
            e.preventDefault();
            choose(dragging);
            finish();
          }}
        >
          Drop to ask about {services[dragging].name}
        </div>
      )}
      {choice !== null && (
        <div className="drop-service picked" role="status">
          <a href={"/location?service=" + choice + "#consultation"}>
            Ask about {services[choice].name} ↗
          </a>
          <button aria-label="Clear selection" onClick={() => choose(null)}>
            ×
          </button>
        </div>
      )}
      <a href="/treatments/overview" className="guide">
        <Image
          src="/images/treatment-overview/overview-hero.webp"
          alt="Overview"
          width={230}
          height={140}
        />
        <div>
          <h2>Overview</h2>Explore treatment guides for women and men.
        </div>
        <ArrowUpRight />
      </a>
    </section>
  );
}
