import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { makeProjectPhotos, publishableProjects } from "../data/projects";

/**
 * Home / shared projects strip.
 * Only VERIFIED WE contracts from src/data/projects.js (see checklist there).
 */
const Projects = () => {
  const projects = publishableProjects();

  return (
    <section id="projects" className="we-card px-5 py-6 sm:px-6 lg:px-8">
      <div className="mb-6 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          Projects
        </p>
        <h2 className="mt-2 text-section-sm font-semibold text-ink md:text-section">
          Selected WE contracts
        </h2>
        <p className="mt-3 text-sm leading-7 text-muted">
          Only confirmed WE Engineering contracts are listed. Unverified client
          names and previous-employer work are not published.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {projects.map((project) => {
          const photos = makeProjectPhotos(project.folder, project.photoFiles);
          return (
            <article key={project.key} className="overflow-hidden rounded-card border border-border bg-bg-alt">
              <img
                src={photos[0]?.src}
                alt={`${project.name} site works`}
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />
              <div className="p-4">
                <h3 className="text-card font-semibold text-ink">{project.name}</h3>
                <p className="mt-1 text-sm text-muted">{project.location}</p>
                <p className="mt-3 text-sm leading-7 text-muted">{project.scope}</p>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-6">
        <Link to="/projects" className="we-btn we-btn-primary">
          Project details
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
};

export default Projects;
