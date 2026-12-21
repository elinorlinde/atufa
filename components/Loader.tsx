"use client";
import { useEffect } from "react";
import { Seal } from "./Seal";

/**
 * לואודר ממותג: החותמת נלחצת והחוט נכרך סביבה (craft §15).
 * מחכה לגופנים ולתמונת ההירו, לפחות 1.2 שניות ולכל היותר 3.
 * רשתות ביטחון: אנימציה ב-CSS שמעלימה אותו אחרי 6 שניות, setTimeout בראש הדף, ו-(scripting: none).
 */
export default function Loader() {
  useEffect(() => {
    const html = document.documentElement;
    if (html.hasAttribute("data-loaded")) return;
    const t0 = performance.now();
    const done = () => {
      const wait = Math.max(0, 1200 - Math.max(0, performance.now() - t0));
      window.setTimeout(() => html.setAttribute("data-loaded", ""), wait);
    };
    const img = document.querySelector<HTMLImageElement>(".hero-photo img");
    const imgReady = img && !img.complete ? new Promise((r) => { img.addEventListener("load", r, { once: true }); img.addEventListener("error", r, { once: true }); }) : Promise.resolve();
    const cap = new Promise((r) => window.setTimeout(r, 3000));
    Promise.race([Promise.all([document.fonts.ready, imgReady]), cap]).then(done);
  }, []);

  return (
    <div className="loader" role="status" aria-live="polite">
      <div className="stage">
        <svg className="string" viewBox="0 0 160 160" aria-hidden="true">
          <circle cx="80" cy="80" r="70" fill="none" stroke="var(--rose)" strokeWidth="2" strokeLinecap="round" transform="rotate(-90 80 80)" />
        </svg>
        <Seal className="seal" />
      </div>
      <p>עוטפות לך משהו…</p>
    </div>
  );
}
