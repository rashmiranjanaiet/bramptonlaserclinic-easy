import Atmosphere from "@/components/animations/Atmosphere";
import PageShell from "@/components/layout/PageShell";
import Image from "next/image";
import styles from "./Facials.module.css";
import FacialSequence from "./FacialSequence";
export const metadata = {
  title: "Dermaloca Facials | Brampton Laser Clinic",
  description:
    "Explore five Dermaloca facial treatments with photos, descriptions, durations and published prices.",
  alternates: { canonical: "/dermaloca-facials" },
};
export default function Page() {
  return (
    <PageShell
      title="Dermaloca Facials"
      kicker="Five facial experiences"
      hideHero
    >
      <section
        className={styles.banner + " photo-story"}
        aria-label="Dermaloca Facials photography"
      >
        <Image
          src="/original-images/images/header/facial.webp"
          alt="Facial mask being applied during a beauty treatment"
          fill
          priority
          sizes="100vw"
        />
        <Atmosphere effect={45} variant="bottle" />
        <div className={styles.bannerCopy}>
          <span>Brampton Laser Clinic</span>
          <strong data-heading>Time for your skin.</strong>
        </div>
      </section>
      <FacialSequence />
    </PageShell>
  );
}
