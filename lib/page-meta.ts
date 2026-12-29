import type { Metadata } from "next";
import { SITE, asset } from "./site";

/** מטא לעמוד פנימי. Next מחליף את כל openGraph של ה-layout ולא ממזג, ולכן גם התמונה והשפה חוזרות כאן */
export function pageMeta(slug: string, title: string, description: string): Metadata {
  const images = [{ url: asset("/opengraph-image.jpg"), width: 1200, height: 630, alt: "ספר עטוף בנייר חום וקשור בחוט ורוד עם חותמת שעווה, על שולחן עץ בפינת קריאה" }];
  return {
    title: `${title} | עטופה`,
    description,
    alternates: { canonical: null },
    openGraph: { type: "website", locale: "he_IL", siteName: "עטופה", title: `${title} | עטופה`, description, url: `${SITE}/${slug}/`, images },
    twitter: { card: "summary_large_image", title: `${title} | עטופה`, description, images },
  };
}
