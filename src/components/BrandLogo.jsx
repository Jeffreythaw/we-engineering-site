import React from "react";

const sizeClasses = {
  sm: "h-10 w-10 p-1.5",
  md: "h-12 w-12 p-2",
  lg: "h-14 w-14 p-2.5",
};

const BrandLogo = ({
  compact = false,
  size = "md",
  tone = "default",
  className = "",
}) => {
  const toneClasses = tone === "inverse" ? "text-white" : "text-ink";
  const subToneClasses =
    tone === "inverse" ? "text-white/70" : "text-muted";

  const iconSize = sizeClasses[size] || sizeClasses.md;

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div
        className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-card border border-border bg-surface shadow-card ${iconSize}`}
      >
        <img
          src="/welogo.png"
          alt="WE Engineering"
          className="relative h-full w-full object-contain"
        />
      </div>

      {!compact && (
        <div className="leading-tight">
          <div className={`text-[0.72rem] font-semibold uppercase tracking-[0.28em] ${toneClasses}`}>
            WE Engineering
          </div>
          <div className={`mt-1 text-xs ${subToneClasses}`}>
            ACMV maintenance &amp; installation
          </div>
        </div>
      )}
    </div>
  );
};

export default BrandLogo;
