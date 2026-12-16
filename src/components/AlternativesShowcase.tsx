"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export interface DesignAlternativeItem {
  id: string;
  tabLabel: string;
  badge: string;
  isWinner?: boolean;
  title: string;
  idea: string;
  flowSteps: string[];
  strengths: string[];
  weaknesses: string[];
  accessibility: string;
  imageUrl?: string;
  imagePlaceholderLabel: string;
}

export interface AlternativesShowcaseProps {
  sectionBg: string;
  cardBg: string;
  borderColor: string;
  headingColor: string;
  bodyColor: string;
  accentText: string;
  winnerBadgeClass: string;
  tabActiveClass: string;
  tabInactiveClass: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  alternatives: DesignAlternativeItem[];
}

export default function AlternativesShowcase({
  sectionBg,
  cardBg,
  borderColor,
  headingColor,
  bodyColor,
  accentText,
  winnerBadgeClass,
  tabActiveClass,
  tabInactiveClass,
  eyebrow,
  title,
  subtitle,
  alternatives,
}: AlternativesShowcaseProps) {
  const [activeIdx, setActiveIdx] = useState<number>(1); // Default to Alternative B (Selected)
  const reduced = useReducedMotion() ?? false;
  const current = alternatives[activeIdx];

  return (
    <section className={`w-full ${sectionBg} ${bodyColor} px-6 py-20 sm:px-8 lg:px-12`}>
      <div className="mx-auto max-w-7xl space-y-12">
        {/* Header */}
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

        {/* Interactive Alternative Switcher Tabs */}
        <div className="flex flex-wrap gap-3" role="tablist" aria-label="Design alternatives">
          {alternatives.map((alt, idx) => {
            const isActive = activeIdx === idx;
            return (
              <button
                key={alt.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIdx(idx)}
                className={`flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-bold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 motion-safe:hover:-translate-y-0.5 ${
                  isActive ? tabActiveClass : tabInactiveClass
                }`}
              >
                <span>{alt.tabLabel}</span>
                {alt.isWinner && (
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-black uppercase ${winnerBadgeClass}`}>
                    Selected
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Alternative Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: reduced ? 0 : 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : -14 }}
            transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
            className={`grid grid-cols-1 gap-10 rounded-3xl border ${borderColor} ${cardBg} p-8 lg:grid-cols-12 lg:p-10`}
          >
            {/* Left Column: Core Idea, Flow & Trade-offs */}
            <div className="space-y-8 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className={`text-xs font-black uppercase tracking-widest ${accentText}`}>
                    {current.badge}
                  </span>
                  {current.isWinner && (
                    <span className={`rounded-full px-3 py-0.5 text-xs font-bold ${winnerBadgeClass}`}>
                      Chosen for Prototype
                    </span>
                  )}
                </div>
                <h2 className={`mt-2 text-3xl font-bold ${headingColor}`}>{current.title}</h2>
                <p className="mt-3 text-base leading-relaxed">{current.idea}</p>
              </div>

              {/* Step-by-Step Flow Pills */}
              <div>
                <h3 className={`mb-3 text-xs font-black uppercase tracking-widest ${accentText}`}>
                  Interaction Flow
                </h3>
                <ol className="flex flex-wrap items-center gap-2">
                  {current.flowSteps.map((step, i) => (
                    <li
                      key={step}
                      className="flex items-center gap-2 rounded-xl border border-purple-500/25 bg-[#050208]/70 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/50"
                    >
                      <span className={`font-black ${accentText}`}>{i + 1}.</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Strengths & Weaknesses */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5">
                  <h4 className="text-xs font-black uppercase tracking-widest text-emerald-300">
                    Strengths
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-slate-200">
                    {current.strengths.map((s) => (
                      <li key={s}>• {s}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-5">
                  <h4 className="text-xs font-black uppercase tracking-widest text-rose-300">
                    Weaknesses
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-slate-200">
                    {current.weaknesses.map((w) => (
                      <li key={w}>• {w}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Accessibility Note */}
              <div className="rounded-2xl border border-purple-500/20 bg-[#050208]/50 p-4 text-sm">
                <strong className={headingColor}>Accessibility & Inclusion: </strong>
                <span>{current.accessibility}</span>
              </div>
            </div>

            {/* Right Column: Sketch / Wireframe Image Slot */}
            <div className="flex flex-col justify-center lg:col-span-5">
              <div className="group relative flex min-h-[340px] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-purple-500/35 bg-[#050208]/80 p-6 text-center transition hover:border-cyan-400/60">
                {current.imageUrl ? (
                  <img
                    src={current.imageUrl}
                    alt={current.title}
                    className="h-full w-full rounded-xl object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="space-y-3">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-purple-500/15 text-cyan-300">
                      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className={`text-sm font-bold ${headingColor}`}>
                      {current.imagePlaceholderLabel}
                    </p>
                    <p className="mx-auto max-w-xs text-xs text-slate-400">
                      Add your wireframe sketch to <code className="text-cyan-300">public/images/</code> and pass <code className="text-cyan-300">imageUrl</code> in <code className="text-cyan-300">AlternativesShowcasePage.tsx</code>.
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
