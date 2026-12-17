import Wordmark from "./Wordmark";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import {
  address,
  maps,
  links,
  navigationHref,
  phone,
  tel,
} from "@/data/clinic";
import SocialLink from "./SocialLink";
import styles from "./SiteFooter.module.css";

export default function SiteFooter({
  id = "location-footer",
}: {
  id?: string;
}) {
  return (
    <footer id={id} className={styles.footer}>
      <div className={styles.columns}>
        <div className={styles.brand}>
          <Wordmark onDark />
          <div
            className={styles.socials}
            role="group"
            aria-label="Social media"
          >
            <SocialLink platform="Instagram" />
            <SocialLink platform="Facebook" />
          </div>
        </div>
        <div>
          <h2>Explore</h2>
          <ul className={styles.links} aria-label="Footer links">
            {links.map((label) => (
              <li key={label}>
                <a href={navigationHref(label)}>{label}</a>
              </li>
            ))}
            <li>
              <a href="/motion">
                Motion Studio <ArrowUpRight size={14} />
              </a>
            </li>
          </ul>
        </div>
        <div className={styles.contact}>
          <h2>Visit &amp; contact</h2>
          <a href={maps} target="_blank" rel="noopener noreferrer">
            <MapPin aria-hidden="true" />
            {address}
          </a>
          <a href={tel}>
            <Phone aria-hidden="true" />
            {phone}
          </a>
          <a
            className={styles.reviews}
            href={maps}
            target="_blank"
            rel="noopener noreferrer"
          >
            Read Google reviews <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
      <small>© Brampton Laser Clinic</small>
    </footer>
  );
}
