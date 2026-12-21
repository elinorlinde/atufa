import type { Metadata } from "next";
import Link from "next/link";
import { CtaButton } from "@/components/Cta";
import { Footer, Header } from "@/components/Sections";

export const metadata: Metadata = { title: "העמוד לא נמצא | עטופה", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="nf">
        <h1 className="huge">העמוד הזה נשאר עטוף</h1>
        <p className="lead muted">חיפשנו בכל המדפים ולא מצאנו אותו. אולי הקישור השתנה, ואולי הוא פשוט לא היה בשבילך.</p>
        <CtaButton href="/#moods">בחרי מצב רוח</CtaButton>
        <Link className="link" href="/">חזרה לדף הבית</Link>
      </main>
      <Footer />
    </>
  );
}
