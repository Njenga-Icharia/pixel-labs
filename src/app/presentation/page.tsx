import PresentationDeckPage from "@/components/LocalComponentsPresentation/PresentationDeckPage";
import PresentationDownloads from "@/components/LocalComponentsPresentation/PresentationDownloads";
import PrototypeLauncherPage from "@/components/LocalComponentsPresentation/PrototypeLauncherPage";

export default function PresentationPage() {
  return (
    <div className="relative overflow-x-hidden">
      <PresentationDeckPage />
      <PresentationDownloads />
      <PrototypeLauncherPage />
    </div>
  );
}