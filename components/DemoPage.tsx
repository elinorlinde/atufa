import { CtaButton } from "./Cta";
import { asset } from "@/lib/site";
import { RoundStamp } from "./Seal";
import { Footer, Header } from "./Sections";

/** שלד לעמודי ההדגמה הקצרים שהפוטר מוביל אליהם */
export default function DemoPage({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead: string; children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" className="doc">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="doc-ink" src={asset("/art/bookshelf.webp")} width={900} height={492} alt="" aria-hidden="true" decoding="async" />
        <div className="wrap">
          <header className="doc-head">
            <span className="tiny eyebrow">{eyebrow}</span>
            <h1 className="title">{title}</h1>
            <p className="lead muted">{lead}</p>
          </header>
          <div className="doc-sheet">{children}<RoundStamp className="doc-stamp" id="ring-doc" /></div>
          <CtaButton>בחרי מצב רוח</CtaButton>
        </div>
      </main>
      <Footer />
    </>
  );
}
