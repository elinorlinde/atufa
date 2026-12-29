"use client";
import { Fragment, useEffect, useRef } from "react";

/**
 * אותיות שמתרוממות מהדף (מקורי, ברוח rising-ink): ליד העכבר האותיות קמות מהקראפט בתלת-ממד ומטילות צל,
 * כמו דיו שעוד לא התייבש. בכניסה: עולות מהנייר אחת-אחת. רק בעכבר אמיתי, ובלי תנועה ב-reduced-motion.
 */
export default function RisingInk({ text, id, className }: { text: string; id?: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const h = ref.current;
    if (!h) return;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm) return;
    const letters = [...h.querySelectorAll<HTMLElement>(".ri-l")];
    let raf = 0;
    let mx = -9999, my = -9999;
    const tick = () => {
      raf = 0;
      for (const l of letters) {
        const r = l.getBoundingClientRect();
        const dx = mx - (r.left + r.width / 2), dy = my - (r.top + r.height / 2);
        const near = Math.max(0, 1 - Math.hypot(dx, dy) / 240);
        l.style.setProperty("--lift", near.toFixed(3));
      }
    };
    const move = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; if (!raf) raf = requestAnimationFrame(tick); };
    const leave = () => { mx = my = -9999; if (!raf) raf = requestAnimationFrame(tick); };
    const zone = h.closest("section") ?? h;
    zone.addEventListener("pointermove", move as EventListener);
    zone.addEventListener("pointerleave", leave);
    return () => { zone.removeEventListener("pointermove", move as EventListener); zone.removeEventListener("pointerleave", leave); cancelAnimationFrame(raf); };
  }, []);
  let n = 0;
  return (
    <h2 ref={ref} id={id} className={`rising-ink ${className ?? ""}`} aria-label={text}>
      {text.split(" ").map((w, wi) => (
        <Fragment key={wi}>
          {wi > 0 && " "}
          <span className="ri-w" aria-hidden="true">
            {[...w].map((c, ci) => <span key={ci} className="ri-l" style={{ ["--n" as string]: n++ }}>{c}</span>)}
          </span>
        </Fragment>
      ))}
    </h2>
  );
}
