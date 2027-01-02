import DemoPage from "@/components/DemoPage";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta("privacy", "פרטיות", "מה אתר ההדגמה עטופה שומר, ומה לא.");

export default function Page() {
  return (
    <DemoPage eyebrow="פרטיות" title="לא אוספות עלייך כלום" lead="עטופה הוא אתר הדגמה של מותג בדיוני. אין בו טפסים, הרשמה, קוקיז או כלי מדידה.">
      <h2>מה נשמר במכשיר שלך</h2>
      <p>רק אם לחצת על &quot;לשמור לאחר כך&quot;: מצב הרוח, רמת החום ושפת הספר שבחרת. אם משנים אחר כך את רמת החום או את השפה, השמירה מתעדכנת לבד. הפרטים נשמרים בדפדפן שלך ולא נשלחים אלינו. אפשר למחוק אותם בלחיצה על &quot;למחוק את הדייט השמור&quot; מעל שולחן מצבי הרוח (הוא מופיע בכניסה הבאה, או אחרי לחיצה על &quot;לנסות מצב רוח אחר&quot;), או דרך הגדרות הדפדפן.</p>
      <p>בחירה שלא שמרת מופיעה בסל ובסיכום ההזמנה רק עד שסוגרים את הדף או מרעננים אותו.</p>
      <h2>האירוח</h2>
      <p>האתר מאוחסן בשתי כתובות: אחת ב-GitHub Pages ואחת ב-Cloudflare Pages. GitHub רושמת ושומרת את כתובת ה-IP של מי שמבקרת באתר, לצורכי אבטחה, לפי <a className="link" href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">הצהרת הפרטיות שלה (באנגלית, נפתח בלשונית חדשה)</a>. היא שומרת מידע בכמה מדינות, גם בארצות הברית.</p>
      <p>בכתובת של Cloudflare, החברה מעבדת את כתובת ה-IP של מי שמבקרת באתר כדי להציג אותו ולאבטח אותו, לפי <a className="link" href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">מדיניות הפרטיות שלה (באנגלית, נפתח בלשונית חדשה)</a>. גם היא פועלת בכמה מדינות, וגם בארצות הברית.</p>
      <h2>יצירת קשר</h2>
      <p>שאלות על פרטיות: <bdi dir="ltr">pratiyut@atufa.example</bdi>. זו כתובת לדוגמה, כמו המותג, והודעות אליה לא מגיעות לאף אחת.</p>
      <p className="doc-demo">עודכן בינואר 2027.</p>
    </DemoPage>
  );
}
