import React from "react";

const LeadershipCard = ({ photo, name, title, bio1, bio2 }) => (
  <article className="overflow-hidden rounded-card border border-border bg-surface shadow-card">
    <div className="relative flex aspect-[4/3] items-center justify-center bg-bg-alt p-5">
      <img
        src={photo}
        alt={name}
        className="max-h-full max-w-full object-contain"
        loading="lazy"
      />
    </div>

    <div className="p-6">
      <h3 className="text-xl font-semibold text-ink">{name}</h3>
      <p className="mt-1 text-sm font-medium text-accent">{title}</p>
      <div className="mt-5 space-y-4 text-sm leading-7 text-muted">
        <p>{bio1}</p>
        <p>{bio2}</p>
      </div>
    </div>
  </article>
);

export default LeadershipCard;
