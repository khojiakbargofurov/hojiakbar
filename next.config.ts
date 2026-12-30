import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "hojiakbar-kappa.vercel.app" }],
        destination: "https://hojiakbargofurov.vercel.app/:path*",
        permanent: true,
      },
    ];
  },
};
export default config;
