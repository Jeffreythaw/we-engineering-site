import React from "react";
import { Link } from "react-router-dom";
import { SERVICES } from "../data/services";

const Services = () => (
  <section id="services" className="we-card p-6">
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className="text-section-sm font-semibold text-ink md:text-section">
          Our services
        </h2>
        <p className="mt-2 text-sm text-muted">
          ACMV maintenance and installation lines WE delivers in Singapore.
        </p>
      </div>
      <Link to="/services" className="we-btn we-btn-outline">
        Full service list
      </Link>
    </div>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {SERVICES.map((service) => (
        <article key={service.key} className="rounded-card border border-border bg-bg-alt p-5">
          <h3 className="text-card font-semibold text-ink">{service.title}</h3>
          <p className="mt-2 text-sm leading-7 text-muted">{service.description}</p>
        </article>
      ))}
    </div>
  </section>
);

export default Services;
