import Header from "@/components/layout/Header";
import SiteFooter from "@/components/layout/SiteFooter";
import TreatmentFinder from "@/components/sections/TreatmentFinder";
import { Compare } from "@/components/sections/Compare";
import Motion from "@/components/animations/Motion";
import {
  site,
  phone,
  tel,
  address,
  skinTypingPath,
  beforeAfterPath,
} from "@/data/clinic";
import WelcomeMosaic from "@/components/sections/WelcomeMosaic";
import Link from "next/link";
import {
  ArrowUpRight,
  Phone,
  BookOpen,
  MapPin,
  Images,
  ScrollText,
} from "lucide-react";

const shortcuts = [
  { title: "View pricing", icon: ScrollText, href: "/price-list" },
  { title: "Before & after", icon: Images, href: beforeAfterPath },
  { title: "Clinical studies", icon: BookOpen, href: "/clinical-studies" },
  { title: "Plan your visit", icon: MapPin, href: "/location" },
];

export default function Home() {
  return (
    <div id="home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Brampton Laser Clinic",
            url: site,
            telephone: "+16477092737",
            address,
            logo: site + "/logo/logo2.png",
          }),
        }}
      />
      <noscript>
        <style>
          {
            ".clinic-bar .menu-toggle,.finder .concern-list,.finder .concern-select,.results button,.compare input,.compare svg{display:none} .compare div{width:50%;clip-path:none!important}.compare div:nth-child(2){left:50%;overflow:hidden}"
          }
        </style>
      </noscript>
      <Header />
      <main id="main">
        <TreatmentFinder />
        <section className="visit-links" aria-label="Clinic resources">
          {shortcuts.map(({ title, icon: Icon, href }) => (
            <Link key={href} href={href}>
              <Icon aria-hidden="true" strokeWidth={1.3} />
              {title}
              <ArrowUpRight aria-hidden="true" strokeWidth={1.5} />
            </Link>
          ))}
        </section>
        <section className="blockpad split" id="clinical-studies">
          <div>
            <div className="eyebrow">
              <span />
              Research library
            </div>
            <h2>
              Explore the <em>studies</em>
            </h2>
            {[
              ["Hair Removal", "/clinical-studies/hair-removal"],
              ["Vascular Lesions", "/clinical-studies/vascular-lesions"],
              ["Skin Typing", skinTypingPath],
              ["Photorejuvenation", "/clinical-studies/photorejuvenation"],
            ].map(([l, href]) => (
              <Link key={l} href={href} className="row">
                {l}
                <ArrowUpRight />
              </Link>
            ))}
          </div>
          <Compare />
        </section>
        <WelcomeMosaic>
          <div>
            <div className="eyebrow">
              <span />
              Brampton, Ontario
            </div>
            <h2>
              Visit <em>the clinic</em>
            </h2>
            <p>
              At Brampton Laser Clinic, you’ll find beauty treatments in a
              private and relaxing atmosphere. From laser hair removal to lash
              lifts, our team can help you explore your options.
            </p>
            <div className="visit-contact">
              <a className="textlink" href="/location">
                <MapPin size={18} />
                {address}
              </a>
              <a className="textlink" href={tel}>
                <Phone size={18} />
                {phone}
              </a>
            </div>
          </div>
        </WelcomeMosaic>
      </main>
      <SiteFooter id="location" />
      <Motion />
    </div>
  );
}
