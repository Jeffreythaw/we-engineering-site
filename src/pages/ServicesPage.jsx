import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SEO from "../components/SEO";
import Footer from "../components/Footer";
import { SERVICES } from "../data/services";

const ServicesPage = () => (
  <div className="w-full bg-bg">
    <SEO
      title="Services"
      description="WE Engineering ACMV maintenance, installation, chiller plant, chilled water, and BMS-related works in Singapore."
      path="/services"
      image="https://we-engineering.net/hero-plant.jpg"
    />

    <section className="we-section bg-bg-alt">
      <div className="we-container">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          Services
        </p>
        <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h1 className="text-hero-sm font-semibold text-ink md:text-hero">
              ACMV services we deliver
            </h1>
            <p className="mt-4 text-sm leading-7 text-muted">
              Each line below is work WE Engineering delivers in Singapore. Prices
              are not listed on the website — engagement starts with a site survey
              and quotation.
            </p>
          </div>
          <Link to="/contact" className="we-btn we-btn-primary">
            Request a site survey
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>

    <main className="we-section">
      <div className="we-container grid gap-4 md:grid-cols-2">
        {SERVICES.map((service) => (
          <article key={service.key} className="we-card p-6">
            <h2 className="text-card font-semibold text-ink">{service.title}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{service.description}</p>
            {service.walkthrough && <Link className="text-accent underline" to={service.walkthrough}>3D Maintenance Walkthrough</Link>}
            <h3 className="mt-5 text-sm font-semibold text-ink">What is included</h3>
            <ul className="mt-2 space-y-2 text-sm leading-6 text-muted">
              {service.includes.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <p className="mt-5 border-t border-border pt-4 text-sm text-muted">
              <span className="font-semibold text-ink">How engagement starts: </span>
              {service.engagement}
            </p>
          </article>
        ))}
      </div>
    </main>

    <Footer />
  </div>
);

export default ServicesPage;
