import { FAQ, MOODS, PLANS } from "@/lib/content";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

/** תקציר למנועי AI. נבנה מאותו תוכן של הדף, כדי שלא יתיישן בנפרד. */
export function GET() {
  const text = `# עטופה · דייט עיוור עם ספר

> אתר הדגמה של מותג בדיוני. המחירים, הציטוטים והמספרים הם דוגמה, ואין כאן מכירה אמיתית.

הרעיון: רומן שנבחר לפי מצב רוח ומגיע עטוף, עם שלושה רמזים ובלי שם הספר.

- [דף הבית](${SITE}/)
- [הסיפור שלנו](${SITE}/about/)
- [תקנון](${SITE}/terms/)

## מצבי רוח
${MOODS.map((m) => `- ${m.name}: ${m.line.replace(/\.$/, "")}. רמז: ${m.clues[0]}`).join("\n")}

## מחירים לדוגמה
${PLANS.map((p) => `- ${p.name}: ${p.price}${p.per ? ` ${p.per}` : ""}. ${p.gets}`).join("\n")}

## שאלות
${FAQ.map((f) => `- ${f.q} ${f.a.replace(/\*$/, "")}`).join("\n")}
`;
  return new Response(text, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
