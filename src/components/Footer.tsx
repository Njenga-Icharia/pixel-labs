
import Link from "next/link";

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  links: FooterLink[];
}

export interface FooterProps {
  brandName: string;
  brandHref: string;
  dotColor: string;
  tagline: string;
  projectBadgeText: string;
  projectBadgeBg: string;
  projectBadgeTextCol: string;
  bgColor: string;
  borderColor: string;
  headingColor: string;
  linkHoverColor: string;
  columns: FooterColumn[];
  copyrightText: string;
  subNote: string;
}

export default function Footer({
  brandName,
  brandHref,
  dotColor,
  tagline,
  projectBadgeText,
  projectBadgeBg,
  projectBadgeTextCol,
  bgColor,
  borderColor,
  headingColor,
  linkHoverColor,
  columns,
  copyrightText,
  subNote,
}: FooterProps) {
  return (
    <footer className={`w-full border-t ${borderColor} ${bgColor} text-slate-300`}>
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Project Summary Column */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href={brandHref}
              className="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-white"
            >
              <span className={`h-3 w-3 rounded-full ${dotColor}`} />
              <span>{brandName}</span>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              {tagline}
            </p>

            <div className="pt-1">
              <span
                className={`inline-block rounded-full px-3.5 py-1 text-xs font-semibold ${projectBadgeBg} ${projectBadgeTextCol}`}
              >
                {projectBadgeText}
              </span>
            </div>
          </div>

          {/* Dynamic Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            {columns.map((col) => (
              <div key={col.heading} className="space-y-3">
                <h3 className={`text-xs font-bold uppercase tracking-wider ${headingColor}`}>
                  {col.heading}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        href={link.href}
                        className={`text-sm text-slate-400 transition ${linkHoverColor}`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div
          className={`mt-12 flex flex-col items-center justify-between gap-4 border-t ${borderColor} pt-6 text-xs text-slate-500 sm:flex-row`}
        >
          <p>{copyrightText}</p>
          <p>{subNote}</p>
        </div>
      </div>
    </footer>
  );
}
