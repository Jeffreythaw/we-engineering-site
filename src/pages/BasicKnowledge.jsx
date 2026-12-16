import React from "react";
import SEO from "../components/SEO";

const basics = [
  {
    title: "Split Unit Air Conditioner",
    image: "/splitunit.png",
    summary:
      "A simple indoor-outdoor setup for single rooms and small offices.",
    points: [
      "Quiet operation and straightforward control",
      "Good for independent room-by-room cooling",
      "Common in homes and small commercial spaces",
    ],
  },
  {
    title: "VRV / VRF System",
    image: "/vrvsystem.png",
    summary:
      "A flexible refrigerant system that serves multiple indoor units from one outdoor network.",
    points: [
      "Useful when different zones need different set points",
      "Efficient for larger homes and commercial floors",
      "Supports compact mechanical layouts",
    ],
  },
  {
    title: "Chilled Water System",
    image: "/chilledwater.png",
    summary:
      "A central plant solution that distributes chilled water to AHUs and FCUs.",
    points: [
      "Best suited for large buildings and campuses",
      "Scales well for hospital, hotel, and industrial use",
      "Works well with building management systems",
    ],
  },
  {
    title: "Heat Load Basics",
    image: "/heatload.png",
    summary:
      "Heat load is the cooling demand a room or building must overcome to stay comfortable.",
    points: [
      "Depends on area, ceiling height, windows, occupants, and equipment",
      "Correct sizing avoids under-cooling and wasted energy",
      "The starting point for any reliable aircon design",
    ],
  },
];

const BasicKnowledge = () => (
  <div className="w-full bg-bg">
    <SEO
      title="Air conditioning basics"
      description="Learn the main air conditioning system types, how they fit different sites, and why heat load matters."
      path="/services/basic-knowledge"
      image="https://we-engineering.net/hero-plant.jpg"
    />
    <section className="we-section">
      <div className="we-container">
        <div className="we-card p-6 sm:p-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              HVAC fundamentals
            </p>
            <h1 className="mt-2 text-hero-sm font-semibold text-ink md:text-hero">
              Air conditioning basics
            </h1>
            <p className="mt-3 text-sm leading-7 text-muted md:text-base">
              A practical overview of common system types and the sizing ideas behind them.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              "Know the main system types",
              "Understand where each one fits",
              "Use heat load to size properly",
              "Avoid common design mistakes",
            ].map((item) => (
              <div
                key={item}
                className="rounded-card border border-border bg-bg-alt p-4 text-sm font-medium text-ink"
              >
                {item}
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6">
            {basics.map((item, index) => (
              <BasicCard key={item.title} {...item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  </div>
);

const BasicCard = ({ title, image, summary, points, index }) => (
  <div className="grid gap-5 rounded-card border border-border bg-bg-alt p-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
    <div
      className={`overflow-hidden rounded-card border border-border bg-surface p-4 ${
        index % 2 === 1 ? "lg:order-2" : ""
      }`}
    >
      <img src={image} alt={title} className="block aspect-[4/3] w-full object-contain" />
    </div>

    <div className={index % 2 === 1 ? "lg:order-1" : ""}>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        System overview
      </p>
      <h2 className="mt-2 text-section-sm font-semibold text-ink md:text-section">
        {title}
      </h2>
      <p className="mt-3 text-sm leading-7 text-muted">{summary}</p>
      <ul className="mt-4 space-y-2 text-sm leading-7 text-ink">
        {points.map((point) => (
          <li key={point} className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default BasicKnowledge;
