import PresentationDeck from "@/components/PresentationDeck";

export default function PresentationDeckPage() {
  return (
    <PresentationDeck
      sectionBg="bg-[#050208]"
      cardBg="bg-[#0e0817]"
      borderColor="border-purple-500/25"
      headingColor="text-white"
      bodyColor="text-slate-300"
      accentText="text-cyan-300"
      accentBarBg="bg-gradient-to-b from-cyan-400 to-[#9333ea]"
      tabActiveClass="bg-[#9333ea] text-white shadow-[0_0_25px_-4px_rgba(217,70,239,0.75)]"
      tabInactiveClass="border border-purple-500/30 bg-[#0e0817] text-slate-300 hover:border-cyan-400/50 hover:text-white"
      eyebrow="Part 06 — Final Presentation & Showcase"
      title="Project Story & Prototype Walkthrough"
      subtitle="Explore the 6 key presentation stages—from identifying desk-based mobile money friction to launching the tested Lotus Cashflows web prototype."
      slides={[
        {
          slideNumber: "Slide 01",
          title: "Problem & Context",
          summary:
            "Small business owners and chama treasurers manage frequent payments at a desk, yet existing phone-first mobile money services hide fees late and make bookkeeping slow.",
          takeaway: "8 core barriers and 16 requirements grounded our desktop-first responsive approach.",
          imageUrl: "/slides/problem.png",
        },
        {
          slideNumber: "Slide 02",
          title: "Three Design Alternatives",
          summary:
            "We contrasted an all-in-one Dashboard (A), a Guided Step-by-Step Wizard (B), and a Command Bar (C) across Nielsen's heuristics and WCAG POUR criteria.",
          takeaway: "Alternative B scored 50/55 for error prevention and clarity, enhanced with A's balance card.",
          imageUrl: "/slides/alternatives.png",
        },
        {
          slideNumber: "Slide 03",
          title: "Guided Send Money Flow",
          summary:
            "Separates Recipient verification, live Amount/Fee preview, full Review, PIN confirmation, and Receipt generation into calm, reversible steps.",
          takeaway: "Eliminates wrong-recipient transfers and surprise fees before PIN entry.",
          imageUrl: "/slides/guided.png",
        },
        {
          slideNumber: "Slide 04",
          title: "Error Recovery & Support",
          summary:
            "Plain-language inline alerts guide users safely through wrong PINs, unverified numbers, low balances, and lost connections without duplicate sends.",
          takeaway: "Every failure path offers an immediate recovery action or human support link.",
          imageUrl: "/slides/recovery.png",
        },
        {
          slideNumber: "Slide 05",
          title: "Evaluation & Accessibility",
          summary:
            "Tested with 5 target participants using think-aloud tasks, heuristic reviews, SUS scoring, keyboard-only runs, and 200% text enlargement.",
          takeaway: "Meets WCAG 2.2 AA contrast and keeps complex financial records searchable and exportable.",
          imageUrl: "/slides/availability.png",
        },
      ]}
    />
  );
}