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
      subtitle="Log every usability or WCAG problem uncovered during heuristic review and user testing, then document the before-and-after fixes applied to Lotus Cashflows."
      issues={[
        { id: "H1", problem: "[Add heuristic or user-testing finding]", heuristic: "[e.g. #5 Error prevention]", severity: "[0–4]", fix: "[Describe UI fix]" },
        { id: "H2", problem: "[Add heuristic or user-testing finding]", heuristic: "[e.g. #1 Visibility of status]", severity: "[0–4]", fix: "[Describe UI fix]" },
        { id: "H3", problem: "[Add heuristic or user-testing finding]", heuristic: "[e.g. WCAG 2.2 AA Contrast]", severity: "[0–4]", fix: "[Describe UI fix]" },
      ]}
      changelogHeading="Before & After Prototype Iterations"
      changes={[
        {
          problemId: "H1",
          changeSummary: "[Iteration 1 Title]",
          beforeNote: "Insert screenshot of initial screen state.",
          afterNote: "Insert screenshot after usability fix.",
        },
        {
          problemId: "H2",
          changeSummary: "[Iteration 2 Title]",
          beforeNote: "Insert screenshot of initial screen state.",
          afterNote: "Insert screenshot after usability fix.",
        },
        {
          problemId: "H3",
          changeSummary: "[Iteration 3 Title]",
          beforeNote: "Insert screenshot of initial screen state.",
          afterNote: "Insert screenshot after usability fix.",
        },
      ]}
    />
  );
}
