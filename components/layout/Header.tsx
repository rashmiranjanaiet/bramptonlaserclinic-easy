"use client";
import { ArrowUpRight, MapPin, Phone, X } from "lucide-react";
import {
  address,
  navigationHref,
  services,
  serviceHref,
  phone,
  tel,
} from "@/data/clinic";
import { useRef } from "react";
import { usePathname } from "next/navigation";
import Wordmark from "./Wordmark";

const groups = [
  { title: "Explore care", pages: ["Home", "Treatments", "Price List"] },
  {
    title: "Results & research",
    pages: ["Before & After", "Clinical Studies", "Testimonials"],
  },
  { title: "Plan a visit", pages: ["Location"] },
];

export default function Header() {
  const path = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  function pageLink(label: string, href: string) {
    return (
      <a
        key={href}
        aria-current={path === href ? "page" : undefined}
        href={href}
      >
        {label}
        <ArrowUpRight aria-hidden="true" size={17} />
      </a>
    );
  }
  return (
    <header className="clinic-bar" data-route={path}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="bar-start">
        <button
          className="menu-toggle"
          aria-haspopup="dialog"
          aria-controls="clinic-menu"
          aria-label="Menu"
          onClick={() => menu.current?.showModal()}
        >
          <svg
            viewBox="0 0 30 20"
            width="28"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M0 5h30M0 14h21" />
          </svg>
          <span>Menu</span>
        </button>
        <a href="/location" className="bar-place">
          <MapPin size={17} aria-hidden="true" />
          Brampton, ON
        </a>
      </div>
      <Wordmark />
      <div className="bar-end">
        <a className="bar-call" href={tel}>
          <Phone size={16} aria-hidden="true" />
          {phone}
        </a>
        <a
          className="bar-book"
          href={tel}
          aria-label="Call Brampton Laser Clinic to book a consultation"
        >
          <span>
            Book<span> consultation</span>
          </span>
          <ArrowUpRight aria-hidden="true" size={17} />
        </a>
      </div>
      <dialog
        ref={menu}
        id="clinic-menu"
        aria-label="Clinic menu"
        data-lenis-prevent
        onClick={(event) => {
          if (
            event.target === event.currentTarget ||
            (event.target as Element).closest("a")
          )
            menu.current?.close();
        }}
      >
        <div className="menu-sheet">
          <div className="menu-head">
            <span>Menu</span>
            <button
              aria-label="Close menu"
              onClick={() => menu.current?.close()}
            >
              <X size={23} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Main" className="menu-content">
            <section className="menu-chapters">
              {groups.map(({ title, pages }) => (
                <section key={title}>
                  <h2 className="clinic-label">{title}</h2>
                  {pages.map((label) => pageLink(label, navigationHref(label)))}
                </section>
              ))}
            </section>
            <section className="menu-care">
              <h2 className="clinic-label">Treatment directory</h2>
              {pageLink("Overview", "/treatments/overview")}
              {services.map((service, i) =>
                pageLink(service.name, serviceHref(i)),
              )}
            </section>
          </nav>
          <div className="menu-foot">
            <a href="/location">
              <MapPin size={18} aria-hidden="true" />
              {address}
            </a>
            <a href={tel}>
              <Phone size={16} aria-hidden="true" />
              {phone}
            </a>
          </div>
        </div>
      </dialog>
      <div className="reading" aria-hidden="true" />
    </header>
  );
}
