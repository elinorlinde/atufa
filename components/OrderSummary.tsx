"use client";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import { HEATS, MOODS, PLANS } from "@/lib/content";
import { currentDate, setDate, useDate } from "@/lib/date-store";
import { asset } from "@/lib/site";
import LangPicker from "./LangPicker";

const SHIPPING = 19;

/** סוף המסלול: פתק עם מצב הרוח, רמת החום והמחיר. כאן ההדגמה נעצרת, בלי טופס ובלי תשלום. */
export default function OrderSummary() {
  const ref = useRef<HTMLDialogElement>(null);
  const openedAt = useRef(0);
  const state = useDate();
  const { order } = state;
  const path = usePathname();
  const router = useRouter();
  const lenis = useLenis();
  const plan = PLANS.find((p) => p.id === order);
  const choice = currentDate(state);
  const mood = MOODS.find((m) => m.slug === choice.mood);
  const heat = HEATS.find((h) => h.id === choice.heat);

  useEffect(() => {
    const d = ref.current;
    if (!order || !d) return;
    if (!d.open) { d.showModal(); openedAt.current = performance.now(); }
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    return () => { document.documentElement.style.overflow = ""; lenis?.start(); };
  }, [order, lenis]);

  // מעבר עמוד או "אחורה" בזמן שהסיכום פתוח: הוא נסגר, ולא נפתח שוב בחזרה
  useEffect(() => {
    const off = () => { if (ref.current?.open) ref.current.close(); setDate({ order: null }); };
    addEventListener("popstate", off);
    return () => { removeEventListener("popstate", off); off(); };
  }, [path]);

  const close = () => ref.current?.close();
  // הגלילה נעולה כל עוד הסיכום פתוח, ולכן קודם משחררים ורק אז גוללים לשולחן
  const choose = () => {
    close();
    requestAnimationFrame(() => {
      const el = document.getElementById("moods");
      if (!el) { router.push("/#moods"); return; } // הסיכום נפתח מהסל בעמוד פנימי
      if (lenis && !matchMedia("(prefers-reduced-motion: reduce)").matches) lenis.scrollTo(el, { force: true });
      else el.scrollIntoView();
      document.querySelector<HTMLElement>(".mood-parcel")?.focus({ preventScroll: true });
    });
  };
  const price = plan ? Number(plan.price.replace("₪", "")) : 0;
  const sub = plan?.id === "sub";

  return (
    <dialog ref={ref} className="order-dialog" aria-labelledby="order-title" data-lenis-prevent
      // הלחיצה השנייה של דאבל-קליק נוחתת על הסיכום שזה עתה נפתח. מתעלמים ממנה (detail 0 = מקלדת)
      onClickCapture={(e) => { if (e.detail > 0 && performance.now() - openedAt.current < 400) { e.preventDefault(); e.stopPropagation(); } }}
      style={{ ["--m" as string]: mood?.color ?? "var(--rose)" }}
      onClose={() => setDate({ order: null })} onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      {plan && (
        <div className="order-card">
          <button type="button" className="order-close" onClick={close} aria-label="סגירת הסיכום">✕</button>
          <div className="order-head">
            <span className="order-pic"><Image src={asset(mood?.img ?? "/img/mood-mystery-cut.webp")} alt="" fill sizes="128px" /></span>
            <div>
              <span className="tiny">סיכום ההזמנה</span>
              <h2 className="title" id="order-title">{mood ? "הדייט שלך מוכן" : "כמעט דייט"}</h2>
            </div>
          </div>
          <dl className="order-rows">
            <div><dt>מצב רוח</dt><dd className="order-mood">{mood?.name ?? "עוד לא בחרת"}</dd></div>
            <div><dt>רמת חום</dt><dd>{heat?.name ?? "בלי העדפה"}</dd></div>
            <div><dt id="order-lang">שפת הספר</dt><dd><LangPicker labelledBy="order-lang" /></dd></div>
            <div><dt>{plan.name}</dt><dd>{plan.price}{sub && " לחודש"}</dd></div>
            <div><dt>משלוח</dt><dd>{sub ? "כלול" : `₪${SHIPPING}`}</dd></div>
            <div className="order-total"><dt>סה&quot;כ</dt><dd>₪{sub ? price : price + SHIPPING}{sub && <small> לחודש</small>}</dd></div>
          </dl>
          <p className="order-end"><b>כאן ההדגמה מסתיימת.</b> לא נחייב אותך, ולא נשלח ספר.</p>
          <div className="order-actions">
            {mood
              ? <button type="button" className="btn" onClick={close}>חזרה לאתר</button>
              : <button type="button" className="btn" onClick={choose}>בחרי מצב רוח</button>}
          </div>
        </div>
      )}
    </dialog>
  );
}
