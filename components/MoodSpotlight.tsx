"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLenis } from "lenis/react";
import type { Mood } from "@/lib/content";
import { asset } from "@/lib/site";

type Props = {
  mood: Mood;
  origin: HTMLElement; // ה-.ph של החבילה על השולחן, ממנה החבילה עפה ואליה היא חוזרת
  tilt: number;
  onChoose: () => void;
  onClose: () => void;
};

const EASE = "cubic-bezier(.77,0,.175,1)"; // --ease-paper

/**
 * הזרקור של השולחן (בהשראת המדף של Shopify Editions):
 * החבילה שנבחרה עפה מהשולחן לקדמת המסך ומוגדלת, השולחן מטושטש מאחור,
 * השם והשורה עולים לצידה, והחבילה מתהפכת ומראה מאחור תג קראפט עם הרמז הראשון.
 */
export default function MoodSpotlight({ mood, origin, tilt, onChoose, onClose }: Props) {
  const fly = useRef<HTMLDivElement>(null);
  const chooseBtn = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"in" | "flipped" | "out">("in");
  const lenis = useLenis();
  const reduced = typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // מהמקום על השולחן אל המרכז, ובחזרה
  const fromOrigin = () => {
    const a = origin.getBoundingClientRect();
    const b = fly.current!.getBoundingClientRect();
    const s = a.width / b.width;
    const dx = a.left + a.width / 2 - (b.left + b.width / 2);
    const dy = a.top + a.height / 2 - (b.top + b.height / 2);
    return `translate(${dx}px, ${dy}px) scale(${s}) rotate(${tilt}deg)`;
  };

  useEffect(() => {
    lenis?.stop();
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    origin.style.visibility = "hidden";
    let t = 0;
    // הפוקוס עובר לחלון מיד, ואחרי ההיפוך לכפתור הבחירה (אלא אם כבר עברו הלאה עם Tab)
    dialog.current?.focus({ preventScroll: true });
    if (reduced) {
      setPhase("flipped");
      chooseBtn.current?.focus();
    } else {
      fly.current!.animate([{ transform: fromOrigin() }, { transform: "none" }], { duration: 760, easing: EASE, fill: "backwards" });
      t = window.setTimeout(() => {
        setPhase("flipped");
        if (document.activeElement === dialog.current) chooseBtn.current?.focus({ preventScroll: true });
      }, 900);
    }
    return () => {
      clearTimeout(t);
      lenis?.start();
      document.documentElement.style.overflow = prevOverflow;
      origin.style.visibility = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const leave = (then: () => void) => {
    if (phase === "out") return;
    setPhase("out");
    if (reduced) { origin.style.visibility = ""; then(); return; }
    // קודם מתהפכת חזרה, ואז נוחתת בדיוק במקום שלה על השולחן
    window.setTimeout(() => {
      const anim = fly.current!.animate([{ transform: "none" }, { transform: fromOrigin() }], { duration: 640, easing: EASE, fill: "forwards" });
      anim.onfinish = () => { origin.style.visibility = ""; then(); };
    }, 380);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") leave(onClose);
      if (e.key === "Tab" && dialog.current) {
        const f = [...dialog.current.querySelectorAll<HTMLElement>("button")];
        const i = f.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  });

  return createPortal(
    <div className="spotlight" data-lenis-prevent data-layout-ok="חלון מעל הדף: הטקסט שמאחור מטושטש בכוונה" data-phase={phase} style={{ ["--m" as string]: mood.color }}>
      <div className="spot-backdrop" onClick={() => leave(onClose)} aria-hidden="true" />
      <div className="spot-stage" ref={dialog} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="spot-name">
        <button type="button" className="spot-close" onClick={() => leave(onClose)} aria-label="חזרה לשולחן">✕</button>
        <div className="spot-text">
          <span className="tiny eyebrow">מצב רוח</span>
          <h3 id="spot-name" className="huge" data-layout-ok="כותרת ענקית עם ריווח שורות צפוף (0.88). תיבות הגופן נוגעות, הדיו לא">{mood.name}</h3>
          <p className="lead">{mood.line}</p>
        </div>
        <div className="spot-fly" ref={fly}>
          <div className="spot-card">
            <div className="spot-face front">
              <Image src={asset(mood.img)} alt="" fill sizes="(min-width: 900px) 480px, 80vw" />
            </div>
            <div className="spot-face back">
              <span className="spot-ribbon" aria-hidden="true" />
              <span className="tiny">רמז 1 מתוך 3</span>
              <p className="clue">{mood.clues[0]}</p>
              <div className="spot-actions">
                <button type="button" className="btn" ref={chooseBtn} onClick={() => leave(onChoose)}>זה מצב הרוח שלי</button>
                <button type="button" className="btn ghost" onClick={() => leave(onClose)}>חזרה לשולחן</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
