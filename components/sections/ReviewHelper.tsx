"use client";
import { useState } from "react";

const services = [
  "laser hair removal",
  "skin rejuvenation",
  "lash extensions",
  "lash lift",
  "microblading",
  "facial vessel treatment",
  "skin typing consultation",
  "vascular lesion consultation",
  "Dermalogica facial",
];
const prompts = services
  .flatMap((service) => [
    `What was your experience booking and arriving for ${service}?`,
    `What did the team explain about ${service} before your appointment?`,
    `How comfortable did you feel during your ${service} visit?`,
  ])
  .concat([
    "What stood out about the clinic’s cleanliness and atmosphere?",
    "How did the team answer your questions about pricing or aftercare?",
    "What would you want another visitor to know about your experience?",
  ]);
const maps =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(
    "Brampton Laser Clinic, 10416 Airport Rd, Brampton, ON L6R 3J6, Canada",
  );
export default function ReviewHelper() {
  const [index, setIndex] = useState(0);
  return (
    <section
      className="review-helper"
      aria-label="Google reviews and review writing prompts"
    >
      <div className="eyebrow">
        <span />
        Google Maps
      </div>
      <h2>Reviews from visitors</h2>
      <p>
        Read current reviews on Google Maps, or use a prompt to describe your
        own visit in your own words.
      </p>
      <a
        className="textlink"
        href={maps}
        target="_blank"
        rel="noopener noreferrer"
      >
        Read Google reviews ↗
      </a>
      <div className="review-prompt">
        <label htmlFor="review-prompt-choice">Choose a writing prompt</label>
        <select
          id="review-prompt-choice"
          value={index}
          onChange={(e) => setIndex(Number(e.target.value))}
        >
          {prompts.map((prompt, i) => (
            <option value={i} key={prompt}>
              {String(i + 1).padStart(2, "0")} — {prompt}
            </option>
          ))}
        </select>
        <p>{prompts[index]}</p>
        <a
          className="textlink"
          href={maps}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open Google Maps to write your review ↗
        </a>
      </div>
    </section>
  );
}
