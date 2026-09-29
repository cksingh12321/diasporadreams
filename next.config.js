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

      // Consolidated 7 thin OCI-overhaul briefs → one authoritative 2026 guide
      { source: "/article/oci-application-india-rc-rp-removed-july-2026",   destination: "/article/oci-new-rules-2026-e-oci-digital-card-guide", permanent: true },
      { source: "/article/e-oci-card-launch-2026-digital-25-dollar-fine",   destination: "/article/oci-new-rules-2026-e-oci-digital-card-guide", permanent: true },
      { source: "/article/india-eoci-card-fully-digital-2026",             destination: "/article/oci-new-rules-2026-e-oci-digital-card-guide", permanent: true },
      { source: "/article/oci-programme-overhaul-2026-digital-eligibility", destination: "/article/oci-new-rules-2026-e-oci-digital-card-guide", permanent: true },
      { source: "/article/e-oci-citizenship-amendment-rules-2026-digital",  destination: "/article/oci-new-rules-2026-e-oci-digital-card-guide", permanent: true },
      { source: "/article/india-launches-digital-eoci-system-may-2026",     destination: "/article/oci-new-rules-2026-e-oci-digital-card-guide", permanent: true },
      { source: "/article/oci-six-month-stay-requirement-removed-2026",     destination: "/article/oci-new-rules-2026-e-oci-digital-card-guide", permanent: true },

      // Removed off-brand paid post (donut launch, not diaspora-relevant)
      { source: "/article/mad-over-donuts-savoury-pops-launch-2026", destination: "/", permanent: true },
    ];
  },
};

module.exports = nextConfig;
