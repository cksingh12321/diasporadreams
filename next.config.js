/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "**.public.blob.vercel-storage.com" },
      { protocol: "https", hostname: "**" },
    ],
  },
  async redirects() {
    return [
      // Legacy WordPress URLs that Google had indexed → new canonical paths
      { source: "/about/",      destination: "/about",   permanent: true },
      { source: "/contact-us",  destination: "/contact", permanent: true },
      { source: "/contact-us/", destination: "/contact", permanent: true },

      // Removed desks → homepage (individual articles preserved their URLs)
      { source: "/desk/news",       destination: "/", permanent: true },
      { source: "/desk/travel",     destination: "/", permanent: true },
      { source: "/desk/interviews", destination: "/", permanent: true },

      // Renamed desk: study-abroad → education
      { source: "/desk/study-abroad", destination: "/desk/education", permanent: true },
    ];
  },
};

module.exports = nextConfig;
