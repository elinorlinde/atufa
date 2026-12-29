import DemoPage from "@/components/DemoPage";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta("social", "עקבו אחרינו", "לעטופה אין עמודים אמיתיים ברשתות. זה אתר הדגמה.");

export default function Page() {
  return (
    <DemoPage eyebrow="עקבו אחרינו" title="עוד אין לנו עמוד" lead="עטופה הוא מותג בדיוני, ולכן אין לו עמודים אמיתיים ברשתות.">
      <h2 id="instagram">אינסטגרם</h2>
      <p>כאן היו מחכות תמונות של חבילות עטופות, רגע לפני שקורעים אותן.</p>
      <h2 id="tiktok">טיקטוק</h2>
      <p>וכאן סרטונים קצרים של הרגע שבו הנייר נקרע.</p>
    </DemoPage>
  );
}
