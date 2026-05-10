import { SiteConfig } from "@/lib/types";
import { sharedNavigation } from "../shared";

const deleAlliConfig: SiteConfig = {
  id: "delealli",
  name: "Dele Alli Card Collection",
  domain: "deleallicards.com",
  player: {
    name: "Dele Alli",
    fullName: "Bamidele Jermaine Alli",
    bio: "Dele Alli is an English professional footballer who plays as an attacking midfielder. Known for his creativity, technical ability, and eye for goal, Alli rose to prominence at Tottenham Hotspur, where he became one of the Premier League's most exciting young talents.",
    nationality: "England",
    position: "Attacking Midfielder",
    achievements: [
      "PFA Young Player of the Year (2016, 2017)",
      "England International (37 caps, 3 goals)",
      "Premier League runner-up (2016-17)",
      "UEFA Champions League finalist (2019)",
      "FIFA World Cup semi-finalist (2018)",
    ],
  },
  theme: {
    primary: "#132257", // Tottenham Navy Blue
    secondary: "#FFFFFF", // White
    accent: "#1BB1E7", // Sky Blue
    background: "#ffffff",
    foreground: "#171717",
  },
  metadata: {
    title: "Dele Alli Card Collection",
    description:
      "A comprehensive collection of Dele Alli trading cards celebrating his career from MK Dons to Tottenham Hotspur and beyond.",
    ogImage: "/delealli/og-image.jpg",
    keywords: [
      "Dele Alli cards",
      "Dele Alli",
      "Tottenham cards",
      "Premier League cards",
      "England cards",
      "soccer cards",
      "football cards",
      "trading cards",
      "collectibles",
      "attacking midfielder",
    ],
  },
  navigation: sharedNavigation,
  social: {
    twitter: "https://twitter.com/dele_official",
    instagram: "https://instagram.com/dele",
    facebook: "https://facebook.com/DeleAlli",
  },
  narrativeSections: [],
};

export default deleAlliConfig;
