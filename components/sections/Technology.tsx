"use client";
import { useState } from "react";

import dynamic from "next/dynamic";
const SkinAnatomy = dynamic(() => import("../three/SkinAnatomy"), {
  ssr: false,
  loading: () => (
    <div className="model-loading" aria-label="Loading skin anatomy" />
  ),
});
const anatomy = [
  {
    name: "Epidermis",
    detail:
      "The outer protective layer contains melanin. Light passes through or is absorbed here depending on wavelength and skin pigmentation. Surface cooling and settings help limit unwanted heating.",
    x: 72,
    y: 31,
  },
  {
    name: "Dermis",
    detail:
      "The dermis contains collagen, blood vessels and hair follicles. Some rejuvenation treatments create controlled heat here, followed by tissue repair and collagen remodeling over time.",
    x: 68,
    y: 55,
  },
  {
    name: "Hair follicle",
    detail:
      "For laser hair reduction, melanin in the hair shaft and follicle absorbs light and converts it to heat. The aim is to impair structures that produce hair while limiting injury to surrounding skin.",
    x: 26,
    y: 55,
  },
  {
    name: "Blood vessel",
    detail:
      "For vascular treatments, hemoglobin in a vessel absorbs selected wavelengths. Heat can damage the vessel wall so the body gradually clears the treated vessel.",
    x: 72,
    y: 76,
  },
  {
    name: "Subcutaneous tissue",
    detail:
      "Fat and connective tissue sit beneath the dermis. This illustration shows the layer for orientation; it is not the intended target of the skin rejuvenation example.",
    x: 49,
    y: 83,
  },
  {
    name: "Light and heat",
    detail:
      "Laser or pulsed light energy is absorbed by a target such as melanin, hemoglobin or water. The target, depth and tissue response depend on the device, wavelength and settings; the glowing path shown is symbolic.",
    x: 53,
    y: 44,
  },
];
export function Technology() {
  const [layerIndex, setLayerIndex] = useState(0);
  return (
    <section id="technology">
      <div className="split blockpad">
        <div>
          <div className="eyebrow">
            <span />
            Skin Typing
          </div>
          <h2>
            How Skin <em>Rejuvenation</em> Works
          </h2>
          <p>
            Select a part of the skin illustration to see how light based
            treatments interact with it.
          </p>
          <div className="anatomy-detail" aria-live="polite">
            <div key={layerIndex}>
              <span>
                0{layerIndex + 1} / 0{anatomy.length}
              </span>
              <h3>{anatomy[layerIndex].name}</h3>
              <p>{anatomy[layerIndex].detail}</p>
            </div>
          </div>
          <div className="anatomy-list">
            {anatomy.map((part, i) => (
              <button
                key={part.name}
                aria-pressed={layerIndex === i}
                onClick={() => setLayerIndex(i)}
              >
                {part.name}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="anatomy-model">
            <SkinAnatomy selected={layerIndex} onSelect={setLayerIndex} />
          </div>
          <small>
            Drag to rotate, scroll to zoom, or click a part. The beam and tissue
            proportions are illustrative; real treatment depth and effects vary
            by device and settings.
          </small>
          <small className="anatomy-source">
            Learn more:{" "}
            <a
              href="https://pubmed.ncbi.nlm.nih.gov/35165220/"
              target="_blank"
              rel="noopener noreferrer"
            >
              skin rejuvenation review
            </a>{" "}
            ·{" "}
            <a
              href="https://www.ncbi.nlm.nih.gov/books/NBK560613/"
              target="_blank"
              rel="noopener noreferrer"
            >
              selective photothermolysis
            </a>
          </small>
        </div>
      </div>
    </section>
  );
}
