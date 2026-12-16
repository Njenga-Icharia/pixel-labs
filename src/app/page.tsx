"use client";

import ProblemSummaryHomepage from "@/components/LocalComponentsHomepage/ProblemSummaryHomepage";
import SpotlightGridHomepage from "@/components/LocalComponentsHomepage/SpotlightGridHomepage";
import StatsAboutHomepage from "@/components/LocalComponentsHomepage/StatsAboutHomepage";

export default function HomePage() {
  return (
    <div className="relative overflow-x-hidden">
      <SpotlightGridHomepage />
      <StatsAboutHomepage />
      <ProblemSummaryHomepage />
    </div>
  );
}
