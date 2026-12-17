"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const portraits = [
  "/images/facial-vessels/portrait-1.webp",
  "/images/facial-vessels/portrait-2.webp",
];
const diagrams = [
  [
    "PDLvsMaxG_v3.jpg",
    "Comparison of vessel coagulation using pulsed dye laser and optimized light",
  ],
  [
    "accuspectrum_graph.jpg",
    "Dual wavelength bands targeting hemoglobin absorption",
  ],
  ["smoothPulse_v5.jpg", "Illustration of Smooth Pulse light delivery"],
] as const;
const examples = [
  [
    "facial1.jpg",
    "Vascular lesion · example one",
    "Haneef Alibhai, MD",
    413,
    160,
  ],
  [
    "facial2.jpg",
    "Vascular lesion · example two",
    "Sean Doherty, MD",
    412,
    160,
  ],
  [
    "facial3.jpg",
    "Vascular lesion · example three",
    "Amir Bajoghli, MD",
    412,
    160,
  ],
  [
    "facial4.jpg",
    "Vascular lesion · example four",
    "Sean Doherty, MD",
    412,
    160,
  ],
] as const;
const studies = [
  {
    title:
      "Characterization of an Optimized Light Source and Comparison to Pulsed Dye Laser for Superficial and Deep Vessel Clearance",
    citation: "Weiss R. et al. · Lasers in Surgery and Medicine · 2011",
    file: "characterization-of-an-optimized-light-source-and.pdf",
  },
  {
    title:
      "New Optimized Light Source for Treatment of Vascular Lesions of the Skin",
    citation: "Ross V. et al. · PMTI · 2010",
    file: "maxgwhitepaper2_final.pdf",
  },
  {
    title:
      "Optimum Spectrum and Pulse Shape for Vascular Lesion Treatment: The Science Behind MaxG",
    citation: "Childs J. et al. · PMTI · 2010",
    file: "maxgwhitepaper_2010.pdf",
  },
  {
    title:
      "Randomized Study of Intense Pulsed Light and Pulsed Dye Laser in the Treatment of Facial Telangiectasia",
    citation: "McMeekin T. et al. · Lasers in Surgery and Medicine · 2008",
    file: "randomized-study-of-intense-pulsed-light.pdf",
  },
  {
    title:
      "Comparison of StarLux LuxG with Long Pulsed PDL, Long Pulsed KTP, and Traditional IPL for Treatment of Telangiectasias",
    citation:
      "Miranda C. and Narurkar V. · Lasers in Surgery and Medicine · 2006",
    file: "comparison-of-starlux-luxg-with-long-pulsed-pdl.pdf",
  },
] as const;
function BeforeAfter({ item }: { item: (typeof examples)[number] }) {
  const [file, title, credit, width, height] = item;
  const [value, setValue] = useState(50);
  const backgroundImage = `url('/original-images/images/${file}')`;
  return (
    <figure className="skin-comparison">
      <div
        className="skin-comparison-frame"
        style={{
          aspectRatio: `${width} / ${height * 2}`,
          backgroundImage,
          backgroundSize: "200% 100%",
          backgroundPosition: "left",
        }}
      >
        <div
          className="skin-comparison-after"
          style={{ backgroundImage, clipPath: `inset(0 0 0 ${value}%)` }}
        />
        <span
          className="skin-comparison-handle"
          style={{ left: `${value}%` }}
          aria-hidden="true"
        />
        <input
          type="range"
          min="0"
          max="100"
          value={value}
          onChange={(event) => setValue(Number(event.target.value))}
          aria-label={`Reveal before and after: ${title}`}
        />
      </div>
      <div className="skin-comparison-labels">
        <span>Before</span>
        <span>After</span>
      </div>
      <figcaption>
        <strong>{title}</strong>
        <span>Courtesy of {credit}</span>
      </figcaption>
    </figure>
  );
}
export default function FacialVesselsDetail() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    const timer = window.setInterval(
      () => setActive((value) => 1 - value),
      2000,
    );
    return () => window.clearInterval(timer);
  }, []);
  return (
    <>
      <section className="vessels-hero" aria-label="Facial Vessels portraits">
        {portraits.map((src, index) => (
          <Image
            key={src}
            src={src}
            alt={
              index === 0
                ? "Radiant skincare portrait"
                : "Beauty portrait with cupped hands"
            }
            fill
            priority={index === 0}
            sizes="100vw"
            className={index === active ? "is-active" : ""}
          />
        ))}
      </section>
      <article className="vessels-content blockpad">
        <Link className="textlink" href="/treatments">
          ← Back to treatments
        </Link>
        <h1>Facial Vessels</h1>
        <h2>Optimized Light for Vascular Lesions of the Face</h2>
        <p>
          Visible facial vessels can differ in size, depth and cause. The
          clinic’s original guide discusses telangiectasia, rosacea related
          redness, angiomas, hemangiomas, reticular veins and port wine stains.
          A consultation helps identify the concern and whether light treatment
          is suitable.
        </p>
        <p>
          The original page explains that selected light can heat blood in a
          targeted vessel. It describes the historical MaxG Optimized Light
          handpiece, which used dual-band filters and pulse controls to address
          vessels of different sizes. Ask the clinic which technology it
          currently offers.
        </p>
        <section className="vessels-diagrams">
          <div>
            <h2>How the treatment works</h2>
            <p>
              Hemoglobin absorbs selected wavelengths of light. Heat may damage
              a vessel wall so its appearance gradually changes. The diagrams
              below illustrate the original equipment’s approach; they do not
              predict an individual result.
            </p>
            <a
              className="cta"
              href="/pdf/maxgwhitepaper2_final.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              View the comparison study ↗
            </a>
          </div>
          <div>
            {diagrams.map(([file, caption]) => (
              <figure key={file}>
                <Image
                  src={`/original-images/images/${file}`}
                  width={720}
                  height={420}
                  alt={caption}
                  sizes="(max-width:760px) 90vw, 42vw"
                />
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section className="skin-detail-gallery">
          <h2>Before and After Examples</h2>
          <p>Drag the handle to compare examples from outside physicians.</p>
          <div>
            {examples.map((item) => (
              <BeforeAfter key={item[0]} item={item} />
            ))}
          </div>
        </section>
        <section
          className="vessels-studies"
          aria-labelledby="vessels-studies-title"
        >
          <div className="vessels-studies-heading">
            <p>Research library</p>
            <h2 id="vessels-studies-title">Clinical studies</h2>
            <span>Vascular lesions &amp; photorejuvenation</span>
          </div>
          <div className="vessels-study-list">
            {studies.map((study, index) => (
              <a
                className="vessels-study"
                href={`/pdf/${study.file}`}
                target="_blank"
                rel="noopener noreferrer"
                key={study.file}
                aria-label={`Open PDF: ${study.title}`}
              >
                <span className="vessels-study-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="vessels-study-copy">
                  <strong>{study.title}</strong>
                  <small>{study.citation}</small>
                </span>
                <span className="vessels-study-pdf" aria-hidden="true">
                  PDF ↗
                </span>
              </a>
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
