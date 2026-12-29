import React, { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink, Maximize2, Minimize2 } from "lucide-react";
import SEO from "../components/SEO";
import ProjectAnimationEmbed from "../components/ProjectAnimationEmbed";
import { getPublishableProjectByKey } from "../data/projects";

const ProjectAnimationPage = () => {
  const { projectKey } = useParams();
  const project = getPublishableProjectByKey(projectKey);
  const viewerRef = useRef(null);
  const [isNativeFullscreen, setIsNativeFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsNativeFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  if (!project || !project.animation) {
    return (
      <div className="w-full bg-bg">
        <SEO
          title="3D Animation Not Found"
          description="The requested WE Engineering 3D project animation could not be found."
          path={`/projects/${projectKey || ""}/3d`}
        />
        <main className="we-container py-16">
          <div className="we-card max-w-xl p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Projects
            </p>
            <h1 className="mt-2 text-section-sm font-semibold text-ink md:text-section">
              3D animation unavailable
            </h1>
            <p className="mt-3 text-sm leading-7 text-muted">
              This project does not have a published 3D construction animation yet.
            </p>
            <Link to="/projects" className="we-btn we-btn-primary mt-6">
              <ArrowLeft size={16} />
              Back to Projects
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const toggleFullscreen = () => {
    if (!viewerRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (viewerRef.current.requestFullscreen) {
      viewerRef.current.requestFullscreen().catch(() => {});
    }
  };

  const previewImage = project.photoFiles?.[0]
    ? `https://we-engineering.net/projects/${encodeURIComponent(project.folder)}/${encodeURIComponent(project.photoFiles[0])}`
    : "https://we-engineering.net/hero-plant.jpg";

  return (
    <div className="w-full overflow-x-hidden bg-[#0d141b]">
      <SEO
        title={`${project.name} — ${project.animation.label}`}
        description={`${project.animation.subtitle} — ${project.scope}`}
        path={project.animation.fullScreenPath}
        image={previewImage}
      />

      <div className="border-b border-white/10 bg-primary-dark text-on-primary">
        <div className="we-container flex flex-wrap items-center justify-between gap-2 py-2.5 sm:gap-3 sm:py-3">
          <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
            <Link
              to="/projects"
              className="inline-flex min-h-touch shrink-0 items-center gap-1.5 rounded-button border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-on-primary transition hover:bg-white/20 sm:gap-2 sm:px-3.5 sm:text-sm"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Projects</span>
            </Link>
            <div className="min-w-0 flex-1">
              <h1 className="truncate text-sm font-semibold text-on-primary sm:text-base">
                {project.name}
              </h1>
              <p className="hidden truncate text-xs text-white/75 sm:block">
                {project.animation.title} · {project.animation.stagesCount} stages
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleFullscreen}
              className="inline-flex min-h-touch items-center gap-1.5 rounded-button border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-on-primary transition hover:bg-white/20 sm:px-3.5"
            >
              {isNativeFullscreen ? (
                <>
                  <Minimize2 size={15} aria-hidden="true" />
                  <span className="hidden xs:inline">Exit</span>
                </>
              ) : (
                <>
                  <Maximize2 size={15} aria-hidden="true" />
                  <span className="hidden xs:inline">Fullscreen</span>
                </>
              )}
            </button>
            <a
              href={project.animation.src}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-touch items-center gap-1.5 rounded-button border border-white/20 px-3 py-2 text-xs font-semibold text-white/85 transition hover:bg-white/10 hover:text-white sm:px-3.5"
              title="Open standalone HTML in new tab"
            >
              <ExternalLink size={15} aria-hidden="true" />
              <span className="hidden sm:inline">Standalone</span>
            </a>
          </div>
        </div>
      </div>

      <div
        ref={viewerRef}
        className="relative w-full bg-[#0d141b]"
        style={{ height: "calc(100vh - 132px)", minHeight: "560px" }}
      >
        <ProjectAnimationEmbed
          animation={project.animation}
          projectName={project.name}
          mode="fullscreen"
        />
      </div>
    </div>
  );
};

export default ProjectAnimationPage;
