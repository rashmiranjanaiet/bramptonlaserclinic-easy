"use client";
import useHorizontalCardScroll from "@/components/animations/useHorizontalCardScroll";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { services, skinTypingPath } from "@/data/clinic";

const paths = [
  "hair-removal",
  "skin-rejuvenation",
  "lash-extensions",
  "lash-lift",
  "microblading",
  "facial-vessels",
  "",
  "facial-vessels",
];
export default function HomeTreatmentCarousel() {
  const { rail, move } = useHorizontalCardScroll();
  return (
    <section
      className="home-treatment-carousel"
      id="treatments"
      aria-labelledby="home-treatments-title"
    >
      <div className="home-treatment-heading">
        <div className="eyebrow">
          <span />
          Our Services
        </div>
        <h2 id="home-treatments-title">Treatments</h2>
        <div className="home-treatment-controls">
          <p>Scroll to explore our treatments</p>
          <div>
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous treatment"
            >
              <ArrowLeft />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next treatment"
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
      <div
        className="home-treatment-track"
        ref={rail}
        data-lenis-prevent-horizontal
      >
        {services.map((service, index) => {
          const href =
            index === 8
              ? "/dermaloca-facials"
              : service.name === "Skin Typing"
                ? skinTypingPath
                : `/treatments/${paths[index]}`;
          return (
            <Link
              className="home-treatment-card"
              key={service.name}
              href={href}
            >
              <div className="home-treatment-photo" data-scroll-card-image>
                <Image
                  src={`/images/service-selector/${String(index + 1).padStart(2, "0")}.webp`}
                  alt=""
                  fill
                  sizes="(max-width:700px) 82vw, 31vw"
                />
              </div>
              <div className="home-treatment-label">
                <h3>{index === 8 ? "Dermalogica Facials" : service.name}</h3>
                <ArrowUpRight aria-hidden="true" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
