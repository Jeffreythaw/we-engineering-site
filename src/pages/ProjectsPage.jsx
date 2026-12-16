import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SEO from "../components/SEO";
import Footer from "../components/Footer";
import {
  makeProjectPhotos,
  publishableProjects,
} from "../data/projects";

/**
 * Projects page — WE contracts only.
 * Source + verification checklist: src/data/projects.js
 */
const ProjectsViewer = () => {
  const projectCases = useMemo(
    () =>
      publishableProjects().map((project) => ({
        ...project,
        photos: makeProjectPhotos(project.folder, project.photoFiles),
      })),
    []
  );

  const [activeProjectKey, setActiveProjectKey] = useState(projectCases[0]?.key);
  const activeProject = useMemo(
    () => projectCases.find((project) => project.key === activeProjectKey) ?? projectCases[0],
    [activeProjectKey, projectCases]
  );
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [hasImageError, setHasImageError] = useState(false);

  useEffect(() => {
    setActivePhotoIndex(0);
    setHasImageError(false);
  }, [activeProject?.key]);

  useEffect(() => {
    setHasImageError(false);
  }, [activePhotoIndex, activeProject?.key]);

  if (!activeProject) {
    return (
      <section className="we-card mt-8 p-6">
        <p className="text-sm text-muted">
          No verified WE projects are published yet.
        </p>
      </section>
    );
  }

  const goToPhoto = (nextIndex) => {
    setActivePhotoIndex(nextIndex);
    setHasImageError(false);
  };

  const activePhoto = activeProject.photos[activePhotoIndex];

  return (
    <section className="we-card mt-8 px-5 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Project photos
          </p>
          <h2 className="mt-2 text-section-sm font-semibold text-ink md:text-section">
            Site delivery records
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted">
            Photos from confirmed WE Engineering contracts. Client branding is
            omitted unless cleared for publication.
          </p>
        </div>

        <div className="rounded-card border border-border bg-bg-alt p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Current project
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <p className="text-sm font-semibold text-ink">{activeProject.name}</p>
            <span className="rounded-button bg-info-bg px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-primary">
              {activeProject.status}
            </span>
          </div>
          <p className="mt-1 text-sm leading-7 text-muted">{activeProject.location}</p>
          <p className="mt-3 text-sm leading-7 text-muted">{activeProject.scope}</p>
        </div>
      </div>

      <div className="mt-6 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {projectCases.map((project) => (
          <button
            key={project.key}
            type="button"
            onClick={() => setActiveProjectKey(project.key)}
            className={`min-h-touch rounded-button border px-4 py-2 text-sm font-medium transition ${
              activeProject.key === project.key
                ? "border-primary bg-primary text-on-primary"
                : "border-border bg-surface text-muted hover:border-accent hover:text-primary"
            }`}
          >
            {project.name}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="overflow-hidden rounded-card border border-border bg-bg-alt">
          <div className="relative aspect-[4/5] overflow-hidden bg-bg-alt sm:aspect-[16/10]">
            {!hasImageError ? (
              <img
                key={activePhoto.src}
                src={activePhoto.src}
                alt={`${activeProject.name} ${activePhoto.label}`}
                className="absolute inset-0 h-full w-full object-cover object-center"
                loading="lazy"
                onError={() => setHasImageError(true)}
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-primary-dark px-6 text-center text-on-primary">
                <div className="max-w-md">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                    Image unavailable
                  </p>
                  <h3 className="mt-3 text-xl font-semibold">{activeProject.name}</h3>
                  <p className="mt-2 text-sm leading-7 text-white/80">
                    The project image did not load; the case study remains available.
                  </p>
                </div>
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(22,58,92,0.72))]" />
            <div className="absolute bottom-4 left-4 right-4 rounded-card border border-white/20 bg-primary-dark/75 px-4 py-3 text-on-primary backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/75">
                {activeProject.name}
              </p>
              <p className="mt-1 text-sm leading-6 text-white/90">{activeProject.scope}</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-card border border-border bg-primary-dark p-5 text-on-primary">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              Photo set
            </p>
            <p className="mt-3 text-sm leading-7 text-white/80">
              Browse site photos for this WE contract.
            </p>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() =>
                  goToPhoto(
                    (activePhotoIndex - 1 + activeProject.photos.length) %
                      activeProject.photos.length
                  )
                }
                className="we-btn we-btn-outline-on-dark flex-1"
              >
                <ArrowLeft size={16} />
                Previous
              </button>
              <button
                type="button"
                onClick={() =>
                  goToPhoto((activePhotoIndex + 1) % activeProject.photos.length)
                }
                className="we-btn flex-1 border-accent bg-accent text-on-primary hover:bg-primary hover:border-primary"
              >
                Next
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div className="rounded-card border border-border bg-surface p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Thumbnails
              </p>
              <p className="text-xs text-muted">
                {String(activePhotoIndex + 1).padStart(2, "0")} /{" "}
                {String(activeProject.photos.length).padStart(2, "0")}
              </p>
            </div>
            <div className="mt-4 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
              {activeProject.photos.map((photo, index) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => goToPhoto(index)}
                  className={`overflow-hidden rounded-card border transition ${
                    activePhotoIndex === index
                      ? "border-primary ring-2 ring-primary/20"
                      : "border-border"
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={`${activeProject.name} thumbnail ${index + 1}`}
                    className="block h-20 w-16 shrink-0 object-cover sm:h-24 sm:w-20"
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.src = "/hero-plant.jpg";
                    }}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-card border border-border bg-bg-alt p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Scope
            </p>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-muted">
              {activeProject.scopeBullets.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProjectsPage = () => {
  const projects = publishableProjects();

  return (
    <div className="w-full bg-bg">
      <SEO
        title="Projects"
        description="Selected WE Engineering ACMV and plant contracts in Singapore — verified WE work only."
        path="/projects"
        image="https://we-engineering.net/hero-plant.jpg"
      />

      <section className="we-section bg-bg-alt">
        <div className="we-container">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Projects
          </p>
          <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h1 className="text-hero-sm font-semibold text-ink md:text-hero">
                Confirmed WE contracts
              </h1>
              <p className="mt-4 text-sm leading-7 text-muted">
                Project cards ship only when marked as verified WE Engineering
                contracts. Unverified names and values are omitted.
              </p>
            </div>
            <Link to="/contact" className="we-btn we-btn-primary">
              Discuss a similar scope
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <main className="we-container pb-14">
        <section className="grid gap-4 md:grid-cols-3">
          {projects.map((project) => (
            <article key={project.key} className="we-card p-5">
              <h2 className="text-card font-semibold text-ink">{project.name}</h2>
              <p className="mt-1 text-sm text-muted">{project.location}</p>
              <p className="mt-3 text-sm leading-7 text-muted">{project.scope}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-button border border-border bg-bg-alt px-3 py-1.5 text-xs font-medium text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </section>

        <ProjectsViewer />

        <section className="we-card mt-8 bg-primary-dark p-6 text-on-primary md:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
            Next step
          </p>
          <h2 className="mt-3 text-section-sm font-semibold md:text-section">
            Need maintenance or installation support?
          </h2>
          <p className="mt-3 text-sm leading-7 text-white/80">
            Contact the team to discuss a site survey and quotation.
          </p>
          <Link
            to="/contact"
            className="we-btn mt-5 border-accent bg-accent text-on-primary hover:bg-primary hover:border-primary"
          >
            Contact
            <ArrowRight size={16} />
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ProjectsPage;
