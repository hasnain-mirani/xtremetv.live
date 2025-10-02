"use client";
import Link from "next/link";
import { useRouter } from "next/router";
import { motion, AnimatePresence } from "framer-motion";
import type { NavItem } from "@/components/site/nav-items";

export default function AnimatedNav({ items }: { items: NavItem[] }) {
  const router = useRouter();
  const active = clean(router.asPath || "/");
  return (
    <nav className="relative">
      <ul className="flex items-center gap-1 sm:gap-3">
        {items.map((it) => {
          const isActive = matchPath(active, it.href);
          return (
            <li key={it.href} className="relative">
              <Link
                href={it.href}
                className={[
                  "group relative rounded-lg px-2 py-1.5 text-xs sm:text-sm tracking-wide",
                  isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                ].join(" ")}
              >
                <span className="relative z-10">{it.label}</span>
                <span className="pointer-events-none absolute inset-x-2 -bottom-[3px] h-[2px] rounded bg-foreground/15 opacity-0 transition-opacity group-hover:opacity-100" />
                <AnimatePresence>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-underline"
                      className="pointer-events-none absolute inset-x-0 -bottom-[3px] h-[2px] rounded bg-gradient-to-r from-indigo-500 to-cyan-500"
                      transition={{ type: "spring", stiffness: 480, damping: 42, mass: 0.6 }}
                    />
                  )}
                </AnimatePresence>
                <AnimatePresence>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-pill"
                      className="pointer-events-none absolute inset-0 rounded-lg bg-foreground/5"
                      transition={{ type: "spring", stiffness: 480, damping: 42, mass: 0.6 }}
                    />
                  )}
                </AnimatePresence>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
function clean(p: string) { const [path] = p.split(/[?#]/); return path.replace(/\/+$/, "") || "/"; }
function matchPath(path: string, href: string) { const x = clean(href); return x === "/" ? path === "/" : path === x || path.startsWith(x + "/"); }
