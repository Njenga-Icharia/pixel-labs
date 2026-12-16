import SpotlightGrid from '@/components/SpotlightGrid';

export default function SpotlightGridAgency() {
  return (
    <SpotlightGrid
      headingLine1="Your Digital Presence,"
      headingLine2="Designed To Stand Out"
      headingLine2Color="from-[#e879f9] via-[#a855f7] to-[#6366f1]"
      description="At Pixel Labs, we blend sharp visual design with modern web engineering to build sites people remember. Whether launching from scratch or redesigning an outdated platform, we bring your vision to life."
      ctaText="Explore Services"
      ctaHref="#case-studies"
      gridBaseColor="text-[rgba(168,85,247,0.12)]"
      gridHighlightColor="text-[#d946ef]/80"
      bgColor="bg-[#050208]"
      buttonColor="bg-[#9333ea] hover:bg-[#a855f7]"
      buttonGlow="shadow-[0_0_50px_-5px_rgba(217,70,239,0.75)]"
    />
  );
}