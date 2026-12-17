import Portrait from "@/components/animations/Portrait";
import Image from "next/image";
import { facialDetails } from "@/data/clinic";
import { Book } from "@/components/ui/Book";
import styles from "./Facials.module.css";

export default function FacialSequence() {
  return (
    <section className={styles.sequence} aria-label="Facial treatments">
      <div className={styles.sticky}>
        {facialDetails.map((item, i) => (
          <article
            key={item.name}
            id={`facial-${i + 1}`}
            className={styles.slide}
          >
            <div className={styles.image + (i === 0 ? " hydration" : " plate")}>
              <Image
                src={`/original-images/images/img/${item.image}.jpg`}
                alt={`${item.name} editorial photograph from the clinic website`}
                fill
                sizes="(max-width:760px) 90vw, 45vw"
                priority={i === 0}
              />
              {i === 0 && <Portrait water />}
            </div>
            <div className={styles.copy}>
              <div className="eyebrow">
                <span />0{i + 1} / 05
              </div>
              <h2>{item.name}</h2>
              <p>{item.description}</p>
              <div className="facial-meta">
                <div>
                  <small>Duration</small>
                  <strong>{item.minutes} minutes</strong>
                </div>
                <div>
                  <small>Published price</small>
                  <strong>${item.price}</strong>
                </div>
              </div>
              <Book />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
