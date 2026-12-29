"use client";
import Link from "next/link";
import type { MoodSlug } from "@/lib/content";
import { setDate } from "@/lib/date-store";

/** קישור שפותח את החבילה של מצב רוח מסוים. בדף הבית Experience גולל בעצמו, ומעמוד אחר עוברים אליו קודם */
export default function MoodLink({ slug, className, children }: { slug: MoodSlug; className?: string; children: React.ReactNode }) {
  return (
    <Link className={className} href="/#moods" onClick={(e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (document.getElementById("moods")) e.preventDefault();
      setDate({ spot: slug });
    }}>
      {children}
    </Link>
  );
}
