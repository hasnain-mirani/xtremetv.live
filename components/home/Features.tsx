"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Globe, Zap, ShieldCheck, Clock } from "lucide-react";

const items = [
  { icon: Globe, title: "Global Channels", desc: "News, sports and entertainment from around the world." },
  { icon: Zap, title: "Ultra Fast", desc: "Low-latency streams with auto quality for your bandwidth." },
  { icon: ShieldCheck, title: "Protected Access", desc: "Secure payments, verified sessions and device control." },
  { icon: Clock, title: "99.9% Uptime", desc: "Enterprise-grade delivery with smart fallback routes." },
];

export const Features: React.FC = () => {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Why StreamX is better</h2>
        <p className="mt-2 text-muted-foreground">
          Modern infrastructure, thoughtful UX and rock-solid reliability — built for binge-proof streaming.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="h-full rounded-2xl border">
              <CardHeader>
                <it.icon className="h-5 w-5 text-indigo-500" />
                <CardTitle className="mt-2">{it.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                {it.desc}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
