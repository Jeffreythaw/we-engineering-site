import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SEO from "../components/SEO";
import Footer from "../components/Footer";

const activityVideos = [
  {
    title: "Smardt 200 RT Chiller Positioning",
    project: "Woodlands Spectrum #01-18",
    src: "/activities/woodlands-spectrum-01-18/chiller-positioning-highlight.mp4",
    poster: "/activities/woodlands-spectrum-01-18/chiller-positioning-highlight.jpg",
  },
  {
    title: "Condenser Tube Brushing",
    project: "HarbourLink InnoHub",
    src: "/activities/harbour-link-innohub/cooling-tower-overhaul-01.mp4",
    poster: "/activities/harbour-link-innohub/cooling-tower-overhaul-01.jpg",
  },
  {
    title: "Condenser Tube Flushing",
    project: "HarbourLink InnoHub",
    src: "/activities/harbour-link-innohub/cooling-tower-overhaul-02.mp4",
    poster: "/activities/harbour-link-innohub/cooling-tower-overhaul-02.jpg",
  },
  {
    title: "Tube Cleaning Close-up",
    project: "HarbourLink InnoHub",
    src: "/activities/harbour-link-innohub/cooling-tower-overhaul-03.mp4",
    poster: "/activities/harbour-link-innohub/cooling-tower-overhaul-03.jpg",
  },
  {
    title: "Condenser Tube Sheet Inspection",
    project: "HarbourLink InnoHub",
    src: "/activities/harbour-link-innohub/cooling-tower-overhaul-04.mp4",
    poster: "/activities/harbour-link-innohub/cooling-tower-overhaul-04.jpg",
  },
  {
    title: "Condenser Tube Cleaning & Chiller Overhaul",
    project: "Temasek Lifesciences",
    src: "/activities/temasek-lifesciences/condenser-tube-cleaning-01.mp4",
    poster: "/activities/temasek-lifesciences/chiller-overhaul-01.jpg",
  },
  {
    title: "Chiller Water Box Cleaning & Restoration",
    project: "Temasek Lifesciences",
    src: "/activities/temasek-lifesciences/condenser-tube-cleaning-02.mp4",
    poster: "/activities/temasek-lifesciences/chiller-overhaul-02.jpg",
  },
];

const ActivitiesPage = () => (
  <div className="w-full bg-bg">
    <SEO
      title="Activity Videos"
      description="Short activity videos from WE Engineering project and maintenance work."
      path="/activities"
      image="https://we-engineering.net/hero-plant.jpg"
    />

    <section className="we-section bg-bg-alt">
      <div className="we-container">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          Activity videos
        </p>
        <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h1 className="text-hero-sm font-semibold text-ink md:text-hero">
              Short clips from site work
            </h1>
            <p className="mt-4 text-sm leading-7 text-muted">
              Project progress, maintenance activity, and handover clips from WE
              Engineering work.
            </p>
          </div>
          <Link to="/contact" className="we-btn we-btn-primary">
            Discuss a project
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>

    <main className="we-container pb-14">
      {activityVideos.length > 0 ? (
        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {activityVideos.map((video) => (
            <article key={video.src} className="we-card overflow-hidden">
              <video
                className="block aspect-[9/16] w-full bg-primary-dark object-cover"
                controls
                playsInline
                preload="metadata"
                poster={video.poster}
              >
                <source src={video.src} type="video/mp4" />
              </video>
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  {video.project}
                </p>
                <h2 className="mt-2 text-card font-semibold text-ink">
                  {video.title}
                </h2>
                {video.project === "HarbourLink InnoHub" && (
                  <Link className="text-accent underline" to="/projects/harbourlink-innohub/3d">See it in 3D</Link>
                )}
              </div>
            </article>
          ))}
        </section>
      ) : null}
    </main>

    <Footer />
  </div>
);

export default ActivitiesPage;
