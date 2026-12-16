import PrototypeLauncher from "@/components/PrototypeLauncher";

export default function PrototypeLauncherPage() {
  return (
    <PrototypeLauncher
      sectionBg="bg-[#FAF8FF]"
      cardBg="bg-white"
      borderColor="border-purple-200"
      headingColor="text-[#140B24]"
      bodyColor="text-slate-600"
      accentText="text-[#9333ea]"
      accentBarBg="bg-gradient-to-b from-[#d946ef] to-[#7e22ce]"
      primaryCtaClass="bg-[#9333ea] hover:bg-[#7e22ce]"
      primaryCtaGlow="shadow-[0_0_35px_-5px_rgba(147,51,234,0.65)]"
      secondaryCtaClass="border-[#9333ea] text-[#7e22ce] hover:bg-[#9333ea] hover:text-white"
      eyebrow="Interactive Coded Prototype"
      title="Launch Lotus Cashflows"
      description="Experience the full 10-screen responsive mobile-money web application—complete with live fee calculation, recipient verification, error recovery simulations, and 200% accessibility scaling."
      liveAppLabel="Open Lotus Cashflows App →"
      liveAppHref="https://lotus-cash.vercel.app/"
      repoLabel="View GitHub Repository"
      repoHref="https://github.com/Njenga-Icharia/lotus-cash"
      inspectTip="Open browser Inspect mode (Ctrl + Shift + I) and toggle the device toolbar to see Lotus Cashflows adapt seamlessly from desktop workspace to tablet and mobile screens."
      features={[
        { label: "10 Screens (S1–S10)", detail: "Login, Home, 4-Step Send, Receipt, History & Support" },
        { label: "Error Simulator", detail: "Test Wrong PIN, Low Balance & Network Loss safely" },
        { label: "WCAG 2.2 AA", detail: "200% text-size toggle & full keyboard focus rings" },
        { label: "Desk-First Ledger", detail: "Searchable, filterable & exportable mock history" },
      ]}
    />
  );
}
