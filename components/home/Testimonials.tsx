"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const items = [
  { name: "Amir", text: "Flawless for the match — zero buffering. Subscribed yearly." },
  { name: "Selena", text: "UI is so clean. Love the continue watching and fast zapping." },
  { name: "Jake", text: "Finally a reliable IPTV. Support is super responsive." },
];

export const Testimonials: React.FC = () => {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-8 text-center">
        <h3 className="text-2xl font-semibold">Loved by streamers worldwide</h3>
        <p className="mt-1 text-sm text-muted-foreground">Real feedback from real users.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((it, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="h-full rounded-2xl">
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground">&ldquo;{it.text}&rdquo;</p>
                <p className="mt-3 text-sm font-medium">{it.name}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
