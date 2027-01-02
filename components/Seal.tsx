// חותמת השעווה של עטופה (שכבה 1 במערכת העיצוב). ה-sprite נטען פעם אחת ב-layout.
export function SealSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <path
          id="seal-shape"
          d="M108.4 66.5 Q108.8 73.1 105.6 78.8 Q102.4 84.5 99.4 90.5 Q96.4 96.4 90.3 99.2 Q84.2 102.0 78.6 105.1 Q72.9 108.3 66.5 110.1 Q60.0 112.0 53.7 109.7 Q47.3 107.3 41.0 105.5 Q34.8 103.7 30.4 98.8 Q26.1 93.9 20.9 89.7 Q15.8 85.5 14.0 79.2 Q12.2 72.8 11.1 66.4 Q10.0 60.0 9.9 53.3 Q9.8 46.5 13.9 41.1 Q18.0 35.8 21.3 30.2 Q24.6 24.6 29.6 20.2 Q34.5 15.8 41.0 14.7 Q47.6 13.6 53.8 11.6 Q60.0 9.5 66.4 10.8 Q72.8 12.2 79.3 13.8 Q85.8 15.4 90.0 20.6 Q94.3 25.7 98.8 30.4 Q103.3 35.0 105.3 41.2 Q107.3 47.3 107.7 53.7 Q108.0 60.0 108.4 66.5 Z"
        />
        <symbol id="logo" viewBox="0 0 120 120">
          <use href="#seal-shape" fill="var(--seal, #A8505F)" />
          <circle cx="60" cy="60" r="38" fill="none" stroke="var(--seal-ink, #F4EDE3)" strokeWidth="1.5" />
          <text x="60" y="70" textAnchor="middle" fontFamily="var(--font-bellefair), serif" fontSize="30" fill="var(--seal-ink, #F4EDE3)">
            עטופה
          </text>
        </symbol>
        <symbol id="seal-blank" viewBox="0 0 120 120">
          <use href="#seal-shape" fill="var(--seal, #A8505F)" />
          <circle cx="60" cy="60" r="38" fill="none" stroke="var(--seal-ink, #F4EDE3)" strokeWidth="1.5" />
          <text x="60" y="73" textAnchor="middle" fontFamily="var(--font-bellefair), serif" fontSize="40" fill="var(--seal-ink, #F4EDE3)">
            ע
          </text>
        </symbol>
      </defs>
    </svg>
  );
}

type SealProps = { kind?: "logo" | "blank"; className?: string; style?: React.CSSProperties; label?: string };
export function Seal({ kind = "logo", className, style, label }: SealProps) {
  return (
    <svg viewBox="0 0 120 120" className={className} style={style} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <use href={kind === "logo" ? "#logo" : "#seal-blank"} />
    </svg>
  );
}

/**
 * הטקסט סביב החותמת, אות אחר אות. ספארי הופך את סדר האותיות והמילים בעברית על textPath,
 * ולכן כל אות מקבלת זווית משלה, נגד כיוון השעון. הספרות מסודרות הפוך כדי שהשנה תיקרא משמאל לימין.
 */
const RING_WORDS = ["דייט עיוור עם ספר", " · מאז ", "6202", " · עטופה ביד · "];
// רוחב כל אות ב-Heebo 700, ביחס לגודל הגופן
const ADVANCE: Record<string, number> = { "0": .57, "2": .57, "6": .57, " ": .25, "·": .3, א: .67, ב: .54, ד: .56, ה: .62, ו: .32, ז: .39, ט: .64, י: .34, ם: .66, מ: .66, ס: .65, ע: .62, פ: .66, ר: .5 };
const RING = (() => {
  const size = 13, r = 62;
  const chars = [...RING_WORDS.join("")];
  const width = (c: string) => (ADVANCE[c] ?? .6) * size;
  const gap = (2 * Math.PI * r - chars.reduce((n, c) => n + width(c), 0)) / chars.length; // הרווח מתחלק שווה, בלי תפר
  const lead = [...RING_WORDS[0]].reduce((n, c) => n + width(c) + gap, 0) / 2; // "דייט עיוור עם ספר" במרכז למעלה
  let at = -lead;
  return chars.map((c) => {
    const w = width(c) + gap;
    const angle = -((at + w / 2) / r) * (180 / Math.PI);
    at += w;
    return { c, angle: angle.toFixed(2) };
  }).filter((l) => l.c !== " ");
})();

/** חותמת עגולה עם טקסט מסביב: "עטופה ביד". אלמנט סוגר ומיתוג באותו רגע (craft §2). */
export function RoundStamp({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 160" aria-hidden="true">
      <circle cx="80" cy="80" r="76" fill="var(--paper)" stroke="var(--rose)" strokeWidth="2" />
      <g className="spin" fontFamily="var(--font-heebo)" fontWeight="700" fontSize="13" textAnchor="middle" fill="var(--rose)">
        {RING.map((l, i) => <text key={i} x="80" y="18" transform={`rotate(${l.angle} 80 80)`}>{l.c}</text>)}
      </g>
      <circle cx="80" cy="80" r="48" fill="none" stroke="var(--rose)" strokeWidth="1" strokeDasharray="2 4" />
      <use href="#logo" x="44" y="44" width="72" height="72" />
    </svg>
  );
}

/** קצה נייר קרוע: נקודות קבועות (seed), כדי שהשרת והדפדפן יציירו אותו דבר. */
export function TearEdge({ side = "top", seed = 7 }: { side?: "top" | "bottom"; seed?: number }) {
  let s = seed;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const pts: string[] = ["0,28"];
  for (let x = 0; x <= 1200; x += 24) pts.push(`${x},${(4 + rnd() * 20).toFixed(1)}`);
  pts.push("1200,28");
  // הקרע הוא מסכה, כדי שהקצה יהיה מאותו נייר עם סיבים כמו האזור שלידו
  const mask = encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 28" preserveAspectRatio="none"><polygon points="${pts.join(" ")}"/></svg>`);
  return (
    <div className={`tear-edge edge-${side}`} style={{ ["--tear" as string]: `url("data:image/svg+xml,${mask}")` }} aria-hidden="true" />
  );
}
