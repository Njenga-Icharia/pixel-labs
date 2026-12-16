"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface ParticipantResultRow {
  id: string;
  profile: string;
  device: string;
  experience: string;
  susScore: string;
}

// CHANGED: the pilot had four participants (U1–U4), so the p5 field is removed.
export interface TaskResultRow {
  task: string;
  p1: string;
  p2: string;
  p3: string;
  p4: string;
  avgTime: string;
  errors: string;
}

export interface EvaluationResultsProps {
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
  rowHoverClass: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  bannerNotice: string;
  summaryMetrics: { label: string; value: string; target: string }[];
  participantsHeading: string;
  participants: ParticipantResultRow[];
  tasksHeading: string;
  tasks: TaskResultRow[];
}

export default function EvaluationResults({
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
  rowHoverClass,
  eyebrow,
  title,
  subtitle,
  bannerNotice,
  summaryMetrics,
  participantsHeading,
  participants,
  tasksHeading,
  tasks,
}: EvaluationResultsProps) {
  const [activeTab, setActiveTab] = useState<"TASKS" | "PARTICIPANTS">("TASKS");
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

        {/* Pilot status notice */}
        <div className={`relative overflow-hidden rounded-2xl border ${borderColor} ${cardBg} p-6`}>
          <div className={`absolute inset-y-0 left-0 w-1.5 ${accentBarBg}`} />
          <p className="text-sm font-medium text-slate-200">{bannerNotice}</p>
        </div>

        {/* Summary metrics */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {summaryMetrics.map((m) => (
            <div
              key={m.label}
              className={`group relative overflow-hidden rounded-2xl border ${borderColor} ${cardBg} p-6 transition-all duration-300 motion-safe:hover:-translate-y-1.5 ${cardHoverBg} ${cardHoverBorder}`}
            >
              <div
                aria-hidden="true"
                className={`absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 ${accentBarBg}`}
              />
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                {m.label}
              </span>
              {/* CHANGED: text-2xl so longer real values such as "T4 4/4 · T3 1/4" fit the card */}
              <p className={`mt-2 text-2xl font-black ${accentText}`}>{m.value}</p>
              <p className="mt-1 text-xs text-slate-400">Target: {m.target}</p>
            </div>
          ))}
        </div>

        {/* Switcher between Task Matrix and Participant SUS sheet */}
        <div>
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className={`text-2xl font-bold sm:text-3xl ${headingColor}`}>
              {activeTab === "TASKS" ? tasksHeading : participantsHeading}
            </h2>
            <div className="flex gap-2" role="tablist" aria-label="Results view">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "TASKS"}
                onClick={() => setActiveTab("TASKS")}
                className={`rounded-full px-5 py-2 text-xs font-bold transition-all duration-200 ${
                  activeTab === "TASKS" ? pillActiveClass : pillInactiveClass
                }`}
              >
                Task Results (T1–T7)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "PARTICIPANTS"}
                onClick={() => setActiveTab("PARTICIPANTS")}
                className={`rounded-full px-5 py-2 text-xs font-bold transition-all duration-200 ${
                  activeTab === "PARTICIPANTS" ? pillActiveClass : pillInactiveClass
                }`}
              >
                {/* CHANGED: P1–P5 → U1–U4 */}
                Participants & SUS (U1–U4)
              </button>
            </div>
          </div>

          {activeTab === "TASKS" ? (
            <div className={`overflow-x-auto rounded-2xl border ${borderColor} ${cardBg}`}>
              <table className="w-full text-left text-sm">
                <thead className={`border-b ${borderColor} text-xs uppercase tracking-wider ${accentText}`}>
                  <tr>
                    <th className="px-5 py-4">Task</th>
                    {/* CHANGED: headers are U1–U4 and the P5 column is removed */}
                    <th className="px-4 py-4 text-center">U1</th>
                    <th className="px-4 py-4 text-center">U2</th>
                    <th className="px-4 py-4 text-center">U3</th>
                    <th className="px-4 py-4 text-center">U4</th>
                    <th className="px-5 py-4">Avg. Time</th>
                    <th className="px-5 py-4">Errors</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-purple-500/15">
                  {tasks.map((t) => (
                    <tr key={t.task} className={`group transition-colors duration-150 ${rowHoverClass}`}>
                      <td className={`px-5 py-3.5 font-bold ${headingColor}`}>{t.task}</td>
                      <td className="px-4 py-3.5 text-center">{t.p1}</td>
                      <td className="px-4 py-3.5 text-center">{t.p2}</td>
                      <td className="px-4 py-3.5 text-center">{t.p3}</td>
                      <td className="px-4 py-3.5 text-center">{t.p4}</td>
                      <td className="px-5 py-3.5">{t.avgTime}</td>
                      <td className="px-5 py-3.5">{t.errors}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className={`overflow-x-auto rounded-2xl border ${borderColor} ${cardBg}`}>
              <table className="w-full text-left text-sm">
                <thead className={`border-b ${borderColor} text-xs uppercase tracking-wider ${accentText}`}>
                  <tr>
                    <th className="px-6 py-4">ID</th>
                    <th className="px-6 py-4">User Profile</th>
                    <th className="px-6 py-4">Device</th>
                    <th className="px-6 py-4">Mobile Money Experience</th>
                    <th className="px-6 py-4">SUS Score (0–100)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-purple-500/15">
                  {participants.map((p) => (
                    <tr key={p.id} className={`group transition-colors duration-150 ${rowHoverClass}`}>
                      <td className={`px-6 py-3.5 font-black ${accentText}`}>{p.id}</td>
                      <td className={`px-6 py-3.5 font-medium ${headingColor}`}>{p.profile}</td>
                      <td className="px-6 py-3.5">{p.device}</td>
                      <td className="px-6 py-3.5">{p.experience}</td>
                      <td className={`px-6 py-3.5 font-bold ${accentText}`}>{p.susScore}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
