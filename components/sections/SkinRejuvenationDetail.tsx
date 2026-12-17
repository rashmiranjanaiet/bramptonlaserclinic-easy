"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { Maximize2, X } from "lucide-react";
import StudyPdfLink from "./StudyPdfLink";

const examples = [
  {
    file: "skin_rej1.jpg",
    title: "Photofacial · pigmentation",
    credit: "Haneef Alibhai, MD",
    ratio: "409 / 298",
  },
  {
    file: "skin_rej2.jpg",
    title: "Photofacial · redness",
    credit: "Sean Doherty, MD",
    ratio: "409 / 270",
  },
  {
    file: "skin_rej3.jpg",
    title: "Pigmented lesion",
    credit: "Amir Bajoghli, MD",
    ratio: "406 / 480",
  },
  {
    file: "skin_rej4.jpg",
    title: "Pigmented lesions · hands",
    credit: "Sean Doherty, MD",
    ratio: "409 / 442",
  },
  {
    file: "skin_rej5.jpg",
    title: "Vascular lesion · cheek",
    credit: "Randall Coverman, MD",
    ratio: "408 / 298",
  },
  {
    file: "skin_rej6.jpg",
    title: "Vascular lesion · chin",
    credit: "Michael Sinclair, MD",
    ratio: "409 / 256",
  },
] as const;
const studies = [
  {
    subject: "IPL versus pulsed dye laser for visible facial vessels",
    description:
      "A randomized split-face study compared two devices for treating small visible vessels on the face.",
    file: "randomized-study-of-intense-pulsed-light.pdf",
  },
  {
    subject: "Four light and laser devices compared",
    description:
      "A conference abstract compared StarLux LuxG, a pulsed dye laser, a KTP laser, and conventional IPL for small visible facial vessels.",
    file: "comparison-of-starlux-luxg-with-long-pulsed-pdl.pdf",
  },
  {
    subject: "Vbeam versus StarLux IPL for facial redness",
    description:
      "In this split-face study, each participant received Vbeam on one side and StarLux IPL on the other. Researchers assessed redness and visible vessels.",
    file: "commparison-treatments-for-vascular-lesions-with-the-vbeam-and-ipl.pdf",
  },
  {
    subject: "Pulsed light with and without radiofrequency",
    description:
      "A split-face study compared pulsed light alone with pulsed light plus radiofrequency for signs of sun-related skin aging.",
    file: "split-face-skin-rejuvenation-of-photoaged-skin.pdf",
  },
] as const;
type ComparisonExample = (typeof examples)[number];

function ComparisonFrame({
  item,
  value,
  onChange,
  onDoubleClick,
}: {
  item: ComparisonExample;
  value: number;
  onChange: (value: number) => void;
  onDoubleClick?: () => void;
}) {
  const backgroundImage = `url('/original-images/images/${item.file}')`;
  return (
    <>
      <div
        className="skin-comparison-frame"
        onDoubleClick={onDoubleClick}
        style={{
          aspectRatio: item.ratio,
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
        >
          ↔
        </span>
        <input
          type="range"
          min="0"
          max="100"
          value={value}
          onChange={(event) => onChange(event.target.valueAsNumber)}
          aria-label={`Reveal before and after: ${item.title}`}
        />
      </div>
      <div className="skin-comparison-labels">
        <span>Before</span>
        <span>After</span>
      </div>
    </>
  );
}

function Comparison({ item }: { item: ComparisonExample }) {
  const [value, setValue] = useState(50);
  const dialog = useRef<HTMLDialogElement>(null);
  const enlarge = () => dialog.current?.showModal();

  return (
    <figure className="skin-comparison">
      <ComparisonFrame
        item={item}
        value={value}
        onChange={setValue}
        onDoubleClick={enlarge}
      />
      <figcaption>
        <strong>{item.title}</strong>
        <span>Courtesy of {item.credit}</span>
      </figcaption>
      <button
        type="button"
        className="skin-comparison-enlarge"
        aria-label={`Enlarge ${item.title} comparison`}
        aria-haspopup="dialog"
        onClick={enlarge}
      >
        <Maximize2 size={15} aria-hidden="true" /> Enlarge
      </button>
      <dialog
        ref={dialog}
        className="skin-comparison-dialog"
        aria-label={`${item.title} comparison`}
        data-lenis-prevent
      >
        <div className="skin-comparison-dialog-bar">
          <strong>{item.title}</strong>
          <button type="button" onClick={() => dialog.current?.close()}>
            <X size={18} aria-hidden="true" /> Close
          </button>
        </div>
        <div className="skin-comparison-dialog-body">
          <ComparisonFrame item={item} value={value} onChange={setValue} />
        </div>
      </dialog>
    </figure>
  );
}
export default function SkinRejuvenationDetail() {
  return (
    <>
      <section className="skin-detail-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/skin-cleansing-sequence.webp"
          alt="Animated skincare cleansing sequence"
        />
        <div>
          <div className="eyebrow">
            <span />
            Treatment guide
          </div>
          <h1>Skin Rejuvenation</h1>
          <p>
            Explore light based treatments for visible pigment and vessel
            concerns.
          </p>
        </div>
      </section>
      <article className="skin-detail-content blockpad">
        <Link className="textlink" href="/treatments">
          ← Back to treatments
        </Link>
        <h2>Skin Rejuvenation Treatments for Pigment and Vessel Clearance</h2>
        <p>
          The clinic’s original guide describes pulsed light and laser options
          for visible pigmentation and vessels. It discusses concerns such as
          sun damage, uneven tone, rosacea related redness, telangiectasia and
          angiomas. The right approach depends on the condition, skin type and
          assessment by a qualified practitioner.
        </p>
        <section className="skin-detail-solution">
          <div>
            <h2>How Skin Rejuvenation Works</h2>
            <p>
              Selected wavelengths of light are absorbed by targets in the skin.
              Melanin absorbs energy in some pigmented lesions; hemoglobin
              absorbs energy in some vascular lesions. The resulting heat can
              affect the target, after which the body gradually clears treated
              tissue. The original guide calls this selective photothermolysis.
            </p>
            <p>
              The original page describes StarLux and Palomar Icon systems and
              several handpieces. These are historical descriptions; ask the
              clinic which devices and treatments it currently offers.
            </p>
            <h3>Benefits described by the original guide</h3>
            <ul>
              <li>Short treatment sessions</li>
              <li>Options for different visible pigment and vessel concerns</li>
              <li>Potentially limited downtime, depending on treatment</li>
            </ul>
          </div>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/skin-vascular-progression.webp"
              alt="Animated illustration of light targeting a blood vessel beneath skin"
            />
            <figcaption>
              Conceptual animation of vascular light treatment. It does not show
              an individual result.
            </figcaption>
          </figure>
        </section>
        <section className="skin-detail-gallery skin-rejuvenation-examples">
          <h2>Before and After Examples</h2>
          <p>
            Drag the slider to compare photos from outside physicians.
            Double-click a photo to enlarge it.
          </p>
          <div>
            {examples.map((item) => (
              <Comparison key={item.file} item={item} />
            ))}
          </div>
        </section>
        <section className="skin-detail-studies">
          <h2>Clinical Studies</h2>
          <p>Open or download the skin rejuvenation studies.</p>
          {studies.map((study) => (
            <StudyPdfLink key={study.file} {...study} />
          ))}
        </section>
      </article>
    </>
  );
}
