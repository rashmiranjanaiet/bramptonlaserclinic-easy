import Image from "next/image";
import { ArrowDown } from "lucide-react";
import PageShell from "@/components/layout/PageShell";
import { beforeAfterPath } from "@/data/clinic";
import { originalImages } from "@/data/originalImages";
import GalleryTopics from "./GalleryTopics";
import PhotoLightbox from "./PhotoLightbox";
import styles from "./gallery.module.css";

export const metadata = {
  title: "Before & After | Brampton Laser Clinic",
  description:
    "Browse before-and-after examples, treatment photographs, and images from the original Brampton Laser Clinic website.",
  alternates: { canonical: beforeAfterPath },
};

const topicNames: Record<string, string> = {
  "Fractional Non": "Non-ablative Fractional",
  Pigmented: "Pigmentation",
};

const sourcePhotos = Object.groupBy(
  originalImages.filter((image) => image.kind === "photo"),
  (image) => image.category,
);
const photoOrder = new Intl.Collator("en", { numeric: true });
const collections = Object.entries(sourcePhotos).map(([category, images]) => ({
  id: "gallery-" + category,
  name: topicNames[category] ?? category,
  images: (images ?? []).sort((a, b) => photoOrder.compare(a.label, b.label)),
}));
const photoCount = collections.reduce(
  (sum, group) => sum + group.images.length,
  0,
);

export default function BeforeAfter() {
  return (
    <PageShell title="Before & After" kicker="Clinical Studies" hideHero>
      <section className={styles.hero} aria-labelledby="gallery-title">
        <figure className={styles.banner}>
          <div data-open-photo className={styles.bannerImage}>
            <Image
              src="/images/gallery-before-after.webp"
              alt="Side-by-side facial skin comparison"
              fill
              preload
              sizes="100vw"
            />
          </div>
        </figure>
        <div className={styles.heroHead}>
          <div>
            <div className="eyebrow">
              <span />
              Clinical Studies
            </div>
            <h1 id="gallery-title">
              Clinical Studies <em>Before &amp; After</em>
            </h1>
          </div>
          <a href="#gallery-library" className={styles.jump}>
            Browse by topic <ArrowDown size={17} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section
        id="gallery-library"
        className={styles.library}
        aria-labelledby="gallery-library-title"
      >
        <div className={styles.libraryHead}>
          <div>
            <h2 id="gallery-library-title">Explore by topic</h2>
            <p>
              Browse the original clinic image archive. Some treatment examples
              are credited to outside practitioners and are not documented
              Brampton Laser Clinic results.
            </p>
          </div>
          <span className={styles.total}>
            <b data-count={photoCount}>{photoCount}</b> images across{" "}
            {collections.length} topics
          </span>
        </div>
        <div className={styles.layout}>
          <GalleryTopics
            topics={collections.map(({ id, name, images }) => ({
              id,
              name,
              count: images.length,
            }))}
          />
          <div className={styles.results}>
            {collections.map(({ id, name, images }) => (
              <section
                key={id}
                id={id}
                className={styles.panel}
                aria-labelledby={id + "-title"}
                tabIndex={-1}
              >
                <div className={styles.panelHead}>
                  <h3 id={id + "-title"}>{name}</h3>
                  <span>{images.length} images</span>
                </div>
                <div className={styles.grid}>
                  {images.map((image, index) => {
                    const label = `${name} image ${index + 1}`;
                    return (
                      <figure key={image.src} className={styles.photo}>
                        <PhotoLightbox
                          images={images.map((photo) => photo.src)}
                          startIndex={index}
                          topic={name}
                        />
                      </figure>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
