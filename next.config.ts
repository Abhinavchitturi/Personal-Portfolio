import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { remotePatterns: [{ protocol: "https", hostname: "**" }] },
  experimental: { serverActions: { bodySizeLimit: "200mb" } },
  // Ship the database snapshot with the server code (used on Vercel when no hosted DB is set).
  outputFileTracingIncludes: { "/**": ["./db/snapshot.db"] },
};

export default nextConfig;
