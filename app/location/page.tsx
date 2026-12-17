import PageShell from "@/components/layout/PageShell";
import { Consultation } from "@/components/sections/Consultation";
import { address, phone, tel } from "@/data/clinic";
import { MapPin, Phone, ArrowUpRight } from "lucide-react";
export const metadata = {
  title: "Location & Contact | Brampton Laser Clinic",
  description:
    "Find Brampton Laser Clinic at 10416 Airport Rd, Brampton, Ontario. Call 647-709-2737 to discuss an appointment.",
  alternates: { canonical: "/location" },
};
export default function Page() {
  return (
    <PageShell title="Location" kicker="Visit us in Brampton" hideHero>
      <section className="blockpad split location-main">
        <div>
          <h2>
            Come <em>find us.</em>
          </h2>
          <p>
            10416 Airport Rd
            <br />
            Brampton, ON L6R 3J6
          </p>
          <a
            className="row"
            href={
              "https://www.google.com/maps/search/?api=1&query=" +
              encodeURIComponent(address)
            }
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin />
            Get directions
            <ArrowUpRight />
          </a>
          <a className="row" href={tel}>
            <Phone />
            {phone}
            <ArrowUpRight />
          </a>
          <p>
            Call to confirm opening hours and appointment availability before
            visiting.
          </p>
        </div>
        <div
          className="map-panel"
          aria-label="Satellite map of Brampton Laser Clinic"
        >
          <iframe
            title="Brampton Laser Clinic satellite map"
            src={
              "https://maps.google.com/maps?q=" +
              encodeURIComponent(
                "Brampton Laser Clinic, 10416 Airport Rd, Brampton, ON L6R 3J6, Canada",
              ) +
              "&t=k&z=17&output=embed"
            }
            loading="eager"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="map-intro" aria-hidden="true">
            <div className="map-lines" />
            <MapPin size={44} />
            <strong>Brampton Laser Clinic</strong>
            <span>{address}</span>
          </div>
        </div>
      </section>
      <section id="consultation" className="blockpad split">
        <div>
          <div className="eyebrow">
            <span />
            Get in touch
          </div>
          <h2>
            Book a <em>Consultation</em>
          </h2>
          <p>
            This demo form checks your details on this device. It does not send
            a request or reserve a time. Please call the clinic to arrange your
            visit.
          </p>
          <a className="textlink" href={tel}>
            <Phone size={18} />
            {phone}
          </a>
        </div>
        <Consultation />
      </section>
    </PageShell>
  );
}
