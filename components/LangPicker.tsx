"use client";
import { LANGS } from "@/lib/content";
import { currentDate, tweakDate, useDate } from "@/lib/date-store";

/** שפת הספר: עברית או אנגלית. מופיע ליד רמת החום ובסיכום ההזמנה */
export default function LangPicker({ labelledBy }: { labelledBy: string }) {
  const { lang } = currentDate(useDate());
  return (
    <div className="lang-pick" role="group" aria-labelledby={labelledBy}>
      {LANGS.map((l) => (
        <button key={l.id} type="button" aria-pressed={lang === l.id} onClick={() => tweakDate({ lang: l.id })}>{l.name}</button>
      ))}
    </div>
  );
}
