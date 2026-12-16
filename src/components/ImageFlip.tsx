"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Mail } from "lucide-react";

export interface ImageFlipContact {
  label: string;
  href: string;
}

export interface ImageFlipItem {
  id: string;
  heading: string;
  badge: string;
  description: string;
  initials: string;
  color: string;
  contacts: ImageFlipContact[];
  frontImg?: string;
  backImg?: string;
  photoAlt?: string;
}

export interface ImageFlipProps {
  title: string;
  tagline?: string;
  items: ImageFlipItem[];
  sectionBg: string;
  sectionBorder: string;
  titleColor: string;
  taglineColor: string;
  cardBg: string;
  cardBorder: string;
  idColor: string;
  headingColor: string;
  bodyColor: string;
  chipClass: string;
  focusRing: string;
  avatarFrontBg: string;
  avatarFrontText: string;
}

export default function ImageFlip({
  title,
  tagline,
  items,
  sectionBg,
  sectionBorder,
  titleColor,
  taglineColor,
  cardBg,
  cardBorder,
  idColor,
  headingColor,
  bodyColor,
  chipClass,
  focusRing,
  avatarFrontBg,
  avatarFrontText,
}: ImageFlipProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section
      aria-labelledby="image-flip-title"
      className={`w-full overflow-hidden px-6 py-24 sm:px-8 lg:px-12 ${sectionBg} ${sectionBorder}`}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h2
            id="image-flip-title"
            className={`text-3xl font-black tracking-tight ${titleColor}`}
          >
            {title}
          </h2>
          {tagline && (
            <p className={`text-sm sm:text-right ${taglineColor}`}>{tagline}</p>
          )}
        </div>

        <ul className="flex flex-col gap-[88px]">
          {items.map((item, index) => {
            const isReversed = index % 2 !== 0;
            const isFlipped = activeIndex === index;

            return (
              <li
                key={item.id}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
                onFocus={() => setActiveIndex(index)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                    setActiveIndex(null);
                  }
                }}
                className={`relative flex items-center gap-4 ${
                  isReversed ? "flex-row-reverse" : "flex-row"
                }`}
              >
                {/* AVATAR COLUMN */}
                <div className="relative flex w-[20%] min-w-[140px] flex-shrink-0 justify-center">
                  <div className="relative">
                    <div
                      className="relative h-[120px] w-[120px] rounded-full sm:h-[150px] sm:w-[150px] [perspective:800px]"
                      style={{ boxShadow: `0 0 30px ${item.color}66` }}
                    >
                      <div
                        className={`absolute inset-0 rounded-full transition-transform duration-700 ease-[cubic-bezier(0.4,0.2,0.2,1)] motion-reduce:transition-none [transform-style:preserve-3d] ${
                          isFlipped
                            ? "[transform:rotateY(180deg)]"
                            : "[transform:rotateY(0deg)]"
                        }`}
                      >
                        {/* FRONT: photo or initials */}
                        <div
                          className={`absolute inset-0 flex items-center justify-center overflow-hidden rounded-full border-4 [backface-visibility:hidden] ${avatarFrontBg}`}
                          style={{ borderColor: item.color }}
                        >
                          {item.frontImg ? (
                            <Image
                              src={item.frontImg}
                              alt={item.photoAlt ?? `Photo of ${item.heading}`}
                              fill
                              sizes="150px"
                              className="object-cover"
                            />
                          ) : (
                            <span
                              aria-hidden="true"
                              className={`text-3xl font-black tracking-wide ${avatarFrontText}`}
                            >
                              {item.initials}
                            </span>
                          )}
                        </div>

                        {/* BACK: image or mail icon */}
                        <div
                          className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-full border-4 text-white [backface-visibility:hidden] [transform:rotateY(180deg)]"
                          style={{
                            borderColor: item.color,
                            backgroundColor: item.color,
                          }}
                        >
                          {item.backImg ? (
                            <Image
                              src={item.backImg}
                              alt=""
                              fill
                              sizes="150px"
                              className="object-contain scale-75"
                            />
                          ) : (
                            <Mail className="h-12 w-12" aria-hidden="true" />
                          )}
                        </div>
                      </div>
                    </div>

                    {/* ROLE BADGE */}
                    <div
                      className="absolute -bottom-4 left-1/2 z-20 w-max max-w-[180px] rounded-2xl px-4 py-1.5 text-center text-xs font-bold leading-tight tracking-wide text-white shadow-md transition-transform duration-300 motion-reduce:transition-none sm:text-sm"
                      style={{
                        backgroundColor: item.color,
                        transform: `translateX(-50%) translateY(${
                          isFlipped ? "-3px" : "0"
                        })`,
                      }}
                    >
                      {item.badge}
                    </div>

                    {/* DECORATIVE CONNECTOR */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-full mt-10 h-40 w-3.5 -translate-x-1/2 rounded-full"
                      style={{
                        background: `linear-gradient(to bottom, ${item.color} 0%, ${item.color}00 100%)`,
                      }}
                    />
                  </div>
                </div>

                {/* CARD */}
                <div
                  className="min-w-0 flex-1 transition-transform duration-500 ease-out motion-reduce:transition-none"
                  style={{
                    transform: isFlipped ? "translateY(-4px)" : "translateY(0)",
                  }}
                >
                  <div
                    className={`rounded-md border p-8 shadow-[0_2px_10px_rgba(0,0,0,0.4)] sm:p-10 ${cardBg} ${cardBorder}`}
                  >
                    <div className={`mb-4 text-base font-bold ${idColor}`}>
                      {item.id}
                    </div>
                    <h3 className={`mb-4 text-xl font-bold ${headingColor}`}>
                      {item.heading}
                    </h3>
                    <p className={`text-base leading-relaxed ${bodyColor}`}>
                      {item.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                      {item.contacts.map((contact) => {
                        const external = /^https?:/.test(contact.href);
                        return (
                          <a
                            key={contact.href}
                            href={contact.href}
                            {...(external
                              ? { target: "_blank", rel: "noopener noreferrer" }
                              : {})}
                            className={`inline-flex items-center rounded px-4 py-2 text-sm font-semibold transition-colors ${chipClass} ${focusRing}`}
                          >
                            {contact.label}
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}