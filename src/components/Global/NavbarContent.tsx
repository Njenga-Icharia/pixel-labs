import Navbar from "@/components/Navbar";

export default function NavbarContent() {
  return (
    <Navbar
      brandName="Pixel Labs"
      brandHref="/"
      dotColor="bg-[#d946ef] shadow-[0_0_12px_#d946ef]"
      bgColor="bg-[#050208]/90"
      borderColor="border-purple-500/20"
      linkHoverColor="hover:text-[#e879f9]"
      chevronColor="text-[#a855f7]"
      dropdownBgColor="bg-[#0e0817]"
      dropdownBorderColor="border-purple-500/30"
      dropdownHoverBg="hover:bg-purple-500/15"
      badgeBgColor="bg-purple-500/20"
      badgeTextColor="text-[#e879f9]"
      ctaText="Lotus Cashflows"
      ctaHref="https://lotus-cash.vercel.app/"
      ctaBgColor="bg-[#9333ea] hover:bg-[#a855f7]"
      ctaGlow="shadow-[0_0_25px_-5px_rgba(217,70,239,0.75)]"
      links={[
        { label: "Home", href: "/" },
        { label: "Team", href: "/team" },
      ]}
      dropdownLabel="Deliverables"
      dropdownItems={[
        { badge: "02", label: "Problem & Requirements", href: "/problem" },
        { badge: "03", label: "Design Alternatives", href: "/alternatives" },
        { badge: "04", label: "Prototype & Eval Plan", href: "/prototype" },
        { badge: "05", label: "Evaluation Results", href: "/results" },
        { badge: "06", label: "Final Presentation", href: "/presentation" },
      ]}
    />
  );
}