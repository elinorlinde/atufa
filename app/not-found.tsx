import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaButton } from "@/components/Cta";
import { Footer, Header } from "@/components/Sections";
import { asset } from "@/lib/site";

// noindex מתווסף לבד על ידי Next בעמוד 404
export const metadata: Metadata = { title: "העמוד לא נמצא | עטופה", alternates: { canonical: null } };

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="nf">
        <Image className="nf-book" src={asset("/img/mood-mystery-cut.webp")} alt="" width={240} height={240} priority />
        <h1 className="huge">העמוד הזה נשאר עטוף</h1>
        <p className="lead muted">חיפשנו בכל המדפים ולא מצאנו אותו. אולי הקישור השתנה, ואולי הוא פשוט לא היה בשבילך.</p>
        <CtaButton href="/#moods">בחרי מצב רוח</CtaButton>
        <Link className="link" href="/">חזרה לדף הבית</Link>
      </main>
      <Footer />
    </>
  );
}
