"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const examples = [
  ["fac1.jpg", "Upper lip", "Sean Doherty, MD"],
  ["arm1.jpg", "Arm", "Sean Doherty, MD"],
  ["thro1.jpg", "Hair reduction example", "Rafael Schulze, MD"],
  ["img1.jpg", "Back", "Sean Doherty, MD"],
] as const;
const studies = [
  [
    "Clinical Comparison of Four Hair Removal Lasers and Light Sources",
    "Amin S., Goldberg D., Journal of Cosmetic and Laser Therapy, 2006",
    "goldberg-hair_clinical-comparison-of-four-hair-removal-lasers.pdf",
  ],
  [
    "Effects of Fluence and Pulse Duration for Flashlamp Exposure on Hair Follicles",
    "Manstein D. et al., Lasers in Surgery and Medicine, 2001",
    "effects-of-fluence-and-pulsed-duration-for-flashlamp-exposure-on-hair.pdf",
  ],
  [
    "Effects of Diode Laser Versus Flashlamp Exposure on Hair Follicles",
    "Manstein D. et al., Lasers in Surgery and Medicine, 2004",
    "effects-of-diode-laser-versus-flashlamp-exposure-on-hair.pdf",
  ],
] as const;

export default function HairRemovalDetail() {
  const [showAnimation, setShowAnimation] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setShowAnimation(true), 1000);
    return () => window.clearTimeout(timer);
  }, []);
  return (
    <>
      <section
        className="hair-detail-hero"
        aria-label="Hair removal introduction"
      >
        <div className="hair-detail-hero-copy">
          <span className="eyebrow">
            <span />
            Treatment guide
          </span>
          <h1>Hair Removal</h1>
          <p>Laser and IPL treatment for unwanted hair.</p>
        </div>
        <div className="hair-detail-hero-photo">
          <Image
            src="/images/treatment-hair-hero.webp"
            alt="Two women in white studio outfits"
            fill
            priority
            sizes="(max-width:760px) 100vw, 62vw"
          />
        </div>
      </section>
      <article className="hair-detail-content blockpad">
        <Link className="textlink" href="/treatments">
          ← Back to treatments
        </Link>
        <h2>Intense Pulsed Light (IPL) and Laser Hair Removal</h2>
        <h3>
          IPL and Laser Hair Removal Simplified for Practitioners and Clients
          Alike.
        </h3>
        <p>
          The demand for intense pulsed light (IPL) hair removal and laser hair
          removal treatments is at an all-time high. This is not surprising,
          considering that traditional hair removal via electrolysis or waxing
          is painful and expensive. Light-based hair removal permanently reduces
          unwanted facial and body hair, in fewer treatments and with more
          comfort than is possible with traditional procedures.
        </p>
        <p>
          In the 1990s, Palomar® pioneered permanent hair reduction after
          receiving the first FDA clearance for this procedure. Since then,
          Palomar lasers have been the industry standard that all others have
          been compared to, and validated by Palomar&apos;s strong patent
          position. Subsequent new technology developments from Palomar led to
          new, groundbreaking technology that improved clinical outcomes over a
          broader client base.
        </p>
        <p>
          Our hair removal technology delivers specific wavelengths, with large
          spot sizes, superior Contact Cooling™ and Smooth Pulse™ technology to
          provide comfortable treatments with excellent results for clients of
          all skin types, hair colors and hair thickness. Palomar&apos;s
          pioneering, patented technologies have been established as the most
          versatile, effective and profitable hair removal systems available. We
          put our industry-leading research and development efforts behind the
          perfection of the procedure.
        </p>
        <p>
          Palomar&apos;s hair removal equipment are clinically proven to produce
          results in removing unwanted hair from all areas of the body including
          the face, back, chest, leg, bikini line and underarm areas—with
          greater comfort and less down time. Our IPL and laser hair removal
          equipment make it easy for you to offer hair removal treatments for
          any skin type—including dark skin—in comfortable, cost-effective
          treatments with minimal risk and downtime.
        </p>
        <section className="hair-solution">
          <div>
            <h2>The Palomar Solution</h2>
            <h3>How IPL and Laser Hair Removal Treatments Work</h3>
            <p>
              Highly targeted pulsed-light or laser technology destroys the
              structures that grow new hair, while Advanced Contact Cooling
              technology promotes client comfort.
            </p>
            <h3>
              Palomar offers the following for IPL and laser hair removal
              equipment:
            </h3>
            <p>
              StarLux® Platform, Palomar Icon™ System, Vectus™ Laser
              <br />
              StarLux Application-Specific Handpieces
              <br />
              LuxY™, LuxYs™, LuxR™, LuxRs™, Lux1064+™
              <br />
              Palomar Icon Application-Specific Handpieces
              <br />
              MaxY™, MaxYs™, MaxR™, MaxRs™, 1064+ Laser
            </p>
          </div>
          <figure className="hair-animation-frame">
            <div
              className={`hair-animation-layers ${showAnimation ? "is-visible" : ""}`}
            >
              <Image
                src="/images/treatment-hair-hero.webp"
                alt=""
                fill
                sizes="(max-width:760px) 90vw, 42vw"
              />
              {/* A plain img keeps the supplied animated GIF playing after the fade. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/treatment-hair-animation.gif"
                alt="Animated illustration of light interacting with hair follicles in skin"
              />
            </div>
            <figcaption>
              Illustration of light interacting with hair follicles. The
              animation is conceptual; treatment depth and response vary.
            </figcaption>
          </figure>
        </section>
        <div className="hair-benefits">
          <section>
            <h3>Benefits for Clients</h3>
            <ul>
              <li>Excellent aesthetic outcomes</li>
              <li>Long-term, lasting results</li>
              <li>Fast treatment sessions</li>
              <li>
                Advanced Contact Cooling technology to minimize discomfort
              </li>
            </ul>
          </section>
          <section>
            <h3>Benefits for Practitioners</h3>
            <ul>
              <li>Effective on a wide variety of skin types</li>
              <li>
                Comfortable for treating faces and necks with very dark skin
              </li>
              <li>Varied wavelengths to target fine, coarse and light hair</li>
              <li>Large spot size decreases procedure time</li>
              <li>Small spot size ideal for underarm and bikini lines</li>
              <li>
                Advanced Contact Cooling technology ensures patient comfort
              </li>
            </ul>
          </section>
        </div>
        <section className="hair-examples">
          <h2>Before and After Photos</h2>
          <p>Examples from outside physicians. Individual results vary.</p>
          <div>
            {examples.map(([file, label, credit]) => (
              <figure key={file}>
                <Image
                  src={`/original-images/images/${file}`}
                  alt={`${label} before and after example`}
                  width={620}
                  height={420}
                  sizes="(max-width:760px) 90vw, 43vw"
                />
                <figcaption>
                  {label} · Courtesy of {credit}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section className="hair-studies">
          <h2>Clinical Studies</h2>
          <p>Open or download the hair removal studies.</p>
          {studies.map(([title, authors, file]) => (
            <a
              key={file}
              href={`/pdf/${file}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>
                <strong>{title}</strong>
                <small>{authors}</small>
              </span>
              <span aria-hidden="true">PDF ↓</span>
            </a>
          ))}
        </section>
      </article>
    </>
  );
}
