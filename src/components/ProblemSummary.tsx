"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";

const EASE = [0.77, 0, 0.175, 1] as const;
const SOFT = [0.25, 1, 0.5, 1] as const;
const VIEW = { once: true, amount: 0.15 } as const;

export interface ProblemStat {
  value: string;
  label: string;
}

export interface ProblemBarrier {
  number: string;
  title: string;
  description: string;
}

export interface ProblemSummaryProps {
  imageUrl?: string;
  imageAlt?: string;
  imageOpacity?: string;
  sectionBg: string;
  glowBg: string;
  cardBg: string;
  borderColor: string;
  cardHoverBorder: string;
  headingColor: string;
  bodyColor: string;
  accentText: string;
  accentBarBg: string;
  sweepBg: string;
  badgeClass: string;
  ctaClass: string;
  ctaGlow: string;
  badgeText: string;
  heading: string;
  intro: string;
  statementLabel: string;
  statement: string;
  stats: ProblemStat[];
  barriersHeading: string;
  barriers: ProblemBarrier[];
  ctaText: string;
  ctaHref: string;
  ctaNote: string;
}

/* Heading: colored block sweeps across each word, word slides up as it's revealed */
function AnimatedWord({
  word,
  delay,
  sweep,
  text,
}: {
  word: string;
  delay: number;
  sweep: string;
  text: string;
}) {
  return (
    <span className="relative inline-block overflow-hidden mr-[0.25em] py-1 align-bottom">
      <motion.div
        initial={{ x: "-101%" }}
        whileInView={{
          x: ["-101%", "0%", "101%"],
          transition: { duration: 0.6, ease: EASE, times: [0, 0.5, 1], delay },
        }}
        viewport={VIEW}
        className={`absolute inset-0 z-30 pointer-events-none ${sweep}`}
      />
      <motion.span
        initial={{ opacity: 0, y: 24 }}
        whileInView={{
          opacity: [0, 0, 1],
          y: [24, 24, 0],
          transition: { duration: 0.6, ease: EASE, times: [0, 0.5, 1], delay },
        }}
        viewport={VIEW}
        className={`relative z-20 inline-block ${text}`}
      >
        {word}
      </motion.span>
    </span>
  );
}

function AnimatedLine({
  text,
  baseDelay,
  sweep,
  textColor,
  reduced,
}: {
  text: string;
  baseDelay: number;
  sweep: string;
  textColor: string;
  reduced: boolean;
}) {
  if (reduced) {
    return (
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={VIEW}
        transition={{ duration: 0.35 }}
        className={`inline-block ${textColor}`}
      >
        {text}
      </motion.span>
    );
  }
  return (
    <>
      {text.split(" ").map((word, i) => (
        <AnimatedWord
          key={`${word}-${i}`}
          word={word}
          delay={baseDelay + i * 0.1}
          sweep={sweep}
          text={textColor}
        />
      ))}
    </>
  );
}

/* Paragraphs: every word rises up out of a mask, staggered.
   The viewport trigger lives on the PARENT so the clipped words
   can't block it (words hidden inside overflow-hidden never count as "in view"). */
