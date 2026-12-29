import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Box, Maximize2 } from "lucide-react";

/**
 * Reusable iframe host for interactive 3D project construction animations.
 * Adding a new project animation only requires placing static assets under
 * `/public/animations/<project-key>/` and adding an `animation` config in
 * `src/data/projects.js`.
 */
const ProjectAnimationEmbed = ({ animation, projectName, mode = "embedded" }) => {
  const home = mode === "home";
  const src = home
    ? `${animation.embedSrc}&home=1&autoplay=1`
    : mode === "embedded" ? animation.embedSrc : animation.src;
  const host = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [near, setNear] = useState(!home);
  const [exploring, setExploring] = useState(false);

  useEffect(() => {
    if (!home) return;
    const connection = navigator.connection;
    if (connection?.saveData || ["slow-2g", "2g", "3g"].includes(connection?.effectiveType)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNear(true);
        observer.disconnect();
      }
    }, { rootMargin: "320px" });
    observer.observe(host.current);
    return () => observer.disconnect();
  }, [home]);

  useEffect(() => {
    setIsLoaded(false);
  }, [src]);

  const frame = (
    <div
      ref={host}
      className={
        home ? "relative h-[420px] w-full bg-[#0d141b] md:h-[560px]" :
        mode === "embedded"
          ? "relative h-[560px] w-full bg-[#0d141b] sm:h-[640px] lg:h-[700px]"
          : "absolute inset-0 h-full w-full bg-[#0d141b]"
      }
    >
      {home && !isLoaded && (
        <img
          src={animation.src.replace(/index[.]html$/, "poster.jpg")}
          alt=""
          loading="lazy"
          className="absolute inset-0 z-10 h-full w-full object-cover"
        />
      )}
      {!home && !isLoaded && (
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

      {home && (
        <button
          type="button"
          className="absolute right-3 top-16 z-20 rounded-button border border-white/30 bg-slate-950/90 px-4 py-3 text-sm font-semibold text-white shadow-md focus-visible:ring-4 focus-visible:ring-sky-400 md:top-3"
          aria-pressed={exploring}
          onClick={() => {
            setNear(true);
            setExploring((value) => !value);
          }}
        >
          {exploring ? "Exit 3D and scroll" : "Explore in 3D"}
        </button>
      )}
      {near && (
        <iframe
          key={src}
          src={src}
          title={`${projectName} — ${animation.title}`}
          tabIndex={home && !exploring ? -1 : undefined}
          className={`block h-full w-full border-0 ${home && !exploring ? "pointer-events-none" : ""}`}
          style={{ width: "100%", height: "100%" }}
          loading={mode === "embedded" ? "lazy" : "eager"}
          allowFullScreen
          onLoad={(event) => {
            setIsLoaded(true);
            if (!home) return;
            // The passive iframe cannot receive a tap on its own reload button.
            event.currentTarget.contentDocument?.querySelector("canvas")?.addEventListener("webglcontextlost", () => {
              setExploring(false);
              setIsLoaded(false);
              setNear(false);
            }, { once: true });
          }}
        />
      )}
    </div>
  );

  if (mode === "fullscreen") {
    return frame;
  }

  return (
    <div className={home ? "we-card mt-8 overflow-hidden" : "overflow-hidden rounded-card border border-border bg-[#0d141b]"}>
      <div className={home
        ? "flex flex-wrap items-center justify-between gap-3 p-5"
        : "flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-primary-dark px-4 py-3 text-on-primary"}>
        {home ? (
          <div>
            <h3 className="text-card font-semibold text-ink">{projectName} · 3D Construction Animation</h3>
            <p className="mt-1 text-sm text-muted">Follow the chiller installation from the first concrete pour to handover.</p>
          </div>
        ) : (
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
        )}
        <Link
          to={animation.fullScreenPath}
          className={home ? "we-btn we-btn-primary" : "inline-flex min-h-touch items-center gap-2 rounded-button border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold text-on-primary transition hover:bg-white/20"}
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
