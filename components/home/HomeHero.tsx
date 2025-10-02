"use client";

import { motion, type Transition } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tv, Zap, ShieldCheck, PlayCircle } from "lucide-react";

// Typed cubic-bezier tuple (avoid number[] typing issue)
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

// Small helper that returns props for initial/animate with typed transition
const fadeUp = (delay = 0) => {
  const t: Transition = { duration: 0.6, delay, ease: EASE };
  return {
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0, transition: t },
  };
};

export default function HomeHero() {
  return (
    <section className="relative mx-auto max-w-6xl overflow-hidden px-4 pb-20 pt-24 sm:pt-32">
      {/* Animated background blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <span className="absolute -top-32 left-1/2 h-[620px] w-[620px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/25 via-cyan-500/20 to-fuchsia-500/25 blur-3xl [animation:float_12s_ease-in-out_infinite]" />
        <span className="absolute -bottom-40 right-0 h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-fuchsia-500/20 to-rose-500/20 blur-3xl [animation:float2_16s_linear_infinite]" />
        <span className="absolute -left-10 top-1/3 h-[260px] w-[260px] rounded-full bg-gradient-to-tr from-emerald-500/15 to-cyan-500/15 blur-2xl [animation:spin_30s_linear_infinite]" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <motion.div {...fadeUp(0)}>
          <Badge variant="secondary" className="mb-4 rounded-full px-3 py-1">
            4K Sports • VOD • 7-Day Free Trial
          </Badge>
        </motion.div>

        <motion.h1
          {...fadeUp(0.05)}
          className="bg-gradient-to-b from-foreground to-foreground/70 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-6xl"
        >
          Stream everything.{" "}
          <span className="bg-gradient-to-r from-indigo-500 via-cyan-500 to-fuchsia-500 bg-clip-text text-transparent">
            Zero buffering.
          </span>
        </motion.h1>

        <motion.p
          {...fadeUp(0.12)}
          className="mx-auto mt-4 max-w-2xl text-balance text-muted-foreground"
        >
          Modern IPTV for live channels, premium sports and on-demand movies.
          Built for speed, designed for comfort.
        </motion.p>

        <motion.div {...fadeUp(0.2)} className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link href="/pricing">
            <Button size="lg" className="rounded-xl">
              Start Free Trial
            </Button>
          </Link>
          <Link href="/channels">
            <Button size="lg" variant="outline" className="rounded-xl">
              Browse Channels
            </Button>
          </Link>
          <Link href="/vod" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
            <PlayCircle className="mr-1 h-4 w-4" />
            Watch a quick demo
          </Link>
        </motion.div>

        <motion.div
          {...fadeUp(0.28)}
          className="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground"
        >
          <span className="flex items-center gap-2">
            <Zap className="h-4 w-4" /> Ultra-low latency
          </span>
          <span className="flex items-center gap-2">
            <Tv className="h-4 w-4" /> Live + VOD
          </span>
          <span className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4" /> Secure billing
          </span>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.8, delay: 0.3, ease: EASE } }}
        whileHover={{ scale: 1.01 }}
        className="relative mx-auto mt-16 w-full max-w-5xl"
      >
        <div className="relative overflow-hidden rounded-2xl border bg-gradient-to-tr from-background to-background/60 shadow-2xl backdrop-blur-md">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,theme(colors.muted/20)_1px,transparent_0)] bg-[length:22px_22px]" />
          <div className="relative grid grid-rows-3 gap-3 p-6 sm:p-8">
            <div className="h-24 rounded-xl bg-muted/60" />
            <div className="h-24 rounded-xl bg-muted/60" />
            <div className="h-24 rounded-xl bg-muted/60" />
          </div>
          <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/10" />
        </div>
      </motion.div>

      {/* Local keyframes for the blobs */}
      <style jsx>{`
        @keyframes float { 0%,100% { transform: translate(-50%,0) } 50% { transform: translate(-50%,20px) } }
        @keyframes float2 { 0%,100% { transform: translate(0,0) } 50% { transform: translate(-10px,14px) } }
        @keyframes spin { 0% { transform: rotate(0) } 100% { transform: rotate(360deg) } }
      `}</style>
    </section>
  );
}
