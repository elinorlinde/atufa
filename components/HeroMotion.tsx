"use client";
import { useEffect } from "react";

/**
 * תנועה בהירו, בלי לגעת ב-transform הקיים של האלמנטים (משתמשים במאפיינים translate ו-rotate הנפרדים):
 * 1. עומק: התג, החותמת והתחריט זזים מעט עם העכבר, כל אחד במהירות אחרת.
 * 2. התג תלוי על חוט ומתנדנד כמו מטוטלת, לפי מהירות העכבר ולפי הגלילה (גם בטלפון).
 * רץ רק כשההירו על המסך, נעצר כשהכל נרגע, ולא רץ בכלל עם prefers-reduced-motion.
 */
export default function HeroMotion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const hero = document.querySelector<HTMLElement>(".hero");
    const tag = hero?.querySelector<HTMLElement>(".tag");
    const stamp = hero?.querySelector<HTMLElement>(".stamp");
    const ink = hero?.querySelector<HTMLElement>(".hero-ink");
    if (!hero || !tag) return;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

    let tx = 0, ty = 0, x = 0, y = 0; // עומק: יעד ומיקום נוכחי (-1..1)
    let angle = 0, vel = 0; // מטוטלת: זווית (מעלות) ומהירות
    let lastPX: number | null = null, lastScroll = scrollY;
    let raf = 0, visible = true;

    const kick = (v: number) => { vel += Math.max(-6, Math.min(6, v)); start(); };

    const onMove = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      ty = ((e.clientY - r.top) / r.height) * 2 - 1;
      if (lastPX !== null) kick((e.clientX - lastPX) * 0.08);
      lastPX = e.clientX;
      start();
    };
    const onLeave = () => { tx = 0; ty = 0; lastPX = null; start(); };
    const onScroll = () => {
      if (!visible) return;
      const d = scrollY - lastScroll;
      lastScroll = scrollY;
      kick(d * 0.05);
    };

    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      // קפיץ עם ריסון: חוזר לאט למנוחה
      vel += -angle * 0.06;
      vel *= 0.93;
      angle += vel;

      if (fine) {
        tag.style.translate = `${(x * 16).toFixed(2)}px ${(y * 12).toFixed(2)}px`;
        if (stamp) stamp.style.translate = `${(x * -10).toFixed(2)}px ${(y * -8).toFixed(2)}px`;
        if (ink) ink.style.translate = `${(x * -20).toFixed(2)}px ${(y * -12).toFixed(2)}px`;
      }
      tag.style.rotate = `${angle.toFixed(3)}deg`;

      const settled = Math.abs(tx - x) < 0.001 && Math.abs(ty - y) < 0.001 && Math.abs(angle) < 0.01 && Math.abs(vel) < 0.01;
      raf = settled || !visible ? 0 : requestAnimationFrame(tick);
    };
    function start() { if (!raf && visible) raf = requestAnimationFrame(tick); }

    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) start(); });
    io.observe(hero);
    if (fine) { hero.addEventListener("pointermove", onMove); hero.addEventListener("pointerleave", onLeave); }
    addEventListener("scroll", onScroll, { passive: true });

    // נדנוד פתיחה אחד, כשהעטיפה נקרעת (כמה רגעים אחרי שהלואודר נעלם)
    let t = 0;
    const onLoaded = () => { t = window.setTimeout(() => kick(5), 700); };
    const mo = new MutationObserver(() => { if (document.documentElement.hasAttribute("data-loaded")) { mo.disconnect(); onLoaded(); } });
    if (document.documentElement.hasAttribute("data-loaded")) onLoaded();
    else mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-loaded"] });

    return () => {
      clearTimeout(t);
      mo.disconnect();
      cancelAnimationFrame(raf);
      io.disconnect();
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      removeEventListener("scroll", onScroll);
    };
  }, []);
  return null;
}
