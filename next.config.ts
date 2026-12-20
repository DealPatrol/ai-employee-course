import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Paid templates are read from disk by app/templates/[file]/route.ts.
  outputFileTracingIncludes: {
    "/templates/[file]": ["./content/templates/**/*"],
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
