import PageShell from "@/components/layout/PageShell";
import Portrait from "@/components/animations/Portrait";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { treatmentDetails } from "@/data/treatmentDetails";
import HairRemovalDetail from "@/components/sections/HairRemovalDetail";
import SkinRejuvenationDetail from "@/components/sections/SkinRejuvenationDetail";
import FacialVesselsDetail from "@/components/sections/FacialVesselsDetail";
import TreatmentTransitionHero from "@/components/sections/TreatmentTransitionHero";

export function generateStaticParams() {
  return treatmentDetails
    .filter(({ slug }) => slug !== "overview")
    .map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detail = treatmentDetails.find((item) => item.slug === slug);
  return {
    title: `${detail?.title ?? "Treatment"} | Brampton Laser Clinic`,
    description: detail?.intro,
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detail = treatmentDetails.find((item) => item.slug === slug);
  if (!detail) notFound();
  if (slug === "hair-removal")
    return (
      <PageShell title="Hair Removal" kicker="Treatment guide" hideHero>
        <HairRemovalDetail />
      </PageShell>
    );
  if (slug === "skin-rejuvenation")
    return (
      <PageShell title="Skin Rejuvenation" kicker="Treatment guide" hideHero>
        <SkinRejuvenationDetail />
      </PageShell>
    );
  if (slug === "facial-vessels")
    return (
      <PageShell title="Facial Vessels" kicker="Treatment guide" hideHero>
        <FacialVesselsDetail />
      </PageShell>
    );
  const imageHero =
    slug === "lash-lift" ||
    slug === "lash-extensions" ||
    slug === "microblading";
  return (
    <PageShell
      title={detail.title}
      kicker="Treatment guide"
      hideHero={imageHero}
    >
      <div className="treatment-detail blockpad">
        <div
          className="treatment-detail-intro"
          style={{
            viewTransitionName:
              "service-" +
              (
                {
                  "lash-extensions": 2,
                  "lash-lift": 3,
                  microblading: 4,
                } as Record<string, number>
              )[slug],
          }}
        >
          <div>
            <a href="/treatments" className="eyebrow">
              <span />
              Treatments
            </a>
            <h1 className="lash-detail-title">{detail.title}</h1>
            <p>{detail.intro}</p>
            <Link className="cta" href="/location#consultation">
              Ask about this treatment ↗
            </Link>
          </div>
          <div
            className={`treatment-detail-image ${slug === "overview" ? "treatment-detail-waist" : ""}`}
          >
            <Image
              src={
                detail.image.startsWith("/")
                  ? detail.image
                  : `/original-images/images/${detail.image}`
              }
              alt={`${detail.title} treatment imagery`}
              fill
              sizes="(max-width:760px) 90vw, 42vw"
            />
            <Portrait water />
          </div>
        </div>
        {imageHero && <TreatmentTransitionHero kind={slug} />}
        {detail.sections.length > 0 && (
          <div className="treatment-detail-sections">
            {detail.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                <p>{section.body}</p>
              </section>
            ))}
          </div>
        )}
        <div className="treatment-detail-actions">
          <Link className="textlink" href="/treatments">
            ← All treatments
          </Link>
          <Link className="textlink" href="/location#consultation">
            Ask about this treatment ↗
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
