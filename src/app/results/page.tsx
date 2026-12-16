import EvaluationResultsPage from "@/components/LocalComponentsResults/EvaluationResultsPage";
import DesignChangelogPage from "@/components/LocalComponentsResults/DesignChangelogPage";

export default function ResultsPage() {
  return (
    <div className="relative overflow-x-hidden">
      <EvaluationResultsPage />
      <DesignChangelogPage />
    </div>
  );
}
