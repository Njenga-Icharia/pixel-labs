// ============================================================
// TEAM SWITCH: change this ONE line.
//   "full" = all members
//   "duo"  = only members with showInDuo: true
// ============================================================
export const TEAM_MODE: "full" | "duo" = "full";

// export const TEAM_MODE: TeamMode = "full";

export interface TeamMember {
  name: string;
  initials: string;
  email: string;
  link?: string;
  role: string;
  focus: string;
}

interface TeamMemberSource {
  name: string;
  initials: string;
  email: string;
  link?: string;
  showInDuo: boolean;
  roleFull: string;
  focusFull: string;
  roleDuo?: string;
  focusDuo?: string;
}

const ALL_MEMBERS: TeamMemberSource[] = [
  {
    name: "Njenga Icharia",
    initials: "NI",
    email: "icharianjenga@gmail.com", // TODO: real email
    link: "", // TODO: personal page or GitHub
    showInDuo: true,
    roleFull: "Lead Front-End Developer",
    focusFull:
      "Builds the Pixel Labs website and the coded final prototype, and keeps the visual design consistent.",
    roleDuo: "Lead Developer & Interaction Designer",
    focusDuo:
      "Builds the Pixel Labs website, creates the design alternatives and Figma prototype, and codes the final prototype.",
  },
  {
    name: "Mugo Icharia",
    initials: "MI",
    email: "ichariamugo@gmail.com", // TODO: real email
    link: "",
    showInDuo: true,
    roleFull: "UX Researcher",
    focusFull:
      "Leads user research, context of use, the problem statement and the requirements.",
    roleDuo: "UX Researcher & Usability Evaluator",
    focusDuo:
      "Leads user research and requirements, plans and runs the evaluation, and checks accessibility. Documentation is shared.",
  },
  {
    name: "Johnwilly Gathu", // TODO: real name
    initials: "JWG",
    email: "jw@gmail.com",
    showInDuo: false,
    roleFull: "Interaction & UI Designer",
    focusFull:
      "Creates the three design alternatives and the Figma prototype.",
  },
  {
    name: "Brian Jefa", // TODO: real name
    initials: "BGJ",
    email: "bjefa@gmail.com",
    showInDuo: false,
    roleFull: "Usability & Accessibility Evaluator",
    focusFull:
      "Plans and runs the evaluation, including heuristic and accessibility checks.",
  },
  {
    name: "Magoma Illornah", // TODO: real name
    initials: "IMMM",
    email: "munisi@gmail.com",
    showInDuo: false,
    roleFull: "Project Manager & Documentation Lead",
    focusFull:
      "Coordinates deadlines, writes the reports, and prepares posters and presentations.",
  },
];

export const TEAM: TeamMember[] = ALL_MEMBERS.filter(
  (m) => TEAM_MODE === "full" || m.showInDuo
).map((m) => ({
  name: m.name,
  initials: m.initials,
  email: m.email,
  link: m.link,
  role: TEAM_MODE === "duo" ? (m.roleDuo ?? m.roleFull) : m.roleFull,
  focus: TEAM_MODE === "duo" ? (m.focusDuo ?? m.focusFull) : m.focusFull,
}));

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six"];
export const TEAM_SIZE_WORD = NUMBER_WORDS[TEAM.length] ?? String(TEAM.length);