"use client";

import React, { useState } from "react";

export interface BarrierCard {
  id: string;
  title: string;
  description: string;
}

export interface RequirementRow {
  id: string;
  description: string;
  type: string;
  priority: string;
  barrier: string;
  inPrototype: string;
}

export interface RequirementsMatrixProps {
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
  statementLabel: string;
  statement: string;
  barriersHeading: string;
  barriers: BarrierCard[];
  reqHeading: string;
  reqLegend: string;
  requirements: RequirementRow[];
}

type FilterKey = "ALL" | "MUST" | "ACCESSIBILITY" | "USABILITY" | "FUNCTIONAL";

export default function RequirementsMatrix({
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
  statementLabel,
  statement,
  barriersHeading,
  barriers,
  reqHeading,
  reqLegend,
  requirements,
}: RequirementsMatrixProps) {
  const [selectedBarrier, setSelectedBarrier] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterKey>("ALL");

  const filteredRequirements = requirements.filter((req) => {
    if (selectedBarrier && !req.barrier.includes(selectedBarrier)) {
      return false;
    }
    if (activeFilter === "MUST") return req.priority === "Must";
    if (activeFilter === "ACCESSIBILITY") return req.type === "A";
    if (activeFilter === "USABILITY") return req.type === "U";
    if (activeFilter === "FUNCTIONAL") return req.type === "F";
    return true;
  });

  const filterTabs: { key: FilterKey; label: string }[] = [
    { key: "ALL", label: `All (${requirements.length})` },
    { key: "MUST", label: "Must Have" },
    { key: "ACCESSIBILITY", label: "Accessibility (A)" },
    { key: "USABILITY", label: "Usability (U)" },
    { key: "FUNCTIONAL", label: "Functional (F)" },
  ];

  return (
    <section className={`w-full ${sectionBg} ${bodyColor} px-6 py-20 sm:px-8 lg:px-12`}>
      <div className="mx-auto max-w-7xl space-y-20">
        {/* Problem Statement Callout with Hover Sheen & Left Accent */}
        <div
          className={`group relative overflow-hidden rounded-3xl border ${borderColor} ${cardBg} p-8 sm:p-10 shadow-sm transition-all duration-300 motion-safe:hover:-translate-y-1 ${cardHoverBorder}`}
        >
          <div className={`absolute inset-y-0 left-0 w-1.5 transition-all duration-300 group-hover:w-2.5 ${accentBarBg}`} />
          <span className={`block text-xs font-black uppercase tracking-widest ${accentText}`}>
            {statementLabel}
          </span>
          <p className={`mt-4 text-lg font-medium leading-relaxed sm:text-xl ${headingColor}`}>
            {statement}
          </p>
        </div>

        {/* Interactive 8 Barriers Grid (Click a barrier to filter its matching requirements below) */}
        <div>
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className={`text-2xl font-bold sm:text-3xl ${headingColor}`}>{barriersHeading}</h2>
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium uppercase tracking-wider opacity-75">
                {selectedBarrier
                  ? `Filtering requirements for ${selectedBarrier}`
                  : "Click any barrier to trace its requirements"}
              </span>
              {selectedBarrier && (
                <button
                  type="button"
                  onClick={() => setSelectedBarrier(null)}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${pillActiveClass}`}
                >
                  Clear ({selectedBarrier})
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {barriers.map((b) => {
              const isSelected = selectedBarrier === b.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setSelectedBarrier(isSelected ? null : b.id)}
                  className={`group relative overflow-hidden rounded-2xl border p-6 text-left shadow-sm transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 motion-safe:hover:-translate-y-1.5 ${
                    isSelected
                      ? `ring-2 ring-purple-500 ${cardHoverBg} ${cardHoverBorder}`
                      : `${borderColor} ${cardBg} ${cardHoverBg} ${cardHoverBorder}`
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-[2px] w-full origin-left transition-transform duration-500 ${
                      isSelected ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    } ${accentBarBg}`}
                  />
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-black tracking-widest ${accentText}`}>{b.id}</span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider opacity-0 transition-opacity duration-200 group-hover:opacity-80">
                      {isSelected ? "Active" : "Trace →"}
                    </span>
                  </div>
                  <h3
                    className={`mt-2 text-lg font-bold transition-transform duration-300 group-hover:translate-x-1 ${headingColor}`}
                  >
                    {b.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed transition-transform duration-300 group-hover:translate-x-1">
                    {b.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* 16 Requirements Table with Interactive Filter Pills */}
        <div>
          <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <h2 className={`text-2xl font-bold sm:text-3xl ${headingColor}`}>{reqHeading}</h2>
              <p className="mt-2 text-sm">{reqLegend}</p>
            </div>

            {/* Interactive Filter Tabs */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter requirements">
              {filterTabs.map((tab) => {
                const isActive = activeFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.key)}
                    className={`rounded-full px-4 py-2 text-xs font-bold tracking-wide transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
                      isActive ? pillActiveClass : pillInactiveClass
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className={`overflow-x-auto rounded-2xl border ${borderColor} ${cardBg} shadow-sm`}>
            <table className="w-full text-left text-sm">
              <thead className={`border-b ${borderColor} text-xs uppercase tracking-wider ${accentText}`}>
                <tr>
                  <th className="px-5 py-4">#</th>
                  <th className="px-5 py-4">Requirement</th>
                  <th className="px-5 py-4">Type</th>
                  <th className="px-5 py-4">Priority</th>
                  <th className="px-5 py-4">Barrier</th>
                  <th className="px-5 py-4">Prototype</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-purple-200/40">
                {filteredRequirements.map((r) => (
                  <tr
                    key={r.id}
                    className={`group transition-colors duration-150 ${rowHoverClass}`}
                  >
                    <td className={`px-5 py-3.5 font-bold transition-transform duration-150 group-hover:translate-x-1 ${accentText}`}>
                      {r.id}
                    </td>
                    <td className={`px-5 py-3.5 font-medium ${headingColor}`}>{r.description}</td>
                    <td className="px-5 py-3.5 font-semibold">{r.type}</td>
                    <td className="px-5 py-3.5">{r.priority}</td>
                    <td className="px-5 py-3.5">{r.barrier}</td>
                    <td className="px-5 py-3.5 font-semibold">{r.inPrototype}</td>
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
