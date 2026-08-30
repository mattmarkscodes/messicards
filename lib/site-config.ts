import { SiteConfig, SiteId } from "./types";
import messiConfig from "@/config/sites/messi";

const configs = {
  messi: messiConfig,
} satisfies Record<SiteId, SiteConfig>;

function isSiteId(value: string): value is SiteId {
  return Object.hasOwn(configs, value);
}

/**
 * Get the current site configuration.
 * Defaults to messicards.com if NEXT_PUBLIC_SITE_ID is not set.
 */
export function getSiteConfig(): SiteConfig {
  return configs[getSiteId()];
}

/**
 * Get the current site ID.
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
