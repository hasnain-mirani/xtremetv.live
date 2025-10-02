"use client";
import { useCallback, useState } from "react";
import type { PlanId } from "./types";

export function useCheckout() {
  const [loading, setLoading] = useState<PlanId | null>(null);

  const startTrial = useCallback(async (plan: PlanId) => {
    try {
      setLoading(plan);
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || "Unable to start checkout");
      }
    } finally {
      setLoading(null);
    }
  }, []);

  return { loading, startTrial };
}
