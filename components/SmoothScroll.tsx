"use client";
import { ReactLenis, useLenis } from "lenis/react";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Drives Lenis from the GSAP ticker so ScrollTrigger and smooth scroll share one clock. Off for reduced motion. */
function LenisGsapBridge() {
  const lenis = useLenis();
  useEffect(() => {
    if (!lenis) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      lenis.destroy();
      return;
    }
    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      lenis.off("scroll", onScroll);
      gsap.ticker.remove(raf);
    };
  }, [lenis]);
  return null;
}

/**
 * לחיצה על קישור לאזור שכבר כתוב בכתובת (למשל /#moods פעמיים): הכתובת לא משתנה, ולכן Next לא גולל שוב.
 * כאן גוללים ליעד ישירות. קישור לעמוד הנוכחי בלי # (הלוגו) מחזיר לראש הדף. לחיצה ראשונה, "אחורה" ופתיחה בלשונית חדשה נשארים כרגיל.
 */
function RepeatAnchorScroll() {
  const lenis = useLenis();
  useEffect(() => {
    const path = (p: string) => p.replace(/\/+$/, "");
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href]");
      if (!a || a.target === "_blank" || a.classList.contains("skip")) return;
      if (a.origin !== location.origin || path(a.pathname) !== path(location.pathname)) return;
      if (a.hash && a.hash !== location.hash) return;
      const el = a.hash ? document.getElementById(decodeURIComponent(a.hash.slice(1))) : document.documentElement;
      if (!el) return;
      const top = !a.hash;
      // רגע אחרי הלחיצה: תפריט הטלפון נסגר קודם ומשחרר את הגלילה
      window.setTimeout(() => {
        if (lenis && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) lenis.scrollTo(top ? 0 : el, { force: true });
        else if (top) window.scrollTo(0, 0);
        else el.scrollIntoView({ behavior: "auto", block: "start" });
      }, 50);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [lenis]);
  return null;
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.08, smoothWheel: true, syncTouch: false, autoRaf: false }}>
      <LenisGsapBridge />
      <RepeatAnchorScroll />
      {children}
    </ReactLenis>
  );
}
