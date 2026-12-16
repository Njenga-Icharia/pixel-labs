import HeroVideo from "@/components/HeroVideo";

export default function HeroVideoTeam() {
  return (
    <HeroVideo
      videoSrc="/videos/teambg1.mp4"
      heightClass="min-h-[62vh] py-28"
      overlayClass="bg-[#050208]/70"
      badgeText="Part 1 — The Builders"
      badgeClass="border-purple-500/40 bg-[#0e0817]/80 text-[#e879f9]"
      headingText="Meet"
      headingHighlight="Pixel Labs"
      highlightGradientClass="from-[#e879f9] via-[#a855f7] to-cyan-400"
      description="The UX researchers, interaction designers, and full-stack engineers behind Lotus Cashflows—combining human-centered research with resilient web engineering."
      bottomFadeClass="from-transparent to-[#050208]"
    />
  );
}
