"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import FaqAccordion from "@/components/faq/FaqAccordion";
import { FAQ_ITEMS } from "@/components/faq/FaqItems";

export default function FaqSection() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8 text-center"
      >
        <p className="text-xs text-muted-foreground">People love our support</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Our happy clients say about us
        </h1>
      </motion.div>

      {/* Accordion */}
      <FaqAccordion items={FAQ_ITEMS} />

      {/* Bottom contact CTA (like the screenshot) */}
      <div className="mt-10 text-center">
        <p className="text-sm text-muted-foreground">
          Still have questions? We’ll get back to you shortly.
        </p>
        <div className="mt-4">
          <Button asChild size="lg" className="rounded-full">
            {/* change href to your contact page or chat widget trigger */}
            <a href="/contact">CONTACT US</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
