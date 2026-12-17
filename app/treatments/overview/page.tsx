import ServiceTour from "@/components/sections/ServiceTour";
import PageShell from "@/components/layout/PageShell";
import Image from "next/image";
import Link from "next/link";
import styles from "./overview.module.css";

export const metadata = { title: "Treatment Overview | Brampton Laser Clinic" };

export default function Page() {
  return (
    <PageShell title="Treatment Overview" kicker="Treatments" hideHero>
      <section className={styles.hero} aria-label="Treatment overview">
        <Image
          src="/images/treatment-overview/overview-hero.webp"
          width={2172}
          height={724}
          sizes="(max-width:760px) 100vw, 69vw"
          preload
          alt="Facial treatment portrait"
        />
        <div className={styles.heroCopy}>
          <span className="eyebrow">
            <span />
            Explore our services
          </span>
          <h1>
            Treatment <em>Overview</em>
          </h1>
        </div>
      </section>
      <section className={styles.choices}>
        <div className={styles.heading}>
          <div className="eyebrow">
            <span />
            Choose your guide
          </div>
          <h2>Overview</h2>
          <p>Explore treatment information for women and men.</p>
        </div>
        <div className={styles.cards}>
          <Link
            href="/treatments/overview/women"
            className={styles.card + " foil-card"}
          >
            <Image
              src="/images/treatment-overview/overview-woman.webp"
              alt="Woman portrait"
              fill
              sizes="(max-width:760px) 100vw, 50vw"
            />
            <span>Women ↗</span>
          </Link>
          <Link
            href="/treatments/overview/men"
            className={styles.card + " foil-card"}
          >
            <Image
              src="/images/treatment-overview/overview-man.webp"
              alt="Man portrait"
              fill
              sizes="(max-width:760px) 100vw, 50vw"
            />
            <span>Men ↗</span>
          </Link>
        </div>
      </section>
      <ServiceTour />
    </PageShell>
  );
}
