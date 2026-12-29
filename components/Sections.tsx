import Image from "next/image";
import Link from "next/link";
import Parallax from "./Parallax";
import HeroMotion from "./HeroMotion";
import MobileMenu from "./MobileMenu";
import InsideCloseup from "./InsideCloseup";
import RollingNumber from "./RollingNumber";
import Reveal from "./Reveal";
import { RoundStamp, Seal, TearEdge } from "./Seal";
import Cart from "./Cart";
import MoodLink from "./MoodLink";
import OrderButton from "./OrderButton";
import { FAQ, MOODS, PLANS } from "@/lib/content";
import type { PlanId } from "@/lib/date-store";

import { CtaButton } from "./Cta";
import { asset } from "@/lib/site";
export { CtaButton };

/* ===== 1 · הדר ===== */
export function Header() {
  return (
    <header className="top">
      <div className="wrap">
        <Link className="brand" href="/" aria-label="עטופה, דף הבית">
          <Seal />
          <span>עטופה</span>
        </Link>
        <nav aria-label="ראשי">
          <ul>
            <li><Link href="/#moods">מצבי רוח</Link></li>
            <li><Link href="/#order">מתנה</Link></li>
            <li><Link href="/#order">מנוי</Link></li>
            <li><Link href="/#faq">שאלות</Link></li>
          </ul>
        </nav>
        <CtaButton className="sm">בחרי מצב רוח</CtaButton>
        <Cart />
        <MobileMenu />
      </div>
    </header>
  );
}

/* ===== 2 · הירו ===== */
export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <HeroMotion />
      {/* תחריט דהוי של פינת קריאה, מאחורי הטקסט (magnific.md: בהירו מקום, לא אלמנט) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hero-ink" src={asset("/art/reading-corner.webp")} alt="" width={640} height={399} aria-hidden="true" loading="lazy" fetchPriority="low" decoding="async" />
      <div className="hero-text">
        <span className="tiny eyebrow rise">רומן לפי מצב רוח · עטוף ביד</span>
        <h1 id="hero-title" data-layout-ok="ריווח שורות צפוף בכוונה (0.86). תיבות הגופן חופפות, אבל הדיו של שתי השורות לא נוגע">
          <span className="ln">דייט עיוור</span>{" "}
          <span className="ln">עם ספר</span>
        </h1>
        <p className="lead rise">רומן שנבחר לפי מצב הרוח שלך, ועטוף כך שלא תדעי מה בפנים. מגיע אלייך תוך 5 ימי עסקים.</p>
        <div className="actions rise">
          <CtaButton>בחרי מצב רוח</CtaButton>
          <ul className="meta">
            <li>מ-₪89</li>
            <li>כבר קראת? מחליפים בחינם</li>
            <li>עברית או אנגלית</li>
          </ul>
        </div>
      </div>
      <div className="hero-photo" data-layout-ok="התמונה גדולה ב-8% בכוונה בשביל הפרלקס, והעודף נחתך ב-overflow">
        <Parallax amount={8}>
          {/* שני קבצים: בייצוא סטטי אין הקטנה אוטומטית, והטלפון היה מוריד את הקובץ המלא */}
          <link rel="preload" as="image" href={asset("/img/hero-v2-828.webp")} media="(max-width: 1023px)" fetchPriority="high" />
          <link rel="preload" as="image" href={asset("/img/hero-v2.webp")} media="(min-width: 1024px)" fetchPriority="high" />
          <picture>
            <source media="(max-width: 1023px)" srcSet={asset("/img/hero-v2-828.webp")} width={828} height={1035} />
            <img src={asset("/img/hero-v2.webp")} width={1400} height={1750} fetchPriority="high" alt="ספר עטוף בנייר חום וקשור בחוט ורוד עם חותמת שעווה, על שולחן עץ בפינת קריאה מוארת עם כורסה, צמחים ופרחים" />
          </picture>
        </Parallax>
        {/* נייר עטיפה שנקרע באמצע ונפתח כשהדף עולה */}
        <span className="tear a" aria-hidden="true" />
        <span className="tear b" aria-hidden="true" />
      </div>
      <div className="tag">
        <span className="tiny">רמז 1 מתוך 3</span>
        <p>הנשיקה הראשונה מגיעה בעמוד <span className="n">212</span>. כן, ספרנו.</p>
      </div>
      <RoundStamp className="stamp" id="ring-hero" />
      <p className="corner proof">
        <b className="n"><RollingNumber value="1,240" /></b> עטיפות כבר נקרעו
      </p>
      <span className="corner parcel tiny">חבילה <span className="n">1,241</span> · נעטפת עכשיו</span>
    </section>
  );
}

/* ===== 7 · מה בתוך העטיפה ===== */
// x, y: מיקום הפרט בצילום (inside-close-v3, אחרי היפוך אופקי). הסדר: מימין לשמאל, כסדר הפתיחה
const NOTES = [
  { k: "העטיפה", t: "נייר חום וחוט, עטופים ביד", d: "אפשר לצלם לפני שקורעים, וגם אחרי.", x: 0.81, y: 0.3, mx: 0.36, my: 0.2 },
  { k: "הספר", t: "רומן שבחרנו בשבילך", d: "בעברית או באנגלית. השפה עלייך.", x: 0.53, y: 0.42 },
  { k: "הסימנייה", t: "בצבע של מצב הרוח", d: "לכל מצב רוח יש צבע משלו.", x: 0.51, y: 0.79 },
  { k: "פתק \"דייט ראשון\"", t: "בכתב יד", d: "ובו למה בחרנו דווקא בספר הזה בשבילך.", x: 0.28, y: 0.74 },
];
export function Inside() {
  return (
    <Reveal as="section" className="section inside" id="inside">
      <div className="wrap">
        <div className="head">
          <span className="tiny eyebrow" data-reveal>מה בתוך העטיפה</span>
          <h2 className="title" data-reveal>מה מחכה בפנים: ספר, סימנייה ופתק</h2>
        </div>
        <InsideCloseup notes={NOTES} />
        <div className="inside-cta">
          <CtaButton>בחרי מצב רוח</CtaButton>
        </div>
      </div>
    </Reveal>
  );
}

