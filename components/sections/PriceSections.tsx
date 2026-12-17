"use client";
import Image from "next/image";
import { motion } from "motion/react";
import { Phone } from "lucide-react";
import { phone, tel } from "@/data/clinic";

import { priceSections } from "@/data/priceSections";

export default function PriceSections() {
  return (
    <section className="blockpad price-sections">
      <div className="price-intro">
        <div className="eyebrow">
          <span />
          Treatment rates
        </div>
        <h2>
          Explore our <em>services.</em>
        </h2>
        <p>
          Prices shown are from the clinic’s published list. Please call to
          confirm current rates and availability.
        </p>
      </div>
      {priceSections.map((section, i) => (
        <motion.article
          id={
            "facial" in section
              ? "photo-facials"
              : i === 0
                ? "hair-removal"
                : undefined
          }
          className={`price-feature ${i % 2 ? "price-feature-reverse" : ""}`}
          key={section.title}
          initial={{ opacity: 0, scale: 0.88, y: 50 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <div className="price-feature-table">
            <span className="price-index">0{i + 1} / 05</span>
            <h3>{section.title}</h3>
            <div className="price-table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Service</th>
                    <th>
                      {"facial" in section ? "Single treatment" : "1 treatment"}
                    </th>
                    <th>
                      {"facial" in section ? "4 treatments" : "6 treatments"}
                      <small>Discounted</small>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {section.rows.map(([name, single, packagePrice]) => (
                    <tr key={name}>
                      <td>{name}</td>
                      <td>${single}</td>
                      <td>${packagePrice}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="price-feature-image">
            <Image
              src={`/images/price-list/${section.image}`}
              alt={`${section.title} studio portrait`}
              fill
              sizes="(max-width:760px) 92vw, 43vw"
            />
          </div>
        </motion.article>
      ))}
      <div className="price-note">
        <p>
          Prices are subject to change. The clinic can help you choose a
          treatment plan for your needs.
        </p>
        <a className="textlink" href={tel}>
          <Phone size={18} />
          {phone}
        </a>
      </div>
    </section>
  );
}
