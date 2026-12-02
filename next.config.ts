import type { NextConfig } from "next";

const privatePaths = ["/login", "/register", "/sign-in", "/forgot-password", "/reset-password", "/profile/:path*",
  "/my-bookings/:path*", "/wishlist", "/booking/:path*", "/api/auth/:path*"];

const config: NextConfig = {
  poweredByHeader: false,
  images: {
    localPatterns: [{ pathname: "/images/**", search: "" }],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          ...(process.env.VERCEL_ENV === "preview" ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
        ],
      },
      {
        source: "/reset-password",
        headers: [
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
      ...privatePaths.map((source) => ({ source, headers: [
        { key: "Cache-Control", value: "private, no-store" },
        { key: "Vercel-CDN-Cache-Control", value: "no-store" },
        { key: "X-Robots-Tag", value: "noindex, nofollow" },
      ] })),
    ];
  },
};

export default config;
