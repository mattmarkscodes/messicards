import { SiteConfig } from "@/lib/types";

const verdeConfig: SiteConfig = {
  id: "verde",
  name: "The Verde Card Collection",
  theme: {
    primary: "#00B140", // Austin FC verde green
    background: "#000000", // Black background
    foreground: "#ffffff", // White text
  },
  metadata: {
    title: "The Verde Card Collection",
    description:
      "A collection of Austin FC trading cards celebrating the verde tradition and MLS soccer in Austin, Texas.",
    ogImage: "/verde/og-image.svg",
    keywords: [
      "Austin FC cards",
      "Austin FC",
      "verde",
      "MLS cards",
      "soccer cards",
      "trading cards",
      "collectibles",
      "Austin",
      "Texas",
    ],
  },
  narrativeSections: [], // No narrative sections for verde site
};

export default verdeConfig;
