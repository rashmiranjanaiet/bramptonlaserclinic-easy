import PageShell from "@/components/layout/PageShell";
import Image from "next/image";
import { overviewAudience } from "@/data/overviewAudience";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "../overview.module.css";

export function generateStaticParams() {
  return [{ audience: "women" }, { audience: "men" }];
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ audience: string }>;
}) {
  const { audience } = await params;
  return {
    title: `${audience === "women" ? "Women" : "Men"} | Treatment Overview | Brampton Laser Clinic`,
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ audience: string }>;
}) {
  const { audience } = await params;
  if (audience !== "women" && audience !== "men") notFound();
  const women = audience === "women";
  return (
    <PageShell
      title={women ? "Women" : "Men"}
      kicker="Treatment overview"
      hideHero
    >
      <section
        className={`${styles.audienceHero} ${women ? styles.womenHero : styles.menHero}`}
      >
        <Image
          src={
            women
              ? "/images/treatment-overview/women-final.webp"
              : "/images/treatment-overview/men-final.webp"
          }
          width={women ? 2172 : 358}
          height={women ? 724 : 539}
          preload
          sizes={women ? "100vw" : "(max-width:760px) 100vw, 48vw"}
          alt={women ? "Woman beauty portrait" : "Man portrait"}
        />
        <div className={styles.audienceHeroCopy}>
          <div className="eyebrow">
            <span />
            Treatment overview
          </div>
          <h1>{women ? "Women" : "Men"}</h1>
          <p>Explore treatments and care options.</p>
        </div>
      </section>
      <section className={styles.audienceContent}>
        <div className={styles.audienceHeading}>
          <h2>{women ? "Women" : "Men"}</h2>
          <Link href="/treatments/overview">← Back to Overview</Link>
        </div>
        <div className={styles.audienceSections}>
          {overviewAudience[audience].map(([title, body]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
