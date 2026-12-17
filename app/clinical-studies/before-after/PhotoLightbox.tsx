"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play, X } from "lucide-react";
import { createPortal } from "react-dom";
import styles from "./gallery.module.css";

export default function PhotoLightbox({
  images,
  startIndex,
  topic,
}: {
  images: string[];
  startIndex: number;
  topic: string;
}) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(startIndex);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "ArrowLeft")
        setIndex((value) => (value - 1 + images.length) % images.length);
      if (event.key === "ArrowRight")
        setIndex((value) => (value + 1) % images.length);
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open, images.length]);
  useEffect(() => {
    if (!open || !playing || images.length < 2) return;
    const timer = window.setInterval(
      () => setIndex((value) => (value + 1) % images.length),
      3500,
    );
    return () => window.clearInterval(timer);
  }, [open, playing, images.length]);
  const label = `${topic} image ${index + 1}`;
  return (
    <>
      <button
        type="button"
        className={styles.photoButton}
        onClick={() => {
          setIndex(startIndex);
          setPlaying(true);
          setOpen(true);
        }}
        aria-label={`Enlarge ${topic} image ${startIndex + 1}`}
      >
        <Image
          src={images[startIndex]}
          alt={`${topic} image ${startIndex + 1}`}
          fill
          sizes="(max-width: 760px) 43vw, (max-width: 1060px) 29vw, 235px"
          loading="lazy"
        />
      </button>
      {open &&
        createPortal(
          <div
            className={styles.lightbox}
            role="presentation"
            onClick={() => setOpen(false)}
          >
            <div
              className={styles.lightboxPanel}
              role="dialog"
              aria-modal="true"
              aria-label={`${topic} slideshow`}
              onClick={(event) => event.stopPropagation()}
            >
              <div className={styles.lightboxLabels}>
                <span>Before</span>
                <span>After</span>
              </div>
              <div className={styles.lightboxImage}>
                <Image
                  key={images[index]}
                  src={images[index]}
                  alt={label}
                  fill
                  sizes="(max-width: 760px) 90vw, 1100px"
                />
              </div>
              <div className={styles.lightboxBar}>
                <span>
                  {index + 1} / {images.length} · {topic}
                </span>
                <div className={styles.lightboxControls}>
                  <button
                    type="button"
                    onClick={() =>
                      setIndex(
                        (value) => (value - 1 + images.length) % images.length,
                      )
                    }
                    aria-label="Previous image"
                  >
                    <ChevronLeft />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPlaying((value) => !value)}
                    aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                  >
                    {playing ? <Pause /> : <Play />}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setIndex((value) => (value + 1) % images.length)
                    }
                    aria-label="Next image"
                  >
                    <ChevronRight />
                  </button>
                </div>
                <button
                  type="button"
                  className={styles.lightboxClose}
                  onClick={() => setOpen(false)}
                  aria-label="Close slideshow"
                >
                  Close <X size={22} />
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
