import { Phone } from "lucide-react";
import { tel } from "@/data/clinic";
export function Book() {
  return (
    <a
      className="cta"
      href={tel}
      aria-label="Call Brampton Laser Clinic to book a consultation"
    >
      Book Consultation <Phone size={19} />
    </a>
  );
}
