import type { Metadata, Viewport } from "next";
import { Amatic_SC, Bellefair, Heebo } from "next/font/google";
import "./globals.css";
import { SealSprite } from "@/components/Seal";
import OrderSummary from "@/components/OrderSummary";
import SmoothScroll from "@/components/SmoothScroll";
import { SITE, asset } from "@/lib/site";

const bellefair = Bellefair({ weight: "400", subsets: ["hebrew", "latin"], variable: "--font-bellefair", display: "swap" });
const heebo = Heebo({ weight: ["400", "500", "700"], subsets: ["hebrew", "latin"], variable: "--font-heebo", display: "swap" });
const amatic = Amatic_SC({ weight: "700", subsets: ["hebrew", "latin"], variable: "--font-amatic", display: "swap" });


export const metadata: Metadata = {
  // רק הדומיין: Next מוסיף לבד את נתיב הבסיס (/atufa) לתמונות התצוגה המקדימה, ועם SITE המלא הוא היה מופיע פעמיים
  metadataBase: new URL(new URL(SITE).origin),
  title: "עטופה · דייט עיוור עם ספר | רומן לפי מצב הרוח",
  // doctor-ok: slop.cadence - הטקסט אושר על ידי המשתמשת ב-content.md (2026-12-20)
  description: "בוחרים מצב רוח, קורעים את העטיפה ומגלים 3 רמזים. רומן עטוף ביד מגיע אלייך תוך 5 ימי עסקים, מ-₪89. אתר הדגמה.",
  // אתר לימודי: נפתח רק מקישור, ולא מופיע בחיפוש. תצוגת השיתוף ממשיכה לעבוד
  robots: { index: false, follow: false },
  alternates: { canonical: `${SITE}/` },
  openGraph: {
    type: "website",
    url: `${SITE}/`,
    locale: "he_IL",
    siteName: "עטופה",
    title: "עטופה · דייט עיוור עם ספר",
    description: "רומן שנבחר לפי מצב הרוח שלך, לא לפי הכריכה. עטוף ביד ומגיע תוך 5 ימי עסקים. אתר הדגמה.",
  },
};

export const viewport: Viewport = { themeColor: "#F4EDE3" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="he"
      dir="rtl"
      className={`${bellefair.variable} ${heebo.variable} ${amatic.variable}`}
      // תמונות שה-CSS משתמש בהן, עם נתיב הבסיס (ב-GitHub Pages האתר יושב תחת תת-כתובת)
      style={{ ["--img-hero" as string]: `url(${asset("/img/hero-v2.webp")})`, ["--img-paper" as string]: `url(${asset("/img/kraft-paper.webp")})`, ["--img-env" as string]: `url(${asset("/img/envelope-open-cut.webp")})` }}
    >
      <head>
        {/* רשת ביטחון ללואודר: גם אם ה-JS של React לא עלה, הדף נפתח אחרי 4 שניות.
            doctor-ok: security.inner-html - מחרוזת קבועה בקוד, בלי קלט מבחוץ */}
        <script dangerouslySetInnerHTML={{ __html: "setTimeout(function(){document.documentElement.setAttribute('data-loaded','')},4000)" }} />
      </head>
      <body>
        <a className="skip" href="#main">דלגי לתוכן</a>
        <SealSprite />
        <SmoothScroll>{children}<OrderSummary /></SmoothScroll>
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
