"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const steps = [
  { n: "1", t: "Choose a plan", d: "Pick monthly or yearly. 7-day free trial available." },
  { n: "2", t: "Install app or player", d: "Use our web app or your favorite player." },
  { n: "3", t: "Start watching", d: "Live channels, premium sports and VOD — instantly." },
];

export const Steps: React.FC = () => {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="mx-auto mb-8 max-w-xl text-center">
        <h3 className="text-2xl font-semibold">3 steps and you’re in</h3>
        <p className="mt-2 text-sm text-muted-foreground">No setup headaches. Stream within minutes.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-3">
        {steps.map((s, i) => (
          <motion.div
            key={s.n}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="h-full rounded-2xl">
              <CardContent className="p-6">
                <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-500/10 text-sm font-medium text-indigo-600">{s.n}</div>
                <p className="font-medium">{s.t}</p>
                <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
