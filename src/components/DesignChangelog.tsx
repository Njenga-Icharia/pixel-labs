"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface HeuristicIssueRow {
  id: string;
  problem: string;
  heuristic: string;
  severity: string;
  fix: string;
}

// CHANGED: optional beforeSrc / afterSrc let you show real screenshots.
// Without them the card shows the written before/after description.
export interface BeforeAfterItem {
  problemId: string;
  changeSummary: string;
  beforeNote: string;
  afterNote: string;
  beforeSrc?: string;
  afterSrc?: string;
}

export interface DesignChangelogProps {
  sectionBg: string;
  cardBg: string;
  cardHoverBg: string;
  borderColor: string;
  cardHoverBorder: string;
  headingColor: string;
  bodyColor: string;
  accentText: string;
  accentBarBg: string;
  rowHoverClass: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  issues: HeuristicIssueRow[];
  changelogHeading: string;
  changes: BeforeAfterItem[];
}

export default function DesignChangelog({
  sectionBg,
  cardBg,
  cardHoverBg,
  borderColor,
  cardHoverBorder,
  headingColor,
  bodyColor,
  accentText,
  accentBarBg,
  rowHoverClass,
  eyebrow,
  title,
  subtitle,
  issues,
  changelogHeading,
  changes,
}: DesignChangelogProps) {
  const reduced = useReducedMotion() ?? false;

  return (
    <section className={`w-full ${sectionBg} ${bodyColor} px-6 py-20 sm:px-8 lg:px-12`}>
      <div className="mx-auto max-w-7xl space-y-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <span className={`block text-xs font-black uppercase tracking-widest ${accentText}`}>
            {eyebrow}
          </span>
          <h2 className={`mt-2 text-3xl font-bold sm:text-4xl ${headingColor}`}>{title}</h2>
          <p className="mt-3 text-base leading-relaxed">{subtitle}</p>
        </motion.div>

        {/* Findings table */}
        <div className={`overflow-x-auto rounded-2xl border ${borderColor} ${cardBg} shadow-sm`}>
          <table className="w-full text-left text-sm">
            <thead className={`border-b ${borderColor} text-xs uppercase tracking-wider ${accentText}`}>
              <tr>
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Issue Found</th>
                <th className="px-6 py-4">Heuristic Violated</th>
                <th className="px-6 py-4">Severity (0–4)</th>
                <th className="px-6 py-4">Planned / Applied Fix</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-200/40">
              {issues.map((item) => (
                <tr key={item.id} className={`group transition-colors duration-150 ${rowHoverClass}`}>
                  <td className={`px-6 py-3.5 font-black transition-transform duration-150 group-hover:translate-x-1 ${accentText}`}>
                    {item.id}
                  </td>
                  <td className={`px-6 py-3.5 font-medium ${headingColor}`}>{item.problem}</td>
                  <td className="px-6 py-3.5">{item.heuristic}</td>
                  <td className="px-6 py-3.5 font-bold">{item.severity}</td>
                  <td className="px-6 py-3.5">{item.fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Before & after */}
        <div>
          <h3 className={`mb-6 text-2xl font-bold ${headingColor}`}>{changelogHeading}</h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {changes.map((c) => (
              <div
                key={c.problemId}
                className={`group relative overflow-hidden rounded-2xl border ${borderColor} ${cardBg} p-6 shadow-sm transition-all duration-300 motion-safe:hover:-translate-y-1.5 ${cardHoverBg} ${cardHoverBorder}`}
              >
                <div
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 ${accentBarBg}`}
                />
                <span className={`text-xs font-black uppercase tracking-widest ${accentText}`}>
                  Ref: {c.problemId}
                </span>
                <h4 className={`mt-2 text-lg font-bold ${headingColor}`}>{c.changeSummary}</h4>

                {/* CHANGED: "Screenshot Slot" labels replaced by Before / After, plus optional images */}
                <div className="mt-4 space-y-3 text-xs">
                  <div className="rounded-xl border border-rose-300 bg-rose-50/60 p-3 text-rose-900">
                    <strong>Before:</strong> {c.beforeNote}
                    {c.beforeSrc && (
                      <img
                        src={c.beforeSrc}
                        alt={`Before: ${c.changeSummary}`}
                        className="mt-3 w-full rounded-lg border border-rose-200"
                      />
                    )}
                  </div>
                  <div className="rounded-xl border border-emerald-300 bg-emerald-50/60 p-3 text-emerald-900">
                    <strong>After:</strong> {c.afterNote}
                    {c.afterSrc && (
                      <img
                        src={c.afterSrc}
                        alt={`After: ${c.changeSummary}`}
                        className="mt-3 w-full rounded-lg border border-emerald-200"
                      />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
