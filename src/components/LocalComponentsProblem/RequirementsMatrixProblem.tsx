import RequirementsMatrix from "@/components/RequirementsMatrix";

export default function RequirementsMatrixPart2() {
  return (
    <RequirementsMatrix
      sectionBg="bg-[#FAF8FF]"
      cardBg="bg-white"
      cardHoverBg="hover:bg-[#F3E8FF]/60"
      borderColor="border-purple-200"
      cardHoverBorder="hover:border-[#9333ea]/60"
      headingColor="text-[#140B24]"
      bodyColor="text-slate-600"
      accentText="text-[#9333ea]"
      accentBarBg="bg-gradient-to-r from-[#d946ef] to-[#7e22ce]"
      pillActiveClass="bg-[#9333ea] text-white shadow-[0_0_20px_-4px_rgba(147,51,234,0.6)]"
      pillInactiveClass="border border-purple-200 bg-white text-slate-600 hover:border-[#9333ea] hover:text-[#9333ea]"
      rowHoverClass="hover:bg-purple-100/60"
      statementLabel="Formal Problem Statement"
      statement="Small business owners, group treasurers and other frequent mobile money users need a way to send, receive and track money quickly and confidently, because current phone-based services give poor visibility of fees, limits and history, and make mistakes hard to prevent or fix. Lotus Cashflows provides a clear, accessible, responsive web experience that makes money movement understandable, safe and recoverable."
      barriersHeading="Eight Core Barriers Identified (B1–B8)"
      barriers={[
        { id: "B1", title: "Mistakes are hard to undo", description: "A mistyped number or amount sends money to the wrong person with no easy recovery." },
        { id: "B2", title: "Fees appear too late", description: "Fees and limits are revealed only at the final step, catching users off guard." },
        { id: "B3", title: "Poor transaction history", description: "History is hard to search, filter, or export, slowing down bookkeeping." },
        { id: "B4", title: "Unclear payment status", description: "Users cannot tell if a payment is pending, successful, or failed, risking duplicates." },
        { id: "B5", title: "Scam & privacy risks", description: "Phishing is common, recipient checks are weak, and data usage is unclear." },
        { id: "B6", title: "Accessibility gaps", description: "Small text, low contrast, and weak screen-reader support exclude users." },
        { id: "B7", title: "Unreliable connections", description: "Slow networks cause failed or duplicated actions with unclear recovery." },
        { id: "B8", title: "Hard to reach support", description: "Reaching a human agent for a disputed transaction is slow and confusing." },
      ]}
      reqHeading="Prioritized System Requirements (R1–R16)"
      reqLegend="Types: F = Functional, U = Usability, A = Accessibility, D = Data, E = Ethical/Privacy, C = Contextual"
      requirements={[
        { id: "R1", description: "Send money to a saved contact or new number.", type: "F", priority: "Must", barrier: "B1, B4", inPrototype: "Yes" },
        { id: "R2", description: "Home screen shows current balance and recent transactions.", type: "F", priority: "Must", barrier: "B3", inPrototype: "Yes" },
        { id: "R3", description: "Show recipient name, amount, fee, and total before confirming.", type: "U", priority: "Must", barrier: "B1, B2", inPrototype: "Yes" },
        { id: "R4", description: "Every transaction shows clear status (pending, successful, failed) and reference ID.", type: "U", priority: "Must", barrier: "B4", inPrototype: "Yes" },
        { id: "R5", description: "Error messages use plain language and explain how to recover.", type: "U", priority: "Must", barrier: "B1, B7", inPrototype: "Yes" },
        { id: "R6", description: "WCAG AA contrast and 200% text enlargement without losing content.", type: "A", priority: "Must", barrier: "B6", inPrototype: "Yes" },
        { id: "R7", description: "Full keyboard-only operation with visible focus indicators.", type: "A", priority: "Must", barrier: "B6", inPrototype: "Yes" },
        { id: "R8", description: "All icons, buttons, and form fields have screen-reader labels.", type: "A", priority: "Must", barrier: "B6", inPrototype: "Yes" },
        { id: "R9", description: "Search, filter, and export transaction history.", type: "F", priority: "Should", barrier: "B3", inPrototype: "Yes" },
        { id: "R10", description: "Transaction record stays accurate and consistent with balance.", type: "D", priority: "Must", barrier: "B3, B4", inPrototype: "Yes (mock)" },
        { id: "R11", description: "Sensitive actions require PIN re-auth; sessions time out on inactivity.", type: "E", priority: "Must", barrier: "B5", inPrototype: "Yes" },
        { id: "R12", description: "Collect only necessary personal data and explain its use clearly.", type: "E", priority: "Must", barrier: "B5", inPrototype: "Yes" },
        { id: "R13", description: "Support Kiswahili alongside English.", type: "C", priority: "Could", barrier: "B6", inPrototype: "Future work" },
        { id: "R14", description: "Light pages that recover gracefully from lost connections without duplicates.", type: "C", priority: "Should", barrier: "B7", inPrototype: "Yes" },
        { id: "R15", description: "Reach human support directly from any failed or disputed transaction.", type: "F", priority: "Should", barrier: "B8", inPrototype: "Yes" },
        { id: "R16", description: "Save frequent recipients as contacts.", type: "F", priority: "Could", barrier: "B1", inPrototype: "Yes" },
      ]}
    />
  );
}
