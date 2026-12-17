import PageShell from "@/components/layout/PageShell";
import ClinicalOpening from "./ClinicalOpening";
import ClinicalContent from "./ClinicalContent";
export const metadata = {
  title: "Clinical Studies | Brampton Laser Clinic",
  description: "Browse clinical studies and research PDFs by treatment topic.",
  alternates: { canonical: "/clinical-studies" },
};
export default function Page() {
  return (
    <PageShell title="Clinical Studies" kicker="Research library" hideHero>
      <ClinicalOpening />
      <ClinicalContent />
    </PageShell>
  );
}
