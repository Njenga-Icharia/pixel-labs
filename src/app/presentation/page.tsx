import PresentationDeckPage from "@/components/LocalComponentsPresentation/PresentationDeckPage";
import PrototypeLauncherPage from "@/components/LocalComponentsPresentation/PrototypeLauncherPage";

export default function PresentationPage() {
  return (
    <div className="relative overflow-x-hidden">
      <PresentationDeckPage />
      <PrototypeLauncherPage />
    </div>
  );
}