function RiseWords({
  text,
  baseDelay = 0,
  perWord = 0.018,
  reduced,
}: {
  text: string;
  baseDelay?: number;
  perWord?: number;
  reduced: boolean;
}) {
  if (reduced) {
    return (
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={VIEW}
        transition={{ duration: 0.35 }}
      >
        {text}
      </motion.span>
    );
  }

  const container: Variants = {
    hidden: {},
    visible: {
      transition: { delayChildren: baseDelay, staggerChildren: perWord },
    },
  };

  const word: Variants = {
    hidden: { y: "110%", opacity: 0 },
    visible: {
      y: "0%",
      opacity: 1,
      transition: { duration: 0.55, ease: SOFT },
    },
  };

  return (
    <motion.span
      className="block"
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={VIEW}
    >
      {text.split(" ").map((w, i) => (
        <span
          key={`${w}-${i}`}
          className="inline-block overflow-hidden align-bottom mr-[0.25em] -mb-1 pb-1"
        >
          <motion.span variants={word} className="inline-block">
            {w}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

const pop: Variants = {
  hidden: { opacity: 0, y: 60, scale: 0.95 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: SOFT, delay },
  }),
};

const fadeOnly: Variants = {
  hidden: { opacity: 0 },
  visible: (delay: number) => ({
    opacity: 1,
    transition: { duration: 0.3, ease: "easeOut", delay: Math.min(delay, 0.1) },
  }),
};

export default function ProblemSummary({
  imageUrl,
  imageAlt = "",
  imageOpacity = "opacity-90",
  sectionBg,
  glowBg,
  cardBg,
  borderColor,
  cardHoverBorder,
  headingColor,
  bodyColor,
  accentText,
  accentBarBg,
  sweepBg,
  badgeClass,
  ctaClass,
  ctaGlow,
  badgeText,
  heading,
  intro,
  statementLabel,
  statement,
  stats,
  barriersHeading,
  barriers,
  ctaText,
  ctaHref,
  ctaNote,
}: ProblemSummaryProps) {
  const reduced = useReducedMotion() ?? false;
  const support = reduced ? fadeOnly : pop;

  return (
    <section
      aria-labelledby="problem-summary-heading"
      className={`relative w-full overflow-hidden ${sectionBg} ${bodyColor} px-6 py-24 sm:px-8 lg:px-12`}
    >
      {/* Background photo: summoned in */}
      {imageUrl && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: reduced ? 1 : 1.15, x: reduced ? 0 : 60 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: reduced ? 0.4 : 1.4, ease: SOFT }}
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <img
            src={imageUrl}
            alt={imageAlt}
            className={`h-full w-full object-cover object-center lg:object-right ${imageOpacity}`}
          />
          {/* lighter overlays so the photo actually shows */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#050208] via-[#050208]/55 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050208]/60 via-transparent to-[#050208]/70" />
        </motion.div>
      )}

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${glowBg}`}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-start">
          {/* LEFT */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: reduced ? 0 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEW}
              transition={{ duration: 0.6, ease: SOFT }}
            >
              <span
                className={`mb-6 inline-block rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-widest ${badgeClass}`}
              >
                {badgeText}
              </span>
            </motion.div>

            <h2
              id="problem-summary-heading"
              className={`mb-6 text-4xl font-bold leading-[1.1] md:text-5xl ${headingColor}`}
            >
              <AnimatedLine
                text={heading}
                baseDelay={0.15}
                sweep={sweepBg}
                textColor={headingColor}
                reduced={reduced}
              />
            </h2>

            <p className="mb-10 text-lg leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              <RiseWords text={intro} baseDelay={0.7} reduced={reduced} />
            </p>

            <motion.div
              variants={support}
              initial="hidden"
              whileInView="visible"
              viewport={VIEW}
              custom={1.2}
            >
              <Link
                href={ctaHref}
                className={`inline-block rounded-full px-8 py-4 text-sm font-semibold text-white transition-colors ${ctaClass} ${ctaGlow}`}
              >
                {ctaText}
              </Link>
              <p className="mt-4 max-w-md text-sm text-slate-300 drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
                {ctaNote}
              </p>
            </motion.div>
          </div>

          {/* RIGHT */}
          <div className="space-y-6">
            <dl className="grid grid-cols-3 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  variants={support}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEW}
                  custom={0.3 + i * 0.15}
                  className={`flex flex-col-reverse rounded-2xl border ${borderColor} ${cardBg} backdrop-blur-md p-5 text-center shadow-xl`}
                >
                  <dt className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-300">
                    {stat.label}
                  </dt>
                  <dd className={`text-4xl font-black md:text-5xl ${accentText}`}>
                    {stat.value}
                  </dd>
                </motion.div>
              ))}
            </dl>

            <motion.figure
              variants={support}
              initial="hidden"
              whileInView="visible"
              viewport={VIEW}
              custom={0.7}
              className={`relative overflow-hidden rounded-2xl border ${borderColor} ${cardBg} backdrop-blur-md p-8 shadow-xl`}
            >
              <div
                aria-hidden="true"
                className={`absolute bottom-0 left-0 top-0 w-1.5 ${accentBarBg}`}
              />
              <figcaption
                className={`mb-3 text-xs font-bold uppercase tracking-widest ${accentText}`}
              >
                {statementLabel}
              </figcaption>
              <blockquote className="text-base leading-relaxed text-slate-100 md:text-lg">
                <RiseWords text={statement} baseDelay={1.0} perWord={0.015} reduced={reduced} />
              </blockquote>
            </motion.figure>
          </div>
        </div>

        {/* BARRIERS */}
        <div className="mt-16">
          <motion.h3
            initial={{ opacity: 0, x: reduced ? 0 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEW}
            transition={{ duration: 0.6, ease: SOFT }}
            className={`mb-6 text-2xl font-bold drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] ${headingColor}`}
          >
            {barriersHeading}
          </motion.h3>
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {barriers.map((barrier, i) => (
              <motion.li
                key={barrier.number}
                variants={support}
                initial="hidden"
                whileInView="visible"
                viewport={VIEW}
                custom={0.2 + i * 0.15}
                className={`rounded-2xl border ${borderColor} ${cardBg} backdrop-blur-md p-6 shadow-xl transition-colors ${cardHoverBorder}`}
              >
                <span className={`mb-3 block text-sm font-black ${accentText}`}>
                  {barrier.number}
                </span>
                <h4 className={`mb-2 text-lg font-bold ${headingColor}`}>
                  {barrier.title}
                </h4>
                <p className="text-sm leading-relaxed text-slate-200">
                  {barrier.description}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}