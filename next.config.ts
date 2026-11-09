import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root: this checkout lives inside a home directory that
  // also contains stray lockfiles, and Turbopack would otherwise infer the
  // wrong root and warn on every build.
  turbopack: {
    root: import.meta.dirname ?? process.cwd(),
  },
  images: {
    // Placeholder artwork ships as SVG so the site looks complete before the
    // photo set exists. Real photography (jpg/webp/avif) works normally.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      { protocol: "https", hostname: "firebasestorage.googleapis.com" },
      { protocol: "https", hostname: "*.firebasestorage.app" },
      { protocol: "https", hostname: "storage.googleapis.com" },
    ],
  },
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      {
        // Originals can be high-resolution; let the CDN hold them.
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
