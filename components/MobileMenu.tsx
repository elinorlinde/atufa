"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLenis } from "lenis/react";

const LINKS = [
  { href: "/#moods", label: "מצבי רוח", sub: "שש עטיפות, רגש אחד" },
  { href: "/#how", label: "איך זה עובד", sub: "מהלב שלך לדלת שלך" },
  { href: "/#order", label: "מתנה", sub: "דייט עיוור למישהי אחרת" },
  { href: "/#order", label: "מנוי", sub: "דייט חדש בכל חודש" },
  { href: "/#faq", label: "שאלות", sub: "לפני הדייט הראשון" },
];

/** תפריט לטלפון ולטאבלט: דף קראפט שנפרש מתחת להדר. */
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    document.documentElement.classList.add("menu-open");
    sheet.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); btn.current?.focus(); }
      if (e.key === "Tab" && sheet.current) {
        const f = [btn.current!, ...sheet.current.querySelectorAll<HTMLElement>("a")];
        const i = f.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    };
    addEventListener("keydown", onKey);
    // סיבוב הטלפון או הגדלת החלון: מ-1024 יש תפריט רגיל, והדף לא נשאר נעול
    const wide = matchMedia("(min-width: 1024px)");
    const onWide = () => { if (wide.matches) setOpen(false); };
    wide.addEventListener("change", onWide);
    return () => {
      removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      document.documentElement.classList.remove("menu-open");
      lenis?.start();
    };
  }, [open, lenis]);

  return (
    <>
      <button ref={btn} type="button" className="menu-btn" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "סגירת התפריט" : "פתיחת התפריט"} onClick={() => setOpen((o) => !o)}>
        <span aria-hidden="true" /><span aria-hidden="true" /><span aria-hidden="true" />
      </button>
      {mounted && createPortal(
      <div id="mobile-menu" ref={sheet} className="menu-sheet" data-lenis-prevent data-open={open} hidden={!open} onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
        <nav aria-label="תפריט">
          <ul>
            {LINKS.map((l, i) => (
              <li key={l.label} style={{ ["--i" as string]: i }}>
                <Link href={l.href} onClick={() => setOpen(false)}>
                  <span className="ml">{l.label}</span>
                  <span className="ms">{l.sub}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link className="btn" href="/#moods" onClick={() => setOpen(false)}>בחרי מצב רוח</Link>
        </nav>
      </div>,
        document.body
      )}
    </>
  );
}
