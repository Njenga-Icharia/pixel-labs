import PrototypeArchitecture from "@/components/PrototypeArchitecture";

export default function PrototypeArchitecturePage() {
  return (
    <PrototypeArchitecture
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
      eyebrow="Part 04 — System Prototype"
      title="10-Screen Guided Prototype Blueprint"
      subtitle="Built from Alternative B with a compact balance overview on Home. Uses mock data and a test PIN only—no real money or personal accounts are involved."
      screensHeading="Screen Map (S1–S10)"
      screens={[
        { id: "S1", name: "Login", category: "CORE", purpose: "Entry point with PIN authentication and wrong-PIN error handling." },
        { id: "S2", name: "Home", category: "CORE", purpose: "Balance overview card, recent activity feed, and large task buttons." },
        { id: "S3", name: "Send: Recipient", category: "FLOW", purpose: "Pick a saved contact or enter a number with verified name preview." },
        { id: "S4", name: "Send: Amount", category: "FLOW", purpose: "Enter transfer amount while viewing transaction fees and limits live." },
        { id: "S5", name: "Send: Review", category: "FLOW", purpose: "Verify recipient name, amount, fee, and total cost on one screen." },
        { id: "S6", name: "Send: Confirm", category: "FLOW", purpose: "Final PIN authorization step before executing the transfer." },
        { id: "S7", name: "Receipt", category: "FLOW", purpose: "Instant confirmation with reference ID and updated wallet balance." },
        { id: "S8", name: "Error & Recovery", category: "RECOVERY", purpose: "Inline plain-language recovery states for E1–E4 failure cases." },
        { id: "S9", name: "History", category: "CORE", purpose: "Searchable, filterable transaction ledger with statement export." },
        { id: "S10", name: "Help & Support", category: "RECOVERY", purpose: "Plain-language help guides and direct human escalation route." },
      ]}
      errorsHeading="Built-In Error & Recovery Paths (E1–E4)"
      errors={[
        {
          id: "E1",
          situation: "Wrong PIN",
          message: "That PIN is not correct. You have 2 attempts left.",
          recovery: "Retry PIN entry or select Forgot PIN reset.",
        },
        {
          id: "E2",
          situation: "Number Not Found",
          message: "We could not find an account for this number. Check the number or choose a saved contact.",
          recovery: "Edit phone number inline or pick from saved contacts.",
        },
        {
          id: "E3",
          situation: "Insufficient Balance",
          message: "Your balance is KES X. This transfer needs KES Y including the fee.",
          recovery: "Lower transfer amount or inspect the fee breakdown.",
        },
        {
          id: "E4",
          situation: "Connection Lost",
          message: "We could not confirm this payment. It has NOT been repeated. Check History before trying again.",
          recovery: "Jump to History to verify status or contact human support.",
        },
      ]}
      a11yHeading="Accessibility & Inclusion Guardrails"
      a11yFeatures={[
        "200% Text-Size Toggle",
        "Full Keyboard Navigation + Focus Rings",
        "Screen-Reader Aria Labels",
        "WCAG 2.2 AA Contrast",
        "Plain-Language Copy",
        "Responsive Desktop / Tablet / Phone Layout",
      ]}
    />
  );
}
