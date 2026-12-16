// Put this file in: components/LocalComponentsPresentation/PresentationDownloads.tsx
//
// Put this file in your project's /public folder (no spaces in the name):
//   public/Lotus_Cashflows_Pixel_Labs.pdf

const PDF_FILE = "Lotus_Cashflows_Pixel_Labs.pdf";

const primary =
  "rounded-full bg-[#9333ea] px-6 py-3 text-sm font-bold text-white shadow-[0_0_25px_-4px_rgba(217,70,239,0.75)] transition-all duration-200 hover:bg-[#7e22ce] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400";

export default function PresentationDownloads() {
  return (
    <section className="w-full bg-[#050208] px-6 pb-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-3xl border border-purple-500/25 bg-[#0e0817] p-8 sm:p-10">
          <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-cyan-400 to-[#9333ea]" />
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Read the full presentation</h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
            The complete Pixel Labs deck: problem, design alternatives, prototype, pilot
            evaluation results and limitations.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`/${PDF_FILE}`} target="_blank" rel="noopener noreferrer" className={primary}>
              View presentation (PDF)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}