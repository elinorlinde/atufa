import Experience from "@/components/Experience";
import FinalCta from "@/components/FinalCta";
import HowItWorks from "@/components/HowItWorks";
import Loader from "@/components/Loader";
import MobileCta from "@/components/MobileCta";
import Voices from "@/components/Voices";
import { Faq, Footer, Header, Hero, Inside, Pricing } from "@/components/Sections";
import { FAQ } from "@/lib/content";
import { SITE } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE}/#organization`, name: "עטופה", url: `${SITE}/`, description: "דייט עיוור עם ספר. אתר הדגמה של מותג בדיוני." },
    { "@type": "WebSite", "@id": `${SITE}/#website`, name: "עטופה", url: `${SITE}/`, inLanguage: "he", publisher: { "@id": `${SITE}/#organization` } },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: [f.a, f.small].filter(Boolean).join(" ").replace(/\s*(\*\s*)+/g, " ").trim() } })),
    },
  ],
};

// doctor-ok: conv.no-channel - מותג בדיוני שמוכר מוצר באתר, בלי טלפון ובלי וואטסאפ. ההמרה היא כפתור ההזמנה
// doctor-ok: conv.no-tracking - אתר הדגמה. המדידה תתווסף עם באנר העוגיות בשלב המסירה
export default function Home() {
  return (
    <>
      <Loader />
      <Header />
      <main id="main">
        <Hero />
        <HowItWorks />
        <Experience />
        <Inside />
        <Voices />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <MobileCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
