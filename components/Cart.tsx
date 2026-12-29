"use client";
import Link from "next/link";
import { useEffect } from "react";
import { MOODS } from "@/lib/content";
import { currentDate, loadSaved, openOrder, useDate } from "@/lib/date-store";

/** הסל בהדר: ריק מוביל לדרכי ההזמנה, ועם דייט מציג את מצב הרוח ופותח את הסיכום */
export default function Cart() {
  useEffect(loadSaved, []);
  const slug = currentDate(useDate()).mood;
  const mood = MOODS.find((m) => m.slug === slug);
  if (!mood) return <Link className="cart" href="/#order" aria-label="סל (0), אין פריטים">סל (0)</Link>;
  return (
    <button type="button" className="cart has-date" aria-haspopup="dialog" aria-label={`הדייט שלך (1): ${mood.name}. לסיכום ההזמנה`} style={{ ["--seal" as string]: mood.color }} onClick={() => openOrder()}>
      <svg viewBox="0 0 120 120" aria-hidden="true"><use href="#seal-shape" fill="var(--seal)" /></svg>
      <span className="cart-name"><span className="cart-pre">הדייט שלך: </span>{mood.name}</span>
      <span>(1)</span>
    </button>
  );
}
