"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface PrototypeScreenItem {
  id: string;
  name: string;
  category: "FLOW" | "CORE" | "RECOVERY";
  purpose: string;
}

export interface ErrorRecoveryItem {
  id: string;
  situation: string;
  message: string;
  recovery: string;
}

export interface PrototypeArchitectureProps {
  sectionBg: string;
  cardBg: string;
  cardHoverBg: string;
  borderColor: string;
  cardHoverBorder: string;
  headingColor: string;
  bodyColor: string;
  accentText: string;
  accentBarBg: string;
  pillActiveClass: string;
  pillInactiveClass: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  screensHeading: string;
  screens: PrototypeScreenItem[];
  errorsHeading: string;
  errors: ErrorRecoveryItem[];
  a11yHeading: string;
  a11yFeatures: string[];
}

export default function PrototypeArchitecture({
  sectionBg,
  cardBg,
  cardHoverBg,
  borderColor,
  cardHoverBorder,
  headingColor,
  bodyColor,
  accentText,
  accentBarBg,
  pillActiveClass,
  pillInactiveClass,
  eyebrow,
  title,
  subtitle,
  screensHeading,
  screens,
  errorsHeading,
  errors,
  a11yHeading,
  a11yFeatures,
}: PrototypeArchitectureProps) {
  const [filter, setFilter] = useState<"ALL" | "FLOW" | "RECOVERY">("ALL");
  const reduced = useReducedMotion() ?? false;

  const visibleScreens = screens.filter((s) => {
    if (filter === "FLOW") return s.category === "FLOW";
    if (filter === "RECOVERY") return s.category === "RECOVERY";
    return true;
  });

  return (
    <section className={`w-full ${sectionBg} ${bodyColor} px-6 py-20 sm:px-8 lg:px-12`}>
      <div className="mx-auto max-w-7xl space-y-20">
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

        {/* Interactive 10-Screen Blueprint Grid */}
        <div>
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className={`text-2xl font-bold sm:text-3xl ${headingColor}`}>{screensHeading}</h2>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter prototype screens">
              {[
                { key: "ALL", label: `All Screens (${screens.length})` },
                { key: "FLOW", label: "Send Wizard (S3–S7)" },
                { key: "RECOVERY", label: "Errors & Support (S8–S10)" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.key}
                  onClick={() => setFilter(tab.key as "ALL" | "FLOW" | "RECOVERY")}
                  className={`rounded-full px-4 py-2 text-xs font-bold tracking-wide transition-all duration-200 ${
                    filter === tab.key ? pillActiveClass : pillInactiveClass
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {visibleScreens.map((screen) => (
              <div
                key={screen.id}
                className={`group relative overflow-hidden rounded-2xl border ${borderColor} ${cardBg} p-6 transition-all duration-300 motion-safe:hover:-translate-y-1.5 ${cardHoverBg} ${cardHoverBorder}`}
              >
                <div
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 ${accentBarBg}`}
                />
                <span className={`text-xs font-black tracking-widest ${accentText}`}>
                  {screen.id}
                </span>
                <h3 className={`mt-2 text-lg font-bold transition-transform duration-300 group-hover:translate-x-1 ${headingColor}`}>
                  {screen.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {screen.purpose}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Error & Recovery States (E1–E4) */}
        <div>
          <h2 className={`mb-8 text-2xl font-bold sm:text-3xl ${headingColor}`}>{errorsHeading}</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {errors.map((err) => (
              <div
                key={err.id}
                className={`group relative overflow-hidden rounded-2xl border ${borderColor} ${cardBg} p-7 transition-all duration-300 motion-safe:hover:-translate-y-1 ${cardHoverBg} ${cardHoverBorder}`}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-rose-500/15 px-2.5 py-1 text-xs font-black text-rose-300">
                    {err.id}: {err.situation}
                  </span>
                  <span className={`text-xs font-bold ${accentText}`}>Safe Recovery</span>
                </div>
                <p className={`mt-4 text-sm font-semibold ${headingColor}`}>
                  &ldquo;{err.message}&rdquo;
                </p>
                <p className="mt-2 text-xs text-slate-300">
                  <strong className={accentText}>Recovery Action: </strong>
                  {err.recovery}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Built-in Accessibility Strip */}
        <div className={`rounded-3xl border ${borderColor} ${cardBg} p-8`}>
          <h3 className={`text-lg font-bold ${headingColor}`}>{a11yHeading}</h3>
          <div className="mt-4 flex flex-wrap gap-3">
            {a11yFeatures.map((feat) => (
              <span
                key={feat}
                className="rounded-full border border-purple-500/30 bg-[#050208]/70 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/50"
              >
                {feat}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
