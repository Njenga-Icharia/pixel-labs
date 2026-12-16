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
      subtitle="Round 1 was a pilot: four Pixel Labs members used the deployed prototype on their own devices. Y = completed unassisted, H = completed after help, N = did not complete."
      bannerNotice="Pilot status: participants were the project team (n = 4), not the five target users in our plan. Results are self-reported. Task times were not recorded and T6 was not attempted, so those targets are not assessed. The SUS average is likely inflated because participants built the prototype."
      summaryMetrics={[
        { label: "Task Completion", value: "T4 4/4 · T3 1/4", target: "≥ 80% Unassisted (T6 not tested)" },
        { label: "Wrong-Recipient Errors", value: "0 reported", target: "0 Critical Errors" },
        { label: "Avg. Transfer Time", value: "Not timed", target: "≤ 2.0 Minutes" },
        { label: "Average SUS Score", value: "94.4 / 100", target: "≥ 68 / 100 (n = 4, team members)" },
      ]}
      participantsHeading="Participants & SUS Scores (U1–U4)"
      participants={[
        { id: "U1", profile: "Pixel Labs team member", device: "Laptop", experience: "Daily mobile money use", susScore: "92.5 / 100" },
        { id: "U2", profile: "Pixel Labs team member", device: "Laptop", experience: "Daily mobile money use", susScore: "92.5 / 100" },
        { id: "U3", profile: "Pixel Labs team member", device: "Phone", experience: "Daily mobile money use", susScore: "100 / 100" },
        { id: "U4", profile: "Pixel Labs team member", device: "Laptop", experience: "Daily mobile money use", susScore: "92.5 / 100" },
        { id: "Mean", profile: "Average of four participants", device: "—", experience: "—", susScore: "94.4 / 100" },
      ]}
      tasksHeading="Task Completion Matrix (T1–T7)"
      tasks={[
        { task: "T1: Login with test PIN", p1: "Y", p2: "Y", p3: "H", p4: "H", avgTime: "Not timed", errors: "0" },
        { task: "T2: Check balance & last transaction", p1: "Y", p2: "Y", p3: "Y", p4: "Y", avgTime: "Not timed", errors: "0" },
        { task: "T3: Send KES 1,500 to saved contact", p1: "Y", p2: "N", p3: "N", p4: "N", avgTime: "Not timed", errors: "0" },
        { task: "T4: Send to new number & state total fee", p1: "Y", p2: "Y", p3: "Y", p4: "Y", avgTime: "n/a", errors: "0" },
        { task: "T5: Recover from seeded error", p1: "Y", p2: "Y", p3: "Y", p4: "Y", avgTime: "n/a", errors: "0" },
        { task: "T6: Filter & export last week's history", p1: "Not tried", p2: "Not tried", p3: "Not tried", p4: "Not tried", avgTime: "n/a", errors: "n/a" },
        { task: "T7: Reach human support on failed send", p1: "N", p2: "N", p3: "Y", p4: "N", avgTime: "n/a", errors: "0" },
      ]}
    />
  );
}
