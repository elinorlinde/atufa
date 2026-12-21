/**
 * כתובת האתר ונתיב הבסיס.
 * מקומית: הכל מהשורש. ב-GitHub Pages האתר יושב תחת /<שם-הריפו>, וההעלאה האוטומטית
 * (.github/workflows/pages.yml) ממלאת את שני המשתנים לבד.
 */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://atufa.example";
/** נתיב לקובץ מתוך public, עם נתיב הבסיס */
export const asset = (p: string) => `${BASE}${p}`;
