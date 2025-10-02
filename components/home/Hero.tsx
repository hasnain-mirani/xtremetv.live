"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Tv, Zap, ShieldCheck } from "lucide-react";

export const Hero: React.FC = () => {
  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-16 pt-20 sm:pt-28">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mx-auto max-w-3xl text-center"
      >
        <Badge className="mb-3 rounded-full px-3 py-1" variant="secondary">
          New • 4K Sports + VOD • 7-Day Free Trial
        </Badge>
        <h1 className="bg-gradient-to-b from-foreground to-foreground/70 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-6xl">
          Stream everything. <span className="text-indigo-500">Anywhere.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-balance text-muted-foreground">
          Lightning-fast IPTV with live channels, premium sports and on-demand movies.
          Zero buffering on modern devices.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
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
        </div>

        <div className="mt-6 flex items-center justify-center gap-6 text-sm text-muted-foreground">
          <span className="flex items-center gap-2"><Zap className="h-4 w-4" /> Ultra-low latency</span>
          <span className="flex items-center gap-2"><Tv className="h-4 w-4" /> Live + VOD</span>
          <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Safe & secure</span>
        </div>
      </motion.div>

      {/* Floating preview cards */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className="pointer-events-none absolute left-1/2 top-[75%] w-[90%] -translate-x-1/2 sm:top-[70%] sm:w-[70%]"
      >
        <div className="h-48 rounded-2xl border bg-gradient-to-tr from-background to-background/60 shadow-2xl backdrop-blur-md" />
      </motion.div>
    </section>
  );
};
