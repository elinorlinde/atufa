"use client";
import Image from "next/image";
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
    const draw = () => {
      const box = el.getBoundingClientRect();
      svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
      const pins = [...el.querySelectorAll<HTMLElement>(".cu-pin")];
      const cards = [...el.querySelectorAll<HTMLElement>(".cu-note")];
      svg.querySelectorAll("path").forEach((p, i) => {
        const a = pins[i].getBoundingClientRect();
        const c = cards[i].getBoundingClientRect();
        const x1 = a.left + a.width / 2 - box.left, y1 = a.top + a.height / 2 - box.top;
        const x2 = c.left + c.width / 2 - box.left, y2 = c.top - box.top - 8;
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
        <Image src={asset("/img/inside-close-v3.webp")} alt="חבילה פתוחה מלמעלה: נייר חום קרוע, ספר בכריכת בד ורודה עם סימנייה, פתק קראפט, חוט וחותמת שעווה, באור בוקר חם" fill sizes="(min-width: 1024px) 1200px, 100vw" />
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
