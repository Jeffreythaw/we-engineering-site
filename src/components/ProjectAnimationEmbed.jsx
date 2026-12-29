import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Box, Maximize2 } from "lucide-react";

/**
 * Reusable iframe host for interactive 3D project construction animations.
 * Adding a new project animation only requires placing static assets under
 * `/public/animations/<project-key>/` and adding an `animation` config in
 * `src/data/projects.js`.
 */
const ProjectAnimationEmbed = ({ animation, projectName, mode = "embedded" }) => {
  const src = mode === "embedded" ? animation.embedSrc : animation.src;
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(false);
  }, [src]);

  const frame = (
    <div
      className={
        mode === "embedded"
          ? "relative h-[560px] w-full bg-[#0d141b] sm:h-[640px] lg:h-[700px]"
          : "absolute inset-0 h-full w-full bg-[#0d141b]"
      }
    >
      {!isLoaded && (
        <div
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#0d141b] px-6 text-center text-white"
          role="status"
          aria-live="polite"
        >
          <span className="h-9 w-9 animate-spin rounded-full border-2 border-white/20 border-t-sky-400" />
          <p className="text-sm font-semibold">{animation.title}</p>
          <p className="text-xs text-white/70">Loading interactive 3D model...</p>
        </div>
      )}

      <iframe
        key={src}
        src={src}
        title={`${projectName} — ${animation.title}`}
        className="block h-full w-full border-0"
        style={{ width: "100%", height: "100%" }}
        loading={mode === "embedded" ? "lazy" : "eager"}
        allowFullScreen
        onLoad={() => setIsLoaded(true)}
      />
    </div>
  );

  if (mode === "fullscreen") {
    return frame;
  }

  return (
    <div className="overflow-hidden rounded-card border border-border bg-[#0d141b]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-primary-dark px-4 py-3 text-on-primary">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-button bg-white/10 text-sky-300">
            <Box size={16} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold uppercase tracking-[0.18em] text-white/85">
              Interactive 3D · {animation.stagesCount} Stages
            </p>
            <p className="hidden truncate text-xs text-white/70 sm:block">
              Press Play or scrub the timeline · Drag to orbit · Click stage photos to enlarge
            </p>
          </div>
        </div>

        <Link
          to={animation.fullScreenPath}
          className="inline-flex min-h-touch items-center gap-2 rounded-button border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold text-on-primary transition hover:bg-white/20"
        >
          <Maximize2 size={14} aria-hidden="true" />
          Full screen
        </Link>
      </div>

      {frame}
    </div>
  );
};

export default ProjectAnimationEmbed;
