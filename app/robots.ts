import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// לא חוסמים כאן: מנוע חיפוש חייב להיכנס לדף כדי לראות את ה-noindex שב-layout
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/" }] };
}
