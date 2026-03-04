import { NavigationItem } from "@/lib/types";

// Shared navigation structure across all sites
export const sharedNavigation: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "Collection", href: "/collection" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// Shared theme defaults
export const sharedThemeDefaults = {
  background: "#ffffff",
  foreground: "#171717",
};
