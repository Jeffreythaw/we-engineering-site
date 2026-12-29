/**
 * Public project cards — WE contracts only.
 *
 * VERIFICATION CHECKLIST (required before adding a project):
 * [ ] Confirmed WE Engineering Pte Ltd contract (not previous-employer work)
 * [ ] Project name / location / scope verified for publication
 * [ ] Contract value omitted unless confirmed as WE's and approved to publish
 * [ ] Client name / logo only with permission (or omit client branding)
 * [ ] Photos are WE site photos without identifiable client signage (or cleared)
 * [ ] NOT Big Box / Takasago-era work presented as WE (explicitly forbidden)
 *
 * Unverified projects must not ship. Prefer omit over guess.
 */

/**
 * @typedef {Object} ProjectAnimation
 * @property {string} label
 * @property {string} title
 * @property {string} subtitle
 * @property {string} src
 * @property {string} embedSrc
 * @property {string} fullScreenPath
 * @property {number} stagesCount
 */

/**
 * @typedef {Object} VerifiedProject
 * @property {string} key
 * @property {string} name
 * @property {string} location
 * @property {string} scope
 * @property {string} [year]
 * @property {'Completed'|'In progress'} status
 * @property {string} folder
 * @property {string[]} tags
 * @property {string[]} scopeBullets
 * @property {string[]} photoFiles
 * @property {ProjectAnimation} [animation]
 * @property {boolean} verifiedWeContract
 * @property {string} verificationNote
 */

/** @type {VerifiedProject[]} */
export const VERIFIED_PROJECTS = [
  {
    key: "woodlands-spectrum-01-18",
    name: "Woodlands Spectrum #01-18",
    location: "Woodlands Spectrum #01-18",
    scope:
      "Installation and commissioning of a 200 RT Smardt air-cooled chiller system, including chilled-water piping, pumps with VSD control, electrical works, BMS integration, insulation, and testing.",
    status: "Completed",
    folder: "woodlands-spectrum-01-18",
    tags: ["Smardt 200 RT", "Air-cooled chiller", "BMS", "Testing & commissioning"],
    scopeBullets: [
      "200 RT Smardt air-cooled chiller delivery, lifting, positioning, and installation",
      "Chilled-water piping, supports, valves, and equipment connections",
      "Chilled-water pumps, VSDs, and motorised valve controls",
      "Electrical power cabling, isolators, trunking, and control panels",
      "DDC panel, BMS control cabling, field termination, and integration",
      "Pipe insulation, aluminium jacketing, and weather sealing",
      "Pressure testing, vacuum holding, and refrigerant top-up",
      "Functional testing, BMS verification, and final commissioning",
    ],
    photoFiles: [
      "13.jpg",
      "14.jpg",
      "15.jpg",
      "16.jpg",
      "18.jpg",
      "19.jpg",
      "01.jpg",
      "02.jpg",
      "03.jpg",
      "04.jpg",
      "05.jpg",
      "06.jpg",
      "07.jpg",
      "08.jpg",
      "09.jpg",
      "10.jpg",
      "11.jpg",
      "12.jpg",
      "17.jpg",
    ],
    animation: {
      label: "3D Construction Animation",
      homeSummary: "Follow the chiller installation from the first concrete pour to handover.",
      title: "SMARDT Chiller 3D Construction Animation",
      subtitle: "Interactive 11-stage installation sequence with paired site photos",
      src: "/animations/woodlands-spectrum-01-18/index.html",
      embedSrc: "/animations/woodlands-spectrum-01-18/index.html?embed=1",
      fullScreenPath: "/projects/woodlands-spectrum-01-18/3d",
      stagesCount: 11,
    },
    verifiedWeContract: true,
    verificationNote: "WE site delivery with published project photos and 3D construction walkthrough in /public.",
  },
  {
    key: "tai-seng-exchange",
    name: "TaiSeng Exchange",
    location: "1 TaiSeng Avenue, Tower B, Level 3",
    scope:
      "Office and cleanroom fit-out covering ACMV, chilled water, electrical, and related finishing trades.",
    status: "Completed",
    folder: "TSX",
    tags: ["Office", "Cleanroom", "ACMV", "Fit-out"],
    scopeBullets: [
      "Electrical",
      "Partition",
      "Epoxy flooring",
      "Painting",
      "ACMV",
      "Chilled water piping",
      "AC equipment",
      "Brick laying and plastering",
      "Chilled water pipe hot tapping",
      "Sprinkler pipe",
      "Wet work",
      "Door installation",
    ],
    photoFiles: [
      "1.jpg",
      "2.jpg",
      "3.jpg",
      "4.jpg",
      "4.5.jpg",
      "5.jpg",
      "6.jpg",
      "7.jpg",
      "8.jpg",
      "9.jpg",
      "10.jpg",
      "11.jpg",
      "12.jpg",
      "13.jpg",
      "14.jpg",
      "15.jpg",
      "16.jpg",
      "17.jpg",
      "18.jpg",
      "19.jpg",
    ],
    verifiedWeContract: true,
    verificationNote: "WE site delivery with published project photos in /public/projects.",
  },
  {
    key: "harbourlink-innohub",
    name: "HarbourLink InnoHub",
    location: "61/63 Alexandra Terrace",
    scope: "Completed ducting, insulation and VAV control, with ongoing non-comprehensive ACMV maintenance from July 2025 to June 2027.",
    status: "Fit-out completed · Maintenance ongoing",
    folder: "HBL",
    animation: {
      label: "3D Maintenance Walkthrough",
      title: "ACMV Maintenance 3D Walkthrough",
      subtitle: "Block by block through 12 stages of ACMV maintenance, with site photos and videos",
      homeSummary: "Block by block, follow the cooling circuits and maintenance crew across HarbourLink InnoHub.",
      src: "/animations/harbourlink-innohub/index.html",
      embedSrc: "/animations/harbourlink-innohub/index.html?embed=1",
      fullScreenPath: "/projects/harbourlink-innohub/3d",
      stagesCount: 12,
    },
    tags: ["ACMV", "Ducting", "Insulation", "VAV control", "ACMV maintenance"],
    scopeBullets: ["Ducting", "Insulation", "VAV control", "Non-comprehensive ACMV maintenance · July 2025 to June 2027"],
    photoFiles: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg"],
    verifiedWeContract: true,
    verificationNote: "WE site delivery with published project photos in /public/projects.",
  },
];

/** Only projects that pass the WE-contract gate ship to the UI. */
export const publishableProjects = () =>
  VERIFIED_PROJECTS.filter((project) => project.verifiedWeContract === true);

export const getPublishableProjectByKey = (key) =>
  publishableProjects().find((project) => project.key === key) || null;

export const makeProjectPhotos = (folder, files) =>
  files.map((fileName, index) => ({
    src: `/projects/${encodeURIComponent(folder)}/${encodeURIComponent(fileName)}`,
    label: `Photo ${String(index + 1).padStart(2, "0")}`,
  }));
