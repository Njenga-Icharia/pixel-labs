import ImageFlip, { ImageFlipItem } from "@/components/ImageFlip";
import { TEAM, TEAM_SIZE_WORD } from "@/components/Global/TeamData";

// Dark enough for white badge text (WCAG AA). Reused in order if the team grows.
const MEMBER_COLORS = ["#c026d3", "#0e7490", "#7e22ce", "#4f46e5", "#be185d"];

const EMAILS: Record<string, string> = {
  ilornah: "imonisi.magoma@gmail.com",
  johnwilly: "johnwillygathunjoroge@gmail.com",
  jefa: "brainjefagathu@gmail.com",
};

const LINKEDIN: Record<string, string> = {
  ilornah: "https://www.linkedin.com/in/ilornah-magoma-91a01732a",
  johnwilly: "https://www.linkedin.com/in/john-njoroge-94a74b283",
  jefa: "https://www.linkedin.com/in/brian-jefa-070728323",
  njenga: "https://www.linkedin.com/in/njenga-icharia-b39a40329/",
};

function getKey(name: string): string | undefined {
  const lower = name.toLowerCase();
  if (lower.includes("ilornah") || lower.includes("magoma") || lower.includes("munisi")) return "ilornah";
  if (lower.includes("john") || lower.includes("willy") || lower.includes("njoroge")) return "johnwilly";
  if (lower.includes("jefa")) return "jefa";
  if (lower.includes("mugo")) return "mugo";
  if (lower.includes("njenga")) return "njenga";
  return undefined;
}

const items: ImageFlipItem[] = TEAM.map((member, i) => {
  const key = getKey(member.name);
  const email = (key && EMAILS[key]) || member.email;
  const linkedinHref = key ? LINKEDIN[key] : undefined;

  return {
    id: String(i + 1).padStart(2, "0"),
    heading: member.name,
    badge: member.role,
    description: member.focus,
    initials: member.initials,
    color: MEMBER_COLORS[i % MEMBER_COLORS.length],
    contacts: [
      { label: email, href: `mailto:${email}` },
      ...(linkedinHref ? [{ label: "LinkedIn", href: linkedinHref }] : []),
      ...(member.link ? [{ label: "Personal page", href: member.link }] : []),
    ],
  };
});

export default function ImageFlipTeam() {
  return (
    <ImageFlip
      title="The Team"
      tagline={`A team of ${TEAM_SIZE_WORD} covering research, design, development and evaluation.`}
      items={items}
      sectionBg="bg-[#050208]"
      sectionBorder="border-t border-purple-500/20"
      titleColor="text-white"
      taglineColor="text-slate-400"
      cardBg="bg-[#0e0817]"
      cardBorder="border-purple-500/20"
      idColor="text-cyan-300"
      headingColor="text-white"
      bodyColor="text-slate-300"
      chipClass="border border-purple-500/30 bg-[#050208] text-slate-200 hover:border-cyan-400/60 hover:text-cyan-300"
      focusRing="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
      avatarFrontBg="bg-gradient-to-br from-[#1a0f2e] to-[#0e0817]"
      avatarFrontText="text-[#e879f9]"
    />
  );
}