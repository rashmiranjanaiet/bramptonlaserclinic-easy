"use client";

import { useRef, useSyncExternalStore } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import styles from "./gallery.module.css";

type GalleryTopic = { id: string; name: string; count: number };

function subscribeToHash(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

function getTopicHash() {
  try {
    return decodeURIComponent(window.location.hash.slice(1));
  } catch {
    return "";
  }
}

export default function GalleryTopics({ topics }: { topics: GalleryTopic[] }) {
  const picker = useRef<HTMLDetailsElement>(null);
  const hash = useSyncExternalStore(subscribeToHash, getTopicHash, () => "");
  const active = topics.find((topic) => topic.id === hash) ?? topics[0];

  return (
    <details ref={picker} open className={styles.topicPicker}>
      <summary>
        <span className={styles.showTopics}>Show topics</span>
        <span className={styles.hideTopics}>Hide topics</span>
        <ChevronDown size={18} aria-hidden="true" />
      </summary>
      <nav
        aria-label="Gallery topics"
        className={styles.topics}
        data-lenis-prevent
      >
        {topics.map(({ id, name, count }) => (
          <a
            key={id}
            href={"#" + encodeURIComponent(id)}
            aria-current={id === active?.id ? "location" : undefined}
            onClick={() => {
              if (picker.current) picker.current.open = false;
            }}
          >
            <span className={styles.topicDot} aria-hidden="true" />
            <span>{name}</span>
            <span className={styles.topicCount} aria-label={count + " images"}>
              {count}
            </span>
            <ChevronRight size={15} aria-hidden="true" />
          </a>
        ))}
      </nav>
    </details>
  );
}
