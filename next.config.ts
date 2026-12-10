import type { NextConfig } from "next";

/** The admin panel's own host, so blog covers and coach photos it serves can be optimised. */
function adminImageHost() {
  try {
    const u = new URL(process.env.ADMIN_API_URL ?? "");
    return [{ protocol: u.protocol.replace(":", "") as "http" | "https", hostname: u.hostname, port: u.port, pathname: "/uploads/**" }];
  } catch {
    return [];
  }
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/webp"],
    qualities: [70, 75],
    // Lets `next dev` optimise images from the admin running on this PC (127.0.0.1). Off in production.
    dangerouslyAllowLocalIP: process.env.NODE_ENV !== "production",
    // Live Instagram post images
    remotePatterns: [
      { protocol: "https", hostname: "**.cdninstagram.com" },
      { protocol: "https", hostname: "**.fbcdn.net" },
      // Images uploaded in the admin panel (served by the admin, or Vercel Blob in production)
      { protocol: "https", hostname: "**.public.blob.vercel-storage.com" },
      { protocol: "https", hostname: "bitsofwellness-admin.vercel.app", pathname: "/uploads/**" },
      ...adminImageHost(),
    ],
  },
  // The shop moved to its own site; old links and search results still land there.
  async redirects() {
    return [{ source: "/marketplace", destination: "https://marketplace-bitsofwellness.vercel.app/", permanent: false }];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
