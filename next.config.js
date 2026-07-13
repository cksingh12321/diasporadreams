/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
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

      // Consolidated the old promotional Siddhguru page into the sourced
      // Living Gurus profile — 308 passes its accrued search equity across.
      {
        source: "/article/enlightened-being-exploring-the-divine-essence-of-sri-siddheshwar-brahmrishi-gurudev",
        destination: "/article/living-gurus-siddheshwar-brahmrishi-gurudev-siddhguru",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
