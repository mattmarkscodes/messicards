import { SiteConfig } from "@/lib/types";
import { sharedNavigation } from "../shared";

const verdeConfig: SiteConfig = {
  id: "verde",
  name: "The Verde Card Collection",
  domain: "verdecards.com",
  player: {
    name: "Austin FC",
    fullName: "Austin FC",
    bio: "Austin FC is a Major League Soccer team based in Austin, Texas, known for their passionate fanbase and iconic verde green branding.",
    nationality: "United States",
    position: "MLS Team",
    achievements: [
      "MLS Team since 2021",
      "Verde green tradition",
      "Q2 Stadium home venue",
    ],
  },
  theme: {
    primary: "#00B140", // Austin FC verde green
    secondary: "#000000", // Black
    accent: "#00B140", // Verde green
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
  navigation: sharedNavigation,
  social: {
    twitter: "https://twitter.com/AustinFC",
    instagram: "https://instagram.com/austinfc",
    facebook: "https://facebook.com/AustinFC",
    youtube: "https://youtube.com/c/AustinFC",
  },
  narrativeSections: [], // No narrative sections for verde site
};

export default verdeConfig;
