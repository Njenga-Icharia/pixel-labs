import React from "react";
import Link from "next/link";
import "./stats-about.css";

export interface HighlightCard {
  number: string;
  title: string;
  description: string;
}

export interface StatsAboutProps {
  sectionBg: string;
  cardBg: string;
  cardHoverBgHex: string;
  borderColor: string;
  headingColor: string;
  bodyColor: string;
  accentBarBg: string;
  accentBorderRgba: string;
  numHoverHex: string;
  metricValue: string;
  metricColor: string;
  bannerHeading: string;
  bannerDescription: string;
  badgeText: string;
  badgeBorderColor: string;
  aboutHeading: string;
  paragraph1: string;
  paragraph2: string;
  ctaText: string;
  ctaHref: string;
  ctaHoverClass: string;
  cards: HighlightCard[];
}

function Chars({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {Array.from(text).map((char, i) => (
          <span
            key={`${char}-${i}`}
            className="sx-char"
            style={{ "--i": i } as React.CSSProperties}
          >
            {char}
          </span>
        ))}
      </span>
    </>
  );
}

function Words({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(/\s+/).map((word, i) => (
          <span
            key={`${word}-${i}`}
            className="sx-word"
            style={{ "--i": i } as React.CSSProperties}
          >
            {word}
          </span>
        ))}
      </span>
    </>
  );
}

export default function StatsAbout({
  sectionBg,
  cardBg,
  cardHoverBgHex,
  borderColor,
  headingColor,
  bodyColor,
  accentBarBg,
  accentBorderRgba,
  numHoverHex,
  metricValue,
  metricColor,
  bannerHeading,
  bannerDescription,
  badgeText,
  badgeBorderColor,
  aboutHeading,
  paragraph1,
  paragraph2,
  ctaText,
  ctaHref,
  ctaHoverClass,
  cards,
}: StatsAboutProps) {
  const themeVars = {
    "--sx-accent-border": accentBorderRgba,
    "--sx-card-hover-bg": cardHoverBgHex,
    "--sx-num-hover": numHoverHex,
  } as React.CSSProperties;

  return (
    <section
      style={themeVars}
      className={`relative z-10 w-full ${sectionBg} ${headingColor} pt-16 pb-24 px-6 sm:px-8 lg:px-12 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]`}
    >
      <div className="max-w-7xl mx-auto">
        {/* TOP BANNER */}
        <div
          className={`sx-banner relative overflow-hidden rounded-3xl ${cardBg} border ${borderColor} p-8 md:p-12 mb-16 shadow-sm`}
        >
          <div className={`sx-accent absolute left-0 top-0 bottom-0 w-1.5 ${accentBarBg}`} />
          <div className="sx-sheen pointer-events-none absolute inset-y-0 -left-1/3 w-1/3" />

          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-16">
            <h2
              className={`sx-metric text-7xl md:text-9xl font-black ${metricColor} tracking-tighter select-none`}
            >
              <Chars text={metricValue} />
            </h2>

            <div className="max-w-xl">
              <h3 className={`sx-heading text-2xl md:text-3xl font-bold mb-3 leading-tight ${headingColor}`}>
                <Words text={bannerHeading} />
              </h3>

              <p className={`sx-desc ${bodyColor} text-sm md:text-base font-medium`}>
                <Words text={bannerDescription} />
              </p>
            </div>
          </div>
        </div>

        {/* LOWER GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <span
              className={`inline-block border ${badgeBorderColor} rounded-full px-4 py-1.5 text-xs font-bold tracking-widest uppercase mb-6`}
            >
              {badgeText}
            </span>

            <h2 className={`text-4xl md:text-5xl font-bold leading-tight mb-8 ${headingColor}`}>
              {aboutHeading}
            </h2>

            <p className={`${bodyColor} mb-6 text-lg leading-relaxed`}>
              {paragraph1}
            </p>

            <p className={`${bodyColor} mb-10 text-lg leading-relaxed`}>
              {paragraph2}
            </p>

            <Link
              href={ctaHref}
              className={`inline-block bg-transparent border-2 px-6 py-3 rounded-full font-extrabold text-xs tracking-wider uppercase transition-colors ${ctaHoverClass}`}
            >
              {ctaText}
            </Link>
          </div>

          {/* CARDS 01–03 */}
          <div className="space-y-6">
            {cards.map((card) => (
              <div
                key={card.number}
                className={`sx-card relative overflow-hidden rounded-2xl ${cardBg} border ${borderColor} p-8 shadow-sm`}
              >
                <div className={`sx-line pointer-events-none absolute bottom-0 left-0 h-[2px] w-full ${accentBarBg}`} />
                <div className="relative z-10 flex items-start gap-5">
                  <span className={`sx-num ${metricColor} font-black text-sm pt-1`}>
                    {card.number}
                  </span>
                  <div>
                    <h4 className={`sx-title text-2xl font-bold mb-3 ${headingColor}`}>
                      {card.title}
                    </h4>
                    <p className={`sx-text ${bodyColor} text-sm font-medium leading-relaxed`}>
                      {card.description}
                    </p>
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
