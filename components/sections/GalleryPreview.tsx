import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { beforeAfterPath } from "@/data/clinic";
import { originalImages } from "@/data/originalImages";
import styles from "./GalleryPreview.module.css";

const images = originalImages
  .filter(
    (item) =>
      item.kind === "photo" &&
      ["Homepage & Banners", "Clinic & Services"].includes(item.category),
  )
  .slice(0, 8);
export default function GalleryPreview() {
  return (
    <section className="blockpad" id="gallery-preview">
      <div className={styles.header}>
        <div>
          <div className="eyebrow">
            <span />
            Original clinic imagery
          </div>
          <h2>
            Explore the <em>gallery.</em>
          </h2>
          <p>
            Photographs and treatment visuals from the clinic’s original
            website, collected in one browsable archive.
          </p>
        </div>
        <a href={beforeAfterPath} className="textlink">
          View all images <ArrowUpRight size={18} />
        </a>
      </div>
      <div className={styles.grid}>
        {images.map((item) => (
          <a href={beforeAfterPath} key={item.src} className={styles.tile}>
            <Image
              src={item.src}
              alt={`${item.category} image from the original clinic website`}
              fill
              sizes="(max-width:760px) 45vw, 23vw"
              loading="lazy"
            />
            <span>{item.category}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
