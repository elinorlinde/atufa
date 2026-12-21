"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MOTION_OK } from "@/lib/motion";
import { STEPS } from "@/lib/content";
import { CtaButton } from "./Cta";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** 3 · איך זה עובד: ארבע תחנות על חוט ורוד שנמתח עם הגלילה. */
export default function HowItWorks() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const root = ref.current!;
      const list = root.querySelector<HTMLElement>(".thread-wrap")!;
      const svg = root.querySelector<SVGSVGElement>(".thread-svg")!;
      const path = svg.querySelector("path")!;

      // החוט עובר דרך הקשרים של התחנות, בגל קטן ביניהם
      const draw = () => {
        const box = list.getBoundingClientRect();
        svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
        const knots = [...root.querySelectorAll<HTMLElement>(".knot")].map((k) => {
          const r = k.getBoundingClientRect();
          return [r.left + r.width / 2 - box.left, r.top + r.height / 2 - box.top];
        });
        if (!knots.length) return;
        let d = `M ${knots[0][0]} ${knots[0][1]}`;
        for (let i = 1; i < knots.length; i++) {
          const [x0, y0] = knots[i - 1];
          const [x1, y1] = knots[i];
          const mx = (x0 + x1) / 2;
          const my = (y0 + y1) / 2;
          const sag = Math.abs(x1 - x0) > Math.abs(y1 - y0) ? 32 : 0;
          const bend = Math.abs(x1 - x0) > Math.abs(y1 - y0) ? 0 : 24;
          d += ` Q ${mx + bend} ${my + sag} ${x1} ${y1}`;
        }
        path.setAttribute("d", d);
        const len = path.getTotalLength();
        path.style.strokeDasharray = `${len}`;
        return len;
      };
      const len = draw() ?? 0;
      path.style.strokeDashoffset = "0";

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(path, { strokeDashoffset: len }, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: list, start: "top 80%", end: "bottom 85%", scrub: true, invalidateOnRefresh: true } });
        // ה-transition של הריחוף (על transform) נלחם ב-GSAP ותוקע את הכרטיסים באמצע. מכבים אותו בזמן הכניסה ומחזירים בסוף
        const steps = root.querySelectorAll<HTMLElement>(".step");
        gsap.set(steps, { transition: "none" });
        gsap.from(steps, { y: 48, autoAlpha: 0, duration: 1, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: list, start: "top 80%", once: true }, onComplete: () => gsap.set(steps, { clearProps: "transition,transform" }) });
      });
      const onResize = () => { draw(); ScrollTrigger.refresh(); };
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    },
    { scope: ref }
  );

  return (
    <section className="section how" id="how" ref={ref} aria-labelledby="how-title">
      <div className="wrap">
        <div className="head">
          <span className="tiny eyebrow">איך זה עובד</span>
          <h2 className="title" id="how-title">מהלב שלך לדלת שלך, תוך 5 ימי עסקים</h2>
        </div>
        <div className="thread-wrap">
        <svg className="thread-svg" aria-hidden="true"><path d="" /></svg>
        <ol className="thread-steps">
          {STEPS.map((s, i) => (
            <li className="step" key={s.t}>
              <span className="knot" aria-hidden="true" />
              <span className="num" aria-hidden="true">{i + 1}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
        </div>
        <div className="how-cta">
          <CtaButton>להתחיל: לבחור מצב רוח</CtaButton>
        </div>
      </div>
    </section>
  );
}
