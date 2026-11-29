import type { NextConfig } from "next";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  images: { qualities: [75, 95] },
  async headers() {
    const privateHeaders = [
      { key: "Cache-Control", value: "private, no-store, max-age=0" },
      { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Referrer-Policy", value: "no-referrer" },
    ];
    return [
      { source: "/owner", headers: privateHeaders },
      { source: "/api/owner/:path*", headers: privateHeaders },
    ];
  },
  async redirects() {
    return [
      { source: "/gallery", destination: "/", permanent: true },
      {
        source: "/messi/og-image.svg",
        destination: "/og-image.svg",
        permanent: true,
      },
      {
        source: "/messi/:path*",
        destination: "/cards/:path*",
        permanent: true,
      },
    ];
  },
  turbopack: {
    root: projectRoot,
  },
};

export default nextConfig;
