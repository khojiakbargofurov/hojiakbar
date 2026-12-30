import type { NextConfig } from "next";
import { base } from "./site.mjs";

const legacyHosts = ["hojiakbar-kappa.vercel.app", "hojiakbargofurov.vercel.app"];

const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  async redirects() {
    return legacyHosts
      .filter((host) => host !== base.hostname)
      .map((host) => ({
        source: "/:path*",
        has: [{ type: "host" as const, value: host.replaceAll(".", "\\.") }],
        destination: `${base.origin}/:path*`,
        permanent: true,
      }));
  },
};
export default config;