/* ===== 9 · 3 דרכים להזמין ===== */
export function Pricing() {
  return (
    <Reveal as="section" className="section" id="order">
      <div className="wrap">
        <div className="head center">
          <span className="tiny eyebrow" data-reveal>להזמין</span>
          <h2 className="title" data-reveal>שלוש דרכים להזמין, החל מ-₪79</h2>
        </div>
        <ul className="plans" data-reveal>
          {PLANS.map((p) => (
            <li className="plan" key={p.id}>
              <span className="pic">
                <Image src={asset(p.img)} alt={p.imgAlt} fill sizes="(min-width: 1024px) 320px, 80vw" />
              </span>
              <span className="tiny who">{p.who}</span>
              <p className="price" data-layout-ok="מחיר ענק עם ריווח שורות צפוף בכוונה. תיבות הגופן נוגעות בשורות שמעל ומתחת, אבל הדיו לא">
                <span className="n">{p.price}</span>
                {p.per && <small>{p.per}</small>}
              </p>
              <h3 className="name">{p.name}</h3>
              <p className="gets">{p.gets}</p>
              <OrderButton plan={p.id as PlanId}>{p.cta}</OrderButton>
              <p className="small">{p.small}</p>
            </li>
          ))}
        </ul>
        <div className="plans-foot">
          <ul className="meta">
            <li>כבר קראת? מחליפים בחינם</li>
            <li>עברית או אנגלית</li>
            <li>משלוח ₪19, ובמנוי בחינם</li>
          </ul>
          <p className="price-quote" data-reveal>
            „שילמתי ₪89 וקיבלתי את הסופ&quot;ש הכי טוב שלי החודש.&quot; · רוני, 29
          </p>
        </div>
      </div>
    </Reveal>
  );
}

/* ===== 10 · שאלות ===== */
export function Faq() {
  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      {/* תחריט דהוי: מדף ספרים עם חבילות עטופות, מתחת לעמודת הכותרת */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="sec-ink faq-ink" src={asset("/art/bookshelf.webp")} width={900} height={492} alt="" aria-hidden="true" loading="lazy" decoding="async" />
      <div className="wrap grid">
        <div className="sticky">
          <span className="tiny eyebrow">שאלות</span>
          <h2 className="title" id="faq-title">מה שואלות לפני הדייט הראשון</h2>
          <CtaButton>בחרי מצב רוח</CtaButton>
        </div>
        <div>
          {FAQ.map((f) => (
            <div className="qa" key={f.q}>
              <h3>{f.q}</h3>
              <div className="ans">
                <p>{f.a}</p>
                {f.small && <small>{f.small}</small>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===== 12 · פוטר ===== */
export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="cols">
          <div>
            <Link className="brand" href="/" style={{ ["--seal" as string]: "var(--rose-soft)", ["--seal-ink" as string]: "var(--cocoa)" }}>
              <Seal />
              <span>עטופה</span>
            </Link>
            <p className="tiny" style={{ marginTop: 12, color: "rgba(244,237,227,.78)" }}>דייט עיוור עם ספר</p>
            <RoundStamp className="foot-stamp" id="ring-foot" />
          </div>
          <nav aria-labelledby="f1"><h2 id="f1">החוויה</h2><ul>
            {MOODS.map((m) => <li key={m.slug}><MoodLink slug={m.slug}>{m.name}</MoodLink></li>)}
          </ul></nav>
          <nav aria-labelledby="f2"><h2 id="f2">להזמין</h2><ul><li><Link href="/#order">לעצמי</Link></li><li><Link href="/#order">במתנה</Link></li><li><Link href="/#order">מנוי</Link></li></ul></nav>
          <nav aria-labelledby="f3"><h2 id="f3">עזרה</h2><ul><li><Link href="/#faq">שאלות נפוצות</Link></li><li><Link href="/#faq">משלוחים והחזרות</Link></li><li><Link href="/about">הסיפור שלנו</Link></li></ul></nav>
          <nav aria-labelledby="f4"><h2 id="f4">עקבו אחרינו</h2><ul><li><Link href="/social#instagram">אינסטגרם</Link></li><li><Link href="/social#tiktok">טיקטוק</Link></li></ul></nav>
        </div>
        <div className="legal">
          <ul><li><Link href="/terms">תקנון</Link></li><li><Link href="/privacy">פרטיות</Link></li><li><Link href="/accessibility">הצהרת נגישות</Link></li></ul>
          <p><b>אתר הדגמה.</b> עטופה הוא מותג בדיוני. המחירים, הציטוטים והמספרים באתר הם דוגמה, ואין כאן מכירה אמיתית.</p>
          <p>© 2026 עטופה</p>
        </div>
      </div>
    </footer>
  );
}

export { TearEdge };
