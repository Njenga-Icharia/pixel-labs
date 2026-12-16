"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

export interface PrototypeFeaturePill {
  label: string;
  detail: string;
}

export interface PrototypeLauncherProps {
  sectionBg: string;
  cardBg: string;
  borderColor: string;
  headingColor: string;
  bodyColor: string;
  accentText: string;
  accentBarBg: string;
  primaryCtaClass: string;
  primaryCtaGlow: string;
  secondaryCtaClass: string;
  eyebrow: string;
  title: string;
  description: string;
  features: PrototypeFeaturePill[];
  liveAppLabel: string;
  liveAppHref: string;
  repoLabel: string;
  repoHref: string;
  inspectTip: string;
}

export default function PrototypeLauncher({
  sectionBg,
  cardBg,
  borderColor,
  headingColor,
  bodyColor,
  accentText,
  accentBarBg,
  primaryCtaClass,
  primaryCtaGlow,
  secondaryCtaClass,
  eyebrow,
  title,
  description,
  features,
  liveAppLabel,
  liveAppHref,
  repoLabel,
  repoHref,
  inspectTip,
}: PrototypeLauncherProps) {
  const reduced = useReducedMotion() ?? false;

  return (
    <section className={`w-full ${sectionBg} ${bodyColor} px-6 py-20 sm:px-8 lg:px-12`}>
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className={`relative overflow-hidden rounded-3xl border ${borderColor} ${cardBg} p-8 shadow-sm sm:p-12`}
        >
          <div className={`absolute inset-y-0 left-0 w-2 ${accentBarBg}`} />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-6 lg:col-span-7">
              <span className={`inline-block text-xs font-black uppercase tracking-widest ${accentText}`}>
                {eyebrow}
              </span>
              <h2 className={`text-3xl font-black sm:text-4xl lg:text-5xl ${headingColor}`}>
                {title}
              </h2>
              <p className="text-base leading-relaxed sm:text-lg">{description}</p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href={liveAppHref}
                  className={`rounded-full px-8 py-4 text-sm font-bold text-white transition-all duration-200 motion-safe:hover:-translate-y-0.5 ${primaryCtaClass} ${primaryCtaGlow}`}
                >
                  {liveAppLabel}
                </Link>
                <a
                  href={repoHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`rounded-full border-2 px-7 py-3.5 text-sm font-bold transition-colors ${secondaryCtaClass}`}
                >
                  {repoLabel}
                </a>
              </div>

              <p className="rounded-xl border border-purple-200 bg-purple-50/70 p-4 text-xs font-medium text-[#140B24]">
                <strong>Responsive Demo Tip: </strong>
                {inspectTip}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
              {features.map((f) => (
                <div
                  key={f.label}
                  className="group rounded-2xl border border-purple-200 bg-[#FAF8FF] p-5 transition-all duration-200 hover:border-[#9333ea] motion-safe:hover:-translate-y-1"
                >
                  <span className={`block text-xs font-black uppercase tracking-wider ${accentText}`}>
                    {f.label}
                  </span>
                  <p className={`mt-1.5 text-sm font-semibold ${headingColor}`}>{f.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
