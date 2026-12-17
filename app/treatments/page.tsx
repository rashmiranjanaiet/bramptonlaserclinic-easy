import PageShell from "@/components/layout/PageShell";
import { Treatments } from "@/components/sections/Treatments";
import { Technology } from "@/components/sections/Technology";
import { Book } from "@/components/ui/Book";
import Image from "next/image";

export const metadata = {
  title: "Treatments | Brampton Laser Clinic",
  description:
    "Explore laser hair removal, skin rejuvenation, lashes, microblading, facial vessels and facials at Brampton Laser Clinic.",
  alternates: { canonical: "/treatments" },
};

export default function Page() {
  return (
    <PageShell title="Treatments" kicker="Explore our services" hideHero>
      <section className="collection" aria-label="Explore our services">
        <Image
          src="/images/treatments/radiant-beauty-collage.webp"
          alt="Collage showing beauty and skin treatments"
          fill
          preload
          sizes="100vw"
        />
        <div className="collection-copy">
          <span className="eyebrow">
            <span />
            Our Services
          </span>
          <h1>Treatments</h1>
        </div>
      </section>
      <Treatments />
      <Technology />
      <section className="blockpad closing">
        <h2>
          Find your <em>next step.</em>
        </h2>
        <p>
          Ask our team about suitability, options and availability for your
          treatment.
        </p>
        <Book />
      </section>
    </PageShell>
  );
}
