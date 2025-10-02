"use client";

import Image from "next/image";
import { motion, type Transition } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

type Props = {
  title?: string;
  subtitle?: string;
  leftItems?: string[];
  rightItems?: string[];
  imageSrc?: string;   // default: /devices.jpg (put your mockup here)
};

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const t = (delay = 0): Transition => ({ duration: 0.55, delay, ease: EASE });

export default function RequirementsDevices({
  title = "Requirements Devices.",
  subtitle = "Access our IPTV subscription seamlessly on Android-based devices, whether on your mobile, box, laptop, or TV screen.",
  leftItems = [
    "Amazon Fire Stick / TV",
    "PC, Smartphones",
    "Android Devices, iOS",
    "Samsung TV / LG",
  ],
  rightItems = [
    "Apple Devices",
    "Mag Boxes, STB Emu",
    "Dreamlink, Formuler",
    "Enigma & all IPTV Boxes",
  ],
  imageSrc = "/devices.jpg",
}: Props) {
  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-20 pt-12">
      {/* soft animated background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <span className="absolute -top-32 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/20 via-cyan-500/15 to-fuchsia-500/20 blur-3xl [animation:float_14s_ease-in-out_infinite]" />
        <span className="absolute -bottom-24 right-0 h-[380px] w-[380px] rounded-full bg-gradient-to-tr from-fuchsia-500/15 to-rose-500/15 blur-3xl [animation:float2_18s_linear_infinite]" />
      </div>

      <div className="grid items-center gap-10 lg:grid-cols-2">
        {/* LEFT: copy + bullets */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0, transition: t(0.05) }}
            viewport={{ once: true, amount: 0.5 }}
            className="text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            {title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0, transition: t(0.12) }}
            viewport={{ once: true, amount: 0.5 }}
            className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base"
          >
            {subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0, transition: t(0.18) }}
            viewport={{ once: true, amount: 0.5 }}
            className="mt-6 grid gap-6 sm:grid-cols-2"
          >
            <FeatureList items={leftItems} />
            <FeatureList items={rightItems} />
          </motion.div>
        </div>

        {/* RIGHT: device image card */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1, transition: t(0.1) }}
          viewport={{ once: true, amount: 0.4 }}
          whileHover={{ scale: 1.01 }}
          className="mx-auto w-full max-w-[560px]"
        >
          <Card className="overflow-hidden rounded-3xl border shadow-2xl">
            <CardContent className="relative p-0">
              <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-white/10" />
              <Image
                src={imageSrc}
                alt="Supported devices preview"
                width={1200}
                height={800}
                priority
                className="h-auto w-full object-cover"
              />
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* local keyframes */}
      <style jsx>{`
        @keyframes float { 0%,100% { transform: translate(-50%,0) } 50% { transform: translate(-50%,18px) } }
        @keyframes float2 { 0%,100% { transform: translate(0,0) } 50% { transform: translate(-12px,12px) } }
      `}</style>
    </section>
  );
}

function FeatureList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((text, i) => (
        <motion.li
          key={i}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0, transition: { duration: 0.4, delay: 0.05 + i * 0.03, ease: "easeOut" } }}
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
