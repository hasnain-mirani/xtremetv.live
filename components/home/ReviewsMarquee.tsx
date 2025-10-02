"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";

type Review = {
  id: string;
  name: string;
  role?: string;
  avatar?: string;
  rating?: 1|2|3|4|5;
  quote: string;
};

type Props = {
  title?: string;
  subtitle?: string;
  /** seconds per loop (lower = faster) */
  duration?: number;
  direction?: "left" | "right";
  pauseOnHover?: boolean;
  gradient?: boolean;
  className?: string;
  reviews?: Review[];
};

const DEFAULT_REVIEWS: Review[] = [
  { id: "1", name: "Leslie Alexander", role: "Happy Customer", avatar: "/avatars/1.jpg", rating: 5,
    quote: "Diverse channels + stunning quality. Highly recommended." },
  { id: "2", name: "Jacob Jones", role: "Happy Customer", avatar: "/avatars/2.jpg", rating: 5,
    quote: "Vast channels and superb visual quality—unparalleled experience." },
  { id: "3", name: "Jenny Wilson", role: "Happy Customer", avatar: "/avatars/3.jpg", rating: 5,
    quote: "Game-changer for live sports. Smooth streams and a great library." },
  { id: "4", name: "Amir", role: "Annual Subscriber", avatar: "/avatars/4.jpg", rating: 5,
    quote: "Zero buffering during big matches. Premium feel!" },
];

export default function ReviewsMarquee({
  title = "Our happy clients say about us",
  subtitle = "2,157 people have said how good we are.",
  duration = 36,
  direction = "left",
  pauseOnHover = true,
  gradient = true,
  className = "",
  reviews = DEFAULT_REVIEWS,
}: Props) {
  // Make sure content is wide enough to scroll
  const data = reviews.length < 4 ? [...reviews, ...reviews, ...reviews] : reviews;
  const loop = [...data, ...data]; // duplicate once for seamless loop
  const reduce = useReducedMotion();

  // Framer Motion infinite linear loop
  // translate by 50% of the container width (we render two identical halves)
  const from = direction === "left" ? "0%" : "-50%";
  const to   = direction === "left" ? "-50%" : "0%";
  const D = Math.max(8, duration); // clamp

  return (
    <section className={`relative mx-auto max-w-6xl px-4 py-16 ${className}`}>
      <div className="mx-auto mb-8 max-w-2xl text-center">
        <p className="text-xs text-muted-foreground">{subtitle}</p>
        <h2 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
      </div>

      <div className={`group relative isolate w-full overflow-hidden`}>
        {gradient && (
          <>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
          </>
        )}

        <motion.div
          className="flex w-max"
          style={{ willChange: "transform" }}
          animate={reduce ? undefined : { x: [from, to] }}
          transition={reduce ? undefined : { duration: D, ease: "linear", repeat: Infinity }}
          // pause on hover (Framer way)
          whileHover={pauseOnHover && !reduce ? { x: undefined, transition: { duration: 0 } } : {}}
        >
          <ul className="flex gap-6 pr-6">
            {loop.map((r, i) => (
              <li key={`${r.id}-${i}`} className="shrink-0">
                <ReviewCard {...r} />
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <div className="mt-8 text-center">
        <a
          href="#reviews"
          className="text-xs font-medium underline underline-offset-4 text-muted-foreground hover:text-foreground"
        >
          CHECK ALL {Intl.NumberFormat().format(2157)} REVIEWS
        </a>
      </div>
    </section>
  );
}

function ReviewCard({ name, role = "Happy Customer", avatar, rating = 5, quote }: Review) {
  return (
    <Card className="w-[360px] rounded-3xl border bg-background shadow-xl">
      <CardContent className="p-6">
        <div className="mb-3 flex items-center gap-1 text-amber-500">
          {Array.from({ length: rating }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-amber-500" />
          ))}
        </div>
        <p className="text-sm leading-6 text-foreground/90"><em>“{quote}”</em></p>
        <div className="mt-5 flex items-center gap-3">
          {avatar ? (
            <span className="relative inline-block h-8 w-8 overflow-hidden rounded-full border">
              <Image src={avatar} alt={name} fill sizes="32px" className="object-cover" />
            </span>
          ) : (
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-muted text-xs font-semibold">
              {initials(name)}
            </span>
          )}
          <div className="text-xs">
            <div className="font-medium">{name}</div>
            <div className="text-muted-foreground">{role}</div>
          </div>
          <Badge variant="secondary" className="ml-auto rounded-full">Verified</Badge>
        </div>
      </CardContent>
    </Card>
  );
}

function initials(name: string) {
  const [a = "", b = ""] = name.trim().split(/\s+/);
  return (a[0] || "").concat(b[0] || "").toUpperCase();
}
