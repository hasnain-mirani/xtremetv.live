"use client";

import Image from "next/image";
import { motion, type Transition } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

type Feature = string;

/* cubic-bezier tuple (typed to avoid framer-motion TS errors) */
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const t = (delay = 0): Transition => ({ duration: 0.6, delay, ease: EASE });

const leftCol: Feature[] = [
  "Premium channels",
  "HD & 4K image quality",
  "24/7 customer support",
  "Anti-freeze technology",
  "Including TV Guide (EPG)",
];

const rightCol: Feature[] = [
  "Concurrent connections",
  "Supports all devices",
  "Movies & Series",
  "Boxing/MMA PPV",
  "NFL, MLB, …, etc.",
];

export default function HeroSplit() {
  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-16 pt-10 sm:pt-16">
      {/* soft animated background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <span className="absolute -top-32 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/25 via-cyan-500/20 to-fuchsia-500/25 blur-3xl [animation:float_14s_ease-in-out_infinite]" />
        <span className="absolute -bottom-28 right-0 h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-fuchsia-500/20 to-rose-500/20 blur-3xl [animation:float2_18s_linear_infinite]" />
      </div>

      <div className="grid items-center gap-10 lg:grid-cols-2">
        {/* LEFT: animated image card */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1, transition: t(0.05) }}
          whileHover={{ scale: 1.01 }}
          className="mx-auto w-full max-w-[520px]"
        >
          <Card className="overflow-hidden rounded-3xl border shadow-2xl">
            <CardContent className="relative p-0">
              {/* subtle glow */}
              <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-white/10" />
              <Image
                src="/hero-tv.jpg"
                alt="Living room TV with streaming app"
                width={1100}
                height={800}
                priority
                className="h-auto w-full object-cover"
              />
            </CardContent>
          </Card>
        </motion.div>

        {/* RIGHT: text + bullets */}
        <div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0, transition: t(0.1) }}>
            <Badge variant="secondary" className="mb-3 rounded-full px-3 py-1">
              Introducing StreamX IPTV
            </Badge>
            <h1 className="text-balance text-3xl font-extrabold tracking-tight sm:text-5xl">
              Stream all your favorite TV Shows at{" "}
              <span className="bg-gradient-to-r from-indigo-500 via-cyan-500 to-fuchsia-500 bg-clip-text text-transparent">
                StreamX IPTV
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0, transition: t(0.16) }}
            className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base"
          >
            Elevate your TV experience with ultra-fast IPTV. 18,000+ live channels, 8,400+ series,
            and 60,000+ movies — from sports and news to kids and international. Enjoy HD, 4K and UHD on all devices.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0, transition: t(0.22) }}
            className="mt-6 grid gap-6 sm:grid-cols-2"
          >
            <FeatureList items={leftCol} />
            <FeatureList items={rightCol} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0, transition: t(0.28) }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <Button size="lg" className="rounded-xl">Start Free Trial</Button>
            <Button size="lg" variant="outline" className="rounded-xl">See Channels</Button>
          </motion.div>
        </div>
      </div>

      {/* local keyframes */}
      <style jsx>{`
        @keyframes float { 0%,100% { transform: translate(-50%, 0) } 50% { transform: translate(-50%, 18px) } }
        @keyframes float2 { 0%,100% { transform: translate(0,0) } 50% { transform: translate(-12px, 12px) } }
      `}</style>
    </section>
  );
}

function FeatureList({ items }: { items: Feature[] }) {
  return (
    <ul className="space-y-3">
      {items.map((text, i) => (
        <motion.li
          key={i}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0, transition: t(0.05 + i * 0.03) }}
          viewport={{ once: true, amount: 0.4 }}
          className="flex items-start gap-2 text-sm text-foreground/90"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 text-indigo-500" />
          <span>{text}</span>
        </motion.li>
      ))}
    </ul>
  );
}
