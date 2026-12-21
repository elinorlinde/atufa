"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * ההירו נפתח לשולחן: כשהשולחן נכנס למסך הוא מתחיל כחלון בגודל ובמקום של צילום ההירו (צד שמאל, פינות מעוגלות),
 * עם אותו צילום, ונפתח לרוחב מלא בזמן שהצילום מתמוסס לנייר הקראפט. דסקטופ בלבד, ובלי "פחות תנועה".
 */
export default function BandOpen() {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const band = ref.current!.parentElement as HTMLElement;
      const tl = gsap.timeline({
        scrollTrigger: { trigger: band, start: "top 92%", end: "top 24%", scrub: 0.6, invalidateOnRefresh: true },
      });
      tl.fromTo(band, { clipPath: "inset(4% 58% 4% 0% round 24px)" }, { clipPath: "inset(-4% 0% -4% 0% round 0px)", ease: "power2.inOut" } /* שלילי: שהקצוות הקרועים (24px מחוץ לרצועה) לא ייחתכו */, 0)
        .fromTo(ref.current, { opacity: 1 }, { opacity: 0, ease: "none" }, 0.15);
      return () => { gsap.set(band, { clearProps: "clipPath" }); };
    });
    return () => mm.revert();
  });
  return <span ref={ref} className="band-photo" aria-hidden="true" />;
}
