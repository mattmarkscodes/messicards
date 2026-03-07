import { SiteConfig } from "@/lib/types";
import { sharedNavigation, sharedThemeDefaults } from "../shared";

const beckhamConfig: SiteConfig = {
  id: "beckham",
  name: "The Beckham Card Collection",
  domain: "beckhamcards.com",
  player: {
    name: "Beckham",
    fullName: "David Beckham",
    bio: "Widely regarded as one of the greatest players of all time, Messi has won a record eight Ballon d'Or awards and led Argentina to World Cup glory in 2022.",
    nationality: "Argentina",
    position: "Forward",
    achievements: [
      "8x Ballon d'Or Winner",
      "2022 FIFA World Cup Champion",
      "4x UEFA Champions League Winner",
      "10x La Liga Champion",
      "All-time top scorer for Barcelona",
    ],
  },
  theme: {
    primary: "#C8102E", // England red
    secondary: "#012169", // England blue
    accent: "#FFFFFF", // White
    ...sharedThemeDefaults,
  },
  metadata: {
    title: "The Beckham Card Collection",
    description:
      "Discover the complete collection of David Beckham trading cards. From Manchester United glory to Real Madrid and LA Galaxy, explore iconic Beckham collectibles.",
    ogImage: "/beckham/og-image.jpg",
    keywords: [
      "Beckham cards",
      "David Beckham",
      "soccer cards",
      "trading cards",
      "collectibles",
      "England",
      "Manchester United",
      "Real Madrid",
      "LA Galaxy",
    ],
  },
  navigation: sharedNavigation,
  social: {
    twitter: "https://twitter.com/cristiano",
    instagram: "https://instagram.com/cristiano",
    facebook: "https://facebook.com/cristiano",
    youtube: "https://youtube.com/c/cristiano",
  },
  narrativeSections: [
    {
      id: "emergence",
      title: "Emergence",
      description: "The making of a Manchester United legend. From youth academy prospect to first-team breakthrough, discover the early cards that captured a rising star.",
    },
    {
      id: "ascent",
      title: "Ascent",
      description: "The Treble and beyond. Class of '92 glory years at Old Trafford, immortalized in premium cards from the golden era of English football.",
    },
    {
      id: "dominance",
      title: "Dominance",
      description: "Captain of club and country. The peak years of influence and leadership, documented through iconic England and Manchester United collectibles.",
    },
    {
      id: "international-pursuit",
      title: "International Pursuit",
      description: "Three World Cups and the England captaincy. International tournament campaigns preserved in exclusive national team cards and memorabilia.",
    },
    {
      id: "culmination",
      title: "Culmination",
      description: "Global ambassador and MLS pioneer. The LA Galaxy years and championship success, celebrated in American soccer collectibles.",
    },
    {
      id: "reverence",
      title: "Reverence",
      description: "Cultural icon and football legend. The enduring legacy of Brand Beckham, preserved in museum-quality cards and autographed treasures.",
    },
  ],
};

export default beckhamConfig;
