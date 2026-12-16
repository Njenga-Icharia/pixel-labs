import AlternativesShowcasePage from "@/components/LocalComponentsAlternatives/AlternativesShowcasePage";
import EvaluationMatrixPage from "@/components/LocalComponentsAlternatives/EvaluationMatrixPage";

export default function AlternativesPage() {
  return (
    <div className="relative overflow-x-hidden">
      <AlternativesShowcasePage />
      <EvaluationMatrixPage />
    </div>
  );
}
