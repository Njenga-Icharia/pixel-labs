import React from "react";

export interface HeroVideoProps {
  videoSrc: string;
  heightClass?: string;
  overlayClass?: string;
  badgeText?: string;
  badgeClass?: string;
  headingText: string;
  headingHighlight: string;
  highlightGradientClass: string;
  description: string;
  bottomFadeClass?: string;
}

export default function HeroVideo({
  videoSrc,
  heightClass = "min-h-[60vh] py-24",
  overlayClass = "bg-[#050208]/65",
  badgeText,
  badgeClass = "border-purple-500/40 bg-purple-500/15 text-[#e879f9]",
  headingText,
  headingHighlight,
  highlightGradientClass,
  description,
  bottomFadeClass = "from-transparent to-[#050208]",
}: HeroVideoProps) {
  return (
    <section
      className={`relative w-full ${heightClass} flex items-center justify-center overflow-hidden bg-[#050208]`}
    >
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 z-0 h-full w-full object-cover"
      >
        <source src={videoSrc} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark Contrast Overlay */}
      <div aria-hidden="true" className={`absolute inset-0 z-10 ${overlayClass}`} />

      {/* Bottom Edge Blend into Next Section */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-b ${bottomFadeClass}`}
      />

      {/* Centered Content */}
      <div className="relative z-20 mx-auto max-w-5xl px-6 text-center text-white">
        {badgeText && (
          <span
            className={`mb-6 inline-block rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-widest backdrop-blur-md ${badgeClass}`}
          >
            {badgeText}
          </span>
        )}

        <h1 className="text-4xl font-black uppercase tracking-tight sm:text-6xl lg:text-7xl">
          {headingText}{" "}
          <span
            className={`bg-gradient-to-r ${highlightGradientClass} bg-clip-text text-transparent`}
          >
            {headingHighlight}
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base font-medium leading-relaxed text-slate-200 sm:text-xl">
          {description}
        </p>
      </div>
    </section>
  );
}
