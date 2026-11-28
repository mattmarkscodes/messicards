import { SiteConfig } from "@/lib/types";
import { sharedThemeDefaults } from "../shared";

const messiConfig: SiteConfig = {
  id: "messi",
  name: "The Messi Card Collection",
  theme: {
    primary: "#1E90FF", // Argentina blue
    ...sharedThemeDefaults,
  },
  metadata: {
    title: "The Messi Card Collection",
    description:
      "This collection documents Lionel Messi's full arc — emergence, dominance, international pursuit, culmination, coronation, and reverence — using culturally authentic, era-correct, and visually authoritative artifacts.",
    ogImage: "/messi/og-image.svg",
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

export default messiConfig;
