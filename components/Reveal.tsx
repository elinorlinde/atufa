"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MOTION_OK } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = { children: React.ReactNode; className?: string; as?: "div" | "section"; id?: string };

/** Wraps a section. Anything inside marked data-reveal rises in with a stagger when the section enters. */
export default function Reveal({ children, className, as = "div", id }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const items = ref.current!.querySelectorAll("[data-reveal]");
        if (!items.length) return;
        gsap.from(items, {
          y: 56,
          autoAlpha: 0, // at 0 also visibility:hidden, so a hidden item never blocks clicks
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: ref.current, start: "top 78%", once: true },
        });
      });
    },
    { scope: ref }
  );
  const Tag = as;
  return (
    <Tag ref={ref as React.RefObject<HTMLDivElement>} className={className} id={id}>
      {children}
    </Tag>
  );
}
