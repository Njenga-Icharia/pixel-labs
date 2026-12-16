import EvaluationResults from "@/components/EvaluationResults";

export default function EvaluationResultsPage() {
  return (
    <EvaluationResults
      sectionBg="bg-[#050208]"
      cardBg="bg-[#0e0817]"
      cardHoverBg="hover:bg-[#150c24]"
      borderColor="border-purple-500/25"
      cardHoverBorder="hover:border-cyan-400/50"
      headingColor="text-white"
      bodyColor="text-slate-300"
      accentText="text-cyan-300"
      accentBarBg="bg-gradient-to-r from-cyan-400 to-[#9333ea]"
      pillActiveClass="bg-[#9333ea] text-white shadow-[0_0_20px_-4px_rgba(217,70,239,0.75)]"
      pillInactiveClass="border border-purple-500/30 bg-[#0e0817] text-slate-300 hover:border-cyan-400/50 hover:text-white"
      rowHoverClass="hover:bg-purple-500/10"
      eyebrow="Part 05 — Evaluation Results"
      title="Usability Testing & SUS Findings"
      subtitle="Structured results dashboard for Lotus Cashflows testing sessions across five target participants. Update the placeholder entries below once user sessions are recorded."
      bannerNotice="Results Template Active: Replace the [Pending] cells in EvaluationResultsPage.tsx with your recorded participant times, completion flags (Y/N), and SUS scores after testing."
      summaryMetrics={[
        { label: "Task Completion", value: "[Pending]", target: "≥ 80% Unassisted" },
        { label: "Wrong-Recipient Errors", value: "[Pending]", target: "0 Critical Errors" },
        { label: "Avg. Transfer Time", value: "[Pending]", target: "≤ 2.0 Minutes" },
        { label: "Average SUS Score", value: "[Pending]", target: "≥ 68 / 100" },
      ]}
      participantsHeading="Participant Profiles & SUS Scores (P1–P5)"
      participants={[
        { id: "P1", profile: "Small business owner / trader", device: "[Laptop / Phone]", experience: "[Daily M-PESA]", susScore: "[ / 100]" },
        { id: "P2", profile: "Chama treasurer", device: "[Laptop / Phone]", experience: "[Weekly group payouts]", susScore: "[ / 100]" },
        { id: "P3", profile: "Freelancer / salaried worker", device: "[Laptop]", experience: "[Frequent transfers]", susScore: "[ / 100]" },
        { id: "P4", profile: "Less confident / older user", device: "[Tablet / Laptop]", experience: "[Basic USSD]", susScore: "[ / 100]" },
        { id: "P5", profile: "Accessibility / keyboard-only check", device: "[Desktop + 200% zoom]", experience: "[Simulated / User]", susScore: "[ / 100]" },
      ]}
      tasksHeading="Task Completion & Timing Matrix (T1–T7)"
      tasks={[
        { task: "T1: Login with test PIN", p1: "[ ]", p2: "[ ]", p3: "[ ]", p4: "[ ]", p5: "[ ]", avgTime: "[ s]", errors: "[ ]" },
        { task: "T2: Check balance & last transaction", p1: "[ ]", p2: "[ ]", p3: "[ ]", p4: "[ ]", p5: "[ ]", avgTime: "[ s]", errors: "[ ]" },
        { task: "T3: Send KES 1,500 to saved contact", p1: "[ ]", p2: "[ ]", p3: "[ ]", p4: "[ ]", p5: "[ ]", avgTime: "[ s]", errors: "[ ]" },
        { task: "T4: Send to new number & state total fee", p1: "[ ]", p2: "[ ]", p3: "[ ]", p4: "[ ]", p5: "[ ]", avgTime: "[ s]", errors: "[ ]" },
        { task: "T5: Recover from seeded error", p1: "[ ]", p2: "[ ]", p3: "[ ]", p4: "[ ]", p5: "[ ]", avgTime: "[ s]", errors: "[ ]" },
        { task: "T6: Filter & export last week's history", p1: "[ ]", p2: "[ ]", p3: "[ ]", p4: "[ ]", p5: "[ ]", avgTime: "[ s]", errors: "[ ]" },
        { task: "T7: Reach human support on failed send", p1: "[ ]", p2: "[ ]", p3: "[ ]", p4: "[ ]", p5: "[ ]", avgTime: "[ s]", errors: "[ ]" },
      ]}
    />
  );
}
