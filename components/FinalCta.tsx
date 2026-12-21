"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CtaButton } from "./Cta";
import { RoundStamp, TearEdge } from "./Seal";
import RisingInk from "./RisingInk";

/** 11 · הזמנה אחרונה: חוט חוצה את האזור, והחותמת נלחצת כשהוא נכנס למסך. */
export default function FinalCta() {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <section ref={ref} className={`section final ${inView ? "in" : ""}`} aria-labelledby="final-title">
      <TearEdge side="top" seed={57} />
      <span className="twine" aria-hidden="true" />
      <div className="wrap inner">
        <RoundStamp className="wax" id="ring-final" />
        <RisingInk className="huge" id="final-title" text="הדייט הבא שלך כבר עטוף" />
        <p className="lead">בחרי מצב רוח, קרעי את הנייר ותגלי מי מחכה לך. הוא יגיע אלייך תוך 5 ימי עסקים.</p>
        <CtaButton>בחרי מצב רוח</CtaButton>
        <Link className="link" href="/#order">או לשלוח דייט למישהי</Link>
        {/* חתימה שנכתבת לבד, כמו על פתק מתנה: הדיו נפרש מימין לשמאל, ואחריו קו מתחת */}
        <p className="sign">
          <span className="sign-ink">באהבה, עטופה</span>
          <svg className="sign-swash" viewBox="0 0 200 24" aria-hidden="true">
            <path d="M196 8 C 150 20, 96 4, 52 14 S 12 18, 4 10" pathLength={1} />
          </svg>
        </p>
      </div>
    </section>
  );
}
