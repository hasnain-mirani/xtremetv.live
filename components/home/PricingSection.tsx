"use client";

import * as React from "react";
import { motion, type Transition } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Check } from "lucide-react";

/** Typed cubic-bezier to avoid Framer TS errors */
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const t = (delay = 0): Transition => ({ duration: 0.55, delay, ease: EASE });

type Plan = {
  id: string;
  label: string;
  price: string;        // display price, e.g. "$9.99"
  subline?: string;     // small line under price
  features: string[];
  best?: boolean;       // highlight card
  checkoutPlan?: "monthly" | "yearly"; // hook for your /api/stripe/checkout
};

const MONTHLY: Plan[] = [
  {
    id: "m1",
    label: "1 Month",
    price: "$14.99",
    subline: "7-day trial, then monthly",
    features: ["Live TV + VOD", "HD/4K ready", "One device", "Cancel anytime"],
    checkoutPlan: "monthly",
  },
  {
    id: "m3",
    label: "3 Months",
    price: "$34.99",
    features: ["All monthly features", "Save vs 1-month"],
  },
  {
    id: "m6",
    label: "6 Months",
    price: "$59.99",
    features: ["2 devices", "Priority support"],
  },
  {
    id: "m12",
    label: "12 Months",
    price: "$99.99",
    subline: "Best Value",
    features: ["Everything included", "Biggest savings", "2 devices"],
    best: true,
    checkoutPlan: "yearly",
  },
];

const ALT_GROUPS: Record<string, Plan[]> = {
  "12": [MONTHLY[3], MONTHLY[0], MONTHLY[1]],          // reorder example
  "6": [MONTHLY[2], MONTHLY[0], MONTHLY[1]],
  "3": [MONTHLY[1], MONTHLY[0], MONTHLY[2]],
  "1": [MONTHLY[0], MONTHLY[1], MONTHLY[2]],
};

export default function PricingSection() {
  const [tab, setTab] = React.useState<keyof typeof ALT_GROUPS | "monthly">("monthly");
  const visiblePlans = tab === "monthly" ? MONTHLY : ALT_GROUPS[tab];

  const handleCheckout = async (plan?: "monthly" | "yearly") => {
    try {
      if (!plan) return;
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
      else alert(data.error || "Unable to start checkout");
    } catch (e) {
      alert("Checkout failed");
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="mx-auto mb-8 max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0, transition: t(0.05) }}
          viewport={{ once: true, amount: 0.6 }}
        >
          <Badge variant="secondary" className="mb-3 rounded-full px-3 py-1">
            Affordable Pricing
          </Badge>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Pick a plan. Start your 7-day trial.
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Change or cancel anytime from your account. Full access to live channels and VOD.
          </p>
        </motion.div>
      </div>

      {/* Billing options / durations */}
      <div className="mb-8 flex justify-center">
        <Tabs value={tab} onValueChange={(v) => setTab(v as any)} className="w-full max-w-xl">
          <TabsList className="grid grid-cols-5 rounded-2xl">
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
            <TabsTrigger value="12">12 Months</TabsTrigger>
            <TabsTrigger value="6">6 Months</TabsTrigger>
            <TabsTrigger value="3">3 Months</TabsTrigger>
            <TabsTrigger value="1">1 Month</TabsTrigger>
          </TabsList>
          {/* we render cards outside so we only need TabsList controls here */}
          <TabsContent value={tab as string} />
        </Tabs>
      </div>

      {/* Animated cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {visiblePlans.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1, transition: t(0.05 + i * 0.04) }}
            viewport={{ once: true, amount: 0.5 }}
            whileHover={{ y: -3, transition: { duration: 0.25, ease: EASE } }}
          >
            <Card
              className={`h-full rounded-3xl border ${
                p.best ? "border-indigo-500/40 shadow-xl ring-1 ring-indigo-500/20" : ""
              }`}
            >
              <CardHeader className="space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">{p.label}</h3>
                  {p.best && <Badge className="rounded-full">Best Value</Badge>}
                </div>
                <div className="text-3xl font-extrabold">{p.price}</div>
                {p.subline && (
                  <div className="text-xs text-muted-foreground">{p.subline}</div>
                )}
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm">
                  {p.features.map((f, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 text-indigo-500" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  size="lg"
                  className="mt-4 w-full rounded-xl"
                  onClick={() => handleCheckout(p.checkoutPlan)}
                  aria-label={`Start trial for ${p.label}`}
                >
                  Start 7-Day Free Trial
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* soft background accents */}
      <div className="pointer-events-none relative -z-10">
        <span className="absolute -bottom-16 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/15 to-cyan-500/15 blur-3xl" />
      </div>
    </section>
  );
}
