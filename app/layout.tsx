import { GeistSans } from "geist/font/sans";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "lenis/dist/lenis.css";
import "./globals.css";
import { site } from "@/data/clinic";
const title = "Brampton Laser Clinic | Laser Hair Removal & Skin Rejuvenation";
const description =
  "Explore hair removal, skin rejuvenation, lashes and facials at Brampton Laser Clinic in Brampton, Ontario. View prices and contact the clinic.";
export const metadata = {
  metadataBase: new URL(site),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, images: ["/images/portrait.jpg"] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" className={GeistSans.className}>
      <body>{children}</body>
    </html>
  );
}
