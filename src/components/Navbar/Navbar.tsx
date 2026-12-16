"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { NavbarProps } from "./types";
import MobileMenuDrawer from "./MobileMenuDrawer";

export default function Navbar(props: NavbarProps) {
  const {
    brandName,
    brandHref,
    dotColor,
    bgColor,
    borderColor,
    linkHoverColor,
    chevronColor,
    dropdownBgColor,
    dropdownBorderColor,
    dropdownHoverBg,
    badgeBgColor,
    badgeTextColor,
    ctaText,
    ctaHref,
    ctaBgColor,
    ctaGlow,
    links,
    dropdownLabel,
    dropdownItems,
  } = props;

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 250);
  };

  return (
    <header className={`sticky top-0 z-50 h-20 w-full border-b ${borderColor} ${bgColor} backdrop-blur-md`}>
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6">
        <Link href={brandHref} className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-white">
          <span className={`h-3 w-3 rounded-full ${dotColor}`} />
          <span>{brandName}</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium text-slate-300 transition ${linkHoverColor}`}
            >
              {link.label}
            </Link>
          ))}

          <div className="relative" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className={`flex items-center gap-1.5 py-2 text-sm font-medium text-slate-300 transition ${linkHoverColor}`}
            >
              <span>{dropdownLabel}</span>
              <ChevronDown
                className={`h-4 w-4 ${chevronColor} transition-transform duration-200 ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`absolute right-0 mt-1 w-72 rounded-xl border ${dropdownBorderColor} ${dropdownBgColor} p-2 shadow-2xl transition-all duration-200 ${
                dropdownOpen
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-1 pointer-events-none"
              }`}
            >
              {dropdownItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setDropdownOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm text-slate-300 transition ${dropdownHoverBg} ${linkHoverColor}`}
                >
                  <span className={`rounded px-1.5 py-0.5 text-xs font-bold ${badgeBgColor} ${badgeTextColor}`}>
                    {item.badge}
                  </span>
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          </div>

          <Link
            href={ctaHref}
            className={`rounded-full px-5 py-2 text-sm font-semibold text-white transition ${ctaBgColor} ${ctaGlow}`}
          >
            {ctaText}
          </Link>
        </nav>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`rounded-lg border ${dropdownBorderColor} ${dropdownBgColor} p-2 text-slate-200 md:hidden`}
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <MobileMenuDrawer
        {...props}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />
    </header>
  );
}
