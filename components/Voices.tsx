"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MOTION_OK } from "@/lib/motion";
import MoodLink from "./MoodLink";
import { Seal } from "./Seal";
import { asset } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** 8 · קוראות מספרות: הציטוט נפרש כמו מכתב מקופל (FoldText מהמאגר, מוסב לפתק). */
export default function Voices() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          ".fold",
          { rotateX: -64, y: 48, opacity: 0.2 },
          { rotateX: 0, y: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: ".letter", start: "top 90%", end: "top 40%", scrub: true } }
        );
        gsap.from(".small li", { y: 32, autoAlpha: 0, duration: 1, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: ".small", start: "top 85%", once: true } });
      });
    },
    { scope: ref }
  );

  return (
    <section className="section voices" ref={ref} aria-labelledby="voices-title">
      <Seal className="wax-corner" />
      {/* תחריט דהוי: תחנת אוטובוס עם ספר פתוח על הספסל, כמו בציטוט של נועה */}
      {/* doctor-ok: next.raw-img - תחריט רקע דקורטיבי, נטען lazy ומקבל גודל ב-CSS */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="sec-ink voices-ink" src={asset("/art/bus-stop.webp")} width={720} height={568} alt="" aria-hidden="true" loading="lazy" decoding="async" />
      <div className="wrap">
        <h2 className="sr" id="voices-title" data-layout-ok="כותרת לקוראי מסך בלבד, מוסתרת">קוראות מספרות</h2>
        <div className="letter">
          <figure className="fold" style={{ margin: 0 }}>
            <span className="q-mark" aria-hidden="true">”</span>
            <blockquote>קרעתי את הנייר בתחנת האוטובוס, כי לא יכולתי לחכות עד הבית.</blockquote>
            <figcaption className="who">נועה, 27 · בחרה &quot;מאויבים לאוהבים&quot;</figcaption>
            <MoodLink className="link" slug="enemies">לפתוח את הדייט של נועה</MoodLink>
          </figure>
        </div>
        <ul className="small">
          <li>
            <p className="hand">„הרמז השלישי הרס אותי. במובן הכי טוב.&quot;</p>
            <span>מאיה, 34 · בא לי לבכות</span>
          </li>
          <li>
            <p className="hand">„הזמנתי אחד לעצמי, ושבוע אחרי עוד אחד לאחותי.&quot;</p>
            <span>שירן, 24 · פרפרים בבטן</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
