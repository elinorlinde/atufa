"use client";
import { useEffect, useRef, useState } from "react";

/**
 * מונה ספרות מתגלגלות (מקורי, בהשראת Counter מ-React Bits): כל ספרה היא סליל 0-9 שמתגלגל למקום,
 * כמו מונה של חבילות שיוצאות לדרך. מתגלגל פעם אחת כשנכנס למסך, ובלי תנועה ב-reduced-motion.
 */
export default function RollingNumber({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [go, setGo] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && document.documentElement.hasAttribute("data-loaded")) {
        setGo(true);
        io.disconnect();
      }
    });
    const start = () => io.observe(el);
    if (document.documentElement.hasAttribute("data-loaded")) start();
    else {
      const t = setInterval(() => {
        if (document.documentElement.hasAttribute("data-loaded")) { clearInterval(t); start(); }
      }, 200);
      return () => { clearInterval(t); io.disconnect(); };
    }
    return () => io.disconnect();
  }, []);
  const chars = value.split("");
  let di = 0;
  return (
    <span ref={ref} className={`roll ${go ? "go" : ""} ${className ?? ""}`} dir="ltr">
      {/* המספר עצמו, לקוראי מסך ולמנועי חיפוש. הספרות המתגלגלות מצוירות ב-CSS ולא נכנסות לטקסט */}
      <span className="sr">{value}</span>
      {chars.map((c, i) => {
        if (!/\d/.test(c)) return <span key={i} className="roll-sep" data-c={c} aria-hidden="true" />;
        const d = Number(c);
        const idx = di++;
        return (
          <span key={i} className="reel" data-c={c} aria-hidden="true">
            <span className="strip" style={{ ["--d" as string]: d, ["--i" as string]: idx }} />
          </span>
        );
      })}
    </span>
  );
}

