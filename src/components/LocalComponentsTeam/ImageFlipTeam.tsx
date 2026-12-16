import ImageFlip, { ImageFlipItem } from "@/components/ImageFlip";
import { TEAM, TEAM_SIZE_WORD } from "@/components/Global/TeamData";

// Dark enough for white badge text (WCAG AA). Reused in order if the team grows.
const MEMBER_COLORS = ["#c026d3", "#0e7490", "#7e22ce", "#4f46e5", "#be185d"];

const items: ImageFlipItem[] = TEAM.map((member, i) => ({
  id: String(i + 1).padStart(2, "0"),
  heading: member.name,
  badge: member.role,
  description: member.focus,
  initials: member.initials,
  color: MEMBER_COLORS[i % MEMBER_COLORS.length],
  contacts: [
    { label: member.email, href: `mailto:${member.email}` },
    ...(member.link ? [{ label: "Personal page", href: member.link }] : []),
  ],
}));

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