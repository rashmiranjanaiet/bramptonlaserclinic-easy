import Header from "./Header";
import SiteFooter from "./SiteFooter";
import Motion from "@/components/animations/Motion";
export default function PageShell({
  title,
  kicker,
  hideHero = false,
  children,
}: {
  title: string;
  kicker: string;
  hideHero?: boolean;
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main id="main">
        {!hideHero && (
          <div className="inner-hero blockpad">
            <div className="eyebrow">
              <span />
              {kicker}
            </div>
            <h1>{title}</h1>
            <div className="red-rule" />
          </div>
        )}
        {children}
      </main>
      <SiteFooter />
      <Motion />
    </>
  );
}
