"use client";

import ProblemSummaryHomepage from "@/components/LocalComponentsHomepage/ProblemSummaryHomepage";
import SpotlightGridHomepage from "@/components/LocalComponentsHomepage/SpotlightGridHomepage";
import StatsAboutHomepage from "@/components/LocalComponentsHomepage/StatsAboutHomepage";
import ResponsiveWindowHomepage from "@/components/LocalComponentsHomepage/ResponsiveWindowHomepage";

export default function HomePage() {
  return (
    <div className="relative overflow-x-hidden">
      <SpotlightGridHomepage />
      <StatsAboutHomepage />
      <ProblemSummaryHomepage />
      <div id="case-studies" className="scroll-mt-20">
        <ResponsiveWindowHomepage />
      </div>
    </div>
  );
}