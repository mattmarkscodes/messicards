import { SiteConfig } from "./types";
import messiConfig from "@/config/sites/messi";
import beckhamConfig from "@/config/sites/beckham";
import ronaldoConfig from "@/config/sites/ronaldo";
import verdeConfig from "@/config/sites/verde";
import deleAlliConfig from "@/config/sites/delealli";

/**
 * Get the current site configuration based on the NEXT_PUBLIC_SITE_ID environment variable
 * Defaults to 'messi' if not set
 */
export function getSiteConfig(): SiteConfig {
  const siteId = (process.env.NEXT_PUBLIC_SITE_ID || "messi") as
    | "messi"
    | "beckham"
    | "ronaldo"
    | "verde"
    | "delealli";

  const configs = {
    messi: messiConfig,
    beckham: beckhamConfig,
    ronaldo: ronaldoConfig,
    verde: verdeConfig,
    delealli: deleAlliConfig,
  };

  return configs[siteId];
}

/**
 * Get the current site ID
 */
export function getSiteId(): "messi" | "beckham" | "ronaldo" | "verde" | "delealli" {
  return (process.env.NEXT_PUBLIC_SITE_ID || "messi") as
    | "messi"
    | "beckham"
    | "ronaldo"
    | "verde"
    | "delealli";
}
