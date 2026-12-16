"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface ScoreRow {
  principle: string;
  scoreA: number;
  scoreB: number;
  scoreC: number;
}

export interface EvaluationMatrixProps {
  sectionBg: string;
  cardBg: string;
  borderColor: string;
  headingColor: string;
  bodyColor: string;
  accentText: string;
  accentBarBg: string;
  winnerColBg: string;
  rowHoverClass: string;
  tableHeading: string;
  tableSubtitle: string;
  rows: ScoreRow[];
  totals: { a: number; b: number; c: number; max: number };
  rationaleEyebrow: string;
  rationaleTitle: string;
  rationaleBody: string;
  hybridNote: string;
}

export default function EvaluationMatrix({
  sectionBg,
  cardBg,
  borderColor,
  headingColor,
  bodyColor,
  accentText,
  accentBarBg,
  winnerColBg,
  rowHoverClass,
  tableHeading,
  tableSubtitle,
  rows,
  totals,
  rationaleEyebrow,
  rationaleTitle,
  rationaleBody,
  hybridNote,
}: EvaluationMatrixProps) {
  const reduced = useReducedMotion() ?? false;

  return (
    <section className={`w-full ${sectionBg} ${bodyColor} px-6 py-20 sm:px-8 lg:px-12`}>
      <div className="mx-auto max-w-7xl space-y-16">
        {/* Selection Rationale Card */}
        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className={`group relative overflow-hidden rounded-3xl border ${borderColor} ${cardBg} p-8 shadow-sm sm:p-10`}
        >
          <div className={`absolute inset-y-0 left-0 w-1.5 transition-all duration-300 group-hover:w-2.5 ${accentBarBg}`} />
          <span className={`block text-xs font-black uppercase tracking-widest ${accentText}`}>
            {rationaleEyebrow}
          </span>
          <h2 className={`mt-2 text-3xl font-bold ${headingColor}`}>{rationaleTitle}</h2>
          <p className="mt-4 text-base leading-relaxed sm:text-lg">{rationaleBody}</p>
          <p className="mt-4 rounded-xl border border-purple-200 bg-purple-50/70 p-4 text-sm font-medium text-[#140B24]">
            <strong>Design Upgrade: </strong>
            {hybridNote}
          </p>
        </motion.div>

        {/* Heuristic & POUR Scoring Matrix */}
        <div>
          <h2 className={`text-2xl font-bold sm:text-3xl ${headingColor}`}>{tableHeading}</h2>
          <p className="mt-2 mb-8 text-sm">{tableSubtitle}</p>

          <div className={`overflow-x-auto rounded-2xl border ${borderColor} ${cardBg} shadow-sm`}>
            <table className="w-full text-left text-sm">
              <thead className={`border-b ${borderColor} text-xs uppercase tracking-wider ${accentText}`}>
                <tr>
                  <th className="px-6 py-4">Heuristic / Accessibility Principle</th>
                  <th className="px-6 py-4 text-center">A: Dashboard</th>
                  <th className={`px-6 py-4 text-center font-black ${winnerColBg}`}>
                    B: Wizard (Winner)
                  </th>
                  <th className="px-6 py-4 text-center">C: Command Bar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-purple-200/40">
                {rows.map((r) => (
                  <tr key={r.principle} className={`group transition-colors duration-150 ${rowHoverClass}`}>
                    <td className={`px-6 py-3.5 font-medium transition-transform duration-150 group-hover:translate-x-1 ${headingColor}`}>
                      {r.principle}
                    </td>
                    <td className="px-6 py-3.5 text-center">{r.scoreA} / 5</td>
                    <td className={`px-6 py-3.5 text-center font-bold ${accentText} ${winnerColBg}`}>
                      {r.scoreB} / 5
                    </td>
                    <td className="px-6 py-3.5 text-center">{r.scoreC} / 5</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className={`border-t-2 ${borderColor} font-black ${headingColor}`}>
                <tr>
                  <td className="px-6 py-4 uppercase tracking-wider">Total Score</td>
                  <td className="px-6 py-4 text-center">{totals.a} / {totals.max}</td>
                  <td className={`px-6 py-4 text-center text-base ${accentText} ${winnerColBg}`}>
                    {totals.b} / {totals.max}
                  </td>
                  <td className="px-6 py-4 text-center">{totals.c} / {totals.max}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
