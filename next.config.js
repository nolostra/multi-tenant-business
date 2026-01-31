const OWNER_CONTACT_URL = "https://nolostra.github.io/nolostra";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/:business/get-quote", destination: OWNER_CONTACT_URL, permanent: false },
      { source: "/:business/contact", destination: OWNER_CONTACT_URL, permanent: false },
      { source: "/:business/book-now", destination: OWNER_CONTACT_URL, permanent: false },
      { source: "/:business/appointments", destination: OWNER_CONTACT_URL, permanent: false },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "source.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

module.exports = nextConfig;
