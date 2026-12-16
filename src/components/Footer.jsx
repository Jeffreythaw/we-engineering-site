import React from "react";
import { Link } from "react-router-dom";
import { Clock3, MapPin, Phone } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { COMPANY, mapsSearchUrl } from "../data/company";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Leadership", href: "/leadership" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
];

const services = [
  "ACMV maintenance",
  "ACMV installation",
  "Central chiller plant works",
  "Chilled water systems",
  "BMS-related works",
];

const Footer = () => {
  return (
    <footer
      id="contact"
      className="mt-0 border-t border-primary-dark bg-primary-dark text-on-primary"
    >
      <div className="we-container py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.9fr_1.1fr]">
          <div>
            <BrandLogo size="sm" tone="inverse" />
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/80">
              ACMV maintenance and installation for commercial and industrial
              facilities in Singapore.
            </p>
            <a
              href={`tel:${COMPANY.phoneTel}`}
              className="we-btn we-btn-primary mt-6 bg-accent border-accent hover:bg-primary hover:border-primary"
            >
              Call {COMPANY.phoneDisplay}
            </a>
            <p className="mt-4 text-sm text-white/70">UEN {COMPANY.uen}</p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60">
              Quick links
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60">
              Services
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              {services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60">
              Contact
            </h4>
            <div className="mt-4 space-y-4 text-sm text-white/80">
              <p className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-accent" />
                <span>{COMPANY.addressDisplay}</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-accent" />
                <a href={`tel:${COMPANY.phoneTel}`} className="hover:text-white">
                  {COMPANY.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Clock3 size={18} className="shrink-0 text-accent" />
                <span>{COMPANY.hoursDisplay}</span>
              </p>
              <a
                href={mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-touch items-center text-sm font-semibold text-white underline underline-offset-4"
              >
                Open in Maps
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-card border border-white/15 bg-primary/40">
          <iframe
            title="WE Engineering Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1994.4934951136814!2d103.75720113814559!3d1.3371481252415036!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da106e2359f501%3A0xe711c6cdf0d7a4ad!2sSingapore%20658065!5e0!3m2!1sen!2ssg!4v1716355048575!5m2!1sen!2ssg"
            width="100%"
            height="260"
            className="block border-0"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY.legalName}. All rights
            reserved.
          </p>
          <p>
            Personal data from enquiries is used only to reply — see{" "}
            <Link to="/privacy" className="underline underline-offset-2 hover:text-white">
              Privacy
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
