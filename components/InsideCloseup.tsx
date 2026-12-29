"use client";
import { useEffect, useRef } from "react";
import { asset } from "@/lib/site";

export type Ann = { k: string; t: string; d: string; x: number; y: number; mx?: number; my?: number }; // x, y: מיקום הפרט בתמונה (0..1). mx, my: מיקום אחר בחיתוך של הטלפון, כשהפרט המקורי מחוץ לו

/** בטלפון התמונה (16:9) נחתכת לחלון 4:5 שמראה 45% מרוחבה, מ-25% עד 70%. כאן ממירים מיקום בתמונה למיקום בחלון. */
const M_FROM = 0.25, M_SPAN = 0.45;
const toMobile = (x: number) => ((x - M_FROM) / M_SPAN) * 100;

/**
 * מה בתוך העטיפה · תקריב: צילום רחב, נקודה על כל פרט, וקו דק שנמתח ממנה להערה שלה כשהאזור נכנס למסך.
 * בטלפון: נקודות ממוספרות על התמונה ורשימה ממוספרת מתחת, בלי קווים.
 */
export default function InsideCloseup({ notes }: { notes: Ann[] }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const svg = el.querySelector<SVGSVGElement>(".cu-lines")!;
    // מיקום לפי הפריסה עצמה (offset), בלי ההזזה הזמנית של אנימציית הכניסה
    const at = (n: HTMLElement) => {
      let x = 0, y = 0;
      for (let p: HTMLElement | null = n; p && p !== el; p = p.offsetParent as HTMLElement | null) { x += p.offsetLeft; y += p.offsetTop; }
      return { x, y, w: n.offsetWidth, h: n.offsetHeight };
    };
    const draw = () => {
      svg.setAttribute("viewBox", `0 0 ${el.offsetWidth} ${el.offsetHeight}`);
      const pins = [...el.querySelectorAll<HTMLElement>(".cu-pin")];
      const cards = [...el.querySelectorAll<HTMLElement>(".cu-note")];
      svg.querySelectorAll("path").forEach((p, i) => {
        const a = at(pins[i]);
        const c = at(cards[i]);
        const x1 = a.x + a.w / 2, y1 = a.y + a.h / 2;
        const x2 = c.x + c.w / 2, y2 = c.y - 8;
        p.setAttribute("d", `M ${x1} ${y1} L ${x2} ${y2}`);
        const len = p.getTotalLength();
        p.style.strokeDasharray = `${len}`;
        if (!el.classList.contains("drawn")) p.style.strokeDashoffset = `${len}`;
      });
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      el.classList.add("drawn");
      svg.querySelectorAll("path").forEach((p) => (p.style.strokeDashoffset = "0"));
      io.disconnect();
    }, { threshold: 0.35 });
    io.observe(el);
    return () => { ro.disconnect(); io.disconnect(); };
  }, []);

  return (
    <div className="closeup" ref={root}>
      <div className="cu-photo" data-reveal>
        {/* בטלפון קובץ נפרד: בדיוק החלון 4:5 שרואים, באותה חדות */}
        <picture>
          <source media="(max-width: 639px)" srcSet={asset("/img/inside-close-v3-m.webp")} width={900} height={1125} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("/img/inside-close-v3.webp")} width={2000} height={1125} loading="lazy" decoding="async" alt="חבילה פתוחה מלמעלה: נייר חום קרוע, ספר בכריכת בד ורודה עם סימנייה, פתק קראפט, חוט וחותמת שעווה, באור בוקר חם" />
        </picture>
        {notes.map((n, i) => (
          <span key={n.k} className="cu-pin" style={{ ["--l" as string]: `${n.x * 100}%`, ["--t" as string]: `${n.y * 100}%`, ["--ml" as string]: `${toMobile(n.mx ?? n.x)}%`, ["--mt" as string]: `${(n.my ?? n.y) * 100}%`, ["--i" as string]: i }} aria-hidden="true">{i + 1}</span>
        ))}
      </div>
      <svg className="cu-lines" aria-hidden="true">{notes.map((n, i) => <path key={n.k} style={{ ["--i" as string]: i }} />)}</svg>
      <ol className="cu-notes">
        {notes.map((n, i) => (
          <li className="cu-note ann" key={n.k} data-reveal>
            <span className="tiny"><span className="cu-num" aria-hidden="true">{i + 1}</span>{n.k}</span>
            <b>{n.t}</b>
            <p>{n.d}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
