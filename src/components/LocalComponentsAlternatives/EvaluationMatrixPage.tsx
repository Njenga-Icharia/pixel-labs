import EvaluationMatrix from "@/components/EvaluationMatrix";

export default function EvaluationMatrixPage() {
  return (
    <EvaluationMatrix
      sectionBg="bg-[#FAF8FF]"
      cardBg="bg-white"
      borderColor="border-purple-200"
      headingColor="text-[#140B24]"
      bodyColor="text-slate-600"
      accentText="text-[#9333ea]"
      accentBarBg="bg-gradient-to-b from-[#d946ef] to-[#7e22ce]"
      winnerColBg="bg-purple-100/60"
      rowHoverClass="hover:bg-purple-50"
      rationaleEyebrow="Selected Design Decision"
      rationaleTitle="Why We Selected Alternative B (Guided Wizard)"
      rationaleBody="Moving money is a high-stakes task where mistakes are costly to reverse. Alternative B scored highest (50/55) because it isolates recipient verification, live fee previews, and final review into clear steps while staying familiar to M-PESA users."
      hybridNote="To solve Alternative B's main weakness (limited overview), we borrowed a compact balance and recent-activity panel from Alternative A for the Home screen."
      tableHeading="Heuristic & WCAG POUR Evaluation (1–5 Scale)"
      tableSubtitle="Scored across Nielsen's 10 Usability Heuristics and WCAG Accessibility principles."
      rows={[
        { principle: "Visibility of system status", scoreA: 5, scoreB: 4, scoreC: 4 },
        { principle: "Match with the real world", scoreA: 4, scoreB: 5, scoreC: 3 },
        { principle: "User control and freedom", scoreA: 3, scoreB: 5, scoreC: 3 },
        { principle: "Consistency and standards", scoreA: 4, scoreB: 5, scoreC: 3 },
        { principle: "Error prevention", scoreA: 3, scoreB: 5, scoreC: 2 },
        { principle: "Recognition rather than recall", scoreA: 4, scoreB: 5, scoreC: 2 },
        { principle: "Flexibility and efficiency of use", scoreA: 4, scoreB: 2, scoreC: 5 },
        { principle: "Aesthetic and minimalist design", scoreA: 3, scoreB: 5, scoreC: 4 },
        { principle: "Help users recover from errors", scoreA: 3, scoreB: 5, scoreC: 3 },
        { principle: "Help and documentation", scoreA: 3, scoreB: 4, scoreC: 3 },
        { principle: "Accessibility (WCAG POUR)", scoreA: 3, scoreB: 5, scoreC: 3 },
      ]}
      totals={{ a: 39, b: 50, c: 35, max: 55 }}
    />
  );
}
