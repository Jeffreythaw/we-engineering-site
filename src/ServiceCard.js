import React from "react";
import { ArrowUpRight } from "lucide-react";

function ServiceCard({ icon, title, description, tagColor = "#1F4E79", index = 0 }) {
  const isIconElement = React.isValidElement(icon);

  return (
    <article
      className="group relative overflow-hidden rounded-card border border-border bg-surface p-6 shadow-card"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div
        className="absolute inset-x-0 top-0 h-1.5"
        style={{ backgroundColor: tagColor }}
      />

      <div className="relative flex items-start gap-4">
        <div
          className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-card text-on-primary"
          style={{ backgroundColor: tagColor }}
        >
          {isIconElement ? (
            <span className="relative flex h-8 w-8 items-center justify-center text-white">
              {icon}
            </span>
          ) : (
            <img src={icon} alt="" className="relative h-8 w-8 object-contain" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-card font-semibold text-ink">{title}</h3>
            <ArrowUpRight
              size={18}
              className="mt-1 shrink-0 text-muted transition group-hover:text-primary"
            />
          </div>
          <p className="mt-2 text-sm leading-7 text-muted">{description}</p>
        </div>
      </div>
    </article>
  );
}

export default ServiceCard;
