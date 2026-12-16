import React from "react";
import LeadershipCard from "../LeadershipCard";

// Titles per WE_Website_DESIGN §5 Leadership (confirm before further title changes).
const leaders = [
  {
    photo: "/Eric.png",
    name: "Eric Auiyong",
    title: "Managing Director",
    bio1:
      "Eric Auiyong has more than three decades of experience in HVAC, M&E, and cleanroom project management across semiconductor, pharmaceutical, research, and data centre facilities.",
    bio2:
      "Previously Project Director at Takasago Singapore Pte Ltd. Past-employer experience is labelled as such and is not presented as WE Engineering project history.",
  },
  {
    photo: "/weiren.png",
    name: "Walter Wu",
    title: "Director / Commercial Lead",
    bio1:
      "Walter Wu leads commercial and operational coordination for WE Engineering project and service work.",
    bio2:
      "His focus is schedule alignment, site coordination, and clear commercial follow-through from enquiry to delivery.",
  },
  {
    photo: "/Jeffrey.jpeg",
    name: "Jeffrey Thaw",
    title: "Service Manager",
    bio1:
      "Jeffrey Thaw coordinates service support and maintenance follow-through so plant work stays practical after handover.",
    bio2:
      "He connects project delivery with ongoing ACMV maintenance and day-to-day client support.",
  },
];

const LeadershipSection = () => (
  <section id="leadership" className="we-card px-5 py-6 sm:px-6 lg:px-8">
    <div className="mb-6 max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
        Leadership
      </p>
      <h2 className="mt-2 text-section-sm font-semibold text-ink md:text-section">
        Leadership team
      </h2>
      <p className="mt-3 text-sm leading-7 text-muted">
        Short factual profiles. Previous employer roles are labelled where relevant.
      </p>
    </div>

    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {leaders.map((leader, index) => (
        <LeadershipCard key={leader.name} {...leader} index={index} />
      ))}
    </div>
  </section>
);

export default LeadershipSection;
