import Atmosphere from "@/components/animations/Atmosphere";
import PageShell from "@/components/layout/PageShell";
import Image from "next/image";
import PriceSections from "@/components/sections/PriceSections";

export const metadata = {
  title: "Price List | Brampton Laser Clinic",
  description:
    "View published hair removal and photo facial treatment rates. Call the clinic to confirm current prices.",
  alternates: { canonical: "/price-list" },
};

export default function Page() {
  return (
    <PageShell title="Price List" kicker="Published treatment rates" hideHero>
      <section className="price-hero">
        <Image
          src="/images/price-list/hero.webp"
          alt="Relaxed studio portrait"
          fill
          priority
          sizes="100vw"
        />
        <Atmosphere effect={53} />
        <div className="price-hero-copy">
          <div className="eyebrow">
            <span />
            Published treatment rates
          </div>
          <h1>Price List</h1>
          <p>Thoughtful care, clear pricing.</p>
        </div>
      </section>
      <PriceSections />
    </PageShell>
  );
}
