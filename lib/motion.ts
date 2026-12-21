export const ease = {
  out: [0.22, 1, 0.36, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
};
export const easeGsap = { out: "expo.out", inOut: "power3.inOut" } as const;
export const dur = { fast: 0.35, base: 0.9, slow: 1.3 } as const;
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const DESKTOP = "(min-width: 768px)";
