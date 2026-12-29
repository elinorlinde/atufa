"use client";
import { useEffect, useState } from "react";
import { CtaButton } from "./Cta";

/** בטלפון: "בחרי מצב רוח" צף בתחתית אחרי ההירו. נעלם כשבחירת מצב הרוח, הפוטר, העטיפה או כפתור של אזור על המסך. */
export default function MobileCta() {
  const [past, setPast] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("top");
    const zones = ["moods-area", "heat", "unwrap"].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    // בפוטר הפס הצף מסתיר את שורת ה-© ואת שורת ההדגמה
    const foot = document.querySelector<HTMLElement>("footer.foot");
    if (foot) zones.push(foot);
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) setPast(!e.isIntersecting && e.boundingClientRect.top < 0);
        else if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setBusy(visible.size > 0);
    });
    if (hero) io.observe(hero);
    zones.forEach((z) => io.observe(z));
    // כפתור של אזור כבר על המסך: לא צריך עוד אחד צף מתחתיו
    document.querySelectorAll<HTMLElement>("main .btn").forEach((b) => { if (!hero?.contains(b)) io.observe(b); });
    return () => io.disconnect();
  }, []);
  const show = past && !busy;
  return (
    <div className={`mobile-cta ${show ? "show" : ""}`} inert={!show}>
      <CtaButton>בחרי מצב רוח</CtaButton>
    </div>
  );
}
