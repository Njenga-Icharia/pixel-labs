import Footer from "@/components/Footer";

export default function FooterContent() {
  return (
    <Footer
      brandName="Pixel Labs"
      brandHref="/"
      dotColor="bg-[#d946ef] shadow-[0_0_12px_#d946ef]"
      tagline="A multidisciplinary UX engineering and design studio crafting accessible, responsive digital products for real-world workflows."
      projectBadgeText="Featured Case Study: Lotus Cashflows"
      projectBadgeBg="bg-purple-500/15 border border-purple-500/30"
      projectBadgeTextCol="text-[#e879f9]"
      bgColor="bg-[#050208]"
      borderColor="border-purple-500/20"
      headingColor="text-purple-300"
      linkHoverColor="hover:text-[#e879f9]"
      columns={[
        {
          heading: "Agency",
          links: [
            { label: "Home", href: "/" },
            { label: "Our Team", href: "/team" },
            { label: "Lotus Cashflows App", href: "/lotus-cashflows" },
          ],
        },
        {
          heading: "Research & Design",
          links: [
            { label: "Part 2: Problem & Requirements", href: "/problem" },
            { label: "Part 3: Design Alternatives", href: "/alternatives" },
            { label: "Part 4: Prototype & Plan", href: "/prototype" },
          ],
        },
        {
          heading: "Testing & Launch",
          links: [
            { label: "Part 5: Evaluation Results", href: "/results" },
            { label: "Part 6: Final Presentation", href: "/presentation" },
          ],
        },
      ]}
      copyrightText="© 2026 Pixel Labs. All rights reserved."
      subNote="HCI Group Project — Mobile Money Service"
    />
  );
}
