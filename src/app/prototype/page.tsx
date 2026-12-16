import PrototypeArchitecturePage from "@/components/LocalComponentsPrototype/PrototypeArchitecturePage";
import EvaluationPlanPage from "@/components/LocalComponentsPrototype/EvaluationPlanPage";

export default function PrototypePage() {
  return (
    <div className="relative overflow-x-hidden">
      <PrototypeArchitecturePage />
      <EvaluationPlanPage />
    </div>
  );
}
