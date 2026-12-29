"use client";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HEATS, MOODS, type Heat, type MoodSlug } from "@/lib/content";
import { currentDate, forgetSaved, saveDate, setDate, tweakDate, useDate } from "@/lib/date-store";
import OrderButton from "./OrderButton";
import Reveal from "./Reveal";
import { TearEdge } from "./Seal";
import BandOpen from "./BandOpen";
import LangPicker from "./LangPicker";
import MoodSpotlight from "./MoodSpotlight";
import { asset } from "@/lib/site";

const HEAT_TONES = ["var(--rose-soft)", "var(--rose)", "var(--rose-deep)"];
const TILT = [-4, 3, -2, 5, -3, 2];

/**
 * 4 · בחירת מצב רוח → 5 · רמת חום → 6 · פתיחת העטיפה.
 * הרגע שלא קיים בשום ספרייה: נייר קראפט שנקרע בגרירה, עם קצה קרוע וסיבי נייר.
 * תמיד יש דרך רגילה: "לפתוח בלחיצה".
 */
export default function Experience() {
  const date = useDate();
  const { mood, heat, saved, spot: wanted } = date;
  const setMood = (m: MoodSlug | null) => setDate({ mood: m });
  const setHeat = (h: Heat | null) => tweakDate({ heat: h });
  const [opened, setOpened] = useState(false);
  // play: האנימציה של המעטפה מתחילה רק אחרי שהיא נגללה אל המסך
  const [play, setPlay] = useState(false);
  const [crumple, setCrumple] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");
  const [forgot, setForgot] = useState(false);
  // צילום הנייר והמעטפה נטענים רק כשמתקרבים אליהם
  const [near, setNear] = useState(false);
  const unwrap = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);
  // הזרקור: החבילה שעפה לקדמת המסך לפני שבוחרים
  const [spot, setSpot] = useState<{ slug: MoodSlug; btn: HTMLButtonElement; back?: HTMLElement } | null>(null);
  const lenis = useLenis();
  const current = MOODS.find((m) => m.slug === mood) ?? null;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "1600px 0px" });
    if (unwrap.current) io.observe(unwrap.current);
    return () => io.disconnect();
  }, []);
  // הלוח קצר לפני הפתיחה ומתארך אחריה, ולכן נקודות הגלילה של האזורים שמתחתיו מחושבות מחדש
  useEffect(() => { ScrollTrigger.refresh(); }, [opened, mood]);

  const go = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      // המרחק מההדר מגיע מ-scroll-padding-top ומ-scroll-margin-top, גם ב-Lenis וגם בדפדפן
      // ב"פחות תנועה" Lenis כבוי ומחזיק מיקום ישן, ולכן גוללים עם הדפדפן
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) el.scrollIntoView({ behavior: "auto", block: "start" });
      else if (lenis) lenis.scrollTo(el, { force: true });
      else el.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [lenis]
  );

  const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /** אחרי הקריעה: גוללים בעדינות עד ששם מצב הרוח יושב מתחת להדר והמעטפה החתומה במסך, ורק אז היא נפתחת */
  const revealEnvelope = useCallback(() => {
    const title = document.getElementById("date-title");
    if (!title) { setPlay(true); return; }
    const y = window.scrollY + title.getBoundingClientRect().top - 80;
    if (reduced()) { window.scrollTo({ top: y, behavior: "instant" }); setPlay(true); return; }
    let done = false;
    const start = () => { if (!done) { done = true; setPlay(true); } };
    if (Math.abs(y - window.scrollY) < 24) { start(); return; }
    if (lenis) lenis.scrollTo(y, { duration: 0.9, onComplete: start });
    else window.scrollTo({ top: y, behavior: "smooth" });
    window.setTimeout(start, 1100);
  }, [lenis]);

  /** "לנסות מצב רוח אחר": הכרטיס מתקמט לכדור נייר, ואז חוזרים לשולחן */
  const tryAnother = useCallback(() => {
    const slug = mood;
    // הבחירה מתאפסת, כדי שכל החבילות יחזרו לצבע מלא. הפוקוס חוזר לחבילה שממנה באנו
    const back = () => {
      setCrumple(false); setOpened(false); setPlay(false); setSaveMsg(""); setDate({ mood: null });
      requestAnimationFrame(() => {
        document.querySelector<HTMLElement>(`.mood-parcel[data-slug="${slug}"]`)?.focus({ preventScroll: true });
        go("moods");
      });
    };
    if (reduced()) { back(); return; }
    // הכדור מתקמט במרכז החלק שרואים, ולא במרכז הכרטיס (שגבוה מהמסך)
    const r = card.current?.getBoundingClientRect();
    if (r) card.current!.style.setProperty("--cy", `${Math.round(Math.min(r.height, Math.max(0, window.innerHeight / 2 - r.top)))}px`);
    setCrumple(true);
    window.setTimeout(back, 560);
  }, [go, mood]);

  const pick = (slug: MoodSlug) => {
    setMood(slug);
    setOpened(false);
    setPlay(false);
    setSaveMsg("");
    document.getElementById("heat-title")?.focus({ preventScroll: true });
    go("heat-head");
  };
  /** חזרה לדייט שנשמר: ישר לרמזים, בלי לקרוע שוב */
  const resume = () => {
    if (!saved) return;
    setDate({ mood: saved.mood, heat: saved.heat, lang: saved.lang });
    setOpened(true);
    setPlay(false);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      document.getElementById("date-title")?.focus({ preventScroll: true });
      revealEnvelope();
    }));
  };
  const openSpot = (slug: MoodSlug, back?: HTMLElement) => {
    const btn = document.querySelector<HTMLButtonElement>(`.mood-parcel[data-slug="${slug}"]`);
    if (btn) setSpot({ slug, btn, back });
    else pick(slug);
  };
  const closeSpot = () => {
    const to = spot?.back ?? spot?.btn; // הפוקוס חוזר לכפתור שנלחץ, גם כשהחבילה עפה מהשולחן
    setSpot(null);
    to?.focus({ preventScroll: true });
  };
  /** החבילה המסתורית: רועדת רגע, ואז ממנה עצמה עפה לקדמת המסך החבילה של מצב רוח אקראי */
  const surprise = (e?: React.MouseEvent<HTMLButtonElement>) => {
    const pool = MOODS.filter((m) => m.slug !== mood);
    const slug = pool[Math.floor(Math.random() * pool.length)].slug;
    const btn = e?.currentTarget;
    // "הפתיעו אותי" שעל נייר העטיפה הוא קישור בלי תמונת חבילה: משם החבילה עפה מהשולחן
    if (!btn?.querySelector(".ph")) return openSpot(slug, btn);
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    btn.classList.add("is-drawing");
    window.setTimeout(() => { btn.classList.remove("is-drawing"); setSpot({ slug, btn }); }, calm ? 0 : 480);
  };
  // קישור מהפוטר או מהציטוט של נועה: גוללים לשולחן, וכשהגלילה נעצרת החבילה המבוקשת נפתחת
  const openSpotRef = useRef(openSpot);
  useEffect(() => { openSpotRef.current = openSpot; });
  useEffect(() => {
    if (!wanted) return;
    let last = -1, still = 0, ticks = 0;
    const start = window.setTimeout(() => go("moods"), 60);
    const t = window.setInterval(() => {
      const y = Math.round(window.scrollY);
      still = y === last ? still + 1 : 0;
      last = y;
      if (++ticks < 5 || (still < 2 && ticks < 50)) return;
      // במעבר מעמוד אחר Next מאפס את הגלילה באמצע הדרך: אם לא הגענו לשולחן, גוללים שוב
      const off = Math.abs((document.getElementById("moods")?.getBoundingClientRect().top ?? 80) - 80);
      if (off > 120 && ticks < 50) { still = 0; go("moods"); return; }
      clearInterval(t);
      setDate({ spot: null });
      openSpotRef.current(wanted);
    }, 100);
    return () => { clearTimeout(start); clearInterval(t); };
  }, [wanted, go]);
  const forget = () => {
    forgetSaved();
    setForgot(true);
    document.querySelector<HTMLElement>(".mood-parcel")?.focus({ preventScroll: true });
  };
  const save = () => { setForgot(false); setSaveMsg(saveDate({ mood, heat, lang: currentDate(date).lang }) ? "שמרנו. בכניסה הבאה מאותו מכשיר, הדייט יחכה לך מעל שולחן מצבי הרוח." : "הדפדפן חוסם שמירה, אז לא הצלחנו לשמור."); };
  const savedMood = MOODS.find((m) => m.slug === saved?.mood);
  const savedHeat = HEATS.find((h) => h.id === saved?.heat);

  const heatName = HEATS.find((h) => h.id === heat)?.name;

  return (
    <>
      {/* ===== 4 · בחירת מצב רוח ===== */}
      <Reveal as="section" className="section moods" id="moods-area">
        <div className="wrap">
          <div className="head center">
            <span className="tiny eyebrow" data-reveal>בחירת מצב רוח</span>
            <h2 className="huge" data-reveal data-layout-ok="ריווח שורות צפוף בכוונה (0.88). תיבות הגופן חופפות בכמה פיקסלים, אבל הדיו לא נוגע"><span className="ln">לא לפי הכריכה.</span> <span className="ln">לפי הלב.</span></h2>
            <p className="lead muted" data-reveal>שש עטיפות, ומאחורי כל אחת רומן שמתאים לרגש הזה. לחצי על ספר כדי לפתוח אותו.</p>
          </div>
          {/* כאן נוחתים הכפתורים "בחרי מצב רוח": צמוד לשולחן, כדי ששורת החבילות הראשונה תהיה על המסך */}
          <span id="moods" className="moods-anchor" />
          <p className="sr" role="status" data-layout-ok="הודעה לקוראי מסך בלבד, מוסתרת">{forgot ? "הדייט השמור נמחק" : ""}</p>
          {savedMood && !opened && (
            <div className="saved-date" style={{ ["--m" as string]: savedMood.color }}>
              <p><b>הדייט ששמרת:</b> {savedMood.name}{savedHeat && ` · ${savedHeat.name}`}</p>
              <button type="button" className="btn sm" onClick={resume}>להמשיך לדייט</button>
              <button type="button" className="link" onClick={forget}>למחוק את הדייט השמור</button>
            </div>
          )}
          <div className="table-band" data-layout-ok="נפתח מחלון בגודל צילום ההירו לרוחב מלא בגלילה">
          <BandOpen />
          <TearEdge side="top" seed={31} />
          <ul className="mood-table">
            {MOODS.map((m, i) => (
              <li key={m.slug} data-reveal style={{ ["--tilt" as string]: `${TILT[i]}deg` }}>
                <button type="button" className="mood-parcel" aria-pressed={mood === m.slug} aria-haspopup="dialog" data-slug={m.slug} style={{ ["--m" as string]: m.color }} onClick={() => openSpot(m.slug)}>
                  <span className="lift-shadow" aria-hidden="true" />
                  <span className="ph">
                    <Image src={asset(m.img)} alt={m.alt} fill sizes="(min-width: 900px) 30vw, 46vw" />
                  </span>
                  <span className="label">
                    <span className="name">{m.name}</span>
                    <span className="line">{m.line}</span>
                  </span>
                </button>
              </li>
            ))}
            <li className="mystery" data-reveal style={{ ["--tilt" as string]: "-2deg" }}>
              <button type="button" className="mood-parcel mystery-parcel" aria-haspopup="dialog" aria-describedby="mystery-line" style={{ ["--m" as string]: "var(--cocoa)" }} onClick={surprise}>
                <span className="lift-shadow" aria-hidden="true" />
                <span className="ph">
                  <Image src={asset("/img/mood-mystery-cut.webp")} alt="חבילה עטופה עם חותמת שעווה שעליה סימן שאלה" fill sizes="(min-width: 900px) 30vw, 46vw" />
                </span>
                <span className="label">
                  <span className="name">הפתיעו אותי</span>
                  <span className="line" id="mystery-line">מצב רוח אקראי, למי שלא מצליחה להחליט</span>
                </span>
              </button>
            </li>
          </ul>
          <TearEdge side="bottom" seed={43} />
          </div>
          {spot && (() => {
            const i = MOODS.findIndex((m) => m.slug === spot.slug);
            return (
              <MoodSpotlight
                key={spot.slug}
                mood={MOODS[i]}
                tilt={TILT[i]}
                origin={spot.btn.querySelector<HTMLElement>(".ph")!}
                onChoose={() => { setSpot(null); /* הזרקור עוצר את הגלילה החלקה: מפעילים אותה מחדש לפני שגוללים לרמת החום */ document.documentElement.style.overflow = ""; lenis?.start(); window.setTimeout(() => pick(MOODS[i].slug), 60); }}
                onClose={closeSpot}
              />
            );
          })()}
          <div className="side-quote">
            <figure data-reveal>
              <blockquote>„לא ידעתי מה בא לי עד שראיתי את &apos;לב שבור&apos;. ואז ידעתי.&quot;</blockquote>
              <figcaption className="tiny muted">ליאת, 31</figcaption>
            </figure>
          </div>
        </div>
      </Reveal>

      {/* ===== 5 · רמת חום ===== */}
      <section className="heat" id="heat" aria-labelledby="heat-title">
        <TearEdge side="top" seed={11} />
        <div className="wrap">
          <div className="head center" id="heat-head">
            <span className="tiny eyebrow">{current ? `בחרת: ${current.name}` : "רמת חום"}</span>
            <h2 className="title" id="heat-title" tabIndex={-1}>כמה חם את רוצה את זה?</h2>
            <p className="muted">לא חובה, אבל אנחנו יודעות שאת שואלת.</p>
          </div>
          <div className="seals" role="group" aria-label="רמת חום">
            <span className="seals-twine" aria-hidden="true" />
            {HEATS.map((h, i) => (
              <button key={h.id} type="button" className="heat-seal" aria-pressed={heat === h.id} style={{ ["--seal" as string]: HEAT_TONES[i] }} onClick={() => setHeat(heat === h.id ? null : h.id)}>
                <svg viewBox="0 0 120 120" aria-hidden="true">
                  <use href="#seal-shape" fill="var(--seal)" />
                  <circle cx="60" cy="60" r="38" fill="none" stroke="var(--paper)" strokeWidth="1.5" opacity=".8" />
                  <text x="60" y="70" textAnchor="middle" fontSize="28" fill={h.id === "sweet" ? "var(--cocoa)" : "var(--paper)"}>{"♥".repeat(h.flames)}</text>
                </svg>
                <span className="hand">{h.name}</span>
              </button>
            ))}
          </div>
          <p className="heat-desc" aria-live="polite">{HEATS.find((h) => h.id === heat)?.desc ?? "\u00a0"}</p>
          <div className="heat-lang">
            <span id="heat-lang">באיזו שפה הספר?</span>
            <LangPicker labelledBy="heat-lang" />
          </div>
          <div className="heat-actions">
            <button type="button" className="btn" onClick={() => go("stage")}>לפתוח את העטיפה</button>
            <button type="button" className="link" onClick={() => { setHeat(null); go("stage"); }}>לדלג, בלי רמת חום</button>
          </div>
        </div>
        <TearEdge side="bottom" seed={23} />
      </section>

      {/* ===== 6 · פתיחת העטיפה ===== */}
      <section ref={unwrap} className={`unwrap ${near ? "is-near" : ""}`} id="unwrap" aria-labelledby="date-title">
        <div className="wrap">
          <div id="stage" className={`stage ${opened ? "" : "is-closed"}`}>
            <div ref={card} className={`reveal-card ${opened && play ? "is-open" : ""} ${crumple ? "is-crumpling" : ""}`} style={{ ["--m" as string]: current?.color ?? "var(--rose)" }} inert={!opened} aria-hidden={!opened}>
              <div className="head">
                <span className="tiny eyebrow">שלושה רמזים. השם יישאר סוד עד שתקרעי את הנייר האמיתי.</span>
                <h2 className="date-title" id="date-title" tabIndex={-1}>
                  <span className="tiny">הדייט שלך{heatName ? ` · ${heatName}` : ""}</span>
                  <span className="mood-big">{current?.name ?? "…"}</span>
                </h2>
              </div>
              {/* מעטפת הרמזים: אחרי הקריעה הדש נפתח, החותמת נשברת, ושלושת הפתקים קופצים מתוכה למקומם */}
              <div className="clue-zone">
              <div className="env" aria-hidden="true">
                <span className="env-back" />
                <span className="env-flap" />
                <span className="env-front" />
                <svg className="env-seal" viewBox="0 0 120 120" style={{ ["--seal" as string]: current?.color }}>
                  <use href="#seal-blank" />
                </svg>
              </div>
              <ol className="clues">
                {(current?.clues ?? ["", "", ""]).map((c, i) => (
                  <li className="clue" key={i}>
                    <svg className="pin" viewBox="0 0 120 120" aria-hidden="true" style={{ ["--seal" as string]: current?.color }}>
                      <use href="#seal-blank" />
                    </svg>
                    <span className="tiny muted">רמז {i + 1} מתוך 3</span>
                    <p className="hand ink">{c}</p>
                  </li>
                ))}
              </ol>
              </div>
              <div className="note">
                <svg className="pin" viewBox="0 0 120 120" aria-hidden="true" style={{ ["--seal" as string]: current?.color }}>
                  <use href="#seal-blank" />
                </svg>
                <span className="tiny muted">דייט ראשון · למה בחרנו בו בשבילך</span>
                <p className="hand ink">{current?.note}</p>
              </div>
              <div className="reveal-actions">
                <OrderButton plan="self">להזמין את הדייט הזה · ₪89</OrderButton>
                <button type="button" className="link" onClick={tryAnother}>לנסות מצב רוח אחר</button>
                <button type="button" className="link" onClick={save}>לשמור לאחר כך</button>
                <p className="saved" aria-live="polite">{saveMsg}</p>
              </div>
            </div>
            {!opened && (
              <Paper
                key={mood ?? "none"}
                color={current?.color}
                moodName={current?.name}
                disabled={!current}
                onOpen={() => {
                  setOpened(true);
                  setPlay(false);
                  requestAnimationFrame(() => {
                    document.getElementById("date-title")?.focus({ preventScroll: true });
                    revealEnvelope();
                  });
                }}
                onChoose={() => go("moods")}
                onSurprise={surprise}
              />
            )}
          </div>
        </div>
      </section>
    </>
  );
}

