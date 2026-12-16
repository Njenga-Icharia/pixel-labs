"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export interface SlideHighlight {
  slideNumber: string;
  title: string;
  summary: string;
  takeaway: string;
  imageUrl?: string;
}

export interface PresentationDeckProps {
  sectionBg: string;
  cardBg: string;
  borderColor: string;
  headingColor: string;
  bodyColor: string;
  accentText: string;
  accentBarBg: string;
  tabActiveClass: string;
  tabInactiveClass: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  slides: SlideHighlight[];
}

export default function PresentationDeck({
  sectionBg,
  cardBg,
  borderColor,
  headingColor,
  bodyColor,
  accentText,
  accentBarBg,
  tabActiveClass,
  tabInactiveClass,
  eyebrow,
  title,
  subtitle,
  slides,
}: PresentationDeckProps) {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const reduced = useReducedMotion() ?? false;
  const current = slides[activeIdx];

  return (
    <section className={`w-full ${sectionBg} ${bodyColor} px-6 py-20 sm:px-8 lg:px-12`}>
      <div className="mx-auto max-w-7xl space-y-12">
        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <span
            className={`mb-5 inline-block rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest ${accentText}`}
          >
            {eyebrow}
          </span>
          <h1 className={`text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl ${headingColor}`}>
            {title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed">{subtitle}</p>
        </motion.div>

        {/* Interactive Slide Selector */}
        <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Presentation slides">
          {slides.map((s, idx) => (
            <button
              key={s.slideNumber}
              type="button"
              role="tab"
              aria-selected={activeIdx === idx}
              onClick={() => setActiveIdx(idx)}
              className={`rounded-full px-4 py-2.5 text-xs font-bold tracking-wide transition-all duration-200 motion-safe:hover:-translate-y-0.5 ${
                activeIdx === idx ? tabActiveClass : tabInactiveClass
              }`}
            >
              {s.slideNumber}: {s.title}
            </button>
          ))}
        </div>

        {/* Active Slide Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.slideNumber}
            initial={{ opacity: 0, y: reduced ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : -12 }}
            transition={{ duration: 0.35 }}
            className={`grid grid-cols-1 gap-8 rounded-3xl border ${borderColor} ${cardBg} p-8 lg:grid-cols-12 lg:p-10`}
          >
            <div className="flex flex-col justify-between space-y-6 lg:col-span-6">
              <div>
                <span className={`text-xs font-black uppercase tracking-widest ${accentText}`}>
                  {current.slideNumber}
                </span>
                <h2 className={`mt-2 text-3xl font-bold ${headingColor}`}>{current.title}</h2>
                <p className="mt-4 text-base leading-relaxed">{current.summary}</p>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-purple-500/25 bg-[#050208]/70 p-5">
                <div className={`absolute inset-y-0 left-0 w-1.5 ${accentBarBg}`} />
                <span className={`block text-xs font-bold uppercase tracking-wider ${accentText}`}>
                  Key Presentation Takeaway
                </span>
                <p className="mt-1.5 text-sm font-medium text-slate-200">{current.takeaway}</p>
              </div>
            </div>

            {/* Slide / App Screenshot Frame */}
            <div className="lg:col-span-6">
              <div className="group relative flex aspect-video w-full flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-purple-500/35 bg-[#050208]/85 p-6 text-center transition hover:border-cyan-400/60">
                {current.imageUrl ? (
                  <img
                    src={current.imageUrl}
                    alt={current.title}
                    className="h-full w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="space-y-2">
                    <span className={`inline-block rounded-full bg-purple-500/15 px-3 py-1 text-xs font-bold ${accentText}`}>
                      Slide & App Screenshot Slot ({current.slideNumber})
                    </span>
                    <p className={`text-sm font-bold ${headingColor}`}>
                      Drop screenshot of {current.title} here
                    </p>
                    <p className="mx-auto max-w-xs text-xs text-slate-400">
                      Save PNGs in <code className="text-cyan-300">public/images/</code> and add <code className="text-cyan-300">imageUrl</code> inside <code className="text-cyan-300">PresentationDeckPage.tsx</code>.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
