import Image from "next/image";
import styles from "./clinical-studies.module.css";

export default function ClinicalOpening() {
  return (
    <section
      className={styles.opening}
      aria-label="Clinical Studies introduction"
    >
      <Image
        src="/images/clinical-opening.webp"
        fill
        preload
        alt="Spa skincare portrait"
        sizes="100vw"
      />
      <div className={styles.openingShade} />
      <div className={styles.openingCopy}>
        <div className="eyebrow">
          <span />
          Resource Library
        </div>
        <h1>Clinical Studies</h1>
      </div>
    </section>
  );
}
