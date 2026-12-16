import AlternativesShowcase from "@/components/AlternativesShowcase";

export default function AlternativesShowcasePage() {
  return (
    <AlternativesShowcase
      sectionBg="bg-[#050208]"
      cardBg="bg-[#0e0817]"
      borderColor="border-purple-500/25"
      headingColor="text-white"
      bodyColor="text-slate-300"
      accentText="text-cyan-300"
      winnerBadgeClass="bg-cyan-400/20 text-cyan-300 border border-cyan-400/40"
      tabActiveClass="bg-[#9333ea] text-white shadow-[0_0_25px_-4px_rgba(217,70,239,0.75)]"
      tabInactiveClass="border border-purple-500/30 bg-[#0e0817] text-slate-300 hover:border-cyan-400/50 hover:text-white"
      eyebrow="Part 03 — Design Alternatives"
      title="Three Distinct Interaction Models"
      subtitle="We explored three structural approaches for Lotus Cashflows—each desktop-first and responsive—before evaluating them against Nielsen's heuristics and WCAG accessibility principles."
      alternatives={[
        {
          id: "alt-a",
          tabLabel: "Alternative A: Dashboard-First",
          badge: "Alternative A",
          title: "All-in-One Workspace Dashboard",
          idea: "Balance, quick actions (Send, Request, Pay Bill), recent activity, and a spending summary sit on one dense workspace screen with a slide-out transfer drawer.",
          flowSteps: [
            "Log in to full dashboard",
            "Click Send (drawer opens)",
            "Enter recipient & amount",
            "Review details & fee",
            "Confirm with PIN",
          ],
          strengths: [
            "High visibility of balances and limits",
            "Fast one-click access for frequent business users",
          ],
          weaknesses: [
            "Crowded layout overwhelms less confident users",
            "Side drawers can be dismissed accidentally mid-task",
          ],
          accessibility: "Requires strict heading hierarchy and keyboard tab order across competing widgets.",
          imagePlaceholderLabel: "Sketch Slot: Alternative A (Dashboard & Drawer)",
          imageUrl: "/WFa.jpg",
        },
        {
          id: "alt-b",
          tabLabel: "Alternative B: Guided Wizard",
          badge: "Alternative B",
          isWinner: true,
          title: "Step-by-Step Guided Flow",
          idea: "Breaks money transfers into focused single-question screens with a clear progress bar, live fee preview, and an always-visible Back button.",
          flowSteps: [
            "Simple Home screen",
            "1. Verified Recipient",
            "2. Amount + Live Fee",
            "3. Review Everything",
            "4. PIN & Receipt",
          ],
          strengths: [
            "Strongest error prevention and easy Back recovery",
            "Familiar step-by-step mental model for M-PESA users",
          ],
          weaknesses: [
            "Slightly slower for experts running bulk transfers",
            "Less financial overview on the home screen",
          ],
          accessibility: "One task per screen minimizes cognitive load and works cleanly with screen readers and mobile zoom.",
          imagePlaceholderLabel: "Sketch Slot: Alternative B (5-Step Guided Flow)",
          imageUrl: "/WFb.jpg",
        },
        {
          id: "alt-c",
          tabLabel: "Alternative C: Command Bar",
          badge: "Alternative C",
          title: "Action Bar + Activity Feed",
          idea: "Centers around a natural-language command bar ('Send 500 to Jane') with smart suggestion chips and a live transaction feed underneath.",
          flowSteps: [
            "Focus lands on command bar",
            "Type or pick action chip",
            "Auto-filled confirmation card",
            "Confirm with PIN",
            "Feed updates with status",
          ],
          strengths: [
            "Fastest execution for keyboard-savvy power users",
            "Clean, minimal screen footprint",
          ],
          weaknesses: [
            "Low discoverability for new users",
            "Free-text amount typing increases mistake risk",
          ],
          accessibility: "Great for keyboard navigation, but free-text syntax creates barriers for low-literacy users.",
          imagePlaceholderLabel: "Sketch Slot: Alternative C (Command Bar & Feed)",
          imageUrl: "/WFc.jpg",
        },
      ]}
    />
  );
}
