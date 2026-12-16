import ProblemSummary from "@/components/ProblemSummary";

export default function ProblemSummaryHomepage() {
  return (
    <ProblemSummary
      imageUrl="https://plus.unsplash.com/premium_photo-1672660509767-0d531b65bd10?q=80&w=715&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      imageAlt=""
      imageOpacity="opacity-90"
      sectionBg="bg-[#050208]"
      glowBg="bg-[radial-gradient(ellipse_at_top_right,rgba(34,211,238,0.14),transparent_55%)]"
      cardBg="bg-[#0e0817]/75"
      borderColor="border-purple-500/30"
      cardHoverBorder="hover:border-cyan-400/60"
      headingColor="text-white"
      bodyColor="text-slate-200"
      accentText="text-cyan-300"
      accentBarBg="bg-gradient-to-b from-cyan-400 to-[#9333ea]"
      sweepBg="bg-cyan-400"
      badgeClass="border-cyan-400/50 bg-[#050208]/70 text-cyan-300 backdrop-blur-sm"
      ctaClass="bg-[#9333ea] hover:bg-[#a855f7]"
      ctaGlow="shadow-[0_0_45px_-5px_rgba(217,70,239,0.75)]"
      badgeText="Featured Case Study"
      heading="Mobile money wasn't built for the desk."
      intro="Lotus Cashflows is the mobile money service we are designing for people who manage money at a computer: small business owners, group treasurers and freelancers. Phone menus hide fees until the last step, make records hard to search, and leave users unsure whether a payment went through."
      statementLabel="Problem statement"
      statement="Small business owners, group treasurers and other frequent mobile money users need a way to send, receive and track money quickly and confidently, because current phone-based services give poor visibility of fees, limits and history, and make mistakes hard to prevent or fix."
      stats={[
        { value: "8", label: "Barriers found" },
        { value: "5", label: "Opportunities" },
        { value: "16", label: "Requirements" },
      ]}
      barriersHeading="Four of the barriers we found"
      barriers={[
        {
          number: "01",
          title: "Mistakes are hard to undo",
          description:
            "A mistyped number or amount sends money to the wrong person, with no easy way to recover it.",
        },
        {
          number: "02",
          title: "Fees show up too late",
          description:
            "Fees and limits are often revealed only at the final step, so users are surprised.",
        },
        {
          number: "03",
          title: "Records are hard to use",
          description:
            "History is difficult to search, filter or export, which makes bookkeeping and reconciliation slow.",
        },
        {
          number: "04",
          title: "Status is unclear",
          description:
            "Users can't tell if a payment is pending, done or failed, and may repeat it by mistake.",
        },
      ]}
      ctaText="Read the Full Research"
      ctaHref="/deliverables/part-2"
      ctaNote="Users, context of use, all barriers and opportunities, and the full problem statement."
    />
  );
}