import React from "react";
import { Link } from "react-router-dom";
import { AirVent, ArrowRight, ArrowUpRight, PaintRoller, Zap } from "lucide-react";
import ProjectAnimationEmbed from "../components/ProjectAnimationEmbed";
import SEO from "../components/SEO";
import Footer from "../components/Footer";
import { COMPANY } from "../data/company";
import { SERVICES } from "../data/services";
import { publishableProjects } from "../data/projects";

const workheadIcons = {
  ME01: AirVent,
  CR06: PaintRoller,
  ME05: Zap,
};

const HomePage = () => {
  const projects = publishableProjects();
  const previewProjects = projects.slice(0, 3);
  const [selected, setSelected] = React.useState("woodlands-spectrum-01-18");
  const featured = projects.find((project) => project.key === selected && project.animation);

  return (
    <div className="w-full bg-bg">
      <SEO
        title="WE Engineering Pte Ltd"
        description="WE Engineering Pte Ltd provides ACMV maintenance and installation for commercial and industrial facilities in Singapore."
        path="/"
        image="https://we-engineering.net/hero-plant.jpg"
      />

      {/* Hero — full-bleed plant room + CTAs. Asset: /hero-plant.jpg + .webp */}
      <section className="relative min-h-[72vh] overflow-hidden md:min-h-[78vh]">
        <div className="absolute inset-0">
          <picture>
            <source srcSet="/hero-plant.webp" type="image/webp" />
            <img
              src="/hero-plant.jpg"
              alt=""
              className="we-hero-media h-full w-full object-cover object-[72%_center]"
              fetchPriority="high"
            />
          </picture>
        </div>
        <div className="we-hero-overlay absolute inset-0" aria-hidden="true" />
        <span className="sr-only">Chilled water plant room with chillers and piping</span>
        <div className="we-container relative flex min-h-[72vh] items-center py-20 md:min-h-[78vh] md:py-28">
          <div className="we-hero-copy max-w-2xl text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/85">
              Singapore
            </p>
            <h1 className="mt-4 text-hero-sm font-semibold leading-tight text-white md:text-hero">
              ACMV maintenance and installation in Singapore.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/90 md:text-lg">
              WE Engineering maintains and installs ACMV systems for commercial
              and industrial facilities — from site survey to commissioning.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/services" className="we-btn we-btn-primary bg-accent border-accent">
                Our Services
                <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="we-btn we-btn-outline-on-dark">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip — BCA only; bizSAFE omitted (unknown) */}
      <section aria-labelledby="bca-heading" className="we-section bg-bg-alt">
        <div className="we-container">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Credentials
          </p>
          <h2 id="bca-heading" className="mt-2 text-section-sm font-semibold md:text-section">
            BCA Registered Contractor
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">
            Registered with Singapore’s Building and Construction Authority under
            the following workheads. Grades and expiry as shown on the BCA Directory.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-border py-4 text-sm">
            <span className="font-semibold text-ink">{COMPANY.legalName.toUpperCase()}</span>
            <span className="text-muted">UEN {COMPANY.uen}</span>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {COMPANY.bcaWorkheads.map(({ code, description, grade, expiry, expiryDisplay }) => {
              const Icon = workheadIcons[code] || AirVent;
              return (
                <article key={code} className="we-card flex flex-col p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-card bg-info-bg text-primary">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="rounded-button bg-info-bg px-3 py-1 text-xs font-semibold text-primary">
                      Grade {grade}
                    </span>
                  </div>
                  <p className="mt-5 text-sm font-semibold tracking-wider text-accent">{code}</p>
                  <h3 className="mb-5 mt-2 text-card font-semibold text-ink">{description}</h3>
                  <div className="mt-auto border-t border-border pt-4 text-sm">
                    <p className="text-muted">Registration expiry</p>
                    <time dateTime={expiry} className="mt-1 block font-semibold text-ink">
                      {expiryDisplay}
                    </time>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm">
            <p className="text-muted">Reference: BCA Directory</p>
            <a
              href={COMPANY.bcaDirectoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-touch items-center gap-2 font-semibold text-accent underline underline-offset-4 hover:text-primary"
            >
              View BCA registration
              <ArrowUpRight size={16} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="we-section bg-bg">
        <div className="we-container">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Services
              </p>
              <h2 className="mt-2 text-section-sm font-semibold md:text-section">
                What we deliver
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted">
                ACMV maintenance, installation, chiller plant, chilled water, and
                BMS-related works. Engagement starts with a site survey and quotation.
              </p>
            </div>
            <Link to="/services" className="we-btn we-btn-primary">
              All services
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.slice(0, 3).map((service) => (
              <Link
                key={service.key}
                to="/services"
                className="we-card we-card-interactive block p-5"
              >
                <h3 className="text-card font-semibold text-ink">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{service.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Selected projects preview — verified WE contracts only */}
      <section className="we-section bg-bg-alt">
        <div className="we-container">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Projects
              </p>
              <h2 className="mt-2 text-section-sm font-semibold md:text-section">
                Selected WE contracts
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted">
                Published projects are confirmed WE Engineering contracts only.
              </p>
            </div>
            <Link to="/projects" className="we-btn we-btn-primary">
              View projects
              <ArrowRight size={16} />
            </Link>
          </div>
          <div role="group" aria-label="Project walkthrough" className="mb-4 flex flex-wrap gap-2">
            {projects.filter(project => project.animation).map(project => (
              <button key={project.key} type="button" aria-pressed={selected === project.key}
                className={selected === project.key ? "we-btn we-btn-primary" : "we-btn we-btn-secondary"}
                onClick={() => setSelected(project.key)}>
                {project.key === "woodlands-spectrum-01-18" ? "Construction · Woodlands Spectrum" : "Maintenance · HarbourLink InnoHub"}
              </button>
            ))}
          </div>
          {featured && (
            <ProjectAnimationEmbed
              key={featured.key}
              mode="home"
              animation={featured.animation}
              projectName={featured.name}
            />
          )}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {previewProjects.map((project) => (
              <article key={project.key} className="we-card we-card-interactive overflow-hidden">
                <img
                  src={`/projects/${encodeURIComponent(project.folder)}/${encodeURIComponent(project.photoFiles[0])}`}
                  alt={`${project.name} site works`}
                  className="aspect-[16/10] w-full object-cover"
                  loading="lazy"
                />
                <div className="p-5">
                  <h3 className="text-card font-semibold text-ink">{project.name}</h3>
                  <p className="mt-1 text-sm text-muted">{project.location}</p>
                  <p className="mt-3 text-sm leading-7 text-muted">{project.scope}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact block */}
      <section className="we-section bg-bg">
        <div className="we-container">
          <div className="we-card grid gap-6 p-6 md:grid-cols-[1.2fr_0.8fr] md:p-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Contact
              </p>
              <h2 className="mt-2 text-section-sm font-semibold md:text-section">
                Reach WE Engineering
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted">
                Call for maintenance, installation, or a site survey. Office hours:{" "}
                {COMPANY.hoursDisplay}.
              </p>
              <div className="mt-6 space-y-2 text-sm text-ink">
                <p>
                  <span className="font-semibold">Phone:</span>{" "}
                  <a className="text-accent hover:text-primary" href={`tel:${COMPANY.phoneTel}`}>
                    {COMPANY.phoneDisplay}
                  </a>
                </p>
                <p>
                  <span className="font-semibold">Address:</span> {COMPANY.addressDisplay}
                </p>
                <p>
                  <span className="font-semibold">UEN:</span> {COMPANY.uen}
                </p>
              </div>
            </div>
            <div className="flex flex-col justify-center gap-3">
              <a href={`tel:${COMPANY.phoneTel}`} className="we-btn we-btn-primary">
                Call {COMPANY.phoneDisplay}
              </a>
              <Link to="/contact" className="we-btn we-btn-outline">
                Enquiry form
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
