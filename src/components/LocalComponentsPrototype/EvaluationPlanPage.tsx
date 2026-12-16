import EvaluationPlan from "@/components/EvaluationPlan";

export default function EvaluationPlanPage() {
  return (
    <EvaluationPlan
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
      eyebrow="Part 04 — Usability Evaluation Plan"
      title="Testing Protocol & Success Benchmarks"
      subtitle="Planned protocol: a 25–30 minute mixed-method evaluation with five target participants (shop owner, chama treasurer, freelancer, older user and a user with low vision), compliant with the Kenya Data Protection Act, 2019. Round 1 was run as a four-person team pilot; see Part 05 for the results."
      methods={[
        {
          method: "Think-Aloud Usability Test",
          participants: "Planned: 5 target users · Round 1: 4 team members",
          measures: "Records unassisted task completion, time-on-task, navigation errors, and qualitative observations.",
        },
        {
          method: "Heuristic & WCAG Audit",
          participants: "Planned: 3 team evaluators · Round 1: team review of pilot findings",
          measures: "Review against Nielsen's 10 heuristics and WCAG 2.2 AA criteria, with problems rated 0–4 on severity.",
        },
        {
          method: "SUS Questionnaire",
          participants: "Round 1: all 4 pilot participants",
          measures: "10-item System Usability Scale scored 0–100 after the session (benchmark target ≥ 68).",
        },
      ]}
      tasksHeading="Benchmark User Tasks (T1–T7)"
      tasks={[
        { id: "T1", task: "Log in using the test PIN.", criterion: "Reaches Home screen without assistance." },
        { id: "T2", task: "Locate current balance and most recent transaction.", criterion: "Reads both accurately within 30 seconds." },
        { id: "T3", task: "Send KES 1,500 to a saved contact.", criterion: "Completes with exact recipient & amount unassisted." },
        { id: "T4", task: "Send money to a new number and state total cost before confirming.", criterion: "States accurate fee and total prior to PIN entry." },
        { id: "T5", task: "Recover from a seeded error (wrong number or low balance).", criterion: "Diagnoses error and completes transfer without help." },
        { id: "T6", task: "Find last week's payment and export transaction history.", criterion: "Filters record and triggers export unassisted." },
        { id: "T7", task: "Find how to reach human support for a failed payment.", criterion: "Reaches support escalation within 30 seconds." },
      ]}
      targetsHeading="Quantitative Success Criteria"
      targets={[
        { metric: "Task Completion (T3, T4, T6)", target: "≥ 80% Unassisted" },
        { metric: "Critical Wrong-Recipient Errors", target: "0% Allowed" },
        { metric: "Average Transfer Time (T3)", target: "≤ 2 Minutes" },
        { metric: "System Usability Scale (SUS)", target: "Score ≥ 68 / 100" },
      ]}
    />
  );
}
