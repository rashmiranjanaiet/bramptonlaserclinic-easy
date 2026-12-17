import PageShell from "@/components/layout/PageShell";
import Image from "next/image";
import { ArrowUpRight, Phone } from "lucide-react";
import { maps, phone, tel } from "@/data/clinic";
export const metadata = {
  title: "Testimonials | Brampton Laser Clinic",
  description:
    "Find Google reviews for Brampton Laser Clinic or contact the team with questions about treatments.",
  alternates: { canonical: "/testimonials" },
};
export default function Page() {
  return (
    <PageShell title="Testimonials" kicker="Client stories" hideHero>
      <section className="client-stories" data-live>
        <div className="stories-art">
          <Image
            src="/images/portrait.jpg"
            alt="Studio portrait"
            fill
            preload
            sizes="(max-width: 680px) 80vw, 38vw"
          />
        </div>
        <div className="stories-copy">
          <div className="clinic-label">Client stories</div>
          <h1>Testimonials</h1>
          <p>
            We’ll share client stories here soon. In the meantime, you can read
            reviews on Google or call us with questions about your visit.
          </p>
          <a
            className="finder-action"
            href={maps}
            target="_blank"
            rel="noopener noreferrer"
          >
            Read Google reviews
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <a className="stories-phone" href={tel}>
            <Phone size={16} aria-hidden="true" />
            {phone}
          </a>
        </div>
      </section>
    </PageShell>
  );
}
