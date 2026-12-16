import StatsAbout from "@/components/StatsAbout/StatsAbout";
import { TEAM_SIZE_WORD } from "@/components/Global/TeamData";

export default function StatsAboutHomepage() {
  return (
    <StatsAbout
      sectionBg="bg-[#FAF8FF]"
      cardBg="bg-white"
      cardHoverBgHex="#F3E8FF"
      borderColor="border-purple-200"
      headingColor="text-[#140B24]"
      bodyColor="text-slate-600"
      accentBarBg="bg-gradient-to-b from-[#d946ef] to-[#7e22ce]"
      accentBorderRgba="rgba(168, 85, 247, 0.55)"
      numHoverHex="#9333ea"
      metricValue="6"
      metricColor="text-[#9333ea]"
      bannerHeading="Six Milestones, One Human-Centred Process"
      bannerDescription="From contextual research to requirements, design alternatives, a prototype, evaluation and a final presentation, every decision is documented and checked against recognised usability and accessibility principles."
      badgeText="Who We Are"
      badgeBorderColor="border-purple-300 bg-purple-100/60 text-[#7e22ce]"
      aboutHeading="We design with users, not just for them."
      paragraph1={`Pixel Labs is a team of ${TEAM_SIZE_WORD} researchers, designers and developers working on human-computer interaction projects. We start from real people and real contexts, then turn what we learn into requirements, design alternatives and tested prototypes.`}
      paragraph2="Our current project is Lotus Cashflows, a mobile money service for people who manage money at a desk: small business owners, group treasurers and freelancers. We focus on clear feedback, safe error recovery and accessibility."
      ctaText="Meet the Team"
      ctaHref="/team"
      ctaHoverClass="border-[#9333ea] text-[#7e22ce] hover:bg-[#9333ea] hover:text-white"
      cards={[
        {
          number: "01",
          title: "Research Before Pixels",
          description:
            "We study who the users are, what they are trying to do and where they do it, before we sketch a single screen.",
        },
        {
          number: "02",
          title: "Compare Before Committing",
          description:
            "We develop three different design alternatives and judge them against usability heuristics before choosing one to prototype.",
        },
        {
          number: "03",
          title: "Test Before Declaring Done",
          description:
            "We plan an evaluation with real users, record what we find, and change the design based on the results.",
        },
      ]}
    />
  );
}