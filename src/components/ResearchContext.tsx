"use client";

import React, { useState } from "react";

export interface UserGroupItem {
  role: string;
  goals: string;
  constraints: string;
}

export interface ContextItem {
  aspect: string;
  description: string;
}

export interface SystemRow {
  aspect: string;
  strength: string;
  friction: string;
}

export interface ResearchContextProps {
  sectionBg: string;
  cardBg: string;
  cardHoverBg: string;
  borderColor: string;
  cardHoverBorder: string;
  headingColor: string;
  bodyColor: string;
  accentText: string;
  accentBarBg: string;
  badgeClass: string;
  activeTabClass: string;
  rowHoverClass: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  usersHeading: string;
  users: UserGroupItem[];
  contextHeading: string;
  contexts: ContextItem[];
  systemHeading: string;
  systemIntro: string;
  systemRows: SystemRow[];
}

export default function ResearchContext({
  sectionBg,
  cardBg,
  cardHoverBg,
  borderColor,
  cardHoverBorder,
  headingColor,
  bodyColor,
  accentText,
  accentBarBg,
  badgeClass,
  activeTabClass,
  rowHoverClass,
  eyebrow,
  title,
  subtitle,
  usersHeading,
  users,
  contextHeading,
  contexts,
  systemHeading,
  systemIntro,
  systemRows,
}: ResearchContextProps) {
  const [activeContextIdx, setActiveContextIdx] = useState<number>(0);

  return (
    <section className={`w-full ${sectionBg} ${bodyColor} px-6 py-20 sm:px-8 lg:px-12`}>
      <div className="mx-auto max-w-7xl space-y-20">
        {/* Header */}
        <div className="max-w-3xl">
          <span
            className={`mb-5 inline-block rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-widest ${badgeClass}`}
          >
            {eyebrow}
          </span>
          <h1 className={`text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl ${headingColor}`}>
            {title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed">{subtitle}</p>
        </div>

        {/* User Groups with Sliding Bottom Bar & Subtle Lift */}
        <div>
          <h2 className={`mb-8 text-2xl font-bold sm:text-3xl ${headingColor}`}>{usersHeading}</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {users.map((u, idx) => (
              <div
                key={u.role}
                className={`group relative overflow-hidden rounded-2xl border ${borderColor} ${cardBg} p-7 transition-all duration-300 motion-safe:hover:-translate-y-1.5 ${cardHoverBg} ${cardHoverBorder}`}
              >
                {/* Animated Bottom Accent Bar */}
                <div
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 ${accentBarBg}`}
                />
                <div className="flex items-center justify-between gap-4">
                  <h3
                    className={`text-xl font-bold transition-transform duration-300 group-hover:translate-x-1 ${accentText}`}
                  >
                    {u.role}
                  </h3>
                  <span
                    className={`text-xs font-black tracking-widest opacity-60 transition-all duration-300 group-hover:tracking-[0.2em] group-hover:opacity-100 ${accentText}`}
                  >
                    0{idx + 1}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed transition-transform duration-300 group-hover:translate-x-1">
                  <strong className={headingColor}>Goals: </strong>
                  {u.goals}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed transition-transform duration-300 group-hover:translate-x-1">
                  <strong className={headingColor}>Skills & Constraints: </strong>
                  {u.constraints}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Context of Use Cards (Click or Hover to Focus) */}
        <div>
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h2 className={`text-2xl font-bold sm:text-3xl ${headingColor}`}>{contextHeading}</h2>
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Hover or select an aspect to inspect
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {contexts.map((c, idx) => {
              const isSelected = activeContextIdx === idx;
              return (
                <button
                  key={c.aspect}
                  type="button"
                  onMouseEnter={() => setActiveContextIdx(idx)}
                  onClick={() => setActiveContextIdx(idx)}
                  className={`group relative overflow-hidden rounded-2xl border p-6 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 motion-safe:hover:-translate-y-1.5 ${
                    isSelected
                      ? `${activeTabClass} shadow-[0_0_30px_-8px_rgba(34,211,238,0.45)]`
                      : `${borderColor} ${cardBg} ${cardHoverBg} ${cardHoverBorder}`
                  }`}
                >
                  {/* Top Edge Indicator */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1 origin-left transition-transform duration-300 ${
                      isSelected ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    } ${accentBarBg}`}
                  />
                  <span className={`block text-xs font-black uppercase tracking-widest ${accentText}`}>
                    {c.aspect}
                  </span>
                  <p className="mt-3 text-sm leading-relaxed">{c.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Existing System Assessment with Row-Tracking Highlights */}
        <div>
          <h2 className={`mb-3 text-2xl font-bold sm:text-3xl ${headingColor}`}>{systemHeading}</h2>
          <p className="mb-8 max-w-3xl text-base leading-relaxed">{systemIntro}</p>
          <div className={`overflow-x-auto rounded-2xl border ${borderColor} ${cardBg}`}>
            <table className="w-full text-left text-sm">
              <thead className={`border-b ${borderColor} text-xs uppercase tracking-wider ${accentText}`}>
                <tr>
                  <th className="px-6 py-4">Aspect</th>
                  <th className="px-6 py-4">What Works Well</th>
                  <th className="px-6 py-4">Friction for Desk Users</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-purple-500/15">
                {systemRows.map((row) => (
                  <tr
                    key={row.aspect}
                    className={`group transition-colors duration-200 ${rowHoverClass}`}
                  >
                    <td className={`px-6 py-4 font-bold transition-transform duration-200 group-hover:translate-x-1 ${headingColor}`}>
                      {row.aspect}
                    </td>
                    <td className="px-6 py-4">{row.strength}</td>
                    <td className="px-6 py-4 font-medium">{row.friction}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
