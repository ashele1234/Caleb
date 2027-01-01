import type { NextConfig } from "next";

/**
 * The preview proxy forwards the browser's `Origin` (the public host) to the dev
 * server, so Next.js gates dev assets/HMR on it. Only extend the allowlist inside
 * the Base44 sandbox (BASE44_PREVIEW_MODE === "1"); production is untouched.
 */
const previewOrigins =
  process.env.BASE44_PREVIEW_MODE === "1" && process.env.BASE44_PUBLIC_HOST_SUFFIX
    ? [`3000-${process.env.BASE44_PUBLIC_HOST_SUFFIX}`]
    : [];

const nextConfig: NextConfig = {
  allowedDevOrigins: previewOrigins,
  // The floating dev badge is not part of the site; keep the preview clean.
  devIndicators: false,
  transpilePackages: ["three"],
  images: {
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
};

export default nextConfig;
