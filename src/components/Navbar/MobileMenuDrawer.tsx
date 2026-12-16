"use client";

import Link from "next/link";
import { NavbarProps } from "./types";

interface MobileMenuDrawerProps extends NavbarProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

export default function MobileMenuDrawer({
  bgColor,
  borderColor,
  linkHoverColor,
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
  mobileMenuOpen,
  setMobileMenuOpen,
}: MobileMenuDrawerProps) {
  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <div
      className={`md:hidden fixed top-20 inset-x-0 bottom-0 ${bgColor} backdrop-blur-xl border-t ${borderColor} px-6 py-8 z-50 flex flex-col overflow-y-auto overscroll-contain transition-all duration-300 ease-in-out ${
        mobileMenuOpen
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 -translate-y-3 pointer-events-none"
      }`}
    >
      <div className="mx-auto flex w-full max-w-lg flex-col space-y-6 pb-24">
        <div className="space-y-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className={`block rounded-xl border ${dropdownBorderColor} ${dropdownBgColor} px-5 py-3.5 text-base font-semibold text-white transition ${linkHoverColor}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className={`rounded-2xl border ${dropdownBorderColor} ${dropdownBgColor} p-5`}>
          <p className={`mb-3 text-xs font-bold uppercase tracking-wider ${badgeTextColor}`}>
            {dropdownLabel}
          </p>
          <div className="space-y-2">
            {dropdownItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 transition ${dropdownHoverBg} ${linkHoverColor}`}
              >
                <span className={`rounded-md px-2 py-0.5 text-xs font-bold ${badgeBgColor} ${badgeTextColor}`}>
                  {item.badge}
                </span>
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>

        <Link
          href={ctaHref}
          onClick={closeMenu}
          className={`block w-full rounded-full py-3.5 text-center text-sm font-semibold text-white transition ${ctaBgColor} ${ctaGlow}`}
        >
          {ctaText}
        </Link>
      </div>
    </div>
  );
}
