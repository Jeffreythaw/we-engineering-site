import React from "react";
import SEO from "../components/SEO";
import Footer from "../components/Footer";
import LeadershipSection from "../components/LeadershipSection";

const LeadershipPage = () => (
  <div className="w-full bg-bg">
    <SEO
      title="Leadership"
      description="Leadership team at WE Engineering Pte Ltd — Managing Director, Director / Commercial Lead, and Service Manager."
      path="/leadership"
      image="https://we-engineering.net/welogo.png"
    />

    <section className="we-section bg-bg-alt">
      <div className="we-container">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          Leadership
        </p>
        <h1 className="mt-3 text-hero-sm font-semibold text-ink md:text-hero">
          Who leads WE Engineering
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">
          Managing Director, Director / Commercial Lead, and Service Manager —
          with previous employer roles labelled where they appear.
        </p>
      </div>
    </section>

    <main className="we-container pb-14">
      <LeadershipSection />
    </main>

    <Footer />
  </div>
);

export default LeadershipPage;
