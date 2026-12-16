import ResearchContextProblem from "@/components/LocalComponentsProblem/ResearchContextProblem";
import RequirementsMatrixProblem from "@/components/LocalComponentsProblem/RequirementsMatrixProblem";

export default function ProblemPage() {
  return (
    <div className="relative overflow-x-hidden">
      <ResearchContextProblem />
      <RequirementsMatrixProblem />
    </div>
  );
}
