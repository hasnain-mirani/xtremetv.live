// components/home/BrandMarquee.tsx
"use client";
import * as React from "react";
import { Marquee } from "@/components/common/Marquee";

const LOGOS = [
  "ESPN", "Sky", "HBO", "Netflix", "Prime", "Hulu", "FOX", "Discovery",
];

export default function BrandMarquee() {
  const items = LOGOS.map((label) => (
    <span className="rounded-full border px-4 py-2 text-xs text-muted-foreground">
      {label}
    </span>
  ));

  return (
    <div className="w-full">
      {/* Row 1 (left) */}
      <Marquee
        items={items}
        duration={26}
        direction="left"
        className="py-6 border-y bg-background/50"
        ariaLabel="Partner channels"
      />
      {/* Row 2 (right, subtle parallax) */}
      <Marquee
        items={items}
        duration={34}
        direction="right"
        className="py-6 border-b bg-background/40"
        ariaLabel="Partner channels (alt)"
      />
    </div>
  );
}
