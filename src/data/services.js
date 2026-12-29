/**
 * Service lines WE actually delivers (WE_Website_DESIGN §5).
 * A service WE does not deliver must not appear.
 */
export const SERVICES = [
  {
    key: "acmv-maintenance",
    title: "ACMV maintenance",
    walkthrough: "/projects/harbourlink-innohub/3d",
    description:
      "Preventive and corrective maintenance for ACMV equipment, AHUs, and related plant so systems stay reliable for commercial and industrial sites.",
    includes: [
      "Scheduled preventive servicing",
      "Fault diagnosis and corrective works",
      "Filter, coil, and plant checks",
    ],
    engagement: "Site survey → quotation → agreed maintenance window",
  },
  {
    key: "acmv-installation",
    title: "ACMV installation",
    description:
      "Installation of ACMV systems including ductwork, piping, and equipment for new builds and upgrades in Singapore.",
    includes: [
      "Equipment positioning and connections",
      "Ductwork and piping installation",
      "Testing and commissioning support",
    ],
    engagement: "Site survey → quotation → programmed installation",
  },
  {
    key: "chiller-plant",
    title: "Central chiller plant works",
    description:
      "Chiller plant installation, replacement, and supporting works for central cooling systems.",
    includes: [
      "Chiller delivery and installation",
      "Pumps, valves, and controls coordination",
      "Pressure testing and commissioning",
    ],
    engagement: "Site survey → quotation → delivery and commissioning",
  },
  {
    key: "chilled-water",
    title: "Chilled water systems",
    description:
      "Chilled-water piping, insulation, and related mechanical works for plant and distribution networks.",
    includes: [
      "Chilled-water piping and supports",
      "Insulation and weather protection",
      "Valve and equipment connections",
    ],
    engagement: "Site survey → quotation → installation",
  },
  {
    key: "bms-related",
    title: "BMS-related works",
    description:
      "BMS field cabling, DDC panel integration, and control verification for ACMV and chiller plant systems.",
    includes: [
      "Control cabling and terminations",
      "DDC / BMS integration support",
      "Functional testing with plant works",
    ],
    engagement: "Site survey → quotation → integration and testing",
  },
];
