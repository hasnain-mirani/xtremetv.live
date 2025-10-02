"use client";

import { motion } from "framer-motion";

export const Showcase: React.FC = () => {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight">Live Sports. Movies. Series.</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            A clean EPG, beautiful poster art and buttery playback — designed to feel native on every device.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            <li>One subscription, all devices</li>
            <li>Smart resume & continue watching</li>
            <li>Parental controls & pin-lock</li>
          </ul>
        </div>
        <motion.div
          initial={{ rotate: -1, opacity: 0, y: 20 }}
          whileInView={{ rotate: 0, opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ type: "spring", stiffness: 120, damping: 16 }}
          className="relative h-[320px] w-full rounded-2xl border bg-gradient-to-tr from-background to-background/60 shadow-xl"
        >
          {/* Fake screenshot stripes */}
          <div className="absolute inset-4 grid grid-rows-3 gap-3">
            <div className="rounded-xl bg-muted/60" />
            <div className="rounded-xl bg-muted/60" />
            <div className="rounded-xl bg-muted/60" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