type PaperProps = {
  color?: string;
  moodName?: string;
  disabled: boolean;
  onOpen: () => void;
  onChoose: () => void;
  onSurprise: () => void;
};

/** נייר הקראפט. גרירה אופקית קורעת אותו מהצד שבו התחלת. מעל 40% הוא נקרע עד הסוף. */
function Paper({ color, moodName, disabled, onOpen, onChoose, onSurprise }: PaperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const fibers = useRef<SVGPolylineElement>(null);
  const drag = useRef<{ x: number; dir: 1 | -1 | 0; p: number } | null>(null);
  const prog = useRef({ p: 0, dir: -1 as 1 | -1 });
  const anim = useRef(0);
  const tearing = useRef(false); // הנייר כבר נקרע לבד עד הסוף: לחיצה נוספת לא עוצרת אותו
  // קצה קרוע קבוע: 25 נקודות לאורך הגובה
  const jag = useMemo(() => {
    let s = 41;
    const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    return Array.from({ length: 25 }, () => (r() - 0.5) * 24);
  }, []);

  const paint = useCallback(
    (p: number, dir: 1 | -1) => {
      const el = ref.current;
      if (!el) return;
      const { width: W, height: H } = el.getBoundingClientRect();
      if (p <= 0) {
        el.style.clipPath = "";
        if (fibers.current) fibers.current.setAttribute("points", "");
        return;
      }
      // dir -1: הקריעה מתחילה מימין (גרירה שמאלה). הקצה זז מ-W אל 0
      const edge = dir === -1 ? W * (1 - p) : W * p;
      const pts = jag.map((o, i) => [Math.max(-16, Math.min(W + 16, edge + o * (0.4 + p))), (H * i) / (jag.length - 1)]);
      const poly =
        dir === -1
          ? [`0 0`, ...pts.map(([x, y]) => `${x}px ${y}px`), `0 ${H}px`]
          : [`${W}px 0`, ...pts.map(([x, y]) => `${x}px ${y}px`), `${W}px ${H}px`];
      el.style.clipPath = `polygon(${poly.join(",")})`;
      if (fibers.current) fibers.current.setAttribute("points", pts.map(([x, y]) => `${x},${y}`).join(" "));
      fibers.current?.parentElement?.setAttribute("viewBox", `0 0 ${W} ${H}`);
    },
    [jag]
  );

  const animateTo = useCallback(
    (target: number, dir: 1 | -1, then?: () => void) => {
      if (tearing.current) return;
      tearing.current = target === 1;
      cancelAnimationFrame(anim.current);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const from = prog.current.p;
      const t0 = performance.now();
      const dur = reduce ? 0 : 640;
      const step = (now: number) => {
        const t = dur ? Math.min(1, Math.max(0, now - t0) / dur) : 1;
        const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        const p = from + (target - from) * e;
        prog.current = { p, dir };
        paint(p, dir);
        if (t < 1) anim.current = requestAnimationFrame(step);
        else then?.();
      };
      anim.current = requestAnimationFrame(step);
    },
    [paint]
  );

  useEffect(() => () => { cancelAnimationFrame(anim.current); tearing.current = false; }, []);

  const onDown = (e: React.PointerEvent) => {
    if (disabled || tearing.current) return;
    if ((e.target as HTMLElement).closest("button")) return;
    cancelAnimationFrame(anim.current);
    drag.current = { x: e.clientX, dir: 0, p: prog.current.p };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    const el = ref.current;
    if (!d || !el) return;
    const dx = e.clientX - d.x;
    if (!d.dir && Math.abs(dx) > 4) d.dir = dx < 0 ? -1 : 1;
    if (!d.dir) return;
    const W = el.getBoundingClientRect().width;
    const p = Math.min(1, Math.max(0, d.p + (Math.abs(dx) / (W * 0.8))));
    prog.current = { p, dir: d.dir };
    paint(p, d.dir);
  };
  const onUp = () => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    const { p, dir } = prog.current;
    if (p > 0.4) animateTo(1, dir, onOpen);
    else animateTo(0, dir);
  };

  const openByClick = () => animateTo(1, -1, onOpen);

  return (
    <>
      <div
        ref={ref}
        className="wrapper-paper"
        style={{ ["--m" as string]: color ?? "var(--rose)" }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <span className="twine-h" aria-hidden="true" />
        <span className="twine-v" aria-hidden="true" />
        {!disabled && (
          <svg className="wax" viewBox="0 0 120 120" aria-hidden="true" style={{ ["--seal" as string]: color ?? "var(--rose)" }}>
            <use href="#logo" />
          </svg>
        )}
        {disabled ? (
          <div className="choose-first">
            <p className="sub">קודם בוחרות מצב רוח</p>
            <p className="muted">העטיפה מחכה. מאחוריה שלושה רמזים בכתב יד.</p>
            <div className="reveal-actions" style={{ justifyContent: "center" }}>
              <button type="button" className="btn" onClick={onChoose}>בחרי מצב רוח</button>
              <button type="button" className="link" onClick={onSurprise}>הפתיעו אותי</button>
            </div>
          </div>
        ) : (
          <>
            <div className="label">
              <span className="tiny muted">חבילה עטופה ביד</span>
              <span className="sub">{moodName}</span>
            </div>
            <div className="hint">
              <p className="hand">
                <span className="arrow" style={{ display: "inline-block" }} aria-hidden="true">←</span>
                <span className="h-fine">גררי את הנייר כדי לקרוע</span>
                <span className="h-touch">החליקי באצבע על הנייר</span>
              </p>
              <button type="button" className="btn ghost sm" onClick={openByClick}>לפתוח בלחיצה</button>
            </div>
          </>
        )}
      </div>
      <svg className="fibers" aria-hidden="true">
        <polyline ref={fibers} fill="none" stroke="#FBF7F1" strokeWidth="4" strokeLinejoin="round" strokeDasharray="12 4 4 4" />
      </svg>
    </>
  );
}
