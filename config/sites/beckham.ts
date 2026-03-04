import { SiteConfig } from "@/lib/types";
import { sharedNavigation, sharedThemeDefaults } from "../shared";

const beckhamConfig: SiteConfig = {
  id: "beckham",
  name: "The Beckham Card Collection",
  domain: "beckhamcards.com",
  player: {
    name: "Beckham",
    fullName: "David Robert Joseph Beckham",
    bio: "An English football icon known for his exceptional crossing ability and free-kick prowess. Beckham became a global ambassador for the sport and a cultural phenomenon.",
    nationality: "England",
    position: "Midfielder",
    achievements: [
      "6x Premier League Champion",
      "1x UEFA Champions League Winner",
      "1x La Liga Champion",
      "2x MLS Cup Winner",
      "England's most capped outfield player",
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
    twitter: "https://twitter.com/davidbeckham",
    instagram: "https://instagram.com/davidbeckham",
    facebook: "https://facebook.com/davidbeckham",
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
      id: "credence",
      title: "Credence",
      description: "Galáctico status at Real Madrid. Recognition among football's elite, captured in rare Spanish league cards and limited editions.",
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
