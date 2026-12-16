export interface NavItem {
  label: string;
  href: string;
}

export interface DropdownItem {
  badge: string;
  label: string;
  href: string;
}

export interface NavbarProps {
  brandName: string;
  brandHref: string;
  dotColor: string;
  bgColor: string;
  borderColor: string;
  linkHoverColor: string;
  chevronColor: string;
  dropdownBgColor: string;
  dropdownBorderColor: string;
  dropdownHoverBg: string;
  badgeBgColor: string;
  badgeTextColor: string;
  ctaText: string;
  ctaHref: string;
  ctaBgColor: string;
  ctaGlow: string;
  links: NavItem[];
  dropdownLabel: string;
  dropdownItems: DropdownItem[];
}
