import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/portfolio",
        destination: "/projects",
        permanent: true,
      },
      {
        source: "/projects/who-knows-the-words",
        destination: "/projects/wordspy",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
