import type { SiteConfig } from "@/lib/types";

const siteConfig: SiteConfig = {
  name: "Messi Cards",
  theme: {
    primary: "#1676a9", // Argentina blue
    background: "#ffffff",
    foreground: "#171717",
  },
  metadata: {
    title: "Messi Cards — The art of the pursuit",
    description:
      "A personal Lionel Messi card collection, built on purpose. Explore early Barcelona cards, Argentina milestones, scarce designs, and the Barcelona-era Megacracks run.",
    ogImage: "/og-image.svg",
    keywords: [
      "Messi cards",
      "Lionel Messi",
      "soccer cards",
      "trading cards",
      "collectibles",
      "Argentina",
      "Barcelona",
      "PSG",
      "Inter Miami",
    ],
  },
  narrativeSections: [
    {
      id: "emergence",
      title: "Emergence",
    },
    {
      id: "dominance",
      title: "Dominance",
    },
    {
      id: "international-pursuit",
      title: "International Pursuit",
    },
    {
      id: "culmination",
      title: "Culmination",
    },
    {
      id: "coronation",
      title: "Coronation",
    },
    {
      id: "reverence",
      title: "Reverence",
    },
  ],
};

export default siteConfig;
