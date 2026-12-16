"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface EvalMethodItem {
  method: string;
  participants: string;
  measures: string;
}

export interface EvalTaskItem {
  id: string;
  task: string;
  criterion: string;
}

export interface TargetMetricItem {
  metric: string;
  target: string;
}

export interface EvaluationPlanProps {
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
  methods: EvalMethodItem[];
  tasksHeading: string;
  tasks: EvalTaskItem[];
  targetsHeading: string;
  targets: TargetMetricItem[];
}

export default function EvaluationPlan({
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
  methods,
  tasksHeading,
  tasks,
  targetsHeading,
  targets,
}: EvaluationPlanProps) {
  const reduced = useReducedMotion() ?? false;

  return (
    <section className={`w-full ${sectionBg} ${bodyColor} px-6 py-20 sm:px-8 lg:px-12`}>
      <div className="mx-auto max-w-7xl space-y-16">
        {/* Section Header */}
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

        {/* 3 Evaluation Methods Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {methods.map((m) => (
            <div
              key={m.method}
              className={`group relative overflow-hidden rounded-2xl border ${borderColor} ${cardBg} p-7 shadow-sm transition-all duration-300 motion-safe:hover:-translate-y-1.5 ${cardHoverBg} ${cardHoverBorder}`}
            >
              <div
                aria-hidden="true"
                className={`absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 ${accentBarBg}`}
              />
              <h3 className={`text-xl font-bold ${headingColor}`}>{m.method}</h3>
              <p className={`mt-2 text-xs font-bold uppercase tracking-wider ${accentText}`}>
                {m.participants}
              </p>
              <p className="mt-3 text-sm leading-relaxed">{m.measures}</p>
            </div>
          ))}
        </div>

        {/* 7 Test Tasks Table */}
        <div>
          <h3 className={`mb-6 text-2xl font-bold ${headingColor}`}>{tasksHeading}</h3>
          <div className={`overflow-x-auto rounded-2xl border ${borderColor} ${cardBg} shadow-sm`}>
            <table className="w-full text-left text-sm">
              <thead className={`border-b ${borderColor} text-xs uppercase tracking-wider ${accentText}`}>
                <tr>
                  <th className="px-6 py-4">Task</th>
                  <th className="px-6 py-4">User Action</th>
                  <th className="px-6 py-4">Success Criterion</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-purple-200/40">
                {tasks.map((t) => (
                  <tr key={t.id} className={`group transition-colors duration-150 ${rowHoverClass}`}>
                    <td className={`px-6 py-3.5 font-black transition-transform duration-150 group-hover:translate-x-1 ${accentText}`}>
                      {t.id}
                    </td>
                    <td className={`px-6 py-3.5 font-medium ${headingColor}`}>{t.task}</td>
                    <td className="px-6 py-3.5">{t.criterion}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Success Criteria Targets Strip */}
        <div>
          <h3 className={`mb-6 text-2xl font-bold ${headingColor}`}>{targetsHeading}</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {targets.map((item) => (
              <div
                key={item.metric}
                className={`rounded-2xl border ${borderColor} ${cardBg} p-6 shadow-sm transition hover:-translate-y-1 ${cardHoverBorder}`}
              >
                <span className={`block text-xs font-bold uppercase tracking-wider ${accentText}`}>
                  {item.metric}
                </span>
                <p className={`mt-2 text-lg font-extrabold ${headingColor}`}>{item.target}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
