"use client";
import { useSyncExternalStore } from "react";
import { HEATS, LANGS, MOODS, type Heat, type Lang, type MoodSlug } from "./content";

/** הבחירה של המבקרת, משותפת לשולחן, לעטיפה, לסל ולסיכום ההזמנה. saved נשמר גם בדפדפן ("לשמור לאחר כך"). */
export type Choice = { mood: MoodSlug | null; heat: Heat | null; lang: Lang | null };
export type PlanId = "self" | "gift" | "sub";
type State = Choice & {
  saved: Choice | null;
  order: PlanId | null; // הסיכום הפתוח כרגע
  plan: PlanId; // הדרך האחרונה שנבחרה, כדי שהסל יפתח אותה שוב
  spot: MoodSlug | null; // קישור מחוץ לשולחן ביקש לפתוח את הזרקור של מצב הרוח הזה
};

const KEY = "atufa-date";
const EMPTY: State = { mood: null, heat: null, lang: null, saved: null, order: null, plan: "self", spot: null };
let state = EMPTY;
const subs = new Set<() => void>();
const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };

export const setDate = (patch: Partial<State>) => { state = { ...state, ...patch }; subs.forEach((f) => f()); };
export const useDate = () => useSyncExternalStore(subscribe, () => state, () => EMPTY);
export const openOrder = (plan: PlanId = state.plan) => setDate({ order: plan, plan });

/** הדייט שמוצג בסל ובסיכום: מה שנבחר עכשיו, ואם עוד לא נבחר, מה שנשמר. ברירת המחדל לשפה היא עברית */
export const currentDate = (s: State): Choice & { lang: Lang } => {
  const c = s.mood ? s : s.saved ?? s;
  return { mood: c.mood, heat: s.heat ?? c.heat, lang: s.lang ?? c.lang ?? "he" };
};

/** קורא את הדייט השמור. ערך פגום או ישן פשוט נחשב כלא קיים. */
export function loadSaved() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "null");
    const mood = MOODS.find((m) => m.slug === v?.mood)?.slug;
    if (mood) setDate({ saved: { mood, heat: HEATS.find((h) => h.id === v.heat)?.id ?? null, lang: LANGS.find((l) => l.id === v.lang)?.id ?? null } });
  } catch {}
}
/** מחזיר false כשהדפדפן חוסם שמירה, כדי לא להבטיח מה שלא קרה */
export function saveDate(c: Choice) {
  try { localStorage.setItem(KEY, JSON.stringify(c)); } catch { return false; }
  setDate({ saved: c });
  return true;
}
/** שינוי רמת חום או שפה. אם הדייט שעל המסך הוא זה שנשמר, גם השמירה מתעדכנת לבד. דייט אחר שנבחר ועוד לא נשמר לא דורס אותה */
export function tweakDate(patch: Partial<Pick<Choice, "heat" | "lang">>) {
  const { mood, saved } = state;
  setDate(patch);
  if (saved && (!mood || mood === saved.mood)) saveDate({ ...currentDate(state), ...patch });
}
export function forgetSaved() {
  try { localStorage.removeItem(KEY); } catch {}
  setDate({ saved: null });
}
