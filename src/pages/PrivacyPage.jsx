import React from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import Footer from "../components/Footer";
import { COMPANY } from "../data/company";

const PrivacyPage = () => (
  <div className="w-full bg-bg">
    <SEO
      title="Privacy"
      description="How WE Engineering Pte Ltd handles personal data from website enquiries under Singapore PDPA principles."
      path="/privacy"
      image="https://we-engineering.net/welogo.png"
    />

    <section className="we-section">
      <div className="we-container max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          Privacy
        </p>
        <h1 className="mt-3 text-hero-sm font-semibold md:text-hero">
          Privacy notice
        </h1>
        <div className="mt-6 space-y-4 text-sm leading-7 text-muted">
          <p>
            {COMPANY.legalName} (UEN {COMPANY.uen}) uses personal data submitted
            through this website only to reply to your enquiry and to follow up
            on the work you asked about.
          </p>
          <p>
            We do not sell your personal data. We do not place marketing trackers
            on the enquiry form. If you contact us by phone, the same purpose
            applies: to respond to your request.
          </p>
          <p>
            To ask about personal data we hold from an enquiry, call{" "}
            <a className="font-semibold text-accent hover:text-primary" href={`tel:${COMPANY.phoneTel}`}>
              {COMPANY.phoneDisplay}
            </a>
            .
          </p>
          <p>
            Office: {COMPANY.addressDisplay}. Hours: {COMPANY.hoursDisplay}.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/contact" className="we-btn we-btn-primary">
            Contact
          </Link>
          <Link to="/" className="we-btn we-btn-outline">
            Home
          </Link>
        </div>
      </div>
    </section>

    <Footer />
  </div>
);

export default PrivacyPage;
