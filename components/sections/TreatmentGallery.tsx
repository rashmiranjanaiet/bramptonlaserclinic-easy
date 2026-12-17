import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./TreatmentGallery.module.css";

const root = "/original-images/images/";
const examples = {
  hair: [
    ["fac1.jpg", "Face", "Sean Doherty, MD"],
    ["arm1.jpg", "Arms", "Sean Doherty, MD, Boston Plastic Surgery Associates"],
    ["thro1.jpg", "Treatment example", "Rafael Schulze, MD"],
    [
      "img1.jpg",
      "Treatment example",
      "Sean Doherty, MD, Boston Plastic Surgery Associates",
    ],
  ],
  skin: [
    ["skin_rej1.jpg", "Skin rejuvenation example", "Haneef Alibhai, MD"],
    [
      "skin_rej2.jpg",
      "Skin rejuvenation example",
      "Sean Doherty, MD, Boston Plastic Surgery Associates",
    ],
    ["skin_rej3.jpg", "Skin rejuvenation example", "Amir Bajoghli, MD"],
    [
      "skin_rej4.jpg",
      "Skin rejuvenation example",
      "Sean Doherty, MD, Boston Plastic Surgery Associates",
    ],
    ["skin_rej5.jpg", "Skin rejuvenation example", "Randall Coverman, MD"],
    ["skin_rej6.jpg", "Skin rejuvenation example", "Michael Sinclair, MD"],
  ],
  vessels: [
    ["facial1.jpg", "Facial vessel example", "Haneef Alibhai, MD"],
    [
      "facial2.jpg",
      "Facial vessel example",
      "Sean Doherty, MD, Boston Plastic Surgery Associates",
    ],
    ["facial3.jpg", "Facial vessel example", "Amir Bajoghli, MD"],
    [
      "facial4.jpg",
      "Facial vessel example",
      "Sean Doherty, MD, Boston Plastic Surgery Associates",
    ],
  ],
} as const;

function SourceExamples({
  photos,
}: {
  photos: readonly (readonly [string, string, string])[];
}) {
  return (
    <div className={styles.examples}>
      {photos.map(([file, label, credit]) => (
        <figure className={styles.example} key={file}>
          <div className={styles.exampleImage}>
            <Image
              src={root + file}
              alt={
                label + " image published by the clinic, courtesy of " + credit
              }
              fill
              sizes="(max-width:720px) 85vw, 24vw"
            />
          </div>
          <figcaption>
            <strong>{label}</strong>
            <span>Courtesy of {credit}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function Story({
  number,
  title,
  description,
  image,
  children,
  link,
}: {
  number: string;
  title: string;
  description: string;
  image: string;
  children?: React.ReactNode;
  link?: string;
}) {
  return (
    <section className={styles.story}>
      <div className={styles.storyTop}>
        <div className={styles.storyPhoto}>
          <Image
            src={root + image}
            alt={title + " imagery published by Brampton Laser Clinic"}
            fill
            sizes="(max-width:720px) 100vw, 52vw"
          />
        </div>
        <div className={styles.storyText}>
          <div className="eyebrow">
            <span />
            Treatment / {number}
          </div>
          <h2>{title}</h2>
          <p>{description}</p>
          <Link
            className={styles.link}
            href={`/treatments/${title.toLowerCase().replaceAll(" ", "-")}`}
          >
            Explore full details <ArrowUpRight size={18} />
          </Link>
          {link && (
            <Link className={styles.link} href={link}>
              See published prices <ArrowUpRight size={18} />
            </Link>
          )}
        </div>
      </div>
      {children}
    </section>
  );
}
export default function TreatmentGallery() {
  return (
    <div className={styles.root}>
      <Story
        number="01"
        title="Hair Removal"
        image="gall-2.jpg"
        link="/price-list"
        description="Explore the clinic’s face and body treatment areas. Its published list includes single sessions and six-session packages. Ask the team about your skin type, area and treatment plan."
      >
        <div className={styles.note}>
          Published photographic examples from outside physicians. These do not
          document outcomes at Brampton Laser Clinic.
        </div>
        <SourceExamples photos={examples.hair} />
      </Story>
      <Story
        number="02"
        title="Skin Rejuvenation"
        image="gall-5.jpg"
        link="/price-list"
        description="The clinic discusses light-based options for the appearance of pigment and visible vessels. Its published photofacial prices cover full face and full face with neck."
      >
        <div className={styles.note}>
          Published examples from outside physicians. Individual results vary
          and these are not documented Brampton Laser Clinic results.
        </div>
        <SourceExamples photos={examples.skin} />
      </Story>
      <Story
        number="03"
        title="Facial Vessels"
        image="gall-6.jpg"
        description="Explore the clinic’s information about visible facial vessels and discuss the areas you would like the team to assess."
      >
        <div className={styles.note}>
          Images below are credited to outside physicians on the original clinic
          page.
        </div>
        <SourceExamples photos={examples.vessels} />
      </Story>
      <section className={styles.more}>
        <div className="eyebrow">
          <span />
          More treatment categories
        </div>
        <h2>
          Beauty, in <em>detail.</em>
        </h2>
        <div className={styles.moreGrid}>
          {[
            ["Lash Lift", "gall-11.jpg"],
            ["Lash Extensions", "gall-12.jpg"],
            ["Microblading", "gall-13.jpg"],
            ["Vascular Lesions", "gall-1.jpg"],
            ["Skin Typing", "gall-3.jpg"],
            ["Dermaloca Facials", "img/f1.jpg"],
          ].map(([label, file]) => (
            <Link
              href={
                label === "Dermaloca Facials"
                  ? "/dermaloca-facials"
                  : label === "Skin Typing"
                    ? "/treatments#technology"
                    : `/treatments/${label === "Vascular Lesions" ? "facial-vessels" : label.toLowerCase().replaceAll(" ", "-")}`
              }
              key={label}
              className={styles.moreCard}
            >
              <div>
                <Image
                  src={root + file}
                  alt={label + " image from the clinic website"}
                  fill
                  sizes="(max-width:720px) 85vw, 30vw"
                />
              </div>
              <h3>
                {label}
                <ArrowUpRight size={24} />
              </h3>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
