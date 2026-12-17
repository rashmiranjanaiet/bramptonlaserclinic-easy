"use client";

import useHorizontalCardScroll from "@/components/animations/useHorizontalCardScroll";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { pdfLibrary } from "@/data/pdfLibrary";
import { beforeAfterPath, skinTypingPath } from "@/data/clinic";
import styles from "./clinical-studies.module.css";

const topics = [
  [
    "Vascular Lesions",
    "/images/service-selector/08.webp",
    "/clinical-studies/vascular-lesions",
  ],
  [
    "Hair Removal",
    "/images/service-selector/01.webp",
    "/clinical-studies/hair-removal",
  ],
  ["Skin Typing", "/images/service-selector/07.webp", skinTypingPath],
  ["Before & After", "/images/gallery-before-after.webp", beforeAfterPath],
  [
    "Photorejuvenation",
    "/images/service-selector/05.webp",
    "/clinical-studies/photorejuvenation",
  ],
];

export default function ClinicalContent() {
  const { rail, move } = useHorizontalCardScroll();

  return (
    <section id="research-intro" className={`blockpad ${styles.cardsSection}`}>
      <div className="eyebrow">
        <span />
        Research library
      </div>
      <h2>Clinical Studies</h2>
      <div className={styles.railHeader}>
        <p>
          Explore research by treatment topic. These publications describe
          technology and do not predict individual results.
        </p>
        <div className={styles.railButtons}>
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Previous clinical study topic"
          >
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Next clinical study topic"
          >
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div ref={rail} className={styles.cards} data-lenis-prevent-horizontal>
        {topics.map(([name, src, href]) => (
          <a
            className={styles.studyCard + " research-card"}
            href={href}
            key={name}
          >
            <span className="turn-photo">
              <span className={styles.cardImage} data-scroll-card-image>
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="(max-width:760px) 80vw, 31vw"
                />
              </span>
              <span className="study-back" aria-hidden="true">
                {href === beforeAfterPath
                  ? "Browse by topic"
                  : pdfLibrary.find((section) => section.name === name)?.items
                      .length + " PDFs"}
                <ArrowUpRight />
              </span>
            </span>
            <span className={styles.cardLabel}>
              {name}
              <ArrowUpRight size={22} aria-hidden="true" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
