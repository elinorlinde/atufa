"use client";
import { openOrder, type PlanId } from "@/lib/date-store";
import { MiniSeal } from "./Cta";

/** כפתור הזמנה: פותח את סיכום ההזמנה (OrderSummary) */
export default function OrderButton({ plan, children }: { plan: PlanId; children: React.ReactNode }) {
  return (
    <button type="button" className="btn" aria-haspopup="dialog" onClick={() => openOrder(plan)}>
      <MiniSeal />
      {children}
    </button>
  );
}
