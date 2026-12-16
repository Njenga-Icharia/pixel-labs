import DesignChangelog from "@/components/DesignChangelog";

export default function DesignChangelogPage() {
  return (
    <DesignChangelog
      sectionBg="bg-[#FAF8FF]"
      cardBg="bg-white"
      cardHoverBg="hover:bg-[#F3E8FF]/60"
      borderColor="border-purple-200"
      cardHoverBorder="hover:border-[#9333ea]/60"
      headingColor="text-[#140B24]"
      bodyColor="text-slate-600"
      accentText="text-[#9333ea]"
      accentBarBg="bg-gradient-to-r from-[#d946ef] to-[#7e22ce]"
      rowHoverClass="hover:bg-purple-100/60"
      eyebrow="Heuristic Findings & Iteration"
      title="Issues Identified & Design Improvements"
      subtitle="Problems found in the Round 1 pilot, rated on the 0–4 severity scale from our evaluation plan, with the fixes applied or planned for Lotus Cashflows."
      issues={[
        { id: "H1", problem: "The amount field accepted absurdly large values and showed an unreadable total (3 of 4 participants tried it).", heuristic: "#5 Error prevention", severity: "3", fix: "Applied: the amount field now blocks unrealistic amounts." },
        { id: "H2", problem: "The test PIN hint was missed; 2 of 4 participants needed it pointed out.", heuristic: "#1 Visibility of system status", severity: "1", fix: "Planned: make the hint more prominent on the login screen." },
        { id: "H3", problem: "History felt dense on a phone (reported by U3).", heuristic: "#8 Aesthetic and minimalist design", severity: "2", fix: "Planned: stack History rows as cards on small screens." },
        { id: "H4", problem: "Sending KES 1,500 to a saved contact (T3) was completed by only 1 of 4 participants.", heuristic: "Cause not yet identified", severity: "3 (provisional)", fix: "Under investigation; rating confirmed once the cause is found." },
      ]}
      changelogHeading="Before & After Prototype Iterations"
      changes={[
        {
          problemId: "H1",
          changeSummary: "Amount field now blocks unrealistic amounts",
          beforeNote: "A very large number was accepted and produced an unreadable total of about KES 4.5 septillion with an insufficient-balance error.",
          afterNote: "The field no longer accepts unrealistic amounts, so the total stays readable.",
        },
      ]}
    />
  );
}
