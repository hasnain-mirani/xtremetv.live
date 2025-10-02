"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import AnimatedNav from "@/components/site/AnimatedNav";
import MobileNav from "@/components/site/MobileNav";
import { NAV_ITEMS } from "@/components/site/nav-items";

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={["sticky top-0 z-50 w-full border-b transition-colors",
      scrolled ? "border-border/80 bg-background/70 backdrop-blur" : "border-transparent bg-transparent"
    ].join(" ")}>
      <div className="h-px w-full bg-foreground/10" />
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-3 sm:px-4">
        <Link href="/" className="text-base font-bold tracking-tight">
          <span className="bg-gradient-to-r from-indigo-500 to-cyan-500 bg-clip-text text-transparent">Stream</span>
          <span className="text-foreground">X</span>
        </Link>
        <div className="hidden md:block"><AnimatedNav items={NAV_ITEMS} /></div>
        <div className="flex items-center gap-2">
          <Link href="/pricing" className="hidden rounded-full bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 md:inline-block">FREE TRIAL</Link>
          <MobileNav items={NAV_ITEMS} />
        </div>
      </div>
    </header>
  );
}
