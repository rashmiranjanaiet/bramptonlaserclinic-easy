"use client";
import { useState, useEffect } from "react";
import { services, phone, tel } from "@/data/clinic";
import { ArrowUpRight } from "lucide-react";

export function Consultation() {
  const [name, setTreatment] = useState(""),
    [review, setReviewed] = useState(false);
  useEffect(() => {
    const selected = new URLSearchParams(location.search).get("service");
    if (selected !== null && services[Number(selected)])
      setTreatment(services[Number(selected)].name);
    function pick(e: Event) {
      setTreatment((e as CustomEvent).detail);
      setReviewed(false);
    }
    window.addEventListener("selectService", pick);
    return () => window.removeEventListener("selectService", pick);
  }, []);
  return (
    <form
      method="dialog"
      onChange={() => setReviewed(false)}
      onSubmit={(e) => {
        e.preventDefault();
        setReviewed(true);
      }}
    >
      <label>
        Name
        <input name="name" autoComplete="name" required pattern=".*\S.*" />
      </label>
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        Phone
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          pattern="(?:[+0-9 .\(\)\-]*[0-9]){10,15}"
          title="Enter 10–15 digits, ending in a digit"
          required
        />
      </label>
      <label>
        Treatment
        <select
          value={name}
          required
          onChange={(e) => setTreatment(e.target.value)}
        >
          <option value="">Select a treatment</option>
          {services.map((s) => (
            <option key={s.name}>{s.name}</option>
          ))}
        </select>
      </label>
      <label className="wide">
        Message (optional)
        <textarea
          rows={3}
          placeholder="Please leave out sensitive medical information."
        />
      </label>
      <button className="cta">
        Check details <ArrowUpRight size={17} />
      </button>
      <div role="status" className="wide">
        {review && (
          <>
            Your details are complete. Nothing has been sent or booked. Call{" "}
            <a className="underline" href={tel}>
              {phone}
            </a>{" "}
            to discuss {name}.
          </>
        )}
      </div>
    </form>
  );
}
