import React from "react";
import { CheckCircle2 } from "lucide-react";

/**
 * Project card list.
 * Callers must pass only verified WE contracts (see src/data/projects.js checklist).
 */
function ProjectCard({ title, projects }) {
  return (
    <div className="overflow-hidden rounded-card border border-border bg-surface shadow-card">
      <div className="bg-primary px-6 py-5 text-on-primary">
        <div className="flex items-center justify-between gap-4">
          <h4 className="text-lg font-semibold">{title}</h4>
          <div className="rounded-button bg-white/15 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-white/85">
            WE contract
          </div>
        </div>
      </div>

      <div className="grid gap-3 p-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((item, idx) => (
          <div
            key={`${item.client || item.name}-${idx}`}
            className="rounded-card border border-border bg-bg-alt p-4"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 size={18} className="mt-1 shrink-0 text-accent" />
              <div>
                <div className="font-semibold text-ink">
                  {item.client || item.name}
                </div>
                <div className="mt-1 text-sm leading-6 text-muted">
                  {item.scope}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProjectCard;
