import type { NextConfig } from "next";

// GITHUB_PAGES=1 בהעלאה האוטומטית: האתר נבנה כקבצים סטטיים (out/) תחת נתיב הבסיס של הריפו
const pages = process.env.GITHUB_PAGES === "1";

const nextConfig: NextConfig = {
  // האתר כולו סטטי. cacheComponents ו-partialPrefetching כבויים כי הם לא נתמכים בייצוא סטטי ל-GitHub Pages
  images: { qualities: [75], unoptimized: pages },
  ...(pages ? { output: "export", basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined, trailingSlash: true } : {}),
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
