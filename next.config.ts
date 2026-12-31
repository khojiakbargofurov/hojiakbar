import type { NextConfig } from "next";
import { adminHost, base } from "./site.mjs";

const legacyHosts = [
  "hojiakbar-kappa.vercel.app",
  "hojiakbargofurov.vercel.app",
];

const matchHost = (host: string) => [
  { type: "host" as const, value: host.replaceAll(".", "\\.") },
];
const admin = matchHost(adminHost);

const config: NextConfig = {
  outputFileTracingExcludes: { "/*": [".local-blog/**/*"] },
  devIndicators: false,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        has: admin,
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", has: admin, destination: "/admin" }],
      afterFiles: [],
      fallback: [],
    };
  },
  async redirects() {
    return [
      {
        source: "/admin",
        has: matchHost(base.hostname),
        destination: `https://${adminHost}/`,
        permanent: false,
      },
      { source: "/admin", has: admin, destination: "/", permanent: false },
      {
        source: "/:path((?!_next/|icon\\.svg$).+)",
        has: admin,
        destination: `${base.origin}/:path`,
        permanent: false,
      },
      ...legacyHosts
        .filter((host) => host !== base.hostname)
        .map((host) => ({
          source: "/:path*",
          has: [{ type: "host" as const, value: host.replaceAll(".", "\\.") }],
          destination: `${base.origin}/:path*`,
          permanent: true,
        })),
    ];
  },
};
export default config;
