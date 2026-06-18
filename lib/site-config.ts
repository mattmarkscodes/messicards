import { SiteConfig, SiteId } from "./types";
import messiConfig from "@/config/sites/messi";
import verdeConfig from "@/config/sites/verde";
import deleAlliConfig from "@/config/sites/delealli";

const configs = {
  messi: messiConfig,
  verde: verdeConfig,
  delealli: deleAlliConfig,
} satisfies Record<SiteId, SiteConfig>;

function isSiteId(value: string): value is SiteId {
  return Object.hasOwn(configs, value);
}

/**
 * Get the current site configuration based on the NEXT_PUBLIC_SITE_ID environment variable
 * Defaults to 'messi' if not set
 */
export function getSiteConfig(): SiteConfig {
  return configs[getSiteId()];
}

/**
 * Get the current site ID
 */
export function getSiteId(): SiteId {
  const siteId = process.env.NEXT_PUBLIC_SITE_ID || "messi";

  if (!isSiteId(siteId)) {
    throw new Error(
      `Invalid NEXT_PUBLIC_SITE_ID "${siteId}". Expected one of: ${Object.keys(configs).join(", ")}.`,
    );
  }

  return siteId;
}
